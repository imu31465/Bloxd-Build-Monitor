export const id = 325;
export const ids = [325];
export const modules = {
  44986: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => TN,
      e: () => XN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(44880),
      uN = eN(41280),
      KN = eN(41256),
      HN = eN(44993),
      FN = eN(42991),
      fN = eN(41304),
      rN = eN(44658),
      dN = eN(42293),
      LN = eN(41956),
      BN = eN(44745),
      jN = eN(44795);
    let TN = (() => {
      var NN;
      let nN, eN, fN, TN, hN, RN, XN, YN, gN, JN, iN, wN, ZN, bN, GN, sN, cN, oN, yN = HN.e,
        CN = [],
        MN = [],
        DN = [],
        pN = [],
        vN = [],
        IN = [],
        SN = [],
        kN = [],
        UN = [],
        QN = [],
        lN = [],
        xN = [],
        aN = [],
        PN = [],
        EN = [],
        mN = [],
        WN = [],
        zN = [],
        qN = [],
        AN = [],
        Nn = [],
        nn = [],
        en = [],
        tn = [],
        On = [];
      return NN = class extends yN {
        get position() {
          return this._position
        }
        set position(NN) {
          this._position = NN
        }
        set upVector(NN) {
          this._upVector = NN
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let nN, eN;
          if (this.mode === NN.PERSPECTIVE_CAMERA) this.fovMode === NN.FOVMODE_VERTICAL_FIXED ? (eN = 2 * this.minZ * Math.tan(this.fov / 2), nN = this.zB().getAspectRatio(this) * eN) : (nN = 2 * this.minZ * Math.tan(this.fov / 2), eN = nN / this.zB().getAspectRatio(this));
          else {
            const NN = this.zB().getRenderWidth() / 2,
              tN = this.zB().getRenderHeight() / 2;
            nN = (this.orthoRight ?? NN) - (this.orthoLeft ?? -NN), eN = (this.orthoTop ?? tN) - (this.orthoBottom ?? -tN)
          }
          return nN * eN
        }
        set orthoLeft(NN) {
          this._orthoLeft = NN;
          for (const nN of this._rigCameras) nN.orthoLeft = NN
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(NN) {
          this._orthoRight = NN;
          for (const nN of this._rigCameras) nN.orthoRight = NN
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(NN) {
          this._orthoBottom = NN;
          for (const nN of this._rigCameras) nN.orthoBottom = NN
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(NN) {
          this._orthoTop = NN;
          for (const nN of this._rigCameras) nN.orthoTop = NN
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(nN / (2 * NN))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(NN) {
          this._baseInertia = NN
        }
        set mode(NN) {
          this._mode = NN;
          for (const nN of this._rigCameras) nN.mode = NN
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(nN, eN, ON) {
          let HN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, BN.b)(), super(nN, ON, !1), this.inputs = (0, tN.m)(this, CN), this._position = (0, tN.m)(this, MN, KN.q.Zero()), this._upVector = ((0, tN.m)(this, DN), (0, tN.m)(this, pN, KN.q.Up())), this.oblique = ((0, tN.m)(this, vN), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, tN.m)(this, IN, .8), this.projectionPlaneTilt = ((0, tN.m)(this, SN), (0, tN.m)(this, kN, 0)), this.minZ = ((0, tN.m)(this, UN), (0, tN.m)(this, QN, 1)), this.maxZ = ((0, tN.m)(this, lN), (0, tN.m)(this, xN, 1e4)), this._baseInertia = ((0, tN.m)(this, aN), .9), this._mode = NN.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new dN.c(0, 0, 1, 1), this.layerMask = (0, tN.m)(this, PN, 268435455), this.fovMode = ((0, tN.m)(this, EN), (0, tN.m)(this, mN, NN.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, tN.m)(this, WN), (0, tN.m)(this, zN, NN.RIG_MODE_NONE)), this.interaxialDistance = ((0, tN.m)(this, qN), (0, tN.m)(this, AN, void 0)), this.isStereoscopicSideBySide = ((0, tN.m)(this, Nn), (0, tN.m)(this, nn, void 0)), this.ignoreCameraMaxZ = ((0, tN.m)(this, en), (0, tN.m)(this, tn, !1)), this.customRenderTargets = ((0, tN.m)(this, On), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new uN.c, this.onProjectionMatrixChangedObservable = new uN.c, this.onAfterCheckInputsObservable = new uN.c, this.onRestoreStateObservable = new uN.c, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new KN.d, this._postProcesses = new Array, this._activeMeshes = new VN.e(256), this._globalPosition = KN.q.Zero(), this._computedViewMatrix = KN.d.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = KN.d.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = KN.f.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.UW().defaultCameraLayerMask, this.UW().addCamera(this), HN && !this.UW().activeCamera && (this.UW().activeCamera = this), this.position = eN, this.renderPassId = this.UW().zB().createRenderPassId(`Camera ${nN}`)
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
          return "Lh"
        }
        toString(NN) {
          let nN = "Name: " + this.name;
          if (nN += ", type: " + this.getClassName(), this.animations)
            for (let eN = 0; eN < this.animations.length; eN++) nN += ", animation[0]: " + this.animations[eN].toString(NN);
          return nN
        }
        applyVerticalCorrection() {
          const NN = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -NN.x : NN.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(NN) {
          return -1 !== this._activeMeshes.indexOf(NN)
        }
        isReady() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (NN)
            for (const nN of this._postProcesses)
              if (nN && !nN.isReady()) return !1;
          return super.isReady(NN)
        }
        _initCache() {
          super._initCache(), this._cache.position = new KN.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new KN.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(NN) {
          NN || super._updateCache(), this._cache.position.bS(this.position), this._cache.upVector.bS(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const nN = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let eN = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === nN;
          if (!eN) return !1;
          const tN = this.zB();
          return this.mode === NN.PERSPECTIVE_CAMERA ? eN = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === tN.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (eN = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === tN.getRenderWidth() && this._cache.renderHeight === tN.getRenderHeight(), this.oblique && (eN = eN && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), eN
        }
        attachControl(NN, nN) {}
        detachControl(NN) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== NN.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let NN = 0; NN < this._postProcesses.length; NN++)
            if (null !== this._postProcesses[NN]) return this._postProcesses[NN];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const NN = this._getFirstPostProcess();
          NN && NN.markTextureDirty();
          for (let nN = 0, eN = this._rigCameras.length; nN < eN; nN++) {
            const NN = this._rigCameras[nN],
              eN = NN._rigPostProcess;
            if (eN) {
              "pass" === eN.getEffectName() && (NN.isIntermediate = 0 === this._postProcesses.length), NN._postProcesses = this._postProcesses.slice(0).concat(eN), eN.markTextureDirty()
            } else NN._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !NN.isReusable() && this._postProcesses.indexOf(NN) > -1 ? (FN.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == nN || nN < 0 ? this._postProcesses.push(NN) : null === this._postProcesses[nN] ? this._postProcesses[nN] = NN : this._postProcesses.splice(nN, 0, NN), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.FVN(), this._postProcesses.indexOf(NN))
        }
        detachPostProcess(NN) {
          const nN = this._postProcesses.indexOf(NN); - 1 !== nN && (this._postProcesses[nN] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.FVN(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return KN.d.Identity()
        }
        getViewMatrix(NN) {
          return !NN && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.UW().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(NN) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== NN && (this._projectionMatrix = NN)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(nN) {
          if (this._doNotComputeProjectionMatrix || !nN && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const eN = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = eN, this._refreshFrustumPlanes = !0;
          const tN = this.zB(),
            ON = this.UW(),
            VN = tN.PuN;
          if (this.mode === NN.PERSPECTIVE_CAMERA) {
            let nN;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = tN.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), nN = ON.useRightHandedSystem ? KN.d.PerspectiveFovRHToRef : KN.d.PerspectiveFovLHToRef, nN(this.fov, tN.getAspectRatio(this), VN ? eN : this.minZ, VN ? this.minZ : eN, this._projectionMatrix, this.fovMode === NN.FOVMODE_VERTICAL_FIXED, tN.isNDCHalfZRange, this.projectionPlaneTilt, VN)
          } else {
            const NN = tN.getRenderWidth() / 2,
              nN = tN.getRenderHeight() / 2;
            ON.useRightHandedSystem ? this.oblique ? KN.d.ObliqueOffCenterRHToRef(this.orthoLeft ?? -NN, this.orthoRight ?? NN, this.orthoBottom ?? -nN, this.orthoTop ?? nN, VN ? eN : this.minZ, VN ? this.minZ : eN, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, tN.isNDCHalfZRange) : KN.d.OrthoOffCenterRHToRef(this.orthoLeft ?? -NN, this.orthoRight ?? NN, this.orthoBottom ?? -nN, this.orthoTop ?? nN, VN ? eN : this.minZ, VN ? this.minZ : eN, this._projectionMatrix, tN.isNDCHalfZRange) : this.oblique ? KN.d.ObliqueOffCenterLHToRef(this.orthoLeft ?? -NN, this.orthoRight ?? NN, this.orthoBottom ?? -nN, this.orthoTop ?? nN, VN ? eN : this.minZ, VN ? this.minZ : eN, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, tN.isNDCHalfZRange) : KN.d.OrthoOffCenterLHToRef(this.orthoLeft ?? -NN, this.orthoRight ?? NN, this.orthoBottom ?? -nN, this.orthoTop ?? nN, VN ? eN : this.minZ, VN ? this.minZ : eN, this._projectionMatrix, tN.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = tN.getRenderWidth(), this._cache.renderHeight = tN.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(NN) {
          return (this.radius || (this.target ? KN.q.Distance(this.position, this.target) : this.position.length())) + NN
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? LN.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = LN.e.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), nN && this.rigCameras.length > 0) {
            let nN = !1;
            for (const eN of this.rigCameras) eN._updateFrustumPlanes(), nN = nN || NN.isInFrustum(eN._frustumPlanes);
            return nN
          }
          return NN.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(NN) {
          return this._updateFrustumPlanes(), NN.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, rN.k)("Ray")
        }
        getForwardRayToRef(NN) {
          throw (0, rN.k)("Ray")
        }
        dispose(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.UW().stopAnimation(this), this.UW().removeCamera(this); this._rigCameras.length > 0;) {
            const NN = this._rigCameras.pop();
            NN && NN.dispose()
          }
          if (this._parentContainer) {
            const NN = this._parentContainer.cameras.indexOf(this);
            NN > -1 && this._parentContainer.cameras.splice(NN, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== NN.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let NN = this._postProcesses.length;
            for (; --NN >= 0;) {
              const nN = this._postProcesses[NN];
              nN && nN.dispose(this)
            }
          }
          let tN = this.customRenderTargets.length;
          for (; --tN >= 0;) this.customRenderTargets[tN].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.UW().zB().releaseRenderPassId(this.renderPassId), super.dispose(nN, eN)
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
        setCameraRigMode(nN, eN) {
          if (this.cameraRigMode !== nN) {
            for (; this._rigCameras.length > 0;) {
              const NN = this._rigCameras.pop();
              NN && NN.dispose()
            }
            if (this.cameraRigMode = nN, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = eN.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== NN.RIG_MODE_NONE) {
              const NN = this.createRigCamera(this.name + "_L", 0);
              NN && (NN._isLeftCamera = !0);
              const nN = this.createRigCamera(this.name + "_R", 1);
              nN && (nN._isRightCamera = !0), NN && nN && (this._rigCameras.push(NN), this._rigCameras.push(nN))
            }
            this._setRigMode(eN), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(NN) {}
        _getVRProjectionMatrix() {
          return KN.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.zB().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(NN, nN) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[NN] = nN, "interaxialDistance" === NN && (this._cameraRigParams.stereoHalfAngle = nN / .0637 * (Math.PI / 180))
        }
        createRigCamera(NN, nN) {
          return null
        }
        _updateRigCameras() {
          for (let NN = 0; NN < this._rigCameras.length; NN++) this._rigCameras[NN].minZ = this.minZ, this._rigCameras[NN].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[NN].fov = this.fov, this._rigCameras[NN].upVector.bS(this.upVector);
          this.cameraRigMode === NN.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const NN = jN.b.Serialize(this);
          return NN.uniqueId = this.uniqueId, NN.type = this.getClassName(), this.parent && this.parent._serializeAsParent(NN), this.inputs && this.inputs.serialize(NN), jN.b.AppendSerializedAnimations(this, NN), NN.bT = this.serializeAnimationRanges(), NN.isEnabled = this.isEnabled(), NN
        }
        clone(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const tN = jN.b.Clone(NN.GetConstructorFromName(this.getClassName(), nN, this.UW(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return tN.name = nN, tN.parent = eN, this.onClonedObservable.notifyObservers(tN), tN
        }
        inN(NN) {
          const nN = KN.q.Zero();
          return this.getDirectionToRef(NN, nN), nN
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(NN, nN) {
          KN.q.TransformNormalToRef(NN, this.getWorldMatrix(), nN)
        }
        static GetConstructorFromName(nN, eN, tN) {
          let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            VN = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const uN = HN.e.Construct(nN, eN, tN, {
            interaxial_distance: ON,
            isStereoscopicSideBySide: VN
          });
          return uN || (() => NN._CreateDefaultParsedCamera(eN, tN))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let NN = this.UW().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (NN *= -1), NN
        }
      }, (() => {
        const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(yN[Symbol.metadata] ?? null) : void 0;
        nN = [(0, ON.w)("position")], eN = [(0, ON.w)("upVector")], fN = [(0, ON.A)()], TN = [(0, ON.A)()], hN = [(0, ON.A)()], RN = [(0, ON.A)()], XN = [(0, ON.A)()], YN = [(0, ON.A)()], gN = [(0, ON.A)()], JN = [(0, ON.A)()], iN = [(0, ON.A)()], wN = [(0, ON.A)()], ZN = [(0, ON.A)()], bN = [(0, ON.A)()], GN = [(0, ON.A)()], sN = [(0, ON.A)()], cN = [(0, ON.A)()], oN = [(0, ON.A)()], (0, tN.i)(NN, null, fN, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: NN => "orthoLeft" in NN,
            get: NN => NN.orthoLeft
          },
          metadata: VN
        }, null, CN), (0, tN.i)(NN, null, TN, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: NN => "orthoRight" in NN,
            get: NN => NN.orthoRight
          },
          metadata: VN
        }, null, CN), (0, tN.i)(NN, null, hN, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: NN => "orthoBottom" in NN,
            get: NN => NN.orthoBottom
          },
          metadata: VN
        }, null, CN), (0, tN.i)(NN, null, RN, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: NN => "orthoTop" in NN,
            get: NN => NN.orthoTop
          },
          metadata: VN
        }, null, CN), (0, tN.i)(NN, null, iN, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: NN => "inertia" in NN,
            get: NN => NN.inertia
          },
          metadata: VN
        }, null, CN), (0, tN.i)(NN, null, wN, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: NN => "mode" in NN,
            get: NN => NN.mode
          },
          metadata: VN
        }, null, CN), (0, tN.i)(null, null, nN, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: NN => "_position" in NN,
            get: NN => NN._position,
            set: (NN, nN) => {
              NN._position = nN
            }
          },
          metadata: VN
        }, MN, DN), (0, tN.i)(null, null, eN, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: NN => "_upVector" in NN,
            get: NN => NN._upVector,
            set: (NN, nN) => {
              NN._upVector = nN
            }
          },
          metadata: VN
        }, pN, vN), (0, tN.i)(null, null, XN, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: NN => "fov" in NN,
            get: NN => NN.fov,
            set: (NN, nN) => {
              NN.fov = nN
            }
          },
          metadata: VN
        }, IN, SN), (0, tN.i)(null, null, YN, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: NN => "projectionPlaneTilt" in NN,
            get: NN => NN.projectionPlaneTilt,
            set: (NN, nN) => {
              NN.projectionPlaneTilt = nN
            }
          },
          metadata: VN
        }, kN, UN), (0, tN.i)(null, null, gN, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: NN => "minZ" in NN,
            get: NN => NN.minZ,
            set: (NN, nN) => {
              NN.minZ = nN
            }
          },
          metadata: VN
        }, QN, lN), (0, tN.i)(null, null, JN, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: NN => "maxZ" in NN,
            get: NN => NN.maxZ,
            set: (NN, nN) => {
              NN.maxZ = nN
            }
          },
          metadata: VN
        }, xN, aN), (0, tN.i)(null, null, ZN, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: NN => "layerMask" in NN,
            get: NN => NN.layerMask,
            set: (NN, nN) => {
              NN.layerMask = nN
            }
          },
          metadata: VN
        }, PN, EN), (0, tN.i)(null, null, bN, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "fovMode" in NN,
            get: NN => NN.fovMode,
            set: (NN, nN) => {
              NN.fovMode = nN
            }
          },
          metadata: VN
        }, mN, WN), (0, tN.i)(null, null, GN, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "cameraRigMode" in NN,
            get: NN => NN.cameraRigMode,
            set: (NN, nN) => {
              NN.cameraRigMode = nN
            }
          },
          metadata: VN
        }, zN, qN), (0, tN.i)(null, null, sN, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: NN => "interaxialDistance" in NN,
            get: NN => NN.interaxialDistance,
            set: (NN, nN) => {
              NN.interaxialDistance = nN
            }
          },
          metadata: VN
        }, AN, Nn), (0, tN.i)(null, null, cN, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: NN => "isStereoscopicSideBySide" in NN,
            get: NN => NN.isStereoscopicSideBySide,
            set: (NN, nN) => {
              NN.isStereoscopicSideBySide = nN
            }
          },
          metadata: VN
        }, nn, en), (0, tN.i)(null, null, oN, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: NN => "ignoreCameraMaxZ" in NN,
            get: NN => NN.ignoreCameraMaxZ,
            set: (NN, nN) => {
              NN.ignoreCameraMaxZ = nN
            }
          },
          metadata: VN
        }, tn, On), VN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: VN
        })
      })(), NN._CreateDefaultParsedCamera = (NN, nN) => {
        throw (0, rN.k)("UniversalCamera")
      }, NN.PERSPECTIVE_CAMERA = 0, NN.ORTHOGRAPHIC_CAMERA = 1, NN.FOVMODE_VERTICAL_FIXED = 0, NN.FOVMODE_HORIZONTAL_FIXED = 1, NN.RIG_MODE_NONE = 0, NN.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, NN.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, NN.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, NN.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, NN.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, NN.RIG_MODE_VR = 20, NN.RIG_MODE_CUSTOM = 22, NN.ForceAttachControlToAlwaysPreventDefault = !1, NN
    })();

    function hN(NN, nN) {
      const eN = NN.type,
        tN = TN.GetConstructorFromName(eN, NN.name, nN, NN.interaxial_distance, NN.isStereoscopicSideBySide),
        ON = jN.b.Parse(tN, NN, nN);
      if (void 0 !== NN.parentId && (ON._waitingParentId = NN.parentId), void 0 !== NN.parentInstanceIndex && (ON._waitingParentInstanceIndex = NN.parentInstanceIndex), ON.inputs && (ON.inputs.parse(NN), ON._setupInputs()), NN.upVector && (ON.upVector = KN.q.FromArray(NN.upVector)), ON.setPosition && (ON.position.RtN(0, 0, 0), ON.setPosition(KN.q.FromArray(NN.position))), NN.target && ON.setTarget && ON.setTarget(KN.q.FromArray(NN.target)), NN.cameraRigMode) {
        const nN = NN.interaxial_distance ? {
          interaxialDistance: NN.interaxial_distance
        } : {};
        ON.setCameraRigMode(NN.cameraRigMode, nN)
      }
      if (NN.animations) {
        for (let nN = 0; nN < NN.animations.length; nN++) {
          const eN = NN.animations[nN],
            tN = (0, fN.c)("BABYLON.Animation");
          tN && ON.animations.push(tN.Parse(eN))
        }
        HN.e.ParseAnimationRanges(ON, NN, nN)
      }
      return NN.autoAnimate && nN.beginAnimation(ON, NN.autoAnimateFrom, NN.autoAnimateTo, NN.autoAnimateLoop, NN.autoAnimateSpeed || 1), void 0 !== NN.isEnabled && ON.bJ(NN.isEnabled), ON
    }
    let RN = !1;

    function XN() {
      RN || (RN = !0, TN.Parse = hN)
    }
  },
  45008: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    var tN = eN(41256);
    class ON {
      constructor(NN, nN, eN) {
        this._cameraPosition = nN, this._behavior = eN, this.activeInput = !1, this.speed = 1, this.lNN = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new tN.q, this.rotationAccumulatedPixels = new tN.q, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = tN.q.Zero(), this.rotationDeltaCurrentFrame = tN.q.Zero(), this._zoomVelocity = 0, this._panVelocity = new tN.q, this.referenceFrameRate = 60, this._rotationVelocity = new tN.q, this._prevFrameTimeMs = 0, this._scene = NN
      }
      computeCurrentFrameDeltas() {
        const NN = this._scene.zB().getDeltaTime(),
          nN = this._getEffectiveDeltaMs(NN);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.QeN(0), this.rotationDeltaCurrentFrame.QeN(0), this.zoomDeltaCurrentFrame = 0, void(NN > 0 && (this._prevFrameTimeMs = NN));
        this.panDeltaCurrentFrame.QeN(0), this.rotationDeltaCurrentFrame.QeN(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.RtN(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * nN, this.panDeltaCurrentFrame), this._rotationVelocity.RtN(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.RtN(this._rotationVelocity.x * this.speed * this.rotationXSpeed * nN, this._rotationVelocity.y * this.speed * this.rotationYSpeed * nN, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.lNN * this._zoomSpeedMultiplier) * nN, NN > 0 && (this._prevFrameTimeMs = NN), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.QeN(0), this.rotationAccumulatedPixels.QeN(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.QeN(0), this.rotationAccumulatedPixels.QeN(0)
      }
      resetPanVelocity() {
        this._panVelocity.QeN(0), this.panAccumulatedPixels.QeN(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(NN) {
        const nN = this._scene.zB().getDeltaTime(),
          eN = this._getEffectiveDeltaMs(nN),
          tN = 1e3 / this.referenceFrameRate;
        return Math.pow(NN, eN / tN)
      }
      getFrameIndependentInputScale(NN) {
        const nN = 1 - NN;
        if (nN <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(NN)) / nN
      }
      _getEffectiveDeltaMs(NN) {
        return NN > 0 ? NN : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(NN, nN, eN) {
        let tN = NN;
        const ON = this._scene.zB().getDeltaTime(),
          VN = this._getEffectiveDeltaMs(ON);
        if (0 === VN) return tN;
        const uN = this.getFrameIndependentDecay(eN);
        if (tN *= uN, 0 !== nN || this.activeInput) {
          const NN = 1 - eN;
          tN += nN / VN * (NN > 0 ? (1 - uN) / NN : 1)
        } else Math.abs(tN) < 1e-6 && (tN = 0);
        return tN
      }
    }
  },
  45014: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    class tN {
      constructor(NN, nN) {
        this.inputMap = [], this.handlers = NN, this._createDefaultEntries = nN, this.resetInputMap()
      }
      resolveInteraction(NN, nN) {
        for (const eN of this.inputMap)
          if (eN.source === NN && this._entryMatches(eN, nN)) return eN;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(NN, nN, eN) {
        const tN = this.inputMap;
        for (let ON = 0; ON < tN.length; ON++) {
          const VN = tN[ON];
          if (VN.source === NN && VN.interaction === nN && this._entryConditionsMatch(VN, eN)) return VN
        }
      }
      getEntries(NN, nN, eN) {
        const tN = [],
          ON = this.inputMap;
        for (let VN = 0; VN < ON.length; VN++) {
          const uN = ON[VN];
          uN.source === NN && uN.interaction === nN && this._entryConditionsMatch(uN, eN) && tN.push(uN)
        }
        return tN
      }
      addEntry(NN) {
        const nN = this._entrySpecificity(NN);
        let eN = this.inputMap.length;
        for (let tN = 0; tN < this.inputMap.length; tN++)
          if (this._entrySpecificity(this.inputMap[tN]) < nN) {
            eN = tN;
            break
          } this.inputMap.splice(eN, 0, NN)
      }
      setInteraction(NN, nN, eN) {
        const tN = this.resolveInteraction(NN, nN);
        return tN && this._entryCoversAllConditionsOf(tN, nN) ? (tN.interaction = eN, !0) : (this.addEntry({
          source: NN,
          ...nN ?? {},
          interaction: eN
        }), !0)
      }
      _entryCoversAllConditionsOf(NN, nN) {
        if (!nN) return !0;
        const eN = NN;
        for (const tN of Object.keys(nN)) {
          const NN = nN[tN];
          if (void 0 !== NN)
            if ("modifiers" === tN) {
              const nN = eN.modifiers ?? {};
              for (const eN of Object.keys(NN))
                if (void 0 !== NN[eN] && void 0 === nN[eN]) return !1
            } else if (void 0 === eN[tN]) return !1
        }
        return !0
      }
      setInteractions(NN, nN, eN) {
        let tN = 0;
        const ON = this.inputMap;
        for (let VN = 0; VN < ON.length; VN++) {
          const uN = ON[VN];
          uN.source === NN && this._entryMatches(uN, nN) && (uN.interaction = eN, tN++)
        }
        return tN
      }
      _entryMatches(NN, nN) {
        switch (NN.source) {
          case "pointer":
            return (void 0 === NN.button || NN.button === nN?.button) && this._matchModifiers(NN.modifiers, nN?.modifiers);
          case "wheel":
            return this._matchModifiers(NN.modifiers, nN?.modifiers);
          case "touch":
            return void 0 === NN.touchCount || NN.touchCount === nN?.touchCount;
          case "keyboard":
            return (void 0 === NN.key || (Array.isArray(NN.key) ? -1 !== NN.key.indexOf(nN?.key ?? -1) : NN.key === nN?.key)) && this._matchModifiers(NN.modifiers, nN?.modifiers)
        }
      }
      _entryConditionsMatch(NN, nN) {
        if (!nN) return !0;
        switch (NN.source) {
          case "pointer":
            return (!("button" in nN) || NN.button === nN.button) && (!("modifiers" in nN) || this._entryModifiersMatch(NN.modifiers, nN.modifiers));
          case "wheel":
            return !("modifiers" in nN) || this._entryModifiersMatch(NN.modifiers, nN.modifiers);
          case "touch":
            return !("touchCount" in nN) || NN.touchCount === nN.touchCount;
          case "keyboard":
            if ("key" in nN) {
              if (void 0 === NN.key) return void 0 === nN.key;
              if (void 0 === nN.key || (Array.isArray(NN.key) ? -1 === NN.key.indexOf(nN.key) : NN.key !== nN.key)) return !1
            }
            return !("modifiers" in nN) || this._entryModifiersMatch(NN.modifiers, nN.modifiers)
        }
      }
      _entrySpecificity(NN) {
        let nN = 0;
        return "button" in NN && void 0 !== NN.button && nN++, "key" in NN && void 0 !== NN.key && nN++, "touchCount" in NN && void 0 !== NN.touchCount && nN++, "modifiers" in NN && NN.modifiers && nN++, nN
      }
      _matchModifiers(NN, nN) {
        return !NN || (void 0 === NN.ctrl || NN.ctrl === (nN?.ctrl ?? !1)) && ((void 0 === NN.shift || NN.shift === (nN?.shift ?? !1)) && (void 0 === NN.alt || NN.alt === (nN?.alt ?? !1)))
      }
      _entryModifiersMatch(NN, nN) {
        if (!nN) return !NN;
        return void 0 !== nN.ctrl || void 0 !== nN.shift || void 0 !== nN.alt ? (void 0 === nN.ctrl || NN?.ctrl === nN.ctrl) && ((void 0 === nN.shift || NN?.shift === nN.shift) && (void 0 === nN.alt || NN?.alt === nN.alt)) : !NN || void 0 === NN.ctrl && void 0 === NN.shift && void 0 === NN.alt
      }
    }
  },
  44979: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => hN,
      f: () => jN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(44986),
      uN = eN(41256),
      KN = eN(41263),
      HN = eN(45e3),
      FN = eN(44993),
      fN = eN(45008),
      rN = eN(45014);
    class dN extends fN.b {
      constructor(NN, nN, eN) {
        super(NN, nN, eN), this.input = new rN.e({
          translate: (NN, nN, eN) => {
            this.panAccumulatedPixels.x += NN, this.panAccumulatedPixels.y += nN, this.panAccumulatedPixels.z += eN
          },
          rotate: (NN, nN) => {
            this.rotationAccumulatedPixels.x += NN, this.rotationAccumulatedPixels.y += nN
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
    const LN = uN.d.Zero(),
      BN = uN.f.Identity();
    let jN = (() => {
        var NN;
        let nN, eN, FN, fN, rN = VN.d,
          jN = [],
          TN = [],
          hN = [],
          RN = [],
          XN = [],
          YN = [],
          gN = [],
          JN = [];
        return NN = class extends rN {
          get inertia() {
            return this._targetInertia
          }
          set inertia(NN) {
            this._targetInertia = NN, this.movement && (this.movement.panInertia = NN, this.movement.rotationInertia = NN)
          }
          constructor(NN, nN, eN) {
            super(NN, nN, eN, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new uN.q(0, 0, 0), this.cameraRotation = new uN.p(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, tN.m)(this, jN, !1), this.rotation = ((0, tN.m)(this, TN), (0, tN.m)(this, hN, void 0)), this.rotationQuaternion = (0, tN.m)(this, RN), this.speed = (0, tN.m)(this, XN, 2), this.noRotationConstraint = ((0, tN.m)(this, YN), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = KN.e, this._rotationEpsilon = KN.e, this.lockedTarget = (0, tN.m)(this, gN, null), this._currentTarget = ((0, tN.m)(this, JN), uN.q.Zero()), this._initialFocalDistance = 1, this._viewMatrix = uN.d.Zero(), this._cameraTransformMatrix = uN.d.Zero(), this._cameraRotationMatrix = uN.d.Zero(), this._transformedReferencePoint = uN.q.Zero(), this._deferredPositionUpdate = new uN.q, this._deferredRotationQuaternionUpdate = new uN.f, this._deferredRotationUpdate = new uN.q, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = uN.q.Forward(this.UW().useRightHandedSystem), this.rotation = new uN.q(0, this.UW().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new dN(this.UW(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(NN) {
            this.getWorldMatrix();
            const nN = uN.m.AB[0],
              eN = uN.m.AB[1];
            return eN.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(eN, nN), nN.scaleInPlace(NN), this.globalPosition.add(nN)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const NN = this.lockedTarget;
              NN.computeWorldMatrix().getTranslationToRef(NN.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.RtN(0, 0, 0), this.cameraRotation.RtN(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new uN.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new uN.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new uN.f(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(NN) {
            NN || super._updateCache();
            const nN = this._getLockedTargetPosition();
            nN ? this._cache.lockedTarget ? this._cache.lockedTarget.bS(nN) : this._cache.lockedTarget = nN.clone() : this._cache.lockedTarget = null, this._cache.rotation.bS(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.bS(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const NN = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(NN) : !NN) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const NN = this.zB();
            return this.speed * Math.sqrt(NN.getDeltaTime() / (100 * NN.getFps()))
          }
          setTarget(NN) {
            this.upVector.normalize(), this._initialFocalDistance = NN.subtract(this.position).length(), this.position.z === NN.z && (this.position.z += KN.e), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.UW().useRightHandedSystem ? uN.d.LookAtRHToRef(this.position, NN, uN.q.UpReadOnly, LN) : uN.d.LookAtLHToRef(this.position, NN, uN.q.UpReadOnly, LN), LN.invert();
            const nN = this.rotationQuaternion || BN;
            uN.f.FromRotationMatrixToRef(LN, nN), nN.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(NN) {
            this.setTarget(NN)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(uN.m.Matrix[0]), uN.q.TransformNormalToRef(this.cameraDirection, uN.m.Matrix[0], uN.m.AB[0]), this._deferredPositionUpdate.addInPlace(uN.m.AB[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.bS(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.bS(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const NN = this.movement,
              nN = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            NN.panAccumulatedPixels.addInPlace(this.cameraDirection), NN.rotationAccumulatedPixels.x += this.cameraRotation.x, NN.rotationAccumulatedPixels.y += this.cameraRotation.y, NN.computeCurrentFrameDeltas(), this.cameraDirection.bS(NN.panDeltaCurrentFrame), this.cameraRotation.set(NN.rotationDeltaCurrentFrame.x, NN.rotationDeltaCurrentFrame.y);
            const eN = this.speed * this._panningEpsilon;
            !nN && Math.abs(this.cameraDirection.x) < eN && Math.abs(this.cameraDirection.y) < eN && Math.abs(this.cameraDirection.z) < eN && (this.cameraDirection.QeN(0), NN.resetPanVelocity());
            const tN = this.invertRotation ? -this.inverseRotationSpeed : 1,
              ON = this._decideIfNeedsToMove(),
              VN = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.bS(this.rotation), this._deferredPositionUpdate.bS(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.bS(this.rotationQuaternion), ON && this._updatePosition(), VN) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * tN, this._deferredRotationUpdate.y += this.cameraRotation.y * tN, !this.noRotationConstraint) {
                const NN = 1.570796;
                this._deferredRotationUpdate.x > NN && (this._deferredRotationUpdate.x = NN), this._deferredRotationUpdate.x < -NN && (this._deferredRotationUpdate.x = -NN)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.bS(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (uN.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.bS(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.QeN(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : uN.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return uN.q.TransformNormalToRef(uN.q.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), uN.q.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? HN.e.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (uN.f.FromEulerVectorToRef(this.rotation, BN), HN.e.Y.rotateByQuaternionToRef(BN, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(NN, nN, eN) {
            if (this.UW().useRightHandedSystem ? uN.d.LookAtRHToRef(NN, nN, eN, this._viewMatrix) : uN.d.LookAtLHToRef(NN, nN, eN, this._viewMatrix), this.parent) {
              const NN = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(NN, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(nN, eN) {
            if (this.cameraRigMode !== VN.d.RIG_MODE_NONE) {
              const eN = new NN(nN, this.position.clone(), this.UW());
              return eN.isRigCamera = !0, eN.rigParent = this, this.cameraRigMode === VN.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new uN.f), eN._cameraRigParams = {}, eN.rotationQuaternion = new uN.f), eN.mode = this.mode, eN.orthoLeft = this.orthoLeft, eN.orthoRight = this.orthoRight, eN.orthoTop = this.orthoTop, eN.orthoBottom = this.orthoBottom, eN
            }
            return null
          }
          _updateRigCameras() {
            const NN = this._rigCameras[0],
              nN = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case VN.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case VN.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case VN.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case VN.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case VN.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const eN = this.cameraRigMode === VN.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  tN = this.cameraRigMode === VN.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * eN, NN), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * tN, nN);
                break
              }
              case VN.d.RIG_MODE_VR:
                NN.rotationQuaternion && nN.rotationQuaternion && this.rotationQuaternion ? (NN.rotationQuaternion.bS(this.rotationQuaternion), nN.rotationQuaternion.bS(this.rotationQuaternion)) : (NN.rotation.bS(this.rotation), nN.rotation.bS(this.rotation)), NN.position.bS(this.position), nN.position.bS(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(nN, eN) {
            this.getTarget().subtractToRef(this.position, NN._TargetFocalPoint), NN._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const tN = NN._TargetFocalPoint.addInPlace(this.position);
            uN.d.TranslationToRef(-tN.x, -tN.y, -tN.z, NN._TargetTransformMatrix), NN._TargetTransformMatrix.multiplyToRef(uN.d.RotationAxis(eN.upVector, nN), NN._RigCamTransformMatrix), uN.d.TranslationToRef(tN.x, tN.y, tN.z, NN._TargetTransformMatrix), NN._RigCamTransformMatrix.multiplyToRef(NN._TargetTransformMatrix, NN._RigCamTransformMatrix), uN.q.TransformCoordinatesToRef(this.position, NN._RigCamTransformMatrix, eN.position), eN.setTarget(tN)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(rN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.A)()], eN = [(0, ON.w)()], FN = [(0, ON.A)()], fN = [(0, ON.n)("lockedTargetId")], (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: NN => "updateUpVectorFromRotation" in NN,
              get: NN => NN.updateUpVectorFromRotation,
              set: (NN, nN) => {
                NN.updateUpVectorFromRotation = nN
              }
            },
            metadata: VN
          }, jN, TN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: NN => "rotation" in NN,
              get: NN => NN.rotation,
              set: (NN, nN) => {
                NN.rotation = nN
              }
            },
            metadata: VN
          }, hN, RN), (0, tN.i)(null, null, FN, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: NN => "speed" in NN,
              get: NN => NN.speed,
              set: (NN, nN) => {
                NN.speed = nN
              }
            },
            metadata: VN
          }, XN, YN), (0, tN.i)(null, null, fN, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: NN => "lockedTarget" in NN,
              get: NN => NN.lockedTarget,
              set: (NN, nN) => {
                NN.lockedTarget = nN
              }
            },
            metadata: VN
          }, gN, JN), VN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: VN
          })
        })(), NN._RigCamTransformMatrix = new uN.d, NN._TargetTransformMatrix = new uN.d, NN._TargetFocalPoint = new uN.q, NN
      })(),
      TN = !1;

    function hN() {
      TN || (TN = !0, FN.e.AddNodeConstructor("TargetCamera", ((NN, nN) => () => new jN(NN, uN.q.Zero(), nN))))
    }
  },
  44741: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(44672);
    let ON = !1;

    function VN() {
      ON || (ON = !0, tN.d.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, tN.d.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, tN.d.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, tN.d.prototype.getAspectRatio = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = NN.viewport;
        return this.getRenderWidth(nN) * eN.width / (this.getRenderHeight(nN) * eN.height)
      }, tN.d.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, tN.d.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  44801: (NN, nN, eN) => {
    var tN = eN(44672),
      ON = eN(44810);
    let VN = !1;
    VN || (VN = !0, (0, ON.w)(), tN.d.prototype._loadFileAsync = async function(NN, nN, eN) {
      return await new Promise(((tN, ON) => {
        this._loadFile(NN, (NN => {
          tN(NN)
        }), void 0, nN, eN, ((NN, nN) => {
          ON(nN)
        }))
      }))
    })
  },
  44799: (NN, nN, eN) => {
    (0, eN(44745).b)()
  },
  44745: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(44672);
    let ON = !1;

    function VN() {
      ON || (ON = !0, tN.d.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, tN.d.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, tN.d.prototype.createRenderPassId = function(NN) {
        const nN = ++tN.d._RenderPassIdCounter;
        return this._renderPassNames[nN] = NN ?? "NONAME", nN
      }, tN.d.prototype.releaseRenderPassId = function(NN) {
        this._renderPassNames[NN] = void 0;
        for (let nN = 0; nN < this.scenes.length; ++nN) {
          const eN = this.scenes[nN];
          for (let nN = 0; nN < eN.meshes.length; ++nN) {
            const tN = eN.meshes[nN];
            if (tN._releaseRenderPassId(NN), tN.vy)
              for (let nN = 0; nN < tN.vy.length; ++nN) {
                tN.vy[nN]._removeDrawWrapper(NN)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(NN)
      })
    }
  },
  44848: (NN, nN, eN) => {
    var tN = eN(44857),
      ON = eN(44672);
    let VN = !1;
    VN || (VN = !0, ON.d.GetCompatibleTextureLoader = tN.e)
  },
  44749: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(44623);
    let ON = !1;

    function VN() {
      ON || (ON = !0, tN.ThinEngine.prototype.setAlphaMode = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[eN] === NN) {
          if (!nN) {
            const nN = 0 === NN;
            this.depthCullingState.depthMask !== nN && (this.depthCullingState.depthMask = nN)
          }
          return
        }
        const tN = 0 === NN;
        this._alphaState.setAlphaBlend(!tN, eN), this._alphaState.setAlphaMode(NN, eN), nN || (this.depthCullingState.depthMask = tN), this._alphaMode[eN] = NN
      })
    }
  },
  44759: (NN, nN, eN) => {
    var tN = eN(44616),
      ON = eN(42991),
      VN = eN(44623),
      uN = eN(44765),
      KN = eN(44724);
    class HN extends uN.c {
      setDepthStencilTexture(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(NN, nN), !NN) return;
        const eN = this._engine,
          tN = this._context,
          ON = NN._hardwareTexture;
        if (ON && NN._autoMSAAManagement && this._MSAAFramebuffer) {
          const nN = eN._currentFramebuffer;
          eN._bindUnboundFramebuffer(this._MSAAFramebuffer), tN.framebufferRenderbuffer(tN.FRAMEBUFFER, (0, KN.b)(NN.format) ? tN.DEPTH_STENCIL_ATTACHMENT : tN.DEPTH_ATTACHMENT, tN.RENDERBUFFER, ON.getMSAARenderBuffer()), eN._bindUnboundFramebuffer(nN)
        }
      }
      constructor(NN, nN, eN, tN, ON) {
        super(NN, nN, eN, tN), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = ON
      }
      _cloneRenderTargetWrapper() {
        let NN;
        return this._colorTextureArray && this._depthStencilTextureArray ? (NN = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), NN.texture.isReady = !0) : NN = super._cloneRenderTargetWrapper(), NN
      }
      _swapRenderTargetWrapper(NN) {
        super._swapRenderTargetWrapper(NN), NN._framebuffer = this._framebuffer, NN._depthStencilBuffer = this._depthStencilBuffer, NN._MSAAFramebuffer = this._MSAAFramebuffer, NN._colorTextureArray = this._colorTextureArray, NN._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          VN = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const NN = this._engine,
            nN = NN._currentFramebuffer,
            eN = this._context;
          NN._bindUnboundFramebuffer(this._framebuffer), eN.framebufferRenderbuffer(eN.FRAMEBUFFER, eN.DEPTH_STENCIL_ATTACHMENT, eN.RENDERBUFFER, null), eN.framebufferRenderbuffer(eN.FRAMEBUFFER, eN.DEPTH_ATTACHMENT, eN.RENDERBUFFER, null), eN.framebufferRenderbuffer(eN.FRAMEBUFFER, eN.STENCIL_ATTACHMENT, eN.RENDERBUFFER, null), NN._bindUnboundFramebuffer(nN), eN.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(NN, nN, eN, tN, ON, VN)
      }
      shareDepth(NN) {
        super.shareDepth(NN);
        const nN = this._context,
          eN = this._depthStencilBuffer,
          tN = NN._MSAAFramebuffer || NN._framebuffer,
          ON = this._engine;
        NN._depthStencilBuffer && NN._depthStencilBuffer !== eN && nN.deleteRenderbuffer(NN._depthStencilBuffer), NN._depthStencilBuffer = eN;
        const VN = NN._generateStencilBuffer ? nN.DEPTH_STENCIL_ATTACHMENT : nN.DEPTH_ATTACHMENT;
        ON._bindUnboundFramebuffer(tN), nN.framebufferRenderbuffer(nN.FRAMEBUFFER, VN, nN.RENDERBUFFER, eN), ON._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ON = NN._hardwareTexture;
        if (!ON) return;
        const VN = this._framebuffer,
          uN = this._engine,
          KN = uN._currentFramebuffer;
        let HN;
        if (uN._bindUnboundFramebuffer(VN), uN.Zj > 1) {
          const VN = this._context;
          HN = VN["COLOR_ATTACHMENT" + nN], NN.is2DArray || NN.is3D ? (eN = eN ?? this.layerIndices?.[nN] ?? 0, VN.framebufferTextureLayer(VN.FRAMEBUFFER, HN, ON.underlyingResource, tN, eN)) : NN.isCube ? (eN = eN ?? this.faceIndices?.[nN] ?? 0, VN.framebufferTexture2D(VN.FRAMEBUFFER, HN, VN.TEXTURE_CUBE_MAP_POSITIVE_X + eN, ON.underlyingResource, tN)) : VN.framebufferTexture2D(VN.FRAMEBUFFER, HN, VN.TEXTURE_2D, ON.underlyingResource, tN)
        } else {
          const NN = this._context;
          HN = NN["COLOR_ATTACHMENT" + nN + "_WEBGL"];
          const VN = void 0 !== eN ? NN.TEXTURE_CUBE_MAP_POSITIVE_X + eN : NN.TEXTURE_2D;
          NN.framebufferTexture2D(NN.FRAMEBUFFER, HN, VN, ON.underlyingResource, tN)
        }
        if (NN._autoMSAAManagement && this._MSAAFramebuffer) {
          const NN = this._context;
          uN._bindUnboundFramebuffer(this._MSAAFramebuffer), NN.framebufferRenderbuffer(NN.FRAMEBUFFER, HN, NN.RENDERBUFFER, ON.getMSAARenderBuffer())
        }
        uN._bindUnboundFramebuffer(KN)
      }
      setTexture(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(NN, nN, eN), this._bindTextureRenderTarget(NN, nN)
      }
      setLayerAndFaceIndices(NN, nN) {
        if (super.setLayerAndFaceIndices(NN, nN), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const eN = this._attachments?.length ?? this.textures.length;
        for (let tN = 0; tN < eN; tN++) {
          const NN = this.textures[tN];
          NN && (NN.is2DArray || NN.is3D ? this._bindTextureRenderTarget(NN, tN, this.layerIndices[tN]) : NN.isCube ? this._bindTextureRenderTarget(NN, tN, this.faceIndices[tN]) : this._bindTextureRenderTarget(NN, tN))
        }
      }
      setLayerAndFaceIndex() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(NN, nN, eN), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const tN = this.textures[NN];
        tN.is2DArray || tN.is3D ? this._bindTextureRenderTarget(this.textures[NN], NN, this.layerIndices[NN]) : tN.isCube && this._bindTextureRenderTarget(this.textures[NN], NN, this.faceIndices[NN])
      }
      resolveMSAATextures() {
        const NN = this._engine,
          nN = NN._currentFramebuffer;
        NN._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), NN._bindUnboundFramebuffer(nN)
      }
      dispose() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const nN = this._context;
        NN || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (nN.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (nN.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (nN.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(NN)
      }
    }
    let FN = !1;
    FN || (FN = !0, VN.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(NN, nN, eN) {
      const tN = new HN(NN, nN, eN, this, this._gl);
      return this._renderTargetWrapperCache.push(tN), tN
    }, VN.ThinEngine.prototype.createRenderTargetTexture = function(NN, nN) {
      const eN = this._createHardwareRenderTargetWrapper(!1, !1, NN);
      let tN, ON, VN = !0,
        uN = !1,
        KN = !1,
        HN = 1;
      void 0 !== nN && "object" === typeof nN && (VN = nN.generateDepthBuffer ?? !0, uN = !!nN.generateStencilBuffer, KN = !!nN.noColorAttachment, tN = nN.colorAttachment, HN = nN.samples ?? 1, ON = nN.label);
      const FN = tN || (KN ? null : this._createInternalTexture(NN, nN, !0, 5)),
        fN = NN.width || NN,
        rN = NN.height || NN,
        dN = this._currentFramebuffer,
        LN = this._gl,
        BN = LN.createFramebuffer();
      if (this._bindUnboundFramebuffer(BN), eN._depthStencilBuffer = this._setupFramebufferDepthAttachments(uN, VN, fN, rN), !FN || FN.is2DArray || FN.is3D || LN.framebufferTexture2D(LN.FRAMEBUFFER, LN.COLOR_ATTACHMENT0, LN.TEXTURE_2D, FN._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(dN), eN.label = ON ?? "RenderTargetWrapper", eN._framebuffer = BN, eN._generateDepthBuffer = VN, eN._generateStencilBuffer = uN, eN.setTextures(FN), tN) {
        if (eN._samples = tN.samples, tN.samples > 1) {
          const NN = tN._hardwareTexture.getMSAARenderBuffer(0);
          eN._MSAAFramebuffer = LN.createFramebuffer(), this._bindUnboundFramebuffer(eN._MSAAFramebuffer), LN.framebufferRenderbuffer(LN.FRAMEBUFFER, LN.COLOR_ATTACHMENT0, LN.RENDERBUFFER, NN), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(eN, HN);
      return eN
    }, VN.ThinEngine.prototype._createDepthStencilTexture = function(NN, nN, eN) {
      const VN = this._gl,
        uN = NN.layers || 0,
        HN = NN.depth || 0;
      let FN = VN.TEXTURE_2D;
      0 !== uN ? FN = VN.TEXTURE_2D_ARRAY : 0 !== HN && (FN = VN.TEXTURE_3D);
      const fN = new tN.c(this, 12);
      if (fN.label = nN.label, !this._caps.depthTextureExtension) return ON.c.Error("Depth texture is not supported by your browser or hardware."), fN;
      const rN = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...nN
      };
      if (this._bindTextureDirectly(FN, fN, !0), this._setupDepthStencilTexture(fN, NN, 0 !== rN.comparisonFunction && rN.bilinearFiltering, rN.comparisonFunction, rN.samples), void 0 !== rN.depthTextureFormat) {
        if (15 !== rN.depthTextureFormat && 16 !== rN.depthTextureFormat && 17 !== rN.depthTextureFormat && 13 !== rN.depthTextureFormat && 14 !== rN.depthTextureFormat && 18 !== rN.depthTextureFormat) return ON.c.Error(`Depth texture ${rN.depthTextureFormat} format is not supported.`), fN;
        fN.format = rN.depthTextureFormat
      } else fN.format = rN.generateStencil ? 13 : 16;
      const dN = (0, KN.b)(fN.format),
        LN = this._getWebGLTextureTypeFromDepthTextureFormat(fN.format),
        BN = dN ? VN.DEPTH_STENCIL : VN.DEPTH_COMPONENT,
        jN = this._getInternalFormatFromDepthTextureFormat(fN.format, !0, dN);
      return fN.is2DArray ? VN.texImage3D(FN, 0, jN, fN.width, fN.height, uN, 0, BN, LN, null) : fN.is3D ? VN.texImage3D(FN, 0, jN, fN.width, fN.height, HN, 0, BN, LN, null) : VN.texImage2D(FN, 0, jN, fN.width, fN.height, 0, BN, LN, null), this._bindTextureDirectly(FN, null), this._internalTexturesCache.push(fN), eN._depthStencilBuffer && (VN.deleteRenderbuffer(eN._depthStencilBuffer), eN._depthStencilBuffer = null), this._bindUnboundFramebuffer(eN._MSAAFramebuffer ?? eN._framebuffer), eN._generateStencilBuffer = dN, eN._depthStencilTextureWithStencil = dN, eN._depthStencilBuffer = this._setupFramebufferDepthAttachments(eN._generateStencilBuffer, eN._generateDepthBuffer, eN.width, eN.height, eN.samples, fN.format), this._bindUnboundFramebuffer(null), fN
    }, VN.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(NN, nN) {
      if (this.Zj < 2 || !NN) return 1;
      if (NN.samples === nN) return nN;
      const eN = this._gl;
      nN = Math.min(nN, this.getCaps().maxMSAASamples), NN._depthStencilBuffer && (eN.deleteRenderbuffer(NN._depthStencilBuffer), NN._depthStencilBuffer = null), NN._MSAAFramebuffer && (eN.deleteFramebuffer(NN._MSAAFramebuffer), NN._MSAAFramebuffer = null);
      const tN = NN.texture?._hardwareTexture;
      if (tN?.releaseMSAARenderBuffers(), NN.texture && nN > 1 && "function" === typeof eN.renderbufferStorageMultisample) {
        const ON = eN.createFramebuffer();
        if (!ON) throw new Error("Unable to create multi sampled framebuffer");
        NN._MSAAFramebuffer = ON, this._bindUnboundFramebuffer(NN._MSAAFramebuffer);
        const VN = this._createRenderBuffer(NN.texture.width, NN.texture.height, nN, -1, this._getRGBABufferInternalSizedFormat(NN.texture.type, NN.texture.format, NN.texture._useSRGBBuffer), eN.COLOR_ATTACHMENT0, !1);
        if (!VN) throw new Error("Unable to create multi sampled framebuffer");
        tN?.addMSAARenderBuffer(VN)
      }
      this._bindUnboundFramebuffer(NN._MSAAFramebuffer ?? NN._framebuffer), NN.texture && (NN.texture.samples = nN), NN._samples = nN;
      const ON = NN._depthStencilTexture ? NN._depthStencilTexture.format : void 0;
      return NN._depthStencilBuffer = this._setupFramebufferDepthAttachments(NN._generateStencilBuffer, NN._generateDepthBuffer, NN.width, NN.height, nN, ON), this._bindUnboundFramebuffer(null), nN
    }, VN.ThinEngine.prototype._setupDepthStencilTexture = function(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const VN = nN.width ?? nN,
        uN = nN.height ?? nN,
        KN = nN.layers || 0,
        HN = nN.depth || 0;
      NN.baseWidth = VN, NN.baseHeight = uN, NN.width = VN, NN.height = uN, NN.is2DArray = KN > 0, NN.depth = KN || HN, NN.isReady = !0, NN.samples = ON, NN.generateMipMaps = !1, NN.samplingMode = eN ? 2 : 1, NN.type = 0, NN._comparisonFunction = tN;
      const FN = this._gl,
        fN = this._getTextureTarget(NN),
        rN = this._getSamplingParameters(NN.samplingMode, !1);
      FN.texParameteri(fN, FN.TEXTURE_MAG_FILTER, rN.mag), FN.texParameteri(fN, FN.TEXTURE_MIN_FILTER, rN.min), FN.texParameteri(fN, FN.TEXTURE_WRAP_S, FN.CLAMP_TO_EDGE), FN.texParameteri(fN, FN.TEXTURE_WRAP_T, FN.CLAMP_TO_EDGE), this.Zj > 1 && (0 === tN ? (FN.texParameteri(fN, FN.TEXTURE_COMPARE_FUNC, 515), FN.texParameteri(fN, FN.TEXTURE_COMPARE_MODE, FN.NONE)) : (FN.texParameteri(fN, FN.TEXTURE_COMPARE_FUNC, tN), FN.texParameteri(fN, FN.TEXTURE_COMPARE_MODE, FN.COMPARE_REF_TO_TEXTURE)))
    })
  },
  44605: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN.e
    });
    var tN = eN(44611);
    (0, eN(44749).d)();
    var ON = eN(44623);
    let VN = !1;
    ! function() {
      if (VN) return;
      VN = !0;
      const NN = new WeakMap,
        nN = new WeakMap,
        eN = new WeakMap,
        tN = new WeakMap;
      ON.ThinEngine.prototype.getAlphaToCoverage = function() {
        return NN.get(this) ?? !1
      }, ON.ThinEngine.prototype.setAlphaToCoverage = function(eN) {
        (NN.get(this) !== eN || this._gl && nN.get(this) !== this._gl) && (NN.set(this, eN), this._gl && (eN ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), nN.set(this, this._gl)))
      }, Object.defineProperty(ON.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (tN.get(this) !== this._gl && (eN.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), tN.set(this, this._gl)), eN.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var uN = eN(44616),
      KN = eN(42991),
      HN = eN(44715);
    let FN = !1;
    ! function() {
      function NN(NN, nN, eN, tN) {
        let ON, VN = 1;
        1 === tN ? ON = new Float32Array(nN * eN * 4) : 2 === tN ? (ON = new Uint16Array(nN * eN * 4), VN = 15360) : ON = 7 === tN ? new Uint32Array(nN * eN * 4) : new Uint8Array(nN * eN * 4);
        for (let uN = 0; uN < nN; uN++)
          for (let tN = 0; tN < eN; tN++) {
            const eN = 3 * (tN * nN + uN),
              KN = 4 * (tN * nN + uN);
            ON[KN + 0] = NN[eN + 0], ON[KN + 1] = NN[eN + 1], ON[KN + 2] = NN[eN + 2], ON[KN + 3] = VN
          }
        return ON
      }

      function nN(NN) {
        return function(nN, eN, tN, ON, VN, KN, HN, FN) {
          let fN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            rN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const dN = NN ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            LN = NN ? 10 : 11,
            BN = new uN.c(this, LN);
          BN.baseWidth = eN, BN.baseHeight = tN, BN.baseDepth = ON, BN.width = eN, BN.height = tN, BN.depth = ON, BN.format = VN, BN.type = rN, BN.generateMipMaps = KN, BN.samplingMode = FN, NN ? BN.is3D = !0 : BN.is2DArray = !0, this._doNotHandleContextLost || (BN._bufferView = nN), NN ? this.updateRawTexture3D(BN, nN, VN, HN, fN, rN) : this.updateRawTexture2DArray(BN, nN, VN, HN, fN, rN), this._bindTextureDirectly(dN, BN, !0);
          const jN = this._getSamplingParameters(FN, KN);
          return this._gl.texParameteri(dN, this._gl.TEXTURE_MAG_FILTER, jN.mag), this._gl.texParameteri(dN, this._gl.TEXTURE_MIN_FILTER, jN.min), KN && this._gl.generateMipmap(dN), this._bindTextureDirectly(dN, null), this._internalTexturesCache.push(BN), BN
        }
      }

      function eN(NN) {
        return function(nN, eN, tN, ON) {
          let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const KN = NN ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            HN = this._getWebGLTextureType(uN),
            FN = this._getInternalFormat(tN),
            fN = this._getRGBABufferInternalSizedFormat(uN, tN);
          this._bindTextureDirectly(KN, nN, !0), this._unpackFlipY(void 0 === ON || !!ON), this._doNotHandleContextLost || (nN._bufferView = eN, nN.format = tN, nN.invertY = ON, nN._compression = VN), nN.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), VN && eN ? this._gl.compressedTexImage3D(KN, 0, this.getCaps().s3tc[VN], nN.width, nN.height, nN.depth, 0, eN) : this._gl.texImage3D(KN, 0, fN, nN.width, nN.height, nN.depth, 0, FN, HN, eN), nN.generateMipMaps && this._gl.generateMipmap(KN), this._bindTextureDirectly(KN, null), nN.isReady = !0
        }
      }
      FN || (FN = !0, ON.ThinEngine.prototype.updateRawTexture = function(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!NN) return;
        const KN = this._getRGBABufferInternalSizedFormat(VN, eN, uN),
          HN = this._getInternalFormat(eN),
          FN = this._getWebGLTextureType(VN);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, NN, !0), this._unpackFlipY(void 0 === tN || !!tN), this._doNotHandleContextLost || (NN._bufferView = nN, NN.format = eN, NN.type = VN, NN.invertY = tN, NN._compression = ON), NN.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), ON && nN ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[ON], NN.width, NN.height, 0, nN) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, KN, NN.width, NN.height, 0, HN, FN, nN), NN.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), NN.isReady = !0
      }, ON.ThinEngine.prototype.createRawTexture = function(NN, nN, eN, tN, ON, VN, KN) {
        let HN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          FN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          fN = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const rN = new uN.c(this, 3);
        rN.baseWidth = nN, rN.baseHeight = eN, rN.width = nN, rN.height = eN, rN.format = tN, rN.generateMipMaps = ON, rN.samplingMode = KN, rN.invertY = VN, rN._compression = HN, rN.type = FN, rN._useSRGBBuffer = this._getUseSRGBBuffer(fN, !ON), this._doNotHandleContextLost || (rN._bufferView = NN), this.updateRawTexture(rN, NN, tN, VN, HN, FN, rN._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, rN, !0);
        const dN = this._getSamplingParameters(KN, ON);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, dN.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, dN.min), ON && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(rN), rN
      }, ON.ThinEngine.prototype.createRawCubeTexture = function(NN, nN, eN, tN, ON, VN, FN) {
        let fN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const rN = this._gl,
          dN = new uN.c(this, 8);
        dN.isCube = !0, dN.format = eN, dN.type = tN, this._doNotHandleContextLost || (dN._bufferViewArray = NN);
        const LN = this._getWebGLTextureType(tN);
        let BN = this._getInternalFormat(eN);
        BN === rN.RGB && (BN = rN.RGBA), LN !== rN.FLOAT || this._caps.textureFloatLinearFiltering ? LN !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? LN !== rN.FLOAT || this._caps.textureFloatRender ? LN !== rN.HALF_FLOAT || this._caps.colorBufferFloat || (ON = !1, KN.c.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (ON = !1, KN.c.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (ON = !1, FN = 1, KN.c.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (ON = !1, FN = 1, KN.c.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const jN = nN,
          TN = jN;
        dN.width = jN, dN.height = TN, dN.invertY = VN, dN._compression = fN;
        if (!this.needPOTTextures || (0, HN.j)(dN.width) && (0, HN.j)(dN.height) || (ON = !1), NN) this.updateRawCubeTexture(dN, NN, eN, tN, VN, fN);
        else {
          const NN = this._getRGBABufferInternalSizedFormat(tN),
            nN = 0;
          this._bindTextureDirectly(rN.TEXTURE_CUBE_MAP, dN, !0);
          for (let eN = 0; eN < 6; eN++) fN ? rN.compressedTexImage2D(rN.TEXTURE_CUBE_MAP_POSITIVE_X + eN, nN, this.getCaps().s3tc[fN], dN.width, dN.height, 0, void 0) : rN.texImage2D(rN.TEXTURE_CUBE_MAP_POSITIVE_X + eN, nN, NN, dN.width, dN.height, 0, BN, LN, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, dN, !0), NN && ON && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const hN = this._getSamplingParameters(FN, ON);
        return rN.texParameteri(rN.TEXTURE_CUBE_MAP, rN.TEXTURE_MAG_FILTER, hN.mag), rN.texParameteri(rN.TEXTURE_CUBE_MAP, rN.TEXTURE_MIN_FILTER, hN.min), rN.texParameteri(rN.TEXTURE_CUBE_MAP, rN.TEXTURE_WRAP_S, rN.CLAMP_TO_EDGE), rN.texParameteri(rN.TEXTURE_CUBE_MAP, rN.TEXTURE_WRAP_T, rN.CLAMP_TO_EDGE), this._bindTextureDirectly(rN.TEXTURE_CUBE_MAP, null), dN.generateMipMaps = ON, dN.samplingMode = FN, dN.isReady = !0, dN
      }, ON.ThinEngine.prototype.updateRawCubeTexture = function(nN, eN, tN, ON, VN) {
        let uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          KN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        nN._bufferViewArray = eN, nN.format = tN, nN.type = ON, nN.invertY = VN, nN._compression = uN;
        const FN = this._gl,
          fN = this._getWebGLTextureType(ON);
        let rN = this._getInternalFormat(tN);
        const dN = this._getRGBABufferInternalSizedFormat(ON);
        let LN = !1;
        rN === FN.RGB && (rN = FN.RGBA, LN = !0), this._bindTextureDirectly(FN.TEXTURE_CUBE_MAP, nN, !0), this._unpackFlipY(void 0 === VN || !!VN), nN.width % 4 !== 0 && FN.pixelStorei(FN.UNPACK_ALIGNMENT, 1);
        for (let HN = 0; HN < 6; HN++) {
          let tN = eN[HN];
          uN ? FN.compressedTexImage2D(FN.TEXTURE_CUBE_MAP_POSITIVE_X + HN, KN, this.getCaps().s3tc[uN], nN.width, nN.height, 0, tN) : (LN && (tN = NN(tN, nN.width, nN.height, ON)), FN.texImage2D(FN.TEXTURE_CUBE_MAP_POSITIVE_X + HN, KN, dN, nN.width, nN.height, 0, rN, fN, tN))
        }(!this.needPOTTextures || (0, HN.j)(nN.width) && (0, HN.j)(nN.height)) && nN.generateMipMaps && 0 === KN && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), nN.isReady = !0
      }, ON.ThinEngine.prototype.createRawCubeTextureFromUrl = function(nN, eN, tN, ON, VN, uN, KN, HN) {
        let FN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          fN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          rN = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          dN = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const LN = this._gl,
          BN = this.createRawCubeTexture(null, tN, ON, VN, !uN, dN, rN, null);
        eN?.addPendingData(BN), BN.url = nN, BN.isReady = !1, this._internalTexturesCache.push(BN);
        const jN = (NN, nN) => {
            eN?.removePendingData(BN), fN && fN(NN ? NN.status + " " + NN.statusText : "Failed to parse texture data", nN)
          },
          TN = async nN => {
            if (!BN._hardwareTexture) return;
            const tN = KN(nN);
            if (!tN) return;
            const uN = tN instanceof Promise ? await tN : tN,
              fN = BN.width;
            if (HN) {
              const nN = this._getWebGLTextureType(VN);
              let eN = this._getInternalFormat(ON);
              const tN = this._getRGBABufferInternalSizedFormat(VN);
              let KN = !1;
              eN === LN.RGB && (eN = LN.RGBA, KN = !0), this._bindTextureDirectly(LN.TEXTURE_CUBE_MAP, BN, !0), this._unpackFlipY(!1);
              const FN = HN(uN);
              for (let ON = 0; ON < FN.length; ON++) {
                const uN = fN >> ON;
                for (let HN = 0; HN < 6; HN++) {
                  let fN = FN[ON][HN];
                  KN && (fN = NN(fN, uN, uN, VN)), LN.texImage2D(HN, ON, tN, uN, uN, 0, eN, nN, fN)
                }
              }
              this._bindTextureDirectly(LN.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(BN, uN, ON, VN, dN);
            BN.isReady = !0, eN?.removePendingData(BN), BN.onLoadedObservable.notifyObservers(BN), BN.onLoadedObservable.clear(), FN && FN()
          };
        return this._loadFile(nN, (NN => {
          TN(NN).catch((NN => {
            jN(void 0, NN)
          }))
        }), void 0, eN?.offlineProvider, !0, jN), BN
      }, ON.ThinEngine.prototype.createRawTexture2DArray = nN(!1), ON.ThinEngine.prototype.createRawTexture3D = nN(!0), ON.ThinEngine.prototype.updateRawTexture2DArray = eN(!1), ON.ThinEngine.prototype.updateRawTexture3D = eN(!0))
    }();
    var fN = eN(44656);
    let rN = !1;
    rN || (rN = !0, ON.ThinEngine.prototype._readTexturePixelsSync = function(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        uN = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        KN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        HN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        FN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const rN = this._gl;
      if (!rN) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const NN = rN.createFramebuffer();
        if (!NN) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = NN
      }
      rN.bindFramebuffer(rN.FRAMEBUFFER, this._dummyFramebuffer), tN > -1 && (NN.is2DArray || NN.is3D) ? rN.framebufferTextureLayer(rN.FRAMEBUFFER, rN.COLOR_ATTACHMENT0, NN._hardwareTexture?.underlyingResource, ON, tN) : tN > -1 ? rN.framebufferTexture2D(rN.FRAMEBUFFER, rN.COLOR_ATTACHMENT0, rN.TEXTURE_CUBE_MAP_POSITIVE_X + tN, NN._hardwareTexture?.underlyingResource, ON) : rN.framebufferTexture2D(rN.FRAMEBUFFER, rN.COLOR_ATTACHMENT0, rN.TEXTURE_2D, NN._hardwareTexture?.underlyingResource, ON);
      let dN = void 0 !== NN.type ? this._getWebGLTextureType(NN.type) : rN.UNSIGNED_BYTE;
      return KN ? VN || (VN = (0, fN.p)(NN.type, 4 * nN * eN)) : dN === rN.UNSIGNED_BYTE ? (VN || (VN = new Uint8Array(4 * nN * eN)), dN = rN.UNSIGNED_BYTE) : (VN || (VN = new Float32Array(4 * nN * eN)), dN = rN.FLOAT), uN && this.flushFramebuffer(), rN.readPixels(HN, FN, nN, eN, rN.RGBA, dN, VN), rN.bindFramebuffer(rN.FRAMEBUFFER, this._currentFramebuffer), VN
    }, ON.ThinEngine.prototype._readTexturePixels = function(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        uN = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        KN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        HN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        FN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN))
    }), (0, eN(44753).d)();
    let dN = !1;
    dN || (dN = !0, ON.ThinEngine.prototype._createDepthStencilCubeTexture = function(NN, nN) {
      const eN = new uN.c(this, 12);
      if (eN.isCube = !0, 1 === this.Zj) return KN.c.Error("Depth cube texture is not supported by WebGL 1."), eN;
      const tN = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...nN
        },
        ON = this._gl;
      this._bindTextureDirectly(ON.TEXTURE_CUBE_MAP, eN, !0), this._setupDepthStencilTexture(eN, NN, tN.bilinearFiltering, tN.comparisonFunction);
      for (let VN = 0; VN < 6; VN++) tN.generateStencil ? ON.texImage2D(ON.TEXTURE_CUBE_MAP_POSITIVE_X + VN, 0, ON.DEPTH24_STENCIL8, NN, NN, 0, ON.DEPTH_STENCIL, ON.UNSIGNED_INT_24_8, null) : ON.texImage2D(ON.TEXTURE_CUBE_MAP_POSITIVE_X + VN, 0, ON.DEPTH_COMPONENT24, NN, NN, 0, ON.DEPTH_COMPONENT, ON.UNSIGNED_INT, null);
      return this._bindTextureDirectly(ON.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(eN), eN
    }, ON.ThinEngine.prototype._setCubeMapTextureParams = function(NN, nN, eN) {
      const tN = this._gl;
      tN.texParameteri(tN.TEXTURE_CUBE_MAP, tN.TEXTURE_MAG_FILTER, tN.LINEAR), tN.texParameteri(tN.TEXTURE_CUBE_MAP, tN.TEXTURE_MIN_FILTER, nN ? tN.LINEAR_MIPMAP_LINEAR : tN.LINEAR), tN.texParameteri(tN.TEXTURE_CUBE_MAP, tN.TEXTURE_WRAP_S, tN.CLAMP_TO_EDGE), tN.texParameteri(tN.TEXTURE_CUBE_MAP, tN.TEXTURE_WRAP_T, tN.CLAMP_TO_EDGE), NN.samplingMode = nN ? 3 : 2, nN && this.getCaps().textureMaxLevel && void 0 !== eN && eN > 0 && (tN.texParameteri(tN.TEXTURE_CUBE_MAP, tN.TEXTURE_MAX_LEVEL, eN), NN._maxLodLevel = eN), this._bindTextureDirectly(tN.TEXTURE_CUBE_MAP, null)
    }, ON.ThinEngine.prototype.createCubeTexture = function(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        uN = arguments.length > 6 ? arguments[6] : void 0,
        FN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        fN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        rN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        dN = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        LN = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        BN = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        jN = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const TN = this._gl;
      return this.createCubeTextureBase(NN, nN, eN, !!tN, ON, VN, uN, FN, fN, rN, dN, LN, (NN => this._bindTextureDirectly(TN.TEXTURE_CUBE_MAP, NN, !0)), ((NN, nN) => {
        const eN = this.needPOTTextures ? (0, HN.f)(nN[0].width, this._caps.maxCubemapTextureSize) : nN[0].width,
          VN = eN,
          FN = [TN.TEXTURE_CUBE_MAP_POSITIVE_X, TN.TEXTURE_CUBE_MAP_POSITIVE_Y, TN.TEXTURE_CUBE_MAP_POSITIVE_Z, TN.TEXTURE_CUBE_MAP_NEGATIVE_X, TN.TEXTURE_CUBE_MAP_NEGATIVE_Y, TN.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(TN.TEXTURE_CUBE_MAP, NN, !0), this._unpackFlipY(!1);
        const fN = uN ? this._getInternalFormat(uN, NN._useSRGBBuffer) : NN._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : TN.RGBA;
        let rN = uN ? this._getInternalFormat(uN) : TN.RGBA;
        NN._useSRGBBuffer && 1 === this.Zj && (rN = fN);
        for (let tN = 0; tN < FN.length; tN++)
          if (nN[tN].width !== eN || nN[tN].height !== VN) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void KN.c.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = eN, this._workingCanvas.height = VN, this._workingContext.drawImage(nN[tN], 0, 0, nN[tN].width, nN[tN].height, 0, 0, eN, VN), TN.texImage2D(FN[tN], 0, fN, rN, TN.UNSIGNED_BYTE, this._workingCanvas)
          } else TN.texImage2D(FN[tN], 0, fN, rN, TN.UNSIGNED_BYTE, nN[tN]);
        tN || TN.generateMipmap(TN.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(NN, !tN), NN.width = eN, NN.height = VN, NN.isReady = !0, uN && (NN.format = uN), NN.onLoadedObservable.notifyObservers(NN), NN.onLoadedObservable.clear(), ON && ON()
      }), !!BN, jN)
    }, ON.ThinEngine.prototype.generateMipMapsForCubemap = function(NN) {
      let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (NN.generateMipMaps) {
        const eN = this._gl;
        this._bindTextureDirectly(eN.TEXTURE_CUBE_MAP, NN, !0), eN.generateMipmap(eN.TEXTURE_CUBE_MAP), nN && this._bindTextureDirectly(eN.TEXTURE_CUBE_MAP, null)
      }
    });
    eN(44759);
    let LN = !1;
    LN || (LN = !0, ON.ThinEngine.prototype.setDepthStencilTexture = function(NN, nN, eN, tN) {
      void 0 !== NN && (nN && (this._boundUniforms[NN] = nN), eN && eN.depthStencilTexture ? this._setTexture(NN, eN, !1, !0, tN) : this._setTexture(NN, null, void 0, void 0, tN))
    });
    let BN = !1;
    BN || (BN = !0, ON.ThinEngine.prototype.createRenderTargetCubeTexture = function(NN, nN) {
      const eN = this._createHardwareRenderTargetWrapper(!1, !0, NN),
        tN = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...nN
        };
      tN.generateStencilBuffer = tN.generateDepthBuffer && tN.generateStencilBuffer, (1 !== tN.type || this._caps.textureFloatLinearFiltering) && (2 !== tN.type || this._caps.textureHalfFloatLinearFiltering) || (tN.samplingMode = 1);
      const ON = this._gl,
        VN = new uN.c(this, 5);
      this._bindTextureDirectly(ON.TEXTURE_CUBE_MAP, VN, !0);
      const HN = this._getSamplingParameters(tN.samplingMode, tN.generateMipMaps);
      1 !== tN.type || this._caps.textureFloat || (tN.type = 0, KN.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), ON.texParameteri(ON.TEXTURE_CUBE_MAP, ON.TEXTURE_MAG_FILTER, HN.mag), ON.texParameteri(ON.TEXTURE_CUBE_MAP, ON.TEXTURE_MIN_FILTER, HN.min), ON.texParameteri(ON.TEXTURE_CUBE_MAP, ON.TEXTURE_WRAP_S, ON.CLAMP_TO_EDGE), ON.texParameteri(ON.TEXTURE_CUBE_MAP, ON.TEXTURE_WRAP_T, ON.CLAMP_TO_EDGE);
      for (let uN = 0; uN < 6; uN++) ON.texImage2D(ON.TEXTURE_CUBE_MAP_POSITIVE_X + uN, 0, this._getRGBABufferInternalSizedFormat(tN.type, tN.format), NN, NN, 0, this._getInternalFormat(tN.format), this._getWebGLTextureType(tN.type), null);
      const FN = ON.createFramebuffer();
      return this._bindUnboundFramebuffer(FN), eN._depthStencilBuffer = this._setupFramebufferDepthAttachments(tN.generateStencilBuffer, tN.generateDepthBuffer, NN, NN), tN.generateMipMaps && ON.generateMipmap(ON.TEXTURE_CUBE_MAP), this._bindTextureDirectly(ON.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), eN._framebuffer = FN, eN._generateDepthBuffer = tN.generateDepthBuffer, eN._generateStencilBuffer = tN.generateStencilBuffer, VN.width = NN, VN.height = NN, VN.isReady = !0, VN.isCube = !0, VN.samples = 1, VN.generateMipMaps = tN.generateMipMaps, VN.samplingMode = tN.samplingMode, VN.type = tN.type, VN.format = tN.format, this._internalTexturesCache.push(VN), eN.setTextures(VN), eN
    });
    var jN = eN(44771),
      TN = eN(44778);
    let hN = !1;
    hN || (hN = !0, ON.ThinEngine.prototype.createPrefilteredCubeTexture = function(NN, nN, tN, ON) {
      let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        HN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        FN = arguments.length > 6 ? arguments[6] : void 0,
        fN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        rN = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        dN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(NN, nN, null, !1, (async NN => {
        if (!NN) return void(VN && VN(null));
        const HN = NN.texture;
        if (rN ? NN.info.sphericalPolynomial && (HN._sphericalPolynomial = NN.info.sphericalPolynomial) : HN._sphericalPolynomial = HN._sphericalPolynomial ?? new jN.i, HN._source = 9, this.getCaps().textureLOD) return void(VN && VN(HN));
        const FN = this._gl,
          fN = NN.width;
        if (!fN) return;
        const {
          DDSTools: dN
        } = await eN.e(672).then((() => eN(58008))), LN = [];
        for (let eN = 0; eN < 3; eN++) {
          const VN = 1 - eN / 2,
            rN = ON,
            BN = Math.log2(fN) * tN + ON,
            jN = rN + (BN - rN) * VN,
            hN = Math.round(Math.min(Math.max(jN, 0), BN)),
            RN = new uN.c(this, 2);
          if (RN.type = HN.type, RN.format = HN.format, RN.width = Math.pow(2, Math.max(Math.log2(fN) - hN, 0)), RN.height = RN.width, RN.isCube = !0, RN._cachedWrapU = 0, RN._cachedWrapV = 0, this._bindTextureDirectly(FN.TEXTURE_CUBE_MAP, RN, !0), RN.samplingMode = 2, FN.texParameteri(FN.TEXTURE_CUBE_MAP, FN.TEXTURE_MAG_FILTER, FN.LINEAR), FN.texParameteri(FN.TEXTURE_CUBE_MAP, FN.TEXTURE_MIN_FILTER, FN.LINEAR), FN.texParameteri(FN.TEXTURE_CUBE_MAP, FN.TEXTURE_WRAP_S, FN.CLAMP_TO_EDGE), FN.texParameteri(FN.TEXTURE_CUBE_MAP, FN.TEXTURE_WRAP_T, FN.CLAMP_TO_EDGE), NN.isDDS) {
            const nN = NN.info,
              eN = NN.data;
            this._unpackFlipY(nN.isCompressed), dN.UploadDDSLevels(this, RN, eN, nN, !0, 6, hN)
          } else KN.c.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(FN.TEXTURE_CUBE_MAP, null);
          const XN = new TN.c(nN);
          XN._isCube = !0, XN._texture = RN, RN.isReady = !0, LN.push(XN)
        }
        HN._lodTextureHigh = LN[2], HN._lodTextureMid = LN[1], HN._lodTextureLow = LN[0], VN && VN(HN)
      }), HN, FN, fN, rN, tN, ON, null, void 0, !1, dN)
    });
    var RN = eN(44697);
    let XN = !1;
    XN || (XN = !0, ON.ThinEngine.prototype.createUniformBuffer = function(NN, nN) {
      const eN = this._gl.createBuffer();
      if (!eN) throw new Error("Unable to create uniform buffer");
      const tN = new RN.b(eN);
      return this.bindUniformBuffer(tN), NN instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, NN, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(NN), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), tN.references = 1, tN
    }, ON.ThinEngine.prototype.createDynamicUniformBuffer = function(NN, nN) {
      const eN = this._gl.createBuffer();
      if (!eN) throw new Error("Unable to create dynamic uniform buffer");
      const tN = new RN.b(eN);
      return this.bindUniformBuffer(tN), NN instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, NN, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(NN), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), tN.references = 1, tN
    }, ON.ThinEngine.prototype.updateUniformBuffer = function(NN, nN, eN, tN) {
      this.bindUniformBuffer(NN), void 0 === eN && (eN = 0), void 0 === tN ? nN instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, eN, nN) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, eN, new Float32Array(nN)) : nN instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, nN.subarray(eN, eN + tN)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(nN).subarray(eN, eN + tN)), this.bindUniformBuffer(null)
    }, ON.ThinEngine.prototype.bindUniformBuffer = function(NN) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, NN ? NN.underlyingResource : null)
    }, ON.ThinEngine.prototype.bindUniformBufferBase = function(NN, nN, eN) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, nN, NN ? NN.underlyingResource : null)
    }, ON.ThinEngine.prototype.bindUniformBlock = function(NN, nN, eN) {
      const tN = NN.program,
        ON = this._gl.getUniformBlockIndex(tN, nN);
      4294967295 !== ON && this._gl.uniformBlockBinding(tN, ON, eN)
    });
    var YN = eN(44648),
      gN = eN(44672);
    let JN = !1;
    JN || (JN = !0, gN.d.prototype.displayLoadingUI = function() {
      if (!(0, YN.i)()) return;
      const NN = this.loadingScreen;
      NN && NN.displayLoadingUI()
    }, gN.d.prototype.hideLoadingUI = function() {
      if (!(0, YN.i)()) return;
      const NN = this._loadingScreen;
      NN && NN.hideLoadingUI()
    }, Object.defineProperty(gN.d.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = gN.d.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(NN) {
        this._loadingScreen = NN
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(gN.d.prototype, "loadingUIText", {
      set: function(NN) {
        this.loadingScreen.loadingUIText = NN
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(gN.d.prototype, "loadingUIBackgroundColor", {
      set: function(NN) {
        this.loadingScreen.loadingUIBackgroundColor = NN
      },
      enumerable: !0,
      configurable: !0
    })), (0, eN(44741).b)();
    let iN = !1;
    iN || (iN = !0, gN.d.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, gN.d.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, gN.d.prototype.setDepthFunction = function(NN) {
      this._depthCullingState.depthFunc = NN
    }, gN.d.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, gN.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, gN.d.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, gN.d.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, gN.d.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, gN.d.prototype.setDepthWrite = function(NN) {
      this._depthCullingState.depthMask = NN
    }, gN.d.prototype.setAlphaConstants = function(NN, nN, eN, tN) {
      this._alphaState.setAlphaBlendConstants(NN, nN, eN, tN)
    }, gN.d.prototype.getAlphaMode = function() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[NN]
    }, gN.d.prototype.getAlphaEquation = function() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[NN]
    });
    let wN = !1;
    wN || (wN = !0, gN.d.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, gN.d.prototype.setStencilBuffer = function(NN) {
      this._stencilState.stencilTest = NN
    }, gN.d.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, gN.d.prototype.setStencilMask = function(NN) {
      this._stencilState.stencilMask = NN
    }, gN.d.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, gN.d.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, gN.d.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, gN.d.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, gN.d.prototype.setStencilFunction = function(NN) {
      this._stencilState.stencilFunc = NN
    }, gN.d.prototype.setStencilBackFunction = function(NN) {
      this._stencilState.stencilBackFunc = NN
    }, gN.d.prototype.setStencilFunctionReference = function(NN) {
      this._stencilState.stencilFuncRef = NN
    }, gN.d.prototype.setStencilFunctionMask = function(NN) {
      this._stencilState.stencilFuncMask = NN
    }, gN.d.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, gN.d.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, gN.d.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, gN.d.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, gN.d.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, gN.d.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, gN.d.prototype.setStencilOperationFail = function(NN) {
      this._stencilState.stencilOpStencilFail = NN
    }, gN.d.prototype.setStencilBackOperationFail = function(NN) {
      this._stencilState.stencilBackOpStencilFail = NN
    }, gN.d.prototype.setStencilOperationDepthFail = function(NN) {
      this._stencilState.stencilOpDepthFail = NN
    }, gN.d.prototype.setStencilBackOperationDepthFail = function(NN) {
      this._stencilState.stencilBackOpDepthFail = NN
    }, gN.d.prototype.setStencilOperationPass = function(NN) {
      this._stencilState.stencilOpStencilDepthPass = NN
    }, gN.d.prototype.setStencilBackOperationPass = function(NN) {
      this._stencilState.stencilBackOpStencilDepthPass = NN
    }, gN.d.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, gN.d.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    eN(44799);
    let ZN = !1;
    ZN || (ZN = !0, gN.d.prototype.createDepthStencilTexture = function(NN, nN, eN) {
      if (nN.isCube) {
        const eN = NN.width || NN;
        return this._createDepthStencilCubeTexture(eN, nN)
      }
      return this._createDepthStencilTexture(NN, nN, eN)
    });
    eN(44801), eN(44848);
    let bN = !1;
    bN || (bN = !0, ON.ThinEngine.prototype.enableScissor = function(NN, nN, eN, tN) {
      const ON = this._gl;
      ON.enable(ON.SCISSOR_TEST), ON.scissor(NN, nN, eN, tN)
    }, ON.ThinEngine.prototype.disableScissor = function() {
      const NN = this._gl;
      NN.disable(NN.SCISSOR_TEST)
    })
  },
  44611: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => gN
    });
    var tN = eN(44616),
      ON = eN(41274),
      VN = eN(44623),
      uN = eN(44681);
    class KN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new HN(NN)
      }
      sampleFrame() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.b.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const nN = NN - this._lastFrameTimeMs;
            this._rollingFrameTime.add(nN)
          }
          this._lastFrameTimeMs = NN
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
        const NN = this._rollingFrameTime.history(0);
        return 0 === NN ? 0 : 1e3 / NN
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
    class HN {
      constructor(NN) {
        this._samples = new Array(NN), this.reset()
      }
      add(NN) {
        let nN;
        if (this.isSaturated()) {
          const NN = this._samples[this._pos];
          nN = NN - this.average, this.average -= nN / (this._sampleCount - 1), this._m2 -= nN * (NN - this.average)
        } else this._sampleCount++;
        nN = NN - this.average, this.average += nN / this._sampleCount, this._m2 += nN * (NN - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = NN, this._pos++, this._pos %= this._samples.length
      }
      history(NN) {
        if (NN >= this._sampleCount || NN >= this._samples.length) return 0;
        const nN = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(nN - NN)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(NN) {
        const nN = this._samples.length;
        return (NN % nN + nN) % nN
      }
    }
    var FN = eN(44697),
      fN = eN(42991),
      rN = eN(44721),
      dN = eN(44672),
      LN = eN(44648);

    function BN(NN) {
      const nN = function(NN) {
        if (!(0, LN.d)() || !document.body) return null;
        const nN = document.createElement("span");
        nN.textContent = "Hg", nN.style.font = NN;
        const eN = document.createElement("div");
        eN.style.display = "inline-block", eN.style.width = "1px", eN.style.height = "0px", eN.style.verticalAlign = "bottom";
        const tN = document.createElement("div");
        let ON, VN;
        tN.style.whiteSpace = "nowrap", tN.appendChild(nN), tN.appendChild(eN), document.body.appendChild(tN);
        try {
          VN = eN.getBoundingClientRect().top - nN.getBoundingClientRect().top, eN.style.verticalAlign = "baseline", ON = eN.getBoundingClientRect().top - nN.getBoundingClientRect().top
        } finally {
          document.body.removeChild(tN)
        }
        const uN = {
          ascent: ON,
          height: VN,
          descent: VN - ON
        };
        return jN(uN) ? uN : null
      }(NN);
      if (nN) return nN;
      const eN = function(NN) {
        let nN = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? nN = new OffscreenCanvas(64, 64) : (0, LN.d)() && "function" === typeof document.createElement && (nN = document.createElement("canvas"), nN.width = 64, nN.height = 64);
          const eN = nN?.getContext("2d");
          if (!eN) return null;
          eN.font = NN;
          const tN = eN.measureText("Hg"),
            ON = Number(tN.actualBoundingBoxAscent ?? tN.fontBoundingBoxAscent),
            VN = Number(tN.actualBoundingBoxDescent ?? tN.fontBoundingBoxDescent),
            uN = {
              ascent: ON,
              height: ON + VN,
              descent: VN
            };
          return jN(uN) ? uN : null
        } catch {
          return null
        } finally {
          const NN = nN;
          "function" === typeof NN?.dispose && NN.dispose()
        }
      }(NN);
      return eN || function(NN) {
        const nN = Math.max(1, function(NN) {
            const nN = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(NN || ""));
            return nN ? Number(nN[1]) : 16
          }(NN)),
          eN = .8 * nN,
          tN = .2 * nN;
        return {
          ascent: eN,
          height: eN + tN,
          descent: tN
        }
      }(NN)
    }

    function jN(NN) {
      return Number.isFinite(NN.ascent) && Number.isFinite(NN.height) && Number.isFinite(NN.descent) && NN.height > 0
    }

    function TN(NN) {
      if (NN.requestPointerLock) {
        const nN = NN.requestPointerLock();
        nN instanceof Promise ? nN.then((() => {
          NN.focus()
        })).catch((() => {})) : NN.focus()
      }
    }
    var hN = eN(44732),
      RN = eN(44668),
      XN = eN(44741),
      YN = eN(44745);
    class gN extends VN.ThinEngine {
      static get NpmPackage() {
        return dN.d.NpmPackage
      }
      static get Version() {
        return dN.d.Version
      }
      static get Instances() {
        return ON.e.Instances
      }
      static get LastCreatedEngine() {
        return ON.e.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return ON.e.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(NN) {
        return dN.d.DefaultLoadingScreenFactory(NN)
      }
      get _supportsHardwareTextureRescaling() {
        return !!gN._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, XN.b)(), (0, YN.b)(), super(NN, nN, eN, tN), this._performanceMonitor = new KN, this._drawCalls = new hN.e, NN && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(NN) {
        super._sharedInit(NN),
          function(NN, nN, eN) {
            NN._onCanvasFocus = () => {
              NN.onCanvasFocusObservable.notifyObservers(NN)
            }, NN._onCanvasBlur = () => {
              NN.onCanvasBlurObservable.notifyObservers(NN)
            }, NN._onCanvasContextMenu = nN => {
              NN.disableContextMenu && nN.preventDefault()
            }, nN.addEventListener("focus", NN._onCanvasFocus), nN.addEventListener("blur", NN._onCanvasBlur), nN.addEventListener("contextmenu", NN._onCanvasContextMenu), NN._onBlur = () => {
              NN.disablePerformanceMonitorInBackground && NN.performanceMonitor.disable(), NN._windowIsBackground = !0
            }, NN._onFocus = () => {
              NN.disablePerformanceMonitorInBackground && NN.performanceMonitor.enable(), NN._windowIsBackground = !1
            }, NN._onCanvasPointerOut = eN => {
              document.elementFromPoint(eN.clientX, eN.clientY) !== nN && NN.onCanvasPointerOutObservable.notifyObservers(eN)
            };
            const tN = NN.getHostWindow();
            tN && "function" === typeof tN.addEventListener && (tN.addEventListener("blur", NN._onBlur), tN.addEventListener("focus", NN._onFocus)), nN.addEventListener("pointerout", NN._onCanvasPointerOut), eN.doNotHandleTouchAction || function(NN) {
              NN && NN.setAttribute && (NN.setAttribute("touch-action", "none"), NN.style.touchAction = "none", NN.style.webkitTapHighlightColor = "transparent")
            }(nN), !dN.d.audioEngine && eN.audioEngine && dN.d.AudioEngineFactory && (dN.d.audioEngine = dN.d.AudioEngineFactory(NN.getRenderingCanvas(), NN.getAudioContext(), NN.getAudioDestination())), (0, LN.d)() && (NN._onFullscreenChange = () => {
              NN.isFullscreen = !!document.fullscreenElement, NN.isFullscreen && NN._pointerLockRequested && nN && TN(nN)
            }, document.addEventListener("fullscreenchange", NN._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", NN._onFullscreenChange, !1), NN._onPointerLockChange = () => {
              NN.isPointerLock = document.pointerLockElement === nN
            }, document.addEventListener("pointerlockchange", NN._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", NN._onPointerLockChange, !1)), NN.enableOfflineSupport = void 0 !== dN.d.OfflineProviderFactory, NN._deterministicLockstep = !!eN.deterministicLockstep, NN._lockstepMaxSteps = eN.lockstepMaxSteps || 0, NN._timeStep = eN.timeStep || 1 / 60
          }(this, NN, this._creationOptions)
      }
      resizeImageBitmap(NN, nN, eN) {
        return function(NN, nN, eN, tN) {
          const ON = NN.createCanvas(eN, tN).getContext("2d");
          if (!ON) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return ON.drawImage(nN, 0, 0), ON.getImageData(0, 0, eN, tN).data
        }(this, NN, nN, eN)
      }
      async _createImageBitmapFromSource(NN, nN) {
        return await async function(NN, nN, eN) {
          return await new Promise(((tN, ON) => {
            const VN = new Image;
            VN.onload = () => {
              VN.decode().then((() => {
                NN.createImageBitmap(VN, eN).then((NN => {
                  tN(NN)
                }))
              }))
            }, VN.onerror = () => {
              ON(`Error loading image ${VN.src}`)
            }, VN.src = nN
          }))
        }(this, NN, nN)
      }
      switchFullscreen(NN) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(NN)
      }
      enterFullscreen(NN) {
        this.isFullscreen || (this._pointerLockRequested = NN, this._renderingCanvas && function(NN) {
          const nN = NN.requestFullscreen || NN.webkitRequestFullscreen;
          nN && nN.call(NN)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const NN = document;
          document.exitFullscreen ? document.exitFullscreen() : NN.webkitCancelFullScreen && NN.webkitCancelFullScreen()
        }()
      }
      setDitheringState(NN) {
        NN ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(NN) {
        NN ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(NN, nN, eN, tN) {
        const ON = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(NN, nN, eN, tN), ON
      }
      scissorClear(NN, nN, eN, tN, ON) {
        this.enableScissor(NN, nN, eN, tN), this.clear(ON, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(NN) {
        const nN = this._gl.getAttachedShaders(NN);
        return nN ? this._gl.getShaderSource(nN[0]) : null
      }
      getFragmentShaderSource(NN) {
        const nN = this._gl.getAttachedShaders(NN);
        return nN ? this._gl.getShaderSource(nN[1]) : null
      }
      set framebufferDimensionsObject(NN) {
        this._framebufferDimensionsObject = NN, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const NN of this.scenes) NN.resetCachedMaterial(), NN._rebuildGeometries();
        for (const NN of this._virtualScenes) NN.resetCachedMaterial(), NN._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(NN) {
        return BN(NN)
      }
      enterPointerlock() {
        this._renderingCanvas && TN(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      QG() {
        this._measureFps(), super.QG()
      }
      _deletePipelineContext(NN) {
        const nN = NN;
        nN && nN.program && nN.transformFeedback && (this.deleteTransformFeedback(nN.transformFeedback), nN.transformFeedback = null), super._deletePipelineContext(NN)
      }
      createShaderProgram(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        ON = ON || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const uN = super.createShaderProgram(NN, nN, eN, tN, ON, VN);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), uN
      }
      _createShaderProgram(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const VN = tN.createProgram();
        if (NN.program = VN, !VN) throw new Error("Unable to create program");
        if (tN.attachShader(VN, nN), tN.attachShader(VN, eN), this.Zj > 1 && ON) {
          const nN = this.createTransformFeedback();
          this.bindTransformFeedback(nN), this.setTranformFeedbackVaryings(VN, ON), NN.transformFeedback = nN
        }
        return tN.linkProgram(VN), this.Zj > 1 && ON && this.bindTransformFeedback(null), NN.context = tN, NN.vertexShader = nN, NN.fragmentShader = eN, NN.isParallelCompiled || this._finalizePipelineContext(NN), VN
      }
      _releaseTexture(NN) {
        super._releaseTexture(NN)
      }
      _releaseRenderTargetWrapper(NN) {
        super._releaseRenderTargetWrapper(NN);
        for (const nN of this.scenes) {
          for (const eN of nN.postProcesses) eN._outputTexture === NN && (eN._outputTexture = null);
          for (const eN of nN.cameras)
            for (const nN of eN._postProcesses) nN && nN._outputTexture === NN && (nN._outputTexture = null)
        }
      }
      _rescaleTexture(NN, nN, eN, tN, ON) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const VN = this.createRenderTargetTexture({
          width: nN.width,
          height: nN.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && gN._RescalePostProcessFactory && (this._rescalePostProcess = gN._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const uN = () => {
              this._rescalePostProcess.onApply = function(nN) {
                nN._bindTexture("textureSampler", NN)
              };
              let uN = eN;
              uN || (uN = this.scenes[this.scenes.length - 1]), uN.postProcessManager.directRender([this._rescalePostProcess], VN, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, nN, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, tN, 0, 0, nN.width, nN.height, 0), this.unBindFramebuffer(VN), VN.dispose(), ON && ON()
            },
            KN = this._rescalePostProcess.getEffect();
          KN ? KN.executeWhenCompiled(uN) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((NN => {
            NN.executeWhenCompiled(uN)
          }))
        }
      }
      wrapWebGLTexture(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const uN = new rN.b(NN, this._gl),
          KN = new tN.c(this, 15, !0);
        return KN._hardwareTexture = uN, KN.baseWidth = ON, KN.baseHeight = VN, KN.width = ON, KN.height = VN, KN.isReady = !0, KN.useMipMaps = nN, this.updateTextureSamplingMode(eN, KN), KN
      }
      updateWrappedWebGLTexture(NN, nN) {
        if (15 !== NN.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const tN of this._renderTargetWrapperCache)
          if (tN.textures?.includes(NN)) {
            if (tN.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (tN._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } NN._hardwareTexture = new rN.b(nN, this._gl), NN.isReady = !0, NN._cachedCoordinatesMode = null, NN._cachedWrapU = null, NN._cachedWrapV = null, NN._cachedWrapR = null, NN._cachedAnisotropicFilteringLevel = null;
        for (const tN in this._boundTexturesCache) this._boundTexturesCache[tN] === NN && (this._boundTexturesCache[tN] = null);
        this.updateTextureSamplingMode(NN.samplingMode, NN);
        const eN = this._gl;
        for (const tN of this._renderTargetWrapperCache) {
          if (tN.texture !== NN) continue;
          const ON = tN,
            VN = tN.samples,
            uN = VN > 1;
          ON._framebuffer && eN.deleteFramebuffer(ON._framebuffer), !uN && ON._depthStencilBuffer && (eN.deleteRenderbuffer(ON._depthStencilBuffer), ON._depthStencilBuffer = null);
          const KN = this._currentFramebuffer,
            HN = eN.createFramebuffer();
          this._bindUnboundFramebuffer(HN), eN.framebufferTexture2D(eN.FRAMEBUFFER, eN.COLOR_ATTACHMENT0, eN.TEXTURE_2D, nN, 0), uN || (ON._depthStencilBuffer = this._setupFramebufferDepthAttachments(tN._generateStencilBuffer, tN._generateDepthBuffer, tN.width, tN.height)), this._bindUnboundFramebuffer(KN), ON._framebuffer = HN, uN && (tN._samples = 1, this.updateRenderTargetTextureSampleCount(ON, VN))
        }
      }
      _uploadImageToTexture(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ON = this._gl,
          VN = this._getWebGLTextureType(NN.type),
          uN = this._getInternalFormat(NN.format),
          KN = this._getRGBABufferInternalSizedFormat(NN.type, uN),
          HN = NN.isCube ? ON.TEXTURE_CUBE_MAP : ON.TEXTURE_2D;
        this._bindTextureDirectly(HN, NN, !0), this._unpackFlipY(NN.invertY);
        let FN = ON.TEXTURE_2D;
        NN.isCube && (FN = ON.TEXTURE_CUBE_MAP_POSITIVE_X + eN), ON.texImage2D(FN, tN, KN, uN, VN, nN), this._bindTextureDirectly(HN, null, !0)
      }
      updateTextureComparisonFunction(NN, nN) {
        if (1 === this.Zj) return void fN.c.Error("WebGL 1 does not support texture comparison.");
        const eN = this._gl;
        NN.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, NN, !0), 0 === nN ? (eN.texParameteri(eN.TEXTURE_CUBE_MAP, eN.TEXTURE_COMPARE_FUNC, 515), eN.texParameteri(eN.TEXTURE_CUBE_MAP, eN.TEXTURE_COMPARE_MODE, eN.NONE)) : (eN.texParameteri(eN.TEXTURE_CUBE_MAP, eN.TEXTURE_COMPARE_FUNC, nN), eN.texParameteri(eN.TEXTURE_CUBE_MAP, eN.TEXTURE_COMPARE_MODE, eN.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, NN, !0), 0 === nN ? (eN.texParameteri(eN.TEXTURE_2D, eN.TEXTURE_COMPARE_FUNC, 515), eN.texParameteri(eN.TEXTURE_2D, eN.TEXTURE_COMPARE_MODE, eN.NONE)) : (eN.texParameteri(eN.TEXTURE_2D, eN.TEXTURE_COMPARE_FUNC, nN), eN.texParameteri(eN.TEXTURE_2D, eN.TEXTURE_COMPARE_MODE, eN.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), NN._comparisonFunction = nN
      }
      createInstancesBuffer(NN) {
        const nN = this._gl.createBuffer();
        if (!nN) throw new Error("Unable to create instance buffer");
        const eN = new FN.b(nN);
        return eN.capacity = NN, this.bindArrayBuffer(eN), this._gl.bufferData(this._gl.ARRAY_BUFFER, NN, this._gl.DYNAMIC_DRAW), eN.references = 1, eN
      }
      deleteInstancesBuffer(NN) {
        this._gl.deleteBuffer(NN)
      }
      async _clientWaitAsync(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const tN = this._gl;
        return await new Promise(((ON, VN) => {
          (0, RN.f)((() => {
            const eN = tN.clientWaitSync(NN, nN, 0);
            if (eN == tN.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return eN != tN.TIMEOUT_EXPIRED
          }), ON, VN, eN)
        }))
      }
      _readPixelsAsync(NN, nN, eN, tN, ON, VN, uN) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const KN = this._gl,
          HN = KN.createBuffer();
        KN.bindBuffer(KN.PIXEL_PACK_BUFFER, HN), KN.bufferData(KN.PIXEL_PACK_BUFFER, uN.byteLength, KN.STREAM_READ), KN.readPixels(NN, nN, eN, tN, ON, VN, 0), KN.bindBuffer(KN.PIXEL_PACK_BUFFER, null);
        const FN = KN.fenceSync(KN.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return FN ? (KN.flush(), this._clientWaitAsync(FN, 0, 10).then((() => (KN.deleteSync(FN), KN.bindBuffer(KN.PIXEL_PACK_BUFFER, HN), KN.getBufferSubData(KN.PIXEL_PACK_BUFFER, 0, uN), KN.bindBuffer(KN.PIXEL_PACK_BUFFER, null), KN.deleteBuffer(HN), uN)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(NN, nN) {
            1 === ON.e.Instances.length && dN.d.audioEngine && (dN.d.audioEngine.dispose(), dN.d.audioEngine = null);
            const eN = NN.getHostWindow();
            eN && "function" === typeof eN.removeEventListener && (eN.removeEventListener("blur", NN._onBlur), eN.removeEventListener("focus", NN._onFocus)), nN && (nN.removeEventListener("focus", NN._onCanvasFocus), nN.removeEventListener("blur", NN._onCanvasBlur), nN.removeEventListener("pointerout", NN._onCanvasPointerOut), nN.removeEventListener("contextmenu", NN._onCanvasContextMenu)), (0, LN.d)() && (document.removeEventListener("fullscreenchange", NN._onFullscreenChange), document.removeEventListener("mozfullscreenchange", NN._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", NN._onFullscreenChange), document.removeEventListener("msfullscreenchange", NN._onFullscreenChange), document.removeEventListener("pointerlockchange", NN._onPointerLockChange), document.removeEventListener("mspointerlockchange", NN._onPointerLockChange), document.removeEventListener("mozpointerlockchange", NN._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", NN._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    gN.ALPHA_DISABLE = 0, gN.ALPHA_ADD = 1, gN.ALPHA_COMBINE = 2, gN.ALPHA_SUBTRACT = 3, gN.ALPHA_MULTIPLY = 4, gN.ALPHA_MAXIMIZED = 5, gN.ALPHA_ONEONE = 6, gN.ALPHA_PREMULTIPLIED = 7, gN.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, gN.ALPHA_INTERPOLATE = 9, gN.ALPHA_SCREENMODE = 10, gN.DELAYLOADSTATE_NONE = 0, gN.DELAYLOADSTATE_LOADED = 1, gN.DELAYLOADSTATE_LOADING = 2, gN.DELAYLOADSTATE_NOTLOADED = 4, gN.NEVER = 512, gN.ALWAYS = 519, gN.LESS = 513, gN.EQUAL = 514, gN.LEQUAL = 515, gN.GREATER = 516, gN.GEQUAL = 518, gN.NOTEQUAL = 517, gN.KEEP = 7680, gN.REPLACE = 7681, gN.INCR = 7682, gN.DECR = 7683, gN.INVERT = 5386, gN.INCR_WRAP = 34055, gN.DECR_WRAP = 34056, gN.TEXTURE_CLAMP_ADDRESSMODE = 0, gN.TEXTURE_WRAP_ADDRESSMODE = 1, gN.TEXTURE_MIRROR_ADDRESSMODE = 2, gN.TEXTUREFORMAT_ALPHA = 0, gN.TEXTUREFORMAT_LUMINANCE = 1, gN.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, gN.TEXTUREFORMAT_RGB = 4, gN.TEXTUREFORMAT_RGBA = 5, gN.TEXTUREFORMAT_RED = 6, gN.TEXTUREFORMAT_R = 6, gN.TEXTUREFORMAT_R16_UNORM = 33322, gN.TEXTUREFORMAT_RG16_UNORM = 33324, gN.TEXTUREFORMAT_RGB16_UNORM = 32852, gN.TEXTUREFORMAT_RGBA16_UNORM = 32859, gN.TEXTUREFORMAT_R16_SNORM = 36760, gN.TEXTUREFORMAT_RG16_SNORM = 36761, gN.TEXTUREFORMAT_RGB16_SNORM = 36762, gN.TEXTUREFORMAT_RGBA16_SNORM = 36763, gN.TEXTUREFORMAT_RG = 7, gN.TEXTUREFORMAT_RED_INTEGER = 8, gN.TEXTUREFORMAT_R_INTEGER = 8, gN.TEXTUREFORMAT_RG_INTEGER = 9, gN.TEXTUREFORMAT_RGB_INTEGER = 10, gN.TEXTUREFORMAT_RGBA_INTEGER = 11, gN.TEXTURETYPE_UNSIGNED_BYTE = 0, gN.TEXTURETYPE_UNSIGNED_INT = 0, gN.TEXTURETYPE_FLOAT = 1, gN.TEXTURETYPE_HALF_FLOAT = 2, gN.TEXTURETYPE_BYTE = 3, gN.TEXTURETYPE_SHORT = 4, gN.TEXTURETYPE_UNSIGNED_SHORT = 5, gN.TEXTURETYPE_INT = 6, gN.TEXTURETYPE_UNSIGNED_INTEGER = 7, gN.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, gN.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, gN.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, gN.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, gN.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, gN.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, gN.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, gN.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, gN.TEXTURE_NEAREST_SAMPLINGMODE = 1, gN.TEXTURE_BILINEAR_SAMPLINGMODE = 2, gN.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, gN.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, gN.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, gN.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, gN.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, gN.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, gN.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, gN.TEXTURE_NEAREST_LINEAR = 7, gN.TEXTURE_NEAREST_NEAREST = 1, gN.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, gN.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, gN.TEXTURE_LINEAR_LINEAR = 2, gN.TEXTURE_LINEAR_NEAREST = 12, gN.TEXTURE_EXPLICIT_MODE = 0, gN.TEXTURE_SPHERICAL_MODE = 1, gN.TEXTURE_PLANAR_MODE = 2, gN.TEXTURE_CUBIC_MODE = 3, gN.TEXTURE_PROJECTION_MODE = 4, gN.TEXTURE_SKYBOX_MODE = 5, gN.TEXTURE_INVCUBIC_MODE = 6, gN.TEXTURE_EQUIRECTANGULAR_MODE = 7, gN.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, gN.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, gN.SCALEMODE_FLOOR = 1, gN.SCALEMODE_NEAREST = 2, gN.SCALEMODE_CEILING = 3
  },
  44765: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    var tN = eN(44724);
    class ON {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(NN) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = NN, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, NN && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, tN.b)(NN.format))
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
      getBaseArrayLayer(NN) {
        if (!this._textures) return -1;
        const nN = this._textures[NN],
          eN = this._layerIndices?.[NN] ?? 0,
          tN = this._faceIndices?.[NN] ?? 0;
        return nN.isCube ? 6 * eN + tN : nN.is3D ? 0 : eN
      }
      get samples() {
        return this._samples
      }
      setSamples(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === NN && !eN) return NN;
        const tN = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, NN, nN) : this._engine.updateRenderTargetTextureSampleCount(this, NN);
        return this._samples = NN, tN
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(NN, nN, eN, tN, ON) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = NN, this._isCube = nN, this._size = eN, this._engine = tN, this._depthStencilTexture = null, this.label = ON
      }
      setTextures(NN) {
        Array.isArray(NN) ? this._textures = NN : this._textures = NN ? [NN] : null
      }
      setTexture(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[nN] !== NN && (this._textures[nN] && eN && this._textures[nN].dispose(), this._textures[nN] = NN)
      }
      setLayerAndFaceIndices(NN, nN) {
        this._layerIndices = NN, this._faceIndices = nN
      }
      setLayerAndFaceIndex() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== nN && nN >= 0 && (this._layerIndices[NN] = nN), void 0 !== eN && eN >= 0 && (this._faceIndices[NN] = eN)
      }
      createDepthStencilTexture() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          VN = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = eN, this._depthStencilTextureLabel = VN, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: nN,
          comparisonFunction: NN,
          generateStencil: eN,
          isCube: this._isCube,
          samples: tN,
          depthTextureFormat: ON,
          label: VN
        }, this), this._depthStencilTexture
      }
      _shareDepth(NN) {
        this.shareDepth(NN)
      }
      shareDepth(NN) {
        this._depthStencilTexture && (NN._depthStencilTexture && NN._depthStencilTexture.dispose(), NN._depthStencilTexture = this._depthStencilTexture, NN._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(NN) {
        this.texture && this.texture._swapAndDie(NN), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let NN = null;
        if (this._isMulti) {
          const nN = this.textures;
          if (nN && nN.length > 0) {
            let eN = !1,
              tN = nN.length,
              ON = -1;
            const VN = nN[nN.length - 1]._source;
            14 !== VN && 12 !== VN || (eN = !0, ON = nN[nN.length - 1].format, tN--);
            const uN = [],
              KN = [],
              HN = [],
              FN = [],
              fN = [],
              rN = [],
              dN = [],
              LN = {};
            for (let NN = 0; NN < tN; ++NN) {
              const eN = nN[NN];
              uN.push(eN.samplingMode), KN.push(eN.type), HN.push(eN.format);
              void 0 !== LN[eN.uniqueId] ? (FN.push(-1), dN.push(0)) : (LN[eN.uniqueId] = NN, eN.is2DArray ? (FN.push(35866), dN.push(eN.depth)) : eN.isCube ? (FN.push(34067), dN.push(0)) : eN.is3D ? (FN.push(32879), dN.push(eN.depth)) : (FN.push(3553), dN.push(0))), this._faceIndices && fN.push(this._faceIndices[NN] ?? 0), this._layerIndices && rN.push(this._layerIndices[NN] ?? 0)
            }
            const BN = {
                samplingModes: uN,
                generateMipMaps: nN[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: eN,
                depthTextureFormat: ON,
                types: KN,
                formats: HN,
                TfN: tN,
                targetTypes: FN,
                faceIndex: fN,
                layerIndex: rN,
                layerCounts: dN,
                label: this.label
              },
              jN = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            NN = this._engine.createMultipleRenderTarget(jN, BN);
            for (let TN = 0; TN < tN; ++TN) {
              if (-1 !== FN[TN]) continue;
              const eN = LN[nN[TN].uniqueId];
              NN.setTexture(NN.textures[eN], TN)
            }
          }
        } else {
          const nN = {};
          if (nN.generateDepthBuffer = this._generateDepthBuffer, nN.generateMipMaps = this.texture?.generateMipMaps ?? !1, nN.generateStencilBuffer = this._generateStencilBuffer, nN.samplingMode = this.texture?.samplingMode, nN.type = this.texture?.type, nN.format = this.texture?.format, nN.noColorAttachment = !this._textures, nN.label = this.label, this.isCube) NN = this._engine.createRenderTargetCubeTexture(this.width, nN);
          else {
            const eN = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            NN = this._engine.createRenderTargetTexture(eN, nN)
          }
          NN.texture && (NN.texture.isReady = !0)
        }
        return NN
      }
      _swapRenderTargetWrapper(NN) {
        if (this._textures && NN._textures)
          for (let nN = 0; nN < this._textures.length; ++nN) this._textures[nN]._swapAndDie(NN._textures[nN], !1), NN._textures[nN].isReady = !0;
        this._depthStencilTexture && NN._depthStencilTexture && (this._depthStencilTexture._swapAndDie(NN._depthStencilTexture), NN._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const NN = this._cloneRenderTargetWrapper();
        if (NN) {
          if (this._depthStencilTexture) {
            const nN = this._depthStencilTexture.samplingMode,
              eN = this._depthStencilTexture.format,
              tN = 2 === nN || 3 === nN || 11 === nN;
            NN.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, tN, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, eN, this._depthStencilTextureLabel)
          }
          this.samples > 1 && NN.setSamples(this.samples), NN._swapRenderTargetWrapper(this), NN.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let NN = 0; NN < this._textures.length; ++NN) this._textures[NN].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  45193: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      static get ForceFullSceneLoadingForIncremental() {
        return tN._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(NN) {
        tN._ForceFullSceneLoadingForIncremental = NN
      }
      static get ShowLoadingScreen() {
        return tN._ShowLoadingScreen
      }
      static set ShowLoadingScreen(NN) {
        tN._ShowLoadingScreen = NN
      }
      static get loggingLevel() {
        return tN._LoggingLevel
      }
      static set loggingLevel(NN) {
        tN._LoggingLevel = NN
      }
      static get CleanBoneMatrixWeights() {
        return tN._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(NN) {
        tN._CleanBoneMatrixWeights = NN
      }
    }
    tN._ForceFullSceneLoadingForIncremental = !1, tN._ShowLoadingScreen = !0, tN._CleanBoneMatrixWeights = !1, tN._LoggingLevel = 0
  },
  44857: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(42991);
    const ON = new Map;

    function VN(NN, nN) {
      (function(NN) {
        return ON.delete(NN)
      })(NN) && tN.c.Warn(`Extension with the name '${NN}' already exists`), ON.set(NN, nN)
    }

    function uN(NN, nN) {
      "image/ktx" !== nN && "image/ktx2" !== nN || (NN = ".ktx"), ON.has(NN) || (NN.endsWith(".ies") && VN(".ies", (async () => await eN.e(675).then((() => eN(58016))).then((NN => new NN._IESTextureLoader)))), NN.endsWith(".dds") && VN(".dds", (async () => await eN.e(673).then((() => eN(58022))).then((NN => new NN._DDSTextureLoader)))), NN.endsWith(".basis") && VN(".basis", (async () => await eN.e(676).then((() => eN(58025))).then((NN => new NN._BasisTextureLoader)))), NN.endsWith(".env") && VN(".env", (async () => await Promise.all([eN.e(677), eN.e(674)]).then((() => eN(58029))).then((NN => new NN._ENVTextureLoader)))), NN.endsWith(".hdr") && VN(".hdr", (async () => await eN.e(678).then((() => eN(58073))).then((NN => new NN._HDRTextureLoader)))), (NN.endsWith(".ktx") || NN.endsWith(".ktx2")) && (VN(".ktx", (async () => await eN.e(679).then((() => eN(58075))).then((NN => new NN._KTXTextureLoader)))), VN(".ktx2", (async () => await eN.e(679).then((() => eN(58075))).then((NN => new NN._KTXTextureLoader))))), NN.endsWith(".tga") && VN(".tga", (async () => await eN.e(680).then((() => eN(58082))).then((NN => new NN._TGATextureLoader)))), NN.endsWith(".exr") && VN(".exr", (async () => await eN.e(681).then((() => eN(58089))).then((NN => new NN._ExrTextureLoader)))));
      const tN = ON.get(NN);
      return tN ? Promise.resolve(tN(nN)) : null
    }
  },
  45210: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      c: () => FN
    });
    var tN = eN(45063),
      ON = eN(44797),
      VN = eN(41304);
    class uN extends tN.c {
      get BtN() {
        return this._subMaterials
      }
      set BtN(NN) {
        this._subMaterials = NN, this._hookArray(NN)
      }
      getChildren() {
        return this.BtN
      }
      constructor(NN, nN) {
        super(NN, nN, !0), this._waitingSubMaterialsUniqueIds = [], this.UW().addMultiMaterial(this), this.BtN = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(NN) {
        var nN = this;
        const eN = NN.push;
        NN.push = function() {
          for (var tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
          const uN = eN.apply(NN, ON);
          return nN._markAllSubMeshesAsTexturesDirty(), uN
        };
        const tN = NN.splice;
        NN.splice = (nN, eN) => {
          const ON = tN.call(NN, nN, eN ?? NN.length);
          return this._markAllSubMeshesAsTexturesDirty(), ON
        }
      }
      getSubMaterial(NN) {
        return NN < 0 || NN >= this.BtN.length ? this.UW().defaultMaterial : this.BtN[NN]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.BtN.map((NN => NN ? NN.getActiveTextures() : [])))
      }
      hasTexture(NN) {
        if (super.hasTexture(NN)) return !0;
        for (let nN = 0; nN < this.BtN.length; nN++)
          if (this.BtN[nN]?.hasTexture(NN)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(NN, nN, eN) {
        for (let tN = 0; tN < this.BtN.length; tN++) {
          const ON = this.BtN[tN];
          if (ON) {
            if (ON._storeEffectOnSubMeshes) {
              if (!ON.isReadyForSubMesh(NN, nN, eN)) return !1;
              continue
            }
            if (!ON.isReady(NN)) return !1
          }
        }
        return !0
      }
      clone(NN, nN) {
        const eN = new uN(NN, this.UW());
        for (let tN = 0; tN < this.BtN.length; tN++) {
          let ON;
          const VN = this.BtN[tN];
          ON = nN && VN ? VN.clone(NN + "-" + VN.name) : this.BtN[tN], eN.BtN.push(ON)
        }
        return eN
      }
      serialize() {
        const NN = {};
        NN.name = this.name, NN.id = this.id, NN.uniqueId = this.uniqueId, ON.c && (NN.tags = ON.c.GetTags(this)), NN.materialsUniqueIds = [], NN.materials = [];
        for (let nN = 0; nN < this.BtN.length; nN++) {
          const eN = this.BtN[nN];
          eN ? (NN.materialsUniqueIds.push(eN.uniqueId), NN.materials.push(eN.id)) : (NN.materialsUniqueIds.push(null), NN.materials.push(null))
        }
        return NN
      }
      dispose(NN, nN, eN) {
        const tN = this.UW();
        if (!tN) return;
        if (eN)
          for (let VN = 0; VN < this.BtN.length; VN++) {
            const eN = this.BtN[VN];
            eN && eN.dispose(NN, nN)
          }
        const ON = tN.multiMaterials.indexOf(this);
        ON >= 0 && tN.multiMaterials.splice(ON, 1), super.dispose(NN, nN)
      }
    }
    let KN = !1;

    function HN(NN, nN) {
      const eN = new uN(NN.name, nN);
      if (eN.id = NN.id, eN._loadedUniqueId = NN.uniqueId, ON.c && ON.c.AddTagsTo(eN, NN.tags), NN.materialsUniqueIds) eN._waitingSubMaterialsUniqueIds = NN.materialsUniqueIds;
      else
        for (const tN of NN.materials) eN.BtN.push(nN.getLastMaterialById(tN));
      return eN
    }

    function FN() {
      KN || (KN = !0, uN.ParseMultiMaterial = HN, (0, VN.e)("BABYLON.MultiMaterial", uN))
    }
  },
  45e3: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN, ON, VN = eN(41256);
    ! function(NN) {
      NN[NN.LOCAL = 0] = "LOCAL", NN[NN.WORLD = 1] = "WORLD", NN[NN.BONE = 2] = "BONE"
    }(tN || (tN = {}));
    class uN {}
    uN.X = new VN.q(1, 0, 0), uN.Y = new VN.q(0, 1, 0), uN.Z = new VN.q(0, 0, 1),
      function(NN) {
        NN[NN.X = 0] = "X", NN[NN.Y = 1] = "Y", NN[NN.Z = 2] = "Z"
      }(ON || (ON = {}))
  },
  44771: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      i: () => FN
    });
    var tN = eN(41256);
    const ON = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      VN = [() => 1, NN => NN.y, NN => NN.z, NN => NN.x, NN => NN.x * NN.y, NN => NN.y * NN.z, NN => 3 * NN.z * NN.z - 1, NN => NN.x * NN.z, NN => NN.x * NN.x - NN.y * NN.y],
      uN = (NN, nN) => ON[NN] * VN[NN](nN),
      KN = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class HN {
      constructor() {
        this.preScaled = !1, this.l00 = tN.q.Zero(), this.l1_1 = tN.q.Zero(), this.l10 = tN.q.Zero(), this.l11 = tN.q.Zero(), this.l2_2 = tN.q.Zero(), this.l2_1 = tN.q.Zero(), this.l20 = tN.q.Zero(), this.l21 = tN.q.Zero(), this.l22 = tN.q.Zero()
      }
      addLight(NN, nN, eN) {
        tN.m.AB[0].set(nN.r, nN.g, nN.b);
        const ON = tN.m.AB[0],
          VN = tN.m.AB[1];
        ON.scaleToRef(eN, VN), VN.scaleToRef(uN(0, NN), tN.m.AB[2]), this.l00.addInPlace(tN.m.AB[2]), VN.scaleToRef(uN(1, NN), tN.m.AB[2]), this.l1_1.addInPlace(tN.m.AB[2]), VN.scaleToRef(uN(2, NN), tN.m.AB[2]), this.l10.addInPlace(tN.m.AB[2]), VN.scaleToRef(uN(3, NN), tN.m.AB[2]), this.l11.addInPlace(tN.m.AB[2]), VN.scaleToRef(uN(4, NN), tN.m.AB[2]), this.l2_2.addInPlace(tN.m.AB[2]), VN.scaleToRef(uN(5, NN), tN.m.AB[2]), this.l2_1.addInPlace(tN.m.AB[2]), VN.scaleToRef(uN(6, NN), tN.m.AB[2]), this.l20.addInPlace(tN.m.AB[2]), VN.scaleToRef(uN(7, NN), tN.m.AB[2]), this.l21.addInPlace(tN.m.AB[2]), VN.scaleToRef(uN(8, NN), tN.m.AB[2]), this.l22.addInPlace(tN.m.AB[2])
      }
      scaleInPlace(NN) {
        this.l00.scaleInPlace(NN), this.l1_1.scaleInPlace(NN), this.l10.scaleInPlace(NN), this.l11.scaleInPlace(NN), this.l2_2.scaleInPlace(NN), this.l2_1.scaleInPlace(NN), this.l20.scaleInPlace(NN), this.l21.scaleInPlace(NN), this.l22.scaleInPlace(NN)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(KN[0]), this.l1_1.scaleInPlace(KN[1]), this.l10.scaleInPlace(KN[2]), this.l11.scaleInPlace(KN[3]), this.l2_2.scaleInPlace(KN[4]), this.l2_1.scaleInPlace(KN[5]), this.l20.scaleInPlace(KN[6]), this.l21.scaleInPlace(KN[7]), this.l22.scaleInPlace(KN[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(ON[0]), this.l1_1.scaleInPlace(ON[1]), this.l10.scaleInPlace(ON[2]), this.l11.scaleInPlace(ON[3]), this.l2_2.scaleInPlace(ON[4]), this.l2_1.scaleInPlace(ON[5]), this.l20.scaleInPlace(ON[6]), this.l21.scaleInPlace(ON[7]), this.l22.scaleInPlace(ON[8])
      }
      updateFromArray(NN) {
        return tN.q.FromArrayToRef(NN[0], 0, this.l00), tN.q.FromArrayToRef(NN[1], 0, this.l1_1), tN.q.FromArrayToRef(NN[2], 0, this.l10), tN.q.FromArrayToRef(NN[3], 0, this.l11), tN.q.FromArrayToRef(NN[4], 0, this.l2_2), tN.q.FromArrayToRef(NN[5], 0, this.l2_1), tN.q.FromArrayToRef(NN[6], 0, this.l20), tN.q.FromArrayToRef(NN[7], 0, this.l21), tN.q.FromArrayToRef(NN[8], 0, this.l22), this
      }
      updateFromFloatsArray(NN) {
        return tN.q.FromFloatsToRef(NN[0], NN[1], NN[2], this.l00), tN.q.FromFloatsToRef(NN[3], NN[4], NN[5], this.l1_1), tN.q.FromFloatsToRef(NN[6], NN[7], NN[8], this.l10), tN.q.FromFloatsToRef(NN[9], NN[10], NN[11], this.l11), tN.q.FromFloatsToRef(NN[12], NN[13], NN[14], this.l2_2), tN.q.FromFloatsToRef(NN[15], NN[16], NN[17], this.l2_1), tN.q.FromFloatsToRef(NN[18], NN[19], NN[20], this.l20), tN.q.FromFloatsToRef(NN[21], NN[22], NN[23], this.l21), tN.q.FromFloatsToRef(NN[24], NN[25], NN[26], this.l22), this
      }
      static FromArray(NN) {
        return (new HN).updateFromArray(NN)
      }
      static FromPolynomial(NN) {
        const nN = new HN;
        return nN.l00 = NN.xx.scale(.376127).add(NN.yy.scale(.376127)).add(NN.zz.scale(.376126)), nN.l1_1 = NN.y.scale(.977204), nN.l10 = NN.z.scale(.977204), nN.l11 = NN.x.scale(.977204), nN.l2_2 = NN.xy.scale(1.16538), nN.l2_1 = NN.yz.scale(1.16538), nN.l20 = NN.zz.scale(1.34567).subtract(NN.xx.scale(.672834)).subtract(NN.yy.scale(.672834)), nN.l21 = NN.zx.scale(1.16538), nN.l22 = NN.xx.scale(1.16538).subtract(NN.yy.scale(1.16538)), nN.l1_1.scaleInPlace(-1), nN.l11.scaleInPlace(-1), nN.l2_1.scaleInPlace(-1), nN.l21.scaleInPlace(-1), nN.scaleInPlace(Math.PI), nN
      }
    }
    class FN {
      constructor() {
        this.x = tN.q.Zero(), this.y = tN.q.Zero(), this.z = tN.q.Zero(), this.xx = tN.q.Zero(), this.yy = tN.q.Zero(), this.zz = tN.q.Zero(), this.xy = tN.q.Zero(), this.yz = tN.q.Zero(), this.zx = tN.q.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = HN.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(NN) {
        tN.m.AB[0].RtN(NN.r, NN.g, NN.b);
        const nN = tN.m.AB[0];
        this.xx.addInPlace(nN), this.yy.addInPlace(nN), this.zz.addInPlace(nN)
      }
      scaleInPlace(NN) {
        this.x.scaleInPlace(NN), this.y.scaleInPlace(NN), this.z.scaleInPlace(NN), this.xx.scaleInPlace(NN), this.yy.scaleInPlace(NN), this.zz.scaleInPlace(NN), this.yz.scaleInPlace(NN), this.zx.scaleInPlace(NN), this.xy.scaleInPlace(NN)
      }
      updateFromHarmonics(NN) {
        return this._harmonics = NN, this.x.bS(NN.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.bS(NN.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.bS(NN.l10), this.z.scaleInPlace(1.02333), this.xx.bS(NN.l00), tN.m.AB[0].bS(NN.l20).scaleInPlace(.247708), tN.m.AB[1].bS(NN.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).IFN(tN.m.AB[0]).addInPlace(tN.m.AB[1]), this.yy.bS(NN.l00), this.yy.scaleInPlace(.886277).IFN(tN.m.AB[0]).IFN(tN.m.AB[1]), this.zz.bS(NN.l00), tN.m.AB[0].bS(NN.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(tN.m.AB[0]), this.yz.bS(NN.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.bS(NN.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.bS(NN.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(NN) {
        return (new FN).updateFromHarmonics(NN)
      }
      static FromArray(NN) {
        const nN = new FN;
        return tN.q.FromArrayToRef(NN[0], 0, nN.x), tN.q.FromArrayToRef(NN[1], 0, nN.y), tN.q.FromArrayToRef(NN[2], 0, nN.z), tN.q.FromArrayToRef(NN[3], 0, nN.xx), tN.q.FromArrayToRef(NN[4], 0, nN.yy), tN.q.FromArrayToRef(NN[5], 0, nN.zz), tN.q.FromArrayToRef(NN[6], 0, nN.yz), tN.q.FromArrayToRef(NN[7], 0, nN.zx), tN.q.FromArrayToRef(NN[8], 0, nN.xy), nN
      }
    }
  },
  45202: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => yN,
      h: () => MN
    });
    var tN = eN(44781),
      ON = eN(41280),
      VN = eN(41256),
      uN = eN(44917),
      KN = eN(45179),
      HN = eN(45208),
      FN = eN(44909),
      fN = eN(45083),
      rN = eN(44901);
    class dN {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new VN.q(0, 0, 0), this._diffPositionForCollisions = new VN.q(0, 0, 0), this._collisionResponse = !0
      }
    }
    var LN, BN, jN, TN = eN(44658),
      hN = eN(44839),
      RN = eN(45093),
      XN = eN(41365),
      YN = eN(41263),
      gN = eN(45e3),
      JN = eN(42991),
      iN = eN(44785),
      wN = eN(44672),
      ZN = eN(41304);

    function bN(NN, nN) {
      return NN - Math.floor(NN / nN) * nN
    }

    function GN(NN, nN, eN) {
      NN instanceof Float32Array ? VN.d.FromArrayToRef(NN, nN, eN) : eN.RtN((0, hN.c)(NN[nN]), (0, hN.c)(NN[nN + 1]), (0, hN.c)(NN[nN + 2]), (0, hN.c)(NN[nN + 3]), (0, hN.c)(NN[nN + 4]), (0, hN.c)(NN[nN + 5]), (0, hN.c)(NN[nN + 6]), (0, hN.c)(NN[nN + 7]), (0, hN.c)(NN[nN + 8]), (0, hN.c)(NN[nN + 9]), (0, hN.c)(NN[nN + 10]), (0, hN.c)(NN[nN + 11]), (0, hN.c)(NN[nN + 12]), (0, hN.c)(NN[nN + 13]), (0, hN.c)(NN[nN + 14]), (0, hN.c)(NN[nN + 15]))
    }

    function sN(NN, nN, eN, tN, ON, KN, HN, FN, fN) {
      const rN = eN.texture,
        dN = rN?.getInternalTexture(),
        LN = dN?._bufferView;
      if (!(LN instanceof Float32Array) && !(LN instanceof Uint16Array)) return JN.c.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const BN = rN.getSize(),
        jN = function(NN, nN) {
          const eN = NN.y - NN.x + 1,
            tN = nN * NN.w / eN,
            ON = tN < 1 ? 0 : 1,
            VN = eN - ON;
          let uN = bN(tN - Math.floor(tN), 1) * VN;
          return uN = bN(uN + NN.z, VN), Math.floor(uN) + NN.x + ON
        }(tN, eN.time);
      if (!isFinite(jN) || jN < 0 || jN >= BN.height) return JN.c.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const TN = VN.m.AB[0],
        hN = VN.m.Matrix[0],
        RN = VN.m.Matrix[1],
        XN = jN * BN.width * 4,
        YN = nN === uN.i.NormalKind ? VN.q.TransformNormalFromFloatsToRef : VN.q.TransformCoordinatesFromFloatsToRef;
      for (let VN = 0, uN = 0; VN < NN.length; VN += 3, uN += 4) {
        let nN, eN;
        for (hN.reset(), nN = 0; nN < 4 && nN < fN; nN++) eN = KN[uN + nN], eN > 0 && (GN(LN, XN + 16 * Math.floor(ON[uN + nN]), RN), RN.scaleAndAddToRef(eN, hN));
        if (HN && FN)
          for (nN = 0; nN < 4 && nN + 4 < fN; nN++) eN = FN[uN + nN], eN > 0 && (GN(LN, XN + 16 * Math.floor(HN[uN + nN]), RN), RN.scaleAndAddToRef(eN, hN));
        YN(NN[VN], NN[VN + 1], NN[VN + 2], hN, TN), TN.toArray(NN, VN)
      }
      return !0
    }
    class cN {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = VN.q.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class oN {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new cN, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new dN, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let yN = (() => {
        var NN;
        let nN, dN = HN.f,
          LN = [];
        return NN = class extends dN {
          static get BILLBOARDMODE_NONE() {
            return HN.f.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return HN.f.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return HN.f.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return HN.f.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return HN.f.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return HN.f.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(NN) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = NN
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(NN) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = NN
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(NN) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = NN
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(NN) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = NN
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(NN) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = NN
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(NN) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== NN && (this._internalAbstractMeshDataInfo._morphTargetManager = NN, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(NN) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== NN && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = NN, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(NN) {
            return !!super._updateNonUniformScalingState(NN) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(NN) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = NN
          }
          set Wd(NN) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(NN)
          }
          set onCollisionPositionChange(NN) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(NN)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(NN) {
            if (this._internalAbstractMeshDataInfo._visibility === NN) return;
            const nN = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = NN, (1 === nN && 1 !== NN || 1 !== nN && 1 === NN) && this._markSubMeshesAsDirty((NN => {
              NN.markAsMiscDirty(), NN.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(NN) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = NN
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(NN) {
            this._internalAbstractMeshDataInfo._renderingGroupId = NN
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(NN) {
            if (!Number.isInteger(NN) || NN < 0 || NN > 255 || 0 !== NN && 0 === (63 & NN)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = NN
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(NN) {
            this._setMaterial(NN)
          }
          _setMaterial(NN) {
            this._internalAbstractMeshDataInfo._material !== NN && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = NN, NN && NN.meshMap && (NN.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.vy && (this.resetDrawCache(void 0, null == NN), this._unBindEffect()))
          }
          getMaterialForRenderPass(NN) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[NN]
          }
          setMaterialForRenderPass(NN, nN) {
            this.resetDrawCache(NN), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const eN = this._internalAbstractMeshDataInfo._materialForRenderPass[NN];
            eN?.meshMap?.[this.uniqueId] && (eN.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[NN] = nN, nN && nN.meshMap && (nN.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(NN) {
            this._internalAbstractMeshDataInfo._receiveShadows !== NN && (this._internalAbstractMeshDataInfo._receiveShadows = NN, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(NN) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== NN && (this._internalAbstractMeshDataInfo._hasVertexAlpha = NN, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(NN) {
            this._internalAbstractMeshDataInfo._useVertexColors !== NN && (this._internalAbstractMeshDataInfo._useVertexColors = NN, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(NN) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== NN && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = NN, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(NN) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== NN && (this._internalAbstractMeshDataInfo._numBoneInfluencers = NN, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(NN) {
            this._internalAbstractMeshDataInfo._applyFog !== NN && (this._internalAbstractMeshDataInfo._applyFog = NN, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(NN) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = NN
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(NN) {
            NN !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = NN, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(NN) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(NN) ? -1 : NN
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(NN) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = NN
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(NN) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(NN) ? -1 : NN
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(NN) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = NN
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(NN) {
            const nN = this._internalAbstractMeshDataInfo._skeleton;
            nN && nN.needInitialSkinMatrix && nN._unregisterMeshWithPoseMatrix(this), NN && NN.needInitialSkinMatrix && NN._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = NN, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(nN) {
            var eN;
            let tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(nN, tN, !1), eN = this, this._internalAbstractMeshDataInfo = new oN, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = NN.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new ON.c, this.onCollisionPositionChangeObservable = new ON.c, this.onMaterialChangedObservable = new ON.c, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.KT = NN.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = XN.d.Red(), this.outlineWidth = .02, this.overlayColor = XN.d.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.qB = !1, this.nj = !1, this.actionManager = null, this.ellipsoid = new VN.q(.5, 1, .5), this.ellipsoidOffset = new VN.q(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new XN.f(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                bq: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new ON.c, this._onCollisionPositionChange = function(NN, nN) {
                let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                nN.subtractToRef(eN._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, eN._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), eN._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > wN.d.CollisionsEpsilon && eN.position.addInPlace(eN._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), tN && eN.onCollideObservable.notifyObservers(tN), eN.onCollisionPositionChangeObservable.notifyObservers(eN.position)
              }, tN = this.UW(), this.layerMask = tN.defaultRenderableLayerMask, tN.auN(this), this._resyncLightSources(), this._uniformBuffer = new rN.c(this.UW().zB(), void 0, void 0, nN, !this.UW().zB().isWebGPU), this._buildUniformLayout(), tN.performancePriority) {
              case 2:
                this.nj = !0;
              case 1:
                this.qB = !0, this.KT = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(NN) {
            const nN = this._uniformBuffer;
            nN.OtN("world", NN), nN.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), nN.update()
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
          toString(NN) {
            let nN = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            nN += ", # of submeshes: " + (this.vy ? this.vy.length : 0);
            const eN = this._internalAbstractMeshDataInfo._skeleton;
            return eN && (nN += ", skeleton: " + eN.name), NN && (nN += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], nN += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.bq ? "YES" : "NO")), nN
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== HN.f.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(NN) {
            let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (nN || this.actionManager.isRecursive)) {
              if (!NN) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(NN)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(NN, !1) : null
          }
          _releaseRenderPassId(NN) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.vy) {
              for (const NN of this.vy) NN._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const NN of this.UW().lights) NN.isEnabled() && NN.canAffectMesh(this) && this._lightSources.push(NN);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(NN) {
            const nN = NN.isEnabled() && NN.canAffectMesh(this),
              eN = this._lightSources.indexOf(NN);
            let tN = !1;
            if (-1 === eN) {
              if (!nN) return;
              this._lightSources.push(NN)
            } else {
              if (nN) return;
              tN = !0, this._lightSources.splice(eN, 1)
            }
            this._markSubMeshesAsLightDirty(tN)
          }
          _unBindEffect() {
            for (const NN of this.vy) NN.setEffect(null)
          }
          _removeLightSource(NN, nN) {
            const eN = this._lightSources.indexOf(NN); - 1 !== eN && (this._lightSources.splice(eN, 1), this._markSubMeshesAsLightDirty(nN))
          }
          _markSubMeshesAsDirty(NN) {
            if (this.vy)
              for (const nN of this.vy)
                for (let eN = 0; eN < nN._drawWrappers.length; ++eN) {
                  const tN = nN._drawWrappers[eN];
                  tN && tN.defines && tN.defines.markAllAsDirty && NN(tN.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((nN => nN.markAsLightDirty(NN)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((NN => NN.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((NN => NN.markAsMiscDirty()))
          }
          FVN(NN) {
            return this._currentRenderId = Number.MAX_VALUE, super.FVN(NN), this._isDirty = !0, this
          }
          resetDrawCache(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.vy)
              for (const eN of this.vy) eN.resetDrawCache(NN, nN)
          }
          get isBlocked() {
            return !1
          }
          getLOD(NN) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          WuN() {
            return null
          }
          getVerticesData(NN) {
            return null
          }
          setVerticesData(NN, nN, eN, tN) {
            return this
          }
          updateVerticesData(NN, nN, eN, tN) {
            return this
          }
          setIndices(NN, nN) {
            return this
          }
          isVerticesDataPresent(NN) {
            return !1
          }
          L_() {
            return this._masterMesh ? this._masterMesh.L_() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.L_()
          }
          setBoundingInfo(NN) {
            return this._boundingInfo = NN, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(NN, nN, eN) {
            return this._boundingInfo = new fN.c(NN, nN, eN), this._boundingInfo
          }
          normalizeToUnitCube() {
            let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              eN = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(NN, nN, eN)
          }
          get useBones() {
            return this.skeleton && this.UW().skeletonsEnabled && this.isVerticesDataPresent(uN.i.MatricesIndicesKind) && this.isVerticesDataPresent(uN.i.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(NN) {}
          _activate(NN, nN) {
            return this._renderId = NN, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === HN.f.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get zW() {
            return !1
          }
          get dfN() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(NN, nN, eN) {
            return this.position.addInPlace(this.calcMovePOV(NN, nN, eN)), this
          }
          calcMovePOV(NN, nN, eN) {
            const tN = new VN.d;
            (this.rotationQuaternion ? this.rotationQuaternion : VN.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(tN);
            const ON = VN.q.Zero(),
              uN = this.definedFacingForward ? -1 : 1;
            return VN.q.TransformCoordinatesFromFloatsToRef(NN * uN, nN, eN * uN, tN, ON), ON
          }
          rotatePOV(NN, nN, eN) {
            return this.rotation.addInPlace(this.calcRotatePOV(NN, nN, eN)), this
          }
          calcRotatePOV(NN, nN, eN) {
            const tN = this.definedFacingForward ? 1 : -1;
            return new VN.q(NN * tN, nN, eN * tN)
          }
          _refreshBoundingInfo(NN, nN) {
            if (NN) {
              const eN = (0, RN.d)(NN, 0, this.getTotalVertices(), nN);
              this._boundingInfo ? this._boundingInfo.reConstruct(eN.minimum, eN.maximum) : this._boundingInfo = new fN.c(eN.minimum, eN.maximum)
            }
            if (this.vy)
              for (let eN = 0; eN < this.vy.length; eN++) this.vy[eN].refreshBoundingInfo(NN);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(NN) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(NN.minimum, NN.maximum) : this._boundingInfo = new fN.c(NN.minimum, NN.maximum), this.vy)
              for (let nN = 0; nN < this.vy.length; nN++) this.vy[nN].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(NN, nN, eN, tN, ON, KN, HN) {
            ! function(NN, nN, eN, tN, ON, KN, HN) {
              const FN = VN.m.AB[0],
                fN = VN.m.Matrix[0],
                rN = VN.m.Matrix[1],
                dN = nN === uN.i.NormalKind ? VN.q.TransformNormalFromFloatsToRef : VN.q.TransformCoordinatesFromFloatsToRef;
              for (let uN = 0, LN = 0; uN < NN.length; uN += 3, LN += 4) {
                let nN, BN;
                for (fN.reset(), nN = 0; nN < 4; nN++) BN = ON[LN + nN], BN > 0 && (VN.d.FromFloat32ArrayToRefScaled(eN, Math.floor(16 * tN[LN + nN]), BN, rN), fN.addToSelf(rN));
                if (KN && HN)
                  for (nN = 0; nN < 4; nN++) BN = HN[LN + nN], BN > 0 && (VN.d.FromFloat32ArrayToRefScaled(eN, Math.floor(16 * KN[LN + nN]), BN, rN), fN.addToSelf(rN));
                dN(NN[uN], NN[uN + 1], NN[uN + 2], fN, FN), FN.toArray(NN, uN)
              }
            }(NN, nN, eN, tN, ON, KN, HN)
          }
          _getData(nN, eN) {
            let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uN.i.PositionKind;
            const ON = nN.cache,
              KN = NN => {
                if (ON) {
                  const nN = ON._vertexData || (ON._vertexData = {});
                  return nN[NN] || this.copyVerticesData(NN, nN), nN[NN]
                }
                return this.getVerticesData(NN)
              };
            if (eN || (eN = KN(tN)), !eN) return null;
            ON ? (ON._outputData ? ON._outputData.set(eN) : ON._outputData = new Float32Array(eN), eN = ON._outputData) : (nN.applyMorph && this.morphTargetManager || nN.applySkeleton && this.skeleton || nN.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (eN = eN.slice()), nN.applyMorph && this.morphTargetManager && function(NN, nN, eN) {
              let tN;
              switch (nN) {
                case uN.i.PositionKind:
                  tN = NN => NN.getPositions();
                  break;
                case uN.i.NormalKind:
                  tN = NN => NN.getNormals();
                  break;
                case uN.i.TangentKind:
                  tN = NN => NN.getTangents();
                  break;
                case uN.i.UVKind:
                  tN = NN => NN.getUVs();
                  break;
                case uN.i.UV2Kind:
                  tN = NN => NN.getUV2s();
                  break;
                case uN.i.ColorKind:
                  tN = NN => NN.getColors();
                  break;
                default:
                  return
              }
              for (let ON = 0; ON < NN.length; ON++) {
                let nN = NN[ON];
                for (let VN = 0; VN < eN.numTargets; VN++) {
                  const uN = eN.getTarget(VN),
                    KN = uN.influence;
                  if (0 !== KN) {
                    const eN = tN(uN);
                    eN && (nN += (eN[ON] - NN[ON]) * KN)
                  }
                }
                NN[ON] = nN
              }
            }(eN, tN, this.morphTargetManager);
            const HN = this.bakedVertexAnimationManager;
            let FN = !1;
            if (nN.applyBakedVertexAnimation && HN?.isEnabled) {
              const NN = KN(uN.i.MatricesIndicesKind),
                ON = KN(uN.i.MatricesWeightsKind);
              if (ON && NN) {
                const VN = this.numBoneInfluencers > 4,
                  fN = VN ? KN(uN.i.MatricesIndicesExtraKind) : null,
                  rN = VN ? KN(uN.i.MatricesWeightsExtraKind) : null;
                FN = sN(eN, tN, HN, nN.bakedVertexAnimationSettings ?? HN.animationParameters, NN, ON, fN, rN, this.numBoneInfluencers)
              }
            }
            if (!FN && nN.applySkeleton && this.skeleton) {
              const nN = KN(uN.i.MatricesIndicesKind),
                ON = KN(uN.i.MatricesWeightsKind);
              if (ON && nN) {
                const VN = this.numBoneInfluencers > 4,
                  HN = VN ? KN(uN.i.MatricesIndicesExtraKind) : null,
                  FN = VN ? KN(uN.i.MatricesWeightsExtraKind) : null,
                  fN = this.skeleton.getTransformMatrices(this);
                NN._ApplySkeleton(eN, tN, fN, nN, ON, HN, FN)
              }
            }
            if (!1 !== nN.updatePositionsArray && tN === uN.i.PositionKind) {
              const NN = this._internalAbstractMeshDataInfo._positions || [],
                nN = NN.length;
              if (NN.length = eN.length / 3, nN < NN.length)
                for (let eN = nN; eN < NN.length; eN++) NN[eN] = new VN.q;
              for (let tN = 0, ON = 0; tN < NN.length; tN++, ON += 3) NN[tN].RtN(eN[ON], eN[ON + 1], eN[ON + 2]);
              this._internalAbstractMeshDataInfo._positions = NN
            }
            return eN
          }
          getNormalsData() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: NN,
              applyMorph: nN,
              updatePositionsArray: !1
            }, null, uN.i.NormalKind)
          }
          PNN() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: NN,
              applyMorph: nN,
              updatePositionsArray: !1
            }, eN, uN.i.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new fN.c(VN.q.Zero(), VN.q.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(NN) {
            if (!this.vy) return this;
            const nN = this.vy.length;
            for (let eN = 0; eN < nN; eN++) {
              const tN = this.vy[eN];
              (nN > 1 || !tN.IsGlobal) && tN.updateBoundingInfo(NN)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.nj || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(NN) {
            return this.L_().isInFrustum(NN, this.cullingStrategy)
          }
          isCompletelyInFrustum(NN) {
            return this.L_().isCompletelyInFrustum(NN)
          }
          KfN(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              eN = arguments.length > 2 ? arguments[2] : void 0;
            const tN = this.L_(),
              ON = NN.L_();
            if (tN.intersects(ON, nN)) return !0;
            if (eN)
              for (const VN of this.getChildMeshes())
                if (VN.KfN(NN, nN, !0)) return !0;
            return !1
          }
          intersectsPoint(NN) {
            return this.L_().intersectsPoint(NN)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(NN) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = NN
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(NN) {
            let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const eN = this.UW().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = eN.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, eN.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, NN, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, nN), this
          }
          _collideForSubMesh(NN, nN, eN) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!NN._lastColliderWorldVertices || !NN._lastColliderTransformMatrix.equals(nN)) {
              NN._lastColliderTransformMatrix = nN.clone(), NN._lastColliderWorldVertices = [], NN._trianglePlanes = [];
              const eN = NN.verticesStart,
                tN = NN.verticesStart + NN.verticesCount;
              for (let ON = eN; ON < tN; ON++) NN._lastColliderWorldVertices.push(VN.q.TransformCoordinates(this._positions[ON], nN))
            }
            return eN._collide(NN._trianglePlanes, NN._lastColliderWorldVertices, this.WuN(), NN.indexStart, NN.indexStart + NN.indexCount, NN.verticesStart, !!NN.ej(), this, this._shouldConvertRHS(), 7 === NN.ej()?.fillMode), this
          }
          _processCollisionsForSubMeshes(NN, nN) {
            const eN = this._scene.getCollidingSubMeshCandidates(this, NN),
              tN = eN.length;
            for (let ON = 0; ON < tN; ON++) {
              const VN = eN.data[ON];
              tN > 1 && !VN._checkCollision(NN) || this._collideForSubMesh(VN, nN, NN)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(NN) {
            if (!this.L_()._checkCollision(NN)) return this;
            const nN = VN.m.Matrix[0],
              eN = VN.m.Matrix[1];
            return VN.d.ScalingToRef(1 / NN._radius.x, 1 / NN._radius.y, 1 / NN._radius.z, nN), this.worldMatrixFromCache.multiplyToRef(nN, eN), this._processCollisionsForSubMeshes(NN, eN), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(NN, nN, eN) {
            let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ON = arguments.length > 4 ? arguments[4] : void 0,
              uN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const KN = new FN.d,
              HN = this.getClassName(),
              fN = "InstancedLinesMesh" === HN || "LinesMesh" === HN || "GreasedLineMesh" === HN ? this.intersectionThreshold : 0,
              rN = this.L_();
            if (!this.vy) return KN;
            if (!uN && (!NN.intersectsSphere(rN.xFN, fN) || !NN.intersectsBox(rN.boundingBox, fN))) return KN;
            if (tN) return KN.hit = !uN, KN.pickedMesh = uN ? null : this, KN.fL = uN ? 0 : VN.q.Distance(NN.origin, rN.xFN.center), KN.subMeshId = 0, KN;
            if (!this._generatePointsArray()) return KN;
            let dN = null;
            const LN = this._scene.getIntersectingSubMeshCandidates(this, NN),
              BN = LN.length;
            let jN = !1;
            for (let VN = 0; VN < BN; VN++) {
              const NN = LN.data[VN].ej();
              if (NN && (7 == NN.fillMode || 0 == NN.fillMode || 1 == NN.fillMode || 2 == NN.fillMode || 4 == NN.fillMode)) {
                jN = !0;
                break
              }
            }
            if (!jN) return KN.hit = !0, KN.pickedMesh = this, KN.fL = VN.q.Distance(NN.origin, rN.xFN.center), KN.subMeshId = -1, KN;
            for (let VN = 0; VN < BN; VN++) {
              const tN = LN.data[VN];
              if (BN > 1 && !uN && !tN.canIntersects(NN)) continue;
              const ON = tN.intersects(NN, this._positions, this.WuN(), nN, eN);
              if (ON && (nN || !dN || ON.fL < dN.fL) && (dN = ON, dN.subMeshId = tN._id, dN._internalSubMeshId = VN, nN)) break
            }
            if (dN) {
              const nN = ON ?? this.getWorldMatrix(),
                eN = VN.m.AB[0],
                tN = VN.m.AB[1];
              VN.q.TransformCoordinatesToRef(NN.origin, nN, eN), NN.direction.scaleToRef(dN.fL, tN);
              const uN = VN.q.TransformNormal(tN, nN).addInPlace(eN);
              return KN.hit = !0, KN.fL = VN.q.Distance(eN, uN), KN.pickedPoint = uN, KN.pickedMesh = this, KN.bu = dN.bu || 0, KN.bv = dN.bv || 0, KN.subMeshFaceId = dN.faceId, KN.faceId = dN.faceId + LN.data[dN._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), KN.subMeshId = dN.subMeshId, KN
            }
            return KN
          }
          clone(NN, nN, eN) {
            return null
          }
          releaseSubMeshes() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.vy)
              for (; this.vy.length;) this.vy[0].dispose(NN);
            else this.vy = [];
            return this
          }
          dispose(NN) {
            let nN, eN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const tN = this.UW();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), tN.freeActiveMeshes(), tN.freeRenderingGroups(), tN.renderingManager.maintainStateBetweenFrames && tN.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((NN => NN !== this && NN.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), nN = 0; nN < this._intersectionsInProgress.length; nN++) {
              const NN = this._intersectionsInProgress[nN],
                eN = NN._intersectionsInProgress.indexOf(this);
              NN._intersectionsInProgress.splice(eN, 1)
            }
            this._intersectionsInProgress.length = 0;
            const ON = tN.lights;
            for (const uN of ON) {
              let NN = uN.includedOnlyMeshes.indexOf(this); - 1 !== NN && uN.includedOnlyMeshes.splice(NN, 1), NN = uN.excludedMeshes.indexOf(this), -1 !== NN && uN.excludedMeshes.splice(NN, 1);
              const nN = uN.getShadowGenerators();
              if (nN) {
                const eN = nN.values();
                for (let nN = eN.next(); !0 !== nN.done; nN = eN.next()) {
                  const eN = nN.value.getShadowMap();
                  eN && eN.renderList && (NN = eN.renderList.indexOf(this), -1 !== NN && eN.renderList.splice(NN, 1))
                }
              }
            }
            this.releaseSubMeshes(tN._isDisposing);
            const VN = tN.zB();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, VN.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), VN.wipeCaches(), tN.Qq(this), this._parentContainer) {
              const NN = this._parentContainer.meshes.indexOf(this);
              NN > -1 && this._parentContainer.meshes.splice(NN, 1), this._parentContainer = null
            }
            if (eN && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !NN)
              for (nN = 0; nN < tN.Sy.length; nN++) tN.Sy[nN].emitter === this && (tN.Sy[nN].dispose(), nN--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(NN, eN)
          }
          _initFacetData() {
            const NN = this._internalAbstractMeshDataInfo._facetData;
            NN.facetNormals || (NN.facetNormals = []), NN.facetPositions || (NN.facetPositions = []), NN.facetPartitioning || (NN.facetPartitioning = new Array), NN.facetNb = this.WuN().length / 3 | 0, NN.partitioningSubdivisions = NN.partitioningSubdivisions ? NN.partitioningSubdivisions : 10, NN.partitioningBBoxRatio = NN.partitioningBBoxRatio ? NN.partitioningBBoxRatio : 1.01;
            for (let nN = 0; nN < NN.facetNb; nN++) NN.facetNormals[nN] = VN.q.Zero(), NN.facetPositions[nN] = VN.q.Zero();
            return NN.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const NN = this._internalAbstractMeshDataInfo._facetData;
            NN.facetDataEnabled || this._initFacetData();
            const nN = this.getVerticesData(uN.i.PositionKind),
              eN = this.WuN(),
              tN = this.getVerticesData(uN.i.NormalKind)?.slice(),
              ON = this.L_();
            if (NN.facetDepthSort && !NN.facetDepthSortEnabled) {
              if (NN.facetDepthSortEnabled = !0, eN instanceof Uint16Array) NN.depthSortedIndices = new Uint16Array(eN);
              else if (eN instanceof Uint32Array) NN.depthSortedIndices = new Uint32Array(eN);
              else {
                let nN = !1;
                for (let NN = 0; NN < eN.length; NN++)
                  if (eN[NN] > 65535) {
                    nN = !0;
                    break
                  } NN.depthSortedIndices = nN ? new Uint32Array(eN) : new Uint16Array(eN)
              }
              if (NN.facetDepthSortFunction = function(NN, nN) {
                  return nN.sqDistance - NN.sqDistance
                }, !NN.facetDepthSortFrom) {
                const nN = this.UW().activeCamera;
                NN.facetDepthSortFrom = nN ? nN.position : VN.q.Zero()
              }
              NN.depthSortedFacets = [];
              for (let nN = 0; nN < NN.facetNb; nN++) {
                const eN = {
                  ind: 3 * nN,
                  sqDistance: 0
                };
                NN.depthSortedFacets.push(eN)
              }
              NN.invertedMatrix = VN.d.Identity(), NN.facetDepthSortOrigin = VN.q.Zero()
            }
            NN.bbSize.x = ON.maximum.x - ON.minimum.x > YN.e ? ON.maximum.x - ON.minimum.x : YN.e, NN.bbSize.y = ON.maximum.y - ON.minimum.y > YN.e ? ON.maximum.y - ON.minimum.y : YN.e, NN.bbSize.z = ON.maximum.z - ON.minimum.z > YN.e ? ON.maximum.z - ON.minimum.z : YN.e;
            let HN = NN.bbSize.x > NN.bbSize.y ? NN.bbSize.x : NN.bbSize.y;
            if (HN = HN > NN.bbSize.z ? HN : NN.bbSize.z, NN.subDiv.max = NN.partitioningSubdivisions, NN.subDiv.X = Math.floor(NN.subDiv.max * NN.bbSize.x / HN), NN.subDiv.Y = Math.floor(NN.subDiv.max * NN.bbSize.y / HN), NN.subDiv.Z = Math.floor(NN.subDiv.max * NN.bbSize.z / HN), NN.subDiv.X = NN.subDiv.X < 1 ? 1 : NN.subDiv.X, NN.subDiv.Y = NN.subDiv.Y < 1 ? 1 : NN.subDiv.Y, NN.subDiv.Z = NN.subDiv.Z < 1 ? 1 : NN.subDiv.Z, NN.facetParameters.facetNormals = this.getFacetLocalNormals(), NN.facetParameters.facetPositions = this.getFacetLocalPositions(), NN.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), NN.facetParameters.bInfo = ON, NN.facetParameters.bbSize = NN.bbSize, NN.facetParameters.subDiv = NN.subDiv, NN.facetParameters.ratio = this.partitioningBBoxRatio, NN.facetParameters.depthSort = NN.facetDepthSort, NN.facetDepthSort && NN.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(NN.invertedMatrix), VN.q.TransformCoordinatesToRef(NN.facetDepthSortFrom, NN.invertedMatrix, NN.facetDepthSortOrigin), NN.facetParameters.distanceTo = NN.facetDepthSortOrigin), NN.facetParameters.depthSortedFacets = NN.depthSortedFacets, tN && KN.b.ComputeNormals(nN, eN, tN, NN.facetParameters), NN.facetDepthSort && NN.facetDepthSortEnabled) {
              NN.depthSortedFacets.sort(NN.facetDepthSortFunction);
              const nN = NN.depthSortedIndices.length / 3 | 0;
              for (let tN = 0; tN < nN; tN++) {
                const nN = NN.depthSortedFacets[tN].ind;
                NN.depthSortedIndices[3 * tN] = eN[nN], NN.depthSortedIndices[3 * tN + 1] = eN[nN + 1], NN.depthSortedIndices[3 * tN + 2] = eN[nN + 2]
              }
              this.updateIndices(NN.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const NN = this._internalAbstractMeshDataInfo._facetData;
            return NN.facetNormals || this.updateFacetData(), NN.facetNormals
          }
          getFacetLocalPositions() {
            const NN = this._internalAbstractMeshDataInfo._facetData;
            return NN.facetPositions || this.updateFacetData(), NN.facetPositions
          }
          getFacetLocalPartitioning() {
            const NN = this._internalAbstractMeshDataInfo._facetData;
            return NN.facetPartitioning || this.updateFacetData(), NN.facetPartitioning
          }
          getFacetPosition(NN) {
            const nN = VN.q.Zero();
            return this.getFacetPositionToRef(NN, nN), nN
          }
          getFacetPositionToRef(NN, nN) {
            const eN = this.getFacetLocalPositions()[NN],
              tN = this.getWorldMatrix();
            return VN.q.TransformCoordinatesToRef(eN, tN, nN), this
          }
          getFacetNormal(NN) {
            const nN = VN.q.Zero();
            return this.getFacetNormalToRef(NN, nN), nN
          }
          getFacetNormalToRef(NN, nN) {
            const eN = this.getFacetLocalNormals()[NN];
            return VN.q.TransformNormalToRef(eN, this.getWorldMatrix(), nN), this
          }
          getFacetsAtLocalCoordinates(NN, nN, eN) {
            const tN = this.L_(),
              ON = this._internalAbstractMeshDataInfo._facetData,
              VN = Math.floor((NN - tN.minimum.x * ON.partitioningBBoxRatio) * ON.subDiv.X * ON.partitioningBBoxRatio / ON.bbSize.x),
              uN = Math.floor((nN - tN.minimum.y * ON.partitioningBBoxRatio) * ON.subDiv.Y * ON.partitioningBBoxRatio / ON.bbSize.y),
              KN = Math.floor((eN - tN.minimum.z * ON.partitioningBBoxRatio) * ON.subDiv.Z * ON.partitioningBBoxRatio / ON.bbSize.z);
            return VN < 0 || VN > ON.subDiv.max || uN < 0 || uN > ON.subDiv.max || KN < 0 || KN > ON.subDiv.max ? null : ON.facetPartitioning[VN + ON.subDiv.max * uN + ON.subDiv.max * ON.subDiv.max * KN]
          }
          getClosestFacetAtCoordinates(NN, nN, eN, tN) {
            let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              uN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const KN = this.getWorldMatrix(),
              HN = VN.m.Matrix[5];
            KN.invertToRef(HN);
            const FN = VN.m.AB[8];
            VN.q.TransformCoordinatesFromFloatsToRef(NN, nN, eN, HN, FN);
            const fN = this.getClosestFacetAtLocalCoordinates(FN.x, FN.y, FN.z, tN, ON, uN);
            return tN && VN.q.TransformCoordinatesFromFloatsToRef(tN.x, tN.y, tN.z, KN, tN), fN
          }
          getClosestFacetAtLocalCoordinates(NN, nN, eN, tN) {
            let ON, VN, uN, KN, HN, FN, fN, rN, dN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              LN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              BN = null;
            const jN = this.getFacetLocalPositions(),
              TN = this.getFacetLocalNormals(),
              hN = this.getFacetsAtLocalCoordinates(NN, nN, eN);
            if (!hN) return null;
            let RN, XN, YN, gN, JN = Number.MAX_VALUE;
            for (let iN = 0; iN < hN.length; iN++) XN = hN[iN], YN = TN[XN], gN = jN[XN], KN = (NN - gN.x) * YN.x + (nN - gN.y) * YN.y + (eN - gN.z) * YN.z, (!dN || dN && LN && KN >= 0 || dN && !LN && KN <= 0) && (KN = YN.x * gN.x + YN.y * gN.y + YN.z * gN.z, HN = -(YN.x * NN + YN.y * nN + YN.z * eN - KN) / (YN.x * YN.x + YN.y * YN.y + YN.z * YN.z), FN = NN + YN.x * HN, fN = nN + YN.y * HN, rN = eN + YN.z * HN, ON = FN - NN, VN = fN - nN, uN = rN - eN, RN = ON * ON + VN * VN + uN * uN, RN < JN && (JN = RN, BN = XN, tN && (tN.x = FN, tN.y = fN, tN.z = rN)));
            return BN
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const NN = this._internalAbstractMeshDataInfo._facetData;
            return NN.facetDataEnabled && (NN.facetDataEnabled = !1, NN.facetPositions = [], NN.facetNormals = [], NN.facetPartitioning = new Array, NN.facetParameters = {}, NN.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(NN, nN) {
            return this
          }
          createNormals(NN) {
            const nN = this.getVerticesData(uN.i.PositionKind),
              eN = this.WuN();
            let tN;
            return tN = this.isVerticesDataPresent(uN.i.NormalKind) ? this.getVerticesData(uN.i.NormalKind) : [], KN.b.ComputeNormals(nN, eN, tN, {
              useRightHandedSystem: this.UW().useRightHandedSystem
            }), this.setVerticesData(uN.i.NormalKind, tN, NN), this
          }
          async optimizeIndicesAsync() {
            const NN = this.WuN();
            if (!NN) return this;
            const {
              OptimizeIndices: nN
            } = await eN.e(717).then((() => eN(58775)));
            return nN(NN), this.setIndices(NN, this.getTotalVertices()), this
          }
          alignWithNormal(NN, nN) {
            nN || (nN = gN.e.Y);
            const eN = VN.m.AB[0],
              tN = VN.m.AB[1];
            return VN.q.CrossToRef(nN, NN, tN), VN.q.CrossToRef(NN, tN, eN), this.rotationQuaternion ? VN.f.RotationQuaternionFromAxisToRef(eN, NN, tN, this.rotationQuaternion) : VN.q.RotationFromAxisToRef(eN, NN, tN, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, TN.k)("EdgesRenderer")
          }
          enableEdgesRendering(NN, nN, eN) {
            throw (0, TN.k)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.Sy.filter((NN => NN.emitter === this))
          }
        }, (() => {
          const eN = "function" === typeof Symbol && Symbol.metadata ? Object.create(dN[Symbol.metadata] ?? null) : void 0;
          nN = [iN.f.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, tN.i)(NN, null, nN, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: NN => "_ApplySkeleton" in NN,
              get: NN => NN._ApplySkeleton
            },
            metadata: eN
          }, null, LN), eN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: eN
          })
        })(), NN.OCCLUSION_TYPE_NONE = ((0, tN.m)(NN, LN), 0), NN.OCCLUSION_TYPE_OPTIMISTIC = 1, NN.OCCLUSION_TYPE_STRICT = 2, NN.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, NN.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, NN.CULLINGSTRATEGY_STANDARD = 0, NN.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, NN.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, NN.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, NN.DefaultIsPickable = !0, NN
      })(),
      CN = !1;

    function MN() {
      CN || (CN = !0, (0, ZN.e)("BABYLON.AbstractMesh", yN))
    }(LN = yN.prototype).createOrUpdateSubmeshesOctree ?? (LN.createOrUpdateSubmeshesOctree = (0, TN.i)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (BN = yN.prototype).getPhysicsImpostor ?? (BN.getPhysicsImpostor = (0, TN.i)("AbstractMesh", "getPhysicsImpostor")), (jN = yN.prototype).setPhysicsLinkWith ?? (jN.setPhysicsLinkWith = (0, TN.i)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(yN.prototype, "occlusionRetryCount") || Object.defineProperty(yN.prototype, "occlusionRetryCount", (0, TN.g)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(yN.prototype, "occlusionType") || Object.defineProperty(yN.prototype, "occlusionType", (0, TN.g)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(yN.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(yN.prototype, "occlusionQueryAlgorithmType", (0, TN.g)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(yN.prototype, "isOccluded") || Object.defineProperty(yN.prototype, "isOccluded", (0, TN.g)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(yN.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(yN.prototype, "isOcclusionQueryInProgress", (0, TN.g)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(yN.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(yN.prototype, "forceRenderingWhenOccluded", (0, TN.g)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(yN.prototype, "occlusionForRenderPassId") || Object.defineProperty(yN.prototype, "occlusionForRenderPassId", (0, TN.g)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(yN.prototype, "decalMap") || Object.defineProperty(yN.prototype, "decalMap", (0, TN.g)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(yN.prototype, "r_") || Object.defineProperty(yN.prototype, "r_", (0, TN.g)("AbstractMesh", "r_")), Object.getOwnPropertyDescriptor(yN.prototype, "physicsImpostor") || Object.defineProperty(yN.prototype, "physicsImpostor", (0, TN.g)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(yN.prototype, "showBoundingBox") || Object.defineProperty(yN.prototype, "showBoundingBox", (0, TN.g)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(yN.prototype, "edgesRenderer") || Object.defineProperty(yN.prototype, "edgesRenderer", (0, TN.g)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(yN.prototype, "renderOutline") || Object.defineProperty(yN.prototype, "renderOutline", (0, TN.g)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(yN.prototype, "renderOverlay") || Object.defineProperty(yN.prototype, "renderOverlay", (0, TN.g)("AbstractMesh", "renderOverlay"))
  },
  45187: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => hN
    });
    var tN = eN(41256),
      ON = eN(41365),
      VN = eN(45179),
      uN = eN(44917),
      KN = eN(45069),
      HN = eN(45193),
      FN = eN(45083),
      fN = eN(44874),
      rN = eN(42991),
      dN = eN(44797),
      LN = eN(45093),
      BN = eN(41274),
      jN = eN(45198),
      TN = eN(44833);
    class hN {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(NN) {
        this._boundingBias ? this._boundingBias.bS(NN) : this._boundingBias = NN.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(NN) {
        const nN = new hN(hN.RandomId(), NN.UW());
        return nN.applyToMesh(NN), nN
      }
      get meshes() {
        return this._meshes
      }
      constructor(NN, nN, eN) {
        let ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new tN.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new tN.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = nN || BN.e.LastCreatedScene, this._scene && (this.id = NN, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.zB(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = ON, null !== uN && (this._totalVertices = uN), eN ? this.setAllVerticesData(eN, ON) : null === uN && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), VN && (this.applyToMesh(VN), VN.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      UW() {
        return this._scene
      }
      zB() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let NN = 0; NN < this._meshes.length; NN++)
          if (!this._meshes[NN].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const NN = new Set;
        for (const nN in this._vertexBuffers) NN.add(this._vertexBuffers[nN].getWrapperBuffer());
        NN.forEach((NN => {
          NN._rebuild()
        }))
      }
      setAllVerticesData(NN, nN) {
        NN.applyToGeometry(this, nN), this._notifyUpdate()
      }
      setVerticesData(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 ? arguments[3] : void 0;
        eN && Array.isArray(nN) && (nN = new Float32Array(nN));
        const ON = new uN.i(this._engine, nN, NN, {
          updatable: eN,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: tN,
          label: "Geometry_" + this.id + "_" + NN
        });
        this.setVerticesBuffer(ON)
      }
      removeVerticesData(NN) {
        this._vertexBuffers[NN] && (this._vertexBuffers[NN].dispose(), delete this._vertexBuffers[NN]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const ON = NN.getKind();
        this._vertexBuffers[ON] && eN && this._vertexBuffers[ON].dispose(), NN._buffer && NN._ownsBuffer && NN._buffer._increaseReferences(), this._vertexBuffers[ON] = NN;
        const VN = this._meshes,
          KN = VN.length;
        if (ON === uN.i.PositionKind) {
          this._totalVertices = nN ?? NN._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : NN.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const eN = this._extend && this._extend.minimum || new tN.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            ON = this._extend && this._extend.maximum || new tN.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let NN = 0; NN < KN; NN++) {
            const nN = VN[NN];
            nN.buildBoundingInfo(eN, ON), nN._createGlobalSubMesh(nN.isUnIndexed), nN.computeWorldMatrix(!0), nN.synchronizeInstances()
          }
        }
        this._notifyUpdate(ON)
      }
      updateVerticesDataDirectly(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ON = this.getVertexBuffer(NN);
        ON && (ON.updateDirectly(nN, eN, tN), this._notifyUpdate(NN))
      }
      updateVerticesData(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = this.getVertexBuffer(NN);
        tN && (tN.update(nN), NN === uN.i.PositionKind && this._updateBoundingInfo(eN, nN), this._notifyUpdate(NN))
      }
      _updateBoundingInfo(NN, nN) {
        if (NN && this._updateExtend(nN), this._resetPointsArrayCache(), NN) {
          const NN = this._meshes;
          for (const nN of NN) {
            nN.hasBoundingInfo ? nN.L_().reConstruct(this._extend.minimum, this._extend.maximum) : nN.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const NN = nN.vy;
            for (const nN of NN) nN.refreshBoundingInfo()
          }
        }
      }
      _bind(NN, nN, eN, tN) {
        if (!NN) return;
        void 0 === nN && (nN = this._indexBuffer);
        const ON = this.getVertexBuffers();
        if (!ON) return;
        if (nN != this._indexBuffer || !this._vertexArrayObjects && !tN) return void this._engine.bindBuffers(ON, nN, NN, eN);
        const VN = tN || this._vertexArrayObjects,
          uN = this._engine;
        VN[NN.key] || (VN[NN.key] = uN.recordVertexArrayObject(ON, nN, NN, eN)), uN.bindVertexArrayObject(VN[NN.key], nN)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(NN, nN, eN) {
        const tN = this.getVertexBuffer(NN);
        return tN ? tN.getFloatData(this._totalVertices, eN || nN && 1 !== this._meshes.length) : null
      }
      copyVerticesData(NN, nN) {
        const eN = this.getVertexBuffer(NN);
        if (!eN) return;
        nN[NN] || (nN[NN] = new Float32Array(this._totalVertices * eN.getSize()));
        const tN = eN.getData();
        tN && (0, TN.g)(tN, eN.getSize(), eN.type, eN.byteOffset, eN.byteStride, eN.normalized, this._totalVertices, nN[NN])
      }
      isVertexBufferUpdatable(NN) {
        const nN = this._vertexBuffers[NN];
        return !!nN && nN.isUpdatable()
      }
      getVertexBuffer(NN) {
        return this.isReady() ? this._vertexBuffers[NN] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(NN) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[NN] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(NN)
      }
      getVerticesDataKinds() {
        const NN = [];
        let nN;
        if (!this._vertexBuffers && this._delayInfo)
          for (nN in this._delayInfo) NN.push(nN);
        else
          for (nN in this._vertexBuffers) NN.push(nN);
        return NN
      }
      updateIndices(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const tN = NN.length !== this._indices.length;
            if (eN || (this._indices = NN.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, NN, nN), tN)
              for (const NN of this._meshes) NN._createGlobalSubMesh(!0)
          } else this.setIndices(NN, null, !0)
      }
      setIndexBuffer(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = NN, this._totalVertices = nN, this._totalIndices = eN, NN.is32Bits = null === tN ? nN > 65535 : tN;
        for (const ON of this._meshes) ON._createGlobalSubMesh(!0), ON.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = NN, this._indexBufferIsUpdatable = eN, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, eN, "Geometry_" + this.id + "_IndexBuffer")), void 0 != nN && (this._totalVertices = nN);
        for (const ON of this._meshes) ON._createGlobalSubMesh(!tN), ON.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      WuN(NN, nN) {
        if (!this.isReady()) return null;
        const eN = this._indices;
        return nN || NN && 1 !== this._meshes.length ? eN.slice() : eN
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        NN && this._vertexArrayObjects && this._vertexArrayObjects[NN.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[NN.key]), delete this._vertexArrayObjects[NN.key])
      }
      releaseForMesh(NN, nN) {
        const eN = this._meshes,
          tN = eN.indexOf(NN); - 1 !== tN && (eN.splice(tN, 1), this._vertexArrayObjects && NN._invalidateInstanceVertexArrayObject(), NN._geometry = null, 0 === eN.length && nN && this.dispose())
      }
      applyToMesh(NN) {
        if (NN._geometry === this) return;
        const nN = NN._geometry;
        nN && nN.releaseForMesh(NN), this._vertexArrayObjects && NN._invalidateInstanceVertexArrayObject();
        const eN = this._meshes;
        NN._geometry = this, NN._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), eN.push(NN), this.isReady() ? this._applyToMesh(NN) : this._boundingInfo && NN.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!NN && (NN = this.getVerticesData(uN.i.PositionKind), !NN)) return;
          this._extend = (0, LN.d)(NN, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(NN) {
        for (const nN in this._vertexBuffers) {
          const eN = this._vertexBuffers[nN];
          eN._buffer.getBuffer() || eN.create(), nN === uN.i.PositionKind && (this._extend || this._updateExtend(), NN.buildBoundingInfo(this._extend.minimum, this._extend.maximum), NN._createGlobalSubMesh(NN.isUnIndexed), NN._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), NN._syncGeometryWithMorphTargetManager(), NN.synchronizeInstances()
      }
      _notifyUpdate(NN) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, NN), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const nN of this._meshes) nN._markSubMeshesAsAttributesDirty()
      }
      load(NN, nN) {
        2 !== this.delayLoadState && (this.isReady() ? nN && nN() : (this.delayLoadState = 2, this._queueLoad(NN, nN)))
      }
      _queueLoad(NN, nN) {
        this.delayLoadingFile && (NN.addPendingData(this), (async () => {
          try {
            const eN = await NN._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void NN.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(eN), this), this.delayLoadState = 1, this._delayInfo = [], NN.removePendingData(this);
            const tN = this._meshes,
              ON = tN.length;
            for (let NN = 0; NN < ON; NN++) this._applyToMesh(tN[NN]);
            nN && nN()
          } catch (eN) {
            NN.removePendingData(this), NN.pC || rN.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${eN}`)
          }
        })())
      }
      toLeftHanded() {
        const NN = this.WuN(!1);
        if (null != NN && NN.length > 0) {
          for (let nN = 0; nN < NN.length; nN += 3) {
            const eN = NN[nN + 0];
            NN[nN + 0] = NN[nN + 2], NN[nN + 2] = eN
          }
          this.setIndices(NN)
        }
        const nN = this.getVerticesData(uN.i.PositionKind, !1);
        if (null != nN && nN.length > 0) {
          for (let NN = 0; NN < nN.length; NN += 3) nN[NN + 2] = -nN[NN + 2];
          this.setVerticesData(uN.i.PositionKind, nN, !1)
        }
        const eN = this.getVerticesData(uN.i.NormalKind, !1);
        if (null != eN && eN.length > 0) {
          for (let NN = 0; NN < eN.length; NN += 3) eN[NN + 2] = -eN[NN + 2];
          this.setVerticesData(uN.i.NormalKind, eN, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const NN = this.getVerticesData(uN.i.PositionKind);
        if (!NN || 0 === NN.length) return !1;
        for (let nN = 3 * this._positionsCache.length, eN = this._positionsCache.length; nN < NN.length; nN += 3, ++eN) this._positionsCache[eN] = tN.q.FromArray(NN, nN);
        for (let nN = 0, eN = 0; nN < NN.length; nN += 3, ++eN) this._positionsCache[eN].set(NN[0 + nN], NN[1 + nN], NN[2 + nN]);
        return this._positionsCache.length = NN.length / 3, this._positions = this._positionsCache, !0
      }
      pC() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const eN in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[eN]);
          this._vertexArrayObjects = {};
          const NN = this._meshes,
            nN = NN.length;
          for (let eN = 0; eN < nN; eN++) NN[eN]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const NN = this._meshes,
          nN = NN.length;
        let eN;
        for (eN = 0; eN < nN; eN++) this.releaseForMesh(NN[eN]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const tN in this._vertexBuffers) this._vertexBuffers[tN].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const NN = this._parentContainer.geometries.indexOf(this);
          NN > -1 && this._parentContainer.geometries.splice(NN, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(NN) {
        const nN = new hN(NN, this._scene),
          eN = this.WuN(void 0, !0);
        eN && nN.setIndices(eN);
        let tN, ON = !1;
        for (tN in this._vertexBuffers) {
          const NN = this.getVertexBuffer(tN),
            eN = NN.getData();
          if (!eN) continue;
          const VN = NN.isUpdatable(),
            KN = NN.getSize(),
            {
              type: HN,
              byteOffset: FN,
              byteStride: fN,
              normalized: rN
            } = NN;
          ON = ON || VN;
          let dN = this._totalVertices;
          if (NN.getIsInstanced()) {
            let NN;
            NN = eN instanceof Array ? 4 * eN.length : eN.byteLength, dN = NN / fN
          }
          const LN = (0, TN.v)(eN, KN, HN, FN, fN, dN, !0),
            BN = new uN.i(this._engine, LN, tN, {
              updatable: VN,
              useBytes: !1,
              stride: KN,
              size: KN,
              offset: 0,
              type: HN,
              normalized: rN,
              takeBufferOwnership: !0,
              instanced: NN.getIsInstanced()
            });
          nN.setVerticesBuffer(BN, dN)
        }
        for (tN in nN._updatable = ON, nN.delayLoadState = this.delayLoadState, nN.delayLoadingFile = this.delayLoadingFile, nN._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) nN._delayInfo = nN._delayInfo || [], nN._delayInfo.push(tN);
        return nN._boundingInfo = new FN.c(this._extend.minimum, this._extend.maximum), nN
      }
      serialize() {
        const NN = {};
        return NN.id = this.id, NN.uniqueId = this.uniqueId, NN.updatable = this._updatable, dN.c && dN.c.HasTags(this) && (NN.tags = dN.c.GetTags(this)), NN
      }
      _toNumberArray(NN) {
        return Array.isArray(NN) ? NN : Array.prototype.slice.call(NN)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const NN in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, NN) && (this._vertexBuffers[NN]._buffer._data = null)
      }
      serializeVerticeData() {
        const NN = this.serialize();
        return this.isVerticesDataPresent(uN.i.PositionKind) && (NN.positions = this._toNumberArray(this.getVerticesData(uN.i.PositionKind)), this.isVertexBufferUpdatable(uN.i.PositionKind) && (NN.positionsUpdatable = !0)), this.isVerticesDataPresent(uN.i.NormalKind) && (NN.normals = this._toNumberArray(this.getVerticesData(uN.i.NormalKind)), this.isVertexBufferUpdatable(uN.i.NormalKind) && (NN.normalsUpdatable = !0)), this.isVerticesDataPresent(uN.i.TangentKind) && (NN.tangents = this._toNumberArray(this.getVerticesData(uN.i.TangentKind)), this.isVertexBufferUpdatable(uN.i.TangentKind) && (NN.tangentsUpdatable = !0)), this.isVerticesDataPresent(uN.i.UVKind) && (NN.uvs = this._toNumberArray(this.getVerticesData(uN.i.UVKind)), this.isVertexBufferUpdatable(uN.i.UVKind) && (NN.uvsUpdatable = !0)), this.isVerticesDataPresent(uN.i.UV2Kind) && (NN.uvs2 = this._toNumberArray(this.getVerticesData(uN.i.UV2Kind)), this.isVertexBufferUpdatable(uN.i.UV2Kind) && (NN.uvs2Updatable = !0)), this.isVerticesDataPresent(uN.i.UV3Kind) && (NN.uvs3 = this._toNumberArray(this.getVerticesData(uN.i.UV3Kind)), this.isVertexBufferUpdatable(uN.i.UV3Kind) && (NN.uvs3Updatable = !0)), this.isVerticesDataPresent(uN.i.UV4Kind) && (NN.uvs4 = this._toNumberArray(this.getVerticesData(uN.i.UV4Kind)), this.isVertexBufferUpdatable(uN.i.UV4Kind) && (NN.uvs4Updatable = !0)), this.isVerticesDataPresent(uN.i.UV5Kind) && (NN.uvs5 = this._toNumberArray(this.getVerticesData(uN.i.UV5Kind)), this.isVertexBufferUpdatable(uN.i.UV5Kind) && (NN.uvs5Updatable = !0)), this.isVerticesDataPresent(uN.i.UV6Kind) && (NN.uvs6 = this._toNumberArray(this.getVerticesData(uN.i.UV6Kind)), this.isVertexBufferUpdatable(uN.i.UV6Kind) && (NN.uvs6Updatable = !0)), this.isVerticesDataPresent(uN.i.ColorKind) && (NN.colors = this._toNumberArray(this.getVerticesData(uN.i.ColorKind)), this.isVertexBufferUpdatable(uN.i.ColorKind) && (NN.colorsUpdatable = !0)), this.isVerticesDataPresent(uN.i.MatricesIndicesKind) && (NN.matricesIndices = this._toNumberArray(this.getVerticesData(uN.i.MatricesIndicesKind)), NN.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(uN.i.MatricesIndicesKind) && (NN.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(uN.i.MatricesWeightsKind) && (NN.matricesWeights = this._toNumberArray(this.getVerticesData(uN.i.MatricesWeightsKind)), this.isVertexBufferUpdatable(uN.i.MatricesWeightsKind) && (NN.matricesWeightsUpdatable = !0)), NN.indices = this._toNumberArray(this.WuN()), NN
      }
      static ExtractFromMesh(NN, nN) {
        const eN = NN._geometry;
        return eN ? eN.copy(nN) : null
      }
      static RandomId() {
        return fN.l.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(NN, nN) {
        for (let eN = 0; eN < nN.geometries.length; eN++)
          if (nN.geometries[eN]._loadedUniqueId === NN) return nN.geometries[eN];
        return null
      }
      static _ImportGeometry(NN, nN) {
        const eN = nN.UW(),
          tN = NN.geometryUniqueId,
          VN = NN.geometryId;
        if (tN || VN) {
          const NN = tN ? this._GetGeometryByLoadedUniqueId(tN, eN) : eN.getGeometryById(VN);
          NN && NN.applyToMesh(nN)
        } else if (NN instanceof ArrayBuffer) {
          const eN = nN._binaryInfo;
          if (eN.positionsAttrDesc && eN.positionsAttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.positionsAttrDesc.offset, eN.positionsAttrDesc.count);
            nN.setVerticesData(uN.i.PositionKind, tN, !1)
          }
          if (eN.normalsAttrDesc && eN.normalsAttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.normalsAttrDesc.offset, eN.normalsAttrDesc.count);
            nN.setVerticesData(uN.i.NormalKind, tN, !1)
          }
          if (eN.tangetsAttrDesc && eN.tangetsAttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.tangetsAttrDesc.offset, eN.tangetsAttrDesc.count);
            nN.setVerticesData(uN.i.TangentKind, tN, !1)
          }
          if (eN.uvsAttrDesc && eN.uvsAttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.uvsAttrDesc.offset, eN.uvsAttrDesc.count);
            if (jN.d)
              for (let NN = 1; NN < tN.length; NN += 2) tN[NN] = 1 - tN[NN];
            nN.setVerticesData(uN.i.UVKind, tN, !1)
          }
          if (eN.uvs2AttrDesc && eN.uvs2AttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.uvs2AttrDesc.offset, eN.uvs2AttrDesc.count);
            if (jN.d)
              for (let NN = 1; NN < tN.length; NN += 2) tN[NN] = 1 - tN[NN];
            nN.setVerticesData(uN.i.UV2Kind, tN, !1)
          }
          if (eN.uvs3AttrDesc && eN.uvs3AttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.uvs3AttrDesc.offset, eN.uvs3AttrDesc.count);
            if (jN.d)
              for (let NN = 1; NN < tN.length; NN += 2) tN[NN] = 1 - tN[NN];
            nN.setVerticesData(uN.i.UV3Kind, tN, !1)
          }
          if (eN.uvs4AttrDesc && eN.uvs4AttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.uvs4AttrDesc.offset, eN.uvs4AttrDesc.count);
            if (jN.d)
              for (let NN = 1; NN < tN.length; NN += 2) tN[NN] = 1 - tN[NN];
            nN.setVerticesData(uN.i.UV4Kind, tN, !1)
          }
          if (eN.uvs5AttrDesc && eN.uvs5AttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.uvs5AttrDesc.offset, eN.uvs5AttrDesc.count);
            if (jN.d)
              for (let NN = 1; NN < tN.length; NN += 2) tN[NN] = 1 - tN[NN];
            nN.setVerticesData(uN.i.UV5Kind, tN, !1)
          }
          if (eN.uvs6AttrDesc && eN.uvs6AttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.uvs6AttrDesc.offset, eN.uvs6AttrDesc.count);
            if (jN.d)
              for (let NN = 1; NN < tN.length; NN += 2) tN[NN] = 1 - tN[NN];
            nN.setVerticesData(uN.i.UV6Kind, tN, !1)
          }
          if (eN.colorsAttrDesc && eN.colorsAttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.colorsAttrDesc.offset, eN.colorsAttrDesc.count);
            nN.setVerticesData(uN.i.ColorKind, tN, !1, eN.colorsAttrDesc.stride)
          }
          if (eN.matricesIndicesAttrDesc && eN.matricesIndicesAttrDesc.count > 0) {
            const tN = new Int32Array(NN, eN.matricesIndicesAttrDesc.offset, eN.matricesIndicesAttrDesc.count),
              ON = [];
            for (let NN = 0; NN < tN.length; NN++) {
              const nN = tN[NN];
              ON.push(255 & nN), ON.push((65280 & nN) >> 8), ON.push((16711680 & nN) >> 16), ON.push(nN >> 24 & 255)
            }
            nN.setVerticesData(uN.i.MatricesIndicesKind, ON, !1)
          }
          if (eN.matricesIndicesExtraAttrDesc && eN.matricesIndicesExtraAttrDesc.count > 0) {
            const tN = new Int32Array(NN, eN.matricesIndicesExtraAttrDesc.offset, eN.matricesIndicesExtraAttrDesc.count),
              ON = [];
            for (let NN = 0; NN < tN.length; NN++) {
              const nN = tN[NN];
              ON.push(255 & nN), ON.push((65280 & nN) >> 8), ON.push((16711680 & nN) >> 16), ON.push(nN >> 24 & 255)
            }
            nN.setVerticesData(uN.i.MatricesIndicesExtraKind, ON, !1)
          }
          if (eN.matricesWeightsAttrDesc && eN.matricesWeightsAttrDesc.count > 0) {
            const tN = new Float32Array(NN, eN.matricesWeightsAttrDesc.offset, eN.matricesWeightsAttrDesc.count);
            nN.setVerticesData(uN.i.MatricesWeightsKind, tN, !1)
          }
          if (eN.indicesAttrDesc && eN.indicesAttrDesc.count > 0) {
            const tN = new Int32Array(NN, eN.indicesAttrDesc.offset, eN.indicesAttrDesc.count);
            nN.setIndices(tN, null)
          }
          if (eN.subMeshesAttrDesc && eN.subMeshesAttrDesc.count > 0) {
            const tN = new Int32Array(NN, eN.subMeshesAttrDesc.offset, 5 * eN.subMeshesAttrDesc.count);
            nN.vy = [];
            for (let NN = 0; NN < eN.subMeshesAttrDesc.count; NN++) {
              const eN = tN[5 * NN + 0],
                ON = tN[5 * NN + 1],
                VN = tN[5 * NN + 2],
                uN = tN[5 * NN + 3],
                HN = tN[5 * NN + 4];
              KN.d.AddToMesh(eN, ON, VN, uN, HN, nN)
            }
          }
        } else if (NN.positions && NN.normals && NN.indices) {
          if (nN.setVerticesData(uN.i.PositionKind, NN.positions, NN.positions._updatable || NN.positionsUpdatable), nN.setVerticesData(uN.i.NormalKind, NN.normals, NN.normals._updatable || NN.normalsUpdatable), NN.tangents && nN.setVerticesData(uN.i.TangentKind, NN.tangents, NN.tangents._updatable || NN.tangentsUpdatable), NN.uvs && nN.setVerticesData(uN.i.UVKind, NN.uvs, NN.uvs._updatable || NN.uvsUpdatable), NN.uvs2 && nN.setVerticesData(uN.i.UV2Kind, NN.uvs2, NN.uvs2._updatable || NN.uvs2Updatable), NN.uvs3 && nN.setVerticesData(uN.i.UV3Kind, NN.uvs3, NN.uvs3._updatable || NN.uvs3Updatable), NN.uvs4 && nN.setVerticesData(uN.i.UV4Kind, NN.uvs4, NN.uvs4._updatable || NN.uvs4Updatable), NN.uvs5 && nN.setVerticesData(uN.i.UV5Kind, NN.uvs5, NN.uvs5._updatable || NN.uvs5Updatable), NN.uvs6 && nN.setVerticesData(uN.i.UV6Kind, NN.uvs6, NN.uvs6._updatable || NN.uvs6Updatable), NN.colors && nN.setVerticesData(uN.i.ColorKind, ON.f.CheckColors4(NN.colors, NN.positions.length / 3), NN.colors._updatable), NN.matricesIndices)
            if (NN.matricesIndices._isExpanded || NN.matricesIndicesExpanded) delete NN.matricesIndices._isExpanded, delete NN.matricesIndicesExpanded, nN.setVerticesData(uN.i.MatricesIndicesKind, NN.matricesIndices, NN.matricesIndices._updatable || NN.matricesIndicesUpdatable);
            else {
              const eN = [];
              for (let nN = 0; nN < NN.matricesIndices.length; nN++) {
                const tN = NN.matricesIndices[nN];
                eN.push(255 & tN), eN.push((65280 & tN) >> 8), eN.push((16711680 & tN) >> 16), eN.push(tN >> 24 & 255)
              }
              nN.setVerticesData(uN.i.MatricesIndicesKind, eN, NN.matricesIndices._updatable || NN.matricesIndicesUpdatable)
            } if (NN.matricesIndicesExtra)
            if (NN.matricesIndicesExtraExpanded || NN.matricesIndicesExtra._isExpanded) delete NN.matricesIndices._isExpanded, delete NN.matricesIndicesExtraExpanded, nN.setVerticesData(uN.i.MatricesIndicesExtraKind, NN.matricesIndicesExtra, NN.matricesIndicesExtra._updatable || NN.matricesIndicesExtraUpdatable);
            else {
              const eN = [];
              for (let nN = 0; nN < NN.matricesIndicesExtra.length; nN++) {
                const tN = NN.matricesIndicesExtra[nN];
                eN.push(255 & tN), eN.push((65280 & tN) >> 8), eN.push((16711680 & tN) >> 16), eN.push(tN >> 24 & 255)
              }
              nN.setVerticesData(uN.i.MatricesIndicesExtraKind, eN, NN.matricesIndicesExtra._updatable || NN.matricesIndicesExtraUpdatable)
            } NN.matricesWeights && (hN._CleanMatricesWeights(NN, nN), nN.setVerticesData(uN.i.MatricesWeightsKind, NN.matricesWeights, NN.matricesWeights._updatable)), NN.matricesWeightsExtra && nN.setVerticesData(uN.i.MatricesWeightsExtraKind, NN.matricesWeightsExtra, NN.matricesWeights._updatable), nN.setIndices(NN.indices, null)
        }
        if (NN.vy) {
          nN.vy = [];
          for (let eN = 0; eN < NN.vy.length; eN++) {
            const tN = NN.vy[eN];
            KN.d.AddToMesh(tN.materialIndex, tN.verticesStart, tN.verticesCount, tN.indexStart, tN.indexCount, nN)
          }
        }
        nN._shouldGenerateFlatShading && (nN.convertToFlatShadedMesh(), nN._shouldGenerateFlatShading = !1), nN.computeWorldMatrix(!0), eN.onMeshImportedObservable.notifyObservers(nN)
      }
      static _CleanMatricesWeights(NN, nN) {
        const eN = .001;
        if (!HN.c.CleanBoneMatrixWeights) return;
        let tN;
        if (!(NN.skeletonId > -1)) return;
        {
          const eN = nN.UW().getLastSkeletonById(NN.skeletonId);
          if (!eN) return;
          tN = eN.bones.length
        }
        const ON = nN.getVerticesData(uN.i.MatricesIndicesKind),
          VN = nN.getVerticesData(uN.i.MatricesIndicesExtraKind),
          KN = NN.matricesWeights,
          FN = NN.matricesWeightsExtra,
          fN = NN.numBoneInfluencer,
          rN = KN.length;
        for (let uN = 0; uN < rN; uN += 4) {
          let NN = 0,
            nN = -1;
          for (let tN = 0; tN < 4; tN++) {
            const ON = KN[uN + tN];
            NN += ON, ON < eN && nN < 0 && (nN = tN)
          }
          if (FN)
            for (let tN = 0; tN < 4; tN++) {
              const ON = FN[uN + tN];
              NN += ON, ON < eN && nN < 0 && (nN = tN + 4)
            }
          if ((nN < 0 || nN > fN - 1) && (nN = fN - 1), NN > eN) {
            const nN = 1 / NN;
            for (let NN = 0; NN < 4; NN++) KN[uN + NN] *= nN;
            if (FN)
              for (let NN = 0; NN < 4; NN++) FN[uN + NN] *= nN
          } else nN >= 4 ? (FN[uN + nN - 4] = 1 - NN, VN[uN + nN - 4] = tN) : (KN[uN + nN] = 1 - NN, ON[uN + nN] = tN)
        }
        nN.setVerticesData(uN.i.MatricesIndicesKind, ON), NN.matricesWeightsExtra && nN.setVerticesData(uN.i.MatricesIndicesExtraKind, VN)
      }
      static Parse(NN, nN, eN) {
        const ON = new hN(NN.id, nN, void 0, NN.updatable);
        return ON._loadedUniqueId = NN.uniqueId, dN.c && dN.c.AddTagsTo(ON, NN.tags), NN.delayLoadingFile ? (ON.delayLoadState = 4, ON.delayLoadingFile = eN + NN.delayLoadingFile, ON._boundingInfo = new FN.c(tN.q.FromArray(NN.boundingBoxMinimum), tN.q.FromArray(NN.boundingBoxMaximum)), ON._delayInfo = [], NN.hasUVs && ON._delayInfo.push(uN.i.UVKind), NN.hasUVs2 && ON._delayInfo.push(uN.i.UV2Kind), NN.hasUVs3 && ON._delayInfo.push(uN.i.UV3Kind), NN.hasUVs4 && ON._delayInfo.push(uN.i.UV4Kind), NN.hasUVs5 && ON._delayInfo.push(uN.i.UV5Kind), NN.hasUVs6 && ON._delayInfo.push(uN.i.UV6Kind), NN.hasColors && ON._delayInfo.push(uN.i.ColorKind), NN.hasMatricesIndices && ON._delayInfo.push(uN.i.MatricesIndicesKind), NN.hasMatricesWeights && ON._delayInfo.push(uN.i.MatricesWeightsKind), ON._delayLoadingFunction = VN.b.ImportVertexData) : VN.b.ImportVertexData(NN, ON), nN.pushGeometry(ON, !0), ON
      }
    }
  },
  45220: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => rN,
      e: () => BN
    });
    var tN = eN(41256),
      ON = eN(42991),
      VN = eN(45202),
      uN = eN(45169),
      KN = eN(42986),
      HN = eN(45208),
      FN = eN(44917),
      fN = eN(41304);
    class rN extends VN.d {
      constructor(NN, nN) {
        super(NN, nN.UW()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, nN.NtN(this), this._sourceMesh = nN, this._unIndexed = nN._unIndexed, this.position.bS(nN.position), this.rotation.bS(nN.rotation), this.pr.bS(nN.pr), nN.rotationQuaternion && (this.rotationQuaternion = nN.rotationQuaternion.clone()), this.animations = nN.animations.slice();
        for (const eN of nN.getAnimationRanges()) null != eN && this.createAnimationRange(eN.name, eN.from, eN.to);
        if (this.infiniteDistance = nN.infiniteDistance, this.setPivotMatrix(nN.getPivotMatrix()), nN.skeleton || nN.morphTargetManager || !nN.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const NN = nN.L_();
          this.buildBoundingInfo(NN.minimum, NN.maximum)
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
      set receiveShadows(NN) {
        this._sourceMesh?.receiveShadows !== NN && ON.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(NN) {
        this._sourceMesh?.material !== NN && ON.c.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(NN) {
        this._sourceMesh?.visibility !== NN && ON.c.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(NN) {
        this._sourceMesh?.skeleton !== NN && ON.c.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(NN) {
        this._sourceMesh && NN !== this._sourceMesh.renderingGroupId && ON.c.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(NN) {
        this._sourceMesh && NN !== this._sourceMesh.meshBlendingTag && ON.c.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get LfN() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(NN) {
        return this._sourceMesh.createInstance(NN)
      }
      isReady() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(NN, !0)
      }
      getVerticesData(NN, nN, eN) {
        return this._sourceMesh.getVerticesData(NN, nN, eN)
      }
      copyVerticesData(NN, nN) {
        this._sourceMesh.copyVerticesData(NN, nN)
      }
      getVertexBuffer(NN, nN) {
        return this._sourceMesh.getVertexBuffer(NN, nN)
      }
      setVerticesData(NN, nN, eN, tN) {
        return this.LfN && this.LfN.setVerticesData(NN, nN, eN, tN), this.LfN
      }
      updateVerticesData(NN, nN, eN, tN) {
        return this.LfN && this.LfN.updateVerticesData(NN, nN, eN, tN), this.LfN
      }
      setIndices(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.LfN && this.LfN.setIndices(NN, nN), this.LfN
      }
      isVerticesDataPresent(NN) {
        return this._sourceMesh.isVerticesDataPresent(NN)
      }
      WuN() {
        return this._sourceMesh.WuN()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let NN, nN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          eN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.L_().isLocked) return this;
        NN = "object" === typeof nN ? nN : {
          applySkeleton: nN,
          applyMorph: eN
        };
        const tN = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(NN, null, FN.i.PositionKind), tN), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(NN, nN) {
        if (super._activate(NN, nN), this._sourceMesh.vy || ON.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, NN), nN) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== HN.f.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new tN.d);
          const NN = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, tN.m.AB[7].bS(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.bS(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.bS(tN.m.AB[7]), this._currentLOD._masterMesh = NN, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get zW() {
        return !0
      }
      getLOD(NN) {
        if (!NN) return this;
        const nN = this.LfN.getLODLevels();
        if (nN && 0 !== nN.length) {
          const nN = this.L_();
          this._currentLOD = this.LfN.getLOD(NN, nN.xFN)
        } else this._currentLOD = this.LfN;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(NN) {
        return this.LfN._preActivateForIntermediateRendering(NN)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.vy)
          for (let NN = 0; NN < this._sourceMesh.vy.length; NN++) this._sourceMesh.vy[NN].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.L_().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const tN = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(NN);
        if (KN.d.DeepCopy(this, tN, ["name", "vy", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "LfN", "zW", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "dfN", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "JfN", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), nN && (tN.parent = nN), !eN)
          for (let ON = 0; ON < this.UW().meshes.length; ON++) {
            const NN = this.UW().meshes[ON];
            NN.parent === this && NN.clone(NN.name, tN)
          }
        return tN.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(tN), tN
      }
      dispose(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.ttN(this), super.dispose(NN, nN)
      }
      _serializeAsParent(NN) {
        super._serializeAsParent(NN), NN.parentId = this._sourceMesh.uniqueId, NN.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const tN = this.clone("Clone of " + (this.name || this.id), NN || this.parent, !0, nN && nN.newSourcedMesh);
        tN && eN && eN(this, tN);
        for (const ON of this.getChildTransformNodes(!0)) ON.instantiateHierarchy(tN, nN, eN);
        return tN
      }
    }
    let dN = !1;

    function LN(NN, nN, eN, tN, ON) {
      for (let VN = 0; VN < nN.length; VN++) {
        const uN = NN[nN[VN]] ?? 0,
          KN = ON + eN[VN];
        uN.toArray ? uN.toArray(tN, KN) : uN.copyToArray ? uN.copyToArray(tN, KN) : tN[KN] = uN
      }
    }

    function BN() {
      dN || (dN = !0, uN.c._instancedMeshFactory = (NN, nN) => {
        const eN = new rN(NN, nN);
        if (nN.r_) {
          eN.r_ = {};
          for (const NN in nN.r_) eN.r_[NN] = nN.r_[NN]
        }
        return eN
      }, uN.c.prototype.f_ = function(NN, nN) {
        if (!this.r_) {
          this.r_ = {};
          for (const NN of this.instances) NN.r_ = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.zB().getCaps().vertexArrayObject ? {} : void 0
        }), this.r_[NN] = null, this._userInstancedBuffersStorage.strides[NN] = nN;
        const eN = this._userInstancedBuffersStorage;
        eN.interleavedKinds = [], eN.interleavedOffsets = [], eN.interleavedRowStride = 0;
        for (const tN in eN.strides) eN.interleavedKinds.push(tN), eN.interleavedOffsets.push(eN.interleavedRowStride), eN.interleavedRowStride += eN.strides[tN];
        eN.interleavedData = new Float32Array(32 * eN.interleavedRowStride);
        for (const tN in eN.interleavedBuffers) eN.interleavedBuffers[tN].buffer.dispose();
        eN.interleavedBuffers = {}, eN.vertexBuffers[NN] = null;
        for (const tN of this.instances) tN.r_[NN] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, uN.c.prototype._processInstancedBuffers = function(NN, nN) {
        const eN = this._userInstancedBuffersStorage,
          tN = eN.interleavedRowStride;
        if (!tN) return;
        const ON = NN ? NN.length : 0,
          VN = (ON + 1) * tN;
        let uN = eN.interleavedData;
        if (uN.length < VN) {
          let NN = uN.length;
          for (; NN < VN;) NN *= 2;
          uN = eN.interleavedData = new Float32Array(NN)
        }
        const KN = eN.interleavedKinds,
          HN = eN.interleavedOffsets;
        let fN = 0;
        nN && (LN(this.r_, KN, HN, uN, fN), fN += tN);
        for (let FN = 0; FN < ON; FN++) LN(NN[FN].r_, KN, HN, uN, fN), fN += tN;
        let rN = "shared",
          dN = eN.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (rN = this._instanceDataStorage.engine.currentRenderPassId, eN.renderPasses || (eN.renderPasses = {}), eN.renderPasses[rN] || (eN.renderPasses[rN] = {}), dN = eN.renderPasses[rN]);
        const BN = eN.interleavedBuffers[rN];
        let jN = !BN || BN.data !== uN;
        for (let FN = 0; !jN && FN < KN.length; FN++) jN = !dN[KN[FN]];
        if (!jN) return void BN.buffer.updateDirectly(uN, 0);
        BN?.buffer.dispose();
        const TN = new FN.c(this.zB(), uN, !0, tN, !1, !0);
        for (let FN = 0; FN < KN.length; FN++) {
          const NN = KN[FN],
            nN = TN.createVertexBuffer(NN, HN[FN], eN.strides[NN]);
          nN.hashCode += nN.byteOffset * 2 ** 24, dN[NN] = nN
        }
        eN.interleavedBuffers[rN] = {
          buffer: TN,
          data: uN
        }, this._invalidateInstanceVertexArrayObject()
      }, uN.c.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const NN in this._userInstancedBuffersStorage.vertexArrayObjects) this.zB().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[NN]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, uN.c.prototype._disposeInstanceSpecificData = function() {
        for (const nN in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[nN].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const nN in this.r_) this._userInstancedBuffersStorage.vertexBuffers[nN] && this._userInstancedBuffersStorage.vertexBuffers[nN].dispose();
        const NN = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (NN) {
          for (const nN in NN) NN[nN].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.r_ = {}
      }, (0, fN.e)("BABYLON.InstancedMesh", rN))
    }
  },
  45169: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => zN,
      f: () => AN,
      j: () => lN
    });
    var tN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN = eN(41280),
      RN = eN(44874),
      XN = eN(44810),
      YN = eN(42986),
      gN = eN(44797),
      JN = eN(45177),
      iN = eN(44986),
      wN = eN(41256),
      ZN = eN(41365),
      bN = eN(44993),
      GN = eN(44917),
      sN = eN(45179),
      cN = eN(45187),
      oN = eN(45202),
      yN = eN(45069),
      CN = eN(45063),
      MN = eN(45142),
      DN = eN(45210),
      pN = eN(45193),
      vN = eN(44795),
      IN = eN(42991),
      SN = eN(41304),
      kN = eN(44658),
      UN = eN(44943);
    class QN {
      constructor(NN, nN) {
        this.distanceOrScreenCoverage = NN, this.mesh = nN
      }
    }
    class lN {}
    class xN {
      constructor() {
        this.batchCache = new PN(this), this.batchCacheReplacementModeInFrozenMode = new PN(this), this.instancesBufferSize = 2048
      }
    }
    class aN {
      constructor() {
        this.renderPasses = {}
      }
    }
    class PN {
      constructor(NN) {
        this.parent = NN, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class EN {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class mN {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const WN = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class zN extends oN.d {
      static _GetDefaultSideOrientation(NN) {
        return NN || zN.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(NN) {
        this._internalMeshDataInfo._useLODScreenCoverage = NN, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(NN) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== NN && (NN && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(GN.i.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(GN.i.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = NN, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new hN.c), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new hN.c), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new hN.c), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new hN.c), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new hN.c), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(NN) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(NN)
      }
      get dfN() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(NN) {
        this._internalMeshDataInfo._forcedInstanceCount = NN
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(NN) {
        this._internalMeshDataInfo._sideOrientation = NN, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === NN || !this._scene.useRightHandedSystem && 0 === NN
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(NN) {
        this.sideOrientation = NN, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(NN) {
        this._internalMeshDataInfo._overrideRenderingFillMode = NN
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(NN) {
        NN && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (NN.sideOrientation = null), this._setMaterial(NN)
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
      set isUnIndexed(NN) {
        this._unIndexed !== NN && (this._unIndexed = NN, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const NN = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return NN ? NN.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const NN = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return NN ? NN.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(NN) {
        this._instanceDataStorage.manualUpdate = NN
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(NN) {
        this._instanceDataStorage.previousManualUpdate = NN
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(NN) {
        this._instanceDataStorage.forceMatrixUpdates = NN
      }
      _copySource(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ON = this.UW();
        if (NN._geometry && NN._geometry.applyToMesh(this), YN.d.DeepCopy(NN, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "dfN", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "zW", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "JfN", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = NN, ON.useClonedMeshMap && (NN._internalMeshDataInfo.meshMap || (NN._internalMeshDataInfo.meshMap = {}), NN._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = NN._originalBuilderSideOrientation, this._creationDataStorage = NN._creationDataStorage, NN._ranges) {
          const nN = NN._ranges;
          for (const NN in nN) Object.prototype.hasOwnProperty.call(nN, NN) && nN[NN] && this.createAnimationRange(NN, nN[NN].from, nN[NN].to)
        }
        if (NN.metadata && NN.metadata.clone ? this.metadata = NN.metadata.clone() : this.metadata = NN.metadata, this._internalMetadata = NN._internalMetadata, this.meshBlendingTag = NN.meshBlendingTag, gN.c && gN.c.HasTags(NN) && gN.c.AddTagsTo(this, gN.c.GetTags(NN, !0)), this.bJ(NN.isEnabled(!1)), this.parent = NN.parent, this.setPivotMatrix(NN.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + NN.id, this.material = NN.material, !nN) {
          const ON = NN.getDescendants(!0);
          for (let NN = 0; NN < ON.length; NN++) {
            const VN = ON[NN];
            VN._isMesh ? (WN.parent = this, WN.doNotCloneChildren = nN, WN.clonePhysicsImpostor = eN, WN.cloneThinInstances = tN, VN.clone(this.name + "." + VN.name, WN)) : VN.clone && VN.clone(this.name + "." + VN.name, this)
          }
        }
        if (NN.morphTargetManager && (this.morphTargetManager = NN.morphTargetManager), (0, kN.e)(ON.getPhysicsEngine)) {
          const nN = ON.getPhysicsEngine();
          if (eN && nN)
            if (1 === nN.getPluginVersion()) {
              const eN = nN.getImpostorForPhysicsObject(NN);
              eN && (this.physicsImpostor = eN.clone(this))
            } else 2 === nN.getPluginVersion() && NN.physicsBody && NN.physicsBody.clone(this)
        }
        for (let VN = 0; VN < ON.Sy.length; VN++) {
          const nN = ON.Sy[VN];
          nN.emitter === NN && nN.clone(nN.name, this)
        }
        if (this.skeleton = NN.skeleton, tN && (NN._thinInstanceDataStorage.matrixData ? (this.dtN("matrix", new Float32Array(NN._thinInstanceDataStorage.matrixData), 16, !NN._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = NN._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = NN._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = NN._thinInstanceDataStorage.matrixBufferSize, NN._userThinInstanceBuffersStorage)) {
          const nN = NN._userThinInstanceBuffersStorage;
          for (const NN in nN.data) this.dtN(NN, new Float32Array(nN.data[NN]), nN.strides[NN], !nN.vertexBuffers?.[NN]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[NN] = nN.sizes[NN]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(NN) {
        let nN, eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          VN = arguments.length > 4 ? arguments[4] : void 0,
          uN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(NN, eN), this._internalMeshDataInfo = new mN, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new EN, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = zN.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, eN = this.UW(), this._instanceDataStorage = new aN, this._instanceDataStorage.engine = eN.zB(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new xN), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (NN, nN, eN) => {
          NN && eN && (this._uniformBuffer ? this.transferToEffect(nN) : eN.bindOnlyWorldMatrix(nN))
        };
        let KN = !1;
        if (tN && void 0 === tN._addToSceneRootNodes) {
          const NN = tN;
          nN = NN.parent ?? null, ON = NN.source ?? null, VN = NN.doNotCloneChildren ?? !1, uN = NN.clonePhysicsImpostor ?? !0, KN = NN.cloneThinInstances ?? !1
        } else nN = tN;
        ON && this._copySource(ON, VN, uN, KN), null !== nN && (this.parent = nN), this._instanceDataStorage.hardwareInstancedRendering = this.zB().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = NN => {
          NN.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new hN.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), ON && ON.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const tN = 0 === this.getTotalVertices() || nN && nN.doNotInstantiate && (!0 === nN.doNotInstantiate || nN.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), NN || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        tN.parent = NN || this.parent, tN.position = this.position.clone(), tN.pr = this.pr.clone(), this.rotationQuaternion ? tN.rotationQuaternion = this.rotationQuaternion.clone() : tN.rotation = this.rotation.clone(), eN && eN(this, tN);
        for (const ON of this.getChildTransformNodes(!0)) "InstancedMesh" === ON.getClassName() && "Mesh" === tN.getClassName() && ON.LfN === this ? ON.instantiateHierarchy(tN, {
          doNotInstantiate: nN && nN.doNotInstantiate || !1,
          newSourcedMesh: tN
        }, eN) : ON.instantiateHierarchy(tN, nN, eN);
        return tN
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(NN) {
        let nN = super.toString(NN);
        if (nN += ", n vertices: " + this.getTotalVertices(), nN += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let eN = 0; eN < this.animations.length; eN++) nN += ", animation[0]: " + this.animations[eN].toString(NN);
        if (NN)
          if (this._geometry) {
            const NN = this.WuN(),
              eN = this.getVerticesData(GN.i.PositionKind);
            eN && NN && (nN += ", flat shading: " + (eN.length / 3 === NN.length ? "YES" : "NO"))
          } else nN += ", flat shading: UNKNOWN";
        return nN
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const NN of this.instances) NN._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const NN = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((nN, eN) => nN.distanceOrScreenCoverage < eN.distanceOrScreenCoverage ? NN : nN.distanceOrScreenCoverage > eN.distanceOrScreenCoverage ? -NN : 0))
      }
      addLODLevel(NN, nN) {
        if (nN && nN._masterMesh) return IN.c.Warn("You cannot use a mesh as LOD level twice"), this;
        const eN = new QN(NN, nN);
        return this._internalMeshDataInfo._LODLevels.push(eN), nN && (nN._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(NN) {
        const nN = this._internalMeshDataInfo;
        for (let eN = 0; eN < nN._LODLevels.length; eN++) {
          const tN = nN._LODLevels[eN];
          if (tN.distanceOrScreenCoverage === NN) return tN.mesh
        }
        return null
      }
      removeLODLevel(NN) {
        const nN = this._internalMeshDataInfo;
        for (let eN = 0; eN < nN._LODLevels.length; eN++) nN._LODLevels[eN].mesh === NN && (nN._LODLevels.splice(eN, 1), NN && (NN._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(NN, nN) {
        const eN = this._internalMeshDataInfo;
        if (!eN._LODLevels || 0 === eN._LODLevels.length) return this;
        const tN = nN || this.L_().xFN,
          ON = NN.mode === iN.d.ORTHOGRAPHIC_CAMERA ? NN.minZ : tN.centerWorld.subtract(NN.globalPosition).length();
        let VN = ON,
          uN = 1;
        if (eN._useLODScreenCoverage) {
          const nN = NN.screenArea;
          let eN = tN.radiusWorld * NN.minZ / ON;
          eN = eN * eN * Math.PI, VN = eN / nN, uN = -1
        }
        if (uN * eN._LODLevels[eN._LODLevels.length - 1].distanceOrScreenCoverage > uN * VN) return this.onLODLevelSelection && this.onLODLevelSelection(VN, this, this), this;
        for (let KN = 0; KN < eN._LODLevels.length; KN++) {
          const NN = eN._LODLevels[KN];
          if (uN * NN.distanceOrScreenCoverage < uN * VN) {
            if (NN.mesh) {
              if (4 === NN.mesh.delayLoadState) return NN.mesh._checkDelayState(), this;
              if (2 === NN.mesh.delayLoadState) return this;
              NN.mesh._preActivate(), NN.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(VN, this, NN.mesh), NN.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(VN, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(NN, nN, eN, tN) {
        if (!this._geometry) return null;
        let ON = tN ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[NN]?.getFloatData(this.instances.length + 1, eN || nN && 1 !== this._geometry.meshes.length);
        return ON || (ON = this._geometry.getVerticesData(NN, nN, eN)), ON
      }
      copyVerticesData(NN, nN) {
        this._geometry && this._geometry.copyVerticesData(NN, nN)
      }
      getVertexBuffer(NN, nN) {
        return this._geometry ? (nN ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[NN]) ?? this._geometry.getVertexBuffer(NN) : null
      }
      isVerticesDataPresent(NN, nN) {
        return this._geometry ? !nN && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[NN] || this._geometry.isVerticesDataPresent(NN) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(NN)
      }
      isVertexBufferUpdatable(NN, nN) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(NN);
        if (!nN) {
          const nN = this._userInstancedBuffersStorage?.vertexBuffers[NN];
          if (nN) return nN.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(NN)
      }
      getVerticesDataKinds(NN) {
        if (!this._geometry) {
          const NN = [];
          if (this._delayInfo)
            for (const nN of this._delayInfo) NN.push(nN);
          return NN
        }
        const nN = this._geometry.getVerticesDataKinds();
        if (!NN && this._userInstancedBuffersStorage)
          for (const eN in this._userInstancedBuffersStorage.vertexBuffers) - 1 === nN.indexOf(eN) && nN.push(eN);
        return nN
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      WuN(NN, nN) {
        return this._geometry ? this._geometry.WuN(NN, nN) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(NN)) return !1;
        if (!this.vy || 0 === this.vy.length) return !0;
        if (!NN) return !0;
        const eN = this.zB(),
          tN = this.UW(),
          ON = nN || eN.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const VN = this.material || tN.defaultMaterial;
        if (VN)
          if (VN._storeEffectOnSubMeshes)
            for (const KN of this.vy) {
              const NN = KN.ej();
              if (NN)
                if (NN._storeEffectOnSubMeshes) {
                  if (!NN.isReadyForSubMesh(this, KN, ON)) return !1
                } else if (!NN.isReady(this, ON)) return !1
            } else if (!VN.isReady(this, ON)) return !1;
        const uN = eN.currentRenderPassId;
        for (const KN of this.lightSources) {
          const NN = KN.getShadowGenerators();
          if (!NN) continue;
          const nN = NN.values();
          for (let tN = nN.next(); !0 !== tN.done; tN = nN.next()) {
            const NN = tN.value;
            if (NN && (!NN.getShadowMap()?.renderList || NN.getShadowMap()?.renderList && -1 !== NN.getShadowMap()?.renderList?.indexOf(this))) {
              const nN = NN.getShadowMap().renderPassIds ?? [eN.currentRenderPassId];
              for (let tN = 0; tN < nN.length; ++tN) {
                eN.currentRenderPassId = nN[tN];
                for (const nN of this.vy)
                  if (!NN.isReady(nN, ON, nN.ej()?.needAlphaBlendingForMesh(this) ?? !1)) return eN.currentRenderPassId = uN, !1
              }
              eN.currentRenderPassId = uN
            }
          }
        }
        for (const KN of this._internalMeshDataInfo._LODLevels)
          if (KN.mesh && !KN.mesh.isReady(ON)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      tj() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(NN) {
        this._instanceDataStorage.overridenInstanceCount = NN
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const NN = this._instanceDataStorage.engine.currentRenderPassId;
        let nN = this._instanceDataStorage.renderPasses[NN];
        return nN || (nN = new xN, this._instanceDataStorage.renderPasses[NN] = nN), nN
      }
      _preActivate() {
        const NN = this._internalMeshDataInfo,
          nN = this.UW().getRenderId();
        return NN._preActivateId === nN || (NN._preActivateId = nN, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(NN) {
        const nN = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return nN.visibleInstances && (nN.visibleInstances.intermediateDefaultRenderId = NN), this
      }
      _registerInstanceForRenderId(NN, nN) {
        const eN = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return eN.visibleInstances || (eN.visibleInstances = {
          defaultRenderId: nN,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), eN.visibleInstances[nN] || (void 0 === eN.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete eN.visibleInstances[eN.previousRenderId], eN.previousRenderId = nN, eN.visibleInstances[nN] = new Array), eN.visibleInstances[nN].push(NN), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.nj || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let NN, nN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          eN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.L_().isLocked) return this;
        NN = "object" === typeof nN ? nN : {
          applySkeleton: nN,
          applyMorph: eN
        };
        const tN = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(NN, null, GN.i.PositionKind), tN), this
      }
      _createGlobalSubMesh(NN) {
        const nN = this.getTotalVertices();
        if (!nN || !this.WuN()) return null;
        if (this.vy && this.vy.length > 0) {
          const eN = this.WuN();
          if (!eN) return null;
          const tN = eN.length;
          let ON = !1;
          if (NN) ON = !0;
          else
            for (const NN of this.vy) {
              if (NN.indexStart + NN.indexCount > tN) {
                ON = !0;
                break
              }
              if (NN.verticesStart + NN.verticesCount > nN) {
                ON = !0;
                break
              }
            }
          if (!ON) return this.vy[0]
        }
        return this.releaseSubMeshes(), new yN.d(0, 0, nN, 0, this.getTotalIndices() || (this.isUnIndexed ? nN : 0), this)
      }
      subdivide(NN) {
        if (NN < 1) return;
        const nN = this.getTotalIndices();
        let eN = nN / NN | 0,
          tN = 0;
        for (; eN % 3 !== 0;) eN++;
        this.releaseSubMeshes();
        for (let ON = 0; ON < NN && !(tN >= nN); ON++) yN.d.CreateFromIndices(0, tN, tN + eN >= nN ? nN - tN : eN, this, void 0, !1), tN += eN;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(NN, nN, eN, tN);
        else {
          const tN = new sN.b;
          tN.set(nN, NN);
          const ON = this.UW();
          new cN.c(cN.c.RandomId(), ON, tN, eN, this)
        }
        return this
      }
      removeVerticesData(NN) {
        this._geometry && this._geometry.removeVerticesData(NN)
      }
      markVerticesDataAsUpdatable(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eN = this.getVertexBuffer(NN);
        eN && eN.isUpdatable() !== nN && this.setVerticesData(NN, this.getVerticesData(NN), nN)
      }
      setVerticesBuffer(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = cN.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(NN, eN, nN), this
      }
      updateVerticesData(NN, nN, eN, tN) {
        return this._geometry ? (tN ? (this.makeGeometryUnique(), this.updateVerticesData(NN, nN, eN, !1)) : this._geometry.updateVerticesData(NN, nN, eN), this) : this
      }
      updateMeshPositions(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eN = this.getVerticesData(GN.i.PositionKind);
        if (!eN) return this;
        if (NN(eN), this.updateVerticesData(GN.i.PositionKind, eN, !1, !1), nN) {
          const NN = this.WuN(),
            nN = this.getVerticesData(GN.i.NormalKind);
          if (!nN) return this;
          sN.b.ComputeNormals(eN, NN, nN), this.updateVerticesData(GN.i.NormalKind, nN, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const NN = this._geometry,
          nN = this._geometry.copy(cN.c.RandomId());
        return NN.releaseForMesh(this, !0), nN.applyToMesh(this), this
      }
      setIndexBuffer(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ON = this._geometry;
        ON || (ON = new cN.c(cN.c.RandomId(), this.UW(), void 0, void 0, this)), ON.setIndexBuffer(NN, nN, eN, tN)
      }
      setIndices(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(NN, nN, eN, tN);
        else {
          const tN = new sN.b;
          tN.indices = NN;
          const ON = this.UW();
          new cN.c(cN.c.RandomId(), ON, tN, eN, this, nN)
        }
        return this
      }
      updateIndices(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(NN, nN, eN), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(NN, nN, eN) {
        let tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const ON = this.UW().zB();
        let VN;
        if (this._unIndexed)
          if (this._getRenderingFillMode(eN) === CN.c.WireFrameFillMode) VN = NN._getLinesIndexBuffer(this.WuN(), ON);
          else VN = null;
        else switch (this._getRenderingFillMode(eN)) {
          case CN.c.PointFillMode:
            VN = null;
            break;
          case CN.c.WireFrameFillMode:
            VN = NN._getLinesIndexBuffer(this.WuN(), ON);
            break;
          default:
          case CN.c.TriangleFillMode:
            VN = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(nN, VN, tN)
      }
      _bindDirect(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(NN), eN && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const NN = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const nN in NN) this._userInstancedBuffersStorage.vertexBuffers[nN] = NN[nN]
          }
          this._geometry._bind(NN, nN, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(NN, nN);
        return this
      }
      _draw(NN, nN, eN) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const tN = this.UW().zB(),
          ON = tN._currentMaterialContext,
          VN = ON && ON.useVertexPulling;
        return this._unIndexed && nN !== CN.c.WireFrameFillMode || nN == CN.c.PointFillMode ? tN.drawArraysType(nN, NN.verticesStart, NN.verticesCount, this.forcedInstanceCount || eN) : nN == CN.c.WireFrameFillMode ? tN.drawElementsType(nN, 0, NN._linesIndexCount, this.forcedInstanceCount || eN) : VN ? tN.drawArraysType(nN, NN.indexStart, NN.indexCount, this.forcedInstanceCount || eN) : tN.drawElementsType(nN, NN.indexStart, NN.indexCount, this.forcedInstanceCount || eN), this
      }
      registerBeforeRender(NN) {
        return this.onBeforeRenderObservable.add(NN), this
      }
      unregisterBeforeRender(NN) {
        return this.onBeforeRenderObservable.removeCallback(NN), this
      }
      registerAfterRender(NN) {
        return this.onAfterRenderObservable.add(NN), this
      }
      unregisterAfterRender(NN) {
        return this.onAfterRenderObservable.removeCallback(NN), this
      }
      _getInstancesRenderList(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (nN) return eN.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[NN] = !1, eN.batchCacheReplacementModeInFrozenMode.renderSelf[NN] = !0, eN.batchCacheReplacementModeInFrozenMode;
          if (eN.previousBatch) return eN.previousBatch
        }
        const tN = this.UW(),
          ON = tN._isInIntermediateRendering(),
          VN = ON ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          uN = eN.batchCache;
        if (uN.mustReturn = !1, uN.renderSelf[NN] = nN || !VN && this.isEnabled() && this.isVisible, uN.visibleInstances[NN] = null, eN.visibleInstances && !nN) {
          const nN = eN.visibleInstances,
            VN = tN.getRenderId(),
            KN = ON ? nN.intermediateDefaultRenderId : nN.defaultRenderId;
          uN.visibleInstances[NN] = nN[VN], !uN.visibleInstances[NN] && KN && (uN.visibleInstances[NN] = nN[KN])
        }
        return uN.hardwareInstancedRendering[NN] = !nN && this._instanceDataStorage.hardwareInstancedRendering && null !== uN.visibleInstances[NN] && void 0 !== uN.visibleInstances[NN], eN.previousBatch = uN, uN
      }
      _updateInstancedBuffers(NN, nN, eN, tN, ON, VN) {
        const uN = nN.visibleInstances[NN._id],
          KN = uN ? uN.length : 0,
          HN = nN.parent,
          FN = this._instanceDataStorage;
        let fN = HN.instancesBuffer,
          rN = HN.instancesPreviousBuffer,
          dN = 0,
          LN = 0;
        const BN = nN.renderSelf[NN._id],
          jN = this._scene.floatingOriginOffset,
          TN = !fN || eN !== HN.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !HN.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || FN.isFrozen && !TN) LN = (BN ? 1 : 0) + KN;
        else {
          const nN = this.getWorldMatrix();
          if (BN) {
            this._scene.needsPreviousWorldMatrices && (FN.masterMeshPreviousWorldMatrix ? (FN.masterMeshPreviousWorldMatrix.copyToArray(HN.instancesPreviousData, dN), FN.masterMeshPreviousWorldMatrix.bS(nN)) : (FN.masterMeshPreviousWorldMatrix = nN.clone(), FN.masterMeshPreviousWorldMatrix.copyToArray(HN.instancesPreviousData, dN))), nN.copyToArray(HN.instancesData, dN);
            const NN = nN.muN();
            HN.instancesData[dN + 12] = NN[12] - jN.x, HN.instancesData[dN + 13] = NN[13] - jN.y, HN.instancesData[dN + 14] = NN[14] - jN.z, dN += 16, LN++
          }
          if (uN) {
            if (zN.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && NN.ej()?.needAlphaBlendingForMesh(NN.getRenderingMesh())) {
              const NN = this._scene.activeCamera.globalPosition;
              for (let nN = 0; nN < uN.length; nN++) {
                const eN = uN[nN];
                eN._distanceToCamera = wN.q.Distance(eN.L_().xFN.centerWorld, NN)
              }
              uN.sort(((NN, nN) => NN._distanceToCamera > nN._distanceToCamera ? -1 : NN._distanceToCamera < nN._distanceToCamera ? 1 : 0))
            }
            for (let NN = 0; NN < uN.length; NN++) {
              const nN = uN[NN],
                eN = nN.getWorldMatrix();
              eN.copyToArray(HN.instancesData, dN), this._scene.needsPreviousWorldMatrices && (nN._previousWorldMatrix ? (nN._previousWorldMatrix.copyToArray(HN.instancesPreviousData, dN), nN._previousWorldMatrix.bS(eN)) : (nN._previousWorldMatrix = eN.clone(), nN._previousWorldMatrix.copyToArray(HN.instancesPreviousData, dN)));
              const tN = eN.muN();
              HN.instancesData[dN + 12] = tN[12] - jN.x, HN.instancesData[dN + 13] = tN[13] - jN.y, HN.instancesData[dN + 14] = tN[14] - jN.z, dN += 16, LN++
            }
          }
        }
        if (TN) {
          let NN;
          if (fN && fN.dispose(), rN && rN.dispose(), fN = new GN.c(tN, HN.instancesData, !0, 16, !1, !0), HN.instancesBuffer = fN, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.zB().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) NN = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const nN = this._instanceDataStorage.engine.currentRenderPassId;
            NN = this._userInstancedBuffersStorage.renderPasses[nN], NN || (this._userInstancedBuffersStorage.renderPasses[nN] = NN = {})
          }
          NN.world0 = fN.createVertexBuffer("world0", 0, 4), NN.world1 = fN.createVertexBuffer("world1", 4, 4), NN.world2 = fN.createVertexBuffer("world2", 8, 4), NN.world3 = fN.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (rN = new GN.c(tN, HN.instancesPreviousData, !0, 16, !1, !0), HN.instancesPreviousBuffer = rN, NN.previousWorld0 = rN.createVertexBuffer("previousWorld0", 0, 4), NN.previousWorld1 = rN.createVertexBuffer("previousWorld1", 4, 4), NN.previousWorld2 = rN.createVertexBuffer("previousWorld2", 8, 4), NN.previousWorld3 = rN.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (fN.updateDirectly(HN.instancesData, 0, LN), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || rN.updateDirectly(HN.instancesPreviousData, 0, LN));
        this._processInstancedBuffers(uN, BN), VN && void 0 !== ON && (this.UW()._activeIndices.addCount(NN.indexCount * LN, !1), tN._currentDrawContext && (tN._currentDrawContext.useInstancing = !0), this._bind(NN, VN, ON), this._draw(NN, ON, LN)), !this._scene.needsPreviousWorldMatrices || TN || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || rN.updateDirectly(HN.instancesData, 0, LN)
      }
      _renderWithInstances(NN, nN, eN, tN, ON) {
        const VN = eN.visibleInstances[NN._id],
          uN = VN ? VN.length : 0,
          KN = eN.parent,
          HN = KN.instancesBufferSize,
          FN = 16 * (uN + 1) * 4;
        for (; KN.instancesBufferSize < FN;) KN.instancesBufferSize *= 2;
        return KN.instancesData && HN == KN.instancesBufferSize || (KN.instancesData = new Float32Array(KN.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !KN.instancesPreviousData || HN != KN.instancesBufferSize) && (KN.instancesPreviousData = new Float32Array(KN.instancesBufferSize / 4)), this._updateInstancedBuffers(NN, eN, HN, ON, nN, tN), ON.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(NN, nN, eN, tN) {
        const ON = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.UW()._activeIndices.addCount(NN.indexCount * ON, !1), tN._currentDrawContext && (tN._currentDrawContext.useInstancing = !0), this._bind(NN, eN, nN), this._draw(NN, nN, ON), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, ON) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), tN.unbindInstanceAttributes()
      }
      _processInstancedBuffers(NN, nN) {}
      _processRendering(NN, nN, eN, tN, ON, VN, uN, KN) {
        const HN = this.UW(),
          FN = HN.zB();
        if (tN = this._getRenderingFillMode(tN), VN && nN.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(nN, tN, eN, FN), this;
        if (VN) this._renderWithInstances(nN, tN, ON, eN, FN);
        else {
          FN._currentDrawContext && (FN._currentDrawContext.useInstancing = !1);
          let eN = 0;
          ON.renderSelf[nN._id] && (uN && uN(!1, NN.getWorldMatrix(), KN), eN++, this._draw(nN, tN, this._instanceDataStorage.overridenInstanceCount));
          const VN = ON.visibleInstances[nN._id];
          if (VN) {
            const NN = VN.length;
            eN += NN;
            for (let eN = 0; eN < NN; eN++) {
              const NN = VN[eN].getWorldMatrix();
              uN && uN(!0, NN, KN), this._draw(nN, tN)
            }
          }
          HN._activeIndices.addCount(nN.indexCount * eN, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        NN?.instancesBuffer && (nN && NN.instancesBuffer.dispose(), NN.instancesBuffer = null), NN?.instancesPreviousBuffer && (nN && NN.instancesPreviousBuffer.dispose(), NN.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const nN in this._instanceDataStorage.renderPasses) {
          const eN = this._instanceDataStorage.renderPasses[nN];
          this._disposeInstanceDataStorageRenderPass(eN, NN)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, NN), this._userInstancedBuffersStorage) {
          for (const nN in this._userInstancedBuffersStorage.vertexBuffers) {
            const eN = this._userInstancedBuffersStorage.vertexBuffers[nN];
            eN && (NN && eN.dispose(), this._userInstancedBuffersStorage.vertexBuffers[nN] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(NN)
      }
      _releaseRenderPassId(NN) {
        const nN = this._instanceDataStorage.renderPasses[NN];
        if (nN && (this._disposeInstanceDataStorageRenderPass(nN, !0), delete this._instanceDataStorage.renderPasses[NN]), this._userInstancedBuffersStorage?.renderPasses) {
          const nN = this._userInstancedBuffersStorage.renderPasses[NN];
          if (nN)
            for (const NN in nN) nN[NN]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[NN]
        }
        const eN = this._userInstancedBuffersStorage?.interleavedBuffers;
        eN?.[NN] && (eN[NN].buffer.dispose(), delete eN[NN])
      }
      _freeze() {
        if (this.vy) {
          for (let NN = 0; NN < this.vy.length; NN++) this._getInstancesRenderList(NN);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const NN in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[NN].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(NN, nN, eN, tN) {
        let ON = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const VN = this._scene.zB(),
          uN = VN.currentRenderPassId;
        if (void 0 !== NN && (VN.currentRenderPassId = NN), tN)(!ON || ON && tN.isInFrustum(this._scene._frustumPlanes)) && this.render(tN, !!nN, eN);
        else
          for (let KN = 0; KN < this.vy.length; KN++) {
            const NN = this.vy[KN];
            (!ON || ON && NN.isInFrustum(this._scene._frustumPlanes)) && this.render(NN, !!nN, eN)
          }
        return void 0 !== NN && (VN.currentRenderPassId = uN), this
      }
      directRender() {
        if (!this.vy) return this;
        for (const NN of this.vy) this.render(NN, !1);
        return this
      }
      render(NN, nN, eN) {
        const tN = this.UW(),
          ON = tN.zB();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const VN = tN.activeCameras?.length ?? 0,
          uN = VN > 1 && tN.activeCamera === tN.activeCameras[0] || VN <= 1,
          KN = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== ON.currentRenderPassId;
        if (uN && this._checkOcclusionQuery(KN) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const HN = this._getInstancesRenderList(NN._id, !!eN);
        if (HN.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let FN = 0,
          fN = null;
        this.ignoreCameraMaxZ && tN.activeCamera && !tN._isInIntermediateRendering() && (FN = tN.activeCamera.maxZ, fN = tN.activeCamera, tN.activeCamera.maxZ = 0, tN.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const rN = NN.getRenderingMesh(),
          dN = HN.hardwareInstancedRendering[NN._id] || rN.hasThinInstances || !!this._userInstancedBuffersStorage && !NN.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          LN = this._instanceDataStorage,
          BN = NN.ej();
        if (!BN) return fN && (fN.maxZ = FN, tN.updateTransformMatrix(!0)), this;
        if (LN.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === BN) {
          if (BN._storeEffectOnSubMeshes && !NN._drawWrapper?._wasPreviouslyReady || !BN._storeEffectOnSubMeshes && !BN._getDrawWrapper()._wasPreviouslyReady) return fN && (fN.maxZ = FN, tN.updateTransformMatrix(!0)), this
        } else {
          if (BN._storeEffectOnSubMeshes) {
            if (!BN.isReadyForSubMesh(this, NN, dN)) return fN && (fN.maxZ = FN, tN.updateTransformMatrix(!0)), this
          } else if (!BN.isReady(this, dN)) return fN && (fN.maxZ = FN, tN.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = BN
        }
        if (nN) {
          const NN = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === NN.alphaModes.length) ON.setAlphaMode(NN.alphaMode);
          else
            for (let nN = 0; nN < NN.alphaModes.length; nN++) {
              const eN = NN.alphaModes[nN];
              ON.setAlphaMode(void 0 !== eN ? eN : 2, !1, nN)
            }
        }
        let jN;
        jN = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? NN._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const TN = jN?.effect ?? null;
        for (let iN = 0, wN = tN._beforeRenderingMeshStage; iN < wN.length; iN++) {
          wN[iN].action(this, NN, HN, TN)
        }
        if (!jN || !TN) return fN && (fN.maxZ = FN, tN.updateTransformMatrix(!0)), this;
        const hN = eN || this;
        let RN;
        if (!LN.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const NN = hN._getWorldMatrixDeterminant();
          RN = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), NN < 0 && (RN = RN === CN.c.ClockWiseSideOrientation ? CN.c.CounterClockWiseSideOrientation : CN.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = RN
        }
        const XN = this._internalMeshDataInfo._effectiveMaterial._preBind(jN, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && ON.setDepthWrite(!0);
        const YN = this._internalMeshDataInfo._effectiveMaterial,
          gN = YN.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), dN || this._bind(NN, TN, gN, !1);
        const JN = hN.getWorldMatrix();
        YN._storeEffectOnSubMeshes ? YN.bindForSubMesh(JN, this, NN) : YN.bind(JN, this);
        try {
          MN.c._BindAttachmentsForEffect(ON, TN) && (!YN.backFaceCulling && YN.separateCullingPass && (ON.setState(!0, YN.zOffset, !1, !XN, YN.cullBackFaces, YN.stencil, YN.zOffsetUnits), this._processRendering(this, NN, TN, gN, HN, dN, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), ON.setState(!0, YN.zOffset, !1, XN, YN.cullBackFaces, YN.stencil, YN.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(NN)), this._processRendering(this, NN, TN, gN, HN, dN, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          MN.c._RestoreAttachments(ON)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let iN = 0, wN = tN._afterRenderingMeshStage; iN < wN.length; iN++) {
          wN[iN].action(this, NN, HN, TN)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), fN && (fN.maxZ = FN, tN.updateTransformMatrix(!0)), 2 !== tN.performancePriority || LN.isFrozen || this._freeze(), this
      }
      _renderRunFollower(NN, nN) {
        const eN = this._scene,
          tN = eN._engine;
        if (tN.isWebGPU || NN._mesh !== this || 0 !== this.instances.length || this.render !== zN.prototype.render) return !1;
        const ON = NN.ej();
        if (!ON || ON !== eN._cachedMaterial || void 0 === ON._canBindRunFollower) return !1;
        const VN = NN._drawWrapper,
          uN = VN?.effect;
        if (!uN || uN !== eN._cachedEffect || this.visibility !== eN._cachedVisibility || VN._forceRebindOnNextCall) return !1;
        const KN = this.hasThinInstances;
        if (!KN && this._userInstancedBuffersStorage) return !1;
        if (!VN._wasPreviouslyReady || VN._wasPreviouslyUsingInstances !== KN) return !1;
        const HN = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || eN._isInIntermediateRendering() || 0 !== eN._beforeRenderingMeshStage.length || 0 !== eN._afterRenderingMeshStage.length || HN._onBeforeRenderObservable?.hasObservers() || HN._onBeforeBindObservable?.hasObservers() || HN._onAfterRenderObservable?.hasObservers()) return !1;
        const FN = this.occlusionType;
        if (void 0 !== FN && FN !== oN.d.OCCLUSION_TYPE_NONE || !ON._canBindRunFollower(eN, tN, this, NN, uN)) return !1;
        const fN = this._internalAbstractMeshDataInfo,
          rN = fN._isActiveIntermediate;
        rN ? fN._isActiveIntermediate = !1 : fN._isActive = !1;
        const dN = eN.activeCameras?.length ?? 0;
        (dN > 1 && eN.activeCamera === eN.activeCameras[0] || dN <= 1) && this._checkOcclusionQuery(!1);
        const LN = this._getInstancesRenderList(NN._id);
        if (LN.mustReturn) return !0;
        if (!KN && !LN.renderSelf[NN._id]) return rN ? fN._isActiveIntermediate = !0 : fN._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (HN._effectiveMaterial = ON, nN)
          if (1 === ON.alphaModes.length) tN.setAlphaMode(ON.alphaMode);
          else
            for (let jN = 0; jN < ON.alphaModes.length; jN++) {
              const NN = ON.alphaModes[jN];
              tN.setAlphaMode(void 0 !== NN ? NN : 2, !1, jN)
            }
        if (ON.backFaceCulling || null !== ON.sideOrientation || ON._twoSidedLighting) {
          const NN = this._getWorldMatrixDeterminant();
          let nN = ON._getEffectiveOrientation(this);
          NN < 0 && (nN = nN === CN.c.ClockWiseSideOrientation ? CN.c.CounterClockWiseSideOrientation : CN.c.ClockWiseSideOrientation), HN._effectiveSideOrientation = nN
        }
        ON._preBind(VN, HN._effectiveSideOrientation), ON.forceDepthWrite && tN.setDepthWrite(!0);
        const BN = ON.fillMode;
        return KN || this._bind(NN, uN, BN, !1), ON._bindRunFollower(this.getWorldMatrix(), this, NN, uN), this._processRendering(this, NN, uN, BN, LN, KN, this._onBeforeDraw, ON), ON.unbind(), 2 === eN.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(GN.i.MatricesWeightsKind) && (this.isVerticesDataPresent(GN.i.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const NN = this.getVerticesData(GN.i.MatricesWeightsKind),
          nN = NN.length;
        for (let eN = 0; eN < nN; eN += 4) {
          const nN = NN[eN] + NN[eN + 1] + NN[eN + 2] + NN[eN + 3];
          if (0 === nN) NN[eN] = 1;
          else {
            const tN = 1 / nN;
            NN[eN] *= tN, NN[eN + 1] *= tN, NN[eN + 2] *= tN, NN[eN + 3] *= tN
          }
        }
        this.setVerticesData(GN.i.MatricesWeightsKind, NN)
      }
      _normalizeSkinWeightsAndExtra() {
        const NN = this.getVerticesData(GN.i.MatricesWeightsExtraKind),
          nN = this.getVerticesData(GN.i.MatricesWeightsKind),
          eN = nN.length;
        for (let tN = 0; tN < eN; tN += 4) {
          let eN = nN[tN] + nN[tN + 1] + nN[tN + 2] + nN[tN + 3];
          if (eN += NN[tN] + NN[tN + 1] + NN[tN + 2] + NN[tN + 3], 0 === eN) nN[tN] = 1;
          else {
            const ON = 1 / eN;
            nN[tN] *= ON, nN[tN + 1] *= ON, nN[tN + 2] *= ON, nN[tN + 3] *= ON, NN[tN] *= ON, NN[tN + 1] *= ON, NN[tN + 2] *= ON, NN[tN + 3] *= ON
          }
        }
        this.setVerticesData(GN.i.MatricesWeightsKind, nN), this.setVerticesData(GN.i.MatricesWeightsKind, NN)
      }
      validateSkinning() {
        const NN = this.getVerticesData(GN.i.MatricesWeightsExtraKind),
          nN = this.getVerticesData(GN.i.MatricesWeightsKind);
        if (null === nN || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          Yr: "not skinned"
        };
        const eN = nN.length;
        let tN = 0,
          ON = 0,
          VN = 0,
          uN = 0;
        const KN = null === NN ? 4 : 8,
          HN = [];
        for (let LN = 0; LN <= KN; LN++) HN[LN] = 0;
        for (let LN = 0; LN < eN; LN += 4) {
          let eN = nN[LN],
            FN = eN,
            fN = 0 === FN ? 0 : 1;
          for (let ON = 1; ON < KN; ON++) {
            const VN = ON < 4 ? nN[LN + ON] : NN[LN + ON - 4];
            VN > eN && tN++, 0 !== VN && fN++, FN += VN, eN = VN
          }
          if (HN[fN]++, fN > VN && (VN = fN), 0 === FN) ON++;
          else {
            const eN = 1 / FN;
            let tN = 0;
            for (let ON = 0; ON < KN; ON++) tN += ON < 4 ? Math.abs(nN[LN + ON] - nN[LN + ON] * eN) : Math.abs(NN[LN + ON - 4] - NN[LN + ON - 4] * eN);
            tN > .001 && uN++
          }
        }
        const FN = this.skeleton.bones.length,
          fN = this.getVerticesData(GN.i.MatricesIndicesKind),
          rN = this.getVerticesData(GN.i.MatricesIndicesExtraKind);
        let dN = 0;
        for (let LN = 0; LN < eN; LN += 4)
          for (let NN = 0; NN < KN; NN++) {
            const nN = NN < 4 ? fN[LN + NN] : rN[LN + NN - 4];
            (nN >= FN || nN < 0) && dN++
          }
        return {
          skinned: !0,
          valid: 0 === ON && 0 === uN && 0 === dN,
          Yr: "Number of Weights = " + eN / 4 + "\nMaximum influences = " + VN + "\nMissing Weights = " + ON + "\nNot Sorted = " + tN + "\nNot Normalized = " + uN + "\nWeightCounts = [" + HN + "]\nNumber of bones = " + FN + "\nBad Bone Indices = " + dN
        }
      }
      _checkDelayState() {
        const NN = this.UW();
        return this._geometry ? this._geometry.load(NN) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(NN)), this
      }
      _queueLoad(NN) {
        NN.addPendingData(this);
        const nN = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const eN = await NN._loadDelayedFileAsync(this.delayLoadingFile, nN, !0);
            eN instanceof ArrayBuffer ? this._delayLoadingFunction(eN, this) : this._delayLoadingFunction(JSON.parse(eN), this);
            for (const NN of this.instances) NN.refreshBoundingInfo(), NN._syncSubMeshes();
            this.delayLoadState = 1, NN.removePendingData(this)
          } catch (eN) {
            NN.removePendingData(this), NN.pC || IN.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${eN}`)
          }
        })(), this
      }
      isInFrustum(NN) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(NN) && (this._checkDelayState(), !0))
      }
      setMaterialById(NN) {
        const nN = this.UW().materials;
        let eN;
        for (eN = nN.length - 1; eN > -1; eN--)
          if (nN[eN].id === NN) return this.material = nN[eN], this;
        const tN = this.UW().multiMaterials;
        for (eN = tN.length - 1; eN > -1; eN--)
          if (tN[eN].id === NN) return this.material = tN[eN], this;
        return this
      }
      getAnimatables() {
        const NN = [];
        return this.material && NN.push(this.material), this.skeleton && NN.push(this.skeleton), NN
      }
      bakeTransformIntoVertices(NN) {
        if (!this.isVerticesDataPresent(GN.i.PositionKind)) return this;
        const nN = this.vy.splice(0);
        this._resetPointsArrayCache();
        let eN = this.getVerticesData(GN.i.PositionKind);
        const tN = wN.q.Zero();
        let ON;
        for (ON = 0; ON < eN.length; ON += 3) wN.q.TransformCoordinatesFromFloatsToRef(eN[ON], eN[ON + 1], eN[ON + 2], NN, tN).toArray(eN, ON);
        if (this.setVerticesData(GN.i.PositionKind, eN, this.getVertexBuffer(GN.i.PositionKind).isUpdatable()), this.isVerticesDataPresent(GN.i.NormalKind)) {
          for (eN = this.getVerticesData(GN.i.NormalKind), ON = 0; ON < eN.length; ON += 3) wN.q.TransformNormalFromFloatsToRef(eN[ON], eN[ON + 1], eN[ON + 2], NN, tN).normalize().toArray(eN, ON);
          this.setVerticesData(GN.i.NormalKind, eN, this.getVertexBuffer(GN.i.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(GN.i.TangentKind)) {
          for (eN = this.getVerticesData(GN.i.TangentKind), ON = 0; ON < eN.length; ON += 4) wN.q.TransformNormalFromFloatsToRef(eN[ON], eN[ON + 1], eN[ON + 2], NN, tN).normalize().toArray(eN, ON);
          this.setVerticesData(GN.i.TangentKind, eN, this.getVertexBuffer(GN.i.TangentKind).isUpdatable())
        }
        return NN.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.vy = nN, this
      }
      bakeCurrentTransformIntoVertices() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(NN), this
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
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (nN && void 0 === nN._addToSceneRootNodes) {
          const eN = nN;
          return WN.source = this, WN.doNotCloneChildren = eN.doNotCloneChildren, WN.clonePhysicsImpostor = eN.clonePhysicsImpostor, WN.cloneThinInstances = eN.cloneThinInstances, new zN(NN, this.UW(), WN)
        }
        return new zN(NN, this.UW(), nN, this, eN, tN)
      }
      dispose(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const eN = this._internalMeshDataInfo;
        if (eN._onBeforeDrawObservable && eN._onBeforeDrawObservable.clear(), eN._onBeforeBindObservable && eN._onBeforeBindObservable.clear(), eN._onBeforeRenderObservable && eN._onBeforeRenderObservable.clear(), eN._onAfterRenderObservable && eN._onAfterRenderObservable.clear(), eN._onBetweenPassObservable && eN._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (eN.meshMap)
            for (const NN in eN.meshMap) {
              const nN = eN.meshMap[NN];
              nN && (nN._internalMeshDataInfo._source = null, eN.meshMap[NN] = void 0)
            }
          eN._source && eN._source._internalMeshDataInfo.meshMap && (eN._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const NN = this.UW().meshes;
          for (const nN of NN) {
            const NN = nN;
            NN._internalMeshDataInfo && NN._internalMeshDataInfo._source && NN._internalMeshDataInfo._source === this && (NN._internalMeshDataInfo._source = null)
          }
        }
        eN._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(NN, nN)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(NN, nN, eN, tN, ON, VN) {
        let uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          KN = arguments.length > 7 ? arguments[7] : void 0;
        const HN = this.UW();
        return (0, XN.t)(NN, (NN => {
          const KN = NN.width,
            HN = NN.height,
            FN = this.zB().createCanvas(KN, HN).getContext("2d");
          FN.drawImage(NN, 0, 0);
          const fN = FN.getImageData(0, 0, KN, HN).data;
          this.applyDisplacementMapFromBuffer(fN, KN, HN, nN, eN, ON, VN, uN), tN && tN(this)
        }), KN || (() => {}), HN.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(NN, nN, eN, tN, ON, VN, uN) {
        let KN = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(GN.i.PositionKind) || !this.isVerticesDataPresent(GN.i.NormalKind) || !this.isVerticesDataPresent(GN.i.UVKind)) return IN.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const HN = this.getVerticesData(GN.i.PositionKind, !0, !0),
          FN = this.getVerticesData(GN.i.NormalKind),
          fN = this.getVerticesData(GN.i.UVKind);
        let rN = wN.q.Zero();
        const dN = wN.q.Zero(),
          LN = wN.p.Zero();
        VN = VN || wN.p.Zero(), uN = uN || new wN.p(1, 1);
        for (let BN = 0; BN < HN.length; BN += 3) {
          wN.q.FromArrayToRef(HN, BN, rN), wN.q.FromArrayToRef(FN, BN, dN), wN.p.FromArrayToRef(fN, BN / 3 * 2, LN);
          const KN = 4 * ((Math.abs(LN.x * uN.x + VN.x % 1) * (nN - 1) % nN | 0) + (Math.abs(LN.y * uN.y + VN.y % 1) * (eN - 1) % eN | 0) * nN),
            jN = .3 * (NN[KN] / 255) + .59 * (NN[KN + 1] / 255) + .11 * (NN[KN + 2] / 255);
          dN.normalize(), dN.scaleInPlace(tN + (ON - tN) * jN), rN = rN.add(dN), rN.toArray(HN, BN)
        }
        return sN.b.ComputeNormals(HN, this.WuN(), FN), KN ? (this.setVerticesData(GN.i.PositionKind, HN), this.setVerticesData(GN.i.NormalKind, FN), this.setVerticesData(GN.i.UVKind, fN)) : (this.updateVerticesData(GN.i.PositionKind, HN), this.updateVerticesData(GN.i.NormalKind, FN)), this
      }
      _getFlattenedNormals(NN, nN) {
        const eN = new Float32Array(3 * NN.length);
        let tN = 0;
        const ON = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let VN = 0; VN < NN.length; VN += 3) {
          const uN = wN.q.FromArray(nN, 3 * NN[VN]),
            KN = wN.q.FromArray(nN, 3 * NN[VN + 1]),
            HN = wN.q.FromArray(nN, 3 * NN[VN + 2]),
            FN = uN.subtract(KN),
            fN = HN.subtract(KN),
            rN = wN.q.Normalize(wN.q.Cross(FN, fN));
          ON && rN.scaleInPlace(-1);
          for (let NN = 0; NN < 3; NN++) eN[tN++] = rN.x, eN[tN++] = rN.y, eN[tN++] = rN.z
        }
        return eN
      }
      _convertToUnIndexedMesh() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = this.getVerticesDataKinds().filter((NN => !this.getVertexBuffer(NN)?.getIsInstanced())),
          eN = this.WuN(!1, !0),
          tN = {},
          ON = (NN, nN) => {
            const tN = new Float32Array(eN.length * nN);
            let ON = 0;
            for (let VN = 0; VN < eN.length; VN++)
              for (let uN = 0; uN < nN; uN++) tN[ON++] = NN[eN[VN] * nN + uN];
            return tN
          },
          VN = this.L_(),
          uN = this.geometry ? this.vy.slice(0) : [];
        for (const KN of nN) tN[KN] = this.getVerticesData(KN);
        for (const KN of nN) {
          const nN = this.getVertexBuffer(KN),
            VN = nN.getSize();
          if (NN && KN === GN.i.NormalKind) {
            const NN = this._getFlattenedNormals(eN, tN[GN.i.PositionKind]);
            this.setVerticesData(GN.i.NormalKind, NN, nN.isUpdatable(), VN)
          } else this.setVerticesData(KN, ON(tN[KN], VN), nN.isUpdatable(), VN)
        }
        if (this.morphTargetManager) {
          for (let nN = 0; nN < this.morphTargetManager.numTargets; nN++) {
            const tN = this.morphTargetManager.getTarget(nN),
              VN = tN.getPositions();
            tN.hfN(ON(VN, 3));
            const uN = tN.getNormals();
            uN && tN.setNormals(NN ? this._getFlattenedNormals(eN, VN) : ON(uN, 3));
            const KN = tN.getTangents();
            KN && tN.setTangents(ON(KN, 3));
            const HN = tN.getUVs();
            HN && tN.setUVs(ON(HN, 2));
            const FN = tN.getColors();
            FN && tN.setColors(ON(FN, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let KN = 0; KN < eN.length; KN++) eN[KN] = KN;
        this.setIndices(eN), this._unIndexed = !0, this.releaseSubMeshes();
        for (const KN of uN) {
          const NN = KN.L_();
          yN.d.AddToMesh(KN.materialIndex, KN.indexStart, KN.indexCount, KN.indexStart, KN.indexCount, this).setBoundingInfo(NN)
        }
        return this.setBoundingInfo(VN), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = sN.b.ExtractFromMesh(this);
        let eN;
        if (NN && this.isVerticesDataPresent(GN.i.NormalKind) && nN.normals) {
          for (eN = 0; eN < nN.normals.length; eN++) nN.normals[eN] *= -1;
          this.setVerticesData(GN.i.NormalKind, nN.normals, this.isVertexBufferUpdatable(GN.i.NormalKind))
        }
        if (nN.indices) {
          let NN;
          for (eN = 0; eN < nN.indices.length; eN += 3) NN = nN.indices[eN + 1], nN.indices[eN + 1] = nN.indices[eN + 2], nN.indices[eN + 2] = NN;
          this.setIndices(nN.indices, null, this.isVertexBufferUpdatable(GN.i.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const nN = sN.b.ExtractFromMesh(this),
          eN = nN.indices && !Array.isArray(nN.indices) && Array.from ? Array.from(nN.indices) : nN.indices,
          tN = nN.positions && !Array.isArray(nN.positions) && Array.from ? Array.from(nN.positions) : nN.positions,
          ON = nN.uvs && !Array.isArray(nN.uvs) && Array.from ? Array.from(nN.uvs) : nN.uvs,
          VN = nN.normals && !Array.isArray(nN.normals) && Array.from ? Array.from(nN.normals) : nN.normals;
        if (eN && tN) {
          nN.indices = eN, nN.positions = tN, ON && (nN.uvs = ON), VN && (nN.normals = VN);
          const uN = NN + 1,
            KN = [];
          for (let NN = 0; NN < uN + 1; NN++) KN[NN] = [];
          let HN, FN;
          const fN = new wN.q(0, 0, 0),
            rN = new wN.q(0, 0, 0),
            dN = new wN.p(0, 0),
            LN = [],
            BN = [],
            jN = [];
          let TN, hN, RN, XN = tN.length;
          ON && (hN = ON.length), VN && (RN = VN.length);
          for (let NN = 0; NN < eN.length; NN += 3) {
            BN[0] = eN[NN], BN[1] = eN[NN + 1], BN[2] = eN[NN + 2];
            for (let NN = 0; NN < 3; NN++)
              if (HN = BN[NN], FN = BN[(NN + 1) % 3], void 0 === jN[HN] && void 0 === jN[FN] ? (jN[HN] = [], jN[FN] = []) : (void 0 === jN[HN] && (jN[HN] = []), void 0 === jN[FN] && (jN[FN] = [])), void 0 === jN[HN][FN] && void 0 === jN[FN][HN]) {
                jN[HN][FN] = [], fN.x = (tN[3 * FN] - tN[3 * HN]) / uN, fN.y = (tN[3 * FN + 1] - tN[3 * HN + 1]) / uN, fN.z = (tN[3 * FN + 2] - tN[3 * HN + 2]) / uN, VN && (rN.x = (VN[3 * FN] - VN[3 * HN]) / uN, rN.y = (VN[3 * FN + 1] - VN[3 * HN + 1]) / uN, rN.z = (VN[3 * FN + 2] - VN[3 * HN + 2]) / uN), ON && (dN.x = (ON[2 * FN] - ON[2 * HN]) / uN, dN.y = (ON[2 * FN + 1] - ON[2 * HN + 1]) / uN), jN[HN][FN].push(HN);
                for (let NN = 1; NN < uN; NN++) jN[HN][FN].push(tN.length / 3), tN[XN++] = tN[3 * HN] + NN * fN.x, tN[XN++] = tN[3 * HN + 1] + NN * fN.y, tN[XN++] = tN[3 * HN + 2] + NN * fN.z, VN && (VN[RN++] = VN[3 * HN] + NN * rN.x, VN[RN++] = VN[3 * HN + 1] + NN * rN.y, VN[RN++] = VN[3 * HN + 2] + NN * rN.z), ON && (ON[hN++] = ON[2 * HN] + NN * dN.x, ON[hN++] = ON[2 * HN + 1] + NN * dN.y);
                jN[HN][FN].push(FN), jN[FN][HN] = [], TN = jN[HN][FN].length;
                for (let NN = 0; NN < TN; NN++) jN[FN][HN][NN] = jN[HN][FN][TN - 1 - NN]
              } KN[0][0] = eN[NN], KN[1][0] = jN[eN[NN]][eN[NN + 1]][1], KN[1][1] = jN[eN[NN]][eN[NN + 2]][1];
            for (let nN = 2; nN < uN; nN++) {
              KN[nN][0] = jN[eN[NN]][eN[NN + 1]][nN], KN[nN][nN] = jN[eN[NN]][eN[NN + 2]][nN], fN.x = (tN[3 * KN[nN][nN]] - tN[3 * KN[nN][0]]) / nN, fN.y = (tN[3 * KN[nN][nN] + 1] - tN[3 * KN[nN][0] + 1]) / nN, fN.z = (tN[3 * KN[nN][nN] + 2] - tN[3 * KN[nN][0] + 2]) / nN, VN && (rN.x = (VN[3 * KN[nN][nN]] - VN[3 * KN[nN][0]]) / nN, rN.y = (VN[3 * KN[nN][nN] + 1] - VN[3 * KN[nN][0] + 1]) / nN, rN.z = (VN[3 * KN[nN][nN] + 2] - VN[3 * KN[nN][0] + 2]) / nN), ON && (dN.x = (ON[2 * KN[nN][nN]] - ON[2 * KN[nN][0]]) / nN, dN.y = (ON[2 * KN[nN][nN] + 1] - ON[2 * KN[nN][0] + 1]) / nN);
              for (let NN = 1; NN < nN; NN++) KN[nN][NN] = tN.length / 3, tN[XN++] = tN[3 * KN[nN][0]] + NN * fN.x, tN[XN++] = tN[3 * KN[nN][0] + 1] + NN * fN.y, tN[XN++] = tN[3 * KN[nN][0] + 2] + NN * fN.z, VN && (VN[RN++] = VN[3 * KN[nN][0]] + NN * rN.x, VN[RN++] = VN[3 * KN[nN][0] + 1] + NN * rN.y, VN[RN++] = VN[3 * KN[nN][0] + 2] + NN * rN.z), ON && (ON[hN++] = ON[2 * KN[nN][0]] + NN * dN.x, ON[hN++] = ON[2 * KN[nN][0] + 1] + NN * dN.y)
            }
            KN[uN] = jN[eN[NN + 1]][eN[NN + 2]], LN.push(KN[0][0], KN[1][0], KN[1][1]);
            for (let NN = 1; NN < uN; NN++) {
              let nN;
              for (nN = 0; nN < NN; nN++) LN.push(KN[NN][nN], KN[NN + 1][nN], KN[NN + 1][nN + 1]), LN.push(KN[NN][nN], KN[NN + 1][nN + 1], KN[NN][nN + 1]);
              LN.push(KN[NN][nN], KN[NN + 1][nN], KN[NN + 1][nN + 1])
            }
          }
          nN.indices = LN, nN.applyToMesh(this, this.isVertexBufferUpdatable(GN.i.PositionKind))
        } else IN.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const NN = sN.b.ExtractFromMesh(this),
          nN = NN.uvs,
          eN = NN.indices,
          tN = NN.positions,
          ON = NN.colors,
          VN = NN.matricesIndices,
          uN = NN.matricesWeights,
          KN = NN.matricesIndicesExtra,
          HN = NN.matricesWeightsExtra;
        if (void 0 === eN || void 0 === tN || null === eN || null === tN) IN.c.Warn("VertexData contains empty entries");
        else {
          const FN = [],
            fN = [],
            rN = [],
            dN = [],
            LN = [],
            BN = [],
            jN = [],
            TN = [];
          let hN, RN = 0;
          const XN = {};
          let YN, gN;
          for (let NN = 0; NN < eN.length; NN += 3) {
            gN = [eN[NN], eN[NN + 1], eN[NN + 2]], hN = [];
            for (let NN = 0; NN < 3; NN++) {
              hN[NN] = "";
              for (let nN = 0; nN < 3; nN++) Math.abs(tN[3 * gN[NN] + nN]) < 1e-8 && (tN[3 * gN[NN] + nN] = 0), hN[NN] += tN[3 * gN[NN] + nN] + "|"
            }
            if (hN[0] != hN[1] && hN[0] != hN[2] && hN[1] != hN[2])
              for (let NN = 0; NN < 3; NN++) {
                if (YN = XN[hN[NN]], void 0 === YN) {
                  XN[hN[NN]] = RN, YN = RN++;
                  for (let nN = 0; nN < 3; nN++) FN.push(tN[3 * gN[NN] + nN]);
                  if (null !== ON && void 0 !== ON)
                    for (let nN = 0; nN < 4; nN++) dN.push(ON[4 * gN[NN] + nN]);
                  if (null !== nN && void 0 !== nN)
                    for (let eN = 0; eN < 2; eN++) rN.push(nN[2 * gN[NN] + eN]);
                  if (null !== VN && void 0 !== VN)
                    for (let nN = 0; nN < 4; nN++) LN.push(VN[4 * gN[NN] + nN]);
                  if (null !== uN && void 0 !== uN)
                    for (let nN = 0; nN < 4; nN++) BN.push(uN[4 * gN[NN] + nN]);
                  if (null !== KN && void 0 !== KN)
                    for (let nN = 0; nN < 4; nN++) jN.push(KN[4 * gN[NN] + nN]);
                  if (null !== HN && void 0 !== HN)
                    for (let nN = 0; nN < 4; nN++) TN.push(HN[4 * gN[NN] + nN])
                }
                fN.push(YN)
              }
          }
          const JN = [];
          sN.b.ComputeNormals(FN, fN, JN), NN.positions = FN, NN.indices = fN, NN.normals = JN, null !== nN && void 0 !== nN && (NN.uvs = rN), null !== ON && void 0 !== ON && (NN.colors = dN), null !== VN && void 0 !== VN && (NN.matricesIndices = LN), null !== uN && void 0 !== uN && (NN.matricesWeights = BN), null !== KN && void 0 !== KN && (NN.matricesIndicesExtra = jN), null !== uN && void 0 !== uN && (NN.matricesWeightsExtra = TN), NN.applyToMesh(this, this.isVertexBufferUpdatable(GN.i.PositionKind))
        }
      }
      static _instancedMeshFactory(NN, nN) {
        throw (0, kN.k)("InstancedMesh")
      }
      static _PhysicsImpostorParser(NN, nN, eN) {
        throw (0, kN.k)("PhysicsImpostor")
      }
      createInstance(NN) {
        const nN = zN._instancedMeshFactory(NN, this);
        return nN.parent = this.parent, nN
      }
      synchronizeInstances() {
        for (let NN = 0; NN < this.instances.length; NN++) {
          this.instances[NN]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(NN) {
        const nN = this.WuN(),
          eN = this.getVerticesData(GN.i.PositionKind);
        if (!eN || !nN) return this;
        const tN = [];
        for (let VN = 0; VN < eN.length; VN += 3) tN.push(wN.q.FromArray(eN, VN));
        const ON = [];
        return RN.e.SyncAsyncForLoop(tN.length, 40, (NN => {
          const nN = tN.length - 1 - NN,
            eN = tN[nN];
          for (let VN = 0; VN < nN; ++VN) {
            const NN = tN[VN];
            if (eN.equals(NN)) {
              ON[nN] = VN;
              break
            }
          }
        }), (() => {
          for (let NN = 0; NN < nN.length; ++NN) nN[NN] = ON[nN[NN]] || nN[NN];
          const eN = this.vy.slice(0);
          this.setIndices(nN), this.vy = eN, NN && NN(this)
        })), this
      }
      serialize() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        NN.name = this.name, NN.id = this.id, NN.uniqueId = this.uniqueId, NN.type = this.getClassName(), gN.c && gN.c.HasTags(this) && (NN.tags = gN.c.GetTags(this)), NN.position = this.position.muN(), this.rotationQuaternion ? NN.rotationQuaternion = this.rotationQuaternion.muN() : this.rotation && (NN.rotation = this.rotation.muN()), NN.pr = this.pr.muN(), this._postMultiplyPivotMatrix ? NN.pivotMatrix = this.getPivotMatrix().muN() : NN.localMatrix = this.getPivotMatrix().muN(), NN.isEnabled = this.isEnabled(!1), NN.isVisible = this.isVisible, NN.infiniteDistance = this.infiniteDistance, NN.pickable = this.KT, NN.receiveShadows = this.receiveShadows, NN.billboardMode = this.billboardMode, NN.visibility = this.visibility, NN.qB = this.qB, NN.checkCollisions = this.checkCollisions, NN.ellipsoid = this.ellipsoid.muN(), NN.ellipsoidOffset = this.ellipsoidOffset.muN(), NN.nj = this.nj, NN.isBlocker = this.isBlocker, NN.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (NN.bq = !0), this.parent && this.parent._serializeAsParent(NN), NN.isUnIndexed = this.isUnIndexed;
        const nN = this._geometry;
        if (nN && this.vy) {
          NN.geometryUniqueId = nN.uniqueId, NN.geometryId = nN.id, NN.vy = [];
          for (let nN = 0; nN < this.vy.length; nN++) {
            const eN = this.vy[nN];
            NN.vy.push({
              materialIndex: eN.materialIndex,
              verticesStart: eN.verticesStart,
              verticesCount: eN.verticesCount,
              indexStart: eN.indexStart,
              indexCount: eN.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (NN.materialUniqueId = this.material.uniqueId, NN.materialId = this.material.id) : (this.material = null, NN.materialUniqueId = this._scene.defaultMaterial.uniqueId, NN.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (NN.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (NN.skeletonId = this.skeleton.id, NN.skeletonUniqueId = this.skeleton.uniqueId, NN.numBoneInfluencers = this.numBoneInfluencers), this.UW()._getComponent(UN.c.NAME_PHYSICSENGINE)) {
          const nN = this.getPhysicsImpostor?.();
          nN && (NN.physicsMass = nN.getParam("aF"), NN.physicsFriction = nN.getParam("friction"), NN.physicsRestitution = nN.getParam("aF"), NN.physicsImpostor = nN.type)
        }
        this.metadata && (NN.metadata = this.metadata), 0 !== this.meshBlendingTag && (NN.meshBlendingTag = this.meshBlendingTag), NN.instances = [];
        for (let eN = 0; eN < this.instances.length; eN++) {
          const nN = this.instances[eN];
          if (nN.doNotSerialize) continue;
          const tN = {
            name: nN.name,
            id: nN.id,
            isEnabled: nN.isEnabled(!1),
            isVisible: nN.isVisible,
            KT: nN.KT,
            checkCollisions: nN.checkCollisions,
            position: nN.position.muN(),
            pr: nN.pr.muN()
          };
          if (nN.parent && nN.parent._serializeAsParent(tN), nN.rotationQuaternion ? tN.rotationQuaternion = nN.rotationQuaternion.muN() : nN.rotation && (tN.rotation = nN.rotation.muN()), this.UW()._getComponent(UN.c.NAME_PHYSICSENGINE)) {
            const NN = nN.getPhysicsImpostor?.();
            NN && (tN.physicsMass = NN.getParam("aF"), tN.physicsFriction = NN.getParam("friction"), tN.physicsRestitution = NN.getParam("aF"), tN.physicsImpostor = NN.type)
          }
          nN.metadata && (tN.metadata = nN.metadata), nN.actionManager && (tN.actions = nN.actionManager.serialize(nN.name)), NN.instances.push(tN), vN.b.AppendSerializedAnimations(nN, tN), tN.bT = nN.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (NN.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.NVN
          }, this._userThinInstanceBuffersStorage)) {
          const nN = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const NN in this._userThinInstanceBuffersStorage.data) nN.data[NN] = Array.from(this._userThinInstanceBuffersStorage.data[NN]), nN.sizes[NN] = this._userThinInstanceBuffersStorage.sizes[NN], nN.strides[NN] = this._userThinInstanceBuffersStorage.strides[NN];
          NN.thinInstances.userThinInstance = nN
        }
        return vN.b.AppendSerializedAnimations(this, NN), NN.bT = this.serializeAnimationRanges(), NN.layerMask = this.layerMask, NN.alphaIndex = this.alphaIndex, NN.hasVertexAlpha = this.hasVertexAlpha, NN.overlayAlpha = this.overlayAlpha, NN.overlayColor = this.overlayColor.muN(), NN.renderOverlay = this.renderOverlay, NN.applyFog = this.applyFog, this.actionManager && (NN.actions = this.actionManager.serialize(this.name)), NN
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const NN = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (NN && NN.vertexCount) {
          if (NN.vertexCount !== this.getTotalVertices()) return IN.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (NN.isUsingTextureForTargets) return;
          for (let nN = 0; nN < NN.numInfluencers; nN++) {
            const eN = NN.getActiveTarget(nN),
              tN = eN.getPositions();
            if (!tN) return void IN.c.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(GN.i.PositionKind + nN, tN, !1, 3);
            const ON = eN.getNormals();
            ON && this.geometry.setVerticesData(GN.i.NormalKind + nN, ON, !1, 3);
            const VN = eN.getTangents();
            VN && this.geometry.setVerticesData(GN.i.TangentKind + nN, VN, !1, 3);
            const uN = eN.getUVs();
            uN && this.geometry.setVerticesData(GN.i.UVKind + "_" + nN, uN, !1, 2);
            const KN = eN.getUV2s();
            KN && this.geometry.setVerticesData(GN.i.UV2Kind + "_" + nN, KN, !1, 2);
            const HN = eN.getColors();
            HN && this.geometry.setVerticesData(GN.i.ColorKind + nN, HN, !1, 4)
          }
        } else {
          let NN = 0;
          for (; this.geometry.isVerticesDataPresent(GN.i.PositionKind + NN);) this.geometry.removeVerticesData(GN.i.PositionKind + NN), this.geometry.isVerticesDataPresent(GN.i.NormalKind + NN) && this.geometry.removeVerticesData(GN.i.NormalKind + NN), this.geometry.isVerticesDataPresent(GN.i.TangentKind + NN) && this.geometry.removeVerticesData(GN.i.TangentKind + NN), this.geometry.isVerticesDataPresent(GN.i.UVKind + "_" + NN) && this.geometry.removeVerticesData(GN.i.UVKind + "_" + NN), this.geometry.isVerticesDataPresent(GN.i.UV2Kind + "_" + NN) && this.geometry.removeVerticesData(GN.i.UV2Kind + "_" + NN), this.geometry.isVerticesDataPresent(GN.i.ColorKind + NN) && this.geometry.removeVerticesData(GN.i.ColorKind + NN), NN++
        }
      }
      static Parse(NN, nN, eN) {
        let tN, ON = !1;
        if (NN.type && "LinesMesh" === NN.type ? tN = zN._LinesMeshParser(NN, nN) : NN.type && "GroundMesh" === NN.type ? tN = zN._GroundMeshParser(NN, nN) : NN.type && "GoldbergMesh" === NN.type ? tN = zN._GoldbergMeshParser(NN, nN) : NN.type && "GreasedLineMesh" === NN.type ? tN = zN._GreasedLineMeshParser(NN, nN) : NN.type && "TrailMesh" === NN.type ? tN = zN._TrailMeshParser(NN, nN) : NN.type && "GaussianSplattingMesh" === NN.type ? (tN = NN._isCompound ? zN._GaussianSplattingCompoundMeshParser(NN, nN) : zN._GaussianSplattingMeshParser(NN, nN), ON = !0) : NN.type && "GaussianSplattingPartProxyMesh" === NN.type ? (tN = zN._GaussianSplattingPartProxyMeshParser(NN, nN), ON = !0) : tN = new zN(NN.name, nN), tN.id = NN.id, tN._waitingParsedUniqueId = NN.uniqueId, gN.c && gN.c.AddTagsTo(tN, NN.tags), tN.position = wN.q.FromArray(NN.position), void 0 !== NN.metadata && (tN.metadata = NN.metadata), void 0 !== NN.meshBlendingTag && (tN.meshBlendingTag = NN.meshBlendingTag), NN.rotationQuaternion ? tN.rotationQuaternion = wN.f.FromArray(NN.rotationQuaternion) : NN.rotation && (tN.rotation = wN.q.FromArray(NN.rotation)), tN.pr = wN.q.FromArray(NN.pr), NN.localMatrix ? tN.setPreTransformMatrix(wN.d.FromArray(NN.localMatrix)) : NN.pivotMatrix && tN.setPivotMatrix(wN.d.FromArray(NN.pivotMatrix)), tN.bJ(NN.isEnabled), tN.isVisible = NN.isVisible, tN.infiniteDistance = NN.infiniteDistance, tN.qB = !!NN.qB, tN.showBoundingBox = NN.showBoundingBox, tN.showSubMeshesBoundingBox = NN.showSubMeshesBoundingBox, void 0 !== NN.applyFog && (tN.applyFog = NN.applyFog), void 0 !== NN.pickable && (tN.KT = NN.pickable), void 0 !== NN.alphaIndex && (tN.alphaIndex = NN.alphaIndex), tN.receiveShadows = NN.receiveShadows, void 0 !== NN.billboardMode && (tN.billboardMode = NN.billboardMode), void 0 !== NN.visibility && (tN.visibility = NN.visibility), tN.checkCollisions = NN.checkCollisions, tN.nj = !!NN.nj, NN.ellipsoid && (tN.ellipsoid = wN.q.FromArray(NN.ellipsoid)), NN.ellipsoidOffset && (tN.ellipsoidOffset = wN.q.FromArray(NN.ellipsoidOffset)), null != NN.overrideMaterialSideOrientation && (tN.sideOrientation = NN.overrideMaterialSideOrientation), void 0 !== NN.sideOrientation && (tN.sideOrientation = NN.sideOrientation), void 0 !== NN.isBlocker && (tN.isBlocker = NN.isBlocker), tN._shouldGenerateFlatShading = NN.useFlatShading, NN.bq && (tN._waitingData.bq = NN.bq), void 0 !== NN.parentId && (tN._waitingParentId = NN.parentId), void 0 !== NN.parentInstanceIndex && (tN._waitingParentInstanceIndex = NN.parentInstanceIndex), void 0 !== NN.actions && (tN._waitingData.actions = NN.actions), void 0 !== NN.overlayAlpha && (tN.overlayAlpha = NN.overlayAlpha), void 0 !== NN.overlayColor && (tN.overlayColor = ZN.d.FromArray(NN.overlayColor)), void 0 !== NN.renderOverlay && (tN.renderOverlay = NN.renderOverlay), tN.isUnIndexed = !!NN.isUnIndexed, tN.hasVertexAlpha = NN.hasVertexAlpha, NN.delayLoadingFile ? (tN.delayLoadState = 4, tN.delayLoadingFile = eN + NN.delayLoadingFile, tN.buildBoundingInfo(wN.q.FromArray(NN.boundingBoxMinimum), wN.q.FromArray(NN.boundingBoxMaximum)), NN._binaryInfo && (tN._binaryInfo = NN._binaryInfo), tN._delayInfo = [], NN.hasUVs && tN._delayInfo.push(GN.i.UVKind), NN.hasUVs2 && tN._delayInfo.push(GN.i.UV2Kind), NN.hasUVs3 && tN._delayInfo.push(GN.i.UV3Kind), NN.hasUVs4 && tN._delayInfo.push(GN.i.UV4Kind), NN.hasUVs5 && tN._delayInfo.push(GN.i.UV5Kind), NN.hasUVs6 && tN._delayInfo.push(GN.i.UV6Kind), NN.hasColors && tN._delayInfo.push(GN.i.ColorKind), NN.hasMatricesIndices && tN._delayInfo.push(GN.i.MatricesIndicesKind), NN.hasMatricesWeights && tN._delayInfo.push(GN.i.MatricesWeightsKind), tN._delayLoadingFunction = cN.c._ImportGeometry, pN.c.ForceFullSceneLoadingForIncremental && tN._checkDelayState()) : ON || cN.c._ImportGeometry(NN, tN), NN.materialUniqueId ? tN._waitingMaterialId = NN.materialUniqueId : NN.materialId && (tN._waitingMaterialId = NN.materialId), NN.morphTargetManagerId > -1 && (tN._waitingMorphTargetManagerId = NN.morphTargetManagerId), void 0 !== NN.skeletonId && null !== NN.skeletonId && (tN.skeleton = nN.getLastSkeletonById(NN.skeletonId), tN._waitingSkeletonId = NN.skeletonId, NN.numBoneInfluencers && (tN.numBoneInfluencers = NN.numBoneInfluencers)), void 0 !== NN.skeletonUniqueId && null !== NN.skeletonUniqueId && (tN._waitingSkeletonUniqueId = NN.skeletonUniqueId), NN.animations) {
          for (let nN = 0; nN < NN.animations.length; nN++) {
            const eN = NN.animations[nN],
              ON = (0, SN.c)("BABYLON.Animation");
            ON && tN.animations.push(ON.Parse(eN))
          }
          bN.e.ParseAnimationRanges(tN, NN, nN)
        }
        if (NN.autoAnimate && nN.beginAnimation(tN, NN.autoAnimateFrom, NN.autoAnimateTo, NN.autoAnimateLoop, NN.autoAnimateSpeed || 1), NN.layerMask && !isNaN(NN.layerMask) ? tN.layerMask = Math.abs(parseInt(NN.layerMask)) : tN.layerMask = 268435455, NN.physicsImpostor && (tN.physicsImpostor = zN._PhysicsImpostorParser(nN, tN, NN)), NN.lodMeshIds && (tN._waitingData.lods = {
            ids: NN.lodMeshIds,
            distances: NN.lodDistances ? NN.lodDistances : null,
            coverages: NN.lodCoverages ? NN.lodCoverages : null
          }), NN.instances)
          for (let VN = 0; VN < NN.instances.length; VN++) {
            const eN = NN.instances[VN],
              ON = tN.createInstance(eN.name);
            if (eN.id && (ON.id = eN.id), gN.c && (eN.tags ? gN.c.AddTagsTo(ON, eN.tags) : gN.c.AddTagsTo(ON, NN.tags)), ON.position = wN.q.FromArray(eN.position), void 0 !== eN.metadata && (ON.metadata = eN.metadata), void 0 !== eN.parentId && (ON._waitingParentId = eN.parentId), void 0 !== eN.parentInstanceIndex && (ON._waitingParentInstanceIndex = eN.parentInstanceIndex), void 0 !== eN.isEnabled && null !== eN.isEnabled && ON.bJ(eN.isEnabled), void 0 !== eN.isVisible && null !== eN.isVisible && (ON.isVisible = eN.isVisible), void 0 !== eN.KT && null !== eN.KT && (ON.KT = eN.KT), eN.rotationQuaternion ? ON.rotationQuaternion = wN.f.FromArray(eN.rotationQuaternion) : eN.rotation && (ON.rotation = wN.q.FromArray(eN.rotation)), ON.pr = wN.q.FromArray(eN.pr), void 0 != eN.checkCollisions && null != eN.checkCollisions && (ON.checkCollisions = eN.checkCollisions), void 0 != eN.pickable && null != eN.pickable && (ON.KT = eN.pickable), void 0 != eN.showBoundingBox && null != eN.showBoundingBox && (ON.showBoundingBox = eN.showBoundingBox), void 0 != eN.showSubMeshesBoundingBox && null != eN.showSubMeshesBoundingBox && (ON.showSubMeshesBoundingBox = eN.showSubMeshesBoundingBox), void 0 != eN.alphaIndex && null != eN.showSubMeshesBoundingBox && (ON.alphaIndex = eN.alphaIndex), eN.physicsImpostor && (ON.physicsImpostor = zN._PhysicsImpostorParser(nN, ON, eN)), void 0 !== eN.actions && (ON._waitingData.actions = eN.actions), eN.animations) {
              for (let NN = 0; NN < eN.animations.length; NN++) {
                const nN = eN.animations[NN],
                  tN = (0, SN.c)("BABYLON.Animation");
                tN && ON.animations.push(tN.Parse(nN))
              }
              bN.e.ParseAnimationRanges(ON, eN, nN), eN.autoAnimate && nN.beginAnimation(ON, eN.autoAnimateFrom, eN.autoAnimateTo, eN.autoAnimateLoop, eN.autoAnimateSpeed || 1)
            }
          }
        if (NN.thinInstances) {
          const nN = NN.thinInstances;
          if (tN.NVN = !!nN.enablePicking, nN.matrixData ? (tN.dtN("matrix", new Float32Array(nN.matrixData), 16, !1), tN._thinInstanceDataStorage.matrixBufferSize = nN.matrixBufferSize, tN._thinInstanceDataStorage.instancesCount = nN.instancesCount) : tN._thinInstanceDataStorage.matrixBufferSize = nN.matrixBufferSize, NN.thinInstances.userThinInstance) {
            const nN = NN.thinInstances.userThinInstance;
            for (const NN in nN.data) tN.dtN(NN, new Float32Array(nN.data[NN]), nN.strides[NN], !1), tN._userThinInstanceBuffersStorage.sizes[NN] = nN.sizes[NN]
          }
        }
        return tN
      }
      setPositionsForCPUSkinning() {
        const NN = this._internalMeshDataInfo;
        if (!NN._sourcePositions) {
          const nN = this.getVerticesData(GN.i.PositionKind);
          if (!nN) return NN._sourcePositions;
          NN._sourcePositions = new Float32Array(nN), this.isVertexBufferUpdatable(GN.i.PositionKind) || this.setVerticesData(GN.i.PositionKind, nN, !0)
        }
        return NN._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const NN = this._internalMeshDataInfo;
        if (!NN._sourceNormals) {
          const nN = this.getVerticesData(GN.i.NormalKind);
          if (!nN) return NN._sourceNormals;
          NN._sourceNormals = new Float32Array(nN), this.isVertexBufferUpdatable(GN.i.NormalKind) || this.setVerticesData(GN.i.NormalKind, nN, !0)
        }
        return NN._sourceNormals
      }
      applySkeleton(NN) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.UW().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.UW().getFrameId(), !this.isVerticesDataPresent(GN.i.PositionKind)) return this;
        if (!this.isVerticesDataPresent(GN.i.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(GN.i.MatricesWeightsKind)) return this;
        const nN = this.isVerticesDataPresent(GN.i.NormalKind),
          eN = this._internalMeshDataInfo;
        if (!eN._sourcePositions) {
          const NN = this.vy.slice();
          this.setPositionsForCPUSkinning(), this.vy = NN
        }
        nN && !eN._sourceNormals && this.setNormalsForCPUSkinning();
        let tN = this.getVerticesData(GN.i.PositionKind);
        if (!tN) return this;
        tN instanceof Float32Array || (tN = new Float32Array(tN));
        let ON = this.getVerticesData(GN.i.NormalKind);
        if (nN) {
          if (!ON) return this;
          ON instanceof Float32Array || (ON = new Float32Array(ON))
        }
        const VN = this.getVerticesData(GN.i.MatricesIndicesKind),
          uN = this.getVerticesData(GN.i.MatricesWeightsKind);
        if (!uN || !VN) return this;
        const KN = this.numBoneInfluencers > 4,
          HN = KN ? this.getVerticesData(GN.i.MatricesIndicesExtraKind) : null,
          FN = KN ? this.getVerticesData(GN.i.MatricesWeightsExtraKind) : null,
          fN = NN.getTransformMatrices(this),
          rN = wN.q.Zero(),
          dN = new wN.d,
          LN = new wN.d;
        let BN, jN = 0;
        for (let TN = 0; TN < tN.length; TN += 3, jN += 4) {
          let NN;
          for (BN = 0; BN < 4; BN++) NN = uN[jN + BN], NN > 0 && (wN.d.FromFloat32ArrayToRefScaled(fN, Math.floor(16 * VN[jN + BN]), NN, LN), dN.addToSelf(LN));
          if (KN)
            for (BN = 0; BN < 4; BN++) NN = FN[jN + BN], NN > 0 && (wN.d.FromFloat32ArrayToRefScaled(fN, Math.floor(16 * HN[jN + BN]), NN, LN), dN.addToSelf(LN));
          wN.q.TransformCoordinatesFromFloatsToRef(eN._sourcePositions[TN], eN._sourcePositions[TN + 1], eN._sourcePositions[TN + 2], dN, rN), rN.toArray(tN, TN), nN && (wN.q.TransformNormalFromFloatsToRef(eN._sourceNormals[TN], eN._sourceNormals[TN + 1], eN._sourceNormals[TN + 2], dN, rN), rN.toArray(ON, TN)), dN.reset()
        }
        return this.updateVerticesData(GN.i.PositionKind, tN), nN && this.updateVerticesData(GN.i.NormalKind, ON), this
      }
      static MinMax(NN) {
        let nN = null,
          eN = null;
        for (const tN of NN) {
          const NN = tN.L_().boundingBox;
          nN && eN ? (nN.minimizeInPlace(NN.minimumWorld), eN.maximizeInPlace(NN.maximumWorld)) : (nN = NN.minimumWorld.clone(), eN = NN.maximumWorld.clone())
        }
        return nN && eN ? {
          min: nN,
          max: eN
        } : {
          min: wN.q.Zero(),
          max: wN.q.Zero()
        }
      }
      static Center(NN) {
        const nN = NN instanceof Array ? zN.MinMax(NN) : NN;
        return wN.q.Center(nN.min, nN.max)
      }
      static MergeMeshes(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0,
          ON = arguments.length > 4 ? arguments[4] : void 0,
          VN = arguments.length > 5 ? arguments[5] : void 0;
        return (0, JN.l)(zN._MergeMeshesCoroutine(NN, nN, eN, tN, ON, VN, !1))
      }
      static async MergeMeshesAsync(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0,
          ON = arguments.length > 4 ? arguments[4] : void 0,
          VN = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, JN.j)(zN._MergeMeshesCoroutine(NN, nN, eN, tN, ON, VN, !0), (0, JN.e)())
      }
      static * _MergeMeshesCoroutine(NN) {
        let nN, eN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tN = arguments.length > 2 ? arguments[2] : void 0,
          ON = arguments.length > 3 ? arguments[3] : void 0,
          VN = arguments.length > 4 ? arguments[4] : void 0,
          uN = arguments.length > 5 ? arguments[5] : void 0,
          KN = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (NN = NN.filter(Boolean)).length) return null;
        if (!tN) {
          let eN = 0;
          for (nN = 0; nN < NN.length; nN++)
            if (eN += NN[nN].getTotalVertices(), eN >= 65536) return IN.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const HN = NN[0];
        uN && (VN = !1, NN.sort(((NN, nN) => (NN.material?.uniqueId ?? -1) - (nN.material?.uniqueId ?? -1))));
        const FN = new Array,
          fN = new Array,
          rN = new Array,
          dN = NN[0].sideOrientation;
        for (nN = 0; nN < NN.length; nN++) {
          const eN = NN[nN];
          if (eN.zW) return IN.c.Warn("Cannot merge instance meshes."), null;
          if (dN !== eN.sideOrientation) return IN.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (VN || uN) {
            const NN = rN.reduce(((NN, nN) => Math.max(NN, nN.start + nN.count)), 0);
            if (uN)
              if (eN.material) {
                const nN = eN.material;
                if (nN instanceof DN.b) {
                  for (let NN = 0; NN < nN.BtN.length; NN++) FN.indexOf(nN.BtN[NN]) < 0 && FN.push(nN.BtN[NN]);
                  for (let tN = 0; tN < eN.vy.length; tN++) fN.push(FN.indexOf(nN.BtN[eN.vy[tN].materialIndex])), rN.push({
                    start: NN + eN.vy[tN].indexStart,
                    count: eN.vy[tN].indexCount
                  })
                } else {
                  FN.indexOf(nN) < 0 && FN.push(nN);
                  for (let tN = 0; tN < eN.vy.length; tN++) fN.push(FN.indexOf(nN)), rN.push({
                    start: NN + eN.vy[tN].indexStart,
                    count: eN.vy[tN].indexCount
                  })
                }
              } else
                for (let nN = 0; nN < eN.vy.length; nN++) fN.push(0), rN.push({
                  start: NN + eN.vy[nN].indexStart,
                  count: eN.vy[nN].indexCount
                });
            else rN.push({
              start: NN,
              count: eN.getTotalIndices()
            })
          }
        }
        if (uN && rN.length > 1) {
          let NN = 0;
          for (let nN = 1; nN < rN.length; nN++) {
            const eN = rN[NN],
              tN = rN[nN];
            fN[nN] === fN[NN] && eN.start + eN.count === tN.start ? eN.count += tN.count : (NN++, rN[NN] = tN, fN[NN] = fN[nN])
          }
          rN.length = NN + 1, fN.length = NN + 1
        }
        const LN = NN => {
            const nN = NN.computeWorldMatrix(!0);
            return {
              vertexData: sN.b.ExtractFromMesh(NN, !1, !1),
              transform: nN
            }
          },
          {
            vertexData: BN,
            transform: jN
          } = LN(NN[0]);
        KN && (yield);
        const TN = new Array(NN.length - 1);
        for (let JN = 1; JN < NN.length; JN++) TN[JN - 1] = LN(NN[JN]), KN && (yield);
        const hN = BN._mergeCoroutine(jN, TN, tN, KN, !eN);
        let RN = hN.next();
        for (; !RN.done;) KN && (yield), RN = hN.next();
        const XN = RN.value;
        ON || (ON = new zN(HN.name + "_merged", HN.UW()));
        const YN = XN._applyToCoroutine(ON, void 0, KN);
        let gN = YN.next();
        for (; !gN.done;) KN && (yield), gN = YN.next();
        if (ON.checkCollisions = HN.checkCollisions, ON.sideOrientation = HN.sideOrientation, eN)
          for (nN = 0; nN < NN.length; nN++) NN[nN].dispose();
        if (VN || uN) {
          for (ON.releaseSubMeshes(), nN = 0; nN < rN.length;) yN.d.CreateFromIndices(0, rN[nN].start, rN[nN].count, ON, void 0, !1), nN++;
          for (const NN of ON.vy) NN.refreshBoundingInfo();
          ON.computeWorldMatrix(!0)
        }
        if (uN) {
          const NN = new DN.b(HN.name + "_merged", HN.UW());
          NN.BtN = FN;
          for (let nN = 0; nN < ON.vy.length; nN++) ON.vy[nN].materialIndex = fN[nN];
          ON.material = NN
        } else ON.material = HN.material;
        return ON
      }
      NtN(NN) {
        NN._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(NN)
      }
      ttN(NN) {
        const nN = NN._indexInSourceMeshInstanceArray;
        if (-1 != nN) {
          if (nN !== this.instances.length - 1) {
            const NN = this.instances[this.instances.length - 1];
            this.instances[nN] = NN, NN._indexInSourceMeshInstanceArray = nN
          }
          NN._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === CN.c.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(NN) {
        const nN = this.UW();
        return nN.forcePointsCloud ? CN.c.PointFillMode : nN.forceWireframe ? CN.c.WireFrameFillMode : this.overrideRenderingFillMode ?? NN
      }
      setMaterialByID(NN) {
        return this.setMaterialById(NN)
      }
      static CreateRibbon(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(NN, nN, eN, tN, ON, VN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(NN, nN, eN, tN, ON) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(NN, nN, eN, tN, ON, VN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(NN, nN, eN, tN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(NN, nN, eN, tN, ON, VN, uN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(NN, nN, eN, tN, ON) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(NN, nN, eN, tN, ON, VN, uN, KN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(NN, nN, eN, tN, ON, VN, uN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(NN, nN, eN, tN, ON, VN, uN, KN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(NN, nN, eN, tN, ON, VN, uN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(NN, nN, eN, tN, ON) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(NN, nN, eN, tN, ON, VN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(NN, nN, eN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(NN, nN, eN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(NN, nN, eN, tN, ON, VN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(NN, nN, eN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(NN) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    zN.FRONTSIDE = sN.b.FRONTSIDE, zN.BACKSIDE = sN.b.BACKSIDE, zN.DOUBLESIDE = sN.b.DOUBLESIDE, zN.DEFAULTSIDE = sN.b.DEFAULTSIDE, zN.NO_CAP = 0, zN.CAP_START = 1, zN.CAP_END = 2, zN.CAP_ALL = 3, zN.NO_FLIP = 0, zN.FLIP_TILE = 1, zN.ROTATE_TILE = 2, zN.FLIP_ROW = 3, zN.ROTATE_ROW = 4, zN.FLIP_N_ROTATE_TILE = 5, zN.FLIP_N_ROTATE_ROW = 6, zN.CENTER = 0, zN.LEFT = 1, zN.RIGHT = 2, zN.TOP = 3, zN.BOTTOM = 4, zN.INSTANCEDMESH_SORT_TRANSPARENT = !1, zN._GroundMeshParser = (NN, nN) => {
      throw (0, kN.k)("GroundMesh")
    }, zN._GoldbergMeshParser = (NN, nN) => {
      throw (0, kN.k)("GoldbergMesh")
    }, zN._LinesMeshParser = (NN, nN) => {
      throw (0, kN.k)("LinesMesh")
    }, zN._GreasedLineMeshParser = (NN, nN) => {
      throw (0, kN.k)("GreasedLineMesh")
    }, zN._GreasedLineRibbonMeshParser = (NN, nN) => {
      throw (0, kN.k)("GreasedLineRibbonMesh")
    }, zN._TrailMeshParser = (NN, nN) => {
      throw (0, kN.k)("TrailMesh")
    }, zN._GaussianSplattingMeshParser = (NN, nN) => {
      throw (0, kN.k)("GaussianSplattingMesh")
    }, zN._GaussianSplattingPartProxyMeshParser = (NN, nN) => {
      throw (0, kN.k)("GaussianSplattingPartProxyMesh")
    }, zN._GaussianSplattingCompoundMeshParser = (NN, nN) => {
      throw (0, kN.k)("GaussianSplattingCompoundMesh")
    };
    let qN = !1;

    function AN() {
      qN || (qN = !0, (0, SN.e)("BABYLON.Mesh", zN))
    }(tN = zN.prototype).f_ ?? (tN.f_ = (0, kN.i)("Mesh", "f_")), (ON = zN.prototype).simplify ?? (ON.simplify = (0, kN.i)("Mesh", "simplify")), (VN = zN.prototype).thinInstanceAdd ?? (VN.thinInstanceAdd = (0, kN.i)("Mesh", "thinInstanceAdd")), (uN = zN.prototype).thinInstanceAddSelf ?? (uN.thinInstanceAddSelf = (0, kN.i)("Mesh", "thinInstanceAddSelf")), (KN = zN.prototype).thinInstanceRegisterAttribute ?? (KN.thinInstanceRegisterAttribute = (0, kN.i)("Mesh", "thinInstanceRegisterAttribute")), (HN = zN.prototype).thinInstanceSetMatrixAt ?? (HN.thinInstanceSetMatrixAt = (0, kN.i)("Mesh", "thinInstanceSetMatrixAt")), (FN = zN.prototype).thinInstanceSetAttributeAt ?? (FN.thinInstanceSetAttributeAt = (0, kN.i)("Mesh", "thinInstanceSetAttributeAt")), (fN = zN.prototype).dtN ?? (fN.dtN = (0, kN.i)("Mesh", "dtN")), (rN = zN.prototype).thinInstanceGetWorldMatrices ?? (rN.thinInstanceGetWorldMatrices = (0, kN.i)("Mesh", "thinInstanceGetWorldMatrices")), (dN = zN.prototype).KtN ?? (dN.KtN = (0, kN.i)("Mesh", "KtN")), (LN = zN.prototype).thinInstancePartialBufferUpdate ?? (LN.thinInstancePartialBufferUpdate = (0, kN.i)("Mesh", "thinInstancePartialBufferUpdate")), (BN = zN.prototype).thinInstanceRefreshBoundingInfo ?? (BN.thinInstanceRefreshBoundingInfo = (0, kN.i)("Mesh", "thinInstanceRefreshBoundingInfo")), (jN = zN.prototype).getEmittedParticleSystems ?? (jN.getEmittedParticleSystems = (0, kN.i)("Mesh", "getEmittedParticleSystems")), (TN = zN.prototype).getHierarchyEmittedParticleSystems ?? (TN.getHierarchyEmittedParticleSystems = (0, kN.i)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(zN.prototype, "edgesShareWithInstances") || Object.defineProperty(zN.prototype, "edgesShareWithInstances", (0, kN.g)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(zN.prototype, "NVN") || Object.defineProperty(zN.prototype, "NVN", (0, kN.g)("Mesh", "NVN")), Object.getOwnPropertyDescriptor(zN.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(zN.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, kN.g)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(zN.prototype, "WeN") || Object.defineProperty(zN.prototype, "WeN", (0, kN.g)("Mesh", "WeN"))
  },
  45179: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => BN
    });
    var tN = eN(44781),
      ON = eN(41256),
      VN = eN(44917),
      uN = eN(44658),
      KN = eN(41365),
      HN = eN(42991),
      FN = eN(44785),
      fN = eN(45177),
      rN = eN(44824),
      dN = eN(45069);
    class LN {}
    let BN = (() => {
      var NN;
      let nN, eN, BN, jN, TN = [];
      return NN = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, fN.f)(this._applyToCoroutine.bind(this)), this.uniqueId = NN._UniqueIdGenerator, NN._UniqueIdGenerator++
        }
        set(NN, nN) {
          switch (NN.length || HN.c.Warn(`Setting vertex data kind '${nN}' with an empty array`), nN) {
            case VN.i.PositionKind:
              this.positions = NN;
              break;
            case VN.i.NormalKind:
              this.normals = NN;
              break;
            case VN.i.TangentKind:
              this.tangents = NN;
              break;
            case VN.i.UVKind:
              this.uvs = NN;
              break;
            case VN.i.UV2Kind:
              this.uvs2 = NN;
              break;
            case VN.i.UV3Kind:
              this.uvs3 = NN;
              break;
            case VN.i.UV4Kind:
              this.uvs4 = NN;
              break;
            case VN.i.UV5Kind:
              this.uvs5 = NN;
              break;
            case VN.i.UV6Kind:
              this.uvs6 = NN;
              break;
            case VN.i.ColorKind:
              this.colors = NN;
              break;
            case VN.i.MatricesIndicesKind:
              this.matricesIndices = NN;
              break;
            case VN.i.MatricesWeightsKind:
              this.matricesWeights = NN;
              break;
            case VN.i.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = NN;
              break;
            case VN.i.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = NN
          }
        }
        applyToMesh(NN, nN) {
          return this._applyTo(NN, nN, !1), this
        }
        applyToGeometry(NN, nN) {
          return this._applyTo(NN, nN, !1), this
        }
        updateMesh(NN) {
          return this._update(NN), this
        }
        updateGeometry(NN) {
          return this._update(NN), this
        }* _applyToCoroutine(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eN = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (NN.setVerticesData(VN.i.PositionKind, this.positions, nN), eN && (yield)), this.normals && (NN.setVerticesData(VN.i.NormalKind, this.normals, nN), eN && (yield)), this.tangents && (NN.setVerticesData(VN.i.TangentKind, this.tangents, nN), eN && (yield)), this.uvs && (NN.setVerticesData(VN.i.UVKind, this.uvs, nN), eN && (yield)), this.uvs2 && (NN.setVerticesData(VN.i.UV2Kind, this.uvs2, nN), eN && (yield)), this.uvs3 && (NN.setVerticesData(VN.i.UV3Kind, this.uvs3, nN), eN && (yield)), this.uvs4 && (NN.setVerticesData(VN.i.UV4Kind, this.uvs4, nN), eN && (yield)), this.uvs5 && (NN.setVerticesData(VN.i.UV5Kind, this.uvs5, nN), eN && (yield)), this.uvs6 && (NN.setVerticesData(VN.i.UV6Kind, this.uvs6, nN), eN && (yield)), this.colors) {
            const tN = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            NN.setVerticesData(VN.i.ColorKind, this.colors, nN, tN), this.hasVertexAlpha && void 0 !== NN.hasVertexAlpha && (NN.hasVertexAlpha = !0), eN && (yield)
          }
          if (this.matricesIndices && (NN.setVerticesData(VN.i.MatricesIndicesKind, this.matricesIndices, nN), eN && (yield)), this.matricesWeights && (NN.setVerticesData(VN.i.MatricesWeightsKind, this.matricesWeights, nN), eN && (yield)), this.matricesIndicesExtra && (NN.setVerticesData(VN.i.MatricesIndicesExtraKind, this.matricesIndicesExtra, nN), eN && (yield)), this.matricesWeightsExtra && (NN.setVerticesData(VN.i.MatricesWeightsExtraKind, this.matricesWeightsExtra, nN), eN && (yield)), this.indices ? (NN.setIndices(this.indices, null, nN), eN && (yield)) : NN.setIndices([], null), NN.vy && this.materialInfos && this.materialInfos.length > 1) {
            const nN = NN;
            nN.vy = [];
            for (const NN of this.materialInfos) new dN.d(NN.materialIndex, NN.verticesStart, NN.verticesCount, NN.indexStart, NN.indexCount, nN)
          }
          return this
        }
        _update(NN, nN, eN) {
          return this.positions && NN.updateVerticesData(VN.i.PositionKind, this.positions, nN, eN), this.normals && NN.updateVerticesData(VN.i.NormalKind, this.normals, nN, eN), this.tangents && NN.updateVerticesData(VN.i.TangentKind, this.tangents, nN, eN), this.uvs && NN.updateVerticesData(VN.i.UVKind, this.uvs, nN, eN), this.uvs2 && NN.updateVerticesData(VN.i.UV2Kind, this.uvs2, nN, eN), this.uvs3 && NN.updateVerticesData(VN.i.UV3Kind, this.uvs3, nN, eN), this.uvs4 && NN.updateVerticesData(VN.i.UV4Kind, this.uvs4, nN, eN), this.uvs5 && NN.updateVerticesData(VN.i.UV5Kind, this.uvs5, nN, eN), this.uvs6 && NN.updateVerticesData(VN.i.UV6Kind, this.uvs6, nN, eN), this.colors && NN.updateVerticesData(VN.i.ColorKind, this.colors, nN, eN), this.matricesIndices && NN.updateVerticesData(VN.i.MatricesIndicesKind, this.matricesIndices, nN, eN), this.matricesWeights && NN.updateVerticesData(VN.i.MatricesWeightsKind, this.matricesWeights, nN, eN), this.matricesIndicesExtra && NN.updateVerticesData(VN.i.MatricesIndicesExtraKind, this.matricesIndicesExtra, nN, eN), this.matricesWeightsExtra && NN.updateVerticesData(VN.i.MatricesWeightsExtraKind, this.matricesWeightsExtra, nN, eN), this.indices && NN.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN.length;
          const VN = ON.m.AB[0],
            uN = ON.m.AB[1];
          for (let KN = eN; KN < eN + tN; KN += 3) ON.q.FromArrayToRef(NN, KN, VN), ON.q.TransformCoordinatesToRef(VN, nN, uN), NN[KN] = uN.x, NN[KN + 1] = uN.y, NN[KN + 2] = uN.z
        }
        static _TransformVector3Normals(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN.length;
          const VN = ON.m.AB[0],
            uN = ON.m.AB[1];
          for (let KN = eN; KN < eN + tN; KN += 3) ON.q.FromArrayToRef(NN, KN, VN), ON.q.TransformNormalToRef(VN, nN, uN), NN[KN] = uN.x, NN[KN + 1] = uN.y, NN[KN + 2] = uN.z
        }
        static _TransformVector4Normals(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN.length;
          const VN = ON.m.Vector4[0],
            uN = ON.m.Vector4[1];
          for (let KN = eN; KN < eN + tN; KN += 4) ON.s.FromArrayToRef(NN, KN, VN), ON.s.TransformNormalToRef(VN, nN, uN), NN[KN] = uN.x, NN[KN + 1] = uN.y, NN[KN + 2] = uN.z, NN[KN + 3] = uN.w
        }
        static _FlipFaces(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NN.length;
          for (let tN = nN; tN < nN + eN; tN += 3) {
            const nN = NN[tN + 1];
            NN[tN + 1] = NN[tN + 2], NN[tN + 2] = nN
          }
        }
        transform(nN) {
          const eN = nN.determinant() < 0;
          return this.positions && NN._TransformVector3Coordinates(this.positions, nN), this.normals && NN._TransformVector3Normals(this.normals, nN), this.tangents && NN._TransformVector4Normals(this.tangents, nN), eN && this.indices && NN._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const nN = [];
          for (const eN of this.materialInfos) {
            const tN = new NN;
            if (this.positions && (tN.positions = this.positions.slice(3 * eN.verticesStart, 3 * (eN.verticesCount + eN.verticesStart))), this.normals && (tN.normals = this.normals.slice(3 * eN.verticesStart, 3 * (eN.verticesCount + eN.verticesStart))), this.tangents && (tN.tangents = this.tangents.slice(4 * eN.verticesStart, 4 * (eN.verticesCount + eN.verticesStart))), this.colors && (tN.colors = this.colors.slice(4 * eN.verticesStart, 4 * (eN.verticesCount + eN.verticesStart))), this.uvs && (tN.uvs = this.uvs.slice(2 * eN.verticesStart, 2 * (eN.verticesCount + eN.verticesStart))), this.uvs2 && (tN.uvs2 = this.uvs2.slice(2 * eN.verticesStart, 2 * (eN.verticesCount + eN.verticesStart))), this.uvs3 && (tN.uvs3 = this.uvs3.slice(2 * eN.verticesStart, 2 * (eN.verticesCount + eN.verticesStart))), this.uvs4 && (tN.uvs4 = this.uvs4.slice(2 * eN.verticesStart, 2 * (eN.verticesCount + eN.verticesStart))), this.uvs5 && (tN.uvs5 = this.uvs5.slice(2 * eN.verticesStart, 2 * (eN.verticesCount + eN.verticesStart))), this.uvs6 && (tN.uvs6 = this.uvs6.slice(2 * eN.verticesStart, 2 * (eN.verticesCount + eN.verticesStart))), this.matricesIndices && (tN.matricesIndices = this.matricesIndices.slice(4 * eN.verticesStart, 4 * (eN.verticesCount + eN.verticesStart))), this.matricesIndicesExtra && (tN.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * eN.verticesStart, 4 * (eN.verticesCount + eN.verticesStart))), this.matricesWeights && (tN.matricesWeights = this.matricesWeights.slice(4 * eN.verticesStart, 4 * (eN.verticesCount + eN.verticesStart))), this.matricesWeightsExtra && (tN.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * eN.verticesStart, 4 * (eN.verticesCount + eN.verticesStart))), this.indices) {
              tN.indices = [];
              for (let NN = eN.indexStart; NN < eN.indexStart + eN.indexCount; NN++) tN.indices.push(this.indices[NN] - eN.verticesStart)
            }
            const ON = new LN;
            ON.indexStart = 0, ON.indexCount = tN.indices ? tN.indices.length : 0, ON.materialIndex = eN.materialIndex, ON.verticesStart = 0, ON.verticesCount = (tN.positions ? tN.positions.length : 0) / 3, tN.materialInfos = [ON], nN.push(tN)
          }
          return nN
        }
        merge(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const VN = Array.isArray(NN) ? NN.map((NN => ({
            vertexData: NN
          }))) : [{
            vertexData: NN
          }];
          return (0, fN.l)(this._mergeCoroutine(void 0, VN, nN, !1, eN, tN, ON))
        }* _mergeCoroutine(nN, eN) {
          let tN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            ON = arguments.length > 3 ? arguments[3] : void 0,
            uN = arguments.length > 4 ? arguments[4] : void 0,
            KN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            HN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let FN = eN.map((NN => NN.vertexData)),
            fN = this;
          if (HN)
            for (const NN of FN) NN && (NN._validate(), !this.normals && NN.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && NN.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && NN.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && NN.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && NN.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && NN.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && NN.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && NN.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && NN.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && NN.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && NN.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && NN.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && NN.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const NN of FN)
            if (NN)
              if (HN) this.normals && !NN.normals && (NN.normals = new Float32Array(NN.positions.length)), this.tangents && !NN.tangents && (NN.tangents = new Float32Array(NN.positions.length / 3 * 4)), this.uvs && !NN.uvs && (NN.uvs = new Float32Array(NN.positions.length / 3 * 2)), this.uvs2 && !NN.uvs2 && (NN.uvs2 = new Float32Array(NN.positions.length / 3 * 2)), this.uvs3 && !NN.uvs3 && (NN.uvs3 = new Float32Array(NN.positions.length / 3 * 2)), this.uvs4 && !NN.uvs4 && (NN.uvs4 = new Float32Array(NN.positions.length / 3 * 2)), this.uvs5 && !NN.uvs5 && (NN.uvs5 = new Float32Array(NN.positions.length / 3 * 2)), this.uvs6 && !NN.uvs6 && (NN.uvs6 = new Float32Array(NN.positions.length / 3 * 2)), this.colors && !NN.colors && (NN.colors = new Float32Array(NN.positions.length / 3 * 4), NN.colors.fill(1)), this.matricesIndices && !NN.matricesIndices && (NN.matricesIndices = new Float32Array(NN.positions.length / 3 * 4)), this.matricesWeights && !NN.matricesWeights && (NN.matricesWeights = new Float32Array(NN.positions.length / 3 * 4)), this.matricesIndicesExtra && !NN.matricesIndicesExtra && (NN.matricesIndicesExtra = new Float32Array(NN.positions.length / 3 * 4)), this.matricesWeightsExtra && !NN.matricesWeightsExtra && (NN.matricesWeightsExtra = new Float32Array(NN.positions.length / 3 * 4));
              else if (NN._validate(), !this.normals !== !NN.normals || !this.tangents !== !NN.tangents || !this.uvs !== !NN.uvs || !this.uvs2 !== !NN.uvs2 || !this.uvs3 !== !NN.uvs3 || !this.uvs4 !== !NN.uvs4 || !this.uvs5 !== !NN.uvs5 || !this.uvs6 !== !NN.uvs6 || !this.colors !== !NN.colors || !this.matricesIndices !== !NN.matricesIndices || !this.matricesWeights !== !NN.matricesWeights || !this.matricesIndicesExtra !== !NN.matricesIndicesExtra || !this.matricesWeightsExtra !== !NN.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (KN) {
            let NN, tN = 0,
              ON = 0;
            const VN = [];
            let uN = null;
            const KN = [];
            for (const eN of this.splitBasedOnMaterialID()) KN.push({
              vertexData: eN,
              transform: nN
            });
            for (const nN of eN)
              if (nN.vertexData)
                for (const NN of nN.vertexData.splitBasedOnMaterialID()) KN.push({
                  vertexData: NN,
                  transform: nN.transform
                });
            KN.sort(((NN, nN) => {
              const eN = NN.vertexData.materialInfos ? NN.vertexData.materialInfos[0].materialIndex : 0,
                tN = nN.vertexData.materialInfos ? nN.vertexData.materialInfos[0].materialIndex : 0;
              return eN > tN ? 1 : eN === tN ? 0 : -1
            }));
            for (const nN of KN) {
              const eN = nN.vertexData;
              if (NN = eN.materialInfos ? eN.materialInfos[0].materialIndex : 0, uN && uN.materialIndex === NN) uN.indexCount += eN.indices.length, uN.verticesCount += eN.positions.length / 3;
              else {
                const nN = new LN;
                nN.materialIndex = NN, nN.indexStart = tN, nN.indexCount = eN.indices.length, nN.verticesStart = ON, nN.verticesCount = eN.positions.length / 3, VN.push(nN), uN = nN
              }
              tN += eN.indices.length, ON += eN.positions.length / 3
            }
            const HN = KN.splice(0, 1)[0];
            fN = HN.vertexData, nN = HN.transform, FN = KN.map((NN => NN.vertexData)), eN = KN, this.materialInfos = VN
          }
          const rN = FN.reduce(((NN, nN) => NN + (nN.indices?.length ?? 0)), fN.indices?.length ?? 0);
          let dN = uN || FN.some((NN => NN.indices === fN.indices)) ? fN.indices?.slice() : fN.indices;
          if (rN > 0) {
            let VN = dN?.length ?? 0;
            if (dN || (dN = new Array(rN)), dN.length !== rN) {
              if (Array.isArray(dN)) dN.length = rN;
              else {
                const NN = tN || dN instanceof Uint32Array ? new Uint32Array(rN) : new Uint16Array(rN);
                NN.set(dN), dN = NN
              }
              nN && nN.determinant() < 0 && NN._FlipFaces(dN, 0, VN)
            }
            let uN = fN.positions ? fN.positions.length / 3 : 0;
            for (const {
                vertexData: nN,
                transform: tN
              }
              of eN)
              if (nN.indices) {
                for (let NN = 0; NN < nN.indices.length; NN++) dN[VN + NN] = nN.indices[NN] + uN;
                tN && tN.determinant() < 0 && NN._FlipFaces(dN, VN, nN.indices.length), uN += nN.positions.length / 3, VN += nN.indices.length, ON && (yield)
              }
          }
          return this.indices = dN, this.positions = NN._MergeElement(VN.i.PositionKind, fN.positions, nN, eN.map((NN => [NN.vertexData.positions, NN.transform]))), ON && (yield), fN.normals && (this.normals = NN._MergeElement(VN.i.NormalKind, fN.normals, nN, eN.map((NN => [NN.vertexData.normals, NN.transform]))), ON && (yield)), fN.tangents && (this.tangents = NN._MergeElement(VN.i.TangentKind, fN.tangents, nN, eN.map((NN => [NN.vertexData.tangents, NN.transform]))), ON && (yield)), fN.uvs && (this.uvs = NN._MergeElement(VN.i.UVKind, fN.uvs, nN, eN.map((NN => [NN.vertexData.uvs, NN.transform]))), ON && (yield)), fN.uvs2 && (this.uvs2 = NN._MergeElement(VN.i.UV2Kind, fN.uvs2, nN, eN.map((NN => [NN.vertexData.uvs2, NN.transform]))), ON && (yield)), fN.uvs3 && (this.uvs3 = NN._MergeElement(VN.i.UV3Kind, fN.uvs3, nN, eN.map((NN => [NN.vertexData.uvs3, NN.transform]))), ON && (yield)), fN.uvs4 && (this.uvs4 = NN._MergeElement(VN.i.UV4Kind, fN.uvs4, nN, eN.map((NN => [NN.vertexData.uvs4, NN.transform]))), ON && (yield)), fN.uvs5 && (this.uvs5 = NN._MergeElement(VN.i.UV5Kind, fN.uvs5, nN, eN.map((NN => [NN.vertexData.uvs5, NN.transform]))), ON && (yield)), fN.uvs6 && (this.uvs6 = NN._MergeElement(VN.i.UV6Kind, fN.uvs6, nN, eN.map((NN => [NN.vertexData.uvs6, NN.transform]))), ON && (yield)), fN.colors && (this.colors = NN._MergeElement(VN.i.ColorKind, fN.colors, nN, eN.map((NN => [NN.vertexData.colors, NN.transform]))), (void 0 !== fN.hasVertexAlpha || eN.some((NN => void 0 !== NN.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = fN.hasVertexAlpha || eN.some((NN => NN.vertexData.hasVertexAlpha))), ON && (yield)), fN.matricesIndices && (this.matricesIndices = NN._MergeElement(VN.i.MatricesIndicesKind, fN.matricesIndices, nN, eN.map((NN => [NN.vertexData.matricesIndices, NN.transform]))), ON && (yield)), fN.matricesWeights && (this.matricesWeights = NN._MergeElement(VN.i.MatricesWeightsKind, fN.matricesWeights, nN, eN.map((NN => [NN.vertexData.matricesWeights, NN.transform]))), ON && (yield)), fN.matricesIndicesExtra && (this.matricesIndicesExtra = NN._MergeElement(VN.i.MatricesIndicesExtraKind, fN.matricesIndicesExtra, nN, eN.map((NN => [NN.vertexData.matricesIndicesExtra, NN.transform]))), ON && (yield)), fN.matricesWeightsExtra && (this.matricesWeightsExtra = NN._MergeElement(VN.i.MatricesWeightsExtraKind, fN.matricesWeightsExtra, nN, eN.map((NN => [NN.vertexData.matricesWeightsExtra, NN.transform])))), this
        }
        static _MergeElement(nN, eN, tN, ON) {
          const uN = ON.filter((NN => null !== NN[0] && void 0 !== NN[0]));
          if (!eN && 0 == uN.length) return eN;
          if (!eN) return this._MergeElement(nN, uN[0][0], uN[0][1], uN.slice(1));
          const KN = uN.reduce(((NN, nN) => NN + nN[0].length), eN.length),
            HN = nN === VN.i.PositionKind ? NN._TransformVector3Coordinates : nN === VN.i.NormalKind ? NN._TransformVector3Normals : nN === VN.i.TangentKind ? NN._TransformVector4Normals : () => {};
          if (eN instanceof Float32Array) {
            const NN = new Float32Array(KN);
            NN.set(eN), tN && HN(NN, tN, 0, eN.length);
            let nN = eN.length;
            for (const [eN, tN] of uN) NN.set(eN, nN), tN && HN(NN, tN, nN, eN.length), nN += eN.length;
            return NN
          } {
            const NN = new Array(KN);
            for (let tN = 0; tN < eN.length; tN++) NN[tN] = eN[tN];
            tN && HN(NN, tN, 0, eN.length);
            let nN = eN.length;
            for (const [eN, tN] of uN) {
              for (let tN = 0; tN < eN.length; tN++) NN[nN + tN] = eN[tN];
              tN && HN(NN, tN, nN, eN.length), nN += eN.length
            }
            return NN
          }
        }
        _validate() {
          if (!this.positions) throw new rN.j("Positions are required", rN.h.MeshInvalidPositionsError);
          const NN = (NN, nN) => {
              const eN = (0, VN.g)(NN);
              if (nN.length % eN !== 0) throw new Error("The " + NN + "s array count must be a multiple of " + eN);
              return nN.length / eN
            },
            nN = NN(VN.i.PositionKind, this.positions),
            eN = (eN, tN) => {
              const ON = NN(eN, tN);
              if (ON !== nN) throw new Error("The " + eN + "s element count (" + ON + ") does not match the positions count (" + nN + ")")
            };
          this.normals && eN(VN.i.NormalKind, this.normals), this.tangents && eN(VN.i.TangentKind, this.tangents), this.uvs && eN(VN.i.UVKind, this.uvs), this.uvs2 && eN(VN.i.UV2Kind, this.uvs2), this.uvs3 && eN(VN.i.UV3Kind, this.uvs3), this.uvs4 && eN(VN.i.UV4Kind, this.uvs4), this.uvs5 && eN(VN.i.UV5Kind, this.uvs5), this.uvs6 && eN(VN.i.UV6Kind, this.uvs6), this.colors && eN(VN.i.ColorKind, this.colors), this.matricesIndices && eN(VN.i.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && eN(VN.i.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && eN(VN.i.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && eN(VN.i.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const nN = this.serialize();
          return NN.Parse(nN)
        }
        serialize() {
          const NN = {};
          if (this.positions && (NN.positions = Array.from(this.positions)), this.normals && (NN.normals = Array.from(this.normals)), this.tangents && (NN.tangents = Array.from(this.tangents)), this.uvs && (NN.uvs = Array.from(this.uvs)), this.uvs2 && (NN.uvs2 = Array.from(this.uvs2)), this.uvs3 && (NN.uvs3 = Array.from(this.uvs3)), this.uvs4 && (NN.uvs4 = Array.from(this.uvs4)), this.uvs5 && (NN.uvs5 = Array.from(this.uvs5)), this.uvs6 && (NN.uvs6 = Array.from(this.uvs6)), this.colors && (NN.colors = Array.from(this.colors), NN.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (NN.matricesIndices = Array.from(this.matricesIndices), NN.matricesIndicesExpanded = !0), this.matricesWeights && (NN.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (NN.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), NN.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (NN.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), NN.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            NN.materialInfos = [];
            for (const nN of this.materialInfos) {
              const eN = {
                indexStart: nN.indexStart,
                indexCount: nN.indexCount,
                materialIndex: nN.materialIndex,
                verticesStart: nN.verticesStart,
                verticesCount: nN.verticesCount
              };
              NN.materialInfos.push(eN)
            }
          }
          return NN
        }
        static ExtractFromMesh(nN, eN, tN) {
          return NN._ExtractFrom(nN, eN, tN)
        }
        static ExtractFromGeometry(nN, eN, tN) {
          return NN._ExtractFrom(nN, eN, tN)
        }
        static _ExtractFrom(nN, eN, tN) {
          const ON = new NN;
          if (nN.isVerticesDataPresent(VN.i.PositionKind) && (ON.positions = nN.getVerticesData(VN.i.PositionKind, eN, tN)), nN.isVerticesDataPresent(VN.i.NormalKind) && (ON.normals = nN.getVerticesData(VN.i.NormalKind, eN, tN)), nN.isVerticesDataPresent(VN.i.TangentKind) && (ON.tangents = nN.getVerticesData(VN.i.TangentKind, eN, tN)), nN.isVerticesDataPresent(VN.i.UVKind) && (ON.uvs = nN.getVerticesData(VN.i.UVKind, eN, tN)), nN.isVerticesDataPresent(VN.i.UV2Kind) && (ON.uvs2 = nN.getVerticesData(VN.i.UV2Kind, eN, tN)), nN.isVerticesDataPresent(VN.i.UV3Kind) && (ON.uvs3 = nN.getVerticesData(VN.i.UV3Kind, eN, tN)), nN.isVerticesDataPresent(VN.i.UV4Kind) && (ON.uvs4 = nN.getVerticesData(VN.i.UV4Kind, eN, tN)), nN.isVerticesDataPresent(VN.i.UV5Kind) && (ON.uvs5 = nN.getVerticesData(VN.i.UV5Kind, eN, tN)), nN.isVerticesDataPresent(VN.i.UV6Kind) && (ON.uvs6 = nN.getVerticesData(VN.i.UV6Kind, eN, tN)), nN.isVerticesDataPresent(VN.i.ColorKind)) {
            const NN = nN.geometry || nN,
              uN = NN.getVertexBuffer(VN.i.ColorKind),
              KN = NN.getVerticesData(VN.i.ColorKind, eN, tN);
            if (3 === uN.getSize()) {
              const NN = new Float32Array(4 * KN.length / 3);
              for (let nN = 0, eN = 0; nN < KN.length; nN += 3, eN += 4) NN[eN] = KN[nN], NN[eN + 1] = KN[nN + 1], NN[eN + 2] = KN[nN + 2], NN[eN + 3] = 1;
              ON.colors = NN
            } else {
              if (4 !== uN.getSize()) throw new Error(`Unexpected number of color components: ${uN.getSize()}`);
              ON.colors = KN
            }
          }
          return nN.isVerticesDataPresent(VN.i.MatricesIndicesKind) && (ON.matricesIndices = nN.getVerticesData(VN.i.MatricesIndicesKind, eN, tN)), nN.isVerticesDataPresent(VN.i.MatricesWeightsKind) && (ON.matricesWeights = nN.getVerticesData(VN.i.MatricesWeightsKind, eN, tN)), nN.isVerticesDataPresent(VN.i.MatricesIndicesExtraKind) && (ON.matricesIndicesExtra = nN.getVerticesData(VN.i.MatricesIndicesExtraKind, eN, tN)), nN.isVerticesDataPresent(VN.i.MatricesWeightsExtraKind) && (ON.matricesWeightsExtra = nN.getVerticesData(VN.i.MatricesWeightsExtraKind, eN, tN)), ON.indices = nN.WuN(eN, tN), ON
        }
        static CreateRibbon(NN) {
          throw (0, uN.k)("ribbonBuilder")
        }
        static CreateBox(NN) {
          throw (0, uN.k)("boxBuilder")
        }
        static CreateTiledBox(NN) {
          throw (0, uN.k)("tiledBoxBuilder")
        }
        static CreateTiledPlane(NN) {
          throw (0, uN.k)("tiledPlaneBuilder")
        }
        static CreateSphere(NN) {
          throw (0, uN.k)("sphereBuilder")
        }
        static CreateCylinder(NN) {
          throw (0, uN.k)("cylinderBuilder")
        }
        static CreateTorus(NN) {
          throw (0, uN.k)("torusBuilder")
        }
        static CreateLineSystem(NN) {
          throw (0, uN.k)("linesBuilder")
        }
        static CreateDashedLines(NN) {
          throw (0, uN.k)("linesBuilder")
        }
        static CreateGround(NN) {
          throw (0, uN.k)("groundBuilder")
        }
        static CreateTiledGround(NN) {
          throw (0, uN.k)("groundBuilder")
        }
        static CreateGroundFromHeightMap(NN) {
          throw (0, uN.k)("groundBuilder")
        }
        static CreatePlane(NN) {
          throw (0, uN.k)("planeBuilder")
        }
        static CreateDisc(NN) {
          throw (0, uN.k)("discBuilder")
        }
        static CreatePolygon(NN, nN, eN, tN, ON, VN, KN) {
          throw (0, uN.k)("polygonBuilder")
        }
        static CreateIcoSphere(NN) {
          throw (0, uN.k)("icoSphereBuilder")
        }
        static CreatePolyhedron(NN) {
          throw (0, uN.k)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || ON.q.Up();
          throw (0, uN.k)("capsuleBuilder")
        }
        static CreateTorusKnot(NN) {
          throw (0, uN.k)("torusKnotBuilder")
        }
        static ComputeNormals(NN, nN, eN, tN) {
          let VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN, RN, XN, YN, gN, JN, iN, wN, ZN = !1,
            bN = !1,
            GN = !1,
            sN = !1,
            cN = 1,
            oN = 0,
            yN = null;
          tN && (ZN = !!tN.facetNormals, bN = !!tN.facetPositions, GN = !!tN.facetPartitioning, cN = !0 === tN.useRightHandedSystem ? -1 : 1, oN = tN.ratio || 0, sN = !!tN.depthSort, yN = tN.distanceTo, sN && void 0 === yN && (yN = ON.q.Zero()));
          let CN = 0,
            MN = 0,
            DN = 0,
            pN = 0;
          for (GN && tN && tN.bbSize && (CN = tN.subDiv.X * oN / tN.bbSize.x, MN = tN.subDiv.Y * oN / tN.bbSize.y, DN = tN.subDiv.Z * oN / tN.bbSize.z, pN = tN.subDiv.max * tN.subDiv.max, tN.facetPartitioning.length = 0), VN = 0; VN < NN.length; VN++) eN[VN] = 0;
          const vN = nN.length / 3 | 0;
          for (VN = 0; VN < vN; VN++) {
            if (TN = 3 * nN[3 * VN], hN = TN + 1, RN = TN + 2, XN = 3 * nN[3 * VN + 1], YN = XN + 1, gN = XN + 2, JN = 3 * nN[3 * VN + 2], iN = JN + 1, wN = JN + 2, uN = NN[TN] - NN[XN], KN = NN[hN] - NN[YN], HN = NN[RN] - NN[gN], FN = NN[JN] - NN[XN], fN = NN[iN] - NN[YN], rN = NN[wN] - NN[gN], dN = cN * (KN * rN - HN * fN), LN = cN * (HN * FN - uN * rN), BN = cN * (uN * fN - KN * FN), jN = Math.sqrt(dN * dN + LN * LN + BN * BN), jN = 0 === jN ? 1 : jN, dN /= jN, LN /= jN, BN /= jN, ZN && tN && (tN.facetNormals[VN].x = dN, tN.facetNormals[VN].y = LN, tN.facetNormals[VN].z = BN), bN && tN && (tN.facetPositions[VN].x = (NN[TN] + NN[XN] + NN[JN]) / 3, tN.facetPositions[VN].y = (NN[hN] + NN[YN] + NN[iN]) / 3, tN.facetPositions[VN].z = (NN[RN] + NN[gN] + NN[wN]) / 3), GN && tN) {
              const nN = Math.floor((tN.facetPositions[VN].x - tN.bInfo.minimum.x * oN) * CN),
                eN = Math.floor((tN.facetPositions[VN].y - tN.bInfo.minimum.y * oN) * MN),
                ON = Math.floor((tN.facetPositions[VN].z - tN.bInfo.minimum.z * oN) * DN),
                uN = Math.floor((NN[TN] - tN.bInfo.minimum.x * oN) * CN),
                KN = Math.floor((NN[hN] - tN.bInfo.minimum.y * oN) * MN),
                HN = Math.floor((NN[RN] - tN.bInfo.minimum.z * oN) * DN),
                FN = Math.floor((NN[XN] - tN.bInfo.minimum.x * oN) * CN),
                fN = Math.floor((NN[YN] - tN.bInfo.minimum.y * oN) * MN),
                rN = Math.floor((NN[gN] - tN.bInfo.minimum.z * oN) * DN),
                dN = Math.floor((NN[JN] - tN.bInfo.minimum.x * oN) * CN),
                LN = Math.floor((NN[iN] - tN.bInfo.minimum.y * oN) * MN),
                BN = Math.floor((NN[wN] - tN.bInfo.minimum.z * oN) * DN),
                jN = uN + tN.subDiv.max * KN + pN * HN,
                ZN = FN + tN.subDiv.max * fN + pN * rN,
                bN = dN + tN.subDiv.max * LN + pN * BN,
                GN = nN + tN.subDiv.max * eN + pN * ON;
              tN.facetPartitioning[GN] = tN.facetPartitioning[GN] ? tN.facetPartitioning[GN] : [], tN.facetPartitioning[jN] = tN.facetPartitioning[jN] ? tN.facetPartitioning[jN] : [], tN.facetPartitioning[ZN] = tN.facetPartitioning[ZN] ? tN.facetPartitioning[ZN] : [], tN.facetPartitioning[bN] = tN.facetPartitioning[bN] ? tN.facetPartitioning[bN] : [], tN.facetPartitioning[jN].push(VN), ZN != jN && tN.facetPartitioning[ZN].push(VN), bN != ZN && bN != jN && tN.facetPartitioning[bN].push(VN), GN != jN && GN != ZN && GN != bN && tN.facetPartitioning[GN].push(VN)
            }
            if (sN && tN && tN.facetPositions) {
              const NN = tN.depthSortedFacets[VN];
              NN.ind = 3 * VN, NN.sqDistance = ON.q.DistanceSquared(tN.facetPositions[VN], yN)
            }
            eN[TN] += dN, eN[hN] += LN, eN[RN] += BN, eN[XN] += dN, eN[YN] += LN, eN[gN] += BN, eN[JN] += dN, eN[iN] += LN, eN[wN] += BN
          }
          for (VN = 0; VN < eN.length / 3; VN++) dN = eN[3 * VN], LN = eN[3 * VN + 1], BN = eN[3 * VN + 2], jN = Math.sqrt(dN * dN + LN * LN + BN * BN), jN = 0 === jN ? 1 : jN, dN /= jN, LN /= jN, BN /= jN, eN[3 * VN] = dN, eN[3 * VN + 1] = LN, eN[3 * VN + 2] = BN
        }
        static _ComputeSides(nN, eN, tN, VN, uN, KN, HN) {
          const FN = tN.length,
            fN = VN.length;
          let rN, dN;
          switch (nN = nN || NN.DEFAULTSIDE) {
            case NN.FRONTSIDE:
              break;
            case NN.BACKSIDE:
              for (rN = 0; rN < FN; rN += 3) {
                const NN = tN[rN];
                tN[rN] = tN[rN + 2], tN[rN + 2] = NN
              }
              for (dN = 0; dN < fN; dN++) VN[dN] = -VN[dN];
              break;
            case NN.DOUBLESIDE: {
              const NN = eN.length,
                nN = NN / 3;
              for (let tN = 0; tN < NN; tN++) eN[NN + tN] = eN[tN];
              for (rN = 0; rN < FN; rN += 3) tN[rN + FN] = tN[rN + 2] + nN, tN[rN + 1 + FN] = tN[rN + 1] + nN, tN[rN + 2 + FN] = tN[rN] + nN;
              for (dN = 0; dN < fN; dN++) VN[fN + dN] = -VN[dN];
              const LN = uN.length;
              let BN;
              for (BN = 0; BN < LN; BN++) uN[BN + LN] = uN[BN];
              for (KN = KN || new ON.s(0, 0, 1, 1), HN = HN || new ON.s(0, 0, 1, 1), BN = 0, rN = 0; rN < LN / 2; rN++) uN[BN] = KN.x + (KN.z - KN.x) * uN[BN], uN[BN + 1] = KN.y + (KN.w - KN.y) * uN[BN + 1], uN[BN + LN] = HN.x + (HN.z - HN.x) * uN[BN + LN], uN[BN + LN + 1] = HN.y + (HN.w - HN.y) * uN[BN + LN + 1], BN += 2;
              break
            }
          }
        }
        static Parse(nN) {
          const eN = new NN,
            tN = nN.positions;
          tN && eN.set(tN, VN.i.PositionKind);
          const ON = nN.normals;
          ON && eN.set(ON, VN.i.NormalKind);
          const uN = nN.tangents;
          uN && eN.set(uN, VN.i.TangentKind);
          const HN = nN.uvs;
          HN && eN.set(HN, VN.i.UVKind);
          const FN = nN.uvs2;
          FN && eN.set(FN, VN.i.UV2Kind);
          const fN = nN.uvs3;
          fN && eN.set(fN, VN.i.UV3Kind);
          const rN = nN.uvs4;
          rN && eN.set(rN, VN.i.UV4Kind);
          const dN = nN.uvs5;
          dN && eN.set(dN, VN.i.UV5Kind);
          const BN = nN.uvs6;
          BN && eN.set(BN, VN.i.UV6Kind);
          const jN = nN.colors;
          jN && (eN.set(KN.f.CheckColors4(jN, tN.length / 3), VN.i.ColorKind), void 0 !== nN.hasVertexAlpha && (eN.hasVertexAlpha = nN.hasVertexAlpha));
          const TN = nN.matricesIndices;
          TN && eN.set(TN, VN.i.MatricesIndicesKind);
          const hN = nN.matricesWeights;
          hN && eN.set(hN, VN.i.MatricesWeightsKind);
          const RN = nN.indices;
          RN && (eN.indices = RN);
          const XN = nN.materialInfos;
          if (XN) {
            eN.materialInfos = [];
            for (const NN of XN) {
              const nN = new LN;
              nN.indexCount = NN.indexCount, nN.indexStart = NN.indexStart, nN.verticesCount = NN.verticesCount, nN.verticesStart = NN.verticesStart, nN.materialIndex = NN.materialIndex, eN.materialInfos.push(nN)
            }
          }
          return eN
        }
        static ImportVertexData(nN, eN) {
          const tN = NN.Parse(nN);
          eN.setAllVerticesData(tN, nN.updatable)
        }
      }, (() => {
        const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [FN.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], eN = [FN.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], BN = [FN.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], jN = [FN.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, tN.i)(NN, null, nN, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: NN => "_TransformVector3Coordinates" in NN,
            get: NN => NN._TransformVector3Coordinates
          },
          metadata: ON
        }, null, TN), (0, tN.i)(NN, null, eN, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: NN => "_TransformVector3Normals" in NN,
            get: NN => NN._TransformVector3Normals
          },
          metadata: ON
        }, null, TN), (0, tN.i)(NN, null, BN, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: NN => "_TransformVector4Normals" in NN,
            get: NN => NN._TransformVector4Normals
          },
          metadata: ON
        }, null, TN), (0, tN.i)(NN, null, jN, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: NN => "_FlipFaces" in NN,
            get: NN => NN._FlipFaces
          },
          metadata: ON
        }, null, TN), ON && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ON
        })
      })(), NN.FRONTSIDE = ((0, tN.m)(NN, TN), 0), NN.BACKSIDE = 1, NN.DOUBLESIDE = 2, NN.DEFAULTSIDE = 0, NN._UniqueIdGenerator = 0, NN
    })()
  },
  45240: (NN, nN, eN) => {
    var tN = eN(41256),
      ON = eN(42991),
      VN = eN(45083),
      uN = eN(45169),
      KN = eN(44917);
    const HN = "bakedVertexAnimationSettingsInstanced";

    function FN(NN) {
      const nN = NN.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return nN instanceof Float32Array || nN instanceof Uint16Array
    }

    function fN(NN, nN, eN, tN) {
      eN.QeN(Number.POSITIVE_INFINITY), tN.QeN(Number.NEGATIVE_INFINITY);
      for (let ON = 0; ON < 3 * nN; ON += 3) {
        const nN = NN[ON],
          VN = NN[ON + 1],
          uN = NN[ON + 2];
        nN < eN.x && (eN.x = nN), VN < eN.y && (eN.y = VN), uN < eN.z && (eN.z = uN), nN > tN.x && (tN.x = nN), VN > tN.y && (tN.y = VN), uN > tN.z && (tN.z = uN)
      }
    }

    function rN(NN, nN, eN) {
      eN && (NN.x -= NN.x * eN.x + eN.y, NN.y -= NN.y * eN.x + eN.y, NN.z -= NN.z * eN.x + eN.y, nN.x += nN.x * eN.x + eN.y, nN.y += nN.y * eN.x + eN.y, nN.z += nN.z * eN.x + eN.y)
    }

    function dN(NN, nN, eN, ON, VN) {
      const uN = tN.m.AB[7],
        KN = tN.m.AB[8];
      for (let HN = 0; HN < 2; ++HN)
        for (let FN = 0; FN < 2; ++FN)
          for (let fN = 0; fN < 2; ++fN) uN.set(HN ? nN.x : NN.x, FN ? nN.y : NN.y, fN ? nN.z : NN.z), tN.q.TransformCoordinatesToRef(uN, eN, KN), ON.minimizeInPlace(KN), VN.maximizeInPlace(KN)
    }

    function LN(NN, nN, eN, ON, VN) {
      const uN = tN.m.AB[7];
      for (let KN = 0; KN < 3 * nN; KN += 3) tN.q.TransformCoordinatesFromFloatsToRef(NN[KN], NN[KN + 1], NN[KN + 2], eN, uN), ON.minimizeInPlace(uN), VN.maximizeInPlace(uN)
    }
    let BN = !1;
    BN || (BN = !0, uN.c.prototype.thinInstanceAdd = function(NN) {
      let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.UW().zB().getCaps().instancedArrays) return ON.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(NN) ? NN.length : 1);
      const eN = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(NN))
        for (let tN = 0; tN < NN.length; ++tN) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, NN[tN], tN === NN.length - 1 && nN);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, NN, nN);
      return eN
    }, uN.c.prototype.thinInstanceAddSelf = function() {
      let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(tN.d.IdentityReadOnly, NN)
    }, uN.c.prototype.thinInstanceRegisterAttribute = function(NN, nN) {
      NN === KN.i.ColorKind && (NN = KN.i.ColorInstanceKind), this.removeVerticesData(NN), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[NN] = nN, this._userThinInstanceBuffersStorage.sizes[NN] = nN * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[NN] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[NN]), this._userThinInstanceBuffersStorage.vertexBuffers[NN] = new KN.i(this.zB(), this._userThinInstanceBuffersStorage.data[NN], NN, !0, !1, nN, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[NN])
    }, uN.c.prototype.thinInstanceSetMatrixAt = function(NN, nN) {
      let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || NN >= this._thinInstanceDataStorage.instancesCount) return !1;
      const tN = this._thinInstanceDataStorage.matrixData;
      return nN.copyToArray(tN, 16 * NN), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[NN] = nN), eN && (this.KtN("matrix"), this.nj || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, uN.c.prototype.thinInstanceSetAttributeAt = function(NN, nN, eN) {
      let tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return NN === KN.i.ColorKind && (NN = KN.i.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[NN] || nN >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(NN, 0), this._userThinInstanceBuffersStorage.data[NN].set(eN, nN * this._userThinInstanceBuffersStorage.strides[NN]), tN && this.KtN(NN), !0)
    }, Object.defineProperty(uN.c.prototype, "WeN", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(NN) {
        const nN = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        NN <= (nN ? nN.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = NN)
      },
      enumerable: !0,
      configurable: !0
    }), uN.c.prototype._thinInstanceCreateMatrixBuffer = function(NN, nN) {
      let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const tN = new KN.c(this.zB(), nN, !eN, 16, !1, !0);
      for (let ON = 0; ON < 4; ON++) this.setVerticesBuffer(tN.createVertexBuffer(NN + ON, 4 * ON, 4));
      return tN
    }, uN.c.prototype.dtN = function(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (eN = eN || 16, "matrix" === NN) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = nN ? nN.length : 32 * eN, this._thinInstanceDataStorage.matrixData = nN, this._thinInstanceDataStorage.worldMatrices = null, null !== nN ? (this._thinInstanceDataStorage.instancesCount = nN.length / eN, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", nN, tN), this.nj || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.nj || this.refreshBoundingInfo());
      else if ("previousMatrix" === NN) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = nN, null !== nN && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", nN, tN));
      else if ("splatIndex" === NN && nN) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = nN.length / eN, this._userThinInstanceBuffersStorage.data[NN] = nN, this._userThinInstanceBuffersStorage.strides[NN] = eN, this._userThinInstanceBuffersStorage.sizes[NN] = nN.length;
        const tN = new KN.c(this.zB(), nN, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = tN;
        for (let nN = 0; nN < 4; nN++) this.setVerticesBuffer(tN.createVertexBuffer(NN + nN, 4 * nN, 4))
      } else NN === KN.i.ColorKind && (NN = KN.i.ColorInstanceKind), null === nN ? this._userThinInstanceBuffersStorage?.data[NN] && (this.removeVerticesData(NN), delete this._userThinInstanceBuffersStorage.data[NN], delete this._userThinInstanceBuffersStorage.strides[NN], delete this._userThinInstanceBuffersStorage.sizes[NN], delete this._userThinInstanceBuffersStorage.vertexBuffers[NN]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[NN] = nN, this._userThinInstanceBuffersStorage.strides[NN] = eN, this._userThinInstanceBuffersStorage.sizes[NN] = nN.length, this._userThinInstanceBuffersStorage.vertexBuffers[NN] = new KN.i(this.zB(), nN, NN, !tN, !1, eN, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[NN]))
    }, uN.c.prototype.KtN = function(NN) {
      "matrix" === NN ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(NN), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === NN ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(NN), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === NN ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[NN], 0, this._thinInstanceDataStorage.instancesCount) : (NN === KN.i.ColorKind && (NN = KN.i.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[NN] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[NN].isUpdatable() && this._thinInstanceRecreateBuffer(NN), this._userThinInstanceBuffersStorage.vertexBuffers[NN].updateDirectly(this._userThinInstanceBuffersStorage.data[NN], 0)))
    }, uN.c.prototype.thinInstancePartialBufferUpdate = function(NN, nN, eN) {
      if ("matrix" === NN) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof nN ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * eN * Float32Array.BYTES_PER_ELEMENT, 16 * nN), 16 * eN) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(nN, eN));
      else if (NN === KN.i.ColorKind && (NN = KN.i.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[NN]) {
        const tN = this._userThinInstanceBuffersStorage.vertexBuffers[NN];
        if ("number" === typeof nN) {
          const tN = new Float32Array(this._userThinInstanceBuffersStorage.data[NN].buffer, this._userThinInstanceBuffersStorage.data[NN].byteOffset + eN * this._userThinInstanceBuffersStorage.strides[NN] * Float32Array.BYTES_PER_ELEMENT, nN * this._userThinInstanceBuffersStorage.strides[NN]);
          this._userThinInstanceBuffersStorage.vertexBuffers[NN].updateDirectly(tN, eN * this._userThinInstanceBuffersStorage.strides[NN])
        } else tN.updateDirectly(nN, eN)
      }
    }, uN.c.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const NN = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let nN = 0; nN < this._thinInstanceDataStorage.instancesCount; ++nN) this._thinInstanceDataStorage.worldMatrices[nN] = tN.d.FromArray(NN, 16 * nN)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, uN.c.prototype.thinInstanceRefreshBoundingInfo = function() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const uN = this._thinInstanceDataStorage.boundingVectors;
      if (NN || !this.rawBoundingInfo) {
        if (uN.length = 0, ON && function(NN, nN, eN) {
            const ON = NN._userThinInstanceBuffersStorage,
              uN = ON?.data[HN],
              BN = ON?.strides[HN];
            if (!uN || !BN || BN < 4 || !FN(NN)) return !1;
            const jN = NN._thinInstanceDataStorage.matrixData;
            if (!jN) return !1;
            const TN = {},
              hN = tN.m.Vector4[0],
              RN = tN.m.AB[1],
              XN = tN.m.AB[2],
              YN = tN.m.AB[3],
              gN = tN.m.AB[4],
              JN = tN.m.AB[5],
              iN = tN.m.AB[6],
              wN = tN.m.Matrix[2],
              ZN = NN.geometry ? NN.geometry.boundingBias : null,
              bN = NN.getTotalVertices();
            RN.QeN(Number.POSITIVE_INFINITY), XN.QeN(Number.NEGATIVE_INFINITY), YN.QeN(Number.POSITIVE_INFINITY), gN.QeN(Number.NEGATIVE_INFINITY);
            for (let VN = 0; VN < NN._thinInstanceDataStorage.instancesCount; ++VN) {
              const nN = VN * BN;
              hN.set(uN[nN], uN[nN + 1], uN[nN + 2], uN[nN + 3]);
              const ON = NN._getData({
                applyMorph: eN,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: hN,
                updatePositionsArray: !1,
                cache: TN
              }, null, KN.i.PositionKind);
              if (!ON) return !1;
              fN(ON, bN, JN, iN), rN(JN, iN, ZN), RN.minimizeInPlace(JN), XN.maximizeInPlace(iN), tN.d.FromArrayToRef(jN, 16 * VN, wN), ZN ? dN(JN, iN, wN, YN, gN) : LN(ON, bN, wN, YN, gN)
            }
            return !(!isFinite(RN.x) || !isFinite(YN.x)) && (NN.L_().reConstruct(YN, gN), NN.rawBoundingInfo = new VN.c(RN, XN), function(NN, nN) {
              NN.length = 0;
              for (let eN = 0; eN < nN.boundingBox.vectors.length; ++eN) NN.push(nN.boundingBox.vectors[eN].clone())
            }(nN, NN.rawBoundingInfo), NN._updateBoundingInfo(), !0)
          }(this, uN, eN)) return;
        ON && this.bakedVertexAnimationManager?.isEnabled && FN(this) ? this.refreshBoundingInfo({
          applySkeleton: nN,
          applyMorph: eN,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(nN, eN);
        const NN = this.L_();
        this.rawBoundingInfo = new VN.c(NN.minimum, NN.maximum)
      }
      const BN = this.L_(),
        jN = this._thinInstanceDataStorage.matrixData;
      if (0 === uN.length)
        for (let tN = 0; tN < BN.boundingBox.vectors.length; ++tN) uN.push(BN.boundingBox.vectors[tN].clone());
      tN.m.AB[0].QeN(Number.POSITIVE_INFINITY), tN.m.AB[1].QeN(Number.NEGATIVE_INFINITY);
      for (let VN = 0; VN < this._thinInstanceDataStorage.instancesCount; ++VN) {
        tN.d.FromArrayToRef(jN, 16 * VN, tN.m.Matrix[0]);
        for (let NN = 0; NN < uN.length; ++NN) tN.q.TransformCoordinatesToRef(uN[NN], tN.m.Matrix[0], tN.m.AB[2]), tN.m.AB[0].minimizeInPlace(tN.m.AB[2]), tN.m.AB[1].maximizeInPlace(tN.m.AB[2])
      }
      BN.reConstruct(tN.m.AB[0], tN.m.AB[1]), this._updateBoundingInfo()
    }, uN.c.prototype._thinInstanceRecreateBuffer = function(NN) {
      let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === NN ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, nN)) : "previousMatrix" === NN ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, nN)) : (NN === KN.i.ColorKind && (NN = KN.i.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[NN]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[NN] = new KN.i(this.zB(), this._userThinInstanceBuffersStorage.data[NN], NN, !nN, !1, this._userThinInstanceBuffersStorage.strides[NN], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[NN]))
    }, uN.c.prototype._thinInstanceUpdateBufferSize = function(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      NN === KN.i.ColorKind && (NN = KN.i.ColorInstanceKind);
      const eN = "matrix" === NN;
      if (!eN && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[NN])) return;
      const tN = eN ? 16 : this._userThinInstanceBuffersStorage.strides[NN],
        ON = eN ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[NN];
      let VN = eN ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[NN];
      const uN = (this._thinInstanceDataStorage.instancesCount + nN) * tN;
      let HN = ON;
      for (; HN < uN;) HN *= 2;
      if (!VN || ON != HN) {
        if (VN) {
          const NN = new Float32Array(HN);
          NN.set(VN, 0), VN = NN
        } else VN = new Float32Array(HN);
        eN ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", VN, !1), this._thinInstanceDataStorage.matrixData = VN, this._thinInstanceDataStorage.matrixBufferSize = HN, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", VN, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[NN]?.dispose(), this._userThinInstanceBuffersStorage.data[NN] = VN, this._userThinInstanceBuffersStorage.sizes[NN] = HN, this._userThinInstanceBuffersStorage.vertexBuffers[NN] = new KN.i(this.zB(), VN, NN, !0, !1, tN, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[NN]))
      }
    }, uN.c.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, uN.c.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  45208: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => RN,
      f: () => jN
    });
    var tN, ON, VN, uN, KN = eN(44781),
      HN = eN(44785),
      FN = eN(44795),
      fN = eN(41280),
      rN = eN(41256),
      dN = eN(44993),
      LN = eN(41304),
      BN = eN(44658);
    let jN = (() => {
      var NN;
      let nN, eN, tN, ON, VN, uN, LN, BN, jN, TN = dN.e,
        hN = [],
        RN = [],
        XN = [],
        YN = [],
        gN = [],
        JN = [],
        iN = [],
        wN = [],
        ZN = [],
        bN = [],
        GN = [],
        sN = [],
        cN = [],
        oN = [],
        yN = [],
        CN = [],
        MN = [],
        DN = [];
      return NN = class extends TN {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(nN) {
          this._billboardMode !== nN && (this._billboardMode = nN, this._cache.useBillboardPosition = 0 !== (this._billboardMode & NN.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(NN) {
          this._infiniteDistance !== NN && (this._infiniteDistance = NN)
        }
        constructor(nN) {
          let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(nN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new rN.q(0, 0, 1), this._up = new rN.q(0, 1, 0), this._right = new rN.q(1, 0, 0), this._position = (0, KN.m)(this, hN, rN.q.Zero()), this._rotation = ((0, KN.m)(this, RN), (0, KN.m)(this, XN, rN.q.Zero())), this._rotationQuaternion = ((0, KN.m)(this, YN), (0, KN.m)(this, gN, null)), this._scaling = ((0, KN.m)(this, JN), (0, KN.m)(this, iN, rN.q.One())), this._transformToBoneReferal = ((0, KN.m)(this, wN), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, KN.m)(this, ZN, NN.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, KN.m)(this, bN), (0, KN.m)(this, GN, 1)), this._infiniteDistance = ((0, KN.m)(this, sN), (0, KN.m)(this, cN, !1)), this.ignoreNonUniformScaling = ((0, KN.m)(this, oN), (0, KN.m)(this, yN, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, KN.m)(this, CN), (0, KN.m)(this, MN, !1)), this._poseMatrix = ((0, KN.m)(this, DN), null), this._localMatrix = rN.d.Zero(), this._usePivotMatrix = !1, this._absolutePosition = rN.q.Zero(), this._absoluteScaling = rN.q.Zero(), this._absoluteRotationQuaternion = rN.f.Identity(), this._pivotMatrix = rN.d.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new fN.c, this._nonUniformScaling = !1, eN && this.UW().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(NN) {
          this._position = NN, this._markAsDirtyInternal()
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
        set rotation(NN) {
          this._rotation = NN, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get pr() {
          return this._scaling
        }
        set pr(NN) {
          this._scaling = NN, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(NN) {
          this._rotationQuaternion = NN, NN && this._rotation.QeN(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return rN.q.TransformNormalFromFloatsToRef(0, 0, this.UW().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return rN.q.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return rN.q.TransformNormalFromFloatsToRef(this.UW().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(NN) {
          return this._poseMatrix ? (this._poseMatrix.bS(NN), this) : (this._poseMatrix = NN.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = rN.d.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const nN = this._cache;
          return this._billboardMode === nN.billboardMode && this._billboardMode === NN.BILLBOARDMODE_NONE && (!nN.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const NN = this._cache;
          NN.localMatrixUpdated = !1, NN.billboardMode = -1, NN.infiniteDistance = !1, NN.useBillboardPosition = !1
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
        setPreTransformMatrix(NN) {
          return this.setPivotMatrix(NN, !1)
        }
        setPivotMatrix(NN) {
          let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.bS(NN), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = nN, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = rN.d.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            nN = arguments.length > 1 ? arguments[1] : void 0,
            eN = arguments.length > 2 ? arguments[2] : void 0;
          const tN = this.clone("Clone of " + (this.name || this.id), NN || this.parent, !0);
          tN && eN && eN(this, tN);
          for (const ON of this.getChildTransformNodes(!0)) ON.instantiateHierarchy(tN, nN, eN);
          return tN
        }
        bq() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return NN ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.QeN(0), this._rotationQuaternion = this._rotationQuaternion || rN.f.Identity(), NN.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = NN, this._absolutePosition.RtN(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get JfN() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(NN) {
          if (!NN) return this;
          let nN, eN, tN;
          if (void 0 === NN.x) {
            if (arguments.length < 3) return this;
            nN = arguments[0], eN = arguments[1], tN = arguments[2]
          } else nN = NN.x, eN = NN.y, tN = NN.z;
          if (this.parent) {
            const NN = rN.m.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(NN), rN.q.TransformCoordinatesFromFloatsToRef(nN, eN, tN, NN, this.position)
          } else this.position.x = nN, this.position.y = eN, this.position.z = tN;
          return this._absolutePosition.bS(NN), this
        }
        setPositionWithLocalVector(NN) {
          return this.computeWorldMatrix(), this.position = rN.q.TransformNormal(NN, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const NN = rN.m.Matrix[0];
          return this._localMatrix.invertToRef(NN), rN.q.TransformNormal(this.position, NN)
        }
        locallyTranslate(NN) {
          return this.computeWorldMatrix(!0), this.position = rN.q.TransformCoordinates(NN, this._localMatrix), this
        }
        lookAt(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const uN = NN._LookAtVectorCache,
            KN = 0 === VN ? this.position : this.getAbsolutePosition();
          if (nN.subtractToRef(KN, uN), this.setDirection(uN, eN, tN, ON), 1 === VN && this.parent)
            if (this.rotationQuaternion) {
              const NN = rN.m.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(NN);
              const nN = rN.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(nN), nN.invert(), NN.multiplyToRef(nN, NN), this.rotationQuaternion.fromRotationMatrix(NN)
            } else {
              const NN = rN.m.Quaternion[0];
              rN.f.FromEulerVectorToRef(this.rotation, NN);
              const nN = rN.m.Matrix[0];
              NN.toRotationMatrix(nN);
              const eN = rN.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(eN), eN.invert(), nN.multiplyToRef(eN, nN), NN.fromRotationMatrix(nN), NN.toEulerAnglesToRef(this.rotation)
            } return this
        }
        inN(NN) {
          const nN = rN.q.Zero();
          return this.getDirectionToRef(NN, nN), nN
        }
        getDirectionToRef(NN, nN) {
          return rN.q.TransformNormalToRef(NN, this.getWorldMatrix(), nN), this
        }
        setDirection(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const ON = -Math.atan2(NN.z, NN.x) + Math.PI / 2,
            VN = Math.sqrt(NN.x * NN.x + NN.z * NN.z),
            uN = -Math.atan2(NN.y, VN);
          return this.rotationQuaternion ? rN.f.RotationYawPitchRollToRef(ON + nN, uN + eN, tN, this.rotationQuaternion) : (this.rotation.x = uN + eN, this.rotation.y = ON + nN, this.rotation.z = tN), this
        }
        setPivotPoint(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.UW().getRenderId() && this.computeWorldMatrix(!0);
          const eN = this.getWorldMatrix();
          if (1 == nN) {
            const nN = rN.m.Matrix[0];
            eN.invertToRef(nN), NN = rN.q.TransformCoordinates(NN, nN)
          }
          return this.setPivotMatrix(rN.d.Translation(-NN.x, -NN.y, -NN.z), !0)
        }
        getPivotPoint() {
          const NN = rN.q.Zero();
          return this.getPivotPointToRef(NN), NN
        }
        getPivotPointToRef(NN) {
          return NN.x = -this._pivotMatrix.m[12], NN.y = -this._pivotMatrix.m[13], NN.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const NN = rN.q.Zero();
          return this.getAbsolutePivotPointToRef(NN), NN
        }
        getAbsolutePivotPointToRef(NN) {
          return this.getPivotPointToRef(NN), rN.q.TransformCoordinatesToRef(NN, this.getWorldMatrix(), NN), this
        }
        FVN(NN) {
          if (this._isDirty) return this;
          if (this._children)
            for (const nN of this._children) nN.FVN(NN);
          return super.FVN(NN)
        }
        setParent(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            tN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!nN && !this.parent) return this;
          const ON = rN.m.Quaternion[0],
            VN = rN.m.AB[0],
            uN = rN.m.AB[1],
            KN = rN.m.Matrix[1];
          rN.d.IdentityToRef(KN);
          const HN = rN.m.Matrix[0];
          this.computeWorldMatrix(!0);
          let FN = this.rotationQuaternion;
          return FN || (FN = NN._TmpRotation, rN.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, FN)), rN.d.ComposeToRef(this.pr, FN, this.position, HN), this.parent && HN.multiplyToRef(this.parent.computeWorldMatrix(!0), HN), nN && (nN.computeWorldMatrix(!0).invertToRef(KN), HN.multiplyToRef(KN, HN)), HN.decompose(uN, ON, VN, eN ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.bS(ON) : ON.toEulerAnglesToRef(this.rotation), this.pr.bS(uN), this.position.bS(VN), this.parent = nN, tN && this.setPivotMatrix(rN.d.Identity()), this
        }
        addChild(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return NN.setParent(this, nN), this
        }
        removeChild(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return NN.parent !== this || NN.setParent(null, nN), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(NN) {
          return this._nonUniformScaling !== NN && (this._nonUniformScaling = NN, !0)
        }
        attachToBone(NN, nN) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = nN, this.parent = NN, NN.getSkeleton().prepare(!0), NN.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = NN ? this._currentParentWhenAttachingToBone : null, this) : (NN && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(nN, eN, tN) {
          let ON;
          if (nN.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.QeN(0)), tN && 0 !== tN) {
            if (this.parent) {
              const NN = this.parent.getWorldMatrix(),
                tN = rN.m.Matrix[0];
              NN.invertToRef(tN), nN = rN.q.TransformNormal(nN, tN), NN.determinant() < 0 && (eN *= -1)
            }
            ON = rN.f.RotationAxisToRef(nN, eN, NN._RotationAxisCache), ON.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else ON = rN.f.RotationAxisToRef(nN, eN, NN._RotationAxisCache), this.rotationQuaternion.multiplyToRef(ON, this.rotationQuaternion);
          return this
        }
        rotateAround(NN, nN, eN) {
          nN.normalize(), this.rotationQuaternion || (this.rotationQuaternion = rN.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.QeN(0));
          const tN = rN.m.AB[0],
            ON = rN.m.AB[1],
            VN = rN.m.AB[2],
            uN = rN.m.Quaternion[0],
            KN = rN.m.Matrix[0],
            HN = rN.m.Matrix[1],
            FN = rN.m.Matrix[2],
            fN = rN.m.Matrix[3];
          return NN.subtractToRef(this.position, tN), rN.d.TranslationToRef(tN.x, tN.y, tN.z, KN), rN.d.TranslationToRef(-tN.x, -tN.y, -tN.z, HN), rN.d.RotationAxisToRef(nN, eN, FN), HN.multiplyToRef(FN, fN), fN.multiplyToRef(KN, fN), fN.decompose(ON, uN, VN), this.position.addInPlace(VN), uN.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(NN, nN, eN) {
          const tN = NN.scale(nN);
          if (eN && 0 !== eN) this.setAbsolutePosition(this.getAbsolutePosition().add(tN));
          else {
            const NN = this.getPositionExpressedInLocalSpace().add(tN);
            this.setPositionWithLocalVector(NN)
          }
          return this
        }
        addRotation(NN, nN, eN) {
          let tN;
          this.rotationQuaternion ? tN = this.rotationQuaternion : (tN = rN.m.Quaternion[1], rN.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, tN));
          const ON = rN.m.Quaternion[0];
          return rN.f.RotationYawPitchRollToRef(nN, NN, eN, ON), tN.multiplyInPlace(ON), this.rotationQuaternion || tN.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== NN.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let nN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const tN = this.UW().getRenderId();
          if (!this._isDirty && !nN && (this._currentRenderId === tN || this.isSynchronized())) return this._currentRenderId = tN, this._worldMatrix;
          eN = eN || this.UW().activeCamera, this._updateCache();
          const ON = this._cache;
          ON.pivotMatrixUpdated = !1, ON.billboardMode = this.billboardMode, ON.infiniteDistance = this.infiniteDistance, ON.parent = this._parentNode, this._currentRenderId = tN, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const VN = this._getEffectiveParent(),
            uN = NN._TmpScaling;
          let KN, HN = this._position;
          if (this._infiniteDistance && !this.parent && eN) {
            const nN = eN.getWorldMatrix().m;
            HN = NN._TmpTranslation, HN.RtN(this._position.x + nN[12], this._position.y + nN[13], this._position.z + nN[14])
          }
          if (uN.RtN(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, KN = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(rN.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.RtN(0, 0, 0))
            }
          } else KN = NN._TmpRotation, rN.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, KN);
          if (this._usePivotMatrix) {
            const NN = rN.m.Matrix[1];
            rN.d.ScalingToRef(uN.x, uN.y, uN.z, NN);
            const nN = rN.m.Matrix[0];
            KN.toRotationMatrix(nN), this._pivotMatrix.multiplyToRef(NN, rN.m.Matrix[4]), rN.m.Matrix[4].multiplyToRef(nN, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(HN.x, HN.y, HN.z)
          } else rN.d.ComposeToRef(uN, KN, HN, this._localMatrix);
          if (VN && VN.getWorldMatrix) {
            if (nN && VN.computeWorldMatrix(nN), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const NN = this.parent;
                NN.getSkeleton().prepare(), NN.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), rN.m.Matrix[7])
              } else rN.m.Matrix[7].bS(VN.getWorldMatrix());
              const nN = rN.m.AB[5],
                eN = rN.m.AB[6],
                tN = rN.m.Quaternion[0];
              rN.m.Matrix[7].decompose(eN, tN, nN), rN.d.ScalingToRef(eN.x, eN.y, eN.z, rN.m.Matrix[7]), rN.m.Matrix[7].setTranslation(nN), NN.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(tN, nN), this._localMatrix.setTranslation(nN)), this._localMatrix.multiplyToRef(rN.m.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const NN = this.parent;
              NN.getSkeleton().prepare(), this._localMatrix.multiplyToRef(NN.getFinalMatrix(), rN.m.Matrix[6]), rN.m.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(VN.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.bS(this._localMatrix);
          if (eN && this.billboardMode)
            if (ON.useBillboardPosition) {
              const nN = rN.m.AB[0];
              this._worldMatrix.getTranslationToRef(nN);
              const tN = eN.globalPosition;
              this._worldMatrix.invertToRef(rN.m.Matrix[1]);
              const ON = rN.m.AB[1];
              rN.q.TransformCoordinatesToRef(tN, rN.m.Matrix[1], ON), ON.normalize();
              const VN = -Math.atan2(ON.z, ON.x) + Math.PI / 2,
                uN = Math.sqrt(ON.x * ON.x + ON.z * ON.z),
                KN = -Math.atan2(ON.y, uN);
              if (rN.f.RotationYawPitchRollToRef(VN, KN, 0, rN.m.Quaternion[0]), (this.billboardMode & NN.BILLBOARDMODE_ALL) !== NN.BILLBOARDMODE_ALL) {
                const nN = rN.m.AB[1];
                rN.m.Quaternion[0].toEulerAnglesToRef(nN), (this.billboardMode & NN.BILLBOARDMODE_X) !== NN.BILLBOARDMODE_X && (nN.x = 0), (this.billboardMode & NN.BILLBOARDMODE_Y) !== NN.BILLBOARDMODE_Y && (nN.y = 0), (this.billboardMode & NN.BILLBOARDMODE_Z) !== NN.BILLBOARDMODE_Z && (nN.z = 0), rN.d.RotationYawPitchRollToRef(nN.y, nN.x, nN.z, rN.m.Matrix[0])
              } else rN.d.FromQuaternionToRef(rN.m.Quaternion[0], rN.m.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(rN.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(rN.m.AB[0])
            } else {
              const nN = rN.m.AB[0];
              this._worldMatrix.getTranslationToRef(nN), rN.m.Matrix[1].bS(eN.getViewMatrix());
              const tN = this.UW().useRightHandedSystem;
              if (tN && rN.m.Matrix[1].multiplyToRef(NN._TmpRHRestore, rN.m.Matrix[1]), rN.m.Matrix[1].setTranslationFromFloats(0, 0, 0), rN.m.Matrix[1].invertToRef(rN.m.Matrix[0]), (this.billboardMode & NN.BILLBOARDMODE_ALL) !== NN.BILLBOARDMODE_ALL) {
                rN.m.Matrix[0].decompose(void 0, rN.m.Quaternion[0], void 0);
                const nN = rN.m.AB[1];
                rN.m.Quaternion[0].toEulerAnglesToRef(nN), (this.billboardMode & NN.BILLBOARDMODE_X) !== NN.BILLBOARDMODE_X && (nN.x = 0), (this.billboardMode & NN.BILLBOARDMODE_Y) !== NN.BILLBOARDMODE_Y && (nN.y = 0), (this.billboardMode & NN.BILLBOARDMODE_Z) !== NN.BILLBOARDMODE_Z && (nN.z = 0), tN && (nN.y += Math.PI), rN.d.RotationYawPitchRollToRef(nN.y, nN.x, nN.z, rN.m.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(rN.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(rN.m.AB[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : VN && VN._nonUniformScaling ? this._updateNonUniformScalingState(VN._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.RtN(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = rN.d.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), NN) {
            const NN = this.getChildren();
            for (let nN = 0; nN < NN.length; ++nN) {
              const eN = NN[nN];
              if (eN) {
                eN.computeWorldMatrix();
                const NN = rN.m.Matrix[0];
                eN._localMatrix.multiplyToRef(this._localMatrix, NN);
                const nN = rN.m.Quaternion[0];
                NN.decompose(eN.pr, nN, eN.position), eN.rotationQuaternion ? eN.rotationQuaternion.bS(nN) : nN.toEulerAnglesToRef(eN.rotation)
              }
            }
          }
          this.pr.RtN(1, 1, 1), this.position.RtN(0, 0, 0), this.rotation.RtN(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = rN.f.Identity()), this._worldMatrix = rN.d.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(NN) {
          return this.onAfterWorldMatrixUpdateObservable.add(NN), this
        }
        unregisterAfterWorldMatrixUpdate(NN) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(NN), this
        }
        getPositionInCameraSpace() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return NN || (NN = this.UW().activeCamera), rN.q.TransformCoordinates(this.getAbsolutePosition(), NN.getViewMatrix())
        }
        getDistanceToCamera() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return NN || (NN = this.UW().activeCamera), this.getAbsolutePosition().subtract(NN.globalPosition).length()
        }
        clone(nN, eN, tN) {
          const ON = FN.b.Clone((() => new NN(nN, this.UW())), this);
          if (ON.name = nN, ON.id = nN, eN && (ON.parent = eN), !tN) {
            const NN = this.getDescendants(!0);
            for (let eN = 0; eN < NN.length; eN++) {
              const tN = NN[eN];
              tN.clone && tN.clone(nN + "." + tN.name, ON)
            }
          }
          return ON
        }
        serialize(NN) {
          const nN = FN.b.Serialize(this, NN);
          return nN.type = this.getClassName(), nN.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(nN), nN.localMatrix = this.getPivotMatrix().muN(), nN.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (nN.bq = !0), FN.b.AppendSerializedAnimations(this, nN), nN.bT = this.serializeAnimationRanges(), nN
        }
        getChildTransformNodes(nN, eN) {
          const tN = [];
          return this._getDescendants(tN, nN, (nN => (!eN || eN(nN)) && nN instanceof NN)), tN
        }
        dispose(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.UW().stopAnimation(this), this.UW().removeTransformNode(this), this._parentContainer) {
            const NN = this._parentContainer.transformNodes.indexOf(this);
            NN > -1 && this._parentContainer.transformNodes.splice(NN, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), NN) {
            const NN = this.getChildTransformNodes(!0);
            for (const nN of NN) nN.parent = null, nN.computeWorldMatrix(!0)
          }
          super.dispose(NN, nN)
        }
        normalizeToUnitCube() {
          let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            eN = arguments.length > 2 ? arguments[2] : void 0,
            tN = null,
            ON = null;
          nN && (this.rotationQuaternion ? (ON = this.rotationQuaternion.clone(), this.rotationQuaternion.RtN(0, 0, 0, 1)) : this.rotation && (tN = this.rotation.clone(), this.rotation.RtN(0, 0, 0)));
          const VN = this.getHierarchyBoundingVectors(NN, eN),
            uN = VN.max.subtract(VN.min),
            KN = Math.max(uN.x, uN.y, uN.z);
          if (0 === KN) return this;
          const HN = 1 / KN;
          return this.pr.scaleInPlace(HN), nN && (this.rotationQuaternion && ON ? this.rotationQuaternion.bS(ON) : this.rotation && tN && this.rotation.bS(tN)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const FN = "function" === typeof Symbol && Symbol.metadata ? Object.create(TN[Symbol.metadata] ?? null) : void 0;
        nN = [(0, HN.w)("position")], eN = [(0, HN.w)("rotation")], tN = [(0, HN.r)("rotationQuaternion")], ON = [(0, HN.w)("pr")], VN = [(0, HN.A)("billboardMode")], uN = [(0, HN.A)()], LN = [(0, HN.A)("infiniteDistance")], BN = [(0, HN.A)()], jN = [(0, HN.A)()], (0, KN.i)(null, null, nN, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: NN => "_position" in NN,
            get: NN => NN._position,
            set: (NN, nN) => {
              NN._position = nN
            }
          },
          metadata: FN
        }, hN, RN), (0, KN.i)(null, null, eN, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: NN => "_rotation" in NN,
            get: NN => NN._rotation,
            set: (NN, nN) => {
              NN._rotation = nN
            }
          },
          metadata: FN
        }, XN, YN), (0, KN.i)(null, null, tN, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: NN => "_rotationQuaternion" in NN,
            get: NN => NN._rotationQuaternion,
            set: (NN, nN) => {
              NN._rotationQuaternion = nN
            }
          },
          metadata: FN
        }, gN, JN), (0, KN.i)(null, null, ON, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: NN => "_scaling" in NN,
            get: NN => NN._scaling,
            set: (NN, nN) => {
              NN._scaling = nN
            }
          },
          metadata: FN
        }, iN, wN), (0, KN.i)(null, null, VN, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: NN => "_billboardMode" in NN,
            get: NN => NN._billboardMode,
            set: (NN, nN) => {
              NN._billboardMode = nN
            }
          },
          metadata: FN
        }, ZN, bN), (0, KN.i)(null, null, uN, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: NN => "scalingDeterminant" in NN,
            get: NN => NN.scalingDeterminant,
            set: (NN, nN) => {
              NN.scalingDeterminant = nN
            }
          },
          metadata: FN
        }, GN, sN), (0, KN.i)(null, null, LN, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: NN => "_infiniteDistance" in NN,
            get: NN => NN._infiniteDistance,
            set: (NN, nN) => {
              NN._infiniteDistance = nN
            }
          },
          metadata: FN
        }, cN, oN), (0, KN.i)(null, null, BN, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: NN => "ignoreNonUniformScaling" in NN,
            get: NN => NN.ignoreNonUniformScaling,
            set: (NN, nN) => {
              NN.ignoreNonUniformScaling = nN
            }
          },
          metadata: FN
        }, yN, CN), (0, KN.i)(null, null, jN, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: NN => "reIntegrateRotationIntoRotationQuaternion" in NN,
            get: NN => NN.reIntegrateRotationIntoRotationQuaternion,
            set: (NN, nN) => {
              NN.reIntegrateRotationIntoRotationQuaternion = nN
            }
          },
          metadata: FN
        }, MN, DN), FN && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: FN
        })
      })(), NN.BILLBOARDMODE_NONE = 0, NN.BILLBOARDMODE_X = 1, NN.BILLBOARDMODE_Y = 2, NN.BILLBOARDMODE_Z = 4, NN.BILLBOARDMODE_ALL = 7, NN.BILLBOARDMODE_USE_POSITION = 128, NN.BillboardUseParentOrientation = !1, NN._TmpRotation = rN.f.Zero(), NN._TmpScaling = rN.q.Zero(), NN._TmpTranslation = rN.q.Zero(), NN._TmpRHRestore = rN.d.Scaling(1, 1, -1), NN._LookAtVectorCache = new rN.q(0, 0, 0), NN._RotationAxisCache = new rN.f, NN
    })();

    function TN(NN, nN, eN) {
      const tN = FN.b.Parse((() => new jN(NN.name, nN)), NN, nN, eN);
      if (NN.localMatrix ? tN.setPreTransformMatrix(rN.d.FromArray(NN.localMatrix)) : NN.pivotMatrix && tN.setPivotMatrix(rN.d.FromArray(NN.pivotMatrix)), tN.bJ(NN.isEnabled), tN._waitingParsedUniqueId = NN.uniqueId, void 0 !== NN.parentId && (tN._waitingParentId = NN.parentId), void 0 !== NN.parentInstanceIndex && (tN._waitingParentInstanceIndex = NN.parentInstanceIndex), NN.bq && (tN._waitingFreezeWorldMatrix = NN.bq), NN.animations) {
        for (let nN = 0; nN < NN.animations.length; nN++) {
          const eN = NN.animations[nN],
            ON = (0, LN.c)("BABYLON.Animation");
          ON && tN.animations.push(ON.Parse(eN))
        }
        dN.e.ParseAnimationRanges(tN, NN, nN)
      }
      return NN.autoAnimate && nN.beginAnimation(tN, NN.autoAnimateFrom, NN.autoAnimateTo, NN.autoAnimateLoop, NN.autoAnimateSpeed || 1), tN
    }
    let hN = !1;

    function RN() {
      hN || (hN = !0, jN.Parse = TN)
    }(tN = jN.prototype).VNN ?? (tN.VNN = (0, BN.i)("TransformNode", "VNN")), (ON = jN.prototype).applyImpulse ?? (ON.applyImpulse = (0, BN.i)("TransformNode", "applyImpulse")), (VN = jN.prototype).applyAngularImpulse ?? (VN.applyAngularImpulse = (0, BN.i)("TransformNode", "applyAngularImpulse")), (uN = jN.prototype).applyTorque ?? (uN.applyTorque = (0, BN.i)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(jN.prototype, "physicsBody") || Object.defineProperty(jN.prototype, "physicsBody", (0, BN.g)("TransformNode", "physicsBody"))
  },
  45177: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      try {
        const tN = NN.next();
        tN.done ? nN(tN) : tN.value ? tN.value.then((() => {
          tN.value = void 0, nN(tN)
        }), eN) : nN(tN)
      } catch (tN) {
        eN(tN)
      }
    }

    function ON() {
      let NN, nN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (eN, ON, VN) => {
        const uN = performance.now();
        void 0 === NN || uN - NN > nN ? (NN = uN, setTimeout((() => {
          tN(eN, ON, VN)
        }), 0)) : tN(eN, ON, VN)
      }
    }

    function VN(NN, nN, eN, tN, ON) {
      const VN = () => {
        let uN;
        const KN = NN => {
          NN.done ? eN(NN.value) : void 0 === uN ? uN = !0 : VN()
        };
        do {
          uN = void 0, ON && ON.aborted ? tN(new Error("Aborted")) : nN(NN, KN, tN), void 0 === uN && (uN = !1)
        } while (uN)
      };
      VN()
    }

    function uN(NN, nN) {
      let eN;
      return VN(NN, tN, (NN => eN = NN), (NN => {
        throw NN
      }), nN), eN
    }
    async function KN(NN, nN, eN) {
      return await new Promise(((tN, ON) => {
        VN(NN, nN, tN, ON, eN)
      }))
    }

    function HN(NN, nN) {
      return function() {
        return uN(NN(...arguments), nN)
      }
    }
    eN.d(nN, {
      e: () => ON,
      f: () => HN,
      j: () => KN,
      l: () => uN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);