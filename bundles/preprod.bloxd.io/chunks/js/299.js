export const id = 299;
export const ids = [299];
export const modules = {
  43012: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => ZF,
      f: () => RF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(42920),
      WF = pF(39429),
      tF = pF(39410),
      KF = pF(43015),
      zF = pF(41093),
      CF = pF(39443),
      qF = pF(42697),
      gF = pF(40411),
      iF = pF(40065),
      lF = pF(42775),
      sF = pF(42835);
    let ZF = (() => {
      var FF;
      let jF, pF, CF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF, MF, TF, LF = KF.d,
        xF = [],
        fF = [],
        aF = [],
        VF = [],
        EF = [],
        dF = [],
        nF = [],
        BF = [],
        AF = [],
        UF = [],
        eF = [],
        GF = [],
        SF = [],
        wF = [],
        cF = [],
        uF = [],
        rF = [],
        kF = [],
        PF = [],
        NF = [],
        Fj = [],
        jj = [],
        pj = [],
        Hj = [],
        oj = [];
      return FF = class extends LF {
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
          let jF, pF;
          if (this.mode === FF.PERSPECTIVE_CAMERA) this.fovMode === FF.FOVMODE_VERTICAL_FIXED ? (pF = 2 * this.minZ * Math.tan(this.fov / 2), jF = this.Gl().getAspectRatio(this) * pF) : (jF = 2 * this.minZ * Math.tan(this.fov / 2), pF = jF / this.Gl().getAspectRatio(this));
          else {
            const FF = this.Gl().getRenderWidth() / 2,
              HF = this.Gl().getRenderHeight() / 2;
            jF = (this.orthoRight ?? FF) - (this.orthoLeft ?? -FF), pF = (this.orthoTop ?? HF) - (this.orthoBottom ?? -HF)
          }
          return jF * pF
        }
        set orthoLeft(FF) {
          this._orthoLeft = FF;
          for (const jF of this._rigCameras) jF.orthoLeft = FF
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(FF) {
          this._orthoRight = FF;
          for (const jF of this._rigCameras) jF.orthoRight = FF
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(FF) {
          this._orthoBottom = FF;
          for (const jF of this._rigCameras) jF.orthoBottom = FF
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(FF) {
          this._orthoTop = FF;
          for (const jF of this._rigCameras) jF.orthoTop = FF
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(jF / (2 * FF))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(FF) {
          this._baseInertia = FF
        }
        set mode(FF) {
          this._mode = FF;
          for (const jF of this._rigCameras) jF.mode = FF
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(jF, pF, oF) {
          let KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, lF.d)(), super(jF, oF, !1), this.inputs = (0, HF.k)(this, xF), this._position = (0, HF.k)(this, fF, tF.q.Zero()), this._upVector = ((0, HF.k)(this, aF), (0, HF.k)(this, VF, tF.q.Up())), this.oblique = ((0, HF.k)(this, EF), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, HF.k)(this, dF, .8), this.projectionPlaneTilt = ((0, HF.k)(this, nF), (0, HF.k)(this, BF, 0)), this.minZ = ((0, HF.k)(this, AF), (0, HF.k)(this, UF, 1)), this.maxZ = ((0, HF.k)(this, eF), (0, HF.k)(this, GF, 1e4)), this._baseInertia = ((0, HF.k)(this, SF), .9), this._mode = FF.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new gF.b(0, 0, 1, 1), this.layerMask = (0, HF.k)(this, wF, 268435455), this.fovMode = ((0, HF.k)(this, cF), (0, HF.k)(this, uF, FF.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, HF.k)(this, rF), (0, HF.k)(this, kF, FF.RIG_MODE_NONE)), this.interaxialDistance = ((0, HF.k)(this, PF), (0, HF.k)(this, NF, void 0)), this.isStereoscopicSideBySide = ((0, HF.k)(this, Fj), (0, HF.k)(this, jj, void 0)), this.ignoreCameraMaxZ = ((0, HF.k)(this, pj), (0, HF.k)(this, Hj, !1)), this.customRenderTargets = ((0, HF.k)(this, oj), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new WF.d, this.onProjectionMatrixChangedObservable = new WF.d, this.onAfterCheckInputsObservable = new WF.d, this.onRestoreStateObservable = new WF.d, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new tF.e, this._postProcesses = new Array, this._activeMeshes = new vF.e(256), this._globalPosition = tF.q.Zero(), this._computedViewMatrix = tF.e.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = tF.e.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = tF.f.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.TE().defaultCameraLayerMask, this.TE().addCamera(this), KF && !this.TE().activeCamera && (this.TE().activeCamera = this), this.position = pF, this.renderPassId = this.TE().Gl().createRenderPassId(`Camera ${jF}`)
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
          return "gy"
        }
        toString(FF) {
          let jF = "Name: " + this.name;
          if (jF += ", type: " + this.getClassName(), this.animations)
            for (let pF = 0; pF < this.animations.length; pF++) jF += ", animation[0]: " + this.animations[pF].toString(FF);
          return jF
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
            for (const jF of this._postProcesses)
              if (jF && !jF.isReady()) return !1;
          return super.isReady(FF)
        }
        _initCache() {
          super._initCache(), this._cache.position = new tF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new tF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(FF) {
          FF || super._updateCache(), this._cache.position.wT(this.position), this._cache.upVector.wT(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const jF = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let pF = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === jF;
          if (!pF) return !1;
          const HF = this.Gl();
          return this.mode === FF.PERSPECTIVE_CAMERA ? pF = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === HF.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (pF = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === HF.getRenderWidth() && this._cache.renderHeight === HF.getRenderHeight(), this.oblique && (pF = pF && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), pF
        }
        attachControl(FF, jF) {}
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
          for (let jF = 0, pF = this._rigCameras.length; jF < pF; jF++) {
            const FF = this._rigCameras[jF],
              pF = FF._rigPostProcess;
            if (pF) {
              "pass" === pF.getEffectName() && (FF.isIntermediate = 0 === this._postProcesses.length), FF._postProcesses = this._postProcesses.slice(0).concat(pF), pF.markTextureDirty()
            } else FF._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !FF.isReusable() && this._postProcesses.indexOf(FF) > -1 ? (zF.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == jF || jF < 0 ? this._postProcesses.push(FF) : null === this._postProcesses[jF] ? this._postProcesses[jF] = FF : this._postProcesses.splice(jF, 0, FF), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.AHF(), this._postProcesses.indexOf(FF))
        }
        detachPostProcess(FF) {
          const jF = this._postProcesses.indexOf(FF); - 1 !== jF && (this._postProcesses[jF] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.AHF(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return tF.e.Identity()
        }
        getViewMatrix(FF) {
          return !FF && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.TE().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(FF) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== FF && (this._projectionMatrix = FF)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(jF) {
          if (this._doNotComputeProjectionMatrix || !jF && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const pF = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = pF, this._refreshFrustumPlanes = !0;
          const HF = this.Gl(),
            oF = this.TE(),
            vF = HF.yvF;
          if (this.mode === FF.PERSPECTIVE_CAMERA) {
            let jF;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = HF.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), jF = oF.useRightHandedSystem ? tF.e.PerspectiveFovRHToRef : tF.e.PerspectiveFovLHToRef, jF(this.fov, HF.getAspectRatio(this), vF ? pF : this.minZ, vF ? this.minZ : pF, this._projectionMatrix, this.fovMode === FF.FOVMODE_VERTICAL_FIXED, HF.isNDCHalfZRange, this.projectionPlaneTilt, vF)
          } else {
            const FF = HF.getRenderWidth() / 2,
              jF = HF.getRenderHeight() / 2;
            oF.useRightHandedSystem ? this.oblique ? tF.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -FF, this.orthoRight ?? FF, this.orthoBottom ?? -jF, this.orthoTop ?? jF, vF ? pF : this.minZ, vF ? this.minZ : pF, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, HF.isNDCHalfZRange) : tF.e.OrthoOffCenterRHToRef(this.orthoLeft ?? -FF, this.orthoRight ?? FF, this.orthoBottom ?? -jF, this.orthoTop ?? jF, vF ? pF : this.minZ, vF ? this.minZ : pF, this._projectionMatrix, HF.isNDCHalfZRange) : this.oblique ? tF.e.ObliqueOffCenterLHToRef(this.orthoLeft ?? -FF, this.orthoRight ?? FF, this.orthoBottom ?? -jF, this.orthoTop ?? jF, vF ? pF : this.minZ, vF ? this.minZ : pF, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, HF.isNDCHalfZRange) : tF.e.OrthoOffCenterLHToRef(this.orthoLeft ?? -FF, this.orthoRight ?? FF, this.orthoBottom ?? -jF, this.orthoTop ?? jF, vF ? pF : this.minZ, vF ? this.minZ : pF, this._projectionMatrix, HF.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = HF.getRenderWidth(), this._cache.renderHeight = HF.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(FF) {
          return (this.radius || (this.target ? tF.q.Distance(this.position, this.target) : this.position.length())) + FF
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? iF.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = iF.e.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), jF && this.rigCameras.length > 0) {
            let jF = !1;
            for (const pF of this.rigCameras) pF._updateFrustumPlanes(), jF = jF || FF.isInFrustum(pF._frustumPlanes);
            return jF
          }
          return FF.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(FF) {
          return this._updateFrustumPlanes(), FF.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, qF.l)("Ray")
        }
        getForwardRayToRef(FF) {
          throw (0, qF.l)("Ray")
        }
        dispose(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.TE().stopAnimation(this), this.TE().removeCamera(this); this._rigCameras.length > 0;) {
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
              const jF = this._postProcesses[FF];
              jF && jF.dispose(this)
            }
          }
          let HF = this.customRenderTargets.length;
          for (; --HF >= 0;) this.customRenderTargets[HF].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.TE().Gl().releaseRenderPassId(this.renderPassId), super.dispose(jF, pF)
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
        setCameraRigMode(jF, pF) {
          if (this.cameraRigMode !== jF) {
            for (; this._rigCameras.length > 0;) {
              const FF = this._rigCameras.pop();
              FF && FF.dispose()
            }
            if (this.cameraRigMode = jF, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = pF.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== FF.RIG_MODE_NONE) {
              const FF = this.createRigCamera(this.name + "_L", 0);
              FF && (FF._isLeftCamera = !0);
              const jF = this.createRigCamera(this.name + "_R", 1);
              jF && (jF._isRightCamera = !0), FF && jF && (this._rigCameras.push(FF), this._rigCameras.push(jF))
            }
            this._setRigMode(pF), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(FF) {}
        _getVRProjectionMatrix() {
          return tF.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.Gl().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(FF, jF) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[FF] = jF, "interaxialDistance" === FF && (this._cameraRigParams.stereoHalfAngle = jF / .0637 * (Math.PI / 180))
        }
        createRigCamera(FF, jF) {
          return null
        }
        _updateRigCameras() {
          for (let FF = 0; FF < this._rigCameras.length; FF++) this._rigCameras[FF].minZ = this.minZ, this._rigCameras[FF].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[FF].fov = this.fov, this._rigCameras[FF].upVector.wT(this.upVector);
          this.cameraRigMode === FF.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const FF = sF.b.Serialize(this);
          return FF.uniqueId = this.uniqueId, FF.type = this.getClassName(), this.parent && this.parent._serializeAsParent(FF), this.inputs && this.inputs.serialize(FF), sF.b.AppendSerializedAnimations(this, FF), FF.TZ = this.serializeAnimationRanges(), FF.isEnabled = this.isEnabled(), FF
        }
        clone(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const HF = sF.b.Clone(FF.GetConstructorFromName(this.getClassName(), jF, this.TE(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return HF.name = jF, HF.parent = pF, this.onClonedObservable.notifyObservers(HF), HF
        }
        jFF(FF) {
          const jF = tF.q.Zero();
          return this.getDirectionToRef(FF, jF), jF
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(FF, jF) {
          tF.q.TransformNormalToRef(FF, this.getWorldMatrix(), jF)
        }
        static GetConstructorFromName(jF, pF, HF) {
          let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            vF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const WF = KF.d.Construct(jF, pF, HF, {
            interaxial_distance: oF,
            isStereoscopicSideBySide: vF
          });
          return WF || (() => FF._CreateDefaultParsedCamera(pF, HF))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let FF = this.TE().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (FF *= -1), FF
        }
      }, (() => {
        const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(LF[Symbol.metadata] ?? null) : void 0;
        jF = [(0, oF.F)("position")], pF = [(0, oF.F)("upVector")], CF = [(0, oF.I)()], ZF = [(0, oF.I)()], yF = [(0, oF.I)()], JF = [(0, oF.I)()], RF = [(0, oF.I)()], DF = [(0, oF.I)()], hF = [(0, oF.I)()], bF = [(0, oF.I)()], OF = [(0, oF.I)()], YF = [(0, oF.I)()], XF = [(0, oF.I)()], QF = [(0, oF.I)()], mF = [(0, oF.I)()], IF = [(0, oF.I)()], MF = [(0, oF.I)()], TF = [(0, oF.I)()], (0, HF.i)(FF, null, CF, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: FF => "orthoLeft" in FF,
            get: FF => FF.orthoLeft
          },
          metadata: vF
        }, null, xF), (0, HF.i)(FF, null, ZF, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: FF => "orthoRight" in FF,
            get: FF => FF.orthoRight
          },
          metadata: vF
        }, null, xF), (0, HF.i)(FF, null, yF, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: FF => "orthoBottom" in FF,
            get: FF => FF.orthoBottom
          },
          metadata: vF
        }, null, xF), (0, HF.i)(FF, null, JF, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: FF => "orthoTop" in FF,
            get: FF => FF.orthoTop
          },
          metadata: vF
        }, null, xF), (0, HF.i)(FF, null, OF, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: FF => "inertia" in FF,
            get: FF => FF.inertia
          },
          metadata: vF
        }, null, xF), (0, HF.i)(FF, null, YF, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: FF => "mode" in FF,
            get: FF => FF.mode
          },
          metadata: vF
        }, null, xF), (0, HF.i)(null, null, jF, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: FF => "_position" in FF,
            get: FF => FF._position,
            set: (FF, jF) => {
              FF._position = jF
            }
          },
          metadata: vF
        }, fF, aF), (0, HF.i)(null, null, pF, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: FF => "_upVector" in FF,
            get: FF => FF._upVector,
            set: (FF, jF) => {
              FF._upVector = jF
            }
          },
          metadata: vF
        }, VF, EF), (0, HF.i)(null, null, RF, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: FF => "fov" in FF,
            get: FF => FF.fov,
            set: (FF, jF) => {
              FF.fov = jF
            }
          },
          metadata: vF
        }, dF, nF), (0, HF.i)(null, null, DF, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: FF => "projectionPlaneTilt" in FF,
            get: FF => FF.projectionPlaneTilt,
            set: (FF, jF) => {
              FF.projectionPlaneTilt = jF
            }
          },
          metadata: vF
        }, BF, AF), (0, HF.i)(null, null, hF, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "minZ" in FF,
            get: FF => FF.minZ,
            set: (FF, jF) => {
              FF.minZ = jF
            }
          },
          metadata: vF
        }, UF, eF), (0, HF.i)(null, null, bF, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "maxZ" in FF,
            get: FF => FF.maxZ,
            set: (FF, jF) => {
              FF.maxZ = jF
            }
          },
          metadata: vF
        }, GF, SF), (0, HF.i)(null, null, XF, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: FF => "layerMask" in FF,
            get: FF => FF.layerMask,
            set: (FF, jF) => {
              FF.layerMask = jF
            }
          },
          metadata: vF
        }, wF, cF), (0, HF.i)(null, null, QF, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "fovMode" in FF,
            get: FF => FF.fovMode,
            set: (FF, jF) => {
              FF.fovMode = jF
            }
          },
          metadata: vF
        }, uF, rF), (0, HF.i)(null, null, mF, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "cameraRigMode" in FF,
            get: FF => FF.cameraRigMode,
            set: (FF, jF) => {
              FF.cameraRigMode = jF
            }
          },
          metadata: vF
        }, kF, PF), (0, HF.i)(null, null, IF, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: FF => "interaxialDistance" in FF,
            get: FF => FF.interaxialDistance,
            set: (FF, jF) => {
              FF.interaxialDistance = jF
            }
          },
          metadata: vF
        }, NF, Fj), (0, HF.i)(null, null, MF, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: FF => "isStereoscopicSideBySide" in FF,
            get: FF => FF.isStereoscopicSideBySide,
            set: (FF, jF) => {
              FF.isStereoscopicSideBySide = jF
            }
          },
          metadata: vF
        }, jj, pj), (0, HF.i)(null, null, TF, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: FF => "ignoreCameraMaxZ" in FF,
            get: FF => FF.ignoreCameraMaxZ,
            set: (FF, jF) => {
              FF.ignoreCameraMaxZ = jF
            }
          },
          metadata: vF
        }, Hj, oj), vF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vF
        })
      })(), FF._CreateDefaultParsedCamera = (FF, jF) => {
        throw (0, qF.l)("UniversalCamera")
      }, FF.PERSPECTIVE_CAMERA = 0, FF.ORTHOGRAPHIC_CAMERA = 1, FF.FOVMODE_VERTICAL_FIXED = 0, FF.FOVMODE_HORIZONTAL_FIXED = 1, FF.RIG_MODE_NONE = 0, FF.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, FF.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, FF.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, FF.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, FF.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, FF.RIG_MODE_VR = 20, FF.RIG_MODE_CUSTOM = 22, FF.ForceAttachControlToAlwaysPreventDefault = !1, FF
    })();

    function yF(FF, jF) {
      const pF = FF.type,
        HF = ZF.GetConstructorFromName(pF, FF.name, jF, FF.interaxial_distance, FF.isStereoscopicSideBySide),
        oF = sF.b.Parse(HF, FF, jF);
      if (void 0 !== FF.parentId && (oF._waitingParentId = FF.parentId), void 0 !== FF.parentInstanceIndex && (oF._waitingParentInstanceIndex = FF.parentInstanceIndex), oF.inputs && (oF.inputs.parse(FF), oF._setupInputs()), FF.upVector && (oF.upVector = tF.q.FromArray(FF.upVector)), oF.setPosition && (oF.position.FpF(0, 0, 0), oF.setPosition(tF.q.FromArray(FF.position))), FF.target && oF.setTarget && oF.setTarget(tF.q.FromArray(FF.target)), FF.cameraRigMode) {
        const jF = FF.interaxial_distance ? {
          interaxialDistance: FF.interaxial_distance
        } : {};
        oF.setCameraRigMode(FF.cameraRigMode, jF)
      }
      if (FF.animations) {
        for (let jF = 0; jF < FF.animations.length; jF++) {
          const pF = FF.animations[jF],
            HF = (0, CF.c)("BABYLON.Animation");
          HF && oF.animations.push(HF.Parse(pF))
        }
        KF.d.ParseAnimationRanges(oF, FF, jF)
      }
      return FF.autoAnimate && jF.beginAnimation(oF, FF.autoAnimateFrom, FF.autoAnimateTo, FF.autoAnimateLoop, FF.autoAnimateSpeed || 1), void 0 !== FF.isEnabled && oF.gR(FF.isEnabled), oF
    }
    let JF = !1;

    function RF() {
      JF || (JF = !0, ZF.Parse = yF)
    }
  },
  43023: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    var HF = pF(39410);
    class oF {
      constructor(FF, jF, pF) {
        this._cameraPosition = jF, this._behavior = pF, this.activeInput = !1, this.speed = 1, this.J_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new HF.q, this.rotationAccumulatedPixels = new HF.q, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = HF.q.Zero(), this.rotationDeltaCurrentFrame = HF.q.Zero(), this._zoomVelocity = 0, this._panVelocity = new HF.q, this.referenceFrameRate = 60, this._rotationVelocity = new HF.q, this._prevFrameTimeMs = 0, this._scene = FF
      }
      computeCurrentFrameDeltas() {
        const FF = this._scene.Gl().getDeltaTime(),
          jF = this._getEffectiveDeltaMs(FF);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.OjF(0), this.rotationDeltaCurrentFrame.OjF(0), this.zoomDeltaCurrentFrame = 0, void(FF > 0 && (this._prevFrameTimeMs = FF));
        this.panDeltaCurrentFrame.OjF(0), this.rotationDeltaCurrentFrame.OjF(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.FpF(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * jF, this.panDeltaCurrentFrame), this._rotationVelocity.FpF(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.FpF(this._rotationVelocity.x * this.speed * this.rotationXSpeed * jF, this._rotationVelocity.y * this.speed * this.rotationYSpeed * jF, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.J_ * this._zoomSpeedMultiplier) * jF, FF > 0 && (this._prevFrameTimeMs = FF), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.OjF(0), this.rotationAccumulatedPixels.OjF(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.OjF(0), this.rotationAccumulatedPixels.OjF(0)
      }
      resetPanVelocity() {
        this._panVelocity.OjF(0), this.panAccumulatedPixels.OjF(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(FF) {
        const jF = this._scene.Gl().getDeltaTime(),
          pF = this._getEffectiveDeltaMs(jF),
          HF = 1e3 / this.referenceFrameRate;
        return Math.pow(FF, pF / HF)
      }
      getFrameIndependentInputScale(FF) {
        const jF = 1 - FF;
        if (jF <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(FF)) / jF
      }
      _getEffectiveDeltaMs(FF) {
        return FF > 0 ? FF : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(FF, jF, pF) {
        let HF = FF;
        const oF = this._scene.Gl().getDeltaTime(),
          vF = this._getEffectiveDeltaMs(oF);
        if (0 === vF) return HF;
        const WF = this.getFrameIndependentDecay(pF);
        if (HF *= WF, 0 !== jF || this.activeInput) {
          const FF = 1 - pF;
          HF += jF / vF * (FF > 0 ? (1 - WF) / FF : 1)
        } else Math.abs(HF) < 1e-6 && (HF = 0);
        return HF
      }
    }
  },
  43025: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF
    });
    class HF {
      constructor(FF, jF) {
        this.inputMap = [], this.handlers = FF, this._createDefaultEntries = jF, this.resetInputMap()
      }
      resolveInteraction(FF, jF) {
        for (const pF of this.inputMap)
          if (pF.source === FF && this._entryMatches(pF, jF)) return pF;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(FF, jF, pF) {
        const HF = this.inputMap;
        for (let oF = 0; oF < HF.length; oF++) {
          const vF = HF[oF];
          if (vF.source === FF && vF.interaction === jF && this._entryConditionsMatch(vF, pF)) return vF
        }
      }
      getEntries(FF, jF, pF) {
        const HF = [],
          oF = this.inputMap;
        for (let vF = 0; vF < oF.length; vF++) {
          const WF = oF[vF];
          WF.source === FF && WF.interaction === jF && this._entryConditionsMatch(WF, pF) && HF.push(WF)
        }
        return HF
      }
      addEntry(FF) {
        const jF = this._entrySpecificity(FF);
        let pF = this.inputMap.length;
        for (let HF = 0; HF < this.inputMap.length; HF++)
          if (this._entrySpecificity(this.inputMap[HF]) < jF) {
            pF = HF;
            break
          } this.inputMap.splice(pF, 0, FF)
      }
      setInteraction(FF, jF, pF) {
        const HF = this.resolveInteraction(FF, jF);
        return HF && this._entryCoversAllConditionsOf(HF, jF) ? (HF.interaction = pF, !0) : (this.addEntry({
          source: FF,
          ...jF ?? {},
          interaction: pF
        }), !0)
      }
      _entryCoversAllConditionsOf(FF, jF) {
        if (!jF) return !0;
        const pF = FF;
        for (const HF of Object.keys(jF)) {
          const FF = jF[HF];
          if (void 0 !== FF)
            if ("modifiers" === HF) {
              const jF = pF.modifiers ?? {};
              for (const pF of Object.keys(FF))
                if (void 0 !== FF[pF] && void 0 === jF[pF]) return !1
            } else if (void 0 === pF[HF]) return !1
        }
        return !0
      }
      setInteractions(FF, jF, pF) {
        let HF = 0;
        const oF = this.inputMap;
        for (let vF = 0; vF < oF.length; vF++) {
          const WF = oF[vF];
          WF.source === FF && this._entryMatches(WF, jF) && (WF.interaction = pF, HF++)
        }
        return HF
      }
      _entryMatches(FF, jF) {
        switch (FF.source) {
          case "pointer":
            return (void 0 === FF.button || FF.button === jF?.button) && this._matchModifiers(FF.modifiers, jF?.modifiers);
          case "wheel":
            return this._matchModifiers(FF.modifiers, jF?.modifiers);
          case "touch":
            return void 0 === FF.touchCount || FF.touchCount === jF?.touchCount;
          case "keyboard":
            return (void 0 === FF.key || (Array.isArray(FF.key) ? -1 !== FF.key.indexOf(jF?.key ?? -1) : FF.key === jF?.key)) && this._matchModifiers(FF.modifiers, jF?.modifiers)
        }
      }
      _entryConditionsMatch(FF, jF) {
        if (!jF) return !0;
        switch (FF.source) {
          case "pointer":
            return (!("button" in jF) || FF.button === jF.button) && (!("modifiers" in jF) || this._entryModifiersMatch(FF.modifiers, jF.modifiers));
          case "wheel":
            return !("modifiers" in jF) || this._entryModifiersMatch(FF.modifiers, jF.modifiers);
          case "touch":
            return !("touchCount" in jF) || FF.touchCount === jF.touchCount;
          case "keyboard":
            if ("key" in jF) {
              if (void 0 === FF.key) return void 0 === jF.key;
              if (void 0 === jF.key || (Array.isArray(FF.key) ? -1 === FF.key.indexOf(jF.key) : FF.key !== jF.key)) return !1
            }
            return !("modifiers" in jF) || this._entryModifiersMatch(FF.modifiers, jF.modifiers)
        }
      }
      _entrySpecificity(FF) {
        let jF = 0;
        return "button" in FF && void 0 !== FF.button && jF++, "key" in FF && void 0 !== FF.key && jF++, "touchCount" in FF && void 0 !== FF.touchCount && jF++, "modifiers" in FF && FF.modifiers && jF++, jF
      }
      _matchModifiers(FF, jF) {
        return !FF || (void 0 === FF.ctrl || FF.ctrl === (jF?.ctrl ?? !1)) && ((void 0 === FF.shift || FF.shift === (jF?.shift ?? !1)) && (void 0 === FF.alt || FF.alt === (jF?.alt ?? !1)))
      }
      _entryModifiersMatch(FF, jF) {
        if (!jF) return !FF;
        return void 0 !== jF.ctrl || void 0 !== jF.shift || void 0 !== jF.alt ? (void 0 === jF.ctrl || FF?.ctrl === jF.ctrl) && ((void 0 === jF.shift || FF?.shift === jF.shift) && (void 0 === jF.alt || FF?.alt === jF.alt)) : !FF || void 0 === FF.ctrl && void 0 === FF.shift && void 0 === FF.alt
      }
    }
  },
  43010: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => yF,
      h: () => sF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(43012),
      WF = pF(39410),
      tF = pF(39416),
      KF = pF(43017),
      zF = pF(43015),
      CF = pF(43023),
      qF = pF(43025);
    class gF extends CF.d {
      constructor(FF, jF, pF) {
        super(FF, jF, pF), this.input = new qF.c({
          translate: (FF, jF, pF) => {
            this.panAccumulatedPixels.x += FF, this.panAccumulatedPixels.y += jF, this.panAccumulatedPixels.z += pF
          },
          rotate: (FF, jF) => {
            this.rotationAccumulatedPixels.x += FF, this.rotationAccumulatedPixels.y += jF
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
    const iF = WF.e.Zero(),
      lF = WF.f.Identity();
    let sF = (() => {
        var FF;
        let jF, pF, zF, CF, qF = vF.e,
          sF = [],
          ZF = [],
          yF = [],
          JF = [],
          RF = [],
          DF = [],
          hF = [],
          bF = [];
        return FF = class extends qF {
          get inertia() {
            return this._targetInertia
          }
          set inertia(FF) {
            this._targetInertia = FF, this.movement && (this.movement.panInertia = FF, this.movement.rotationInertia = FF)
          }
          constructor(FF, jF, pF) {
            super(FF, jF, pF, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new WF.q(0, 0, 0), this.cameraRotation = new WF.o(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, HF.k)(this, sF, !1), this.rotation = ((0, HF.k)(this, ZF), (0, HF.k)(this, yF, void 0)), this.rotationQuaternion = (0, HF.k)(this, JF), this.speed = (0, HF.k)(this, RF, 2), this.noRotationConstraint = ((0, HF.k)(this, DF), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = tF.b, this._rotationEpsilon = tF.b, this.lockedTarget = (0, HF.k)(this, hF, null), this._currentTarget = ((0, HF.k)(this, bF), WF.q.Zero()), this._initialFocalDistance = 1, this._viewMatrix = WF.e.Zero(), this._cameraTransformMatrix = WF.e.Zero(), this._cameraRotationMatrix = WF.e.Zero(), this._transformedReferencePoint = WF.q.Zero(), this._deferredPositionUpdate = new WF.q, this._deferredRotationQuaternionUpdate = new WF.f, this._deferredRotationUpdate = new WF.q, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = WF.q.Forward(this.TE().useRightHandedSystem), this.rotation = new WF.q(0, this.TE().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new gF(this.TE(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(FF) {
            this.getWorldMatrix();
            const jF = WF.m.wl[0],
              pF = WF.m.wl[1];
            return pF.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(pF, jF), jF.scaleInPlace(FF), this.globalPosition.add(jF)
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
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.FpF(0, 0, 0), this.cameraRotation.FpF(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new WF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new WF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new WF.f(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(FF) {
            FF || super._updateCache();
            const jF = this._getLockedTargetPosition();
            jF ? this._cache.lockedTarget ? this._cache.lockedTarget.wT(jF) : this._cache.lockedTarget = jF.clone() : this._cache.lockedTarget = null, this._cache.rotation.wT(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.wT(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const FF = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(FF) : !FF) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const FF = this.Gl();
            return this.speed * Math.sqrt(FF.getDeltaTime() / (100 * FF.getFps()))
          }
          setTarget(FF) {
            this.upVector.normalize(), this._initialFocalDistance = FF.subtract(this.position).length(), this.position.z === FF.z && (this.position.z += tF.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.TE().useRightHandedSystem ? WF.e.LookAtRHToRef(this.position, FF, WF.q.UpReadOnly, iF) : WF.e.LookAtLHToRef(this.position, FF, WF.q.UpReadOnly, iF), iF.invert();
            const jF = this.rotationQuaternion || lF;
            WF.f.FromRotationMatrixToRef(iF, jF), jF.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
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
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(WF.m.Matrix[0]), WF.q.TransformNormalToRef(this.cameraDirection, WF.m.Matrix[0], WF.m.wl[0]), this._deferredPositionUpdate.addInPlace(WF.m.wl[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.wT(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.wT(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const FF = this.movement,
              jF = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            FF.panAccumulatedPixels.addInPlace(this.cameraDirection), FF.rotationAccumulatedPixels.x += this.cameraRotation.x, FF.rotationAccumulatedPixels.y += this.cameraRotation.y, FF.computeCurrentFrameDeltas(), this.cameraDirection.wT(FF.panDeltaCurrentFrame), this.cameraRotation.set(FF.rotationDeltaCurrentFrame.x, FF.rotationDeltaCurrentFrame.y);
            const pF = this.speed * this._panningEpsilon;
            !jF && Math.abs(this.cameraDirection.x) < pF && Math.abs(this.cameraDirection.y) < pF && Math.abs(this.cameraDirection.z) < pF && (this.cameraDirection.OjF(0), FF.resetPanVelocity());
            const HF = this.invertRotation ? -this.inverseRotationSpeed : 1,
              oF = this._decideIfNeedsToMove(),
              vF = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.wT(this.rotation), this._deferredPositionUpdate.wT(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.wT(this.rotationQuaternion), oF && this._updatePosition(), vF) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * HF, this._deferredRotationUpdate.y += this.cameraRotation.y * HF, !this.noRotationConstraint) {
                const FF = 1.570796;
                this._deferredRotationUpdate.x > FF && (this._deferredRotationUpdate.x = FF), this._deferredRotationUpdate.x < -FF && (this._deferredRotationUpdate.x = -FF)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.wT(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (WF.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.wT(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.OjF(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : WF.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return WF.q.TransformNormalToRef(WF.q.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), WF.q.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? KF.e.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (WF.f.FromEulerVectorToRef(this.rotation, lF), KF.e.Y.rotateByQuaternionToRef(lF, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(FF, jF, pF) {
            if (this.TE().useRightHandedSystem ? WF.e.LookAtRHToRef(FF, jF, pF, this._viewMatrix) : WF.e.LookAtLHToRef(FF, jF, pF, this._viewMatrix), this.parent) {
              const FF = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(FF, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(jF, pF) {
            if (this.cameraRigMode !== vF.e.RIG_MODE_NONE) {
              const pF = new FF(jF, this.position.clone(), this.TE());
              return pF.isRigCamera = !0, pF.rigParent = this, this.cameraRigMode === vF.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new WF.f), pF._cameraRigParams = {}, pF.rotationQuaternion = new WF.f), pF.mode = this.mode, pF.orthoLeft = this.orthoLeft, pF.orthoRight = this.orthoRight, pF.orthoTop = this.orthoTop, pF.orthoBottom = this.orthoBottom, pF
            }
            return null
          }
          _updateRigCameras() {
            const FF = this._rigCameras[0],
              jF = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case vF.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case vF.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case vF.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case vF.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case vF.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const pF = this.cameraRigMode === vF.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  HF = this.cameraRigMode === vF.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * pF, FF), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * HF, jF);
                break
              }
              case vF.e.RIG_MODE_VR:
                FF.rotationQuaternion && jF.rotationQuaternion && this.rotationQuaternion ? (FF.rotationQuaternion.wT(this.rotationQuaternion), jF.rotationQuaternion.wT(this.rotationQuaternion)) : (FF.rotation.wT(this.rotation), jF.rotation.wT(this.rotation)), FF.position.wT(this.position), jF.position.wT(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(jF, pF) {
            this.getTarget().subtractToRef(this.position, FF._TargetFocalPoint), FF._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const HF = FF._TargetFocalPoint.addInPlace(this.position);
            WF.e.TranslationToRef(-HF.x, -HF.y, -HF.z, FF._TargetTransformMatrix), FF._TargetTransformMatrix.multiplyToRef(WF.e.RotationAxis(pF.upVector, jF), FF._RigCamTransformMatrix), WF.e.TranslationToRef(HF.x, HF.y, HF.z, FF._TargetTransformMatrix), FF._RigCamTransformMatrix.multiplyToRef(FF._TargetTransformMatrix, FF._RigCamTransformMatrix), WF.q.TransformCoordinatesToRef(this.position, FF._RigCamTransformMatrix, pF.position), pF.setTarget(HF)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(qF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.I)()], pF = [(0, oF.F)()], zF = [(0, oF.I)()], CF = [(0, oF.v)("lockedTargetId")], (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: FF => "updateUpVectorFromRotation" in FF,
              get: FF => FF.updateUpVectorFromRotation,
              set: (FF, jF) => {
                FF.updateUpVectorFromRotation = jF
              }
            },
            metadata: vF
          }, sF, ZF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: FF => "rotation" in FF,
              get: FF => FF.rotation,
              set: (FF, jF) => {
                FF.rotation = jF
              }
            },
            metadata: vF
          }, yF, JF), (0, HF.i)(null, null, zF, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: FF => "speed" in FF,
              get: FF => FF.speed,
              set: (FF, jF) => {
                FF.speed = jF
              }
            },
            metadata: vF
          }, RF, DF), (0, HF.i)(null, null, CF, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: FF => "lockedTarget" in FF,
              get: FF => FF.lockedTarget,
              set: (FF, jF) => {
                FF.lockedTarget = jF
              }
            },
            metadata: vF
          }, hF, bF), vF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vF
          })
        })(), FF._RigCamTransformMatrix = new WF.e, FF._TargetTransformMatrix = new WF.e, FF._TargetFocalPoint = new WF.q, FF
      })(),
      ZF = !1;

    function yF() {
      ZF || (ZF = !0, zF.d.AddNodeConstructor("TargetCamera", ((FF, jF) => () => new sF(FF, WF.q.Zero(), jF))))
    }
  },
  42768: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(42709);
    let oF = !1;

    function vF() {
      oF || (oF = !0, HF.b.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, HF.b.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, HF.b.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, HF.b.prototype.getAspectRatio = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = FF.viewport;
        return this.getRenderWidth(jF) * pF.width / (this.getRenderHeight(jF) * pF.height)
      }, HF.b.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, HF.b.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  42845: (FF, jF, pF) => {
    var HF = pF(42709),
      oF = pF(42853);
    let vF = !1;
    vF || (vF = !0, (0, oF.B)(), HF.b.prototype._loadFileAsync = async function(FF, jF, pF) {
      return await new Promise(((HF, oF) => {
        this._loadFile(FF, (FF => {
          HF(FF)
        }), void 0, jF, pF, ((FF, jF) => {
          oF(jF)
        }))
      }))
    })
  },
  42843: (FF, jF, pF) => {
    (0, pF(42775).d)()
  },
  42775: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(42709);
    let oF = !1;

    function vF() {
      oF || (oF = !0, HF.b.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, HF.b.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, HF.b.prototype.createRenderPassId = function(FF) {
        const jF = ++HF.b._RenderPassIdCounter;
        return this._renderPassNames[jF] = FF ?? "NONAME", jF
      }, HF.b.prototype.releaseRenderPassId = function(FF) {
        this._renderPassNames[FF] = void 0;
        for (let jF = 0; jF < this.scenes.length; ++jF) {
          const pF = this.scenes[jF];
          for (let jF = 0; jF < pF.meshes.length; ++jF) {
            const HF = pF.meshes[jF];
            if (HF._releaseRenderPassId(FF), HF.hY)
              for (let jF = 0; jF < HF.hY.length; ++jF) {
                HF.hY[jF]._removeDrawWrapper(FF)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(FF)
      })
    }
  },
  42887: (FF, jF, pF) => {
    var HF = pF(42895),
      oF = pF(42709);
    let vF = !1;
    vF || (vF = !0, oF.b.GetCompatibleTextureLoader = HF.e)
  },
  42782: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(42657);
    let oF = !1;

    function vF() {
      oF || (oF = !0, HF.ThinEngine.prototype.setAlphaMode = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[pF] === FF) {
          if (!jF) {
            const jF = 0 === FF;
            this.depthCullingState.depthMask !== jF && (this.depthCullingState.depthMask = jF)
          }
          return
        }
        const HF = 0 === FF;
        this._alphaState.setAlphaBlend(!HF, pF), this._alphaState.setAlphaMode(FF, pF), jF || (this.depthCullingState.depthMask = HF), this._alphaMode[pF] = FF
      })
    }
  },
  42792: (FF, jF, pF) => {
    var HF = pF(42641),
      oF = pF(41093),
      vF = pF(42657),
      WF = pF(42800),
      tF = pF(42757);
    class KF extends WF.e {
      setDepthStencilTexture(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(FF, jF), !FF) return;
        const pF = this._engine,
          HF = this._context,
          oF = FF._hardwareTexture;
        if (oF && FF._autoMSAAManagement && this._MSAAFramebuffer) {
          const jF = pF._currentFramebuffer;
          pF._bindUnboundFramebuffer(this._MSAAFramebuffer), HF.framebufferRenderbuffer(HF.FRAMEBUFFER, (0, tF.c)(FF.format) ? HF.DEPTH_STENCIL_ATTACHMENT : HF.DEPTH_ATTACHMENT, HF.RENDERBUFFER, oF.getMSAARenderBuffer()), pF._bindUnboundFramebuffer(jF)
        }
      }
      constructor(FF, jF, pF, HF, oF) {
        super(FF, jF, pF, HF), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = oF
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
          jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          vF = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const FF = this._engine,
            jF = FF._currentFramebuffer,
            pF = this._context;
          FF._bindUnboundFramebuffer(this._framebuffer), pF.framebufferRenderbuffer(pF.FRAMEBUFFER, pF.DEPTH_STENCIL_ATTACHMENT, pF.RENDERBUFFER, null), pF.framebufferRenderbuffer(pF.FRAMEBUFFER, pF.DEPTH_ATTACHMENT, pF.RENDERBUFFER, null), pF.framebufferRenderbuffer(pF.FRAMEBUFFER, pF.STENCIL_ATTACHMENT, pF.RENDERBUFFER, null), FF._bindUnboundFramebuffer(jF), pF.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(FF, jF, pF, HF, oF, vF)
      }
      shareDepth(FF) {
        super.shareDepth(FF);
        const jF = this._context,
          pF = this._depthStencilBuffer,
          HF = FF._MSAAFramebuffer || FF._framebuffer,
          oF = this._engine;
        FF._depthStencilBuffer && FF._depthStencilBuffer !== pF && jF.deleteRenderbuffer(FF._depthStencilBuffer), FF._depthStencilBuffer = pF;
        const vF = FF._generateStencilBuffer ? jF.DEPTH_STENCIL_ATTACHMENT : jF.DEPTH_ATTACHMENT;
        oF._bindUnboundFramebuffer(HF), jF.framebufferRenderbuffer(jF.FRAMEBUFFER, vF, jF.RENDERBUFFER, pF), oF._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const oF = FF._hardwareTexture;
        if (!oF) return;
        const vF = this._framebuffer,
          WF = this._engine,
          tF = WF._currentFramebuffer;
        let KF;
        if (WF._bindUnboundFramebuffer(vF), WF.Ys > 1) {
          const vF = this._context;
          KF = vF["COLOR_ATTACHMENT" + jF], FF.is2DArray || FF.is3D ? (pF = pF ?? this.layerIndices?.[jF] ?? 0, vF.framebufferTextureLayer(vF.FRAMEBUFFER, KF, oF.underlyingResource, HF, pF)) : FF.isCube ? (pF = pF ?? this.faceIndices?.[jF] ?? 0, vF.framebufferTexture2D(vF.FRAMEBUFFER, KF, vF.TEXTURE_CUBE_MAP_POSITIVE_X + pF, oF.underlyingResource, HF)) : vF.framebufferTexture2D(vF.FRAMEBUFFER, KF, vF.TEXTURE_2D, oF.underlyingResource, HF)
        } else {
          const FF = this._context;
          KF = FF["COLOR_ATTACHMENT" + jF + "_WEBGL"];
          const vF = void 0 !== pF ? FF.TEXTURE_CUBE_MAP_POSITIVE_X + pF : FF.TEXTURE_2D;
          FF.framebufferTexture2D(FF.FRAMEBUFFER, KF, vF, oF.underlyingResource, HF)
        }
        if (FF._autoMSAAManagement && this._MSAAFramebuffer) {
          const FF = this._context;
          WF._bindUnboundFramebuffer(this._MSAAFramebuffer), FF.framebufferRenderbuffer(FF.FRAMEBUFFER, KF, FF.RENDERBUFFER, oF.getMSAARenderBuffer())
        }
        WF._bindUnboundFramebuffer(tF)
      }
      setTexture(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(FF, jF, pF), this._bindTextureRenderTarget(FF, jF)
      }
      setLayerAndFaceIndices(FF, jF) {
        if (super.setLayerAndFaceIndices(FF, jF), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const pF = this._attachments?.length ?? this.textures.length;
        for (let HF = 0; HF < pF; HF++) {
          const FF = this.textures[HF];
          FF && (FF.is2DArray || FF.is3D ? this._bindTextureRenderTarget(FF, HF, this.layerIndices[HF]) : FF.isCube ? this._bindTextureRenderTarget(FF, HF, this.faceIndices[HF]) : this._bindTextureRenderTarget(FF, HF))
        }
      }
      setLayerAndFaceIndex() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(FF, jF, pF), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const HF = this.textures[FF];
        HF.is2DArray || HF.is3D ? this._bindTextureRenderTarget(this.textures[FF], FF, this.layerIndices[FF]) : HF.isCube && this._bindTextureRenderTarget(this.textures[FF], FF, this.faceIndices[FF])
      }
      resolveMSAATextures() {
        const FF = this._engine,
          jF = FF._currentFramebuffer;
        FF._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), FF._bindUnboundFramebuffer(jF)
      }
      dispose() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const jF = this._context;
        FF || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (jF.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (jF.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (jF.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(FF)
      }
    }
    let zF = !1;
    zF || (zF = !0, vF.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(FF, jF, pF) {
      const HF = new KF(FF, jF, pF, this, this._gl);
      return this._renderTargetWrapperCache.push(HF), HF
    }, vF.ThinEngine.prototype.createRenderTargetTexture = function(FF, jF) {
      const pF = this._createHardwareRenderTargetWrapper(!1, !1, FF);
      let HF, oF, vF = !0,
        WF = !1,
        tF = !1,
        KF = 1;
      void 0 !== jF && "object" === typeof jF && (vF = jF.generateDepthBuffer ?? !0, WF = !!jF.generateStencilBuffer, tF = !!jF.noColorAttachment, HF = jF.colorAttachment, KF = jF.samples ?? 1, oF = jF.label);
      const zF = HF || (tF ? null : this._createInternalTexture(FF, jF, !0, 5)),
        CF = FF.width || FF,
        qF = FF.height || FF,
        gF = this._currentFramebuffer,
        iF = this._gl,
        lF = iF.createFramebuffer();
      if (this._bindUnboundFramebuffer(lF), pF._depthStencilBuffer = this._setupFramebufferDepthAttachments(WF, vF, CF, qF), !zF || zF.is2DArray || zF.is3D || iF.framebufferTexture2D(iF.FRAMEBUFFER, iF.COLOR_ATTACHMENT0, iF.TEXTURE_2D, zF._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(gF), pF.label = oF ?? "RenderTargetWrapper", pF._framebuffer = lF, pF._generateDepthBuffer = vF, pF._generateStencilBuffer = WF, pF.setTextures(zF), HF) {
        if (pF._samples = HF.samples, HF.samples > 1) {
          const FF = HF._hardwareTexture.getMSAARenderBuffer(0);
          pF._MSAAFramebuffer = iF.createFramebuffer(), this._bindUnboundFramebuffer(pF._MSAAFramebuffer), iF.framebufferRenderbuffer(iF.FRAMEBUFFER, iF.COLOR_ATTACHMENT0, iF.RENDERBUFFER, FF), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(pF, KF);
      return pF
    }, vF.ThinEngine.prototype._createDepthStencilTexture = function(FF, jF, pF) {
      const vF = this._gl,
        WF = FF.layers || 0,
        KF = FF.depth || 0;
      let zF = vF.TEXTURE_2D;
      0 !== WF ? zF = vF.TEXTURE_2D_ARRAY : 0 !== KF && (zF = vF.TEXTURE_3D);
      const CF = new HF.d(this, 12);
      if (CF.label = jF.label, !this._caps.depthTextureExtension) return oF.e.Error("Depth texture is not supported by your browser or hardware."), CF;
      const qF = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...jF
      };
      if (this._bindTextureDirectly(zF, CF, !0), this._setupDepthStencilTexture(CF, FF, 0 !== qF.comparisonFunction && qF.bilinearFiltering, qF.comparisonFunction, qF.samples), void 0 !== qF.depthTextureFormat) {
        if (15 !== qF.depthTextureFormat && 16 !== qF.depthTextureFormat && 17 !== qF.depthTextureFormat && 13 !== qF.depthTextureFormat && 14 !== qF.depthTextureFormat && 18 !== qF.depthTextureFormat) return oF.e.Error(`Depth texture ${qF.depthTextureFormat} format is not supported.`), CF;
        CF.format = qF.depthTextureFormat
      } else CF.format = qF.generateStencil ? 13 : 16;
      const gF = (0, tF.c)(CF.format),
        iF = this._getWebGLTextureTypeFromDepthTextureFormat(CF.format),
        lF = gF ? vF.DEPTH_STENCIL : vF.DEPTH_COMPONENT,
        sF = this._getInternalFormatFromDepthTextureFormat(CF.format, !0, gF);
      return CF.is2DArray ? vF.texImage3D(zF, 0, sF, CF.width, CF.height, WF, 0, lF, iF, null) : CF.is3D ? vF.texImage3D(zF, 0, sF, CF.width, CF.height, KF, 0, lF, iF, null) : vF.texImage2D(zF, 0, sF, CF.width, CF.height, 0, lF, iF, null), this._bindTextureDirectly(zF, null), this._internalTexturesCache.push(CF), pF._depthStencilBuffer && (vF.deleteRenderbuffer(pF._depthStencilBuffer), pF._depthStencilBuffer = null), this._bindUnboundFramebuffer(pF._MSAAFramebuffer ?? pF._framebuffer), pF._generateStencilBuffer = gF, pF._depthStencilTextureWithStencil = gF, pF._depthStencilBuffer = this._setupFramebufferDepthAttachments(pF._generateStencilBuffer, pF._generateDepthBuffer, pF.width, pF.height, pF.samples, CF.format), this._bindUnboundFramebuffer(null), CF
    }, vF.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(FF, jF) {
      if (this.Ys < 2 || !FF) return 1;
      if (FF.samples === jF) return jF;
      const pF = this._gl;
      jF = Math.min(jF, this.getCaps().maxMSAASamples), FF._depthStencilBuffer && (pF.deleteRenderbuffer(FF._depthStencilBuffer), FF._depthStencilBuffer = null), FF._MSAAFramebuffer && (pF.deleteFramebuffer(FF._MSAAFramebuffer), FF._MSAAFramebuffer = null);
      const HF = FF.texture?._hardwareTexture;
      if (HF?.releaseMSAARenderBuffers(), FF.texture && jF > 1 && "function" === typeof pF.renderbufferStorageMultisample) {
        const oF = pF.createFramebuffer();
        if (!oF) throw new Error("Unable to create multi sampled framebuffer");
        FF._MSAAFramebuffer = oF, this._bindUnboundFramebuffer(FF._MSAAFramebuffer);
        const vF = this._createRenderBuffer(FF.texture.width, FF.texture.height, jF, -1, this._getRGBABufferInternalSizedFormat(FF.texture.type, FF.texture.format, FF.texture._useSRGBBuffer), pF.COLOR_ATTACHMENT0, !1);
        if (!vF) throw new Error("Unable to create multi sampled framebuffer");
        HF?.addMSAARenderBuffer(vF)
      }
      this._bindUnboundFramebuffer(FF._MSAAFramebuffer ?? FF._framebuffer), FF.texture && (FF.texture.samples = jF), FF._samples = jF;
      const oF = FF._depthStencilTexture ? FF._depthStencilTexture.format : void 0;
      return FF._depthStencilBuffer = this._setupFramebufferDepthAttachments(FF._generateStencilBuffer, FF._generateDepthBuffer, FF.width, FF.height, jF, oF), this._bindUnboundFramebuffer(null), jF
    }, vF.ThinEngine.prototype._setupDepthStencilTexture = function(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const vF = jF.width ?? jF,
        WF = jF.height ?? jF,
        tF = jF.layers || 0,
        KF = jF.depth || 0;
      FF.baseWidth = vF, FF.baseHeight = WF, FF.width = vF, FF.height = WF, FF.is2DArray = tF > 0, FF.depth = tF || KF, FF.isReady = !0, FF.samples = oF, FF.generateMipMaps = !1, FF.samplingMode = pF ? 2 : 1, FF.type = 0, FF._comparisonFunction = HF;
      const zF = this._gl,
        CF = this._getTextureTarget(FF),
        qF = this._getSamplingParameters(FF.samplingMode, !1);
      zF.texParameteri(CF, zF.TEXTURE_MAG_FILTER, qF.mag), zF.texParameteri(CF, zF.TEXTURE_MIN_FILTER, qF.min), zF.texParameteri(CF, zF.TEXTURE_WRAP_S, zF.CLAMP_TO_EDGE), zF.texParameteri(CF, zF.TEXTURE_WRAP_T, zF.CLAMP_TO_EDGE), this.Ys > 1 && (0 === HF ? (zF.texParameteri(CF, zF.TEXTURE_COMPARE_FUNC, 515), zF.texParameteri(CF, zF.TEXTURE_COMPARE_MODE, zF.NONE)) : (zF.texParameteri(CF, zF.TEXTURE_COMPARE_FUNC, HF), zF.texParameteri(CF, zF.TEXTURE_COMPARE_MODE, zF.COMPARE_REF_TO_TEXTURE)))
    })
  },
  42626: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF.c
    });
    var HF = pF(42635);
    (0, pF(42782).d)();
    var oF = pF(42657);
    let vF = !1;
    ! function() {
      if (vF) return;
      vF = !0;
      const FF = new WeakMap,
        jF = new WeakMap,
        pF = new WeakMap,
        HF = new WeakMap;
      oF.ThinEngine.prototype.getAlphaToCoverage = function() {
        return FF.get(this) ?? !1
      }, oF.ThinEngine.prototype.setAlphaToCoverage = function(pF) {
        (FF.get(this) !== pF || this._gl && jF.get(this) !== this._gl) && (FF.set(this, pF), this._gl && (pF ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), jF.set(this, this._gl)))
      }, Object.defineProperty(oF.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (HF.get(this) !== this._gl && (pF.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), HF.set(this, this._gl)), pF.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var WF = pF(42641),
      tF = pF(41093),
      KF = pF(42745);
    let zF = !1;
    ! function() {
      function FF(FF, jF, pF, HF) {
        let oF, vF = 1;
        1 === HF ? oF = new Float32Array(jF * pF * 4) : 2 === HF ? (oF = new Uint16Array(jF * pF * 4), vF = 15360) : oF = 7 === HF ? new Uint32Array(jF * pF * 4) : new Uint8Array(jF * pF * 4);
        for (let WF = 0; WF < jF; WF++)
          for (let HF = 0; HF < pF; HF++) {
            const pF = 3 * (HF * jF + WF),
              tF = 4 * (HF * jF + WF);
            oF[tF + 0] = FF[pF + 0], oF[tF + 1] = FF[pF + 1], oF[tF + 2] = FF[pF + 2], oF[tF + 3] = vF
          }
        return oF
      }

      function jF(FF) {
        return function(jF, pF, HF, oF, vF, tF, KF, zF) {
          let CF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            qF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const gF = FF ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            iF = FF ? 10 : 11,
            lF = new WF.d(this, iF);
          lF.baseWidth = pF, lF.baseHeight = HF, lF.baseDepth = oF, lF.width = pF, lF.height = HF, lF.depth = oF, lF.format = vF, lF.type = qF, lF.generateMipMaps = tF, lF.samplingMode = zF, FF ? lF.is3D = !0 : lF.is2DArray = !0, this._doNotHandleContextLost || (lF._bufferView = jF), FF ? this.updateRawTexture3D(lF, jF, vF, KF, CF, qF) : this.updateRawTexture2DArray(lF, jF, vF, KF, CF, qF), this._bindTextureDirectly(gF, lF, !0);
          const sF = this._getSamplingParameters(zF, tF);
          return this._gl.texParameteri(gF, this._gl.TEXTURE_MAG_FILTER, sF.mag), this._gl.texParameteri(gF, this._gl.TEXTURE_MIN_FILTER, sF.min), tF && this._gl.generateMipmap(gF), this._bindTextureDirectly(gF, null), this._internalTexturesCache.push(lF), lF
        }
      }

      function pF(FF) {
        return function(jF, pF, HF, oF) {
          let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const tF = FF ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            KF = this._getWebGLTextureType(WF),
            zF = this._getInternalFormat(HF),
            CF = this._getRGBABufferInternalSizedFormat(WF, HF);
          this._bindTextureDirectly(tF, jF, !0), this._unpackFlipY(void 0 === oF || !!oF), this._doNotHandleContextLost || (jF._bufferView = pF, jF.format = HF, jF.invertY = oF, jF._compression = vF), jF.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), vF && pF ? this._gl.compressedTexImage3D(tF, 0, this.getCaps().s3tc[vF], jF.width, jF.height, jF.depth, 0, pF) : this._gl.texImage3D(tF, 0, CF, jF.width, jF.height, jF.depth, 0, zF, KF, pF), jF.generateMipMaps && this._gl.generateMipmap(tF), this._bindTextureDirectly(tF, null), jF.isReady = !0
        }
      }
      zF || (zF = !0, oF.ThinEngine.prototype.updateRawTexture = function(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!FF) return;
        const tF = this._getRGBABufferInternalSizedFormat(vF, pF, WF),
          KF = this._getInternalFormat(pF),
          zF = this._getWebGLTextureType(vF);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, FF, !0), this._unpackFlipY(void 0 === HF || !!HF), this._doNotHandleContextLost || (FF._bufferView = jF, FF.format = pF, FF.type = vF, FF.invertY = HF, FF._compression = oF), FF.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), oF && jF ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[oF], FF.width, FF.height, 0, jF) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, tF, FF.width, FF.height, 0, KF, zF, jF), FF.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), FF.isReady = !0
      }, oF.ThinEngine.prototype.createRawTexture = function(FF, jF, pF, HF, oF, vF, tF) {
        let KF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          zF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          CF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const qF = new WF.d(this, 3);
        qF.baseWidth = jF, qF.baseHeight = pF, qF.width = jF, qF.height = pF, qF.format = HF, qF.generateMipMaps = oF, qF.samplingMode = tF, qF.invertY = vF, qF._compression = KF, qF.type = zF, qF._useSRGBBuffer = this._getUseSRGBBuffer(CF, !oF), this._doNotHandleContextLost || (qF._bufferView = FF), this.updateRawTexture(qF, FF, HF, vF, KF, zF, qF._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, qF, !0);
        const gF = this._getSamplingParameters(tF, oF);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, gF.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, gF.min), oF && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(qF), qF
      }, oF.ThinEngine.prototype.createRawCubeTexture = function(FF, jF, pF, HF, oF, vF, zF) {
        let CF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const qF = this._gl,
          gF = new WF.d(this, 8);
        gF.isCube = !0, gF.format = pF, gF.type = HF, this._doNotHandleContextLost || (gF._bufferViewArray = FF);
        const iF = this._getWebGLTextureType(HF);
        let lF = this._getInternalFormat(pF);
        lF === qF.RGB && (lF = qF.RGBA), iF !== qF.FLOAT || this._caps.textureFloatLinearFiltering ? iF !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? iF !== qF.FLOAT || this._caps.textureFloatRender ? iF !== qF.HALF_FLOAT || this._caps.colorBufferFloat || (oF = !1, tF.e.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (oF = !1, tF.e.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (oF = !1, zF = 1, tF.e.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (oF = !1, zF = 1, tF.e.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const sF = jF,
          ZF = sF;
        gF.width = sF, gF.height = ZF, gF.invertY = vF, gF._compression = CF;
        if (!this.needPOTTextures || (0, KF.h)(gF.width) && (0, KF.h)(gF.height) || (oF = !1), FF) this.updateRawCubeTexture(gF, FF, pF, HF, vF, CF);
        else {
          const FF = this._getRGBABufferInternalSizedFormat(HF),
            jF = 0;
          this._bindTextureDirectly(qF.TEXTURE_CUBE_MAP, gF, !0);
          for (let pF = 0; pF < 6; pF++) CF ? qF.compressedTexImage2D(qF.TEXTURE_CUBE_MAP_POSITIVE_X + pF, jF, this.getCaps().s3tc[CF], gF.width, gF.height, 0, void 0) : qF.texImage2D(qF.TEXTURE_CUBE_MAP_POSITIVE_X + pF, jF, FF, gF.width, gF.height, 0, lF, iF, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, gF, !0), FF && oF && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const yF = this._getSamplingParameters(zF, oF);
        return qF.texParameteri(qF.TEXTURE_CUBE_MAP, qF.TEXTURE_MAG_FILTER, yF.mag), qF.texParameteri(qF.TEXTURE_CUBE_MAP, qF.TEXTURE_MIN_FILTER, yF.min), qF.texParameteri(qF.TEXTURE_CUBE_MAP, qF.TEXTURE_WRAP_S, qF.CLAMP_TO_EDGE), qF.texParameteri(qF.TEXTURE_CUBE_MAP, qF.TEXTURE_WRAP_T, qF.CLAMP_TO_EDGE), this._bindTextureDirectly(qF.TEXTURE_CUBE_MAP, null), gF.generateMipMaps = oF, gF.samplingMode = zF, gF.isReady = !0, gF
      }, oF.ThinEngine.prototype.updateRawCubeTexture = function(jF, pF, HF, oF, vF) {
        let WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          tF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        jF._bufferViewArray = pF, jF.format = HF, jF.type = oF, jF.invertY = vF, jF._compression = WF;
        const zF = this._gl,
          CF = this._getWebGLTextureType(oF);
        let qF = this._getInternalFormat(HF);
        const gF = this._getRGBABufferInternalSizedFormat(oF);
        let iF = !1;
        qF === zF.RGB && (qF = zF.RGBA, iF = !0), this._bindTextureDirectly(zF.TEXTURE_CUBE_MAP, jF, !0), this._unpackFlipY(void 0 === vF || !!vF), jF.width % 4 !== 0 && zF.pixelStorei(zF.UNPACK_ALIGNMENT, 1);
        for (let KF = 0; KF < 6; KF++) {
          let HF = pF[KF];
          WF ? zF.compressedTexImage2D(zF.TEXTURE_CUBE_MAP_POSITIVE_X + KF, tF, this.getCaps().s3tc[WF], jF.width, jF.height, 0, HF) : (iF && (HF = FF(HF, jF.width, jF.height, oF)), zF.texImage2D(zF.TEXTURE_CUBE_MAP_POSITIVE_X + KF, tF, gF, jF.width, jF.height, 0, qF, CF, HF))
        }(!this.needPOTTextures || (0, KF.h)(jF.width) && (0, KF.h)(jF.height)) && jF.generateMipMaps && 0 === tF && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), jF.isReady = !0
      }, oF.ThinEngine.prototype.createRawCubeTextureFromUrl = function(jF, pF, HF, oF, vF, WF, tF, KF) {
        let zF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          CF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          qF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          gF = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const iF = this._gl,
          lF = this.createRawCubeTexture(null, HF, oF, vF, !WF, gF, qF, null);
        pF?.addPendingData(lF), lF.url = jF, lF.isReady = !1, this._internalTexturesCache.push(lF);
        const sF = (FF, jF) => {
            pF?.removePendingData(lF), CF && CF(FF ? FF.status + " " + FF.statusText : "Failed to parse texture data", jF)
          },
          ZF = async jF => {
            if (!lF._hardwareTexture) return;
            const HF = tF(jF);
            if (!HF) return;
            const WF = HF instanceof Promise ? await HF : HF,
              CF = lF.width;
            if (KF) {
              const jF = this._getWebGLTextureType(vF);
              let pF = this._getInternalFormat(oF);
              const HF = this._getRGBABufferInternalSizedFormat(vF);
              let tF = !1;
              pF === iF.RGB && (pF = iF.RGBA, tF = !0), this._bindTextureDirectly(iF.TEXTURE_CUBE_MAP, lF, !0), this._unpackFlipY(!1);
              const zF = KF(WF);
              for (let oF = 0; oF < zF.length; oF++) {
                const WF = CF >> oF;
                for (let KF = 0; KF < 6; KF++) {
                  let CF = zF[oF][KF];
                  tF && (CF = FF(CF, WF, WF, vF)), iF.texImage2D(KF, oF, HF, WF, WF, 0, pF, jF, CF)
                }
              }
              this._bindTextureDirectly(iF.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(lF, WF, oF, vF, gF);
            lF.isReady = !0, pF?.removePendingData(lF), lF.onLoadedObservable.notifyObservers(lF), lF.onLoadedObservable.clear(), zF && zF()
          };
        return this._loadFile(jF, (FF => {
          ZF(FF).catch((FF => {
            sF(void 0, FF)
          }))
        }), void 0, pF?.offlineProvider, !0, sF), lF
      }, oF.ThinEngine.prototype.createRawTexture2DArray = jF(!1), oF.ThinEngine.prototype.createRawTexture3D = jF(!0), oF.ThinEngine.prototype.updateRawTexture2DArray = pF(!1), oF.ThinEngine.prototype.updateRawTexture3D = pF(!0))
    }();
    var CF = pF(42691);
    let qF = !1;
    qF || (qF = !0, oF.ThinEngine.prototype._readTexturePixelsSync = function(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        WF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        KF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        zF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const qF = this._gl;
      if (!qF) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const FF = qF.createFramebuffer();
        if (!FF) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = FF
      }
      qF.bindFramebuffer(qF.FRAMEBUFFER, this._dummyFramebuffer), HF > -1 && (FF.is2DArray || FF.is3D) ? qF.framebufferTextureLayer(qF.FRAMEBUFFER, qF.COLOR_ATTACHMENT0, FF._hardwareTexture?.underlyingResource, oF, HF) : HF > -1 ? qF.framebufferTexture2D(qF.FRAMEBUFFER, qF.COLOR_ATTACHMENT0, qF.TEXTURE_CUBE_MAP_POSITIVE_X + HF, FF._hardwareTexture?.underlyingResource, oF) : qF.framebufferTexture2D(qF.FRAMEBUFFER, qF.COLOR_ATTACHMENT0, qF.TEXTURE_2D, FF._hardwareTexture?.underlyingResource, oF);
      let gF = void 0 !== FF.type ? this._getWebGLTextureType(FF.type) : qF.UNSIGNED_BYTE;
      return tF ? vF || (vF = (0, CF.o)(FF.type, 4 * jF * pF)) : gF === qF.UNSIGNED_BYTE ? (vF || (vF = new Uint8Array(4 * jF * pF)), gF = qF.UNSIGNED_BYTE) : (vF || (vF = new Float32Array(4 * jF * pF)), gF = qF.FLOAT), WF && this.flushFramebuffer(), qF.readPixels(KF, zF, jF, pF, qF.RGBA, gF, vF), qF.bindFramebuffer(qF.FRAMEBUFFER, this._currentFramebuffer), vF
    }, oF.ThinEngine.prototype._readTexturePixels = function(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        WF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        KF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        zF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF))
    }), (0, pF(42787).e)();
    let gF = !1;
    gF || (gF = !0, oF.ThinEngine.prototype._createDepthStencilCubeTexture = function(FF, jF) {
      const pF = new WF.d(this, 12);
      if (pF.isCube = !0, 1 === this.Ys) return tF.e.Error("Depth cube texture is not supported by WebGL 1."), pF;
      const HF = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...jF
        },
        oF = this._gl;
      this._bindTextureDirectly(oF.TEXTURE_CUBE_MAP, pF, !0), this._setupDepthStencilTexture(pF, FF, HF.bilinearFiltering, HF.comparisonFunction);
      for (let vF = 0; vF < 6; vF++) HF.generateStencil ? oF.texImage2D(oF.TEXTURE_CUBE_MAP_POSITIVE_X + vF, 0, oF.DEPTH24_STENCIL8, FF, FF, 0, oF.DEPTH_STENCIL, oF.UNSIGNED_INT_24_8, null) : oF.texImage2D(oF.TEXTURE_CUBE_MAP_POSITIVE_X + vF, 0, oF.DEPTH_COMPONENT24, FF, FF, 0, oF.DEPTH_COMPONENT, oF.UNSIGNED_INT, null);
      return this._bindTextureDirectly(oF.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(pF), pF
    }, oF.ThinEngine.prototype._setCubeMapTextureParams = function(FF, jF, pF) {
      const HF = this._gl;
      HF.texParameteri(HF.TEXTURE_CUBE_MAP, HF.TEXTURE_MAG_FILTER, HF.LINEAR), HF.texParameteri(HF.TEXTURE_CUBE_MAP, HF.TEXTURE_MIN_FILTER, jF ? HF.LINEAR_MIPMAP_LINEAR : HF.LINEAR), HF.texParameteri(HF.TEXTURE_CUBE_MAP, HF.TEXTURE_WRAP_S, HF.CLAMP_TO_EDGE), HF.texParameteri(HF.TEXTURE_CUBE_MAP, HF.TEXTURE_WRAP_T, HF.CLAMP_TO_EDGE), FF.samplingMode = jF ? 3 : 2, jF && this.getCaps().textureMaxLevel && void 0 !== pF && pF > 0 && (HF.texParameteri(HF.TEXTURE_CUBE_MAP, HF.TEXTURE_MAX_LEVEL, pF), FF._maxLodLevel = pF), this._bindTextureDirectly(HF.TEXTURE_CUBE_MAP, null)
    }, oF.ThinEngine.prototype.createCubeTexture = function(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        WF = arguments.length > 6 ? arguments[6] : void 0,
        zF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        CF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        qF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        gF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        iF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        lF = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        sF = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const ZF = this._gl;
      return this.createCubeTextureBase(FF, jF, pF, !!HF, oF, vF, WF, zF, CF, qF, gF, iF, (FF => this._bindTextureDirectly(ZF.TEXTURE_CUBE_MAP, FF, !0)), ((FF, jF) => {
        const pF = this.needPOTTextures ? (0, KF.f)(jF[0].width, this._caps.maxCubemapTextureSize) : jF[0].width,
          vF = pF,
          zF = [ZF.TEXTURE_CUBE_MAP_POSITIVE_X, ZF.TEXTURE_CUBE_MAP_POSITIVE_Y, ZF.TEXTURE_CUBE_MAP_POSITIVE_Z, ZF.TEXTURE_CUBE_MAP_NEGATIVE_X, ZF.TEXTURE_CUBE_MAP_NEGATIVE_Y, ZF.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(ZF.TEXTURE_CUBE_MAP, FF, !0), this._unpackFlipY(!1);
        const CF = WF ? this._getInternalFormat(WF, FF._useSRGBBuffer) : FF._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : ZF.RGBA;
        let qF = WF ? this._getInternalFormat(WF) : ZF.RGBA;
        FF._useSRGBBuffer && 1 === this.Ys && (qF = CF);
        for (let HF = 0; HF < zF.length; HF++)
          if (jF[HF].width !== pF || jF[HF].height !== vF) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void tF.e.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = pF, this._workingCanvas.height = vF, this._workingContext.drawImage(jF[HF], 0, 0, jF[HF].width, jF[HF].height, 0, 0, pF, vF), ZF.texImage2D(zF[HF], 0, CF, qF, ZF.UNSIGNED_BYTE, this._workingCanvas)
          } else ZF.texImage2D(zF[HF], 0, CF, qF, ZF.UNSIGNED_BYTE, jF[HF]);
        HF || ZF.generateMipmap(ZF.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(FF, !HF), FF.width = pF, FF.height = vF, FF.isReady = !0, WF && (FF.format = WF), FF.onLoadedObservable.notifyObservers(FF), FF.onLoadedObservable.clear(), oF && oF()
      }), !!lF, sF)
    }, oF.ThinEngine.prototype.generateMipMapsForCubemap = function(FF) {
      let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (FF.generateMipMaps) {
        const pF = this._gl;
        this._bindTextureDirectly(pF.TEXTURE_CUBE_MAP, FF, !0), pF.generateMipmap(pF.TEXTURE_CUBE_MAP), jF && this._bindTextureDirectly(pF.TEXTURE_CUBE_MAP, null)
      }
    });
    pF(42792);
    let iF = !1;
    iF || (iF = !0, oF.ThinEngine.prototype.setDepthStencilTexture = function(FF, jF, pF, HF) {
      void 0 !== FF && (jF && (this._boundUniforms[FF] = jF), pF && pF.depthStencilTexture ? this._setTexture(FF, pF, !1, !0, HF) : this._setTexture(FF, null, void 0, void 0, HF))
    });
    let lF = !1;
    lF || (lF = !0, oF.ThinEngine.prototype.createRenderTargetCubeTexture = function(FF, jF) {
      const pF = this._createHardwareRenderTargetWrapper(!1, !0, FF),
        HF = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...jF
        };
      HF.generateStencilBuffer = HF.generateDepthBuffer && HF.generateStencilBuffer, (1 !== HF.type || this._caps.textureFloatLinearFiltering) && (2 !== HF.type || this._caps.textureHalfFloatLinearFiltering) || (HF.samplingMode = 1);
      const oF = this._gl,
        vF = new WF.d(this, 5);
      this._bindTextureDirectly(oF.TEXTURE_CUBE_MAP, vF, !0);
      const KF = this._getSamplingParameters(HF.samplingMode, HF.generateMipMaps);
      1 !== HF.type || this._caps.textureFloat || (HF.type = 0, tF.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), oF.texParameteri(oF.TEXTURE_CUBE_MAP, oF.TEXTURE_MAG_FILTER, KF.mag), oF.texParameteri(oF.TEXTURE_CUBE_MAP, oF.TEXTURE_MIN_FILTER, KF.min), oF.texParameteri(oF.TEXTURE_CUBE_MAP, oF.TEXTURE_WRAP_S, oF.CLAMP_TO_EDGE), oF.texParameteri(oF.TEXTURE_CUBE_MAP, oF.TEXTURE_WRAP_T, oF.CLAMP_TO_EDGE);
      for (let WF = 0; WF < 6; WF++) oF.texImage2D(oF.TEXTURE_CUBE_MAP_POSITIVE_X + WF, 0, this._getRGBABufferInternalSizedFormat(HF.type, HF.format), FF, FF, 0, this._getInternalFormat(HF.format), this._getWebGLTextureType(HF.type), null);
      const zF = oF.createFramebuffer();
      return this._bindUnboundFramebuffer(zF), pF._depthStencilBuffer = this._setupFramebufferDepthAttachments(HF.generateStencilBuffer, HF.generateDepthBuffer, FF, FF), HF.generateMipMaps && oF.generateMipmap(oF.TEXTURE_CUBE_MAP), this._bindTextureDirectly(oF.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), pF._framebuffer = zF, pF._generateDepthBuffer = HF.generateDepthBuffer, pF._generateStencilBuffer = HF.generateStencilBuffer, vF.width = FF, vF.height = FF, vF.isReady = !0, vF.isCube = !0, vF.samples = 1, vF.generateMipMaps = HF.generateMipMaps, vF.samplingMode = HF.samplingMode, vF.type = HF.type, vF.format = HF.format, this._internalTexturesCache.push(vF), pF.setTextures(vF), pF
    });
    var sF = pF(42805),
      ZF = pF(42807);
    let yF = !1;
    yF || (yF = !0, oF.ThinEngine.prototype.createPrefilteredCubeTexture = function(FF, jF, HF, oF) {
      let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        KF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        zF = arguments.length > 6 ? arguments[6] : void 0,
        CF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        qF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        gF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(FF, jF, null, !1, (async FF => {
        if (!FF) return void(vF && vF(null));
        const KF = FF.texture;
        if (qF ? FF.info.sphericalPolynomial && (KF._sphericalPolynomial = FF.info.sphericalPolynomial) : KF._sphericalPolynomial = KF._sphericalPolynomial ?? new sF.f, KF._source = 9, this.getCaps().textureLOD) return void(vF && vF(KF));
        const zF = this._gl,
          CF = FF.width;
        if (!CF) return;
        const {
          DDSTools: gF
        } = await pF.e(640).then((() => pF(55166))), iF = [];
        for (let pF = 0; pF < 3; pF++) {
          const vF = 1 - pF / 2,
            qF = oF,
            lF = Math.log2(CF) * HF + oF,
            sF = qF + (lF - qF) * vF,
            yF = Math.round(Math.min(Math.max(sF, 0), lF)),
            JF = new WF.d(this, 2);
          if (JF.type = KF.type, JF.format = KF.format, JF.width = Math.pow(2, Math.max(Math.log2(CF) - yF, 0)), JF.height = JF.width, JF.isCube = !0, JF._cachedWrapU = 0, JF._cachedWrapV = 0, this._bindTextureDirectly(zF.TEXTURE_CUBE_MAP, JF, !0), JF.samplingMode = 2, zF.texParameteri(zF.TEXTURE_CUBE_MAP, zF.TEXTURE_MAG_FILTER, zF.LINEAR), zF.texParameteri(zF.TEXTURE_CUBE_MAP, zF.TEXTURE_MIN_FILTER, zF.LINEAR), zF.texParameteri(zF.TEXTURE_CUBE_MAP, zF.TEXTURE_WRAP_S, zF.CLAMP_TO_EDGE), zF.texParameteri(zF.TEXTURE_CUBE_MAP, zF.TEXTURE_WRAP_T, zF.CLAMP_TO_EDGE), FF.isDDS) {
            const jF = FF.info,
              pF = FF.data;
            this._unpackFlipY(jF.isCompressed), gF.UploadDDSLevels(this, JF, pF, jF, !0, 6, yF)
          } else tF.e.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(zF.TEXTURE_CUBE_MAP, null);
          const RF = new ZF.b(jF);
          RF._isCube = !0, RF._texture = JF, JF.isReady = !0, iF.push(RF)
        }
        KF._lodTextureHigh = iF[2], KF._lodTextureMid = iF[1], KF._lodTextureLow = iF[0], vF && vF(KF)
      }), KF, zF, CF, qF, HF, oF, null, void 0, !1, gF)
    });
    var JF = pF(42730);
    let RF = !1;
    RF || (RF = !0, oF.ThinEngine.prototype.createUniformBuffer = function(FF, jF) {
      const pF = this._gl.createBuffer();
      if (!pF) throw new Error("Unable to create uniform buffer");
      const HF = new JF.c(pF);
      return this.bindUniformBuffer(HF), FF instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, FF, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(FF), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), HF.references = 1, HF
    }, oF.ThinEngine.prototype.createDynamicUniformBuffer = function(FF, jF) {
      const pF = this._gl.createBuffer();
      if (!pF) throw new Error("Unable to create dynamic uniform buffer");
      const HF = new JF.c(pF);
      return this.bindUniformBuffer(HF), FF instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, FF, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(FF), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), HF.references = 1, HF
    }, oF.ThinEngine.prototype.updateUniformBuffer = function(FF, jF, pF, HF) {
      this.bindUniformBuffer(FF), void 0 === pF && (pF = 0), void 0 === HF ? jF instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, pF, jF) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, pF, new Float32Array(jF)) : jF instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, jF.subarray(pF, pF + HF)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(jF).subarray(pF, pF + HF)), this.bindUniformBuffer(null)
    }, oF.ThinEngine.prototype.bindUniformBuffer = function(FF) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, FF ? FF.underlyingResource : null)
    }, oF.ThinEngine.prototype.bindUniformBufferBase = function(FF, jF, pF) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, jF, FF ? FF.underlyingResource : null)
    }, oF.ThinEngine.prototype.bindUniformBlock = function(FF, jF, pF) {
      const HF = FF.program,
        oF = this._gl.getUniformBlockIndex(HF, jF);
      4294967295 !== oF && this._gl.uniformBlockBinding(HF, oF, pF)
    });
    var DF = pF(42680),
      hF = pF(42709);
    let bF = !1;
    bF || (bF = !0, hF.b.prototype.displayLoadingUI = function() {
      if (!(0, DF.l)()) return;
      const FF = this.loadingScreen;
      FF && FF.displayLoadingUI()
    }, hF.b.prototype.hideLoadingUI = function() {
      if (!(0, DF.l)()) return;
      const FF = this._loadingScreen;
      FF && FF.hideLoadingUI()
    }, Object.defineProperty(hF.b.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = hF.b.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(FF) {
        this._loadingScreen = FF
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(hF.b.prototype, "loadingUIText", {
      set: function(FF) {
        this.loadingScreen.loadingUIText = FF
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(hF.b.prototype, "loadingUIBackgroundColor", {
      set: function(FF) {
        this.loadingScreen.loadingUIBackgroundColor = FF
      },
      enumerable: !0,
      configurable: !0
    })), (0, pF(42768).b)();
    let OF = !1;
    OF || (OF = !0, hF.b.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, hF.b.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, hF.b.prototype.setDepthFunction = function(FF) {
      this._depthCullingState.depthFunc = FF
    }, hF.b.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, hF.b.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, hF.b.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, hF.b.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, hF.b.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, hF.b.prototype.setDepthWrite = function(FF) {
      this._depthCullingState.depthMask = FF
    }, hF.b.prototype.setAlphaConstants = function(FF, jF, pF, HF) {
      this._alphaState.setAlphaBlendConstants(FF, jF, pF, HF)
    }, hF.b.prototype.getAlphaMode = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[FF]
    }, hF.b.prototype.getAlphaEquation = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[FF]
    });
    let YF = !1;
    YF || (YF = !0, hF.b.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, hF.b.prototype.setStencilBuffer = function(FF) {
      this._stencilState.stencilTest = FF
    }, hF.b.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, hF.b.prototype.setStencilMask = function(FF) {
      this._stencilState.stencilMask = FF
    }, hF.b.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, hF.b.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, hF.b.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, hF.b.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, hF.b.prototype.setStencilFunction = function(FF) {
      this._stencilState.stencilFunc = FF
    }, hF.b.prototype.setStencilBackFunction = function(FF) {
      this._stencilState.stencilBackFunc = FF
    }, hF.b.prototype.setStencilFunctionReference = function(FF) {
      this._stencilState.stencilFuncRef = FF
    }, hF.b.prototype.setStencilFunctionMask = function(FF) {
      this._stencilState.stencilFuncMask = FF
    }, hF.b.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, hF.b.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, hF.b.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, hF.b.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, hF.b.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, hF.b.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, hF.b.prototype.setStencilOperationFail = function(FF) {
      this._stencilState.stencilOpStencilFail = FF
    }, hF.b.prototype.setStencilBackOperationFail = function(FF) {
      this._stencilState.stencilBackOpStencilFail = FF
    }, hF.b.prototype.setStencilOperationDepthFail = function(FF) {
      this._stencilState.stencilOpDepthFail = FF
    }, hF.b.prototype.setStencilBackOperationDepthFail = function(FF) {
      this._stencilState.stencilBackOpDepthFail = FF
    }, hF.b.prototype.setStencilOperationPass = function(FF) {
      this._stencilState.stencilOpStencilDepthPass = FF
    }, hF.b.prototype.setStencilBackOperationPass = function(FF) {
      this._stencilState.stencilBackOpStencilDepthPass = FF
    }, hF.b.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, hF.b.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    pF(42843);
    let XF = !1;
    XF || (XF = !0, hF.b.prototype.createDepthStencilTexture = function(FF, jF, pF) {
      if (jF.isCube) {
        const pF = FF.width || FF;
        return this._createDepthStencilCubeTexture(pF, jF)
      }
      return this._createDepthStencilTexture(FF, jF, pF)
    });
    pF(42845), pF(42887);
    let QF = !1;
    QF || (QF = !0, oF.ThinEngine.prototype.enableScissor = function(FF, jF, pF, HF) {
      const oF = this._gl;
      oF.enable(oF.SCISSOR_TEST), oF.scissor(FF, jF, pF, HF)
    }, oF.ThinEngine.prototype.disableScissor = function() {
      const FF = this._gl;
      FF.disable(FF.SCISSOR_TEST)
    })
  },
  42635: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => hF
    });
    var HF = pF(42641),
      oF = pF(39427),
      vF = pF(42657),
      WF = pF(42717);
    class tF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new KF(FF)
      }
      sampleFrame() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WF.c.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const jF = FF - this._lastFrameTimeMs;
            this._rollingFrameTime.add(jF)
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
    class KF {
      constructor(FF) {
        this._samples = new Array(FF), this.reset()
      }
      add(FF) {
        let jF;
        if (this.isSaturated()) {
          const FF = this._samples[this._pos];
          jF = FF - this.average, this.average -= jF / (this._sampleCount - 1), this._m2 -= jF * (FF - this.average)
        } else this._sampleCount++;
        jF = FF - this.average, this.average += jF / this._sampleCount, this._m2 += jF * (FF - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = FF, this._pos++, this._pos %= this._samples.length
      }
      history(FF) {
        if (FF >= this._sampleCount || FF >= this._samples.length) return 0;
        const jF = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(jF - FF)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(FF) {
        const jF = this._samples.length;
        return (FF % jF + jF) % jF
      }
    }
    var zF = pF(42730),
      CF = pF(41093),
      qF = pF(42750),
      gF = pF(42709),
      iF = pF(42680);

    function lF(FF) {
      const jF = function(FF) {
        if (!(0, iF.g)() || !document.body) return null;
        const jF = document.createElement("span");
        jF.textContent = "Hg", jF.style.font = FF;
        const pF = document.createElement("div");
        pF.style.display = "inline-block", pF.style.width = "1px", pF.style.height = "0px", pF.style.verticalAlign = "bottom";
        const HF = document.createElement("div");
        let oF, vF;
        HF.style.whiteSpace = "nowrap", HF.appendChild(jF), HF.appendChild(pF), document.body.appendChild(HF);
        try {
          vF = pF.getBoundingClientRect().top - jF.getBoundingClientRect().top, pF.style.verticalAlign = "baseline", oF = pF.getBoundingClientRect().top - jF.getBoundingClientRect().top
        } finally {
          document.body.removeChild(HF)
        }
        const WF = {
          ascent: oF,
          height: vF,
          descent: vF - oF
        };
        return sF(WF) ? WF : null
      }(FF);
      if (jF) return jF;
      const pF = function(FF) {
        let jF = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? jF = new OffscreenCanvas(64, 64) : (0, iF.g)() && "function" === typeof document.createElement && (jF = document.createElement("canvas"), jF.width = 64, jF.height = 64);
          const pF = jF?.getContext("2d");
          if (!pF) return null;
          pF.font = FF;
          const HF = pF.measureText("Hg"),
            oF = Number(HF.actualBoundingBoxAscent ?? HF.fontBoundingBoxAscent),
            vF = Number(HF.actualBoundingBoxDescent ?? HF.fontBoundingBoxDescent),
            WF = {
              ascent: oF,
              height: oF + vF,
              descent: vF
            };
          return sF(WF) ? WF : null
        } catch {
          return null
        } finally {
          const FF = jF;
          "function" === typeof FF?.dispose && FF.dispose()
        }
      }(FF);
      return pF || function(FF) {
        const jF = Math.max(1, function(FF) {
            const jF = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(FF || ""));
            return jF ? Number(jF[1]) : 16
          }(FF)),
          pF = .8 * jF,
          HF = .2 * jF;
        return {
          ascent: pF,
          height: pF + HF,
          descent: HF
        }
      }(FF)
    }

    function sF(FF) {
      return Number.isFinite(FF.ascent) && Number.isFinite(FF.height) && Number.isFinite(FF.descent) && FF.height > 0
    }

    function ZF(FF) {
      if (FF.requestPointerLock) {
        const jF = FF.requestPointerLock();
        jF instanceof Promise ? jF.then((() => {
          FF.focus()
        })).catch((() => {})) : FF.focus()
      }
    }
    var yF = pF(42759),
      JF = pF(42701),
      RF = pF(42768),
      DF = pF(42775);
    class hF extends vF.ThinEngine {
      static get NpmPackage() {
        return gF.b.NpmPackage
      }
      static get Version() {
        return gF.b.Version
      }
      static get Instances() {
        return oF.e.Instances
      }
      static get LastCreatedEngine() {
        return oF.e.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return oF.e.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(FF) {
        return gF.b.DefaultLoadingScreenFactory(FF)
      }
      get _supportsHardwareTextureRescaling() {
        return !!hF._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, RF.b)(), (0, DF.d)(), super(FF, jF, pF, HF), this._performanceMonitor = new tF, this._drawCalls = new yF.c, FF && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(FF) {
        super._sharedInit(FF),
          function(FF, jF, pF) {
            FF._onCanvasFocus = () => {
              FF.onCanvasFocusObservable.notifyObservers(FF)
            }, FF._onCanvasBlur = () => {
              FF.onCanvasBlurObservable.notifyObservers(FF)
            }, FF._onCanvasContextMenu = jF => {
              FF.disableContextMenu && jF.preventDefault()
            }, jF.addEventListener("focus", FF._onCanvasFocus), jF.addEventListener("blur", FF._onCanvasBlur), jF.addEventListener("contextmenu", FF._onCanvasContextMenu), FF._onBlur = () => {
              FF.disablePerformanceMonitorInBackground && FF.performanceMonitor.disable(), FF._windowIsBackground = !0
            }, FF._onFocus = () => {
              FF.disablePerformanceMonitorInBackground && FF.performanceMonitor.enable(), FF._windowIsBackground = !1
            }, FF._onCanvasPointerOut = pF => {
              document.elementFromPoint(pF.clientX, pF.clientY) !== jF && FF.onCanvasPointerOutObservable.notifyObservers(pF)
            };
            const HF = FF.getHostWindow();
            HF && "function" === typeof HF.addEventListener && (HF.addEventListener("blur", FF._onBlur), HF.addEventListener("focus", FF._onFocus)), jF.addEventListener("pointerout", FF._onCanvasPointerOut), pF.doNotHandleTouchAction || function(FF) {
              FF && FF.setAttribute && (FF.setAttribute("touch-action", "none"), FF.style.touchAction = "none", FF.style.webkitTapHighlightColor = "transparent")
            }(jF), !gF.b.audioEngine && pF.audioEngine && gF.b.AudioEngineFactory && (gF.b.audioEngine = gF.b.AudioEngineFactory(FF.getRenderingCanvas(), FF.getAudioContext(), FF.getAudioDestination())), (0, iF.g)() && (FF._onFullscreenChange = () => {
              FF.isFullscreen = !!document.fullscreenElement, FF.isFullscreen && FF._pointerLockRequested && jF && ZF(jF)
            }, document.addEventListener("fullscreenchange", FF._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", FF._onFullscreenChange, !1), FF._onPointerLockChange = () => {
              FF.isPointerLock = document.pointerLockElement === jF
            }, document.addEventListener("pointerlockchange", FF._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", FF._onPointerLockChange, !1)), FF.enableOfflineSupport = void 0 !== gF.b.OfflineProviderFactory, FF._deterministicLockstep = !!pF.deterministicLockstep, FF._lockstepMaxSteps = pF.lockstepMaxSteps || 0, FF._timeStep = pF.timeStep || 1 / 60
          }(this, FF, this._creationOptions)
      }
      resizeImageBitmap(FF, jF, pF) {
        return function(FF, jF, pF, HF) {
          const oF = FF.createCanvas(pF, HF).getContext("2d");
          if (!oF) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return oF.drawImage(jF, 0, 0), oF.getImageData(0, 0, pF, HF).data
        }(this, FF, jF, pF)
      }
      async _createImageBitmapFromSource(FF, jF) {
        return await async function(FF, jF, pF) {
          return await new Promise(((HF, oF) => {
            const vF = new Image;
            vF.onload = () => {
              vF.decode().then((() => {
                FF.createImageBitmap(vF, pF).then((FF => {
                  HF(FF)
                }))
              }))
            }, vF.onerror = () => {
              oF(`Error loading image ${vF.src}`)
            }, vF.src = jF
          }))
        }(this, FF, jF)
      }
      switchFullscreen(FF) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(FF)
      }
      enterFullscreen(FF) {
        this.isFullscreen || (this._pointerLockRequested = FF, this._renderingCanvas && function(FF) {
          const jF = FF.requestFullscreen || FF.webkitRequestFullscreen;
          jF && jF.call(FF)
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
      setDirectViewport(FF, jF, pF, HF) {
        const oF = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(FF, jF, pF, HF), oF
      }
      scissorClear(FF, jF, pF, HF, oF) {
        this.enableScissor(FF, jF, pF, HF), this.clear(oF, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(FF) {
        const jF = this._gl.getAttachedShaders(FF);
        return jF ? this._gl.getShaderSource(jF[0]) : null
      }
      getFragmentShaderSource(FF) {
        const jF = this._gl.getAttachedShaders(FF);
        return jF ? this._gl.getShaderSource(jF[1]) : null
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
        return lF(FF)
      }
      enterPointerlock() {
        this._renderingCanvas && ZF(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      pY() {
        this._measureFps(), super.pY()
      }
      _deletePipelineContext(FF) {
        const jF = FF;
        jF && jF.program && jF.transformFeedback && (this.deleteTransformFeedback(jF.transformFeedback), jF.transformFeedback = null), super._deletePipelineContext(FF)
      }
      createShaderProgram(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        oF = oF || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const WF = super.createShaderProgram(FF, jF, pF, HF, oF, vF);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), WF
      }
      _createShaderProgram(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const vF = HF.createProgram();
        if (FF.program = vF, !vF) throw new Error("Unable to create program");
        if (HF.attachShader(vF, jF), HF.attachShader(vF, pF), this.Ys > 1 && oF) {
          const jF = this.createTransformFeedback();
          this.bindTransformFeedback(jF), this.setTranformFeedbackVaryings(vF, oF), FF.transformFeedback = jF
        }
        return HF.linkProgram(vF), this.Ys > 1 && oF && this.bindTransformFeedback(null), FF.context = HF, FF.vertexShader = jF, FF.fragmentShader = pF, FF.isParallelCompiled || this._finalizePipelineContext(FF), vF
      }
      _releaseTexture(FF) {
        super._releaseTexture(FF)
      }
      _releaseRenderTargetWrapper(FF) {
        super._releaseRenderTargetWrapper(FF);
        for (const jF of this.scenes) {
          for (const pF of jF.postProcesses) pF._outputTexture === FF && (pF._outputTexture = null);
          for (const pF of jF.cameras)
            for (const jF of pF._postProcesses) jF && jF._outputTexture === FF && (jF._outputTexture = null)
        }
      }
      _rescaleTexture(FF, jF, pF, HF, oF) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const vF = this.createRenderTargetTexture({
          width: jF.width,
          height: jF.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && hF._RescalePostProcessFactory && (this._rescalePostProcess = hF._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const WF = () => {
              this._rescalePostProcess.onApply = function(jF) {
                jF._bindTexture("textureSampler", FF)
              };
              let WF = pF;
              WF || (WF = this.scenes[this.scenes.length - 1]), WF.postProcessManager.directRender([this._rescalePostProcess], vF, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, jF, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, HF, 0, 0, jF.width, jF.height, 0), this.unBindFramebuffer(vF), vF.dispose(), oF && oF()
            },
            tF = this._rescalePostProcess.getEffect();
          tF ? tF.executeWhenCompiled(WF) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((FF => {
            FF.executeWhenCompiled(WF)
          }))
        }
      }
      wrapWebGLTexture(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const WF = new qF.d(FF, this._gl),
          tF = new HF.d(this, 15, !0);
        return tF._hardwareTexture = WF, tF.baseWidth = oF, tF.baseHeight = vF, tF.width = oF, tF.height = vF, tF.isReady = !0, tF.useMipMaps = jF, this.updateTextureSamplingMode(pF, tF), tF
      }
      updateWrappedWebGLTexture(FF, jF) {
        if (15 !== FF.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const HF of this._renderTargetWrapperCache)
          if (HF.textures?.includes(FF)) {
            if (HF.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (HF._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } FF._hardwareTexture = new qF.d(jF, this._gl), FF.isReady = !0, FF._cachedCoordinatesMode = null, FF._cachedWrapU = null, FF._cachedWrapV = null, FF._cachedWrapR = null, FF._cachedAnisotropicFilteringLevel = null;
        for (const HF in this._boundTexturesCache) this._boundTexturesCache[HF] === FF && (this._boundTexturesCache[HF] = null);
        this.updateTextureSamplingMode(FF.samplingMode, FF);
        const pF = this._gl;
        for (const HF of this._renderTargetWrapperCache) {
          if (HF.texture !== FF) continue;
          const oF = HF,
            vF = HF.samples,
            WF = vF > 1;
          oF._framebuffer && pF.deleteFramebuffer(oF._framebuffer), !WF && oF._depthStencilBuffer && (pF.deleteRenderbuffer(oF._depthStencilBuffer), oF._depthStencilBuffer = null);
          const tF = this._currentFramebuffer,
            KF = pF.createFramebuffer();
          this._bindUnboundFramebuffer(KF), pF.framebufferTexture2D(pF.FRAMEBUFFER, pF.COLOR_ATTACHMENT0, pF.TEXTURE_2D, jF, 0), WF || (oF._depthStencilBuffer = this._setupFramebufferDepthAttachments(HF._generateStencilBuffer, HF._generateDepthBuffer, HF.width, HF.height)), this._bindUnboundFramebuffer(tF), oF._framebuffer = KF, WF && (HF._samples = 1, this.updateRenderTargetTextureSampleCount(oF, vF))
        }
      }
      _uploadImageToTexture(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const oF = this._gl,
          vF = this._getWebGLTextureType(FF.type),
          WF = this._getInternalFormat(FF.format),
          tF = this._getRGBABufferInternalSizedFormat(FF.type, WF),
          KF = FF.isCube ? oF.TEXTURE_CUBE_MAP : oF.TEXTURE_2D;
        this._bindTextureDirectly(KF, FF, !0), this._unpackFlipY(FF.invertY);
        let zF = oF.TEXTURE_2D;
        FF.isCube && (zF = oF.TEXTURE_CUBE_MAP_POSITIVE_X + pF), oF.texImage2D(zF, HF, tF, WF, vF, jF), this._bindTextureDirectly(KF, null, !0)
      }
      updateTextureComparisonFunction(FF, jF) {
        if (1 === this.Ys) return void CF.e.Error("WebGL 1 does not support texture comparison.");
        const pF = this._gl;
        FF.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, FF, !0), 0 === jF ? (pF.texParameteri(pF.TEXTURE_CUBE_MAP, pF.TEXTURE_COMPARE_FUNC, 515), pF.texParameteri(pF.TEXTURE_CUBE_MAP, pF.TEXTURE_COMPARE_MODE, pF.NONE)) : (pF.texParameteri(pF.TEXTURE_CUBE_MAP, pF.TEXTURE_COMPARE_FUNC, jF), pF.texParameteri(pF.TEXTURE_CUBE_MAP, pF.TEXTURE_COMPARE_MODE, pF.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, FF, !0), 0 === jF ? (pF.texParameteri(pF.TEXTURE_2D, pF.TEXTURE_COMPARE_FUNC, 515), pF.texParameteri(pF.TEXTURE_2D, pF.TEXTURE_COMPARE_MODE, pF.NONE)) : (pF.texParameteri(pF.TEXTURE_2D, pF.TEXTURE_COMPARE_FUNC, jF), pF.texParameteri(pF.TEXTURE_2D, pF.TEXTURE_COMPARE_MODE, pF.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), FF._comparisonFunction = jF
      }
      createInstancesBuffer(FF) {
        const jF = this._gl.createBuffer();
        if (!jF) throw new Error("Unable to create instance buffer");
        const pF = new zF.c(jF);
        return pF.Nq = FF, this.bindArrayBuffer(pF), this._gl.bufferData(this._gl.ARRAY_BUFFER, FF, this._gl.DYNAMIC_DRAW), pF.references = 1, pF
      }
      deleteInstancesBuffer(FF) {
        this._gl.deleteBuffer(FF)
      }
      async _clientWaitAsync(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const HF = this._gl;
        return await new Promise(((oF, vF) => {
          (0, JF.f)((() => {
            const pF = HF.clientWaitSync(FF, jF, 0);
            if (pF == HF.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return pF != HF.TIMEOUT_EXPIRED
          }), oF, vF, pF)
        }))
      }
      _readPixelsAsync(FF, jF, pF, HF, oF, vF, WF) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const tF = this._gl,
          KF = tF.createBuffer();
        tF.bindBuffer(tF.PIXEL_PACK_BUFFER, KF), tF.bufferData(tF.PIXEL_PACK_BUFFER, WF.byteLength, tF.STREAM_READ), tF.readPixels(FF, jF, pF, HF, oF, vF, 0), tF.bindBuffer(tF.PIXEL_PACK_BUFFER, null);
        const zF = tF.fenceSync(tF.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return zF ? (tF.flush(), this._clientWaitAsync(zF, 0, 10).then((() => (tF.deleteSync(zF), tF.bindBuffer(tF.PIXEL_PACK_BUFFER, KF), tF.getBufferSubData(tF.PIXEL_PACK_BUFFER, 0, WF), tF.bindBuffer(tF.PIXEL_PACK_BUFFER, null), tF.deleteBuffer(KF), WF)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(FF, jF) {
            1 === oF.e.Instances.length && gF.b.audioEngine && (gF.b.audioEngine.dispose(), gF.b.audioEngine = null);
            const pF = FF.getHostWindow();
            pF && "function" === typeof pF.removeEventListener && (pF.removeEventListener("blur", FF._onBlur), pF.removeEventListener("focus", FF._onFocus)), jF && (jF.removeEventListener("focus", FF._onCanvasFocus), jF.removeEventListener("blur", FF._onCanvasBlur), jF.removeEventListener("pointerout", FF._onCanvasPointerOut), jF.removeEventListener("contextmenu", FF._onCanvasContextMenu)), (0, iF.g)() && (document.removeEventListener("fullscreenchange", FF._onFullscreenChange), document.removeEventListener("mozfullscreenchange", FF._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", FF._onFullscreenChange), document.removeEventListener("msfullscreenchange", FF._onFullscreenChange), document.removeEventListener("pointerlockchange", FF._onPointerLockChange), document.removeEventListener("mspointerlockchange", FF._onPointerLockChange), document.removeEventListener("mozpointerlockchange", FF._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", FF._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    hF.ALPHA_DISABLE = 0, hF.ALPHA_ADD = 1, hF.ALPHA_COMBINE = 2, hF.ALPHA_SUBTRACT = 3, hF.ALPHA_MULTIPLY = 4, hF.ALPHA_MAXIMIZED = 5, hF.ALPHA_ONEONE = 6, hF.ALPHA_PREMULTIPLIED = 7, hF.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, hF.ALPHA_INTERPOLATE = 9, hF.ALPHA_SCREENMODE = 10, hF.DELAYLOADSTATE_NONE = 0, hF.DELAYLOADSTATE_LOADED = 1, hF.DELAYLOADSTATE_LOADING = 2, hF.DELAYLOADSTATE_NOTLOADED = 4, hF.NEVER = 512, hF.ALWAYS = 519, hF.LESS = 513, hF.EQUAL = 514, hF.LEQUAL = 515, hF.GREATER = 516, hF.GEQUAL = 518, hF.NOTEQUAL = 517, hF.KEEP = 7680, hF.REPLACE = 7681, hF.INCR = 7682, hF.DECR = 7683, hF.INVERT = 5386, hF.INCR_WRAP = 34055, hF.DECR_WRAP = 34056, hF.TEXTURE_CLAMP_ADDRESSMODE = 0, hF.TEXTURE_WRAP_ADDRESSMODE = 1, hF.TEXTURE_MIRROR_ADDRESSMODE = 2, hF.TEXTUREFORMAT_ALPHA = 0, hF.TEXTUREFORMAT_LUMINANCE = 1, hF.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, hF.TEXTUREFORMAT_RGB = 4, hF.TEXTUREFORMAT_RGBA = 5, hF.TEXTUREFORMAT_RED = 6, hF.TEXTUREFORMAT_R = 6, hF.TEXTUREFORMAT_R16_UNORM = 33322, hF.TEXTUREFORMAT_RG16_UNORM = 33324, hF.TEXTUREFORMAT_RGB16_UNORM = 32852, hF.TEXTUREFORMAT_RGBA16_UNORM = 32859, hF.TEXTUREFORMAT_R16_SNORM = 36760, hF.TEXTUREFORMAT_RG16_SNORM = 36761, hF.TEXTUREFORMAT_RGB16_SNORM = 36762, hF.TEXTUREFORMAT_RGBA16_SNORM = 36763, hF.TEXTUREFORMAT_RG = 7, hF.TEXTUREFORMAT_RED_INTEGER = 8, hF.TEXTUREFORMAT_R_INTEGER = 8, hF.TEXTUREFORMAT_RG_INTEGER = 9, hF.TEXTUREFORMAT_RGB_INTEGER = 10, hF.TEXTUREFORMAT_RGBA_INTEGER = 11, hF.TEXTURETYPE_UNSIGNED_BYTE = 0, hF.TEXTURETYPE_UNSIGNED_INT = 0, hF.TEXTURETYPE_FLOAT = 1, hF.TEXTURETYPE_HALF_FLOAT = 2, hF.TEXTURETYPE_BYTE = 3, hF.TEXTURETYPE_SHORT = 4, hF.TEXTURETYPE_UNSIGNED_SHORT = 5, hF.TEXTURETYPE_INT = 6, hF.TEXTURETYPE_UNSIGNED_INTEGER = 7, hF.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, hF.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, hF.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, hF.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, hF.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, hF.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, hF.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, hF.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, hF.TEXTURE_NEAREST_SAMPLINGMODE = 1, hF.TEXTURE_BILINEAR_SAMPLINGMODE = 2, hF.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, hF.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, hF.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, hF.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, hF.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, hF.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, hF.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, hF.TEXTURE_NEAREST_LINEAR = 7, hF.TEXTURE_NEAREST_NEAREST = 1, hF.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, hF.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, hF.TEXTURE_LINEAR_LINEAR = 2, hF.TEXTURE_LINEAR_NEAREST = 12, hF.TEXTURE_EXPLICIT_MODE = 0, hF.TEXTURE_SPHERICAL_MODE = 1, hF.TEXTURE_PLANAR_MODE = 2, hF.TEXTURE_CUBIC_MODE = 3, hF.TEXTURE_PROJECTION_MODE = 4, hF.TEXTURE_SKYBOX_MODE = 5, hF.TEXTURE_INVCUBIC_MODE = 6, hF.TEXTURE_EQUIRECTANGULAR_MODE = 7, hF.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, hF.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, hF.SCALEMODE_FLOOR = 1, hF.SCALEMODE_NEAREST = 2, hF.SCALEMODE_CEILING = 3
  },
  42800: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(42757);
    class oF {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(FF) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = FF, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, FF && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, HF.c)(FF.format))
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
        const jF = this._textures[FF],
          pF = this._layerIndices?.[FF] ?? 0,
          HF = this._faceIndices?.[FF] ?? 0;
        return jF.isCube ? 6 * pF + HF : jF.is3D ? 0 : pF
      }
      get samples() {
        return this._samples
      }
      setSamples(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === FF && !pF) return FF;
        const HF = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, FF, jF) : this._engine.updateRenderTargetTextureSampleCount(this, FF);
        return this._samples = FF, HF
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(FF, jF, pF, HF, oF) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = FF, this._isCube = jF, this._size = pF, this._engine = HF, this._depthStencilTexture = null, this.label = oF
      }
      setTextures(FF) {
        Array.isArray(FF) ? this._textures = FF : this._textures = FF ? [FF] : null
      }
      setTexture(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[jF] !== FF && (this._textures[jF] && pF && this._textures[jF].dispose(), this._textures[jF] = FF)
      }
      setLayerAndFaceIndices(FF, jF) {
        this._layerIndices = FF, this._faceIndices = jF
      }
      setLayerAndFaceIndex() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== jF && jF >= 0 && (this._layerIndices[FF] = jF), void 0 !== pF && pF >= 0 && (this._faceIndices[FF] = pF)
      }
      createDepthStencilTexture() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          vF = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = pF, this._depthStencilTextureLabel = vF, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: jF,
          comparisonFunction: FF,
          generateStencil: pF,
          isCube: this._isCube,
          samples: HF,
          depthTextureFormat: oF,
          label: vF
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
          const jF = this.textures;
          if (jF && jF.length > 0) {
            let pF = !1,
              HF = jF.length,
              oF = -1;
            const vF = jF[jF.length - 1]._source;
            14 !== vF && 12 !== vF || (pF = !0, oF = jF[jF.length - 1].format, HF--);
            const WF = [],
              tF = [],
              KF = [],
              zF = [],
              CF = [],
              qF = [],
              gF = [],
              iF = {};
            for (let FF = 0; FF < HF; ++FF) {
              const pF = jF[FF];
              WF.push(pF.samplingMode), tF.push(pF.type), KF.push(pF.format);
              void 0 !== iF[pF.uniqueId] ? (zF.push(-1), gF.push(0)) : (iF[pF.uniqueId] = FF, pF.is2DArray ? (zF.push(35866), gF.push(pF.depth)) : pF.isCube ? (zF.push(34067), gF.push(0)) : pF.is3D ? (zF.push(32879), gF.push(pF.depth)) : (zF.push(3553), gF.push(0))), this._faceIndices && CF.push(this._faceIndices[FF] ?? 0), this._layerIndices && qF.push(this._layerIndices[FF] ?? 0)
            }
            const lF = {
                samplingModes: WF,
                generateMipMaps: jF[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: pF,
                depthTextureFormat: oF,
                types: tF,
                formats: KF,
                GKF: HF,
                targetTypes: zF,
                faceIndex: CF,
                layerIndex: qF,
                layerCounts: gF,
                label: this.label
              },
              sF = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            FF = this._engine.createMultipleRenderTarget(sF, lF);
            for (let ZF = 0; ZF < HF; ++ZF) {
              if (-1 !== zF[ZF]) continue;
              const pF = iF[jF[ZF].uniqueId];
              FF.setTexture(FF.textures[pF], ZF)
            }
          }
        } else {
          const jF = {};
          if (jF.generateDepthBuffer = this._generateDepthBuffer, jF.generateMipMaps = this.texture?.generateMipMaps ?? !1, jF.generateStencilBuffer = this._generateStencilBuffer, jF.samplingMode = this.texture?.samplingMode, jF.type = this.texture?.type, jF.format = this.texture?.format, jF.noColorAttachment = !this._textures, jF.label = this.label, this.isCube) FF = this._engine.createRenderTargetCubeTexture(this.width, jF);
          else {
            const pF = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            FF = this._engine.createRenderTargetTexture(pF, jF)
          }
          FF.texture && (FF.texture.isReady = !0)
        }
        return FF
      }
      _swapRenderTargetWrapper(FF) {
        if (this._textures && FF._textures)
          for (let jF = 0; jF < this._textures.length; ++jF) this._textures[jF]._swapAndDie(FF._textures[jF], !1), FF._textures[jF].isReady = !0;
        this._depthStencilTexture && FF._depthStencilTexture && (this._depthStencilTexture._swapAndDie(FF._depthStencilTexture), FF._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const FF = this._cloneRenderTargetWrapper();
        if (FF) {
          if (this._depthStencilTexture) {
            const jF = this._depthStencilTexture.samplingMode,
              pF = this._depthStencilTexture.format,
              HF = 2 === jF || 3 === jF || 11 === jF;
            FF.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, HF, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, pF, this._depthStencilTextureLabel)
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
  43202: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      static get ForceFullSceneLoadingForIncremental() {
        return HF._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(FF) {
        HF._ForceFullSceneLoadingForIncremental = FF
      }
      static get ShowLoadingScreen() {
        return HF._ShowLoadingScreen
      }
      static set ShowLoadingScreen(FF) {
        HF._ShowLoadingScreen = FF
      }
      static get loggingLevel() {
        return HF._LoggingLevel
      }
      static set loggingLevel(FF) {
        HF._LoggingLevel = FF
      }
      static get CleanBoneMatrixWeights() {
        return HF._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(FF) {
        HF._CleanBoneMatrixWeights = FF
      }
    }
    HF._ForceFullSceneLoadingForIncremental = !1, HF._ShowLoadingScreen = !0, HF._CleanBoneMatrixWeights = !1, HF._LoggingLevel = 0
  },
  42895: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    var HF = pF(41093);
    const oF = new Map;

    function vF(FF, jF) {
      (function(FF) {
        return oF.delete(FF)
      })(FF) && HF.e.Warn(`Extension with the name '${FF}' already exists`), oF.set(FF, jF)
    }

    function WF(FF, jF) {
      "image/ktx" !== jF && "image/ktx2" !== jF || (FF = ".ktx"), oF.has(FF) || (FF.endsWith(".ies") && vF(".ies", (async () => await pF.e(643).then((() => pF(55180))).then((FF => new FF._IESTextureLoader)))), FF.endsWith(".dds") && vF(".dds", (async () => await pF.e(641).then((() => pF(55189))).then((FF => new FF._DDSTextureLoader)))), FF.endsWith(".basis") && vF(".basis", (async () => await pF.e(644).then((() => pF(55195))).then((FF => new FF._BasisTextureLoader)))), FF.endsWith(".env") && vF(".env", (async () => await Promise.all([pF.e(645), pF.e(642)]).then((() => pF(55200))).then((FF => new FF._ENVTextureLoader)))), FF.endsWith(".hdr") && vF(".hdr", (async () => await pF.e(646).then((() => pF(55237))).then((FF => new FF._HDRTextureLoader)))), (FF.endsWith(".ktx") || FF.endsWith(".ktx2")) && (vF(".ktx", (async () => await pF.e(647).then((() => pF(55240))).then((FF => new FF._KTXTextureLoader)))), vF(".ktx2", (async () => await pF.e(647).then((() => pF(55240))).then((FF => new FF._KTXTextureLoader))))), FF.endsWith(".tga") && vF(".tga", (async () => await pF.e(648).then((() => pF(55250))).then((FF => new FF._TGATextureLoader)))), FF.endsWith(".exr") && vF(".exr", (async () => await pF.e(649).then((() => pF(55252))).then((FF => new FF._ExrTextureLoader)))));
      const HF = oF.get(FF);
      return HF ? Promise.resolve(HF(jF)) : null
    }
  },
  43224: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      e: () => zF
    });
    var HF = pF(43073),
      oF = pF(42838),
      vF = pF(39443);
    class WF extends HF.d {
      get ujF() {
        return this._subMaterials
      }
      set ujF(FF) {
        this._subMaterials = FF, this._hookArray(FF)
      }
      getChildren() {
        return this.ujF
      }
      constructor(FF, jF) {
        super(FF, jF, !0), this._waitingSubMaterialsUniqueIds = [], this.TE().addMultiMaterial(this), this.ujF = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(FF) {
        var jF = this;
        const pF = FF.push;
        FF.push = function() {
          for (var HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
          const WF = pF.apply(FF, oF);
          return jF._markAllSubMeshesAsTexturesDirty(), WF
        };
        const HF = FF.splice;
        FF.splice = (jF, pF) => {
          const oF = HF.call(FF, jF, pF ?? FF.length);
          return this._markAllSubMeshesAsTexturesDirty(), oF
        }
      }
      getSubMaterial(FF) {
        return FF < 0 || FF >= this.ujF.length ? this.TE().defaultMaterial : this.ujF[FF]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.ujF.map((FF => FF ? FF.getActiveTextures() : [])))
      }
      hasTexture(FF) {
        if (super.hasTexture(FF)) return !0;
        for (let jF = 0; jF < this.ujF.length; jF++)
          if (this.ujF[jF]?.hasTexture(FF)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(FF, jF, pF) {
        for (let HF = 0; HF < this.ujF.length; HF++) {
          const oF = this.ujF[HF];
          if (oF) {
            if (oF._storeEffectOnSubMeshes) {
              if (!oF.isReadyForSubMesh(FF, jF, pF)) return !1;
              continue
            }
            if (!oF.isReady(FF)) return !1
          }
        }
        return !0
      }
      clone(FF, jF) {
        const pF = new WF(FF, this.TE());
        for (let HF = 0; HF < this.ujF.length; HF++) {
          let oF;
          const vF = this.ujF[HF];
          oF = jF && vF ? vF.clone(FF + "-" + vF.name) : this.ujF[HF], pF.ujF.push(oF)
        }
        return pF
      }
      serialize() {
        const FF = {};
        FF.name = this.name, FF.id = this.id, FF.uniqueId = this.uniqueId, oF.c && (FF.tags = oF.c.GetTags(this)), FF.materialsUniqueIds = [], FF.materials = [];
        for (let jF = 0; jF < this.ujF.length; jF++) {
          const pF = this.ujF[jF];
          pF ? (FF.materialsUniqueIds.push(pF.uniqueId), FF.materials.push(pF.id)) : (FF.materialsUniqueIds.push(null), FF.materials.push(null))
        }
        return FF
      }
      dispose(FF, jF, pF) {
        const HF = this.TE();
        if (!HF) return;
        if (pF)
          for (let vF = 0; vF < this.ujF.length; vF++) {
            const pF = this.ujF[vF];
            pF && pF.dispose(FF, jF)
          }
        const oF = HF.multiMaterials.indexOf(this);
        oF >= 0 && HF.multiMaterials.splice(oF, 1), super.dispose(FF, jF)
      }
    }
    let tF = !1;

    function KF(FF, jF) {
      const pF = new WF(FF.name, jF);
      if (pF.id = FF.id, pF._loadedUniqueId = FF.uniqueId, oF.c && oF.c.AddTagsTo(pF, FF.tags), FF.materialsUniqueIds) pF._waitingSubMaterialsUniqueIds = FF.materialsUniqueIds;
      else
        for (const HF of FF.materials) pF.ujF.push(jF.getLastMaterialById(HF));
      return pF
    }

    function zF() {
      tF || (tF = !0, WF.ParseMultiMaterial = KF, (0, vF.d)("BABYLON.MultiMaterial", WF))
    }
  },
  43017: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    var HF, oF, vF = pF(39410);
    ! function(FF) {
      FF[FF.LOCAL = 0] = "LOCAL", FF[FF.WORLD = 1] = "WORLD", FF[FF.BONE = 2] = "BONE"
    }(HF || (HF = {}));
    class WF {}
    WF.X = new vF.q(1, 0, 0), WF.Y = new vF.q(0, 1, 0), WF.Z = new vF.q(0, 0, 1),
      function(FF) {
        FF[FF.X = 0] = "X", FF[FF.Y = 1] = "Y", FF[FF.Z = 2] = "Z"
      }(oF || (oF = {}))
  },
  42805: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      f: () => zF
    });
    var HF = pF(39410);
    const oF = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      vF = [() => 1, FF => FF.y, FF => FF.z, FF => FF.x, FF => FF.x * FF.y, FF => FF.y * FF.z, FF => 3 * FF.z * FF.z - 1, FF => FF.x * FF.z, FF => FF.x * FF.x - FF.y * FF.y],
      WF = (FF, jF) => oF[FF] * vF[FF](jF),
      tF = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class KF {
      constructor() {
        this.preScaled = !1, this.l00 = HF.q.Zero(), this.l1_1 = HF.q.Zero(), this.l10 = HF.q.Zero(), this.l11 = HF.q.Zero(), this.l2_2 = HF.q.Zero(), this.l2_1 = HF.q.Zero(), this.l20 = HF.q.Zero(), this.l21 = HF.q.Zero(), this.l22 = HF.q.Zero()
      }
      addLight(FF, jF, pF) {
        HF.m.wl[0].set(jF.r, jF.g, jF.b);
        const oF = HF.m.wl[0],
          vF = HF.m.wl[1];
        oF.scaleToRef(pF, vF), vF.scaleToRef(WF(0, FF), HF.m.wl[2]), this.l00.addInPlace(HF.m.wl[2]), vF.scaleToRef(WF(1, FF), HF.m.wl[2]), this.l1_1.addInPlace(HF.m.wl[2]), vF.scaleToRef(WF(2, FF), HF.m.wl[2]), this.l10.addInPlace(HF.m.wl[2]), vF.scaleToRef(WF(3, FF), HF.m.wl[2]), this.l11.addInPlace(HF.m.wl[2]), vF.scaleToRef(WF(4, FF), HF.m.wl[2]), this.l2_2.addInPlace(HF.m.wl[2]), vF.scaleToRef(WF(5, FF), HF.m.wl[2]), this.l2_1.addInPlace(HF.m.wl[2]), vF.scaleToRef(WF(6, FF), HF.m.wl[2]), this.l20.addInPlace(HF.m.wl[2]), vF.scaleToRef(WF(7, FF), HF.m.wl[2]), this.l21.addInPlace(HF.m.wl[2]), vF.scaleToRef(WF(8, FF), HF.m.wl[2]), this.l22.addInPlace(HF.m.wl[2])
      }
      scaleInPlace(FF) {
        this.l00.scaleInPlace(FF), this.l1_1.scaleInPlace(FF), this.l10.scaleInPlace(FF), this.l11.scaleInPlace(FF), this.l2_2.scaleInPlace(FF), this.l2_1.scaleInPlace(FF), this.l20.scaleInPlace(FF), this.l21.scaleInPlace(FF), this.l22.scaleInPlace(FF)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(tF[0]), this.l1_1.scaleInPlace(tF[1]), this.l10.scaleInPlace(tF[2]), this.l11.scaleInPlace(tF[3]), this.l2_2.scaleInPlace(tF[4]), this.l2_1.scaleInPlace(tF[5]), this.l20.scaleInPlace(tF[6]), this.l21.scaleInPlace(tF[7]), this.l22.scaleInPlace(tF[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(oF[0]), this.l1_1.scaleInPlace(oF[1]), this.l10.scaleInPlace(oF[2]), this.l11.scaleInPlace(oF[3]), this.l2_2.scaleInPlace(oF[4]), this.l2_1.scaleInPlace(oF[5]), this.l20.scaleInPlace(oF[6]), this.l21.scaleInPlace(oF[7]), this.l22.scaleInPlace(oF[8])
      }
      updateFromArray(FF) {
        return HF.q.FromArrayToRef(FF[0], 0, this.l00), HF.q.FromArrayToRef(FF[1], 0, this.l1_1), HF.q.FromArrayToRef(FF[2], 0, this.l10), HF.q.FromArrayToRef(FF[3], 0, this.l11), HF.q.FromArrayToRef(FF[4], 0, this.l2_2), HF.q.FromArrayToRef(FF[5], 0, this.l2_1), HF.q.FromArrayToRef(FF[6], 0, this.l20), HF.q.FromArrayToRef(FF[7], 0, this.l21), HF.q.FromArrayToRef(FF[8], 0, this.l22), this
      }
      updateFromFloatsArray(FF) {
        return HF.q.FromFloatsToRef(FF[0], FF[1], FF[2], this.l00), HF.q.FromFloatsToRef(FF[3], FF[4], FF[5], this.l1_1), HF.q.FromFloatsToRef(FF[6], FF[7], FF[8], this.l10), HF.q.FromFloatsToRef(FF[9], FF[10], FF[11], this.l11), HF.q.FromFloatsToRef(FF[12], FF[13], FF[14], this.l2_2), HF.q.FromFloatsToRef(FF[15], FF[16], FF[17], this.l2_1), HF.q.FromFloatsToRef(FF[18], FF[19], FF[20], this.l20), HF.q.FromFloatsToRef(FF[21], FF[22], FF[23], this.l21), HF.q.FromFloatsToRef(FF[24], FF[25], FF[26], this.l22), this
      }
      static FromArray(FF) {
        return (new KF).updateFromArray(FF)
      }
      static FromPolynomial(FF) {
        const jF = new KF;
        return jF.l00 = FF.xx.scale(.376127).add(FF.yy.scale(.376127)).add(FF.zz.scale(.376126)), jF.l1_1 = FF.y.scale(.977204), jF.l10 = FF.z.scale(.977204), jF.l11 = FF.x.scale(.977204), jF.l2_2 = FF.xy.scale(1.16538), jF.l2_1 = FF.yz.scale(1.16538), jF.l20 = FF.zz.scale(1.34567).subtract(FF.xx.scale(.672834)).subtract(FF.yy.scale(.672834)), jF.l21 = FF.zx.scale(1.16538), jF.l22 = FF.xx.scale(1.16538).subtract(FF.yy.scale(1.16538)), jF.l1_1.scaleInPlace(-1), jF.l11.scaleInPlace(-1), jF.l2_1.scaleInPlace(-1), jF.l21.scaleInPlace(-1), jF.scaleInPlace(Math.PI), jF
      }
    }
    class zF {
      constructor() {
        this.x = HF.q.Zero(), this.y = HF.q.Zero(), this.z = HF.q.Zero(), this.xx = HF.q.Zero(), this.yy = HF.q.Zero(), this.zz = HF.q.Zero(), this.xy = HF.q.Zero(), this.yz = HF.q.Zero(), this.zx = HF.q.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = KF.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(FF) {
        HF.m.wl[0].FpF(FF.r, FF.g, FF.b);
        const jF = HF.m.wl[0];
        this.xx.addInPlace(jF), this.yy.addInPlace(jF), this.zz.addInPlace(jF)
      }
      scaleInPlace(FF) {
        this.x.scaleInPlace(FF), this.y.scaleInPlace(FF), this.z.scaleInPlace(FF), this.xx.scaleInPlace(FF), this.yy.scaleInPlace(FF), this.zz.scaleInPlace(FF), this.yz.scaleInPlace(FF), this.zx.scaleInPlace(FF), this.xy.scaleInPlace(FF)
      }
      updateFromHarmonics(FF) {
        return this._harmonics = FF, this.x.wT(FF.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.wT(FF.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.wT(FF.l10), this.z.scaleInPlace(1.02333), this.xx.wT(FF.l00), HF.m.wl[0].wT(FF.l20).scaleInPlace(.247708), HF.m.wl[1].wT(FF.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).ZKF(HF.m.wl[0]).addInPlace(HF.m.wl[1]), this.yy.wT(FF.l00), this.yy.scaleInPlace(.886277).ZKF(HF.m.wl[0]).ZKF(HF.m.wl[1]), this.zz.wT(FF.l00), HF.m.wl[0].wT(FF.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(HF.m.wl[0]), this.yz.wT(FF.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.wT(FF.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.wT(FF.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(FF) {
        return (new zF).updateFromHarmonics(FF)
      }
      static FromArray(FF) {
        const jF = new zF;
        return HF.q.FromArrayToRef(FF[0], 0, jF.x), HF.q.FromArrayToRef(FF[1], 0, jF.y), HF.q.FromArrayToRef(FF[2], 0, jF.z), HF.q.FromArrayToRef(FF[3], 0, jF.xx), HF.q.FromArrayToRef(FF[4], 0, jF.yy), HF.q.FromArrayToRef(FF[5], 0, jF.zz), HF.q.FromArrayToRef(FF[6], 0, jF.yz), HF.q.FromArrayToRef(FF[7], 0, jF.zx), HF.q.FromArrayToRef(FF[8], 0, jF.xy), jF
      }
    }
  },
  43213: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => LF,
      f: () => fF
    });
    var HF = pF(42813),
      oF = pF(39429),
      vF = pF(39410),
      WF = pF(42944),
      tF = pF(43197),
      KF = pF(43220),
      zF = pF(42938),
      CF = pF(43092),
      qF = pF(42934);
    class gF {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new vF.q(0, 0, 0), this._diffPositionForCollisions = new vF.q(0, 0, 0), this._collisionResponse = !0
      }
    }
    var iF, lF, sF, ZF = pF(42697),
      yF = pF(42882),
      JF = pF(43104),
      RF = pF(39509),
      DF = pF(39416),
      hF = pF(43017),
      bF = pF(41093),
      OF = pF(42815),
      YF = pF(42709),
      XF = pF(39443);

    function QF(FF, jF) {
      return FF - Math.floor(FF / jF) * jF
    }

    function mF(FF, jF, pF) {
      FF instanceof Float32Array ? vF.e.FromArrayToRef(FF, jF, pF) : pF.FpF((0, yF.c)(FF[jF]), (0, yF.c)(FF[jF + 1]), (0, yF.c)(FF[jF + 2]), (0, yF.c)(FF[jF + 3]), (0, yF.c)(FF[jF + 4]), (0, yF.c)(FF[jF + 5]), (0, yF.c)(FF[jF + 6]), (0, yF.c)(FF[jF + 7]), (0, yF.c)(FF[jF + 8]), (0, yF.c)(FF[jF + 9]), (0, yF.c)(FF[jF + 10]), (0, yF.c)(FF[jF + 11]), (0, yF.c)(FF[jF + 12]), (0, yF.c)(FF[jF + 13]), (0, yF.c)(FF[jF + 14]), (0, yF.c)(FF[jF + 15]))
    }

    function IF(FF, jF, pF, HF, oF, tF, KF, zF, CF) {
      const qF = pF.texture,
        gF = qF?.getInternalTexture(),
        iF = gF?._bufferView;
      if (!(iF instanceof Float32Array) && !(iF instanceof Uint16Array)) return bF.e.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const lF = qF.getSize(),
        sF = function(FF, jF) {
          const pF = FF.y - FF.x + 1,
            HF = jF * FF.w / pF,
            oF = HF < 1 ? 0 : 1,
            vF = pF - oF;
          let WF = QF(HF - Math.floor(HF), 1) * vF;
          return WF = QF(WF + FF.z, vF), Math.floor(WF) + FF.x + oF
        }(HF, pF.time);
      if (!isFinite(sF) || sF < 0 || sF >= lF.height) return bF.e.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const ZF = vF.m.wl[0],
        yF = vF.m.Matrix[0],
        JF = vF.m.Matrix[1],
        RF = sF * lF.width * 4,
        DF = jF === WF.j.NormalKind ? vF.q.TransformNormalFromFloatsToRef : vF.q.TransformCoordinatesFromFloatsToRef;
      for (let vF = 0, WF = 0; vF < FF.length; vF += 3, WF += 4) {
        let jF, pF;
        for (yF.reset(), jF = 0; jF < 4 && jF < CF; jF++) pF = tF[WF + jF], pF > 0 && (mF(iF, RF + 16 * Math.floor(oF[WF + jF]), JF), JF.scaleAndAddToRef(pF, yF));
        if (KF && zF)
          for (jF = 0; jF < 4 && jF + 4 < CF; jF++) pF = zF[WF + jF], pF > 0 && (mF(iF, RF + 16 * Math.floor(KF[WF + jF]), JF), JF.scaleAndAddToRef(pF, yF));
        DF(FF[vF], FF[vF + 1], FF[vF + 2], yF, ZF), ZF.toArray(FF, vF)
      }
      return !0
    }
    class MF {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = vF.q.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class TF {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new MF, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new gF, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let LF = (() => {
        var FF;
        let jF, gF = KF.d,
          iF = [];
        return FF = class extends gF {
          static get BILLBOARDMODE_NONE() {
            return KF.d.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return KF.d.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return KF.d.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return KF.d.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return KF.d.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return KF.d.BILLBOARDMODE_USE_POSITION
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
          set Eg(FF) {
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
            const jF = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = FF, (1 === jF && 1 !== FF || 1 !== jF && 1 === FF) && this._markSubMeshesAsDirty((FF => {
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
            this._internalAbstractMeshDataInfo._material !== FF && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = FF, FF && FF.meshMap && (FF.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.hY && (this.resetDrawCache(void 0, null == FF), this._unBindEffect()))
          }
          getMaterialForRenderPass(FF) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[FF]
          }
          setMaterialForRenderPass(FF, jF) {
            this.resetDrawCache(FF), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const pF = this._internalAbstractMeshDataInfo._materialForRenderPass[FF];
            pF?.meshMap?.[this.uniqueId] && (pF.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[FF] = jF, jF && jF.meshMap && (jF.meshMap[this.uniqueId] = this)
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
            const jF = this._internalAbstractMeshDataInfo._skeleton;
            jF && jF.needInitialSkinMatrix && jF._unregisterMeshWithPoseMatrix(this), FF && FF.needInitialSkinMatrix && FF._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = FF, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(jF) {
            var pF;
            let HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(jF, HF, !1), pF = this, this._internalAbstractMeshDataInfo = new TF, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = FF.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new oF.d, this.onCollisionPositionChangeObservable = new oF.d, this.onMaterialChangedObservable = new oF.d, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.gZ = FF.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = RF.e.Red(), this.outlineWidth = .02, this.overlayColor = RF.e.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.Sl = !1, this.ul = !1, this.actionManager = null, this.ellipsoid = new vF.q(.5, 1, .5), this.ellipsoidOffset = new vF.q(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new RF.h(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                pB: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new oF.d, this._onCollisionPositionChange = function(FF, jF) {
                let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                jF.subtractToRef(pF._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, pF._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), pF._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > YF.b.CollisionsEpsilon && pF.position.addInPlace(pF._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), HF && pF.onCollideObservable.notifyObservers(HF), pF.onCollisionPositionChangeObservable.notifyObservers(pF.position)
              }, HF = this.TE(), this.layerMask = HF.defaultRenderableLayerMask, HF.ZvF(this), this._resyncLightSources(), this._uniformBuffer = new qF.c(this.TE().Gl(), void 0, void 0, jF, !this.TE().Gl().isWebGPU), this._buildUniformLayout(), HF.performancePriority) {
              case 2:
                this.ul = !0;
              case 1:
                this.Sl = !0, this.gZ = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(FF) {
            const jF = this._uniformBuffer;
            jF.djF("world", FF), jF.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), jF.update()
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
            let jF = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            jF += ", # of submeshes: " + (this.hY ? this.hY.length : 0);
            const pF = this._internalAbstractMeshDataInfo._skeleton;
            return pF && (jF += ", skeleton: " + pF.name), FF && (jF += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], jF += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.pB ? "YES" : "NO")), jF
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== KF.d.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(FF) {
            let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (jF || this.actionManager.isRecursive)) {
              if (!FF) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(FF)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(FF, !1) : null
          }
          _releaseRenderPassId(FF) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.hY) {
              for (const FF of this.hY) FF._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const FF of this.TE().lights) FF.isEnabled() && FF.canAffectMesh(this) && this._lightSources.push(FF);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(FF) {
            const jF = FF.isEnabled() && FF.canAffectMesh(this),
              pF = this._lightSources.indexOf(FF);
            let HF = !1;
            if (-1 === pF) {
              if (!jF) return;
              this._lightSources.push(FF)
            } else {
              if (jF) return;
              HF = !0, this._lightSources.splice(pF, 1)
            }
            this._markSubMeshesAsLightDirty(HF)
          }
          _unBindEffect() {
            for (const FF of this.hY) FF.setEffect(null)
          }
          _removeLightSource(FF, jF) {
            const pF = this._lightSources.indexOf(FF); - 1 !== pF && (this._lightSources.splice(pF, 1), this._markSubMeshesAsLightDirty(jF))
          }
          _markSubMeshesAsDirty(FF) {
            if (this.hY)
              for (const jF of this.hY)
                for (let pF = 0; pF < jF._drawWrappers.length; ++pF) {
                  const HF = jF._drawWrappers[pF];
                  HF && HF.defines && HF.defines.markAllAsDirty && FF(HF.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((jF => jF.markAsLightDirty(FF)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((FF => FF.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((FF => FF.markAsMiscDirty()))
          }
          AHF(FF) {
            return this._currentRenderId = Number.MAX_VALUE, super.AHF(FF), this._isDirty = !0, this
          }
          resetDrawCache(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.hY)
              for (const pF of this.hY) pF.resetDrawCache(FF, jF)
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
          DvF() {
            return null
          }
          getVerticesData(FF) {
            return null
          }
          setVerticesData(FF, jF, pF, HF) {
            return this
          }
          updateVerticesData(FF, jF, pF, HF) {
            return this
          }
          setIndices(FF, jF) {
            return this
          }
          isVerticesDataPresent(FF) {
            return !1
          }
          KU() {
            return this._masterMesh ? this._masterMesh.KU() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.KU()
          }
          setBoundingInfo(FF) {
            return this._boundingInfo = FF, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(FF, jF, pF) {
            return this._boundingInfo = new CF.d(FF, jF, pF), this._boundingInfo
          }
          normalizeToUnitCube() {
            let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              pF = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(FF, jF, pF)
          }
          get useBones() {
            return this.skeleton && this.TE().skeletonsEnabled && this.isVerticesDataPresent(WF.j.MatricesIndicesKind) && this.isVerticesDataPresent(WF.j.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(FF) {}
          _activate(FF, jF) {
            return this._renderId = FF, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === KF.d.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get uE() {
            return !1
          }
          get BKF() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(FF, jF, pF) {
            return this.position.addInPlace(this.calcMovePOV(FF, jF, pF)), this
          }
          calcMovePOV(FF, jF, pF) {
            const HF = new vF.e;
            (this.rotationQuaternion ? this.rotationQuaternion : vF.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(HF);
            const oF = vF.q.Zero(),
              WF = this.definedFacingForward ? -1 : 1;
            return vF.q.TransformCoordinatesFromFloatsToRef(FF * WF, jF, pF * WF, HF, oF), oF
          }
          rotatePOV(FF, jF, pF) {
            return this.rotation.addInPlace(this.calcRotatePOV(FF, jF, pF)), this
          }
          calcRotatePOV(FF, jF, pF) {
            const HF = this.definedFacingForward ? 1 : -1;
            return new vF.q(FF * HF, jF, pF * HF)
          }
          _refreshBoundingInfo(FF, jF) {
            if (FF) {
              const pF = (0, JF.f)(FF, 0, this.getTotalVertices(), jF);
              this._boundingInfo ? this._boundingInfo.reConstruct(pF.minimum, pF.maximum) : this._boundingInfo = new CF.d(pF.minimum, pF.maximum)
            }
            if (this.hY)
              for (let pF = 0; pF < this.hY.length; pF++) this.hY[pF].refreshBoundingInfo(FF);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(FF) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(FF.minimum, FF.maximum) : this._boundingInfo = new CF.d(FF.minimum, FF.maximum), this.hY)
              for (let jF = 0; jF < this.hY.length; jF++) this.hY[jF].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(FF, jF, pF, HF, oF, tF, KF) {
            ! function(FF, jF, pF, HF, oF, tF, KF) {
              const zF = vF.m.wl[0],
                CF = vF.m.Matrix[0],
                qF = vF.m.Matrix[1],
                gF = jF === WF.j.NormalKind ? vF.q.TransformNormalFromFloatsToRef : vF.q.TransformCoordinatesFromFloatsToRef;
              for (let WF = 0, iF = 0; WF < FF.length; WF += 3, iF += 4) {
                let jF, lF;
                for (CF.reset(), jF = 0; jF < 4; jF++) lF = oF[iF + jF], lF > 0 && (vF.e.FromFloat32ArrayToRefScaled(pF, Math.floor(16 * HF[iF + jF]), lF, qF), CF.addToSelf(qF));
                if (tF && KF)
                  for (jF = 0; jF < 4; jF++) lF = KF[iF + jF], lF > 0 && (vF.e.FromFloat32ArrayToRefScaled(pF, Math.floor(16 * tF[iF + jF]), lF, qF), CF.addToSelf(qF));
                gF(FF[WF], FF[WF + 1], FF[WF + 2], CF, zF), zF.toArray(FF, WF)
              }
            }(FF, jF, pF, HF, oF, tF, KF)
          }
          _getData(jF, pF) {
            let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WF.j.PositionKind;
            const oF = jF.cache,
              tF = FF => {
                if (oF) {
                  const jF = oF._vertexData || (oF._vertexData = {});
                  return jF[FF] || this.copyVerticesData(FF, jF), jF[FF]
                }
                return this.getVerticesData(FF)
              };
            if (pF || (pF = tF(HF)), !pF) return null;
            oF ? (oF._outputData ? oF._outputData.set(pF) : oF._outputData = new Float32Array(pF), pF = oF._outputData) : (jF.applyMorph && this.morphTargetManager || jF.applySkeleton && this.skeleton || jF.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (pF = pF.slice()), jF.applyMorph && this.morphTargetManager && function(FF, jF, pF) {
              let HF;
              switch (jF) {
                case WF.j.PositionKind:
                  HF = FF => FF.getPositions();
                  break;
                case WF.j.NormalKind:
                  HF = FF => FF.getNormals();
                  break;
                case WF.j.TangentKind:
                  HF = FF => FF.getTangents();
                  break;
                case WF.j.UVKind:
                  HF = FF => FF.getUVs();
                  break;
                case WF.j.UV2Kind:
                  HF = FF => FF.getUV2s();
                  break;
                case WF.j.ColorKind:
                  HF = FF => FF.getColors();
                  break;
                default:
                  return
              }
              for (let oF = 0; oF < FF.length; oF++) {
                let jF = FF[oF];
                for (let vF = 0; vF < pF.numTargets; vF++) {
                  const WF = pF.getTarget(vF),
                    tF = WF.influence;
                  if (0 !== tF) {
                    const pF = HF(WF);
                    pF && (jF += (pF[oF] - FF[oF]) * tF)
                  }
                }
                FF[oF] = jF
              }
            }(pF, HF, this.morphTargetManager);
            const KF = this.bakedVertexAnimationManager;
            let zF = !1;
            if (jF.applyBakedVertexAnimation && KF?.isEnabled) {
              const FF = tF(WF.j.MatricesIndicesKind),
                oF = tF(WF.j.MatricesWeightsKind);
              if (oF && FF) {
                const vF = this.numBoneInfluencers > 4,
                  CF = vF ? tF(WF.j.MatricesIndicesExtraKind) : null,
                  qF = vF ? tF(WF.j.MatricesWeightsExtraKind) : null;
                zF = IF(pF, HF, KF, jF.bakedVertexAnimationSettings ?? KF.animationParameters, FF, oF, CF, qF, this.numBoneInfluencers)
              }
            }
            if (!zF && jF.applySkeleton && this.skeleton) {
              const jF = tF(WF.j.MatricesIndicesKind),
                oF = tF(WF.j.MatricesWeightsKind);
              if (oF && jF) {
                const vF = this.numBoneInfluencers > 4,
                  KF = vF ? tF(WF.j.MatricesIndicesExtraKind) : null,
                  zF = vF ? tF(WF.j.MatricesWeightsExtraKind) : null,
                  CF = this.skeleton.getTransformMatrices(this);
                FF._ApplySkeleton(pF, HF, CF, jF, oF, KF, zF)
              }
            }
            if (!1 !== jF.updatePositionsArray && HF === WF.j.PositionKind) {
              const FF = this._internalAbstractMeshDataInfo._positions || [],
                jF = FF.length;
              if (FF.length = pF.length / 3, jF < FF.length)
                for (let pF = jF; pF < FF.length; pF++) FF[pF] = new vF.q;
              for (let HF = 0, oF = 0; HF < FF.length; HF++, oF += 3) FF[HF].FpF(pF[oF], pF[oF + 1], pF[oF + 2]);
              this._internalAbstractMeshDataInfo._positions = FF
            }
            return pF
          }
          getNormalsData() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: FF,
              applyMorph: jF,
              updatePositionsArray: !1
            }, null, WF.j.NormalKind)
          }
          Y_() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: FF,
              applyMorph: jF,
              updatePositionsArray: !1
            }, pF, WF.j.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new CF.d(vF.q.Zero(), vF.q.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(FF) {
            if (!this.hY) return this;
            const jF = this.hY.length;
            for (let pF = 0; pF < jF; pF++) {
              const HF = this.hY[pF];
              (jF > 1 || !HF.IsGlobal) && HF.updateBoundingInfo(FF)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.ul || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(FF) {
            return this.KU().isInFrustum(FF, this.cullingStrategy)
          }
          isCompletelyInFrustum(FF) {
            return this.KU().isCompletelyInFrustum(FF)
          }
          VKF(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              pF = arguments.length > 2 ? arguments[2] : void 0;
            const HF = this.KU(),
              oF = FF.KU();
            if (HF.intersects(oF, jF)) return !0;
            if (pF)
              for (const vF of this.getChildMeshes())
                if (vF.VKF(FF, jF, !0)) return !0;
            return !1
          }
          intersectsPoint(FF) {
            return this.KU().intersectsPoint(FF)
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
            let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const pF = this.TE().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = pF.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, pF.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, FF, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, jF), this
          }
          _collideForSubMesh(FF, jF, pF) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!FF._lastColliderWorldVertices || !FF._lastColliderTransformMatrix.equals(jF)) {
              FF._lastColliderTransformMatrix = jF.clone(), FF._lastColliderWorldVertices = [], FF._trianglePlanes = [];
              const pF = FF.verticesStart,
                HF = FF.verticesStart + FF.verticesCount;
              for (let oF = pF; oF < HF; oF++) FF._lastColliderWorldVertices.push(vF.q.TransformCoordinates(this._positions[oF], jF))
            }
            return pF._collide(FF._trianglePlanes, FF._lastColliderWorldVertices, this.DvF(), FF.indexStart, FF.indexStart + FF.indexCount, FF.verticesStart, !!FF.rl(), this, this._shouldConvertRHS(), 7 === FF.rl()?.fillMode), this
          }
          _processCollisionsForSubMeshes(FF, jF) {
            const pF = this._scene.getCollidingSubMeshCandidates(this, FF),
              HF = pF.length;
            for (let oF = 0; oF < HF; oF++) {
              const vF = pF.data[oF];
              HF > 1 && !vF._checkCollision(FF) || this._collideForSubMesh(vF, jF, FF)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(FF) {
            if (!this.KU()._checkCollision(FF)) return this;
            const jF = vF.m.Matrix[0],
              pF = vF.m.Matrix[1];
            return vF.e.ScalingToRef(1 / FF._radius.x, 1 / FF._radius.y, 1 / FF._radius.z, jF), this.worldMatrixFromCache.multiplyToRef(jF, pF), this._processCollisionsForSubMeshes(FF, pF), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(FF, jF, pF) {
            let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              oF = arguments.length > 4 ? arguments[4] : void 0,
              WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const tF = new zF.d,
              KF = this.getClassName(),
              CF = "InstancedLinesMesh" === KF || "LinesMesh" === KF || "GreasedLineMesh" === KF ? this.intersectionThreshold : 0,
              qF = this.KU();
            if (!this.hY) return tF;
            if (!WF && (!FF.intersectsSphere(qF.DKF, CF) || !FF.intersectsBox(qF.boundingBox, CF))) return tF;
            if (HF) return tF.hit = !WF, tF.pickedMesh = WF ? null : this, tF.distance = WF ? 0 : vF.q.Distance(FF.origin, qF.DKF.center), tF.subMeshId = 0, tF;
            if (!this._generatePointsArray()) return tF;
            let gF = null;
            const iF = this._scene.getIntersectingSubMeshCandidates(this, FF),
              lF = iF.length;
            let sF = !1;
            for (let vF = 0; vF < lF; vF++) {
              const FF = iF.data[vF].rl();
              if (FF && (7 == FF.fillMode || 0 == FF.fillMode || 1 == FF.fillMode || 2 == FF.fillMode || 4 == FF.fillMode)) {
                sF = !0;
                break
              }
            }
            if (!sF) return tF.hit = !0, tF.pickedMesh = this, tF.distance = vF.q.Distance(FF.origin, qF.DKF.center), tF.subMeshId = -1, tF;
            for (let vF = 0; vF < lF; vF++) {
              const HF = iF.data[vF];
              if (lF > 1 && !WF && !HF.canIntersects(FF)) continue;
              const oF = HF.intersects(FF, this._positions, this.DvF(), jF, pF);
              if (oF && (jF || !gF || oF.distance < gF.distance) && (gF = oF, gF.subMeshId = HF._id, gF._internalSubMeshId = vF, jF)) break
            }
            if (gF) {
              const jF = oF ?? this.getWorldMatrix(),
                pF = vF.m.wl[0],
                HF = vF.m.wl[1];
              vF.q.TransformCoordinatesToRef(FF.origin, jF, pF), FF.direction.scaleToRef(gF.distance, HF);
              const WF = vF.q.TransformNormal(HF, jF).addInPlace(pF);
              return tF.hit = !0, tF.distance = vF.q.Distance(pF, WF), tF.pickedPoint = WF, tF.pickedMesh = this, tF.bu = gF.bu || 0, tF.bv = gF.bv || 0, tF.subMeshFaceId = gF.faceId, tF.faceId = gF.faceId + iF.data[gF._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), tF.subMeshId = gF.subMeshId, tF
            }
            return tF
          }
          clone(FF, jF, pF) {
            return null
          }
          releaseSubMeshes() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.hY)
              for (; this.hY.length;) this.hY[0].dispose(FF);
            else this.hY = [];
            return this
          }
          dispose(FF) {
            let jF, pF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const HF = this.TE();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), HF.freeActiveMeshes(), HF.freeRenderingGroups(), HF.renderingManager.maintainStateBetweenFrames && HF.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((FF => FF !== this && FF.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), jF = 0; jF < this._intersectionsInProgress.length; jF++) {
              const FF = this._intersectionsInProgress[jF],
                pF = FF._intersectionsInProgress.indexOf(this);
              FF._intersectionsInProgress.splice(pF, 1)
            }
            this._intersectionsInProgress.length = 0;
            const oF = HF.lights;
            for (const WF of oF) {
              let FF = WF.includedOnlyMeshes.indexOf(this); - 1 !== FF && WF.includedOnlyMeshes.splice(FF, 1), FF = WF.excludedMeshes.indexOf(this), -1 !== FF && WF.excludedMeshes.splice(FF, 1);
              const jF = WF.getShadowGenerators();
              if (jF) {
                const pF = jF.values();
                for (let jF = pF.next(); !0 !== jF.done; jF = pF.next()) {
                  const pF = jF.value.getShadowMap();
                  pF && pF.renderList && (FF = pF.renderList.indexOf(this), -1 !== FF && pF.renderList.splice(FF, 1))
                }
              }
            }
            this.releaseSubMeshes(HF._isDisposing);
            const vF = HF.Gl();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, vF.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), vF.wipeCaches(), HF.zB(this), this._parentContainer) {
              const FF = this._parentContainer.meshes.indexOf(this);
              FF > -1 && this._parentContainer.meshes.splice(FF, 1), this._parentContainer = null
            }
            if (pF && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !FF)
              for (jF = 0; jF < HF.bY.length; jF++) HF.bY[jF].emitter === this && (HF.bY[jF].dispose(), jF--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(FF, pF)
          }
          _initFacetData() {
            const FF = this._internalAbstractMeshDataInfo._facetData;
            FF.facetNormals || (FF.facetNormals = []), FF.facetPositions || (FF.facetPositions = []), FF.facetPartitioning || (FF.facetPartitioning = new Array), FF.facetNb = this.DvF().length / 3 | 0, FF.partitioningSubdivisions = FF.partitioningSubdivisions ? FF.partitioningSubdivisions : 10, FF.partitioningBBoxRatio = FF.partitioningBBoxRatio ? FF.partitioningBBoxRatio : 1.01;
            for (let jF = 0; jF < FF.facetNb; jF++) FF.facetNormals[jF] = vF.q.Zero(), FF.facetPositions[jF] = vF.q.Zero();
            return FF.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const FF = this._internalAbstractMeshDataInfo._facetData;
            FF.facetDataEnabled || this._initFacetData();
            const jF = this.getVerticesData(WF.j.PositionKind),
              pF = this.DvF(),
              HF = this.getVerticesData(WF.j.NormalKind)?.slice(),
              oF = this.KU();
            if (FF.facetDepthSort && !FF.facetDepthSortEnabled) {
              if (FF.facetDepthSortEnabled = !0, pF instanceof Uint16Array) FF.depthSortedIndices = new Uint16Array(pF);
              else if (pF instanceof Uint32Array) FF.depthSortedIndices = new Uint32Array(pF);
              else {
                let jF = !1;
                for (let FF = 0; FF < pF.length; FF++)
                  if (pF[FF] > 65535) {
                    jF = !0;
                    break
                  } FF.depthSortedIndices = jF ? new Uint32Array(pF) : new Uint16Array(pF)
              }
              if (FF.facetDepthSortFunction = function(FF, jF) {
                  return jF.sqDistance - FF.sqDistance
                }, !FF.facetDepthSortFrom) {
                const jF = this.TE().activeCamera;
                FF.facetDepthSortFrom = jF ? jF.position : vF.q.Zero()
              }
              FF.depthSortedFacets = [];
              for (let jF = 0; jF < FF.facetNb; jF++) {
                const pF = {
                  ind: 3 * jF,
                  sqDistance: 0
                };
                FF.depthSortedFacets.push(pF)
              }
              FF.invertedMatrix = vF.e.Identity(), FF.facetDepthSortOrigin = vF.q.Zero()
            }
            FF.bbSize.x = oF.maximum.x - oF.minimum.x > DF.b ? oF.maximum.x - oF.minimum.x : DF.b, FF.bbSize.y = oF.maximum.y - oF.minimum.y > DF.b ? oF.maximum.y - oF.minimum.y : DF.b, FF.bbSize.z = oF.maximum.z - oF.minimum.z > DF.b ? oF.maximum.z - oF.minimum.z : DF.b;
            let KF = FF.bbSize.x > FF.bbSize.y ? FF.bbSize.x : FF.bbSize.y;
            if (KF = KF > FF.bbSize.z ? KF : FF.bbSize.z, FF.subDiv.max = FF.partitioningSubdivisions, FF.subDiv.X = Math.floor(FF.subDiv.max * FF.bbSize.x / KF), FF.subDiv.Y = Math.floor(FF.subDiv.max * FF.bbSize.y / KF), FF.subDiv.Z = Math.floor(FF.subDiv.max * FF.bbSize.z / KF), FF.subDiv.X = FF.subDiv.X < 1 ? 1 : FF.subDiv.X, FF.subDiv.Y = FF.subDiv.Y < 1 ? 1 : FF.subDiv.Y, FF.subDiv.Z = FF.subDiv.Z < 1 ? 1 : FF.subDiv.Z, FF.facetParameters.facetNormals = this.getFacetLocalNormals(), FF.facetParameters.facetPositions = this.getFacetLocalPositions(), FF.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), FF.facetParameters.bInfo = oF, FF.facetParameters.bbSize = FF.bbSize, FF.facetParameters.subDiv = FF.subDiv, FF.facetParameters.ratio = this.partitioningBBoxRatio, FF.facetParameters.depthSort = FF.facetDepthSort, FF.facetDepthSort && FF.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(FF.invertedMatrix), vF.q.TransformCoordinatesToRef(FF.facetDepthSortFrom, FF.invertedMatrix, FF.facetDepthSortOrigin), FF.facetParameters.distanceTo = FF.facetDepthSortOrigin), FF.facetParameters.depthSortedFacets = FF.depthSortedFacets, HF && tF.e.ComputeNormals(jF, pF, HF, FF.facetParameters), FF.facetDepthSort && FF.facetDepthSortEnabled) {
              FF.depthSortedFacets.sort(FF.facetDepthSortFunction);
              const jF = FF.depthSortedIndices.length / 3 | 0;
              for (let HF = 0; HF < jF; HF++) {
                const jF = FF.depthSortedFacets[HF].ind;
                FF.depthSortedIndices[3 * HF] = pF[jF], FF.depthSortedIndices[3 * HF + 1] = pF[jF + 1], FF.depthSortedIndices[3 * HF + 2] = pF[jF + 2]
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
            const jF = vF.q.Zero();
            return this.getFacetPositionToRef(FF, jF), jF
          }
          getFacetPositionToRef(FF, jF) {
            const pF = this.getFacetLocalPositions()[FF],
              HF = this.getWorldMatrix();
            return vF.q.TransformCoordinatesToRef(pF, HF, jF), this
          }
          getFacetNormal(FF) {
            const jF = vF.q.Zero();
            return this.getFacetNormalToRef(FF, jF), jF
          }
          getFacetNormalToRef(FF, jF) {
            const pF = this.getFacetLocalNormals()[FF];
            return vF.q.TransformNormalToRef(pF, this.getWorldMatrix(), jF), this
          }
          getFacetsAtLocalCoordinates(FF, jF, pF) {
            const HF = this.KU(),
              oF = this._internalAbstractMeshDataInfo._facetData,
              vF = Math.floor((FF - HF.minimum.x * oF.partitioningBBoxRatio) * oF.subDiv.X * oF.partitioningBBoxRatio / oF.bbSize.x),
              WF = Math.floor((jF - HF.minimum.y * oF.partitioningBBoxRatio) * oF.subDiv.Y * oF.partitioningBBoxRatio / oF.bbSize.y),
              tF = Math.floor((pF - HF.minimum.z * oF.partitioningBBoxRatio) * oF.subDiv.Z * oF.partitioningBBoxRatio / oF.bbSize.z);
            return vF < 0 || vF > oF.subDiv.max || WF < 0 || WF > oF.subDiv.max || tF < 0 || tF > oF.subDiv.max ? null : oF.facetPartitioning[vF + oF.subDiv.max * WF + oF.subDiv.max * oF.subDiv.max * tF]
          }
          getClosestFacetAtCoordinates(FF, jF, pF, HF) {
            let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const tF = this.getWorldMatrix(),
              KF = vF.m.Matrix[5];
            tF.invertToRef(KF);
            const zF = vF.m.wl[8];
            vF.q.TransformCoordinatesFromFloatsToRef(FF, jF, pF, KF, zF);
            const CF = this.getClosestFacetAtLocalCoordinates(zF.x, zF.y, zF.z, HF, oF, WF);
            return HF && vF.q.TransformCoordinatesFromFloatsToRef(HF.x, HF.y, HF.z, tF, HF), CF
          }
          getClosestFacetAtLocalCoordinates(FF, jF, pF, HF) {
            let oF, vF, WF, tF, KF, zF, CF, qF, gF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              iF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              lF = null;
            const sF = this.getFacetLocalPositions(),
              ZF = this.getFacetLocalNormals(),
              yF = this.getFacetsAtLocalCoordinates(FF, jF, pF);
            if (!yF) return null;
            let JF, RF, DF, hF, bF = Number.MAX_VALUE;
            for (let OF = 0; OF < yF.length; OF++) RF = yF[OF], DF = ZF[RF], hF = sF[RF], tF = (FF - hF.x) * DF.x + (jF - hF.y) * DF.y + (pF - hF.z) * DF.z, (!gF || gF && iF && tF >= 0 || gF && !iF && tF <= 0) && (tF = DF.x * hF.x + DF.y * hF.y + DF.z * hF.z, KF = -(DF.x * FF + DF.y * jF + DF.z * pF - tF) / (DF.x * DF.x + DF.y * DF.y + DF.z * DF.z), zF = FF + DF.x * KF, CF = jF + DF.y * KF, qF = pF + DF.z * KF, oF = zF - FF, vF = CF - jF, WF = qF - pF, JF = oF * oF + vF * vF + WF * WF, JF < bF && (bF = JF, lF = RF, HF && (HF.x = zF, HF.y = CF, HF.z = qF)));
            return lF
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const FF = this._internalAbstractMeshDataInfo._facetData;
            return FF.facetDataEnabled && (FF.facetDataEnabled = !1, FF.facetPositions = [], FF.facetNormals = [], FF.facetPartitioning = new Array, FF.facetParameters = {}, FF.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(FF, jF) {
            return this
          }
          createNormals(FF) {
            const jF = this.getVerticesData(WF.j.PositionKind),
              pF = this.DvF();
            let HF;
            return HF = this.isVerticesDataPresent(WF.j.NormalKind) ? this.getVerticesData(WF.j.NormalKind) : [], tF.e.ComputeNormals(jF, pF, HF, {
              useRightHandedSystem: this.TE().useRightHandedSystem
            }), this.setVerticesData(WF.j.NormalKind, HF, FF), this
          }
          async optimizeIndicesAsync() {
            const FF = this.DvF();
            if (!FF) return this;
            const {
              OptimizeIndices: jF
            } = await pF.e(685).then((() => pF(55990)));
            return jF(FF), this.setIndices(FF, this.getTotalVertices()), this
          }
          alignWithNormal(FF, jF) {
            jF || (jF = hF.e.Y);
            const pF = vF.m.wl[0],
              HF = vF.m.wl[1];
            return vF.q.CrossToRef(jF, FF, HF), vF.q.CrossToRef(FF, HF, pF), this.rotationQuaternion ? vF.f.RotationQuaternionFromAxisToRef(pF, FF, HF, this.rotationQuaternion) : vF.q.RotationFromAxisToRef(pF, FF, HF, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, ZF.l)("EdgesRenderer")
          }
          enableEdgesRendering(FF, jF, pF) {
            throw (0, ZF.l)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.bY.filter((FF => FF.emitter === this))
          }
        }, (() => {
          const pF = "function" === typeof Symbol && Symbol.metadata ? Object.create(gF[Symbol.metadata] ?? null) : void 0;
          jF = [OF.e.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, HF.i)(FF, null, jF, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: FF => "_ApplySkeleton" in FF,
              get: FF => FF._ApplySkeleton
            },
            metadata: pF
          }, null, iF), pF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: pF
          })
        })(), FF.OCCLUSION_TYPE_NONE = ((0, HF.k)(FF, iF), 0), FF.OCCLUSION_TYPE_OPTIMISTIC = 1, FF.OCCLUSION_TYPE_STRICT = 2, FF.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, FF.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, FF.CULLINGSTRATEGY_STANDARD = 0, FF.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, FF.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, FF.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, FF.DefaultIsPickable = !0, FF
      })(),
      xF = !1;

    function fF() {
      xF || (xF = !0, (0, XF.d)("BABYLON.AbstractMesh", LF))
    }(iF = LF.prototype).createOrUpdateSubmeshesOctree ?? (iF.createOrUpdateSubmeshesOctree = (0, ZF.k)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (lF = LF.prototype).getPhysicsImpostor ?? (lF.getPhysicsImpostor = (0, ZF.k)("AbstractMesh", "getPhysicsImpostor")), (sF = LF.prototype).setPhysicsLinkWith ?? (sF.setPhysicsLinkWith = (0, ZF.k)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(LF.prototype, "occlusionRetryCount") || Object.defineProperty(LF.prototype, "occlusionRetryCount", (0, ZF.h)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(LF.prototype, "occlusionType") || Object.defineProperty(LF.prototype, "occlusionType", (0, ZF.h)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(LF.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(LF.prototype, "occlusionQueryAlgorithmType", (0, ZF.h)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(LF.prototype, "isOccluded") || Object.defineProperty(LF.prototype, "isOccluded", (0, ZF.h)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(LF.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(LF.prototype, "isOcclusionQueryInProgress", (0, ZF.h)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(LF.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(LF.prototype, "forceRenderingWhenOccluded", (0, ZF.h)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(LF.prototype, "occlusionForRenderPassId") || Object.defineProperty(LF.prototype, "occlusionForRenderPassId", (0, ZF.h)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(LF.prototype, "decalMap") || Object.defineProperty(LF.prototype, "decalMap", (0, ZF.h)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(LF.prototype, "vU") || Object.defineProperty(LF.prototype, "vU", (0, ZF.h)("AbstractMesh", "vU")), Object.getOwnPropertyDescriptor(LF.prototype, "physicsImpostor") || Object.defineProperty(LF.prototype, "physicsImpostor", (0, ZF.h)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(LF.prototype, "showBoundingBox") || Object.defineProperty(LF.prototype, "showBoundingBox", (0, ZF.h)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(LF.prototype, "edgesRenderer") || Object.defineProperty(LF.prototype, "edgesRenderer", (0, ZF.h)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(LF.prototype, "renderOutline") || Object.defineProperty(LF.prototype, "renderOutline", (0, ZF.h)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(LF.prototype, "renderOverlay") || Object.defineProperty(LF.prototype, "renderOverlay", (0, ZF.h)("AbstractMesh", "renderOverlay"))
  },
  43200: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => yF
    });
    var HF = pF(39410),
      oF = pF(39509),
      vF = pF(43197),
      WF = pF(42944),
      tF = pF(43078),
      KF = pF(43202),
      zF = pF(43092),
      CF = pF(42910),
      qF = pF(41093),
      gF = pF(42838),
      iF = pF(43104),
      lF = pF(39427),
      sF = pF(43205),
      ZF = pF(42878);
    class yF {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(FF) {
        this._boundingBias ? this._boundingBias.wT(FF) : this._boundingBias = FF.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(FF) {
        const jF = new yF(yF.RandomId(), FF.TE());
        return jF.applyToMesh(FF), jF
      }
      get meshes() {
        return this._meshes
      }
      constructor(FF, jF, pF) {
        let oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new HF.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new HF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = jF || lF.e.LastCreatedScene, this._scene && (this.id = FF, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.Gl(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = oF, null !== WF && (this._totalVertices = WF), pF ? this.setAllVerticesData(pF, oF) : null === WF && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), vF && (this.applyToMesh(vF), vF.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      TE() {
        return this._scene
      }
      Gl() {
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
        for (const jF in this._vertexBuffers) FF.add(this._vertexBuffers[jF].getWrapperBuffer());
        FF.forEach((FF => {
          FF._rebuild()
        }))
      }
      setAllVerticesData(FF, jF) {
        FF.applyToGeometry(this, jF), this._notifyUpdate()
      }
      setVerticesData(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 ? arguments[3] : void 0;
        pF && Array.isArray(jF) && (jF = new Float32Array(jF));
        const oF = new WF.j(this._engine, jF, FF, {
          updatable: pF,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: HF,
          label: "Geometry_" + this.id + "_" + FF
        });
        this.setVerticesBuffer(oF)
      }
      removeVerticesData(FF) {
        this._vertexBuffers[FF] && (this._vertexBuffers[FF].dispose(), delete this._vertexBuffers[FF]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const oF = FF.getKind();
        this._vertexBuffers[oF] && pF && this._vertexBuffers[oF].dispose(), FF._buffer && FF._ownsBuffer && FF._buffer._increaseReferences(), this._vertexBuffers[oF] = FF;
        const vF = this._meshes,
          tF = vF.length;
        if (oF === WF.j.PositionKind) {
          this._totalVertices = jF ?? FF._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : FF.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const pF = this._extend && this._extend.minimum || new HF.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            oF = this._extend && this._extend.maximum || new HF.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let FF = 0; FF < tF; FF++) {
            const jF = vF[FF];
            jF.buildBoundingInfo(pF, oF), jF._createGlobalSubMesh(jF.isUnIndexed), jF.computeWorldMatrix(!0), jF.synchronizeInstances()
          }
        }
        this._notifyUpdate(oF)
      }
      updateVerticesDataDirectly(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const oF = this.getVertexBuffer(FF);
        oF && (oF.updateDirectly(jF, pF, HF), this._notifyUpdate(FF))
      }
      updateVerticesData(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = this.getVertexBuffer(FF);
        HF && (HF.update(jF), FF === WF.j.PositionKind && this._updateBoundingInfo(pF, jF), this._notifyUpdate(FF))
      }
      _updateBoundingInfo(FF, jF) {
        if (FF && this._updateExtend(jF), this._resetPointsArrayCache(), FF) {
          const FF = this._meshes;
          for (const jF of FF) {
            jF.hasBoundingInfo ? jF.KU().reConstruct(this._extend.minimum, this._extend.maximum) : jF.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const FF = jF.hY;
            for (const jF of FF) jF.refreshBoundingInfo()
          }
        }
      }
      _bind(FF, jF, pF, HF) {
        if (!FF) return;
        void 0 === jF && (jF = this._indexBuffer);
        const oF = this.getVertexBuffers();
        if (!oF) return;
        if (jF != this._indexBuffer || !this._vertexArrayObjects && !HF) return void this._engine.bindBuffers(oF, jF, FF, pF);
        const vF = HF || this._vertexArrayObjects,
          WF = this._engine;
        vF[FF.key] || (vF[FF.key] = WF.recordVertexArrayObject(oF, jF, FF, pF)), WF.bindVertexArrayObject(vF[FF.key], jF)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(FF, jF, pF) {
        const HF = this.getVertexBuffer(FF);
        return HF ? HF.getFloatData(this._totalVertices, pF || jF && 1 !== this._meshes.length) : null
      }
      copyVerticesData(FF, jF) {
        const pF = this.getVertexBuffer(FF);
        if (!pF) return;
        jF[FF] || (jF[FF] = new Float32Array(this._totalVertices * pF.getSize()));
        const HF = pF.getData();
        HF && (0, ZF.e)(HF, pF.getSize(), pF.type, pF.byteOffset, pF.byteStride, pF.normalized, this._totalVertices, jF[FF])
      }
      isVertexBufferUpdatable(FF) {
        const jF = this._vertexBuffers[FF];
        return !!jF && jF.isUpdatable()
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
        let jF;
        if (!this._vertexBuffers && this._delayInfo)
          for (jF in this._delayInfo) FF.push(jF);
        else
          for (jF in this._vertexBuffers) FF.push(jF);
        return FF
      }
      updateIndices(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const HF = FF.length !== this._indices.length;
            if (pF || (this._indices = FF.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, FF, jF), HF)
              for (const FF of this._meshes) FF._createGlobalSubMesh(!0)
          } else this.setIndices(FF, null, !0)
      }
      setIndexBuffer(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = FF, this._totalVertices = jF, this._totalIndices = pF, FF.is32Bits = null === HF ? jF > 65535 : HF;
        for (const oF of this._meshes) oF._createGlobalSubMesh(!0), oF.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = FF, this._indexBufferIsUpdatable = pF, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, pF, "Geometry_" + this.id + "_IndexBuffer")), void 0 != jF && (this._totalVertices = jF);
        for (const oF of this._meshes) oF._createGlobalSubMesh(!HF), oF.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      DvF(FF, jF) {
        if (!this.isReady()) return null;
        const pF = this._indices;
        return jF || FF && 1 !== this._meshes.length ? pF.slice() : pF
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        FF && this._vertexArrayObjects && this._vertexArrayObjects[FF.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[FF.key]), delete this._vertexArrayObjects[FF.key])
      }
      releaseForMesh(FF, jF) {
        const pF = this._meshes,
          HF = pF.indexOf(FF); - 1 !== HF && (pF.splice(HF, 1), this._vertexArrayObjects && FF._invalidateInstanceVertexArrayObject(), FF._geometry = null, 0 === pF.length && jF && this.dispose())
      }
      applyToMesh(FF) {
        if (FF._geometry === this) return;
        const jF = FF._geometry;
        jF && jF.releaseForMesh(FF), this._vertexArrayObjects && FF._invalidateInstanceVertexArrayObject();
        const pF = this._meshes;
        FF._geometry = this, FF._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), pF.push(FF), this.isReady() ? this._applyToMesh(FF) : this._boundingInfo && FF.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!FF && (FF = this.getVerticesData(WF.j.PositionKind), !FF)) return;
          this._extend = (0, iF.f)(FF, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(FF) {
        for (const jF in this._vertexBuffers) {
          const pF = this._vertexBuffers[jF];
          pF._buffer.getBuffer() || pF.create(), jF === WF.j.PositionKind && (this._extend || this._updateExtend(), FF.buildBoundingInfo(this._extend.minimum, this._extend.maximum), FF._createGlobalSubMesh(FF.isUnIndexed), FF._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), FF._syncGeometryWithMorphTargetManager(), FF.synchronizeInstances()
      }
      _notifyUpdate(FF) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, FF), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const jF of this._meshes) jF._markSubMeshesAsAttributesDirty()
      }
      load(FF, jF) {
        2 !== this.delayLoadState && (this.isReady() ? jF && jF() : (this.delayLoadState = 2, this._queueLoad(FF, jF)))
      }
      _queueLoad(FF, jF) {
        this.delayLoadingFile && (FF.addPendingData(this), (async () => {
          try {
            const pF = await FF._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void FF.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(pF), this), this.delayLoadState = 1, this._delayInfo = [], FF.removePendingData(this);
            const HF = this._meshes,
              oF = HF.length;
            for (let FF = 0; FF < oF; FF++) this._applyToMesh(HF[FF]);
            jF && jF()
          } catch (pF) {
            FF.removePendingData(this), FF.BX || qF.e.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${pF}`)
          }
        })())
      }
      toLeftHanded() {
        const FF = this.DvF(!1);
        if (null != FF && FF.length > 0) {
          for (let jF = 0; jF < FF.length; jF += 3) {
            const pF = FF[jF + 0];
            FF[jF + 0] = FF[jF + 2], FF[jF + 2] = pF
          }
          this.setIndices(FF)
        }
        const jF = this.getVerticesData(WF.j.PositionKind, !1);
        if (null != jF && jF.length > 0) {
          for (let FF = 0; FF < jF.length; FF += 3) jF[FF + 2] = -jF[FF + 2];
          this.setVerticesData(WF.j.PositionKind, jF, !1)
        }
        const pF = this.getVerticesData(WF.j.NormalKind, !1);
        if (null != pF && pF.length > 0) {
          for (let FF = 0; FF < pF.length; FF += 3) pF[FF + 2] = -pF[FF + 2];
          this.setVerticesData(WF.j.NormalKind, pF, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const FF = this.getVerticesData(WF.j.PositionKind);
        if (!FF || 0 === FF.length) return !1;
        for (let jF = 3 * this._positionsCache.length, pF = this._positionsCache.length; jF < FF.length; jF += 3, ++pF) this._positionsCache[pF] = HF.q.FromArray(FF, jF);
        for (let jF = 0, pF = 0; jF < FF.length; jF += 3, ++pF) this._positionsCache[pF].set(FF[0 + jF], FF[1 + jF], FF[2 + jF]);
        return this._positionsCache.length = FF.length / 3, this._positions = this._positionsCache, !0
      }
      BX() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const pF in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[pF]);
          this._vertexArrayObjects = {};
          const FF = this._meshes,
            jF = FF.length;
          for (let pF = 0; pF < jF; pF++) FF[pF]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const FF = this._meshes,
          jF = FF.length;
        let pF;
        for (pF = 0; pF < jF; pF++) this.releaseForMesh(FF[pF]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const HF in this._vertexBuffers) this._vertexBuffers[HF].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const FF = this._parentContainer.geometries.indexOf(this);
          FF > -1 && this._parentContainer.geometries.splice(FF, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(FF) {
        const jF = new yF(FF, this._scene),
          pF = this.DvF(void 0, !0);
        pF && jF.setIndices(pF);
        let HF, oF = !1;
        for (HF in this._vertexBuffers) {
          const FF = this.getVertexBuffer(HF),
            pF = FF.getData();
          if (!pF) continue;
          const vF = FF.isUpdatable(),
            tF = FF.getSize(),
            {
              type: KF,
              byteOffset: zF,
              byteStride: CF,
              normalized: qF
            } = FF;
          oF = oF || vF;
          let gF = this._totalVertices;
          if (FF.getIsInstanced()) {
            let FF;
            FF = pF instanceof Array ? 4 * pF.length : pF.byteLength, gF = FF / CF
          }
          const iF = (0, ZF.s)(pF, tF, KF, zF, CF, gF, !0),
            lF = new WF.j(this._engine, iF, HF, {
              updatable: vF,
              useBytes: !1,
              stride: tF,
              size: tF,
              offset: 0,
              type: KF,
              normalized: qF,
              takeBufferOwnership: !0,
              instanced: FF.getIsInstanced()
            });
          jF.setVerticesBuffer(lF, gF)
        }
        for (HF in jF._updatable = oF, jF.delayLoadState = this.delayLoadState, jF.delayLoadingFile = this.delayLoadingFile, jF._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) jF._delayInfo = jF._delayInfo || [], jF._delayInfo.push(HF);
        return jF._boundingInfo = new zF.d(this._extend.minimum, this._extend.maximum), jF
      }
      serialize() {
        const FF = {};
        return FF.id = this.id, FF.uniqueId = this.uniqueId, FF.updatable = this._updatable, gF.c && gF.c.HasTags(this) && (FF.tags = gF.c.GetTags(this)), FF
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
        return this.isVerticesDataPresent(WF.j.PositionKind) && (FF.positions = this._toNumberArray(this.getVerticesData(WF.j.PositionKind)), this.isVertexBufferUpdatable(WF.j.PositionKind) && (FF.positionsUpdatable = !0)), this.isVerticesDataPresent(WF.j.NormalKind) && (FF.normals = this._toNumberArray(this.getVerticesData(WF.j.NormalKind)), this.isVertexBufferUpdatable(WF.j.NormalKind) && (FF.normalsUpdatable = !0)), this.isVerticesDataPresent(WF.j.TangentKind) && (FF.tangents = this._toNumberArray(this.getVerticesData(WF.j.TangentKind)), this.isVertexBufferUpdatable(WF.j.TangentKind) && (FF.tangentsUpdatable = !0)), this.isVerticesDataPresent(WF.j.UVKind) && (FF.uvs = this._toNumberArray(this.getVerticesData(WF.j.UVKind)), this.isVertexBufferUpdatable(WF.j.UVKind) && (FF.uvsUpdatable = !0)), this.isVerticesDataPresent(WF.j.UV2Kind) && (FF.uvs2 = this._toNumberArray(this.getVerticesData(WF.j.UV2Kind)), this.isVertexBufferUpdatable(WF.j.UV2Kind) && (FF.uvs2Updatable = !0)), this.isVerticesDataPresent(WF.j.UV3Kind) && (FF.uvs3 = this._toNumberArray(this.getVerticesData(WF.j.UV3Kind)), this.isVertexBufferUpdatable(WF.j.UV3Kind) && (FF.uvs3Updatable = !0)), this.isVerticesDataPresent(WF.j.UV4Kind) && (FF.uvs4 = this._toNumberArray(this.getVerticesData(WF.j.UV4Kind)), this.isVertexBufferUpdatable(WF.j.UV4Kind) && (FF.uvs4Updatable = !0)), this.isVerticesDataPresent(WF.j.UV5Kind) && (FF.uvs5 = this._toNumberArray(this.getVerticesData(WF.j.UV5Kind)), this.isVertexBufferUpdatable(WF.j.UV5Kind) && (FF.uvs5Updatable = !0)), this.isVerticesDataPresent(WF.j.UV6Kind) && (FF.uvs6 = this._toNumberArray(this.getVerticesData(WF.j.UV6Kind)), this.isVertexBufferUpdatable(WF.j.UV6Kind) && (FF.uvs6Updatable = !0)), this.isVerticesDataPresent(WF.j.ColorKind) && (FF.colors = this._toNumberArray(this.getVerticesData(WF.j.ColorKind)), this.isVertexBufferUpdatable(WF.j.ColorKind) && (FF.colorsUpdatable = !0)), this.isVerticesDataPresent(WF.j.MatricesIndicesKind) && (FF.matricesIndices = this._toNumberArray(this.getVerticesData(WF.j.MatricesIndicesKind)), FF.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(WF.j.MatricesIndicesKind) && (FF.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(WF.j.MatricesWeightsKind) && (FF.matricesWeights = this._toNumberArray(this.getVerticesData(WF.j.MatricesWeightsKind)), this.isVertexBufferUpdatable(WF.j.MatricesWeightsKind) && (FF.matricesWeightsUpdatable = !0)), FF.indices = this._toNumberArray(this.DvF()), FF
      }
      static ExtractFromMesh(FF, jF) {
        const pF = FF._geometry;
        return pF ? pF.copy(jF) : null
      }
      static RandomId() {
        return CF.l.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(FF, jF) {
        for (let pF = 0; pF < jF.geometries.length; pF++)
          if (jF.geometries[pF]._loadedUniqueId === FF) return jF.geometries[pF];
        return null
      }
      static _ImportGeometry(FF, jF) {
        const pF = jF.TE(),
          HF = FF.geometryUniqueId,
          vF = FF.geometryId;
        if (HF || vF) {
          const FF = HF ? this._GetGeometryByLoadedUniqueId(HF, pF) : pF.getGeometryById(vF);
          FF && FF.applyToMesh(jF)
        } else if (FF instanceof ArrayBuffer) {
          const pF = jF._binaryInfo;
          if (pF.positionsAttrDesc && pF.positionsAttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.positionsAttrDesc.offset, pF.positionsAttrDesc.count);
            jF.setVerticesData(WF.j.PositionKind, HF, !1)
          }
          if (pF.normalsAttrDesc && pF.normalsAttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.normalsAttrDesc.offset, pF.normalsAttrDesc.count);
            jF.setVerticesData(WF.j.NormalKind, HF, !1)
          }
          if (pF.tangetsAttrDesc && pF.tangetsAttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.tangetsAttrDesc.offset, pF.tangetsAttrDesc.count);
            jF.setVerticesData(WF.j.TangentKind, HF, !1)
          }
          if (pF.uvsAttrDesc && pF.uvsAttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.uvsAttrDesc.offset, pF.uvsAttrDesc.count);
            if (sF.e)
              for (let FF = 1; FF < HF.length; FF += 2) HF[FF] = 1 - HF[FF];
            jF.setVerticesData(WF.j.UVKind, HF, !1)
          }
          if (pF.uvs2AttrDesc && pF.uvs2AttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.uvs2AttrDesc.offset, pF.uvs2AttrDesc.count);
            if (sF.e)
              for (let FF = 1; FF < HF.length; FF += 2) HF[FF] = 1 - HF[FF];
            jF.setVerticesData(WF.j.UV2Kind, HF, !1)
          }
          if (pF.uvs3AttrDesc && pF.uvs3AttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.uvs3AttrDesc.offset, pF.uvs3AttrDesc.count);
            if (sF.e)
              for (let FF = 1; FF < HF.length; FF += 2) HF[FF] = 1 - HF[FF];
            jF.setVerticesData(WF.j.UV3Kind, HF, !1)
          }
          if (pF.uvs4AttrDesc && pF.uvs4AttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.uvs4AttrDesc.offset, pF.uvs4AttrDesc.count);
            if (sF.e)
              for (let FF = 1; FF < HF.length; FF += 2) HF[FF] = 1 - HF[FF];
            jF.setVerticesData(WF.j.UV4Kind, HF, !1)
          }
          if (pF.uvs5AttrDesc && pF.uvs5AttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.uvs5AttrDesc.offset, pF.uvs5AttrDesc.count);
            if (sF.e)
              for (let FF = 1; FF < HF.length; FF += 2) HF[FF] = 1 - HF[FF];
            jF.setVerticesData(WF.j.UV5Kind, HF, !1)
          }
          if (pF.uvs6AttrDesc && pF.uvs6AttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.uvs6AttrDesc.offset, pF.uvs6AttrDesc.count);
            if (sF.e)
              for (let FF = 1; FF < HF.length; FF += 2) HF[FF] = 1 - HF[FF];
            jF.setVerticesData(WF.j.UV6Kind, HF, !1)
          }
          if (pF.colorsAttrDesc && pF.colorsAttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.colorsAttrDesc.offset, pF.colorsAttrDesc.count);
            jF.setVerticesData(WF.j.ColorKind, HF, !1, pF.colorsAttrDesc.stride)
          }
          if (pF.matricesIndicesAttrDesc && pF.matricesIndicesAttrDesc.count > 0) {
            const HF = new Int32Array(FF, pF.matricesIndicesAttrDesc.offset, pF.matricesIndicesAttrDesc.count),
              oF = [];
            for (let FF = 0; FF < HF.length; FF++) {
              const jF = HF[FF];
              oF.push(255 & jF), oF.push((65280 & jF) >> 8), oF.push((16711680 & jF) >> 16), oF.push(jF >> 24 & 255)
            }
            jF.setVerticesData(WF.j.MatricesIndicesKind, oF, !1)
          }
          if (pF.matricesIndicesExtraAttrDesc && pF.matricesIndicesExtraAttrDesc.count > 0) {
            const HF = new Int32Array(FF, pF.matricesIndicesExtraAttrDesc.offset, pF.matricesIndicesExtraAttrDesc.count),
              oF = [];
            for (let FF = 0; FF < HF.length; FF++) {
              const jF = HF[FF];
              oF.push(255 & jF), oF.push((65280 & jF) >> 8), oF.push((16711680 & jF) >> 16), oF.push(jF >> 24 & 255)
            }
            jF.setVerticesData(WF.j.MatricesIndicesExtraKind, oF, !1)
          }
          if (pF.matricesWeightsAttrDesc && pF.matricesWeightsAttrDesc.count > 0) {
            const HF = new Float32Array(FF, pF.matricesWeightsAttrDesc.offset, pF.matricesWeightsAttrDesc.count);
            jF.setVerticesData(WF.j.MatricesWeightsKind, HF, !1)
          }
          if (pF.indicesAttrDesc && pF.indicesAttrDesc.count > 0) {
            const HF = new Int32Array(FF, pF.indicesAttrDesc.offset, pF.indicesAttrDesc.count);
            jF.setIndices(HF, null)
          }
          if (pF.subMeshesAttrDesc && pF.subMeshesAttrDesc.count > 0) {
            const HF = new Int32Array(FF, pF.subMeshesAttrDesc.offset, 5 * pF.subMeshesAttrDesc.count);
            jF.hY = [];
            for (let FF = 0; FF < pF.subMeshesAttrDesc.count; FF++) {
              const pF = HF[5 * FF + 0],
                oF = HF[5 * FF + 1],
                vF = HF[5 * FF + 2],
                WF = HF[5 * FF + 3],
                KF = HF[5 * FF + 4];
              tF.e.AddToMesh(pF, oF, vF, WF, KF, jF)
            }
          }
        } else if (FF.positions && FF.normals && FF.indices) {
          if (jF.setVerticesData(WF.j.PositionKind, FF.positions, FF.positions._updatable || FF.positionsUpdatable), jF.setVerticesData(WF.j.NormalKind, FF.normals, FF.normals._updatable || FF.normalsUpdatable), FF.tangents && jF.setVerticesData(WF.j.TangentKind, FF.tangents, FF.tangents._updatable || FF.tangentsUpdatable), FF.uvs && jF.setVerticesData(WF.j.UVKind, FF.uvs, FF.uvs._updatable || FF.uvsUpdatable), FF.uvs2 && jF.setVerticesData(WF.j.UV2Kind, FF.uvs2, FF.uvs2._updatable || FF.uvs2Updatable), FF.uvs3 && jF.setVerticesData(WF.j.UV3Kind, FF.uvs3, FF.uvs3._updatable || FF.uvs3Updatable), FF.uvs4 && jF.setVerticesData(WF.j.UV4Kind, FF.uvs4, FF.uvs4._updatable || FF.uvs4Updatable), FF.uvs5 && jF.setVerticesData(WF.j.UV5Kind, FF.uvs5, FF.uvs5._updatable || FF.uvs5Updatable), FF.uvs6 && jF.setVerticesData(WF.j.UV6Kind, FF.uvs6, FF.uvs6._updatable || FF.uvs6Updatable), FF.colors && jF.setVerticesData(WF.j.ColorKind, oF.h.CheckColors4(FF.colors, FF.positions.length / 3), FF.colors._updatable), FF.matricesIndices)
            if (FF.matricesIndices._isExpanded || FF.matricesIndicesExpanded) delete FF.matricesIndices._isExpanded, delete FF.matricesIndicesExpanded, jF.setVerticesData(WF.j.MatricesIndicesKind, FF.matricesIndices, FF.matricesIndices._updatable || FF.matricesIndicesUpdatable);
            else {
              const pF = [];
              for (let jF = 0; jF < FF.matricesIndices.length; jF++) {
                const HF = FF.matricesIndices[jF];
                pF.push(255 & HF), pF.push((65280 & HF) >> 8), pF.push((16711680 & HF) >> 16), pF.push(HF >> 24 & 255)
              }
              jF.setVerticesData(WF.j.MatricesIndicesKind, pF, FF.matricesIndices._updatable || FF.matricesIndicesUpdatable)
            } if (FF.matricesIndicesExtra)
            if (FF.matricesIndicesExtraExpanded || FF.matricesIndicesExtra._isExpanded) delete FF.matricesIndices._isExpanded, delete FF.matricesIndicesExtraExpanded, jF.setVerticesData(WF.j.MatricesIndicesExtraKind, FF.matricesIndicesExtra, FF.matricesIndicesExtra._updatable || FF.matricesIndicesExtraUpdatable);
            else {
              const pF = [];
              for (let jF = 0; jF < FF.matricesIndicesExtra.length; jF++) {
                const HF = FF.matricesIndicesExtra[jF];
                pF.push(255 & HF), pF.push((65280 & HF) >> 8), pF.push((16711680 & HF) >> 16), pF.push(HF >> 24 & 255)
              }
              jF.setVerticesData(WF.j.MatricesIndicesExtraKind, pF, FF.matricesIndicesExtra._updatable || FF.matricesIndicesExtraUpdatable)
            } FF.matricesWeights && (yF._CleanMatricesWeights(FF, jF), jF.setVerticesData(WF.j.MatricesWeightsKind, FF.matricesWeights, FF.matricesWeights._updatable)), FF.matricesWeightsExtra && jF.setVerticesData(WF.j.MatricesWeightsExtraKind, FF.matricesWeightsExtra, FF.matricesWeights._updatable), jF.setIndices(FF.indices, null)
        }
        if (FF.hY) {
          jF.hY = [];
          for (let pF = 0; pF < FF.hY.length; pF++) {
            const HF = FF.hY[pF];
            tF.e.AddToMesh(HF.materialIndex, HF.verticesStart, HF.verticesCount, HF.indexStart, HF.indexCount, jF)
          }
        }
        jF._shouldGenerateFlatShading && (jF.convertToFlatShadedMesh(), jF._shouldGenerateFlatShading = !1), jF.computeWorldMatrix(!0), pF.onMeshImportedObservable.notifyObservers(jF)
      }
      static _CleanMatricesWeights(FF, jF) {
        const pF = .001;
        if (!KF.e.CleanBoneMatrixWeights) return;
        let HF;
        if (!(FF.skeletonId > -1)) return;
        {
          const pF = jF.TE().getLastSkeletonById(FF.skeletonId);
          if (!pF) return;
          HF = pF.bones.length
        }
        const oF = jF.getVerticesData(WF.j.MatricesIndicesKind),
          vF = jF.getVerticesData(WF.j.MatricesIndicesExtraKind),
          tF = FF.matricesWeights,
          zF = FF.matricesWeightsExtra,
          CF = FF.numBoneInfluencer,
          qF = tF.length;
        for (let WF = 0; WF < qF; WF += 4) {
          let FF = 0,
            jF = -1;
          for (let HF = 0; HF < 4; HF++) {
            const oF = tF[WF + HF];
            FF += oF, oF < pF && jF < 0 && (jF = HF)
          }
          if (zF)
            for (let HF = 0; HF < 4; HF++) {
              const oF = zF[WF + HF];
              FF += oF, oF < pF && jF < 0 && (jF = HF + 4)
            }
          if ((jF < 0 || jF > CF - 1) && (jF = CF - 1), FF > pF) {
            const jF = 1 / FF;
            for (let FF = 0; FF < 4; FF++) tF[WF + FF] *= jF;
            if (zF)
              for (let FF = 0; FF < 4; FF++) zF[WF + FF] *= jF
          } else jF >= 4 ? (zF[WF + jF - 4] = 1 - FF, vF[WF + jF - 4] = HF) : (tF[WF + jF] = 1 - FF, oF[WF + jF] = HF)
        }
        jF.setVerticesData(WF.j.MatricesIndicesKind, oF), FF.matricesWeightsExtra && jF.setVerticesData(WF.j.MatricesIndicesExtraKind, vF)
      }
      static Parse(FF, jF, pF) {
        const oF = new yF(FF.id, jF, void 0, FF.updatable);
        return oF._loadedUniqueId = FF.uniqueId, gF.c && gF.c.AddTagsTo(oF, FF.tags), FF.delayLoadingFile ? (oF.delayLoadState = 4, oF.delayLoadingFile = pF + FF.delayLoadingFile, oF._boundingInfo = new zF.d(HF.q.FromArray(FF.boundingBoxMinimum), HF.q.FromArray(FF.boundingBoxMaximum)), oF._delayInfo = [], FF.hasUVs && oF._delayInfo.push(WF.j.UVKind), FF.hasUVs2 && oF._delayInfo.push(WF.j.UV2Kind), FF.hasUVs3 && oF._delayInfo.push(WF.j.UV3Kind), FF.hasUVs4 && oF._delayInfo.push(WF.j.UV4Kind), FF.hasUVs5 && oF._delayInfo.push(WF.j.UV5Kind), FF.hasUVs6 && oF._delayInfo.push(WF.j.UV6Kind), FF.hasColors && oF._delayInfo.push(WF.j.ColorKind), FF.hasMatricesIndices && oF._delayInfo.push(WF.j.MatricesIndicesKind), FF.hasMatricesWeights && oF._delayInfo.push(WF.j.MatricesWeightsKind), oF._delayLoadingFunction = vF.e.ImportVertexData) : vF.e.ImportVertexData(FF, oF), jF.pushGeometry(oF, !0), oF
      }
    }
  },
  43237: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => qF,
      c: () => lF
    });
    var HF = pF(39410),
      oF = pF(41093),
      vF = pF(43213),
      WF = pF(43187),
      tF = pF(41087),
      KF = pF(43220),
      zF = pF(42944),
      CF = pF(39443);
    class qF extends vF.d {
      constructor(FF, jF) {
        super(FF, jF.TE()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, jF.ajF(this), this._sourceMesh = jF, this._unIndexed = jF._unIndexed, this.position.wT(jF.position), this.rotation.wT(jF.rotation), this.Xq.wT(jF.Xq), jF.rotationQuaternion && (this.rotationQuaternion = jF.rotationQuaternion.clone()), this.animations = jF.animations.slice();
        for (const pF of jF.getAnimationRanges()) null != pF && this.createAnimationRange(pF.name, pF.from, pF.to);
        if (this.infiniteDistance = jF.infiniteDistance, this.setPivotMatrix(jF.getPivotMatrix()), jF.skeleton || jF.morphTargetManager || !jF.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const FF = jF.KU();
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
        this._sourceMesh?.receiveShadows !== FF && oF.e.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(FF) {
        this._sourceMesh?.material !== FF && oF.e.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(FF) {
        this._sourceMesh?.visibility !== FF && oF.e.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(FF) {
        this._sourceMesh?.skeleton !== FF && oF.e.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(FF) {
        this._sourceMesh && FF !== this._sourceMesh.renderingGroupId && oF.e.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(FF) {
        this._sourceMesh && FF !== this._sourceMesh.meshBlendingTag && oF.e.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get AKF() {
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
      getVerticesData(FF, jF, pF) {
        return this._sourceMesh.getVerticesData(FF, jF, pF)
      }
      copyVerticesData(FF, jF) {
        this._sourceMesh.copyVerticesData(FF, jF)
      }
      getVertexBuffer(FF, jF) {
        return this._sourceMesh.getVertexBuffer(FF, jF)
      }
      setVerticesData(FF, jF, pF, HF) {
        return this.AKF && this.AKF.setVerticesData(FF, jF, pF, HF), this.AKF
      }
      updateVerticesData(FF, jF, pF, HF) {
        return this.AKF && this.AKF.updateVerticesData(FF, jF, pF, HF), this.AKF
      }
      setIndices(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.AKF && this.AKF.setIndices(FF, jF), this.AKF
      }
      isVerticesDataPresent(FF) {
        return this._sourceMesh.isVerticesDataPresent(FF)
      }
      DvF() {
        return this._sourceMesh.DvF()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let FF, jF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.KU().isLocked) return this;
        FF = "object" === typeof jF ? jF : {
          applySkeleton: jF,
          applyMorph: pF
        };
        const HF = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(FF, null, zF.j.PositionKind), HF), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(FF, jF) {
        if (super._activate(FF, jF), this._sourceMesh.hY || oF.e.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, FF), jF) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== KF.d.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new HF.e);
          const FF = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, HF.m.wl[7].wT(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.wT(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.wT(HF.m.wl[7]), this._currentLOD._masterMesh = FF, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get uE() {
        return !0
      }
      getLOD(FF) {
        if (!FF) return this;
        const jF = this.AKF.getLODLevels();
        if (jF && 0 !== jF.length) {
          const jF = this.KU();
          this._currentLOD = this.AKF.getLOD(FF, jF.DKF)
        } else this._currentLOD = this.AKF;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(FF) {
        return this.AKF._preActivateForIntermediateRendering(FF)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.hY)
          for (let FF = 0; FF < this._sourceMesh.hY.length; FF++) this._sourceMesh.hY[FF].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.KU().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const HF = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(FF);
        if (tF.b.DeepCopy(this, HF, ["name", "hY", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "AKF", "uE", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "BKF", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "rKF", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), jF && (HF.parent = jF), !pF)
          for (let oF = 0; oF < this.TE().meshes.length; oF++) {
            const FF = this.TE().meshes[oF];
            FF.parent === this && FF.clone(FF.name, HF)
          }
        return HF.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(HF), HF
      }
      dispose(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.EjF(this), super.dispose(FF, jF)
      }
      _serializeAsParent(FF) {
        super._serializeAsParent(FF), FF.parentId = this._sourceMesh.uniqueId, FF.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const HF = this.clone("Clone of " + (this.name || this.id), FF || this.parent, !0, jF && jF.newSourcedMesh);
        HF && pF && pF(this, HF);
        for (const oF of this.getChildTransformNodes(!0)) oF.instantiateHierarchy(HF, jF, pF);
        return HF
      }
    }
    let gF = !1;

    function iF(FF, jF, pF, HF, oF) {
      for (let vF = 0; vF < jF.length; vF++) {
        const WF = FF[jF[vF]] ?? 0,
          tF = oF + pF[vF];
        WF.toArray ? WF.toArray(HF, tF) : WF.copyToArray ? WF.copyToArray(HF, tF) : HF[tF] = WF
      }
    }

    function lF() {
      gF || (gF = !0, WF.b._instancedMeshFactory = (FF, jF) => {
        const pF = new qF(FF, jF);
        if (jF.vU) {
          pF.vU = {};
          for (const FF in jF.vU) pF.vU[FF] = jF.vU[FF]
        }
        return pF
      }, WF.b.prototype.pU = function(FF, jF) {
        if (!this.vU) {
          this.vU = {};
          for (const FF of this.instances) FF.vU = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.Gl().getCaps().vertexArrayObject ? {} : void 0
        }), this.vU[FF] = null, this._userInstancedBuffersStorage.strides[FF] = jF;
        const pF = this._userInstancedBuffersStorage;
        pF.interleavedKinds = [], pF.interleavedOffsets = [], pF.interleavedRowStride = 0;
        for (const HF in pF.strides) pF.interleavedKinds.push(HF), pF.interleavedOffsets.push(pF.interleavedRowStride), pF.interleavedRowStride += pF.strides[HF];
        pF.interleavedData = new Float32Array(32 * pF.interleavedRowStride);
        for (const HF in pF.interleavedBuffers) pF.interleavedBuffers[HF].buffer.dispose();
        pF.interleavedBuffers = {}, pF.vertexBuffers[FF] = null;
        for (const HF of this.instances) HF.vU[FF] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, WF.b.prototype._processInstancedBuffers = function(FF, jF) {
        const pF = this._userInstancedBuffersStorage,
          HF = pF.interleavedRowStride;
        if (!HF) return;
        const oF = FF ? FF.length : 0,
          vF = (oF + 1) * HF;
        let WF = pF.interleavedData;
        if (WF.length < vF) {
          let FF = WF.length;
          for (; FF < vF;) FF *= 2;
          WF = pF.interleavedData = new Float32Array(FF)
        }
        const tF = pF.interleavedKinds,
          KF = pF.interleavedOffsets;
        let CF = 0;
        jF && (iF(this.vU, tF, KF, WF, CF), CF += HF);
        for (let zF = 0; zF < oF; zF++) iF(FF[zF].vU, tF, KF, WF, CF), CF += HF;
        let qF = "shared",
          gF = pF.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (qF = this._instanceDataStorage.engine.currentRenderPassId, pF.renderPasses || (pF.renderPasses = {}), pF.renderPasses[qF] || (pF.renderPasses[qF] = {}), gF = pF.renderPasses[qF]);
        const lF = pF.interleavedBuffers[qF];
        let sF = !lF || lF.data !== WF;
        for (let zF = 0; !sF && zF < tF.length; zF++) sF = !gF[tF[zF]];
        if (!sF) return void lF.buffer.updateDirectly(WF, 0);
        lF?.buffer.dispose();
        const ZF = new zF.b(this.Gl(), WF, !0, HF, !1, !0);
        for (let zF = 0; zF < tF.length; zF++) {
          const FF = tF[zF],
            jF = ZF.createVertexBuffer(FF, KF[zF], pF.strides[FF]);
          jF.hashCode += jF.byteOffset * 2 ** 24, gF[FF] = jF
        }
        pF.interleavedBuffers[qF] = {
          buffer: ZF,
          data: WF
        }, this._invalidateInstanceVertexArrayObject()
      }, WF.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const FF in this._userInstancedBuffersStorage.vertexArrayObjects) this.Gl().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[FF]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, WF.b.prototype._disposeInstanceSpecificData = function() {
        for (const jF in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[jF].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const jF in this.vU) this._userInstancedBuffersStorage.vertexBuffers[jF] && this._userInstancedBuffersStorage.vertexBuffers[jF].dispose();
        const FF = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (FF) {
          for (const jF in FF) FF[jF].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.vU = {}
      }, (0, CF.d)("BABYLON.InstancedMesh", qF))
    }
  },
  43187: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => kF,
      e: () => NF,
      g: () => eF
    });
    var HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF = pF(39429),
      JF = pF(42910),
      RF = pF(42853),
      DF = pF(41087),
      hF = pF(42838),
      bF = pF(43193),
      OF = pF(43012),
      YF = pF(39410),
      XF = pF(39509),
      QF = pF(43015),
      mF = pF(42944),
      IF = pF(43197),
      MF = pF(43200),
      TF = pF(43213),
      LF = pF(43078),
      xF = pF(43073),
      fF = pF(43164),
      aF = pF(43224),
      VF = pF(43202),
      EF = pF(42835),
      dF = pF(41093),
      nF = pF(39443),
      BF = pF(42697),
      AF = pF(42972);
    class UF {
      constructor(FF, jF) {
        this.distanceOrScreenCoverage = FF, this.mesh = jF
      }
    }
    class eF {}
    class GF {
      constructor() {
        this.batchCache = new wF(this), this.batchCacheReplacementModeInFrozenMode = new wF(this), this.instancesBufferSize = 2048
      }
    }
    class SF {
      constructor() {
        this.renderPasses = {}
      }
    }
    class wF {
      constructor(FF) {
        this.parent = FF, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class cF {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class uF {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const rF = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class kF extends TF.d {
      static _GetDefaultSideOrientation(FF) {
        return FF || kF.FRONTSIDE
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
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== FF && (FF && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(mF.j.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(mF.j.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = FF, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new yF.d), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new yF.d), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new yF.d), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new yF.d), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new yF.d), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(FF) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(FF)
      }
      get BKF() {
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
      _copySource(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const oF = this.TE();
        if (FF._geometry && FF._geometry.applyToMesh(this), DF.b.DeepCopy(FF, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "BKF", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "uE", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "rKF", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = FF, oF.useClonedMeshMap && (FF._internalMeshDataInfo.meshMap || (FF._internalMeshDataInfo.meshMap = {}), FF._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = FF._originalBuilderSideOrientation, this._creationDataStorage = FF._creationDataStorage, FF._ranges) {
          const jF = FF._ranges;
          for (const FF in jF) Object.prototype.hasOwnProperty.call(jF, FF) && jF[FF] && this.createAnimationRange(FF, jF[FF].from, jF[FF].to)
        }
        if (FF.metadata && FF.metadata.clone ? this.metadata = FF.metadata.clone() : this.metadata = FF.metadata, this._internalMetadata = FF._internalMetadata, this.meshBlendingTag = FF.meshBlendingTag, hF.c && hF.c.HasTags(FF) && hF.c.AddTagsTo(this, hF.c.GetTags(FF, !0)), this.gR(FF.isEnabled(!1)), this.parent = FF.parent, this.setPivotMatrix(FF.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + FF.id, this.material = FF.material, !jF) {
          const oF = FF.getDescendants(!0);
          for (let FF = 0; FF < oF.length; FF++) {
            const vF = oF[FF];
            vF._isMesh ? (rF.parent = this, rF.doNotCloneChildren = jF, rF.clonePhysicsImpostor = pF, rF.cloneThinInstances = HF, vF.clone(this.name + "." + vF.name, rF)) : vF.clone && vF.clone(this.name + "." + vF.name, this)
          }
        }
        if (FF.morphTargetManager && (this.morphTargetManager = FF.morphTargetManager), (0, BF.d)(oF.getPhysicsEngine)) {
          const jF = oF.getPhysicsEngine();
          if (pF && jF)
            if (1 === jF.getPluginVersion()) {
              const pF = jF.getImpostorForPhysicsObject(FF);
              pF && (this.physicsImpostor = pF.clone(this))
            } else 2 === jF.getPluginVersion() && FF.physicsBody && FF.physicsBody.clone(this)
        }
        for (let vF = 0; vF < oF.bY.length; vF++) {
          const jF = oF.bY[vF];
          jF.emitter === FF && jF.clone(jF.name, this)
        }
        if (this.skeleton = FF.skeleton, HF && (FF._thinInstanceDataStorage.matrixData ? (this.wjF("matrix", new Float32Array(FF._thinInstanceDataStorage.matrixData), 16, !FF._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = FF._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = FF._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = FF._thinInstanceDataStorage.matrixBufferSize, FF._userThinInstanceBuffersStorage)) {
          const jF = FF._userThinInstanceBuffersStorage;
          for (const FF in jF.data) this.wjF(FF, new Float32Array(jF.data[FF]), jF.strides[FF], !jF.vertexBuffers?.[FF]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[FF] = jF.sizes[FF]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(FF) {
        let jF, pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          vF = arguments.length > 4 ? arguments[4] : void 0,
          WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(FF, pF), this._internalMeshDataInfo = new uF, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new cF, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = kF.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, pF = this.TE(), this._instanceDataStorage = new SF, this._instanceDataStorage.engine = pF.Gl(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new GF), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (FF, jF, pF) => {
          FF && pF && (this._uniformBuffer ? this.transferToEffect(jF) : pF.bindOnlyWorldMatrix(jF))
        };
        let tF = !1;
        if (HF && void 0 === HF._addToSceneRootNodes) {
          const FF = HF;
          jF = FF.parent ?? null, oF = FF.source ?? null, vF = FF.doNotCloneChildren ?? !1, WF = FF.clonePhysicsImpostor ?? !0, tF = FF.cloneThinInstances ?? !1
        } else jF = HF;
        oF && this._copySource(oF, vF, WF, tF), null !== jF && (this.parent = jF), this._instanceDataStorage.hardwareInstancedRendering = this.Gl().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = FF => {
          FF.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new yF.d(this._internalMeshDataInfo._onMeshReadyObserverAdded), oF && oF.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const HF = 0 === this.getTotalVertices() || jF && jF.doNotInstantiate && (!0 === jF.doNotInstantiate || jF.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), FF || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        HF.parent = FF || this.parent, HF.position = this.position.clone(), HF.Xq = this.Xq.clone(), this.rotationQuaternion ? HF.rotationQuaternion = this.rotationQuaternion.clone() : HF.rotation = this.rotation.clone(), pF && pF(this, HF);
        for (const oF of this.getChildTransformNodes(!0)) "InstancedMesh" === oF.getClassName() && "Mesh" === HF.getClassName() && oF.AKF === this ? oF.instantiateHierarchy(HF, {
          doNotInstantiate: jF && jF.doNotInstantiate || !1,
          newSourcedMesh: HF
        }, pF) : oF.instantiateHierarchy(HF, jF, pF);
        return HF
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(FF) {
        let jF = super.toString(FF);
        if (jF += ", n vertices: " + this.getTotalVertices(), jF += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let pF = 0; pF < this.animations.length; pF++) jF += ", animation[0]: " + this.animations[pF].toString(FF);
        if (FF)
          if (this._geometry) {
            const FF = this.DvF(),
              pF = this.getVerticesData(mF.j.PositionKind);
            pF && FF && (jF += ", flat shading: " + (pF.length / 3 === FF.length ? "YES" : "NO"))
          } else jF += ", flat shading: UNKNOWN";
        return jF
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
        this._internalMeshDataInfo._LODLevels.sort(((jF, pF) => jF.distanceOrScreenCoverage < pF.distanceOrScreenCoverage ? FF : jF.distanceOrScreenCoverage > pF.distanceOrScreenCoverage ? -FF : 0))
      }
      addLODLevel(FF, jF) {
        if (jF && jF._masterMesh) return dF.e.Warn("You cannot use a mesh as LOD level twice"), this;
        const pF = new UF(FF, jF);
        return this._internalMeshDataInfo._LODLevels.push(pF), jF && (jF._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(FF) {
        const jF = this._internalMeshDataInfo;
        for (let pF = 0; pF < jF._LODLevels.length; pF++) {
          const HF = jF._LODLevels[pF];
          if (HF.distanceOrScreenCoverage === FF) return HF.mesh
        }
        return null
      }
      removeLODLevel(FF) {
        const jF = this._internalMeshDataInfo;
        for (let pF = 0; pF < jF._LODLevels.length; pF++) jF._LODLevels[pF].mesh === FF && (jF._LODLevels.splice(pF, 1), FF && (FF._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(FF, jF) {
        const pF = this._internalMeshDataInfo;
        if (!pF._LODLevels || 0 === pF._LODLevels.length) return this;
        const HF = jF || this.KU().DKF,
          oF = FF.mode === OF.e.ORTHOGRAPHIC_CAMERA ? FF.minZ : HF.centerWorld.subtract(FF.globalPosition).length();
        let vF = oF,
          WF = 1;
        if (pF._useLODScreenCoverage) {
          const jF = FF.screenArea;
          let pF = HF.radiusWorld * FF.minZ / oF;
          pF = pF * pF * Math.PI, vF = pF / jF, WF = -1
        }
        if (WF * pF._LODLevels[pF._LODLevels.length - 1].distanceOrScreenCoverage > WF * vF) return this.onLODLevelSelection && this.onLODLevelSelection(vF, this, this), this;
        for (let tF = 0; tF < pF._LODLevels.length; tF++) {
          const FF = pF._LODLevels[tF];
          if (WF * FF.distanceOrScreenCoverage < WF * vF) {
            if (FF.mesh) {
              if (4 === FF.mesh.delayLoadState) return FF.mesh._checkDelayState(), this;
              if (2 === FF.mesh.delayLoadState) return this;
              FF.mesh._preActivate(), FF.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(vF, this, FF.mesh), FF.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(vF, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(FF, jF, pF, HF) {
        if (!this._geometry) return null;
        let oF = HF ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[FF]?.getFloatData(this.instances.length + 1, pF || jF && 1 !== this._geometry.meshes.length);
        return oF || (oF = this._geometry.getVerticesData(FF, jF, pF)), oF
      }
      copyVerticesData(FF, jF) {
        this._geometry && this._geometry.copyVerticesData(FF, jF)
      }
      getVertexBuffer(FF, jF) {
        return this._geometry ? (jF ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[FF]) ?? this._geometry.getVertexBuffer(FF) : null
      }
      isVerticesDataPresent(FF, jF) {
        return this._geometry ? !jF && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[FF] || this._geometry.isVerticesDataPresent(FF) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(FF)
      }
      isVertexBufferUpdatable(FF, jF) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(FF);
        if (!jF) {
          const jF = this._userInstancedBuffersStorage?.vertexBuffers[FF];
          if (jF) return jF.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(FF)
      }
      getVerticesDataKinds(FF) {
        if (!this._geometry) {
          const FF = [];
          if (this._delayInfo)
            for (const jF of this._delayInfo) FF.push(jF);
          return FF
        }
        const jF = this._geometry.getVerticesDataKinds();
        if (!FF && this._userInstancedBuffersStorage)
          for (const pF in this._userInstancedBuffersStorage.vertexBuffers) - 1 === jF.indexOf(pF) && jF.push(pF);
        return jF
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      DvF(FF, jF) {
        return this._geometry ? this._geometry.DvF(FF, jF) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(FF)) return !1;
        if (!this.hY || 0 === this.hY.length) return !0;
        if (!FF) return !0;
        const pF = this.Gl(),
          HF = this.TE(),
          oF = jF || pF.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const vF = this.material || HF.defaultMaterial;
        if (vF)
          if (vF._storeEffectOnSubMeshes)
            for (const tF of this.hY) {
              const FF = tF.rl();
              if (FF)
                if (FF._storeEffectOnSubMeshes) {
                  if (!FF.isReadyForSubMesh(this, tF, oF)) return !1
                } else if (!FF.isReady(this, oF)) return !1
            } else if (!vF.isReady(this, oF)) return !1;
        const WF = pF.currentRenderPassId;
        for (const tF of this.lightSources) {
          const FF = tF.getShadowGenerators();
          if (!FF) continue;
          const jF = FF.values();
          for (let HF = jF.next(); !0 !== HF.done; HF = jF.next()) {
            const FF = HF.value;
            if (FF && (!FF.getShadowMap()?.renderList || FF.getShadowMap()?.renderList && -1 !== FF.getShadowMap()?.renderList?.indexOf(this))) {
              const jF = FF.getShadowMap().renderPassIds ?? [pF.currentRenderPassId];
              for (let HF = 0; HF < jF.length; ++HF) {
                pF.currentRenderPassId = jF[HF];
                for (const jF of this.hY)
                  if (!FF.isReady(jF, oF, jF.rl()?.needAlphaBlendingForMesh(this) ?? !1)) return pF.currentRenderPassId = WF, !1
              }
              pF.currentRenderPassId = WF
            }
          }
        }
        for (const tF of this._internalMeshDataInfo._LODLevels)
          if (tF.mesh && !tF.mesh.isReady(oF)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      kl() {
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
        let jF = this._instanceDataStorage.renderPasses[FF];
        return jF || (jF = new GF, this._instanceDataStorage.renderPasses[FF] = jF), jF
      }
      _preActivate() {
        const FF = this._internalMeshDataInfo,
          jF = this.TE().getRenderId();
        return FF._preActivateId === jF || (FF._preActivateId = jF, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(FF) {
        const jF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return jF.visibleInstances && (jF.visibleInstances.intermediateDefaultRenderId = FF), this
      }
      _registerInstanceForRenderId(FF, jF) {
        const pF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return pF.visibleInstances || (pF.visibleInstances = {
          defaultRenderId: jF,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), pF.visibleInstances[jF] || (void 0 === pF.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete pF.visibleInstances[pF.previousRenderId], pF.previousRenderId = jF, pF.visibleInstances[jF] = new Array), pF.visibleInstances[jF].push(FF), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.ul || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let FF, jF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.KU().isLocked) return this;
        FF = "object" === typeof jF ? jF : {
          applySkeleton: jF,
          applyMorph: pF
        };
        const HF = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(FF, null, mF.j.PositionKind), HF), this
      }
      _createGlobalSubMesh(FF) {
        const jF = this.getTotalVertices();
        if (!jF || !this.DvF()) return null;
        if (this.hY && this.hY.length > 0) {
          const pF = this.DvF();
          if (!pF) return null;
          const HF = pF.length;
          let oF = !1;
          if (FF) oF = !0;
          else
            for (const FF of this.hY) {
              if (FF.indexStart + FF.indexCount > HF) {
                oF = !0;
                break
              }
              if (FF.verticesStart + FF.verticesCount > jF) {
                oF = !0;
                break
              }
            }
          if (!oF) return this.hY[0]
        }
        return this.releaseSubMeshes(), new LF.e(0, 0, jF, 0, this.getTotalIndices() || (this.isUnIndexed ? jF : 0), this)
      }
      subdivide(FF) {
        if (FF < 1) return;
        const jF = this.getTotalIndices();
        let pF = jF / FF | 0,
          HF = 0;
        for (; pF % 3 !== 0;) pF++;
        this.releaseSubMeshes();
        for (let oF = 0; oF < FF && !(HF >= jF); oF++) LF.e.CreateFromIndices(0, HF, HF + pF >= jF ? jF - HF : pF, this, void 0, !1), HF += pF;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(FF, jF, pF, HF);
        else {
          const HF = new IF.e;
          HF.set(jF, FF);
          const oF = this.TE();
          new MF.b(MF.b.RandomId(), oF, HF, pF, this)
        }
        return this
      }
      removeVerticesData(FF) {
        this._geometry && this._geometry.removeVerticesData(FF)
      }
      markVerticesDataAsUpdatable(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const pF = this.getVertexBuffer(FF);
        pF && pF.isUpdatable() !== jF && this.setVerticesData(FF, this.getVerticesData(FF), jF)
      }
      setVerticesBuffer(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = MF.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(FF, pF, jF), this
      }
      updateVerticesData(FF, jF, pF, HF) {
        return this._geometry ? (HF ? (this.makeGeometryUnique(), this.updateVerticesData(FF, jF, pF, !1)) : this._geometry.updateVerticesData(FF, jF, pF), this) : this
      }
      updateMeshPositions(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const pF = this.getVerticesData(mF.j.PositionKind);
        if (!pF) return this;
        if (FF(pF), this.updateVerticesData(mF.j.PositionKind, pF, !1, !1), jF) {
          const FF = this.DvF(),
            jF = this.getVerticesData(mF.j.NormalKind);
          if (!jF) return this;
          IF.e.ComputeNormals(pF, FF, jF), this.updateVerticesData(mF.j.NormalKind, jF, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const FF = this._geometry,
          jF = this._geometry.copy(MF.b.RandomId());
        return FF.releaseForMesh(this, !0), jF.applyToMesh(this), this
      }
      setIndexBuffer(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          oF = this._geometry;
        oF || (oF = new MF.b(MF.b.RandomId(), this.TE(), void 0, void 0, this)), oF.setIndexBuffer(FF, jF, pF, HF)
      }
      setIndices(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(FF, jF, pF, HF);
        else {
          const HF = new IF.e;
          HF.indices = FF;
          const oF = this.TE();
          new MF.b(MF.b.RandomId(), oF, HF, pF, this, jF)
        }
        return this
      }
      updateIndices(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(FF, jF, pF), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(FF, jF, pF) {
        let HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const oF = this.TE().Gl();
        let vF;
        if (this._unIndexed)
          if (this._getRenderingFillMode(pF) === xF.d.WireFrameFillMode) vF = FF._getLinesIndexBuffer(this.DvF(), oF);
          else vF = null;
        else switch (this._getRenderingFillMode(pF)) {
          case xF.d.PointFillMode:
            vF = null;
            break;
          case xF.d.WireFrameFillMode:
            vF = FF._getLinesIndexBuffer(this.DvF(), oF);
            break;
          default:
          case xF.d.TriangleFillMode:
            vF = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(jF, vF, HF)
      }
      _bindDirect(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(FF), pF && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const FF = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const jF in FF) this._userInstancedBuffersStorage.vertexBuffers[jF] = FF[jF]
          }
          this._geometry._bind(FF, jF, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(FF, jF);
        return this
      }
      _draw(FF, jF, pF) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const HF = this.TE().Gl(),
          oF = HF._currentMaterialContext,
          vF = oF && oF.useVertexPulling;
        return this._unIndexed && jF !== xF.d.WireFrameFillMode || jF == xF.d.PointFillMode ? HF.drawArraysType(jF, FF.verticesStart, FF.verticesCount, this.forcedInstanceCount || pF) : jF == xF.d.WireFrameFillMode ? HF.drawElementsType(jF, 0, FF._linesIndexCount, this.forcedInstanceCount || pF) : vF ? HF.drawArraysType(jF, FF.indexStart, FF.indexCount, this.forcedInstanceCount || pF) : HF.drawElementsType(jF, FF.indexStart, FF.indexCount, this.forcedInstanceCount || pF), this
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (jF) return pF.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[FF] = !1, pF.batchCacheReplacementModeInFrozenMode.renderSelf[FF] = !0, pF.batchCacheReplacementModeInFrozenMode;
          if (pF.previousBatch) return pF.previousBatch
        }
        const HF = this.TE(),
          oF = HF._isInIntermediateRendering(),
          vF = oF ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          WF = pF.batchCache;
        if (WF.mustReturn = !1, WF.renderSelf[FF] = jF || !vF && this.isEnabled() && this.isVisible, WF.visibleInstances[FF] = null, pF.visibleInstances && !jF) {
          const jF = pF.visibleInstances,
            vF = HF.getRenderId(),
            tF = oF ? jF.intermediateDefaultRenderId : jF.defaultRenderId;
          WF.visibleInstances[FF] = jF[vF], !WF.visibleInstances[FF] && tF && (WF.visibleInstances[FF] = jF[tF])
        }
        return WF.hardwareInstancedRendering[FF] = !jF && this._instanceDataStorage.hardwareInstancedRendering && null !== WF.visibleInstances[FF] && void 0 !== WF.visibleInstances[FF], pF.previousBatch = WF, WF
      }
      _updateInstancedBuffers(FF, jF, pF, HF, oF, vF) {
        const WF = jF.visibleInstances[FF._id],
          tF = WF ? WF.length : 0,
          KF = jF.parent,
          zF = this._instanceDataStorage;
        let CF = KF.instancesBuffer,
          qF = KF.instancesPreviousBuffer,
          gF = 0,
          iF = 0;
        const lF = jF.renderSelf[FF._id],
          sF = this._scene.floatingOriginOffset,
          ZF = !CF || pF !== KF.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !KF.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || zF.isFrozen && !ZF) iF = (lF ? 1 : 0) + tF;
        else {
          const jF = this.getWorldMatrix();
          if (lF) {
            this._scene.needsPreviousWorldMatrices && (zF.masterMeshPreviousWorldMatrix ? (zF.masterMeshPreviousWorldMatrix.copyToArray(KF.instancesPreviousData, gF), zF.masterMeshPreviousWorldMatrix.wT(jF)) : (zF.masterMeshPreviousWorldMatrix = jF.clone(), zF.masterMeshPreviousWorldMatrix.copyToArray(KF.instancesPreviousData, gF))), jF.copyToArray(KF.instancesData, gF);
            const FF = jF.RvF();
            KF.instancesData[gF + 12] = FF[12] - sF.x, KF.instancesData[gF + 13] = FF[13] - sF.y, KF.instancesData[gF + 14] = FF[14] - sF.z, gF += 16, iF++
          }
          if (WF) {
            if (kF.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && FF.rl()?.needAlphaBlendingForMesh(FF.getRenderingMesh())) {
              const FF = this._scene.activeCamera.globalPosition;
              for (let jF = 0; jF < WF.length; jF++) {
                const pF = WF[jF];
                pF._distanceToCamera = YF.q.Distance(pF.KU().DKF.centerWorld, FF)
              }
              WF.sort(((FF, jF) => FF._distanceToCamera > jF._distanceToCamera ? -1 : FF._distanceToCamera < jF._distanceToCamera ? 1 : 0))
            }
            for (let FF = 0; FF < WF.length; FF++) {
              const jF = WF[FF],
                pF = jF.getWorldMatrix();
              pF.copyToArray(KF.instancesData, gF), this._scene.needsPreviousWorldMatrices && (jF._previousWorldMatrix ? (jF._previousWorldMatrix.copyToArray(KF.instancesPreviousData, gF), jF._previousWorldMatrix.wT(pF)) : (jF._previousWorldMatrix = pF.clone(), jF._previousWorldMatrix.copyToArray(KF.instancesPreviousData, gF)));
              const HF = pF.RvF();
              KF.instancesData[gF + 12] = HF[12] - sF.x, KF.instancesData[gF + 13] = HF[13] - sF.y, KF.instancesData[gF + 14] = HF[14] - sF.z, gF += 16, iF++
            }
          }
        }
        if (ZF) {
          let FF;
          if (CF && CF.dispose(), qF && qF.dispose(), CF = new mF.b(HF, KF.instancesData, !0, 16, !1, !0), KF.instancesBuffer = CF, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.Gl().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) FF = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const jF = this._instanceDataStorage.engine.currentRenderPassId;
            FF = this._userInstancedBuffersStorage.renderPasses[jF], FF || (this._userInstancedBuffersStorage.renderPasses[jF] = FF = {})
          }
          FF.world0 = CF.createVertexBuffer("world0", 0, 4), FF.world1 = CF.createVertexBuffer("world1", 4, 4), FF.world2 = CF.createVertexBuffer("world2", 8, 4), FF.world3 = CF.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (qF = new mF.b(HF, KF.instancesPreviousData, !0, 16, !1, !0), KF.instancesPreviousBuffer = qF, FF.previousWorld0 = qF.createVertexBuffer("previousWorld0", 0, 4), FF.previousWorld1 = qF.createVertexBuffer("previousWorld1", 4, 4), FF.previousWorld2 = qF.createVertexBuffer("previousWorld2", 8, 4), FF.previousWorld3 = qF.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (CF.updateDirectly(KF.instancesData, 0, iF), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || qF.updateDirectly(KF.instancesPreviousData, 0, iF));
        this._processInstancedBuffers(WF, lF), vF && void 0 !== oF && (this.TE()._activeIndices.addCount(FF.indexCount * iF, !1), HF._currentDrawContext && (HF._currentDrawContext.useInstancing = !0), this._bind(FF, vF, oF), this._draw(FF, oF, iF)), !this._scene.needsPreviousWorldMatrices || ZF || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || qF.updateDirectly(KF.instancesData, 0, iF)
      }
      _renderWithInstances(FF, jF, pF, HF, oF) {
        const vF = pF.visibleInstances[FF._id],
          WF = vF ? vF.length : 0,
          tF = pF.parent,
          KF = tF.instancesBufferSize,
          zF = 16 * (WF + 1) * 4;
        for (; tF.instancesBufferSize < zF;) tF.instancesBufferSize *= 2;
        return tF.instancesData && KF == tF.instancesBufferSize || (tF.instancesData = new Float32Array(tF.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !tF.instancesPreviousData || KF != tF.instancesBufferSize) && (tF.instancesPreviousData = new Float32Array(tF.instancesBufferSize / 4)), this._updateInstancedBuffers(FF, pF, KF, oF, jF, HF), oF.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(FF, jF, pF, HF) {
        const oF = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.TE()._activeIndices.addCount(FF.indexCount * oF, !1), HF._currentDrawContext && (HF._currentDrawContext.useInstancing = !0), this._bind(FF, pF, jF), this._draw(FF, jF, oF), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, oF) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), HF.unbindInstanceAttributes()
      }
      _processInstancedBuffers(FF, jF) {}
      _processRendering(FF, jF, pF, HF, oF, vF, WF, tF) {
        const KF = this.TE(),
          zF = KF.Gl();
        if (HF = this._getRenderingFillMode(HF), vF && jF.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(jF, HF, pF, zF), this;
        if (vF) this._renderWithInstances(jF, HF, oF, pF, zF);
        else {
          zF._currentDrawContext && (zF._currentDrawContext.useInstancing = !1);
          let pF = 0;
          oF.renderSelf[jF._id] && (WF && WF(!1, FF.getWorldMatrix(), tF), pF++, this._draw(jF, HF, this._instanceDataStorage.overridenInstanceCount));
          const vF = oF.visibleInstances[jF._id];
          if (vF) {
            const FF = vF.length;
            pF += FF;
            for (let pF = 0; pF < FF; pF++) {
              const FF = vF[pF].getWorldMatrix();
              WF && WF(!0, FF, tF), this._draw(jF, HF)
            }
          }
          KF._activeIndices.addCount(jF.indexCount * pF, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        FF?.instancesBuffer && (jF && FF.instancesBuffer.dispose(), FF.instancesBuffer = null), FF?.instancesPreviousBuffer && (jF && FF.instancesPreviousBuffer.dispose(), FF.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const jF in this._instanceDataStorage.renderPasses) {
          const pF = this._instanceDataStorage.renderPasses[jF];
          this._disposeInstanceDataStorageRenderPass(pF, FF)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, FF), this._userInstancedBuffersStorage) {
          for (const jF in this._userInstancedBuffersStorage.vertexBuffers) {
            const pF = this._userInstancedBuffersStorage.vertexBuffers[jF];
            pF && (FF && pF.dispose(), this._userInstancedBuffersStorage.vertexBuffers[jF] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(FF)
      }
      _releaseRenderPassId(FF) {
        const jF = this._instanceDataStorage.renderPasses[FF];
        if (jF && (this._disposeInstanceDataStorageRenderPass(jF, !0), delete this._instanceDataStorage.renderPasses[FF]), this._userInstancedBuffersStorage?.renderPasses) {
          const jF = this._userInstancedBuffersStorage.renderPasses[FF];
          if (jF)
            for (const FF in jF) jF[FF]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[FF]
        }
        const pF = this._userInstancedBuffersStorage?.interleavedBuffers;
        pF?.[FF] && (pF[FF].buffer.dispose(), delete pF[FF])
      }
      _freeze() {
        if (this.hY) {
          for (let FF = 0; FF < this.hY.length; FF++) this._getInstancesRenderList(FF);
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
      renderWithRenderPassId(FF, jF, pF, HF) {
        let oF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const vF = this._scene.Gl(),
          WF = vF.currentRenderPassId;
        if (void 0 !== FF && (vF.currentRenderPassId = FF), HF)(!oF || oF && HF.isInFrustum(this._scene._frustumPlanes)) && this.render(HF, !!jF, pF);
        else
          for (let tF = 0; tF < this.hY.length; tF++) {
            const FF = this.hY[tF];
            (!oF || oF && FF.isInFrustum(this._scene._frustumPlanes)) && this.render(FF, !!jF, pF)
          }
        return void 0 !== FF && (vF.currentRenderPassId = WF), this
      }
      directRender() {
        if (!this.hY) return this;
        for (const FF of this.hY) this.render(FF, !1);
        return this
      }
      render(FF, jF, pF) {
        const HF = this.TE(),
          oF = HF.Gl();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const vF = HF.activeCameras?.length ?? 0,
          WF = vF > 1 && HF.activeCamera === HF.activeCameras[0] || vF <= 1,
          tF = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== oF.currentRenderPassId;
        if (WF && this._checkOcclusionQuery(tF) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const KF = this._getInstancesRenderList(FF._id, !!pF);
        if (KF.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let zF = 0,
          CF = null;
        this.ignoreCameraMaxZ && HF.activeCamera && !HF._isInIntermediateRendering() && (zF = HF.activeCamera.maxZ, CF = HF.activeCamera, HF.activeCamera.maxZ = 0, HF.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const qF = FF.getRenderingMesh(),
          gF = KF.hardwareInstancedRendering[FF._id] || qF.hasThinInstances || !!this._userInstancedBuffersStorage && !FF.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          iF = this._instanceDataStorage,
          lF = FF.rl();
        if (!lF) return CF && (CF.maxZ = zF, HF.updateTransformMatrix(!0)), this;
        if (iF.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === lF) {
          if (lF._storeEffectOnSubMeshes && !FF._drawWrapper?._wasPreviouslyReady || !lF._storeEffectOnSubMeshes && !lF._getDrawWrapper()._wasPreviouslyReady) return CF && (CF.maxZ = zF, HF.updateTransformMatrix(!0)), this
        } else {
          if (lF._storeEffectOnSubMeshes) {
            if (!lF.isReadyForSubMesh(this, FF, gF)) return CF && (CF.maxZ = zF, HF.updateTransformMatrix(!0)), this
          } else if (!lF.isReady(this, gF)) return CF && (CF.maxZ = zF, HF.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = lF
        }
        if (jF) {
          const FF = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === FF.alphaModes.length) oF.setAlphaMode(FF.alphaMode);
          else
            for (let jF = 0; jF < FF.alphaModes.length; jF++) {
              const pF = FF.alphaModes[jF];
              oF.setAlphaMode(void 0 !== pF ? pF : 2, !1, jF)
            }
        }
        let sF;
        sF = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? FF._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const ZF = sF?.effect ?? null;
        for (let OF = 0, YF = HF._beforeRenderingMeshStage; OF < YF.length; OF++) {
          YF[OF].action(this, FF, KF, ZF)
        }
        if (!sF || !ZF) return CF && (CF.maxZ = zF, HF.updateTransformMatrix(!0)), this;
        const yF = pF || this;
        let JF;
        if (!iF.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const FF = yF._getWorldMatrixDeterminant();
          JF = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), FF < 0 && (JF = JF === xF.d.ClockWiseSideOrientation ? xF.d.CounterClockWiseSideOrientation : xF.d.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = JF
        }
        const RF = this._internalMeshDataInfo._effectiveMaterial._preBind(sF, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && oF.setDepthWrite(!0);
        const DF = this._internalMeshDataInfo._effectiveMaterial,
          hF = DF.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), gF || this._bind(FF, ZF, hF, !1);
        const bF = yF.getWorldMatrix();
        DF._storeEffectOnSubMeshes ? DF.bindForSubMesh(bF, this, FF) : DF.bind(bF, this);
        try {
          fF.b._BindAttachmentsForEffect(oF, ZF) && (!DF.backFaceCulling && DF.separateCullingPass && (oF.setState(!0, DF.zOffset, !1, !RF, DF.cullBackFaces, DF.stencil, DF.zOffsetUnits), this._processRendering(this, FF, ZF, hF, KF, gF, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), oF.setState(!0, DF.zOffset, !1, RF, DF.cullBackFaces, DF.stencil, DF.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(FF)), this._processRendering(this, FF, ZF, hF, KF, gF, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          fF.b._RestoreAttachments(oF)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let OF = 0, YF = HF._afterRenderingMeshStage; OF < YF.length; OF++) {
          YF[OF].action(this, FF, KF, ZF)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), CF && (CF.maxZ = zF, HF.updateTransformMatrix(!0)), 2 !== HF.performancePriority || iF.isFrozen || this._freeze(), this
      }
      _renderRunFollower(FF, jF) {
        const pF = this._scene,
          HF = pF._engine;
        if (HF.isWebGPU || FF._mesh !== this || 0 !== this.instances.length || this.render !== kF.prototype.render) return !1;
        const oF = FF.rl();
        if (!oF || oF !== pF._cachedMaterial || void 0 === oF._canBindRunFollower) return !1;
        const vF = FF._drawWrapper,
          WF = vF?.effect;
        if (!WF || WF !== pF._cachedEffect || this.visibility !== pF._cachedVisibility || vF._forceRebindOnNextCall) return !1;
        const tF = this.hasThinInstances;
        if (!tF && this._userInstancedBuffersStorage) return !1;
        if (!vF._wasPreviouslyReady || vF._wasPreviouslyUsingInstances !== tF) return !1;
        const KF = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || pF._isInIntermediateRendering() || 0 !== pF._beforeRenderingMeshStage.length || 0 !== pF._afterRenderingMeshStage.length || KF._onBeforeRenderObservable?.hasObservers() || KF._onBeforeBindObservable?.hasObservers() || KF._onAfterRenderObservable?.hasObservers()) return !1;
        const zF = this.occlusionType;
        if (void 0 !== zF && zF !== TF.d.OCCLUSION_TYPE_NONE || !oF._canBindRunFollower(pF, HF, this, FF, WF)) return !1;
        const CF = this._internalAbstractMeshDataInfo,
          qF = CF._isActiveIntermediate;
        qF ? CF._isActiveIntermediate = !1 : CF._isActive = !1;
        const gF = pF.activeCameras?.length ?? 0;
        (gF > 1 && pF.activeCamera === pF.activeCameras[0] || gF <= 1) && this._checkOcclusionQuery(!1);
        const iF = this._getInstancesRenderList(FF._id);
        if (iF.mustReturn) return !0;
        if (!tF && !iF.renderSelf[FF._id]) return qF ? CF._isActiveIntermediate = !0 : CF._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (KF._effectiveMaterial = oF, jF)
          if (1 === oF.alphaModes.length) HF.setAlphaMode(oF.alphaMode);
          else
            for (let sF = 0; sF < oF.alphaModes.length; sF++) {
              const FF = oF.alphaModes[sF];
              HF.setAlphaMode(void 0 !== FF ? FF : 2, !1, sF)
            }
        if (oF.backFaceCulling || null !== oF.sideOrientation || oF._twoSidedLighting) {
          const FF = this._getWorldMatrixDeterminant();
          let jF = oF._getEffectiveOrientation(this);
          FF < 0 && (jF = jF === xF.d.ClockWiseSideOrientation ? xF.d.CounterClockWiseSideOrientation : xF.d.ClockWiseSideOrientation), KF._effectiveSideOrientation = jF
        }
        oF._preBind(vF, KF._effectiveSideOrientation), oF.forceDepthWrite && HF.setDepthWrite(!0);
        const lF = oF.fillMode;
        return tF || this._bind(FF, WF, lF, !1), oF._bindRunFollower(this.getWorldMatrix(), this, FF, WF), this._processRendering(this, FF, WF, lF, iF, tF, this._onBeforeDraw, oF), oF.unbind(), 2 === pF.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(mF.j.MatricesWeightsKind) && (this.isVerticesDataPresent(mF.j.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const FF = this.getVerticesData(mF.j.MatricesWeightsKind),
          jF = FF.length;
        for (let pF = 0; pF < jF; pF += 4) {
          const jF = FF[pF] + FF[pF + 1] + FF[pF + 2] + FF[pF + 3];
          if (0 === jF) FF[pF] = 1;
          else {
            const HF = 1 / jF;
            FF[pF] *= HF, FF[pF + 1] *= HF, FF[pF + 2] *= HF, FF[pF + 3] *= HF
          }
        }
        this.setVerticesData(mF.j.MatricesWeightsKind, FF)
      }
      _normalizeSkinWeightsAndExtra() {
        const FF = this.getVerticesData(mF.j.MatricesWeightsExtraKind),
          jF = this.getVerticesData(mF.j.MatricesWeightsKind),
          pF = jF.length;
        for (let HF = 0; HF < pF; HF += 4) {
          let pF = jF[HF] + jF[HF + 1] + jF[HF + 2] + jF[HF + 3];
          if (pF += FF[HF] + FF[HF + 1] + FF[HF + 2] + FF[HF + 3], 0 === pF) jF[HF] = 1;
          else {
            const oF = 1 / pF;
            jF[HF] *= oF, jF[HF + 1] *= oF, jF[HF + 2] *= oF, jF[HF + 3] *= oF, FF[HF] *= oF, FF[HF + 1] *= oF, FF[HF + 2] *= oF, FF[HF + 3] *= oF
          }
        }
        this.setVerticesData(mF.j.MatricesWeightsKind, jF), this.setVerticesData(mF.j.MatricesWeightsKind, FF)
      }
      validateSkinning() {
        const FF = this.getVerticesData(mF.j.MatricesWeightsExtraKind),
          jF = this.getVerticesData(mF.j.MatricesWeightsKind);
        if (null === jF || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          qq: "not skinned"
        };
        const pF = jF.length;
        let HF = 0,
          oF = 0,
          vF = 0,
          WF = 0;
        const tF = null === FF ? 4 : 8,
          KF = [];
        for (let iF = 0; iF <= tF; iF++) KF[iF] = 0;
        for (let iF = 0; iF < pF; iF += 4) {
          let pF = jF[iF],
            zF = pF,
            CF = 0 === zF ? 0 : 1;
          for (let oF = 1; oF < tF; oF++) {
            const vF = oF < 4 ? jF[iF + oF] : FF[iF + oF - 4];
            vF > pF && HF++, 0 !== vF && CF++, zF += vF, pF = vF
          }
          if (KF[CF]++, CF > vF && (vF = CF), 0 === zF) oF++;
          else {
            const pF = 1 / zF;
            let HF = 0;
            for (let oF = 0; oF < tF; oF++) HF += oF < 4 ? Math.abs(jF[iF + oF] - jF[iF + oF] * pF) : Math.abs(FF[iF + oF - 4] - FF[iF + oF - 4] * pF);
            HF > .001 && WF++
          }
        }
        const zF = this.skeleton.bones.length,
          CF = this.getVerticesData(mF.j.MatricesIndicesKind),
          qF = this.getVerticesData(mF.j.MatricesIndicesExtraKind);
        let gF = 0;
        for (let iF = 0; iF < pF; iF += 4)
          for (let FF = 0; FF < tF; FF++) {
            const jF = FF < 4 ? CF[iF + FF] : qF[iF + FF - 4];
            (jF >= zF || jF < 0) && gF++
          }
        return {
          skinned: !0,
          valid: 0 === oF && 0 === WF && 0 === gF,
          qq: "Number of Weights = " + pF / 4 + "\nMaximum influences = " + vF + "\nMissing Weights = " + oF + "\nNot Sorted = " + HF + "\nNot Normalized = " + WF + "\nWeightCounts = [" + KF + "]\nNumber of bones = " + zF + "\nBad Bone Indices = " + gF
        }
      }
      _checkDelayState() {
        const FF = this.TE();
        return this._geometry ? this._geometry.load(FF) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(FF)), this
      }
      _queueLoad(FF) {
        FF.addPendingData(this);
        const jF = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const pF = await FF._loadDelayedFileAsync(this.delayLoadingFile, jF, !0);
            pF instanceof ArrayBuffer ? this._delayLoadingFunction(pF, this) : this._delayLoadingFunction(JSON.parse(pF), this);
            for (const FF of this.instances) FF.refreshBoundingInfo(), FF._syncSubMeshes();
            this.delayLoadState = 1, FF.removePendingData(this)
          } catch (pF) {
            FF.removePendingData(this), FF.BX || dF.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${pF}`)
          }
        })(), this
      }
      isInFrustum(FF) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(FF) && (this._checkDelayState(), !0))
      }
      setMaterialById(FF) {
        const jF = this.TE().materials;
        let pF;
        for (pF = jF.length - 1; pF > -1; pF--)
          if (jF[pF].id === FF) return this.material = jF[pF], this;
        const HF = this.TE().multiMaterials;
        for (pF = HF.length - 1; pF > -1; pF--)
          if (HF[pF].id === FF) return this.material = HF[pF], this;
        return this
      }
      getAnimatables() {
        const FF = [];
        return this.material && FF.push(this.material), this.skeleton && FF.push(this.skeleton), FF
      }
      bakeTransformIntoVertices(FF) {
        if (!this.isVerticesDataPresent(mF.j.PositionKind)) return this;
        const jF = this.hY.splice(0);
        this._resetPointsArrayCache();
        let pF = this.getVerticesData(mF.j.PositionKind);
        const HF = YF.q.Zero();
        let oF;
        for (oF = 0; oF < pF.length; oF += 3) YF.q.TransformCoordinatesFromFloatsToRef(pF[oF], pF[oF + 1], pF[oF + 2], FF, HF).toArray(pF, oF);
        if (this.setVerticesData(mF.j.PositionKind, pF, this.getVertexBuffer(mF.j.PositionKind).isUpdatable()), this.isVerticesDataPresent(mF.j.NormalKind)) {
          for (pF = this.getVerticesData(mF.j.NormalKind), oF = 0; oF < pF.length; oF += 3) YF.q.TransformNormalFromFloatsToRef(pF[oF], pF[oF + 1], pF[oF + 2], FF, HF).normalize().toArray(pF, oF);
          this.setVerticesData(mF.j.NormalKind, pF, this.getVertexBuffer(mF.j.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(mF.j.TangentKind)) {
          for (pF = this.getVerticesData(mF.j.TangentKind), oF = 0; oF < pF.length; oF += 4) YF.q.TransformNormalFromFloatsToRef(pF[oF], pF[oF + 1], pF[oF + 2], FF, HF).normalize().toArray(pF, oF);
          this.setVerticesData(mF.j.TangentKind, pF, this.getVertexBuffer(mF.j.TangentKind).isUpdatable())
        }
        return FF.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.hY = jF, this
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
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (jF && void 0 === jF._addToSceneRootNodes) {
          const pF = jF;
          return rF.source = this, rF.doNotCloneChildren = pF.doNotCloneChildren, rF.clonePhysicsImpostor = pF.clonePhysicsImpostor, rF.cloneThinInstances = pF.cloneThinInstances, new kF(FF, this.TE(), rF)
        }
        return new kF(FF, this.TE(), jF, this, pF, HF)
      }
      dispose(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const pF = this._internalMeshDataInfo;
        if (pF._onBeforeDrawObservable && pF._onBeforeDrawObservable.clear(), pF._onBeforeBindObservable && pF._onBeforeBindObservable.clear(), pF._onBeforeRenderObservable && pF._onBeforeRenderObservable.clear(), pF._onAfterRenderObservable && pF._onAfterRenderObservable.clear(), pF._onBetweenPassObservable && pF._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (pF.meshMap)
            for (const FF in pF.meshMap) {
              const jF = pF.meshMap[FF];
              jF && (jF._internalMeshDataInfo._source = null, pF.meshMap[FF] = void 0)
            }
          pF._source && pF._source._internalMeshDataInfo.meshMap && (pF._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const FF = this.TE().meshes;
          for (const jF of FF) {
            const FF = jF;
            FF._internalMeshDataInfo && FF._internalMeshDataInfo._source && FF._internalMeshDataInfo._source === this && (FF._internalMeshDataInfo._source = null)
          }
        }
        pF._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(FF, jF)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(FF, jF, pF, HF, oF, vF) {
        let WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          tF = arguments.length > 7 ? arguments[7] : void 0;
        const KF = this.TE();
        return (0, RF.u)(FF, (FF => {
          const tF = FF.width,
            KF = FF.height,
            zF = this.Gl().createCanvas(tF, KF).getContext("2d");
          zF.drawImage(FF, 0, 0);
          const CF = zF.getImageData(0, 0, tF, KF).data;
          this.applyDisplacementMapFromBuffer(CF, tF, KF, jF, pF, oF, vF, WF), HF && HF(this)
        }), tF || (() => {}), KF.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(FF, jF, pF, HF, oF, vF, WF) {
        let tF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(mF.j.PositionKind) || !this.isVerticesDataPresent(mF.j.NormalKind) || !this.isVerticesDataPresent(mF.j.UVKind)) return dF.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const KF = this.getVerticesData(mF.j.PositionKind, !0, !0),
          zF = this.getVerticesData(mF.j.NormalKind),
          CF = this.getVerticesData(mF.j.UVKind);
        let qF = YF.q.Zero();
        const gF = YF.q.Zero(),
          iF = YF.o.Zero();
        vF = vF || YF.o.Zero(), WF = WF || new YF.o(1, 1);
        for (let lF = 0; lF < KF.length; lF += 3) {
          YF.q.FromArrayToRef(KF, lF, qF), YF.q.FromArrayToRef(zF, lF, gF), YF.o.FromArrayToRef(CF, lF / 3 * 2, iF);
          const tF = 4 * ((Math.abs(iF.x * WF.x + vF.x % 1) * (jF - 1) % jF | 0) + (Math.abs(iF.y * WF.y + vF.y % 1) * (pF - 1) % pF | 0) * jF),
            sF = .3 * (FF[tF] / 255) + .59 * (FF[tF + 1] / 255) + .11 * (FF[tF + 2] / 255);
          gF.normalize(), gF.scaleInPlace(HF + (oF - HF) * sF), qF = qF.add(gF), qF.toArray(KF, lF)
        }
        return IF.e.ComputeNormals(KF, this.DvF(), zF), tF ? (this.setVerticesData(mF.j.PositionKind, KF), this.setVerticesData(mF.j.NormalKind, zF), this.setVerticesData(mF.j.UVKind, CF)) : (this.updateVerticesData(mF.j.PositionKind, KF), this.updateVerticesData(mF.j.NormalKind, zF)), this
      }
      _getFlattenedNormals(FF, jF) {
        const pF = new Float32Array(3 * FF.length);
        let HF = 0;
        const oF = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let vF = 0; vF < FF.length; vF += 3) {
          const WF = YF.q.FromArray(jF, 3 * FF[vF]),
            tF = YF.q.FromArray(jF, 3 * FF[vF + 1]),
            KF = YF.q.FromArray(jF, 3 * FF[vF + 2]),
            zF = WF.subtract(tF),
            CF = KF.subtract(tF),
            qF = YF.q.Normalize(YF.q.Cross(zF, CF));
          oF && qF.scaleInPlace(-1);
          for (let FF = 0; FF < 3; FF++) pF[HF++] = qF.x, pF[HF++] = qF.y, pF[HF++] = qF.z
        }
        return pF
      }
      _convertToUnIndexedMesh() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = this.getVerticesDataKinds().filter((FF => !this.getVertexBuffer(FF)?.getIsInstanced())),
          pF = this.DvF(!1, !0),
          HF = {},
          oF = (FF, jF) => {
            const HF = new Float32Array(pF.length * jF);
            let oF = 0;
            for (let vF = 0; vF < pF.length; vF++)
              for (let WF = 0; WF < jF; WF++) HF[oF++] = FF[pF[vF] * jF + WF];
            return HF
          },
          vF = this.KU(),
          WF = this.geometry ? this.hY.slice(0) : [];
        for (const tF of jF) HF[tF] = this.getVerticesData(tF);
        for (const tF of jF) {
          const jF = this.getVertexBuffer(tF),
            vF = jF.getSize();
          if (FF && tF === mF.j.NormalKind) {
            const FF = this._getFlattenedNormals(pF, HF[mF.j.PositionKind]);
            this.setVerticesData(mF.j.NormalKind, FF, jF.isUpdatable(), vF)
          } else this.setVerticesData(tF, oF(HF[tF], vF), jF.isUpdatable(), vF)
        }
        if (this.morphTargetManager) {
          for (let jF = 0; jF < this.morphTargetManager.numTargets; jF++) {
            const HF = this.morphTargetManager.getTarget(jF),
              vF = HF.getPositions();
            HF.SKF(oF(vF, 3));
            const WF = HF.getNormals();
            WF && HF.setNormals(FF ? this._getFlattenedNormals(pF, vF) : oF(WF, 3));
            const tF = HF.getTangents();
            tF && HF.setTangents(oF(tF, 3));
            const KF = HF.getUVs();
            KF && HF.setUVs(oF(KF, 2));
            const zF = HF.getColors();
            zF && HF.setColors(oF(zF, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let tF = 0; tF < pF.length; tF++) pF[tF] = tF;
        this.setIndices(pF), this._unIndexed = !0, this.releaseSubMeshes();
        for (const tF of WF) {
          const FF = tF.KU();
          LF.e.AddToMesh(tF.materialIndex, tF.indexStart, tF.indexCount, tF.indexStart, tF.indexCount, this).setBoundingInfo(FF)
        }
        return this.setBoundingInfo(vF), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = IF.e.ExtractFromMesh(this);
        let pF;
        if (FF && this.isVerticesDataPresent(mF.j.NormalKind) && jF.normals) {
          for (pF = 0; pF < jF.normals.length; pF++) jF.normals[pF] *= -1;
          this.setVerticesData(mF.j.NormalKind, jF.normals, this.isVertexBufferUpdatable(mF.j.NormalKind))
        }
        if (jF.indices) {
          let FF;
          for (pF = 0; pF < jF.indices.length; pF += 3) FF = jF.indices[pF + 1], jF.indices[pF + 1] = jF.indices[pF + 2], jF.indices[pF + 2] = FF;
          this.setIndices(jF.indices, null, this.isVertexBufferUpdatable(mF.j.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const jF = IF.e.ExtractFromMesh(this),
          pF = jF.indices && !Array.isArray(jF.indices) && Array.from ? Array.from(jF.indices) : jF.indices,
          HF = jF.positions && !Array.isArray(jF.positions) && Array.from ? Array.from(jF.positions) : jF.positions,
          oF = jF.uvs && !Array.isArray(jF.uvs) && Array.from ? Array.from(jF.uvs) : jF.uvs,
          vF = jF.normals && !Array.isArray(jF.normals) && Array.from ? Array.from(jF.normals) : jF.normals;
        if (pF && HF) {
          jF.indices = pF, jF.positions = HF, oF && (jF.uvs = oF), vF && (jF.normals = vF);
          const WF = FF + 1,
            tF = [];
          for (let FF = 0; FF < WF + 1; FF++) tF[FF] = [];
          let KF, zF;
          const CF = new YF.q(0, 0, 0),
            qF = new YF.q(0, 0, 0),
            gF = new YF.o(0, 0),
            iF = [],
            lF = [],
            sF = [];
          let ZF, yF, JF, RF = HF.length;
          oF && (yF = oF.length), vF && (JF = vF.length);
          for (let FF = 0; FF < pF.length; FF += 3) {
            lF[0] = pF[FF], lF[1] = pF[FF + 1], lF[2] = pF[FF + 2];
            for (let FF = 0; FF < 3; FF++)
              if (KF = lF[FF], zF = lF[(FF + 1) % 3], void 0 === sF[KF] && void 0 === sF[zF] ? (sF[KF] = [], sF[zF] = []) : (void 0 === sF[KF] && (sF[KF] = []), void 0 === sF[zF] && (sF[zF] = [])), void 0 === sF[KF][zF] && void 0 === sF[zF][KF]) {
                sF[KF][zF] = [], CF.x = (HF[3 * zF] - HF[3 * KF]) / WF, CF.y = (HF[3 * zF + 1] - HF[3 * KF + 1]) / WF, CF.z = (HF[3 * zF + 2] - HF[3 * KF + 2]) / WF, vF && (qF.x = (vF[3 * zF] - vF[3 * KF]) / WF, qF.y = (vF[3 * zF + 1] - vF[3 * KF + 1]) / WF, qF.z = (vF[3 * zF + 2] - vF[3 * KF + 2]) / WF), oF && (gF.x = (oF[2 * zF] - oF[2 * KF]) / WF, gF.y = (oF[2 * zF + 1] - oF[2 * KF + 1]) / WF), sF[KF][zF].push(KF);
                for (let FF = 1; FF < WF; FF++) sF[KF][zF].push(HF.length / 3), HF[RF++] = HF[3 * KF] + FF * CF.x, HF[RF++] = HF[3 * KF + 1] + FF * CF.y, HF[RF++] = HF[3 * KF + 2] + FF * CF.z, vF && (vF[JF++] = vF[3 * KF] + FF * qF.x, vF[JF++] = vF[3 * KF + 1] + FF * qF.y, vF[JF++] = vF[3 * KF + 2] + FF * qF.z), oF && (oF[yF++] = oF[2 * KF] + FF * gF.x, oF[yF++] = oF[2 * KF + 1] + FF * gF.y);
                sF[KF][zF].push(zF), sF[zF][KF] = [], ZF = sF[KF][zF].length;
                for (let FF = 0; FF < ZF; FF++) sF[zF][KF][FF] = sF[KF][zF][ZF - 1 - FF]
              } tF[0][0] = pF[FF], tF[1][0] = sF[pF[FF]][pF[FF + 1]][1], tF[1][1] = sF[pF[FF]][pF[FF + 2]][1];
            for (let jF = 2; jF < WF; jF++) {
              tF[jF][0] = sF[pF[FF]][pF[FF + 1]][jF], tF[jF][jF] = sF[pF[FF]][pF[FF + 2]][jF], CF.x = (HF[3 * tF[jF][jF]] - HF[3 * tF[jF][0]]) / jF, CF.y = (HF[3 * tF[jF][jF] + 1] - HF[3 * tF[jF][0] + 1]) / jF, CF.z = (HF[3 * tF[jF][jF] + 2] - HF[3 * tF[jF][0] + 2]) / jF, vF && (qF.x = (vF[3 * tF[jF][jF]] - vF[3 * tF[jF][0]]) / jF, qF.y = (vF[3 * tF[jF][jF] + 1] - vF[3 * tF[jF][0] + 1]) / jF, qF.z = (vF[3 * tF[jF][jF] + 2] - vF[3 * tF[jF][0] + 2]) / jF), oF && (gF.x = (oF[2 * tF[jF][jF]] - oF[2 * tF[jF][0]]) / jF, gF.y = (oF[2 * tF[jF][jF] + 1] - oF[2 * tF[jF][0] + 1]) / jF);
              for (let FF = 1; FF < jF; FF++) tF[jF][FF] = HF.length / 3, HF[RF++] = HF[3 * tF[jF][0]] + FF * CF.x, HF[RF++] = HF[3 * tF[jF][0] + 1] + FF * CF.y, HF[RF++] = HF[3 * tF[jF][0] + 2] + FF * CF.z, vF && (vF[JF++] = vF[3 * tF[jF][0]] + FF * qF.x, vF[JF++] = vF[3 * tF[jF][0] + 1] + FF * qF.y, vF[JF++] = vF[3 * tF[jF][0] + 2] + FF * qF.z), oF && (oF[yF++] = oF[2 * tF[jF][0]] + FF * gF.x, oF[yF++] = oF[2 * tF[jF][0] + 1] + FF * gF.y)
            }
            tF[WF] = sF[pF[FF + 1]][pF[FF + 2]], iF.push(tF[0][0], tF[1][0], tF[1][1]);
            for (let FF = 1; FF < WF; FF++) {
              let jF;
              for (jF = 0; jF < FF; jF++) iF.push(tF[FF][jF], tF[FF + 1][jF], tF[FF + 1][jF + 1]), iF.push(tF[FF][jF], tF[FF + 1][jF + 1], tF[FF][jF + 1]);
              iF.push(tF[FF][jF], tF[FF + 1][jF], tF[FF + 1][jF + 1])
            }
          }
          jF.indices = iF, jF.applyToMesh(this, this.isVertexBufferUpdatable(mF.j.PositionKind))
        } else dF.e.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const FF = IF.e.ExtractFromMesh(this),
          jF = FF.uvs,
          pF = FF.indices,
          HF = FF.positions,
          oF = FF.colors,
          vF = FF.matricesIndices,
          WF = FF.matricesWeights,
          tF = FF.matricesIndicesExtra,
          KF = FF.matricesWeightsExtra;
        if (void 0 === pF || void 0 === HF || null === pF || null === HF) dF.e.Warn("VertexData contains empty entries");
        else {
          const zF = [],
            CF = [],
            qF = [],
            gF = [],
            iF = [],
            lF = [],
            sF = [],
            ZF = [];
          let yF, JF = 0;
          const RF = {};
          let DF, hF;
          for (let FF = 0; FF < pF.length; FF += 3) {
            hF = [pF[FF], pF[FF + 1], pF[FF + 2]], yF = [];
            for (let FF = 0; FF < 3; FF++) {
              yF[FF] = "";
              for (let jF = 0; jF < 3; jF++) Math.abs(HF[3 * hF[FF] + jF]) < 1e-8 && (HF[3 * hF[FF] + jF] = 0), yF[FF] += HF[3 * hF[FF] + jF] + "|"
            }
            if (yF[0] != yF[1] && yF[0] != yF[2] && yF[1] != yF[2])
              for (let FF = 0; FF < 3; FF++) {
                if (DF = RF[yF[FF]], void 0 === DF) {
                  RF[yF[FF]] = JF, DF = JF++;
                  for (let jF = 0; jF < 3; jF++) zF.push(HF[3 * hF[FF] + jF]);
                  if (null !== oF && void 0 !== oF)
                    for (let jF = 0; jF < 4; jF++) gF.push(oF[4 * hF[FF] + jF]);
                  if (null !== jF && void 0 !== jF)
                    for (let pF = 0; pF < 2; pF++) qF.push(jF[2 * hF[FF] + pF]);
                  if (null !== vF && void 0 !== vF)
                    for (let jF = 0; jF < 4; jF++) iF.push(vF[4 * hF[FF] + jF]);
                  if (null !== WF && void 0 !== WF)
                    for (let jF = 0; jF < 4; jF++) lF.push(WF[4 * hF[FF] + jF]);
                  if (null !== tF && void 0 !== tF)
                    for (let jF = 0; jF < 4; jF++) sF.push(tF[4 * hF[FF] + jF]);
                  if (null !== KF && void 0 !== KF)
                    for (let jF = 0; jF < 4; jF++) ZF.push(KF[4 * hF[FF] + jF])
                }
                CF.push(DF)
              }
          }
          const bF = [];
          IF.e.ComputeNormals(zF, CF, bF), FF.positions = zF, FF.indices = CF, FF.normals = bF, null !== jF && void 0 !== jF && (FF.uvs = qF), null !== oF && void 0 !== oF && (FF.colors = gF), null !== vF && void 0 !== vF && (FF.matricesIndices = iF), null !== WF && void 0 !== WF && (FF.matricesWeights = lF), null !== tF && void 0 !== tF && (FF.matricesIndicesExtra = sF), null !== WF && void 0 !== WF && (FF.matricesWeightsExtra = ZF), FF.applyToMesh(this, this.isVertexBufferUpdatable(mF.j.PositionKind))
        }
      }
      static _instancedMeshFactory(FF, jF) {
        throw (0, BF.l)("InstancedMesh")
      }
      static _PhysicsImpostorParser(FF, jF, pF) {
        throw (0, BF.l)("PhysicsImpostor")
      }
      createInstance(FF) {
        const jF = kF._instancedMeshFactory(FF, this);
        return jF.parent = this.parent, jF
      }
      synchronizeInstances() {
        for (let FF = 0; FF < this.instances.length; FF++) {
          this.instances[FF]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(FF) {
        const jF = this.DvF(),
          pF = this.getVerticesData(mF.j.PositionKind);
        if (!pF || !jF) return this;
        const HF = [];
        for (let vF = 0; vF < pF.length; vF += 3) HF.push(YF.q.FromArray(pF, vF));
        const oF = [];
        return JF.e.SyncAsyncForLoop(HF.length, 40, (FF => {
          const jF = HF.length - 1 - FF,
            pF = HF[jF];
          for (let vF = 0; vF < jF; ++vF) {
            const FF = HF[vF];
            if (pF.equals(FF)) {
              oF[jF] = vF;
              break
            }
          }
        }), (() => {
          for (let FF = 0; FF < jF.length; ++FF) jF[FF] = oF[jF[FF]] || jF[FF];
          const pF = this.hY.slice(0);
          this.setIndices(jF), this.hY = pF, FF && FF(this)
        })), this
      }
      serialize() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        FF.name = this.name, FF.id = this.id, FF.uniqueId = this.uniqueId, FF.type = this.getClassName(), hF.c && hF.c.HasTags(this) && (FF.tags = hF.c.GetTags(this)), FF.position = this.position.RvF(), this.rotationQuaternion ? FF.rotationQuaternion = this.rotationQuaternion.RvF() : this.rotation && (FF.rotation = this.rotation.RvF()), FF.Xq = this.Xq.RvF(), this._postMultiplyPivotMatrix ? FF.pivotMatrix = this.getPivotMatrix().RvF() : FF.localMatrix = this.getPivotMatrix().RvF(), FF.isEnabled = this.isEnabled(!1), FF.isVisible = this.isVisible, FF.infiniteDistance = this.infiniteDistance, FF.pickable = this.gZ, FF.receiveShadows = this.receiveShadows, FF.billboardMode = this.billboardMode, FF.visibility = this.visibility, FF.Sl = this.Sl, FF.checkCollisions = this.checkCollisions, FF.ellipsoid = this.ellipsoid.RvF(), FF.ellipsoidOffset = this.ellipsoidOffset.RvF(), FF.ul = this.ul, FF.isBlocker = this.isBlocker, FF.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (FF.pB = !0), this.parent && this.parent._serializeAsParent(FF), FF.isUnIndexed = this.isUnIndexed;
        const jF = this._geometry;
        if (jF && this.hY) {
          FF.geometryUniqueId = jF.uniqueId, FF.geometryId = jF.id, FF.hY = [];
          for (let jF = 0; jF < this.hY.length; jF++) {
            const pF = this.hY[jF];
            FF.hY.push({
              materialIndex: pF.materialIndex,
              verticesStart: pF.verticesStart,
              verticesCount: pF.verticesCount,
              indexStart: pF.indexStart,
              indexCount: pF.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (FF.materialUniqueId = this.material.uniqueId, FF.materialId = this.material.id) : (this.material = null, FF.materialUniqueId = this._scene.defaultMaterial.uniqueId, FF.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (FF.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (FF.skeletonId = this.skeleton.id, FF.skeletonUniqueId = this.skeleton.uniqueId, FF.numBoneInfluencers = this.numBoneInfluencers), this.TE()._getComponent(AF.e.NAME_PHYSICSENGINE)) {
          const jF = this.getPhysicsImpostor?.();
          jF && (FF.physicsMass = jF.getParam("QW"), FF.physicsFriction = jF.getParam("friction"), FF.physicsRestitution = jF.getParam("QW"), FF.physicsImpostor = jF.type)
        }
        this.metadata && (FF.metadata = this.metadata), 0 !== this.meshBlendingTag && (FF.meshBlendingTag = this.meshBlendingTag), FF.instances = [];
        for (let pF = 0; pF < this.instances.length; pF++) {
          const jF = this.instances[pF];
          if (jF.doNotSerialize) continue;
          const HF = {
            name: jF.name,
            id: jF.id,
            isEnabled: jF.isEnabled(!1),
            isVisible: jF.isVisible,
            gZ: jF.gZ,
            checkCollisions: jF.checkCollisions,
            position: jF.position.RvF(),
            Xq: jF.Xq.RvF()
          };
          if (jF.parent && jF.parent._serializeAsParent(HF), jF.rotationQuaternion ? HF.rotationQuaternion = jF.rotationQuaternion.RvF() : jF.rotation && (HF.rotation = jF.rotation.RvF()), this.TE()._getComponent(AF.e.NAME_PHYSICSENGINE)) {
            const FF = jF.getPhysicsImpostor?.();
            FF && (HF.physicsMass = FF.getParam("QW"), HF.physicsFriction = FF.getParam("friction"), HF.physicsRestitution = FF.getParam("QW"), HF.physicsImpostor = FF.type)
          }
          jF.metadata && (HF.metadata = jF.metadata), jF.actionManager && (HF.actions = jF.actionManager.serialize(jF.name)), FF.instances.push(HF), EF.b.AppendSerializedAnimations(jF, HF), HF.TZ = jF.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (FF.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.LHF
          }, this._userThinInstanceBuffersStorage)) {
          const jF = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const FF in this._userThinInstanceBuffersStorage.data) jF.data[FF] = Array.from(this._userThinInstanceBuffersStorage.data[FF]), jF.sizes[FF] = this._userThinInstanceBuffersStorage.sizes[FF], jF.strides[FF] = this._userThinInstanceBuffersStorage.strides[FF];
          FF.thinInstances.userThinInstance = jF
        }
        return EF.b.AppendSerializedAnimations(this, FF), FF.TZ = this.serializeAnimationRanges(), FF.layerMask = this.layerMask, FF.alphaIndex = this.alphaIndex, FF.hasVertexAlpha = this.hasVertexAlpha, FF.overlayAlpha = this.overlayAlpha, FF.overlayColor = this.overlayColor.RvF(), FF.renderOverlay = this.renderOverlay, FF.applyFog = this.applyFog, this.actionManager && (FF.actions = this.actionManager.serialize(this.name)), FF
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const FF = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (FF && FF.vertexCount) {
          if (FF.vertexCount !== this.getTotalVertices()) return dF.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (FF.isUsingTextureForTargets) return;
          for (let jF = 0; jF < FF.numInfluencers; jF++) {
            const pF = FF.getActiveTarget(jF),
              HF = pF.getPositions();
            if (!HF) return void dF.e.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(mF.j.PositionKind + jF, HF, !1, 3);
            const oF = pF.getNormals();
            oF && this.geometry.setVerticesData(mF.j.NormalKind + jF, oF, !1, 3);
            const vF = pF.getTangents();
            vF && this.geometry.setVerticesData(mF.j.TangentKind + jF, vF, !1, 3);
            const WF = pF.getUVs();
            WF && this.geometry.setVerticesData(mF.j.UVKind + "_" + jF, WF, !1, 2);
            const tF = pF.getUV2s();
            tF && this.geometry.setVerticesData(mF.j.UV2Kind + "_" + jF, tF, !1, 2);
            const KF = pF.getColors();
            KF && this.geometry.setVerticesData(mF.j.ColorKind + jF, KF, !1, 4)
          }
        } else {
          let FF = 0;
          for (; this.geometry.isVerticesDataPresent(mF.j.PositionKind + FF);) this.geometry.removeVerticesData(mF.j.PositionKind + FF), this.geometry.isVerticesDataPresent(mF.j.NormalKind + FF) && this.geometry.removeVerticesData(mF.j.NormalKind + FF), this.geometry.isVerticesDataPresent(mF.j.TangentKind + FF) && this.geometry.removeVerticesData(mF.j.TangentKind + FF), this.geometry.isVerticesDataPresent(mF.j.UVKind + "_" + FF) && this.geometry.removeVerticesData(mF.j.UVKind + "_" + FF), this.geometry.isVerticesDataPresent(mF.j.UV2Kind + "_" + FF) && this.geometry.removeVerticesData(mF.j.UV2Kind + "_" + FF), this.geometry.isVerticesDataPresent(mF.j.ColorKind + FF) && this.geometry.removeVerticesData(mF.j.ColorKind + FF), FF++
        }
      }
      static Parse(FF, jF, pF) {
        let HF, oF = !1;
        if (FF.type && "LinesMesh" === FF.type ? HF = kF._LinesMeshParser(FF, jF) : FF.type && "GroundMesh" === FF.type ? HF = kF._GroundMeshParser(FF, jF) : FF.type && "GoldbergMesh" === FF.type ? HF = kF._GoldbergMeshParser(FF, jF) : FF.type && "GreasedLineMesh" === FF.type ? HF = kF._GreasedLineMeshParser(FF, jF) : FF.type && "TrailMesh" === FF.type ? HF = kF._TrailMeshParser(FF, jF) : FF.type && "GaussianSplattingMesh" === FF.type ? (HF = FF._isCompound ? kF._GaussianSplattingCompoundMeshParser(FF, jF) : kF._GaussianSplattingMeshParser(FF, jF), oF = !0) : FF.type && "GaussianSplattingPartProxyMesh" === FF.type ? (HF = kF._GaussianSplattingPartProxyMeshParser(FF, jF), oF = !0) : HF = new kF(FF.name, jF), HF.id = FF.id, HF._waitingParsedUniqueId = FF.uniqueId, hF.c && hF.c.AddTagsTo(HF, FF.tags), HF.position = YF.q.FromArray(FF.position), void 0 !== FF.metadata && (HF.metadata = FF.metadata), void 0 !== FF.meshBlendingTag && (HF.meshBlendingTag = FF.meshBlendingTag), FF.rotationQuaternion ? HF.rotationQuaternion = YF.f.FromArray(FF.rotationQuaternion) : FF.rotation && (HF.rotation = YF.q.FromArray(FF.rotation)), HF.Xq = YF.q.FromArray(FF.Xq), FF.localMatrix ? HF.setPreTransformMatrix(YF.e.FromArray(FF.localMatrix)) : FF.pivotMatrix && HF.setPivotMatrix(YF.e.FromArray(FF.pivotMatrix)), HF.gR(FF.isEnabled), HF.isVisible = FF.isVisible, HF.infiniteDistance = FF.infiniteDistance, HF.Sl = !!FF.Sl, HF.showBoundingBox = FF.showBoundingBox, HF.showSubMeshesBoundingBox = FF.showSubMeshesBoundingBox, void 0 !== FF.applyFog && (HF.applyFog = FF.applyFog), void 0 !== FF.pickable && (HF.gZ = FF.pickable), void 0 !== FF.alphaIndex && (HF.alphaIndex = FF.alphaIndex), HF.receiveShadows = FF.receiveShadows, void 0 !== FF.billboardMode && (HF.billboardMode = FF.billboardMode), void 0 !== FF.visibility && (HF.visibility = FF.visibility), HF.checkCollisions = FF.checkCollisions, HF.ul = !!FF.ul, FF.ellipsoid && (HF.ellipsoid = YF.q.FromArray(FF.ellipsoid)), FF.ellipsoidOffset && (HF.ellipsoidOffset = YF.q.FromArray(FF.ellipsoidOffset)), null != FF.overrideMaterialSideOrientation && (HF.sideOrientation = FF.overrideMaterialSideOrientation), void 0 !== FF.sideOrientation && (HF.sideOrientation = FF.sideOrientation), void 0 !== FF.isBlocker && (HF.isBlocker = FF.isBlocker), HF._shouldGenerateFlatShading = FF.useFlatShading, FF.pB && (HF._waitingData.pB = FF.pB), void 0 !== FF.parentId && (HF._waitingParentId = FF.parentId), void 0 !== FF.parentInstanceIndex && (HF._waitingParentInstanceIndex = FF.parentInstanceIndex), void 0 !== FF.actions && (HF._waitingData.actions = FF.actions), void 0 !== FF.overlayAlpha && (HF.overlayAlpha = FF.overlayAlpha), void 0 !== FF.overlayColor && (HF.overlayColor = XF.e.FromArray(FF.overlayColor)), void 0 !== FF.renderOverlay && (HF.renderOverlay = FF.renderOverlay), HF.isUnIndexed = !!FF.isUnIndexed, HF.hasVertexAlpha = FF.hasVertexAlpha, FF.delayLoadingFile ? (HF.delayLoadState = 4, HF.delayLoadingFile = pF + FF.delayLoadingFile, HF.buildBoundingInfo(YF.q.FromArray(FF.boundingBoxMinimum), YF.q.FromArray(FF.boundingBoxMaximum)), FF._binaryInfo && (HF._binaryInfo = FF._binaryInfo), HF._delayInfo = [], FF.hasUVs && HF._delayInfo.push(mF.j.UVKind), FF.hasUVs2 && HF._delayInfo.push(mF.j.UV2Kind), FF.hasUVs3 && HF._delayInfo.push(mF.j.UV3Kind), FF.hasUVs4 && HF._delayInfo.push(mF.j.UV4Kind), FF.hasUVs5 && HF._delayInfo.push(mF.j.UV5Kind), FF.hasUVs6 && HF._delayInfo.push(mF.j.UV6Kind), FF.hasColors && HF._delayInfo.push(mF.j.ColorKind), FF.hasMatricesIndices && HF._delayInfo.push(mF.j.MatricesIndicesKind), FF.hasMatricesWeights && HF._delayInfo.push(mF.j.MatricesWeightsKind), HF._delayLoadingFunction = MF.b._ImportGeometry, VF.e.ForceFullSceneLoadingForIncremental && HF._checkDelayState()) : oF || MF.b._ImportGeometry(FF, HF), FF.materialUniqueId ? HF._waitingMaterialId = FF.materialUniqueId : FF.materialId && (HF._waitingMaterialId = FF.materialId), FF.morphTargetManagerId > -1 && (HF._waitingMorphTargetManagerId = FF.morphTargetManagerId), void 0 !== FF.skeletonId && null !== FF.skeletonId && (HF.skeleton = jF.getLastSkeletonById(FF.skeletonId), HF._waitingSkeletonId = FF.skeletonId, FF.numBoneInfluencers && (HF.numBoneInfluencers = FF.numBoneInfluencers)), void 0 !== FF.skeletonUniqueId && null !== FF.skeletonUniqueId && (HF._waitingSkeletonUniqueId = FF.skeletonUniqueId), FF.animations) {
          for (let jF = 0; jF < FF.animations.length; jF++) {
            const pF = FF.animations[jF],
              oF = (0, nF.c)("BABYLON.Animation");
            oF && HF.animations.push(oF.Parse(pF))
          }
          QF.d.ParseAnimationRanges(HF, FF, jF)
        }
        if (FF.autoAnimate && jF.beginAnimation(HF, FF.autoAnimateFrom, FF.autoAnimateTo, FF.autoAnimateLoop, FF.autoAnimateSpeed || 1), FF.layerMask && !isNaN(FF.layerMask) ? HF.layerMask = Math.abs(parseInt(FF.layerMask)) : HF.layerMask = 268435455, FF.physicsImpostor && (HF.physicsImpostor = kF._PhysicsImpostorParser(jF, HF, FF)), FF.lodMeshIds && (HF._waitingData.lods = {
            ids: FF.lodMeshIds,
            distances: FF.lodDistances ? FF.lodDistances : null,
            coverages: FF.lodCoverages ? FF.lodCoverages : null
          }), FF.instances)
          for (let vF = 0; vF < FF.instances.length; vF++) {
            const pF = FF.instances[vF],
              oF = HF.createInstance(pF.name);
            if (pF.id && (oF.id = pF.id), hF.c && (pF.tags ? hF.c.AddTagsTo(oF, pF.tags) : hF.c.AddTagsTo(oF, FF.tags)), oF.position = YF.q.FromArray(pF.position), void 0 !== pF.metadata && (oF.metadata = pF.metadata), void 0 !== pF.parentId && (oF._waitingParentId = pF.parentId), void 0 !== pF.parentInstanceIndex && (oF._waitingParentInstanceIndex = pF.parentInstanceIndex), void 0 !== pF.isEnabled && null !== pF.isEnabled && oF.gR(pF.isEnabled), void 0 !== pF.isVisible && null !== pF.isVisible && (oF.isVisible = pF.isVisible), void 0 !== pF.gZ && null !== pF.gZ && (oF.gZ = pF.gZ), pF.rotationQuaternion ? oF.rotationQuaternion = YF.f.FromArray(pF.rotationQuaternion) : pF.rotation && (oF.rotation = YF.q.FromArray(pF.rotation)), oF.Xq = YF.q.FromArray(pF.Xq), void 0 != pF.checkCollisions && null != pF.checkCollisions && (oF.checkCollisions = pF.checkCollisions), void 0 != pF.pickable && null != pF.pickable && (oF.gZ = pF.pickable), void 0 != pF.showBoundingBox && null != pF.showBoundingBox && (oF.showBoundingBox = pF.showBoundingBox), void 0 != pF.showSubMeshesBoundingBox && null != pF.showSubMeshesBoundingBox && (oF.showSubMeshesBoundingBox = pF.showSubMeshesBoundingBox), void 0 != pF.alphaIndex && null != pF.showSubMeshesBoundingBox && (oF.alphaIndex = pF.alphaIndex), pF.physicsImpostor && (oF.physicsImpostor = kF._PhysicsImpostorParser(jF, oF, pF)), void 0 !== pF.actions && (oF._waitingData.actions = pF.actions), pF.animations) {
              for (let FF = 0; FF < pF.animations.length; FF++) {
                const jF = pF.animations[FF],
                  HF = (0, nF.c)("BABYLON.Animation");
                HF && oF.animations.push(HF.Parse(jF))
              }
              QF.d.ParseAnimationRanges(oF, pF, jF), pF.autoAnimate && jF.beginAnimation(oF, pF.autoAnimateFrom, pF.autoAnimateTo, pF.autoAnimateLoop, pF.autoAnimateSpeed || 1)
            }
          }
        if (FF.thinInstances) {
          const jF = FF.thinInstances;
          if (HF.LHF = !!jF.enablePicking, jF.matrixData ? (HF.wjF("matrix", new Float32Array(jF.matrixData), 16, !1), HF._thinInstanceDataStorage.matrixBufferSize = jF.matrixBufferSize, HF._thinInstanceDataStorage.instancesCount = jF.instancesCount) : HF._thinInstanceDataStorage.matrixBufferSize = jF.matrixBufferSize, FF.thinInstances.userThinInstance) {
            const jF = FF.thinInstances.userThinInstance;
            for (const FF in jF.data) HF.wjF(FF, new Float32Array(jF.data[FF]), jF.strides[FF], !1), HF._userThinInstanceBuffersStorage.sizes[FF] = jF.sizes[FF]
          }
        }
        return HF
      }
      setPositionsForCPUSkinning() {
        const FF = this._internalMeshDataInfo;
        if (!FF._sourcePositions) {
          const jF = this.getVerticesData(mF.j.PositionKind);
          if (!jF) return FF._sourcePositions;
          FF._sourcePositions = new Float32Array(jF), this.isVertexBufferUpdatable(mF.j.PositionKind) || this.setVerticesData(mF.j.PositionKind, jF, !0)
        }
        return FF._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const FF = this._internalMeshDataInfo;
        if (!FF._sourceNormals) {
          const jF = this.getVerticesData(mF.j.NormalKind);
          if (!jF) return FF._sourceNormals;
          FF._sourceNormals = new Float32Array(jF), this.isVertexBufferUpdatable(mF.j.NormalKind) || this.setVerticesData(mF.j.NormalKind, jF, !0)
        }
        return FF._sourceNormals
      }
      applySkeleton(FF) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.TE().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.TE().getFrameId(), !this.isVerticesDataPresent(mF.j.PositionKind)) return this;
        if (!this.isVerticesDataPresent(mF.j.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(mF.j.MatricesWeightsKind)) return this;
        const jF = this.isVerticesDataPresent(mF.j.NormalKind),
          pF = this._internalMeshDataInfo;
        if (!pF._sourcePositions) {
          const FF = this.hY.slice();
          this.setPositionsForCPUSkinning(), this.hY = FF
        }
        jF && !pF._sourceNormals && this.setNormalsForCPUSkinning();
        let HF = this.getVerticesData(mF.j.PositionKind);
        if (!HF) return this;
        HF instanceof Float32Array || (HF = new Float32Array(HF));
        let oF = this.getVerticesData(mF.j.NormalKind);
        if (jF) {
          if (!oF) return this;
          oF instanceof Float32Array || (oF = new Float32Array(oF))
        }
        const vF = this.getVerticesData(mF.j.MatricesIndicesKind),
          WF = this.getVerticesData(mF.j.MatricesWeightsKind);
        if (!WF || !vF) return this;
        const tF = this.numBoneInfluencers > 4,
          KF = tF ? this.getVerticesData(mF.j.MatricesIndicesExtraKind) : null,
          zF = tF ? this.getVerticesData(mF.j.MatricesWeightsExtraKind) : null,
          CF = FF.getTransformMatrices(this),
          qF = YF.q.Zero(),
          gF = new YF.e,
          iF = new YF.e;
        let lF, sF = 0;
        for (let ZF = 0; ZF < HF.length; ZF += 3, sF += 4) {
          let FF;
          for (lF = 0; lF < 4; lF++) FF = WF[sF + lF], FF > 0 && (YF.e.FromFloat32ArrayToRefScaled(CF, Math.floor(16 * vF[sF + lF]), FF, iF), gF.addToSelf(iF));
          if (tF)
            for (lF = 0; lF < 4; lF++) FF = zF[sF + lF], FF > 0 && (YF.e.FromFloat32ArrayToRefScaled(CF, Math.floor(16 * KF[sF + lF]), FF, iF), gF.addToSelf(iF));
          YF.q.TransformCoordinatesFromFloatsToRef(pF._sourcePositions[ZF], pF._sourcePositions[ZF + 1], pF._sourcePositions[ZF + 2], gF, qF), qF.toArray(HF, ZF), jF && (YF.q.TransformNormalFromFloatsToRef(pF._sourceNormals[ZF], pF._sourceNormals[ZF + 1], pF._sourceNormals[ZF + 2], gF, qF), qF.toArray(oF, ZF)), gF.reset()
        }
        return this.updateVerticesData(mF.j.PositionKind, HF), jF && this.updateVerticesData(mF.j.NormalKind, oF), this
      }
      static MinMax(FF) {
        let jF = null,
          pF = null;
        for (const HF of FF) {
          const FF = HF.KU().boundingBox;
          jF && pF ? (jF.minimizeInPlace(FF.minimumWorld), pF.maximizeInPlace(FF.maximumWorld)) : (jF = FF.minimumWorld.clone(), pF = FF.maximumWorld.clone())
        }
        return jF && pF ? {
          min: jF,
          max: pF
        } : {
          min: YF.q.Zero(),
          max: YF.q.Zero()
        }
      }
      static Center(FF) {
        const jF = FF instanceof Array ? kF.MinMax(FF) : FF;
        return YF.q.Center(jF.min, jF.max)
      }
      static MergeMeshes(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 ? arguments[3] : void 0,
          oF = arguments.length > 4 ? arguments[4] : void 0,
          vF = arguments.length > 5 ? arguments[5] : void 0;
        return (0, bF.k)(kF._MergeMeshesCoroutine(FF, jF, pF, HF, oF, vF, !1))
      }
      static async MergeMeshesAsync(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 ? arguments[3] : void 0,
          oF = arguments.length > 4 ? arguments[4] : void 0,
          vF = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, bF.i)(kF._MergeMeshesCoroutine(FF, jF, pF, HF, oF, vF, !0), (0, bF.c)())
      }
      static * _MergeMeshesCoroutine(FF) {
        let jF, pF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          HF = arguments.length > 2 ? arguments[2] : void 0,
          oF = arguments.length > 3 ? arguments[3] : void 0,
          vF = arguments.length > 4 ? arguments[4] : void 0,
          WF = arguments.length > 5 ? arguments[5] : void 0,
          tF = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (FF = FF.filter(Boolean)).length) return null;
        if (!HF) {
          let pF = 0;
          for (jF = 0; jF < FF.length; jF++)
            if (pF += FF[jF].getTotalVertices(), pF >= 65536) return dF.e.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const KF = FF[0];
        WF && (vF = !1, FF.sort(((FF, jF) => (FF.material?.uniqueId ?? -1) - (jF.material?.uniqueId ?? -1))));
        const zF = new Array,
          CF = new Array,
          qF = new Array,
          gF = FF[0].sideOrientation;
        for (jF = 0; jF < FF.length; jF++) {
          const pF = FF[jF];
          if (pF.uE) return dF.e.Warn("Cannot merge instance meshes."), null;
          if (gF !== pF.sideOrientation) return dF.e.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (vF || WF) {
            const FF = qF.reduce(((FF, jF) => Math.max(FF, jF.start + jF.count)), 0);
            if (WF)
              if (pF.material) {
                const jF = pF.material;
                if (jF instanceof aF.d) {
                  for (let FF = 0; FF < jF.ujF.length; FF++) zF.indexOf(jF.ujF[FF]) < 0 && zF.push(jF.ujF[FF]);
                  for (let HF = 0; HF < pF.hY.length; HF++) CF.push(zF.indexOf(jF.ujF[pF.hY[HF].materialIndex])), qF.push({
                    start: FF + pF.hY[HF].indexStart,
                    count: pF.hY[HF].indexCount
                  })
                } else {
                  zF.indexOf(jF) < 0 && zF.push(jF);
                  for (let HF = 0; HF < pF.hY.length; HF++) CF.push(zF.indexOf(jF)), qF.push({
                    start: FF + pF.hY[HF].indexStart,
                    count: pF.hY[HF].indexCount
                  })
                }
              } else
                for (let jF = 0; jF < pF.hY.length; jF++) CF.push(0), qF.push({
                  start: FF + pF.hY[jF].indexStart,
                  count: pF.hY[jF].indexCount
                });
            else qF.push({
              start: FF,
              count: pF.getTotalIndices()
            })
          }
        }
        if (WF && qF.length > 1) {
          let FF = 0;
          for (let jF = 1; jF < qF.length; jF++) {
            const pF = qF[FF],
              HF = qF[jF];
            CF[jF] === CF[FF] && pF.start + pF.count === HF.start ? pF.count += HF.count : (FF++, qF[FF] = HF, CF[FF] = CF[jF])
          }
          qF.length = FF + 1, CF.length = FF + 1
        }
        const iF = FF => {
            const jF = FF.computeWorldMatrix(!0);
            return {
              vertexData: IF.e.ExtractFromMesh(FF, !1, !1),
              transform: jF
            }
          },
          {
            vertexData: lF,
            transform: sF
          } = iF(FF[0]);
        tF && (yield);
        const ZF = new Array(FF.length - 1);
        for (let bF = 1; bF < FF.length; bF++) ZF[bF - 1] = iF(FF[bF]), tF && (yield);
        const yF = lF._mergeCoroutine(sF, ZF, HF, tF, !pF);
        let JF = yF.next();
        for (; !JF.done;) tF && (yield), JF = yF.next();
        const RF = JF.value;
        oF || (oF = new kF(KF.name + "_merged", KF.TE()));
        const DF = RF._applyToCoroutine(oF, void 0, tF);
        let hF = DF.next();
        for (; !hF.done;) tF && (yield), hF = DF.next();
        if (oF.checkCollisions = KF.checkCollisions, oF.sideOrientation = KF.sideOrientation, pF)
          for (jF = 0; jF < FF.length; jF++) FF[jF].dispose();
        if (vF || WF) {
          for (oF.releaseSubMeshes(), jF = 0; jF < qF.length;) LF.e.CreateFromIndices(0, qF[jF].start, qF[jF].count, oF, void 0, !1), jF++;
          for (const FF of oF.hY) FF.refreshBoundingInfo();
          oF.computeWorldMatrix(!0)
        }
        if (WF) {
          const FF = new aF.d(KF.name + "_merged", KF.TE());
          FF.ujF = zF;
          for (let jF = 0; jF < oF.hY.length; jF++) oF.hY[jF].materialIndex = CF[jF];
          oF.material = FF
        } else oF.material = KF.material;
        return oF
      }
      ajF(FF) {
        FF._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(FF)
      }
      EjF(FF) {
        const jF = FF._indexInSourceMeshInstanceArray;
        if (-1 != jF) {
          if (jF !== this.instances.length - 1) {
            const FF = this.instances[this.instances.length - 1];
            this.instances[jF] = FF, FF._indexInSourceMeshInstanceArray = jF
          }
          FF._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === xF.d.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(FF) {
        const jF = this.TE();
        return jF.forcePointsCloud ? xF.d.PointFillMode : jF.forceWireframe ? xF.d.WireFrameFillMode : this.overrideRenderingFillMode ?? FF
      }
      setMaterialByID(FF) {
        return this.setMaterialById(FF)
      }
      static CreateRibbon(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(FF, jF, pF, HF, oF, vF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(FF, jF, pF, HF, oF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(FF, jF, pF, HF, oF, vF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(FF, jF, pF, HF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(FF, jF, pF, HF, oF, vF, WF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(FF, jF, pF, HF, oF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(FF, jF, pF, HF, oF, vF, WF, tF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(FF, jF, pF, HF, oF, vF, WF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(FF, jF, pF, HF, oF, vF, WF, tF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(FF, jF, pF, HF, oF, vF, WF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(FF, jF, pF, HF, oF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(FF, jF, pF, HF, oF, vF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(FF, jF, pF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(FF, jF, pF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(FF, jF, pF, HF, oF, vF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(FF, jF, pF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(FF) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    kF.FRONTSIDE = IF.e.FRONTSIDE, kF.BACKSIDE = IF.e.BACKSIDE, kF.DOUBLESIDE = IF.e.DOUBLESIDE, kF.DEFAULTSIDE = IF.e.DEFAULTSIDE, kF.NO_CAP = 0, kF.CAP_START = 1, kF.CAP_END = 2, kF.CAP_ALL = 3, kF.NO_FLIP = 0, kF.FLIP_TILE = 1, kF.ROTATE_TILE = 2, kF.FLIP_ROW = 3, kF.ROTATE_ROW = 4, kF.FLIP_N_ROTATE_TILE = 5, kF.FLIP_N_ROTATE_ROW = 6, kF.CENTER = 0, kF.LEFT = 1, kF.RIGHT = 2, kF.TOP = 3, kF.BOTTOM = 4, kF.INSTANCEDMESH_SORT_TRANSPARENT = !1, kF._GroundMeshParser = (FF, jF) => {
      throw (0, BF.l)("GroundMesh")
    }, kF._GoldbergMeshParser = (FF, jF) => {
      throw (0, BF.l)("GoldbergMesh")
    }, kF._LinesMeshParser = (FF, jF) => {
      throw (0, BF.l)("LinesMesh")
    }, kF._GreasedLineMeshParser = (FF, jF) => {
      throw (0, BF.l)("GreasedLineMesh")
    }, kF._GreasedLineRibbonMeshParser = (FF, jF) => {
      throw (0, BF.l)("GreasedLineRibbonMesh")
    }, kF._TrailMeshParser = (FF, jF) => {
      throw (0, BF.l)("TrailMesh")
    }, kF._GaussianSplattingMeshParser = (FF, jF) => {
      throw (0, BF.l)("GaussianSplattingMesh")
    }, kF._GaussianSplattingPartProxyMeshParser = (FF, jF) => {
      throw (0, BF.l)("GaussianSplattingPartProxyMesh")
    }, kF._GaussianSplattingCompoundMeshParser = (FF, jF) => {
      throw (0, BF.l)("GaussianSplattingCompoundMesh")
    };
    let PF = !1;

    function NF() {
      PF || (PF = !0, (0, nF.d)("BABYLON.Mesh", kF))
    }(HF = kF.prototype).pU ?? (HF.pU = (0, BF.k)("Mesh", "pU")), (oF = kF.prototype).simplify ?? (oF.simplify = (0, BF.k)("Mesh", "simplify")), (vF = kF.prototype).thinInstanceAdd ?? (vF.thinInstanceAdd = (0, BF.k)("Mesh", "thinInstanceAdd")), (WF = kF.prototype).thinInstanceAddSelf ?? (WF.thinInstanceAddSelf = (0, BF.k)("Mesh", "thinInstanceAddSelf")), (tF = kF.prototype).thinInstanceRegisterAttribute ?? (tF.thinInstanceRegisterAttribute = (0, BF.k)("Mesh", "thinInstanceRegisterAttribute")), (KF = kF.prototype).thinInstanceSetMatrixAt ?? (KF.thinInstanceSetMatrixAt = (0, BF.k)("Mesh", "thinInstanceSetMatrixAt")), (zF = kF.prototype).thinInstanceSetAttributeAt ?? (zF.thinInstanceSetAttributeAt = (0, BF.k)("Mesh", "thinInstanceSetAttributeAt")), (CF = kF.prototype).wjF ?? (CF.wjF = (0, BF.k)("Mesh", "wjF")), (qF = kF.prototype).thinInstanceGetWorldMatrices ?? (qF.thinInstanceGetWorldMatrices = (0, BF.k)("Mesh", "thinInstanceGetWorldMatrices")), (gF = kF.prototype).AjF ?? (gF.AjF = (0, BF.k)("Mesh", "AjF")), (iF = kF.prototype).thinInstancePartialBufferUpdate ?? (iF.thinInstancePartialBufferUpdate = (0, BF.k)("Mesh", "thinInstancePartialBufferUpdate")), (lF = kF.prototype).thinInstanceRefreshBoundingInfo ?? (lF.thinInstanceRefreshBoundingInfo = (0, BF.k)("Mesh", "thinInstanceRefreshBoundingInfo")), (sF = kF.prototype).getEmittedParticleSystems ?? (sF.getEmittedParticleSystems = (0, BF.k)("Mesh", "getEmittedParticleSystems")), (ZF = kF.prototype).getHierarchyEmittedParticleSystems ?? (ZF.getHierarchyEmittedParticleSystems = (0, BF.k)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(kF.prototype, "edgesShareWithInstances") || Object.defineProperty(kF.prototype, "edgesShareWithInstances", (0, BF.h)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(kF.prototype, "LHF") || Object.defineProperty(kF.prototype, "LHF", (0, BF.h)("Mesh", "LHF")), Object.getOwnPropertyDescriptor(kF.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(kF.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, BF.h)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(kF.prototype, "TjF") || Object.defineProperty(kF.prototype, "TjF", (0, BF.h)("Mesh", "TjF"))
  },
  43197: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => lF
    });
    var HF = pF(42813),
      oF = pF(39410),
      vF = pF(42944),
      WF = pF(42697),
      tF = pF(39509),
      KF = pF(41093),
      zF = pF(42815),
      CF = pF(43193),
      qF = pF(42867),
      gF = pF(43078);
    class iF {}
    let lF = (() => {
      var FF;
      let jF, pF, lF, sF, ZF = [];
      return FF = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, CF.e)(this._applyToCoroutine.bind(this)), this.uniqueId = FF._UniqueIdGenerator, FF._UniqueIdGenerator++
        }
        set(FF, jF) {
          switch (FF.length || KF.e.Warn(`Setting vertex data kind '${jF}' with an empty array`), jF) {
            case vF.j.PositionKind:
              this.positions = FF;
              break;
            case vF.j.NormalKind:
              this.normals = FF;
              break;
            case vF.j.TangentKind:
              this.tangents = FF;
              break;
            case vF.j.UVKind:
              this.uvs = FF;
              break;
            case vF.j.UV2Kind:
              this.uvs2 = FF;
              break;
            case vF.j.UV3Kind:
              this.uvs3 = FF;
              break;
            case vF.j.UV4Kind:
              this.uvs4 = FF;
              break;
            case vF.j.UV5Kind:
              this.uvs5 = FF;
              break;
            case vF.j.UV6Kind:
              this.uvs6 = FF;
              break;
            case vF.j.ColorKind:
              this.colors = FF;
              break;
            case vF.j.MatricesIndicesKind:
              this.matricesIndices = FF;
              break;
            case vF.j.MatricesWeightsKind:
              this.matricesWeights = FF;
              break;
            case vF.j.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = FF;
              break;
            case vF.j.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = FF
          }
        }
        applyToMesh(FF, jF) {
          return this._applyTo(FF, jF, !1), this
        }
        applyToGeometry(FF, jF) {
          return this._applyTo(FF, jF, !1), this
        }
        updateMesh(FF) {
          return this._update(FF), this
        }
        updateGeometry(FF) {
          return this._update(FF), this
        }* _applyToCoroutine(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            pF = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (FF.setVerticesData(vF.j.PositionKind, this.positions, jF), pF && (yield)), this.normals && (FF.setVerticesData(vF.j.NormalKind, this.normals, jF), pF && (yield)), this.tangents && (FF.setVerticesData(vF.j.TangentKind, this.tangents, jF), pF && (yield)), this.uvs && (FF.setVerticesData(vF.j.UVKind, this.uvs, jF), pF && (yield)), this.uvs2 && (FF.setVerticesData(vF.j.UV2Kind, this.uvs2, jF), pF && (yield)), this.uvs3 && (FF.setVerticesData(vF.j.UV3Kind, this.uvs3, jF), pF && (yield)), this.uvs4 && (FF.setVerticesData(vF.j.UV4Kind, this.uvs4, jF), pF && (yield)), this.uvs5 && (FF.setVerticesData(vF.j.UV5Kind, this.uvs5, jF), pF && (yield)), this.uvs6 && (FF.setVerticesData(vF.j.UV6Kind, this.uvs6, jF), pF && (yield)), this.colors) {
            const HF = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            FF.setVerticesData(vF.j.ColorKind, this.colors, jF, HF), this.hasVertexAlpha && void 0 !== FF.hasVertexAlpha && (FF.hasVertexAlpha = !0), pF && (yield)
          }
          if (this.matricesIndices && (FF.setVerticesData(vF.j.MatricesIndicesKind, this.matricesIndices, jF), pF && (yield)), this.matricesWeights && (FF.setVerticesData(vF.j.MatricesWeightsKind, this.matricesWeights, jF), pF && (yield)), this.matricesIndicesExtra && (FF.setVerticesData(vF.j.MatricesIndicesExtraKind, this.matricesIndicesExtra, jF), pF && (yield)), this.matricesWeightsExtra && (FF.setVerticesData(vF.j.MatricesWeightsExtraKind, this.matricesWeightsExtra, jF), pF && (yield)), this.indices ? (FF.setIndices(this.indices, null, jF), pF && (yield)) : FF.setIndices([], null), FF.hY && this.materialInfos && this.materialInfos.length > 1) {
            const jF = FF;
            jF.hY = [];
            for (const FF of this.materialInfos) new gF.e(FF.materialIndex, FF.verticesStart, FF.verticesCount, FF.indexStart, FF.indexCount, jF)
          }
          return this
        }
        _update(FF, jF, pF) {
          return this.positions && FF.updateVerticesData(vF.j.PositionKind, this.positions, jF, pF), this.normals && FF.updateVerticesData(vF.j.NormalKind, this.normals, jF, pF), this.tangents && FF.updateVerticesData(vF.j.TangentKind, this.tangents, jF, pF), this.uvs && FF.updateVerticesData(vF.j.UVKind, this.uvs, jF, pF), this.uvs2 && FF.updateVerticesData(vF.j.UV2Kind, this.uvs2, jF, pF), this.uvs3 && FF.updateVerticesData(vF.j.UV3Kind, this.uvs3, jF, pF), this.uvs4 && FF.updateVerticesData(vF.j.UV4Kind, this.uvs4, jF, pF), this.uvs5 && FF.updateVerticesData(vF.j.UV5Kind, this.uvs5, jF, pF), this.uvs6 && FF.updateVerticesData(vF.j.UV6Kind, this.uvs6, jF, pF), this.colors && FF.updateVerticesData(vF.j.ColorKind, this.colors, jF, pF), this.matricesIndices && FF.updateVerticesData(vF.j.MatricesIndicesKind, this.matricesIndices, jF, pF), this.matricesWeights && FF.updateVerticesData(vF.j.MatricesWeightsKind, this.matricesWeights, jF, pF), this.matricesIndicesExtra && FF.updateVerticesData(vF.j.MatricesIndicesExtraKind, this.matricesIndicesExtra, jF, pF), this.matricesWeightsExtra && FF.updateVerticesData(vF.j.MatricesWeightsExtraKind, this.matricesWeightsExtra, jF, pF), this.indices && FF.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
          const vF = oF.m.wl[0],
            WF = oF.m.wl[1];
          for (let tF = pF; tF < pF + HF; tF += 3) oF.q.FromArrayToRef(FF, tF, vF), oF.q.TransformCoordinatesToRef(vF, jF, WF), FF[tF] = WF.x, FF[tF + 1] = WF.y, FF[tF + 2] = WF.z
        }
        static _TransformVector3Normals(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
          const vF = oF.m.wl[0],
            WF = oF.m.wl[1];
          for (let tF = pF; tF < pF + HF; tF += 3) oF.q.FromArrayToRef(FF, tF, vF), oF.q.TransformNormalToRef(vF, jF, WF), FF[tF] = WF.x, FF[tF + 1] = WF.y, FF[tF + 2] = WF.z
        }
        static _TransformVector4Normals(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
          const vF = oF.m.Vector4[0],
            WF = oF.m.Vector4[1];
          for (let tF = pF; tF < pF + HF; tF += 4) oF.r.FromArrayToRef(FF, tF, vF), oF.r.TransformNormalToRef(vF, jF, WF), FF[tF] = WF.x, FF[tF + 1] = WF.y, FF[tF + 2] = WF.z, FF[tF + 3] = WF.w
        }
        static _FlipFaces(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.length;
          for (let HF = jF; HF < jF + pF; HF += 3) {
            const jF = FF[HF + 1];
            FF[HF + 1] = FF[HF + 2], FF[HF + 2] = jF
          }
        }
        transform(jF) {
          const pF = jF.determinant() < 0;
          return this.positions && FF._TransformVector3Coordinates(this.positions, jF), this.normals && FF._TransformVector3Normals(this.normals, jF), this.tangents && FF._TransformVector4Normals(this.tangents, jF), pF && this.indices && FF._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const jF = [];
          for (const pF of this.materialInfos) {
            const HF = new FF;
            if (this.positions && (HF.positions = this.positions.slice(3 * pF.verticesStart, 3 * (pF.verticesCount + pF.verticesStart))), this.normals && (HF.normals = this.normals.slice(3 * pF.verticesStart, 3 * (pF.verticesCount + pF.verticesStart))), this.tangents && (HF.tangents = this.tangents.slice(4 * pF.verticesStart, 4 * (pF.verticesCount + pF.verticesStart))), this.colors && (HF.colors = this.colors.slice(4 * pF.verticesStart, 4 * (pF.verticesCount + pF.verticesStart))), this.uvs && (HF.uvs = this.uvs.slice(2 * pF.verticesStart, 2 * (pF.verticesCount + pF.verticesStart))), this.uvs2 && (HF.uvs2 = this.uvs2.slice(2 * pF.verticesStart, 2 * (pF.verticesCount + pF.verticesStart))), this.uvs3 && (HF.uvs3 = this.uvs3.slice(2 * pF.verticesStart, 2 * (pF.verticesCount + pF.verticesStart))), this.uvs4 && (HF.uvs4 = this.uvs4.slice(2 * pF.verticesStart, 2 * (pF.verticesCount + pF.verticesStart))), this.uvs5 && (HF.uvs5 = this.uvs5.slice(2 * pF.verticesStart, 2 * (pF.verticesCount + pF.verticesStart))), this.uvs6 && (HF.uvs6 = this.uvs6.slice(2 * pF.verticesStart, 2 * (pF.verticesCount + pF.verticesStart))), this.matricesIndices && (HF.matricesIndices = this.matricesIndices.slice(4 * pF.verticesStart, 4 * (pF.verticesCount + pF.verticesStart))), this.matricesIndicesExtra && (HF.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * pF.verticesStart, 4 * (pF.verticesCount + pF.verticesStart))), this.matricesWeights && (HF.matricesWeights = this.matricesWeights.slice(4 * pF.verticesStart, 4 * (pF.verticesCount + pF.verticesStart))), this.matricesWeightsExtra && (HF.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * pF.verticesStart, 4 * (pF.verticesCount + pF.verticesStart))), this.indices) {
              HF.indices = [];
              for (let FF = pF.indexStart; FF < pF.indexStart + pF.indexCount; FF++) HF.indices.push(this.indices[FF] - pF.verticesStart)
            }
            const oF = new iF;
            oF.indexStart = 0, oF.indexCount = HF.indices ? HF.indices.length : 0, oF.materialIndex = pF.materialIndex, oF.verticesStart = 0, oF.verticesCount = (HF.positions ? HF.positions.length : 0) / 3, HF.materialInfos = [oF], jF.push(HF)
          }
          return jF
        }
        merge(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const vF = Array.isArray(FF) ? FF.map((FF => ({
            vertexData: FF
          }))) : [{
            vertexData: FF
          }];
          return (0, CF.k)(this._mergeCoroutine(void 0, vF, jF, !1, pF, HF, oF))
        }* _mergeCoroutine(jF, pF) {
          let HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            oF = arguments.length > 3 ? arguments[3] : void 0,
            WF = arguments.length > 4 ? arguments[4] : void 0,
            tF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            KF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let zF = pF.map((FF => FF.vertexData)),
            CF = this;
          if (KF)
            for (const FF of zF) FF && (FF._validate(), !this.normals && FF.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && FF.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && FF.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && FF.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && FF.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && FF.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && FF.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && FF.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && FF.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && FF.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && FF.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && FF.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && FF.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const FF of zF)
            if (FF)
              if (KF) this.normals && !FF.normals && (FF.normals = new Float32Array(FF.positions.length)), this.tangents && !FF.tangents && (FF.tangents = new Float32Array(FF.positions.length / 3 * 4)), this.uvs && !FF.uvs && (FF.uvs = new Float32Array(FF.positions.length / 3 * 2)), this.uvs2 && !FF.uvs2 && (FF.uvs2 = new Float32Array(FF.positions.length / 3 * 2)), this.uvs3 && !FF.uvs3 && (FF.uvs3 = new Float32Array(FF.positions.length / 3 * 2)), this.uvs4 && !FF.uvs4 && (FF.uvs4 = new Float32Array(FF.positions.length / 3 * 2)), this.uvs5 && !FF.uvs5 && (FF.uvs5 = new Float32Array(FF.positions.length / 3 * 2)), this.uvs6 && !FF.uvs6 && (FF.uvs6 = new Float32Array(FF.positions.length / 3 * 2)), this.colors && !FF.colors && (FF.colors = new Float32Array(FF.positions.length / 3 * 4), FF.colors.fill(1)), this.matricesIndices && !FF.matricesIndices && (FF.matricesIndices = new Float32Array(FF.positions.length / 3 * 4)), this.matricesWeights && !FF.matricesWeights && (FF.matricesWeights = new Float32Array(FF.positions.length / 3 * 4)), this.matricesIndicesExtra && !FF.matricesIndicesExtra && (FF.matricesIndicesExtra = new Float32Array(FF.positions.length / 3 * 4)), this.matricesWeightsExtra && !FF.matricesWeightsExtra && (FF.matricesWeightsExtra = new Float32Array(FF.positions.length / 3 * 4));
              else if (FF._validate(), !this.normals !== !FF.normals || !this.tangents !== !FF.tangents || !this.uvs !== !FF.uvs || !this.uvs2 !== !FF.uvs2 || !this.uvs3 !== !FF.uvs3 || !this.uvs4 !== !FF.uvs4 || !this.uvs5 !== !FF.uvs5 || !this.uvs6 !== !FF.uvs6 || !this.colors !== !FF.colors || !this.matricesIndices !== !FF.matricesIndices || !this.matricesWeights !== !FF.matricesWeights || !this.matricesIndicesExtra !== !FF.matricesIndicesExtra || !this.matricesWeightsExtra !== !FF.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (tF) {
            let FF, HF = 0,
              oF = 0;
            const vF = [];
            let WF = null;
            const tF = [];
            for (const pF of this.splitBasedOnMaterialID()) tF.push({
              vertexData: pF,
              transform: jF
            });
            for (const jF of pF)
              if (jF.vertexData)
                for (const FF of jF.vertexData.splitBasedOnMaterialID()) tF.push({
                  vertexData: FF,
                  transform: jF.transform
                });
            tF.sort(((FF, jF) => {
              const pF = FF.vertexData.materialInfos ? FF.vertexData.materialInfos[0].materialIndex : 0,
                HF = jF.vertexData.materialInfos ? jF.vertexData.materialInfos[0].materialIndex : 0;
              return pF > HF ? 1 : pF === HF ? 0 : -1
            }));
            for (const jF of tF) {
              const pF = jF.vertexData;
              if (FF = pF.materialInfos ? pF.materialInfos[0].materialIndex : 0, WF && WF.materialIndex === FF) WF.indexCount += pF.indices.length, WF.verticesCount += pF.positions.length / 3;
              else {
                const jF = new iF;
                jF.materialIndex = FF, jF.indexStart = HF, jF.indexCount = pF.indices.length, jF.verticesStart = oF, jF.verticesCount = pF.positions.length / 3, vF.push(jF), WF = jF
              }
              HF += pF.indices.length, oF += pF.positions.length / 3
            }
            const KF = tF.splice(0, 1)[0];
            CF = KF.vertexData, jF = KF.transform, zF = tF.map((FF => FF.vertexData)), pF = tF, this.materialInfos = vF
          }
          const qF = zF.reduce(((FF, jF) => FF + (jF.indices?.length ?? 0)), CF.indices?.length ?? 0);
          let gF = WF || zF.some((FF => FF.indices === CF.indices)) ? CF.indices?.slice() : CF.indices;
          if (qF > 0) {
            let vF = gF?.length ?? 0;
            if (gF || (gF = new Array(qF)), gF.length !== qF) {
              if (Array.isArray(gF)) gF.length = qF;
              else {
                const FF = HF || gF instanceof Uint32Array ? new Uint32Array(qF) : new Uint16Array(qF);
                FF.set(gF), gF = FF
              }
              jF && jF.determinant() < 0 && FF._FlipFaces(gF, 0, vF)
            }
            let WF = CF.positions ? CF.positions.length / 3 : 0;
            for (const {
                vertexData: jF,
                transform: HF
              }
              of pF)
              if (jF.indices) {
                for (let FF = 0; FF < jF.indices.length; FF++) gF[vF + FF] = jF.indices[FF] + WF;
                HF && HF.determinant() < 0 && FF._FlipFaces(gF, vF, jF.indices.length), WF += jF.positions.length / 3, vF += jF.indices.length, oF && (yield)
              }
          }
          return this.indices = gF, this.positions = FF._MergeElement(vF.j.PositionKind, CF.positions, jF, pF.map((FF => [FF.vertexData.positions, FF.transform]))), oF && (yield), CF.normals && (this.normals = FF._MergeElement(vF.j.NormalKind, CF.normals, jF, pF.map((FF => [FF.vertexData.normals, FF.transform]))), oF && (yield)), CF.tangents && (this.tangents = FF._MergeElement(vF.j.TangentKind, CF.tangents, jF, pF.map((FF => [FF.vertexData.tangents, FF.transform]))), oF && (yield)), CF.uvs && (this.uvs = FF._MergeElement(vF.j.UVKind, CF.uvs, jF, pF.map((FF => [FF.vertexData.uvs, FF.transform]))), oF && (yield)), CF.uvs2 && (this.uvs2 = FF._MergeElement(vF.j.UV2Kind, CF.uvs2, jF, pF.map((FF => [FF.vertexData.uvs2, FF.transform]))), oF && (yield)), CF.uvs3 && (this.uvs3 = FF._MergeElement(vF.j.UV3Kind, CF.uvs3, jF, pF.map((FF => [FF.vertexData.uvs3, FF.transform]))), oF && (yield)), CF.uvs4 && (this.uvs4 = FF._MergeElement(vF.j.UV4Kind, CF.uvs4, jF, pF.map((FF => [FF.vertexData.uvs4, FF.transform]))), oF && (yield)), CF.uvs5 && (this.uvs5 = FF._MergeElement(vF.j.UV5Kind, CF.uvs5, jF, pF.map((FF => [FF.vertexData.uvs5, FF.transform]))), oF && (yield)), CF.uvs6 && (this.uvs6 = FF._MergeElement(vF.j.UV6Kind, CF.uvs6, jF, pF.map((FF => [FF.vertexData.uvs6, FF.transform]))), oF && (yield)), CF.colors && (this.colors = FF._MergeElement(vF.j.ColorKind, CF.colors, jF, pF.map((FF => [FF.vertexData.colors, FF.transform]))), (void 0 !== CF.hasVertexAlpha || pF.some((FF => void 0 !== FF.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = CF.hasVertexAlpha || pF.some((FF => FF.vertexData.hasVertexAlpha))), oF && (yield)), CF.matricesIndices && (this.matricesIndices = FF._MergeElement(vF.j.MatricesIndicesKind, CF.matricesIndices, jF, pF.map((FF => [FF.vertexData.matricesIndices, FF.transform]))), oF && (yield)), CF.matricesWeights && (this.matricesWeights = FF._MergeElement(vF.j.MatricesWeightsKind, CF.matricesWeights, jF, pF.map((FF => [FF.vertexData.matricesWeights, FF.transform]))), oF && (yield)), CF.matricesIndicesExtra && (this.matricesIndicesExtra = FF._MergeElement(vF.j.MatricesIndicesExtraKind, CF.matricesIndicesExtra, jF, pF.map((FF => [FF.vertexData.matricesIndicesExtra, FF.transform]))), oF && (yield)), CF.matricesWeightsExtra && (this.matricesWeightsExtra = FF._MergeElement(vF.j.MatricesWeightsExtraKind, CF.matricesWeightsExtra, jF, pF.map((FF => [FF.vertexData.matricesWeightsExtra, FF.transform])))), this
        }
        static _MergeElement(jF, pF, HF, oF) {
          const WF = oF.filter((FF => null !== FF[0] && void 0 !== FF[0]));
          if (!pF && 0 == WF.length) return pF;
          if (!pF) return this._MergeElement(jF, WF[0][0], WF[0][1], WF.slice(1));
          const tF = WF.reduce(((FF, jF) => FF + jF[0].length), pF.length),
            KF = jF === vF.j.PositionKind ? FF._TransformVector3Coordinates : jF === vF.j.NormalKind ? FF._TransformVector3Normals : jF === vF.j.TangentKind ? FF._TransformVector4Normals : () => {};
          if (pF instanceof Float32Array) {
            const FF = new Float32Array(tF);
            FF.set(pF), HF && KF(FF, HF, 0, pF.length);
            let jF = pF.length;
            for (const [pF, HF] of WF) FF.set(pF, jF), HF && KF(FF, HF, jF, pF.length), jF += pF.length;
            return FF
          } {
            const FF = new Array(tF);
            for (let HF = 0; HF < pF.length; HF++) FF[HF] = pF[HF];
            HF && KF(FF, HF, 0, pF.length);
            let jF = pF.length;
            for (const [pF, HF] of WF) {
              for (let HF = 0; HF < pF.length; HF++) FF[jF + HF] = pF[HF];
              HF && KF(FF, HF, jF, pF.length), jF += pF.length
            }
            return FF
          }
        }
        _validate() {
          if (!this.positions) throw new qF.i("Positions are required", qF.g.MeshInvalidPositionsError);
          const FF = (FF, jF) => {
              const pF = (0, vF.g)(FF);
              if (jF.length % pF !== 0) throw new Error("The " + FF + "s array count must be a multiple of " + pF);
              return jF.length / pF
            },
            jF = FF(vF.j.PositionKind, this.positions),
            pF = (pF, HF) => {
              const oF = FF(pF, HF);
              if (oF !== jF) throw new Error("The " + pF + "s element count (" + oF + ") does not match the positions count (" + jF + ")")
            };
          this.normals && pF(vF.j.NormalKind, this.normals), this.tangents && pF(vF.j.TangentKind, this.tangents), this.uvs && pF(vF.j.UVKind, this.uvs), this.uvs2 && pF(vF.j.UV2Kind, this.uvs2), this.uvs3 && pF(vF.j.UV3Kind, this.uvs3), this.uvs4 && pF(vF.j.UV4Kind, this.uvs4), this.uvs5 && pF(vF.j.UV5Kind, this.uvs5), this.uvs6 && pF(vF.j.UV6Kind, this.uvs6), this.colors && pF(vF.j.ColorKind, this.colors), this.matricesIndices && pF(vF.j.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && pF(vF.j.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && pF(vF.j.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && pF(vF.j.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const jF = this.serialize();
          return FF.Parse(jF)
        }
        serialize() {
          const FF = {};
          if (this.positions && (FF.positions = Array.from(this.positions)), this.normals && (FF.normals = Array.from(this.normals)), this.tangents && (FF.tangents = Array.from(this.tangents)), this.uvs && (FF.uvs = Array.from(this.uvs)), this.uvs2 && (FF.uvs2 = Array.from(this.uvs2)), this.uvs3 && (FF.uvs3 = Array.from(this.uvs3)), this.uvs4 && (FF.uvs4 = Array.from(this.uvs4)), this.uvs5 && (FF.uvs5 = Array.from(this.uvs5)), this.uvs6 && (FF.uvs6 = Array.from(this.uvs6)), this.colors && (FF.colors = Array.from(this.colors), FF.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (FF.matricesIndices = Array.from(this.matricesIndices), FF.matricesIndicesExpanded = !0), this.matricesWeights && (FF.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (FF.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), FF.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (FF.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), FF.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            FF.materialInfos = [];
            for (const jF of this.materialInfos) {
              const pF = {
                indexStart: jF.indexStart,
                indexCount: jF.indexCount,
                materialIndex: jF.materialIndex,
                verticesStart: jF.verticesStart,
                verticesCount: jF.verticesCount
              };
              FF.materialInfos.push(pF)
            }
          }
          return FF
        }
        static ExtractFromMesh(jF, pF, HF) {
          return FF._ExtractFrom(jF, pF, HF)
        }
        static ExtractFromGeometry(jF, pF, HF) {
          return FF._ExtractFrom(jF, pF, HF)
        }
        static _ExtractFrom(jF, pF, HF) {
          const oF = new FF;
          if (jF.isVerticesDataPresent(vF.j.PositionKind) && (oF.positions = jF.getVerticesData(vF.j.PositionKind, pF, HF)), jF.isVerticesDataPresent(vF.j.NormalKind) && (oF.normals = jF.getVerticesData(vF.j.NormalKind, pF, HF)), jF.isVerticesDataPresent(vF.j.TangentKind) && (oF.tangents = jF.getVerticesData(vF.j.TangentKind, pF, HF)), jF.isVerticesDataPresent(vF.j.UVKind) && (oF.uvs = jF.getVerticesData(vF.j.UVKind, pF, HF)), jF.isVerticesDataPresent(vF.j.UV2Kind) && (oF.uvs2 = jF.getVerticesData(vF.j.UV2Kind, pF, HF)), jF.isVerticesDataPresent(vF.j.UV3Kind) && (oF.uvs3 = jF.getVerticesData(vF.j.UV3Kind, pF, HF)), jF.isVerticesDataPresent(vF.j.UV4Kind) && (oF.uvs4 = jF.getVerticesData(vF.j.UV4Kind, pF, HF)), jF.isVerticesDataPresent(vF.j.UV5Kind) && (oF.uvs5 = jF.getVerticesData(vF.j.UV5Kind, pF, HF)), jF.isVerticesDataPresent(vF.j.UV6Kind) && (oF.uvs6 = jF.getVerticesData(vF.j.UV6Kind, pF, HF)), jF.isVerticesDataPresent(vF.j.ColorKind)) {
            const FF = jF.geometry || jF,
              WF = FF.getVertexBuffer(vF.j.ColorKind),
              tF = FF.getVerticesData(vF.j.ColorKind, pF, HF);
            if (3 === WF.getSize()) {
              const FF = new Float32Array(4 * tF.length / 3);
              for (let jF = 0, pF = 0; jF < tF.length; jF += 3, pF += 4) FF[pF] = tF[jF], FF[pF + 1] = tF[jF + 1], FF[pF + 2] = tF[jF + 2], FF[pF + 3] = 1;
              oF.colors = FF
            } else {
              if (4 !== WF.getSize()) throw new Error(`Unexpected number of color components: ${WF.getSize()}`);
              oF.colors = tF
            }
          }
          return jF.isVerticesDataPresent(vF.j.MatricesIndicesKind) && (oF.matricesIndices = jF.getVerticesData(vF.j.MatricesIndicesKind, pF, HF)), jF.isVerticesDataPresent(vF.j.MatricesWeightsKind) && (oF.matricesWeights = jF.getVerticesData(vF.j.MatricesWeightsKind, pF, HF)), jF.isVerticesDataPresent(vF.j.MatricesIndicesExtraKind) && (oF.matricesIndicesExtra = jF.getVerticesData(vF.j.MatricesIndicesExtraKind, pF, HF)), jF.isVerticesDataPresent(vF.j.MatricesWeightsExtraKind) && (oF.matricesWeightsExtra = jF.getVerticesData(vF.j.MatricesWeightsExtraKind, pF, HF)), oF.indices = jF.DvF(pF, HF), oF
        }
        static CreateRibbon(FF) {
          throw (0, WF.l)("ribbonBuilder")
        }
        static CreateBox(FF) {
          throw (0, WF.l)("boxBuilder")
        }
        static CreateTiledBox(FF) {
          throw (0, WF.l)("tiledBoxBuilder")
        }
        static CreateTiledPlane(FF) {
          throw (0, WF.l)("tiledPlaneBuilder")
        }
        static CreateSphere(FF) {
          throw (0, WF.l)("sphereBuilder")
        }
        static CreateCylinder(FF) {
          throw (0, WF.l)("cylinderBuilder")
        }
        static CreateTorus(FF) {
          throw (0, WF.l)("torusBuilder")
        }
        static CreateLineSystem(FF) {
          throw (0, WF.l)("linesBuilder")
        }
        static CreateDashedLines(FF) {
          throw (0, WF.l)("linesBuilder")
        }
        static CreateGround(FF) {
          throw (0, WF.l)("groundBuilder")
        }
        static CreateTiledGround(FF) {
          throw (0, WF.l)("groundBuilder")
        }
        static CreateGroundFromHeightMap(FF) {
          throw (0, WF.l)("groundBuilder")
        }
        static CreatePlane(FF) {
          throw (0, WF.l)("planeBuilder")
        }
        static CreateDisc(FF) {
          throw (0, WF.l)("discBuilder")
        }
        static CreatePolygon(FF, jF, pF, HF, oF, vF, tF) {
          throw (0, WF.l)("polygonBuilder")
        }
        static CreateIcoSphere(FF) {
          throw (0, WF.l)("icoSphereBuilder")
        }
        static CreatePolyhedron(FF) {
          throw (0, WF.l)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || oF.q.Up();
          throw (0, WF.l)("capsuleBuilder")
        }
        static CreateTorusKnot(FF) {
          throw (0, WF.l)("torusKnotBuilder")
        }
        static ComputeNormals(FF, jF, pF, HF) {
          let vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, XF = !1,
            QF = !1,
            mF = !1,
            IF = !1,
            MF = 1,
            TF = 0,
            LF = null;
          HF && (XF = !!HF.facetNormals, QF = !!HF.facetPositions, mF = !!HF.facetPartitioning, MF = !0 === HF.useRightHandedSystem ? -1 : 1, TF = HF.ratio || 0, IF = !!HF.depthSort, LF = HF.distanceTo, IF && void 0 === LF && (LF = oF.q.Zero()));
          let xF = 0,
            fF = 0,
            aF = 0,
            VF = 0;
          for (mF && HF && HF.bbSize && (xF = HF.subDiv.X * TF / HF.bbSize.x, fF = HF.subDiv.Y * TF / HF.bbSize.y, aF = HF.subDiv.Z * TF / HF.bbSize.z, VF = HF.subDiv.max * HF.subDiv.max, HF.facetPartitioning.length = 0), vF = 0; vF < FF.length; vF++) pF[vF] = 0;
          const EF = jF.length / 3 | 0;
          for (vF = 0; vF < EF; vF++) {
            if (ZF = 3 * jF[3 * vF], yF = ZF + 1, JF = ZF + 2, RF = 3 * jF[3 * vF + 1], DF = RF + 1, hF = RF + 2, bF = 3 * jF[3 * vF + 2], OF = bF + 1, YF = bF + 2, WF = FF[ZF] - FF[RF], tF = FF[yF] - FF[DF], KF = FF[JF] - FF[hF], zF = FF[bF] - FF[RF], CF = FF[OF] - FF[DF], qF = FF[YF] - FF[hF], gF = MF * (tF * qF - KF * CF), iF = MF * (KF * zF - WF * qF), lF = MF * (WF * CF - tF * zF), sF = Math.sqrt(gF * gF + iF * iF + lF * lF), sF = 0 === sF ? 1 : sF, gF /= sF, iF /= sF, lF /= sF, XF && HF && (HF.facetNormals[vF].x = gF, HF.facetNormals[vF].y = iF, HF.facetNormals[vF].z = lF), QF && HF && (HF.facetPositions[vF].x = (FF[ZF] + FF[RF] + FF[bF]) / 3, HF.facetPositions[vF].y = (FF[yF] + FF[DF] + FF[OF]) / 3, HF.facetPositions[vF].z = (FF[JF] + FF[hF] + FF[YF]) / 3), mF && HF) {
              const jF = Math.floor((HF.facetPositions[vF].x - HF.bInfo.minimum.x * TF) * xF),
                pF = Math.floor((HF.facetPositions[vF].y - HF.bInfo.minimum.y * TF) * fF),
                oF = Math.floor((HF.facetPositions[vF].z - HF.bInfo.minimum.z * TF) * aF),
                WF = Math.floor((FF[ZF] - HF.bInfo.minimum.x * TF) * xF),
                tF = Math.floor((FF[yF] - HF.bInfo.minimum.y * TF) * fF),
                KF = Math.floor((FF[JF] - HF.bInfo.minimum.z * TF) * aF),
                zF = Math.floor((FF[RF] - HF.bInfo.minimum.x * TF) * xF),
                CF = Math.floor((FF[DF] - HF.bInfo.minimum.y * TF) * fF),
                qF = Math.floor((FF[hF] - HF.bInfo.minimum.z * TF) * aF),
                gF = Math.floor((FF[bF] - HF.bInfo.minimum.x * TF) * xF),
                iF = Math.floor((FF[OF] - HF.bInfo.minimum.y * TF) * fF),
                lF = Math.floor((FF[YF] - HF.bInfo.minimum.z * TF) * aF),
                sF = WF + HF.subDiv.max * tF + VF * KF,
                XF = zF + HF.subDiv.max * CF + VF * qF,
                QF = gF + HF.subDiv.max * iF + VF * lF,
                mF = jF + HF.subDiv.max * pF + VF * oF;
              HF.facetPartitioning[mF] = HF.facetPartitioning[mF] ? HF.facetPartitioning[mF] : [], HF.facetPartitioning[sF] = HF.facetPartitioning[sF] ? HF.facetPartitioning[sF] : [], HF.facetPartitioning[XF] = HF.facetPartitioning[XF] ? HF.facetPartitioning[XF] : [], HF.facetPartitioning[QF] = HF.facetPartitioning[QF] ? HF.facetPartitioning[QF] : [], HF.facetPartitioning[sF].push(vF), XF != sF && HF.facetPartitioning[XF].push(vF), QF != XF && QF != sF && HF.facetPartitioning[QF].push(vF), mF != sF && mF != XF && mF != QF && HF.facetPartitioning[mF].push(vF)
            }
            if (IF && HF && HF.facetPositions) {
              const FF = HF.depthSortedFacets[vF];
              FF.ind = 3 * vF, FF.sqDistance = oF.q.DistanceSquared(HF.facetPositions[vF], LF)
            }
            pF[ZF] += gF, pF[yF] += iF, pF[JF] += lF, pF[RF] += gF, pF[DF] += iF, pF[hF] += lF, pF[bF] += gF, pF[OF] += iF, pF[YF] += lF
          }
          for (vF = 0; vF < pF.length / 3; vF++) gF = pF[3 * vF], iF = pF[3 * vF + 1], lF = pF[3 * vF + 2], sF = Math.sqrt(gF * gF + iF * iF + lF * lF), sF = 0 === sF ? 1 : sF, gF /= sF, iF /= sF, lF /= sF, pF[3 * vF] = gF, pF[3 * vF + 1] = iF, pF[3 * vF + 2] = lF
        }
        static _ComputeSides(jF, pF, HF, vF, WF, tF, KF) {
          const zF = HF.length,
            CF = vF.length;
          let qF, gF;
          switch (jF = jF || FF.DEFAULTSIDE) {
            case FF.FRONTSIDE:
              break;
            case FF.BACKSIDE:
              for (qF = 0; qF < zF; qF += 3) {
                const FF = HF[qF];
                HF[qF] = HF[qF + 2], HF[qF + 2] = FF
              }
              for (gF = 0; gF < CF; gF++) vF[gF] = -vF[gF];
              break;
            case FF.DOUBLESIDE: {
              const FF = pF.length,
                jF = FF / 3;
              for (let HF = 0; HF < FF; HF++) pF[FF + HF] = pF[HF];
              for (qF = 0; qF < zF; qF += 3) HF[qF + zF] = HF[qF + 2] + jF, HF[qF + 1 + zF] = HF[qF + 1] + jF, HF[qF + 2 + zF] = HF[qF] + jF;
              for (gF = 0; gF < CF; gF++) vF[CF + gF] = -vF[gF];
              const iF = WF.length;
              let lF;
              for (lF = 0; lF < iF; lF++) WF[lF + iF] = WF[lF];
              for (tF = tF || new oF.r(0, 0, 1, 1), KF = KF || new oF.r(0, 0, 1, 1), lF = 0, qF = 0; qF < iF / 2; qF++) WF[lF] = tF.x + (tF.z - tF.x) * WF[lF], WF[lF + 1] = tF.y + (tF.w - tF.y) * WF[lF + 1], WF[lF + iF] = KF.x + (KF.z - KF.x) * WF[lF + iF], WF[lF + iF + 1] = KF.y + (KF.w - KF.y) * WF[lF + iF + 1], lF += 2;
              break
            }
          }
        }
        static Parse(jF) {
          const pF = new FF,
            HF = jF.positions;
          HF && pF.set(HF, vF.j.PositionKind);
          const oF = jF.normals;
          oF && pF.set(oF, vF.j.NormalKind);
          const WF = jF.tangents;
          WF && pF.set(WF, vF.j.TangentKind);
          const KF = jF.uvs;
          KF && pF.set(KF, vF.j.UVKind);
          const zF = jF.uvs2;
          zF && pF.set(zF, vF.j.UV2Kind);
          const CF = jF.uvs3;
          CF && pF.set(CF, vF.j.UV3Kind);
          const qF = jF.uvs4;
          qF && pF.set(qF, vF.j.UV4Kind);
          const gF = jF.uvs5;
          gF && pF.set(gF, vF.j.UV5Kind);
          const lF = jF.uvs6;
          lF && pF.set(lF, vF.j.UV6Kind);
          const sF = jF.colors;
          sF && (pF.set(tF.h.CheckColors4(sF, HF.length / 3), vF.j.ColorKind), void 0 !== jF.hasVertexAlpha && (pF.hasVertexAlpha = jF.hasVertexAlpha));
          const ZF = jF.matricesIndices;
          ZF && pF.set(ZF, vF.j.MatricesIndicesKind);
          const yF = jF.matricesWeights;
          yF && pF.set(yF, vF.j.MatricesWeightsKind);
          const JF = jF.indices;
          JF && (pF.indices = JF);
          const RF = jF.materialInfos;
          if (RF) {
            pF.materialInfos = [];
            for (const FF of RF) {
              const jF = new iF;
              jF.indexCount = FF.indexCount, jF.indexStart = FF.indexStart, jF.verticesCount = FF.verticesCount, jF.verticesStart = FF.verticesStart, jF.materialIndex = FF.materialIndex, pF.materialInfos.push(jF)
            }
          }
          return pF
        }
        static ImportVertexData(jF, pF) {
          const HF = FF.Parse(jF);
          pF.setAllVerticesData(HF, jF.updatable)
        }
      }, (() => {
        const oF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jF = [zF.e.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], pF = [zF.e.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], lF = [zF.e.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], sF = [zF.e.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, HF.i)(FF, null, jF, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: FF => "_TransformVector3Coordinates" in FF,
            get: FF => FF._TransformVector3Coordinates
          },
          metadata: oF
        }, null, ZF), (0, HF.i)(FF, null, pF, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: FF => "_TransformVector3Normals" in FF,
            get: FF => FF._TransformVector3Normals
          },
          metadata: oF
        }, null, ZF), (0, HF.i)(FF, null, lF, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: FF => "_TransformVector4Normals" in FF,
            get: FF => FF._TransformVector4Normals
          },
          metadata: oF
        }, null, ZF), (0, HF.i)(FF, null, sF, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: FF => "_FlipFaces" in FF,
            get: FF => FF._FlipFaces
          },
          metadata: oF
        }, null, ZF), oF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: oF
        })
      })(), FF.FRONTSIDE = ((0, HF.k)(FF, ZF), 0), FF.BACKSIDE = 1, FF.DOUBLESIDE = 2, FF.DEFAULTSIDE = 0, FF._UniqueIdGenerator = 0, FF
    })()
  },
  43255: (FF, jF, pF) => {
    var HF = pF(39410),
      oF = pF(41093),
      vF = pF(43092),
      WF = pF(43187),
      tF = pF(42944);
    const KF = "bakedVertexAnimationSettingsInstanced";

    function zF(FF) {
      const jF = FF.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return jF instanceof Float32Array || jF instanceof Uint16Array
    }

    function CF(FF, jF, pF, HF) {
      pF.OjF(Number.POSITIVE_INFINITY), HF.OjF(Number.NEGATIVE_INFINITY);
      for (let oF = 0; oF < 3 * jF; oF += 3) {
        const jF = FF[oF],
          vF = FF[oF + 1],
          WF = FF[oF + 2];
        jF < pF.x && (pF.x = jF), vF < pF.y && (pF.y = vF), WF < pF.z && (pF.z = WF), jF > HF.x && (HF.x = jF), vF > HF.y && (HF.y = vF), WF > HF.z && (HF.z = WF)
      }
    }

    function qF(FF, jF, pF) {
      pF && (FF.x -= FF.x * pF.x + pF.y, FF.y -= FF.y * pF.x + pF.y, FF.z -= FF.z * pF.x + pF.y, jF.x += jF.x * pF.x + pF.y, jF.y += jF.y * pF.x + pF.y, jF.z += jF.z * pF.x + pF.y)
    }

    function gF(FF, jF, pF, oF, vF) {
      const WF = HF.m.wl[7],
        tF = HF.m.wl[8];
      for (let KF = 0; KF < 2; ++KF)
        for (let zF = 0; zF < 2; ++zF)
          for (let CF = 0; CF < 2; ++CF) WF.set(KF ? jF.x : FF.x, zF ? jF.y : FF.y, CF ? jF.z : FF.z), HF.q.TransformCoordinatesToRef(WF, pF, tF), oF.minimizeInPlace(tF), vF.maximizeInPlace(tF)
    }

    function iF(FF, jF, pF, oF, vF) {
      const WF = HF.m.wl[7];
      for (let tF = 0; tF < 3 * jF; tF += 3) HF.q.TransformCoordinatesFromFloatsToRef(FF[tF], FF[tF + 1], FF[tF + 2], pF, WF), oF.minimizeInPlace(WF), vF.maximizeInPlace(WF)
    }
    let lF = !1;
    lF || (lF = !0, WF.b.prototype.thinInstanceAdd = function(FF) {
      let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.TE().Gl().getCaps().instancedArrays) return oF.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(FF) ? FF.length : 1);
      const pF = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(FF))
        for (let HF = 0; HF < FF.length; ++HF) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, FF[HF], HF === FF.length - 1 && jF);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, FF, jF);
      return pF
    }, WF.b.prototype.thinInstanceAddSelf = function() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(HF.e.IdentityReadOnly, FF)
    }, WF.b.prototype.thinInstanceRegisterAttribute = function(FF, jF) {
      FF === tF.j.ColorKind && (FF = tF.j.ColorInstanceKind), this.removeVerticesData(FF), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[FF] = jF, this._userThinInstanceBuffersStorage.sizes[FF] = jF * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[FF] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[FF]), this._userThinInstanceBuffersStorage.vertexBuffers[FF] = new tF.j(this.Gl(), this._userThinInstanceBuffersStorage.data[FF], FF, !0, !1, jF, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[FF])
    }, WF.b.prototype.thinInstanceSetMatrixAt = function(FF, jF) {
      let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || FF >= this._thinInstanceDataStorage.instancesCount) return !1;
      const HF = this._thinInstanceDataStorage.matrixData;
      return jF.copyToArray(HF, 16 * FF), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[FF] = jF), pF && (this.AjF("matrix"), this.ul || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, WF.b.prototype.thinInstanceSetAttributeAt = function(FF, jF, pF) {
      let HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return FF === tF.j.ColorKind && (FF = tF.j.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[FF] || jF >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(FF, 0), this._userThinInstanceBuffersStorage.data[FF].set(pF, jF * this._userThinInstanceBuffersStorage.strides[FF]), HF && this.AjF(FF), !0)
    }, Object.defineProperty(WF.b.prototype, "TjF", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(FF) {
        const jF = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        FF <= (jF ? jF.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = FF)
      },
      enumerable: !0,
      configurable: !0
    }), WF.b.prototype._thinInstanceCreateMatrixBuffer = function(FF, jF) {
      let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const HF = new tF.b(this.Gl(), jF, !pF, 16, !1, !0);
      for (let oF = 0; oF < 4; oF++) this.setVerticesBuffer(HF.createVertexBuffer(FF + oF, 4 * oF, 4));
      return HF
    }, WF.b.prototype.wjF = function(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (pF = pF || 16, "matrix" === FF) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = jF ? jF.length : 32 * pF, this._thinInstanceDataStorage.matrixData = jF, this._thinInstanceDataStorage.worldMatrices = null, null !== jF ? (this._thinInstanceDataStorage.instancesCount = jF.length / pF, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", jF, HF), this.ul || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.ul || this.refreshBoundingInfo());
      else if ("previousMatrix" === FF) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = jF, null !== jF && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", jF, HF));
      else if ("splatIndex" === FF && jF) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = jF.length / pF, this._userThinInstanceBuffersStorage.data[FF] = jF, this._userThinInstanceBuffersStorage.strides[FF] = pF, this._userThinInstanceBuffersStorage.sizes[FF] = jF.length;
        const HF = new tF.b(this.Gl(), jF, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = HF;
        for (let jF = 0; jF < 4; jF++) this.setVerticesBuffer(HF.createVertexBuffer(FF + jF, 4 * jF, 4))
      } else FF === tF.j.ColorKind && (FF = tF.j.ColorInstanceKind), null === jF ? this._userThinInstanceBuffersStorage?.data[FF] && (this.removeVerticesData(FF), delete this._userThinInstanceBuffersStorage.data[FF], delete this._userThinInstanceBuffersStorage.strides[FF], delete this._userThinInstanceBuffersStorage.sizes[FF], delete this._userThinInstanceBuffersStorage.vertexBuffers[FF]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[FF] = jF, this._userThinInstanceBuffersStorage.strides[FF] = pF, this._userThinInstanceBuffersStorage.sizes[FF] = jF.length, this._userThinInstanceBuffersStorage.vertexBuffers[FF] = new tF.j(this.Gl(), jF, FF, !HF, !1, pF, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[FF]))
    }, WF.b.prototype.AjF = function(FF) {
      "matrix" === FF ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(FF), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === FF ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(FF), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === FF ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[FF], 0, this._thinInstanceDataStorage.instancesCount) : (FF === tF.j.ColorKind && (FF = tF.j.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[FF] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[FF].isUpdatable() && this._thinInstanceRecreateBuffer(FF), this._userThinInstanceBuffersStorage.vertexBuffers[FF].updateDirectly(this._userThinInstanceBuffersStorage.data[FF], 0)))
    }, WF.b.prototype.thinInstancePartialBufferUpdate = function(FF, jF, pF) {
      if ("matrix" === FF) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof jF ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * pF * Float32Array.BYTES_PER_ELEMENT, 16 * jF), 16 * pF) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(jF, pF));
      else if (FF === tF.j.ColorKind && (FF = tF.j.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[FF]) {
        const HF = this._userThinInstanceBuffersStorage.vertexBuffers[FF];
        if ("number" === typeof jF) {
          const HF = new Float32Array(this._userThinInstanceBuffersStorage.data[FF].buffer, this._userThinInstanceBuffersStorage.data[FF].byteOffset + pF * this._userThinInstanceBuffersStorage.strides[FF] * Float32Array.BYTES_PER_ELEMENT, jF * this._userThinInstanceBuffersStorage.strides[FF]);
          this._userThinInstanceBuffersStorage.vertexBuffers[FF].updateDirectly(HF, pF * this._userThinInstanceBuffersStorage.strides[FF])
        } else HF.updateDirectly(jF, pF)
      }
    }, WF.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const FF = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let jF = 0; jF < this._thinInstanceDataStorage.instancesCount; ++jF) this._thinInstanceDataStorage.worldMatrices[jF] = HF.e.FromArray(FF, 16 * jF)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, WF.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const WF = this._thinInstanceDataStorage.boundingVectors;
      if (FF || !this.rawBoundingInfo) {
        if (WF.length = 0, oF && function(FF, jF, pF) {
            const oF = FF._userThinInstanceBuffersStorage,
              WF = oF?.data[KF],
              lF = oF?.strides[KF];
            if (!WF || !lF || lF < 4 || !zF(FF)) return !1;
            const sF = FF._thinInstanceDataStorage.matrixData;
            if (!sF) return !1;
            const ZF = {},
              yF = HF.m.Vector4[0],
              JF = HF.m.wl[1],
              RF = HF.m.wl[2],
              DF = HF.m.wl[3],
              hF = HF.m.wl[4],
              bF = HF.m.wl[5],
              OF = HF.m.wl[6],
              YF = HF.m.Matrix[2],
              XF = FF.geometry ? FF.geometry.boundingBias : null,
              QF = FF.getTotalVertices();
            JF.OjF(Number.POSITIVE_INFINITY), RF.OjF(Number.NEGATIVE_INFINITY), DF.OjF(Number.POSITIVE_INFINITY), hF.OjF(Number.NEGATIVE_INFINITY);
            for (let vF = 0; vF < FF._thinInstanceDataStorage.instancesCount; ++vF) {
              const jF = vF * lF;
              yF.set(WF[jF], WF[jF + 1], WF[jF + 2], WF[jF + 3]);
              const oF = FF._getData({
                applyMorph: pF,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: yF,
                updatePositionsArray: !1,
                cache: ZF
              }, null, tF.j.PositionKind);
              if (!oF) return !1;
              CF(oF, QF, bF, OF), qF(bF, OF, XF), JF.minimizeInPlace(bF), RF.maximizeInPlace(OF), HF.e.FromArrayToRef(sF, 16 * vF, YF), XF ? gF(bF, OF, YF, DF, hF) : iF(oF, QF, YF, DF, hF)
            }
            return !(!isFinite(JF.x) || !isFinite(DF.x)) && (FF.KU().reConstruct(DF, hF), FF.rawBoundingInfo = new vF.d(JF, RF), function(FF, jF) {
              FF.length = 0;
              for (let pF = 0; pF < jF.boundingBox.vectors.length; ++pF) FF.push(jF.boundingBox.vectors[pF].clone())
            }(jF, FF.rawBoundingInfo), FF._updateBoundingInfo(), !0)
          }(this, WF, pF)) return;
        oF && this.bakedVertexAnimationManager?.isEnabled && zF(this) ? this.refreshBoundingInfo({
          applySkeleton: jF,
          applyMorph: pF,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(jF, pF);
        const FF = this.KU();
        this.rawBoundingInfo = new vF.d(FF.minimum, FF.maximum)
      }
      const lF = this.KU(),
        sF = this._thinInstanceDataStorage.matrixData;
      if (0 === WF.length)
        for (let HF = 0; HF < lF.boundingBox.vectors.length; ++HF) WF.push(lF.boundingBox.vectors[HF].clone());
      HF.m.wl[0].OjF(Number.POSITIVE_INFINITY), HF.m.wl[1].OjF(Number.NEGATIVE_INFINITY);
      for (let vF = 0; vF < this._thinInstanceDataStorage.instancesCount; ++vF) {
        HF.e.FromArrayToRef(sF, 16 * vF, HF.m.Matrix[0]);
        for (let FF = 0; FF < WF.length; ++FF) HF.q.TransformCoordinatesToRef(WF[FF], HF.m.Matrix[0], HF.m.wl[2]), HF.m.wl[0].minimizeInPlace(HF.m.wl[2]), HF.m.wl[1].maximizeInPlace(HF.m.wl[2])
      }
      lF.reConstruct(HF.m.wl[0], HF.m.wl[1]), this._updateBoundingInfo()
    }, WF.b.prototype._thinInstanceRecreateBuffer = function(FF) {
      let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === FF ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, jF)) : "previousMatrix" === FF ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, jF)) : (FF === tF.j.ColorKind && (FF = tF.j.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[FF]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[FF] = new tF.j(this.Gl(), this._userThinInstanceBuffersStorage.data[FF], FF, !jF, !1, this._userThinInstanceBuffersStorage.strides[FF], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[FF]))
    }, WF.b.prototype._thinInstanceUpdateBufferSize = function(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      FF === tF.j.ColorKind && (FF = tF.j.ColorInstanceKind);
      const pF = "matrix" === FF;
      if (!pF && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[FF])) return;
      const HF = pF ? 16 : this._userThinInstanceBuffersStorage.strides[FF],
        oF = pF ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[FF];
      let vF = pF ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[FF];
      const WF = (this._thinInstanceDataStorage.instancesCount + jF) * HF;
      let KF = oF;
      for (; KF < WF;) KF *= 2;
      if (!vF || oF != KF) {
        if (vF) {
          const FF = new Float32Array(KF);
          FF.set(vF, 0), vF = FF
        } else vF = new Float32Array(KF);
        pF ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", vF, !1), this._thinInstanceDataStorage.matrixData = vF, this._thinInstanceDataStorage.matrixBufferSize = KF, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", vF, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[FF]?.dispose(), this._userThinInstanceBuffersStorage.data[FF] = vF, this._userThinInstanceBuffersStorage.sizes[FF] = KF, this._userThinInstanceBuffersStorage.vertexBuffers[FF] = new tF.j(this.Gl(), vF, FF, !0, !1, HF, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[FF]))
      }
    }, WF.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, WF.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  43220: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => JF,
      d: () => sF
    });
    var HF, oF, vF, WF, tF = pF(42813),
      KF = pF(42815),
      zF = pF(42835),
      CF = pF(39429),
      qF = pF(39410),
      gF = pF(43015),
      iF = pF(39443),
      lF = pF(42697);
    let sF = (() => {
      var FF;
      let jF, pF, HF, oF, vF, WF, iF, lF, sF, ZF = gF.d,
        yF = [],
        JF = [],
        RF = [],
        DF = [],
        hF = [],
        bF = [],
        OF = [],
        YF = [],
        XF = [],
        QF = [],
        mF = [],
        IF = [],
        MF = [],
        TF = [],
        LF = [],
        xF = [],
        fF = [],
        aF = [];
      return FF = class extends ZF {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(jF) {
          this._billboardMode !== jF && (this._billboardMode = jF, this._cache.useBillboardPosition = 0 !== (this._billboardMode & FF.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(FF) {
          this._infiniteDistance !== FF && (this._infiniteDistance = FF)
        }
        constructor(jF) {
          let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(jF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new qF.q(0, 0, 1), this._up = new qF.q(0, 1, 0), this._right = new qF.q(1, 0, 0), this._position = (0, tF.k)(this, yF, qF.q.Zero()), this._rotation = ((0, tF.k)(this, JF), (0, tF.k)(this, RF, qF.q.Zero())), this._rotationQuaternion = ((0, tF.k)(this, DF), (0, tF.k)(this, hF, null)), this._scaling = ((0, tF.k)(this, bF), (0, tF.k)(this, OF, qF.q.One())), this._transformToBoneReferal = ((0, tF.k)(this, YF), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, tF.k)(this, XF, FF.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, tF.k)(this, QF), (0, tF.k)(this, mF, 1)), this._infiniteDistance = ((0, tF.k)(this, IF), (0, tF.k)(this, MF, !1)), this.ignoreNonUniformScaling = ((0, tF.k)(this, TF), (0, tF.k)(this, LF, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, tF.k)(this, xF), (0, tF.k)(this, fF, !1)), this._poseMatrix = ((0, tF.k)(this, aF), null), this._localMatrix = qF.e.Zero(), this._usePivotMatrix = !1, this._absolutePosition = qF.q.Zero(), this._absoluteScaling = qF.q.Zero(), this._absoluteRotationQuaternion = qF.f.Identity(), this._pivotMatrix = qF.e.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new CF.d, this._nonUniformScaling = !1, pF && this.TE().addTransformNode(this)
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
        get Xq() {
          return this._scaling
        }
        set Xq(FF) {
          this._scaling = FF, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(FF) {
          this._rotationQuaternion = FF, FF && this._rotation.OjF(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return qF.q.TransformNormalFromFloatsToRef(0, 0, this.TE().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return qF.q.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return qF.q.TransformNormalFromFloatsToRef(this.TE().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(FF) {
          return this._poseMatrix ? (this._poseMatrix.wT(FF), this) : (this._poseMatrix = FF.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = qF.e.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const jF = this._cache;
          return this._billboardMode === jF.billboardMode && this._billboardMode === FF.BILLBOARDMODE_NONE && (!jF.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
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
          let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.wT(FF), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = jF, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = qF.e.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            jF = arguments.length > 1 ? arguments[1] : void 0,
            pF = arguments.length > 2 ? arguments[2] : void 0;
          const HF = this.clone("Clone of " + (this.name || this.id), FF || this.parent, !0);
          HF && pF && pF(this, HF);
          for (const oF of this.getChildTransformNodes(!0)) oF.instantiateHierarchy(HF, jF, pF);
          return HF
        }
        pB() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return FF ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.OjF(0), this._rotationQuaternion = this._rotationQuaternion || qF.f.Identity(), FF.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = FF, this._absolutePosition.FpF(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get rKF() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(FF) {
          if (!FF) return this;
          let jF, pF, HF;
          if (void 0 === FF.x) {
            if (arguments.length < 3) return this;
            jF = arguments[0], pF = arguments[1], HF = arguments[2]
          } else jF = FF.x, pF = FF.y, HF = FF.z;
          if (this.parent) {
            const FF = qF.m.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(FF), qF.q.TransformCoordinatesFromFloatsToRef(jF, pF, HF, FF, this.position)
          } else this.position.x = jF, this.position.y = pF, this.position.z = HF;
          return this._absolutePosition.wT(FF), this
        }
        setPositionWithLocalVector(FF) {
          return this.computeWorldMatrix(), this.position = qF.q.TransformNormal(FF, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const FF = qF.m.Matrix[0];
          return this._localMatrix.invertToRef(FF), qF.q.TransformNormal(this.position, FF)
        }
        locallyTranslate(FF) {
          return this.computeWorldMatrix(!0), this.position = qF.q.TransformCoordinates(FF, this._localMatrix), this
        }
        lookAt(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const WF = FF._LookAtVectorCache,
            tF = 0 === vF ? this.position : this.getAbsolutePosition();
          if (jF.subtractToRef(tF, WF), this.setDirection(WF, pF, HF, oF), 1 === vF && this.parent)
            if (this.rotationQuaternion) {
              const FF = qF.m.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(FF);
              const jF = qF.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(jF), jF.invert(), FF.multiplyToRef(jF, FF), this.rotationQuaternion.fromRotationMatrix(FF)
            } else {
              const FF = qF.m.Quaternion[0];
              qF.f.FromEulerVectorToRef(this.rotation, FF);
              const jF = qF.m.Matrix[0];
              FF.toRotationMatrix(jF);
              const pF = qF.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(pF), pF.invert(), jF.multiplyToRef(pF, jF), FF.fromRotationMatrix(jF), FF.toEulerAnglesToRef(this.rotation)
            } return this
        }
        jFF(FF) {
          const jF = qF.q.Zero();
          return this.getDirectionToRef(FF, jF), jF
        }
        getDirectionToRef(FF, jF) {
          return qF.q.TransformNormalToRef(FF, this.getWorldMatrix(), jF), this
        }
        setDirection(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const oF = -Math.atan2(FF.z, FF.x) + Math.PI / 2,
            vF = Math.sqrt(FF.x * FF.x + FF.z * FF.z),
            WF = -Math.atan2(FF.y, vF);
          return this.rotationQuaternion ? qF.f.RotationYawPitchRollToRef(oF + jF, WF + pF, HF, this.rotationQuaternion) : (this.rotation.x = WF + pF, this.rotation.y = oF + jF, this.rotation.z = HF), this
        }
        setPivotPoint(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.TE().getRenderId() && this.computeWorldMatrix(!0);
          const pF = this.getWorldMatrix();
          if (1 == jF) {
            const jF = qF.m.Matrix[0];
            pF.invertToRef(jF), FF = qF.q.TransformCoordinates(FF, jF)
          }
          return this.setPivotMatrix(qF.e.Translation(-FF.x, -FF.y, -FF.z), !0)
        }
        getPivotPoint() {
          const FF = qF.q.Zero();
          return this.getPivotPointToRef(FF), FF
        }
        getPivotPointToRef(FF) {
          return FF.x = -this._pivotMatrix.m[12], FF.y = -this._pivotMatrix.m[13], FF.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const FF = qF.q.Zero();
          return this.getAbsolutePivotPointToRef(FF), FF
        }
        getAbsolutePivotPointToRef(FF) {
          return this.getPivotPointToRef(FF), qF.q.TransformCoordinatesToRef(FF, this.getWorldMatrix(), FF), this
        }
        AHF(FF) {
          if (this._isDirty) return this;
          if (this._children)
            for (const jF of this._children) jF.AHF(FF);
          return super.AHF(FF)
        }
        setParent(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!jF && !this.parent) return this;
          const oF = qF.m.Quaternion[0],
            vF = qF.m.wl[0],
            WF = qF.m.wl[1],
            tF = qF.m.Matrix[1];
          qF.e.IdentityToRef(tF);
          const KF = qF.m.Matrix[0];
          this.computeWorldMatrix(!0);
          let zF = this.rotationQuaternion;
          return zF || (zF = FF._TmpRotation, qF.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, zF)), qF.e.ComposeToRef(this.Xq, zF, this.position, KF), this.parent && KF.multiplyToRef(this.parent.computeWorldMatrix(!0), KF), jF && (jF.computeWorldMatrix(!0).invertToRef(tF), KF.multiplyToRef(tF, KF)), KF.decompose(WF, oF, vF, pF ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.wT(oF) : oF.toEulerAnglesToRef(this.rotation), this.Xq.wT(WF), this.position.wT(vF), this.parent = jF, HF && this.setPivotMatrix(qF.e.Identity()), this
        }
        addChild(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return FF.setParent(this, jF), this
        }
        removeChild(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return FF.parent !== this || FF.setParent(null, jF), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(FF) {
          return this._nonUniformScaling !== FF && (this._nonUniformScaling = FF, !0)
        }
        attachToBone(FF, jF) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = jF, this.parent = FF, FF.getSkeleton().prepare(!0), FF.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = FF ? this._currentParentWhenAttachingToBone : null, this) : (FF && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(jF, pF, HF) {
          let oF;
          if (jF.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.OjF(0)), HF && 0 !== HF) {
            if (this.parent) {
              const FF = this.parent.getWorldMatrix(),
                HF = qF.m.Matrix[0];
              FF.invertToRef(HF), jF = qF.q.TransformNormal(jF, HF), FF.determinant() < 0 && (pF *= -1)
            }
            oF = qF.f.RotationAxisToRef(jF, pF, FF._RotationAxisCache), oF.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else oF = qF.f.RotationAxisToRef(jF, pF, FF._RotationAxisCache), this.rotationQuaternion.multiplyToRef(oF, this.rotationQuaternion);
          return this
        }
        rotateAround(FF, jF, pF) {
          jF.normalize(), this.rotationQuaternion || (this.rotationQuaternion = qF.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.OjF(0));
          const HF = qF.m.wl[0],
            oF = qF.m.wl[1],
            vF = qF.m.wl[2],
            WF = qF.m.Quaternion[0],
            tF = qF.m.Matrix[0],
            KF = qF.m.Matrix[1],
            zF = qF.m.Matrix[2],
            CF = qF.m.Matrix[3];
          return FF.subtractToRef(this.position, HF), qF.e.TranslationToRef(HF.x, HF.y, HF.z, tF), qF.e.TranslationToRef(-HF.x, -HF.y, -HF.z, KF), qF.e.RotationAxisToRef(jF, pF, zF), KF.multiplyToRef(zF, CF), CF.multiplyToRef(tF, CF), CF.decompose(oF, WF, vF), this.position.addInPlace(vF), WF.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(FF, jF, pF) {
          const HF = FF.scale(jF);
          if (pF && 0 !== pF) this.setAbsolutePosition(this.getAbsolutePosition().add(HF));
          else {
            const FF = this.getPositionExpressedInLocalSpace().add(HF);
            this.setPositionWithLocalVector(FF)
          }
          return this
        }
        addRotation(FF, jF, pF) {
          let HF;
          this.rotationQuaternion ? HF = this.rotationQuaternion : (HF = qF.m.Quaternion[1], qF.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, HF));
          const oF = qF.m.Quaternion[0];
          return qF.f.RotationYawPitchRollToRef(jF, FF, pF, oF), HF.multiplyInPlace(oF), this.rotationQuaternion || HF.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== FF.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let jF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const HF = this.TE().getRenderId();
          if (!this._isDirty && !jF && (this._currentRenderId === HF || this.isSynchronized())) return this._currentRenderId = HF, this._worldMatrix;
          pF = pF || this.TE().activeCamera, this._updateCache();
          const oF = this._cache;
          oF.pivotMatrixUpdated = !1, oF.billboardMode = this.billboardMode, oF.infiniteDistance = this.infiniteDistance, oF.parent = this._parentNode, this._currentRenderId = HF, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const vF = this._getEffectiveParent(),
            WF = FF._TmpScaling;
          let tF, KF = this._position;
          if (this._infiniteDistance && !this.parent && pF) {
            const jF = pF.getWorldMatrix().m;
            KF = FF._TmpTranslation, KF.FpF(this._position.x + jF[12], this._position.y + jF[13], this._position.z + jF[14])
          }
          if (WF.FpF(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, tF = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(qF.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.FpF(0, 0, 0))
            }
          } else tF = FF._TmpRotation, qF.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, tF);
          if (this._usePivotMatrix) {
            const FF = qF.m.Matrix[1];
            qF.e.ScalingToRef(WF.x, WF.y, WF.z, FF);
            const jF = qF.m.Matrix[0];
            tF.toRotationMatrix(jF), this._pivotMatrix.multiplyToRef(FF, qF.m.Matrix[4]), qF.m.Matrix[4].multiplyToRef(jF, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(KF.x, KF.y, KF.z)
          } else qF.e.ComposeToRef(WF, tF, KF, this._localMatrix);
          if (vF && vF.getWorldMatrix) {
            if (jF && vF.computeWorldMatrix(jF), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const FF = this.parent;
                FF.getSkeleton().prepare(), FF.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), qF.m.Matrix[7])
              } else qF.m.Matrix[7].wT(vF.getWorldMatrix());
              const jF = qF.m.wl[5],
                pF = qF.m.wl[6],
                HF = qF.m.Quaternion[0];
              qF.m.Matrix[7].decompose(pF, HF, jF), qF.e.ScalingToRef(pF.x, pF.y, pF.z, qF.m.Matrix[7]), qF.m.Matrix[7].setTranslation(jF), FF.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(HF, jF), this._localMatrix.setTranslation(jF)), this._localMatrix.multiplyToRef(qF.m.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const FF = this.parent;
              FF.getSkeleton().prepare(), this._localMatrix.multiplyToRef(FF.getFinalMatrix(), qF.m.Matrix[6]), qF.m.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(vF.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.wT(this._localMatrix);
          if (pF && this.billboardMode)
            if (oF.useBillboardPosition) {
              const jF = qF.m.wl[0];
              this._worldMatrix.getTranslationToRef(jF);
              const HF = pF.globalPosition;
              this._worldMatrix.invertToRef(qF.m.Matrix[1]);
              const oF = qF.m.wl[1];
              qF.q.TransformCoordinatesToRef(HF, qF.m.Matrix[1], oF), oF.normalize();
              const vF = -Math.atan2(oF.z, oF.x) + Math.PI / 2,
                WF = Math.sqrt(oF.x * oF.x + oF.z * oF.z),
                tF = -Math.atan2(oF.y, WF);
              if (qF.f.RotationYawPitchRollToRef(vF, tF, 0, qF.m.Quaternion[0]), (this.billboardMode & FF.BILLBOARDMODE_ALL) !== FF.BILLBOARDMODE_ALL) {
                const jF = qF.m.wl[1];
                qF.m.Quaternion[0].toEulerAnglesToRef(jF), (this.billboardMode & FF.BILLBOARDMODE_X) !== FF.BILLBOARDMODE_X && (jF.x = 0), (this.billboardMode & FF.BILLBOARDMODE_Y) !== FF.BILLBOARDMODE_Y && (jF.y = 0), (this.billboardMode & FF.BILLBOARDMODE_Z) !== FF.BILLBOARDMODE_Z && (jF.z = 0), qF.e.RotationYawPitchRollToRef(jF.y, jF.x, jF.z, qF.m.Matrix[0])
              } else qF.e.FromQuaternionToRef(qF.m.Quaternion[0], qF.m.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(qF.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(qF.m.wl[0])
            } else {
              const jF = qF.m.wl[0];
              this._worldMatrix.getTranslationToRef(jF), qF.m.Matrix[1].wT(pF.getViewMatrix());
              const HF = this.TE().useRightHandedSystem;
              if (HF && qF.m.Matrix[1].multiplyToRef(FF._TmpRHRestore, qF.m.Matrix[1]), qF.m.Matrix[1].setTranslationFromFloats(0, 0, 0), qF.m.Matrix[1].invertToRef(qF.m.Matrix[0]), (this.billboardMode & FF.BILLBOARDMODE_ALL) !== FF.BILLBOARDMODE_ALL) {
                qF.m.Matrix[0].decompose(void 0, qF.m.Quaternion[0], void 0);
                const jF = qF.m.wl[1];
                qF.m.Quaternion[0].toEulerAnglesToRef(jF), (this.billboardMode & FF.BILLBOARDMODE_X) !== FF.BILLBOARDMODE_X && (jF.x = 0), (this.billboardMode & FF.BILLBOARDMODE_Y) !== FF.BILLBOARDMODE_Y && (jF.y = 0), (this.billboardMode & FF.BILLBOARDMODE_Z) !== FF.BILLBOARDMODE_Z && (jF.z = 0), HF && (jF.y += Math.PI), qF.e.RotationYawPitchRollToRef(jF.y, jF.x, jF.z, qF.m.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(qF.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(qF.m.wl[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : vF && vF._nonUniformScaling ? this._updateNonUniformScalingState(vF._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.FpF(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = qF.e.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), FF) {
            const FF = this.getChildren();
            for (let jF = 0; jF < FF.length; ++jF) {
              const pF = FF[jF];
              if (pF) {
                pF.computeWorldMatrix();
                const FF = qF.m.Matrix[0];
                pF._localMatrix.multiplyToRef(this._localMatrix, FF);
                const jF = qF.m.Quaternion[0];
                FF.decompose(pF.Xq, jF, pF.position), pF.rotationQuaternion ? pF.rotationQuaternion.wT(jF) : jF.toEulerAnglesToRef(pF.rotation)
              }
            }
          }
          this.Xq.FpF(1, 1, 1), this.position.FpF(0, 0, 0), this.rotation.FpF(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = qF.f.Identity()), this._worldMatrix = qF.e.Identity()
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
          return FF || (FF = this.TE().activeCamera), qF.q.TransformCoordinates(this.getAbsolutePosition(), FF.getViewMatrix())
        }
        getDistanceToCamera() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return FF || (FF = this.TE().activeCamera), this.getAbsolutePosition().subtract(FF.globalPosition).length()
        }
        clone(jF, pF, HF) {
          const oF = zF.b.Clone((() => new FF(jF, this.TE())), this);
          if (oF.name = jF, oF.id = jF, pF && (oF.parent = pF), !HF) {
            const FF = this.getDescendants(!0);
            for (let pF = 0; pF < FF.length; pF++) {
              const HF = FF[pF];
              HF.clone && HF.clone(jF + "." + HF.name, oF)
            }
          }
          return oF
        }
        serialize(FF) {
          const jF = zF.b.Serialize(this, FF);
          return jF.type = this.getClassName(), jF.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(jF), jF.localMatrix = this.getPivotMatrix().RvF(), jF.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (jF.pB = !0), zF.b.AppendSerializedAnimations(this, jF), jF.TZ = this.serializeAnimationRanges(), jF
        }
        getChildTransformNodes(jF, pF) {
          const HF = [];
          return this._getDescendants(HF, jF, (jF => (!pF || pF(jF)) && jF instanceof FF)), HF
        }
        dispose(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.TE().stopAnimation(this), this.TE().removeTransformNode(this), this._parentContainer) {
            const FF = this._parentContainer.transformNodes.indexOf(this);
            FF > -1 && this._parentContainer.transformNodes.splice(FF, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), FF) {
            const FF = this.getChildTransformNodes(!0);
            for (const jF of FF) jF.parent = null, jF.computeWorldMatrix(!0)
          }
          super.dispose(FF, jF)
        }
        normalizeToUnitCube() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            pF = arguments.length > 2 ? arguments[2] : void 0,
            HF = null,
            oF = null;
          jF && (this.rotationQuaternion ? (oF = this.rotationQuaternion.clone(), this.rotationQuaternion.FpF(0, 0, 0, 1)) : this.rotation && (HF = this.rotation.clone(), this.rotation.FpF(0, 0, 0)));
          const vF = this.getHierarchyBoundingVectors(FF, pF),
            WF = vF.max.subtract(vF.min),
            tF = Math.max(WF.x, WF.y, WF.z);
          if (0 === tF) return this;
          const KF = 1 / tF;
          return this.Xq.scaleInPlace(KF), jF && (this.rotationQuaternion && oF ? this.rotationQuaternion.wT(oF) : this.rotation && HF && this.rotation.wT(HF)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const zF = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZF[Symbol.metadata] ?? null) : void 0;
        jF = [(0, KF.F)("position")], pF = [(0, KF.F)("rotation")], HF = [(0, KF.y)("rotationQuaternion")], oF = [(0, KF.F)("Xq")], vF = [(0, KF.I)("billboardMode")], WF = [(0, KF.I)()], iF = [(0, KF.I)("infiniteDistance")], lF = [(0, KF.I)()], sF = [(0, KF.I)()], (0, tF.i)(null, null, jF, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: FF => "_position" in FF,
            get: FF => FF._position,
            set: (FF, jF) => {
              FF._position = jF
            }
          },
          metadata: zF
        }, yF, JF), (0, tF.i)(null, null, pF, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: FF => "_rotation" in FF,
            get: FF => FF._rotation,
            set: (FF, jF) => {
              FF._rotation = jF
            }
          },
          metadata: zF
        }, RF, DF), (0, tF.i)(null, null, HF, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: FF => "_rotationQuaternion" in FF,
            get: FF => FF._rotationQuaternion,
            set: (FF, jF) => {
              FF._rotationQuaternion = jF
            }
          },
          metadata: zF
        }, hF, bF), (0, tF.i)(null, null, oF, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: FF => "_scaling" in FF,
            get: FF => FF._scaling,
            set: (FF, jF) => {
              FF._scaling = jF
            }
          },
          metadata: zF
        }, OF, YF), (0, tF.i)(null, null, vF, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: FF => "_billboardMode" in FF,
            get: FF => FF._billboardMode,
            set: (FF, jF) => {
              FF._billboardMode = jF
            }
          },
          metadata: zF
        }, XF, QF), (0, tF.i)(null, null, WF, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: FF => "scalingDeterminant" in FF,
            get: FF => FF.scalingDeterminant,
            set: (FF, jF) => {
              FF.scalingDeterminant = jF
            }
          },
          metadata: zF
        }, mF, IF), (0, tF.i)(null, null, iF, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: FF => "_infiniteDistance" in FF,
            get: FF => FF._infiniteDistance,
            set: (FF, jF) => {
              FF._infiniteDistance = jF
            }
          },
          metadata: zF
        }, MF, TF), (0, tF.i)(null, null, lF, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: FF => "ignoreNonUniformScaling" in FF,
            get: FF => FF.ignoreNonUniformScaling,
            set: (FF, jF) => {
              FF.ignoreNonUniformScaling = jF
            }
          },
          metadata: zF
        }, LF, xF), (0, tF.i)(null, null, sF, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: FF => "reIntegrateRotationIntoRotationQuaternion" in FF,
            get: FF => FF.reIntegrateRotationIntoRotationQuaternion,
            set: (FF, jF) => {
              FF.reIntegrateRotationIntoRotationQuaternion = jF
            }
          },
          metadata: zF
        }, fF, aF), zF && Object.defineProperty(FF, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: zF
        })
      })(), FF.BILLBOARDMODE_NONE = 0, FF.BILLBOARDMODE_X = 1, FF.BILLBOARDMODE_Y = 2, FF.BILLBOARDMODE_Z = 4, FF.BILLBOARDMODE_ALL = 7, FF.BILLBOARDMODE_USE_POSITION = 128, FF.BillboardUseParentOrientation = !1, FF._TmpRotation = qF.f.Zero(), FF._TmpScaling = qF.q.Zero(), FF._TmpTranslation = qF.q.Zero(), FF._TmpRHRestore = qF.e.Scaling(1, 1, -1), FF._LookAtVectorCache = new qF.q(0, 0, 0), FF._RotationAxisCache = new qF.f, FF
    })();

    function ZF(FF, jF, pF) {
      const HF = zF.b.Parse((() => new sF(FF.name, jF)), FF, jF, pF);
      if (FF.localMatrix ? HF.setPreTransformMatrix(qF.e.FromArray(FF.localMatrix)) : FF.pivotMatrix && HF.setPivotMatrix(qF.e.FromArray(FF.pivotMatrix)), HF.gR(FF.isEnabled), HF._waitingParsedUniqueId = FF.uniqueId, void 0 !== FF.parentId && (HF._waitingParentId = FF.parentId), void 0 !== FF.parentInstanceIndex && (HF._waitingParentInstanceIndex = FF.parentInstanceIndex), FF.pB && (HF._waitingFreezeWorldMatrix = FF.pB), FF.animations) {
        for (let jF = 0; jF < FF.animations.length; jF++) {
          const pF = FF.animations[jF],
            oF = (0, iF.c)("BABYLON.Animation");
          oF && HF.animations.push(oF.Parse(pF))
        }
        gF.d.ParseAnimationRanges(HF, FF, jF)
      }
      return FF.autoAnimate && jF.beginAnimation(HF, FF.autoAnimateFrom, FF.autoAnimateTo, FF.autoAnimateLoop, FF.autoAnimateSpeed || 1), HF
    }
    let yF = !1;

    function JF() {
      yF || (yF = !0, sF.Parse = ZF)
    }(HF = sF.prototype).oN ?? (HF.oN = (0, lF.k)("TransformNode", "oN")), (oF = sF.prototype).applyImpulse ?? (oF.applyImpulse = (0, lF.k)("TransformNode", "applyImpulse")), (vF = sF.prototype).applyAngularImpulse ?? (vF.applyAngularImpulse = (0, lF.k)("TransformNode", "applyAngularImpulse")), (WF = sF.prototype).applyTorque ?? (WF.applyTorque = (0, lF.k)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(sF.prototype, "physicsBody") || Object.defineProperty(sF.prototype, "physicsBody", (0, lF.h)("TransformNode", "physicsBody"))
  },
  43193: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      try {
        const HF = FF.next();
        HF.done ? jF(HF) : HF.value ? HF.value.then((() => {
          HF.value = void 0, jF(HF)
        }), pF) : jF(HF)
      } catch (HF) {
        pF(HF)
      }
    }

    function oF() {
      let FF, jF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (pF, oF, vF) => {
        const WF = performance.now();
        void 0 === FF || WF - FF > jF ? (FF = WF, setTimeout((() => {
          HF(pF, oF, vF)
        }), 0)) : HF(pF, oF, vF)
      }
    }

    function vF(FF, jF, pF, HF, oF) {
      const vF = () => {
        let WF;
        const tF = FF => {
          FF.done ? pF(FF.value) : void 0 === WF ? WF = !0 : vF()
        };
        do {
          WF = void 0, oF && oF.aborted ? HF(new Error("Aborted")) : jF(FF, tF, HF), void 0 === WF && (WF = !1)
        } while (WF)
      };
      vF()
    }

    function WF(FF, jF) {
      let pF;
      return vF(FF, HF, (FF => pF = FF), (FF => {
        throw FF
      }), jF), pF
    }
    async function tF(FF, jF, pF) {
      return await new Promise(((HF, oF) => {
        vF(FF, jF, HF, oF, pF)
      }))
    }

    function KF(FF, jF) {
      return function() {
        return WF(FF(...arguments), jF)
      }
    }
    pF.d(jF, {
      c: () => oF,
      e: () => KF,
      i: () => tF,
      k: () => WF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);