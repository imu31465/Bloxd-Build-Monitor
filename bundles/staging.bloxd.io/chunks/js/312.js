export const id = 312;
export const ids = [312];
export const modules = {
  43672: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => BF,
      h: () => VF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(43571),
      uF = IF(40097),
      iF = IF(40071),
      bF = IF(43675),
      oF = IF(41720),
      rF = IF(40111),
      GF = IF(43351),
      kF = IF(41073),
      QF = IF(40754),
      YF = IF(43425),
      zF = IF(43481);
    let BF = (() => {
      var FF;
      let cF, IF, rF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF, aF, qF = bF.c,
        PF = [],
        TF = [],
        dF = [],
        XF = [],
        yF = [],
        lF = [],
        HF = [],
        OF = [],
        UF = [],
        hF = [],
        mF = [],
        nF = [],
        ZF = [],
        jF = [],
        NF = [],
        wF = [],
        EF = [],
        gF = [],
        WF = [],
        vF = [],
        Fc = [],
        cc = [],
        Ic = [],
        Kc = [],
        sc = [];
      return FF = class extends qF {
        get position() {
          return this._position
        }
        set position(FF) {
          this._position = FF
        }
        set upVector(FF) {
          this._upVector = FF
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let cF, IF;
          if (this.mode === FF.PERSPECTIVE_CAMERA) this.fovMode === FF.FOVMODE_VERTICAL_FIXED ? (IF = 2 * this.minZ * Math.tan(this.fov / 2), cF = this.gY().getAspectRatio(this) * IF) : (cF = 2 * this.minZ * Math.tan(this.fov / 2), IF = cF / this.gY().getAspectRatio(this));
          else {
            const FF = this.gY().getRenderWidth() / 2,
              KF = this.gY().getRenderHeight() / 2;
            cF = (this.orthoRight ?? FF) - (this.orthoLeft ?? -FF), IF = (this.orthoTop ?? KF) - (this.orthoBottom ?? -KF)
          }
          return cF * IF
        }
        set orthoLeft(FF) {
          this._orthoLeft = FF;
          for (const cF of this._rigCameras) cF.orthoLeft = FF
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(FF) {
          this._orthoRight = FF;
          for (const cF of this._rigCameras) cF.orthoRight = FF
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(FF) {
          this._orthoBottom = FF;
          for (const cF of this._rigCameras) cF.orthoBottom = FF
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(FF) {
          this._orthoTop = FF;
          for (const cF of this._rigCameras) cF.orthoTop = FF
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(cF / (2 * FF))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(FF) {
          this._baseInertia = FF
        }
        set mode(FF) {
          this._mode = FF;
          for (const cF of this._rigCameras) cF.mode = FF
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(cF, IF, sF) {
          let bF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, YF.c)(), super(cF, sF, !1), this.inputs = (0, KF.h)(this, PF), this._position = (0, KF.h)(this, TF, iF.o.Zero()), this._upVector = ((0, KF.h)(this, dF), (0, KF.h)(this, XF, iF.o.Up())), this.oblique = ((0, KF.h)(this, yF), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, KF.h)(this, lF, .8), this.projectionPlaneTilt = ((0, KF.h)(this, HF), (0, KF.h)(this, OF, 0)), this.minZ = ((0, KF.h)(this, UF), (0, KF.h)(this, hF, 1)), this.maxZ = ((0, KF.h)(this, mF), (0, KF.h)(this, nF, 1e4)), this._baseInertia = ((0, KF.h)(this, ZF), .9), this._mode = FF.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new kF.c(0, 0, 1, 1), this.layerMask = (0, KF.h)(this, jF, 268435455), this.fovMode = ((0, KF.h)(this, NF), (0, KF.h)(this, wF, FF.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, KF.h)(this, EF), (0, KF.h)(this, gF, FF.RIG_MODE_NONE)), this.interaxialDistance = ((0, KF.h)(this, WF), (0, KF.h)(this, vF, void 0)), this.isStereoscopicSideBySide = ((0, KF.h)(this, Fc), (0, KF.h)(this, cc, void 0)), this.ignoreCameraMaxZ = ((0, KF.h)(this, Ic), (0, KF.h)(this, Kc, !1)), this.customRenderTargets = ((0, KF.h)(this, sc), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new uF.c, this.onProjectionMatrixChangedObservable = new uF.c, this.onAfterCheckInputsObservable = new uF.c, this.onRestoreStateObservable = new uF.c, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new iF.e, this._postProcesses = new Array, this._activeMeshes = new AF.f(256), this._globalPosition = iF.o.Zero(), this._computedViewMatrix = iF.e.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = iF.e.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = iF.h.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.vN().defaultCameraLayerMask, this.vN().addCamera(this), bF && !this.vN().activeCamera && (this.vN().activeCamera = this), this.position = IF, this.renderPassId = this.vN().gY().createRenderPassId(`Camera ${cF}`)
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
          return "JJ"
        }
        toString(FF) {
          let cF = "Name: " + this.name;
          if (cF += ", type: " + this.getClassName(), this.animations)
            for (let IF = 0; IF < this.animations.length; IF++) cF += ", animation[0]: " + this.animations[IF].toString(FF);
          return cF
        }
        applyVerticalCorrection() {
          const FF = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -FF.x : FF.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(FF) {
          return -1 !== this._activeMeshes.indexOf(FF)
        }
        isReady() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (FF)
            for (const cF of this._postProcesses)
              if (cF && !cF.isReady()) return !1;
          return super.isReady(FF)
        }
        _initCache() {
          super._initCache(), this._cache.position = new iF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new iF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(FF) {
          FF || super._updateCache(), this._cache.position.vy(this.position), this._cache.upVector.vy(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const cF = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let IF = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === cF;
          if (!IF) return !1;
          const KF = this.gY();
          return this.mode === FF.PERSPECTIVE_CAMERA ? IF = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === KF.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (IF = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === KF.getRenderWidth() && this._cache.renderHeight === KF.getRenderHeight(), this.oblique && (IF = IF && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), IF
        }
        attachControl(FF, cF) {}
        detachControl(FF) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== FF.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let FF = 0; FF < this._postProcesses.length; FF++)
            if (null !== this._postProcesses[FF]) return this._postProcesses[FF];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const FF = this._getFirstPostProcess();
          FF && FF.markTextureDirty();
          for (let cF = 0, IF = this._rigCameras.length; cF < IF; cF++) {
            const FF = this._rigCameras[cF],
              IF = FF._rigPostProcess;
            if (IF) {
              "pass" === IF.getEffectName() && (FF.isIntermediate = 0 === this._postProcesses.length), FF._postProcesses = this._postProcesses.slice(0).concat(IF), IF.markTextureDirty()
            } else FF._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !FF.isReusable() && this._postProcesses.indexOf(FF) > -1 ? (oF.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == cF || cF < 0 ? this._postProcesses.push(FF) : null === this._postProcesses[cF] ? this._postProcesses[cF] = FF : this._postProcesses.splice(cF, 0, FF), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.lsF(), this._postProcesses.indexOf(FF))
        }
        detachPostProcess(FF) {
          const cF = this._postProcesses.indexOf(FF); - 1 !== cF && (this._postProcesses[cF] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.lsF(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return iF.e.Identity()
        }
        getViewMatrix(FF) {
          return !FF && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.vN().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(FF) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== FF && (this._projectionMatrix = FF)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(cF) {
          if (this._doNotComputeProjectionMatrix || !cF && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const IF = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = IF, this._refreshFrustumPlanes = !0;
          const KF = this.gY(),
            sF = this.vN(),
            AF = KF.RuF;
          if (this.mode === FF.PERSPECTIVE_CAMERA) {
            let cF;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = KF.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), cF = sF.useRightHandedSystem ? iF.e.PerspectiveFovRHToRef : iF.e.PerspectiveFovLHToRef, cF(this.fov, KF.getAspectRatio(this), AF ? IF : this.minZ, AF ? this.minZ : IF, this._projectionMatrix, this.fovMode === FF.FOVMODE_VERTICAL_FIXED, KF.isNDCHalfZRange, this.projectionPlaneTilt, AF)
          } else {
            const FF = KF.getRenderWidth() / 2,
              cF = KF.getRenderHeight() / 2;
            sF.useRightHandedSystem ? this.oblique ? iF.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -FF, this.orthoRight ?? FF, this.orthoBottom ?? -cF, this.orthoTop ?? cF, AF ? IF : this.minZ, AF ? this.minZ : IF, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, KF.isNDCHalfZRange) : iF.e.OrthoOffCenterRHToRef(this.orthoLeft ?? -FF, this.orthoRight ?? FF, this.orthoBottom ?? -cF, this.orthoTop ?? cF, AF ? IF : this.minZ, AF ? this.minZ : IF, this._projectionMatrix, KF.isNDCHalfZRange) : this.oblique ? iF.e.ObliqueOffCenterLHToRef(this.orthoLeft ?? -FF, this.orthoRight ?? FF, this.orthoBottom ?? -cF, this.orthoTop ?? cF, AF ? IF : this.minZ, AF ? this.minZ : IF, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, KF.isNDCHalfZRange) : iF.e.OrthoOffCenterLHToRef(this.orthoLeft ?? -FF, this.orthoRight ?? FF, this.orthoBottom ?? -cF, this.orthoTop ?? cF, AF ? IF : this.minZ, AF ? this.minZ : IF, this._projectionMatrix, KF.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = KF.getRenderWidth(), this._cache.renderHeight = KF.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(FF) {
          return (this.radius || (this.target ? iF.o.Distance(this.position, this.target) : this.position.length())) + FF
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? QF.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = QF.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), cF && this.rigCameras.length > 0) {
            let cF = !1;
            for (const IF of this.rigCameras) IF._updateFrustumPlanes(), cF = cF || FF.isInFrustum(IF._frustumPlanes);
            return cF
          }
          return FF.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(FF) {
          return this._updateFrustumPlanes(), FF.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, GF.j)("Ray")
        }
        getForwardRayToRef(FF) {
          throw (0, GF.j)("Ray")
        }
        dispose(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.vN().stopAnimation(this), this.vN().removeCamera(this); this._rigCameras.length > 0;) {
            const FF = this._rigCameras.pop();
            FF && FF.dispose()
          }
          if (this._parentContainer) {
            const FF = this._parentContainer.cameras.indexOf(this);
            FF > -1 && this._parentContainer.cameras.splice(FF, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== FF.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let FF = this._postProcesses.length;
            for (; --FF >= 0;) {
              const cF = this._postProcesses[FF];
              cF && cF.dispose(this)
            }
          }
          let KF = this.customRenderTargets.length;
          for (; --KF >= 0;) this.customRenderTargets[KF].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.vN().gY().releaseRenderPassId(this.renderPassId), super.dispose(cF, IF)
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
        setCameraRigMode(cF, IF) {
          if (this.cameraRigMode !== cF) {
            for (; this._rigCameras.length > 0;) {
              const FF = this._rigCameras.pop();
              FF && FF.dispose()
            }
            if (this.cameraRigMode = cF, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = IF.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== FF.RIG_MODE_NONE) {
              const FF = this.createRigCamera(this.name + "_L", 0);
              FF && (FF._isLeftCamera = !0);
              const cF = this.createRigCamera(this.name + "_R", 1);
              cF && (cF._isRightCamera = !0), FF && cF && (this._rigCameras.push(FF), this._rigCameras.push(cF))
            }
            this._setRigMode(IF), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(FF) {}
        _getVRProjectionMatrix() {
          return iF.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.gY().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(FF, cF) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[FF] = cF, "interaxialDistance" === FF && (this._cameraRigParams.stereoHalfAngle = cF / .0637 * (Math.PI / 180))
        }
        createRigCamera(FF, cF) {
          return null
        }
        _updateRigCameras() {
          for (let FF = 0; FF < this._rigCameras.length; FF++) this._rigCameras[FF].minZ = this.minZ, this._rigCameras[FF].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[FF].fov = this.fov, this._rigCameras[FF].upVector.vy(this.upVector);
          this.cameraRigMode === FF.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const FF = zF.b.Serialize(this);
          return FF.uniqueId = this.uniqueId, FF.type = this.getClassName(), this.parent && this.parent._serializeAsParent(FF), this.inputs && this.inputs.serialize(FF), zF.b.AppendSerializedAnimations(this, FF), FF.xB = this.serializeAnimationRanges(), FF.isEnabled = this.isEnabled(), FF
        }
        clone(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const KF = zF.b.Clone(FF.GetConstructorFromName(this.getClassName(), cF, this.vN(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return KF.name = cF, KF.parent = IF, this.onClonedObservable.notifyObservers(KF), KF
        }
        ccF(FF) {
          const cF = iF.o.Zero();
          return this.getDirectionToRef(FF, cF), cF
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(FF, cF) {
          iF.o.TransformNormalToRef(FF, this.getWorldMatrix(), cF)
        }
        static GetConstructorFromName(cF, IF, KF) {
          let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            AF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const uF = bF.c.Construct(cF, IF, KF, {
            interaxial_distance: sF,
            isStereoscopicSideBySide: AF
          });
          return uF || (() => FF._CreateDefaultParsedCamera(IF, KF))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let FF = this.vN().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (FF *= -1), FF
        }
      }, (() => {
        const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(qF[Symbol.metadata] ?? null) : void 0;
        cF = [(0, sF.I)("position")], IF = [(0, sF.I)("upVector")], rF = [(0, sF.K)()], BF = [(0, sF.K)()], JF = [(0, sF.K)()], SF = [(0, sF.K)()], VF = [(0, sF.K)()], tF = [(0, sF.K)()], RF = [(0, sF.K)()], pF = [(0, sF.K)()], fF = [(0, sF.K)()], MF = [(0, sF.K)()], eF = [(0, sF.K)()], DF = [(0, sF.K)()], LF = [(0, sF.K)()], CF = [(0, sF.K)()], xF = [(0, sF.K)()], aF = [(0, sF.K)()], (0, KF.f)(FF, null, rF, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: FF => "orthoLeft" in FF,
            get: FF => FF.orthoLeft
          },
          metadata: AF
        }, null, PF), (0, KF.f)(FF, null, BF, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: FF => "orthoRight" in FF,
            get: FF => FF.orthoRight
          },
          metadata: AF
        }, null, PF), (0, KF.f)(FF, null, JF, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: FF => "orthoBottom" in FF,
            get: FF => FF.orthoBottom
          },
          metadata: AF
        }, null, PF), (0, KF.f)(FF, null, SF, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: FF => "orthoTop" in FF,
            get: FF => FF.orthoTop
          },
          metadata: AF
        }, null, PF), (0, KF.f)(FF, null, fF, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: FF => "inertia" in FF,
            get: FF => FF.inertia
          },
          metadata: AF
        }, null, PF), (0, KF.f)(FF, null, MF, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: FF => "mode" in FF,
            get: FF => FF.mode
          },
          metadata: AF
        }, null, PF), (0, KF.f)(null, null, cF, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: FF => "_position" in FF,
            get: FF => FF._position,
            set: (FF, cF) => {
              FF._position = cF
            }
          },
          metadata: AF
        }, TF, dF), (0, KF.f)(null, null, IF, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: FF => "_upVector" in FF,
            get: FF => FF._upVector,
            set: (FF, cF) => {
              FF._upVector = cF
            }
          },
          metadata: AF
        }, XF, yF), (0, KF.f)(null, null, VF, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: FF => "fov" in FF,
            get: FF => FF.fov,
            set: (FF, cF) => {
              FF.fov = cF
            }
          },
          metadata: AF
        }, lF, HF), (0, KF.f)(null, null, tF, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: FF => "projectionPlaneTilt" in FF,
            get: FF => FF.projectionPlaneTilt,
            set: (FF, cF) => {
              FF.projectionPlaneTilt = cF
            }
          },
          metadata: AF
        }, OF, UF), (0, KF.f)(null, null, RF, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "minZ" in FF,
            get: FF => FF.minZ,
            set: (FF, cF) => {
              FF.minZ = cF
            }
          },
          metadata: AF
        }, hF, mF), (0, KF.f)(null, null, pF, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "maxZ" in FF,
            get: FF => FF.maxZ,
            set: (FF, cF) => {
              FF.maxZ = cF
            }
          },
          metadata: AF
        }, nF, ZF), (0, KF.f)(null, null, eF, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: FF => "layerMask" in FF,
            get: FF => FF.layerMask,
            set: (FF, cF) => {
              FF.layerMask = cF
            }
          },
          metadata: AF
        }, jF, NF), (0, KF.f)(null, null, DF, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "fovMode" in FF,
            get: FF => FF.fovMode,
            set: (FF, cF) => {
              FF.fovMode = cF
            }
          },
          metadata: AF
        }, wF, EF), (0, KF.f)(null, null, LF, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "cameraRigMode" in FF,
            get: FF => FF.cameraRigMode,
            set: (FF, cF) => {
              FF.cameraRigMode = cF
            }
          },
          metadata: AF
        }, gF, WF), (0, KF.f)(null, null, CF, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: FF => "interaxialDistance" in FF,
            get: FF => FF.interaxialDistance,
            set: (FF, cF) => {
              FF.interaxialDistance = cF
            }
          },
          metadata: AF
        }, vF, Fc), (0, KF.f)(null, null, xF, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: FF => "isStereoscopicSideBySide" in FF,
            get: FF => FF.isStereoscopicSideBySide,
            set: (FF, cF) => {
              FF.isStereoscopicSideBySide = cF
            }
          },
          metadata: AF
        }, cc, Ic), (0, KF.f)(null, null, aF, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "ignoreCameraMaxZ" in FF,
            get: FF => FF.ignoreCameraMaxZ,
            set: (FF, cF) => {
              FF.ignoreCameraMaxZ = cF
            }
          },
          metadata: AF
        }, Kc, sc), AF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: AF
        })
      })(), FF._CreateDefaultParsedCamera = (FF, cF) => {
        throw (0, GF.j)("UniversalCamera")
      }, FF.PERSPECTIVE_CAMERA = 0, FF.ORTHOGRAPHIC_CAMERA = 1, FF.FOVMODE_VERTICAL_FIXED = 0, FF.FOVMODE_HORIZONTAL_FIXED = 1, FF.RIG_MODE_NONE = 0, FF.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, FF.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, FF.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, FF.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, FF.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, FF.RIG_MODE_VR = 20, FF.RIG_MODE_CUSTOM = 22, FF.ForceAttachControlToAlwaysPreventDefault = !1, FF
    })();

    function JF(FF, cF) {
      const IF = FF.type,
        KF = BF.GetConstructorFromName(IF, FF.name, cF, FF.interaxial_distance, FF.isStereoscopicSideBySide),
        sF = zF.b.Parse(KF, FF, cF);
      if (void 0 !== FF.parentId && (sF._waitingParentId = FF.parentId), void 0 !== FF.parentInstanceIndex && (sF._waitingParentInstanceIndex = FF.parentInstanceIndex), sF.inputs && (sF.inputs.parse(FF), sF._setupInputs()), FF.upVector && (sF.upVector = iF.o.FromArray(FF.upVector)), sF.setPosition && (sF.position.gIF(0, 0, 0), sF.setPosition(iF.o.FromArray(FF.position))), FF.target && sF.setTarget && sF.setTarget(iF.o.FromArray(FF.target)), FF.cameraRigMode) {
        const cF = FF.interaxial_distance ? {
          interaxialDistance: FF.interaxial_distance
        } : {};
        sF.setCameraRigMode(FF.cameraRigMode, cF)
      }
      if (FF.animations) {
        for (let cF = 0; cF < FF.animations.length; cF++) {
          const IF = FF.animations[cF],
            KF = (0, rF.e)("BABYLON.Animation");
          KF && sF.animations.push(KF.Parse(IF))
        }
        bF.c.ParseAnimationRanges(sF, FF, cF)
      }
      return FF.autoAnimate && cF.beginAnimation(sF, FF.autoAnimateFrom, FF.autoAnimateTo, FF.autoAnimateLoop, FF.autoAnimateSpeed || 1), void 0 !== FF.isEnabled && sF.pR(FF.isEnabled), sF
    }
    let SF = !1;

    function VF() {
      SF || (SF = !0, BF.Parse = JF)
    }
  },
  43686: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40071);
    class sF {
      constructor(FF, cF, IF) {
        this._cameraPosition = cF, this._behavior = IF, this.activeInput = !1, this.speed = 1, this.tFF = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new KF.o, this.rotationAccumulatedPixels = new KF.o, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = KF.o.Zero(), this.rotationDeltaCurrentFrame = KF.o.Zero(), this._zoomVelocity = 0, this._panVelocity = new KF.o, this.referenceFrameRate = 60, this._rotationVelocity = new KF.o, this._prevFrameTimeMs = 0, this._scene = FF
      }
      computeCurrentFrameDeltas() {
        const FF = this._scene.gY().getDeltaTime(),
          cF = this._getEffectiveDeltaMs(FF);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.RIF(0), this.rotationDeltaCurrentFrame.RIF(0), this.zoomDeltaCurrentFrame = 0, void(FF > 0 && (this._prevFrameTimeMs = FF));
        this.panDeltaCurrentFrame.RIF(0), this.rotationDeltaCurrentFrame.RIF(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.gIF(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * cF, this.panDeltaCurrentFrame), this._rotationVelocity.gIF(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.gIF(this._rotationVelocity.x * this.speed * this.rotationXSpeed * cF, this._rotationVelocity.y * this.speed * this.rotationYSpeed * cF, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.tFF * this._zoomSpeedMultiplier) * cF, FF > 0 && (this._prevFrameTimeMs = FF), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.RIF(0), this.rotationAccumulatedPixels.RIF(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.RIF(0), this.rotationAccumulatedPixels.RIF(0)
      }
      resetPanVelocity() {
        this._panVelocity.RIF(0), this.panAccumulatedPixels.RIF(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(FF) {
        const cF = this._scene.gY().getDeltaTime(),
          IF = this._getEffectiveDeltaMs(cF),
          KF = 1e3 / this.referenceFrameRate;
        return Math.pow(FF, IF / KF)
      }
      getFrameIndependentInputScale(FF) {
        const cF = 1 - FF;
        if (cF <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(FF)) / cF
      }
      _getEffectiveDeltaMs(FF) {
        return FF > 0 ? FF : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(FF, cF, IF) {
        let KF = FF;
        const sF = this._scene.gY().getDeltaTime(),
          AF = this._getEffectiveDeltaMs(sF);
        if (0 === AF) return KF;
        const uF = this.getFrameIndependentDecay(IF);
        if (KF *= uF, 0 !== cF || this.activeInput) {
          const FF = 1 - IF;
          KF += cF / AF * (FF > 0 ? (1 - uF) / FF : 1)
        } else Math.abs(KF) < 1e-6 && (KF = 0);
        return KF
      }
    }
  },
  43691: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {
      constructor(FF, cF) {
        this.inputMap = [], this.handlers = FF, this._createDefaultEntries = cF, this.resetInputMap()
      }
      resolveInteraction(FF, cF) {
        for (const IF of this.inputMap)
          if (IF.source === FF && this._entryMatches(IF, cF)) return IF;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(FF, cF, IF) {
        const KF = this.inputMap;
        for (let sF = 0; sF < KF.length; sF++) {
          const AF = KF[sF];
          if (AF.source === FF && AF.interaction === cF && this._entryConditionsMatch(AF, IF)) return AF
        }
      }
      getEntries(FF, cF, IF) {
        const KF = [],
          sF = this.inputMap;
        for (let AF = 0; AF < sF.length; AF++) {
          const uF = sF[AF];
          uF.source === FF && uF.interaction === cF && this._entryConditionsMatch(uF, IF) && KF.push(uF)
        }
        return KF
      }
      addEntry(FF) {
        const cF = this._entrySpecificity(FF);
        let IF = this.inputMap.length;
        for (let KF = 0; KF < this.inputMap.length; KF++)
          if (this._entrySpecificity(this.inputMap[KF]) < cF) {
            IF = KF;
            break
          } this.inputMap.splice(IF, 0, FF)
      }
      setInteraction(FF, cF, IF) {
        const KF = this.resolveInteraction(FF, cF);
        return KF && this._entryCoversAllConditionsOf(KF, cF) ? (KF.interaction = IF, !0) : (this.addEntry({
          source: FF,
          ...cF ?? {},
          interaction: IF
        }), !0)
      }
      _entryCoversAllConditionsOf(FF, cF) {
        if (!cF) return !0;
        const IF = FF;
        for (const KF of Object.keys(cF)) {
          const FF = cF[KF];
          if (void 0 !== FF)
            if ("modifiers" === KF) {
              const cF = IF.modifiers ?? {};
              for (const IF of Object.keys(FF))
                if (void 0 !== FF[IF] && void 0 === cF[IF]) return !1
            } else if (void 0 === IF[KF]) return !1
        }
        return !0
      }
      setInteractions(FF, cF, IF) {
        let KF = 0;
        const sF = this.inputMap;
        for (let AF = 0; AF < sF.length; AF++) {
          const uF = sF[AF];
          uF.source === FF && this._entryMatches(uF, cF) && (uF.interaction = IF, KF++)
        }
        return KF
      }
      _entryMatches(FF, cF) {
        switch (FF.source) {
          case "pointer":
            return (void 0 === FF.button || FF.button === cF?.button) && this._matchModifiers(FF.modifiers, cF?.modifiers);
          case "wheel":
            return this._matchModifiers(FF.modifiers, cF?.modifiers);
          case "touch":
            return void 0 === FF.touchCount || FF.touchCount === cF?.touchCount;
          case "keyboard":
            return (void 0 === FF.key || (Array.isArray(FF.key) ? -1 !== FF.key.indexOf(cF?.key ?? -1) : FF.key === cF?.key)) && this._matchModifiers(FF.modifiers, cF?.modifiers)
        }
      }
      _entryConditionsMatch(FF, cF) {
        if (!cF) return !0;
        switch (FF.source) {
          case "pointer":
            return (!("button" in cF) || FF.button === cF.button) && (!("modifiers" in cF) || this._entryModifiersMatch(FF.modifiers, cF.modifiers));
          case "wheel":
            return !("modifiers" in cF) || this._entryModifiersMatch(FF.modifiers, cF.modifiers);
          case "touch":
            return !("touchCount" in cF) || FF.touchCount === cF.touchCount;
          case "keyboard":
            if ("key" in cF) {
              if (void 0 === FF.key) return void 0 === cF.key;
              if (void 0 === cF.key || (Array.isArray(FF.key) ? -1 === FF.key.indexOf(cF.key) : FF.key !== cF.key)) return !1
            }
            return !("modifiers" in cF) || this._entryModifiersMatch(FF.modifiers, cF.modifiers)
        }
      }
      _entrySpecificity(FF) {
        let cF = 0;
        return "button" in FF && void 0 !== FF.button && cF++, "key" in FF && void 0 !== FF.key && cF++, "touchCount" in FF && void 0 !== FF.touchCount && cF++, "modifiers" in FF && FF.modifiers && cF++, cF
      }
      _matchModifiers(FF, cF) {
        return !FF || (void 0 === FF.ctrl || FF.ctrl === (cF?.ctrl ?? !1)) && ((void 0 === FF.shift || FF.shift === (cF?.shift ?? !1)) && (void 0 === FF.alt || FF.alt === (cF?.alt ?? !1)))
      }
      _entryModifiersMatch(FF, cF) {
        if (!cF) return !FF;
        return void 0 !== cF.ctrl || void 0 !== cF.shift || void 0 !== cF.alt ? (void 0 === cF.ctrl || FF?.ctrl === cF.ctrl) && ((void 0 === cF.shift || FF?.shift === cF.shift) && (void 0 === cF.alt || FF?.alt === cF.alt)) : !FF || void 0 === FF.ctrl && void 0 === FF.shift && void 0 === FF.alt
      }
    }
  },
  43663: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => JF,
      e: () => zF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(43672),
      uF = IF(40071),
      iF = IF(40076),
      bF = IF(43678),
      oF = IF(43675),
      rF = IF(43686),
      GF = IF(43691);
    class kF extends rF.d {
      constructor(FF, cF, IF) {
        super(FF, cF, IF), this.input = new GF.c({
          translate: (FF, cF, IF) => {
            this.panAccumulatedPixels.x += FF, this.panAccumulatedPixels.y += cF, this.panAccumulatedPixels.z += IF
          },
          rotate: (FF, cF) => {
            this.rotationAccumulatedPixels.x += FF, this.rotationAccumulatedPixels.y += cF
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
    const QF = uF.e.Zero(),
      YF = uF.h.Identity();
    let zF = (() => {
        var FF;
        let cF, IF, oF, rF, GF = AF.d,
          zF = [],
          BF = [],
          JF = [],
          SF = [],
          VF = [],
          tF = [],
          RF = [],
          pF = [];
        return FF = class extends GF {
          get inertia() {
            return this._targetInertia
          }
          set inertia(FF) {
            this._targetInertia = FF, this.movement && (this.movement.panInertia = FF, this.movement.rotationInertia = FF)
          }
          constructor(FF, cF, IF) {
            super(FF, cF, IF, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new uF.o(0, 0, 0), this.cameraRotation = new uF.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, KF.h)(this, zF, !1), this.rotation = ((0, KF.h)(this, BF), (0, KF.h)(this, JF, void 0)), this.rotationQuaternion = (0, KF.h)(this, SF), this.speed = (0, KF.h)(this, VF, 2), this.noRotationConstraint = ((0, KF.h)(this, tF), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = iF.b, this._rotationEpsilon = iF.b, this.lockedTarget = (0, KF.h)(this, RF, null), this._currentTarget = ((0, KF.h)(this, pF), uF.o.Zero()), this._initialFocalDistance = 1, this._viewMatrix = uF.e.Zero(), this._cameraTransformMatrix = uF.e.Zero(), this._cameraRotationMatrix = uF.e.Zero(), this._transformedReferencePoint = uF.o.Zero(), this._deferredPositionUpdate = new uF.o, this._deferredRotationQuaternionUpdate = new uF.h, this._deferredRotationUpdate = new uF.o, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = uF.o.Forward(this.vN().useRightHandedSystem), this.rotation = new uF.o(0, this.vN().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new kF(this.vN(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(FF) {
            this.getWorldMatrix();
            const cF = uF.l.vY[0],
              IF = uF.l.vY[1];
            return IF.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(IF, cF), cF.scaleInPlace(FF), this.globalPosition.add(cF)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const FF = this.lockedTarget;
              FF.computeWorldMatrix().getTranslationToRef(FF.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.gIF(0, 0, 0), this.cameraRotation.gIF(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new uF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new uF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new uF.h(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(FF) {
            FF || super._updateCache();
            const cF = this._getLockedTargetPosition();
            cF ? this._cache.lockedTarget ? this._cache.lockedTarget.vy(cF) : this._cache.lockedTarget = cF.clone() : this._cache.lockedTarget = null, this._cache.rotation.vy(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.vy(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const FF = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(FF) : !FF) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const FF = this.gY();
            return this.speed * Math.sqrt(FF.getDeltaTime() / (100 * FF.getFps()))
          }
          setTarget(FF) {
            this.upVector.normalize(), this._initialFocalDistance = FF.subtract(this.position).length(), this.position.z === FF.z && (this.position.z += iF.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.vN().useRightHandedSystem ? uF.e.LookAtRHToRef(this.position, FF, uF.o.UpReadOnly, QF) : uF.e.LookAtLHToRef(this.position, FF, uF.o.UpReadOnly, QF), QF.invert();
            const cF = this.rotationQuaternion || YF;
            uF.h.FromRotationMatrixToRef(QF, cF), cF.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(FF) {
            this.setTarget(FF)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(uF.l.Matrix[0]), uF.o.TransformNormalToRef(this.cameraDirection, uF.l.Matrix[0], uF.l.vY[0]), this._deferredPositionUpdate.addInPlace(uF.l.vY[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.vy(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.vy(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const FF = this.movement,
              cF = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            FF.panAccumulatedPixels.addInPlace(this.cameraDirection), FF.rotationAccumulatedPixels.x += this.cameraRotation.x, FF.rotationAccumulatedPixels.y += this.cameraRotation.y, FF.computeCurrentFrameDeltas(), this.cameraDirection.vy(FF.panDeltaCurrentFrame), this.cameraRotation.set(FF.rotationDeltaCurrentFrame.x, FF.rotationDeltaCurrentFrame.y);
            const IF = this.speed * this._panningEpsilon;
            !cF && Math.abs(this.cameraDirection.x) < IF && Math.abs(this.cameraDirection.y) < IF && Math.abs(this.cameraDirection.z) < IF && (this.cameraDirection.RIF(0), FF.resetPanVelocity());
            const KF = this.invertRotation ? -this.inverseRotationSpeed : 1,
              sF = this._decideIfNeedsToMove(),
              AF = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.vy(this.rotation), this._deferredPositionUpdate.vy(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.vy(this.rotationQuaternion), sF && this._updatePosition(), AF) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * KF, this._deferredRotationUpdate.y += this.cameraRotation.y * KF, !this.noRotationConstraint) {
                const FF = 1.570796;
                this._deferredRotationUpdate.x > FF && (this._deferredRotationUpdate.x = FF), this._deferredRotationUpdate.x < -FF && (this._deferredRotationUpdate.x = -FF)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.vy(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (uF.h.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.vy(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.RIF(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : uF.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return uF.o.TransformNormalToRef(uF.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), uF.o.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? bF.d.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (uF.h.FromEulerVectorToRef(this.rotation, YF), bF.d.Y.rotateByQuaternionToRef(YF, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(FF, cF, IF) {
            if (this.vN().useRightHandedSystem ? uF.e.LookAtRHToRef(FF, cF, IF, this._viewMatrix) : uF.e.LookAtLHToRef(FF, cF, IF, this._viewMatrix), this.parent) {
              const FF = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(FF, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(cF, IF) {
            if (this.cameraRigMode !== AF.d.RIG_MODE_NONE) {
              const IF = new FF(cF, this.position.clone(), this.vN());
              return IF.isRigCamera = !0, IF.rigParent = this, this.cameraRigMode === AF.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new uF.h), IF._cameraRigParams = {}, IF.rotationQuaternion = new uF.h), IF.mode = this.mode, IF.orthoLeft = this.orthoLeft, IF.orthoRight = this.orthoRight, IF.orthoTop = this.orthoTop, IF.orthoBottom = this.orthoBottom, IF
            }
            return null
          }
          _updateRigCameras() {
            const FF = this._rigCameras[0],
              cF = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case AF.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case AF.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case AF.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case AF.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case AF.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const IF = this.cameraRigMode === AF.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  KF = this.cameraRigMode === AF.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * IF, FF), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * KF, cF);
                break
              }
              case AF.d.RIG_MODE_VR:
                FF.rotationQuaternion && cF.rotationQuaternion && this.rotationQuaternion ? (FF.rotationQuaternion.vy(this.rotationQuaternion), cF.rotationQuaternion.vy(this.rotationQuaternion)) : (FF.rotation.vy(this.rotation), cF.rotation.vy(this.rotation)), FF.position.vy(this.position), cF.position.vy(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(cF, IF) {
            this.getTarget().subtractToRef(this.position, FF._TargetFocalPoint), FF._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const KF = FF._TargetFocalPoint.addInPlace(this.position);
            uF.e.TranslationToRef(-KF.x, -KF.y, -KF.z, FF._TargetTransformMatrix), FF._TargetTransformMatrix.multiplyToRef(uF.e.RotationAxis(IF.upVector, cF), FF._RigCamTransformMatrix), uF.e.TranslationToRef(KF.x, KF.y, KF.z, FF._TargetTransformMatrix), FF._RigCamTransformMatrix.multiplyToRef(FF._TargetTransformMatrix, FF._RigCamTransformMatrix), uF.o.TransformCoordinatesToRef(this.position, FF._RigCamTransformMatrix, IF.position), IF.setTarget(KF)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(GF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.K)()], IF = [(0, sF.I)()], oF = [(0, sF.K)()], rF = [(0, sF.u)("lockedTargetId")], (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: FF => "updateUpVectorFromRotation" in FF,
              get: FF => FF.updateUpVectorFromRotation,
              set: (FF, cF) => {
                FF.updateUpVectorFromRotation = cF
              }
            },
            metadata: AF
          }, zF, BF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: FF => "rotation" in FF,
              get: FF => FF.rotation,
              set: (FF, cF) => {
                FF.rotation = cF
              }
            },
            metadata: AF
          }, JF, SF), (0, KF.f)(null, null, oF, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: FF => "speed" in FF,
              get: FF => FF.speed,
              set: (FF, cF) => {
                FF.speed = cF
              }
            },
            metadata: AF
          }, VF, tF), (0, KF.f)(null, null, rF, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: FF => "lockedTarget" in FF,
              get: FF => FF.lockedTarget,
              set: (FF, cF) => {
                FF.lockedTarget = cF
              }
            },
            metadata: AF
          }, RF, pF), AF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AF
          })
        })(), FF._RigCamTransformMatrix = new uF.e, FF._TargetTransformMatrix = new uF.e, FF._TargetFocalPoint = new uF.o, FF
      })(),
      BF = !1;

    function JF() {
      BF || (BF = !0, oF.c.AddNodeConstructor("TargetCamera", ((FF, cF) => () => new zF(FF, uF.o.Zero(), cF))))
    }
  },
  43417: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(43364);
    let sF = !1;

    function AF() {
      sF || (sF = !0, KF.e.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, KF.e.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, KF.e.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, KF.e.prototype.getAspectRatio = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = FF.viewport;
        return this.getRenderWidth(cF) * IF.width / (this.getRenderHeight(cF) * IF.height)
      }, KF.e.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, KF.e.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  43504: (FF, cF, IF) => {
    var KF = IF(43364),
      sF = IF(43507);
    let AF = !1;
    AF || (AF = !0, (0, sF.w)(), KF.e.prototype._loadFileAsync = async function(FF, cF, IF) {
      return await new Promise(((KF, sF) => {
        this._loadFile(FF, (FF => {
          KF(FF)
        }), void 0, cF, IF, ((FF, cF) => {
          sF(cF)
        }))
      }))
    })
  },
  43495: (FF, cF, IF) => {
    (0, IF(43425).c)()
  },
  43425: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF
    });
    var KF = IF(43364);
    let sF = !1;

    function AF() {
      sF || (sF = !0, KF.e.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, KF.e.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, KF.e.prototype.createRenderPassId = function(FF) {
        const cF = ++KF.e._RenderPassIdCounter;
        return this._renderPassNames[cF] = FF ?? "NONAME", cF
      }, KF.e.prototype.releaseRenderPassId = function(FF) {
        this._renderPassNames[FF] = void 0;
        for (let cF = 0; cF < this.scenes.length; ++cF) {
          const IF = this.scenes[cF];
          for (let cF = 0; cF < IF.meshes.length; ++cF) {
            const KF = IF.meshes[cF];
            if (KF._releaseRenderPassId(FF), KF.dL)
              for (let cF = 0; cF < KF.dL.length; ++cF) {
                KF.dL[cF]._removeDrawWrapper(FF)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(FF)
      })
    }
  },
  43534: (FF, cF, IF) => {
    var KF = IF(43537),
      sF = IF(43364);
    let AF = !1;
    AF || (AF = !0, sF.e.GetCompatibleTextureLoader = KF.e)
  },
  43434: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(43307);
    let sF = !1;

    function AF() {
      sF || (sF = !0, KF.ThinEngine.prototype.setAlphaMode = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[IF] === FF) {
          if (!cF) {
            const cF = 0 === FF;
            this.depthCullingState.depthMask !== cF && (this.depthCullingState.depthMask = cF)
          }
          return
        }
        const KF = 0 === FF;
        this._alphaState.setAlphaBlend(!KF, IF), this._alphaState.setAlphaMode(FF, IF), cF || (this.depthCullingState.depthMask = KF), this._alphaMode[IF] = FF
      })
    }
  },
  43441: (FF, cF, IF) => {
    var KF = IF(43296),
      sF = IF(41720),
      AF = IF(43307),
      uF = IF(43443),
      iF = IF(43410);
    class bF extends uF.d {
      setDepthStencilTexture(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(FF, cF), !FF) return;
        const IF = this._engine,
          KF = this._context,
          sF = FF._hardwareTexture;
        if (sF && FF._autoMSAAManagement && this._MSAAFramebuffer) {
          const cF = IF._currentFramebuffer;
          IF._bindUnboundFramebuffer(this._MSAAFramebuffer), KF.framebufferRenderbuffer(KF.FRAMEBUFFER, (0, iF.b)(FF.format) ? KF.DEPTH_STENCIL_ATTACHMENT : KF.DEPTH_ATTACHMENT, KF.RENDERBUFFER, sF.getMSAARenderBuffer()), IF._bindUnboundFramebuffer(cF)
        }
      }
      constructor(FF, cF, IF, KF, sF) {
        super(FF, cF, IF, KF), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = sF
      }
      _cloneRenderTargetWrapper() {
        let FF;
        return this._colorTextureArray && this._depthStencilTextureArray ? (FF = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), FF.texture.isReady = !0) : FF = super._cloneRenderTargetWrapper(), FF
      }
      _swapRenderTargetWrapper(FF) {
        super._swapRenderTargetWrapper(FF), FF._framebuffer = this._framebuffer, FF._depthStencilBuffer = this._depthStencilBuffer, FF._MSAAFramebuffer = this._MSAAFramebuffer, FF._colorTextureArray = this._colorTextureArray, FF._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          AF = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const FF = this._engine,
            cF = FF._currentFramebuffer,
            IF = this._context;
          FF._bindUnboundFramebuffer(this._framebuffer), IF.framebufferRenderbuffer(IF.FRAMEBUFFER, IF.DEPTH_STENCIL_ATTACHMENT, IF.RENDERBUFFER, null), IF.framebufferRenderbuffer(IF.FRAMEBUFFER, IF.DEPTH_ATTACHMENT, IF.RENDERBUFFER, null), IF.framebufferRenderbuffer(IF.FRAMEBUFFER, IF.STENCIL_ATTACHMENT, IF.RENDERBUFFER, null), FF._bindUnboundFramebuffer(cF), IF.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(FF, cF, IF, KF, sF, AF)
      }
      shareDepth(FF) {
        super.shareDepth(FF);
        const cF = this._context,
          IF = this._depthStencilBuffer,
          KF = FF._MSAAFramebuffer || FF._framebuffer,
          sF = this._engine;
        FF._depthStencilBuffer && FF._depthStencilBuffer !== IF && cF.deleteRenderbuffer(FF._depthStencilBuffer), FF._depthStencilBuffer = IF;
        const AF = FF._generateStencilBuffer ? cF.DEPTH_STENCIL_ATTACHMENT : cF.DEPTH_ATTACHMENT;
        sF._bindUnboundFramebuffer(KF), cF.framebufferRenderbuffer(cF.FRAMEBUFFER, AF, cF.RENDERBUFFER, IF), sF._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sF = FF._hardwareTexture;
        if (!sF) return;
        const AF = this._framebuffer,
          uF = this._engine,
          iF = uF._currentFramebuffer;
        let bF;
        if (uF._bindUnboundFramebuffer(AF), uF.Lz > 1) {
          const AF = this._context;
          bF = AF["COLOR_ATTACHMENT" + cF], FF.is2DArray || FF.is3D ? (IF = IF ?? this.layerIndices?.[cF] ?? 0, AF.framebufferTextureLayer(AF.FRAMEBUFFER, bF, sF.underlyingResource, KF, IF)) : FF.isCube ? (IF = IF ?? this.faceIndices?.[cF] ?? 0, AF.framebufferTexture2D(AF.FRAMEBUFFER, bF, AF.TEXTURE_CUBE_MAP_POSITIVE_X + IF, sF.underlyingResource, KF)) : AF.framebufferTexture2D(AF.FRAMEBUFFER, bF, AF.TEXTURE_2D, sF.underlyingResource, KF)
        } else {
          const FF = this._context;
          bF = FF["COLOR_ATTACHMENT" + cF + "_WEBGL"];
          const AF = void 0 !== IF ? FF.TEXTURE_CUBE_MAP_POSITIVE_X + IF : FF.TEXTURE_2D;
          FF.framebufferTexture2D(FF.FRAMEBUFFER, bF, AF, sF.underlyingResource, KF)
        }
        if (FF._autoMSAAManagement && this._MSAAFramebuffer) {
          const FF = this._context;
          uF._bindUnboundFramebuffer(this._MSAAFramebuffer), FF.framebufferRenderbuffer(FF.FRAMEBUFFER, bF, FF.RENDERBUFFER, sF.getMSAARenderBuffer())
        }
        uF._bindUnboundFramebuffer(iF)
      }
      setTexture(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(FF, cF, IF), this._bindTextureRenderTarget(FF, cF)
      }
      setLayerAndFaceIndices(FF, cF) {
        if (super.setLayerAndFaceIndices(FF, cF), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const IF = this._attachments?.length ?? this.textures.length;
        for (let KF = 0; KF < IF; KF++) {
          const FF = this.textures[KF];
          FF && (FF.is2DArray || FF.is3D ? this._bindTextureRenderTarget(FF, KF, this.layerIndices[KF]) : FF.isCube ? this._bindTextureRenderTarget(FF, KF, this.faceIndices[KF]) : this._bindTextureRenderTarget(FF, KF))
        }
      }
      setLayerAndFaceIndex() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(FF, cF, IF), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const KF = this.textures[FF];
        KF.is2DArray || KF.is3D ? this._bindTextureRenderTarget(this.textures[FF], FF, this.layerIndices[FF]) : KF.isCube && this._bindTextureRenderTarget(this.textures[FF], FF, this.faceIndices[FF])
      }
      resolveMSAATextures() {
        const FF = this._engine,
          cF = FF._currentFramebuffer;
        FF._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), FF._bindUnboundFramebuffer(cF)
      }
      dispose() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const cF = this._context;
        FF || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (cF.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (cF.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (cF.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(FF)
      }
    }
    let oF = !1;
    oF || (oF = !0, AF.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(FF, cF, IF) {
      const KF = new bF(FF, cF, IF, this, this._gl);
      return this._renderTargetWrapperCache.push(KF), KF
    }, AF.ThinEngine.prototype.createRenderTargetTexture = function(FF, cF) {
      const IF = this._createHardwareRenderTargetWrapper(!1, !1, FF);
      let KF, sF, AF = !0,
        uF = !1,
        iF = !1,
        bF = 1;
      void 0 !== cF && "object" === typeof cF && (AF = cF.generateDepthBuffer ?? !0, uF = !!cF.generateStencilBuffer, iF = !!cF.noColorAttachment, KF = cF.colorAttachment, bF = cF.samples ?? 1, sF = cF.label);
      const oF = KF || (iF ? null : this._createInternalTexture(FF, cF, !0, 5)),
        rF = FF.width || FF,
        GF = FF.height || FF,
        kF = this._currentFramebuffer,
        QF = this._gl,
        YF = QF.createFramebuffer();
      if (this._bindUnboundFramebuffer(YF), IF._depthStencilBuffer = this._setupFramebufferDepthAttachments(uF, AF, rF, GF), !oF || oF.is2DArray || oF.is3D || QF.framebufferTexture2D(QF.FRAMEBUFFER, QF.COLOR_ATTACHMENT0, QF.TEXTURE_2D, oF._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(kF), IF.label = sF ?? "RenderTargetWrapper", IF._framebuffer = YF, IF._generateDepthBuffer = AF, IF._generateStencilBuffer = uF, IF.setTextures(oF), KF) {
        if (IF._samples = KF.samples, KF.samples > 1) {
          const FF = KF._hardwareTexture.getMSAARenderBuffer(0);
          IF._MSAAFramebuffer = QF.createFramebuffer(), this._bindUnboundFramebuffer(IF._MSAAFramebuffer), QF.framebufferRenderbuffer(QF.FRAMEBUFFER, QF.COLOR_ATTACHMENT0, QF.RENDERBUFFER, FF), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(IF, bF);
      return IF
    }, AF.ThinEngine.prototype._createDepthStencilTexture = function(FF, cF, IF) {
      const AF = this._gl,
        uF = FF.layers || 0,
        bF = FF.depth || 0;
      let oF = AF.TEXTURE_2D;
      0 !== uF ? oF = AF.TEXTURE_2D_ARRAY : 0 !== bF && (oF = AF.TEXTURE_3D);
      const rF = new KF.e(this, 12);
      if (rF.label = cF.label, !this._caps.depthTextureExtension) return sF.e.Error("Depth texture is not supported by your browser or hardware."), rF;
      const GF = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...cF
      };
      if (this._bindTextureDirectly(oF, rF, !0), this._setupDepthStencilTexture(rF, FF, 0 !== GF.comparisonFunction && GF.bilinearFiltering, GF.comparisonFunction, GF.samples), void 0 !== GF.depthTextureFormat) {
        if (15 !== GF.depthTextureFormat && 16 !== GF.depthTextureFormat && 17 !== GF.depthTextureFormat && 13 !== GF.depthTextureFormat && 14 !== GF.depthTextureFormat && 18 !== GF.depthTextureFormat) return sF.e.Error(`Depth texture ${GF.depthTextureFormat} format is not supported.`), rF;
        rF.format = GF.depthTextureFormat
      } else rF.format = GF.generateStencil ? 13 : 16;
      const kF = (0, iF.b)(rF.format),
        QF = this._getWebGLTextureTypeFromDepthTextureFormat(rF.format),
        YF = kF ? AF.DEPTH_STENCIL : AF.DEPTH_COMPONENT,
        zF = this._getInternalFormatFromDepthTextureFormat(rF.format, !0, kF);
      return rF.is2DArray ? AF.texImage3D(oF, 0, zF, rF.width, rF.height, uF, 0, YF, QF, null) : rF.is3D ? AF.texImage3D(oF, 0, zF, rF.width, rF.height, bF, 0, YF, QF, null) : AF.texImage2D(oF, 0, zF, rF.width, rF.height, 0, YF, QF, null), this._bindTextureDirectly(oF, null), this._internalTexturesCache.push(rF), IF._depthStencilBuffer && (AF.deleteRenderbuffer(IF._depthStencilBuffer), IF._depthStencilBuffer = null), this._bindUnboundFramebuffer(IF._MSAAFramebuffer ?? IF._framebuffer), IF._generateStencilBuffer = kF, IF._depthStencilTextureWithStencil = kF, IF._depthStencilBuffer = this._setupFramebufferDepthAttachments(IF._generateStencilBuffer, IF._generateDepthBuffer, IF.width, IF.height, IF.samples, rF.format), this._bindUnboundFramebuffer(null), rF
    }, AF.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(FF, cF) {
      if (this.Lz < 2 || !FF) return 1;
      if (FF.samples === cF) return cF;
      const IF = this._gl;
      cF = Math.min(cF, this.getCaps().maxMSAASamples), FF._depthStencilBuffer && (IF.deleteRenderbuffer(FF._depthStencilBuffer), FF._depthStencilBuffer = null), FF._MSAAFramebuffer && (IF.deleteFramebuffer(FF._MSAAFramebuffer), FF._MSAAFramebuffer = null);
      const KF = FF.texture?._hardwareTexture;
      if (KF?.releaseMSAARenderBuffers(), FF.texture && cF > 1 && "function" === typeof IF.renderbufferStorageMultisample) {
        const sF = IF.createFramebuffer();
        if (!sF) throw new Error("Unable to create multi sampled framebuffer");
        FF._MSAAFramebuffer = sF, this._bindUnboundFramebuffer(FF._MSAAFramebuffer);
        const AF = this._createRenderBuffer(FF.texture.width, FF.texture.height, cF, -1, this._getRGBABufferInternalSizedFormat(FF.texture.type, FF.texture.format, FF.texture._useSRGBBuffer), IF.COLOR_ATTACHMENT0, !1);
        if (!AF) throw new Error("Unable to create multi sampled framebuffer");
        KF?.addMSAARenderBuffer(AF)
      }
      this._bindUnboundFramebuffer(FF._MSAAFramebuffer ?? FF._framebuffer), FF.texture && (FF.texture.samples = cF), FF._samples = cF;
      const sF = FF._depthStencilTexture ? FF._depthStencilTexture.format : void 0;
      return FF._depthStencilBuffer = this._setupFramebufferDepthAttachments(FF._generateStencilBuffer, FF._generateDepthBuffer, FF.width, FF.height, cF, sF), this._bindUnboundFramebuffer(null), cF
    }, AF.ThinEngine.prototype._setupDepthStencilTexture = function(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const AF = cF.width ?? cF,
        uF = cF.height ?? cF,
        iF = cF.layers || 0,
        bF = cF.depth || 0;
      FF.baseWidth = AF, FF.baseHeight = uF, FF.width = AF, FF.height = uF, FF.is2DArray = iF > 0, FF.depth = iF || bF, FF.isReady = !0, FF.samples = sF, FF.generateMipMaps = !1, FF.samplingMode = IF ? 2 : 1, FF.type = 0, FF._comparisonFunction = KF;
      const oF = this._gl,
        rF = this._getTextureTarget(FF),
        GF = this._getSamplingParameters(FF.samplingMode, !1);
      oF.texParameteri(rF, oF.TEXTURE_MAG_FILTER, GF.mag), oF.texParameteri(rF, oF.TEXTURE_MIN_FILTER, GF.min), oF.texParameteri(rF, oF.TEXTURE_WRAP_S, oF.CLAMP_TO_EDGE), oF.texParameteri(rF, oF.TEXTURE_WRAP_T, oF.CLAMP_TO_EDGE), this.Lz > 1 && (0 === KF ? (oF.texParameteri(rF, oF.TEXTURE_COMPARE_FUNC, 515), oF.texParameteri(rF, oF.TEXTURE_COMPARE_MODE, oF.NONE)) : (oF.texParameteri(rF, oF.TEXTURE_COMPARE_FUNC, KF), oF.texParameteri(rF, oF.TEXTURE_COMPARE_MODE, oF.COMPARE_REF_TO_TEXTURE)))
    })
  },
  43286: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF.b
    });
    var KF = IF(43288);
    (0, IF(43434).e)();
    var sF = IF(43307);
    let AF = !1;
    ! function() {
      if (AF) return;
      AF = !0;
      const FF = new WeakMap,
        cF = new WeakMap,
        IF = new WeakMap,
        KF = new WeakMap;
      sF.ThinEngine.prototype.getAlphaToCoverage = function() {
        return FF.get(this) ?? !1
      }, sF.ThinEngine.prototype.setAlphaToCoverage = function(IF) {
        (FF.get(this) !== IF || this._gl && cF.get(this) !== this._gl) && (FF.set(this, IF), this._gl && (IF ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), cF.set(this, this._gl)))
      }, Object.defineProperty(sF.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (KF.get(this) !== this._gl && (IF.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), KF.set(this, this._gl)), IF.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var uF = IF(43296),
      iF = IF(41720),
      bF = IF(43402);
    let oF = !1;
    ! function() {
      function FF(FF, cF, IF, KF) {
        let sF, AF = 1;
        1 === KF ? sF = new Float32Array(cF * IF * 4) : 2 === KF ? (sF = new Uint16Array(cF * IF * 4), AF = 15360) : sF = 7 === KF ? new Uint32Array(cF * IF * 4) : new Uint8Array(cF * IF * 4);
        for (let uF = 0; uF < cF; uF++)
          for (let KF = 0; KF < IF; KF++) {
            const IF = 3 * (KF * cF + uF),
              iF = 4 * (KF * cF + uF);
            sF[iF + 0] = FF[IF + 0], sF[iF + 1] = FF[IF + 1], sF[iF + 2] = FF[IF + 2], sF[iF + 3] = AF
          }
        return sF
      }

      function cF(FF) {
        return function(cF, IF, KF, sF, AF, iF, bF, oF) {
          let rF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            GF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const kF = FF ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            QF = FF ? 10 : 11,
            YF = new uF.e(this, QF);
          YF.baseWidth = IF, YF.baseHeight = KF, YF.baseDepth = sF, YF.width = IF, YF.height = KF, YF.depth = sF, YF.format = AF, YF.type = GF, YF.generateMipMaps = iF, YF.samplingMode = oF, FF ? YF.is3D = !0 : YF.is2DArray = !0, this._doNotHandleContextLost || (YF._bufferView = cF), FF ? this.updateRawTexture3D(YF, cF, AF, bF, rF, GF) : this.updateRawTexture2DArray(YF, cF, AF, bF, rF, GF), this._bindTextureDirectly(kF, YF, !0);
          const zF = this._getSamplingParameters(oF, iF);
          return this._gl.texParameteri(kF, this._gl.TEXTURE_MAG_FILTER, zF.mag), this._gl.texParameteri(kF, this._gl.TEXTURE_MIN_FILTER, zF.min), iF && this._gl.generateMipmap(kF), this._bindTextureDirectly(kF, null), this._internalTexturesCache.push(YF), YF
        }
      }

      function IF(FF) {
        return function(cF, IF, KF, sF) {
          let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const iF = FF ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            bF = this._getWebGLTextureType(uF),
            oF = this._getInternalFormat(KF),
            rF = this._getRGBABufferInternalSizedFormat(uF, KF);
          this._bindTextureDirectly(iF, cF, !0), this._unpackFlipY(void 0 === sF || !!sF), this._doNotHandleContextLost || (cF._bufferView = IF, cF.format = KF, cF.invertY = sF, cF._compression = AF), cF.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), AF && IF ? this._gl.compressedTexImage3D(iF, 0, this.getCaps().s3tc[AF], cF.width, cF.height, cF.depth, 0, IF) : this._gl.texImage3D(iF, 0, rF, cF.width, cF.height, cF.depth, 0, oF, bF, IF), cF.generateMipMaps && this._gl.generateMipmap(iF), this._bindTextureDirectly(iF, null), cF.isReady = !0
        }
      }
      oF || (oF = !0, sF.ThinEngine.prototype.updateRawTexture = function(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!FF) return;
        const iF = this._getRGBABufferInternalSizedFormat(AF, IF, uF),
          bF = this._getInternalFormat(IF),
          oF = this._getWebGLTextureType(AF);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, FF, !0), this._unpackFlipY(void 0 === KF || !!KF), this._doNotHandleContextLost || (FF._bufferView = cF, FF.format = IF, FF.type = AF, FF.invertY = KF, FF._compression = sF), FF.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), sF && cF ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[sF], FF.width, FF.height, 0, cF) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, iF, FF.width, FF.height, 0, bF, oF, cF), FF.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), FF.isReady = !0
      }, sF.ThinEngine.prototype.createRawTexture = function(FF, cF, IF, KF, sF, AF, iF) {
        let bF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          oF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          rF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const GF = new uF.e(this, 3);
        GF.baseWidth = cF, GF.baseHeight = IF, GF.width = cF, GF.height = IF, GF.format = KF, GF.generateMipMaps = sF, GF.samplingMode = iF, GF.invertY = AF, GF._compression = bF, GF.type = oF, GF._useSRGBBuffer = this._getUseSRGBBuffer(rF, !sF), this._doNotHandleContextLost || (GF._bufferView = FF), this.updateRawTexture(GF, FF, KF, AF, bF, oF, GF._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, GF, !0);
        const kF = this._getSamplingParameters(iF, sF);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, kF.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, kF.min), sF && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(GF), GF
      }, sF.ThinEngine.prototype.createRawCubeTexture = function(FF, cF, IF, KF, sF, AF, oF) {
        let rF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const GF = this._gl,
          kF = new uF.e(this, 8);
        kF.isCube = !0, kF.format = IF, kF.type = KF, this._doNotHandleContextLost || (kF._bufferViewArray = FF);
        const QF = this._getWebGLTextureType(KF);
        let YF = this._getInternalFormat(IF);
        YF === GF.RGB && (YF = GF.RGBA), QF !== GF.FLOAT || this._caps.textureFloatLinearFiltering ? QF !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? QF !== GF.FLOAT || this._caps.textureFloatRender ? QF !== GF.HALF_FLOAT || this._caps.colorBufferFloat || (sF = !1, iF.e.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (sF = !1, iF.e.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (sF = !1, oF = 1, iF.e.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (sF = !1, oF = 1, iF.e.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const zF = cF,
          BF = zF;
        kF.width = zF, kF.height = BF, kF.invertY = AF, kF._compression = rF;
        if (!this.needPOTTextures || (0, bF.h)(kF.width) && (0, bF.h)(kF.height) || (sF = !1), FF) this.updateRawCubeTexture(kF, FF, IF, KF, AF, rF);
        else {
          const FF = this._getRGBABufferInternalSizedFormat(KF),
            cF = 0;
          this._bindTextureDirectly(GF.TEXTURE_CUBE_MAP, kF, !0);
          for (let IF = 0; IF < 6; IF++) rF ? GF.compressedTexImage2D(GF.TEXTURE_CUBE_MAP_POSITIVE_X + IF, cF, this.getCaps().s3tc[rF], kF.width, kF.height, 0, void 0) : GF.texImage2D(GF.TEXTURE_CUBE_MAP_POSITIVE_X + IF, cF, FF, kF.width, kF.height, 0, YF, QF, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, kF, !0), FF && sF && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const JF = this._getSamplingParameters(oF, sF);
        return GF.texParameteri(GF.TEXTURE_CUBE_MAP, GF.TEXTURE_MAG_FILTER, JF.mag), GF.texParameteri(GF.TEXTURE_CUBE_MAP, GF.TEXTURE_MIN_FILTER, JF.min), GF.texParameteri(GF.TEXTURE_CUBE_MAP, GF.TEXTURE_WRAP_S, GF.CLAMP_TO_EDGE), GF.texParameteri(GF.TEXTURE_CUBE_MAP, GF.TEXTURE_WRAP_T, GF.CLAMP_TO_EDGE), this._bindTextureDirectly(GF.TEXTURE_CUBE_MAP, null), kF.generateMipMaps = sF, kF.samplingMode = oF, kF.isReady = !0, kF
      }, sF.ThinEngine.prototype.updateRawCubeTexture = function(cF, IF, KF, sF, AF) {
        let uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          iF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        cF._bufferViewArray = IF, cF.format = KF, cF.type = sF, cF.invertY = AF, cF._compression = uF;
        const oF = this._gl,
          rF = this._getWebGLTextureType(sF);
        let GF = this._getInternalFormat(KF);
        const kF = this._getRGBABufferInternalSizedFormat(sF);
        let QF = !1;
        GF === oF.RGB && (GF = oF.RGBA, QF = !0), this._bindTextureDirectly(oF.TEXTURE_CUBE_MAP, cF, !0), this._unpackFlipY(void 0 === AF || !!AF), cF.width % 4 !== 0 && oF.pixelStorei(oF.UNPACK_ALIGNMENT, 1);
        for (let bF = 0; bF < 6; bF++) {
          let KF = IF[bF];
          uF ? oF.compressedTexImage2D(oF.TEXTURE_CUBE_MAP_POSITIVE_X + bF, iF, this.getCaps().s3tc[uF], cF.width, cF.height, 0, KF) : (QF && (KF = FF(KF, cF.width, cF.height, sF)), oF.texImage2D(oF.TEXTURE_CUBE_MAP_POSITIVE_X + bF, iF, kF, cF.width, cF.height, 0, GF, rF, KF))
        }(!this.needPOTTextures || (0, bF.h)(cF.width) && (0, bF.h)(cF.height)) && cF.generateMipMaps && 0 === iF && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), cF.isReady = !0
      }, sF.ThinEngine.prototype.createRawCubeTextureFromUrl = function(cF, IF, KF, sF, AF, uF, iF, bF) {
        let oF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          rF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          GF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          kF = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const QF = this._gl,
          YF = this.createRawCubeTexture(null, KF, sF, AF, !uF, kF, GF, null);
        IF?.addPendingData(YF), YF.url = cF, YF.isReady = !1, this._internalTexturesCache.push(YF);
        const zF = (FF, cF) => {
            IF?.removePendingData(YF), rF && rF(FF ? FF.status + " " + FF.statusText : "Failed to parse texture data", cF)
          },
          BF = async cF => {
            if (!YF._hardwareTexture) return;
            const KF = iF(cF);
            if (!KF) return;
            const uF = KF instanceof Promise ? await KF : KF,
              rF = YF.width;
            if (bF) {
              const cF = this._getWebGLTextureType(AF);
              let IF = this._getInternalFormat(sF);
              const KF = this._getRGBABufferInternalSizedFormat(AF);
              let iF = !1;
              IF === QF.RGB && (IF = QF.RGBA, iF = !0), this._bindTextureDirectly(QF.TEXTURE_CUBE_MAP, YF, !0), this._unpackFlipY(!1);
              const oF = bF(uF);
              for (let sF = 0; sF < oF.length; sF++) {
                const uF = rF >> sF;
                for (let bF = 0; bF < 6; bF++) {
                  let rF = oF[sF][bF];
                  iF && (rF = FF(rF, uF, uF, AF)), QF.texImage2D(bF, sF, KF, uF, uF, 0, IF, cF, rF)
                }
              }
              this._bindTextureDirectly(QF.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(YF, uF, sF, AF, kF);
            YF.isReady = !0, IF?.removePendingData(YF), YF.onLoadedObservable.notifyObservers(YF), YF.onLoadedObservable.clear(), oF && oF()
          };
        return this._loadFile(cF, (FF => {
          BF(FF).catch((FF => {
            zF(void 0, FF)
          }))
        }), void 0, IF?.offlineProvider, !0, zF), YF
      }, sF.ThinEngine.prototype.createRawTexture2DArray = cF(!1), sF.ThinEngine.prototype.createRawTexture3D = cF(!0), sF.ThinEngine.prototype.updateRawTexture2DArray = IF(!1), sF.ThinEngine.prototype.updateRawTexture3D = IF(!0))
    }();
    var rF = IF(43343);
    let GF = !1;
    GF || (GF = !0, sF.ThinEngine.prototype._readTexturePixelsSync = function(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        uF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        oF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const GF = this._gl;
      if (!GF) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const FF = GF.createFramebuffer();
        if (!FF) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = FF
      }
      GF.bindFramebuffer(GF.FRAMEBUFFER, this._dummyFramebuffer), KF > -1 && (FF.is2DArray || FF.is3D) ? GF.framebufferTextureLayer(GF.FRAMEBUFFER, GF.COLOR_ATTACHMENT0, FF._hardwareTexture?.underlyingResource, sF, KF) : KF > -1 ? GF.framebufferTexture2D(GF.FRAMEBUFFER, GF.COLOR_ATTACHMENT0, GF.TEXTURE_CUBE_MAP_POSITIVE_X + KF, FF._hardwareTexture?.underlyingResource, sF) : GF.framebufferTexture2D(GF.FRAMEBUFFER, GF.COLOR_ATTACHMENT0, GF.TEXTURE_2D, FF._hardwareTexture?.underlyingResource, sF);
      let kF = void 0 !== FF.type ? this._getWebGLTextureType(FF.type) : GF.UNSIGNED_BYTE;
      return iF ? AF || (AF = (0, rF.k)(FF.type, 4 * cF * IF)) : kF === GF.UNSIGNED_BYTE ? (AF || (AF = new Uint8Array(4 * cF * IF)), kF = GF.UNSIGNED_BYTE) : (AF || (AF = new Float32Array(4 * cF * IF)), kF = GF.FLOAT), uF && this.flushFramebuffer(), GF.readPixels(bF, oF, cF, IF, GF.RGBA, kF, AF), GF.bindFramebuffer(GF.FRAMEBUFFER, this._currentFramebuffer), AF
    }, sF.ThinEngine.prototype._readTexturePixels = function(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        uF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        oF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF))
    }), (0, IF(43439).b)();
    let kF = !1;
    kF || (kF = !0, sF.ThinEngine.prototype._createDepthStencilCubeTexture = function(FF, cF) {
      const IF = new uF.e(this, 12);
      if (IF.isCube = !0, 1 === this.Lz) return iF.e.Error("Depth cube texture is not supported by WebGL 1."), IF;
      const KF = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...cF
        },
        sF = this._gl;
      this._bindTextureDirectly(sF.TEXTURE_CUBE_MAP, IF, !0), this._setupDepthStencilTexture(IF, FF, KF.bilinearFiltering, KF.comparisonFunction);
      for (let AF = 0; AF < 6; AF++) KF.generateStencil ? sF.texImage2D(sF.TEXTURE_CUBE_MAP_POSITIVE_X + AF, 0, sF.DEPTH24_STENCIL8, FF, FF, 0, sF.DEPTH_STENCIL, sF.UNSIGNED_INT_24_8, null) : sF.texImage2D(sF.TEXTURE_CUBE_MAP_POSITIVE_X + AF, 0, sF.DEPTH_COMPONENT24, FF, FF, 0, sF.DEPTH_COMPONENT, sF.UNSIGNED_INT, null);
      return this._bindTextureDirectly(sF.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(IF), IF
    }, sF.ThinEngine.prototype._setCubeMapTextureParams = function(FF, cF, IF) {
      const KF = this._gl;
      KF.texParameteri(KF.TEXTURE_CUBE_MAP, KF.TEXTURE_MAG_FILTER, KF.LINEAR), KF.texParameteri(KF.TEXTURE_CUBE_MAP, KF.TEXTURE_MIN_FILTER, cF ? KF.LINEAR_MIPMAP_LINEAR : KF.LINEAR), KF.texParameteri(KF.TEXTURE_CUBE_MAP, KF.TEXTURE_WRAP_S, KF.CLAMP_TO_EDGE), KF.texParameteri(KF.TEXTURE_CUBE_MAP, KF.TEXTURE_WRAP_T, KF.CLAMP_TO_EDGE), FF.samplingMode = cF ? 3 : 2, cF && this.getCaps().textureMaxLevel && void 0 !== IF && IF > 0 && (KF.texParameteri(KF.TEXTURE_CUBE_MAP, KF.TEXTURE_MAX_LEVEL, IF), FF._maxLodLevel = IF), this._bindTextureDirectly(KF.TEXTURE_CUBE_MAP, null)
    }, sF.ThinEngine.prototype.createCubeTexture = function(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        uF = arguments.length > 6 ? arguments[6] : void 0,
        oF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        rF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        GF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        kF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        QF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        YF = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        zF = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const BF = this._gl;
      return this.createCubeTextureBase(FF, cF, IF, !!KF, sF, AF, uF, oF, rF, GF, kF, QF, (FF => this._bindTextureDirectly(BF.TEXTURE_CUBE_MAP, FF, !0)), ((FF, cF) => {
        const IF = this.needPOTTextures ? (0, bF.d)(cF[0].width, this._caps.maxCubemapTextureSize) : cF[0].width,
          AF = IF,
          oF = [BF.TEXTURE_CUBE_MAP_POSITIVE_X, BF.TEXTURE_CUBE_MAP_POSITIVE_Y, BF.TEXTURE_CUBE_MAP_POSITIVE_Z, BF.TEXTURE_CUBE_MAP_NEGATIVE_X, BF.TEXTURE_CUBE_MAP_NEGATIVE_Y, BF.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(BF.TEXTURE_CUBE_MAP, FF, !0), this._unpackFlipY(!1);
        const rF = uF ? this._getInternalFormat(uF, FF._useSRGBBuffer) : FF._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : BF.RGBA;
        let GF = uF ? this._getInternalFormat(uF) : BF.RGBA;
        FF._useSRGBBuffer && 1 === this.Lz && (GF = rF);
        for (let KF = 0; KF < oF.length; KF++)
          if (cF[KF].width !== IF || cF[KF].height !== AF) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void iF.e.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = IF, this._workingCanvas.height = AF, this._workingContext.drawImage(cF[KF], 0, 0, cF[KF].width, cF[KF].height, 0, 0, IF, AF), BF.texImage2D(oF[KF], 0, rF, GF, BF.UNSIGNED_BYTE, this._workingCanvas)
          } else BF.texImage2D(oF[KF], 0, rF, GF, BF.UNSIGNED_BYTE, cF[KF]);
        KF || BF.generateMipmap(BF.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(FF, !KF), FF.width = IF, FF.height = AF, FF.isReady = !0, uF && (FF.format = uF), FF.onLoadedObservable.notifyObservers(FF), FF.onLoadedObservable.clear(), sF && sF()
      }), !!YF, zF)
    }, sF.ThinEngine.prototype.generateMipMapsForCubemap = function(FF) {
      let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (FF.generateMipMaps) {
        const IF = this._gl;
        this._bindTextureDirectly(IF.TEXTURE_CUBE_MAP, FF, !0), IF.generateMipmap(IF.TEXTURE_CUBE_MAP), cF && this._bindTextureDirectly(IF.TEXTURE_CUBE_MAP, null)
      }
    });
    IF(43441);
    let QF = !1;
    QF || (QF = !0, sF.ThinEngine.prototype.setDepthStencilTexture = function(FF, cF, IF, KF) {
      void 0 !== FF && (cF && (this._boundUniforms[FF] = cF), IF && IF.depthStencilTexture ? this._setTexture(FF, IF, !1, !0, KF) : this._setTexture(FF, null, void 0, void 0, KF))
    });
    let YF = !1;
    YF || (YF = !0, sF.ThinEngine.prototype.createRenderTargetCubeTexture = function(FF, cF) {
      const IF = this._createHardwareRenderTargetWrapper(!1, !0, FF),
        KF = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...cF
        };
      KF.generateStencilBuffer = KF.generateDepthBuffer && KF.generateStencilBuffer, (1 !== KF.type || this._caps.textureFloatLinearFiltering) && (2 !== KF.type || this._caps.textureHalfFloatLinearFiltering) || (KF.samplingMode = 1);
      const sF = this._gl,
        AF = new uF.e(this, 5);
      this._bindTextureDirectly(sF.TEXTURE_CUBE_MAP, AF, !0);
      const bF = this._getSamplingParameters(KF.samplingMode, KF.generateMipMaps);
      1 !== KF.type || this._caps.textureFloat || (KF.type = 0, iF.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), sF.texParameteri(sF.TEXTURE_CUBE_MAP, sF.TEXTURE_MAG_FILTER, bF.mag), sF.texParameteri(sF.TEXTURE_CUBE_MAP, sF.TEXTURE_MIN_FILTER, bF.min), sF.texParameteri(sF.TEXTURE_CUBE_MAP, sF.TEXTURE_WRAP_S, sF.CLAMP_TO_EDGE), sF.texParameteri(sF.TEXTURE_CUBE_MAP, sF.TEXTURE_WRAP_T, sF.CLAMP_TO_EDGE);
      for (let uF = 0; uF < 6; uF++) sF.texImage2D(sF.TEXTURE_CUBE_MAP_POSITIVE_X + uF, 0, this._getRGBABufferInternalSizedFormat(KF.type, KF.format), FF, FF, 0, this._getInternalFormat(KF.format), this._getWebGLTextureType(KF.type), null);
      const oF = sF.createFramebuffer();
      return this._bindUnboundFramebuffer(oF), IF._depthStencilBuffer = this._setupFramebufferDepthAttachments(KF.generateStencilBuffer, KF.generateDepthBuffer, FF, FF), KF.generateMipMaps && sF.generateMipmap(sF.TEXTURE_CUBE_MAP), this._bindTextureDirectly(sF.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), IF._framebuffer = oF, IF._generateDepthBuffer = KF.generateDepthBuffer, IF._generateStencilBuffer = KF.generateStencilBuffer, AF.width = FF, AF.height = FF, AF.isReady = !0, AF.isCube = !0, AF.samples = 1, AF.generateMipMaps = KF.generateMipMaps, AF.samplingMode = KF.samplingMode, AF.type = KF.type, AF.format = KF.format, this._internalTexturesCache.push(AF), IF.setTextures(AF), IF
    });
    var zF = IF(43446),
      BF = IF(43454);
    let JF = !1;
    JF || (JF = !0, sF.ThinEngine.prototype.createPrefilteredCubeTexture = function(FF, cF, KF, sF) {
      let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        bF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        oF = arguments.length > 6 ? arguments[6] : void 0,
        rF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        GF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        kF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(FF, cF, null, !1, (async FF => {
        if (!FF) return void(AF && AF(null));
        const bF = FF.texture;
        if (GF ? FF.info.sphericalPolynomial && (bF._sphericalPolynomial = FF.info.sphericalPolynomial) : bF._sphericalPolynomial = bF._sphericalPolynomial ?? new zF.f, bF._source = 9, this.getCaps().textureLOD) return void(AF && AF(bF));
        const oF = this._gl,
          rF = FF.width;
        if (!rF) return;
        const {
          DDSTools: kF
        } = await IF.e(658).then((() => IF(56590))), QF = [];
        for (let IF = 0; IF < 3; IF++) {
          const AF = 1 - IF / 2,
            GF = sF,
            YF = Math.log2(rF) * KF + sF,
            zF = GF + (YF - GF) * AF,
            JF = Math.round(Math.min(Math.max(zF, 0), YF)),
            SF = new uF.e(this, 2);
          if (SF.type = bF.type, SF.format = bF.format, SF.width = Math.pow(2, Math.max(Math.log2(rF) - JF, 0)), SF.height = SF.width, SF.isCube = !0, SF._cachedWrapU = 0, SF._cachedWrapV = 0, this._bindTextureDirectly(oF.TEXTURE_CUBE_MAP, SF, !0), SF.samplingMode = 2, oF.texParameteri(oF.TEXTURE_CUBE_MAP, oF.TEXTURE_MAG_FILTER, oF.LINEAR), oF.texParameteri(oF.TEXTURE_CUBE_MAP, oF.TEXTURE_MIN_FILTER, oF.LINEAR), oF.texParameteri(oF.TEXTURE_CUBE_MAP, oF.TEXTURE_WRAP_S, oF.CLAMP_TO_EDGE), oF.texParameteri(oF.TEXTURE_CUBE_MAP, oF.TEXTURE_WRAP_T, oF.CLAMP_TO_EDGE), FF.isDDS) {
            const cF = FF.info,
              IF = FF.data;
            this._unpackFlipY(cF.isCompressed), kF.UploadDDSLevels(this, SF, IF, cF, !0, 6, JF)
          } else iF.e.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(oF.TEXTURE_CUBE_MAP, null);
          const VF = new BF.e(cF);
          VF._isCube = !0, VF._texture = SF, SF.isReady = !0, QF.push(VF)
        }
        bF._lodTextureHigh = QF[2], bF._lodTextureMid = QF[1], bF._lodTextureLow = QF[0], AF && AF(bF)
      }), bF, oF, rF, GF, KF, sF, null, void 0, !1, kF)
    });
    var SF = IF(43384);
    let VF = !1;
    VF || (VF = !0, sF.ThinEngine.prototype.createUniformBuffer = function(FF, cF) {
      const IF = this._gl.createBuffer();
      if (!IF) throw new Error("Unable to create uniform buffer");
      const KF = new SF.e(IF);
      return this.bindUniformBuffer(KF), FF instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, FF, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(FF), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), KF.references = 1, KF
    }, sF.ThinEngine.prototype.createDynamicUniformBuffer = function(FF, cF) {
      const IF = this._gl.createBuffer();
      if (!IF) throw new Error("Unable to create dynamic uniform buffer");
      const KF = new SF.e(IF);
      return this.bindUniformBuffer(KF), FF instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, FF, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(FF), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), KF.references = 1, KF
    }, sF.ThinEngine.prototype.updateUniformBuffer = function(FF, cF, IF, KF) {
      this.bindUniformBuffer(FF), void 0 === IF && (IF = 0), void 0 === KF ? cF instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, IF, cF) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, IF, new Float32Array(cF)) : cF instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, cF.subarray(IF, IF + KF)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(cF).subarray(IF, IF + KF)), this.bindUniformBuffer(null)
    }, sF.ThinEngine.prototype.bindUniformBuffer = function(FF) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, FF ? FF.underlyingResource : null)
    }, sF.ThinEngine.prototype.bindUniformBufferBase = function(FF, cF, IF) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, cF, FF ? FF.underlyingResource : null)
    }, sF.ThinEngine.prototype.bindUniformBlock = function(FF, cF, IF) {
      const KF = FF.program,
        sF = this._gl.getUniformBlockIndex(KF, cF);
      4294967295 !== sF && this._gl.uniformBlockBinding(KF, sF, IF)
    });
    var tF = IF(43328),
      RF = IF(43364);
    let pF = !1;
    pF || (pF = !0, RF.e.prototype.displayLoadingUI = function() {
      if (!(0, tF.k)()) return;
      const FF = this.loadingScreen;
      FF && FF.displayLoadingUI()
    }, RF.e.prototype.hideLoadingUI = function() {
      if (!(0, tF.k)()) return;
      const FF = this._loadingScreen;
      FF && FF.hideLoadingUI()
    }, Object.defineProperty(RF.e.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = RF.e.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(FF) {
        this._loadingScreen = FF
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(RF.e.prototype, "loadingUIText", {
      set: function(FF) {
        this.loadingScreen.loadingUIText = FF
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(RF.e.prototype, "loadingUIBackgroundColor", {
      set: function(FF) {
        this.loadingScreen.loadingUIBackgroundColor = FF
      },
      enumerable: !0,
      configurable: !0
    })), (0, IF(43417).b)();
    let fF = !1;
    fF || (fF = !0, RF.e.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, RF.e.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, RF.e.prototype.setDepthFunction = function(FF) {
      this._depthCullingState.depthFunc = FF
    }, RF.e.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, RF.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, RF.e.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, RF.e.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, RF.e.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, RF.e.prototype.setDepthWrite = function(FF) {
      this._depthCullingState.depthMask = FF
    }, RF.e.prototype.setAlphaConstants = function(FF, cF, IF, KF) {
      this._alphaState.setAlphaBlendConstants(FF, cF, IF, KF)
    }, RF.e.prototype.getAlphaMode = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[FF]
    }, RF.e.prototype.getAlphaEquation = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[FF]
    });
    let MF = !1;
    MF || (MF = !0, RF.e.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, RF.e.prototype.setStencilBuffer = function(FF) {
      this._stencilState.stencilTest = FF
    }, RF.e.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, RF.e.prototype.setStencilMask = function(FF) {
      this._stencilState.stencilMask = FF
    }, RF.e.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, RF.e.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, RF.e.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, RF.e.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, RF.e.prototype.setStencilFunction = function(FF) {
      this._stencilState.stencilFunc = FF
    }, RF.e.prototype.setStencilBackFunction = function(FF) {
      this._stencilState.stencilBackFunc = FF
    }, RF.e.prototype.setStencilFunctionReference = function(FF) {
      this._stencilState.stencilFuncRef = FF
    }, RF.e.prototype.setStencilFunctionMask = function(FF) {
      this._stencilState.stencilFuncMask = FF
    }, RF.e.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, RF.e.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, RF.e.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, RF.e.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, RF.e.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, RF.e.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, RF.e.prototype.setStencilOperationFail = function(FF) {
      this._stencilState.stencilOpStencilFail = FF
    }, RF.e.prototype.setStencilBackOperationFail = function(FF) {
      this._stencilState.stencilBackOpStencilFail = FF
    }, RF.e.prototype.setStencilOperationDepthFail = function(FF) {
      this._stencilState.stencilOpDepthFail = FF
    }, RF.e.prototype.setStencilBackOperationDepthFail = function(FF) {
      this._stencilState.stencilBackOpDepthFail = FF
    }, RF.e.prototype.setStencilOperationPass = function(FF) {
      this._stencilState.stencilOpStencilDepthPass = FF
    }, RF.e.prototype.setStencilBackOperationPass = function(FF) {
      this._stencilState.stencilBackOpStencilDepthPass = FF
    }, RF.e.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, RF.e.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    IF(43495);
    let eF = !1;
    eF || (eF = !0, RF.e.prototype.createDepthStencilTexture = function(FF, cF, IF) {
      if (cF.isCube) {
        const IF = FF.width || FF;
        return this._createDepthStencilCubeTexture(IF, cF)
      }
      return this._createDepthStencilTexture(FF, cF, IF)
    });
    IF(43504), IF(43534);
    let DF = !1;
    DF || (DF = !0, sF.ThinEngine.prototype.enableScissor = function(FF, cF, IF, KF) {
      const sF = this._gl;
      sF.enable(sF.SCISSOR_TEST), sF.scissor(FF, cF, IF, KF)
    }, sF.ThinEngine.prototype.disableScissor = function() {
      const FF = this._gl;
      FF.disable(FF.SCISSOR_TEST)
    })
  },
  43288: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => RF
    });
    var KF = IF(43296),
      sF = IF(40093),
      AF = IF(43307),
      uF = IF(43371);
    class iF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new bF(FF)
      }
      sampleFrame() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.e.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const cF = FF - this._lastFrameTimeMs;
            this._rollingFrameTime.add(cF)
          }
          this._lastFrameTimeMs = FF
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
        const FF = this._rollingFrameTime.history(0);
        return 0 === FF ? 0 : 1e3 / FF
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
    class bF {
      constructor(FF) {
        this._samples = new Array(FF), this.reset()
      }
      add(FF) {
        let cF;
        if (this.isSaturated()) {
          const FF = this._samples[this._pos];
          cF = FF - this.average, this.average -= cF / (this._sampleCount - 1), this._m2 -= cF * (FF - this.average)
        } else this._sampleCount++;
        cF = FF - this.average, this.average += cF / this._sampleCount, this._m2 += cF * (FF - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = FF, this._pos++, this._pos %= this._samples.length
      }
      history(FF) {
        if (FF >= this._sampleCount || FF >= this._samples.length) return 0;
        const cF = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(cF - FF)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(FF) {
        const cF = this._samples.length;
        return (FF % cF + cF) % cF
      }
    }
    var oF = IF(43384),
      rF = IF(41720),
      GF = IF(43408),
      kF = IF(43364),
      QF = IF(43328);

    function YF(FF) {
      const cF = function(FF) {
        if (!(0, QF.d)() || !document.body) return null;
        const cF = document.createElement("span");
        cF.textContent = "Hg", cF.style.font = FF;
        const IF = document.createElement("div");
        IF.style.display = "inline-block", IF.style.width = "1px", IF.style.height = "0px", IF.style.verticalAlign = "bottom";
        const KF = document.createElement("div");
        let sF, AF;
        KF.style.whiteSpace = "nowrap", KF.appendChild(cF), KF.appendChild(IF), document.body.appendChild(KF);
        try {
          AF = IF.getBoundingClientRect().top - cF.getBoundingClientRect().top, IF.style.verticalAlign = "baseline", sF = IF.getBoundingClientRect().top - cF.getBoundingClientRect().top
        } finally {
          document.body.removeChild(KF)
        }
        const uF = {
          ascent: sF,
          height: AF,
          descent: AF - sF
        };
        return zF(uF) ? uF : null
      }(FF);
      if (cF) return cF;
      const IF = function(FF) {
        let cF = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? cF = new OffscreenCanvas(64, 64) : (0, QF.d)() && "function" === typeof document.createElement && (cF = document.createElement("canvas"), cF.width = 64, cF.height = 64);
          const IF = cF?.getContext("2d");
          if (!IF) return null;
          IF.font = FF;
          const KF = IF.measureText("Hg"),
            sF = Number(KF.actualBoundingBoxAscent ?? KF.fontBoundingBoxAscent),
            AF = Number(KF.actualBoundingBoxDescent ?? KF.fontBoundingBoxDescent),
            uF = {
              ascent: sF,
              height: sF + AF,
              descent: AF
            };
          return zF(uF) ? uF : null
        } catch {
          return null
        } finally {
          const FF = cF;
          "function" === typeof FF?.dispose && FF.dispose()
        }
      }(FF);
      return IF || function(FF) {
        const cF = Math.max(1, function(FF) {
            const cF = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(FF || ""));
            return cF ? Number(cF[1]) : 16
          }(FF)),
          IF = .8 * cF,
          KF = .2 * cF;
        return {
          ascent: IF,
          height: IF + KF,
          descent: KF
        }
      }(FF)
    }

    function zF(FF) {
      return Number.isFinite(FF.ascent) && Number.isFinite(FF.height) && Number.isFinite(FF.descent) && FF.height > 0
    }

    function BF(FF) {
      if (FF.requestPointerLock) {
        const cF = FF.requestPointerLock();
        cF instanceof Promise ? cF.then((() => {
          FF.focus()
        })).catch((() => {})) : FF.focus()
      }
    }
    var JF = IF(43413),
      SF = IF(43358),
      VF = IF(43417),
      tF = IF(43425);
    class RF extends AF.ThinEngine {
      static get NpmPackage() {
        return kF.e.NpmPackage
      }
      static get Version() {
        return kF.e.Version
      }
      static get Instances() {
        return sF.e.Instances
      }
      static get LastCreatedEngine() {
        return sF.e.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return sF.e.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(FF) {
        return kF.e.DefaultLoadingScreenFactory(FF)
      }
      get _supportsHardwareTextureRescaling() {
        return !!RF._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, VF.b)(), (0, tF.c)(), super(FF, cF, IF, KF), this._performanceMonitor = new iF, this._drawCalls = new JF.c, FF && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(FF) {
        super._sharedInit(FF),
          function(FF, cF, IF) {
            FF._onCanvasFocus = () => {
              FF.onCanvasFocusObservable.notifyObservers(FF)
            }, FF._onCanvasBlur = () => {
              FF.onCanvasBlurObservable.notifyObservers(FF)
            }, FF._onCanvasContextMenu = cF => {
              FF.disableContextMenu && cF.preventDefault()
            }, cF.addEventListener("focus", FF._onCanvasFocus), cF.addEventListener("blur", FF._onCanvasBlur), cF.addEventListener("contextmenu", FF._onCanvasContextMenu), FF._onBlur = () => {
              FF.disablePerformanceMonitorInBackground && FF.performanceMonitor.disable(), FF._windowIsBackground = !0
            }, FF._onFocus = () => {
              FF.disablePerformanceMonitorInBackground && FF.performanceMonitor.enable(), FF._windowIsBackground = !1
            }, FF._onCanvasPointerOut = IF => {
              document.elementFromPoint(IF.clientX, IF.clientY) !== cF && FF.onCanvasPointerOutObservable.notifyObservers(IF)
            };
            const KF = FF.getHostWindow();
            KF && "function" === typeof KF.addEventListener && (KF.addEventListener("blur", FF._onBlur), KF.addEventListener("focus", FF._onFocus)), cF.addEventListener("pointerout", FF._onCanvasPointerOut), IF.doNotHandleTouchAction || function(FF) {
              FF && FF.setAttribute && (FF.setAttribute("touch-action", "none"), FF.style.touchAction = "none", FF.style.webkitTapHighlightColor = "transparent")
            }(cF), !kF.e.audioEngine && IF.audioEngine && kF.e.AudioEngineFactory && (kF.e.audioEngine = kF.e.AudioEngineFactory(FF.getRenderingCanvas(), FF.getAudioContext(), FF.getAudioDestination())), (0, QF.d)() && (FF._onFullscreenChange = () => {
              FF.isFullscreen = !!document.fullscreenElement, FF.isFullscreen && FF._pointerLockRequested && cF && BF(cF)
            }, document.addEventListener("fullscreenchange", FF._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", FF._onFullscreenChange, !1), FF._onPointerLockChange = () => {
              FF.isPointerLock = document.pointerLockElement === cF
            }, document.addEventListener("pointerlockchange", FF._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", FF._onPointerLockChange, !1)), FF.enableOfflineSupport = void 0 !== kF.e.OfflineProviderFactory, FF._deterministicLockstep = !!IF.deterministicLockstep, FF._lockstepMaxSteps = IF.lockstepMaxSteps || 0, FF._timeStep = IF.timeStep || 1 / 60
          }(this, FF, this._creationOptions)
      }
      resizeImageBitmap(FF, cF, IF) {
        return function(FF, cF, IF, KF) {
          const sF = FF.createCanvas(IF, KF).getContext("2d");
          if (!sF) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return sF.drawImage(cF, 0, 0), sF.getImageData(0, 0, IF, KF).data
        }(this, FF, cF, IF)
      }
      async _createImageBitmapFromSource(FF, cF) {
        return await async function(FF, cF, IF) {
          return await new Promise(((KF, sF) => {
            const AF = new Image;
            AF.onload = () => {
              AF.decode().then((() => {
                FF.createImageBitmap(AF, IF).then((FF => {
                  KF(FF)
                }))
              }))
            }, AF.onerror = () => {
              sF(`Error loading image ${AF.src}`)
            }, AF.src = cF
          }))
        }(this, FF, cF)
      }
      switchFullscreen(FF) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(FF)
      }
      enterFullscreen(FF) {
        this.isFullscreen || (this._pointerLockRequested = FF, this._renderingCanvas && function(FF) {
          const cF = FF.requestFullscreen || FF.webkitRequestFullscreen;
          cF && cF.call(FF)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const FF = document;
          document.exitFullscreen ? document.exitFullscreen() : FF.webkitCancelFullScreen && FF.webkitCancelFullScreen()
        }()
      }
      setDitheringState(FF) {
        FF ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(FF) {
        FF ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(FF, cF, IF, KF) {
        const sF = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(FF, cF, IF, KF), sF
      }
      scissorClear(FF, cF, IF, KF, sF) {
        this.enableScissor(FF, cF, IF, KF), this.clear(sF, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(FF) {
        const cF = this._gl.getAttachedShaders(FF);
        return cF ? this._gl.getShaderSource(cF[0]) : null
      }
      getFragmentShaderSource(FF) {
        const cF = this._gl.getAttachedShaders(FF);
        return cF ? this._gl.getShaderSource(cF[1]) : null
      }
      set framebufferDimensionsObject(FF) {
        this._framebufferDimensionsObject = FF, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const FF of this.scenes) FF.resetCachedMaterial(), FF._rebuildGeometries();
        for (const FF of this._virtualScenes) FF.resetCachedMaterial(), FF._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(FF) {
        return YF(FF)
      }
      enterPointerlock() {
        this._renderingCanvas && BF(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      cL() {
        this._measureFps(), super.cL()
      }
      _deletePipelineContext(FF) {
        const cF = FF;
        cF && cF.program && cF.transformFeedback && (this.deleteTransformFeedback(cF.transformFeedback), cF.transformFeedback = null), super._deletePipelineContext(FF)
      }
      createShaderProgram(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        sF = sF || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const uF = super.createShaderProgram(FF, cF, IF, KF, sF, AF);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), uF
      }
      _createShaderProgram(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const AF = KF.createProgram();
        if (FF.program = AF, !AF) throw new Error("Unable to create program");
        if (KF.attachShader(AF, cF), KF.attachShader(AF, IF), this.Lz > 1 && sF) {
          const cF = this.createTransformFeedback();
          this.bindTransformFeedback(cF), this.setTranformFeedbackVaryings(AF, sF), FF.transformFeedback = cF
        }
        return KF.linkProgram(AF), this.Lz > 1 && sF && this.bindTransformFeedback(null), FF.context = KF, FF.vertexShader = cF, FF.fragmentShader = IF, FF.isParallelCompiled || this._finalizePipelineContext(FF), AF
      }
      _releaseTexture(FF) {
        super._releaseTexture(FF)
      }
      _releaseRenderTargetWrapper(FF) {
        super._releaseRenderTargetWrapper(FF);
        for (const cF of this.scenes) {
          for (const IF of cF.postProcesses) IF._outputTexture === FF && (IF._outputTexture = null);
          for (const IF of cF.cameras)
            for (const cF of IF._postProcesses) cF && cF._outputTexture === FF && (cF._outputTexture = null)
        }
      }
      _rescaleTexture(FF, cF, IF, KF, sF) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const AF = this.createRenderTargetTexture({
          width: cF.width,
          height: cF.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && RF._RescalePostProcessFactory && (this._rescalePostProcess = RF._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const uF = () => {
              this._rescalePostProcess.onApply = function(cF) {
                cF._bindTexture("textureSampler", FF)
              };
              let uF = IF;
              uF || (uF = this.scenes[this.scenes.length - 1]), uF.postProcessManager.directRender([this._rescalePostProcess], AF, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, cF, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, KF, 0, 0, cF.width, cF.height, 0), this.unBindFramebuffer(AF), AF.dispose(), sF && sF()
            },
            iF = this._rescalePostProcess.getEffect();
          iF ? iF.executeWhenCompiled(uF) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((FF => {
            FF.executeWhenCompiled(uF)
          }))
        }
      }
      wrapWebGLTexture(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const uF = new GF.b(FF, this._gl),
          iF = new KF.e(this, 15, !0);
        return iF._hardwareTexture = uF, iF.baseWidth = sF, iF.baseHeight = AF, iF.width = sF, iF.height = AF, iF.isReady = !0, iF.useMipMaps = cF, this.updateTextureSamplingMode(IF, iF), iF
      }
      updateWrappedWebGLTexture(FF, cF) {
        if (15 !== FF.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const KF of this._renderTargetWrapperCache)
          if (KF.textures?.includes(FF)) {
            if (KF.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (KF._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } FF._hardwareTexture = new GF.b(cF, this._gl), FF.isReady = !0, FF._cachedCoordinatesMode = null, FF._cachedWrapU = null, FF._cachedWrapV = null, FF._cachedWrapR = null, FF._cachedAnisotropicFilteringLevel = null;
        for (const KF in this._boundTexturesCache) this._boundTexturesCache[KF] === FF && (this._boundTexturesCache[KF] = null);
        this.updateTextureSamplingMode(FF.samplingMode, FF);
        const IF = this._gl;
        for (const KF of this._renderTargetWrapperCache) {
          if (KF.texture !== FF) continue;
          const sF = KF,
            AF = KF.samples,
            uF = AF > 1;
          sF._framebuffer && IF.deleteFramebuffer(sF._framebuffer), !uF && sF._depthStencilBuffer && (IF.deleteRenderbuffer(sF._depthStencilBuffer), sF._depthStencilBuffer = null);
          const iF = this._currentFramebuffer,
            bF = IF.createFramebuffer();
          this._bindUnboundFramebuffer(bF), IF.framebufferTexture2D(IF.FRAMEBUFFER, IF.COLOR_ATTACHMENT0, IF.TEXTURE_2D, cF, 0), uF || (sF._depthStencilBuffer = this._setupFramebufferDepthAttachments(KF._generateStencilBuffer, KF._generateDepthBuffer, KF.width, KF.height)), this._bindUnboundFramebuffer(iF), sF._framebuffer = bF, uF && (KF._samples = 1, this.updateRenderTargetTextureSampleCount(sF, AF))
        }
      }
      _uploadImageToTexture(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sF = this._gl,
          AF = this._getWebGLTextureType(FF.type),
          uF = this._getInternalFormat(FF.format),
          iF = this._getRGBABufferInternalSizedFormat(FF.type, uF),
          bF = FF.isCube ? sF.TEXTURE_CUBE_MAP : sF.TEXTURE_2D;
        this._bindTextureDirectly(bF, FF, !0), this._unpackFlipY(FF.invertY);
        let oF = sF.TEXTURE_2D;
        FF.isCube && (oF = sF.TEXTURE_CUBE_MAP_POSITIVE_X + IF), sF.texImage2D(oF, KF, iF, uF, AF, cF), this._bindTextureDirectly(bF, null, !0)
      }
      updateTextureComparisonFunction(FF, cF) {
        if (1 === this.Lz) return void rF.e.Error("WebGL 1 does not support texture comparison.");
        const IF = this._gl;
        FF.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, FF, !0), 0 === cF ? (IF.texParameteri(IF.TEXTURE_CUBE_MAP, IF.TEXTURE_COMPARE_FUNC, 515), IF.texParameteri(IF.TEXTURE_CUBE_MAP, IF.TEXTURE_COMPARE_MODE, IF.NONE)) : (IF.texParameteri(IF.TEXTURE_CUBE_MAP, IF.TEXTURE_COMPARE_FUNC, cF), IF.texParameteri(IF.TEXTURE_CUBE_MAP, IF.TEXTURE_COMPARE_MODE, IF.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, FF, !0), 0 === cF ? (IF.texParameteri(IF.TEXTURE_2D, IF.TEXTURE_COMPARE_FUNC, 515), IF.texParameteri(IF.TEXTURE_2D, IF.TEXTURE_COMPARE_MODE, IF.NONE)) : (IF.texParameteri(IF.TEXTURE_2D, IF.TEXTURE_COMPARE_FUNC, cF), IF.texParameteri(IF.TEXTURE_2D, IF.TEXTURE_COMPARE_MODE, IF.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), FF._comparisonFunction = cF
      }
      createInstancesBuffer(FF) {
        const cF = this._gl.createBuffer();
        if (!cF) throw new Error("Unable to create instance buffer");
        const IF = new oF.e(cF);
        return IF.capacity = FF, this.bindArrayBuffer(IF), this._gl.bufferData(this._gl.ARRAY_BUFFER, FF, this._gl.DYNAMIC_DRAW), IF.references = 1, IF
      }
      deleteInstancesBuffer(FF) {
        this._gl.deleteBuffer(FF)
      }
      async _clientWaitAsync(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const KF = this._gl;
        return await new Promise(((sF, AF) => {
          (0, SF.c)((() => {
            const IF = KF.clientWaitSync(FF, cF, 0);
            if (IF == KF.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return IF != KF.TIMEOUT_EXPIRED
          }), sF, AF, IF)
        }))
      }
      _readPixelsAsync(FF, cF, IF, KF, sF, AF, uF) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const iF = this._gl,
          bF = iF.createBuffer();
        iF.bindBuffer(iF.PIXEL_PACK_BUFFER, bF), iF.bufferData(iF.PIXEL_PACK_BUFFER, uF.byteLength, iF.STREAM_READ), iF.readPixels(FF, cF, IF, KF, sF, AF, 0), iF.bindBuffer(iF.PIXEL_PACK_BUFFER, null);
        const oF = iF.fenceSync(iF.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return oF ? (iF.flush(), this._clientWaitAsync(oF, 0, 10).then((() => (iF.deleteSync(oF), iF.bindBuffer(iF.PIXEL_PACK_BUFFER, bF), iF.getBufferSubData(iF.PIXEL_PACK_BUFFER, 0, uF), iF.bindBuffer(iF.PIXEL_PACK_BUFFER, null), iF.deleteBuffer(bF), uF)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(FF, cF) {
            1 === sF.e.Instances.length && kF.e.audioEngine && (kF.e.audioEngine.dispose(), kF.e.audioEngine = null);
            const IF = FF.getHostWindow();
            IF && "function" === typeof IF.removeEventListener && (IF.removeEventListener("blur", FF._onBlur), IF.removeEventListener("focus", FF._onFocus)), cF && (cF.removeEventListener("focus", FF._onCanvasFocus), cF.removeEventListener("blur", FF._onCanvasBlur), cF.removeEventListener("pointerout", FF._onCanvasPointerOut), cF.removeEventListener("contextmenu", FF._onCanvasContextMenu)), (0, QF.d)() && (document.removeEventListener("fullscreenchange", FF._onFullscreenChange), document.removeEventListener("mozfullscreenchange", FF._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", FF._onFullscreenChange), document.removeEventListener("msfullscreenchange", FF._onFullscreenChange), document.removeEventListener("pointerlockchange", FF._onPointerLockChange), document.removeEventListener("mspointerlockchange", FF._onPointerLockChange), document.removeEventListener("mozpointerlockchange", FF._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", FF._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    RF.ALPHA_DISABLE = 0, RF.ALPHA_ADD = 1, RF.ALPHA_COMBINE = 2, RF.ALPHA_SUBTRACT = 3, RF.ALPHA_MULTIPLY = 4, RF.ALPHA_MAXIMIZED = 5, RF.ALPHA_ONEONE = 6, RF.ALPHA_PREMULTIPLIED = 7, RF.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, RF.ALPHA_INTERPOLATE = 9, RF.ALPHA_SCREENMODE = 10, RF.DELAYLOADSTATE_NONE = 0, RF.DELAYLOADSTATE_LOADED = 1, RF.DELAYLOADSTATE_LOADING = 2, RF.DELAYLOADSTATE_NOTLOADED = 4, RF.NEVER = 512, RF.ALWAYS = 519, RF.LESS = 513, RF.EQUAL = 514, RF.LEQUAL = 515, RF.GREATER = 516, RF.GEQUAL = 518, RF.NOTEQUAL = 517, RF.KEEP = 7680, RF.REPLACE = 7681, RF.INCR = 7682, RF.DECR = 7683, RF.INVERT = 5386, RF.INCR_WRAP = 34055, RF.DECR_WRAP = 34056, RF.TEXTURE_CLAMP_ADDRESSMODE = 0, RF.TEXTURE_WRAP_ADDRESSMODE = 1, RF.TEXTURE_MIRROR_ADDRESSMODE = 2, RF.TEXTUREFORMAT_ALPHA = 0, RF.TEXTUREFORMAT_LUMINANCE = 1, RF.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, RF.TEXTUREFORMAT_RGB = 4, RF.TEXTUREFORMAT_RGBA = 5, RF.TEXTUREFORMAT_RED = 6, RF.TEXTUREFORMAT_R = 6, RF.TEXTUREFORMAT_R16_UNORM = 33322, RF.TEXTUREFORMAT_RG16_UNORM = 33324, RF.TEXTUREFORMAT_RGB16_UNORM = 32852, RF.TEXTUREFORMAT_RGBA16_UNORM = 32859, RF.TEXTUREFORMAT_R16_SNORM = 36760, RF.TEXTUREFORMAT_RG16_SNORM = 36761, RF.TEXTUREFORMAT_RGB16_SNORM = 36762, RF.TEXTUREFORMAT_RGBA16_SNORM = 36763, RF.TEXTUREFORMAT_RG = 7, RF.TEXTUREFORMAT_RED_INTEGER = 8, RF.TEXTUREFORMAT_R_INTEGER = 8, RF.TEXTUREFORMAT_RG_INTEGER = 9, RF.TEXTUREFORMAT_RGB_INTEGER = 10, RF.TEXTUREFORMAT_RGBA_INTEGER = 11, RF.TEXTURETYPE_UNSIGNED_BYTE = 0, RF.TEXTURETYPE_UNSIGNED_INT = 0, RF.TEXTURETYPE_FLOAT = 1, RF.TEXTURETYPE_HALF_FLOAT = 2, RF.TEXTURETYPE_BYTE = 3, RF.TEXTURETYPE_SHORT = 4, RF.TEXTURETYPE_UNSIGNED_SHORT = 5, RF.TEXTURETYPE_INT = 6, RF.TEXTURETYPE_UNSIGNED_INTEGER = 7, RF.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, RF.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, RF.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, RF.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, RF.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, RF.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, RF.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, RF.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, RF.TEXTURE_NEAREST_SAMPLINGMODE = 1, RF.TEXTURE_BILINEAR_SAMPLINGMODE = 2, RF.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, RF.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, RF.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, RF.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, RF.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, RF.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, RF.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, RF.TEXTURE_NEAREST_LINEAR = 7, RF.TEXTURE_NEAREST_NEAREST = 1, RF.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, RF.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, RF.TEXTURE_LINEAR_LINEAR = 2, RF.TEXTURE_LINEAR_NEAREST = 12, RF.TEXTURE_EXPLICIT_MODE = 0, RF.TEXTURE_SPHERICAL_MODE = 1, RF.TEXTURE_PLANAR_MODE = 2, RF.TEXTURE_CUBIC_MODE = 3, RF.TEXTURE_PROJECTION_MODE = 4, RF.TEXTURE_SKYBOX_MODE = 5, RF.TEXTURE_INVCUBIC_MODE = 6, RF.TEXTURE_EQUIRECTANGULAR_MODE = 7, RF.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, RF.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, RF.SCALEMODE_FLOOR = 1, RF.SCALEMODE_NEAREST = 2, RF.SCALEMODE_CEILING = 3
  },
  43443: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(43410);
    class sF {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(FF) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = FF, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, FF && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, KF.b)(FF.format))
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
      getBaseArrayLayer(FF) {
        if (!this._textures) return -1;
        const cF = this._textures[FF],
          IF = this._layerIndices?.[FF] ?? 0,
          KF = this._faceIndices?.[FF] ?? 0;
        return cF.isCube ? 6 * IF + KF : cF.is3D ? 0 : IF
      }
      get samples() {
        return this._samples
      }
      setSamples(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === FF && !IF) return FF;
        const KF = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, FF, cF) : this._engine.updateRenderTargetTextureSampleCount(this, FF);
        return this._samples = FF, KF
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(FF, cF, IF, KF, sF) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = FF, this._isCube = cF, this._size = IF, this._engine = KF, this._depthStencilTexture = null, this.label = sF
      }
      setTextures(FF) {
        Array.isArray(FF) ? this._textures = FF : this._textures = FF ? [FF] : null
      }
      setTexture(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[cF] !== FF && (this._textures[cF] && IF && this._textures[cF].dispose(), this._textures[cF] = FF)
      }
      setLayerAndFaceIndices(FF, cF) {
        this._layerIndices = FF, this._faceIndices = cF
      }
      setLayerAndFaceIndex() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== cF && cF >= 0 && (this._layerIndices[FF] = cF), void 0 !== IF && IF >= 0 && (this._faceIndices[FF] = IF)
      }
      createDepthStencilTexture() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          AF = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = IF, this._depthStencilTextureLabel = AF, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: cF,
          comparisonFunction: FF,
          generateStencil: IF,
          isCube: this._isCube,
          samples: KF,
          depthTextureFormat: sF,
          label: AF
        }, this), this._depthStencilTexture
      }
      _shareDepth(FF) {
        this.shareDepth(FF)
      }
      shareDepth(FF) {
        this._depthStencilTexture && (FF._depthStencilTexture && FF._depthStencilTexture.dispose(), FF._depthStencilTexture = this._depthStencilTexture, FF._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(FF) {
        this.texture && this.texture._swapAndDie(FF), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let FF = null;
        if (this._isMulti) {
          const cF = this.textures;
          if (cF && cF.length > 0) {
            let IF = !1,
              KF = cF.length,
              sF = -1;
            const AF = cF[cF.length - 1]._source;
            14 !== AF && 12 !== AF || (IF = !0, sF = cF[cF.length - 1].format, KF--);
            const uF = [],
              iF = [],
              bF = [],
              oF = [],
              rF = [],
              GF = [],
              kF = [],
              QF = {};
            for (let FF = 0; FF < KF; ++FF) {
              const IF = cF[FF];
              uF.push(IF.samplingMode), iF.push(IF.type), bF.push(IF.format);
              void 0 !== QF[IF.uniqueId] ? (oF.push(-1), kF.push(0)) : (QF[IF.uniqueId] = FF, IF.is2DArray ? (oF.push(35866), kF.push(IF.depth)) : IF.isCube ? (oF.push(34067), kF.push(0)) : IF.is3D ? (oF.push(32879), kF.push(IF.depth)) : (oF.push(3553), kF.push(0))), this._faceIndices && rF.push(this._faceIndices[FF] ?? 0), this._layerIndices && GF.push(this._layerIndices[FF] ?? 0)
            }
            const YF = {
                samplingModes: uF,
                generateMipMaps: cF[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: IF,
                depthTextureFormat: sF,
                types: iF,
                formats: bF,
                woF: KF,
                targetTypes: oF,
                faceIndex: rF,
                layerIndex: GF,
                layerCounts: kF,
                label: this.label
              },
              zF = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            FF = this._engine.createMultipleRenderTarget(zF, YF);
            for (let BF = 0; BF < KF; ++BF) {
              if (-1 !== oF[BF]) continue;
              const IF = QF[cF[BF].uniqueId];
              FF.setTexture(FF.textures[IF], BF)
            }
          }
        } else {
          const cF = {};
          if (cF.generateDepthBuffer = this._generateDepthBuffer, cF.generateMipMaps = this.texture?.generateMipMaps ?? !1, cF.generateStencilBuffer = this._generateStencilBuffer, cF.samplingMode = this.texture?.samplingMode, cF.type = this.texture?.type, cF.format = this.texture?.format, cF.noColorAttachment = !this._textures, cF.label = this.label, this.isCube) FF = this._engine.createRenderTargetCubeTexture(this.width, cF);
          else {
            const IF = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            FF = this._engine.createRenderTargetTexture(IF, cF)
          }
          FF.texture && (FF.texture.isReady = !0)
        }
        return FF
      }
      _swapRenderTargetWrapper(FF) {
        if (this._textures && FF._textures)
          for (let cF = 0; cF < this._textures.length; ++cF) this._textures[cF]._swapAndDie(FF._textures[cF], !1), FF._textures[cF].isReady = !0;
        this._depthStencilTexture && FF._depthStencilTexture && (this._depthStencilTexture._swapAndDie(FF._depthStencilTexture), FF._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const FF = this._cloneRenderTargetWrapper();
        if (FF) {
          if (this._depthStencilTexture) {
            const cF = this._depthStencilTexture.samplingMode,
              IF = this._depthStencilTexture.format,
              KF = 2 === cF || 3 === cF || 11 === cF;
            FF.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, KF, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, IF, this._depthStencilTextureLabel)
          }
          this.samples > 1 && FF.setSamples(this.samples), FF._swapRenderTargetWrapper(this), FF.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let FF = 0; FF < this._textures.length; ++FF) this._textures[FF].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  43889: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      static get ForceFullSceneLoadingForIncremental() {
        return KF._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(FF) {
        KF._ForceFullSceneLoadingForIncremental = FF
      }
      static get ShowLoadingScreen() {
        return KF._ShowLoadingScreen
      }
      static set ShowLoadingScreen(FF) {
        KF._ShowLoadingScreen = FF
      }
      static get loggingLevel() {
        return KF._LoggingLevel
      }
      static set loggingLevel(FF) {
        KF._LoggingLevel = FF
      }
      static get CleanBoneMatrixWeights() {
        return KF._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(FF) {
        KF._CleanBoneMatrixWeights = FF
      }
    }
    KF._ForceFullSceneLoadingForIncremental = !1, KF._ShowLoadingScreen = !0, KF._CleanBoneMatrixWeights = !1, KF._LoggingLevel = 0
  },
  43537: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(41720);
    const sF = new Map;

    function AF(FF, cF) {
      (function(FF) {
        return sF.delete(FF)
      })(FF) && KF.e.Warn(`Extension with the name '${FF}' already exists`), sF.set(FF, cF)
    }

    function uF(FF, cF) {
      "image/ktx" !== cF && "image/ktx2" !== cF || (FF = ".ktx"), sF.has(FF) || (FF.endsWith(".ies") && AF(".ies", (async () => await IF.e(661).then((() => IF(56601))).then((FF => new FF._IESTextureLoader)))), FF.endsWith(".dds") && AF(".dds", (async () => await IF.e(659).then((() => IF(56608))).then((FF => new FF._DDSTextureLoader)))), FF.endsWith(".basis") && AF(".basis", (async () => await IF.e(662).then((() => IF(56612))).then((FF => new FF._BasisTextureLoader)))), FF.endsWith(".env") && AF(".env", (async () => await Promise.all([IF.e(663), IF.e(660)]).then((() => IF(56619))).then((FF => new FF._ENVTextureLoader)))), FF.endsWith(".hdr") && AF(".hdr", (async () => await IF.e(664).then((() => IF(56667))).then((FF => new FF._HDRTextureLoader)))), (FF.endsWith(".ktx") || FF.endsWith(".ktx2")) && (AF(".ktx", (async () => await IF.e(665).then((() => IF(56670))).then((FF => new FF._KTXTextureLoader)))), AF(".ktx2", (async () => await IF.e(665).then((() => IF(56670))).then((FF => new FF._KTXTextureLoader))))), FF.endsWith(".tga") && AF(".tga", (async () => await IF.e(666).then((() => IF(56682))).then((FF => new FF._TGATextureLoader)))), FF.endsWith(".exr") && AF(".exr", (async () => await IF.e(667).then((() => IF(56689))).then((FF => new FF._ExrTextureLoader)))));
      const KF = sF.get(FF);
      return KF ? Promise.resolve(KF(cF)) : null
    }
  },
  43908: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      f: () => oF
    });
    var KF = IF(43757),
      sF = IF(43486),
      AF = IF(40111);
    class uF extends KF.c {
      get jIF() {
        return this._subMaterials
      }
      set jIF(FF) {
        this._subMaterials = FF, this._hookArray(FF)
      }
      getChildren() {
        return this.jIF
      }
      constructor(FF, cF) {
        super(FF, cF, !0), this._waitingSubMaterialsUniqueIds = [], this.vN().addMultiMaterial(this), this.jIF = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(FF) {
        var cF = this;
        const IF = FF.push;
        FF.push = function() {
          for (var KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
          const uF = IF.apply(FF, sF);
          return cF._markAllSubMeshesAsTexturesDirty(), uF
        };
        const KF = FF.splice;
        FF.splice = (cF, IF) => {
          const sF = KF.call(FF, cF, IF ?? FF.length);
          return this._markAllSubMeshesAsTexturesDirty(), sF
        }
      }
      getSubMaterial(FF) {
        return FF < 0 || FF >= this.jIF.length ? this.vN().defaultMaterial : this.jIF[FF]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.jIF.map((FF => FF ? FF.getActiveTextures() : [])))
      }
      hasTexture(FF) {
        if (super.hasTexture(FF)) return !0;
        for (let cF = 0; cF < this.jIF.length; cF++)
          if (this.jIF[cF]?.hasTexture(FF)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(FF, cF, IF) {
        for (let KF = 0; KF < this.jIF.length; KF++) {
          const sF = this.jIF[KF];
          if (sF) {
            if (sF._storeEffectOnSubMeshes) {
              if (!sF.isReadyForSubMesh(FF, cF, IF)) return !1;
              continue
            }
            if (!sF.isReady(FF)) return !1
          }
        }
        return !0
      }
      clone(FF, cF) {
        const IF = new uF(FF, this.vN());
        for (let KF = 0; KF < this.jIF.length; KF++) {
          let sF;
          const AF = this.jIF[KF];
          sF = cF && AF ? AF.clone(FF + "-" + AF.name) : this.jIF[KF], IF.jIF.push(sF)
        }
        return IF
      }
      serialize() {
        const FF = {};
        FF.name = this.name, FF.id = this.id, FF.uniqueId = this.uniqueId, sF.d && (FF.tags = sF.d.GetTags(this)), FF.materialsUniqueIds = [], FF.materials = [];
        for (let cF = 0; cF < this.jIF.length; cF++) {
          const IF = this.jIF[cF];
          IF ? (FF.materialsUniqueIds.push(IF.uniqueId), FF.materials.push(IF.id)) : (FF.materialsUniqueIds.push(null), FF.materials.push(null))
        }
        return FF
      }
      dispose(FF, cF, IF) {
        const KF = this.vN();
        if (!KF) return;
        if (IF)
          for (let AF = 0; AF < this.jIF.length; AF++) {
            const IF = this.jIF[AF];
            IF && IF.dispose(FF, cF)
          }
        const sF = KF.multiMaterials.indexOf(this);
        sF >= 0 && KF.multiMaterials.splice(sF, 1), super.dispose(FF, cF)
      }
    }
    let iF = !1;

    function bF(FF, cF) {
      const IF = new uF(FF.name, cF);
      if (IF.id = FF.id, IF._loadedUniqueId = FF.uniqueId, sF.d && sF.d.AddTagsTo(IF, FF.tags), FF.materialsUniqueIds) IF._waitingSubMaterialsUniqueIds = FF.materialsUniqueIds;
      else
        for (const KF of FF.materials) IF.jIF.push(cF.getLastMaterialById(KF));
      return IF
    }

    function oF() {
      iF || (iF = !0, uF.ParseMultiMaterial = bF, (0, AF.i)("BABYLON.MultiMaterial", uF))
    }
  },
  43678: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF, sF, AF = IF(40071);
    ! function(FF) {
      FF[FF.LOCAL = 0] = "LOCAL", FF[FF.WORLD = 1] = "WORLD", FF[FF.BONE = 2] = "BONE"
    }(KF || (KF = {}));
    class uF {}
    uF.X = new AF.o(1, 0, 0), uF.Y = new AF.o(0, 1, 0), uF.Z = new AF.o(0, 0, 1),
      function(FF) {
        FF[FF.X = 0] = "X", FF[FF.Y = 1] = "Y", FF[FF.Z = 2] = "Z"
      }(sF || (sF = {}))
  },
  43446: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      f: () => oF
    });
    var KF = IF(40071);
    const sF = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      AF = [() => 1, FF => FF.y, FF => FF.z, FF => FF.x, FF => FF.x * FF.y, FF => FF.y * FF.z, FF => 3 * FF.z * FF.z - 1, FF => FF.x * FF.z, FF => FF.x * FF.x - FF.y * FF.y],
      uF = (FF, cF) => sF[FF] * AF[FF](cF),
      iF = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class bF {
      constructor() {
        this.preScaled = !1, this.l00 = KF.o.Zero(), this.l1_1 = KF.o.Zero(), this.l10 = KF.o.Zero(), this.l11 = KF.o.Zero(), this.l2_2 = KF.o.Zero(), this.l2_1 = KF.o.Zero(), this.l20 = KF.o.Zero(), this.l21 = KF.o.Zero(), this.l22 = KF.o.Zero()
      }
      addLight(FF, cF, IF) {
        KF.l.vY[0].set(cF.r, cF.g, cF.b);
        const sF = KF.l.vY[0],
          AF = KF.l.vY[1];
        sF.scaleToRef(IF, AF), AF.scaleToRef(uF(0, FF), KF.l.vY[2]), this.l00.addInPlace(KF.l.vY[2]), AF.scaleToRef(uF(1, FF), KF.l.vY[2]), this.l1_1.addInPlace(KF.l.vY[2]), AF.scaleToRef(uF(2, FF), KF.l.vY[2]), this.l10.addInPlace(KF.l.vY[2]), AF.scaleToRef(uF(3, FF), KF.l.vY[2]), this.l11.addInPlace(KF.l.vY[2]), AF.scaleToRef(uF(4, FF), KF.l.vY[2]), this.l2_2.addInPlace(KF.l.vY[2]), AF.scaleToRef(uF(5, FF), KF.l.vY[2]), this.l2_1.addInPlace(KF.l.vY[2]), AF.scaleToRef(uF(6, FF), KF.l.vY[2]), this.l20.addInPlace(KF.l.vY[2]), AF.scaleToRef(uF(7, FF), KF.l.vY[2]), this.l21.addInPlace(KF.l.vY[2]), AF.scaleToRef(uF(8, FF), KF.l.vY[2]), this.l22.addInPlace(KF.l.vY[2])
      }
      scaleInPlace(FF) {
        this.l00.scaleInPlace(FF), this.l1_1.scaleInPlace(FF), this.l10.scaleInPlace(FF), this.l11.scaleInPlace(FF), this.l2_2.scaleInPlace(FF), this.l2_1.scaleInPlace(FF), this.l20.scaleInPlace(FF), this.l21.scaleInPlace(FF), this.l22.scaleInPlace(FF)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(iF[0]), this.l1_1.scaleInPlace(iF[1]), this.l10.scaleInPlace(iF[2]), this.l11.scaleInPlace(iF[3]), this.l2_2.scaleInPlace(iF[4]), this.l2_1.scaleInPlace(iF[5]), this.l20.scaleInPlace(iF[6]), this.l21.scaleInPlace(iF[7]), this.l22.scaleInPlace(iF[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(sF[0]), this.l1_1.scaleInPlace(sF[1]), this.l10.scaleInPlace(sF[2]), this.l11.scaleInPlace(sF[3]), this.l2_2.scaleInPlace(sF[4]), this.l2_1.scaleInPlace(sF[5]), this.l20.scaleInPlace(sF[6]), this.l21.scaleInPlace(sF[7]), this.l22.scaleInPlace(sF[8])
      }
      updateFromArray(FF) {
        return KF.o.FromArrayToRef(FF[0], 0, this.l00), KF.o.FromArrayToRef(FF[1], 0, this.l1_1), KF.o.FromArrayToRef(FF[2], 0, this.l10), KF.o.FromArrayToRef(FF[3], 0, this.l11), KF.o.FromArrayToRef(FF[4], 0, this.l2_2), KF.o.FromArrayToRef(FF[5], 0, this.l2_1), KF.o.FromArrayToRef(FF[6], 0, this.l20), KF.o.FromArrayToRef(FF[7], 0, this.l21), KF.o.FromArrayToRef(FF[8], 0, this.l22), this
      }
      updateFromFloatsArray(FF) {
        return KF.o.FromFloatsToRef(FF[0], FF[1], FF[2], this.l00), KF.o.FromFloatsToRef(FF[3], FF[4], FF[5], this.l1_1), KF.o.FromFloatsToRef(FF[6], FF[7], FF[8], this.l10), KF.o.FromFloatsToRef(FF[9], FF[10], FF[11], this.l11), KF.o.FromFloatsToRef(FF[12], FF[13], FF[14], this.l2_2), KF.o.FromFloatsToRef(FF[15], FF[16], FF[17], this.l2_1), KF.o.FromFloatsToRef(FF[18], FF[19], FF[20], this.l20), KF.o.FromFloatsToRef(FF[21], FF[22], FF[23], this.l21), KF.o.FromFloatsToRef(FF[24], FF[25], FF[26], this.l22), this
      }
      static FromArray(FF) {
        return (new bF).updateFromArray(FF)
      }
      static FromPolynomial(FF) {
        const cF = new bF;
        return cF.l00 = FF.xx.scale(.376127).add(FF.yy.scale(.376127)).add(FF.zz.scale(.376126)), cF.l1_1 = FF.y.scale(.977204), cF.l10 = FF.z.scale(.977204), cF.l11 = FF.x.scale(.977204), cF.l2_2 = FF.xy.scale(1.16538), cF.l2_1 = FF.yz.scale(1.16538), cF.l20 = FF.zz.scale(1.34567).subtract(FF.xx.scale(.672834)).subtract(FF.yy.scale(.672834)), cF.l21 = FF.zx.scale(1.16538), cF.l22 = FF.xx.scale(1.16538).subtract(FF.yy.scale(1.16538)), cF.l1_1.scaleInPlace(-1), cF.l11.scaleInPlace(-1), cF.l2_1.scaleInPlace(-1), cF.l21.scaleInPlace(-1), cF.scaleInPlace(Math.PI), cF
      }
    }
    class oF {
      constructor() {
        this.x = KF.o.Zero(), this.y = KF.o.Zero(), this.z = KF.o.Zero(), this.xx = KF.o.Zero(), this.yy = KF.o.Zero(), this.zz = KF.o.Zero(), this.xy = KF.o.Zero(), this.yz = KF.o.Zero(), this.zx = KF.o.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = bF.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(FF) {
        KF.l.vY[0].gIF(FF.r, FF.g, FF.b);
        const cF = KF.l.vY[0];
        this.xx.addInPlace(cF), this.yy.addInPlace(cF), this.zz.addInPlace(cF)
      }
      scaleInPlace(FF) {
        this.x.scaleInPlace(FF), this.y.scaleInPlace(FF), this.z.scaleInPlace(FF), this.xx.scaleInPlace(FF), this.yy.scaleInPlace(FF), this.zz.scaleInPlace(FF), this.yz.scaleInPlace(FF), this.zx.scaleInPlace(FF), this.xy.scaleInPlace(FF)
      }
      updateFromHarmonics(FF) {
        return this._harmonics = FF, this.x.vy(FF.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.vy(FF.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.vy(FF.l10), this.z.scaleInPlace(1.02333), this.xx.vy(FF.l00), KF.l.vY[0].vy(FF.l20).scaleInPlace(.247708), KF.l.vY[1].vy(FF.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).VoF(KF.l.vY[0]).addInPlace(KF.l.vY[1]), this.yy.vy(FF.l00), this.yy.scaleInPlace(.886277).VoF(KF.l.vY[0]).VoF(KF.l.vY[1]), this.zz.vy(FF.l00), KF.l.vY[0].vy(FF.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(KF.l.vY[0]), this.yz.vy(FF.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.vy(FF.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.vy(FF.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(FF) {
        return (new oF).updateFromHarmonics(FF)
      }
      static FromArray(FF) {
        const cF = new oF;
        return KF.o.FromArrayToRef(FF[0], 0, cF.x), KF.o.FromArrayToRef(FF[1], 0, cF.y), KF.o.FromArrayToRef(FF[2], 0, cF.z), KF.o.FromArrayToRef(FF[3], 0, cF.xx), KF.o.FromArrayToRef(FF[4], 0, cF.yy), KF.o.FromArrayToRef(FF[5], 0, cF.zz), KF.o.FromArrayToRef(FF[6], 0, cF.yz), KF.o.FromArrayToRef(FF[7], 0, cF.zx), KF.o.FromArrayToRef(FF[8], 0, cF.xy), cF
      }
    }
  },
  43902: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => qF,
      g: () => TF
    });
    var KF = IF(43459),
      sF = IF(40097),
      AF = IF(40071),
      uF = IF(43592),
      iF = IF(43880),
      bF = IF(43906),
      oF = IF(43589),
      rF = IF(43773),
      GF = IF(43585);
    class kF {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new AF.o(0, 0, 0), this._diffPositionForCollisions = new AF.o(0, 0, 0), this._collisionResponse = !0
      }
    }
    var QF, YF, zF, BF = IF(43351),
      JF = IF(43529),
      SF = IF(43789),
      VF = IF(40184),
      tF = IF(40076),
      RF = IF(43678),
      pF = IF(41720),
      fF = IF(43467),
      MF = IF(43364),
      eF = IF(40111);

    function DF(FF, cF) {
      return FF - Math.floor(FF / cF) * cF
    }

    function LF(FF, cF, IF) {
      FF instanceof Float32Array ? AF.e.FromArrayToRef(FF, cF, IF) : IF.gIF((0, JF.d)(FF[cF]), (0, JF.d)(FF[cF + 1]), (0, JF.d)(FF[cF + 2]), (0, JF.d)(FF[cF + 3]), (0, JF.d)(FF[cF + 4]), (0, JF.d)(FF[cF + 5]), (0, JF.d)(FF[cF + 6]), (0, JF.d)(FF[cF + 7]), (0, JF.d)(FF[cF + 8]), (0, JF.d)(FF[cF + 9]), (0, JF.d)(FF[cF + 10]), (0, JF.d)(FF[cF + 11]), (0, JF.d)(FF[cF + 12]), (0, JF.d)(FF[cF + 13]), (0, JF.d)(FF[cF + 14]), (0, JF.d)(FF[cF + 15]))
    }

    function CF(FF, cF, IF, KF, sF, iF, bF, oF, rF) {
      const GF = IF.texture,
        kF = GF?.getInternalTexture(),
        QF = kF?._bufferView;
      if (!(QF instanceof Float32Array) && !(QF instanceof Uint16Array)) return pF.e.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const YF = GF.getSize(),
        zF = function(FF, cF) {
          const IF = FF.y - FF.x + 1,
            KF = cF * FF.w / IF,
            sF = KF < 1 ? 0 : 1,
            AF = IF - sF;
          let uF = DF(KF - Math.floor(KF), 1) * AF;
          return uF = DF(uF + FF.z, AF), Math.floor(uF) + FF.x + sF
        }(KF, IF.time);
      if (!isFinite(zF) || zF < 0 || zF >= YF.height) return pF.e.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const BF = AF.l.vY[0],
        JF = AF.l.Matrix[0],
        SF = AF.l.Matrix[1],
        VF = zF * YF.width * 4,
        tF = cF === uF.o.NormalKind ? AF.o.TransformNormalFromFloatsToRef : AF.o.TransformCoordinatesFromFloatsToRef;
      for (let AF = 0, uF = 0; AF < FF.length; AF += 3, uF += 4) {
        let cF, IF;
        for (JF.reset(), cF = 0; cF < 4 && cF < rF; cF++) IF = iF[uF + cF], IF > 0 && (LF(QF, VF + 16 * Math.floor(sF[uF + cF]), SF), SF.scaleAndAddToRef(IF, JF));
        if (bF && oF)
          for (cF = 0; cF < 4 && cF + 4 < rF; cF++) IF = oF[uF + cF], IF > 0 && (LF(QF, VF + 16 * Math.floor(bF[uF + cF]), SF), SF.scaleAndAddToRef(IF, JF));
        tF(FF[AF], FF[AF + 1], FF[AF + 2], JF, BF), BF.toArray(FF, AF)
      }
      return !0
    }
    class xF {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = AF.o.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class aF {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new xF, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new kF, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let qF = (() => {
        var FF;
        let cF, kF = bF.f,
          QF = [];
        return FF = class extends kF {
          static get BILLBOARDMODE_NONE() {
            return bF.f.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return bF.f.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return bF.f.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return bF.f.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return bF.f.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return bF.f.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(FF) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = FF
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(FF) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = FF
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(FF) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = FF
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(FF) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = FF
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(FF) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = FF
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(FF) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== FF && (this._internalAbstractMeshDataInfo._morphTargetManager = FF, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(FF) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== FF && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = FF, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(FF) {
            return !!super._updateNonUniformScalingState(FF) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(FF) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = FF
          }
          set vk(FF) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(FF)
          }
          set onCollisionPositionChange(FF) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(FF)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(FF) {
            if (this._internalAbstractMeshDataInfo._visibility === FF) return;
            const cF = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = FF, (1 === cF && 1 !== FF || 1 !== cF && 1 === FF) && this._markSubMeshesAsDirty((FF => {
              FF.markAsMiscDirty(), FF.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(FF) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = FF
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(FF) {
            this._internalAbstractMeshDataInfo._renderingGroupId = FF
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(FF) {
            if (!Number.isInteger(FF) || FF < 0 || FF > 255 || 0 !== FF && 0 === (63 & FF)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = FF
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(FF) {
            this._setMaterial(FF)
          }
          _setMaterial(FF) {
            this._internalAbstractMeshDataInfo._material !== FF && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = FF, FF && FF.meshMap && (FF.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.dL && (this.resetDrawCache(void 0, null == FF), this._unBindEffect()))
          }
          getMaterialForRenderPass(FF) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[FF]
          }
          setMaterialForRenderPass(FF, cF) {
            this.resetDrawCache(FF), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const IF = this._internalAbstractMeshDataInfo._materialForRenderPass[FF];
            IF?.meshMap?.[this.uniqueId] && (IF.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[FF] = cF, cF && cF.meshMap && (cF.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(FF) {
            this._internalAbstractMeshDataInfo._receiveShadows !== FF && (this._internalAbstractMeshDataInfo._receiveShadows = FF, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(FF) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== FF && (this._internalAbstractMeshDataInfo._hasVertexAlpha = FF, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(FF) {
            this._internalAbstractMeshDataInfo._useVertexColors !== FF && (this._internalAbstractMeshDataInfo._useVertexColors = FF, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(FF) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== FF && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = FF, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(FF) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== FF && (this._internalAbstractMeshDataInfo._numBoneInfluencers = FF, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(FF) {
            this._internalAbstractMeshDataInfo._applyFog !== FF && (this._internalAbstractMeshDataInfo._applyFog = FF, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(FF) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = FF
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(FF) {
            FF !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = FF, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(FF) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(FF) ? -1 : FF
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(FF) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = FF
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(FF) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(FF) ? -1 : FF
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(FF) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = FF
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(FF) {
            const cF = this._internalAbstractMeshDataInfo._skeleton;
            cF && cF.needInitialSkinMatrix && cF._unregisterMeshWithPoseMatrix(this), FF && FF.needInitialSkinMatrix && FF._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = FF, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(cF) {
            var IF;
            let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(cF, KF, !1), IF = this, this._internalAbstractMeshDataInfo = new aF, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = FF.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new sF.c, this.onCollisionPositionChangeObservable = new sF.c, this.onMaterialChangedObservable = new sF.c, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.rB = FF.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = VF.d.Red(), this.outlineWidth = .02, this.overlayColor = VF.d.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.WY = !1, this.Iz = !1, this.actionManager = null, this.ellipsoid = new AF.o(.5, 1, .5), this.ellipsoidOffset = new AF.o(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new VF.e(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                mw: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new sF.c, this._onCollisionPositionChange = function(FF, cF) {
                let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                cF.subtractToRef(IF._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, IF._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), IF._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > MF.e.CollisionsEpsilon && IF.position.addInPlace(IF._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), KF && IF.onCollideObservable.notifyObservers(KF), IF.onCollisionPositionChangeObservable.notifyObservers(IF.position)
              }, KF = this.vN(), this.layerMask = KF.defaultRenderableLayerMask, KF.tuF(this), this._resyncLightSources(), this._uniformBuffer = new GF.e(this.vN().gY(), void 0, void 0, cF, !this.vN().gY().isWebGPU), this._buildUniformLayout(), KF.performancePriority) {
              case 2:
                this.Iz = !0;
              case 1:
                this.WY = !0, this.rB = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(FF) {
            const cF = this._uniformBuffer;
            cF.dIF("world", FF), cF.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), cF.update()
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
          toString(FF) {
            let cF = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            cF += ", # of submeshes: " + (this.dL ? this.dL.length : 0);
            const IF = this._internalAbstractMeshDataInfo._skeleton;
            return IF && (cF += ", skeleton: " + IF.name), FF && (cF += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], cF += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.mw ? "YES" : "NO")), cF
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== bF.f.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(FF) {
            let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (cF || this.actionManager.isRecursive)) {
              if (!FF) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(FF)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(FF, !1) : null
          }
          _releaseRenderPassId(FF) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.dL) {
              for (const FF of this.dL) FF._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const FF of this.vN().lights) FF.isEnabled() && FF.canAffectMesh(this) && this._lightSources.push(FF);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(FF) {
            const cF = FF.isEnabled() && FF.canAffectMesh(this),
              IF = this._lightSources.indexOf(FF);
            let KF = !1;
            if (-1 === IF) {
              if (!cF) return;
              this._lightSources.push(FF)
            } else {
              if (cF) return;
              KF = !0, this._lightSources.splice(IF, 1)
            }
            this._markSubMeshesAsLightDirty(KF)
          }
          _unBindEffect() {
            for (const FF of this.dL) FF.setEffect(null)
          }
          _removeLightSource(FF, cF) {
            const IF = this._lightSources.indexOf(FF); - 1 !== IF && (this._lightSources.splice(IF, 1), this._markSubMeshesAsLightDirty(cF))
          }
          _markSubMeshesAsDirty(FF) {
            if (this.dL)
              for (const cF of this.dL)
                for (let IF = 0; IF < cF._drawWrappers.length; ++IF) {
                  const KF = cF._drawWrappers[IF];
                  KF && KF.defines && KF.defines.markAllAsDirty && FF(KF.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((cF => cF.markAsLightDirty(FF)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((FF => FF.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((FF => FF.markAsMiscDirty()))
          }
          lsF(FF) {
            return this._currentRenderId = Number.MAX_VALUE, super.lsF(FF), this._isDirty = !0, this
          }
          resetDrawCache(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.dL)
              for (const IF of this.dL) IF.resetDrawCache(FF, cF)
          }
          get isBlocked() {
            return !1
          }
          getLOD(FF) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          MuF() {
            return null
          }
          getVerticesData(FF) {
            return null
          }
          setVerticesData(FF, cF, IF, KF) {
            return this
          }
          updateVerticesData(FF, cF, IF, KF) {
            return this
          }
          setIndices(FF, cF) {
            return this
          }
          isVerticesDataPresent(FF) {
            return !1
          }
          iW() {
            return this._masterMesh ? this._masterMesh.iW() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.iW()
          }
          setBoundingInfo(FF) {
            return this._boundingInfo = FF, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(FF, cF, IF) {
            return this._boundingInfo = new rF.d(FF, cF, IF), this._boundingInfo
          }
          normalizeToUnitCube() {
            let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              IF = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(FF, cF, IF)
          }
          get useBones() {
            return this.skeleton && this.vN().skeletonsEnabled && this.isVerticesDataPresent(uF.o.MatricesIndicesKind) && this.isVerticesDataPresent(uF.o.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(FF) {}
          _activate(FF, cF) {
            return this._renderId = FF, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === bF.f.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get Gw() {
            return !1
          }
          get noF() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(FF, cF, IF) {
            return this.position.addInPlace(this.calcMovePOV(FF, cF, IF)), this
          }
          calcMovePOV(FF, cF, IF) {
            const KF = new AF.e;
            (this.rotationQuaternion ? this.rotationQuaternion : AF.h.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(KF);
            const sF = AF.o.Zero(),
              uF = this.definedFacingForward ? -1 : 1;
            return AF.o.TransformCoordinatesFromFloatsToRef(FF * uF, cF, IF * uF, KF, sF), sF
          }
          rotatePOV(FF, cF, IF) {
            return this.rotation.addInPlace(this.calcRotatePOV(FF, cF, IF)), this
          }
          calcRotatePOV(FF, cF, IF) {
            const KF = this.definedFacingForward ? 1 : -1;
            return new AF.o(FF * KF, cF, IF * KF)
          }
          _refreshBoundingInfo(FF, cF) {
            if (FF) {
              const IF = (0, SF.g)(FF, 0, this.getTotalVertices(), cF);
              this._boundingInfo ? this._boundingInfo.reConstruct(IF.minimum, IF.maximum) : this._boundingInfo = new rF.d(IF.minimum, IF.maximum)
            }
            if (this.dL)
              for (let IF = 0; IF < this.dL.length; IF++) this.dL[IF].refreshBoundingInfo(FF);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(FF) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(FF.minimum, FF.maximum) : this._boundingInfo = new rF.d(FF.minimum, FF.maximum), this.dL)
              for (let cF = 0; cF < this.dL.length; cF++) this.dL[cF].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(FF, cF, IF, KF, sF, iF, bF) {
            ! function(FF, cF, IF, KF, sF, iF, bF) {
              const oF = AF.l.vY[0],
                rF = AF.l.Matrix[0],
                GF = AF.l.Matrix[1],
                kF = cF === uF.o.NormalKind ? AF.o.TransformNormalFromFloatsToRef : AF.o.TransformCoordinatesFromFloatsToRef;
              for (let uF = 0, QF = 0; uF < FF.length; uF += 3, QF += 4) {
                let cF, YF;
                for (rF.reset(), cF = 0; cF < 4; cF++) YF = sF[QF + cF], YF > 0 && (AF.e.FromFloat32ArrayToRefScaled(IF, Math.floor(16 * KF[QF + cF]), YF, GF), rF.addToSelf(GF));
                if (iF && bF)
                  for (cF = 0; cF < 4; cF++) YF = bF[QF + cF], YF > 0 && (AF.e.FromFloat32ArrayToRefScaled(IF, Math.floor(16 * iF[QF + cF]), YF, GF), rF.addToSelf(GF));
                kF(FF[uF], FF[uF + 1], FF[uF + 2], rF, oF), oF.toArray(FF, uF)
              }
            }(FF, cF, IF, KF, sF, iF, bF)
          }
          _getData(cF, IF) {
            let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uF.o.PositionKind;
            const sF = cF.cache,
              iF = FF => {
                if (sF) {
                  const cF = sF._vertexData || (sF._vertexData = {});
                  return cF[FF] || this.copyVerticesData(FF, cF), cF[FF]
                }
                return this.getVerticesData(FF)
              };
            if (IF || (IF = iF(KF)), !IF) return null;
            sF ? (sF._outputData ? sF._outputData.set(IF) : sF._outputData = new Float32Array(IF), IF = sF._outputData) : (cF.applyMorph && this.morphTargetManager || cF.applySkeleton && this.skeleton || cF.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (IF = IF.slice()), cF.applyMorph && this.morphTargetManager && function(FF, cF, IF) {
              let KF;
              switch (cF) {
                case uF.o.PositionKind:
                  KF = FF => FF.getPositions();
                  break;
                case uF.o.NormalKind:
                  KF = FF => FF.getNormals();
                  break;
                case uF.o.TangentKind:
                  KF = FF => FF.getTangents();
                  break;
                case uF.o.UVKind:
                  KF = FF => FF.getUVs();
                  break;
                case uF.o.UV2Kind:
                  KF = FF => FF.getUV2s();
                  break;
                case uF.o.ColorKind:
                  KF = FF => FF.getColors();
                  break;
                default:
                  return
              }
              for (let sF = 0; sF < FF.length; sF++) {
                let cF = FF[sF];
                for (let AF = 0; AF < IF.numTargets; AF++) {
                  const uF = IF.getTarget(AF),
                    iF = uF.influence;
                  if (0 !== iF) {
                    const IF = KF(uF);
                    IF && (cF += (IF[sF] - FF[sF]) * iF)
                  }
                }
                FF[sF] = cF
              }
            }(IF, KF, this.morphTargetManager);
            const bF = this.bakedVertexAnimationManager;
            let oF = !1;
            if (cF.applyBakedVertexAnimation && bF?.isEnabled) {
              const FF = iF(uF.o.MatricesIndicesKind),
                sF = iF(uF.o.MatricesWeightsKind);
              if (sF && FF) {
                const AF = this.numBoneInfluencers > 4,
                  rF = AF ? iF(uF.o.MatricesIndicesExtraKind) : null,
                  GF = AF ? iF(uF.o.MatricesWeightsExtraKind) : null;
                oF = CF(IF, KF, bF, cF.bakedVertexAnimationSettings ?? bF.animationParameters, FF, sF, rF, GF, this.numBoneInfluencers)
              }
            }
            if (!oF && cF.applySkeleton && this.skeleton) {
              const cF = iF(uF.o.MatricesIndicesKind),
                sF = iF(uF.o.MatricesWeightsKind);
              if (sF && cF) {
                const AF = this.numBoneInfluencers > 4,
                  bF = AF ? iF(uF.o.MatricesIndicesExtraKind) : null,
                  oF = AF ? iF(uF.o.MatricesWeightsExtraKind) : null,
                  rF = this.skeleton.getTransformMatrices(this);
                FF._ApplySkeleton(IF, KF, rF, cF, sF, bF, oF)
              }
            }
            if (!1 !== cF.updatePositionsArray && KF === uF.o.PositionKind) {
              const FF = this._internalAbstractMeshDataInfo._positions || [],
                cF = FF.length;
              if (FF.length = IF.length / 3, cF < FF.length)
                for (let IF = cF; IF < FF.length; IF++) FF[IF] = new AF.o;
              for (let KF = 0, sF = 0; KF < FF.length; KF++, sF += 3) FF[KF].gIF(IF[sF], IF[sF + 1], IF[sF + 2]);
              this._internalAbstractMeshDataInfo._positions = FF
            }
            return IF
          }
          getNormalsData() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: FF,
              applyMorph: cF,
              updatePositionsArray: !1
            }, null, uF.o.NormalKind)
          }
          fFF() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: FF,
              applyMorph: cF,
              updatePositionsArray: !1
            }, IF, uF.o.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new rF.d(AF.o.Zero(), AF.o.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(FF) {
            if (!this.dL) return this;
            const cF = this.dL.length;
            for (let IF = 0; IF < cF; IF++) {
              const KF = this.dL[IF];
              (cF > 1 || !KF.IsGlobal) && KF.updateBoundingInfo(FF)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.Iz || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(FF) {
            return this.iW().isInFrustum(FF, this.cullingStrategy)
          }
          isCompletelyInFrustum(FF) {
            return this.iW().isCompletelyInFrustum(FF)
          }
          HoF(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              IF = arguments.length > 2 ? arguments[2] : void 0;
            const KF = this.iW(),
              sF = FF.iW();
            if (KF.intersects(sF, cF)) return !0;
            if (IF)
              for (const AF of this.getChildMeshes())
                if (AF.HoF(FF, cF, !0)) return !0;
            return !1
          }
          intersectsPoint(FF) {
            return this.iW().intersectsPoint(FF)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(FF) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = FF
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(FF) {
            let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const IF = this.vN().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = IF.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, IF.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, FF, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, cF), this
          }
          _collideForSubMesh(FF, cF, IF) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!FF._lastColliderWorldVertices || !FF._lastColliderTransformMatrix.equals(cF)) {
              FF._lastColliderTransformMatrix = cF.clone(), FF._lastColliderWorldVertices = [], FF._trianglePlanes = [];
              const IF = FF.verticesStart,
                KF = FF.verticesStart + FF.verticesCount;
              for (let sF = IF; sF < KF; sF++) FF._lastColliderWorldVertices.push(AF.o.TransformCoordinates(this._positions[sF], cF))
            }
            return IF._collide(FF._trianglePlanes, FF._lastColliderWorldVertices, this.MuF(), FF.indexStart, FF.indexStart + FF.indexCount, FF.verticesStart, !!FF.Kz(), this, this._shouldConvertRHS(), 7 === FF.Kz()?.fillMode), this
          }
          _processCollisionsForSubMeshes(FF, cF) {
            const IF = this._scene.getCollidingSubMeshCandidates(this, FF),
              KF = IF.length;
            for (let sF = 0; sF < KF; sF++) {
              const AF = IF.data[sF];
              KF > 1 && !AF._checkCollision(FF) || this._collideForSubMesh(AF, cF, FF)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(FF) {
            if (!this.iW()._checkCollision(FF)) return this;
            const cF = AF.l.Matrix[0],
              IF = AF.l.Matrix[1];
            return AF.e.ScalingToRef(1 / FF._radius.x, 1 / FF._radius.y, 1 / FF._radius.z, cF), this.worldMatrixFromCache.multiplyToRef(cF, IF), this._processCollisionsForSubMeshes(FF, IF), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(FF, cF, IF) {
            let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sF = arguments.length > 4 ? arguments[4] : void 0,
              uF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const iF = new oF.e,
              bF = this.getClassName(),
              rF = "InstancedLinesMesh" === bF || "LinesMesh" === bF || "GreasedLineMesh" === bF ? this.intersectionThreshold : 0,
              GF = this.iW();
            if (!this.dL) return iF;
            if (!uF && (!FF.intersectsSphere(GF.foF, rF) || !FF.intersectsBox(GF.boundingBox, rF))) return iF;
            if (KF) return iF.hit = !uF, iF.pickedMesh = uF ? null : this, iF.distance = uF ? 0 : AF.o.Distance(FF.origin, GF.foF.center), iF.subMeshId = 0, iF;
            if (!this._generatePointsArray()) return iF;
            let kF = null;
            const QF = this._scene.getIntersectingSubMeshCandidates(this, FF),
              YF = QF.length;
            let zF = !1;
            for (let AF = 0; AF < YF; AF++) {
              const FF = QF.data[AF].Kz();
              if (FF && (7 == FF.fillMode || 0 == FF.fillMode || 1 == FF.fillMode || 2 == FF.fillMode || 4 == FF.fillMode)) {
                zF = !0;
                break
              }
            }
            if (!zF) return iF.hit = !0, iF.pickedMesh = this, iF.distance = AF.o.Distance(FF.origin, GF.foF.center), iF.subMeshId = -1, iF;
            for (let AF = 0; AF < YF; AF++) {
              const KF = QF.data[AF];
              if (YF > 1 && !uF && !KF.canIntersects(FF)) continue;
              const sF = KF.intersects(FF, this._positions, this.MuF(), cF, IF);
              if (sF && (cF || !kF || sF.distance < kF.distance) && (kF = sF, kF.subMeshId = KF._id, kF._internalSubMeshId = AF, cF)) break
            }
            if (kF) {
              const cF = sF ?? this.getWorldMatrix(),
                IF = AF.l.vY[0],
                KF = AF.l.vY[1];
              AF.o.TransformCoordinatesToRef(FF.origin, cF, IF), FF.direction.scaleToRef(kF.distance, KF);
              const uF = AF.o.TransformNormal(KF, cF).addInPlace(IF);
              return iF.hit = !0, iF.distance = AF.o.Distance(IF, uF), iF.pickedPoint = uF, iF.pickedMesh = this, iF.bu = kF.bu || 0, iF.bv = kF.bv || 0, iF.subMeshFaceId = kF.faceId, iF.faceId = kF.faceId + QF.data[kF._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), iF.subMeshId = kF.subMeshId, iF
            }
            return iF
          }
          clone(FF, cF, IF) {
            return null
          }
          releaseSubMeshes() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.dL)
              for (; this.dL.length;) this.dL[0].dispose(FF);
            else this.dL = [];
            return this
          }
          dispose(FF) {
            let cF, IF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const KF = this.vN();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), KF.freeActiveMeshes(), KF.freeRenderingGroups(), KF.renderingManager.maintainStateBetweenFrames && KF.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((FF => FF !== this && FF.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), cF = 0; cF < this._intersectionsInProgress.length; cF++) {
              const FF = this._intersectionsInProgress[cF],
                IF = FF._intersectionsInProgress.indexOf(this);
              FF._intersectionsInProgress.splice(IF, 1)
            }
            this._intersectionsInProgress.length = 0;
            const sF = KF.lights;
            for (const uF of sF) {
              let FF = uF.includedOnlyMeshes.indexOf(this); - 1 !== FF && uF.includedOnlyMeshes.splice(FF, 1), FF = uF.excludedMeshes.indexOf(this), -1 !== FF && uF.excludedMeshes.splice(FF, 1);
              const cF = uF.getShadowGenerators();
              if (cF) {
                const IF = cF.values();
                for (let cF = IF.next(); !0 !== cF.done; cF = IF.next()) {
                  const IF = cF.value.getShadowMap();
                  IF && IF.renderList && (FF = IF.renderList.indexOf(this), -1 !== FF && IF.renderList.splice(FF, 1))
                }
              }
            }
            this.releaseSubMeshes(KF._isDisposing);
            const AF = KF.gY();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, AF.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), AF.wipeCaches(), KF.uE(this), this._parentContainer) {
              const FF = this._parentContainer.meshes.indexOf(this);
              FF > -1 && this._parentContainer.meshes.splice(FF, 1), this._parentContainer = null
            }
            if (IF && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !FF)
              for (cF = 0; cF < KF.uC.length; cF++) KF.uC[cF].emitter === this && (KF.uC[cF].dispose(), cF--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(FF, IF)
          }
          _initFacetData() {
            const FF = this._internalAbstractMeshDataInfo._facetData;
            FF.facetNormals || (FF.facetNormals = []), FF.facetPositions || (FF.facetPositions = []), FF.facetPartitioning || (FF.facetPartitioning = new Array), FF.facetNb = this.MuF().length / 3 | 0, FF.partitioningSubdivisions = FF.partitioningSubdivisions ? FF.partitioningSubdivisions : 10, FF.partitioningBBoxRatio = FF.partitioningBBoxRatio ? FF.partitioningBBoxRatio : 1.01;
            for (let cF = 0; cF < FF.facetNb; cF++) FF.facetNormals[cF] = AF.o.Zero(), FF.facetPositions[cF] = AF.o.Zero();
            return FF.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const FF = this._internalAbstractMeshDataInfo._facetData;
            FF.facetDataEnabled || this._initFacetData();
            const cF = this.getVerticesData(uF.o.PositionKind),
              IF = this.MuF(),
              KF = this.getVerticesData(uF.o.NormalKind)?.slice(),
              sF = this.iW();
            if (FF.facetDepthSort && !FF.facetDepthSortEnabled) {
              if (FF.facetDepthSortEnabled = !0, IF instanceof Uint16Array) FF.depthSortedIndices = new Uint16Array(IF);
              else if (IF instanceof Uint32Array) FF.depthSortedIndices = new Uint32Array(IF);
              else {
                let cF = !1;
                for (let FF = 0; FF < IF.length; FF++)
                  if (IF[FF] > 65535) {
                    cF = !0;
                    break
                  } FF.depthSortedIndices = cF ? new Uint32Array(IF) : new Uint16Array(IF)
              }
              if (FF.facetDepthSortFunction = function(FF, cF) {
                  return cF.sqDistance - FF.sqDistance
                }, !FF.facetDepthSortFrom) {
                const cF = this.vN().activeCamera;
                FF.facetDepthSortFrom = cF ? cF.position : AF.o.Zero()
              }
              FF.depthSortedFacets = [];
              for (let cF = 0; cF < FF.facetNb; cF++) {
                const IF = {
                  ind: 3 * cF,
                  sqDistance: 0
                };
                FF.depthSortedFacets.push(IF)
              }
              FF.invertedMatrix = AF.e.Identity(), FF.facetDepthSortOrigin = AF.o.Zero()
            }
            FF.bbSize.x = sF.maximum.x - sF.minimum.x > tF.b ? sF.maximum.x - sF.minimum.x : tF.b, FF.bbSize.y = sF.maximum.y - sF.minimum.y > tF.b ? sF.maximum.y - sF.minimum.y : tF.b, FF.bbSize.z = sF.maximum.z - sF.minimum.z > tF.b ? sF.maximum.z - sF.minimum.z : tF.b;
            let bF = FF.bbSize.x > FF.bbSize.y ? FF.bbSize.x : FF.bbSize.y;
            if (bF = bF > FF.bbSize.z ? bF : FF.bbSize.z, FF.subDiv.max = FF.partitioningSubdivisions, FF.subDiv.X = Math.floor(FF.subDiv.max * FF.bbSize.x / bF), FF.subDiv.Y = Math.floor(FF.subDiv.max * FF.bbSize.y / bF), FF.subDiv.Z = Math.floor(FF.subDiv.max * FF.bbSize.z / bF), FF.subDiv.X = FF.subDiv.X < 1 ? 1 : FF.subDiv.X, FF.subDiv.Y = FF.subDiv.Y < 1 ? 1 : FF.subDiv.Y, FF.subDiv.Z = FF.subDiv.Z < 1 ? 1 : FF.subDiv.Z, FF.facetParameters.facetNormals = this.getFacetLocalNormals(), FF.facetParameters.facetPositions = this.getFacetLocalPositions(), FF.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), FF.facetParameters.bInfo = sF, FF.facetParameters.bbSize = FF.bbSize, FF.facetParameters.subDiv = FF.subDiv, FF.facetParameters.ratio = this.partitioningBBoxRatio, FF.facetParameters.depthSort = FF.facetDepthSort, FF.facetDepthSort && FF.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(FF.invertedMatrix), AF.o.TransformCoordinatesToRef(FF.facetDepthSortFrom, FF.invertedMatrix, FF.facetDepthSortOrigin), FF.facetParameters.distanceTo = FF.facetDepthSortOrigin), FF.facetParameters.depthSortedFacets = FF.depthSortedFacets, KF && iF.d.ComputeNormals(cF, IF, KF, FF.facetParameters), FF.facetDepthSort && FF.facetDepthSortEnabled) {
              FF.depthSortedFacets.sort(FF.facetDepthSortFunction);
              const cF = FF.depthSortedIndices.length / 3 | 0;
              for (let KF = 0; KF < cF; KF++) {
                const cF = FF.depthSortedFacets[KF].ind;
                FF.depthSortedIndices[3 * KF] = IF[cF], FF.depthSortedIndices[3 * KF + 1] = IF[cF + 1], FF.depthSortedIndices[3 * KF + 2] = IF[cF + 2]
              }
              this.updateIndices(FF.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const FF = this._internalAbstractMeshDataInfo._facetData;
            return FF.facetNormals || this.updateFacetData(), FF.facetNormals
          }
          getFacetLocalPositions() {
            const FF = this._internalAbstractMeshDataInfo._facetData;
            return FF.facetPositions || this.updateFacetData(), FF.facetPositions
          }
          getFacetLocalPartitioning() {
            const FF = this._internalAbstractMeshDataInfo._facetData;
            return FF.facetPartitioning || this.updateFacetData(), FF.facetPartitioning
          }
          getFacetPosition(FF) {
            const cF = AF.o.Zero();
            return this.getFacetPositionToRef(FF, cF), cF
          }
          getFacetPositionToRef(FF, cF) {
            const IF = this.getFacetLocalPositions()[FF],
              KF = this.getWorldMatrix();
            return AF.o.TransformCoordinatesToRef(IF, KF, cF), this
          }
          getFacetNormal(FF) {
            const cF = AF.o.Zero();
            return this.getFacetNormalToRef(FF, cF), cF
          }
          getFacetNormalToRef(FF, cF) {
            const IF = this.getFacetLocalNormals()[FF];
            return AF.o.TransformNormalToRef(IF, this.getWorldMatrix(), cF), this
          }
          getFacetsAtLocalCoordinates(FF, cF, IF) {
            const KF = this.iW(),
              sF = this._internalAbstractMeshDataInfo._facetData,
              AF = Math.floor((FF - KF.minimum.x * sF.partitioningBBoxRatio) * sF.subDiv.X * sF.partitioningBBoxRatio / sF.bbSize.x),
              uF = Math.floor((cF - KF.minimum.y * sF.partitioningBBoxRatio) * sF.subDiv.Y * sF.partitioningBBoxRatio / sF.bbSize.y),
              iF = Math.floor((IF - KF.minimum.z * sF.partitioningBBoxRatio) * sF.subDiv.Z * sF.partitioningBBoxRatio / sF.bbSize.z);
            return AF < 0 || AF > sF.subDiv.max || uF < 0 || uF > sF.subDiv.max || iF < 0 || iF > sF.subDiv.max ? null : sF.facetPartitioning[AF + sF.subDiv.max * uF + sF.subDiv.max * sF.subDiv.max * iF]
          }
          getClosestFacetAtCoordinates(FF, cF, IF, KF) {
            let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              uF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const iF = this.getWorldMatrix(),
              bF = AF.l.Matrix[5];
            iF.invertToRef(bF);
            const oF = AF.l.vY[8];
            AF.o.TransformCoordinatesFromFloatsToRef(FF, cF, IF, bF, oF);
            const rF = this.getClosestFacetAtLocalCoordinates(oF.x, oF.y, oF.z, KF, sF, uF);
            return KF && AF.o.TransformCoordinatesFromFloatsToRef(KF.x, KF.y, KF.z, iF, KF), rF
          }
          getClosestFacetAtLocalCoordinates(FF, cF, IF, KF) {
            let sF, AF, uF, iF, bF, oF, rF, GF, kF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              QF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              YF = null;
            const zF = this.getFacetLocalPositions(),
              BF = this.getFacetLocalNormals(),
              JF = this.getFacetsAtLocalCoordinates(FF, cF, IF);
            if (!JF) return null;
            let SF, VF, tF, RF, pF = Number.MAX_VALUE;
            for (let fF = 0; fF < JF.length; fF++) VF = JF[fF], tF = BF[VF], RF = zF[VF], iF = (FF - RF.x) * tF.x + (cF - RF.y) * tF.y + (IF - RF.z) * tF.z, (!kF || kF && QF && iF >= 0 || kF && !QF && iF <= 0) && (iF = tF.x * RF.x + tF.y * RF.y + tF.z * RF.z, bF = -(tF.x * FF + tF.y * cF + tF.z * IF - iF) / (tF.x * tF.x + tF.y * tF.y + tF.z * tF.z), oF = FF + tF.x * bF, rF = cF + tF.y * bF, GF = IF + tF.z * bF, sF = oF - FF, AF = rF - cF, uF = GF - IF, SF = sF * sF + AF * AF + uF * uF, SF < pF && (pF = SF, YF = VF, KF && (KF.x = oF, KF.y = rF, KF.z = GF)));
            return YF
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const FF = this._internalAbstractMeshDataInfo._facetData;
            return FF.facetDataEnabled && (FF.facetDataEnabled = !1, FF.facetPositions = [], FF.facetNormals = [], FF.facetPartitioning = new Array, FF.facetParameters = {}, FF.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(FF, cF) {
            return this
          }
          createNormals(FF) {
            const cF = this.getVerticesData(uF.o.PositionKind),
              IF = this.MuF();
            let KF;
            return KF = this.isVerticesDataPresent(uF.o.NormalKind) ? this.getVerticesData(uF.o.NormalKind) : [], iF.d.ComputeNormals(cF, IF, KF, {
              useRightHandedSystem: this.vN().useRightHandedSystem
            }), this.setVerticesData(uF.o.NormalKind, KF, FF), this
          }
          async optimizeIndicesAsync() {
            const FF = this.MuF();
            if (!FF) return this;
            const {
              OptimizeIndices: cF
            } = await IF.e(703).then((() => IF(57385)));
            return cF(FF), this.setIndices(FF, this.getTotalVertices()), this
          }
          alignWithNormal(FF, cF) {
            cF || (cF = RF.d.Y);
            const IF = AF.l.vY[0],
              KF = AF.l.vY[1];
            return AF.o.CrossToRef(cF, FF, KF), AF.o.CrossToRef(FF, KF, IF), this.rotationQuaternion ? AF.h.RotationQuaternionFromAxisToRef(IF, FF, KF, this.rotationQuaternion) : AF.o.RotationFromAxisToRef(IF, FF, KF, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, BF.j)("EdgesRenderer")
          }
          enableEdgesRendering(FF, cF, IF) {
            throw (0, BF.j)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.uC.filter((FF => FF.emitter === this))
          }
        }, (() => {
          const IF = "function" === typeof Symbol && Symbol.metadata ? Object.create(kF[Symbol.metadata] ?? null) : void 0;
          cF = [fF.f.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, KF.f)(FF, null, cF, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: FF => "_ApplySkeleton" in FF,
              get: FF => FF._ApplySkeleton
            },
            metadata: IF
          }, null, QF), IF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: IF
          })
        })(), FF.OCCLUSION_TYPE_NONE = ((0, KF.h)(FF, QF), 0), FF.OCCLUSION_TYPE_OPTIMISTIC = 1, FF.OCCLUSION_TYPE_STRICT = 2, FF.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, FF.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, FF.CULLINGSTRATEGY_STANDARD = 0, FF.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, FF.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, FF.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, FF.DefaultIsPickable = !0, FF
      })(),
      PF = !1;

    function TF() {
      PF || (PF = !0, (0, eF.i)("BABYLON.AbstractMesh", qF))
    }(QF = qF.prototype).createOrUpdateSubmeshesOctree ?? (QF.createOrUpdateSubmeshesOctree = (0, BF.h)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (YF = qF.prototype).getPhysicsImpostor ?? (YF.getPhysicsImpostor = (0, BF.h)("AbstractMesh", "getPhysicsImpostor")), (zF = qF.prototype).setPhysicsLinkWith ?? (zF.setPhysicsLinkWith = (0, BF.h)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(qF.prototype, "occlusionRetryCount") || Object.defineProperty(qF.prototype, "occlusionRetryCount", (0, BF.e)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(qF.prototype, "occlusionType") || Object.defineProperty(qF.prototype, "occlusionType", (0, BF.e)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(qF.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(qF.prototype, "occlusionQueryAlgorithmType", (0, BF.e)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(qF.prototype, "isOccluded") || Object.defineProperty(qF.prototype, "isOccluded", (0, BF.e)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(qF.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(qF.prototype, "isOcclusionQueryInProgress", (0, BF.e)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(qF.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(qF.prototype, "forceRenderingWhenOccluded", (0, BF.e)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(qF.prototype, "occlusionForRenderPassId") || Object.defineProperty(qF.prototype, "occlusionForRenderPassId", (0, BF.e)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(qF.prototype, "decalMap") || Object.defineProperty(qF.prototype, "decalMap", (0, BF.e)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(qF.prototype, "cW") || Object.defineProperty(qF.prototype, "cW", (0, BF.e)("AbstractMesh", "cW")), Object.getOwnPropertyDescriptor(qF.prototype, "physicsImpostor") || Object.defineProperty(qF.prototype, "physicsImpostor", (0, BF.e)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(qF.prototype, "showBoundingBox") || Object.defineProperty(qF.prototype, "showBoundingBox", (0, BF.e)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(qF.prototype, "edgesRenderer") || Object.defineProperty(qF.prototype, "edgesRenderer", (0, BF.e)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(qF.prototype, "renderOutline") || Object.defineProperty(qF.prototype, "renderOutline", (0, BF.e)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(qF.prototype, "renderOverlay") || Object.defineProperty(qF.prototype, "renderOverlay", (0, BF.e)("AbstractMesh", "renderOverlay"))
  },
  43884: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => JF
    });
    var KF = IF(40071),
      sF = IF(40184),
      AF = IF(43880),
      uF = IF(43592),
      iF = IF(43762),
      bF = IF(43889),
      oF = IF(43773),
      rF = IF(43558),
      GF = IF(41720),
      kF = IF(43486),
      QF = IF(43789),
      YF = IF(40093),
      zF = IF(43894),
      BF = IF(43527);
    class JF {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(FF) {
        this._boundingBias ? this._boundingBias.vy(FF) : this._boundingBias = FF.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(FF) {
        const cF = new JF(JF.RandomId(), FF.vN());
        return cF.applyToMesh(FF), cF
      }
      get meshes() {
        return this._meshes
      }
      constructor(FF, cF, IF) {
        let sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new KF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new KF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = cF || YF.e.LastCreatedScene, this._scene && (this.id = FF, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.gY(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = sF, null !== uF && (this._totalVertices = uF), IF ? this.setAllVerticesData(IF, sF) : null === uF && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), AF && (this.applyToMesh(AF), AF.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      vN() {
        return this._scene
      }
      gY() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let FF = 0; FF < this._meshes.length; FF++)
          if (!this._meshes[FF].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const FF = new Set;
        for (const cF in this._vertexBuffers) FF.add(this._vertexBuffers[cF].getWrapperBuffer());
        FF.forEach((FF => {
          FF._rebuild()
        }))
      }
      setAllVerticesData(FF, cF) {
        FF.applyToGeometry(this, cF), this._notifyUpdate()
      }
      setVerticesData(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 ? arguments[3] : void 0;
        IF && Array.isArray(cF) && (cF = new Float32Array(cF));
        const sF = new uF.o(this._engine, cF, FF, {
          updatable: IF,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: KF,
          label: "Geometry_" + this.id + "_" + FF
        });
        this.setVerticesBuffer(sF)
      }
      removeVerticesData(FF) {
        this._vertexBuffers[FF] && (this._vertexBuffers[FF].dispose(), delete this._vertexBuffers[FF]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const sF = FF.getKind();
        this._vertexBuffers[sF] && IF && this._vertexBuffers[sF].dispose(), FF._buffer && FF._ownsBuffer && FF._buffer._increaseReferences(), this._vertexBuffers[sF] = FF;
        const AF = this._meshes,
          iF = AF.length;
        if (sF === uF.o.PositionKind) {
          this._totalVertices = cF ?? FF._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : FF.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const IF = this._extend && this._extend.minimum || new KF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            sF = this._extend && this._extend.maximum || new KF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let FF = 0; FF < iF; FF++) {
            const cF = AF[FF];
            cF.buildBoundingInfo(IF, sF), cF._createGlobalSubMesh(cF.isUnIndexed), cF.computeWorldMatrix(!0), cF.synchronizeInstances()
          }
        }
        this._notifyUpdate(sF)
      }
      updateVerticesDataDirectly(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sF = this.getVertexBuffer(FF);
        sF && (sF.updateDirectly(cF, IF, KF), this._notifyUpdate(FF))
      }
      updateVerticesData(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = this.getVertexBuffer(FF);
        KF && (KF.update(cF), FF === uF.o.PositionKind && this._updateBoundingInfo(IF, cF), this._notifyUpdate(FF))
      }
      _updateBoundingInfo(FF, cF) {
        if (FF && this._updateExtend(cF), this._resetPointsArrayCache(), FF) {
          const FF = this._meshes;
          for (const cF of FF) {
            cF.hasBoundingInfo ? cF.iW().reConstruct(this._extend.minimum, this._extend.maximum) : cF.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const FF = cF.dL;
            for (const cF of FF) cF.refreshBoundingInfo()
          }
        }
      }
      _bind(FF, cF, IF, KF) {
        if (!FF) return;
        void 0 === cF && (cF = this._indexBuffer);
        const sF = this.getVertexBuffers();
        if (!sF) return;
        if (cF != this._indexBuffer || !this._vertexArrayObjects && !KF) return void this._engine.bindBuffers(sF, cF, FF, IF);
        const AF = KF || this._vertexArrayObjects,
          uF = this._engine;
        AF[FF.key] || (AF[FF.key] = uF.recordVertexArrayObject(sF, cF, FF, IF)), uF.bindVertexArrayObject(AF[FF.key], cF)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(FF, cF, IF) {
        const KF = this.getVertexBuffer(FF);
        return KF ? KF.getFloatData(this._totalVertices, IF || cF && 1 !== this._meshes.length) : null
      }
      copyVerticesData(FF, cF) {
        const IF = this.getVertexBuffer(FF);
        if (!IF) return;
        cF[FF] || (cF[FF] = new Float32Array(this._totalVertices * IF.getSize()));
        const KF = IF.getData();
        KF && (0, BF.e)(KF, IF.getSize(), IF.type, IF.byteOffset, IF.byteStride, IF.normalized, this._totalVertices, cF[FF])
      }
      isVertexBufferUpdatable(FF) {
        const cF = this._vertexBuffers[FF];
        return !!cF && cF.isUpdatable()
      }
      getVertexBuffer(FF) {
        return this.isReady() ? this._vertexBuffers[FF] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(FF) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[FF] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(FF)
      }
      getVerticesDataKinds() {
        const FF = [];
        let cF;
        if (!this._vertexBuffers && this._delayInfo)
          for (cF in this._delayInfo) FF.push(cF);
        else
          for (cF in this._vertexBuffers) FF.push(cF);
        return FF
      }
      updateIndices(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const KF = FF.length !== this._indices.length;
            if (IF || (this._indices = FF.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, FF, cF), KF)
              for (const FF of this._meshes) FF._createGlobalSubMesh(!0)
          } else this.setIndices(FF, null, !0)
      }
      setIndexBuffer(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = FF, this._totalVertices = cF, this._totalIndices = IF, FF.is32Bits = null === KF ? cF > 65535 : KF;
        for (const sF of this._meshes) sF._createGlobalSubMesh(!0), sF.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = FF, this._indexBufferIsUpdatable = IF, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, IF, "Geometry_" + this.id + "_IndexBuffer")), void 0 != cF && (this._totalVertices = cF);
        for (const sF of this._meshes) sF._createGlobalSubMesh(!KF), sF.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      MuF(FF, cF) {
        if (!this.isReady()) return null;
        const IF = this._indices;
        return cF || FF && 1 !== this._meshes.length ? IF.slice() : IF
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        FF && this._vertexArrayObjects && this._vertexArrayObjects[FF.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[FF.key]), delete this._vertexArrayObjects[FF.key])
      }
      releaseForMesh(FF, cF) {
        const IF = this._meshes,
          KF = IF.indexOf(FF); - 1 !== KF && (IF.splice(KF, 1), this._vertexArrayObjects && FF._invalidateInstanceVertexArrayObject(), FF._geometry = null, 0 === IF.length && cF && this.dispose())
      }
      applyToMesh(FF) {
        if (FF._geometry === this) return;
        const cF = FF._geometry;
        cF && cF.releaseForMesh(FF), this._vertexArrayObjects && FF._invalidateInstanceVertexArrayObject();
        const IF = this._meshes;
        FF._geometry = this, FF._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), IF.push(FF), this.isReady() ? this._applyToMesh(FF) : this._boundingInfo && FF.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!FF && (FF = this.getVerticesData(uF.o.PositionKind), !FF)) return;
          this._extend = (0, QF.g)(FF, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(FF) {
        for (const cF in this._vertexBuffers) {
          const IF = this._vertexBuffers[cF];
          IF._buffer.getBuffer() || IF.create(), cF === uF.o.PositionKind && (this._extend || this._updateExtend(), FF.buildBoundingInfo(this._extend.minimum, this._extend.maximum), FF._createGlobalSubMesh(FF.isUnIndexed), FF._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), FF._syncGeometryWithMorphTargetManager(), FF.synchronizeInstances()
      }
      _notifyUpdate(FF) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, FF), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const cF of this._meshes) cF._markSubMeshesAsAttributesDirty()
      }
      load(FF, cF) {
        2 !== this.delayLoadState && (this.isReady() ? cF && cF() : (this.delayLoadState = 2, this._queueLoad(FF, cF)))
      }
      _queueLoad(FF, cF) {
        this.delayLoadingFile && (FF.addPendingData(this), (async () => {
          try {
            const IF = await FF._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void FF.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(IF), this), this.delayLoadState = 1, this._delayInfo = [], FF.removePendingData(this);
            const KF = this._meshes,
              sF = KF.length;
            for (let FF = 0; FF < sF; FF++) this._applyToMesh(KF[FF]);
            cF && cF()
          } catch (IF) {
            FF.removePendingData(this), FF.Ix || GF.e.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${IF}`)
          }
        })())
      }
      toLeftHanded() {
        const FF = this.MuF(!1);
        if (null != FF && FF.length > 0) {
          for (let cF = 0; cF < FF.length; cF += 3) {
            const IF = FF[cF + 0];
            FF[cF + 0] = FF[cF + 2], FF[cF + 2] = IF
          }
          this.setIndices(FF)
        }
        const cF = this.getVerticesData(uF.o.PositionKind, !1);
        if (null != cF && cF.length > 0) {
          for (let FF = 0; FF < cF.length; FF += 3) cF[FF + 2] = -cF[FF + 2];
          this.setVerticesData(uF.o.PositionKind, cF, !1)
        }
        const IF = this.getVerticesData(uF.o.NormalKind, !1);
        if (null != IF && IF.length > 0) {
          for (let FF = 0; FF < IF.length; FF += 3) IF[FF + 2] = -IF[FF + 2];
          this.setVerticesData(uF.o.NormalKind, IF, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const FF = this.getVerticesData(uF.o.PositionKind);
        if (!FF || 0 === FF.length) return !1;
        for (let cF = 3 * this._positionsCache.length, IF = this._positionsCache.length; cF < FF.length; cF += 3, ++IF) this._positionsCache[IF] = KF.o.FromArray(FF, cF);
        for (let cF = 0, IF = 0; cF < FF.length; cF += 3, ++IF) this._positionsCache[IF].set(FF[0 + cF], FF[1 + cF], FF[2 + cF]);
        return this._positionsCache.length = FF.length / 3, this._positions = this._positionsCache, !0
      }
      Ix() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const IF in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[IF]);
          this._vertexArrayObjects = {};
          const FF = this._meshes,
            cF = FF.length;
          for (let IF = 0; IF < cF; IF++) FF[IF]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const FF = this._meshes,
          cF = FF.length;
        let IF;
        for (IF = 0; IF < cF; IF++) this.releaseForMesh(FF[IF]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const KF in this._vertexBuffers) this._vertexBuffers[KF].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const FF = this._parentContainer.geometries.indexOf(this);
          FF > -1 && this._parentContainer.geometries.splice(FF, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(FF) {
        const cF = new JF(FF, this._scene),
          IF = this.MuF(void 0, !0);
        IF && cF.setIndices(IF);
        let KF, sF = !1;
        for (KF in this._vertexBuffers) {
          const FF = this.getVertexBuffer(KF),
            IF = FF.getData();
          if (!IF) continue;
          const AF = FF.isUpdatable(),
            iF = FF.getSize(),
            {
              type: bF,
              byteOffset: oF,
              byteStride: rF,
              normalized: GF
            } = FF;
          sF = sF || AF;
          let kF = this._totalVertices;
          if (FF.getIsInstanced()) {
            let FF;
            FF = IF instanceof Array ? 4 * IF.length : IF.byteLength, kF = FF / rF
          }
          const QF = (0, BF.o)(IF, iF, bF, oF, rF, kF, !0),
            YF = new uF.o(this._engine, QF, KF, {
              updatable: AF,
              useBytes: !1,
              stride: iF,
              size: iF,
              offset: 0,
              type: bF,
              normalized: GF,
              takeBufferOwnership: !0,
              instanced: FF.getIsInstanced()
            });
          cF.setVerticesBuffer(YF, kF)
        }
        for (KF in cF._updatable = sF, cF.delayLoadState = this.delayLoadState, cF.delayLoadingFile = this.delayLoadingFile, cF._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) cF._delayInfo = cF._delayInfo || [], cF._delayInfo.push(KF);
        return cF._boundingInfo = new oF.d(this._extend.minimum, this._extend.maximum), cF
      }
      serialize() {
        const FF = {};
        return FF.id = this.id, FF.uniqueId = this.uniqueId, FF.updatable = this._updatable, kF.d && kF.d.HasTags(this) && (FF.tags = kF.d.GetTags(this)), FF
      }
      _toNumberArray(FF) {
        return Array.isArray(FF) ? FF : Array.prototype.slice.call(FF)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const FF in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, FF) && (this._vertexBuffers[FF]._buffer._data = null)
      }
      serializeVerticeData() {
        const FF = this.serialize();
        return this.isVerticesDataPresent(uF.o.PositionKind) && (FF.positions = this._toNumberArray(this.getVerticesData(uF.o.PositionKind)), this.isVertexBufferUpdatable(uF.o.PositionKind) && (FF.positionsUpdatable = !0)), this.isVerticesDataPresent(uF.o.NormalKind) && (FF.normals = this._toNumberArray(this.getVerticesData(uF.o.NormalKind)), this.isVertexBufferUpdatable(uF.o.NormalKind) && (FF.normalsUpdatable = !0)), this.isVerticesDataPresent(uF.o.TangentKind) && (FF.tangents = this._toNumberArray(this.getVerticesData(uF.o.TangentKind)), this.isVertexBufferUpdatable(uF.o.TangentKind) && (FF.tangentsUpdatable = !0)), this.isVerticesDataPresent(uF.o.UVKind) && (FF.uvs = this._toNumberArray(this.getVerticesData(uF.o.UVKind)), this.isVertexBufferUpdatable(uF.o.UVKind) && (FF.uvsUpdatable = !0)), this.isVerticesDataPresent(uF.o.UV2Kind) && (FF.uvs2 = this._toNumberArray(this.getVerticesData(uF.o.UV2Kind)), this.isVertexBufferUpdatable(uF.o.UV2Kind) && (FF.uvs2Updatable = !0)), this.isVerticesDataPresent(uF.o.UV3Kind) && (FF.uvs3 = this._toNumberArray(this.getVerticesData(uF.o.UV3Kind)), this.isVertexBufferUpdatable(uF.o.UV3Kind) && (FF.uvs3Updatable = !0)), this.isVerticesDataPresent(uF.o.UV4Kind) && (FF.uvs4 = this._toNumberArray(this.getVerticesData(uF.o.UV4Kind)), this.isVertexBufferUpdatable(uF.o.UV4Kind) && (FF.uvs4Updatable = !0)), this.isVerticesDataPresent(uF.o.UV5Kind) && (FF.uvs5 = this._toNumberArray(this.getVerticesData(uF.o.UV5Kind)), this.isVertexBufferUpdatable(uF.o.UV5Kind) && (FF.uvs5Updatable = !0)), this.isVerticesDataPresent(uF.o.UV6Kind) && (FF.uvs6 = this._toNumberArray(this.getVerticesData(uF.o.UV6Kind)), this.isVertexBufferUpdatable(uF.o.UV6Kind) && (FF.uvs6Updatable = !0)), this.isVerticesDataPresent(uF.o.ColorKind) && (FF.colors = this._toNumberArray(this.getVerticesData(uF.o.ColorKind)), this.isVertexBufferUpdatable(uF.o.ColorKind) && (FF.colorsUpdatable = !0)), this.isVerticesDataPresent(uF.o.MatricesIndicesKind) && (FF.matricesIndices = this._toNumberArray(this.getVerticesData(uF.o.MatricesIndicesKind)), FF.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(uF.o.MatricesIndicesKind) && (FF.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(uF.o.MatricesWeightsKind) && (FF.matricesWeights = this._toNumberArray(this.getVerticesData(uF.o.MatricesWeightsKind)), this.isVertexBufferUpdatable(uF.o.MatricesWeightsKind) && (FF.matricesWeightsUpdatable = !0)), FF.indices = this._toNumberArray(this.MuF()), FF
      }
      static ExtractFromMesh(FF, cF) {
        const IF = FF._geometry;
        return IF ? IF.copy(cF) : null
      }
      static RandomId() {
        return rF.l.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(FF, cF) {
        for (let IF = 0; IF < cF.geometries.length; IF++)
          if (cF.geometries[IF]._loadedUniqueId === FF) return cF.geometries[IF];
        return null
      }
      static _ImportGeometry(FF, cF) {
        const IF = cF.vN(),
          KF = FF.geometryUniqueId,
          AF = FF.geometryId;
        if (KF || AF) {
          const FF = KF ? this._GetGeometryByLoadedUniqueId(KF, IF) : IF.getGeometryById(AF);
          FF && FF.applyToMesh(cF)
        } else if (FF instanceof ArrayBuffer) {
          const IF = cF._binaryInfo;
          if (IF.positionsAttrDesc && IF.positionsAttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.positionsAttrDesc.offset, IF.positionsAttrDesc.count);
            cF.setVerticesData(uF.o.PositionKind, KF, !1)
          }
          if (IF.normalsAttrDesc && IF.normalsAttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.normalsAttrDesc.offset, IF.normalsAttrDesc.count);
            cF.setVerticesData(uF.o.NormalKind, KF, !1)
          }
          if (IF.tangetsAttrDesc && IF.tangetsAttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.tangetsAttrDesc.offset, IF.tangetsAttrDesc.count);
            cF.setVerticesData(uF.o.TangentKind, KF, !1)
          }
          if (IF.uvsAttrDesc && IF.uvsAttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.uvsAttrDesc.offset, IF.uvsAttrDesc.count);
            if (zF.e)
              for (let FF = 1; FF < KF.length; FF += 2) KF[FF] = 1 - KF[FF];
            cF.setVerticesData(uF.o.UVKind, KF, !1)
          }
          if (IF.uvs2AttrDesc && IF.uvs2AttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.uvs2AttrDesc.offset, IF.uvs2AttrDesc.count);
            if (zF.e)
              for (let FF = 1; FF < KF.length; FF += 2) KF[FF] = 1 - KF[FF];
            cF.setVerticesData(uF.o.UV2Kind, KF, !1)
          }
          if (IF.uvs3AttrDesc && IF.uvs3AttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.uvs3AttrDesc.offset, IF.uvs3AttrDesc.count);
            if (zF.e)
              for (let FF = 1; FF < KF.length; FF += 2) KF[FF] = 1 - KF[FF];
            cF.setVerticesData(uF.o.UV3Kind, KF, !1)
          }
          if (IF.uvs4AttrDesc && IF.uvs4AttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.uvs4AttrDesc.offset, IF.uvs4AttrDesc.count);
            if (zF.e)
              for (let FF = 1; FF < KF.length; FF += 2) KF[FF] = 1 - KF[FF];
            cF.setVerticesData(uF.o.UV4Kind, KF, !1)
          }
          if (IF.uvs5AttrDesc && IF.uvs5AttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.uvs5AttrDesc.offset, IF.uvs5AttrDesc.count);
            if (zF.e)
              for (let FF = 1; FF < KF.length; FF += 2) KF[FF] = 1 - KF[FF];
            cF.setVerticesData(uF.o.UV5Kind, KF, !1)
          }
          if (IF.uvs6AttrDesc && IF.uvs6AttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.uvs6AttrDesc.offset, IF.uvs6AttrDesc.count);
            if (zF.e)
              for (let FF = 1; FF < KF.length; FF += 2) KF[FF] = 1 - KF[FF];
            cF.setVerticesData(uF.o.UV6Kind, KF, !1)
          }
          if (IF.colorsAttrDesc && IF.colorsAttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.colorsAttrDesc.offset, IF.colorsAttrDesc.count);
            cF.setVerticesData(uF.o.ColorKind, KF, !1, IF.colorsAttrDesc.stride)
          }
          if (IF.matricesIndicesAttrDesc && IF.matricesIndicesAttrDesc.count > 0) {
            const KF = new Int32Array(FF, IF.matricesIndicesAttrDesc.offset, IF.matricesIndicesAttrDesc.count),
              sF = [];
            for (let FF = 0; FF < KF.length; FF++) {
              const cF = KF[FF];
              sF.push(255 & cF), sF.push((65280 & cF) >> 8), sF.push((16711680 & cF) >> 16), sF.push(cF >> 24 & 255)
            }
            cF.setVerticesData(uF.o.MatricesIndicesKind, sF, !1)
          }
          if (IF.matricesIndicesExtraAttrDesc && IF.matricesIndicesExtraAttrDesc.count > 0) {
            const KF = new Int32Array(FF, IF.matricesIndicesExtraAttrDesc.offset, IF.matricesIndicesExtraAttrDesc.count),
              sF = [];
            for (let FF = 0; FF < KF.length; FF++) {
              const cF = KF[FF];
              sF.push(255 & cF), sF.push((65280 & cF) >> 8), sF.push((16711680 & cF) >> 16), sF.push(cF >> 24 & 255)
            }
            cF.setVerticesData(uF.o.MatricesIndicesExtraKind, sF, !1)
          }
          if (IF.matricesWeightsAttrDesc && IF.matricesWeightsAttrDesc.count > 0) {
            const KF = new Float32Array(FF, IF.matricesWeightsAttrDesc.offset, IF.matricesWeightsAttrDesc.count);
            cF.setVerticesData(uF.o.MatricesWeightsKind, KF, !1)
          }
          if (IF.indicesAttrDesc && IF.indicesAttrDesc.count > 0) {
            const KF = new Int32Array(FF, IF.indicesAttrDesc.offset, IF.indicesAttrDesc.count);
            cF.setIndices(KF, null)
          }
          if (IF.subMeshesAttrDesc && IF.subMeshesAttrDesc.count > 0) {
            const KF = new Int32Array(FF, IF.subMeshesAttrDesc.offset, 5 * IF.subMeshesAttrDesc.count);
            cF.dL = [];
            for (let FF = 0; FF < IF.subMeshesAttrDesc.count; FF++) {
              const IF = KF[5 * FF + 0],
                sF = KF[5 * FF + 1],
                AF = KF[5 * FF + 2],
                uF = KF[5 * FF + 3],
                bF = KF[5 * FF + 4];
              iF.e.AddToMesh(IF, sF, AF, uF, bF, cF)
            }
          }
        } else if (FF.positions && FF.normals && FF.indices) {
          if (cF.setVerticesData(uF.o.PositionKind, FF.positions, FF.positions._updatable || FF.positionsUpdatable), cF.setVerticesData(uF.o.NormalKind, FF.normals, FF.normals._updatable || FF.normalsUpdatable), FF.tangents && cF.setVerticesData(uF.o.TangentKind, FF.tangents, FF.tangents._updatable || FF.tangentsUpdatable), FF.uvs && cF.setVerticesData(uF.o.UVKind, FF.uvs, FF.uvs._updatable || FF.uvsUpdatable), FF.uvs2 && cF.setVerticesData(uF.o.UV2Kind, FF.uvs2, FF.uvs2._updatable || FF.uvs2Updatable), FF.uvs3 && cF.setVerticesData(uF.o.UV3Kind, FF.uvs3, FF.uvs3._updatable || FF.uvs3Updatable), FF.uvs4 && cF.setVerticesData(uF.o.UV4Kind, FF.uvs4, FF.uvs4._updatable || FF.uvs4Updatable), FF.uvs5 && cF.setVerticesData(uF.o.UV5Kind, FF.uvs5, FF.uvs5._updatable || FF.uvs5Updatable), FF.uvs6 && cF.setVerticesData(uF.o.UV6Kind, FF.uvs6, FF.uvs6._updatable || FF.uvs6Updatable), FF.colors && cF.setVerticesData(uF.o.ColorKind, sF.e.CheckColors4(FF.colors, FF.positions.length / 3), FF.colors._updatable), FF.matricesIndices)
            if (FF.matricesIndices._isExpanded || FF.matricesIndicesExpanded) delete FF.matricesIndices._isExpanded, delete FF.matricesIndicesExpanded, cF.setVerticesData(uF.o.MatricesIndicesKind, FF.matricesIndices, FF.matricesIndices._updatable || FF.matricesIndicesUpdatable);
            else {
              const IF = [];
              for (let cF = 0; cF < FF.matricesIndices.length; cF++) {
                const KF = FF.matricesIndices[cF];
                IF.push(255 & KF), IF.push((65280 & KF) >> 8), IF.push((16711680 & KF) >> 16), IF.push(KF >> 24 & 255)
              }
              cF.setVerticesData(uF.o.MatricesIndicesKind, IF, FF.matricesIndices._updatable || FF.matricesIndicesUpdatable)
            } if (FF.matricesIndicesExtra)
            if (FF.matricesIndicesExtraExpanded || FF.matricesIndicesExtra._isExpanded) delete FF.matricesIndices._isExpanded, delete FF.matricesIndicesExtraExpanded, cF.setVerticesData(uF.o.MatricesIndicesExtraKind, FF.matricesIndicesExtra, FF.matricesIndicesExtra._updatable || FF.matricesIndicesExtraUpdatable);
            else {
              const IF = [];
              for (let cF = 0; cF < FF.matricesIndicesExtra.length; cF++) {
                const KF = FF.matricesIndicesExtra[cF];
                IF.push(255 & KF), IF.push((65280 & KF) >> 8), IF.push((16711680 & KF) >> 16), IF.push(KF >> 24 & 255)
              }
              cF.setVerticesData(uF.o.MatricesIndicesExtraKind, IF, FF.matricesIndicesExtra._updatable || FF.matricesIndicesExtraUpdatable)
            } FF.matricesWeights && (JF._CleanMatricesWeights(FF, cF), cF.setVerticesData(uF.o.MatricesWeightsKind, FF.matricesWeights, FF.matricesWeights._updatable)), FF.matricesWeightsExtra && cF.setVerticesData(uF.o.MatricesWeightsExtraKind, FF.matricesWeightsExtra, FF.matricesWeights._updatable), cF.setIndices(FF.indices, null)
        }
        if (FF.dL) {
          cF.dL = [];
          for (let IF = 0; IF < FF.dL.length; IF++) {
            const KF = FF.dL[IF];
            iF.e.AddToMesh(KF.materialIndex, KF.verticesStart, KF.verticesCount, KF.indexStart, KF.indexCount, cF)
          }
        }
        cF._shouldGenerateFlatShading && (cF.convertToFlatShadedMesh(), cF._shouldGenerateFlatShading = !1), cF.computeWorldMatrix(!0), IF.onMeshImportedObservable.notifyObservers(cF)
      }
      static _CleanMatricesWeights(FF, cF) {
        const IF = .001;
        if (!bF.b.CleanBoneMatrixWeights) return;
        let KF;
        if (!(FF.skeletonId > -1)) return;
        {
          const IF = cF.vN().getLastSkeletonById(FF.skeletonId);
          if (!IF) return;
          KF = IF.bones.length
        }
        const sF = cF.getVerticesData(uF.o.MatricesIndicesKind),
          AF = cF.getVerticesData(uF.o.MatricesIndicesExtraKind),
          iF = FF.matricesWeights,
          oF = FF.matricesWeightsExtra,
          rF = FF.numBoneInfluencer,
          GF = iF.length;
        for (let uF = 0; uF < GF; uF += 4) {
          let FF = 0,
            cF = -1;
          for (let KF = 0; KF < 4; KF++) {
            const sF = iF[uF + KF];
            FF += sF, sF < IF && cF < 0 && (cF = KF)
          }
          if (oF)
            for (let KF = 0; KF < 4; KF++) {
              const sF = oF[uF + KF];
              FF += sF, sF < IF && cF < 0 && (cF = KF + 4)
            }
          if ((cF < 0 || cF > rF - 1) && (cF = rF - 1), FF > IF) {
            const cF = 1 / FF;
            for (let FF = 0; FF < 4; FF++) iF[uF + FF] *= cF;
            if (oF)
              for (let FF = 0; FF < 4; FF++) oF[uF + FF] *= cF
          } else cF >= 4 ? (oF[uF + cF - 4] = 1 - FF, AF[uF + cF - 4] = KF) : (iF[uF + cF] = 1 - FF, sF[uF + cF] = KF)
        }
        cF.setVerticesData(uF.o.MatricesIndicesKind, sF), FF.matricesWeightsExtra && cF.setVerticesData(uF.o.MatricesIndicesExtraKind, AF)
      }
      static Parse(FF, cF, IF) {
        const sF = new JF(FF.id, cF, void 0, FF.updatable);
        return sF._loadedUniqueId = FF.uniqueId, kF.d && kF.d.AddTagsTo(sF, FF.tags), FF.delayLoadingFile ? (sF.delayLoadState = 4, sF.delayLoadingFile = IF + FF.delayLoadingFile, sF._boundingInfo = new oF.d(KF.o.FromArray(FF.boundingBoxMinimum), KF.o.FromArray(FF.boundingBoxMaximum)), sF._delayInfo = [], FF.hasUVs && sF._delayInfo.push(uF.o.UVKind), FF.hasUVs2 && sF._delayInfo.push(uF.o.UV2Kind), FF.hasUVs3 && sF._delayInfo.push(uF.o.UV3Kind), FF.hasUVs4 && sF._delayInfo.push(uF.o.UV4Kind), FF.hasUVs5 && sF._delayInfo.push(uF.o.UV5Kind), FF.hasUVs6 && sF._delayInfo.push(uF.o.UV6Kind), FF.hasColors && sF._delayInfo.push(uF.o.ColorKind), FF.hasMatricesIndices && sF._delayInfo.push(uF.o.MatricesIndicesKind), FF.hasMatricesWeights && sF._delayInfo.push(uF.o.MatricesWeightsKind), sF._delayLoadingFunction = AF.d.ImportVertexData) : AF.d.ImportVertexData(FF, sF), cF.pushGeometry(sF, !0), sF
      }
    }
  },
  43922: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => GF,
      e: () => YF
    });
    var KF = IF(40071),
      sF = IF(41720),
      AF = IF(43902),
      uF = IF(43865),
      iF = IF(41713),
      bF = IF(43906),
      oF = IF(43592),
      rF = IF(40111);
    class GF extends AF.e {
      constructor(FF, cF) {
        super(FF, cF.vN()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, cF.qIF(this), this._sourceMesh = cF, this._unIndexed = cF._unIndexed, this.position.vy(cF.position), this.rotation.vy(cF.rotation), this.HG.vy(cF.HG), cF.rotationQuaternion && (this.rotationQuaternion = cF.rotationQuaternion.clone()), this.animations = cF.animations.slice();
        for (const IF of cF.getAnimationRanges()) null != IF && this.createAnimationRange(IF.name, IF.from, IF.to);
        if (this.infiniteDistance = cF.infiniteDistance, this.setPivotMatrix(cF.getPivotMatrix()), cF.skeleton || cF.morphTargetManager || !cF.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const FF = cF.iW();
          this.buildBoundingInfo(FF.minimum, FF.maximum)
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
      set receiveShadows(FF) {
        this._sourceMesh?.receiveShadows !== FF && sF.e.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(FF) {
        this._sourceMesh?.material !== FF && sF.e.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(FF) {
        this._sourceMesh?.visibility !== FF && sF.e.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(FF) {
        this._sourceMesh?.skeleton !== FF && sF.e.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(FF) {
        this._sourceMesh && FF !== this._sourceMesh.renderingGroupId && sF.e.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(FF) {
        this._sourceMesh && FF !== this._sourceMesh.meshBlendingTag && sF.e.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get ZoF() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(FF) {
        return this._sourceMesh.createInstance(FF)
      }
      isReady() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(FF, !0)
      }
      getVerticesData(FF, cF, IF) {
        return this._sourceMesh.getVerticesData(FF, cF, IF)
      }
      copyVerticesData(FF, cF) {
        this._sourceMesh.copyVerticesData(FF, cF)
      }
      getVertexBuffer(FF, cF) {
        return this._sourceMesh.getVertexBuffer(FF, cF)
      }
      setVerticesData(FF, cF, IF, KF) {
        return this.ZoF && this.ZoF.setVerticesData(FF, cF, IF, KF), this.ZoF
      }
      updateVerticesData(FF, cF, IF, KF) {
        return this.ZoF && this.ZoF.updateVerticesData(FF, cF, IF, KF), this.ZoF
      }
      setIndices(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.ZoF && this.ZoF.setIndices(FF, cF), this.ZoF
      }
      isVerticesDataPresent(FF) {
        return this._sourceMesh.isVerticesDataPresent(FF)
      }
      MuF() {
        return this._sourceMesh.MuF()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let FF, cF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          IF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.iW().isLocked) return this;
        FF = "object" === typeof cF ? cF : {
          applySkeleton: cF,
          applyMorph: IF
        };
        const KF = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(FF, null, oF.o.PositionKind), KF), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(FF, cF) {
        if (super._activate(FF, cF), this._sourceMesh.dL || sF.e.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, FF), cF) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== bF.f.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new KF.e);
          const FF = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, KF.l.vY[7].vy(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.vy(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.vy(KF.l.vY[7]), this._currentLOD._masterMesh = FF, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get Gw() {
        return !0
      }
      getLOD(FF) {
        if (!FF) return this;
        const cF = this.ZoF.getLODLevels();
        if (cF && 0 !== cF.length) {
          const cF = this.iW();
          this._currentLOD = this.ZoF.getLOD(FF, cF.foF)
        } else this._currentLOD = this.ZoF;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(FF) {
        return this.ZoF._preActivateForIntermediateRendering(FF)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.dL)
          for (let FF = 0; FF < this._sourceMesh.dL.length; FF++) this._sourceMesh.dL[FF].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.iW().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const KF = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(FF);
        if (iF.d.DeepCopy(this, KF, ["name", "dL", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "ZoF", "Gw", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "noF", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "crF", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), cF && (KF.parent = cF), !IF)
          for (let sF = 0; sF < this.vN().meshes.length; sF++) {
            const FF = this.vN().meshes[sF];
            FF.parent === this && FF.clone(FF.name, KF)
          }
        return KF.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(KF), KF
      }
      dispose(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.TIF(this), super.dispose(FF, cF)
      }
      _serializeAsParent(FF) {
        super._serializeAsParent(FF), FF.parentId = this._sourceMesh.uniqueId, FF.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const KF = this.clone("Clone of " + (this.name || this.id), FF || this.parent, !0, cF && cF.newSourcedMesh);
        KF && IF && IF(this, KF);
        for (const sF of this.getChildTransformNodes(!0)) sF.instantiateHierarchy(KF, cF, IF);
        return KF
      }
    }
    let kF = !1;

    function QF(FF, cF, IF, KF, sF) {
      for (let AF = 0; AF < cF.length; AF++) {
        const uF = FF[cF[AF]] ?? 0,
          iF = sF + IF[AF];
        uF.toArray ? uF.toArray(KF, iF) : uF.copyToArray ? uF.copyToArray(KF, iF) : KF[iF] = uF
      }
    }

    function YF() {
      kF || (kF = !0, uF.b._instancedMeshFactory = (FF, cF) => {
        const IF = new GF(FF, cF);
        if (cF.cW) {
          IF.cW = {};
          for (const FF in cF.cW) IF.cW[FF] = cF.cW[FF]
        }
        return IF
      }, uF.b.prototype.FW = function(FF, cF) {
        if (!this.cW) {
          this.cW = {};
          for (const FF of this.instances) FF.cW = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.gY().getCaps().vertexArrayObject ? {} : void 0
        }), this.cW[FF] = null, this._userInstancedBuffersStorage.strides[FF] = cF;
        const IF = this._userInstancedBuffersStorage;
        IF.interleavedKinds = [], IF.interleavedOffsets = [], IF.interleavedRowStride = 0;
        for (const KF in IF.strides) IF.interleavedKinds.push(KF), IF.interleavedOffsets.push(IF.interleavedRowStride), IF.interleavedRowStride += IF.strides[KF];
        IF.interleavedData = new Float32Array(32 * IF.interleavedRowStride);
        for (const KF in IF.interleavedBuffers) IF.interleavedBuffers[KF].buffer.dispose();
        IF.interleavedBuffers = {}, IF.vertexBuffers[FF] = null;
        for (const KF of this.instances) KF.cW[FF] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, uF.b.prototype._processInstancedBuffers = function(FF, cF) {
        const IF = this._userInstancedBuffersStorage,
          KF = IF.interleavedRowStride;
        if (!KF) return;
        const sF = FF ? FF.length : 0,
          AF = (sF + 1) * KF;
        let uF = IF.interleavedData;
        if (uF.length < AF) {
          let FF = uF.length;
          for (; FF < AF;) FF *= 2;
          uF = IF.interleavedData = new Float32Array(FF)
        }
        const iF = IF.interleavedKinds,
          bF = IF.interleavedOffsets;
        let rF = 0;
        cF && (QF(this.cW, iF, bF, uF, rF), rF += KF);
        for (let oF = 0; oF < sF; oF++) QF(FF[oF].cW, iF, bF, uF, rF), rF += KF;
        let GF = "shared",
          kF = IF.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (GF = this._instanceDataStorage.engine.currentRenderPassId, IF.renderPasses || (IF.renderPasses = {}), IF.renderPasses[GF] || (IF.renderPasses[GF] = {}), kF = IF.renderPasses[GF]);
        const YF = IF.interleavedBuffers[GF];
        let zF = !YF || YF.data !== uF;
        for (let oF = 0; !zF && oF < iF.length; oF++) zF = !kF[iF[oF]];
        if (!zF) return void YF.buffer.updateDirectly(uF, 0);
        YF?.buffer.dispose();
        const BF = new oF.e(this.gY(), uF, !0, KF, !1, !0);
        for (let oF = 0; oF < iF.length; oF++) {
          const FF = iF[oF],
            cF = BF.createVertexBuffer(FF, bF[oF], IF.strides[FF]);
          cF.hashCode += cF.byteOffset * 2 ** 24, kF[FF] = cF
        }
        IF.interleavedBuffers[GF] = {
          buffer: BF,
          data: uF
        }, this._invalidateInstanceVertexArrayObject()
      }, uF.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const FF in this._userInstancedBuffersStorage.vertexArrayObjects) this.gY().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[FF]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, uF.b.prototype._disposeInstanceSpecificData = function() {
        for (const cF in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[cF].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const cF in this.cW) this._userInstancedBuffersStorage.vertexBuffers[cF] && this._userInstancedBuffersStorage.vertexBuffers[cF].dispose();
        const FF = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (FF) {
          for (const cF in FF) FF[cF].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.cW = {}
      }, (0, rF.i)("BABYLON.InstancedMesh", GF))
    }
  },
  43865: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => gF,
      f: () => vF,
      g: () => mF
    });
    var KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF = IF(40097),
      SF = IF(43558),
      VF = IF(43507),
      tF = IF(41713),
      RF = IF(43486),
      pF = IF(43872),
      fF = IF(43672),
      MF = IF(40071),
      eF = IF(40184),
      DF = IF(43675),
      LF = IF(43592),
      CF = IF(43880),
      xF = IF(43884),
      aF = IF(43902),
      qF = IF(43762),
      PF = IF(43757),
      TF = IF(43842),
      dF = IF(43908),
      XF = IF(43889),
      yF = IF(43481),
      lF = IF(41720),
      HF = IF(40111),
      OF = IF(43351),
      UF = IF(43620);
    class hF {
      constructor(FF, cF) {
        this.distanceOrScreenCoverage = FF, this.mesh = cF
      }
    }
    class mF {}
    class nF {
      constructor() {
        this.batchCache = new jF(this), this.batchCacheReplacementModeInFrozenMode = new jF(this), this.instancesBufferSize = 2048
      }
    }
    class ZF {
      constructor() {
        this.renderPasses = {}
      }
    }
    class jF {
      constructor(FF) {
        this.parent = FF, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class NF {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class wF {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const EF = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class gF extends aF.e {
      static _GetDefaultSideOrientation(FF) {
        return FF || gF.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(FF) {
        this._internalMeshDataInfo._useLODScreenCoverage = FF, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(FF) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== FF && (FF && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(LF.o.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(LF.o.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = FF, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new JF.c), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new JF.c), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new JF.c), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new JF.c), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new JF.c), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(FF) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(FF)
      }
      get noF() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(FF) {
        this._internalMeshDataInfo._forcedInstanceCount = FF
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(FF) {
        this._internalMeshDataInfo._sideOrientation = FF, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === FF || !this._scene.useRightHandedSystem && 0 === FF
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(FF) {
        this.sideOrientation = FF, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(FF) {
        this._internalMeshDataInfo._overrideRenderingFillMode = FF
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(FF) {
        FF && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (FF.sideOrientation = null), this._setMaterial(FF)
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
      set isUnIndexed(FF) {
        this._unIndexed !== FF && (this._unIndexed = FF, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const FF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return FF ? FF.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const FF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return FF ? FF.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(FF) {
        this._instanceDataStorage.manualUpdate = FF
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(FF) {
        this._instanceDataStorage.previousManualUpdate = FF
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(FF) {
        this._instanceDataStorage.forceMatrixUpdates = FF
      }
      _copySource(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sF = this.vN();
        if (FF._geometry && FF._geometry.applyToMesh(this), tF.d.DeepCopy(FF, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "noF", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "Gw", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "crF", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = FF, sF.useClonedMeshMap && (FF._internalMeshDataInfo.meshMap || (FF._internalMeshDataInfo.meshMap = {}), FF._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = FF._originalBuilderSideOrientation, this._creationDataStorage = FF._creationDataStorage, FF._ranges) {
          const cF = FF._ranges;
          for (const FF in cF) Object.prototype.hasOwnProperty.call(cF, FF) && cF[FF] && this.createAnimationRange(FF, cF[FF].from, cF[FF].to)
        }
        if (FF.metadata && FF.metadata.clone ? this.metadata = FF.metadata.clone() : this.metadata = FF.metadata, this._internalMetadata = FF._internalMetadata, this.meshBlendingTag = FF.meshBlendingTag, RF.d && RF.d.HasTags(FF) && RF.d.AddTagsTo(this, RF.d.GetTags(FF, !0)), this.pR(FF.isEnabled(!1)), this.parent = FF.parent, this.setPivotMatrix(FF.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + FF.id, this.material = FF.material, !cF) {
          const sF = FF.getDescendants(!0);
          for (let FF = 0; FF < sF.length; FF++) {
            const AF = sF[FF];
            AF._isMesh ? (EF.parent = this, EF.doNotCloneChildren = cF, EF.clonePhysicsImpostor = IF, EF.cloneThinInstances = KF, AF.clone(this.name + "." + AF.name, EF)) : AF.clone && AF.clone(this.name + "." + AF.name, this)
          }
        }
        if (FF.morphTargetManager && (this.morphTargetManager = FF.morphTargetManager), (0, OF.d)(sF.getPhysicsEngine)) {
          const cF = sF.getPhysicsEngine();
          if (IF && cF)
            if (1 === cF.getPluginVersion()) {
              const IF = cF.getImpostorForPhysicsObject(FF);
              IF && (this.physicsImpostor = IF.clone(this))
            } else 2 === cF.getPluginVersion() && FF.physicsBody && FF.physicsBody.clone(this)
        }
        for (let AF = 0; AF < sF.uC.length; AF++) {
          const cF = sF.uC[AF];
          cF.emitter === FF && cF.clone(cF.name, this)
        }
        if (this.skeleton = FF.skeleton, KF && (FF._thinInstanceDataStorage.matrixData ? (this.mIF("matrix", new Float32Array(FF._thinInstanceDataStorage.matrixData), 16, !FF._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = FF._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = FF._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = FF._thinInstanceDataStorage.matrixBufferSize, FF._userThinInstanceBuffersStorage)) {
          const cF = FF._userThinInstanceBuffersStorage;
          for (const FF in cF.data) this.mIF(FF, new Float32Array(cF.data[FF]), cF.strides[FF], !cF.vertexBuffers?.[FF]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[FF] = cF.sizes[FF]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(FF) {
        let cF, IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          AF = arguments.length > 4 ? arguments[4] : void 0,
          uF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(FF, IF), this._internalMeshDataInfo = new wF, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new NF, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = gF.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, IF = this.vN(), this._instanceDataStorage = new ZF, this._instanceDataStorage.engine = IF.gY(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new nF), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (FF, cF, IF) => {
          FF && IF && (this._uniformBuffer ? this.transferToEffect(cF) : IF.bindOnlyWorldMatrix(cF))
        };
        let iF = !1;
        if (KF && void 0 === KF._addToSceneRootNodes) {
          const FF = KF;
          cF = FF.parent ?? null, sF = FF.source ?? null, AF = FF.doNotCloneChildren ?? !1, uF = FF.clonePhysicsImpostor ?? !0, iF = FF.cloneThinInstances ?? !1
        } else cF = KF;
        sF && this._copySource(sF, AF, uF, iF), null !== cF && (this.parent = cF), this._instanceDataStorage.hardwareInstancedRendering = this.gY().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = FF => {
          FF.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new JF.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), sF && sF.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const KF = 0 === this.getTotalVertices() || cF && cF.doNotInstantiate && (!0 === cF.doNotInstantiate || cF.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), FF || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        KF.parent = FF || this.parent, KF.position = this.position.clone(), KF.HG = this.HG.clone(), this.rotationQuaternion ? KF.rotationQuaternion = this.rotationQuaternion.clone() : KF.rotation = this.rotation.clone(), IF && IF(this, KF);
        for (const sF of this.getChildTransformNodes(!0)) "InstancedMesh" === sF.getClassName() && "Mesh" === KF.getClassName() && sF.ZoF === this ? sF.instantiateHierarchy(KF, {
          doNotInstantiate: cF && cF.doNotInstantiate || !1,
          newSourcedMesh: KF
        }, IF) : sF.instantiateHierarchy(KF, cF, IF);
        return KF
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(FF) {
        let cF = super.toString(FF);
        if (cF += ", n vertices: " + this.getTotalVertices(), cF += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let IF = 0; IF < this.animations.length; IF++) cF += ", animation[0]: " + this.animations[IF].toString(FF);
        if (FF)
          if (this._geometry) {
            const FF = this.MuF(),
              IF = this.getVerticesData(LF.o.PositionKind);
            IF && FF && (cF += ", flat shading: " + (IF.length / 3 === FF.length ? "YES" : "NO"))
          } else cF += ", flat shading: UNKNOWN";
        return cF
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const FF of this.instances) FF._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const FF = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((cF, IF) => cF.distanceOrScreenCoverage < IF.distanceOrScreenCoverage ? FF : cF.distanceOrScreenCoverage > IF.distanceOrScreenCoverage ? -FF : 0))
      }
      addLODLevel(FF, cF) {
        if (cF && cF._masterMesh) return lF.e.Warn("You cannot use a mesh as LOD level twice"), this;
        const IF = new hF(FF, cF);
        return this._internalMeshDataInfo._LODLevels.push(IF), cF && (cF._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(FF) {
        const cF = this._internalMeshDataInfo;
        for (let IF = 0; IF < cF._LODLevels.length; IF++) {
          const KF = cF._LODLevels[IF];
          if (KF.distanceOrScreenCoverage === FF) return KF.mesh
        }
        return null
      }
      removeLODLevel(FF) {
        const cF = this._internalMeshDataInfo;
        for (let IF = 0; IF < cF._LODLevels.length; IF++) cF._LODLevels[IF].mesh === FF && (cF._LODLevels.splice(IF, 1), FF && (FF._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(FF, cF) {
        const IF = this._internalMeshDataInfo;
        if (!IF._LODLevels || 0 === IF._LODLevels.length) return this;
        const KF = cF || this.iW().foF,
          sF = FF.mode === fF.d.ORTHOGRAPHIC_CAMERA ? FF.minZ : KF.centerWorld.subtract(FF.globalPosition).length();
        let AF = sF,
          uF = 1;
        if (IF._useLODScreenCoverage) {
          const cF = FF.screenArea;
          let IF = KF.radiusWorld * FF.minZ / sF;
          IF = IF * IF * Math.PI, AF = IF / cF, uF = -1
        }
        if (uF * IF._LODLevels[IF._LODLevels.length - 1].distanceOrScreenCoverage > uF * AF) return this.onLODLevelSelection && this.onLODLevelSelection(AF, this, this), this;
        for (let iF = 0; iF < IF._LODLevels.length; iF++) {
          const FF = IF._LODLevels[iF];
          if (uF * FF.distanceOrScreenCoverage < uF * AF) {
            if (FF.mesh) {
              if (4 === FF.mesh.delayLoadState) return FF.mesh._checkDelayState(), this;
              if (2 === FF.mesh.delayLoadState) return this;
              FF.mesh._preActivate(), FF.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(AF, this, FF.mesh), FF.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(AF, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(FF, cF, IF, KF) {
        if (!this._geometry) return null;
        let sF = KF ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[FF]?.getFloatData(this.instances.length + 1, IF || cF && 1 !== this._geometry.meshes.length);
        return sF || (sF = this._geometry.getVerticesData(FF, cF, IF)), sF
      }
      copyVerticesData(FF, cF) {
        this._geometry && this._geometry.copyVerticesData(FF, cF)
      }
      getVertexBuffer(FF, cF) {
        return this._geometry ? (cF ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[FF]) ?? this._geometry.getVertexBuffer(FF) : null
      }
      isVerticesDataPresent(FF, cF) {
        return this._geometry ? !cF && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[FF] || this._geometry.isVerticesDataPresent(FF) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(FF)
      }
      isVertexBufferUpdatable(FF, cF) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(FF);
        if (!cF) {
          const cF = this._userInstancedBuffersStorage?.vertexBuffers[FF];
          if (cF) return cF.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(FF)
      }
      getVerticesDataKinds(FF) {
        if (!this._geometry) {
          const FF = [];
          if (this._delayInfo)
            for (const cF of this._delayInfo) FF.push(cF);
          return FF
        }
        const cF = this._geometry.getVerticesDataKinds();
        if (!FF && this._userInstancedBuffersStorage)
          for (const IF in this._userInstancedBuffersStorage.vertexBuffers) - 1 === cF.indexOf(IF) && cF.push(IF);
        return cF
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      MuF(FF, cF) {
        return this._geometry ? this._geometry.MuF(FF, cF) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(FF)) return !1;
        if (!this.dL || 0 === this.dL.length) return !0;
        if (!FF) return !0;
        const IF = this.gY(),
          KF = this.vN(),
          sF = cF || IF.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const AF = this.material || KF.defaultMaterial;
        if (AF)
          if (AF._storeEffectOnSubMeshes)
            for (const iF of this.dL) {
              const FF = iF.Kz();
              if (FF)
                if (FF._storeEffectOnSubMeshes) {
                  if (!FF.isReadyForSubMesh(this, iF, sF)) return !1
                } else if (!FF.isReady(this, sF)) return !1
            } else if (!AF.isReady(this, sF)) return !1;
        const uF = IF.currentRenderPassId;
        for (const iF of this.lightSources) {
          const FF = iF.getShadowGenerators();
          if (!FF) continue;
          const cF = FF.values();
          for (let KF = cF.next(); !0 !== KF.done; KF = cF.next()) {
            const FF = KF.value;
            if (FF && (!FF.getShadowMap()?.renderList || FF.getShadowMap()?.renderList && -1 !== FF.getShadowMap()?.renderList?.indexOf(this))) {
              const cF = FF.getShadowMap().renderPassIds ?? [IF.currentRenderPassId];
              for (let KF = 0; KF < cF.length; ++KF) {
                IF.currentRenderPassId = cF[KF];
                for (const cF of this.dL)
                  if (!FF.isReady(cF, sF, cF.Kz()?.needAlphaBlendingForMesh(this) ?? !1)) return IF.currentRenderPassId = uF, !1
              }
              IF.currentRenderPassId = uF
            }
          }
        }
        for (const iF of this._internalMeshDataInfo._LODLevels)
          if (iF.mesh && !iF.mesh.isReady(sF)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      sz() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(FF) {
        this._instanceDataStorage.overridenInstanceCount = FF
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const FF = this._instanceDataStorage.engine.currentRenderPassId;
        let cF = this._instanceDataStorage.renderPasses[FF];
        return cF || (cF = new nF, this._instanceDataStorage.renderPasses[FF] = cF), cF
      }
      _preActivate() {
        const FF = this._internalMeshDataInfo,
          cF = this.vN().getRenderId();
        return FF._preActivateId === cF || (FF._preActivateId = cF, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(FF) {
        const cF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return cF.visibleInstances && (cF.visibleInstances.intermediateDefaultRenderId = FF), this
      }
      _registerInstanceForRenderId(FF, cF) {
        const IF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return IF.visibleInstances || (IF.visibleInstances = {
          defaultRenderId: cF,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), IF.visibleInstances[cF] || (void 0 === IF.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete IF.visibleInstances[IF.previousRenderId], IF.previousRenderId = cF, IF.visibleInstances[cF] = new Array), IF.visibleInstances[cF].push(FF), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.Iz || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let FF, cF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          IF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.iW().isLocked) return this;
        FF = "object" === typeof cF ? cF : {
          applySkeleton: cF,
          applyMorph: IF
        };
        const KF = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(FF, null, LF.o.PositionKind), KF), this
      }
      _createGlobalSubMesh(FF) {
        const cF = this.getTotalVertices();
        if (!cF || !this.MuF()) return null;
        if (this.dL && this.dL.length > 0) {
          const IF = this.MuF();
          if (!IF) return null;
          const KF = IF.length;
          let sF = !1;
          if (FF) sF = !0;
          else
            for (const FF of this.dL) {
              if (FF.indexStart + FF.indexCount > KF) {
                sF = !0;
                break
              }
              if (FF.verticesStart + FF.verticesCount > cF) {
                sF = !0;
                break
              }
            }
          if (!sF) return this.dL[0]
        }
        return this.releaseSubMeshes(), new qF.e(0, 0, cF, 0, this.getTotalIndices() || (this.isUnIndexed ? cF : 0), this)
      }
      subdivide(FF) {
        if (FF < 1) return;
        const cF = this.getTotalIndices();
        let IF = cF / FF | 0,
          KF = 0;
        for (; IF % 3 !== 0;) IF++;
        this.releaseSubMeshes();
        for (let sF = 0; sF < FF && !(KF >= cF); sF++) qF.e.CreateFromIndices(0, KF, KF + IF >= cF ? cF - KF : IF, this, void 0, !1), KF += IF;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(FF, cF, IF, KF);
        else {
          const KF = new CF.d;
          KF.set(cF, FF);
          const sF = this.vN();
          new xF.d(xF.d.RandomId(), sF, KF, IF, this)
        }
        return this
      }
      removeVerticesData(FF) {
        this._geometry && this._geometry.removeVerticesData(FF)
      }
      markVerticesDataAsUpdatable(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const IF = this.getVertexBuffer(FF);
        IF && IF.isUpdatable() !== cF && this.setVerticesData(FF, this.getVerticesData(FF), cF)
      }
      setVerticesBuffer(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = xF.d.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(FF, IF, cF), this
      }
      updateVerticesData(FF, cF, IF, KF) {
        return this._geometry ? (KF ? (this.makeGeometryUnique(), this.updateVerticesData(FF, cF, IF, !1)) : this._geometry.updateVerticesData(FF, cF, IF), this) : this
      }
      updateMeshPositions(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const IF = this.getVerticesData(LF.o.PositionKind);
        if (!IF) return this;
        if (FF(IF), this.updateVerticesData(LF.o.PositionKind, IF, !1, !1), cF) {
          const FF = this.MuF(),
            cF = this.getVerticesData(LF.o.NormalKind);
          if (!cF) return this;
          CF.d.ComputeNormals(IF, FF, cF), this.updateVerticesData(LF.o.NormalKind, cF, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const FF = this._geometry,
          cF = this._geometry.copy(xF.d.RandomId());
        return FF.releaseForMesh(this, !0), cF.applyToMesh(this), this
      }
      setIndexBuffer(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sF = this._geometry;
        sF || (sF = new xF.d(xF.d.RandomId(), this.vN(), void 0, void 0, this)), sF.setIndexBuffer(FF, cF, IF, KF)
      }
      setIndices(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(FF, cF, IF, KF);
        else {
          const KF = new CF.d;
          KF.indices = FF;
          const sF = this.vN();
          new xF.d(xF.d.RandomId(), sF, KF, IF, this, cF)
        }
        return this
      }
      updateIndices(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(FF, cF, IF), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(FF, cF, IF) {
        let KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const sF = this.vN().gY();
        let AF;
        if (this._unIndexed)
          if (this._getRenderingFillMode(IF) === PF.c.WireFrameFillMode) AF = FF._getLinesIndexBuffer(this.MuF(), sF);
          else AF = null;
        else switch (this._getRenderingFillMode(IF)) {
          case PF.c.PointFillMode:
            AF = null;
            break;
          case PF.c.WireFrameFillMode:
            AF = FF._getLinesIndexBuffer(this.MuF(), sF);
            break;
          default:
          case PF.c.TriangleFillMode:
            AF = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(cF, AF, KF)
      }
      _bindDirect(FF, cF) {
        let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(FF), IF && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const FF = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const cF in FF) this._userInstancedBuffersStorage.vertexBuffers[cF] = FF[cF]
          }
          this._geometry._bind(FF, cF, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(FF, cF);
        return this
      }
      _draw(FF, cF, IF) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const KF = this.vN().gY(),
          sF = KF._currentMaterialContext,
          AF = sF && sF.useVertexPulling;
        return this._unIndexed && cF !== PF.c.WireFrameFillMode || cF == PF.c.PointFillMode ? KF.drawArraysType(cF, FF.verticesStart, FF.verticesCount, this.forcedInstanceCount || IF) : cF == PF.c.WireFrameFillMode ? KF.drawElementsType(cF, 0, FF._linesIndexCount, this.forcedInstanceCount || IF) : AF ? KF.drawArraysType(cF, FF.indexStart, FF.indexCount, this.forcedInstanceCount || IF) : KF.drawElementsType(cF, FF.indexStart, FF.indexCount, this.forcedInstanceCount || IF), this
      }
      registerBeforeRender(FF) {
        return this.onBeforeRenderObservable.add(FF), this
      }
      unregisterBeforeRender(FF) {
        return this.onBeforeRenderObservable.removeCallback(FF), this
      }
      registerAfterRender(FF) {
        return this.onAfterRenderObservable.add(FF), this
      }
      unregisterAfterRender(FF) {
        return this.onAfterRenderObservable.removeCallback(FF), this
      }
      _getInstancesRenderList(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (cF) return IF.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[FF] = !1, IF.batchCacheReplacementModeInFrozenMode.renderSelf[FF] = !0, IF.batchCacheReplacementModeInFrozenMode;
          if (IF.previousBatch) return IF.previousBatch
        }
        const KF = this.vN(),
          sF = KF._isInIntermediateRendering(),
          AF = sF ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          uF = IF.batchCache;
        if (uF.mustReturn = !1, uF.renderSelf[FF] = cF || !AF && this.isEnabled() && this.isVisible, uF.visibleInstances[FF] = null, IF.visibleInstances && !cF) {
          const cF = IF.visibleInstances,
            AF = KF.getRenderId(),
            iF = sF ? cF.intermediateDefaultRenderId : cF.defaultRenderId;
          uF.visibleInstances[FF] = cF[AF], !uF.visibleInstances[FF] && iF && (uF.visibleInstances[FF] = cF[iF])
        }
        return uF.hardwareInstancedRendering[FF] = !cF && this._instanceDataStorage.hardwareInstancedRendering && null !== uF.visibleInstances[FF] && void 0 !== uF.visibleInstances[FF], IF.previousBatch = uF, uF
      }
      _updateInstancedBuffers(FF, cF, IF, KF, sF, AF) {
        const uF = cF.visibleInstances[FF._id],
          iF = uF ? uF.length : 0,
          bF = cF.parent,
          oF = this._instanceDataStorage;
        let rF = bF.instancesBuffer,
          GF = bF.instancesPreviousBuffer,
          kF = 0,
          QF = 0;
        const YF = cF.renderSelf[FF._id],
          zF = this._scene.floatingOriginOffset,
          BF = !rF || IF !== bF.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !bF.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || oF.isFrozen && !BF) QF = (YF ? 1 : 0) + iF;
        else {
          const cF = this.getWorldMatrix();
          if (YF) {
            this._scene.needsPreviousWorldMatrices && (oF.masterMeshPreviousWorldMatrix ? (oF.masterMeshPreviousWorldMatrix.copyToArray(bF.instancesPreviousData, kF), oF.masterMeshPreviousWorldMatrix.vy(cF)) : (oF.masterMeshPreviousWorldMatrix = cF.clone(), oF.masterMeshPreviousWorldMatrix.copyToArray(bF.instancesPreviousData, kF))), cF.copyToArray(bF.instancesData, kF);
            const FF = cF.fuF();
            bF.instancesData[kF + 12] = FF[12] - zF.x, bF.instancesData[kF + 13] = FF[13] - zF.y, bF.instancesData[kF + 14] = FF[14] - zF.z, kF += 16, QF++
          }
          if (uF) {
            if (gF.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && FF.Kz()?.needAlphaBlendingForMesh(FF.getRenderingMesh())) {
              const FF = this._scene.activeCamera.globalPosition;
              for (let cF = 0; cF < uF.length; cF++) {
                const IF = uF[cF];
                IF._distanceToCamera = MF.o.Distance(IF.iW().foF.centerWorld, FF)
              }
              uF.sort(((FF, cF) => FF._distanceToCamera > cF._distanceToCamera ? -1 : FF._distanceToCamera < cF._distanceToCamera ? 1 : 0))
            }
            for (let FF = 0; FF < uF.length; FF++) {
              const cF = uF[FF],
                IF = cF.getWorldMatrix();
              IF.copyToArray(bF.instancesData, kF), this._scene.needsPreviousWorldMatrices && (cF._previousWorldMatrix ? (cF._previousWorldMatrix.copyToArray(bF.instancesPreviousData, kF), cF._previousWorldMatrix.vy(IF)) : (cF._previousWorldMatrix = IF.clone(), cF._previousWorldMatrix.copyToArray(bF.instancesPreviousData, kF)));
              const KF = IF.fuF();
              bF.instancesData[kF + 12] = KF[12] - zF.x, bF.instancesData[kF + 13] = KF[13] - zF.y, bF.instancesData[kF + 14] = KF[14] - zF.z, kF += 16, QF++
            }
          }
        }
        if (BF) {
          let FF;
          if (rF && rF.dispose(), GF && GF.dispose(), rF = new LF.e(KF, bF.instancesData, !0, 16, !1, !0), bF.instancesBuffer = rF, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.gY().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) FF = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const cF = this._instanceDataStorage.engine.currentRenderPassId;
            FF = this._userInstancedBuffersStorage.renderPasses[cF], FF || (this._userInstancedBuffersStorage.renderPasses[cF] = FF = {})
          }
          FF.world0 = rF.createVertexBuffer("world0", 0, 4), FF.world1 = rF.createVertexBuffer("world1", 4, 4), FF.world2 = rF.createVertexBuffer("world2", 8, 4), FF.world3 = rF.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (GF = new LF.e(KF, bF.instancesPreviousData, !0, 16, !1, !0), bF.instancesPreviousBuffer = GF, FF.previousWorld0 = GF.createVertexBuffer("previousWorld0", 0, 4), FF.previousWorld1 = GF.createVertexBuffer("previousWorld1", 4, 4), FF.previousWorld2 = GF.createVertexBuffer("previousWorld2", 8, 4), FF.previousWorld3 = GF.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (rF.updateDirectly(bF.instancesData, 0, QF), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || GF.updateDirectly(bF.instancesPreviousData, 0, QF));
        this._processInstancedBuffers(uF, YF), AF && void 0 !== sF && (this.vN()._activeIndices.addCount(FF.indexCount * QF, !1), KF._currentDrawContext && (KF._currentDrawContext.useInstancing = !0), this._bind(FF, AF, sF), this._draw(FF, sF, QF)), !this._scene.needsPreviousWorldMatrices || BF || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || GF.updateDirectly(bF.instancesData, 0, QF)
      }
      _renderWithInstances(FF, cF, IF, KF, sF) {
        const AF = IF.visibleInstances[FF._id],
          uF = AF ? AF.length : 0,
          iF = IF.parent,
          bF = iF.instancesBufferSize,
          oF = 16 * (uF + 1) * 4;
        for (; iF.instancesBufferSize < oF;) iF.instancesBufferSize *= 2;
        return iF.instancesData && bF == iF.instancesBufferSize || (iF.instancesData = new Float32Array(iF.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !iF.instancesPreviousData || bF != iF.instancesBufferSize) && (iF.instancesPreviousData = new Float32Array(iF.instancesBufferSize / 4)), this._updateInstancedBuffers(FF, IF, bF, sF, cF, KF), sF.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(FF, cF, IF, KF) {
        const sF = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.vN()._activeIndices.addCount(FF.indexCount * sF, !1), KF._currentDrawContext && (KF._currentDrawContext.useInstancing = !0), this._bind(FF, IF, cF), this._draw(FF, cF, sF), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, sF) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), KF.unbindInstanceAttributes()
      }
      _processInstancedBuffers(FF, cF) {}
      _processRendering(FF, cF, IF, KF, sF, AF, uF, iF) {
        const bF = this.vN(),
          oF = bF.gY();
        if (KF = this._getRenderingFillMode(KF), AF && cF.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(cF, KF, IF, oF), this;
        if (AF) this._renderWithInstances(cF, KF, sF, IF, oF);
        else {
          oF._currentDrawContext && (oF._currentDrawContext.useInstancing = !1);
          let IF = 0;
          sF.renderSelf[cF._id] && (uF && uF(!1, FF.getWorldMatrix(), iF), IF++, this._draw(cF, KF, this._instanceDataStorage.overridenInstanceCount));
          const AF = sF.visibleInstances[cF._id];
          if (AF) {
            const FF = AF.length;
            IF += FF;
            for (let IF = 0; IF < FF; IF++) {
              const FF = AF[IF].getWorldMatrix();
              uF && uF(!0, FF, iF), this._draw(cF, KF)
            }
          }
          bF._activeIndices.addCount(cF.indexCount * IF, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        FF?.instancesBuffer && (cF && FF.instancesBuffer.dispose(), FF.instancesBuffer = null), FF?.instancesPreviousBuffer && (cF && FF.instancesPreviousBuffer.dispose(), FF.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const cF in this._instanceDataStorage.renderPasses) {
          const IF = this._instanceDataStorage.renderPasses[cF];
          this._disposeInstanceDataStorageRenderPass(IF, FF)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, FF), this._userInstancedBuffersStorage) {
          for (const cF in this._userInstancedBuffersStorage.vertexBuffers) {
            const IF = this._userInstancedBuffersStorage.vertexBuffers[cF];
            IF && (FF && IF.dispose(), this._userInstancedBuffersStorage.vertexBuffers[cF] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(FF)
      }
      _releaseRenderPassId(FF) {
        const cF = this._instanceDataStorage.renderPasses[FF];
        if (cF && (this._disposeInstanceDataStorageRenderPass(cF, !0), delete this._instanceDataStorage.renderPasses[FF]), this._userInstancedBuffersStorage?.renderPasses) {
          const cF = this._userInstancedBuffersStorage.renderPasses[FF];
          if (cF)
            for (const FF in cF) cF[FF]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[FF]
        }
        const IF = this._userInstancedBuffersStorage?.interleavedBuffers;
        IF?.[FF] && (IF[FF].buffer.dispose(), delete IF[FF])
      }
      _freeze() {
        if (this.dL) {
          for (let FF = 0; FF < this.dL.length; FF++) this._getInstancesRenderList(FF);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const FF in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[FF].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(FF, cF, IF, KF) {
        let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const AF = this._scene.gY(),
          uF = AF.currentRenderPassId;
        if (void 0 !== FF && (AF.currentRenderPassId = FF), KF)(!sF || sF && KF.isInFrustum(this._scene._frustumPlanes)) && this.render(KF, !!cF, IF);
        else
          for (let iF = 0; iF < this.dL.length; iF++) {
            const FF = this.dL[iF];
            (!sF || sF && FF.isInFrustum(this._scene._frustumPlanes)) && this.render(FF, !!cF, IF)
          }
        return void 0 !== FF && (AF.currentRenderPassId = uF), this
      }
      directRender() {
        if (!this.dL) return this;
        for (const FF of this.dL) this.render(FF, !1);
        return this
      }
      render(FF, cF, IF) {
        const KF = this.vN(),
          sF = KF.gY();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const AF = KF.activeCameras?.length ?? 0,
          uF = AF > 1 && KF.activeCamera === KF.activeCameras[0] || AF <= 1,
          iF = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== sF.currentRenderPassId;
        if (uF && this._checkOcclusionQuery(iF) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const bF = this._getInstancesRenderList(FF._id, !!IF);
        if (bF.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let oF = 0,
          rF = null;
        this.ignoreCameraMaxZ && KF.activeCamera && !KF._isInIntermediateRendering() && (oF = KF.activeCamera.maxZ, rF = KF.activeCamera, KF.activeCamera.maxZ = 0, KF.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const GF = FF.getRenderingMesh(),
          kF = bF.hardwareInstancedRendering[FF._id] || GF.hasThinInstances || !!this._userInstancedBuffersStorage && !FF.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          QF = this._instanceDataStorage,
          YF = FF.Kz();
        if (!YF) return rF && (rF.maxZ = oF, KF.updateTransformMatrix(!0)), this;
        if (QF.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === YF) {
          if (YF._storeEffectOnSubMeshes && !FF._drawWrapper?._wasPreviouslyReady || !YF._storeEffectOnSubMeshes && !YF._getDrawWrapper()._wasPreviouslyReady) return rF && (rF.maxZ = oF, KF.updateTransformMatrix(!0)), this
        } else {
          if (YF._storeEffectOnSubMeshes) {
            if (!YF.isReadyForSubMesh(this, FF, kF)) return rF && (rF.maxZ = oF, KF.updateTransformMatrix(!0)), this
          } else if (!YF.isReady(this, kF)) return rF && (rF.maxZ = oF, KF.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = YF
        }
        if (cF) {
          const FF = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === FF.alphaModes.length) sF.setAlphaMode(FF.alphaMode);
          else
            for (let cF = 0; cF < FF.alphaModes.length; cF++) {
              const IF = FF.alphaModes[cF];
              sF.setAlphaMode(void 0 !== IF ? IF : 2, !1, cF)
            }
        }
        let zF;
        zF = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? FF._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const BF = zF?.effect ?? null;
        for (let fF = 0, MF = KF._beforeRenderingMeshStage; fF < MF.length; fF++) {
          MF[fF].action(this, FF, bF, BF)
        }
        if (!zF || !BF) return rF && (rF.maxZ = oF, KF.updateTransformMatrix(!0)), this;
        const JF = IF || this;
        let SF;
        if (!QF.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const FF = JF._getWorldMatrixDeterminant();
          SF = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), FF < 0 && (SF = SF === PF.c.ClockWiseSideOrientation ? PF.c.CounterClockWiseSideOrientation : PF.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = SF
        }
        const VF = this._internalMeshDataInfo._effectiveMaterial._preBind(zF, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && sF.setDepthWrite(!0);
        const tF = this._internalMeshDataInfo._effectiveMaterial,
          RF = tF.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), kF || this._bind(FF, BF, RF, !1);
        const pF = JF.getWorldMatrix();
        tF._storeEffectOnSubMeshes ? tF.bindForSubMesh(pF, this, FF) : tF.bind(pF, this);
        try {
          TF.e._BindAttachmentsForEffect(sF, BF) && (!tF.backFaceCulling && tF.separateCullingPass && (sF.setState(!0, tF.zOffset, !1, !VF, tF.cullBackFaces, tF.stencil, tF.zOffsetUnits), this._processRendering(this, FF, BF, RF, bF, kF, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), sF.setState(!0, tF.zOffset, !1, VF, tF.cullBackFaces, tF.stencil, tF.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(FF)), this._processRendering(this, FF, BF, RF, bF, kF, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          TF.e._RestoreAttachments(sF)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let fF = 0, MF = KF._afterRenderingMeshStage; fF < MF.length; fF++) {
          MF[fF].action(this, FF, bF, BF)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), rF && (rF.maxZ = oF, KF.updateTransformMatrix(!0)), 2 !== KF.performancePriority || QF.isFrozen || this._freeze(), this
      }
      _renderRunFollower(FF, cF) {
        const IF = this._scene,
          KF = IF._engine;
        if (KF.isWebGPU || FF._mesh !== this || 0 !== this.instances.length || this.render !== gF.prototype.render) return !1;
        const sF = FF.Kz();
        if (!sF || sF !== IF._cachedMaterial || void 0 === sF._canBindRunFollower) return !1;
        const AF = FF._drawWrapper,
          uF = AF?.effect;
        if (!uF || uF !== IF._cachedEffect || this.visibility !== IF._cachedVisibility || AF._forceRebindOnNextCall) return !1;
        const iF = this.hasThinInstances;
        if (!iF && this._userInstancedBuffersStorage) return !1;
        if (!AF._wasPreviouslyReady || AF._wasPreviouslyUsingInstances !== iF) return !1;
        const bF = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || IF._isInIntermediateRendering() || 0 !== IF._beforeRenderingMeshStage.length || 0 !== IF._afterRenderingMeshStage.length || bF._onBeforeRenderObservable?.hasObservers() || bF._onBeforeBindObservable?.hasObservers() || bF._onAfterRenderObservable?.hasObservers()) return !1;
        const oF = this.occlusionType;
        if (void 0 !== oF && oF !== aF.e.OCCLUSION_TYPE_NONE || !sF._canBindRunFollower(IF, KF, this, FF, uF)) return !1;
        const rF = this._internalAbstractMeshDataInfo,
          GF = rF._isActiveIntermediate;
        GF ? rF._isActiveIntermediate = !1 : rF._isActive = !1;
        const kF = IF.activeCameras?.length ?? 0;
        (kF > 1 && IF.activeCamera === IF.activeCameras[0] || kF <= 1) && this._checkOcclusionQuery(!1);
        const QF = this._getInstancesRenderList(FF._id);
        if (QF.mustReturn) return !0;
        if (!iF && !QF.renderSelf[FF._id]) return GF ? rF._isActiveIntermediate = !0 : rF._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (bF._effectiveMaterial = sF, cF)
          if (1 === sF.alphaModes.length) KF.setAlphaMode(sF.alphaMode);
          else
            for (let zF = 0; zF < sF.alphaModes.length; zF++) {
              const FF = sF.alphaModes[zF];
              KF.setAlphaMode(void 0 !== FF ? FF : 2, !1, zF)
            }
        if (sF.backFaceCulling || null !== sF.sideOrientation || sF._twoSidedLighting) {
          const FF = this._getWorldMatrixDeterminant();
          let cF = sF._getEffectiveOrientation(this);
          FF < 0 && (cF = cF === PF.c.ClockWiseSideOrientation ? PF.c.CounterClockWiseSideOrientation : PF.c.ClockWiseSideOrientation), bF._effectiveSideOrientation = cF
        }
        sF._preBind(AF, bF._effectiveSideOrientation), sF.forceDepthWrite && KF.setDepthWrite(!0);
        const YF = sF.fillMode;
        return iF || this._bind(FF, uF, YF, !1), sF._bindRunFollower(this.getWorldMatrix(), this, FF, uF), this._processRendering(this, FF, uF, YF, QF, iF, this._onBeforeDraw, sF), sF.unbind(), 2 === IF.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(LF.o.MatricesWeightsKind) && (this.isVerticesDataPresent(LF.o.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const FF = this.getVerticesData(LF.o.MatricesWeightsKind),
          cF = FF.length;
        for (let IF = 0; IF < cF; IF += 4) {
          const cF = FF[IF] + FF[IF + 1] + FF[IF + 2] + FF[IF + 3];
          if (0 === cF) FF[IF] = 1;
          else {
            const KF = 1 / cF;
            FF[IF] *= KF, FF[IF + 1] *= KF, FF[IF + 2] *= KF, FF[IF + 3] *= KF
          }
        }
        this.setVerticesData(LF.o.MatricesWeightsKind, FF)
      }
      _normalizeSkinWeightsAndExtra() {
        const FF = this.getVerticesData(LF.o.MatricesWeightsExtraKind),
          cF = this.getVerticesData(LF.o.MatricesWeightsKind),
          IF = cF.length;
        for (let KF = 0; KF < IF; KF += 4) {
          let IF = cF[KF] + cF[KF + 1] + cF[KF + 2] + cF[KF + 3];
          if (IF += FF[KF] + FF[KF + 1] + FF[KF + 2] + FF[KF + 3], 0 === IF) cF[KF] = 1;
          else {
            const sF = 1 / IF;
            cF[KF] *= sF, cF[KF + 1] *= sF, cF[KF + 2] *= sF, cF[KF + 3] *= sF, FF[KF] *= sF, FF[KF + 1] *= sF, FF[KF + 2] *= sF, FF[KF + 3] *= sF
          }
        }
        this.setVerticesData(LF.o.MatricesWeightsKind, cF), this.setVerticesData(LF.o.MatricesWeightsKind, FF)
      }
      validateSkinning() {
        const FF = this.getVerticesData(LF.o.MatricesWeightsExtraKind),
          cF = this.getVerticesData(LF.o.MatricesWeightsKind);
        if (null === cF || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          MG: "not skinned"
        };
        const IF = cF.length;
        let KF = 0,
          sF = 0,
          AF = 0,
          uF = 0;
        const iF = null === FF ? 4 : 8,
          bF = [];
        for (let QF = 0; QF <= iF; QF++) bF[QF] = 0;
        for (let QF = 0; QF < IF; QF += 4) {
          let IF = cF[QF],
            oF = IF,
            rF = 0 === oF ? 0 : 1;
          for (let sF = 1; sF < iF; sF++) {
            const AF = sF < 4 ? cF[QF + sF] : FF[QF + sF - 4];
            AF > IF && KF++, 0 !== AF && rF++, oF += AF, IF = AF
          }
          if (bF[rF]++, rF > AF && (AF = rF), 0 === oF) sF++;
          else {
            const IF = 1 / oF;
            let KF = 0;
            for (let sF = 0; sF < iF; sF++) KF += sF < 4 ? Math.abs(cF[QF + sF] - cF[QF + sF] * IF) : Math.abs(FF[QF + sF - 4] - FF[QF + sF - 4] * IF);
            KF > .001 && uF++
          }
        }
        const oF = this.skeleton.bones.length,
          rF = this.getVerticesData(LF.o.MatricesIndicesKind),
          GF = this.getVerticesData(LF.o.MatricesIndicesExtraKind);
        let kF = 0;
        for (let QF = 0; QF < IF; QF += 4)
          for (let FF = 0; FF < iF; FF++) {
            const cF = FF < 4 ? rF[QF + FF] : GF[QF + FF - 4];
            (cF >= oF || cF < 0) && kF++
          }
        return {
          skinned: !0,
          valid: 0 === sF && 0 === uF && 0 === kF,
          MG: "Number of Weights = " + IF / 4 + "\nMaximum influences = " + AF + "\nMissing Weights = " + sF + "\nNot Sorted = " + KF + "\nNot Normalized = " + uF + "\nWeightCounts = [" + bF + "]\nNumber of bones = " + oF + "\nBad Bone Indices = " + kF
        }
      }
      _checkDelayState() {
        const FF = this.vN();
        return this._geometry ? this._geometry.load(FF) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(FF)), this
      }
      _queueLoad(FF) {
        FF.addPendingData(this);
        const cF = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const IF = await FF._loadDelayedFileAsync(this.delayLoadingFile, cF, !0);
            IF instanceof ArrayBuffer ? this._delayLoadingFunction(IF, this) : this._delayLoadingFunction(JSON.parse(IF), this);
            for (const FF of this.instances) FF.refreshBoundingInfo(), FF._syncSubMeshes();
            this.delayLoadState = 1, FF.removePendingData(this)
          } catch (IF) {
            FF.removePendingData(this), FF.Ix || lF.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${IF}`)
          }
        })(), this
      }
      isInFrustum(FF) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(FF) && (this._checkDelayState(), !0))
      }
      setMaterialById(FF) {
        const cF = this.vN().materials;
        let IF;
        for (IF = cF.length - 1; IF > -1; IF--)
          if (cF[IF].id === FF) return this.material = cF[IF], this;
        const KF = this.vN().multiMaterials;
        for (IF = KF.length - 1; IF > -1; IF--)
          if (KF[IF].id === FF) return this.material = KF[IF], this;
        return this
      }
      getAnimatables() {
        const FF = [];
        return this.material && FF.push(this.material), this.skeleton && FF.push(this.skeleton), FF
      }
      bakeTransformIntoVertices(FF) {
        if (!this.isVerticesDataPresent(LF.o.PositionKind)) return this;
        const cF = this.dL.splice(0);
        this._resetPointsArrayCache();
        let IF = this.getVerticesData(LF.o.PositionKind);
        const KF = MF.o.Zero();
        let sF;
        for (sF = 0; sF < IF.length; sF += 3) MF.o.TransformCoordinatesFromFloatsToRef(IF[sF], IF[sF + 1], IF[sF + 2], FF, KF).toArray(IF, sF);
        if (this.setVerticesData(LF.o.PositionKind, IF, this.getVertexBuffer(LF.o.PositionKind).isUpdatable()), this.isVerticesDataPresent(LF.o.NormalKind)) {
          for (IF = this.getVerticesData(LF.o.NormalKind), sF = 0; sF < IF.length; sF += 3) MF.o.TransformNormalFromFloatsToRef(IF[sF], IF[sF + 1], IF[sF + 2], FF, KF).normalize().toArray(IF, sF);
          this.setVerticesData(LF.o.NormalKind, IF, this.getVertexBuffer(LF.o.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(LF.o.TangentKind)) {
          for (IF = this.getVerticesData(LF.o.TangentKind), sF = 0; sF < IF.length; sF += 4) MF.o.TransformNormalFromFloatsToRef(IF[sF], IF[sF + 1], IF[sF + 2], FF, KF).normalize().toArray(IF, sF);
          this.setVerticesData(LF.o.TangentKind, IF, this.getVertexBuffer(LF.o.TangentKind).isUpdatable())
        }
        return FF.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.dL = cF, this
      }
      bakeCurrentTransformIntoVertices() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(FF), this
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
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (cF && void 0 === cF._addToSceneRootNodes) {
          const IF = cF;
          return EF.source = this, EF.doNotCloneChildren = IF.doNotCloneChildren, EF.clonePhysicsImpostor = IF.clonePhysicsImpostor, EF.cloneThinInstances = IF.cloneThinInstances, new gF(FF, this.vN(), EF)
        }
        return new gF(FF, this.vN(), cF, this, IF, KF)
      }
      dispose(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const IF = this._internalMeshDataInfo;
        if (IF._onBeforeDrawObservable && IF._onBeforeDrawObservable.clear(), IF._onBeforeBindObservable && IF._onBeforeBindObservable.clear(), IF._onBeforeRenderObservable && IF._onBeforeRenderObservable.clear(), IF._onAfterRenderObservable && IF._onAfterRenderObservable.clear(), IF._onBetweenPassObservable && IF._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (IF.meshMap)
            for (const FF in IF.meshMap) {
              const cF = IF.meshMap[FF];
              cF && (cF._internalMeshDataInfo._source = null, IF.meshMap[FF] = void 0)
            }
          IF._source && IF._source._internalMeshDataInfo.meshMap && (IF._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const FF = this.vN().meshes;
          for (const cF of FF) {
            const FF = cF;
            FF._internalMeshDataInfo && FF._internalMeshDataInfo._source && FF._internalMeshDataInfo._source === this && (FF._internalMeshDataInfo._source = null)
          }
        }
        IF._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(FF, cF)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(FF, cF, IF, KF, sF, AF) {
        let uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          iF = arguments.length > 7 ? arguments[7] : void 0;
        const bF = this.vN();
        return (0, VF.o)(FF, (FF => {
          const iF = FF.width,
            bF = FF.height,
            oF = this.gY().createCanvas(iF, bF).getContext("2d");
          oF.drawImage(FF, 0, 0);
          const rF = oF.getImageData(0, 0, iF, bF).data;
          this.applyDisplacementMapFromBuffer(rF, iF, bF, cF, IF, sF, AF, uF), KF && KF(this)
        }), iF || (() => {}), bF.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(FF, cF, IF, KF, sF, AF, uF) {
        let iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(LF.o.PositionKind) || !this.isVerticesDataPresent(LF.o.NormalKind) || !this.isVerticesDataPresent(LF.o.UVKind)) return lF.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const bF = this.getVerticesData(LF.o.PositionKind, !0, !0),
          oF = this.getVerticesData(LF.o.NormalKind),
          rF = this.getVerticesData(LF.o.UVKind);
        let GF = MF.o.Zero();
        const kF = MF.o.Zero(),
          QF = MF.n.Zero();
        AF = AF || MF.n.Zero(), uF = uF || new MF.n(1, 1);
        for (let YF = 0; YF < bF.length; YF += 3) {
          MF.o.FromArrayToRef(bF, YF, GF), MF.o.FromArrayToRef(oF, YF, kF), MF.n.FromArrayToRef(rF, YF / 3 * 2, QF);
          const iF = 4 * ((Math.abs(QF.x * uF.x + AF.x % 1) * (cF - 1) % cF | 0) + (Math.abs(QF.y * uF.y + AF.y % 1) * (IF - 1) % IF | 0) * cF),
            zF = .3 * (FF[iF] / 255) + .59 * (FF[iF + 1] / 255) + .11 * (FF[iF + 2] / 255);
          kF.normalize(), kF.scaleInPlace(KF + (sF - KF) * zF), GF = GF.add(kF), GF.toArray(bF, YF)
        }
        return CF.d.ComputeNormals(bF, this.MuF(), oF), iF ? (this.setVerticesData(LF.o.PositionKind, bF), this.setVerticesData(LF.o.NormalKind, oF), this.setVerticesData(LF.o.UVKind, rF)) : (this.updateVerticesData(LF.o.PositionKind, bF), this.updateVerticesData(LF.o.NormalKind, oF)), this
      }
      _getFlattenedNormals(FF, cF) {
        const IF = new Float32Array(3 * FF.length);
        let KF = 0;
        const sF = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let AF = 0; AF < FF.length; AF += 3) {
          const uF = MF.o.FromArray(cF, 3 * FF[AF]),
            iF = MF.o.FromArray(cF, 3 * FF[AF + 1]),
            bF = MF.o.FromArray(cF, 3 * FF[AF + 2]),
            oF = uF.subtract(iF),
            rF = bF.subtract(iF),
            GF = MF.o.Normalize(MF.o.Cross(oF, rF));
          sF && GF.scaleInPlace(-1);
          for (let FF = 0; FF < 3; FF++) IF[KF++] = GF.x, IF[KF++] = GF.y, IF[KF++] = GF.z
        }
        return IF
      }
      _convertToUnIndexedMesh() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = this.getVerticesDataKinds().filter((FF => !this.getVertexBuffer(FF)?.getIsInstanced())),
          IF = this.MuF(!1, !0),
          KF = {},
          sF = (FF, cF) => {
            const KF = new Float32Array(IF.length * cF);
            let sF = 0;
            for (let AF = 0; AF < IF.length; AF++)
              for (let uF = 0; uF < cF; uF++) KF[sF++] = FF[IF[AF] * cF + uF];
            return KF
          },
          AF = this.iW(),
          uF = this.geometry ? this.dL.slice(0) : [];
        for (const iF of cF) KF[iF] = this.getVerticesData(iF);
        for (const iF of cF) {
          const cF = this.getVertexBuffer(iF),
            AF = cF.getSize();
          if (FF && iF === LF.o.NormalKind) {
            const FF = this._getFlattenedNormals(IF, KF[LF.o.PositionKind]);
            this.setVerticesData(LF.o.NormalKind, FF, cF.isUpdatable(), AF)
          } else this.setVerticesData(iF, sF(KF[iF], AF), cF.isUpdatable(), AF)
        }
        if (this.morphTargetManager) {
          for (let cF = 0; cF < this.morphTargetManager.numTargets; cF++) {
            const KF = this.morphTargetManager.getTarget(cF),
              AF = KF.getPositions();
            KF.EoF(sF(AF, 3));
            const uF = KF.getNormals();
            uF && KF.setNormals(FF ? this._getFlattenedNormals(IF, AF) : sF(uF, 3));
            const iF = KF.getTangents();
            iF && KF.setTangents(sF(iF, 3));
            const bF = KF.getUVs();
            bF && KF.setUVs(sF(bF, 2));
            const oF = KF.getColors();
            oF && KF.setColors(sF(oF, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let iF = 0; iF < IF.length; iF++) IF[iF] = iF;
        this.setIndices(IF), this._unIndexed = !0, this.releaseSubMeshes();
        for (const iF of uF) {
          const FF = iF.iW();
          qF.e.AddToMesh(iF.materialIndex, iF.indexStart, iF.indexCount, iF.indexStart, iF.indexCount, this).setBoundingInfo(FF)
        }
        return this.setBoundingInfo(AF), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = CF.d.ExtractFromMesh(this);
        let IF;
        if (FF && this.isVerticesDataPresent(LF.o.NormalKind) && cF.normals) {
          for (IF = 0; IF < cF.normals.length; IF++) cF.normals[IF] *= -1;
          this.setVerticesData(LF.o.NormalKind, cF.normals, this.isVertexBufferUpdatable(LF.o.NormalKind))
        }
        if (cF.indices) {
          let FF;
          for (IF = 0; IF < cF.indices.length; IF += 3) FF = cF.indices[IF + 1], cF.indices[IF + 1] = cF.indices[IF + 2], cF.indices[IF + 2] = FF;
          this.setIndices(cF.indices, null, this.isVertexBufferUpdatable(LF.o.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const cF = CF.d.ExtractFromMesh(this),
          IF = cF.indices && !Array.isArray(cF.indices) && Array.from ? Array.from(cF.indices) : cF.indices,
          KF = cF.positions && !Array.isArray(cF.positions) && Array.from ? Array.from(cF.positions) : cF.positions,
          sF = cF.uvs && !Array.isArray(cF.uvs) && Array.from ? Array.from(cF.uvs) : cF.uvs,
          AF = cF.normals && !Array.isArray(cF.normals) && Array.from ? Array.from(cF.normals) : cF.normals;
        if (IF && KF) {
          cF.indices = IF, cF.positions = KF, sF && (cF.uvs = sF), AF && (cF.normals = AF);
          const uF = FF + 1,
            iF = [];
          for (let FF = 0; FF < uF + 1; FF++) iF[FF] = [];
          let bF, oF;
          const rF = new MF.o(0, 0, 0),
            GF = new MF.o(0, 0, 0),
            kF = new MF.n(0, 0),
            QF = [],
            YF = [],
            zF = [];
          let BF, JF, SF, VF = KF.length;
          sF && (JF = sF.length), AF && (SF = AF.length);
          for (let FF = 0; FF < IF.length; FF += 3) {
            YF[0] = IF[FF], YF[1] = IF[FF + 1], YF[2] = IF[FF + 2];
            for (let FF = 0; FF < 3; FF++)
              if (bF = YF[FF], oF = YF[(FF + 1) % 3], void 0 === zF[bF] && void 0 === zF[oF] ? (zF[bF] = [], zF[oF] = []) : (void 0 === zF[bF] && (zF[bF] = []), void 0 === zF[oF] && (zF[oF] = [])), void 0 === zF[bF][oF] && void 0 === zF[oF][bF]) {
                zF[bF][oF] = [], rF.x = (KF[3 * oF] - KF[3 * bF]) / uF, rF.y = (KF[3 * oF + 1] - KF[3 * bF + 1]) / uF, rF.z = (KF[3 * oF + 2] - KF[3 * bF + 2]) / uF, AF && (GF.x = (AF[3 * oF] - AF[3 * bF]) / uF, GF.y = (AF[3 * oF + 1] - AF[3 * bF + 1]) / uF, GF.z = (AF[3 * oF + 2] - AF[3 * bF + 2]) / uF), sF && (kF.x = (sF[2 * oF] - sF[2 * bF]) / uF, kF.y = (sF[2 * oF + 1] - sF[2 * bF + 1]) / uF), zF[bF][oF].push(bF);
                for (let FF = 1; FF < uF; FF++) zF[bF][oF].push(KF.length / 3), KF[VF++] = KF[3 * bF] + FF * rF.x, KF[VF++] = KF[3 * bF + 1] + FF * rF.y, KF[VF++] = KF[3 * bF + 2] + FF * rF.z, AF && (AF[SF++] = AF[3 * bF] + FF * GF.x, AF[SF++] = AF[3 * bF + 1] + FF * GF.y, AF[SF++] = AF[3 * bF + 2] + FF * GF.z), sF && (sF[JF++] = sF[2 * bF] + FF * kF.x, sF[JF++] = sF[2 * bF + 1] + FF * kF.y);
                zF[bF][oF].push(oF), zF[oF][bF] = [], BF = zF[bF][oF].length;
                for (let FF = 0; FF < BF; FF++) zF[oF][bF][FF] = zF[bF][oF][BF - 1 - FF]
              } iF[0][0] = IF[FF], iF[1][0] = zF[IF[FF]][IF[FF + 1]][1], iF[1][1] = zF[IF[FF]][IF[FF + 2]][1];
            for (let cF = 2; cF < uF; cF++) {
              iF[cF][0] = zF[IF[FF]][IF[FF + 1]][cF], iF[cF][cF] = zF[IF[FF]][IF[FF + 2]][cF], rF.x = (KF[3 * iF[cF][cF]] - KF[3 * iF[cF][0]]) / cF, rF.y = (KF[3 * iF[cF][cF] + 1] - KF[3 * iF[cF][0] + 1]) / cF, rF.z = (KF[3 * iF[cF][cF] + 2] - KF[3 * iF[cF][0] + 2]) / cF, AF && (GF.x = (AF[3 * iF[cF][cF]] - AF[3 * iF[cF][0]]) / cF, GF.y = (AF[3 * iF[cF][cF] + 1] - AF[3 * iF[cF][0] + 1]) / cF, GF.z = (AF[3 * iF[cF][cF] + 2] - AF[3 * iF[cF][0] + 2]) / cF), sF && (kF.x = (sF[2 * iF[cF][cF]] - sF[2 * iF[cF][0]]) / cF, kF.y = (sF[2 * iF[cF][cF] + 1] - sF[2 * iF[cF][0] + 1]) / cF);
              for (let FF = 1; FF < cF; FF++) iF[cF][FF] = KF.length / 3, KF[VF++] = KF[3 * iF[cF][0]] + FF * rF.x, KF[VF++] = KF[3 * iF[cF][0] + 1] + FF * rF.y, KF[VF++] = KF[3 * iF[cF][0] + 2] + FF * rF.z, AF && (AF[SF++] = AF[3 * iF[cF][0]] + FF * GF.x, AF[SF++] = AF[3 * iF[cF][0] + 1] + FF * GF.y, AF[SF++] = AF[3 * iF[cF][0] + 2] + FF * GF.z), sF && (sF[JF++] = sF[2 * iF[cF][0]] + FF * kF.x, sF[JF++] = sF[2 * iF[cF][0] + 1] + FF * kF.y)
            }
            iF[uF] = zF[IF[FF + 1]][IF[FF + 2]], QF.push(iF[0][0], iF[1][0], iF[1][1]);
            for (let FF = 1; FF < uF; FF++) {
              let cF;
              for (cF = 0; cF < FF; cF++) QF.push(iF[FF][cF], iF[FF + 1][cF], iF[FF + 1][cF + 1]), QF.push(iF[FF][cF], iF[FF + 1][cF + 1], iF[FF][cF + 1]);
              QF.push(iF[FF][cF], iF[FF + 1][cF], iF[FF + 1][cF + 1])
            }
          }
          cF.indices = QF, cF.applyToMesh(this, this.isVertexBufferUpdatable(LF.o.PositionKind))
        } else lF.e.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const FF = CF.d.ExtractFromMesh(this),
          cF = FF.uvs,
          IF = FF.indices,
          KF = FF.positions,
          sF = FF.colors,
          AF = FF.matricesIndices,
          uF = FF.matricesWeights,
          iF = FF.matricesIndicesExtra,
          bF = FF.matricesWeightsExtra;
        if (void 0 === IF || void 0 === KF || null === IF || null === KF) lF.e.Warn("VertexData contains empty entries");
        else {
          const oF = [],
            rF = [],
            GF = [],
            kF = [],
            QF = [],
            YF = [],
            zF = [],
            BF = [];
          let JF, SF = 0;
          const VF = {};
          let tF, RF;
          for (let FF = 0; FF < IF.length; FF += 3) {
            RF = [IF[FF], IF[FF + 1], IF[FF + 2]], JF = [];
            for (let FF = 0; FF < 3; FF++) {
              JF[FF] = "";
              for (let cF = 0; cF < 3; cF++) Math.abs(KF[3 * RF[FF] + cF]) < 1e-8 && (KF[3 * RF[FF] + cF] = 0), JF[FF] += KF[3 * RF[FF] + cF] + "|"
            }
            if (JF[0] != JF[1] && JF[0] != JF[2] && JF[1] != JF[2])
              for (let FF = 0; FF < 3; FF++) {
                if (tF = VF[JF[FF]], void 0 === tF) {
                  VF[JF[FF]] = SF, tF = SF++;
                  for (let cF = 0; cF < 3; cF++) oF.push(KF[3 * RF[FF] + cF]);
                  if (null !== sF && void 0 !== sF)
                    for (let cF = 0; cF < 4; cF++) kF.push(sF[4 * RF[FF] + cF]);
                  if (null !== cF && void 0 !== cF)
                    for (let IF = 0; IF < 2; IF++) GF.push(cF[2 * RF[FF] + IF]);
                  if (null !== AF && void 0 !== AF)
                    for (let cF = 0; cF < 4; cF++) QF.push(AF[4 * RF[FF] + cF]);
                  if (null !== uF && void 0 !== uF)
                    for (let cF = 0; cF < 4; cF++) YF.push(uF[4 * RF[FF] + cF]);
                  if (null !== iF && void 0 !== iF)
                    for (let cF = 0; cF < 4; cF++) zF.push(iF[4 * RF[FF] + cF]);
                  if (null !== bF && void 0 !== bF)
                    for (let cF = 0; cF < 4; cF++) BF.push(bF[4 * RF[FF] + cF])
                }
                rF.push(tF)
              }
          }
          const pF = [];
          CF.d.ComputeNormals(oF, rF, pF), FF.positions = oF, FF.indices = rF, FF.normals = pF, null !== cF && void 0 !== cF && (FF.uvs = GF), null !== sF && void 0 !== sF && (FF.colors = kF), null !== AF && void 0 !== AF && (FF.matricesIndices = QF), null !== uF && void 0 !== uF && (FF.matricesWeights = YF), null !== iF && void 0 !== iF && (FF.matricesIndicesExtra = zF), null !== uF && void 0 !== uF && (FF.matricesWeightsExtra = BF), FF.applyToMesh(this, this.isVertexBufferUpdatable(LF.o.PositionKind))
        }
      }
      static _instancedMeshFactory(FF, cF) {
        throw (0, OF.j)("InstancedMesh")
      }
      static _PhysicsImpostorParser(FF, cF, IF) {
        throw (0, OF.j)("PhysicsImpostor")
      }
      createInstance(FF) {
        const cF = gF._instancedMeshFactory(FF, this);
        return cF.parent = this.parent, cF
      }
      synchronizeInstances() {
        for (let FF = 0; FF < this.instances.length; FF++) {
          this.instances[FF]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(FF) {
        const cF = this.MuF(),
          IF = this.getVerticesData(LF.o.PositionKind);
        if (!IF || !cF) return this;
        const KF = [];
        for (let AF = 0; AF < IF.length; AF += 3) KF.push(MF.o.FromArray(IF, AF));
        const sF = [];
        return SF.e.SyncAsyncForLoop(KF.length, 40, (FF => {
          const cF = KF.length - 1 - FF,
            IF = KF[cF];
          for (let AF = 0; AF < cF; ++AF) {
            const FF = KF[AF];
            if (IF.equals(FF)) {
              sF[cF] = AF;
              break
            }
          }
        }), (() => {
          for (let FF = 0; FF < cF.length; ++FF) cF[FF] = sF[cF[FF]] || cF[FF];
          const IF = this.dL.slice(0);
          this.setIndices(cF), this.dL = IF, FF && FF(this)
        })), this
      }
      serialize() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        FF.name = this.name, FF.id = this.id, FF.uniqueId = this.uniqueId, FF.type = this.getClassName(), RF.d && RF.d.HasTags(this) && (FF.tags = RF.d.GetTags(this)), FF.position = this.position.fuF(), this.rotationQuaternion ? FF.rotationQuaternion = this.rotationQuaternion.fuF() : this.rotation && (FF.rotation = this.rotation.fuF()), FF.HG = this.HG.fuF(), this._postMultiplyPivotMatrix ? FF.pivotMatrix = this.getPivotMatrix().fuF() : FF.localMatrix = this.getPivotMatrix().fuF(), FF.isEnabled = this.isEnabled(!1), FF.isVisible = this.isVisible, FF.infiniteDistance = this.infiniteDistance, FF.pickable = this.rB, FF.receiveShadows = this.receiveShadows, FF.billboardMode = this.billboardMode, FF.visibility = this.visibility, FF.WY = this.WY, FF.checkCollisions = this.checkCollisions, FF.ellipsoid = this.ellipsoid.fuF(), FF.ellipsoidOffset = this.ellipsoidOffset.fuF(), FF.Iz = this.Iz, FF.isBlocker = this.isBlocker, FF.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (FF.mw = !0), this.parent && this.parent._serializeAsParent(FF), FF.isUnIndexed = this.isUnIndexed;
        const cF = this._geometry;
        if (cF && this.dL) {
          FF.geometryUniqueId = cF.uniqueId, FF.geometryId = cF.id, FF.dL = [];
          for (let cF = 0; cF < this.dL.length; cF++) {
            const IF = this.dL[cF];
            FF.dL.push({
              materialIndex: IF.materialIndex,
              verticesStart: IF.verticesStart,
              verticesCount: IF.verticesCount,
              indexStart: IF.indexStart,
              indexCount: IF.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (FF.materialUniqueId = this.material.uniqueId, FF.materialId = this.material.id) : (this.material = null, FF.materialUniqueId = this._scene.defaultMaterial.uniqueId, FF.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (FF.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (FF.skeletonId = this.skeleton.id, FF.skeletonUniqueId = this.skeleton.uniqueId, FF.numBoneInfluencers = this.numBoneInfluencers), this.vN()._getComponent(UF.d.NAME_PHYSICSENGINE)) {
          const cF = this.getPhysicsImpostor?.();
          cF && (FF.physicsMass = cF.getParam("Cu"), FF.physicsFriction = cF.getParam("friction"), FF.physicsRestitution = cF.getParam("Cu"), FF.physicsImpostor = cF.type)
        }
        this.metadata && (FF.metadata = this.metadata), 0 !== this.meshBlendingTag && (FF.meshBlendingTag = this.meshBlendingTag), FF.instances = [];
        for (let IF = 0; IF < this.instances.length; IF++) {
          const cF = this.instances[IF];
          if (cF.doNotSerialize) continue;
          const KF = {
            name: cF.name,
            id: cF.id,
            isEnabled: cF.isEnabled(!1),
            isVisible: cF.isVisible,
            rB: cF.rB,
            checkCollisions: cF.checkCollisions,
            position: cF.position.fuF(),
            HG: cF.HG.fuF()
          };
          if (cF.parent && cF.parent._serializeAsParent(KF), cF.rotationQuaternion ? KF.rotationQuaternion = cF.rotationQuaternion.fuF() : cF.rotation && (KF.rotation = cF.rotation.fuF()), this.vN()._getComponent(UF.d.NAME_PHYSICSENGINE)) {
            const FF = cF.getPhysicsImpostor?.();
            FF && (KF.physicsMass = FF.getParam("Cu"), KF.physicsFriction = FF.getParam("friction"), KF.physicsRestitution = FF.getParam("Cu"), KF.physicsImpostor = FF.type)
          }
          cF.metadata && (KF.metadata = cF.metadata), cF.actionManager && (KF.actions = cF.actionManager.serialize(cF.name)), FF.instances.push(KF), yF.b.AppendSerializedAnimations(cF, KF), KF.xB = cF.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (FF.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.LsF
          }, this._userThinInstanceBuffersStorage)) {
          const cF = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const FF in this._userThinInstanceBuffersStorage.data) cF.data[FF] = Array.from(this._userThinInstanceBuffersStorage.data[FF]), cF.sizes[FF] = this._userThinInstanceBuffersStorage.sizes[FF], cF.strides[FF] = this._userThinInstanceBuffersStorage.strides[FF];
          FF.thinInstances.userThinInstance = cF
        }
        return yF.b.AppendSerializedAnimations(this, FF), FF.xB = this.serializeAnimationRanges(), FF.layerMask = this.layerMask, FF.alphaIndex = this.alphaIndex, FF.hasVertexAlpha = this.hasVertexAlpha, FF.overlayAlpha = this.overlayAlpha, FF.overlayColor = this.overlayColor.fuF(), FF.renderOverlay = this.renderOverlay, FF.applyFog = this.applyFog, this.actionManager && (FF.actions = this.actionManager.serialize(this.name)), FF
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const FF = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (FF && FF.vertexCount) {
          if (FF.vertexCount !== this.getTotalVertices()) return lF.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (FF.isUsingTextureForTargets) return;
          for (let cF = 0; cF < FF.numInfluencers; cF++) {
            const IF = FF.getActiveTarget(cF),
              KF = IF.getPositions();
            if (!KF) return void lF.e.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(LF.o.PositionKind + cF, KF, !1, 3);
            const sF = IF.getNormals();
            sF && this.geometry.setVerticesData(LF.o.NormalKind + cF, sF, !1, 3);
            const AF = IF.getTangents();
            AF && this.geometry.setVerticesData(LF.o.TangentKind + cF, AF, !1, 3);
            const uF = IF.getUVs();
            uF && this.geometry.setVerticesData(LF.o.UVKind + "_" + cF, uF, !1, 2);
            const iF = IF.getUV2s();
            iF && this.geometry.setVerticesData(LF.o.UV2Kind + "_" + cF, iF, !1, 2);
            const bF = IF.getColors();
            bF && this.geometry.setVerticesData(LF.o.ColorKind + cF, bF, !1, 4)
          }
        } else {
          let FF = 0;
          for (; this.geometry.isVerticesDataPresent(LF.o.PositionKind + FF);) this.geometry.removeVerticesData(LF.o.PositionKind + FF), this.geometry.isVerticesDataPresent(LF.o.NormalKind + FF) && this.geometry.removeVerticesData(LF.o.NormalKind + FF), this.geometry.isVerticesDataPresent(LF.o.TangentKind + FF) && this.geometry.removeVerticesData(LF.o.TangentKind + FF), this.geometry.isVerticesDataPresent(LF.o.UVKind + "_" + FF) && this.geometry.removeVerticesData(LF.o.UVKind + "_" + FF), this.geometry.isVerticesDataPresent(LF.o.UV2Kind + "_" + FF) && this.geometry.removeVerticesData(LF.o.UV2Kind + "_" + FF), this.geometry.isVerticesDataPresent(LF.o.ColorKind + FF) && this.geometry.removeVerticesData(LF.o.ColorKind + FF), FF++
        }
      }
      static Parse(FF, cF, IF) {
        let KF, sF = !1;
        if (FF.type && "LinesMesh" === FF.type ? KF = gF._LinesMeshParser(FF, cF) : FF.type && "GroundMesh" === FF.type ? KF = gF._GroundMeshParser(FF, cF) : FF.type && "GoldbergMesh" === FF.type ? KF = gF._GoldbergMeshParser(FF, cF) : FF.type && "GreasedLineMesh" === FF.type ? KF = gF._GreasedLineMeshParser(FF, cF) : FF.type && "TrailMesh" === FF.type ? KF = gF._TrailMeshParser(FF, cF) : FF.type && "GaussianSplattingMesh" === FF.type ? (KF = FF._isCompound ? gF._GaussianSplattingCompoundMeshParser(FF, cF) : gF._GaussianSplattingMeshParser(FF, cF), sF = !0) : FF.type && "GaussianSplattingPartProxyMesh" === FF.type ? (KF = gF._GaussianSplattingPartProxyMeshParser(FF, cF), sF = !0) : KF = new gF(FF.name, cF), KF.id = FF.id, KF._waitingParsedUniqueId = FF.uniqueId, RF.d && RF.d.AddTagsTo(KF, FF.tags), KF.position = MF.o.FromArray(FF.position), void 0 !== FF.metadata && (KF.metadata = FF.metadata), void 0 !== FF.meshBlendingTag && (KF.meshBlendingTag = FF.meshBlendingTag), FF.rotationQuaternion ? KF.rotationQuaternion = MF.h.FromArray(FF.rotationQuaternion) : FF.rotation && (KF.rotation = MF.o.FromArray(FF.rotation)), KF.HG = MF.o.FromArray(FF.HG), FF.localMatrix ? KF.setPreTransformMatrix(MF.e.FromArray(FF.localMatrix)) : FF.pivotMatrix && KF.setPivotMatrix(MF.e.FromArray(FF.pivotMatrix)), KF.pR(FF.isEnabled), KF.isVisible = FF.isVisible, KF.infiniteDistance = FF.infiniteDistance, KF.WY = !!FF.WY, KF.showBoundingBox = FF.showBoundingBox, KF.showSubMeshesBoundingBox = FF.showSubMeshesBoundingBox, void 0 !== FF.applyFog && (KF.applyFog = FF.applyFog), void 0 !== FF.pickable && (KF.rB = FF.pickable), void 0 !== FF.alphaIndex && (KF.alphaIndex = FF.alphaIndex), KF.receiveShadows = FF.receiveShadows, void 0 !== FF.billboardMode && (KF.billboardMode = FF.billboardMode), void 0 !== FF.visibility && (KF.visibility = FF.visibility), KF.checkCollisions = FF.checkCollisions, KF.Iz = !!FF.Iz, FF.ellipsoid && (KF.ellipsoid = MF.o.FromArray(FF.ellipsoid)), FF.ellipsoidOffset && (KF.ellipsoidOffset = MF.o.FromArray(FF.ellipsoidOffset)), null != FF.overrideMaterialSideOrientation && (KF.sideOrientation = FF.overrideMaterialSideOrientation), void 0 !== FF.sideOrientation && (KF.sideOrientation = FF.sideOrientation), void 0 !== FF.isBlocker && (KF.isBlocker = FF.isBlocker), KF._shouldGenerateFlatShading = FF.useFlatShading, FF.mw && (KF._waitingData.mw = FF.mw), void 0 !== FF.parentId && (KF._waitingParentId = FF.parentId), void 0 !== FF.parentInstanceIndex && (KF._waitingParentInstanceIndex = FF.parentInstanceIndex), void 0 !== FF.actions && (KF._waitingData.actions = FF.actions), void 0 !== FF.overlayAlpha && (KF.overlayAlpha = FF.overlayAlpha), void 0 !== FF.overlayColor && (KF.overlayColor = eF.d.FromArray(FF.overlayColor)), void 0 !== FF.renderOverlay && (KF.renderOverlay = FF.renderOverlay), KF.isUnIndexed = !!FF.isUnIndexed, KF.hasVertexAlpha = FF.hasVertexAlpha, FF.delayLoadingFile ? (KF.delayLoadState = 4, KF.delayLoadingFile = IF + FF.delayLoadingFile, KF.buildBoundingInfo(MF.o.FromArray(FF.boundingBoxMinimum), MF.o.FromArray(FF.boundingBoxMaximum)), FF._binaryInfo && (KF._binaryInfo = FF._binaryInfo), KF._delayInfo = [], FF.hasUVs && KF._delayInfo.push(LF.o.UVKind), FF.hasUVs2 && KF._delayInfo.push(LF.o.UV2Kind), FF.hasUVs3 && KF._delayInfo.push(LF.o.UV3Kind), FF.hasUVs4 && KF._delayInfo.push(LF.o.UV4Kind), FF.hasUVs5 && KF._delayInfo.push(LF.o.UV5Kind), FF.hasUVs6 && KF._delayInfo.push(LF.o.UV6Kind), FF.hasColors && KF._delayInfo.push(LF.o.ColorKind), FF.hasMatricesIndices && KF._delayInfo.push(LF.o.MatricesIndicesKind), FF.hasMatricesWeights && KF._delayInfo.push(LF.o.MatricesWeightsKind), KF._delayLoadingFunction = xF.d._ImportGeometry, XF.b.ForceFullSceneLoadingForIncremental && KF._checkDelayState()) : sF || xF.d._ImportGeometry(FF, KF), FF.materialUniqueId ? KF._waitingMaterialId = FF.materialUniqueId : FF.materialId && (KF._waitingMaterialId = FF.materialId), FF.morphTargetManagerId > -1 && (KF._waitingMorphTargetManagerId = FF.morphTargetManagerId), void 0 !== FF.skeletonId && null !== FF.skeletonId && (KF.skeleton = cF.getLastSkeletonById(FF.skeletonId), KF._waitingSkeletonId = FF.skeletonId, FF.numBoneInfluencers && (KF.numBoneInfluencers = FF.numBoneInfluencers)), void 0 !== FF.skeletonUniqueId && null !== FF.skeletonUniqueId && (KF._waitingSkeletonUniqueId = FF.skeletonUniqueId), FF.animations) {
          for (let cF = 0; cF < FF.animations.length; cF++) {
            const IF = FF.animations[cF],
              sF = (0, HF.e)("BABYLON.Animation");
            sF && KF.animations.push(sF.Parse(IF))
          }
          DF.c.ParseAnimationRanges(KF, FF, cF)
        }
        if (FF.autoAnimate && cF.beginAnimation(KF, FF.autoAnimateFrom, FF.autoAnimateTo, FF.autoAnimateLoop, FF.autoAnimateSpeed || 1), FF.layerMask && !isNaN(FF.layerMask) ? KF.layerMask = Math.abs(parseInt(FF.layerMask)) : KF.layerMask = 268435455, FF.physicsImpostor && (KF.physicsImpostor = gF._PhysicsImpostorParser(cF, KF, FF)), FF.lodMeshIds && (KF._waitingData.lods = {
            ids: FF.lodMeshIds,
            distances: FF.lodDistances ? FF.lodDistances : null,
            coverages: FF.lodCoverages ? FF.lodCoverages : null
          }), FF.instances)
          for (let AF = 0; AF < FF.instances.length; AF++) {
            const IF = FF.instances[AF],
              sF = KF.createInstance(IF.name);
            if (IF.id && (sF.id = IF.id), RF.d && (IF.tags ? RF.d.AddTagsTo(sF, IF.tags) : RF.d.AddTagsTo(sF, FF.tags)), sF.position = MF.o.FromArray(IF.position), void 0 !== IF.metadata && (sF.metadata = IF.metadata), void 0 !== IF.parentId && (sF._waitingParentId = IF.parentId), void 0 !== IF.parentInstanceIndex && (sF._waitingParentInstanceIndex = IF.parentInstanceIndex), void 0 !== IF.isEnabled && null !== IF.isEnabled && sF.pR(IF.isEnabled), void 0 !== IF.isVisible && null !== IF.isVisible && (sF.isVisible = IF.isVisible), void 0 !== IF.rB && null !== IF.rB && (sF.rB = IF.rB), IF.rotationQuaternion ? sF.rotationQuaternion = MF.h.FromArray(IF.rotationQuaternion) : IF.rotation && (sF.rotation = MF.o.FromArray(IF.rotation)), sF.HG = MF.o.FromArray(IF.HG), void 0 != IF.checkCollisions && null != IF.checkCollisions && (sF.checkCollisions = IF.checkCollisions), void 0 != IF.pickable && null != IF.pickable && (sF.rB = IF.pickable), void 0 != IF.showBoundingBox && null != IF.showBoundingBox && (sF.showBoundingBox = IF.showBoundingBox), void 0 != IF.showSubMeshesBoundingBox && null != IF.showSubMeshesBoundingBox && (sF.showSubMeshesBoundingBox = IF.showSubMeshesBoundingBox), void 0 != IF.alphaIndex && null != IF.showSubMeshesBoundingBox && (sF.alphaIndex = IF.alphaIndex), IF.physicsImpostor && (sF.physicsImpostor = gF._PhysicsImpostorParser(cF, sF, IF)), void 0 !== IF.actions && (sF._waitingData.actions = IF.actions), IF.animations) {
              for (let FF = 0; FF < IF.animations.length; FF++) {
                const cF = IF.animations[FF],
                  KF = (0, HF.e)("BABYLON.Animation");
                KF && sF.animations.push(KF.Parse(cF))
              }
              DF.c.ParseAnimationRanges(sF, IF, cF), IF.autoAnimate && cF.beginAnimation(sF, IF.autoAnimateFrom, IF.autoAnimateTo, IF.autoAnimateLoop, IF.autoAnimateSpeed || 1)
            }
          }
        if (FF.thinInstances) {
          const cF = FF.thinInstances;
          if (KF.LsF = !!cF.enablePicking, cF.matrixData ? (KF.mIF("matrix", new Float32Array(cF.matrixData), 16, !1), KF._thinInstanceDataStorage.matrixBufferSize = cF.matrixBufferSize, KF._thinInstanceDataStorage.instancesCount = cF.instancesCount) : KF._thinInstanceDataStorage.matrixBufferSize = cF.matrixBufferSize, FF.thinInstances.userThinInstance) {
            const cF = FF.thinInstances.userThinInstance;
            for (const FF in cF.data) KF.mIF(FF, new Float32Array(cF.data[FF]), cF.strides[FF], !1), KF._userThinInstanceBuffersStorage.sizes[FF] = cF.sizes[FF]
          }
        }
        return KF
      }
      setPositionsForCPUSkinning() {
        const FF = this._internalMeshDataInfo;
        if (!FF._sourcePositions) {
          const cF = this.getVerticesData(LF.o.PositionKind);
          if (!cF) return FF._sourcePositions;
          FF._sourcePositions = new Float32Array(cF), this.isVertexBufferUpdatable(LF.o.PositionKind) || this.setVerticesData(LF.o.PositionKind, cF, !0)
        }
        return FF._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const FF = this._internalMeshDataInfo;
        if (!FF._sourceNormals) {
          const cF = this.getVerticesData(LF.o.NormalKind);
          if (!cF) return FF._sourceNormals;
          FF._sourceNormals = new Float32Array(cF), this.isVertexBufferUpdatable(LF.o.NormalKind) || this.setVerticesData(LF.o.NormalKind, cF, !0)
        }
        return FF._sourceNormals
      }
      applySkeleton(FF) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.vN().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.vN().getFrameId(), !this.isVerticesDataPresent(LF.o.PositionKind)) return this;
        if (!this.isVerticesDataPresent(LF.o.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(LF.o.MatricesWeightsKind)) return this;
        const cF = this.isVerticesDataPresent(LF.o.NormalKind),
          IF = this._internalMeshDataInfo;
        if (!IF._sourcePositions) {
          const FF = this.dL.slice();
          this.setPositionsForCPUSkinning(), this.dL = FF
        }
        cF && !IF._sourceNormals && this.setNormalsForCPUSkinning();
        let KF = this.getVerticesData(LF.o.PositionKind);
        if (!KF) return this;
        KF instanceof Float32Array || (KF = new Float32Array(KF));
        let sF = this.getVerticesData(LF.o.NormalKind);
        if (cF) {
          if (!sF) return this;
          sF instanceof Float32Array || (sF = new Float32Array(sF))
        }
        const AF = this.getVerticesData(LF.o.MatricesIndicesKind),
          uF = this.getVerticesData(LF.o.MatricesWeightsKind);
        if (!uF || !AF) return this;
        const iF = this.numBoneInfluencers > 4,
          bF = iF ? this.getVerticesData(LF.o.MatricesIndicesExtraKind) : null,
          oF = iF ? this.getVerticesData(LF.o.MatricesWeightsExtraKind) : null,
          rF = FF.getTransformMatrices(this),
          GF = MF.o.Zero(),
          kF = new MF.e,
          QF = new MF.e;
        let YF, zF = 0;
        for (let BF = 0; BF < KF.length; BF += 3, zF += 4) {
          let FF;
          for (YF = 0; YF < 4; YF++) FF = uF[zF + YF], FF > 0 && (MF.e.FromFloat32ArrayToRefScaled(rF, Math.floor(16 * AF[zF + YF]), FF, QF), kF.addToSelf(QF));
          if (iF)
            for (YF = 0; YF < 4; YF++) FF = oF[zF + YF], FF > 0 && (MF.e.FromFloat32ArrayToRefScaled(rF, Math.floor(16 * bF[zF + YF]), FF, QF), kF.addToSelf(QF));
          MF.o.TransformCoordinatesFromFloatsToRef(IF._sourcePositions[BF], IF._sourcePositions[BF + 1], IF._sourcePositions[BF + 2], kF, GF), GF.toArray(KF, BF), cF && (MF.o.TransformNormalFromFloatsToRef(IF._sourceNormals[BF], IF._sourceNormals[BF + 1], IF._sourceNormals[BF + 2], kF, GF), GF.toArray(sF, BF)), kF.reset()
        }
        return this.updateVerticesData(LF.o.PositionKind, KF), cF && this.updateVerticesData(LF.o.NormalKind, sF), this
      }
      static MinMax(FF) {
        let cF = null,
          IF = null;
        for (const KF of FF) {
          const FF = KF.iW().boundingBox;
          cF && IF ? (cF.minimizeInPlace(FF.minimumWorld), IF.maximizeInPlace(FF.maximumWorld)) : (cF = FF.minimumWorld.clone(), IF = FF.maximumWorld.clone())
        }
        return cF && IF ? {
          min: cF,
          max: IF
        } : {
          min: MF.o.Zero(),
          max: MF.o.Zero()
        }
      }
      static Center(FF) {
        const cF = FF instanceof Array ? gF.MinMax(FF) : FF;
        return MF.o.Center(cF.min, cF.max)
      }
      static MergeMeshes(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0,
          sF = arguments.length > 4 ? arguments[4] : void 0,
          AF = arguments.length > 5 ? arguments[5] : void 0;
        return (0, pF.l)(gF._MergeMeshesCoroutine(FF, cF, IF, KF, sF, AF, !1))
      }
      static async MergeMeshesAsync(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0,
          sF = arguments.length > 4 ? arguments[4] : void 0,
          AF = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, pF.k)(gF._MergeMeshesCoroutine(FF, cF, IF, KF, sF, AF, !0), (0, pF.e)())
      }
      static * _MergeMeshesCoroutine(FF) {
        let cF, IF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          KF = arguments.length > 2 ? arguments[2] : void 0,
          sF = arguments.length > 3 ? arguments[3] : void 0,
          AF = arguments.length > 4 ? arguments[4] : void 0,
          uF = arguments.length > 5 ? arguments[5] : void 0,
          iF = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (FF = FF.filter(Boolean)).length) return null;
        if (!KF) {
          let IF = 0;
          for (cF = 0; cF < FF.length; cF++)
            if (IF += FF[cF].getTotalVertices(), IF >= 65536) return lF.e.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const bF = FF[0];
        uF && (AF = !1, FF.sort(((FF, cF) => (FF.material?.uniqueId ?? -1) - (cF.material?.uniqueId ?? -1))));
        const oF = new Array,
          rF = new Array,
          GF = new Array,
          kF = FF[0].sideOrientation;
        for (cF = 0; cF < FF.length; cF++) {
          const IF = FF[cF];
          if (IF.Gw) return lF.e.Warn("Cannot merge instance meshes."), null;
          if (kF !== IF.sideOrientation) return lF.e.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (AF || uF) {
            const FF = GF.reduce(((FF, cF) => Math.max(FF, cF.start + cF.count)), 0);
            if (uF)
              if (IF.material) {
                const cF = IF.material;
                if (cF instanceof dF.e) {
                  for (let FF = 0; FF < cF.jIF.length; FF++) oF.indexOf(cF.jIF[FF]) < 0 && oF.push(cF.jIF[FF]);
                  for (let KF = 0; KF < IF.dL.length; KF++) rF.push(oF.indexOf(cF.jIF[IF.dL[KF].materialIndex])), GF.push({
                    start: FF + IF.dL[KF].indexStart,
                    count: IF.dL[KF].indexCount
                  })
                } else {
                  oF.indexOf(cF) < 0 && oF.push(cF);
                  for (let KF = 0; KF < IF.dL.length; KF++) rF.push(oF.indexOf(cF)), GF.push({
                    start: FF + IF.dL[KF].indexStart,
                    count: IF.dL[KF].indexCount
                  })
                }
              } else
                for (let cF = 0; cF < IF.dL.length; cF++) rF.push(0), GF.push({
                  start: FF + IF.dL[cF].indexStart,
                  count: IF.dL[cF].indexCount
                });
            else GF.push({
              start: FF,
              count: IF.getTotalIndices()
            })
          }
        }
        if (uF && GF.length > 1) {
          let FF = 0;
          for (let cF = 1; cF < GF.length; cF++) {
            const IF = GF[FF],
              KF = GF[cF];
            rF[cF] === rF[FF] && IF.start + IF.count === KF.start ? IF.count += KF.count : (FF++, GF[FF] = KF, rF[FF] = rF[cF])
          }
          GF.length = FF + 1, rF.length = FF + 1
        }
        const QF = FF => {
            const cF = FF.computeWorldMatrix(!0);
            return {
              vertexData: CF.d.ExtractFromMesh(FF, !1, !1),
              transform: cF
            }
          },
          {
            vertexData: YF,
            transform: zF
          } = QF(FF[0]);
        iF && (yield);
        const BF = new Array(FF.length - 1);
        for (let pF = 1; pF < FF.length; pF++) BF[pF - 1] = QF(FF[pF]), iF && (yield);
        const JF = YF._mergeCoroutine(zF, BF, KF, iF, !IF);
        let SF = JF.next();
        for (; !SF.done;) iF && (yield), SF = JF.next();
        const VF = SF.value;
        sF || (sF = new gF(bF.name + "_merged", bF.vN()));
        const tF = VF._applyToCoroutine(sF, void 0, iF);
        let RF = tF.next();
        for (; !RF.done;) iF && (yield), RF = tF.next();
        if (sF.checkCollisions = bF.checkCollisions, sF.sideOrientation = bF.sideOrientation, IF)
          for (cF = 0; cF < FF.length; cF++) FF[cF].dispose();
        if (AF || uF) {
          for (sF.releaseSubMeshes(), cF = 0; cF < GF.length;) qF.e.CreateFromIndices(0, GF[cF].start, GF[cF].count, sF, void 0, !1), cF++;
          for (const FF of sF.dL) FF.refreshBoundingInfo();
          sF.computeWorldMatrix(!0)
        }
        if (uF) {
          const FF = new dF.e(bF.name + "_merged", bF.vN());
          FF.jIF = oF;
          for (let cF = 0; cF < sF.dL.length; cF++) sF.dL[cF].materialIndex = rF[cF];
          sF.material = FF
        } else sF.material = bF.material;
        return sF
      }
      qIF(FF) {
        FF._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(FF)
      }
      TIF(FF) {
        const cF = FF._indexInSourceMeshInstanceArray;
        if (-1 != cF) {
          if (cF !== this.instances.length - 1) {
            const FF = this.instances[this.instances.length - 1];
            this.instances[cF] = FF, FF._indexInSourceMeshInstanceArray = cF
          }
          FF._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === PF.c.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(FF) {
        const cF = this.vN();
        return cF.forcePointsCloud ? PF.c.PointFillMode : cF.forceWireframe ? PF.c.WireFrameFillMode : this.overrideRenderingFillMode ?? FF
      }
      setMaterialByID(FF) {
        return this.setMaterialById(FF)
      }
      static CreateRibbon(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(FF, cF, IF, KF, sF, AF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(FF, cF, IF, KF, sF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(FF, cF, IF, KF, sF, AF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(FF, cF, IF, KF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(FF, cF, IF, KF, sF, AF, uF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(FF, cF, IF, KF, sF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(FF, cF, IF, KF, sF, AF, uF, iF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(FF, cF, IF, KF, sF, AF, uF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(FF, cF, IF, KF, sF, AF, uF, iF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(FF, cF, IF, KF, sF, AF, uF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(FF, cF, IF, KF, sF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(FF, cF, IF, KF, sF, AF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(FF, cF, IF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(FF, cF, IF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(FF, cF, IF, KF, sF, AF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(FF, cF, IF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(FF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    gF.FRONTSIDE = CF.d.FRONTSIDE, gF.BACKSIDE = CF.d.BACKSIDE, gF.DOUBLESIDE = CF.d.DOUBLESIDE, gF.DEFAULTSIDE = CF.d.DEFAULTSIDE, gF.NO_CAP = 0, gF.CAP_START = 1, gF.CAP_END = 2, gF.CAP_ALL = 3, gF.NO_FLIP = 0, gF.FLIP_TILE = 1, gF.ROTATE_TILE = 2, gF.FLIP_ROW = 3, gF.ROTATE_ROW = 4, gF.FLIP_N_ROTATE_TILE = 5, gF.FLIP_N_ROTATE_ROW = 6, gF.CENTER = 0, gF.LEFT = 1, gF.RIGHT = 2, gF.TOP = 3, gF.BOTTOM = 4, gF.INSTANCEDMESH_SORT_TRANSPARENT = !1, gF._GroundMeshParser = (FF, cF) => {
      throw (0, OF.j)("GroundMesh")
    }, gF._GoldbergMeshParser = (FF, cF) => {
      throw (0, OF.j)("GoldbergMesh")
    }, gF._LinesMeshParser = (FF, cF) => {
      throw (0, OF.j)("LinesMesh")
    }, gF._GreasedLineMeshParser = (FF, cF) => {
      throw (0, OF.j)("GreasedLineMesh")
    }, gF._GreasedLineRibbonMeshParser = (FF, cF) => {
      throw (0, OF.j)("GreasedLineRibbonMesh")
    }, gF._TrailMeshParser = (FF, cF) => {
      throw (0, OF.j)("TrailMesh")
    }, gF._GaussianSplattingMeshParser = (FF, cF) => {
      throw (0, OF.j)("GaussianSplattingMesh")
    }, gF._GaussianSplattingPartProxyMeshParser = (FF, cF) => {
      throw (0, OF.j)("GaussianSplattingPartProxyMesh")
    }, gF._GaussianSplattingCompoundMeshParser = (FF, cF) => {
      throw (0, OF.j)("GaussianSplattingCompoundMesh")
    };
    let WF = !1;

    function vF() {
      WF || (WF = !0, (0, HF.i)("BABYLON.Mesh", gF))
    }(KF = gF.prototype).FW ?? (KF.FW = (0, OF.h)("Mesh", "FW")), (sF = gF.prototype).simplify ?? (sF.simplify = (0, OF.h)("Mesh", "simplify")), (AF = gF.prototype).thinInstanceAdd ?? (AF.thinInstanceAdd = (0, OF.h)("Mesh", "thinInstanceAdd")), (uF = gF.prototype).thinInstanceAddSelf ?? (uF.thinInstanceAddSelf = (0, OF.h)("Mesh", "thinInstanceAddSelf")), (iF = gF.prototype).thinInstanceRegisterAttribute ?? (iF.thinInstanceRegisterAttribute = (0, OF.h)("Mesh", "thinInstanceRegisterAttribute")), (bF = gF.prototype).thinInstanceSetMatrixAt ?? (bF.thinInstanceSetMatrixAt = (0, OF.h)("Mesh", "thinInstanceSetMatrixAt")), (oF = gF.prototype).thinInstanceSetAttributeAt ?? (oF.thinInstanceSetAttributeAt = (0, OF.h)("Mesh", "thinInstanceSetAttributeAt")), (rF = gF.prototype).mIF ?? (rF.mIF = (0, OF.h)("Mesh", "mIF")), (GF = gF.prototype).thinInstanceGetWorldMatrices ?? (GF.thinInstanceGetWorldMatrices = (0, OF.h)("Mesh", "thinInstanceGetWorldMatrices")), (kF = gF.prototype).lIF ?? (kF.lIF = (0, OF.h)("Mesh", "lIF")), (QF = gF.prototype).thinInstancePartialBufferUpdate ?? (QF.thinInstancePartialBufferUpdate = (0, OF.h)("Mesh", "thinInstancePartialBufferUpdate")), (YF = gF.prototype).thinInstanceRefreshBoundingInfo ?? (YF.thinInstanceRefreshBoundingInfo = (0, OF.h)("Mesh", "thinInstanceRefreshBoundingInfo")), (zF = gF.prototype).getEmittedParticleSystems ?? (zF.getEmittedParticleSystems = (0, OF.h)("Mesh", "getEmittedParticleSystems")), (BF = gF.prototype).getHierarchyEmittedParticleSystems ?? (BF.getHierarchyEmittedParticleSystems = (0, OF.h)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(gF.prototype, "edgesShareWithInstances") || Object.defineProperty(gF.prototype, "edgesShareWithInstances", (0, OF.e)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(gF.prototype, "LsF") || Object.defineProperty(gF.prototype, "LsF", (0, OF.e)("Mesh", "LsF")), Object.getOwnPropertyDescriptor(gF.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(gF.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, OF.e)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(gF.prototype, "LIF") || Object.defineProperty(gF.prototype, "LIF", (0, OF.e)("Mesh", "LIF"))
  },
  43880: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => YF
    });
    var KF = IF(43459),
      sF = IF(40071),
      AF = IF(43592),
      uF = IF(43351),
      iF = IF(40184),
      bF = IF(41720),
      oF = IF(43467),
      rF = IF(43872),
      GF = IF(43513),
      kF = IF(43762);
    class QF {}
    let YF = (() => {
      var FF;
      let cF, IF, YF, zF, BF = [];
      return FF = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, rF.h)(this._applyToCoroutine.bind(this)), this.uniqueId = FF._UniqueIdGenerator, FF._UniqueIdGenerator++
        }
        set(FF, cF) {
          switch (FF.length || bF.e.Warn(`Setting vertex data kind '${cF}' with an empty array`), cF) {
            case AF.o.PositionKind:
              this.positions = FF;
              break;
            case AF.o.NormalKind:
              this.normals = FF;
              break;
            case AF.o.TangentKind:
              this.tangents = FF;
              break;
            case AF.o.UVKind:
              this.uvs = FF;
              break;
            case AF.o.UV2Kind:
              this.uvs2 = FF;
              break;
            case AF.o.UV3Kind:
              this.uvs3 = FF;
              break;
            case AF.o.UV4Kind:
              this.uvs4 = FF;
              break;
            case AF.o.UV5Kind:
              this.uvs5 = FF;
              break;
            case AF.o.UV6Kind:
              this.uvs6 = FF;
              break;
            case AF.o.ColorKind:
              this.colors = FF;
              break;
            case AF.o.MatricesIndicesKind:
              this.matricesIndices = FF;
              break;
            case AF.o.MatricesWeightsKind:
              this.matricesWeights = FF;
              break;
            case AF.o.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = FF;
              break;
            case AF.o.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = FF
          }
        }
        applyToMesh(FF, cF) {
          return this._applyTo(FF, cF, !1), this
        }
        applyToGeometry(FF, cF) {
          return this._applyTo(FF, cF, !1), this
        }
        updateMesh(FF) {
          return this._update(FF), this
        }
        updateGeometry(FF) {
          return this._update(FF), this
        }* _applyToCoroutine(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            IF = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (FF.setVerticesData(AF.o.PositionKind, this.positions, cF), IF && (yield)), this.normals && (FF.setVerticesData(AF.o.NormalKind, this.normals, cF), IF && (yield)), this.tangents && (FF.setVerticesData(AF.o.TangentKind, this.tangents, cF), IF && (yield)), this.uvs && (FF.setVerticesData(AF.o.UVKind, this.uvs, cF), IF && (yield)), this.uvs2 && (FF.setVerticesData(AF.o.UV2Kind, this.uvs2, cF), IF && (yield)), this.uvs3 && (FF.setVerticesData(AF.o.UV3Kind, this.uvs3, cF), IF && (yield)), this.uvs4 && (FF.setVerticesData(AF.o.UV4Kind, this.uvs4, cF), IF && (yield)), this.uvs5 && (FF.setVerticesData(AF.o.UV5Kind, this.uvs5, cF), IF && (yield)), this.uvs6 && (FF.setVerticesData(AF.o.UV6Kind, this.uvs6, cF), IF && (yield)), this.colors) {
            const KF = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            FF.setVerticesData(AF.o.ColorKind, this.colors, cF, KF), this.hasVertexAlpha && void 0 !== FF.hasVertexAlpha && (FF.hasVertexAlpha = !0), IF && (yield)
          }
          if (this.matricesIndices && (FF.setVerticesData(AF.o.MatricesIndicesKind, this.matricesIndices, cF), IF && (yield)), this.matricesWeights && (FF.setVerticesData(AF.o.MatricesWeightsKind, this.matricesWeights, cF), IF && (yield)), this.matricesIndicesExtra && (FF.setVerticesData(AF.o.MatricesIndicesExtraKind, this.matricesIndicesExtra, cF), IF && (yield)), this.matricesWeightsExtra && (FF.setVerticesData(AF.o.MatricesWeightsExtraKind, this.matricesWeightsExtra, cF), IF && (yield)), this.indices ? (FF.setIndices(this.indices, null, cF), IF && (yield)) : FF.setIndices([], null), FF.dL && this.materialInfos && this.materialInfos.length > 1) {
            const cF = FF;
            cF.dL = [];
            for (const FF of this.materialInfos) new kF.e(FF.materialIndex, FF.verticesStart, FF.verticesCount, FF.indexStart, FF.indexCount, cF)
          }
          return this
        }
        _update(FF, cF, IF) {
          return this.positions && FF.updateVerticesData(AF.o.PositionKind, this.positions, cF, IF), this.normals && FF.updateVerticesData(AF.o.NormalKind, this.normals, cF, IF), this.tangents && FF.updateVerticesData(AF.o.TangentKind, this.tangents, cF, IF), this.uvs && FF.updateVerticesData(AF.o.UVKind, this.uvs, cF, IF), this.uvs2 && FF.updateVerticesData(AF.o.UV2Kind, this.uvs2, cF, IF), this.uvs3 && FF.updateVerticesData(AF.o.UV3Kind, this.uvs3, cF, IF), this.uvs4 && FF.updateVerticesData(AF.o.UV4Kind, this.uvs4, cF, IF), this.uvs5 && FF.updateVerticesData(AF.o.UV5Kind, this.uvs5, cF, IF), this.uvs6 && FF.updateVerticesData(AF.o.UV6Kind, this.uvs6, cF, IF), this.colors && FF.updateVerticesData(AF.o.ColorKind, this.colors, cF, IF), this.matricesIndices && FF.updateVerticesData(AF.o.MatricesIndicesKind, this.matricesIndices, cF, IF), this.matricesWeights && FF.updateVerticesData(AF.o.MatricesWeightsKind, this.matricesWeights, cF, IF), this.matricesIndicesExtra && FF.updateVerticesData(AF.o.MatricesIndicesExtraKind, this.matricesIndicesExtra, cF, IF), this.matricesWeightsExtra && FF.updateVerticesData(AF.o.MatricesWeightsExtraKind, this.matricesWeightsExtra, cF, IF), this.indices && FF.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
          const AF = sF.l.vY[0],
            uF = sF.l.vY[1];
          for (let iF = IF; iF < IF + KF; iF += 3) sF.o.FromArrayToRef(FF, iF, AF), sF.o.TransformCoordinatesToRef(AF, cF, uF), FF[iF] = uF.x, FF[iF + 1] = uF.y, FF[iF + 2] = uF.z
        }
        static _TransformVector3Normals(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
          const AF = sF.l.vY[0],
            uF = sF.l.vY[1];
          for (let iF = IF; iF < IF + KF; iF += 3) sF.o.FromArrayToRef(FF, iF, AF), sF.o.TransformNormalToRef(AF, cF, uF), FF[iF] = uF.x, FF[iF + 1] = uF.y, FF[iF + 2] = uF.z
        }
        static _TransformVector4Normals(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
          const AF = sF.l.Vector4[0],
            uF = sF.l.Vector4[1];
          for (let iF = IF; iF < IF + KF; iF += 4) sF.r.FromArrayToRef(FF, iF, AF), sF.r.TransformNormalToRef(AF, cF, uF), FF[iF] = uF.x, FF[iF + 1] = uF.y, FF[iF + 2] = uF.z, FF[iF + 3] = uF.w
        }
        static _FlipFaces(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.length;
          for (let KF = cF; KF < cF + IF; KF += 3) {
            const cF = FF[KF + 1];
            FF[KF + 1] = FF[KF + 2], FF[KF + 2] = cF
          }
        }
        transform(cF) {
          const IF = cF.determinant() < 0;
          return this.positions && FF._TransformVector3Coordinates(this.positions, cF), this.normals && FF._TransformVector3Normals(this.normals, cF), this.tangents && FF._TransformVector4Normals(this.tangents, cF), IF && this.indices && FF._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const cF = [];
          for (const IF of this.materialInfos) {
            const KF = new FF;
            if (this.positions && (KF.positions = this.positions.slice(3 * IF.verticesStart, 3 * (IF.verticesCount + IF.verticesStart))), this.normals && (KF.normals = this.normals.slice(3 * IF.verticesStart, 3 * (IF.verticesCount + IF.verticesStart))), this.tangents && (KF.tangents = this.tangents.slice(4 * IF.verticesStart, 4 * (IF.verticesCount + IF.verticesStart))), this.colors && (KF.colors = this.colors.slice(4 * IF.verticesStart, 4 * (IF.verticesCount + IF.verticesStart))), this.uvs && (KF.uvs = this.uvs.slice(2 * IF.verticesStart, 2 * (IF.verticesCount + IF.verticesStart))), this.uvs2 && (KF.uvs2 = this.uvs2.slice(2 * IF.verticesStart, 2 * (IF.verticesCount + IF.verticesStart))), this.uvs3 && (KF.uvs3 = this.uvs3.slice(2 * IF.verticesStart, 2 * (IF.verticesCount + IF.verticesStart))), this.uvs4 && (KF.uvs4 = this.uvs4.slice(2 * IF.verticesStart, 2 * (IF.verticesCount + IF.verticesStart))), this.uvs5 && (KF.uvs5 = this.uvs5.slice(2 * IF.verticesStart, 2 * (IF.verticesCount + IF.verticesStart))), this.uvs6 && (KF.uvs6 = this.uvs6.slice(2 * IF.verticesStart, 2 * (IF.verticesCount + IF.verticesStart))), this.matricesIndices && (KF.matricesIndices = this.matricesIndices.slice(4 * IF.verticesStart, 4 * (IF.verticesCount + IF.verticesStart))), this.matricesIndicesExtra && (KF.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * IF.verticesStart, 4 * (IF.verticesCount + IF.verticesStart))), this.matricesWeights && (KF.matricesWeights = this.matricesWeights.slice(4 * IF.verticesStart, 4 * (IF.verticesCount + IF.verticesStart))), this.matricesWeightsExtra && (KF.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * IF.verticesStart, 4 * (IF.verticesCount + IF.verticesStart))), this.indices) {
              KF.indices = [];
              for (let FF = IF.indexStart; FF < IF.indexStart + IF.indexCount; FF++) KF.indices.push(this.indices[FF] - IF.verticesStart)
            }
            const sF = new QF;
            sF.indexStart = 0, sF.indexCount = KF.indices ? KF.indices.length : 0, sF.materialIndex = IF.materialIndex, sF.verticesStart = 0, sF.verticesCount = (KF.positions ? KF.positions.length : 0) / 3, KF.materialInfos = [sF], cF.push(KF)
          }
          return cF
        }
        merge(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const AF = Array.isArray(FF) ? FF.map((FF => ({
            vertexData: FF
          }))) : [{
            vertexData: FF
          }];
          return (0, rF.l)(this._mergeCoroutine(void 0, AF, cF, !1, IF, KF, sF))
        }* _mergeCoroutine(cF, IF) {
          let KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            sF = arguments.length > 3 ? arguments[3] : void 0,
            uF = arguments.length > 4 ? arguments[4] : void 0,
            iF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            bF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let oF = IF.map((FF => FF.vertexData)),
            rF = this;
          if (bF)
            for (const FF of oF) FF && (FF._validate(), !this.normals && FF.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && FF.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && FF.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && FF.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && FF.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && FF.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && FF.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && FF.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && FF.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && FF.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && FF.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && FF.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && FF.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const FF of oF)
            if (FF)
              if (bF) this.normals && !FF.normals && (FF.normals = new Float32Array(FF.positions.length)), this.tangents && !FF.tangents && (FF.tangents = new Float32Array(FF.positions.length / 3 * 4)), this.uvs && !FF.uvs && (FF.uvs = new Float32Array(FF.positions.length / 3 * 2)), this.uvs2 && !FF.uvs2 && (FF.uvs2 = new Float32Array(FF.positions.length / 3 * 2)), this.uvs3 && !FF.uvs3 && (FF.uvs3 = new Float32Array(FF.positions.length / 3 * 2)), this.uvs4 && !FF.uvs4 && (FF.uvs4 = new Float32Array(FF.positions.length / 3 * 2)), this.uvs5 && !FF.uvs5 && (FF.uvs5 = new Float32Array(FF.positions.length / 3 * 2)), this.uvs6 && !FF.uvs6 && (FF.uvs6 = new Float32Array(FF.positions.length / 3 * 2)), this.colors && !FF.colors && (FF.colors = new Float32Array(FF.positions.length / 3 * 4), FF.colors.fill(1)), this.matricesIndices && !FF.matricesIndices && (FF.matricesIndices = new Float32Array(FF.positions.length / 3 * 4)), this.matricesWeights && !FF.matricesWeights && (FF.matricesWeights = new Float32Array(FF.positions.length / 3 * 4)), this.matricesIndicesExtra && !FF.matricesIndicesExtra && (FF.matricesIndicesExtra = new Float32Array(FF.positions.length / 3 * 4)), this.matricesWeightsExtra && !FF.matricesWeightsExtra && (FF.matricesWeightsExtra = new Float32Array(FF.positions.length / 3 * 4));
              else if (FF._validate(), !this.normals !== !FF.normals || !this.tangents !== !FF.tangents || !this.uvs !== !FF.uvs || !this.uvs2 !== !FF.uvs2 || !this.uvs3 !== !FF.uvs3 || !this.uvs4 !== !FF.uvs4 || !this.uvs5 !== !FF.uvs5 || !this.uvs6 !== !FF.uvs6 || !this.colors !== !FF.colors || !this.matricesIndices !== !FF.matricesIndices || !this.matricesWeights !== !FF.matricesWeights || !this.matricesIndicesExtra !== !FF.matricesIndicesExtra || !this.matricesWeightsExtra !== !FF.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (iF) {
            let FF, KF = 0,
              sF = 0;
            const AF = [];
            let uF = null;
            const iF = [];
            for (const IF of this.splitBasedOnMaterialID()) iF.push({
              vertexData: IF,
              transform: cF
            });
            for (const cF of IF)
              if (cF.vertexData)
                for (const FF of cF.vertexData.splitBasedOnMaterialID()) iF.push({
                  vertexData: FF,
                  transform: cF.transform
                });
            iF.sort(((FF, cF) => {
              const IF = FF.vertexData.materialInfos ? FF.vertexData.materialInfos[0].materialIndex : 0,
                KF = cF.vertexData.materialInfos ? cF.vertexData.materialInfos[0].materialIndex : 0;
              return IF > KF ? 1 : IF === KF ? 0 : -1
            }));
            for (const cF of iF) {
              const IF = cF.vertexData;
              if (FF = IF.materialInfos ? IF.materialInfos[0].materialIndex : 0, uF && uF.materialIndex === FF) uF.indexCount += IF.indices.length, uF.verticesCount += IF.positions.length / 3;
              else {
                const cF = new QF;
                cF.materialIndex = FF, cF.indexStart = KF, cF.indexCount = IF.indices.length, cF.verticesStart = sF, cF.verticesCount = IF.positions.length / 3, AF.push(cF), uF = cF
              }
              KF += IF.indices.length, sF += IF.positions.length / 3
            }
            const bF = iF.splice(0, 1)[0];
            rF = bF.vertexData, cF = bF.transform, oF = iF.map((FF => FF.vertexData)), IF = iF, this.materialInfos = AF
          }
          const GF = oF.reduce(((FF, cF) => FF + (cF.indices?.length ?? 0)), rF.indices?.length ?? 0);
          let kF = uF || oF.some((FF => FF.indices === rF.indices)) ? rF.indices?.slice() : rF.indices;
          if (GF > 0) {
            let AF = kF?.length ?? 0;
            if (kF || (kF = new Array(GF)), kF.length !== GF) {
              if (Array.isArray(kF)) kF.length = GF;
              else {
                const FF = KF || kF instanceof Uint32Array ? new Uint32Array(GF) : new Uint16Array(GF);
                FF.set(kF), kF = FF
              }
              cF && cF.determinant() < 0 && FF._FlipFaces(kF, 0, AF)
            }
            let uF = rF.positions ? rF.positions.length / 3 : 0;
            for (const {
                vertexData: cF,
                transform: KF
              }
              of IF)
              if (cF.indices) {
                for (let FF = 0; FF < cF.indices.length; FF++) kF[AF + FF] = cF.indices[FF] + uF;
                KF && KF.determinant() < 0 && FF._FlipFaces(kF, AF, cF.indices.length), uF += cF.positions.length / 3, AF += cF.indices.length, sF && (yield)
              }
          }
          return this.indices = kF, this.positions = FF._MergeElement(AF.o.PositionKind, rF.positions, cF, IF.map((FF => [FF.vertexData.positions, FF.transform]))), sF && (yield), rF.normals && (this.normals = FF._MergeElement(AF.o.NormalKind, rF.normals, cF, IF.map((FF => [FF.vertexData.normals, FF.transform]))), sF && (yield)), rF.tangents && (this.tangents = FF._MergeElement(AF.o.TangentKind, rF.tangents, cF, IF.map((FF => [FF.vertexData.tangents, FF.transform]))), sF && (yield)), rF.uvs && (this.uvs = FF._MergeElement(AF.o.UVKind, rF.uvs, cF, IF.map((FF => [FF.vertexData.uvs, FF.transform]))), sF && (yield)), rF.uvs2 && (this.uvs2 = FF._MergeElement(AF.o.UV2Kind, rF.uvs2, cF, IF.map((FF => [FF.vertexData.uvs2, FF.transform]))), sF && (yield)), rF.uvs3 && (this.uvs3 = FF._MergeElement(AF.o.UV3Kind, rF.uvs3, cF, IF.map((FF => [FF.vertexData.uvs3, FF.transform]))), sF && (yield)), rF.uvs4 && (this.uvs4 = FF._MergeElement(AF.o.UV4Kind, rF.uvs4, cF, IF.map((FF => [FF.vertexData.uvs4, FF.transform]))), sF && (yield)), rF.uvs5 && (this.uvs5 = FF._MergeElement(AF.o.UV5Kind, rF.uvs5, cF, IF.map((FF => [FF.vertexData.uvs5, FF.transform]))), sF && (yield)), rF.uvs6 && (this.uvs6 = FF._MergeElement(AF.o.UV6Kind, rF.uvs6, cF, IF.map((FF => [FF.vertexData.uvs6, FF.transform]))), sF && (yield)), rF.colors && (this.colors = FF._MergeElement(AF.o.ColorKind, rF.colors, cF, IF.map((FF => [FF.vertexData.colors, FF.transform]))), (void 0 !== rF.hasVertexAlpha || IF.some((FF => void 0 !== FF.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = rF.hasVertexAlpha || IF.some((FF => FF.vertexData.hasVertexAlpha))), sF && (yield)), rF.matricesIndices && (this.matricesIndices = FF._MergeElement(AF.o.MatricesIndicesKind, rF.matricesIndices, cF, IF.map((FF => [FF.vertexData.matricesIndices, FF.transform]))), sF && (yield)), rF.matricesWeights && (this.matricesWeights = FF._MergeElement(AF.o.MatricesWeightsKind, rF.matricesWeights, cF, IF.map((FF => [FF.vertexData.matricesWeights, FF.transform]))), sF && (yield)), rF.matricesIndicesExtra && (this.matricesIndicesExtra = FF._MergeElement(AF.o.MatricesIndicesExtraKind, rF.matricesIndicesExtra, cF, IF.map((FF => [FF.vertexData.matricesIndicesExtra, FF.transform]))), sF && (yield)), rF.matricesWeightsExtra && (this.matricesWeightsExtra = FF._MergeElement(AF.o.MatricesWeightsExtraKind, rF.matricesWeightsExtra, cF, IF.map((FF => [FF.vertexData.matricesWeightsExtra, FF.transform])))), this
        }
        static _MergeElement(cF, IF, KF, sF) {
          const uF = sF.filter((FF => null !== FF[0] && void 0 !== FF[0]));
          if (!IF && 0 == uF.length) return IF;
          if (!IF) return this._MergeElement(cF, uF[0][0], uF[0][1], uF.slice(1));
          const iF = uF.reduce(((FF, cF) => FF + cF[0].length), IF.length),
            bF = cF === AF.o.PositionKind ? FF._TransformVector3Coordinates : cF === AF.o.NormalKind ? FF._TransformVector3Normals : cF === AF.o.TangentKind ? FF._TransformVector4Normals : () => {};
          if (IF instanceof Float32Array) {
            const FF = new Float32Array(iF);
            FF.set(IF), KF && bF(FF, KF, 0, IF.length);
            let cF = IF.length;
            for (const [IF, KF] of uF) FF.set(IF, cF), KF && bF(FF, KF, cF, IF.length), cF += IF.length;
            return FF
          } {
            const FF = new Array(iF);
            for (let KF = 0; KF < IF.length; KF++) FF[KF] = IF[KF];
            KF && bF(FF, KF, 0, IF.length);
            let cF = IF.length;
            for (const [IF, KF] of uF) {
              for (let KF = 0; KF < IF.length; KF++) FF[cF + KF] = IF[KF];
              KF && bF(FF, KF, cF, IF.length), cF += IF.length
            }
            return FF
          }
        }
        _validate() {
          if (!this.positions) throw new GF.m("Positions are required", GF.i.MeshInvalidPositionsError);
          const FF = (FF, cF) => {
              const IF = (0, AF.l)(FF);
              if (cF.length % IF !== 0) throw new Error("The " + FF + "s array count must be a multiple of " + IF);
              return cF.length / IF
            },
            cF = FF(AF.o.PositionKind, this.positions),
            IF = (IF, KF) => {
              const sF = FF(IF, KF);
              if (sF !== cF) throw new Error("The " + IF + "s element count (" + sF + ") does not match the positions count (" + cF + ")")
            };
          this.normals && IF(AF.o.NormalKind, this.normals), this.tangents && IF(AF.o.TangentKind, this.tangents), this.uvs && IF(AF.o.UVKind, this.uvs), this.uvs2 && IF(AF.o.UV2Kind, this.uvs2), this.uvs3 && IF(AF.o.UV3Kind, this.uvs3), this.uvs4 && IF(AF.o.UV4Kind, this.uvs4), this.uvs5 && IF(AF.o.UV5Kind, this.uvs5), this.uvs6 && IF(AF.o.UV6Kind, this.uvs6), this.colors && IF(AF.o.ColorKind, this.colors), this.matricesIndices && IF(AF.o.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && IF(AF.o.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && IF(AF.o.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && IF(AF.o.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const cF = this.serialize();
          return FF.Parse(cF)
        }
        serialize() {
          const FF = {};
          if (this.positions && (FF.positions = Array.from(this.positions)), this.normals && (FF.normals = Array.from(this.normals)), this.tangents && (FF.tangents = Array.from(this.tangents)), this.uvs && (FF.uvs = Array.from(this.uvs)), this.uvs2 && (FF.uvs2 = Array.from(this.uvs2)), this.uvs3 && (FF.uvs3 = Array.from(this.uvs3)), this.uvs4 && (FF.uvs4 = Array.from(this.uvs4)), this.uvs5 && (FF.uvs5 = Array.from(this.uvs5)), this.uvs6 && (FF.uvs6 = Array.from(this.uvs6)), this.colors && (FF.colors = Array.from(this.colors), FF.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (FF.matricesIndices = Array.from(this.matricesIndices), FF.matricesIndicesExpanded = !0), this.matricesWeights && (FF.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (FF.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), FF.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (FF.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), FF.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            FF.materialInfos = [];
            for (const cF of this.materialInfos) {
              const IF = {
                indexStart: cF.indexStart,
                indexCount: cF.indexCount,
                materialIndex: cF.materialIndex,
                verticesStart: cF.verticesStart,
                verticesCount: cF.verticesCount
              };
              FF.materialInfos.push(IF)
            }
          }
          return FF
        }
        static ExtractFromMesh(cF, IF, KF) {
          return FF._ExtractFrom(cF, IF, KF)
        }
        static ExtractFromGeometry(cF, IF, KF) {
          return FF._ExtractFrom(cF, IF, KF)
        }
        static _ExtractFrom(cF, IF, KF) {
          const sF = new FF;
          if (cF.isVerticesDataPresent(AF.o.PositionKind) && (sF.positions = cF.getVerticesData(AF.o.PositionKind, IF, KF)), cF.isVerticesDataPresent(AF.o.NormalKind) && (sF.normals = cF.getVerticesData(AF.o.NormalKind, IF, KF)), cF.isVerticesDataPresent(AF.o.TangentKind) && (sF.tangents = cF.getVerticesData(AF.o.TangentKind, IF, KF)), cF.isVerticesDataPresent(AF.o.UVKind) && (sF.uvs = cF.getVerticesData(AF.o.UVKind, IF, KF)), cF.isVerticesDataPresent(AF.o.UV2Kind) && (sF.uvs2 = cF.getVerticesData(AF.o.UV2Kind, IF, KF)), cF.isVerticesDataPresent(AF.o.UV3Kind) && (sF.uvs3 = cF.getVerticesData(AF.o.UV3Kind, IF, KF)), cF.isVerticesDataPresent(AF.o.UV4Kind) && (sF.uvs4 = cF.getVerticesData(AF.o.UV4Kind, IF, KF)), cF.isVerticesDataPresent(AF.o.UV5Kind) && (sF.uvs5 = cF.getVerticesData(AF.o.UV5Kind, IF, KF)), cF.isVerticesDataPresent(AF.o.UV6Kind) && (sF.uvs6 = cF.getVerticesData(AF.o.UV6Kind, IF, KF)), cF.isVerticesDataPresent(AF.o.ColorKind)) {
            const FF = cF.geometry || cF,
              uF = FF.getVertexBuffer(AF.o.ColorKind),
              iF = FF.getVerticesData(AF.o.ColorKind, IF, KF);
            if (3 === uF.getSize()) {
              const FF = new Float32Array(4 * iF.length / 3);
              for (let cF = 0, IF = 0; cF < iF.length; cF += 3, IF += 4) FF[IF] = iF[cF], FF[IF + 1] = iF[cF + 1], FF[IF + 2] = iF[cF + 2], FF[IF + 3] = 1;
              sF.colors = FF
            } else {
              if (4 !== uF.getSize()) throw new Error(`Unexpected number of color components: ${uF.getSize()}`);
              sF.colors = iF
            }
          }
          return cF.isVerticesDataPresent(AF.o.MatricesIndicesKind) && (sF.matricesIndices = cF.getVerticesData(AF.o.MatricesIndicesKind, IF, KF)), cF.isVerticesDataPresent(AF.o.MatricesWeightsKind) && (sF.matricesWeights = cF.getVerticesData(AF.o.MatricesWeightsKind, IF, KF)), cF.isVerticesDataPresent(AF.o.MatricesIndicesExtraKind) && (sF.matricesIndicesExtra = cF.getVerticesData(AF.o.MatricesIndicesExtraKind, IF, KF)), cF.isVerticesDataPresent(AF.o.MatricesWeightsExtraKind) && (sF.matricesWeightsExtra = cF.getVerticesData(AF.o.MatricesWeightsExtraKind, IF, KF)), sF.indices = cF.MuF(IF, KF), sF
        }
        static CreateRibbon(FF) {
          throw (0, uF.j)("ribbonBuilder")
        }
        static CreateBox(FF) {
          throw (0, uF.j)("boxBuilder")
        }
        static CreateTiledBox(FF) {
          throw (0, uF.j)("tiledBoxBuilder")
        }
        static CreateTiledPlane(FF) {
          throw (0, uF.j)("tiledPlaneBuilder")
        }
        static CreateSphere(FF) {
          throw (0, uF.j)("sphereBuilder")
        }
        static CreateCylinder(FF) {
          throw (0, uF.j)("cylinderBuilder")
        }
        static CreateTorus(FF) {
          throw (0, uF.j)("torusBuilder")
        }
        static CreateLineSystem(FF) {
          throw (0, uF.j)("linesBuilder")
        }
        static CreateDashedLines(FF) {
          throw (0, uF.j)("linesBuilder")
        }
        static CreateGround(FF) {
          throw (0, uF.j)("groundBuilder")
        }
        static CreateTiledGround(FF) {
          throw (0, uF.j)("groundBuilder")
        }
        static CreateGroundFromHeightMap(FF) {
          throw (0, uF.j)("groundBuilder")
        }
        static CreatePlane(FF) {
          throw (0, uF.j)("planeBuilder")
        }
        static CreateDisc(FF) {
          throw (0, uF.j)("discBuilder")
        }
        static CreatePolygon(FF, cF, IF, KF, sF, AF, iF) {
          throw (0, uF.j)("polygonBuilder")
        }
        static CreateIcoSphere(FF) {
          throw (0, uF.j)("icoSphereBuilder")
        }
        static CreatePolyhedron(FF) {
          throw (0, uF.j)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || sF.o.Up();
          throw (0, uF.j)("capsuleBuilder")
        }
        static CreateTorusKnot(FF) {
          throw (0, uF.j)("torusKnotBuilder")
        }
        static ComputeNormals(FF, cF, IF, KF) {
          let AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF = !1,
            DF = !1,
            LF = !1,
            CF = !1,
            xF = 1,
            aF = 0,
            qF = null;
          KF && (eF = !!KF.facetNormals, DF = !!KF.facetPositions, LF = !!KF.facetPartitioning, xF = !0 === KF.useRightHandedSystem ? -1 : 1, aF = KF.ratio || 0, CF = !!KF.depthSort, qF = KF.distanceTo, CF && void 0 === qF && (qF = sF.o.Zero()));
          let PF = 0,
            TF = 0,
            dF = 0,
            XF = 0;
          for (LF && KF && KF.bbSize && (PF = KF.subDiv.X * aF / KF.bbSize.x, TF = KF.subDiv.Y * aF / KF.bbSize.y, dF = KF.subDiv.Z * aF / KF.bbSize.z, XF = KF.subDiv.max * KF.subDiv.max, KF.facetPartitioning.length = 0), AF = 0; AF < FF.length; AF++) IF[AF] = 0;
          const yF = cF.length / 3 | 0;
          for (AF = 0; AF < yF; AF++) {
            if (BF = 3 * cF[3 * AF], JF = BF + 1, SF = BF + 2, VF = 3 * cF[3 * AF + 1], tF = VF + 1, RF = VF + 2, pF = 3 * cF[3 * AF + 2], fF = pF + 1, MF = pF + 2, uF = FF[BF] - FF[VF], iF = FF[JF] - FF[tF], bF = FF[SF] - FF[RF], oF = FF[pF] - FF[VF], rF = FF[fF] - FF[tF], GF = FF[MF] - FF[RF], kF = xF * (iF * GF - bF * rF), QF = xF * (bF * oF - uF * GF), YF = xF * (uF * rF - iF * oF), zF = Math.sqrt(kF * kF + QF * QF + YF * YF), zF = 0 === zF ? 1 : zF, kF /= zF, QF /= zF, YF /= zF, eF && KF && (KF.facetNormals[AF].x = kF, KF.facetNormals[AF].y = QF, KF.facetNormals[AF].z = YF), DF && KF && (KF.facetPositions[AF].x = (FF[BF] + FF[VF] + FF[pF]) / 3, KF.facetPositions[AF].y = (FF[JF] + FF[tF] + FF[fF]) / 3, KF.facetPositions[AF].z = (FF[SF] + FF[RF] + FF[MF]) / 3), LF && KF) {
              const cF = Math.floor((KF.facetPositions[AF].x - KF.bInfo.minimum.x * aF) * PF),
                IF = Math.floor((KF.facetPositions[AF].y - KF.bInfo.minimum.y * aF) * TF),
                sF = Math.floor((KF.facetPositions[AF].z - KF.bInfo.minimum.z * aF) * dF),
                uF = Math.floor((FF[BF] - KF.bInfo.minimum.x * aF) * PF),
                iF = Math.floor((FF[JF] - KF.bInfo.minimum.y * aF) * TF),
                bF = Math.floor((FF[SF] - KF.bInfo.minimum.z * aF) * dF),
                oF = Math.floor((FF[VF] - KF.bInfo.minimum.x * aF) * PF),
                rF = Math.floor((FF[tF] - KF.bInfo.minimum.y * aF) * TF),
                GF = Math.floor((FF[RF] - KF.bInfo.minimum.z * aF) * dF),
                kF = Math.floor((FF[pF] - KF.bInfo.minimum.x * aF) * PF),
                QF = Math.floor((FF[fF] - KF.bInfo.minimum.y * aF) * TF),
                YF = Math.floor((FF[MF] - KF.bInfo.minimum.z * aF) * dF),
                zF = uF + KF.subDiv.max * iF + XF * bF,
                eF = oF + KF.subDiv.max * rF + XF * GF,
                DF = kF + KF.subDiv.max * QF + XF * YF,
                LF = cF + KF.subDiv.max * IF + XF * sF;
              KF.facetPartitioning[LF] = KF.facetPartitioning[LF] ? KF.facetPartitioning[LF] : [], KF.facetPartitioning[zF] = KF.facetPartitioning[zF] ? KF.facetPartitioning[zF] : [], KF.facetPartitioning[eF] = KF.facetPartitioning[eF] ? KF.facetPartitioning[eF] : [], KF.facetPartitioning[DF] = KF.facetPartitioning[DF] ? KF.facetPartitioning[DF] : [], KF.facetPartitioning[zF].push(AF), eF != zF && KF.facetPartitioning[eF].push(AF), DF != eF && DF != zF && KF.facetPartitioning[DF].push(AF), LF != zF && LF != eF && LF != DF && KF.facetPartitioning[LF].push(AF)
            }
            if (CF && KF && KF.facetPositions) {
              const FF = KF.depthSortedFacets[AF];
              FF.ind = 3 * AF, FF.sqDistance = sF.o.DistanceSquared(KF.facetPositions[AF], qF)
            }
            IF[BF] += kF, IF[JF] += QF, IF[SF] += YF, IF[VF] += kF, IF[tF] += QF, IF[RF] += YF, IF[pF] += kF, IF[fF] += QF, IF[MF] += YF
          }
          for (AF = 0; AF < IF.length / 3; AF++) kF = IF[3 * AF], QF = IF[3 * AF + 1], YF = IF[3 * AF + 2], zF = Math.sqrt(kF * kF + QF * QF + YF * YF), zF = 0 === zF ? 1 : zF, kF /= zF, QF /= zF, YF /= zF, IF[3 * AF] = kF, IF[3 * AF + 1] = QF, IF[3 * AF + 2] = YF
        }
        static _ComputeSides(cF, IF, KF, AF, uF, iF, bF) {
          const oF = KF.length,
            rF = AF.length;
          let GF, kF;
          switch (cF = cF || FF.DEFAULTSIDE) {
            case FF.FRONTSIDE:
              break;
            case FF.BACKSIDE:
              for (GF = 0; GF < oF; GF += 3) {
                const FF = KF[GF];
                KF[GF] = KF[GF + 2], KF[GF + 2] = FF
              }
              for (kF = 0; kF < rF; kF++) AF[kF] = -AF[kF];
              break;
            case FF.DOUBLESIDE: {
              const FF = IF.length,
                cF = FF / 3;
              for (let KF = 0; KF < FF; KF++) IF[FF + KF] = IF[KF];
              for (GF = 0; GF < oF; GF += 3) KF[GF + oF] = KF[GF + 2] + cF, KF[GF + 1 + oF] = KF[GF + 1] + cF, KF[GF + 2 + oF] = KF[GF] + cF;
              for (kF = 0; kF < rF; kF++) AF[rF + kF] = -AF[kF];
              const QF = uF.length;
              let YF;
              for (YF = 0; YF < QF; YF++) uF[YF + QF] = uF[YF];
              for (iF = iF || new sF.r(0, 0, 1, 1), bF = bF || new sF.r(0, 0, 1, 1), YF = 0, GF = 0; GF < QF / 2; GF++) uF[YF] = iF.x + (iF.z - iF.x) * uF[YF], uF[YF + 1] = iF.y + (iF.w - iF.y) * uF[YF + 1], uF[YF + QF] = bF.x + (bF.z - bF.x) * uF[YF + QF], uF[YF + QF + 1] = bF.y + (bF.w - bF.y) * uF[YF + QF + 1], YF += 2;
              break
            }
          }
        }
        static Parse(cF) {
          const IF = new FF,
            KF = cF.positions;
          KF && IF.set(KF, AF.o.PositionKind);
          const sF = cF.normals;
          sF && IF.set(sF, AF.o.NormalKind);
          const uF = cF.tangents;
          uF && IF.set(uF, AF.o.TangentKind);
          const bF = cF.uvs;
          bF && IF.set(bF, AF.o.UVKind);
          const oF = cF.uvs2;
          oF && IF.set(oF, AF.o.UV2Kind);
          const rF = cF.uvs3;
          rF && IF.set(rF, AF.o.UV3Kind);
          const GF = cF.uvs4;
          GF && IF.set(GF, AF.o.UV4Kind);
          const kF = cF.uvs5;
          kF && IF.set(kF, AF.o.UV5Kind);
          const YF = cF.uvs6;
          YF && IF.set(YF, AF.o.UV6Kind);
          const zF = cF.colors;
          zF && (IF.set(iF.e.CheckColors4(zF, KF.length / 3), AF.o.ColorKind), void 0 !== cF.hasVertexAlpha && (IF.hasVertexAlpha = cF.hasVertexAlpha));
          const BF = cF.matricesIndices;
          BF && IF.set(BF, AF.o.MatricesIndicesKind);
          const JF = cF.matricesWeights;
          JF && IF.set(JF, AF.o.MatricesWeightsKind);
          const SF = cF.indices;
          SF && (IF.indices = SF);
          const VF = cF.materialInfos;
          if (VF) {
            IF.materialInfos = [];
            for (const FF of VF) {
              const cF = new QF;
              cF.indexCount = FF.indexCount, cF.indexStart = FF.indexStart, cF.verticesCount = FF.verticesCount, cF.verticesStart = FF.verticesStart, cF.materialIndex = FF.materialIndex, IF.materialInfos.push(cF)
            }
          }
          return IF
        }
        static ImportVertexData(cF, IF) {
          const KF = FF.Parse(cF);
          IF.setAllVerticesData(KF, cF.updatable)
        }
      }, (() => {
        const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        cF = [oF.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], IF = [oF.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], YF = [oF.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], zF = [oF.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, KF.f)(FF, null, cF, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: FF => "_TransformVector3Coordinates" in FF,
            get: FF => FF._TransformVector3Coordinates
          },
          metadata: sF
        }, null, BF), (0, KF.f)(FF, null, IF, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: FF => "_TransformVector3Normals" in FF,
            get: FF => FF._TransformVector3Normals
          },
          metadata: sF
        }, null, BF), (0, KF.f)(FF, null, YF, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: FF => "_TransformVector4Normals" in FF,
            get: FF => FF._TransformVector4Normals
          },
          metadata: sF
        }, null, BF), (0, KF.f)(FF, null, zF, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: FF => "_FlipFaces" in FF,
            get: FF => FF._FlipFaces
          },
          metadata: sF
        }, null, BF), sF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sF
        })
      })(), FF.FRONTSIDE = ((0, KF.h)(FF, BF), 0), FF.BACKSIDE = 1, FF.DOUBLESIDE = 2, FF.DEFAULTSIDE = 0, FF._UniqueIdGenerator = 0, FF
    })()
  },
  43935: (FF, cF, IF) => {
    var KF = IF(40071),
      sF = IF(41720),
      AF = IF(43773),
      uF = IF(43865),
      iF = IF(43592);
    const bF = "bakedVertexAnimationSettingsInstanced";

    function oF(FF) {
      const cF = FF.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return cF instanceof Float32Array || cF instanceof Uint16Array
    }

    function rF(FF, cF, IF, KF) {
      IF.RIF(Number.POSITIVE_INFINITY), KF.RIF(Number.NEGATIVE_INFINITY);
      for (let sF = 0; sF < 3 * cF; sF += 3) {
        const cF = FF[sF],
          AF = FF[sF + 1],
          uF = FF[sF + 2];
        cF < IF.x && (IF.x = cF), AF < IF.y && (IF.y = AF), uF < IF.z && (IF.z = uF), cF > KF.x && (KF.x = cF), AF > KF.y && (KF.y = AF), uF > KF.z && (KF.z = uF)
      }
    }

    function GF(FF, cF, IF) {
      IF && (FF.x -= FF.x * IF.x + IF.y, FF.y -= FF.y * IF.x + IF.y, FF.z -= FF.z * IF.x + IF.y, cF.x += cF.x * IF.x + IF.y, cF.y += cF.y * IF.x + IF.y, cF.z += cF.z * IF.x + IF.y)
    }

    function kF(FF, cF, IF, sF, AF) {
      const uF = KF.l.vY[7],
        iF = KF.l.vY[8];
      for (let bF = 0; bF < 2; ++bF)
        for (let oF = 0; oF < 2; ++oF)
          for (let rF = 0; rF < 2; ++rF) uF.set(bF ? cF.x : FF.x, oF ? cF.y : FF.y, rF ? cF.z : FF.z), KF.o.TransformCoordinatesToRef(uF, IF, iF), sF.minimizeInPlace(iF), AF.maximizeInPlace(iF)
    }

    function QF(FF, cF, IF, sF, AF) {
      const uF = KF.l.vY[7];
      for (let iF = 0; iF < 3 * cF; iF += 3) KF.o.TransformCoordinatesFromFloatsToRef(FF[iF], FF[iF + 1], FF[iF + 2], IF, uF), sF.minimizeInPlace(uF), AF.maximizeInPlace(uF)
    }
    let YF = !1;
    YF || (YF = !0, uF.b.prototype.thinInstanceAdd = function(FF) {
      let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.vN().gY().getCaps().instancedArrays) return sF.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(FF) ? FF.length : 1);
      const IF = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(FF))
        for (let KF = 0; KF < FF.length; ++KF) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, FF[KF], KF === FF.length - 1 && cF);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, FF, cF);
      return IF
    }, uF.b.prototype.thinInstanceAddSelf = function() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(KF.e.IdentityReadOnly, FF)
    }, uF.b.prototype.thinInstanceRegisterAttribute = function(FF, cF) {
      FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), this.removeVerticesData(FF), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[FF] = cF, this._userThinInstanceBuffersStorage.sizes[FF] = cF * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[FF] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[FF]), this._userThinInstanceBuffersStorage.vertexBuffers[FF] = new iF.o(this.gY(), this._userThinInstanceBuffersStorage.data[FF], FF, !0, !1, cF, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[FF])
    }, uF.b.prototype.thinInstanceSetMatrixAt = function(FF, cF) {
      let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || FF >= this._thinInstanceDataStorage.instancesCount) return !1;
      const KF = this._thinInstanceDataStorage.matrixData;
      return cF.copyToArray(KF, 16 * FF), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[FF] = cF), IF && (this.lIF("matrix"), this.Iz || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, uF.b.prototype.thinInstanceSetAttributeAt = function(FF, cF, IF) {
      let KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[FF] || cF >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(FF, 0), this._userThinInstanceBuffersStorage.data[FF].set(IF, cF * this._userThinInstanceBuffersStorage.strides[FF]), KF && this.lIF(FF), !0)
    }, Object.defineProperty(uF.b.prototype, "LIF", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(FF) {
        const cF = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        FF <= (cF ? cF.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = FF)
      },
      enumerable: !0,
      configurable: !0
    }), uF.b.prototype._thinInstanceCreateMatrixBuffer = function(FF, cF) {
      let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const KF = new iF.e(this.gY(), cF, !IF, 16, !1, !0);
      for (let sF = 0; sF < 4; sF++) this.setVerticesBuffer(KF.createVertexBuffer(FF + sF, 4 * sF, 4));
      return KF
    }, uF.b.prototype.mIF = function(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (IF = IF || 16, "matrix" === FF) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = cF ? cF.length : 32 * IF, this._thinInstanceDataStorage.matrixData = cF, this._thinInstanceDataStorage.worldMatrices = null, null !== cF ? (this._thinInstanceDataStorage.instancesCount = cF.length / IF, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", cF, KF), this.Iz || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.Iz || this.refreshBoundingInfo());
      else if ("previousMatrix" === FF) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = cF, null !== cF && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", cF, KF));
      else if ("splatIndex" === FF && cF) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = cF.length / IF, this._userThinInstanceBuffersStorage.data[FF] = cF, this._userThinInstanceBuffersStorage.strides[FF] = IF, this._userThinInstanceBuffersStorage.sizes[FF] = cF.length;
        const KF = new iF.e(this.gY(), cF, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = KF;
        for (let cF = 0; cF < 4; cF++) this.setVerticesBuffer(KF.createVertexBuffer(FF + cF, 4 * cF, 4))
      } else FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), null === cF ? this._userThinInstanceBuffersStorage?.data[FF] && (this.removeVerticesData(FF), delete this._userThinInstanceBuffersStorage.data[FF], delete this._userThinInstanceBuffersStorage.strides[FF], delete this._userThinInstanceBuffersStorage.sizes[FF], delete this._userThinInstanceBuffersStorage.vertexBuffers[FF]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[FF] = cF, this._userThinInstanceBuffersStorage.strides[FF] = IF, this._userThinInstanceBuffersStorage.sizes[FF] = cF.length, this._userThinInstanceBuffersStorage.vertexBuffers[FF] = new iF.o(this.gY(), cF, FF, !KF, !1, IF, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[FF]))
    }, uF.b.prototype.lIF = function(FF) {
      "matrix" === FF ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(FF), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === FF ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(FF), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === FF ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[FF], 0, this._thinInstanceDataStorage.instancesCount) : (FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[FF] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[FF].isUpdatable() && this._thinInstanceRecreateBuffer(FF), this._userThinInstanceBuffersStorage.vertexBuffers[FF].updateDirectly(this._userThinInstanceBuffersStorage.data[FF], 0)))
    }, uF.b.prototype.thinInstancePartialBufferUpdate = function(FF, cF, IF) {
      if ("matrix" === FF) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof cF ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * IF * Float32Array.BYTES_PER_ELEMENT, 16 * cF), 16 * IF) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(cF, IF));
      else if (FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[FF]) {
        const KF = this._userThinInstanceBuffersStorage.vertexBuffers[FF];
        if ("number" === typeof cF) {
          const KF = new Float32Array(this._userThinInstanceBuffersStorage.data[FF].buffer, this._userThinInstanceBuffersStorage.data[FF].byteOffset + IF * this._userThinInstanceBuffersStorage.strides[FF] * Float32Array.BYTES_PER_ELEMENT, cF * this._userThinInstanceBuffersStorage.strides[FF]);
          this._userThinInstanceBuffersStorage.vertexBuffers[FF].updateDirectly(KF, IF * this._userThinInstanceBuffersStorage.strides[FF])
        } else KF.updateDirectly(cF, IF)
      }
    }, uF.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const FF = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let cF = 0; cF < this._thinInstanceDataStorage.instancesCount; ++cF) this._thinInstanceDataStorage.worldMatrices[cF] = KF.e.FromArray(FF, 16 * cF)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, uF.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const uF = this._thinInstanceDataStorage.boundingVectors;
      if (FF || !this.rawBoundingInfo) {
        if (uF.length = 0, sF && function(FF, cF, IF) {
            const sF = FF._userThinInstanceBuffersStorage,
              uF = sF?.data[bF],
              YF = sF?.strides[bF];
            if (!uF || !YF || YF < 4 || !oF(FF)) return !1;
            const zF = FF._thinInstanceDataStorage.matrixData;
            if (!zF) return !1;
            const BF = {},
              JF = KF.l.Vector4[0],
              SF = KF.l.vY[1],
              VF = KF.l.vY[2],
              tF = KF.l.vY[3],
              RF = KF.l.vY[4],
              pF = KF.l.vY[5],
              fF = KF.l.vY[6],
              MF = KF.l.Matrix[2],
              eF = FF.geometry ? FF.geometry.boundingBias : null,
              DF = FF.getTotalVertices();
            SF.RIF(Number.POSITIVE_INFINITY), VF.RIF(Number.NEGATIVE_INFINITY), tF.RIF(Number.POSITIVE_INFINITY), RF.RIF(Number.NEGATIVE_INFINITY);
            for (let AF = 0; AF < FF._thinInstanceDataStorage.instancesCount; ++AF) {
              const cF = AF * YF;
              JF.set(uF[cF], uF[cF + 1], uF[cF + 2], uF[cF + 3]);
              const sF = FF._getData({
                applyMorph: IF,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: JF,
                updatePositionsArray: !1,
                cache: BF
              }, null, iF.o.PositionKind);
              if (!sF) return !1;
              rF(sF, DF, pF, fF), GF(pF, fF, eF), SF.minimizeInPlace(pF), VF.maximizeInPlace(fF), KF.e.FromArrayToRef(zF, 16 * AF, MF), eF ? kF(pF, fF, MF, tF, RF) : QF(sF, DF, MF, tF, RF)
            }
            return !(!isFinite(SF.x) || !isFinite(tF.x)) && (FF.iW().reConstruct(tF, RF), FF.rawBoundingInfo = new AF.d(SF, VF), function(FF, cF) {
              FF.length = 0;
              for (let IF = 0; IF < cF.boundingBox.vectors.length; ++IF) FF.push(cF.boundingBox.vectors[IF].clone())
            }(cF, FF.rawBoundingInfo), FF._updateBoundingInfo(), !0)
          }(this, uF, IF)) return;
        sF && this.bakedVertexAnimationManager?.isEnabled && oF(this) ? this.refreshBoundingInfo({
          applySkeleton: cF,
          applyMorph: IF,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(cF, IF);
        const FF = this.iW();
        this.rawBoundingInfo = new AF.d(FF.minimum, FF.maximum)
      }
      const YF = this.iW(),
        zF = this._thinInstanceDataStorage.matrixData;
      if (0 === uF.length)
        for (let KF = 0; KF < YF.boundingBox.vectors.length; ++KF) uF.push(YF.boundingBox.vectors[KF].clone());
      KF.l.vY[0].RIF(Number.POSITIVE_INFINITY), KF.l.vY[1].RIF(Number.NEGATIVE_INFINITY);
      for (let AF = 0; AF < this._thinInstanceDataStorage.instancesCount; ++AF) {
        KF.e.FromArrayToRef(zF, 16 * AF, KF.l.Matrix[0]);
        for (let FF = 0; FF < uF.length; ++FF) KF.o.TransformCoordinatesToRef(uF[FF], KF.l.Matrix[0], KF.l.vY[2]), KF.l.vY[0].minimizeInPlace(KF.l.vY[2]), KF.l.vY[1].maximizeInPlace(KF.l.vY[2])
      }
      YF.reConstruct(KF.l.vY[0], KF.l.vY[1]), this._updateBoundingInfo()
    }, uF.b.prototype._thinInstanceRecreateBuffer = function(FF) {
      let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === FF ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, cF)) : "previousMatrix" === FF ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, cF)) : (FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[FF]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[FF] = new iF.o(this.gY(), this._userThinInstanceBuffersStorage.data[FF], FF, !cF, !1, this._userThinInstanceBuffersStorage.strides[FF], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[FF]))
    }, uF.b.prototype._thinInstanceUpdateBufferSize = function(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind);
      const IF = "matrix" === FF;
      if (!IF && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[FF])) return;
      const KF = IF ? 16 : this._userThinInstanceBuffersStorage.strides[FF],
        sF = IF ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[FF];
      let AF = IF ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[FF];
      const uF = (this._thinInstanceDataStorage.instancesCount + cF) * KF;
      let bF = sF;
      for (; bF < uF;) bF *= 2;
      if (!AF || sF != bF) {
        if (AF) {
          const FF = new Float32Array(bF);
          FF.set(AF, 0), AF = FF
        } else AF = new Float32Array(bF);
        IF ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", AF, !1), this._thinInstanceDataStorage.matrixData = AF, this._thinInstanceDataStorage.matrixBufferSize = bF, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", AF, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[FF]?.dispose(), this._userThinInstanceBuffersStorage.data[FF] = AF, this._userThinInstanceBuffersStorage.sizes[FF] = bF, this._userThinInstanceBuffersStorage.vertexBuffers[FF] = new iF.o(this.gY(), AF, FF, !0, !1, KF, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[FF]))
      }
    }, uF.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, uF.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  43906: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => SF,
      f: () => zF
    });
    var KF, sF, AF, uF, iF = IF(43459),
      bF = IF(43467),
      oF = IF(43481),
      rF = IF(40097),
      GF = IF(40071),
      kF = IF(43675),
      QF = IF(40111),
      YF = IF(43351);
    let zF = (() => {
      var FF;
      let cF, IF, KF, sF, AF, uF, QF, YF, zF, BF = kF.c,
        JF = [],
        SF = [],
        VF = [],
        tF = [],
        RF = [],
        pF = [],
        fF = [],
        MF = [],
        eF = [],
        DF = [],
        LF = [],
        CF = [],
        xF = [],
        aF = [],
        qF = [],
        PF = [],
        TF = [],
        dF = [];
      return FF = class extends BF {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(cF) {
          this._billboardMode !== cF && (this._billboardMode = cF, this._cache.useBillboardPosition = 0 !== (this._billboardMode & FF.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(FF) {
          this._infiniteDistance !== FF && (this._infiniteDistance = FF)
        }
        constructor(cF) {
          let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(cF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new GF.o(0, 0, 1), this._up = new GF.o(0, 1, 0), this._right = new GF.o(1, 0, 0), this._position = (0, iF.h)(this, JF, GF.o.Zero()), this._rotation = ((0, iF.h)(this, SF), (0, iF.h)(this, VF, GF.o.Zero())), this._rotationQuaternion = ((0, iF.h)(this, tF), (0, iF.h)(this, RF, null)), this._scaling = ((0, iF.h)(this, pF), (0, iF.h)(this, fF, GF.o.One())), this._transformToBoneReferal = ((0, iF.h)(this, MF), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, iF.h)(this, eF, FF.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, iF.h)(this, DF), (0, iF.h)(this, LF, 1)), this._infiniteDistance = ((0, iF.h)(this, CF), (0, iF.h)(this, xF, !1)), this.ignoreNonUniformScaling = ((0, iF.h)(this, aF), (0, iF.h)(this, qF, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, iF.h)(this, PF), (0, iF.h)(this, TF, !1)), this._poseMatrix = ((0, iF.h)(this, dF), null), this._localMatrix = GF.e.Zero(), this._usePivotMatrix = !1, this._absolutePosition = GF.o.Zero(), this._absoluteScaling = GF.o.Zero(), this._absoluteRotationQuaternion = GF.h.Identity(), this._pivotMatrix = GF.e.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new rF.c, this._nonUniformScaling = !1, IF && this.vN().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(FF) {
          this._position = FF, this._markAsDirtyInternal()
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
        set rotation(FF) {
          this._rotation = FF, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get HG() {
          return this._scaling
        }
        set HG(FF) {
          this._scaling = FF, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(FF) {
          this._rotationQuaternion = FF, FF && this._rotation.RIF(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return GF.o.TransformNormalFromFloatsToRef(0, 0, this.vN().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return GF.o.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return GF.o.TransformNormalFromFloatsToRef(this.vN().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(FF) {
          return this._poseMatrix ? (this._poseMatrix.vy(FF), this) : (this._poseMatrix = FF.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = GF.e.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const cF = this._cache;
          return this._billboardMode === cF.billboardMode && this._billboardMode === FF.BILLBOARDMODE_NONE && (!cF.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const FF = this._cache;
          FF.localMatrixUpdated = !1, FF.billboardMode = -1, FF.infiniteDistance = !1, FF.useBillboardPosition = !1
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
        setPreTransformMatrix(FF) {
          return this.setPivotMatrix(FF, !1)
        }
        setPivotMatrix(FF) {
          let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.vy(FF), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = cF, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = GF.e.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            cF = arguments.length > 1 ? arguments[1] : void 0,
            IF = arguments.length > 2 ? arguments[2] : void 0;
          const KF = this.clone("Clone of " + (this.name || this.id), FF || this.parent, !0);
          KF && IF && IF(this, KF);
          for (const sF of this.getChildTransformNodes(!0)) sF.instantiateHierarchy(KF, cF, IF);
          return KF
        }
        mw() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return FF ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.RIF(0), this._rotationQuaternion = this._rotationQuaternion || GF.h.Identity(), FF.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = FF, this._absolutePosition.gIF(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get crF() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(FF) {
          if (!FF) return this;
          let cF, IF, KF;
          if (void 0 === FF.x) {
            if (arguments.length < 3) return this;
            cF = arguments[0], IF = arguments[1], KF = arguments[2]
          } else cF = FF.x, IF = FF.y, KF = FF.z;
          if (this.parent) {
            const FF = GF.l.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(FF), GF.o.TransformCoordinatesFromFloatsToRef(cF, IF, KF, FF, this.position)
          } else this.position.x = cF, this.position.y = IF, this.position.z = KF;
          return this._absolutePosition.vy(FF), this
        }
        setPositionWithLocalVector(FF) {
          return this.computeWorldMatrix(), this.position = GF.o.TransformNormal(FF, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const FF = GF.l.Matrix[0];
          return this._localMatrix.invertToRef(FF), GF.o.TransformNormal(this.position, FF)
        }
        locallyTranslate(FF) {
          return this.computeWorldMatrix(!0), this.position = GF.o.TransformCoordinates(FF, this._localMatrix), this
        }
        lookAt(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const uF = FF._LookAtVectorCache,
            iF = 0 === AF ? this.position : this.getAbsolutePosition();
          if (cF.subtractToRef(iF, uF), this.setDirection(uF, IF, KF, sF), 1 === AF && this.parent)
            if (this.rotationQuaternion) {
              const FF = GF.l.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(FF);
              const cF = GF.l.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(cF), cF.invert(), FF.multiplyToRef(cF, FF), this.rotationQuaternion.fromRotationMatrix(FF)
            } else {
              const FF = GF.l.Quaternion[0];
              GF.h.FromEulerVectorToRef(this.rotation, FF);
              const cF = GF.l.Matrix[0];
              FF.toRotationMatrix(cF);
              const IF = GF.l.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(IF), IF.invert(), cF.multiplyToRef(IF, cF), FF.fromRotationMatrix(cF), FF.toEulerAnglesToRef(this.rotation)
            } return this
        }
        ccF(FF) {
          const cF = GF.o.Zero();
          return this.getDirectionToRef(FF, cF), cF
        }
        getDirectionToRef(FF, cF) {
          return GF.o.TransformNormalToRef(FF, this.getWorldMatrix(), cF), this
        }
        setDirection(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const sF = -Math.atan2(FF.z, FF.x) + Math.PI / 2,
            AF = Math.sqrt(FF.x * FF.x + FF.z * FF.z),
            uF = -Math.atan2(FF.y, AF);
          return this.rotationQuaternion ? GF.h.RotationYawPitchRollToRef(sF + cF, uF + IF, KF, this.rotationQuaternion) : (this.rotation.x = uF + IF, this.rotation.y = sF + cF, this.rotation.z = KF), this
        }
        setPivotPoint(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.vN().getRenderId() && this.computeWorldMatrix(!0);
          const IF = this.getWorldMatrix();
          if (1 == cF) {
            const cF = GF.l.Matrix[0];
            IF.invertToRef(cF), FF = GF.o.TransformCoordinates(FF, cF)
          }
          return this.setPivotMatrix(GF.e.Translation(-FF.x, -FF.y, -FF.z), !0)
        }
        getPivotPoint() {
          const FF = GF.o.Zero();
          return this.getPivotPointToRef(FF), FF
        }
        getPivotPointToRef(FF) {
          return FF.x = -this._pivotMatrix.m[12], FF.y = -this._pivotMatrix.m[13], FF.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const FF = GF.o.Zero();
          return this.getAbsolutePivotPointToRef(FF), FF
        }
        getAbsolutePivotPointToRef(FF) {
          return this.getPivotPointToRef(FF), GF.o.TransformCoordinatesToRef(FF, this.getWorldMatrix(), FF), this
        }
        lsF(FF) {
          if (this._isDirty) return this;
          if (this._children)
            for (const cF of this._children) cF.lsF(FF);
          return super.lsF(FF)
        }
        setParent(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!cF && !this.parent) return this;
          const sF = GF.l.Quaternion[0],
            AF = GF.l.vY[0],
            uF = GF.l.vY[1],
            iF = GF.l.Matrix[1];
          GF.e.IdentityToRef(iF);
          const bF = GF.l.Matrix[0];
          this.computeWorldMatrix(!0);
          let oF = this.rotationQuaternion;
          return oF || (oF = FF._TmpRotation, GF.h.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, oF)), GF.e.ComposeToRef(this.HG, oF, this.position, bF), this.parent && bF.multiplyToRef(this.parent.computeWorldMatrix(!0), bF), cF && (cF.computeWorldMatrix(!0).invertToRef(iF), bF.multiplyToRef(iF, bF)), bF.decompose(uF, sF, AF, IF ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.vy(sF) : sF.toEulerAnglesToRef(this.rotation), this.HG.vy(uF), this.position.vy(AF), this.parent = cF, KF && this.setPivotMatrix(GF.e.Identity()), this
        }
        addChild(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return FF.setParent(this, cF), this
        }
        removeChild(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return FF.parent !== this || FF.setParent(null, cF), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(FF) {
          return this._nonUniformScaling !== FF && (this._nonUniformScaling = FF, !0)
        }
        attachToBone(FF, cF) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = cF, this.parent = FF, FF.getSkeleton().prepare(!0), FF.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = FF ? this._currentParentWhenAttachingToBone : null, this) : (FF && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(cF, IF, KF) {
          let sF;
          if (cF.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.RIF(0)), KF && 0 !== KF) {
            if (this.parent) {
              const FF = this.parent.getWorldMatrix(),
                KF = GF.l.Matrix[0];
              FF.invertToRef(KF), cF = GF.o.TransformNormal(cF, KF), FF.determinant() < 0 && (IF *= -1)
            }
            sF = GF.h.RotationAxisToRef(cF, IF, FF._RotationAxisCache), sF.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else sF = GF.h.RotationAxisToRef(cF, IF, FF._RotationAxisCache), this.rotationQuaternion.multiplyToRef(sF, this.rotationQuaternion);
          return this
        }
        rotateAround(FF, cF, IF) {
          cF.normalize(), this.rotationQuaternion || (this.rotationQuaternion = GF.h.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.RIF(0));
          const KF = GF.l.vY[0],
            sF = GF.l.vY[1],
            AF = GF.l.vY[2],
            uF = GF.l.Quaternion[0],
            iF = GF.l.Matrix[0],
            bF = GF.l.Matrix[1],
            oF = GF.l.Matrix[2],
            rF = GF.l.Matrix[3];
          return FF.subtractToRef(this.position, KF), GF.e.TranslationToRef(KF.x, KF.y, KF.z, iF), GF.e.TranslationToRef(-KF.x, -KF.y, -KF.z, bF), GF.e.RotationAxisToRef(cF, IF, oF), bF.multiplyToRef(oF, rF), rF.multiplyToRef(iF, rF), rF.decompose(sF, uF, AF), this.position.addInPlace(AF), uF.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(FF, cF, IF) {
          const KF = FF.scale(cF);
          if (IF && 0 !== IF) this.setAbsolutePosition(this.getAbsolutePosition().add(KF));
          else {
            const FF = this.getPositionExpressedInLocalSpace().add(KF);
            this.setPositionWithLocalVector(FF)
          }
          return this
        }
        addRotation(FF, cF, IF) {
          let KF;
          this.rotationQuaternion ? KF = this.rotationQuaternion : (KF = GF.l.Quaternion[1], GF.h.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, KF));
          const sF = GF.l.Quaternion[0];
          return GF.h.RotationYawPitchRollToRef(cF, FF, IF, sF), KF.multiplyInPlace(sF), this.rotationQuaternion || KF.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== FF.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let cF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const KF = this.vN().getRenderId();
          if (!this._isDirty && !cF && (this._currentRenderId === KF || this.isSynchronized())) return this._currentRenderId = KF, this._worldMatrix;
          IF = IF || this.vN().activeCamera, this._updateCache();
          const sF = this._cache;
          sF.pivotMatrixUpdated = !1, sF.billboardMode = this.billboardMode, sF.infiniteDistance = this.infiniteDistance, sF.parent = this._parentNode, this._currentRenderId = KF, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const AF = this._getEffectiveParent(),
            uF = FF._TmpScaling;
          let iF, bF = this._position;
          if (this._infiniteDistance && !this.parent && IF) {
            const cF = IF.getWorldMatrix().m;
            bF = FF._TmpTranslation, bF.gIF(this._position.x + cF[12], this._position.y + cF[13], this._position.z + cF[14])
          }
          if (uF.gIF(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, iF = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(GF.h.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.gIF(0, 0, 0))
            }
          } else iF = FF._TmpRotation, GF.h.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, iF);
          if (this._usePivotMatrix) {
            const FF = GF.l.Matrix[1];
            GF.e.ScalingToRef(uF.x, uF.y, uF.z, FF);
            const cF = GF.l.Matrix[0];
            iF.toRotationMatrix(cF), this._pivotMatrix.multiplyToRef(FF, GF.l.Matrix[4]), GF.l.Matrix[4].multiplyToRef(cF, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(bF.x, bF.y, bF.z)
          } else GF.e.ComposeToRef(uF, iF, bF, this._localMatrix);
          if (AF && AF.getWorldMatrix) {
            if (cF && AF.computeWorldMatrix(cF), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const FF = this.parent;
                FF.getSkeleton().prepare(), FF.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), GF.l.Matrix[7])
              } else GF.l.Matrix[7].vy(AF.getWorldMatrix());
              const cF = GF.l.vY[5],
                IF = GF.l.vY[6],
                KF = GF.l.Quaternion[0];
              GF.l.Matrix[7].decompose(IF, KF, cF), GF.e.ScalingToRef(IF.x, IF.y, IF.z, GF.l.Matrix[7]), GF.l.Matrix[7].setTranslation(cF), FF.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(KF, cF), this._localMatrix.setTranslation(cF)), this._localMatrix.multiplyToRef(GF.l.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const FF = this.parent;
              FF.getSkeleton().prepare(), this._localMatrix.multiplyToRef(FF.getFinalMatrix(), GF.l.Matrix[6]), GF.l.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(AF.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.vy(this._localMatrix);
          if (IF && this.billboardMode)
            if (sF.useBillboardPosition) {
              const cF = GF.l.vY[0];
              this._worldMatrix.getTranslationToRef(cF);
              const KF = IF.globalPosition;
              this._worldMatrix.invertToRef(GF.l.Matrix[1]);
              const sF = GF.l.vY[1];
              GF.o.TransformCoordinatesToRef(KF, GF.l.Matrix[1], sF), sF.normalize();
              const AF = -Math.atan2(sF.z, sF.x) + Math.PI / 2,
                uF = Math.sqrt(sF.x * sF.x + sF.z * sF.z),
                iF = -Math.atan2(sF.y, uF);
              if (GF.h.RotationYawPitchRollToRef(AF, iF, 0, GF.l.Quaternion[0]), (this.billboardMode & FF.BILLBOARDMODE_ALL) !== FF.BILLBOARDMODE_ALL) {
                const cF = GF.l.vY[1];
                GF.l.Quaternion[0].toEulerAnglesToRef(cF), (this.billboardMode & FF.BILLBOARDMODE_X) !== FF.BILLBOARDMODE_X && (cF.x = 0), (this.billboardMode & FF.BILLBOARDMODE_Y) !== FF.BILLBOARDMODE_Y && (cF.y = 0), (this.billboardMode & FF.BILLBOARDMODE_Z) !== FF.BILLBOARDMODE_Z && (cF.z = 0), GF.e.RotationYawPitchRollToRef(cF.y, cF.x, cF.z, GF.l.Matrix[0])
              } else GF.e.FromQuaternionToRef(GF.l.Quaternion[0], GF.l.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(GF.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(GF.l.vY[0])
            } else {
              const cF = GF.l.vY[0];
              this._worldMatrix.getTranslationToRef(cF), GF.l.Matrix[1].vy(IF.getViewMatrix());
              const KF = this.vN().useRightHandedSystem;
              if (KF && GF.l.Matrix[1].multiplyToRef(FF._TmpRHRestore, GF.l.Matrix[1]), GF.l.Matrix[1].setTranslationFromFloats(0, 0, 0), GF.l.Matrix[1].invertToRef(GF.l.Matrix[0]), (this.billboardMode & FF.BILLBOARDMODE_ALL) !== FF.BILLBOARDMODE_ALL) {
                GF.l.Matrix[0].decompose(void 0, GF.l.Quaternion[0], void 0);
                const cF = GF.l.vY[1];
                GF.l.Quaternion[0].toEulerAnglesToRef(cF), (this.billboardMode & FF.BILLBOARDMODE_X) !== FF.BILLBOARDMODE_X && (cF.x = 0), (this.billboardMode & FF.BILLBOARDMODE_Y) !== FF.BILLBOARDMODE_Y && (cF.y = 0), (this.billboardMode & FF.BILLBOARDMODE_Z) !== FF.BILLBOARDMODE_Z && (cF.z = 0), KF && (cF.y += Math.PI), GF.e.RotationYawPitchRollToRef(cF.y, cF.x, cF.z, GF.l.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(GF.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(GF.l.vY[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : AF && AF._nonUniformScaling ? this._updateNonUniformScalingState(AF._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.gIF(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = GF.e.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), FF) {
            const FF = this.getChildren();
            for (let cF = 0; cF < FF.length; ++cF) {
              const IF = FF[cF];
              if (IF) {
                IF.computeWorldMatrix();
                const FF = GF.l.Matrix[0];
                IF._localMatrix.multiplyToRef(this._localMatrix, FF);
                const cF = GF.l.Quaternion[0];
                FF.decompose(IF.HG, cF, IF.position), IF.rotationQuaternion ? IF.rotationQuaternion.vy(cF) : cF.toEulerAnglesToRef(IF.rotation)
              }
            }
          }
          this.HG.gIF(1, 1, 1), this.position.gIF(0, 0, 0), this.rotation.gIF(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = GF.h.Identity()), this._worldMatrix = GF.e.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(FF) {
          return this.onAfterWorldMatrixUpdateObservable.add(FF), this
        }
        unregisterAfterWorldMatrixUpdate(FF) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(FF), this
        }
        getPositionInCameraSpace() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return FF || (FF = this.vN().activeCamera), GF.o.TransformCoordinates(this.getAbsolutePosition(), FF.getViewMatrix())
        }
        getDistanceToCamera() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return FF || (FF = this.vN().activeCamera), this.getAbsolutePosition().subtract(FF.globalPosition).length()
        }
        clone(cF, IF, KF) {
          const sF = oF.b.Clone((() => new FF(cF, this.vN())), this);
          if (sF.name = cF, sF.id = cF, IF && (sF.parent = IF), !KF) {
            const FF = this.getDescendants(!0);
            for (let IF = 0; IF < FF.length; IF++) {
              const KF = FF[IF];
              KF.clone && KF.clone(cF + "." + KF.name, sF)
            }
          }
          return sF
        }
        serialize(FF) {
          const cF = oF.b.Serialize(this, FF);
          return cF.type = this.getClassName(), cF.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(cF), cF.localMatrix = this.getPivotMatrix().fuF(), cF.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (cF.mw = !0), oF.b.AppendSerializedAnimations(this, cF), cF.xB = this.serializeAnimationRanges(), cF
        }
        getChildTransformNodes(cF, IF) {
          const KF = [];
          return this._getDescendants(KF, cF, (cF => (!IF || IF(cF)) && cF instanceof FF)), KF
        }
        dispose(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.vN().stopAnimation(this), this.vN().removeTransformNode(this), this._parentContainer) {
            const FF = this._parentContainer.transformNodes.indexOf(this);
            FF > -1 && this._parentContainer.transformNodes.splice(FF, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), FF) {
            const FF = this.getChildTransformNodes(!0);
            for (const cF of FF) cF.parent = null, cF.computeWorldMatrix(!0)
          }
          super.dispose(FF, cF)
        }
        normalizeToUnitCube() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            IF = arguments.length > 2 ? arguments[2] : void 0,
            KF = null,
            sF = null;
          cF && (this.rotationQuaternion ? (sF = this.rotationQuaternion.clone(), this.rotationQuaternion.gIF(0, 0, 0, 1)) : this.rotation && (KF = this.rotation.clone(), this.rotation.gIF(0, 0, 0)));
          const AF = this.getHierarchyBoundingVectors(FF, IF),
            uF = AF.max.subtract(AF.min),
            iF = Math.max(uF.x, uF.y, uF.z);
          if (0 === iF) return this;
          const bF = 1 / iF;
          return this.HG.scaleInPlace(bF), cF && (this.rotationQuaternion && sF ? this.rotationQuaternion.vy(sF) : this.rotation && KF && this.rotation.vy(KF)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(BF[Symbol.metadata] ?? null) : void 0;
        cF = [(0, bF.I)("position")], IF = [(0, bF.I)("rotation")], KF = [(0, bF.x)("rotationQuaternion")], sF = [(0, bF.I)("HG")], AF = [(0, bF.K)("billboardMode")], uF = [(0, bF.K)()], QF = [(0, bF.K)("infiniteDistance")], YF = [(0, bF.K)()], zF = [(0, bF.K)()], (0, iF.f)(null, null, cF, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: FF => "_position" in FF,
            get: FF => FF._position,
            set: (FF, cF) => {
              FF._position = cF
            }
          },
          metadata: oF
        }, JF, SF), (0, iF.f)(null, null, IF, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: FF => "_rotation" in FF,
            get: FF => FF._rotation,
            set: (FF, cF) => {
              FF._rotation = cF
            }
          },
          metadata: oF
        }, VF, tF), (0, iF.f)(null, null, KF, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: FF => "_rotationQuaternion" in FF,
            get: FF => FF._rotationQuaternion,
            set: (FF, cF) => {
              FF._rotationQuaternion = cF
            }
          },
          metadata: oF
        }, RF, pF), (0, iF.f)(null, null, sF, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: FF => "_scaling" in FF,
            get: FF => FF._scaling,
            set: (FF, cF) => {
              FF._scaling = cF
            }
          },
          metadata: oF
        }, fF, MF), (0, iF.f)(null, null, AF, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "_billboardMode" in FF,
            get: FF => FF._billboardMode,
            set: (FF, cF) => {
              FF._billboardMode = cF
            }
          },
          metadata: oF
        }, eF, DF), (0, iF.f)(null, null, uF, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: FF => "scalingDeterminant" in FF,
            get: FF => FF.scalingDeterminant,
            set: (FF, cF) => {
              FF.scalingDeterminant = cF
            }
          },
          metadata: oF
        }, LF, CF), (0, iF.f)(null, null, QF, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: FF => "_infiniteDistance" in FF,
            get: FF => FF._infiniteDistance,
            set: (FF, cF) => {
              FF._infiniteDistance = cF
            }
          },
          metadata: oF
        }, xF, aF), (0, iF.f)(null, null, YF, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: FF => "ignoreNonUniformScaling" in FF,
            get: FF => FF.ignoreNonUniformScaling,
            set: (FF, cF) => {
              FF.ignoreNonUniformScaling = cF
            }
          },
          metadata: oF
        }, qF, PF), (0, iF.f)(null, null, zF, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: FF => "reIntegrateRotationIntoRotationQuaternion" in FF,
            get: FF => FF.reIntegrateRotationIntoRotationQuaternion,
            set: (FF, cF) => {
              FF.reIntegrateRotationIntoRotationQuaternion = cF
            }
          },
          metadata: oF
        }, TF, dF), oF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: oF
        })
      })(), FF.BILLBOARDMODE_NONE = 0, FF.BILLBOARDMODE_X = 1, FF.BILLBOARDMODE_Y = 2, FF.BILLBOARDMODE_Z = 4, FF.BILLBOARDMODE_ALL = 7, FF.BILLBOARDMODE_USE_POSITION = 128, FF.BillboardUseParentOrientation = !1, FF._TmpRotation = GF.h.Zero(), FF._TmpScaling = GF.o.Zero(), FF._TmpTranslation = GF.o.Zero(), FF._TmpRHRestore = GF.e.Scaling(1, 1, -1), FF._LookAtVectorCache = new GF.o(0, 0, 0), FF._RotationAxisCache = new GF.h, FF
    })();

    function BF(FF, cF, IF) {
      const KF = oF.b.Parse((() => new zF(FF.name, cF)), FF, cF, IF);
      if (FF.localMatrix ? KF.setPreTransformMatrix(GF.e.FromArray(FF.localMatrix)) : FF.pivotMatrix && KF.setPivotMatrix(GF.e.FromArray(FF.pivotMatrix)), KF.pR(FF.isEnabled), KF._waitingParsedUniqueId = FF.uniqueId, void 0 !== FF.parentId && (KF._waitingParentId = FF.parentId), void 0 !== FF.parentInstanceIndex && (KF._waitingParentInstanceIndex = FF.parentInstanceIndex), FF.mw && (KF._waitingFreezeWorldMatrix = FF.mw), FF.animations) {
        for (let cF = 0; cF < FF.animations.length; cF++) {
          const IF = FF.animations[cF],
            sF = (0, QF.e)("BABYLON.Animation");
          sF && KF.animations.push(sF.Parse(IF))
        }
        kF.c.ParseAnimationRanges(KF, FF, cF)
      }
      return FF.autoAnimate && cF.beginAnimation(KF, FF.autoAnimateFrom, FF.autoAnimateTo, FF.autoAnimateLoop, FF.autoAnimateSpeed || 1), KF
    }
    let JF = !1;

    function SF() {
      JF || (JF = !0, zF.Parse = BF)
    }(KF = zF.prototype).P_ ?? (KF.P_ = (0, YF.h)("TransformNode", "P_")), (sF = zF.prototype).applyImpulse ?? (sF.applyImpulse = (0, YF.h)("TransformNode", "applyImpulse")), (AF = zF.prototype).applyAngularImpulse ?? (AF.applyAngularImpulse = (0, YF.h)("TransformNode", "applyAngularImpulse")), (uF = zF.prototype).applyTorque ?? (uF.applyTorque = (0, YF.h)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(zF.prototype, "physicsBody") || Object.defineProperty(zF.prototype, "physicsBody", (0, YF.e)("TransformNode", "physicsBody"))
  },
  43872: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      try {
        const KF = FF.next();
        KF.done ? cF(KF) : KF.value ? KF.value.then((() => {
          KF.value = void 0, cF(KF)
        }), IF) : cF(KF)
      } catch (KF) {
        IF(KF)
      }
    }

    function sF() {
      let FF, cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (IF, sF, AF) => {
        const uF = performance.now();
        void 0 === FF || uF - FF > cF ? (FF = uF, setTimeout((() => {
          KF(IF, sF, AF)
        }), 0)) : KF(IF, sF, AF)
      }
    }

    function AF(FF, cF, IF, KF, sF) {
      const AF = () => {
        let uF;
        const iF = FF => {
          FF.done ? IF(FF.value) : void 0 === uF ? uF = !0 : AF()
        };
        do {
          uF = void 0, sF && sF.aborted ? KF(new Error("Aborted")) : cF(FF, iF, KF), void 0 === uF && (uF = !1)
        } while (uF)
      };
      AF()
    }

    function uF(FF, cF) {
      let IF;
      return AF(FF, KF, (FF => IF = FF), (FF => {
        throw FF
      }), cF), IF
    }
    async function iF(FF, cF, IF) {
      return await new Promise(((KF, sF) => {
        AF(FF, cF, KF, sF, IF)
      }))
    }

    function bF(FF, cF) {
      return function() {
        return uF(FF(...arguments), cF)
      }
    }
    IF.d(cF, {
      e: () => sF,
      h: () => bF,
      k: () => iF,
      l: () => uF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);