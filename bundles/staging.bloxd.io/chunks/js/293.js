export const id = 293;
export const ids = [293];
export const modules = {
  42756: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => yC,
      g: () => RC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(42669),
      AC = lC(39174),
      KC = lC(39144),
      LC = lC(42763),
      vC = lC(40814),
      bC = lC(39182),
      cC = lC(42405),
      hC = lC(40182),
      kC = lC(39847),
      QC = lC(42484),
      rC = lC(42557);
    let yC = (() => {
      var CC;
      let DC, lC, bC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC = LC.c,
        dC = [],
        MC = [],
        IC = [],
        eC = [],
        qC = [],
        tC = [],
        FC = [],
        JC = [],
        OC = [],
        VC = [],
        HC = [],
        WC = [],
        mC = [],
        fC = [],
        GC = [],
        gC = [],
        zC = [],
        YC = [],
        NC = [],
        pC = [],
        CD = [],
        DD = [],
        lD = [],
        oD = [],
        aD = [];
      return CC = class extends TC {
        get position() {
          return this._position
        }
        set position(CC) {
          this._position = CC
        }
        set upVector(CC) {
          this._upVector = CC
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let DC, lC;
          if (this.mode === CC.PERSPECTIVE_CAMERA) this.fovMode === CC.FOVMODE_VERTICAL_FIXED ? (lC = 2 * this.minZ * Math.tan(this.fov / 2), DC = this.eQ().getAspectRatio(this) * lC) : (DC = 2 * this.minZ * Math.tan(this.fov / 2), lC = DC / this.eQ().getAspectRatio(this));
          else {
            const CC = this.eQ().getRenderWidth() / 2,
              oC = this.eQ().getRenderHeight() / 2;
            DC = (this.orthoRight ?? CC) - (this.orthoLeft ?? -CC), lC = (this.orthoTop ?? oC) - (this.orthoBottom ?? -oC)
          }
          return DC * lC
        }
        set orthoLeft(CC) {
          this._orthoLeft = CC;
          for (const DC of this._rigCameras) DC.orthoLeft = CC
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(CC) {
          this._orthoRight = CC;
          for (const DC of this._rigCameras) DC.orthoRight = CC
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(CC) {
          this._orthoBottom = CC;
          for (const DC of this._rigCameras) DC.orthoBottom = CC
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(CC) {
          this._orthoTop = CC;
          for (const DC of this._rigCameras) DC.orthoTop = CC
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(DC / (2 * CC))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(CC) {
          this._baseInertia = CC
        }
        set mode(CC) {
          this._mode = CC;
          for (const DC of this._rigCameras) DC.mode = CC
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(DC, lC, aC) {
          let LC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, QC.b)(), super(DC, aC, !1), this.inputs = (0, oC.k)(this, dC), this._position = (0, oC.k)(this, MC, KC.k.Zero()), this._upVector = ((0, oC.k)(this, IC), (0, oC.k)(this, eC, KC.k.Up())), this.oblique = ((0, oC.k)(this, qC), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, oC.k)(this, tC, .8), this.projectionPlaneTilt = ((0, oC.k)(this, FC), (0, oC.k)(this, JC, 0)), this.minZ = ((0, oC.k)(this, OC), (0, oC.k)(this, VC, 1)), this.maxZ = ((0, oC.k)(this, HC), (0, oC.k)(this, WC, 1e4)), this._baseInertia = ((0, oC.k)(this, mC), .9), this._mode = CC.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new hC.d(0, 0, 1, 1), this.layerMask = (0, oC.k)(this, fC, 268435455), this.fovMode = ((0, oC.k)(this, GC), (0, oC.k)(this, gC, CC.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, oC.k)(this, zC), (0, oC.k)(this, YC, CC.RIG_MODE_NONE)), this.interaxialDistance = ((0, oC.k)(this, NC), (0, oC.k)(this, pC, void 0)), this.isStereoscopicSideBySide = ((0, oC.k)(this, CD), (0, oC.k)(this, DD, void 0)), this.ignoreCameraMaxZ = ((0, oC.k)(this, lD), (0, oC.k)(this, oD, !1)), this.customRenderTargets = ((0, oC.k)(this, aD), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new AC.c, this.onProjectionMatrixChangedObservable = new AC.c, this.onAfterCheckInputsObservable = new AC.c, this.onRestoreStateObservable = new AC.c, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new KC.d, this._postProcesses = new Array, this._activeMeshes = new PC.f(256), this._globalPosition = KC.k.Zero(), this._computedViewMatrix = KC.d.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = KC.d.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = KC.e.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.YV().defaultCameraLayerMask, this.YV().addCamera(this), LC && !this.YV().activeCamera && (this.YV().activeCamera = this), this.position = lC, this.renderPassId = this.YV().eQ().createRenderPassId(`Camera ${DC}`)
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
          return "ci"
        }
        toString(CC) {
          let DC = "Name: " + this.name;
          if (DC += ", type: " + this.getClassName(), this.animations)
            for (let lC = 0; lC < this.animations.length; lC++) DC += ", animation[0]: " + this.animations[lC].toString(CC);
          return DC
        }
        applyVerticalCorrection() {
          const CC = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -CC.x : CC.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(CC) {
          return -1 !== this._activeMeshes.indexOf(CC)
        }
        isReady() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (CC)
            for (const DC of this._postProcesses)
              if (DC && !DC.isReady()) return !1;
          return super.isReady(CC)
        }
        _initCache() {
          super._initCache(), this._cache.position = new KC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new KC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(CC) {
          CC || super._updateCache(), this._cache.position.mF(this.position), this._cache.upVector.mF(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const DC = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let lC = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === DC;
          if (!lC) return !1;
          const oC = this.eQ();
          return this.mode === CC.PERSPECTIVE_CAMERA ? lC = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === oC.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (lC = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === oC.getRenderWidth() && this._cache.renderHeight === oC.getRenderHeight(), this.oblique && (lC = lC && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), lC
        }
        attachControl(CC, DC) {}
        detachControl(CC) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== CC.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let CC = 0; CC < this._postProcesses.length; CC++)
            if (null !== this._postProcesses[CC]) return this._postProcesses[CC];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const CC = this._getFirstPostProcess();
          CC && CC.markTextureDirty();
          for (let DC = 0, lC = this._rigCameras.length; DC < lC; DC++) {
            const CC = this._rigCameras[DC],
              lC = CC._rigPostProcess;
            if (lC) {
              "pass" === lC.getEffectName() && (CC.isIntermediate = 0 === this._postProcesses.length), CC._postProcesses = this._postProcesses.slice(0).concat(lC), lC.markTextureDirty()
            } else CC._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !CC.isReusable() && this._postProcesses.indexOf(CC) > -1 ? (vC.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == DC || DC < 0 ? this._postProcesses.push(CC) : null === this._postProcesses[DC] ? this._postProcesses[DC] = CC : this._postProcesses.splice(DC, 0, CC), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.RoC(), this._postProcesses.indexOf(CC))
        }
        detachPostProcess(CC) {
          const DC = this._postProcesses.indexOf(CC); - 1 !== DC && (this._postProcesses[DC] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.RoC(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return KC.d.Identity()
        }
        getViewMatrix(CC) {
          return !CC && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.YV().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(CC) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== CC && (this._projectionMatrix = CC)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(DC) {
          if (this._doNotComputeProjectionMatrix || !DC && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const lC = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = lC, this._refreshFrustumPlanes = !0;
          const oC = this.eQ(),
            aC = this.YV(),
            PC = oC.FaC;
          if (this.mode === CC.PERSPECTIVE_CAMERA) {
            let DC;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = oC.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), DC = aC.useRightHandedSystem ? KC.d.PerspectiveFovRHToRef : KC.d.PerspectiveFovLHToRef, DC(this.fov, oC.getAspectRatio(this), PC ? lC : this.minZ, PC ? this.minZ : lC, this._projectionMatrix, this.fovMode === CC.FOVMODE_VERTICAL_FIXED, oC.isNDCHalfZRange, this.projectionPlaneTilt, PC)
          } else {
            const CC = oC.getRenderWidth() / 2,
              DC = oC.getRenderHeight() / 2;
            aC.useRightHandedSystem ? this.oblique ? KC.d.ObliqueOffCenterRHToRef(this.orthoLeft ?? -CC, this.orthoRight ?? CC, this.orthoBottom ?? -DC, this.orthoTop ?? DC, PC ? lC : this.minZ, PC ? this.minZ : lC, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, oC.isNDCHalfZRange) : KC.d.OrthoOffCenterRHToRef(this.orthoLeft ?? -CC, this.orthoRight ?? CC, this.orthoBottom ?? -DC, this.orthoTop ?? DC, PC ? lC : this.minZ, PC ? this.minZ : lC, this._projectionMatrix, oC.isNDCHalfZRange) : this.oblique ? KC.d.ObliqueOffCenterLHToRef(this.orthoLeft ?? -CC, this.orthoRight ?? CC, this.orthoBottom ?? -DC, this.orthoTop ?? DC, PC ? lC : this.minZ, PC ? this.minZ : lC, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, oC.isNDCHalfZRange) : KC.d.OrthoOffCenterLHToRef(this.orthoLeft ?? -CC, this.orthoRight ?? CC, this.orthoBottom ?? -DC, this.orthoTop ?? DC, PC ? lC : this.minZ, PC ? this.minZ : lC, this._projectionMatrix, oC.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = oC.getRenderWidth(), this._cache.renderHeight = oC.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(CC) {
          return (this.radius || (this.target ? KC.k.Distance(this.position, this.target) : this.position.length())) + CC
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? kC.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = kC.c.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), DC && this.rigCameras.length > 0) {
            let DC = !1;
            for (const lC of this.rigCameras) lC._updateFrustumPlanes(), DC = DC || CC.isInFrustum(lC._frustumPlanes);
            return DC
          }
          return CC.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(CC) {
          return this._updateFrustumPlanes(), CC.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, cC.l)("Ray")
        }
        getForwardRayToRef(CC) {
          throw (0, cC.l)("Ray")
        }
        dispose(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.YV().stopAnimation(this), this.YV().removeCamera(this); this._rigCameras.length > 0;) {
            const CC = this._rigCameras.pop();
            CC && CC.dispose()
          }
          if (this._parentContainer) {
            const CC = this._parentContainer.cameras.indexOf(this);
            CC > -1 && this._parentContainer.cameras.splice(CC, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== CC.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let CC = this._postProcesses.length;
            for (; --CC >= 0;) {
              const DC = this._postProcesses[CC];
              DC && DC.dispose(this)
            }
          }
          let oC = this.customRenderTargets.length;
          for (; --oC >= 0;) this.customRenderTargets[oC].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.YV().eQ().releaseRenderPassId(this.renderPassId), super.dispose(DC, lC)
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
        setCameraRigMode(DC, lC) {
          if (this.cameraRigMode !== DC) {
            for (; this._rigCameras.length > 0;) {
              const CC = this._rigCameras.pop();
              CC && CC.dispose()
            }
            if (this.cameraRigMode = DC, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = lC.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== CC.RIG_MODE_NONE) {
              const CC = this.createRigCamera(this.name + "_L", 0);
              CC && (CC._isLeftCamera = !0);
              const DC = this.createRigCamera(this.name + "_R", 1);
              DC && (DC._isRightCamera = !0), CC && DC && (this._rigCameras.push(CC), this._rigCameras.push(DC))
            }
            this._setRigMode(lC), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(CC) {}
        _getVRProjectionMatrix() {
          return KC.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.eQ().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(CC, DC) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[CC] = DC, "interaxialDistance" === CC && (this._cameraRigParams.stereoHalfAngle = DC / .0637 * (Math.PI / 180))
        }
        createRigCamera(CC, DC) {
          return null
        }
        _updateRigCameras() {
          for (let CC = 0; CC < this._rigCameras.length; CC++) this._rigCameras[CC].minZ = this.minZ, this._rigCameras[CC].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[CC].fov = this.fov, this._rigCameras[CC].upVector.mF(this.upVector);
          this.cameraRigMode === CC.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const CC = rC.e.Serialize(this);
          return CC.uniqueId = this.uniqueId, CC.type = this.getClassName(), this.parent && this.parent._serializeAsParent(CC), this.inputs && this.inputs.serialize(CC), rC.e.AppendSerializedAnimations(this, CC), CC.Ey = this.serializeAnimationRanges(), CC.isEnabled = this.isEnabled(), CC
        }
        clone(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const oC = rC.e.Clone(CC.GetConstructorFromName(this.getClassName(), DC, this.YV(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return oC.name = DC, oC.parent = lC, this.onClonedObservable.notifyObservers(oC), oC
        }
        Z5(CC) {
          const DC = KC.k.Zero();
          return this.getDirectionToRef(CC, DC), DC
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(CC, DC) {
          KC.k.TransformNormalToRef(CC, this.getWorldMatrix(), DC)
        }
        static GetConstructorFromName(DC, lC, oC) {
          let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            PC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const AC = LC.c.Construct(DC, lC, oC, {
            interaxial_distance: aC,
            isStereoscopicSideBySide: PC
          });
          return AC || (() => CC._CreateDefaultParsedCamera(lC, oC))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let CC = this.YV().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (CC *= -1), CC
        }
      }, (() => {
        const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(TC[Symbol.metadata] ?? null) : void 0;
        DC = [(0, aC.F)("position")], lC = [(0, aC.F)("upVector")], bC = [(0, aC.J)()], yC = [(0, aC.J)()], iC = [(0, aC.J)()], XC = [(0, aC.J)()], RC = [(0, aC.J)()], EC = [(0, aC.J)()], xC = [(0, aC.J)()], nC = [(0, aC.J)()], wC = [(0, aC.J)()], uC = [(0, aC.J)()], jC = [(0, aC.J)()], SC = [(0, aC.J)()], BC = [(0, aC.J)()], sC = [(0, aC.J)()], ZC = [(0, aC.J)()], UC = [(0, aC.J)()], (0, oC.g)(CC, null, bC, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: CC => "orthoLeft" in CC,
            get: CC => CC.orthoLeft
          },
          metadata: PC
        }, null, dC), (0, oC.g)(CC, null, yC, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: CC => "orthoRight" in CC,
            get: CC => CC.orthoRight
          },
          metadata: PC
        }, null, dC), (0, oC.g)(CC, null, iC, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: CC => "orthoBottom" in CC,
            get: CC => CC.orthoBottom
          },
          metadata: PC
        }, null, dC), (0, oC.g)(CC, null, XC, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: CC => "orthoTop" in CC,
            get: CC => CC.orthoTop
          },
          metadata: PC
        }, null, dC), (0, oC.g)(CC, null, wC, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: CC => "inertia" in CC,
            get: CC => CC.inertia
          },
          metadata: PC
        }, null, dC), (0, oC.g)(CC, null, uC, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: CC => "mode" in CC,
            get: CC => CC.mode
          },
          metadata: PC
        }, null, dC), (0, oC.g)(null, null, DC, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: CC => "_position" in CC,
            get: CC => CC._position,
            set: (CC, DC) => {
              CC._position = DC
            }
          },
          metadata: PC
        }, MC, IC), (0, oC.g)(null, null, lC, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: CC => "_upVector" in CC,
            get: CC => CC._upVector,
            set: (CC, DC) => {
              CC._upVector = DC
            }
          },
          metadata: PC
        }, eC, qC), (0, oC.g)(null, null, RC, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: CC => "fov" in CC,
            get: CC => CC.fov,
            set: (CC, DC) => {
              CC.fov = DC
            }
          },
          metadata: PC
        }, tC, FC), (0, oC.g)(null, null, EC, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: CC => "projectionPlaneTilt" in CC,
            get: CC => CC.projectionPlaneTilt,
            set: (CC, DC) => {
              CC.projectionPlaneTilt = DC
            }
          },
          metadata: PC
        }, JC, OC), (0, oC.g)(null, null, xC, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: CC => "minZ" in CC,
            get: CC => CC.minZ,
            set: (CC, DC) => {
              CC.minZ = DC
            }
          },
          metadata: PC
        }, VC, HC), (0, oC.g)(null, null, nC, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: CC => "maxZ" in CC,
            get: CC => CC.maxZ,
            set: (CC, DC) => {
              CC.maxZ = DC
            }
          },
          metadata: PC
        }, WC, mC), (0, oC.g)(null, null, jC, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: CC => "layerMask" in CC,
            get: CC => CC.layerMask,
            set: (CC, DC) => {
              CC.layerMask = DC
            }
          },
          metadata: PC
        }, fC, GC), (0, oC.g)(null, null, SC, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "fovMode" in CC,
            get: CC => CC.fovMode,
            set: (CC, DC) => {
              CC.fovMode = DC
            }
          },
          metadata: PC
        }, gC, zC), (0, oC.g)(null, null, BC, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "cameraRigMode" in CC,
            get: CC => CC.cameraRigMode,
            set: (CC, DC) => {
              CC.cameraRigMode = DC
            }
          },
          metadata: PC
        }, YC, NC), (0, oC.g)(null, null, sC, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: CC => "interaxialDistance" in CC,
            get: CC => CC.interaxialDistance,
            set: (CC, DC) => {
              CC.interaxialDistance = DC
            }
          },
          metadata: PC
        }, pC, CD), (0, oC.g)(null, null, ZC, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: CC => "isStereoscopicSideBySide" in CC,
            get: CC => CC.isStereoscopicSideBySide,
            set: (CC, DC) => {
              CC.isStereoscopicSideBySide = DC
            }
          },
          metadata: PC
        }, DD, lD), (0, oC.g)(null, null, UC, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: CC => "ignoreCameraMaxZ" in CC,
            get: CC => CC.ignoreCameraMaxZ,
            set: (CC, DC) => {
              CC.ignoreCameraMaxZ = DC
            }
          },
          metadata: PC
        }, oD, aD), PC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: PC
        })
      })(), CC._CreateDefaultParsedCamera = (CC, DC) => {
        throw (0, cC.l)("UniversalCamera")
      }, CC.PERSPECTIVE_CAMERA = 0, CC.ORTHOGRAPHIC_CAMERA = 1, CC.FOVMODE_VERTICAL_FIXED = 0, CC.FOVMODE_HORIZONTAL_FIXED = 1, CC.RIG_MODE_NONE = 0, CC.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, CC.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, CC.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, CC.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, CC.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, CC.RIG_MODE_VR = 20, CC.RIG_MODE_CUSTOM = 22, CC.ForceAttachControlToAlwaysPreventDefault = !1, CC
    })();

    function iC(CC, DC) {
      const lC = CC.type,
        oC = yC.GetConstructorFromName(lC, CC.name, DC, CC.interaxial_distance, CC.isStereoscopicSideBySide),
        aC = rC.e.Parse(oC, CC, DC);
      if (void 0 !== CC.parentId && (aC._waitingParentId = CC.parentId), void 0 !== CC.parentInstanceIndex && (aC._waitingParentInstanceIndex = CC.parentInstanceIndex), aC.inputs && (aC.inputs.parse(CC), aC._setupInputs()), CC.upVector && (aC.upVector = KC.k.FromArray(CC.upVector)), aC.setPosition && (aC.position.ZDC(0, 0, 0), aC.setPosition(KC.k.FromArray(CC.position))), CC.target && aC.setTarget && aC.setTarget(KC.k.FromArray(CC.target)), CC.cameraRigMode) {
        const DC = CC.interaxial_distance ? {
          interaxialDistance: CC.interaxial_distance
        } : {};
        aC.setCameraRigMode(CC.cameraRigMode, DC)
      }
      if (CC.animations) {
        for (let DC = 0; DC < CC.animations.length; DC++) {
          const lC = CC.animations[DC],
            oC = (0, bC.e)("BABYLON.Animation");
          oC && aC.animations.push(oC.Parse(lC))
        }
        LC.c.ParseAnimationRanges(aC, CC, DC)
      }
      return CC.autoAnimate && DC.beginAnimation(aC, CC.autoAnimateFrom, CC.autoAnimateTo, CC.autoAnimateLoop, CC.autoAnimateSpeed || 1), void 0 !== CC.isEnabled && aC.fn(CC.isEnabled), aC
    }
    let XC = !1;

    function RC() {
      XC || (XC = !0, yC.Parse = iC)
    }
  },
  42774: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC
    });
    var oC = lC(39144);
    class aC {
      constructor(CC, DC, lC) {
        this._cameraPosition = DC, this._behavior = lC, this.activeInput = !1, this.speed = 1, this.P_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new oC.k, this.rotationAccumulatedPixels = new oC.k, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = oC.k.Zero(), this.rotationDeltaCurrentFrame = oC.k.Zero(), this._zoomVelocity = 0, this._panVelocity = new oC.k, this.referenceFrameRate = 60, this._rotationVelocity = new oC.k, this._prevFrameTimeMs = 0, this._scene = CC
      }
      computeCurrentFrameDeltas() {
        const CC = this._scene.eQ().getDeltaTime(),
          DC = this._getEffectiveDeltaMs(CC);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.pCC(0), this.rotationDeltaCurrentFrame.pCC(0), this.zoomDeltaCurrentFrame = 0, void(CC > 0 && (this._prevFrameTimeMs = CC));
        this.panDeltaCurrentFrame.pCC(0), this.rotationDeltaCurrentFrame.pCC(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.ZDC(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * DC, this.panDeltaCurrentFrame), this._rotationVelocity.ZDC(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.ZDC(this._rotationVelocity.x * this.speed * this.rotationXSpeed * DC, this._rotationVelocity.y * this.speed * this.rotationYSpeed * DC, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.P_ * this._zoomSpeedMultiplier) * DC, CC > 0 && (this._prevFrameTimeMs = CC), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.pCC(0), this.rotationAccumulatedPixels.pCC(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.pCC(0), this.rotationAccumulatedPixels.pCC(0)
      }
      resetPanVelocity() {
        this._panVelocity.pCC(0), this.panAccumulatedPixels.pCC(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(CC) {
        const DC = this._scene.eQ().getDeltaTime(),
          lC = this._getEffectiveDeltaMs(DC),
          oC = 1e3 / this.referenceFrameRate;
        return Math.pow(CC, lC / oC)
      }
      getFrameIndependentInputScale(CC) {
        const DC = 1 - CC;
        if (DC <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(CC)) / DC
      }
      _getEffectiveDeltaMs(CC) {
        return CC > 0 ? CC : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(CC, DC, lC) {
        let oC = CC;
        const aC = this._scene.eQ().getDeltaTime(),
          PC = this._getEffectiveDeltaMs(aC);
        if (0 === PC) return oC;
        const AC = this.getFrameIndependentDecay(lC);
        if (oC *= AC, 0 !== DC || this.activeInput) {
          const CC = 1 - lC;
          oC += DC / PC * (CC > 0 ? (1 - AC) / CC : 1)
        } else Math.abs(oC) < 1e-6 && (oC = 0);
        return oC
      }
    }
  },
  42778: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC
    });
    class oC {
      constructor(CC, DC) {
        this.inputMap = [], this.handlers = CC, this._createDefaultEntries = DC, this.resetInputMap()
      }
      resolveInteraction(CC, DC) {
        for (const lC of this.inputMap)
          if (lC.source === CC && this._entryMatches(lC, DC)) return lC;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(CC, DC, lC) {
        const oC = this.inputMap;
        for (let aC = 0; aC < oC.length; aC++) {
          const PC = oC[aC];
          if (PC.source === CC && PC.interaction === DC && this._entryConditionsMatch(PC, lC)) return PC
        }
      }
      getEntries(CC, DC, lC) {
        const oC = [],
          aC = this.inputMap;
        for (let PC = 0; PC < aC.length; PC++) {
          const AC = aC[PC];
          AC.source === CC && AC.interaction === DC && this._entryConditionsMatch(AC, lC) && oC.push(AC)
        }
        return oC
      }
      addEntry(CC) {
        const DC = this._entrySpecificity(CC);
        let lC = this.inputMap.length;
        for (let oC = 0; oC < this.inputMap.length; oC++)
          if (this._entrySpecificity(this.inputMap[oC]) < DC) {
            lC = oC;
            break
          } this.inputMap.splice(lC, 0, CC)
      }
      setInteraction(CC, DC, lC) {
        const oC = this.resolveInteraction(CC, DC);
        return oC && this._entryCoversAllConditionsOf(oC, DC) ? (oC.interaction = lC, !0) : (this.addEntry({
          source: CC,
          ...DC ?? {},
          interaction: lC
        }), !0)
      }
      _entryCoversAllConditionsOf(CC, DC) {
        if (!DC) return !0;
        const lC = CC;
        for (const oC of Object.keys(DC)) {
          const CC = DC[oC];
          if (void 0 !== CC)
            if ("modifiers" === oC) {
              const DC = lC.modifiers ?? {};
              for (const lC of Object.keys(CC))
                if (void 0 !== CC[lC] && void 0 === DC[lC]) return !1
            } else if (void 0 === lC[oC]) return !1
        }
        return !0
      }
      setInteractions(CC, DC, lC) {
        let oC = 0;
        const aC = this.inputMap;
        for (let PC = 0; PC < aC.length; PC++) {
          const AC = aC[PC];
          AC.source === CC && this._entryMatches(AC, DC) && (AC.interaction = lC, oC++)
        }
        return oC
      }
      _entryMatches(CC, DC) {
        switch (CC.source) {
          case "pointer":
            return (void 0 === CC.button || CC.button === DC?.button) && this._matchModifiers(CC.modifiers, DC?.modifiers);
          case "wheel":
            return this._matchModifiers(CC.modifiers, DC?.modifiers);
          case "touch":
            return void 0 === CC.touchCount || CC.touchCount === DC?.touchCount;
          case "keyboard":
            return (void 0 === CC.key || (Array.isArray(CC.key) ? -1 !== CC.key.indexOf(DC?.key ?? -1) : CC.key === DC?.key)) && this._matchModifiers(CC.modifiers, DC?.modifiers)
        }
      }
      _entryConditionsMatch(CC, DC) {
        if (!DC) return !0;
        switch (CC.source) {
          case "pointer":
            return (!("button" in DC) || CC.button === DC.button) && (!("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers));
          case "wheel":
            return !("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers);
          case "touch":
            return !("touchCount" in DC) || CC.touchCount === DC.touchCount;
          case "keyboard":
            if ("key" in DC) {
              if (void 0 === CC.key) return void 0 === DC.key;
              if (void 0 === DC.key || (Array.isArray(CC.key) ? -1 === CC.key.indexOf(DC.key) : CC.key !== DC.key)) return !1
            }
            return !("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers)
        }
      }
      _entrySpecificity(CC) {
        let DC = 0;
        return "button" in CC && void 0 !== CC.button && DC++, "key" in CC && void 0 !== CC.key && DC++, "touchCount" in CC && void 0 !== CC.touchCount && DC++, "modifiers" in CC && CC.modifiers && DC++, DC
      }
      _matchModifiers(CC, DC) {
        return !CC || (void 0 === CC.ctrl || CC.ctrl === (DC?.ctrl ?? !1)) && ((void 0 === CC.shift || CC.shift === (DC?.shift ?? !1)) && (void 0 === CC.alt || CC.alt === (DC?.alt ?? !1)))
      }
      _entryModifiersMatch(CC, DC) {
        if (!DC) return !CC;
        return void 0 !== DC.ctrl || void 0 !== DC.shift || void 0 !== DC.alt ? (void 0 === DC.ctrl || CC?.ctrl === DC.ctrl) && ((void 0 === DC.shift || CC?.shift === DC.shift) && (void 0 === DC.alt || CC?.alt === DC.alt)) : !CC || void 0 === CC.ctrl && void 0 === CC.shift && void 0 === CC.alt
      }
    }
  },
  42752: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => iC,
      f: () => rC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(42756),
      AC = lC(39144),
      KC = lC(39147),
      LC = lC(42772),
      vC = lC(42763),
      bC = lC(42774),
      cC = lC(42778);
    class hC extends bC.d {
      constructor(CC, DC, lC) {
        super(CC, DC, lC), this.input = new cC.e({
          translate: (CC, DC, lC) => {
            this.panAccumulatedPixels.x += CC, this.panAccumulatedPixels.y += DC, this.panAccumulatedPixels.z += lC
          },
          rotate: (CC, DC) => {
            this.rotationAccumulatedPixels.x += CC, this.rotationAccumulatedPixels.y += DC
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
    const kC = AC.d.Zero(),
      QC = AC.e.Identity();
    let rC = (() => {
        var CC;
        let DC, lC, vC, bC, cC = PC.d,
          rC = [],
          yC = [],
          iC = [],
          XC = [],
          RC = [],
          EC = [],
          xC = [],
          nC = [];
        return CC = class extends cC {
          get inertia() {
            return this._targetInertia
          }
          set inertia(CC) {
            this._targetInertia = CC, this.movement && (this.movement.panInertia = CC, this.movement.rotationInertia = CC)
          }
          constructor(CC, DC, lC) {
            super(CC, DC, lC, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new AC.k(0, 0, 0), this.cameraRotation = new AC.i(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, oC.k)(this, rC, !1), this.rotation = ((0, oC.k)(this, yC), (0, oC.k)(this, iC, void 0)), this.rotationQuaternion = (0, oC.k)(this, XC), this.speed = (0, oC.k)(this, RC, 2), this.noRotationConstraint = ((0, oC.k)(this, EC), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = KC.c, this._rotationEpsilon = KC.c, this.lockedTarget = (0, oC.k)(this, xC, null), this._currentTarget = ((0, oC.k)(this, nC), AC.k.Zero()), this._initialFocalDistance = 1, this._viewMatrix = AC.d.Zero(), this._cameraTransformMatrix = AC.d.Zero(), this._cameraRotationMatrix = AC.d.Zero(), this._transformedReferencePoint = AC.k.Zero(), this._deferredPositionUpdate = new AC.k, this._deferredRotationQuaternionUpdate = new AC.e, this._deferredRotationUpdate = new AC.k, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = AC.k.Forward(this.YV().useRightHandedSystem), this.rotation = new AC.k(0, this.YV().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new hC(this.YV(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(CC) {
            this.getWorldMatrix();
            const DC = AC.g.tQ[0],
              lC = AC.g.tQ[1];
            return lC.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(lC, DC), DC.scaleInPlace(CC), this.globalPosition.add(DC)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const CC = this.lockedTarget;
              CC.computeWorldMatrix().getTranslationToRef(CC.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.ZDC(0, 0, 0), this.cameraRotation.ZDC(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new AC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new AC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new AC.e(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(CC) {
            CC || super._updateCache();
            const DC = this._getLockedTargetPosition();
            DC ? this._cache.lockedTarget ? this._cache.lockedTarget.mF(DC) : this._cache.lockedTarget = DC.clone() : this._cache.lockedTarget = null, this._cache.rotation.mF(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.mF(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const CC = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(CC) : !CC) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const CC = this.eQ();
            return this.speed * Math.sqrt(CC.getDeltaTime() / (100 * CC.getFps()))
          }
          setTarget(CC) {
            this.upVector.normalize(), this._initialFocalDistance = CC.subtract(this.position).length(), this.position.z === CC.z && (this.position.z += KC.c), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.YV().useRightHandedSystem ? AC.d.LookAtRHToRef(this.position, CC, AC.k.UpReadOnly, kC) : AC.d.LookAtLHToRef(this.position, CC, AC.k.UpReadOnly, kC), kC.invert();
            const DC = this.rotationQuaternion || QC;
            AC.e.FromRotationMatrixToRef(kC, DC), DC.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(CC) {
            this.setTarget(CC)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(AC.g.Matrix[0]), AC.k.TransformNormalToRef(this.cameraDirection, AC.g.Matrix[0], AC.g.tQ[0]), this._deferredPositionUpdate.addInPlace(AC.g.tQ[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.mF(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.mF(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const CC = this.movement,
              DC = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            CC.panAccumulatedPixels.addInPlace(this.cameraDirection), CC.rotationAccumulatedPixels.x += this.cameraRotation.x, CC.rotationAccumulatedPixels.y += this.cameraRotation.y, CC.computeCurrentFrameDeltas(), this.cameraDirection.mF(CC.panDeltaCurrentFrame), this.cameraRotation.set(CC.rotationDeltaCurrentFrame.x, CC.rotationDeltaCurrentFrame.y);
            const lC = this.speed * this._panningEpsilon;
            !DC && Math.abs(this.cameraDirection.x) < lC && Math.abs(this.cameraDirection.y) < lC && Math.abs(this.cameraDirection.z) < lC && (this.cameraDirection.pCC(0), CC.resetPanVelocity());
            const oC = this.invertRotation ? -this.inverseRotationSpeed : 1,
              aC = this._decideIfNeedsToMove(),
              PC = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.mF(this.rotation), this._deferredPositionUpdate.mF(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.mF(this.rotationQuaternion), aC && this._updatePosition(), PC) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * oC, this._deferredRotationUpdate.y += this.cameraRotation.y * oC, !this.noRotationConstraint) {
                const CC = 1.570796;
                this._deferredRotationUpdate.x > CC && (this._deferredRotationUpdate.x = CC), this._deferredRotationUpdate.x < -CC && (this._deferredRotationUpdate.x = -CC)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.mF(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (AC.e.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.mF(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.pCC(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : AC.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return AC.k.TransformNormalToRef(AC.k.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), AC.k.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? LC.c.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (AC.e.FromEulerVectorToRef(this.rotation, QC), LC.c.Y.rotateByQuaternionToRef(QC, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(CC, DC, lC) {
            if (this.YV().useRightHandedSystem ? AC.d.LookAtRHToRef(CC, DC, lC, this._viewMatrix) : AC.d.LookAtLHToRef(CC, DC, lC, this._viewMatrix), this.parent) {
              const CC = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(CC, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(DC, lC) {
            if (this.cameraRigMode !== PC.d.RIG_MODE_NONE) {
              const lC = new CC(DC, this.position.clone(), this.YV());
              return lC.isRigCamera = !0, lC.rigParent = this, this.cameraRigMode === PC.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new AC.e), lC._cameraRigParams = {}, lC.rotationQuaternion = new AC.e), lC.mode = this.mode, lC.orthoLeft = this.orthoLeft, lC.orthoRight = this.orthoRight, lC.orthoTop = this.orthoTop, lC.orthoBottom = this.orthoBottom, lC
            }
            return null
          }
          _updateRigCameras() {
            const CC = this._rigCameras[0],
              DC = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case PC.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case PC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case PC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case PC.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case PC.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const lC = this.cameraRigMode === PC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  oC = this.cameraRigMode === PC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * lC, CC), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * oC, DC);
                break
              }
              case PC.d.RIG_MODE_VR:
                CC.rotationQuaternion && DC.rotationQuaternion && this.rotationQuaternion ? (CC.rotationQuaternion.mF(this.rotationQuaternion), DC.rotationQuaternion.mF(this.rotationQuaternion)) : (CC.rotation.mF(this.rotation), DC.rotation.mF(this.rotation)), CC.position.mF(this.position), DC.position.mF(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(DC, lC) {
            this.getTarget().subtractToRef(this.position, CC._TargetFocalPoint), CC._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const oC = CC._TargetFocalPoint.addInPlace(this.position);
            AC.d.TranslationToRef(-oC.x, -oC.y, -oC.z, CC._TargetTransformMatrix), CC._TargetTransformMatrix.multiplyToRef(AC.d.RotationAxis(lC.upVector, DC), CC._RigCamTransformMatrix), AC.d.TranslationToRef(oC.x, oC.y, oC.z, CC._TargetTransformMatrix), CC._RigCamTransformMatrix.multiplyToRef(CC._TargetTransformMatrix, CC._RigCamTransformMatrix), AC.k.TransformCoordinatesToRef(this.position, CC._RigCamTransformMatrix, lC.position), lC.setTarget(oC)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(cC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.J)()], lC = [(0, aC.F)()], vC = [(0, aC.J)()], bC = [(0, aC.x)("lockedTargetId")], (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: CC => "updateUpVectorFromRotation" in CC,
              get: CC => CC.updateUpVectorFromRotation,
              set: (CC, DC) => {
                CC.updateUpVectorFromRotation = DC
              }
            },
            metadata: PC
          }, rC, yC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: CC => "rotation" in CC,
              get: CC => CC.rotation,
              set: (CC, DC) => {
                CC.rotation = DC
              }
            },
            metadata: PC
          }, iC, XC), (0, oC.g)(null, null, vC, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: CC => "speed" in CC,
              get: CC => CC.speed,
              set: (CC, DC) => {
                CC.speed = DC
              }
            },
            metadata: PC
          }, RC, EC), (0, oC.g)(null, null, bC, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: CC => "lockedTarget" in CC,
              get: CC => CC.lockedTarget,
              set: (CC, DC) => {
                CC.lockedTarget = DC
              }
            },
            metadata: PC
          }, xC, nC), PC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PC
          })
        })(), CC._RigCamTransformMatrix = new AC.d, CC._TargetTransformMatrix = new AC.d, CC._TargetFocalPoint = new AC.k, CC
      })(),
      yC = !1;

    function iC() {
      yC || (yC = !0, vC.c.AddNodeConstructor("TargetCamera", ((CC, DC) => () => new rC(CC, AC.k.Zero(), DC))))
    }
  },
  42475: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(42421);
    let aC = !1;

    function PC() {
      aC || (aC = !0, oC.c.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, oC.c.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, oC.c.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, oC.c.prototype.getAspectRatio = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = CC.viewport;
        return this.getRenderWidth(DC) * lC.width / (this.getRenderHeight(DC) * lC.height)
      }, oC.c.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, oC.c.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  42576: (CC, DC, lC) => {
    var oC = lC(42421),
      aC = lC(42585);
    let PC = !1;
    PC || (PC = !0, (0, aC.q)(), oC.c.prototype._loadFileAsync = async function(CC, DC, lC) {
      return await new Promise(((oC, aC) => {
        this._loadFile(CC, (CC => {
          oC(CC)
        }), void 0, DC, lC, ((CC, DC) => {
          aC(DC)
        }))
      }))
    })
  },
  42568: (CC, DC, lC) => {
    (0, lC(42484).b)()
  },
  42484: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    var oC = lC(42421);
    let aC = !1;

    function PC() {
      aC || (aC = !0, oC.c.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, oC.c.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, oC.c.prototype.createRenderPassId = function(CC) {
        const DC = ++oC.c._RenderPassIdCounter;
        return this._renderPassNames[DC] = CC ?? "NONAME", DC
      }, oC.c.prototype.releaseRenderPassId = function(CC) {
        this._renderPassNames[CC] = void 0;
        for (let DC = 0; DC < this.scenes.length; ++DC) {
          const lC = this.scenes[DC];
          for (let DC = 0; DC < lC.meshes.length; ++DC) {
            const oC = lC.meshes[DC];
            if (oC._releaseRenderPassId(CC), oC.PU)
              for (let DC = 0; DC < oC.PU.length; ++DC) {
                oC.PU[DC]._removeDrawWrapper(CC)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(CC)
      })
    }
  },
  42625: (CC, DC, lC) => {
    var oC = lC(42633),
      aC = lC(42421);
    let PC = !1;
    PC || (PC = !0, aC.c.GetCompatibleTextureLoader = oC.e)
  },
  42492: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(42366);
    let aC = !1;

    function PC() {
      aC || (aC = !0, oC.ThinEngine.prototype.setAlphaMode = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[lC] === CC) {
          if (!DC) {
            const DC = 0 === CC;
            this.depthCullingState.depthMask !== DC && (this.depthCullingState.depthMask = DC)
          }
          return
        }
        const oC = 0 === CC;
        this._alphaState.setAlphaBlend(!oC, lC), this._alphaState.setAlphaMode(CC, lC), DC || (this.depthCullingState.depthMask = oC), this._alphaMode[lC] = CC
      })
    }
  },
  42504: (CC, DC, lC) => {
    var oC = lC(42360),
      aC = lC(40814),
      PC = lC(42366),
      AC = lC(42513),
      KC = lC(42466);
    class LC extends AC.c {
      setDepthStencilTexture(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(CC, DC), !CC) return;
        const lC = this._engine,
          oC = this._context,
          aC = CC._hardwareTexture;
        if (aC && CC._autoMSAAManagement && this._MSAAFramebuffer) {
          const DC = lC._currentFramebuffer;
          lC._bindUnboundFramebuffer(this._MSAAFramebuffer), oC.framebufferRenderbuffer(oC.FRAMEBUFFER, (0, KC.e)(CC.format) ? oC.DEPTH_STENCIL_ATTACHMENT : oC.DEPTH_ATTACHMENT, oC.RENDERBUFFER, aC.getMSAARenderBuffer()), lC._bindUnboundFramebuffer(DC)
        }
      }
      constructor(CC, DC, lC, oC, aC) {
        super(CC, DC, lC, oC), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = aC
      }
      _cloneRenderTargetWrapper() {
        let CC;
        return this._colorTextureArray && this._depthStencilTextureArray ? (CC = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), CC.texture.isReady = !0) : CC = super._cloneRenderTargetWrapper(), CC
      }
      _swapRenderTargetWrapper(CC) {
        super._swapRenderTargetWrapper(CC), CC._framebuffer = this._framebuffer, CC._depthStencilBuffer = this._depthStencilBuffer, CC._MSAAFramebuffer = this._MSAAFramebuffer, CC._colorTextureArray = this._colorTextureArray, CC._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          PC = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const CC = this._engine,
            DC = CC._currentFramebuffer,
            lC = this._context;
          CC._bindUnboundFramebuffer(this._framebuffer), lC.framebufferRenderbuffer(lC.FRAMEBUFFER, lC.DEPTH_STENCIL_ATTACHMENT, lC.RENDERBUFFER, null), lC.framebufferRenderbuffer(lC.FRAMEBUFFER, lC.DEPTH_ATTACHMENT, lC.RENDERBUFFER, null), lC.framebufferRenderbuffer(lC.FRAMEBUFFER, lC.STENCIL_ATTACHMENT, lC.RENDERBUFFER, null), CC._bindUnboundFramebuffer(DC), lC.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(CC, DC, lC, oC, aC, PC)
      }
      shareDepth(CC) {
        super.shareDepth(CC);
        const DC = this._context,
          lC = this._depthStencilBuffer,
          oC = CC._MSAAFramebuffer || CC._framebuffer,
          aC = this._engine;
        CC._depthStencilBuffer && CC._depthStencilBuffer !== lC && DC.deleteRenderbuffer(CC._depthStencilBuffer), CC._depthStencilBuffer = lC;
        const PC = CC._generateStencilBuffer ? DC.DEPTH_STENCIL_ATTACHMENT : DC.DEPTH_ATTACHMENT;
        aC._bindUnboundFramebuffer(oC), DC.framebufferRenderbuffer(DC.FRAMEBUFFER, PC, DC.RENDERBUFFER, lC), aC._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aC = CC._hardwareTexture;
        if (!aC) return;
        const PC = this._framebuffer,
          AC = this._engine,
          KC = AC._currentFramebuffer;
        let LC;
        if (AC._bindUnboundFramebuffer(PC), AC.hr > 1) {
          const PC = this._context;
          LC = PC["COLOR_ATTACHMENT" + DC], CC.is2DArray || CC.is3D ? (lC = lC ?? this.layerIndices?.[DC] ?? 0, PC.framebufferTextureLayer(PC.FRAMEBUFFER, LC, aC.underlyingResource, oC, lC)) : CC.isCube ? (lC = lC ?? this.faceIndices?.[DC] ?? 0, PC.framebufferTexture2D(PC.FRAMEBUFFER, LC, PC.TEXTURE_CUBE_MAP_POSITIVE_X + lC, aC.underlyingResource, oC)) : PC.framebufferTexture2D(PC.FRAMEBUFFER, LC, PC.TEXTURE_2D, aC.underlyingResource, oC)
        } else {
          const CC = this._context;
          LC = CC["COLOR_ATTACHMENT" + DC + "_WEBGL"];
          const PC = void 0 !== lC ? CC.TEXTURE_CUBE_MAP_POSITIVE_X + lC : CC.TEXTURE_2D;
          CC.framebufferTexture2D(CC.FRAMEBUFFER, LC, PC, aC.underlyingResource, oC)
        }
        if (CC._autoMSAAManagement && this._MSAAFramebuffer) {
          const CC = this._context;
          AC._bindUnboundFramebuffer(this._MSAAFramebuffer), CC.framebufferRenderbuffer(CC.FRAMEBUFFER, LC, CC.RENDERBUFFER, aC.getMSAARenderBuffer())
        }
        AC._bindUnboundFramebuffer(KC)
      }
      setTexture(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(CC, DC, lC), this._bindTextureRenderTarget(CC, DC)
      }
      setLayerAndFaceIndices(CC, DC) {
        if (super.setLayerAndFaceIndices(CC, DC), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const lC = this._attachments?.length ?? this.textures.length;
        for (let oC = 0; oC < lC; oC++) {
          const CC = this.textures[oC];
          CC && (CC.is2DArray || CC.is3D ? this._bindTextureRenderTarget(CC, oC, this.layerIndices[oC]) : CC.isCube ? this._bindTextureRenderTarget(CC, oC, this.faceIndices[oC]) : this._bindTextureRenderTarget(CC, oC))
        }
      }
      setLayerAndFaceIndex() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(CC, DC, lC), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const oC = this.textures[CC];
        oC.is2DArray || oC.is3D ? this._bindTextureRenderTarget(this.textures[CC], CC, this.layerIndices[CC]) : oC.isCube && this._bindTextureRenderTarget(this.textures[CC], CC, this.faceIndices[CC])
      }
      resolveMSAATextures() {
        const CC = this._engine,
          DC = CC._currentFramebuffer;
        CC._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), CC._bindUnboundFramebuffer(DC)
      }
      dispose() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const DC = this._context;
        CC || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (DC.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (DC.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (DC.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(CC)
      }
    }
    let vC = !1;
    vC || (vC = !0, PC.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(CC, DC, lC) {
      const oC = new LC(CC, DC, lC, this, this._gl);
      return this._renderTargetWrapperCache.push(oC), oC
    }, PC.ThinEngine.prototype.createRenderTargetTexture = function(CC, DC) {
      const lC = this._createHardwareRenderTargetWrapper(!1, !1, CC);
      let oC, aC, PC = !0,
        AC = !1,
        KC = !1,
        LC = 1;
      void 0 !== DC && "object" === typeof DC && (PC = DC.generateDepthBuffer ?? !0, AC = !!DC.generateStencilBuffer, KC = !!DC.noColorAttachment, oC = DC.colorAttachment, LC = DC.samples ?? 1, aC = DC.label);
      const vC = oC || (KC ? null : this._createInternalTexture(CC, DC, !0, 5)),
        bC = CC.width || CC,
        cC = CC.height || CC,
        hC = this._currentFramebuffer,
        kC = this._gl,
        QC = kC.createFramebuffer();
      if (this._bindUnboundFramebuffer(QC), lC._depthStencilBuffer = this._setupFramebufferDepthAttachments(AC, PC, bC, cC), !vC || vC.is2DArray || vC.is3D || kC.framebufferTexture2D(kC.FRAMEBUFFER, kC.COLOR_ATTACHMENT0, kC.TEXTURE_2D, vC._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(hC), lC.label = aC ?? "RenderTargetWrapper", lC._framebuffer = QC, lC._generateDepthBuffer = PC, lC._generateStencilBuffer = AC, lC.setTextures(vC), oC) {
        if (lC._samples = oC.samples, oC.samples > 1) {
          const CC = oC._hardwareTexture.getMSAARenderBuffer(0);
          lC._MSAAFramebuffer = kC.createFramebuffer(), this._bindUnboundFramebuffer(lC._MSAAFramebuffer), kC.framebufferRenderbuffer(kC.FRAMEBUFFER, kC.COLOR_ATTACHMENT0, kC.RENDERBUFFER, CC), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(lC, LC);
      return lC
    }, PC.ThinEngine.prototype._createDepthStencilTexture = function(CC, DC, lC) {
      const PC = this._gl,
        AC = CC.layers || 0,
        LC = CC.depth || 0;
      let vC = PC.TEXTURE_2D;
      0 !== AC ? vC = PC.TEXTURE_2D_ARRAY : 0 !== LC && (vC = PC.TEXTURE_3D);
      const bC = new oC.c(this, 12);
      if (bC.label = DC.label, !this._caps.depthTextureExtension) return aC.c.Error("Depth texture is not supported by your browser or hardware."), bC;
      const cC = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...DC
      };
      if (this._bindTextureDirectly(vC, bC, !0), this._setupDepthStencilTexture(bC, CC, 0 !== cC.comparisonFunction && cC.bilinearFiltering, cC.comparisonFunction, cC.samples), void 0 !== cC.depthTextureFormat) {
        if (15 !== cC.depthTextureFormat && 16 !== cC.depthTextureFormat && 17 !== cC.depthTextureFormat && 13 !== cC.depthTextureFormat && 14 !== cC.depthTextureFormat && 18 !== cC.depthTextureFormat) return aC.c.Error(`Depth texture ${cC.depthTextureFormat} format is not supported.`), bC;
        bC.format = cC.depthTextureFormat
      } else bC.format = cC.generateStencil ? 13 : 16;
      const hC = (0, KC.e)(bC.format),
        kC = this._getWebGLTextureTypeFromDepthTextureFormat(bC.format),
        QC = hC ? PC.DEPTH_STENCIL : PC.DEPTH_COMPONENT,
        rC = this._getInternalFormatFromDepthTextureFormat(bC.format, !0, hC);
      return bC.is2DArray ? PC.texImage3D(vC, 0, rC, bC.width, bC.height, AC, 0, QC, kC, null) : bC.is3D ? PC.texImage3D(vC, 0, rC, bC.width, bC.height, LC, 0, QC, kC, null) : PC.texImage2D(vC, 0, rC, bC.width, bC.height, 0, QC, kC, null), this._bindTextureDirectly(vC, null), this._internalTexturesCache.push(bC), lC._depthStencilBuffer && (PC.deleteRenderbuffer(lC._depthStencilBuffer), lC._depthStencilBuffer = null), this._bindUnboundFramebuffer(lC._MSAAFramebuffer ?? lC._framebuffer), lC._generateStencilBuffer = hC, lC._depthStencilTextureWithStencil = hC, lC._depthStencilBuffer = this._setupFramebufferDepthAttachments(lC._generateStencilBuffer, lC._generateDepthBuffer, lC.width, lC.height, lC.samples, bC.format), this._bindUnboundFramebuffer(null), bC
    }, PC.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(CC, DC) {
      if (this.hr < 2 || !CC) return 1;
      if (CC.samples === DC) return DC;
      const lC = this._gl;
      DC = Math.min(DC, this.getCaps().maxMSAASamples), CC._depthStencilBuffer && (lC.deleteRenderbuffer(CC._depthStencilBuffer), CC._depthStencilBuffer = null), CC._MSAAFramebuffer && (lC.deleteFramebuffer(CC._MSAAFramebuffer), CC._MSAAFramebuffer = null);
      const oC = CC.texture?._hardwareTexture;
      if (oC?.releaseMSAARenderBuffers(), CC.texture && DC > 1 && "function" === typeof lC.renderbufferStorageMultisample) {
        const aC = lC.createFramebuffer();
        if (!aC) throw new Error("Unable to create multi sampled framebuffer");
        CC._MSAAFramebuffer = aC, this._bindUnboundFramebuffer(CC._MSAAFramebuffer);
        const PC = this._createRenderBuffer(CC.texture.width, CC.texture.height, DC, -1, this._getRGBABufferInternalSizedFormat(CC.texture.type, CC.texture.format, CC.texture._useSRGBBuffer), lC.COLOR_ATTACHMENT0, !1);
        if (!PC) throw new Error("Unable to create multi sampled framebuffer");
        oC?.addMSAARenderBuffer(PC)
      }
      this._bindUnboundFramebuffer(CC._MSAAFramebuffer ?? CC._framebuffer), CC.texture && (CC.texture.samples = DC), CC._samples = DC;
      const aC = CC._depthStencilTexture ? CC._depthStencilTexture.format : void 0;
      return CC._depthStencilBuffer = this._setupFramebufferDepthAttachments(CC._generateStencilBuffer, CC._generateDepthBuffer, CC.width, CC.height, DC, aC), this._bindUnboundFramebuffer(null), DC
    }, PC.ThinEngine.prototype._setupDepthStencilTexture = function(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const PC = DC.width ?? DC,
        AC = DC.height ?? DC,
        KC = DC.layers || 0,
        LC = DC.depth || 0;
      CC.baseWidth = PC, CC.baseHeight = AC, CC.width = PC, CC.height = AC, CC.is2DArray = KC > 0, CC.depth = KC || LC, CC.isReady = !0, CC.samples = aC, CC.generateMipMaps = !1, CC.samplingMode = lC ? 2 : 1, CC.type = 0, CC._comparisonFunction = oC;
      const vC = this._gl,
        bC = this._getTextureTarget(CC),
        cC = this._getSamplingParameters(CC.samplingMode, !1);
      vC.texParameteri(bC, vC.TEXTURE_MAG_FILTER, cC.mag), vC.texParameteri(bC, vC.TEXTURE_MIN_FILTER, cC.min), vC.texParameteri(bC, vC.TEXTURE_WRAP_S, vC.CLAMP_TO_EDGE), vC.texParameteri(bC, vC.TEXTURE_WRAP_T, vC.CLAMP_TO_EDGE), this.hr > 1 && (0 === oC ? (vC.texParameteri(bC, vC.TEXTURE_COMPARE_FUNC, 515), vC.texParameteri(bC, vC.TEXTURE_COMPARE_MODE, vC.NONE)) : (vC.texParameteri(bC, vC.TEXTURE_COMPARE_FUNC, oC), vC.texParameteri(bC, vC.TEXTURE_COMPARE_MODE, vC.COMPARE_REF_TO_TEXTURE)))
    })
  },
  42352: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC.c
    });
    var oC = lC(42357);
    (0, lC(42492).e)();
    var aC = lC(42366);
    let PC = !1;
    ! function() {
      if (PC) return;
      PC = !0;
      const CC = new WeakMap,
        DC = new WeakMap,
        lC = new WeakMap,
        oC = new WeakMap;
      aC.ThinEngine.prototype.getAlphaToCoverage = function() {
        return CC.get(this) ?? !1
      }, aC.ThinEngine.prototype.setAlphaToCoverage = function(lC) {
        (CC.get(this) !== lC || this._gl && DC.get(this) !== this._gl) && (CC.set(this, lC), this._gl && (lC ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), DC.set(this, this._gl)))
      }, Object.defineProperty(aC.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (oC.get(this) !== this._gl && (lC.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), oC.set(this, this._gl)), lC.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var AC = lC(42360),
      KC = lC(40814),
      LC = lC(42459);
    let vC = !1;
    ! function() {
      function CC(CC, DC, lC, oC) {
        let aC, PC = 1;
        1 === oC ? aC = new Float32Array(DC * lC * 4) : 2 === oC ? (aC = new Uint16Array(DC * lC * 4), PC = 15360) : aC = 7 === oC ? new Uint32Array(DC * lC * 4) : new Uint8Array(DC * lC * 4);
        for (let AC = 0; AC < DC; AC++)
          for (let oC = 0; oC < lC; oC++) {
            const lC = 3 * (oC * DC + AC),
              KC = 4 * (oC * DC + AC);
            aC[KC + 0] = CC[lC + 0], aC[KC + 1] = CC[lC + 1], aC[KC + 2] = CC[lC + 2], aC[KC + 3] = PC
          }
        return aC
      }

      function DC(CC) {
        return function(DC, lC, oC, aC, PC, KC, LC, vC) {
          let bC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            cC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const hC = CC ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            kC = CC ? 10 : 11,
            QC = new AC.c(this, kC);
          QC.baseWidth = lC, QC.baseHeight = oC, QC.baseDepth = aC, QC.width = lC, QC.height = oC, QC.depth = aC, QC.format = PC, QC.type = cC, QC.generateMipMaps = KC, QC.samplingMode = vC, CC ? QC.is3D = !0 : QC.is2DArray = !0, this._doNotHandleContextLost || (QC._bufferView = DC), CC ? this.updateRawTexture3D(QC, DC, PC, LC, bC, cC) : this.updateRawTexture2DArray(QC, DC, PC, LC, bC, cC), this._bindTextureDirectly(hC, QC, !0);
          const rC = this._getSamplingParameters(vC, KC);
          return this._gl.texParameteri(hC, this._gl.TEXTURE_MAG_FILTER, rC.mag), this._gl.texParameteri(hC, this._gl.TEXTURE_MIN_FILTER, rC.min), KC && this._gl.generateMipmap(hC), this._bindTextureDirectly(hC, null), this._internalTexturesCache.push(QC), QC
        }
      }

      function lC(CC) {
        return function(DC, lC, oC, aC) {
          let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const KC = CC ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            LC = this._getWebGLTextureType(AC),
            vC = this._getInternalFormat(oC),
            bC = this._getRGBABufferInternalSizedFormat(AC, oC);
          this._bindTextureDirectly(KC, DC, !0), this._unpackFlipY(void 0 === aC || !!aC), this._doNotHandleContextLost || (DC._bufferView = lC, DC.format = oC, DC.invertY = aC, DC._compression = PC), DC.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), PC && lC ? this._gl.compressedTexImage3D(KC, 0, this.getCaps().s3tc[PC], DC.width, DC.height, DC.depth, 0, lC) : this._gl.texImage3D(KC, 0, bC, DC.width, DC.height, DC.depth, 0, vC, LC, lC), DC.generateMipMaps && this._gl.generateMipmap(KC), this._bindTextureDirectly(KC, null), DC.isReady = !0
        }
      }
      vC || (vC = !0, aC.ThinEngine.prototype.updateRawTexture = function(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!CC) return;
        const KC = this._getRGBABufferInternalSizedFormat(PC, lC, AC),
          LC = this._getInternalFormat(lC),
          vC = this._getWebGLTextureType(PC);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, CC, !0), this._unpackFlipY(void 0 === oC || !!oC), this._doNotHandleContextLost || (CC._bufferView = DC, CC.format = lC, CC.type = PC, CC.invertY = oC, CC._compression = aC), CC.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), aC && DC ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[aC], CC.width, CC.height, 0, DC) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, KC, CC.width, CC.height, 0, LC, vC, DC), CC.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), CC.isReady = !0
      }, aC.ThinEngine.prototype.createRawTexture = function(CC, DC, lC, oC, aC, PC, KC) {
        let LC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          vC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          bC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const cC = new AC.c(this, 3);
        cC.baseWidth = DC, cC.baseHeight = lC, cC.width = DC, cC.height = lC, cC.format = oC, cC.generateMipMaps = aC, cC.samplingMode = KC, cC.invertY = PC, cC._compression = LC, cC.type = vC, cC._useSRGBBuffer = this._getUseSRGBBuffer(bC, !aC), this._doNotHandleContextLost || (cC._bufferView = CC), this.updateRawTexture(cC, CC, oC, PC, LC, vC, cC._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, cC, !0);
        const hC = this._getSamplingParameters(KC, aC);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, hC.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, hC.min), aC && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(cC), cC
      }, aC.ThinEngine.prototype.createRawCubeTexture = function(CC, DC, lC, oC, aC, PC, vC) {
        let bC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const cC = this._gl,
          hC = new AC.c(this, 8);
        hC.isCube = !0, hC.format = lC, hC.type = oC, this._doNotHandleContextLost || (hC._bufferViewArray = CC);
        const kC = this._getWebGLTextureType(oC);
        let QC = this._getInternalFormat(lC);
        QC === cC.RGB && (QC = cC.RGBA), kC !== cC.FLOAT || this._caps.textureFloatLinearFiltering ? kC !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? kC !== cC.FLOAT || this._caps.textureFloatRender ? kC !== cC.HALF_FLOAT || this._caps.colorBufferFloat || (aC = !1, KC.c.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (aC = !1, KC.c.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (aC = !1, vC = 1, KC.c.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (aC = !1, vC = 1, KC.c.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const rC = DC,
          yC = rC;
        hC.width = rC, hC.height = yC, hC.invertY = PC, hC._compression = bC;
        if (!this.needPOTTextures || (0, LC.j)(hC.width) && (0, LC.j)(hC.height) || (aC = !1), CC) this.updateRawCubeTexture(hC, CC, lC, oC, PC, bC);
        else {
          const CC = this._getRGBABufferInternalSizedFormat(oC),
            DC = 0;
          this._bindTextureDirectly(cC.TEXTURE_CUBE_MAP, hC, !0);
          for (let lC = 0; lC < 6; lC++) bC ? cC.compressedTexImage2D(cC.TEXTURE_CUBE_MAP_POSITIVE_X + lC, DC, this.getCaps().s3tc[bC], hC.width, hC.height, 0, void 0) : cC.texImage2D(cC.TEXTURE_CUBE_MAP_POSITIVE_X + lC, DC, CC, hC.width, hC.height, 0, QC, kC, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, hC, !0), CC && aC && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const iC = this._getSamplingParameters(vC, aC);
        return cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_MAG_FILTER, iC.mag), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_MIN_FILTER, iC.min), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_WRAP_S, cC.CLAMP_TO_EDGE), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_WRAP_T, cC.CLAMP_TO_EDGE), this._bindTextureDirectly(cC.TEXTURE_CUBE_MAP, null), hC.generateMipMaps = aC, hC.samplingMode = vC, hC.isReady = !0, hC
      }, aC.ThinEngine.prototype.updateRawCubeTexture = function(DC, lC, oC, aC, PC) {
        let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        DC._bufferViewArray = lC, DC.format = oC, DC.type = aC, DC.invertY = PC, DC._compression = AC;
        const vC = this._gl,
          bC = this._getWebGLTextureType(aC);
        let cC = this._getInternalFormat(oC);
        const hC = this._getRGBABufferInternalSizedFormat(aC);
        let kC = !1;
        cC === vC.RGB && (cC = vC.RGBA, kC = !0), this._bindTextureDirectly(vC.TEXTURE_CUBE_MAP, DC, !0), this._unpackFlipY(void 0 === PC || !!PC), DC.width % 4 !== 0 && vC.pixelStorei(vC.UNPACK_ALIGNMENT, 1);
        for (let LC = 0; LC < 6; LC++) {
          let oC = lC[LC];
          AC ? vC.compressedTexImage2D(vC.TEXTURE_CUBE_MAP_POSITIVE_X + LC, KC, this.getCaps().s3tc[AC], DC.width, DC.height, 0, oC) : (kC && (oC = CC(oC, DC.width, DC.height, aC)), vC.texImage2D(vC.TEXTURE_CUBE_MAP_POSITIVE_X + LC, KC, hC, DC.width, DC.height, 0, cC, bC, oC))
        }(!this.needPOTTextures || (0, LC.j)(DC.width) && (0, LC.j)(DC.height)) && DC.generateMipMaps && 0 === KC && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), DC.isReady = !0
      }, aC.ThinEngine.prototype.createRawCubeTextureFromUrl = function(DC, lC, oC, aC, PC, AC, KC, LC) {
        let vC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          bC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          cC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          hC = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const kC = this._gl,
          QC = this.createRawCubeTexture(null, oC, aC, PC, !AC, hC, cC, null);
        lC?.addPendingData(QC), QC.url = DC, QC.isReady = !1, this._internalTexturesCache.push(QC);
        const rC = (CC, DC) => {
            lC?.removePendingData(QC), bC && bC(CC ? CC.status + " " + CC.statusText : "Failed to parse texture data", DC)
          },
          yC = async DC => {
            if (!QC._hardwareTexture) return;
            const oC = KC(DC);
            if (!oC) return;
            const AC = oC instanceof Promise ? await oC : oC,
              bC = QC.width;
            if (LC) {
              const DC = this._getWebGLTextureType(PC);
              let lC = this._getInternalFormat(aC);
              const oC = this._getRGBABufferInternalSizedFormat(PC);
              let KC = !1;
              lC === kC.RGB && (lC = kC.RGBA, KC = !0), this._bindTextureDirectly(kC.TEXTURE_CUBE_MAP, QC, !0), this._unpackFlipY(!1);
              const vC = LC(AC);
              for (let aC = 0; aC < vC.length; aC++) {
                const AC = bC >> aC;
                for (let LC = 0; LC < 6; LC++) {
                  let bC = vC[aC][LC];
                  KC && (bC = CC(bC, AC, AC, PC)), kC.texImage2D(LC, aC, oC, AC, AC, 0, lC, DC, bC)
                }
              }
              this._bindTextureDirectly(kC.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(QC, AC, aC, PC, hC);
            QC.isReady = !0, lC?.removePendingData(QC), QC.onLoadedObservable.notifyObservers(QC), QC.onLoadedObservable.clear(), vC && vC()
          };
        return this._loadFile(DC, (CC => {
          yC(CC).catch((CC => {
            rC(void 0, CC)
          }))
        }), void 0, lC?.offlineProvider, !0, rC), QC
      }, aC.ThinEngine.prototype.createRawTexture2DArray = DC(!1), aC.ThinEngine.prototype.createRawTexture3D = DC(!0), aC.ThinEngine.prototype.updateRawTexture2DArray = lC(!1), aC.ThinEngine.prototype.updateRawTexture3D = lC(!0))
    }();
    var bC = lC(42401);
    let cC = !1;
    cC || (cC = !0, aC.ThinEngine.prototype._readTexturePixelsSync = function(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        AC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        LC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        vC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const cC = this._gl;
      if (!cC) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const CC = cC.createFramebuffer();
        if (!CC) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = CC
      }
      cC.bindFramebuffer(cC.FRAMEBUFFER, this._dummyFramebuffer), oC > -1 && (CC.is2DArray || CC.is3D) ? cC.framebufferTextureLayer(cC.FRAMEBUFFER, cC.COLOR_ATTACHMENT0, CC._hardwareTexture?.underlyingResource, aC, oC) : oC > -1 ? cC.framebufferTexture2D(cC.FRAMEBUFFER, cC.COLOR_ATTACHMENT0, cC.TEXTURE_CUBE_MAP_POSITIVE_X + oC, CC._hardwareTexture?.underlyingResource, aC) : cC.framebufferTexture2D(cC.FRAMEBUFFER, cC.COLOR_ATTACHMENT0, cC.TEXTURE_2D, CC._hardwareTexture?.underlyingResource, aC);
      let hC = void 0 !== CC.type ? this._getWebGLTextureType(CC.type) : cC.UNSIGNED_BYTE;
      return KC ? PC || (PC = (0, bC.p)(CC.type, 4 * DC * lC)) : hC === cC.UNSIGNED_BYTE ? (PC || (PC = new Uint8Array(4 * DC * lC)), hC = cC.UNSIGNED_BYTE) : (PC || (PC = new Float32Array(4 * DC * lC)), hC = cC.FLOAT), AC && this.flushFramebuffer(), cC.readPixels(LC, vC, DC, lC, cC.RGBA, hC, PC), cC.bindFramebuffer(cC.FRAMEBUFFER, this._currentFramebuffer), PC
    }, aC.ThinEngine.prototype._readTexturePixels = function(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        AC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        LC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        vC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC))
    }), (0, lC(42496).d)();
    let hC = !1;
    hC || (hC = !0, aC.ThinEngine.prototype._createDepthStencilCubeTexture = function(CC, DC) {
      const lC = new AC.c(this, 12);
      if (lC.isCube = !0, 1 === this.hr) return KC.c.Error("Depth cube texture is not supported by WebGL 1."), lC;
      const oC = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...DC
        },
        aC = this._gl;
      this._bindTextureDirectly(aC.TEXTURE_CUBE_MAP, lC, !0), this._setupDepthStencilTexture(lC, CC, oC.bilinearFiltering, oC.comparisonFunction);
      for (let PC = 0; PC < 6; PC++) oC.generateStencil ? aC.texImage2D(aC.TEXTURE_CUBE_MAP_POSITIVE_X + PC, 0, aC.DEPTH24_STENCIL8, CC, CC, 0, aC.DEPTH_STENCIL, aC.UNSIGNED_INT_24_8, null) : aC.texImage2D(aC.TEXTURE_CUBE_MAP_POSITIVE_X + PC, 0, aC.DEPTH_COMPONENT24, CC, CC, 0, aC.DEPTH_COMPONENT, aC.UNSIGNED_INT, null);
      return this._bindTextureDirectly(aC.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(lC), lC
    }, aC.ThinEngine.prototype._setCubeMapTextureParams = function(CC, DC, lC) {
      const oC = this._gl;
      oC.texParameteri(oC.TEXTURE_CUBE_MAP, oC.TEXTURE_MAG_FILTER, oC.LINEAR), oC.texParameteri(oC.TEXTURE_CUBE_MAP, oC.TEXTURE_MIN_FILTER, DC ? oC.LINEAR_MIPMAP_LINEAR : oC.LINEAR), oC.texParameteri(oC.TEXTURE_CUBE_MAP, oC.TEXTURE_WRAP_S, oC.CLAMP_TO_EDGE), oC.texParameteri(oC.TEXTURE_CUBE_MAP, oC.TEXTURE_WRAP_T, oC.CLAMP_TO_EDGE), CC.samplingMode = DC ? 3 : 2, DC && this.getCaps().textureMaxLevel && void 0 !== lC && lC > 0 && (oC.texParameteri(oC.TEXTURE_CUBE_MAP, oC.TEXTURE_MAX_LEVEL, lC), CC._maxLodLevel = lC), this._bindTextureDirectly(oC.TEXTURE_CUBE_MAP, null)
    }, aC.ThinEngine.prototype.createCubeTexture = function(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        AC = arguments.length > 6 ? arguments[6] : void 0,
        vC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        bC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        cC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        hC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        kC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        QC = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        rC = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const yC = this._gl;
      return this.createCubeTextureBase(CC, DC, lC, !!oC, aC, PC, AC, vC, bC, cC, hC, kC, (CC => this._bindTextureDirectly(yC.TEXTURE_CUBE_MAP, CC, !0)), ((CC, DC) => {
        const lC = this.needPOTTextures ? (0, LC.i)(DC[0].width, this._caps.maxCubemapTextureSize) : DC[0].width,
          PC = lC,
          vC = [yC.TEXTURE_CUBE_MAP_POSITIVE_X, yC.TEXTURE_CUBE_MAP_POSITIVE_Y, yC.TEXTURE_CUBE_MAP_POSITIVE_Z, yC.TEXTURE_CUBE_MAP_NEGATIVE_X, yC.TEXTURE_CUBE_MAP_NEGATIVE_Y, yC.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(yC.TEXTURE_CUBE_MAP, CC, !0), this._unpackFlipY(!1);
        const bC = AC ? this._getInternalFormat(AC, CC._useSRGBBuffer) : CC._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : yC.RGBA;
        let cC = AC ? this._getInternalFormat(AC) : yC.RGBA;
        CC._useSRGBBuffer && 1 === this.hr && (cC = bC);
        for (let oC = 0; oC < vC.length; oC++)
          if (DC[oC].width !== lC || DC[oC].height !== PC) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void KC.c.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = lC, this._workingCanvas.height = PC, this._workingContext.drawImage(DC[oC], 0, 0, DC[oC].width, DC[oC].height, 0, 0, lC, PC), yC.texImage2D(vC[oC], 0, bC, cC, yC.UNSIGNED_BYTE, this._workingCanvas)
          } else yC.texImage2D(vC[oC], 0, bC, cC, yC.UNSIGNED_BYTE, DC[oC]);
        oC || yC.generateMipmap(yC.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(CC, !oC), CC.width = lC, CC.height = PC, CC.isReady = !0, AC && (CC.format = AC), CC.onLoadedObservable.notifyObservers(CC), CC.onLoadedObservable.clear(), aC && aC()
      }), !!QC, rC)
    }, aC.ThinEngine.prototype.generateMipMapsForCubemap = function(CC) {
      let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (CC.generateMipMaps) {
        const lC = this._gl;
        this._bindTextureDirectly(lC.TEXTURE_CUBE_MAP, CC, !0), lC.generateMipmap(lC.TEXTURE_CUBE_MAP), DC && this._bindTextureDirectly(lC.TEXTURE_CUBE_MAP, null)
      }
    });
    lC(42504);
    let kC = !1;
    kC || (kC = !0, aC.ThinEngine.prototype.setDepthStencilTexture = function(CC, DC, lC, oC) {
      void 0 !== CC && (DC && (this._boundUniforms[CC] = DC), lC && lC.depthStencilTexture ? this._setTexture(CC, lC, !1, !0, oC) : this._setTexture(CC, null, void 0, void 0, oC))
    });
    let QC = !1;
    QC || (QC = !0, aC.ThinEngine.prototype.createRenderTargetCubeTexture = function(CC, DC) {
      const lC = this._createHardwareRenderTargetWrapper(!1, !0, CC),
        oC = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...DC
        };
      oC.generateStencilBuffer = oC.generateDepthBuffer && oC.generateStencilBuffer, (1 !== oC.type || this._caps.textureFloatLinearFiltering) && (2 !== oC.type || this._caps.textureHalfFloatLinearFiltering) || (oC.samplingMode = 1);
      const aC = this._gl,
        PC = new AC.c(this, 5);
      this._bindTextureDirectly(aC.TEXTURE_CUBE_MAP, PC, !0);
      const LC = this._getSamplingParameters(oC.samplingMode, oC.generateMipMaps);
      1 !== oC.type || this._caps.textureFloat || (oC.type = 0, KC.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), aC.texParameteri(aC.TEXTURE_CUBE_MAP, aC.TEXTURE_MAG_FILTER, LC.mag), aC.texParameteri(aC.TEXTURE_CUBE_MAP, aC.TEXTURE_MIN_FILTER, LC.min), aC.texParameteri(aC.TEXTURE_CUBE_MAP, aC.TEXTURE_WRAP_S, aC.CLAMP_TO_EDGE), aC.texParameteri(aC.TEXTURE_CUBE_MAP, aC.TEXTURE_WRAP_T, aC.CLAMP_TO_EDGE);
      for (let AC = 0; AC < 6; AC++) aC.texImage2D(aC.TEXTURE_CUBE_MAP_POSITIVE_X + AC, 0, this._getRGBABufferInternalSizedFormat(oC.type, oC.format), CC, CC, 0, this._getInternalFormat(oC.format), this._getWebGLTextureType(oC.type), null);
      const vC = aC.createFramebuffer();
      return this._bindUnboundFramebuffer(vC), lC._depthStencilBuffer = this._setupFramebufferDepthAttachments(oC.generateStencilBuffer, oC.generateDepthBuffer, CC, CC), oC.generateMipMaps && aC.generateMipmap(aC.TEXTURE_CUBE_MAP), this._bindTextureDirectly(aC.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), lC._framebuffer = vC, lC._generateDepthBuffer = oC.generateDepthBuffer, lC._generateStencilBuffer = oC.generateStencilBuffer, PC.width = CC, PC.height = CC, PC.isReady = !0, PC.isCube = !0, PC.samples = 1, PC.generateMipMaps = oC.generateMipMaps, PC.samplingMode = oC.samplingMode, PC.type = oC.type, PC.format = oC.format, this._internalTexturesCache.push(PC), lC.setTextures(PC), lC
    });
    var rC = lC(42517),
      yC = lC(42521);
    let iC = !1;
    iC || (iC = !0, aC.ThinEngine.prototype.createPrefilteredCubeTexture = function(CC, DC, oC, aC) {
      let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        LC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        vC = arguments.length > 6 ? arguments[6] : void 0,
        bC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        cC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        hC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(CC, DC, null, !1, (async CC => {
        if (!CC) return void(PC && PC(null));
        const LC = CC.texture;
        if (cC ? CC.info.sphericalPolynomial && (LC._sphericalPolynomial = CC.info.sphericalPolynomial) : LC._sphericalPolynomial = LC._sphericalPolynomial ?? new rC.i, LC._source = 9, this.getCaps().textureLOD) return void(PC && PC(LC));
        const vC = this._gl,
          bC = CC.width;
        if (!bC) return;
        const {
          DDSTools: hC
        } = await lC.e(630).then((() => lC(54642))), kC = [];
        for (let lC = 0; lC < 3; lC++) {
          const PC = 1 - lC / 2,
            cC = aC,
            QC = Math.log2(bC) * oC + aC,
            rC = cC + (QC - cC) * PC,
            iC = Math.round(Math.min(Math.max(rC, 0), QC)),
            XC = new AC.c(this, 2);
          if (XC.type = LC.type, XC.format = LC.format, XC.width = Math.pow(2, Math.max(Math.log2(bC) - iC, 0)), XC.height = XC.width, XC.isCube = !0, XC._cachedWrapU = 0, XC._cachedWrapV = 0, this._bindTextureDirectly(vC.TEXTURE_CUBE_MAP, XC, !0), XC.samplingMode = 2, vC.texParameteri(vC.TEXTURE_CUBE_MAP, vC.TEXTURE_MAG_FILTER, vC.LINEAR), vC.texParameteri(vC.TEXTURE_CUBE_MAP, vC.TEXTURE_MIN_FILTER, vC.LINEAR), vC.texParameteri(vC.TEXTURE_CUBE_MAP, vC.TEXTURE_WRAP_S, vC.CLAMP_TO_EDGE), vC.texParameteri(vC.TEXTURE_CUBE_MAP, vC.TEXTURE_WRAP_T, vC.CLAMP_TO_EDGE), CC.isDDS) {
            const DC = CC.info,
              lC = CC.data;
            this._unpackFlipY(DC.isCompressed), hC.UploadDDSLevels(this, XC, lC, DC, !0, 6, iC)
          } else KC.c.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(vC.TEXTURE_CUBE_MAP, null);
          const RC = new yC.b(DC);
          RC._isCube = !0, RC._texture = XC, XC.isReady = !0, kC.push(RC)
        }
        LC._lodTextureHigh = kC[2], LC._lodTextureMid = kC[1], LC._lodTextureLow = kC[0], PC && PC(LC)
      }), LC, vC, bC, cC, oC, aC, null, void 0, !1, hC)
    });
    var XC = lC(42444);
    let RC = !1;
    RC || (RC = !0, aC.ThinEngine.prototype.createUniformBuffer = function(CC, DC) {
      const lC = this._gl.createBuffer();
      if (!lC) throw new Error("Unable to create uniform buffer");
      const oC = new XC.e(lC);
      return this.bindUniformBuffer(oC), CC instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, CC, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(CC), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), oC.references = 1, oC
    }, aC.ThinEngine.prototype.createDynamicUniformBuffer = function(CC, DC) {
      const lC = this._gl.createBuffer();
      if (!lC) throw new Error("Unable to create dynamic uniform buffer");
      const oC = new XC.e(lC);
      return this.bindUniformBuffer(oC), CC instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, CC, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(CC), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), oC.references = 1, oC
    }, aC.ThinEngine.prototype.updateUniformBuffer = function(CC, DC, lC, oC) {
      this.bindUniformBuffer(CC), void 0 === lC && (lC = 0), void 0 === oC ? DC instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, lC, DC) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, lC, new Float32Array(DC)) : DC instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, DC.subarray(lC, lC + oC)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(DC).subarray(lC, lC + oC)), this.bindUniformBuffer(null)
    }, aC.ThinEngine.prototype.bindUniformBuffer = function(CC) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, CC ? CC.underlyingResource : null)
    }, aC.ThinEngine.prototype.bindUniformBufferBase = function(CC, DC, lC) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, DC, CC ? CC.underlyingResource : null)
    }, aC.ThinEngine.prototype.bindUniformBlock = function(CC, DC, lC) {
      const oC = CC.program,
        aC = this._gl.getUniformBlockIndex(oC, DC);
      4294967295 !== aC && this._gl.uniformBlockBinding(oC, aC, lC)
    });
    var EC = lC(42389),
      xC = lC(42421);
    let nC = !1;
    nC || (nC = !0, xC.c.prototype.displayLoadingUI = function() {
      if (!(0, EC.l)()) return;
      const CC = this.loadingScreen;
      CC && CC.displayLoadingUI()
    }, xC.c.prototype.hideLoadingUI = function() {
      if (!(0, EC.l)()) return;
      const CC = this._loadingScreen;
      CC && CC.hideLoadingUI()
    }, Object.defineProperty(xC.c.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = xC.c.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(CC) {
        this._loadingScreen = CC
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(xC.c.prototype, "loadingUIText", {
      set: function(CC) {
        this.loadingScreen.loadingUIText = CC
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(xC.c.prototype, "loadingUIBackgroundColor", {
      set: function(CC) {
        this.loadingScreen.loadingUIBackgroundColor = CC
      },
      enumerable: !0,
      configurable: !0
    })), (0, lC(42475).c)();
    let wC = !1;
    wC || (wC = !0, xC.c.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, xC.c.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, xC.c.prototype.setDepthFunction = function(CC) {
      this._depthCullingState.depthFunc = CC
    }, xC.c.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, xC.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, xC.c.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, xC.c.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, xC.c.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, xC.c.prototype.setDepthWrite = function(CC) {
      this._depthCullingState.depthMask = CC
    }, xC.c.prototype.setAlphaConstants = function(CC, DC, lC, oC) {
      this._alphaState.setAlphaBlendConstants(CC, DC, lC, oC)
    }, xC.c.prototype.getAlphaMode = function() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[CC]
    }, xC.c.prototype.getAlphaEquation = function() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[CC]
    });
    let uC = !1;
    uC || (uC = !0, xC.c.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, xC.c.prototype.setStencilBuffer = function(CC) {
      this._stencilState.stencilTest = CC
    }, xC.c.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, xC.c.prototype.setStencilMask = function(CC) {
      this._stencilState.stencilMask = CC
    }, xC.c.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, xC.c.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, xC.c.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, xC.c.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, xC.c.prototype.setStencilFunction = function(CC) {
      this._stencilState.stencilFunc = CC
    }, xC.c.prototype.setStencilBackFunction = function(CC) {
      this._stencilState.stencilBackFunc = CC
    }, xC.c.prototype.setStencilFunctionReference = function(CC) {
      this._stencilState.stencilFuncRef = CC
    }, xC.c.prototype.setStencilFunctionMask = function(CC) {
      this._stencilState.stencilFuncMask = CC
    }, xC.c.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, xC.c.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, xC.c.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, xC.c.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, xC.c.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, xC.c.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, xC.c.prototype.setStencilOperationFail = function(CC) {
      this._stencilState.stencilOpStencilFail = CC
    }, xC.c.prototype.setStencilBackOperationFail = function(CC) {
      this._stencilState.stencilBackOpStencilFail = CC
    }, xC.c.prototype.setStencilOperationDepthFail = function(CC) {
      this._stencilState.stencilOpDepthFail = CC
    }, xC.c.prototype.setStencilBackOperationDepthFail = function(CC) {
      this._stencilState.stencilBackOpDepthFail = CC
    }, xC.c.prototype.setStencilOperationPass = function(CC) {
      this._stencilState.stencilOpStencilDepthPass = CC
    }, xC.c.prototype.setStencilBackOperationPass = function(CC) {
      this._stencilState.stencilBackOpStencilDepthPass = CC
    }, xC.c.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, xC.c.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    lC(42568);
    let jC = !1;
    jC || (jC = !0, xC.c.prototype.createDepthStencilTexture = function(CC, DC, lC) {
      if (DC.isCube) {
        const lC = CC.width || CC;
        return this._createDepthStencilCubeTexture(lC, DC)
      }
      return this._createDepthStencilTexture(CC, DC, lC)
    });
    lC(42576), lC(42625);
    let SC = !1;
    SC || (SC = !0, aC.ThinEngine.prototype.enableScissor = function(CC, DC, lC, oC) {
      const aC = this._gl;
      aC.enable(aC.SCISSOR_TEST), aC.scissor(CC, DC, lC, oC)
    }, aC.ThinEngine.prototype.disableScissor = function() {
      const CC = this._gl;
      CC.disable(CC.SCISSOR_TEST)
    })
  },
  42357: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => xC
    });
    var oC = lC(42360),
      aC = lC(39165),
      PC = lC(42366),
      AC = lC(42430);
    class KC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new LC(CC)
      }
      sampleFrame() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AC.c.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const DC = CC - this._lastFrameTimeMs;
            this._rollingFrameTime.add(DC)
          }
          this._lastFrameTimeMs = CC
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
        const CC = this._rollingFrameTime.history(0);
        return 0 === CC ? 0 : 1e3 / CC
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
    class LC {
      constructor(CC) {
        this._samples = new Array(CC), this.reset()
      }
      add(CC) {
        let DC;
        if (this.isSaturated()) {
          const CC = this._samples[this._pos];
          DC = CC - this.average, this.average -= DC / (this._sampleCount - 1), this._m2 -= DC * (CC - this.average)
        } else this._sampleCount++;
        DC = CC - this.average, this.average += DC / this._sampleCount, this._m2 += DC * (CC - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = CC, this._pos++, this._pos %= this._samples.length
      }
      history(CC) {
        if (CC >= this._sampleCount || CC >= this._samples.length) return 0;
        const DC = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(DC - CC)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(CC) {
        const DC = this._samples.length;
        return (CC % DC + DC) % DC
      }
    }
    var vC = lC(42444),
      bC = lC(40814),
      cC = lC(42461),
      hC = lC(42421),
      kC = lC(42389);

    function QC(CC) {
      const DC = function(CC) {
        if (!(0, kC.f)() || !document.body) return null;
        const DC = document.createElement("span");
        DC.textContent = "Hg", DC.style.font = CC;
        const lC = document.createElement("div");
        lC.style.display = "inline-block", lC.style.width = "1px", lC.style.height = "0px", lC.style.verticalAlign = "bottom";
        const oC = document.createElement("div");
        let aC, PC;
        oC.style.whiteSpace = "nowrap", oC.appendChild(DC), oC.appendChild(lC), document.body.appendChild(oC);
        try {
          PC = lC.getBoundingClientRect().top - DC.getBoundingClientRect().top, lC.style.verticalAlign = "baseline", aC = lC.getBoundingClientRect().top - DC.getBoundingClientRect().top
        } finally {
          document.body.removeChild(oC)
        }
        const AC = {
          ascent: aC,
          height: PC,
          descent: PC - aC
        };
        return rC(AC) ? AC : null
      }(CC);
      if (DC) return DC;
      const lC = function(CC) {
        let DC = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? DC = new OffscreenCanvas(64, 64) : (0, kC.f)() && "function" === typeof document.createElement && (DC = document.createElement("canvas"), DC.width = 64, DC.height = 64);
          const lC = DC?.getContext("2d");
          if (!lC) return null;
          lC.font = CC;
          const oC = lC.measureText("Hg"),
            aC = Number(oC.actualBoundingBoxAscent ?? oC.fontBoundingBoxAscent),
            PC = Number(oC.actualBoundingBoxDescent ?? oC.fontBoundingBoxDescent),
            AC = {
              ascent: aC,
              height: aC + PC,
              descent: PC
            };
          return rC(AC) ? AC : null
        } catch {
          return null
        } finally {
          const CC = DC;
          "function" === typeof CC?.dispose && CC.dispose()
        }
      }(CC);
      return lC || function(CC) {
        const DC = Math.max(1, function(CC) {
            const DC = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(CC || ""));
            return DC ? Number(DC[1]) : 16
          }(CC)),
          lC = .8 * DC,
          oC = .2 * DC;
        return {
          ascent: lC,
          height: lC + oC,
          descent: oC
        }
      }(CC)
    }

    function rC(CC) {
      return Number.isFinite(CC.ascent) && Number.isFinite(CC.height) && Number.isFinite(CC.descent) && CC.height > 0
    }

    function yC(CC) {
      if (CC.requestPointerLock) {
        const DC = CC.requestPointerLock();
        DC instanceof Promise ? DC.then((() => {
          CC.focus()
        })).catch((() => {})) : CC.focus()
      }
    }
    var iC = lC(42472),
      XC = lC(42417),
      RC = lC(42475),
      EC = lC(42484);
    class xC extends PC.ThinEngine {
      static get NpmPackage() {
        return hC.c.NpmPackage
      }
      static get Version() {
        return hC.c.Version
      }
      static get Instances() {
        return aC.b.Instances
      }
      static get LastCreatedEngine() {
        return aC.b.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return aC.b.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(CC) {
        return hC.c.DefaultLoadingScreenFactory(CC)
      }
      get _supportsHardwareTextureRescaling() {
        return !!xC._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, RC.c)(), (0, EC.b)(), super(CC, DC, lC, oC), this._performanceMonitor = new KC, this._drawCalls = new iC.d, CC && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(CC) {
        super._sharedInit(CC),
          function(CC, DC, lC) {
            CC._onCanvasFocus = () => {
              CC.onCanvasFocusObservable.notifyObservers(CC)
            }, CC._onCanvasBlur = () => {
              CC.onCanvasBlurObservable.notifyObservers(CC)
            }, CC._onCanvasContextMenu = DC => {
              CC.disableContextMenu && DC.preventDefault()
            }, DC.addEventListener("focus", CC._onCanvasFocus), DC.addEventListener("blur", CC._onCanvasBlur), DC.addEventListener("contextmenu", CC._onCanvasContextMenu), CC._onBlur = () => {
              CC.disablePerformanceMonitorInBackground && CC.performanceMonitor.disable(), CC._windowIsBackground = !0
            }, CC._onFocus = () => {
              CC.disablePerformanceMonitorInBackground && CC.performanceMonitor.enable(), CC._windowIsBackground = !1
            }, CC._onCanvasPointerOut = lC => {
              document.elementFromPoint(lC.clientX, lC.clientY) !== DC && CC.onCanvasPointerOutObservable.notifyObservers(lC)
            };
            const oC = CC.getHostWindow();
            oC && "function" === typeof oC.addEventListener && (oC.addEventListener("blur", CC._onBlur), oC.addEventListener("focus", CC._onFocus)), DC.addEventListener("pointerout", CC._onCanvasPointerOut), lC.doNotHandleTouchAction || function(CC) {
              CC && CC.setAttribute && (CC.setAttribute("touch-action", "none"), CC.style.touchAction = "none", CC.style.webkitTapHighlightColor = "transparent")
            }(DC), !hC.c.audioEngine && lC.audioEngine && hC.c.AudioEngineFactory && (hC.c.audioEngine = hC.c.AudioEngineFactory(CC.getRenderingCanvas(), CC.getAudioContext(), CC.getAudioDestination())), (0, kC.f)() && (CC._onFullscreenChange = () => {
              CC.isFullscreen = !!document.fullscreenElement, CC.isFullscreen && CC._pointerLockRequested && DC && yC(DC)
            }, document.addEventListener("fullscreenchange", CC._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", CC._onFullscreenChange, !1), CC._onPointerLockChange = () => {
              CC.isPointerLock = document.pointerLockElement === DC
            }, document.addEventListener("pointerlockchange", CC._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", CC._onPointerLockChange, !1)), CC.enableOfflineSupport = void 0 !== hC.c.OfflineProviderFactory, CC._deterministicLockstep = !!lC.deterministicLockstep, CC._lockstepMaxSteps = lC.lockstepMaxSteps || 0, CC._timeStep = lC.timeStep || 1 / 60
          }(this, CC, this._creationOptions)
      }
      resizeImageBitmap(CC, DC, lC) {
        return function(CC, DC, lC, oC) {
          const aC = CC.createCanvas(lC, oC).getContext("2d");
          if (!aC) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return aC.drawImage(DC, 0, 0), aC.getImageData(0, 0, lC, oC).data
        }(this, CC, DC, lC)
      }
      async _createImageBitmapFromSource(CC, DC) {
        return await async function(CC, DC, lC) {
          return await new Promise(((oC, aC) => {
            const PC = new Image;
            PC.onload = () => {
              PC.decode().then((() => {
                CC.createImageBitmap(PC, lC).then((CC => {
                  oC(CC)
                }))
              }))
            }, PC.onerror = () => {
              aC(`Error loading image ${PC.src}`)
            }, PC.src = DC
          }))
        }(this, CC, DC)
      }
      switchFullscreen(CC) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(CC)
      }
      enterFullscreen(CC) {
        this.isFullscreen || (this._pointerLockRequested = CC, this._renderingCanvas && function(CC) {
          const DC = CC.requestFullscreen || CC.webkitRequestFullscreen;
          DC && DC.call(CC)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const CC = document;
          document.exitFullscreen ? document.exitFullscreen() : CC.webkitCancelFullScreen && CC.webkitCancelFullScreen()
        }()
      }
      setDitheringState(CC) {
        CC ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(CC) {
        CC ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(CC, DC, lC, oC) {
        const aC = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(CC, DC, lC, oC), aC
      }
      scissorClear(CC, DC, lC, oC, aC) {
        this.enableScissor(CC, DC, lC, oC), this.clear(aC, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(CC) {
        const DC = this._gl.getAttachedShaders(CC);
        return DC ? this._gl.getShaderSource(DC[0]) : null
      }
      getFragmentShaderSource(CC) {
        const DC = this._gl.getAttachedShaders(CC);
        return DC ? this._gl.getShaderSource(DC[1]) : null
      }
      set framebufferDimensionsObject(CC) {
        this._framebufferDimensionsObject = CC, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const CC of this.scenes) CC.resetCachedMaterial(), CC._rebuildGeometries();
        for (const CC of this._virtualScenes) CC.resetCachedMaterial(), CC._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(CC) {
        return QC(CC)
      }
      enterPointerlock() {
        this._renderingCanvas && yC(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      uZ() {
        this._measureFps(), super.uZ()
      }
      _deletePipelineContext(CC) {
        const DC = CC;
        DC && DC.program && DC.transformFeedback && (this.deleteTransformFeedback(DC.transformFeedback), DC.transformFeedback = null), super._deletePipelineContext(CC)
      }
      createShaderProgram(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        aC = aC || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const AC = super.createShaderProgram(CC, DC, lC, oC, aC, PC);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), AC
      }
      _createShaderProgram(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const PC = oC.createProgram();
        if (CC.program = PC, !PC) throw new Error("Unable to create program");
        if (oC.attachShader(PC, DC), oC.attachShader(PC, lC), this.hr > 1 && aC) {
          const DC = this.createTransformFeedback();
          this.bindTransformFeedback(DC), this.setTranformFeedbackVaryings(PC, aC), CC.transformFeedback = DC
        }
        return oC.linkProgram(PC), this.hr > 1 && aC && this.bindTransformFeedback(null), CC.context = oC, CC.vertexShader = DC, CC.fragmentShader = lC, CC.isParallelCompiled || this._finalizePipelineContext(CC), PC
      }
      _releaseTexture(CC) {
        super._releaseTexture(CC)
      }
      _releaseRenderTargetWrapper(CC) {
        super._releaseRenderTargetWrapper(CC);
        for (const DC of this.scenes) {
          for (const lC of DC.postProcesses) lC._outputTexture === CC && (lC._outputTexture = null);
          for (const lC of DC.cameras)
            for (const DC of lC._postProcesses) DC && DC._outputTexture === CC && (DC._outputTexture = null)
        }
      }
      _rescaleTexture(CC, DC, lC, oC, aC) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const PC = this.createRenderTargetTexture({
          width: DC.width,
          height: DC.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && xC._RescalePostProcessFactory && (this._rescalePostProcess = xC._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const AC = () => {
              this._rescalePostProcess.onApply = function(DC) {
                DC._bindTexture("textureSampler", CC)
              };
              let AC = lC;
              AC || (AC = this.scenes[this.scenes.length - 1]), AC.postProcessManager.directRender([this._rescalePostProcess], PC, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, DC, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, oC, 0, 0, DC.width, DC.height, 0), this.unBindFramebuffer(PC), PC.dispose(), aC && aC()
            },
            KC = this._rescalePostProcess.getEffect();
          KC ? KC.executeWhenCompiled(AC) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((CC => {
            CC.executeWhenCompiled(AC)
          }))
        }
      }
      wrapWebGLTexture(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const AC = new cC.c(CC, this._gl),
          KC = new oC.c(this, 15, !0);
        return KC._hardwareTexture = AC, KC.baseWidth = aC, KC.baseHeight = PC, KC.width = aC, KC.height = PC, KC.isReady = !0, KC.useMipMaps = DC, this.updateTextureSamplingMode(lC, KC), KC
      }
      updateWrappedWebGLTexture(CC, DC) {
        if (15 !== CC.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const oC of this._renderTargetWrapperCache)
          if (oC.textures?.includes(CC)) {
            if (oC.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (oC._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } CC._hardwareTexture = new cC.c(DC, this._gl), CC.isReady = !0, CC._cachedCoordinatesMode = null, CC._cachedWrapU = null, CC._cachedWrapV = null, CC._cachedWrapR = null, CC._cachedAnisotropicFilteringLevel = null;
        for (const oC in this._boundTexturesCache) this._boundTexturesCache[oC] === CC && (this._boundTexturesCache[oC] = null);
        this.updateTextureSamplingMode(CC.samplingMode, CC);
        const lC = this._gl;
        for (const oC of this._renderTargetWrapperCache) {
          if (oC.texture !== CC) continue;
          const aC = oC,
            PC = oC.samples,
            AC = PC > 1;
          aC._framebuffer && lC.deleteFramebuffer(aC._framebuffer), !AC && aC._depthStencilBuffer && (lC.deleteRenderbuffer(aC._depthStencilBuffer), aC._depthStencilBuffer = null);
          const KC = this._currentFramebuffer,
            LC = lC.createFramebuffer();
          this._bindUnboundFramebuffer(LC), lC.framebufferTexture2D(lC.FRAMEBUFFER, lC.COLOR_ATTACHMENT0, lC.TEXTURE_2D, DC, 0), AC || (aC._depthStencilBuffer = this._setupFramebufferDepthAttachments(oC._generateStencilBuffer, oC._generateDepthBuffer, oC.width, oC.height)), this._bindUnboundFramebuffer(KC), aC._framebuffer = LC, AC && (oC._samples = 1, this.updateRenderTargetTextureSampleCount(aC, PC))
        }
      }
      _uploadImageToTexture(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aC = this._gl,
          PC = this._getWebGLTextureType(CC.type),
          AC = this._getInternalFormat(CC.format),
          KC = this._getRGBABufferInternalSizedFormat(CC.type, AC),
          LC = CC.isCube ? aC.TEXTURE_CUBE_MAP : aC.TEXTURE_2D;
        this._bindTextureDirectly(LC, CC, !0), this._unpackFlipY(CC.invertY);
        let vC = aC.TEXTURE_2D;
        CC.isCube && (vC = aC.TEXTURE_CUBE_MAP_POSITIVE_X + lC), aC.texImage2D(vC, oC, KC, AC, PC, DC), this._bindTextureDirectly(LC, null, !0)
      }
      updateTextureComparisonFunction(CC, DC) {
        if (1 === this.hr) return void bC.c.Error("WebGL 1 does not support texture comparison.");
        const lC = this._gl;
        CC.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, CC, !0), 0 === DC ? (lC.texParameteri(lC.TEXTURE_CUBE_MAP, lC.TEXTURE_COMPARE_FUNC, 515), lC.texParameteri(lC.TEXTURE_CUBE_MAP, lC.TEXTURE_COMPARE_MODE, lC.NONE)) : (lC.texParameteri(lC.TEXTURE_CUBE_MAP, lC.TEXTURE_COMPARE_FUNC, DC), lC.texParameteri(lC.TEXTURE_CUBE_MAP, lC.TEXTURE_COMPARE_MODE, lC.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, CC, !0), 0 === DC ? (lC.texParameteri(lC.TEXTURE_2D, lC.TEXTURE_COMPARE_FUNC, 515), lC.texParameteri(lC.TEXTURE_2D, lC.TEXTURE_COMPARE_MODE, lC.NONE)) : (lC.texParameteri(lC.TEXTURE_2D, lC.TEXTURE_COMPARE_FUNC, DC), lC.texParameteri(lC.TEXTURE_2D, lC.TEXTURE_COMPARE_MODE, lC.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), CC._comparisonFunction = DC
      }
      createInstancesBuffer(CC) {
        const DC = this._gl.createBuffer();
        if (!DC) throw new Error("Unable to create instance buffer");
        const lC = new vC.e(DC);
        return lC.mc = CC, this.bindArrayBuffer(lC), this._gl.bufferData(this._gl.ARRAY_BUFFER, CC, this._gl.DYNAMIC_DRAW), lC.references = 1, lC
      }
      deleteInstancesBuffer(CC) {
        this._gl.deleteBuffer(CC)
      }
      async _clientWaitAsync(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const oC = this._gl;
        return await new Promise(((aC, PC) => {
          (0, XC.h)((() => {
            const lC = oC.clientWaitSync(CC, DC, 0);
            if (lC == oC.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return lC != oC.TIMEOUT_EXPIRED
          }), aC, PC, lC)
        }))
      }
      _readPixelsAsync(CC, DC, lC, oC, aC, PC, AC) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const KC = this._gl,
          LC = KC.createBuffer();
        KC.bindBuffer(KC.PIXEL_PACK_BUFFER, LC), KC.bufferData(KC.PIXEL_PACK_BUFFER, AC.byteLength, KC.STREAM_READ), KC.readPixels(CC, DC, lC, oC, aC, PC, 0), KC.bindBuffer(KC.PIXEL_PACK_BUFFER, null);
        const vC = KC.fenceSync(KC.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return vC ? (KC.flush(), this._clientWaitAsync(vC, 0, 10).then((() => (KC.deleteSync(vC), KC.bindBuffer(KC.PIXEL_PACK_BUFFER, LC), KC.getBufferSubData(KC.PIXEL_PACK_BUFFER, 0, AC), KC.bindBuffer(KC.PIXEL_PACK_BUFFER, null), KC.deleteBuffer(LC), AC)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(CC, DC) {
            1 === aC.b.Instances.length && hC.c.audioEngine && (hC.c.audioEngine.dispose(), hC.c.audioEngine = null);
            const lC = CC.getHostWindow();
            lC && "function" === typeof lC.removeEventListener && (lC.removeEventListener("blur", CC._onBlur), lC.removeEventListener("focus", CC._onFocus)), DC && (DC.removeEventListener("focus", CC._onCanvasFocus), DC.removeEventListener("blur", CC._onCanvasBlur), DC.removeEventListener("pointerout", CC._onCanvasPointerOut), DC.removeEventListener("contextmenu", CC._onCanvasContextMenu)), (0, kC.f)() && (document.removeEventListener("fullscreenchange", CC._onFullscreenChange), document.removeEventListener("mozfullscreenchange", CC._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", CC._onFullscreenChange), document.removeEventListener("msfullscreenchange", CC._onFullscreenChange), document.removeEventListener("pointerlockchange", CC._onPointerLockChange), document.removeEventListener("mspointerlockchange", CC._onPointerLockChange), document.removeEventListener("mozpointerlockchange", CC._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", CC._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    xC.ALPHA_DISABLE = 0, xC.ALPHA_ADD = 1, xC.ALPHA_COMBINE = 2, xC.ALPHA_SUBTRACT = 3, xC.ALPHA_MULTIPLY = 4, xC.ALPHA_MAXIMIZED = 5, xC.ALPHA_ONEONE = 6, xC.ALPHA_PREMULTIPLIED = 7, xC.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, xC.ALPHA_INTERPOLATE = 9, xC.ALPHA_SCREENMODE = 10, xC.DELAYLOADSTATE_NONE = 0, xC.DELAYLOADSTATE_LOADED = 1, xC.DELAYLOADSTATE_LOADING = 2, xC.DELAYLOADSTATE_NOTLOADED = 4, xC.NEVER = 512, xC.ALWAYS = 519, xC.LESS = 513, xC.EQUAL = 514, xC.LEQUAL = 515, xC.GREATER = 516, xC.GEQUAL = 518, xC.NOTEQUAL = 517, xC.KEEP = 7680, xC.REPLACE = 7681, xC.INCR = 7682, xC.DECR = 7683, xC.INVERT = 5386, xC.INCR_WRAP = 34055, xC.DECR_WRAP = 34056, xC.TEXTURE_CLAMP_ADDRESSMODE = 0, xC.TEXTURE_WRAP_ADDRESSMODE = 1, xC.TEXTURE_MIRROR_ADDRESSMODE = 2, xC.TEXTUREFORMAT_ALPHA = 0, xC.TEXTUREFORMAT_LUMINANCE = 1, xC.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, xC.TEXTUREFORMAT_RGB = 4, xC.TEXTUREFORMAT_RGBA = 5, xC.TEXTUREFORMAT_RED = 6, xC.TEXTUREFORMAT_R = 6, xC.TEXTUREFORMAT_R16_UNORM = 33322, xC.TEXTUREFORMAT_RG16_UNORM = 33324, xC.TEXTUREFORMAT_RGB16_UNORM = 32852, xC.TEXTUREFORMAT_RGBA16_UNORM = 32859, xC.TEXTUREFORMAT_R16_SNORM = 36760, xC.TEXTUREFORMAT_RG16_SNORM = 36761, xC.TEXTUREFORMAT_RGB16_SNORM = 36762, xC.TEXTUREFORMAT_RGBA16_SNORM = 36763, xC.TEXTUREFORMAT_RG = 7, xC.TEXTUREFORMAT_RED_INTEGER = 8, xC.TEXTUREFORMAT_R_INTEGER = 8, xC.TEXTUREFORMAT_RG_INTEGER = 9, xC.TEXTUREFORMAT_RGB_INTEGER = 10, xC.TEXTUREFORMAT_RGBA_INTEGER = 11, xC.TEXTURETYPE_UNSIGNED_BYTE = 0, xC.TEXTURETYPE_UNSIGNED_INT = 0, xC.TEXTURETYPE_FLOAT = 1, xC.TEXTURETYPE_HALF_FLOAT = 2, xC.TEXTURETYPE_BYTE = 3, xC.TEXTURETYPE_SHORT = 4, xC.TEXTURETYPE_UNSIGNED_SHORT = 5, xC.TEXTURETYPE_INT = 6, xC.TEXTURETYPE_UNSIGNED_INTEGER = 7, xC.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, xC.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, xC.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, xC.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, xC.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, xC.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, xC.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, xC.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, xC.TEXTURE_NEAREST_SAMPLINGMODE = 1, xC.TEXTURE_BILINEAR_SAMPLINGMODE = 2, xC.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, xC.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, xC.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, xC.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, xC.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, xC.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, xC.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, xC.TEXTURE_NEAREST_LINEAR = 7, xC.TEXTURE_NEAREST_NEAREST = 1, xC.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, xC.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, xC.TEXTURE_LINEAR_LINEAR = 2, xC.TEXTURE_LINEAR_NEAREST = 12, xC.TEXTURE_EXPLICIT_MODE = 0, xC.TEXTURE_SPHERICAL_MODE = 1, xC.TEXTURE_PLANAR_MODE = 2, xC.TEXTURE_CUBIC_MODE = 3, xC.TEXTURE_PROJECTION_MODE = 4, xC.TEXTURE_SKYBOX_MODE = 5, xC.TEXTURE_INVCUBIC_MODE = 6, xC.TEXTURE_EQUIRECTANGULAR_MODE = 7, xC.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, xC.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, xC.SCALEMODE_FLOOR = 1, xC.SCALEMODE_NEAREST = 2, xC.SCALEMODE_CEILING = 3
  },
  42513: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(42466);
    class aC {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(CC) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = CC, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, CC && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, oC.e)(CC.format))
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
      getBaseArrayLayer(CC) {
        if (!this._textures) return -1;
        const DC = this._textures[CC],
          lC = this._layerIndices?.[CC] ?? 0,
          oC = this._faceIndices?.[CC] ?? 0;
        return DC.isCube ? 6 * lC + oC : DC.is3D ? 0 : lC
      }
      get samples() {
        return this._samples
      }
      setSamples(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === CC && !lC) return CC;
        const oC = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, CC, DC) : this._engine.updateRenderTargetTextureSampleCount(this, CC);
        return this._samples = CC, oC
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(CC, DC, lC, oC, aC) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = CC, this._isCube = DC, this._size = lC, this._engine = oC, this._depthStencilTexture = null, this.label = aC
      }
      setTextures(CC) {
        Array.isArray(CC) ? this._textures = CC : this._textures = CC ? [CC] : null
      }
      setTexture(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[DC] !== CC && (this._textures[DC] && lC && this._textures[DC].dispose(), this._textures[DC] = CC)
      }
      setLayerAndFaceIndices(CC, DC) {
        this._layerIndices = CC, this._faceIndices = DC
      }
      setLayerAndFaceIndex() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== DC && DC >= 0 && (this._layerIndices[CC] = DC), void 0 !== lC && lC >= 0 && (this._faceIndices[CC] = lC)
      }
      createDepthStencilTexture() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          PC = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = lC, this._depthStencilTextureLabel = PC, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: DC,
          comparisonFunction: CC,
          generateStencil: lC,
          isCube: this._isCube,
          samples: oC,
          depthTextureFormat: aC,
          label: PC
        }, this), this._depthStencilTexture
      }
      _shareDepth(CC) {
        this.shareDepth(CC)
      }
      shareDepth(CC) {
        this._depthStencilTexture && (CC._depthStencilTexture && CC._depthStencilTexture.dispose(), CC._depthStencilTexture = this._depthStencilTexture, CC._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(CC) {
        this.texture && this.texture._swapAndDie(CC), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let CC = null;
        if (this._isMulti) {
          const DC = this.textures;
          if (DC && DC.length > 0) {
            let lC = !1,
              oC = DC.length,
              aC = -1;
            const PC = DC[DC.length - 1]._source;
            14 !== PC && 12 !== PC || (lC = !0, aC = DC[DC.length - 1].format, oC--);
            const AC = [],
              KC = [],
              LC = [],
              vC = [],
              bC = [],
              cC = [],
              hC = [],
              kC = {};
            for (let CC = 0; CC < oC; ++CC) {
              const lC = DC[CC];
              AC.push(lC.samplingMode), KC.push(lC.type), LC.push(lC.format);
              void 0 !== kC[lC.uniqueId] ? (vC.push(-1), hC.push(0)) : (kC[lC.uniqueId] = CC, lC.is2DArray ? (vC.push(35866), hC.push(lC.depth)) : lC.isCube ? (vC.push(34067), hC.push(0)) : lC.is3D ? (vC.push(32879), hC.push(lC.depth)) : (vC.push(3553), hC.push(0))), this._faceIndices && bC.push(this._faceIndices[CC] ?? 0), this._layerIndices && cC.push(this._layerIndices[CC] ?? 0)
            }
            const QC = {
                samplingModes: AC,
                generateMipMaps: DC[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: lC,
                depthTextureFormat: aC,
                types: KC,
                formats: LC,
                dLC: oC,
                targetTypes: vC,
                faceIndex: bC,
                layerIndex: cC,
                layerCounts: hC,
                label: this.label
              },
              rC = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            CC = this._engine.createMultipleRenderTarget(rC, QC);
            for (let yC = 0; yC < oC; ++yC) {
              if (-1 !== vC[yC]) continue;
              const lC = kC[DC[yC].uniqueId];
              CC.setTexture(CC.textures[lC], yC)
            }
          }
        } else {
          const DC = {};
          if (DC.generateDepthBuffer = this._generateDepthBuffer, DC.generateMipMaps = this.texture?.generateMipMaps ?? !1, DC.generateStencilBuffer = this._generateStencilBuffer, DC.samplingMode = this.texture?.samplingMode, DC.type = this.texture?.type, DC.format = this.texture?.format, DC.noColorAttachment = !this._textures, DC.label = this.label, this.isCube) CC = this._engine.createRenderTargetCubeTexture(this.width, DC);
          else {
            const lC = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            CC = this._engine.createRenderTargetTexture(lC, DC)
          }
          CC.texture && (CC.texture.isReady = !0)
        }
        return CC
      }
      _swapRenderTargetWrapper(CC) {
        if (this._textures && CC._textures)
          for (let DC = 0; DC < this._textures.length; ++DC) this._textures[DC]._swapAndDie(CC._textures[DC], !1), CC._textures[DC].isReady = !0;
        this._depthStencilTexture && CC._depthStencilTexture && (this._depthStencilTexture._swapAndDie(CC._depthStencilTexture), CC._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const CC = this._cloneRenderTargetWrapper();
        if (CC) {
          if (this._depthStencilTexture) {
            const DC = this._depthStencilTexture.samplingMode,
              lC = this._depthStencilTexture.format,
              oC = 2 === DC || 3 === DC || 11 === DC;
            CC.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, oC, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, lC, this._depthStencilTextureLabel)
          }
          this.samples > 1 && CC.setSamples(this.samples), CC._swapRenderTargetWrapper(this), CC.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let CC = 0; CC < this._textures.length; ++CC) this._textures[CC].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  42961: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      static get ForceFullSceneLoadingForIncremental() {
        return oC._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(CC) {
        oC._ForceFullSceneLoadingForIncremental = CC
      }
      static get ShowLoadingScreen() {
        return oC._ShowLoadingScreen
      }
      static set ShowLoadingScreen(CC) {
        oC._ShowLoadingScreen = CC
      }
      static get loggingLevel() {
        return oC._LoggingLevel
      }
      static set loggingLevel(CC) {
        oC._LoggingLevel = CC
      }
      static get CleanBoneMatrixWeights() {
        return oC._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(CC) {
        oC._CleanBoneMatrixWeights = CC
      }
    }
    oC._ForceFullSceneLoadingForIncremental = !1, oC._ShowLoadingScreen = !0, oC._CleanBoneMatrixWeights = !1, oC._LoggingLevel = 0
  },
  42633: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC
    });
    var oC = lC(40814);
    const aC = new Map;

    function PC(CC, DC) {
      (function(CC) {
        return aC.delete(CC)
      })(CC) && oC.c.Warn(`Extension with the name '${CC}' already exists`), aC.set(CC, DC)
    }

    function AC(CC, DC) {
      "image/ktx" !== DC && "image/ktx2" !== DC || (CC = ".ktx"), aC.has(CC) || (CC.endsWith(".ies") && PC(".ies", (async () => await lC.e(633).then((() => lC(54654))).then((CC => new CC._IESTextureLoader)))), CC.endsWith(".dds") && PC(".dds", (async () => await lC.e(631).then((() => lC(54657))).then((CC => new CC._DDSTextureLoader)))), CC.endsWith(".basis") && PC(".basis", (async () => await lC.e(634).then((() => lC(54663))).then((CC => new CC._BasisTextureLoader)))), CC.endsWith(".env") && PC(".env", (async () => await Promise.all([lC.e(635), lC.e(632)]).then((() => lC(54666))).then((CC => new CC._ENVTextureLoader)))), CC.endsWith(".hdr") && PC(".hdr", (async () => await lC.e(636).then((() => lC(54718))).then((CC => new CC._HDRTextureLoader)))), (CC.endsWith(".ktx") || CC.endsWith(".ktx2")) && (PC(".ktx", (async () => await lC.e(637).then((() => lC(54727))).then((CC => new CC._KTXTextureLoader)))), PC(".ktx2", (async () => await lC.e(637).then((() => lC(54727))).then((CC => new CC._KTXTextureLoader))))), CC.endsWith(".tga") && PC(".tga", (async () => await lC.e(638).then((() => lC(54734))).then((CC => new CC._TGATextureLoader)))), CC.endsWith(".exr") && PC(".exr", (async () => await lC.e(639).then((() => lC(54741))).then((CC => new CC._ExrTextureLoader)))));
      const oC = aC.get(CC);
      return oC ? Promise.resolve(oC(DC)) : null
    }
  },
  42979: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      d: () => vC
    });
    var oC = lC(42843),
      aC = lC(42562),
      PC = lC(39182);
    class AC extends oC.b {
      get jDC() {
        return this._subMaterials
      }
      set jDC(CC) {
        this._subMaterials = CC, this._hookArray(CC)
      }
      getChildren() {
        return this.jDC
      }
      constructor(CC, DC) {
        super(CC, DC, !0), this._waitingSubMaterialsUniqueIds = [], this.YV().addMultiMaterial(this), this.jDC = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(CC) {
        var DC = this;
        const lC = CC.push;
        CC.push = function() {
          for (var oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
          const AC = lC.apply(CC, aC);
          return DC._markAllSubMeshesAsTexturesDirty(), AC
        };
        const oC = CC.splice;
        CC.splice = (DC, lC) => {
          const aC = oC.call(CC, DC, lC ?? CC.length);
          return this._markAllSubMeshesAsTexturesDirty(), aC
        }
      }
      getSubMaterial(CC) {
        return CC < 0 || CC >= this.jDC.length ? this.YV().defaultMaterial : this.jDC[CC]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.jDC.map((CC => CC ? CC.getActiveTextures() : [])))
      }
      hasTexture(CC) {
        if (super.hasTexture(CC)) return !0;
        for (let DC = 0; DC < this.jDC.length; DC++)
          if (this.jDC[DC]?.hasTexture(CC)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(CC, DC, lC) {
        for (let oC = 0; oC < this.jDC.length; oC++) {
          const aC = this.jDC[oC];
          if (aC) {
            if (aC._storeEffectOnSubMeshes) {
              if (!aC.isReadyForSubMesh(CC, DC, lC)) return !1;
              continue
            }
            if (!aC.isReady(CC)) return !1
          }
        }
        return !0
      }
      clone(CC, DC) {
        const lC = new AC(CC, this.YV());
        for (let oC = 0; oC < this.jDC.length; oC++) {
          let aC;
          const PC = this.jDC[oC];
          aC = DC && PC ? PC.clone(CC + "-" + PC.name) : this.jDC[oC], lC.jDC.push(aC)
        }
        return lC
      }
      serialize() {
        const CC = {};
        CC.name = this.name, CC.id = this.id, CC.uniqueId = this.uniqueId, aC.d && (CC.tags = aC.d.GetTags(this)), CC.materialsUniqueIds = [], CC.materials = [];
        for (let DC = 0; DC < this.jDC.length; DC++) {
          const lC = this.jDC[DC];
          lC ? (CC.materialsUniqueIds.push(lC.uniqueId), CC.materials.push(lC.id)) : (CC.materialsUniqueIds.push(null), CC.materials.push(null))
        }
        return CC
      }
      dispose(CC, DC, lC) {
        const oC = this.YV();
        if (!oC) return;
        if (lC)
          for (let PC = 0; PC < this.jDC.length; PC++) {
            const lC = this.jDC[PC];
            lC && lC.dispose(CC, DC)
          }
        const aC = oC.multiMaterials.indexOf(this);
        aC >= 0 && oC.multiMaterials.splice(aC, 1), super.dispose(CC, DC)
      }
    }
    let KC = !1;

    function LC(CC, DC) {
      const lC = new AC(CC.name, DC);
      if (lC.id = CC.id, lC._loadedUniqueId = CC.uniqueId, aC.d && aC.d.AddTagsTo(lC, CC.tags), CC.materialsUniqueIds) lC._waitingSubMaterialsUniqueIds = CC.materialsUniqueIds;
      else
        for (const oC of CC.materials) lC.jDC.push(DC.getLastMaterialById(oC));
      return lC
    }

    function vC() {
      KC || (KC = !0, AC.ParseMultiMaterial = LC, (0, PC.f)("BABYLON.MultiMaterial", AC))
    }
  },
  42772: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC, aC, PC = lC(39144);
    ! function(CC) {
      CC[CC.LOCAL = 0] = "LOCAL", CC[CC.WORLD = 1] = "WORLD", CC[CC.BONE = 2] = "BONE"
    }(oC || (oC = {}));
    class AC {}
    AC.X = new PC.k(1, 0, 0), AC.Y = new PC.k(0, 1, 0), AC.Z = new PC.k(0, 0, 1),
      function(CC) {
        CC[CC.X = 0] = "X", CC[CC.Y = 1] = "Y", CC[CC.Z = 2] = "Z"
      }(aC || (aC = {}))
  },
  42517: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC,
      i: () => vC
    });
    var oC = lC(39144);
    const aC = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      PC = [() => 1, CC => CC.y, CC => CC.z, CC => CC.x, CC => CC.x * CC.y, CC => CC.y * CC.z, CC => 3 * CC.z * CC.z - 1, CC => CC.x * CC.z, CC => CC.x * CC.x - CC.y * CC.y],
      AC = (CC, DC) => aC[CC] * PC[CC](DC),
      KC = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class LC {
      constructor() {
        this.preScaled = !1, this.l00 = oC.k.Zero(), this.l1_1 = oC.k.Zero(), this.l10 = oC.k.Zero(), this.l11 = oC.k.Zero(), this.l2_2 = oC.k.Zero(), this.l2_1 = oC.k.Zero(), this.l20 = oC.k.Zero(), this.l21 = oC.k.Zero(), this.l22 = oC.k.Zero()
      }
      addLight(CC, DC, lC) {
        oC.g.tQ[0].set(DC.r, DC.g, DC.b);
        const aC = oC.g.tQ[0],
          PC = oC.g.tQ[1];
        aC.scaleToRef(lC, PC), PC.scaleToRef(AC(0, CC), oC.g.tQ[2]), this.l00.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(1, CC), oC.g.tQ[2]), this.l1_1.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(2, CC), oC.g.tQ[2]), this.l10.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(3, CC), oC.g.tQ[2]), this.l11.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(4, CC), oC.g.tQ[2]), this.l2_2.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(5, CC), oC.g.tQ[2]), this.l2_1.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(6, CC), oC.g.tQ[2]), this.l20.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(7, CC), oC.g.tQ[2]), this.l21.addInPlace(oC.g.tQ[2]), PC.scaleToRef(AC(8, CC), oC.g.tQ[2]), this.l22.addInPlace(oC.g.tQ[2])
      }
      scaleInPlace(CC) {
        this.l00.scaleInPlace(CC), this.l1_1.scaleInPlace(CC), this.l10.scaleInPlace(CC), this.l11.scaleInPlace(CC), this.l2_2.scaleInPlace(CC), this.l2_1.scaleInPlace(CC), this.l20.scaleInPlace(CC), this.l21.scaleInPlace(CC), this.l22.scaleInPlace(CC)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(KC[0]), this.l1_1.scaleInPlace(KC[1]), this.l10.scaleInPlace(KC[2]), this.l11.scaleInPlace(KC[3]), this.l2_2.scaleInPlace(KC[4]), this.l2_1.scaleInPlace(KC[5]), this.l20.scaleInPlace(KC[6]), this.l21.scaleInPlace(KC[7]), this.l22.scaleInPlace(KC[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(aC[0]), this.l1_1.scaleInPlace(aC[1]), this.l10.scaleInPlace(aC[2]), this.l11.scaleInPlace(aC[3]), this.l2_2.scaleInPlace(aC[4]), this.l2_1.scaleInPlace(aC[5]), this.l20.scaleInPlace(aC[6]), this.l21.scaleInPlace(aC[7]), this.l22.scaleInPlace(aC[8])
      }
      updateFromArray(CC) {
        return oC.k.FromArrayToRef(CC[0], 0, this.l00), oC.k.FromArrayToRef(CC[1], 0, this.l1_1), oC.k.FromArrayToRef(CC[2], 0, this.l10), oC.k.FromArrayToRef(CC[3], 0, this.l11), oC.k.FromArrayToRef(CC[4], 0, this.l2_2), oC.k.FromArrayToRef(CC[5], 0, this.l2_1), oC.k.FromArrayToRef(CC[6], 0, this.l20), oC.k.FromArrayToRef(CC[7], 0, this.l21), oC.k.FromArrayToRef(CC[8], 0, this.l22), this
      }
      updateFromFloatsArray(CC) {
        return oC.k.FromFloatsToRef(CC[0], CC[1], CC[2], this.l00), oC.k.FromFloatsToRef(CC[3], CC[4], CC[5], this.l1_1), oC.k.FromFloatsToRef(CC[6], CC[7], CC[8], this.l10), oC.k.FromFloatsToRef(CC[9], CC[10], CC[11], this.l11), oC.k.FromFloatsToRef(CC[12], CC[13], CC[14], this.l2_2), oC.k.FromFloatsToRef(CC[15], CC[16], CC[17], this.l2_1), oC.k.FromFloatsToRef(CC[18], CC[19], CC[20], this.l20), oC.k.FromFloatsToRef(CC[21], CC[22], CC[23], this.l21), oC.k.FromFloatsToRef(CC[24], CC[25], CC[26], this.l22), this
      }
      static FromArray(CC) {
        return (new LC).updateFromArray(CC)
      }
      static FromPolynomial(CC) {
        const DC = new LC;
        return DC.l00 = CC.xx.scale(.376127).add(CC.yy.scale(.376127)).add(CC.zz.scale(.376126)), DC.l1_1 = CC.y.scale(.977204), DC.l10 = CC.z.scale(.977204), DC.l11 = CC.x.scale(.977204), DC.l2_2 = CC.xy.scale(1.16538), DC.l2_1 = CC.yz.scale(1.16538), DC.l20 = CC.zz.scale(1.34567).subtract(CC.xx.scale(.672834)).subtract(CC.yy.scale(.672834)), DC.l21 = CC.zx.scale(1.16538), DC.l22 = CC.xx.scale(1.16538).subtract(CC.yy.scale(1.16538)), DC.l1_1.scaleInPlace(-1), DC.l11.scaleInPlace(-1), DC.l2_1.scaleInPlace(-1), DC.l21.scaleInPlace(-1), DC.scaleInPlace(Math.PI), DC
      }
    }
    class vC {
      constructor() {
        this.x = oC.k.Zero(), this.y = oC.k.Zero(), this.z = oC.k.Zero(), this.xx = oC.k.Zero(), this.yy = oC.k.Zero(), this.zz = oC.k.Zero(), this.xy = oC.k.Zero(), this.yz = oC.k.Zero(), this.zx = oC.k.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = LC.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(CC) {
        oC.g.tQ[0].ZDC(CC.r, CC.g, CC.b);
        const DC = oC.g.tQ[0];
        this.xx.addInPlace(DC), this.yy.addInPlace(DC), this.zz.addInPlace(DC)
      }
      scaleInPlace(CC) {
        this.x.scaleInPlace(CC), this.y.scaleInPlace(CC), this.z.scaleInPlace(CC), this.xx.scaleInPlace(CC), this.yy.scaleInPlace(CC), this.zz.scaleInPlace(CC), this.yz.scaleInPlace(CC), this.zx.scaleInPlace(CC), this.xy.scaleInPlace(CC)
      }
      updateFromHarmonics(CC) {
        return this._harmonics = CC, this.x.mF(CC.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.mF(CC.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.mF(CC.l10), this.z.scaleInPlace(1.02333), this.xx.mF(CC.l00), oC.g.tQ[0].mF(CC.l20).scaleInPlace(.247708), oC.g.tQ[1].mF(CC.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).fKC(oC.g.tQ[0]).addInPlace(oC.g.tQ[1]), this.yy.mF(CC.l00), this.yy.scaleInPlace(.886277).fKC(oC.g.tQ[0]).fKC(oC.g.tQ[1]), this.zz.mF(CC.l00), oC.g.tQ[0].mF(CC.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(oC.g.tQ[0]), this.yz.mF(CC.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.mF(CC.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.mF(CC.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(CC) {
        return (new vC).updateFromHarmonics(CC)
      }
      static FromArray(CC) {
        const DC = new vC;
        return oC.k.FromArrayToRef(CC[0], 0, DC.x), oC.k.FromArrayToRef(CC[1], 0, DC.y), oC.k.FromArrayToRef(CC[2], 0, DC.z), oC.k.FromArrayToRef(CC[3], 0, DC.xx), oC.k.FromArrayToRef(CC[4], 0, DC.yy), oC.k.FromArrayToRef(CC[5], 0, DC.zz), oC.k.FromArrayToRef(CC[6], 0, DC.yz), oC.k.FromArrayToRef(CC[7], 0, DC.zx), oC.k.FromArrayToRef(CC[8], 0, DC.xy), DC
      }
    }
  },
  42968: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => TC,
      e: () => MC
    });
    var oC = lC(42530),
      aC = lC(39174),
      PC = lC(39144),
      AC = lC(42704),
      KC = lC(42951),
      LC = lC(42975),
      vC = lC(42701),
      bC = lC(42854),
      cC = lC(42694);
    class hC {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new PC.k(0, 0, 0), this._diffPositionForCollisions = new PC.k(0, 0, 0), this._collisionResponse = !0
      }
    }
    var kC, QC, rC, yC = lC(42405),
      iC = lC(42619),
      XC = lC(42862),
      RC = lC(39268),
      EC = lC(39147),
      xC = lC(42772),
      nC = lC(40814),
      wC = lC(42534),
      uC = lC(42421),
      jC = lC(39182);

    function SC(CC, DC) {
      return CC - Math.floor(CC / DC) * DC
    }

    function BC(CC, DC, lC) {
      CC instanceof Float32Array ? PC.d.FromArrayToRef(CC, DC, lC) : lC.ZDC((0, iC.d)(CC[DC]), (0, iC.d)(CC[DC + 1]), (0, iC.d)(CC[DC + 2]), (0, iC.d)(CC[DC + 3]), (0, iC.d)(CC[DC + 4]), (0, iC.d)(CC[DC + 5]), (0, iC.d)(CC[DC + 6]), (0, iC.d)(CC[DC + 7]), (0, iC.d)(CC[DC + 8]), (0, iC.d)(CC[DC + 9]), (0, iC.d)(CC[DC + 10]), (0, iC.d)(CC[DC + 11]), (0, iC.d)(CC[DC + 12]), (0, iC.d)(CC[DC + 13]), (0, iC.d)(CC[DC + 14]), (0, iC.d)(CC[DC + 15]))
    }

    function sC(CC, DC, lC, oC, aC, KC, LC, vC, bC) {
      const cC = lC.texture,
        hC = cC?.getInternalTexture(),
        kC = hC?._bufferView;
      if (!(kC instanceof Float32Array) && !(kC instanceof Uint16Array)) return nC.c.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const QC = cC.getSize(),
        rC = function(CC, DC) {
          const lC = CC.y - CC.x + 1,
            oC = DC * CC.w / lC,
            aC = oC < 1 ? 0 : 1,
            PC = lC - aC;
          let AC = SC(oC - Math.floor(oC), 1) * PC;
          return AC = SC(AC + CC.z, PC), Math.floor(AC) + CC.x + aC
        }(oC, lC.time);
      if (!isFinite(rC) || rC < 0 || rC >= QC.height) return nC.c.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const yC = PC.g.tQ[0],
        iC = PC.g.Matrix[0],
        XC = PC.g.Matrix[1],
        RC = rC * QC.width * 4,
        EC = DC === AC.l.NormalKind ? PC.k.TransformNormalFromFloatsToRef : PC.k.TransformCoordinatesFromFloatsToRef;
      for (let PC = 0, AC = 0; PC < CC.length; PC += 3, AC += 4) {
        let DC, lC;
        for (iC.reset(), DC = 0; DC < 4 && DC < bC; DC++) lC = KC[AC + DC], lC > 0 && (BC(kC, RC + 16 * Math.floor(aC[AC + DC]), XC), XC.scaleAndAddToRef(lC, iC));
        if (LC && vC)
          for (DC = 0; DC < 4 && DC + 4 < bC; DC++) lC = vC[AC + DC], lC > 0 && (BC(kC, RC + 16 * Math.floor(LC[AC + DC]), XC), XC.scaleAndAddToRef(lC, iC));
        EC(CC[PC], CC[PC + 1], CC[PC + 2], iC, yC), yC.toArray(CC, PC)
      }
      return !0
    }
    class ZC {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = PC.k.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class UC {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new ZC, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new hC, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let TC = (() => {
        var CC;
        let DC, hC = LC.g,
          kC = [];
        return CC = class extends hC {
          static get BILLBOARDMODE_NONE() {
            return LC.g.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return LC.g.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return LC.g.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return LC.g.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return LC.g.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return LC.g.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(CC) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = CC
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(CC) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = CC
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(CC) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = CC
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(CC) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = CC
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(CC) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = CC
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(CC) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== CC && (this._internalAbstractMeshDataInfo._morphTargetManager = CC, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(CC) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== CC && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = CC, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(CC) {
            return !!super._updateNonUniformScalingState(CC) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(CC) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = CC
          }
          set Mh(CC) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(CC)
          }
          set onCollisionPositionChange(CC) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(CC)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(CC) {
            if (this._internalAbstractMeshDataInfo._visibility === CC) return;
            const DC = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = CC, (1 === DC && 1 !== CC || 1 !== DC && 1 === CC) && this._markSubMeshesAsDirty((CC => {
              CC.markAsMiscDirty(), CC.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(CC) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = CC
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(CC) {
            this._internalAbstractMeshDataInfo._renderingGroupId = CC
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(CC) {
            if (!Number.isInteger(CC) || CC < 0 || CC > 255 || 0 !== CC && 0 === (63 & CC)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = CC
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(CC) {
            this._setMaterial(CC)
          }
          _setMaterial(CC) {
            this._internalAbstractMeshDataInfo._material !== CC && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = CC, CC && CC.meshMap && (CC.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.PU && (this.resetDrawCache(void 0, null == CC), this._unBindEffect()))
          }
          getMaterialForRenderPass(CC) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[CC]
          }
          setMaterialForRenderPass(CC, DC) {
            this.resetDrawCache(CC), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const lC = this._internalAbstractMeshDataInfo._materialForRenderPass[CC];
            lC?.meshMap?.[this.uniqueId] && (lC.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[CC] = DC, DC && DC.meshMap && (DC.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(CC) {
            this._internalAbstractMeshDataInfo._receiveShadows !== CC && (this._internalAbstractMeshDataInfo._receiveShadows = CC, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(CC) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== CC && (this._internalAbstractMeshDataInfo._hasVertexAlpha = CC, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(CC) {
            this._internalAbstractMeshDataInfo._useVertexColors !== CC && (this._internalAbstractMeshDataInfo._useVertexColors = CC, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(CC) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== CC && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = CC, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(CC) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== CC && (this._internalAbstractMeshDataInfo._numBoneInfluencers = CC, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(CC) {
            this._internalAbstractMeshDataInfo._applyFog !== CC && (this._internalAbstractMeshDataInfo._applyFog = CC, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(CC) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = CC
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(CC) {
            CC !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = CC, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(CC) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(CC) ? -1 : CC
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(CC) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = CC
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(CC) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(CC) ? -1 : CC
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(CC) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = CC
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(CC) {
            const DC = this._internalAbstractMeshDataInfo._skeleton;
            DC && DC.needInitialSkinMatrix && DC._unregisterMeshWithPoseMatrix(this), CC && CC.needInitialSkinMatrix && CC._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = CC, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(DC) {
            var lC;
            let oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(DC, oC, !1), lC = this, this._internalAbstractMeshDataInfo = new UC, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = CC.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new aC.c, this.onCollisionPositionChangeObservable = new aC.c, this.onMaterialChangedObservable = new aC.c, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.zr = CC.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = RC.e.Red(), this.outlineWidth = .02, this.overlayColor = RC.e.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.qQ = !1, this.JQ = !1, this.actionManager = null, this.ellipsoid = new PC.k(.5, 1, .5), this.ellipsoidOffset = new PC.k(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new RC.f(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                xH: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new aC.c, this._onCollisionPositionChange = function(CC, DC) {
                let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                DC.subtractToRef(lC._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, lC._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), lC._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > uC.c.CollisionsEpsilon && lC.position.addInPlace(lC._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), oC && lC.onCollideObservable.notifyObservers(oC), lC.onCollisionPositionChangeObservable.notifyObservers(lC.position)
              }, oC = this.YV(), this.layerMask = oC.defaultRenderableLayerMask, oC.taC(this), this._resyncLightSources(), this._uniformBuffer = new cC.e(this.YV().eQ(), void 0, void 0, DC, !this.YV().eQ().isWebGPU), this._buildUniformLayout(), oC.performancePriority) {
              case 2:
                this.JQ = !0;
              case 1:
                this.qQ = !0, this.zr = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(CC) {
            const DC = this._uniformBuffer;
            DC.QDC("world", CC), DC.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), DC.update()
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
          toString(CC) {
            let DC = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            DC += ", # of submeshes: " + (this.PU ? this.PU.length : 0);
            const lC = this._internalAbstractMeshDataInfo._skeleton;
            return lC && (DC += ", skeleton: " + lC.name), CC && (DC += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], DC += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.xH ? "YES" : "NO")), DC
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== LC.g.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(CC) {
            let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (DC || this.actionManager.isRecursive)) {
              if (!CC) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(CC)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(CC, !1) : null
          }
          _releaseRenderPassId(CC) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.PU) {
              for (const CC of this.PU) CC._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const CC of this.YV().lights) CC.isEnabled() && CC.canAffectMesh(this) && this._lightSources.push(CC);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(CC) {
            const DC = CC.isEnabled() && CC.canAffectMesh(this),
              lC = this._lightSources.indexOf(CC);
            let oC = !1;
            if (-1 === lC) {
              if (!DC) return;
              this._lightSources.push(CC)
            } else {
              if (DC) return;
              oC = !0, this._lightSources.splice(lC, 1)
            }
            this._markSubMeshesAsLightDirty(oC)
          }
          _unBindEffect() {
            for (const CC of this.PU) CC.setEffect(null)
          }
          _removeLightSource(CC, DC) {
            const lC = this._lightSources.indexOf(CC); - 1 !== lC && (this._lightSources.splice(lC, 1), this._markSubMeshesAsLightDirty(DC))
          }
          _markSubMeshesAsDirty(CC) {
            if (this.PU)
              for (const DC of this.PU)
                for (let lC = 0; lC < DC._drawWrappers.length; ++lC) {
                  const oC = DC._drawWrappers[lC];
                  oC && oC.defines && oC.defines.markAllAsDirty && CC(oC.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((DC => DC.markAsLightDirty(CC)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((CC => CC.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((CC => CC.markAsMiscDirty()))
          }
          RoC(CC) {
            return this._currentRenderId = Number.MAX_VALUE, super.RoC(CC), this._isDirty = !0, this
          }
          resetDrawCache(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.PU)
              for (const lC of this.PU) lC.resetDrawCache(CC, DC)
          }
          get isBlocked() {
            return !1
          }
          getLOD(CC) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          VaC() {
            return null
          }
          getVerticesData(CC) {
            return null
          }
          setVerticesData(CC, DC, lC, oC) {
            return this
          }
          updateVerticesData(CC, DC, lC, oC) {
            return this
          }
          setIndices(CC, DC) {
            return this
          }
          isVerticesDataPresent(CC) {
            return !1
          }
          cW() {
            return this._masterMesh ? this._masterMesh.cW() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.cW()
          }
          setBoundingInfo(CC) {
            return this._boundingInfo = CC, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(CC, DC, lC) {
            return this._boundingInfo = new bC.d(CC, DC, lC), this._boundingInfo
          }
          normalizeToUnitCube() {
            let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              lC = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(CC, DC, lC)
          }
          get useBones() {
            return this.skeleton && this.YV().skeletonsEnabled && this.isVerticesDataPresent(AC.l.MatricesIndicesKind) && this.isVerticesDataPresent(AC.l.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(CC) {}
          _activate(CC, DC) {
            return this._renderId = CC, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === LC.g.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get lH() {
            return !1
          }
          get ELC() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(CC, DC, lC) {
            return this.position.addInPlace(this.calcMovePOV(CC, DC, lC)), this
          }
          calcMovePOV(CC, DC, lC) {
            const oC = new PC.d;
            (this.rotationQuaternion ? this.rotationQuaternion : PC.e.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(oC);
            const aC = PC.k.Zero(),
              AC = this.definedFacingForward ? -1 : 1;
            return PC.k.TransformCoordinatesFromFloatsToRef(CC * AC, DC, lC * AC, oC, aC), aC
          }
          rotatePOV(CC, DC, lC) {
            return this.rotation.addInPlace(this.calcRotatePOV(CC, DC, lC)), this
          }
          calcRotatePOV(CC, DC, lC) {
            const oC = this.definedFacingForward ? 1 : -1;
            return new PC.k(CC * oC, DC, lC * oC)
          }
          _refreshBoundingInfo(CC, DC) {
            if (CC) {
              const lC = (0, XC.e)(CC, 0, this.getTotalVertices(), DC);
              this._boundingInfo ? this._boundingInfo.reConstruct(lC.minimum, lC.maximum) : this._boundingInfo = new bC.d(lC.minimum, lC.maximum)
            }
            if (this.PU)
              for (let lC = 0; lC < this.PU.length; lC++) this.PU[lC].refreshBoundingInfo(CC);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(CC) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(CC.minimum, CC.maximum) : this._boundingInfo = new bC.d(CC.minimum, CC.maximum), this.PU)
              for (let DC = 0; DC < this.PU.length; DC++) this.PU[DC].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(CC, DC, lC, oC, aC, KC, LC) {
            ! function(CC, DC, lC, oC, aC, KC, LC) {
              const vC = PC.g.tQ[0],
                bC = PC.g.Matrix[0],
                cC = PC.g.Matrix[1],
                hC = DC === AC.l.NormalKind ? PC.k.TransformNormalFromFloatsToRef : PC.k.TransformCoordinatesFromFloatsToRef;
              for (let AC = 0, kC = 0; AC < CC.length; AC += 3, kC += 4) {
                let DC, QC;
                for (bC.reset(), DC = 0; DC < 4; DC++) QC = aC[kC + DC], QC > 0 && (PC.d.FromFloat32ArrayToRefScaled(lC, Math.floor(16 * oC[kC + DC]), QC, cC), bC.addToSelf(cC));
                if (KC && LC)
                  for (DC = 0; DC < 4; DC++) QC = LC[kC + DC], QC > 0 && (PC.d.FromFloat32ArrayToRefScaled(lC, Math.floor(16 * KC[kC + DC]), QC, cC), bC.addToSelf(cC));
                hC(CC[AC], CC[AC + 1], CC[AC + 2], bC, vC), vC.toArray(CC, AC)
              }
            }(CC, DC, lC, oC, aC, KC, LC)
          }
          _getData(DC, lC) {
            let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AC.l.PositionKind;
            const aC = DC.cache,
              KC = CC => {
                if (aC) {
                  const DC = aC._vertexData || (aC._vertexData = {});
                  return DC[CC] || this.copyVerticesData(CC, DC), DC[CC]
                }
                return this.getVerticesData(CC)
              };
            if (lC || (lC = KC(oC)), !lC) return null;
            aC ? (aC._outputData ? aC._outputData.set(lC) : aC._outputData = new Float32Array(lC), lC = aC._outputData) : (DC.applyMorph && this.morphTargetManager || DC.applySkeleton && this.skeleton || DC.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (lC = lC.slice()), DC.applyMorph && this.morphTargetManager && function(CC, DC, lC) {
              let oC;
              switch (DC) {
                case AC.l.PositionKind:
                  oC = CC => CC.getPositions();
                  break;
                case AC.l.NormalKind:
                  oC = CC => CC.getNormals();
                  break;
                case AC.l.TangentKind:
                  oC = CC => CC.getTangents();
                  break;
                case AC.l.UVKind:
                  oC = CC => CC.getUVs();
                  break;
                case AC.l.UV2Kind:
                  oC = CC => CC.getUV2s();
                  break;
                case AC.l.ColorKind:
                  oC = CC => CC.getColors();
                  break;
                default:
                  return
              }
              for (let aC = 0; aC < CC.length; aC++) {
                let DC = CC[aC];
                for (let PC = 0; PC < lC.numTargets; PC++) {
                  const AC = lC.getTarget(PC),
                    KC = AC.influence;
                  if (0 !== KC) {
                    const lC = oC(AC);
                    lC && (DC += (lC[aC] - CC[aC]) * KC)
                  }
                }
                CC[aC] = DC
              }
            }(lC, oC, this.morphTargetManager);
            const LC = this.bakedVertexAnimationManager;
            let vC = !1;
            if (DC.applyBakedVertexAnimation && LC?.isEnabled) {
              const CC = KC(AC.l.MatricesIndicesKind),
                aC = KC(AC.l.MatricesWeightsKind);
              if (aC && CC) {
                const PC = this.numBoneInfluencers > 4,
                  bC = PC ? KC(AC.l.MatricesIndicesExtraKind) : null,
                  cC = PC ? KC(AC.l.MatricesWeightsExtraKind) : null;
                vC = sC(lC, oC, LC, DC.bakedVertexAnimationSettings ?? LC.animationParameters, CC, aC, bC, cC, this.numBoneInfluencers)
              }
            }
            if (!vC && DC.applySkeleton && this.skeleton) {
              const DC = KC(AC.l.MatricesIndicesKind),
                aC = KC(AC.l.MatricesWeightsKind);
              if (aC && DC) {
                const PC = this.numBoneInfluencers > 4,
                  LC = PC ? KC(AC.l.MatricesIndicesExtraKind) : null,
                  vC = PC ? KC(AC.l.MatricesWeightsExtraKind) : null,
                  bC = this.skeleton.getTransformMatrices(this);
                CC._ApplySkeleton(lC, oC, bC, DC, aC, LC, vC)
              }
            }
            if (!1 !== DC.updatePositionsArray && oC === AC.l.PositionKind) {
              const CC = this._internalAbstractMeshDataInfo._positions || [],
                DC = CC.length;
              if (CC.length = lC.length / 3, DC < CC.length)
                for (let lC = DC; lC < CC.length; lC++) CC[lC] = new PC.k;
              for (let oC = 0, aC = 0; oC < CC.length; oC++, aC += 3) CC[oC].ZDC(lC[aC], lC[aC + 1], lC[aC + 2]);
              this._internalAbstractMeshDataInfo._positions = CC
            }
            return lC
          }
          getNormalsData() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: CC,
              applyMorph: DC,
              updatePositionsArray: !1
            }, null, AC.l.NormalKind)
          }
          v_() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: CC,
              applyMorph: DC,
              updatePositionsArray: !1
            }, lC, AC.l.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new bC.d(PC.k.Zero(), PC.k.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(CC) {
            if (!this.PU) return this;
            const DC = this.PU.length;
            for (let lC = 0; lC < DC; lC++) {
              const oC = this.PU[lC];
              (DC > 1 || !oC.IsGlobal) && oC.updateBoundingInfo(CC)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.JQ || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(CC) {
            return this.cW().isInFrustum(CC, this.cullingStrategy)
          }
          isCompletelyInFrustum(CC) {
            return this.cW().isCompletelyInFrustum(CC)
          }
          QLC(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              lC = arguments.length > 2 ? arguments[2] : void 0;
            const oC = this.cW(),
              aC = CC.cW();
            if (oC.intersects(aC, DC)) return !0;
            if (lC)
              for (const PC of this.getChildMeshes())
                if (PC.QLC(CC, DC, !0)) return !0;
            return !1
          }
          intersectsPoint(CC) {
            return this.cW().intersectsPoint(CC)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(CC) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = CC
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(CC) {
            let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const lC = this.YV().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = lC.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, lC.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, CC, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, DC), this
          }
          _collideForSubMesh(CC, DC, lC) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!CC._lastColliderWorldVertices || !CC._lastColliderTransformMatrix.equals(DC)) {
              CC._lastColliderTransformMatrix = DC.clone(), CC._lastColliderWorldVertices = [], CC._trianglePlanes = [];
              const lC = CC.verticesStart,
                oC = CC.verticesStart + CC.verticesCount;
              for (let aC = lC; aC < oC; aC++) CC._lastColliderWorldVertices.push(PC.k.TransformCoordinates(this._positions[aC], DC))
            }
            return lC._collide(CC._trianglePlanes, CC._lastColliderWorldVertices, this.VaC(), CC.indexStart, CC.indexStart + CC.indexCount, CC.verticesStart, !!CC.OQ(), this, this._shouldConvertRHS(), 7 === CC.OQ()?.fillMode), this
          }
          _processCollisionsForSubMeshes(CC, DC) {
            const lC = this._scene.getCollidingSubMeshCandidates(this, CC),
              oC = lC.length;
            for (let aC = 0; aC < oC; aC++) {
              const PC = lC.data[aC];
              oC > 1 && !PC._checkCollision(CC) || this._collideForSubMesh(PC, DC, CC)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(CC) {
            if (!this.cW()._checkCollision(CC)) return this;
            const DC = PC.g.Matrix[0],
              lC = PC.g.Matrix[1];
            return PC.d.ScalingToRef(1 / CC._radius.x, 1 / CC._radius.y, 1 / CC._radius.z, DC), this.worldMatrixFromCache.multiplyToRef(DC, lC), this._processCollisionsForSubMeshes(CC, lC), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(CC, DC, lC) {
            let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              aC = arguments.length > 4 ? arguments[4] : void 0,
              AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const KC = new vC.d,
              LC = this.getClassName(),
              bC = "InstancedLinesMesh" === LC || "LinesMesh" === LC || "GreasedLineMesh" === LC ? this.intersectionThreshold : 0,
              cC = this.cW();
            if (!this.PU) return KC;
            if (!AC && (!CC.intersectsSphere(cC.YKC, bC) || !CC.intersectsBox(cC.boundingBox, bC))) return KC;
            if (oC) return KC.hit = !AC, KC.pickedMesh = AC ? null : this, KC.distance = AC ? 0 : PC.k.Distance(CC.origin, cC.YKC.center), KC.subMeshId = 0, KC;
            if (!this._generatePointsArray()) return KC;
            let hC = null;
            const kC = this._scene.getIntersectingSubMeshCandidates(this, CC),
              QC = kC.length;
            let rC = !1;
            for (let PC = 0; PC < QC; PC++) {
              const CC = kC.data[PC].OQ();
              if (CC && (7 == CC.fillMode || 0 == CC.fillMode || 1 == CC.fillMode || 2 == CC.fillMode || 4 == CC.fillMode)) {
                rC = !0;
                break
              }
            }
            if (!rC) return KC.hit = !0, KC.pickedMesh = this, KC.distance = PC.k.Distance(CC.origin, cC.YKC.center), KC.subMeshId = -1, KC;
            for (let PC = 0; PC < QC; PC++) {
              const oC = kC.data[PC];
              if (QC > 1 && !AC && !oC.canIntersects(CC)) continue;
              const aC = oC.intersects(CC, this._positions, this.VaC(), DC, lC);
              if (aC && (DC || !hC || aC.distance < hC.distance) && (hC = aC, hC.subMeshId = oC._id, hC._internalSubMeshId = PC, DC)) break
            }
            if (hC) {
              const DC = aC ?? this.getWorldMatrix(),
                lC = PC.g.tQ[0],
                oC = PC.g.tQ[1];
              PC.k.TransformCoordinatesToRef(CC.origin, DC, lC), CC.direction.scaleToRef(hC.distance, oC);
              const AC = PC.k.TransformNormal(oC, DC).addInPlace(lC);
              return KC.hit = !0, KC.distance = PC.k.Distance(lC, AC), KC.pickedPoint = AC, KC.pickedMesh = this, KC.bu = hC.bu || 0, KC.bv = hC.bv || 0, KC.subMeshFaceId = hC.faceId, KC.faceId = hC.faceId + kC.data[hC._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), KC.subMeshId = hC.subMeshId, KC
            }
            return KC
          }
          clone(CC, DC, lC) {
            return null
          }
          releaseSubMeshes() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.PU)
              for (; this.PU.length;) this.PU[0].dispose(CC);
            else this.PU = [];
            return this
          }
          dispose(CC) {
            let DC, lC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const oC = this.YV();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), oC.freeActiveMeshes(), oC.freeRenderingGroups(), oC.renderingManager.maintainStateBetweenFrames && oC.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((CC => CC !== this && CC.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), DC = 0; DC < this._intersectionsInProgress.length; DC++) {
              const CC = this._intersectionsInProgress[DC],
                lC = CC._intersectionsInProgress.indexOf(this);
              CC._intersectionsInProgress.splice(lC, 1)
            }
            this._intersectionsInProgress.length = 0;
            const aC = oC.lights;
            for (const AC of aC) {
              let CC = AC.includedOnlyMeshes.indexOf(this); - 1 !== CC && AC.includedOnlyMeshes.splice(CC, 1), CC = AC.excludedMeshes.indexOf(this), -1 !== CC && AC.excludedMeshes.splice(CC, 1);
              const DC = AC.getShadowGenerators();
              if (DC) {
                const lC = DC.values();
                for (let DC = lC.next(); !0 !== DC.done; DC = lC.next()) {
                  const lC = DC.value.getShadowMap();
                  lC && lC.renderList && (CC = lC.renderList.indexOf(this), -1 !== CC && lC.renderList.splice(CC, 1))
                }
              }
            }
            this.releaseSubMeshes(oC._isDisposing);
            const PC = oC.eQ();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, PC.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), PC.wipeCaches(), oC.jH(this), this._parentContainer) {
              const CC = this._parentContainer.meshes.indexOf(this);
              CC > -1 && this._parentContainer.meshes.splice(CC, 1), this._parentContainer = null
            }
            if (lC && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !CC)
              for (DC = 0; DC < oC.KU.length; DC++) oC.KU[DC].emitter === this && (oC.KU[DC].dispose(), DC--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(CC, lC)
          }
          _initFacetData() {
            const CC = this._internalAbstractMeshDataInfo._facetData;
            CC.facetNormals || (CC.facetNormals = []), CC.facetPositions || (CC.facetPositions = []), CC.facetPartitioning || (CC.facetPartitioning = new Array), CC.facetNb = this.VaC().length / 3 | 0, CC.partitioningSubdivisions = CC.partitioningSubdivisions ? CC.partitioningSubdivisions : 10, CC.partitioningBBoxRatio = CC.partitioningBBoxRatio ? CC.partitioningBBoxRatio : 1.01;
            for (let DC = 0; DC < CC.facetNb; DC++) CC.facetNormals[DC] = PC.k.Zero(), CC.facetPositions[DC] = PC.k.Zero();
            return CC.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const CC = this._internalAbstractMeshDataInfo._facetData;
            CC.facetDataEnabled || this._initFacetData();
            const DC = this.getVerticesData(AC.l.PositionKind),
              lC = this.VaC(),
              oC = this.getVerticesData(AC.l.NormalKind)?.slice(),
              aC = this.cW();
            if (CC.facetDepthSort && !CC.facetDepthSortEnabled) {
              if (CC.facetDepthSortEnabled = !0, lC instanceof Uint16Array) CC.depthSortedIndices = new Uint16Array(lC);
              else if (lC instanceof Uint32Array) CC.depthSortedIndices = new Uint32Array(lC);
              else {
                let DC = !1;
                for (let CC = 0; CC < lC.length; CC++)
                  if (lC[CC] > 65535) {
                    DC = !0;
                    break
                  } CC.depthSortedIndices = DC ? new Uint32Array(lC) : new Uint16Array(lC)
              }
              if (CC.facetDepthSortFunction = function(CC, DC) {
                  return DC.sqDistance - CC.sqDistance
                }, !CC.facetDepthSortFrom) {
                const DC = this.YV().activeCamera;
                CC.facetDepthSortFrom = DC ? DC.position : PC.k.Zero()
              }
              CC.depthSortedFacets = [];
              for (let DC = 0; DC < CC.facetNb; DC++) {
                const lC = {
                  ind: 3 * DC,
                  sqDistance: 0
                };
                CC.depthSortedFacets.push(lC)
              }
              CC.invertedMatrix = PC.d.Identity(), CC.facetDepthSortOrigin = PC.k.Zero()
            }
            CC.bbSize.x = aC.maximum.x - aC.minimum.x > EC.c ? aC.maximum.x - aC.minimum.x : EC.c, CC.bbSize.y = aC.maximum.y - aC.minimum.y > EC.c ? aC.maximum.y - aC.minimum.y : EC.c, CC.bbSize.z = aC.maximum.z - aC.minimum.z > EC.c ? aC.maximum.z - aC.minimum.z : EC.c;
            let LC = CC.bbSize.x > CC.bbSize.y ? CC.bbSize.x : CC.bbSize.y;
            if (LC = LC > CC.bbSize.z ? LC : CC.bbSize.z, CC.subDiv.max = CC.partitioningSubdivisions, CC.subDiv.X = Math.floor(CC.subDiv.max * CC.bbSize.x / LC), CC.subDiv.Y = Math.floor(CC.subDiv.max * CC.bbSize.y / LC), CC.subDiv.Z = Math.floor(CC.subDiv.max * CC.bbSize.z / LC), CC.subDiv.X = CC.subDiv.X < 1 ? 1 : CC.subDiv.X, CC.subDiv.Y = CC.subDiv.Y < 1 ? 1 : CC.subDiv.Y, CC.subDiv.Z = CC.subDiv.Z < 1 ? 1 : CC.subDiv.Z, CC.facetParameters.facetNormals = this.getFacetLocalNormals(), CC.facetParameters.facetPositions = this.getFacetLocalPositions(), CC.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), CC.facetParameters.bInfo = aC, CC.facetParameters.bbSize = CC.bbSize, CC.facetParameters.subDiv = CC.subDiv, CC.facetParameters.ratio = this.partitioningBBoxRatio, CC.facetParameters.depthSort = CC.facetDepthSort, CC.facetDepthSort && CC.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(CC.invertedMatrix), PC.k.TransformCoordinatesToRef(CC.facetDepthSortFrom, CC.invertedMatrix, CC.facetDepthSortOrigin), CC.facetParameters.distanceTo = CC.facetDepthSortOrigin), CC.facetParameters.depthSortedFacets = CC.depthSortedFacets, oC && KC.e.ComputeNormals(DC, lC, oC, CC.facetParameters), CC.facetDepthSort && CC.facetDepthSortEnabled) {
              CC.depthSortedFacets.sort(CC.facetDepthSortFunction);
              const DC = CC.depthSortedIndices.length / 3 | 0;
              for (let oC = 0; oC < DC; oC++) {
                const DC = CC.depthSortedFacets[oC].ind;
                CC.depthSortedIndices[3 * oC] = lC[DC], CC.depthSortedIndices[3 * oC + 1] = lC[DC + 1], CC.depthSortedIndices[3 * oC + 2] = lC[DC + 2]
              }
              this.updateIndices(CC.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const CC = this._internalAbstractMeshDataInfo._facetData;
            return CC.facetNormals || this.updateFacetData(), CC.facetNormals
          }
          getFacetLocalPositions() {
            const CC = this._internalAbstractMeshDataInfo._facetData;
            return CC.facetPositions || this.updateFacetData(), CC.facetPositions
          }
          getFacetLocalPartitioning() {
            const CC = this._internalAbstractMeshDataInfo._facetData;
            return CC.facetPartitioning || this.updateFacetData(), CC.facetPartitioning
          }
          getFacetPosition(CC) {
            const DC = PC.k.Zero();
            return this.getFacetPositionToRef(CC, DC), DC
          }
          getFacetPositionToRef(CC, DC) {
            const lC = this.getFacetLocalPositions()[CC],
              oC = this.getWorldMatrix();
            return PC.k.TransformCoordinatesToRef(lC, oC, DC), this
          }
          getFacetNormal(CC) {
            const DC = PC.k.Zero();
            return this.getFacetNormalToRef(CC, DC), DC
          }
          getFacetNormalToRef(CC, DC) {
            const lC = this.getFacetLocalNormals()[CC];
            return PC.k.TransformNormalToRef(lC, this.getWorldMatrix(), DC), this
          }
          getFacetsAtLocalCoordinates(CC, DC, lC) {
            const oC = this.cW(),
              aC = this._internalAbstractMeshDataInfo._facetData,
              PC = Math.floor((CC - oC.minimum.x * aC.partitioningBBoxRatio) * aC.subDiv.X * aC.partitioningBBoxRatio / aC.bbSize.x),
              AC = Math.floor((DC - oC.minimum.y * aC.partitioningBBoxRatio) * aC.subDiv.Y * aC.partitioningBBoxRatio / aC.bbSize.y),
              KC = Math.floor((lC - oC.minimum.z * aC.partitioningBBoxRatio) * aC.subDiv.Z * aC.partitioningBBoxRatio / aC.bbSize.z);
            return PC < 0 || PC > aC.subDiv.max || AC < 0 || AC > aC.subDiv.max || KC < 0 || KC > aC.subDiv.max ? null : aC.facetPartitioning[PC + aC.subDiv.max * AC + aC.subDiv.max * aC.subDiv.max * KC]
          }
          getClosestFacetAtCoordinates(CC, DC, lC, oC) {
            let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const KC = this.getWorldMatrix(),
              LC = PC.g.Matrix[5];
            KC.invertToRef(LC);
            const vC = PC.g.tQ[8];
            PC.k.TransformCoordinatesFromFloatsToRef(CC, DC, lC, LC, vC);
            const bC = this.getClosestFacetAtLocalCoordinates(vC.x, vC.y, vC.z, oC, aC, AC);
            return oC && PC.k.TransformCoordinatesFromFloatsToRef(oC.x, oC.y, oC.z, KC, oC), bC
          }
          getClosestFacetAtLocalCoordinates(CC, DC, lC, oC) {
            let aC, PC, AC, KC, LC, vC, bC, cC, hC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              kC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              QC = null;
            const rC = this.getFacetLocalPositions(),
              yC = this.getFacetLocalNormals(),
              iC = this.getFacetsAtLocalCoordinates(CC, DC, lC);
            if (!iC) return null;
            let XC, RC, EC, xC, nC = Number.MAX_VALUE;
            for (let wC = 0; wC < iC.length; wC++) RC = iC[wC], EC = yC[RC], xC = rC[RC], KC = (CC - xC.x) * EC.x + (DC - xC.y) * EC.y + (lC - xC.z) * EC.z, (!hC || hC && kC && KC >= 0 || hC && !kC && KC <= 0) && (KC = EC.x * xC.x + EC.y * xC.y + EC.z * xC.z, LC = -(EC.x * CC + EC.y * DC + EC.z * lC - KC) / (EC.x * EC.x + EC.y * EC.y + EC.z * EC.z), vC = CC + EC.x * LC, bC = DC + EC.y * LC, cC = lC + EC.z * LC, aC = vC - CC, PC = bC - DC, AC = cC - lC, XC = aC * aC + PC * PC + AC * AC, XC < nC && (nC = XC, QC = RC, oC && (oC.x = vC, oC.y = bC, oC.z = cC)));
            return QC
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const CC = this._internalAbstractMeshDataInfo._facetData;
            return CC.facetDataEnabled && (CC.facetDataEnabled = !1, CC.facetPositions = [], CC.facetNormals = [], CC.facetPartitioning = new Array, CC.facetParameters = {}, CC.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(CC, DC) {
            return this
          }
          createNormals(CC) {
            const DC = this.getVerticesData(AC.l.PositionKind),
              lC = this.VaC();
            let oC;
            return oC = this.isVerticesDataPresent(AC.l.NormalKind) ? this.getVerticesData(AC.l.NormalKind) : [], KC.e.ComputeNormals(DC, lC, oC, {
              useRightHandedSystem: this.YV().useRightHandedSystem
            }), this.setVerticesData(AC.l.NormalKind, oC, CC), this
          }
          async optimizeIndicesAsync() {
            const CC = this.VaC();
            if (!CC) return this;
            const {
              OptimizeIndices: DC
            } = await lC.e(675).then((() => lC(55399)));
            return DC(CC), this.setIndices(CC, this.getTotalVertices()), this
          }
          alignWithNormal(CC, DC) {
            DC || (DC = xC.c.Y);
            const lC = PC.g.tQ[0],
              oC = PC.g.tQ[1];
            return PC.k.CrossToRef(DC, CC, oC), PC.k.CrossToRef(CC, oC, lC), this.rotationQuaternion ? PC.e.RotationQuaternionFromAxisToRef(lC, CC, oC, this.rotationQuaternion) : PC.k.RotationFromAxisToRef(lC, CC, oC, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, yC.l)("EdgesRenderer")
          }
          enableEdgesRendering(CC, DC, lC) {
            throw (0, yC.l)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.KU.filter((CC => CC.emitter === this))
          }
        }, (() => {
          const lC = "function" === typeof Symbol && Symbol.metadata ? Object.create(hC[Symbol.metadata] ?? null) : void 0;
          DC = [wC.g.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, oC.g)(CC, null, DC, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: CC => "_ApplySkeleton" in CC,
              get: CC => CC._ApplySkeleton
            },
            metadata: lC
          }, null, kC), lC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: lC
          })
        })(), CC.OCCLUSION_TYPE_NONE = ((0, oC.k)(CC, kC), 0), CC.OCCLUSION_TYPE_OPTIMISTIC = 1, CC.OCCLUSION_TYPE_STRICT = 2, CC.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, CC.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, CC.CULLINGSTRATEGY_STANDARD = 0, CC.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, CC.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, CC.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, CC.DefaultIsPickable = !0, CC
      })(),
      dC = !1;

    function MC() {
      dC || (dC = !0, (0, jC.f)("BABYLON.AbstractMesh", TC))
    }(kC = TC.prototype).createOrUpdateSubmeshesOctree ?? (kC.createOrUpdateSubmeshesOctree = (0, yC.i)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (QC = TC.prototype).getPhysicsImpostor ?? (QC.getPhysicsImpostor = (0, yC.i)("AbstractMesh", "getPhysicsImpostor")), (rC = TC.prototype).setPhysicsLinkWith ?? (rC.setPhysicsLinkWith = (0, yC.i)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(TC.prototype, "occlusionRetryCount") || Object.defineProperty(TC.prototype, "occlusionRetryCount", (0, yC.h)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(TC.prototype, "occlusionType") || Object.defineProperty(TC.prototype, "occlusionType", (0, yC.h)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(TC.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(TC.prototype, "occlusionQueryAlgorithmType", (0, yC.h)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(TC.prototype, "isOccluded") || Object.defineProperty(TC.prototype, "isOccluded", (0, yC.h)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(TC.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(TC.prototype, "isOcclusionQueryInProgress", (0, yC.h)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(TC.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(TC.prototype, "forceRenderingWhenOccluded", (0, yC.h)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(TC.prototype, "occlusionForRenderPassId") || Object.defineProperty(TC.prototype, "occlusionForRenderPassId", (0, yC.h)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(TC.prototype, "decalMap") || Object.defineProperty(TC.prototype, "decalMap", (0, yC.h)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(TC.prototype, "vW") || Object.defineProperty(TC.prototype, "vW", (0, yC.h)("AbstractMesh", "vW")), Object.getOwnPropertyDescriptor(TC.prototype, "physicsImpostor") || Object.defineProperty(TC.prototype, "physicsImpostor", (0, yC.h)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(TC.prototype, "showBoundingBox") || Object.defineProperty(TC.prototype, "showBoundingBox", (0, yC.h)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(TC.prototype, "edgesRenderer") || Object.defineProperty(TC.prototype, "edgesRenderer", (0, yC.h)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(TC.prototype, "renderOutline") || Object.defineProperty(TC.prototype, "renderOutline", (0, yC.h)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(TC.prototype, "renderOverlay") || Object.defineProperty(TC.prototype, "renderOverlay", (0, yC.h)("AbstractMesh", "renderOverlay"))
  },
  42954: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => iC
    });
    var oC = lC(39144),
      aC = lC(39268),
      PC = lC(42951),
      AC = lC(42704),
      KC = lC(42848),
      LC = lC(42961),
      vC = lC(42854),
      bC = lC(42651),
      cC = lC(40814),
      hC = lC(42562),
      kC = lC(42862),
      QC = lC(39165),
      rC = lC(42964),
      yC = lC(42614);
    class iC {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(CC) {
        this._boundingBias ? this._boundingBias.mF(CC) : this._boundingBias = CC.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(CC) {
        const DC = new iC(iC.RandomId(), CC.YV());
        return DC.applyToMesh(CC), DC
      }
      get meshes() {
        return this._meshes
      }
      constructor(CC, DC, lC) {
        let aC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new oC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new oC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = DC || QC.b.LastCreatedScene, this._scene && (this.id = CC, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.eQ(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = aC, null !== AC && (this._totalVertices = AC), lC ? this.setAllVerticesData(lC, aC) : null === AC && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), PC && (this.applyToMesh(PC), PC.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      YV() {
        return this._scene
      }
      eQ() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let CC = 0; CC < this._meshes.length; CC++)
          if (!this._meshes[CC].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const CC = new Set;
        for (const DC in this._vertexBuffers) CC.add(this._vertexBuffers[DC].getWrapperBuffer());
        CC.forEach((CC => {
          CC._rebuild()
        }))
      }
      setAllVerticesData(CC, DC) {
        CC.applyToGeometry(this, DC), this._notifyUpdate()
      }
      setVerticesData(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 ? arguments[3] : void 0;
        lC && Array.isArray(DC) && (DC = new Float32Array(DC));
        const aC = new AC.l(this._engine, DC, CC, {
          updatable: lC,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: oC,
          label: "Geometry_" + this.id + "_" + CC
        });
        this.setVerticesBuffer(aC)
      }
      removeVerticesData(CC) {
        this._vertexBuffers[CC] && (this._vertexBuffers[CC].dispose(), delete this._vertexBuffers[CC]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const aC = CC.getKind();
        this._vertexBuffers[aC] && lC && this._vertexBuffers[aC].dispose(), CC._buffer && CC._ownsBuffer && CC._buffer._increaseReferences(), this._vertexBuffers[aC] = CC;
        const PC = this._meshes,
          KC = PC.length;
        if (aC === AC.l.PositionKind) {
          this._totalVertices = DC ?? CC._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : CC.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const lC = this._extend && this._extend.minimum || new oC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            aC = this._extend && this._extend.maximum || new oC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let CC = 0; CC < KC; CC++) {
            const DC = PC[CC];
            DC.buildBoundingInfo(lC, aC), DC._createGlobalSubMesh(DC.isUnIndexed), DC.computeWorldMatrix(!0), DC.synchronizeInstances()
          }
        }
        this._notifyUpdate(aC)
      }
      updateVerticesDataDirectly(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aC = this.getVertexBuffer(CC);
        aC && (aC.updateDirectly(DC, lC, oC), this._notifyUpdate(CC))
      }
      updateVerticesData(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = this.getVertexBuffer(CC);
        oC && (oC.update(DC), CC === AC.l.PositionKind && this._updateBoundingInfo(lC, DC), this._notifyUpdate(CC))
      }
      _updateBoundingInfo(CC, DC) {
        if (CC && this._updateExtend(DC), this._resetPointsArrayCache(), CC) {
          const CC = this._meshes;
          for (const DC of CC) {
            DC.hasBoundingInfo ? DC.cW().reConstruct(this._extend.minimum, this._extend.maximum) : DC.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const CC = DC.PU;
            for (const DC of CC) DC.refreshBoundingInfo()
          }
        }
      }
      _bind(CC, DC, lC, oC) {
        if (!CC) return;
        void 0 === DC && (DC = this._indexBuffer);
        const aC = this.getVertexBuffers();
        if (!aC) return;
        if (DC != this._indexBuffer || !this._vertexArrayObjects && !oC) return void this._engine.bindBuffers(aC, DC, CC, lC);
        const PC = oC || this._vertexArrayObjects,
          AC = this._engine;
        PC[CC.key] || (PC[CC.key] = AC.recordVertexArrayObject(aC, DC, CC, lC)), AC.bindVertexArrayObject(PC[CC.key], DC)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(CC, DC, lC) {
        const oC = this.getVertexBuffer(CC);
        return oC ? oC.getFloatData(this._totalVertices, lC || DC && 1 !== this._meshes.length) : null
      }
      copyVerticesData(CC, DC) {
        const lC = this.getVertexBuffer(CC);
        if (!lC) return;
        DC[CC] || (DC[CC] = new Float32Array(this._totalVertices * lC.getSize()));
        const oC = lC.getData();
        oC && (0, yC.e)(oC, lC.getSize(), lC.type, lC.byteOffset, lC.byteStride, lC.normalized, this._totalVertices, DC[CC])
      }
      isVertexBufferUpdatable(CC) {
        const DC = this._vertexBuffers[CC];
        return !!DC && DC.isUpdatable()
      }
      getVertexBuffer(CC) {
        return this.isReady() ? this._vertexBuffers[CC] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(CC) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[CC] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(CC)
      }
      getVerticesDataKinds() {
        const CC = [];
        let DC;
        if (!this._vertexBuffers && this._delayInfo)
          for (DC in this._delayInfo) CC.push(DC);
        else
          for (DC in this._vertexBuffers) CC.push(DC);
        return CC
      }
      updateIndices(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const oC = CC.length !== this._indices.length;
            if (lC || (this._indices = CC.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, CC, DC), oC)
              for (const CC of this._meshes) CC._createGlobalSubMesh(!0)
          } else this.setIndices(CC, null, !0)
      }
      setIndexBuffer(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = CC, this._totalVertices = DC, this._totalIndices = lC, CC.is32Bits = null === oC ? DC > 65535 : oC;
        for (const aC of this._meshes) aC._createGlobalSubMesh(!0), aC.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = CC, this._indexBufferIsUpdatable = lC, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, lC, "Geometry_" + this.id + "_IndexBuffer")), void 0 != DC && (this._totalVertices = DC);
        for (const aC of this._meshes) aC._createGlobalSubMesh(!oC), aC.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      VaC(CC, DC) {
        if (!this.isReady()) return null;
        const lC = this._indices;
        return DC || CC && 1 !== this._meshes.length ? lC.slice() : lC
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        CC && this._vertexArrayObjects && this._vertexArrayObjects[CC.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[CC.key]), delete this._vertexArrayObjects[CC.key])
      }
      releaseForMesh(CC, DC) {
        const lC = this._meshes,
          oC = lC.indexOf(CC); - 1 !== oC && (lC.splice(oC, 1), this._vertexArrayObjects && CC._invalidateInstanceVertexArrayObject(), CC._geometry = null, 0 === lC.length && DC && this.dispose())
      }
      applyToMesh(CC) {
        if (CC._geometry === this) return;
        const DC = CC._geometry;
        DC && DC.releaseForMesh(CC), this._vertexArrayObjects && CC._invalidateInstanceVertexArrayObject();
        const lC = this._meshes;
        CC._geometry = this, CC._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), lC.push(CC), this.isReady() ? this._applyToMesh(CC) : this._boundingInfo && CC.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!CC && (CC = this.getVerticesData(AC.l.PositionKind), !CC)) return;
          this._extend = (0, kC.e)(CC, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(CC) {
        for (const DC in this._vertexBuffers) {
          const lC = this._vertexBuffers[DC];
          lC._buffer.getBuffer() || lC.create(), DC === AC.l.PositionKind && (this._extend || this._updateExtend(), CC.buildBoundingInfo(this._extend.minimum, this._extend.maximum), CC._createGlobalSubMesh(CC.isUnIndexed), CC._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), CC._syncGeometryWithMorphTargetManager(), CC.synchronizeInstances()
      }
      _notifyUpdate(CC) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, CC), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const DC of this._meshes) DC._markSubMeshesAsAttributesDirty()
      }
      load(CC, DC) {
        2 !== this.delayLoadState && (this.isReady() ? DC && DC() : (this.delayLoadState = 2, this._queueLoad(CC, DC)))
      }
      _queueLoad(CC, DC) {
        this.delayLoadingFile && (CC.addPendingData(this), (async () => {
          try {
            const lC = await CC._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void CC.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(lC), this), this.delayLoadState = 1, this._delayInfo = [], CC.removePendingData(this);
            const oC = this._meshes,
              aC = oC.length;
            for (let CC = 0; CC < aC; CC++) this._applyToMesh(oC[CC]);
            DC && DC()
          } catch (lC) {
            CC.removePendingData(this), CC.jT || cC.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${lC}`)
          }
        })())
      }
      toLeftHanded() {
        const CC = this.VaC(!1);
        if (null != CC && CC.length > 0) {
          for (let DC = 0; DC < CC.length; DC += 3) {
            const lC = CC[DC + 0];
            CC[DC + 0] = CC[DC + 2], CC[DC + 2] = lC
          }
          this.setIndices(CC)
        }
        const DC = this.getVerticesData(AC.l.PositionKind, !1);
        if (null != DC && DC.length > 0) {
          for (let CC = 0; CC < DC.length; CC += 3) DC[CC + 2] = -DC[CC + 2];
          this.setVerticesData(AC.l.PositionKind, DC, !1)
        }
        const lC = this.getVerticesData(AC.l.NormalKind, !1);
        if (null != lC && lC.length > 0) {
          for (let CC = 0; CC < lC.length; CC += 3) lC[CC + 2] = -lC[CC + 2];
          this.setVerticesData(AC.l.NormalKind, lC, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const CC = this.getVerticesData(AC.l.PositionKind);
        if (!CC || 0 === CC.length) return !1;
        for (let DC = 3 * this._positionsCache.length, lC = this._positionsCache.length; DC < CC.length; DC += 3, ++lC) this._positionsCache[lC] = oC.k.FromArray(CC, DC);
        for (let DC = 0, lC = 0; DC < CC.length; DC += 3, ++lC) this._positionsCache[lC].set(CC[0 + DC], CC[1 + DC], CC[2 + DC]);
        return this._positionsCache.length = CC.length / 3, this._positions = this._positionsCache, !0
      }
      jT() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const lC in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[lC]);
          this._vertexArrayObjects = {};
          const CC = this._meshes,
            DC = CC.length;
          for (let lC = 0; lC < DC; lC++) CC[lC]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const CC = this._meshes,
          DC = CC.length;
        let lC;
        for (lC = 0; lC < DC; lC++) this.releaseForMesh(CC[lC]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const oC in this._vertexBuffers) this._vertexBuffers[oC].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const CC = this._parentContainer.geometries.indexOf(this);
          CC > -1 && this._parentContainer.geometries.splice(CC, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(CC) {
        const DC = new iC(CC, this._scene),
          lC = this.VaC(void 0, !0);
        lC && DC.setIndices(lC);
        let oC, aC = !1;
        for (oC in this._vertexBuffers) {
          const CC = this.getVertexBuffer(oC),
            lC = CC.getData();
          if (!lC) continue;
          const PC = CC.isUpdatable(),
            KC = CC.getSize(),
            {
              type: LC,
              byteOffset: vC,
              byteStride: bC,
              normalized: cC
            } = CC;
          aC = aC || PC;
          let hC = this._totalVertices;
          if (CC.getIsInstanced()) {
            let CC;
            CC = lC instanceof Array ? 4 * lC.length : lC.byteLength, hC = CC / bC
          }
          const kC = (0, yC.p)(lC, KC, LC, vC, bC, hC, !0),
            QC = new AC.l(this._engine, kC, oC, {
              updatable: PC,
              useBytes: !1,
              stride: KC,
              size: KC,
              offset: 0,
              type: LC,
              normalized: cC,
              takeBufferOwnership: !0,
              instanced: CC.getIsInstanced()
            });
          DC.setVerticesBuffer(QC, hC)
        }
        for (oC in DC._updatable = aC, DC.delayLoadState = this.delayLoadState, DC.delayLoadingFile = this.delayLoadingFile, DC._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) DC._delayInfo = DC._delayInfo || [], DC._delayInfo.push(oC);
        return DC._boundingInfo = new vC.d(this._extend.minimum, this._extend.maximum), DC
      }
      serialize() {
        const CC = {};
        return CC.id = this.id, CC.uniqueId = this.uniqueId, CC.updatable = this._updatable, hC.d && hC.d.HasTags(this) && (CC.tags = hC.d.GetTags(this)), CC
      }
      _toNumberArray(CC) {
        return Array.isArray(CC) ? CC : Array.prototype.slice.call(CC)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const CC in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, CC) && (this._vertexBuffers[CC]._buffer._data = null)
      }
      serializeVerticeData() {
        const CC = this.serialize();
        return this.isVerticesDataPresent(AC.l.PositionKind) && (CC.positions = this._toNumberArray(this.getVerticesData(AC.l.PositionKind)), this.isVertexBufferUpdatable(AC.l.PositionKind) && (CC.positionsUpdatable = !0)), this.isVerticesDataPresent(AC.l.NormalKind) && (CC.normals = this._toNumberArray(this.getVerticesData(AC.l.NormalKind)), this.isVertexBufferUpdatable(AC.l.NormalKind) && (CC.normalsUpdatable = !0)), this.isVerticesDataPresent(AC.l.TangentKind) && (CC.tangents = this._toNumberArray(this.getVerticesData(AC.l.TangentKind)), this.isVertexBufferUpdatable(AC.l.TangentKind) && (CC.tangentsUpdatable = !0)), this.isVerticesDataPresent(AC.l.UVKind) && (CC.uvs = this._toNumberArray(this.getVerticesData(AC.l.UVKind)), this.isVertexBufferUpdatable(AC.l.UVKind) && (CC.uvsUpdatable = !0)), this.isVerticesDataPresent(AC.l.UV2Kind) && (CC.uvs2 = this._toNumberArray(this.getVerticesData(AC.l.UV2Kind)), this.isVertexBufferUpdatable(AC.l.UV2Kind) && (CC.uvs2Updatable = !0)), this.isVerticesDataPresent(AC.l.UV3Kind) && (CC.uvs3 = this._toNumberArray(this.getVerticesData(AC.l.UV3Kind)), this.isVertexBufferUpdatable(AC.l.UV3Kind) && (CC.uvs3Updatable = !0)), this.isVerticesDataPresent(AC.l.UV4Kind) && (CC.uvs4 = this._toNumberArray(this.getVerticesData(AC.l.UV4Kind)), this.isVertexBufferUpdatable(AC.l.UV4Kind) && (CC.uvs4Updatable = !0)), this.isVerticesDataPresent(AC.l.UV5Kind) && (CC.uvs5 = this._toNumberArray(this.getVerticesData(AC.l.UV5Kind)), this.isVertexBufferUpdatable(AC.l.UV5Kind) && (CC.uvs5Updatable = !0)), this.isVerticesDataPresent(AC.l.UV6Kind) && (CC.uvs6 = this._toNumberArray(this.getVerticesData(AC.l.UV6Kind)), this.isVertexBufferUpdatable(AC.l.UV6Kind) && (CC.uvs6Updatable = !0)), this.isVerticesDataPresent(AC.l.ColorKind) && (CC.colors = this._toNumberArray(this.getVerticesData(AC.l.ColorKind)), this.isVertexBufferUpdatable(AC.l.ColorKind) && (CC.colorsUpdatable = !0)), this.isVerticesDataPresent(AC.l.MatricesIndicesKind) && (CC.matricesIndices = this._toNumberArray(this.getVerticesData(AC.l.MatricesIndicesKind)), CC.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(AC.l.MatricesIndicesKind) && (CC.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(AC.l.MatricesWeightsKind) && (CC.matricesWeights = this._toNumberArray(this.getVerticesData(AC.l.MatricesWeightsKind)), this.isVertexBufferUpdatable(AC.l.MatricesWeightsKind) && (CC.matricesWeightsUpdatable = !0)), CC.indices = this._toNumberArray(this.VaC()), CC
      }
      static ExtractFromMesh(CC, DC) {
        const lC = CC._geometry;
        return lC ? lC.copy(DC) : null
      }
      static RandomId() {
        return bC.j.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(CC, DC) {
        for (let lC = 0; lC < DC.geometries.length; lC++)
          if (DC.geometries[lC]._loadedUniqueId === CC) return DC.geometries[lC];
        return null
      }
      static _ImportGeometry(CC, DC) {
        const lC = DC.YV(),
          oC = CC.geometryUniqueId,
          PC = CC.geometryId;
        if (oC || PC) {
          const CC = oC ? this._GetGeometryByLoadedUniqueId(oC, lC) : lC.getGeometryById(PC);
          CC && CC.applyToMesh(DC)
        } else if (CC instanceof ArrayBuffer) {
          const lC = DC._binaryInfo;
          if (lC.positionsAttrDesc && lC.positionsAttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.positionsAttrDesc.offset, lC.positionsAttrDesc.count);
            DC.setVerticesData(AC.l.PositionKind, oC, !1)
          }
          if (lC.normalsAttrDesc && lC.normalsAttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.normalsAttrDesc.offset, lC.normalsAttrDesc.count);
            DC.setVerticesData(AC.l.NormalKind, oC, !1)
          }
          if (lC.tangetsAttrDesc && lC.tangetsAttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.tangetsAttrDesc.offset, lC.tangetsAttrDesc.count);
            DC.setVerticesData(AC.l.TangentKind, oC, !1)
          }
          if (lC.uvsAttrDesc && lC.uvsAttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.uvsAttrDesc.offset, lC.uvsAttrDesc.count);
            if (rC.d)
              for (let CC = 1; CC < oC.length; CC += 2) oC[CC] = 1 - oC[CC];
            DC.setVerticesData(AC.l.UVKind, oC, !1)
          }
          if (lC.uvs2AttrDesc && lC.uvs2AttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.uvs2AttrDesc.offset, lC.uvs2AttrDesc.count);
            if (rC.d)
              for (let CC = 1; CC < oC.length; CC += 2) oC[CC] = 1 - oC[CC];
            DC.setVerticesData(AC.l.UV2Kind, oC, !1)
          }
          if (lC.uvs3AttrDesc && lC.uvs3AttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.uvs3AttrDesc.offset, lC.uvs3AttrDesc.count);
            if (rC.d)
              for (let CC = 1; CC < oC.length; CC += 2) oC[CC] = 1 - oC[CC];
            DC.setVerticesData(AC.l.UV3Kind, oC, !1)
          }
          if (lC.uvs4AttrDesc && lC.uvs4AttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.uvs4AttrDesc.offset, lC.uvs4AttrDesc.count);
            if (rC.d)
              for (let CC = 1; CC < oC.length; CC += 2) oC[CC] = 1 - oC[CC];
            DC.setVerticesData(AC.l.UV4Kind, oC, !1)
          }
          if (lC.uvs5AttrDesc && lC.uvs5AttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.uvs5AttrDesc.offset, lC.uvs5AttrDesc.count);
            if (rC.d)
              for (let CC = 1; CC < oC.length; CC += 2) oC[CC] = 1 - oC[CC];
            DC.setVerticesData(AC.l.UV5Kind, oC, !1)
          }
          if (lC.uvs6AttrDesc && lC.uvs6AttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.uvs6AttrDesc.offset, lC.uvs6AttrDesc.count);
            if (rC.d)
              for (let CC = 1; CC < oC.length; CC += 2) oC[CC] = 1 - oC[CC];
            DC.setVerticesData(AC.l.UV6Kind, oC, !1)
          }
          if (lC.colorsAttrDesc && lC.colorsAttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.colorsAttrDesc.offset, lC.colorsAttrDesc.count);
            DC.setVerticesData(AC.l.ColorKind, oC, !1, lC.colorsAttrDesc.stride)
          }
          if (lC.matricesIndicesAttrDesc && lC.matricesIndicesAttrDesc.count > 0) {
            const oC = new Int32Array(CC, lC.matricesIndicesAttrDesc.offset, lC.matricesIndicesAttrDesc.count),
              aC = [];
            for (let CC = 0; CC < oC.length; CC++) {
              const DC = oC[CC];
              aC.push(255 & DC), aC.push((65280 & DC) >> 8), aC.push((16711680 & DC) >> 16), aC.push(DC >> 24 & 255)
            }
            DC.setVerticesData(AC.l.MatricesIndicesKind, aC, !1)
          }
          if (lC.matricesIndicesExtraAttrDesc && lC.matricesIndicesExtraAttrDesc.count > 0) {
            const oC = new Int32Array(CC, lC.matricesIndicesExtraAttrDesc.offset, lC.matricesIndicesExtraAttrDesc.count),
              aC = [];
            for (let CC = 0; CC < oC.length; CC++) {
              const DC = oC[CC];
              aC.push(255 & DC), aC.push((65280 & DC) >> 8), aC.push((16711680 & DC) >> 16), aC.push(DC >> 24 & 255)
            }
            DC.setVerticesData(AC.l.MatricesIndicesExtraKind, aC, !1)
          }
          if (lC.matricesWeightsAttrDesc && lC.matricesWeightsAttrDesc.count > 0) {
            const oC = new Float32Array(CC, lC.matricesWeightsAttrDesc.offset, lC.matricesWeightsAttrDesc.count);
            DC.setVerticesData(AC.l.MatricesWeightsKind, oC, !1)
          }
          if (lC.indicesAttrDesc && lC.indicesAttrDesc.count > 0) {
            const oC = new Int32Array(CC, lC.indicesAttrDesc.offset, lC.indicesAttrDesc.count);
            DC.setIndices(oC, null)
          }
          if (lC.subMeshesAttrDesc && lC.subMeshesAttrDesc.count > 0) {
            const oC = new Int32Array(CC, lC.subMeshesAttrDesc.offset, 5 * lC.subMeshesAttrDesc.count);
            DC.PU = [];
            for (let CC = 0; CC < lC.subMeshesAttrDesc.count; CC++) {
              const lC = oC[5 * CC + 0],
                aC = oC[5 * CC + 1],
                PC = oC[5 * CC + 2],
                AC = oC[5 * CC + 3],
                LC = oC[5 * CC + 4];
              KC.d.AddToMesh(lC, aC, PC, AC, LC, DC)
            }
          }
        } else if (CC.positions && CC.normals && CC.indices) {
          if (DC.setVerticesData(AC.l.PositionKind, CC.positions, CC.positions._updatable || CC.positionsUpdatable), DC.setVerticesData(AC.l.NormalKind, CC.normals, CC.normals._updatable || CC.normalsUpdatable), CC.tangents && DC.setVerticesData(AC.l.TangentKind, CC.tangents, CC.tangents._updatable || CC.tangentsUpdatable), CC.uvs && DC.setVerticesData(AC.l.UVKind, CC.uvs, CC.uvs._updatable || CC.uvsUpdatable), CC.uvs2 && DC.setVerticesData(AC.l.UV2Kind, CC.uvs2, CC.uvs2._updatable || CC.uvs2Updatable), CC.uvs3 && DC.setVerticesData(AC.l.UV3Kind, CC.uvs3, CC.uvs3._updatable || CC.uvs3Updatable), CC.uvs4 && DC.setVerticesData(AC.l.UV4Kind, CC.uvs4, CC.uvs4._updatable || CC.uvs4Updatable), CC.uvs5 && DC.setVerticesData(AC.l.UV5Kind, CC.uvs5, CC.uvs5._updatable || CC.uvs5Updatable), CC.uvs6 && DC.setVerticesData(AC.l.UV6Kind, CC.uvs6, CC.uvs6._updatable || CC.uvs6Updatable), CC.colors && DC.setVerticesData(AC.l.ColorKind, aC.f.CheckColors4(CC.colors, CC.positions.length / 3), CC.colors._updatable), CC.matricesIndices)
            if (CC.matricesIndices._isExpanded || CC.matricesIndicesExpanded) delete CC.matricesIndices._isExpanded, delete CC.matricesIndicesExpanded, DC.setVerticesData(AC.l.MatricesIndicesKind, CC.matricesIndices, CC.matricesIndices._updatable || CC.matricesIndicesUpdatable);
            else {
              const lC = [];
              for (let DC = 0; DC < CC.matricesIndices.length; DC++) {
                const oC = CC.matricesIndices[DC];
                lC.push(255 & oC), lC.push((65280 & oC) >> 8), lC.push((16711680 & oC) >> 16), lC.push(oC >> 24 & 255)
              }
              DC.setVerticesData(AC.l.MatricesIndicesKind, lC, CC.matricesIndices._updatable || CC.matricesIndicesUpdatable)
            } if (CC.matricesIndicesExtra)
            if (CC.matricesIndicesExtraExpanded || CC.matricesIndicesExtra._isExpanded) delete CC.matricesIndices._isExpanded, delete CC.matricesIndicesExtraExpanded, DC.setVerticesData(AC.l.MatricesIndicesExtraKind, CC.matricesIndicesExtra, CC.matricesIndicesExtra._updatable || CC.matricesIndicesExtraUpdatable);
            else {
              const lC = [];
              for (let DC = 0; DC < CC.matricesIndicesExtra.length; DC++) {
                const oC = CC.matricesIndicesExtra[DC];
                lC.push(255 & oC), lC.push((65280 & oC) >> 8), lC.push((16711680 & oC) >> 16), lC.push(oC >> 24 & 255)
              }
              DC.setVerticesData(AC.l.MatricesIndicesExtraKind, lC, CC.matricesIndicesExtra._updatable || CC.matricesIndicesExtraUpdatable)
            } CC.matricesWeights && (iC._CleanMatricesWeights(CC, DC), DC.setVerticesData(AC.l.MatricesWeightsKind, CC.matricesWeights, CC.matricesWeights._updatable)), CC.matricesWeightsExtra && DC.setVerticesData(AC.l.MatricesWeightsExtraKind, CC.matricesWeightsExtra, CC.matricesWeights._updatable), DC.setIndices(CC.indices, null)
        }
        if (CC.PU) {
          DC.PU = [];
          for (let lC = 0; lC < CC.PU.length; lC++) {
            const oC = CC.PU[lC];
            KC.d.AddToMesh(oC.materialIndex, oC.verticesStart, oC.verticesCount, oC.indexStart, oC.indexCount, DC)
          }
        }
        DC._shouldGenerateFlatShading && (DC.convertToFlatShadedMesh(), DC._shouldGenerateFlatShading = !1), DC.computeWorldMatrix(!0), lC.onMeshImportedObservable.notifyObservers(DC)
      }
      static _CleanMatricesWeights(CC, DC) {
        const lC = .001;
        if (!LC.d.CleanBoneMatrixWeights) return;
        let oC;
        if (!(CC.skeletonId > -1)) return;
        {
          const lC = DC.YV().getLastSkeletonById(CC.skeletonId);
          if (!lC) return;
          oC = lC.bones.length
        }
        const aC = DC.getVerticesData(AC.l.MatricesIndicesKind),
          PC = DC.getVerticesData(AC.l.MatricesIndicesExtraKind),
          KC = CC.matricesWeights,
          vC = CC.matricesWeightsExtra,
          bC = CC.numBoneInfluencer,
          cC = KC.length;
        for (let AC = 0; AC < cC; AC += 4) {
          let CC = 0,
            DC = -1;
          for (let oC = 0; oC < 4; oC++) {
            const aC = KC[AC + oC];
            CC += aC, aC < lC && DC < 0 && (DC = oC)
          }
          if (vC)
            for (let oC = 0; oC < 4; oC++) {
              const aC = vC[AC + oC];
              CC += aC, aC < lC && DC < 0 && (DC = oC + 4)
            }
          if ((DC < 0 || DC > bC - 1) && (DC = bC - 1), CC > lC) {
            const DC = 1 / CC;
            for (let CC = 0; CC < 4; CC++) KC[AC + CC] *= DC;
            if (vC)
              for (let CC = 0; CC < 4; CC++) vC[AC + CC] *= DC
          } else DC >= 4 ? (vC[AC + DC - 4] = 1 - CC, PC[AC + DC - 4] = oC) : (KC[AC + DC] = 1 - CC, aC[AC + DC] = oC)
        }
        DC.setVerticesData(AC.l.MatricesIndicesKind, aC), CC.matricesWeightsExtra && DC.setVerticesData(AC.l.MatricesIndicesExtraKind, PC)
      }
      static Parse(CC, DC, lC) {
        const aC = new iC(CC.id, DC, void 0, CC.updatable);
        return aC._loadedUniqueId = CC.uniqueId, hC.d && hC.d.AddTagsTo(aC, CC.tags), CC.delayLoadingFile ? (aC.delayLoadState = 4, aC.delayLoadingFile = lC + CC.delayLoadingFile, aC._boundingInfo = new vC.d(oC.k.FromArray(CC.boundingBoxMinimum), oC.k.FromArray(CC.boundingBoxMaximum)), aC._delayInfo = [], CC.hasUVs && aC._delayInfo.push(AC.l.UVKind), CC.hasUVs2 && aC._delayInfo.push(AC.l.UV2Kind), CC.hasUVs3 && aC._delayInfo.push(AC.l.UV3Kind), CC.hasUVs4 && aC._delayInfo.push(AC.l.UV4Kind), CC.hasUVs5 && aC._delayInfo.push(AC.l.UV5Kind), CC.hasUVs6 && aC._delayInfo.push(AC.l.UV6Kind), CC.hasColors && aC._delayInfo.push(AC.l.ColorKind), CC.hasMatricesIndices && aC._delayInfo.push(AC.l.MatricesIndicesKind), CC.hasMatricesWeights && aC._delayInfo.push(AC.l.MatricesWeightsKind), aC._delayLoadingFunction = PC.e.ImportVertexData) : PC.e.ImportVertexData(CC, aC), DC.pushGeometry(aC, !0), aC
      }
    }
  },
  42998: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => cC,
      g: () => QC
    });
    var oC = lC(39144),
      aC = lC(40814),
      PC = lC(42968),
      AC = lC(42942),
      KC = lC(40806),
      LC = lC(42975),
      vC = lC(42704),
      bC = lC(39182);
    class cC extends PC.c {
      constructor(CC, DC) {
        super(CC, DC.YV()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, DC.cDC(this), this._sourceMesh = DC, this._unIndexed = DC._unIndexed, this.position.mF(DC.position), this.rotation.mF(DC.rotation), this.xc.mF(DC.xc), DC.rotationQuaternion && (this.rotationQuaternion = DC.rotationQuaternion.clone()), this.animations = DC.animations.slice();
        for (const lC of DC.getAnimationRanges()) null != lC && this.createAnimationRange(lC.name, lC.from, lC.to);
        if (this.infiniteDistance = DC.infiniteDistance, this.setPivotMatrix(DC.getPivotMatrix()), DC.skeleton || DC.morphTargetManager || !DC.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const CC = DC.cW();
          this.buildBoundingInfo(CC.minimum, CC.maximum)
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
      set receiveShadows(CC) {
        this._sourceMesh?.receiveShadows !== CC && aC.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(CC) {
        this._sourceMesh?.material !== CC && aC.c.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(CC) {
        this._sourceMesh?.visibility !== CC && aC.c.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(CC) {
        this._sourceMesh?.skeleton !== CC && aC.c.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(CC) {
        this._sourceMesh && CC !== this._sourceMesh.renderingGroupId && aC.c.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(CC) {
        this._sourceMesh && CC !== this._sourceMesh.meshBlendingTag && aC.c.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get xLC() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(CC) {
        return this._sourceMesh.createInstance(CC)
      }
      isReady() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(CC, !0)
      }
      getVerticesData(CC, DC, lC) {
        return this._sourceMesh.getVerticesData(CC, DC, lC)
      }
      copyVerticesData(CC, DC) {
        this._sourceMesh.copyVerticesData(CC, DC)
      }
      getVertexBuffer(CC, DC) {
        return this._sourceMesh.getVertexBuffer(CC, DC)
      }
      setVerticesData(CC, DC, lC, oC) {
        return this.xLC && this.xLC.setVerticesData(CC, DC, lC, oC), this.xLC
      }
      updateVerticesData(CC, DC, lC, oC) {
        return this.xLC && this.xLC.updateVerticesData(CC, DC, lC, oC), this.xLC
      }
      setIndices(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.xLC && this.xLC.setIndices(CC, DC), this.xLC
      }
      isVerticesDataPresent(CC) {
        return this._sourceMesh.isVerticesDataPresent(CC)
      }
      VaC() {
        return this._sourceMesh.VaC()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let CC, DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          lC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.cW().isLocked) return this;
        CC = "object" === typeof DC ? DC : {
          applySkeleton: DC,
          applyMorph: lC
        };
        const oC = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(CC, null, vC.l.PositionKind), oC), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(CC, DC) {
        if (super._activate(CC, DC), this._sourceMesh.PU || aC.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, CC), DC) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== LC.g.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new oC.d);
          const CC = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, oC.g.tQ[7].mF(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.mF(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.mF(oC.g.tQ[7]), this._currentLOD._masterMesh = CC, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get lH() {
        return !0
      }
      getLOD(CC) {
        if (!CC) return this;
        const DC = this.xLC.getLODLevels();
        if (DC && 0 !== DC.length) {
          const DC = this.cW();
          this._currentLOD = this.xLC.getLOD(CC, DC.YKC)
        } else this._currentLOD = this.xLC;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(CC) {
        return this.xLC._preActivateForIntermediateRendering(CC)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.PU)
          for (let CC = 0; CC < this._sourceMesh.PU.length; CC++) this._sourceMesh.PU[CC].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.cW().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const oC = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(CC);
        if (KC.c.DeepCopy(this, oC, ["name", "PU", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "xLC", "lH", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "ELC", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "tLC", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), DC && (oC.parent = DC), !lC)
          for (let aC = 0; aC < this.YV().meshes.length; aC++) {
            const CC = this.YV().meshes[aC];
            CC.parent === this && CC.clone(CC.name, oC)
          }
        return oC.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(oC), oC
      }
      dispose(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.kDC(this), super.dispose(CC, DC)
      }
      _serializeAsParent(CC) {
        super._serializeAsParent(CC), CC.parentId = this._sourceMesh.uniqueId, CC.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const oC = this.clone("Clone of " + (this.name || this.id), CC || this.parent, !0, DC && DC.newSourcedMesh);
        oC && lC && lC(this, oC);
        for (const aC of this.getChildTransformNodes(!0)) aC.instantiateHierarchy(oC, DC, lC);
        return oC
      }
    }
    let hC = !1;

    function kC(CC, DC, lC, oC, aC) {
      for (let PC = 0; PC < DC.length; PC++) {
        const AC = CC[DC[PC]] ?? 0,
          KC = aC + lC[PC];
        AC.toArray ? AC.toArray(oC, KC) : AC.copyToArray ? AC.copyToArray(oC, KC) : oC[KC] = AC
      }
    }

    function QC() {
      hC || (hC = !0, AC.b._instancedMeshFactory = (CC, DC) => {
        const lC = new cC(CC, DC);
        if (DC.vW) {
          lC.vW = {};
          for (const CC in DC.vW) lC.vW[CC] = DC.vW[CC]
        }
        return lC
      }, AC.b.prototype.oW = function(CC, DC) {
        if (!this.vW) {
          this.vW = {};
          for (const CC of this.instances) CC.vW = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.eQ().getCaps().vertexArrayObject ? {} : void 0
        }), this.vW[CC] = null, this._userInstancedBuffersStorage.strides[CC] = DC;
        const lC = this._userInstancedBuffersStorage;
        lC.interleavedKinds = [], lC.interleavedOffsets = [], lC.interleavedRowStride = 0;
        for (const oC in lC.strides) lC.interleavedKinds.push(oC), lC.interleavedOffsets.push(lC.interleavedRowStride), lC.interleavedRowStride += lC.strides[oC];
        lC.interleavedData = new Float32Array(32 * lC.interleavedRowStride);
        for (const oC in lC.interleavedBuffers) lC.interleavedBuffers[oC].buffer.dispose();
        lC.interleavedBuffers = {}, lC.vertexBuffers[CC] = null;
        for (const oC of this.instances) oC.vW[CC] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, AC.b.prototype._processInstancedBuffers = function(CC, DC) {
        const lC = this._userInstancedBuffersStorage,
          oC = lC.interleavedRowStride;
        if (!oC) return;
        const aC = CC ? CC.length : 0,
          PC = (aC + 1) * oC;
        let AC = lC.interleavedData;
        if (AC.length < PC) {
          let CC = AC.length;
          for (; CC < PC;) CC *= 2;
          AC = lC.interleavedData = new Float32Array(CC)
        }
        const KC = lC.interleavedKinds,
          LC = lC.interleavedOffsets;
        let bC = 0;
        DC && (kC(this.vW, KC, LC, AC, bC), bC += oC);
        for (let vC = 0; vC < aC; vC++) kC(CC[vC].vW, KC, LC, AC, bC), bC += oC;
        let cC = "shared",
          hC = lC.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (cC = this._instanceDataStorage.engine.currentRenderPassId, lC.renderPasses || (lC.renderPasses = {}), lC.renderPasses[cC] || (lC.renderPasses[cC] = {}), hC = lC.renderPasses[cC]);
        const QC = lC.interleavedBuffers[cC];
        let rC = !QC || QC.data !== AC;
        for (let vC = 0; !rC && vC < KC.length; vC++) rC = !hC[KC[vC]];
        if (!rC) return void QC.buffer.updateDirectly(AC, 0);
        QC?.buffer.dispose();
        const yC = new vC.b(this.eQ(), AC, !0, oC, !1, !0);
        for (let vC = 0; vC < KC.length; vC++) {
          const CC = KC[vC],
            DC = yC.createVertexBuffer(CC, LC[vC], lC.strides[CC]);
          DC.hashCode += DC.byteOffset * 2 ** 24, hC[CC] = DC
        }
        lC.interleavedBuffers[cC] = {
          buffer: yC,
          data: AC
        }, this._invalidateInstanceVertexArrayObject()
      }, AC.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const CC in this._userInstancedBuffersStorage.vertexArrayObjects) this.eQ().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[CC]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, AC.b.prototype._disposeInstanceSpecificData = function() {
        for (const DC in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[DC].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const DC in this.vW) this._userInstancedBuffersStorage.vertexBuffers[DC] && this._userInstancedBuffersStorage.vertexBuffers[DC].dispose();
        const CC = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (CC) {
          for (const DC in CC) CC[DC].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.vW = {}
      }, (0, bC.f)("BABYLON.InstancedMesh", cC))
    }
  },
  42942: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => YC,
      f: () => pC,
      j: () => HC
    });
    var oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC = lC(39174),
      XC = lC(42651),
      RC = lC(42585),
      EC = lC(40806),
      xC = lC(42562),
      nC = lC(42947),
      wC = lC(42756),
      uC = lC(39144),
      jC = lC(39268),
      SC = lC(42763),
      BC = lC(42704),
      sC = lC(42951),
      ZC = lC(42954),
      UC = lC(42968),
      TC = lC(42848),
      dC = lC(42843),
      MC = lC(42910),
      IC = lC(42979),
      eC = lC(42961),
      qC = lC(42557),
      tC = lC(40814),
      FC = lC(39182),
      JC = lC(42405),
      OC = lC(42721);
    class VC {
      constructor(CC, DC) {
        this.distanceOrScreenCoverage = CC, this.mesh = DC
      }
    }
    class HC {}
    class WC {
      constructor() {
        this.batchCache = new fC(this), this.batchCacheReplacementModeInFrozenMode = new fC(this), this.instancesBufferSize = 2048
      }
    }
    class mC {
      constructor() {
        this.renderPasses = {}
      }
    }
    class fC {
      constructor(CC) {
        this.parent = CC, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class GC {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class gC {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const zC = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class YC extends UC.c {
      static _GetDefaultSideOrientation(CC) {
        return CC || YC.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(CC) {
        this._internalMeshDataInfo._useLODScreenCoverage = CC, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(CC) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== CC && (CC && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(BC.l.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(BC.l.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = CC, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new iC.c), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new iC.c), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new iC.c), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new iC.c), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new iC.c), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(CC) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(CC)
      }
      get ELC() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(CC) {
        this._internalMeshDataInfo._forcedInstanceCount = CC
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(CC) {
        this._internalMeshDataInfo._sideOrientation = CC, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === CC || !this._scene.useRightHandedSystem && 0 === CC
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(CC) {
        this.sideOrientation = CC, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(CC) {
        this._internalMeshDataInfo._overrideRenderingFillMode = CC
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(CC) {
        CC && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (CC.sideOrientation = null), this._setMaterial(CC)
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
      set isUnIndexed(CC) {
        this._unIndexed !== CC && (this._unIndexed = CC, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const CC = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return CC ? CC.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const CC = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return CC ? CC.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(CC) {
        this._instanceDataStorage.manualUpdate = CC
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(CC) {
        this._instanceDataStorage.previousManualUpdate = CC
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(CC) {
        this._instanceDataStorage.forceMatrixUpdates = CC
      }
      _copySource(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aC = this.YV();
        if (CC._geometry && CC._geometry.applyToMesh(this), EC.c.DeepCopy(CC, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "ELC", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "lH", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "tLC", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = CC, aC.useClonedMeshMap && (CC._internalMeshDataInfo.meshMap || (CC._internalMeshDataInfo.meshMap = {}), CC._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = CC._originalBuilderSideOrientation, this._creationDataStorage = CC._creationDataStorage, CC._ranges) {
          const DC = CC._ranges;
          for (const CC in DC) Object.prototype.hasOwnProperty.call(DC, CC) && DC[CC] && this.createAnimationRange(CC, DC[CC].from, DC[CC].to)
        }
        if (CC.metadata && CC.metadata.clone ? this.metadata = CC.metadata.clone() : this.metadata = CC.metadata, this._internalMetadata = CC._internalMetadata, this.meshBlendingTag = CC.meshBlendingTag, xC.d && xC.d.HasTags(CC) && xC.d.AddTagsTo(this, xC.d.GetTags(CC, !0)), this.fn(CC.isEnabled(!1)), this.parent = CC.parent, this.setPivotMatrix(CC.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + CC.id, this.material = CC.material, !DC) {
          const aC = CC.getDescendants(!0);
          for (let CC = 0; CC < aC.length; CC++) {
            const PC = aC[CC];
            PC._isMesh ? (zC.parent = this, zC.doNotCloneChildren = DC, zC.clonePhysicsImpostor = lC, zC.cloneThinInstances = oC, PC.clone(this.name + "." + PC.name, zC)) : PC.clone && PC.clone(this.name + "." + PC.name, this)
          }
        }
        if (CC.morphTargetManager && (this.morphTargetManager = CC.morphTargetManager), (0, JC.e)(aC.getPhysicsEngine)) {
          const DC = aC.getPhysicsEngine();
          if (lC && DC)
            if (1 === DC.getPluginVersion()) {
              const lC = DC.getImpostorForPhysicsObject(CC);
              lC && (this.physicsImpostor = lC.clone(this))
            } else 2 === DC.getPluginVersion() && CC.physicsBody && CC.physicsBody.clone(this)
        }
        for (let PC = 0; PC < aC.KU.length; PC++) {
          const DC = aC.KU[PC];
          DC.emitter === CC && DC.clone(DC.name, this)
        }
        if (this.skeleton = CC.skeleton, oC && (CC._thinInstanceDataStorage.matrixData ? (this.wDC("matrix", new Float32Array(CC._thinInstanceDataStorage.matrixData), 16, !CC._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = CC._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = CC._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = CC._thinInstanceDataStorage.matrixBufferSize, CC._userThinInstanceBuffersStorage)) {
          const DC = CC._userThinInstanceBuffersStorage;
          for (const CC in DC.data) this.wDC(CC, new Float32Array(DC.data[CC]), DC.strides[CC], !DC.vertexBuffers?.[CC]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[CC] = DC.sizes[CC]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(CC) {
        let DC, lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          PC = arguments.length > 4 ? arguments[4] : void 0,
          AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(CC, lC), this._internalMeshDataInfo = new gC, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new GC, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = YC.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, lC = this.YV(), this._instanceDataStorage = new mC, this._instanceDataStorage.engine = lC.eQ(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new WC), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (CC, DC, lC) => {
          CC && lC && (this._uniformBuffer ? this.transferToEffect(DC) : lC.bindOnlyWorldMatrix(DC))
        };
        let KC = !1;
        if (oC && void 0 === oC._addToSceneRootNodes) {
          const CC = oC;
          DC = CC.parent ?? null, aC = CC.source ?? null, PC = CC.doNotCloneChildren ?? !1, AC = CC.clonePhysicsImpostor ?? !0, KC = CC.cloneThinInstances ?? !1
        } else DC = oC;
        aC && this._copySource(aC, PC, AC, KC), null !== DC && (this.parent = DC), this._instanceDataStorage.hardwareInstancedRendering = this.eQ().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = CC => {
          CC.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new iC.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), aC && aC.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const oC = 0 === this.getTotalVertices() || DC && DC.doNotInstantiate && (!0 === DC.doNotInstantiate || DC.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), CC || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        oC.parent = CC || this.parent, oC.position = this.position.clone(), oC.xc = this.xc.clone(), this.rotationQuaternion ? oC.rotationQuaternion = this.rotationQuaternion.clone() : oC.rotation = this.rotation.clone(), lC && lC(this, oC);
        for (const aC of this.getChildTransformNodes(!0)) "InstancedMesh" === aC.getClassName() && "Mesh" === oC.getClassName() && aC.xLC === this ? aC.instantiateHierarchy(oC, {
          doNotInstantiate: DC && DC.doNotInstantiate || !1,
          newSourcedMesh: oC
        }, lC) : aC.instantiateHierarchy(oC, DC, lC);
        return oC
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(CC) {
        let DC = super.toString(CC);
        if (DC += ", n vertices: " + this.getTotalVertices(), DC += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let lC = 0; lC < this.animations.length; lC++) DC += ", animation[0]: " + this.animations[lC].toString(CC);
        if (CC)
          if (this._geometry) {
            const CC = this.VaC(),
              lC = this.getVerticesData(BC.l.PositionKind);
            lC && CC && (DC += ", flat shading: " + (lC.length / 3 === CC.length ? "YES" : "NO"))
          } else DC += ", flat shading: UNKNOWN";
        return DC
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const CC of this.instances) CC._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const CC = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((DC, lC) => DC.distanceOrScreenCoverage < lC.distanceOrScreenCoverage ? CC : DC.distanceOrScreenCoverage > lC.distanceOrScreenCoverage ? -CC : 0))
      }
      addLODLevel(CC, DC) {
        if (DC && DC._masterMesh) return tC.c.Warn("You cannot use a mesh as LOD level twice"), this;
        const lC = new VC(CC, DC);
        return this._internalMeshDataInfo._LODLevels.push(lC), DC && (DC._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(CC) {
        const DC = this._internalMeshDataInfo;
        for (let lC = 0; lC < DC._LODLevels.length; lC++) {
          const oC = DC._LODLevels[lC];
          if (oC.distanceOrScreenCoverage === CC) return oC.mesh
        }
        return null
      }
      removeLODLevel(CC) {
        const DC = this._internalMeshDataInfo;
        for (let lC = 0; lC < DC._LODLevels.length; lC++) DC._LODLevels[lC].mesh === CC && (DC._LODLevels.splice(lC, 1), CC && (CC._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(CC, DC) {
        const lC = this._internalMeshDataInfo;
        if (!lC._LODLevels || 0 === lC._LODLevels.length) return this;
        const oC = DC || this.cW().YKC,
          aC = CC.mode === wC.d.ORTHOGRAPHIC_CAMERA ? CC.minZ : oC.centerWorld.subtract(CC.globalPosition).length();
        let PC = aC,
          AC = 1;
        if (lC._useLODScreenCoverage) {
          const DC = CC.screenArea;
          let lC = oC.radiusWorld * CC.minZ / aC;
          lC = lC * lC * Math.PI, PC = lC / DC, AC = -1
        }
        if (AC * lC._LODLevels[lC._LODLevels.length - 1].distanceOrScreenCoverage > AC * PC) return this.onLODLevelSelection && this.onLODLevelSelection(PC, this, this), this;
        for (let KC = 0; KC < lC._LODLevels.length; KC++) {
          const CC = lC._LODLevels[KC];
          if (AC * CC.distanceOrScreenCoverage < AC * PC) {
            if (CC.mesh) {
              if (4 === CC.mesh.delayLoadState) return CC.mesh._checkDelayState(), this;
              if (2 === CC.mesh.delayLoadState) return this;
              CC.mesh._preActivate(), CC.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(PC, this, CC.mesh), CC.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(PC, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(CC, DC, lC, oC) {
        if (!this._geometry) return null;
        let aC = oC ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[CC]?.getFloatData(this.instances.length + 1, lC || DC && 1 !== this._geometry.meshes.length);
        return aC || (aC = this._geometry.getVerticesData(CC, DC, lC)), aC
      }
      copyVerticesData(CC, DC) {
        this._geometry && this._geometry.copyVerticesData(CC, DC)
      }
      getVertexBuffer(CC, DC) {
        return this._geometry ? (DC ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[CC]) ?? this._geometry.getVertexBuffer(CC) : null
      }
      isVerticesDataPresent(CC, DC) {
        return this._geometry ? !DC && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[CC] || this._geometry.isVerticesDataPresent(CC) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(CC)
      }
      isVertexBufferUpdatable(CC, DC) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(CC);
        if (!DC) {
          const DC = this._userInstancedBuffersStorage?.vertexBuffers[CC];
          if (DC) return DC.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(CC)
      }
      getVerticesDataKinds(CC) {
        if (!this._geometry) {
          const CC = [];
          if (this._delayInfo)
            for (const DC of this._delayInfo) CC.push(DC);
          return CC
        }
        const DC = this._geometry.getVerticesDataKinds();
        if (!CC && this._userInstancedBuffersStorage)
          for (const lC in this._userInstancedBuffersStorage.vertexBuffers) - 1 === DC.indexOf(lC) && DC.push(lC);
        return DC
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      VaC(CC, DC) {
        return this._geometry ? this._geometry.VaC(CC, DC) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(CC)) return !1;
        if (!this.PU || 0 === this.PU.length) return !0;
        if (!CC) return !0;
        const lC = this.eQ(),
          oC = this.YV(),
          aC = DC || lC.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const PC = this.material || oC.defaultMaterial;
        if (PC)
          if (PC._storeEffectOnSubMeshes)
            for (const KC of this.PU) {
              const CC = KC.OQ();
              if (CC)
                if (CC._storeEffectOnSubMeshes) {
                  if (!CC.isReadyForSubMesh(this, KC, aC)) return !1
                } else if (!CC.isReady(this, aC)) return !1
            } else if (!PC.isReady(this, aC)) return !1;
        const AC = lC.currentRenderPassId;
        for (const KC of this.lightSources) {
          const CC = KC.getShadowGenerators();
          if (!CC) continue;
          const DC = CC.values();
          for (let oC = DC.next(); !0 !== oC.done; oC = DC.next()) {
            const CC = oC.value;
            if (CC && (!CC.getShadowMap()?.renderList || CC.getShadowMap()?.renderList && -1 !== CC.getShadowMap()?.renderList?.indexOf(this))) {
              const DC = CC.getShadowMap().renderPassIds ?? [lC.currentRenderPassId];
              for (let oC = 0; oC < DC.length; ++oC) {
                lC.currentRenderPassId = DC[oC];
                for (const DC of this.PU)
                  if (!CC.isReady(DC, aC, DC.OQ()?.needAlphaBlendingForMesh(this) ?? !1)) return lC.currentRenderPassId = AC, !1
              }
              lC.currentRenderPassId = AC
            }
          }
        }
        for (const KC of this._internalMeshDataInfo._LODLevels)
          if (KC.mesh && !KC.mesh.isReady(aC)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      VQ() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(CC) {
        this._instanceDataStorage.overridenInstanceCount = CC
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const CC = this._instanceDataStorage.engine.currentRenderPassId;
        let DC = this._instanceDataStorage.renderPasses[CC];
        return DC || (DC = new WC, this._instanceDataStorage.renderPasses[CC] = DC), DC
      }
      _preActivate() {
        const CC = this._internalMeshDataInfo,
          DC = this.YV().getRenderId();
        return CC._preActivateId === DC || (CC._preActivateId = DC, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(CC) {
        const DC = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return DC.visibleInstances && (DC.visibleInstances.intermediateDefaultRenderId = CC), this
      }
      _registerInstanceForRenderId(CC, DC) {
        const lC = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return lC.visibleInstances || (lC.visibleInstances = {
          defaultRenderId: DC,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), lC.visibleInstances[DC] || (void 0 === lC.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete lC.visibleInstances[lC.previousRenderId], lC.previousRenderId = DC, lC.visibleInstances[DC] = new Array), lC.visibleInstances[DC].push(CC), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.JQ || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let CC, DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          lC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.cW().isLocked) return this;
        CC = "object" === typeof DC ? DC : {
          applySkeleton: DC,
          applyMorph: lC
        };
        const oC = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(CC, null, BC.l.PositionKind), oC), this
      }
      _createGlobalSubMesh(CC) {
        const DC = this.getTotalVertices();
        if (!DC || !this.VaC()) return null;
        if (this.PU && this.PU.length > 0) {
          const lC = this.VaC();
          if (!lC) return null;
          const oC = lC.length;
          let aC = !1;
          if (CC) aC = !0;
          else
            for (const CC of this.PU) {
              if (CC.indexStart + CC.indexCount > oC) {
                aC = !0;
                break
              }
              if (CC.verticesStart + CC.verticesCount > DC) {
                aC = !0;
                break
              }
            }
          if (!aC) return this.PU[0]
        }
        return this.releaseSubMeshes(), new TC.d(0, 0, DC, 0, this.getTotalIndices() || (this.isUnIndexed ? DC : 0), this)
      }
      subdivide(CC) {
        if (CC < 1) return;
        const DC = this.getTotalIndices();
        let lC = DC / CC | 0,
          oC = 0;
        for (; lC % 3 !== 0;) lC++;
        this.releaseSubMeshes();
        for (let aC = 0; aC < CC && !(oC >= DC); aC++) TC.d.CreateFromIndices(0, oC, oC + lC >= DC ? DC - oC : lC, this, void 0, !1), oC += lC;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(CC, DC, lC, oC);
        else {
          const oC = new sC.e;
          oC.set(DC, CC);
          const aC = this.YV();
          new ZC.d(ZC.d.RandomId(), aC, oC, lC, this)
        }
        return this
      }
      removeVerticesData(CC) {
        this._geometry && this._geometry.removeVerticesData(CC)
      }
      markVerticesDataAsUpdatable(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const lC = this.getVertexBuffer(CC);
        lC && lC.isUpdatable() !== DC && this.setVerticesData(CC, this.getVerticesData(CC), DC)
      }
      setVerticesBuffer(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = ZC.d.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(CC, lC, DC), this
      }
      updateVerticesData(CC, DC, lC, oC) {
        return this._geometry ? (oC ? (this.makeGeometryUnique(), this.updateVerticesData(CC, DC, lC, !1)) : this._geometry.updateVerticesData(CC, DC, lC), this) : this
      }
      updateMeshPositions(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const lC = this.getVerticesData(BC.l.PositionKind);
        if (!lC) return this;
        if (CC(lC), this.updateVerticesData(BC.l.PositionKind, lC, !1, !1), DC) {
          const CC = this.VaC(),
            DC = this.getVerticesData(BC.l.NormalKind);
          if (!DC) return this;
          sC.e.ComputeNormals(lC, CC, DC), this.updateVerticesData(BC.l.NormalKind, DC, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const CC = this._geometry,
          DC = this._geometry.copy(ZC.d.RandomId());
        return CC.releaseForMesh(this, !0), DC.applyToMesh(this), this
      }
      setIndexBuffer(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          aC = this._geometry;
        aC || (aC = new ZC.d(ZC.d.RandomId(), this.YV(), void 0, void 0, this)), aC.setIndexBuffer(CC, DC, lC, oC)
      }
      setIndices(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(CC, DC, lC, oC);
        else {
          const oC = new sC.e;
          oC.indices = CC;
          const aC = this.YV();
          new ZC.d(ZC.d.RandomId(), aC, oC, lC, this, DC)
        }
        return this
      }
      updateIndices(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(CC, DC, lC), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(CC, DC, lC) {
        let oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const aC = this.YV().eQ();
        let PC;
        if (this._unIndexed)
          if (this._getRenderingFillMode(lC) === dC.b.WireFrameFillMode) PC = CC._getLinesIndexBuffer(this.VaC(), aC);
          else PC = null;
        else switch (this._getRenderingFillMode(lC)) {
          case dC.b.PointFillMode:
            PC = null;
            break;
          case dC.b.WireFrameFillMode:
            PC = CC._getLinesIndexBuffer(this.VaC(), aC);
            break;
          default:
          case dC.b.TriangleFillMode:
            PC = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(DC, PC, oC)
      }
      _bindDirect(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(CC), lC && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const CC = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const DC in CC) this._userInstancedBuffersStorage.vertexBuffers[DC] = CC[DC]
          }
          this._geometry._bind(CC, DC, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(CC, DC);
        return this
      }
      _draw(CC, DC, lC) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const oC = this.YV().eQ(),
          aC = oC._currentMaterialContext,
          PC = aC && aC.useVertexPulling;
        return this._unIndexed && DC !== dC.b.WireFrameFillMode || DC == dC.b.PointFillMode ? oC.drawArraysType(DC, CC.verticesStart, CC.verticesCount, this.forcedInstanceCount || lC) : DC == dC.b.WireFrameFillMode ? oC.drawElementsType(DC, 0, CC._linesIndexCount, this.forcedInstanceCount || lC) : PC ? oC.drawArraysType(DC, CC.indexStart, CC.indexCount, this.forcedInstanceCount || lC) : oC.drawElementsType(DC, CC.indexStart, CC.indexCount, this.forcedInstanceCount || lC), this
      }
      registerBeforeRender(CC) {
        return this.onBeforeRenderObservable.add(CC), this
      }
      unregisterBeforeRender(CC) {
        return this.onBeforeRenderObservable.removeCallback(CC), this
      }
      registerAfterRender(CC) {
        return this.onAfterRenderObservable.add(CC), this
      }
      unregisterAfterRender(CC) {
        return this.onAfterRenderObservable.removeCallback(CC), this
      }
      _getInstancesRenderList(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (DC) return lC.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[CC] = !1, lC.batchCacheReplacementModeInFrozenMode.renderSelf[CC] = !0, lC.batchCacheReplacementModeInFrozenMode;
          if (lC.previousBatch) return lC.previousBatch
        }
        const oC = this.YV(),
          aC = oC._isInIntermediateRendering(),
          PC = aC ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          AC = lC.batchCache;
        if (AC.mustReturn = !1, AC.renderSelf[CC] = DC || !PC && this.isEnabled() && this.isVisible, AC.visibleInstances[CC] = null, lC.visibleInstances && !DC) {
          const DC = lC.visibleInstances,
            PC = oC.getRenderId(),
            KC = aC ? DC.intermediateDefaultRenderId : DC.defaultRenderId;
          AC.visibleInstances[CC] = DC[PC], !AC.visibleInstances[CC] && KC && (AC.visibleInstances[CC] = DC[KC])
        }
        return AC.hardwareInstancedRendering[CC] = !DC && this._instanceDataStorage.hardwareInstancedRendering && null !== AC.visibleInstances[CC] && void 0 !== AC.visibleInstances[CC], lC.previousBatch = AC, AC
      }
      _updateInstancedBuffers(CC, DC, lC, oC, aC, PC) {
        const AC = DC.visibleInstances[CC._id],
          KC = AC ? AC.length : 0,
          LC = DC.parent,
          vC = this._instanceDataStorage;
        let bC = LC.instancesBuffer,
          cC = LC.instancesPreviousBuffer,
          hC = 0,
          kC = 0;
        const QC = DC.renderSelf[CC._id],
          rC = this._scene.floatingOriginOffset,
          yC = !bC || lC !== LC.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !LC.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || vC.isFrozen && !yC) kC = (QC ? 1 : 0) + KC;
        else {
          const DC = this.getWorldMatrix();
          if (QC) {
            this._scene.needsPreviousWorldMatrices && (vC.masterMeshPreviousWorldMatrix ? (vC.masterMeshPreviousWorldMatrix.copyToArray(LC.instancesPreviousData, hC), vC.masterMeshPreviousWorldMatrix.mF(DC)) : (vC.masterMeshPreviousWorldMatrix = DC.clone(), vC.masterMeshPreviousWorldMatrix.copyToArray(LC.instancesPreviousData, hC))), DC.copyToArray(LC.instancesData, hC);
            const CC = DC.OaC();
            LC.instancesData[hC + 12] = CC[12] - rC.x, LC.instancesData[hC + 13] = CC[13] - rC.y, LC.instancesData[hC + 14] = CC[14] - rC.z, hC += 16, kC++
          }
          if (AC) {
            if (YC.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && CC.OQ()?.needAlphaBlendingForMesh(CC.getRenderingMesh())) {
              const CC = this._scene.activeCamera.globalPosition;
              for (let DC = 0; DC < AC.length; DC++) {
                const lC = AC[DC];
                lC._distanceToCamera = uC.k.Distance(lC.cW().YKC.centerWorld, CC)
              }
              AC.sort(((CC, DC) => CC._distanceToCamera > DC._distanceToCamera ? -1 : CC._distanceToCamera < DC._distanceToCamera ? 1 : 0))
            }
            for (let CC = 0; CC < AC.length; CC++) {
              const DC = AC[CC],
                lC = DC.getWorldMatrix();
              lC.copyToArray(LC.instancesData, hC), this._scene.needsPreviousWorldMatrices && (DC._previousWorldMatrix ? (DC._previousWorldMatrix.copyToArray(LC.instancesPreviousData, hC), DC._previousWorldMatrix.mF(lC)) : (DC._previousWorldMatrix = lC.clone(), DC._previousWorldMatrix.copyToArray(LC.instancesPreviousData, hC)));
              const oC = lC.OaC();
              LC.instancesData[hC + 12] = oC[12] - rC.x, LC.instancesData[hC + 13] = oC[13] - rC.y, LC.instancesData[hC + 14] = oC[14] - rC.z, hC += 16, kC++
            }
          }
        }
        if (yC) {
          let CC;
          if (bC && bC.dispose(), cC && cC.dispose(), bC = new BC.b(oC, LC.instancesData, !0, 16, !1, !0), LC.instancesBuffer = bC, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.eQ().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) CC = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const DC = this._instanceDataStorage.engine.currentRenderPassId;
            CC = this._userInstancedBuffersStorage.renderPasses[DC], CC || (this._userInstancedBuffersStorage.renderPasses[DC] = CC = {})
          }
          CC.world0 = bC.createVertexBuffer("world0", 0, 4), CC.world1 = bC.createVertexBuffer("world1", 4, 4), CC.world2 = bC.createVertexBuffer("world2", 8, 4), CC.world3 = bC.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (cC = new BC.b(oC, LC.instancesPreviousData, !0, 16, !1, !0), LC.instancesPreviousBuffer = cC, CC.previousWorld0 = cC.createVertexBuffer("previousWorld0", 0, 4), CC.previousWorld1 = cC.createVertexBuffer("previousWorld1", 4, 4), CC.previousWorld2 = cC.createVertexBuffer("previousWorld2", 8, 4), CC.previousWorld3 = cC.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (bC.updateDirectly(LC.instancesData, 0, kC), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || cC.updateDirectly(LC.instancesPreviousData, 0, kC));
        this._processInstancedBuffers(AC, QC), PC && void 0 !== aC && (this.YV()._activeIndices.addCount(CC.indexCount * kC, !1), oC._currentDrawContext && (oC._currentDrawContext.useInstancing = !0), this._bind(CC, PC, aC), this._draw(CC, aC, kC)), !this._scene.needsPreviousWorldMatrices || yC || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || cC.updateDirectly(LC.instancesData, 0, kC)
      }
      _renderWithInstances(CC, DC, lC, oC, aC) {
        const PC = lC.visibleInstances[CC._id],
          AC = PC ? PC.length : 0,
          KC = lC.parent,
          LC = KC.instancesBufferSize,
          vC = 16 * (AC + 1) * 4;
        for (; KC.instancesBufferSize < vC;) KC.instancesBufferSize *= 2;
        return KC.instancesData && LC == KC.instancesBufferSize || (KC.instancesData = new Float32Array(KC.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !KC.instancesPreviousData || LC != KC.instancesBufferSize) && (KC.instancesPreviousData = new Float32Array(KC.instancesBufferSize / 4)), this._updateInstancedBuffers(CC, lC, LC, aC, DC, oC), aC.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(CC, DC, lC, oC) {
        const aC = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.YV()._activeIndices.addCount(CC.indexCount * aC, !1), oC._currentDrawContext && (oC._currentDrawContext.useInstancing = !0), this._bind(CC, lC, DC), this._draw(CC, DC, aC), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, aC) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), oC.unbindInstanceAttributes()
      }
      _processInstancedBuffers(CC, DC) {}
      _processRendering(CC, DC, lC, oC, aC, PC, AC, KC) {
        const LC = this.YV(),
          vC = LC.eQ();
        if (oC = this._getRenderingFillMode(oC), PC && DC.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(DC, oC, lC, vC), this;
        if (PC) this._renderWithInstances(DC, oC, aC, lC, vC);
        else {
          vC._currentDrawContext && (vC._currentDrawContext.useInstancing = !1);
          let lC = 0;
          aC.renderSelf[DC._id] && (AC && AC(!1, CC.getWorldMatrix(), KC), lC++, this._draw(DC, oC, this._instanceDataStorage.overridenInstanceCount));
          const PC = aC.visibleInstances[DC._id];
          if (PC) {
            const CC = PC.length;
            lC += CC;
            for (let lC = 0; lC < CC; lC++) {
              const CC = PC[lC].getWorldMatrix();
              AC && AC(!0, CC, KC), this._draw(DC, oC)
            }
          }
          LC._activeIndices.addCount(DC.indexCount * lC, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        CC?.instancesBuffer && (DC && CC.instancesBuffer.dispose(), CC.instancesBuffer = null), CC?.instancesPreviousBuffer && (DC && CC.instancesPreviousBuffer.dispose(), CC.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const DC in this._instanceDataStorage.renderPasses) {
          const lC = this._instanceDataStorage.renderPasses[DC];
          this._disposeInstanceDataStorageRenderPass(lC, CC)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, CC), this._userInstancedBuffersStorage) {
          for (const DC in this._userInstancedBuffersStorage.vertexBuffers) {
            const lC = this._userInstancedBuffersStorage.vertexBuffers[DC];
            lC && (CC && lC.dispose(), this._userInstancedBuffersStorage.vertexBuffers[DC] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(CC)
      }
      _releaseRenderPassId(CC) {
        const DC = this._instanceDataStorage.renderPasses[CC];
        if (DC && (this._disposeInstanceDataStorageRenderPass(DC, !0), delete this._instanceDataStorage.renderPasses[CC]), this._userInstancedBuffersStorage?.renderPasses) {
          const DC = this._userInstancedBuffersStorage.renderPasses[CC];
          if (DC)
            for (const CC in DC) DC[CC]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[CC]
        }
        const lC = this._userInstancedBuffersStorage?.interleavedBuffers;
        lC?.[CC] && (lC[CC].buffer.dispose(), delete lC[CC])
      }
      _freeze() {
        if (this.PU) {
          for (let CC = 0; CC < this.PU.length; CC++) this._getInstancesRenderList(CC);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const CC in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[CC].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(CC, DC, lC, oC) {
        let aC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const PC = this._scene.eQ(),
          AC = PC.currentRenderPassId;
        if (void 0 !== CC && (PC.currentRenderPassId = CC), oC)(!aC || aC && oC.isInFrustum(this._scene._frustumPlanes)) && this.render(oC, !!DC, lC);
        else
          for (let KC = 0; KC < this.PU.length; KC++) {
            const CC = this.PU[KC];
            (!aC || aC && CC.isInFrustum(this._scene._frustumPlanes)) && this.render(CC, !!DC, lC)
          }
        return void 0 !== CC && (PC.currentRenderPassId = AC), this
      }
      directRender() {
        if (!this.PU) return this;
        for (const CC of this.PU) this.render(CC, !1);
        return this
      }
      render(CC, DC, lC) {
        const oC = this.YV(),
          aC = oC.eQ();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const PC = oC.activeCameras?.length ?? 0,
          AC = PC > 1 && oC.activeCamera === oC.activeCameras[0] || PC <= 1,
          KC = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== aC.currentRenderPassId;
        if (AC && this._checkOcclusionQuery(KC) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const LC = this._getInstancesRenderList(CC._id, !!lC);
        if (LC.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let vC = 0,
          bC = null;
        this.ignoreCameraMaxZ && oC.activeCamera && !oC._isInIntermediateRendering() && (vC = oC.activeCamera.maxZ, bC = oC.activeCamera, oC.activeCamera.maxZ = 0, oC.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const cC = CC.getRenderingMesh(),
          hC = LC.hardwareInstancedRendering[CC._id] || cC.hasThinInstances || !!this._userInstancedBuffersStorage && !CC.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          kC = this._instanceDataStorage,
          QC = CC.OQ();
        if (!QC) return bC && (bC.maxZ = vC, oC.updateTransformMatrix(!0)), this;
        if (kC.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === QC) {
          if (QC._storeEffectOnSubMeshes && !CC._drawWrapper?._wasPreviouslyReady || !QC._storeEffectOnSubMeshes && !QC._getDrawWrapper()._wasPreviouslyReady) return bC && (bC.maxZ = vC, oC.updateTransformMatrix(!0)), this
        } else {
          if (QC._storeEffectOnSubMeshes) {
            if (!QC.isReadyForSubMesh(this, CC, hC)) return bC && (bC.maxZ = vC, oC.updateTransformMatrix(!0)), this
          } else if (!QC.isReady(this, hC)) return bC && (bC.maxZ = vC, oC.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = QC
        }
        if (DC) {
          const CC = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === CC.alphaModes.length) aC.setAlphaMode(CC.alphaMode);
          else
            for (let DC = 0; DC < CC.alphaModes.length; DC++) {
              const lC = CC.alphaModes[DC];
              aC.setAlphaMode(void 0 !== lC ? lC : 2, !1, DC)
            }
        }
        let rC;
        rC = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? CC._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const yC = rC?.effect ?? null;
        for (let wC = 0, uC = oC._beforeRenderingMeshStage; wC < uC.length; wC++) {
          uC[wC].action(this, CC, LC, yC)
        }
        if (!rC || !yC) return bC && (bC.maxZ = vC, oC.updateTransformMatrix(!0)), this;
        const iC = lC || this;
        let XC;
        if (!kC.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const CC = iC._getWorldMatrixDeterminant();
          XC = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), CC < 0 && (XC = XC === dC.b.ClockWiseSideOrientation ? dC.b.CounterClockWiseSideOrientation : dC.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = XC
        }
        const RC = this._internalMeshDataInfo._effectiveMaterial._preBind(rC, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && aC.setDepthWrite(!0);
        const EC = this._internalMeshDataInfo._effectiveMaterial,
          xC = EC.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), hC || this._bind(CC, yC, xC, !1);
        const nC = iC.getWorldMatrix();
        EC._storeEffectOnSubMeshes ? EC.bindForSubMesh(nC, this, CC) : EC.bind(nC, this);
        try {
          MC.d._BindAttachmentsForEffect(aC, yC) && (!EC.backFaceCulling && EC.separateCullingPass && (aC.setState(!0, EC.zOffset, !1, !RC, EC.cullBackFaces, EC.stencil, EC.zOffsetUnits), this._processRendering(this, CC, yC, xC, LC, hC, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), aC.setState(!0, EC.zOffset, !1, RC, EC.cullBackFaces, EC.stencil, EC.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(CC)), this._processRendering(this, CC, yC, xC, LC, hC, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          MC.d._RestoreAttachments(aC)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let wC = 0, uC = oC._afterRenderingMeshStage; wC < uC.length; wC++) {
          uC[wC].action(this, CC, LC, yC)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), bC && (bC.maxZ = vC, oC.updateTransformMatrix(!0)), 2 !== oC.performancePriority || kC.isFrozen || this._freeze(), this
      }
      _renderRunFollower(CC, DC) {
        const lC = this._scene,
          oC = lC._engine;
        if (oC.isWebGPU || CC._mesh !== this || 0 !== this.instances.length || this.render !== YC.prototype.render) return !1;
        const aC = CC.OQ();
        if (!aC || aC !== lC._cachedMaterial || void 0 === aC._canBindRunFollower) return !1;
        const PC = CC._drawWrapper,
          AC = PC?.effect;
        if (!AC || AC !== lC._cachedEffect || this.visibility !== lC._cachedVisibility || PC._forceRebindOnNextCall) return !1;
        const KC = this.hasThinInstances;
        if (!KC && this._userInstancedBuffersStorage) return !1;
        if (!PC._wasPreviouslyReady || PC._wasPreviouslyUsingInstances !== KC) return !1;
        const LC = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || lC._isInIntermediateRendering() || 0 !== lC._beforeRenderingMeshStage.length || 0 !== lC._afterRenderingMeshStage.length || LC._onBeforeRenderObservable?.hasObservers() || LC._onBeforeBindObservable?.hasObservers() || LC._onAfterRenderObservable?.hasObservers()) return !1;
        const vC = this.occlusionType;
        if (void 0 !== vC && vC !== UC.c.OCCLUSION_TYPE_NONE || !aC._canBindRunFollower(lC, oC, this, CC, AC)) return !1;
        const bC = this._internalAbstractMeshDataInfo,
          cC = bC._isActiveIntermediate;
        cC ? bC._isActiveIntermediate = !1 : bC._isActive = !1;
        const hC = lC.activeCameras?.length ?? 0;
        (hC > 1 && lC.activeCamera === lC.activeCameras[0] || hC <= 1) && this._checkOcclusionQuery(!1);
        const kC = this._getInstancesRenderList(CC._id);
        if (kC.mustReturn) return !0;
        if (!KC && !kC.renderSelf[CC._id]) return cC ? bC._isActiveIntermediate = !0 : bC._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (LC._effectiveMaterial = aC, DC)
          if (1 === aC.alphaModes.length) oC.setAlphaMode(aC.alphaMode);
          else
            for (let rC = 0; rC < aC.alphaModes.length; rC++) {
              const CC = aC.alphaModes[rC];
              oC.setAlphaMode(void 0 !== CC ? CC : 2, !1, rC)
            }
        if (aC.backFaceCulling || null !== aC.sideOrientation || aC._twoSidedLighting) {
          const CC = this._getWorldMatrixDeterminant();
          let DC = aC._getEffectiveOrientation(this);
          CC < 0 && (DC = DC === dC.b.ClockWiseSideOrientation ? dC.b.CounterClockWiseSideOrientation : dC.b.ClockWiseSideOrientation), LC._effectiveSideOrientation = DC
        }
        aC._preBind(PC, LC._effectiveSideOrientation), aC.forceDepthWrite && oC.setDepthWrite(!0);
        const QC = aC.fillMode;
        return KC || this._bind(CC, AC, QC, !1), aC._bindRunFollower(this.getWorldMatrix(), this, CC, AC), this._processRendering(this, CC, AC, QC, kC, KC, this._onBeforeDraw, aC), aC.unbind(), 2 === lC.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(BC.l.MatricesWeightsKind) && (this.isVerticesDataPresent(BC.l.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const CC = this.getVerticesData(BC.l.MatricesWeightsKind),
          DC = CC.length;
        for (let lC = 0; lC < DC; lC += 4) {
          const DC = CC[lC] + CC[lC + 1] + CC[lC + 2] + CC[lC + 3];
          if (0 === DC) CC[lC] = 1;
          else {
            const oC = 1 / DC;
            CC[lC] *= oC, CC[lC + 1] *= oC, CC[lC + 2] *= oC, CC[lC + 3] *= oC
          }
        }
        this.setVerticesData(BC.l.MatricesWeightsKind, CC)
      }
      _normalizeSkinWeightsAndExtra() {
        const CC = this.getVerticesData(BC.l.MatricesWeightsExtraKind),
          DC = this.getVerticesData(BC.l.MatricesWeightsKind),
          lC = DC.length;
        for (let oC = 0; oC < lC; oC += 4) {
          let lC = DC[oC] + DC[oC + 1] + DC[oC + 2] + DC[oC + 3];
          if (lC += CC[oC] + CC[oC + 1] + CC[oC + 2] + CC[oC + 3], 0 === lC) DC[oC] = 1;
          else {
            const aC = 1 / lC;
            DC[oC] *= aC, DC[oC + 1] *= aC, DC[oC + 2] *= aC, DC[oC + 3] *= aC, CC[oC] *= aC, CC[oC + 1] *= aC, CC[oC + 2] *= aC, CC[oC + 3] *= aC
          }
        }
        this.setVerticesData(BC.l.MatricesWeightsKind, DC), this.setVerticesData(BC.l.MatricesWeightsKind, CC)
      }
      validateSkinning() {
        const CC = this.getVerticesData(BC.l.MatricesWeightsExtraKind),
          DC = this.getVerticesData(BC.l.MatricesWeightsKind);
        if (null === DC || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          Pc: "not skinned"
        };
        const lC = DC.length;
        let oC = 0,
          aC = 0,
          PC = 0,
          AC = 0;
        const KC = null === CC ? 4 : 8,
          LC = [];
        for (let kC = 0; kC <= KC; kC++) LC[kC] = 0;
        for (let kC = 0; kC < lC; kC += 4) {
          let lC = DC[kC],
            vC = lC,
            bC = 0 === vC ? 0 : 1;
          for (let aC = 1; aC < KC; aC++) {
            const PC = aC < 4 ? DC[kC + aC] : CC[kC + aC - 4];
            PC > lC && oC++, 0 !== PC && bC++, vC += PC, lC = PC
          }
          if (LC[bC]++, bC > PC && (PC = bC), 0 === vC) aC++;
          else {
            const lC = 1 / vC;
            let oC = 0;
            for (let aC = 0; aC < KC; aC++) oC += aC < 4 ? Math.abs(DC[kC + aC] - DC[kC + aC] * lC) : Math.abs(CC[kC + aC - 4] - CC[kC + aC - 4] * lC);
            oC > .001 && AC++
          }
        }
        const vC = this.skeleton.bones.length,
          bC = this.getVerticesData(BC.l.MatricesIndicesKind),
          cC = this.getVerticesData(BC.l.MatricesIndicesExtraKind);
        let hC = 0;
        for (let kC = 0; kC < lC; kC += 4)
          for (let CC = 0; CC < KC; CC++) {
            const DC = CC < 4 ? bC[kC + CC] : cC[kC + CC - 4];
            (DC >= vC || DC < 0) && hC++
          }
        return {
          skinned: !0,
          valid: 0 === aC && 0 === AC && 0 === hC,
          Pc: "Number of Weights = " + lC / 4 + "\nMaximum influences = " + PC + "\nMissing Weights = " + aC + "\nNot Sorted = " + oC + "\nNot Normalized = " + AC + "\nWeightCounts = [" + LC + "]\nNumber of bones = " + vC + "\nBad Bone Indices = " + hC
        }
      }
      _checkDelayState() {
        const CC = this.YV();
        return this._geometry ? this._geometry.load(CC) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(CC)), this
      }
      _queueLoad(CC) {
        CC.addPendingData(this);
        const DC = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const lC = await CC._loadDelayedFileAsync(this.delayLoadingFile, DC, !0);
            lC instanceof ArrayBuffer ? this._delayLoadingFunction(lC, this) : this._delayLoadingFunction(JSON.parse(lC), this);
            for (const CC of this.instances) CC.refreshBoundingInfo(), CC._syncSubMeshes();
            this.delayLoadState = 1, CC.removePendingData(this)
          } catch (lC) {
            CC.removePendingData(this), CC.jT || tC.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${lC}`)
          }
        })(), this
      }
      isInFrustum(CC) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(CC) && (this._checkDelayState(), !0))
      }
      setMaterialById(CC) {
        const DC = this.YV().materials;
        let lC;
        for (lC = DC.length - 1; lC > -1; lC--)
          if (DC[lC].id === CC) return this.material = DC[lC], this;
        const oC = this.YV().multiMaterials;
        for (lC = oC.length - 1; lC > -1; lC--)
          if (oC[lC].id === CC) return this.material = oC[lC], this;
        return this
      }
      getAnimatables() {
        const CC = [];
        return this.material && CC.push(this.material), this.skeleton && CC.push(this.skeleton), CC
      }
      bakeTransformIntoVertices(CC) {
        if (!this.isVerticesDataPresent(BC.l.PositionKind)) return this;
        const DC = this.PU.splice(0);
        this._resetPointsArrayCache();
        let lC = this.getVerticesData(BC.l.PositionKind);
        const oC = uC.k.Zero();
        let aC;
        for (aC = 0; aC < lC.length; aC += 3) uC.k.TransformCoordinatesFromFloatsToRef(lC[aC], lC[aC + 1], lC[aC + 2], CC, oC).toArray(lC, aC);
        if (this.setVerticesData(BC.l.PositionKind, lC, this.getVertexBuffer(BC.l.PositionKind).isUpdatable()), this.isVerticesDataPresent(BC.l.NormalKind)) {
          for (lC = this.getVerticesData(BC.l.NormalKind), aC = 0; aC < lC.length; aC += 3) uC.k.TransformNormalFromFloatsToRef(lC[aC], lC[aC + 1], lC[aC + 2], CC, oC).normalize().toArray(lC, aC);
          this.setVerticesData(BC.l.NormalKind, lC, this.getVertexBuffer(BC.l.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(BC.l.TangentKind)) {
          for (lC = this.getVerticesData(BC.l.TangentKind), aC = 0; aC < lC.length; aC += 4) uC.k.TransformNormalFromFloatsToRef(lC[aC], lC[aC + 1], lC[aC + 2], CC, oC).normalize().toArray(lC, aC);
          this.setVerticesData(BC.l.TangentKind, lC, this.getVertexBuffer(BC.l.TangentKind).isUpdatable())
        }
        return CC.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.PU = DC, this
      }
      bakeCurrentTransformIntoVertices() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(CC), this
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
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (DC && void 0 === DC._addToSceneRootNodes) {
          const lC = DC;
          return zC.source = this, zC.doNotCloneChildren = lC.doNotCloneChildren, zC.clonePhysicsImpostor = lC.clonePhysicsImpostor, zC.cloneThinInstances = lC.cloneThinInstances, new YC(CC, this.YV(), zC)
        }
        return new YC(CC, this.YV(), DC, this, lC, oC)
      }
      dispose(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const lC = this._internalMeshDataInfo;
        if (lC._onBeforeDrawObservable && lC._onBeforeDrawObservable.clear(), lC._onBeforeBindObservable && lC._onBeforeBindObservable.clear(), lC._onBeforeRenderObservable && lC._onBeforeRenderObservable.clear(), lC._onAfterRenderObservable && lC._onAfterRenderObservable.clear(), lC._onBetweenPassObservable && lC._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (lC.meshMap)
            for (const CC in lC.meshMap) {
              const DC = lC.meshMap[CC];
              DC && (DC._internalMeshDataInfo._source = null, lC.meshMap[CC] = void 0)
            }
          lC._source && lC._source._internalMeshDataInfo.meshMap && (lC._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const CC = this.YV().meshes;
          for (const DC of CC) {
            const CC = DC;
            CC._internalMeshDataInfo && CC._internalMeshDataInfo._source && CC._internalMeshDataInfo._source === this && (CC._internalMeshDataInfo._source = null)
          }
        }
        lC._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(CC, DC)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(CC, DC, lC, oC, aC, PC) {
        let AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          KC = arguments.length > 7 ? arguments[7] : void 0;
        const LC = this.YV();
        return (0, RC.n)(CC, (CC => {
          const KC = CC.width,
            LC = CC.height,
            vC = this.eQ().createCanvas(KC, LC).getContext("2d");
          vC.drawImage(CC, 0, 0);
          const bC = vC.getImageData(0, 0, KC, LC).data;
          this.applyDisplacementMapFromBuffer(bC, KC, LC, DC, lC, aC, PC, AC), oC && oC(this)
        }), KC || (() => {}), LC.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(CC, DC, lC, oC, aC, PC, AC) {
        let KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(BC.l.PositionKind) || !this.isVerticesDataPresent(BC.l.NormalKind) || !this.isVerticesDataPresent(BC.l.UVKind)) return tC.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const LC = this.getVerticesData(BC.l.PositionKind, !0, !0),
          vC = this.getVerticesData(BC.l.NormalKind),
          bC = this.getVerticesData(BC.l.UVKind);
        let cC = uC.k.Zero();
        const hC = uC.k.Zero(),
          kC = uC.i.Zero();
        PC = PC || uC.i.Zero(), AC = AC || new uC.i(1, 1);
        for (let QC = 0; QC < LC.length; QC += 3) {
          uC.k.FromArrayToRef(LC, QC, cC), uC.k.FromArrayToRef(vC, QC, hC), uC.i.FromArrayToRef(bC, QC / 3 * 2, kC);
          const KC = 4 * ((Math.abs(kC.x * AC.x + PC.x % 1) * (DC - 1) % DC | 0) + (Math.abs(kC.y * AC.y + PC.y % 1) * (lC - 1) % lC | 0) * DC),
            rC = .3 * (CC[KC] / 255) + .59 * (CC[KC + 1] / 255) + .11 * (CC[KC + 2] / 255);
          hC.normalize(), hC.scaleInPlace(oC + (aC - oC) * rC), cC = cC.add(hC), cC.toArray(LC, QC)
        }
        return sC.e.ComputeNormals(LC, this.VaC(), vC), KC ? (this.setVerticesData(BC.l.PositionKind, LC), this.setVerticesData(BC.l.NormalKind, vC), this.setVerticesData(BC.l.UVKind, bC)) : (this.updateVerticesData(BC.l.PositionKind, LC), this.updateVerticesData(BC.l.NormalKind, vC)), this
      }
      _getFlattenedNormals(CC, DC) {
        const lC = new Float32Array(3 * CC.length);
        let oC = 0;
        const aC = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let PC = 0; PC < CC.length; PC += 3) {
          const AC = uC.k.FromArray(DC, 3 * CC[PC]),
            KC = uC.k.FromArray(DC, 3 * CC[PC + 1]),
            LC = uC.k.FromArray(DC, 3 * CC[PC + 2]),
            vC = AC.subtract(KC),
            bC = LC.subtract(KC),
            cC = uC.k.Normalize(uC.k.Cross(vC, bC));
          aC && cC.scaleInPlace(-1);
          for (let CC = 0; CC < 3; CC++) lC[oC++] = cC.x, lC[oC++] = cC.y, lC[oC++] = cC.z
        }
        return lC
      }
      _convertToUnIndexedMesh() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = this.getVerticesDataKinds().filter((CC => !this.getVertexBuffer(CC)?.getIsInstanced())),
          lC = this.VaC(!1, !0),
          oC = {},
          aC = (CC, DC) => {
            const oC = new Float32Array(lC.length * DC);
            let aC = 0;
            for (let PC = 0; PC < lC.length; PC++)
              for (let AC = 0; AC < DC; AC++) oC[aC++] = CC[lC[PC] * DC + AC];
            return oC
          },
          PC = this.cW(),
          AC = this.geometry ? this.PU.slice(0) : [];
        for (const KC of DC) oC[KC] = this.getVerticesData(KC);
        for (const KC of DC) {
          const DC = this.getVertexBuffer(KC),
            PC = DC.getSize();
          if (CC && KC === BC.l.NormalKind) {
            const CC = this._getFlattenedNormals(lC, oC[BC.l.PositionKind]);
            this.setVerticesData(BC.l.NormalKind, CC, DC.isUpdatable(), PC)
          } else this.setVerticesData(KC, aC(oC[KC], PC), DC.isUpdatable(), PC)
        }
        if (this.morphTargetManager) {
          for (let DC = 0; DC < this.morphTargetManager.numTargets; DC++) {
            const oC = this.morphTargetManager.getTarget(DC),
              PC = oC.getPositions();
            oC.MLC(aC(PC, 3));
            const AC = oC.getNormals();
            AC && oC.setNormals(CC ? this._getFlattenedNormals(lC, PC) : aC(AC, 3));
            const KC = oC.getTangents();
            KC && oC.setTangents(aC(KC, 3));
            const LC = oC.getUVs();
            LC && oC.setUVs(aC(LC, 2));
            const vC = oC.getColors();
            vC && oC.setColors(aC(vC, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let KC = 0; KC < lC.length; KC++) lC[KC] = KC;
        this.setIndices(lC), this._unIndexed = !0, this.releaseSubMeshes();
        for (const KC of AC) {
          const CC = KC.cW();
          TC.d.AddToMesh(KC.materialIndex, KC.indexStart, KC.indexCount, KC.indexStart, KC.indexCount, this).setBoundingInfo(CC)
        }
        return this.setBoundingInfo(PC), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = sC.e.ExtractFromMesh(this);
        let lC;
        if (CC && this.isVerticesDataPresent(BC.l.NormalKind) && DC.normals) {
          for (lC = 0; lC < DC.normals.length; lC++) DC.normals[lC] *= -1;
          this.setVerticesData(BC.l.NormalKind, DC.normals, this.isVertexBufferUpdatable(BC.l.NormalKind))
        }
        if (DC.indices) {
          let CC;
          for (lC = 0; lC < DC.indices.length; lC += 3) CC = DC.indices[lC + 1], DC.indices[lC + 1] = DC.indices[lC + 2], DC.indices[lC + 2] = CC;
          this.setIndices(DC.indices, null, this.isVertexBufferUpdatable(BC.l.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const DC = sC.e.ExtractFromMesh(this),
          lC = DC.indices && !Array.isArray(DC.indices) && Array.from ? Array.from(DC.indices) : DC.indices,
          oC = DC.positions && !Array.isArray(DC.positions) && Array.from ? Array.from(DC.positions) : DC.positions,
          aC = DC.uvs && !Array.isArray(DC.uvs) && Array.from ? Array.from(DC.uvs) : DC.uvs,
          PC = DC.normals && !Array.isArray(DC.normals) && Array.from ? Array.from(DC.normals) : DC.normals;
        if (lC && oC) {
          DC.indices = lC, DC.positions = oC, aC && (DC.uvs = aC), PC && (DC.normals = PC);
          const AC = CC + 1,
            KC = [];
          for (let CC = 0; CC < AC + 1; CC++) KC[CC] = [];
          let LC, vC;
          const bC = new uC.k(0, 0, 0),
            cC = new uC.k(0, 0, 0),
            hC = new uC.i(0, 0),
            kC = [],
            QC = [],
            rC = [];
          let yC, iC, XC, RC = oC.length;
          aC && (iC = aC.length), PC && (XC = PC.length);
          for (let CC = 0; CC < lC.length; CC += 3) {
            QC[0] = lC[CC], QC[1] = lC[CC + 1], QC[2] = lC[CC + 2];
            for (let CC = 0; CC < 3; CC++)
              if (LC = QC[CC], vC = QC[(CC + 1) % 3], void 0 === rC[LC] && void 0 === rC[vC] ? (rC[LC] = [], rC[vC] = []) : (void 0 === rC[LC] && (rC[LC] = []), void 0 === rC[vC] && (rC[vC] = [])), void 0 === rC[LC][vC] && void 0 === rC[vC][LC]) {
                rC[LC][vC] = [], bC.x = (oC[3 * vC] - oC[3 * LC]) / AC, bC.y = (oC[3 * vC + 1] - oC[3 * LC + 1]) / AC, bC.z = (oC[3 * vC + 2] - oC[3 * LC + 2]) / AC, PC && (cC.x = (PC[3 * vC] - PC[3 * LC]) / AC, cC.y = (PC[3 * vC + 1] - PC[3 * LC + 1]) / AC, cC.z = (PC[3 * vC + 2] - PC[3 * LC + 2]) / AC), aC && (hC.x = (aC[2 * vC] - aC[2 * LC]) / AC, hC.y = (aC[2 * vC + 1] - aC[2 * LC + 1]) / AC), rC[LC][vC].push(LC);
                for (let CC = 1; CC < AC; CC++) rC[LC][vC].push(oC.length / 3), oC[RC++] = oC[3 * LC] + CC * bC.x, oC[RC++] = oC[3 * LC + 1] + CC * bC.y, oC[RC++] = oC[3 * LC + 2] + CC * bC.z, PC && (PC[XC++] = PC[3 * LC] + CC * cC.x, PC[XC++] = PC[3 * LC + 1] + CC * cC.y, PC[XC++] = PC[3 * LC + 2] + CC * cC.z), aC && (aC[iC++] = aC[2 * LC] + CC * hC.x, aC[iC++] = aC[2 * LC + 1] + CC * hC.y);
                rC[LC][vC].push(vC), rC[vC][LC] = [], yC = rC[LC][vC].length;
                for (let CC = 0; CC < yC; CC++) rC[vC][LC][CC] = rC[LC][vC][yC - 1 - CC]
              } KC[0][0] = lC[CC], KC[1][0] = rC[lC[CC]][lC[CC + 1]][1], KC[1][1] = rC[lC[CC]][lC[CC + 2]][1];
            for (let DC = 2; DC < AC; DC++) {
              KC[DC][0] = rC[lC[CC]][lC[CC + 1]][DC], KC[DC][DC] = rC[lC[CC]][lC[CC + 2]][DC], bC.x = (oC[3 * KC[DC][DC]] - oC[3 * KC[DC][0]]) / DC, bC.y = (oC[3 * KC[DC][DC] + 1] - oC[3 * KC[DC][0] + 1]) / DC, bC.z = (oC[3 * KC[DC][DC] + 2] - oC[3 * KC[DC][0] + 2]) / DC, PC && (cC.x = (PC[3 * KC[DC][DC]] - PC[3 * KC[DC][0]]) / DC, cC.y = (PC[3 * KC[DC][DC] + 1] - PC[3 * KC[DC][0] + 1]) / DC, cC.z = (PC[3 * KC[DC][DC] + 2] - PC[3 * KC[DC][0] + 2]) / DC), aC && (hC.x = (aC[2 * KC[DC][DC]] - aC[2 * KC[DC][0]]) / DC, hC.y = (aC[2 * KC[DC][DC] + 1] - aC[2 * KC[DC][0] + 1]) / DC);
              for (let CC = 1; CC < DC; CC++) KC[DC][CC] = oC.length / 3, oC[RC++] = oC[3 * KC[DC][0]] + CC * bC.x, oC[RC++] = oC[3 * KC[DC][0] + 1] + CC * bC.y, oC[RC++] = oC[3 * KC[DC][0] + 2] + CC * bC.z, PC && (PC[XC++] = PC[3 * KC[DC][0]] + CC * cC.x, PC[XC++] = PC[3 * KC[DC][0] + 1] + CC * cC.y, PC[XC++] = PC[3 * KC[DC][0] + 2] + CC * cC.z), aC && (aC[iC++] = aC[2 * KC[DC][0]] + CC * hC.x, aC[iC++] = aC[2 * KC[DC][0] + 1] + CC * hC.y)
            }
            KC[AC] = rC[lC[CC + 1]][lC[CC + 2]], kC.push(KC[0][0], KC[1][0], KC[1][1]);
            for (let CC = 1; CC < AC; CC++) {
              let DC;
              for (DC = 0; DC < CC; DC++) kC.push(KC[CC][DC], KC[CC + 1][DC], KC[CC + 1][DC + 1]), kC.push(KC[CC][DC], KC[CC + 1][DC + 1], KC[CC][DC + 1]);
              kC.push(KC[CC][DC], KC[CC + 1][DC], KC[CC + 1][DC + 1])
            }
          }
          DC.indices = kC, DC.applyToMesh(this, this.isVertexBufferUpdatable(BC.l.PositionKind))
        } else tC.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const CC = sC.e.ExtractFromMesh(this),
          DC = CC.uvs,
          lC = CC.indices,
          oC = CC.positions,
          aC = CC.colors,
          PC = CC.matricesIndices,
          AC = CC.matricesWeights,
          KC = CC.matricesIndicesExtra,
          LC = CC.matricesWeightsExtra;
        if (void 0 === lC || void 0 === oC || null === lC || null === oC) tC.c.Warn("VertexData contains empty entries");
        else {
          const vC = [],
            bC = [],
            cC = [],
            hC = [],
            kC = [],
            QC = [],
            rC = [],
            yC = [];
          let iC, XC = 0;
          const RC = {};
          let EC, xC;
          for (let CC = 0; CC < lC.length; CC += 3) {
            xC = [lC[CC], lC[CC + 1], lC[CC + 2]], iC = [];
            for (let CC = 0; CC < 3; CC++) {
              iC[CC] = "";
              for (let DC = 0; DC < 3; DC++) Math.abs(oC[3 * xC[CC] + DC]) < 1e-8 && (oC[3 * xC[CC] + DC] = 0), iC[CC] += oC[3 * xC[CC] + DC] + "|"
            }
            if (iC[0] != iC[1] && iC[0] != iC[2] && iC[1] != iC[2])
              for (let CC = 0; CC < 3; CC++) {
                if (EC = RC[iC[CC]], void 0 === EC) {
                  RC[iC[CC]] = XC, EC = XC++;
                  for (let DC = 0; DC < 3; DC++) vC.push(oC[3 * xC[CC] + DC]);
                  if (null !== aC && void 0 !== aC)
                    for (let DC = 0; DC < 4; DC++) hC.push(aC[4 * xC[CC] + DC]);
                  if (null !== DC && void 0 !== DC)
                    for (let lC = 0; lC < 2; lC++) cC.push(DC[2 * xC[CC] + lC]);
                  if (null !== PC && void 0 !== PC)
                    for (let DC = 0; DC < 4; DC++) kC.push(PC[4 * xC[CC] + DC]);
                  if (null !== AC && void 0 !== AC)
                    for (let DC = 0; DC < 4; DC++) QC.push(AC[4 * xC[CC] + DC]);
                  if (null !== KC && void 0 !== KC)
                    for (let DC = 0; DC < 4; DC++) rC.push(KC[4 * xC[CC] + DC]);
                  if (null !== LC && void 0 !== LC)
                    for (let DC = 0; DC < 4; DC++) yC.push(LC[4 * xC[CC] + DC])
                }
                bC.push(EC)
              }
          }
          const nC = [];
          sC.e.ComputeNormals(vC, bC, nC), CC.positions = vC, CC.indices = bC, CC.normals = nC, null !== DC && void 0 !== DC && (CC.uvs = cC), null !== aC && void 0 !== aC && (CC.colors = hC), null !== PC && void 0 !== PC && (CC.matricesIndices = kC), null !== AC && void 0 !== AC && (CC.matricesWeights = QC), null !== KC && void 0 !== KC && (CC.matricesIndicesExtra = rC), null !== AC && void 0 !== AC && (CC.matricesWeightsExtra = yC), CC.applyToMesh(this, this.isVertexBufferUpdatable(BC.l.PositionKind))
        }
      }
      static _instancedMeshFactory(CC, DC) {
        throw (0, JC.l)("InstancedMesh")
      }
      static _PhysicsImpostorParser(CC, DC, lC) {
        throw (0, JC.l)("PhysicsImpostor")
      }
      createInstance(CC) {
        const DC = YC._instancedMeshFactory(CC, this);
        return DC.parent = this.parent, DC
      }
      synchronizeInstances() {
        for (let CC = 0; CC < this.instances.length; CC++) {
          this.instances[CC]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(CC) {
        const DC = this.VaC(),
          lC = this.getVerticesData(BC.l.PositionKind);
        if (!lC || !DC) return this;
        const oC = [];
        for (let PC = 0; PC < lC.length; PC += 3) oC.push(uC.k.FromArray(lC, PC));
        const aC = [];
        return XC.d.SyncAsyncForLoop(oC.length, 40, (CC => {
          const DC = oC.length - 1 - CC,
            lC = oC[DC];
          for (let PC = 0; PC < DC; ++PC) {
            const CC = oC[PC];
            if (lC.equals(CC)) {
              aC[DC] = PC;
              break
            }
          }
        }), (() => {
          for (let CC = 0; CC < DC.length; ++CC) DC[CC] = aC[DC[CC]] || DC[CC];
          const lC = this.PU.slice(0);
          this.setIndices(DC), this.PU = lC, CC && CC(this)
        })), this
      }
      serialize() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        CC.name = this.name, CC.id = this.id, CC.uniqueId = this.uniqueId, CC.type = this.getClassName(), xC.d && xC.d.HasTags(this) && (CC.tags = xC.d.GetTags(this)), CC.position = this.position.OaC(), this.rotationQuaternion ? CC.rotationQuaternion = this.rotationQuaternion.OaC() : this.rotation && (CC.rotation = this.rotation.OaC()), CC.xc = this.xc.OaC(), this._postMultiplyPivotMatrix ? CC.pivotMatrix = this.getPivotMatrix().OaC() : CC.localMatrix = this.getPivotMatrix().OaC(), CC.isEnabled = this.isEnabled(!1), CC.isVisible = this.isVisible, CC.infiniteDistance = this.infiniteDistance, CC.pickable = this.zr, CC.receiveShadows = this.receiveShadows, CC.billboardMode = this.billboardMode, CC.visibility = this.visibility, CC.qQ = this.qQ, CC.checkCollisions = this.checkCollisions, CC.ellipsoid = this.ellipsoid.OaC(), CC.ellipsoidOffset = this.ellipsoidOffset.OaC(), CC.JQ = this.JQ, CC.isBlocker = this.isBlocker, CC.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (CC.xH = !0), this.parent && this.parent._serializeAsParent(CC), CC.isUnIndexed = this.isUnIndexed;
        const DC = this._geometry;
        if (DC && this.PU) {
          CC.geometryUniqueId = DC.uniqueId, CC.geometryId = DC.id, CC.PU = [];
          for (let DC = 0; DC < this.PU.length; DC++) {
            const lC = this.PU[DC];
            CC.PU.push({
              materialIndex: lC.materialIndex,
              verticesStart: lC.verticesStart,
              verticesCount: lC.verticesCount,
              indexStart: lC.indexStart,
              indexCount: lC.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (CC.materialUniqueId = this.material.uniqueId, CC.materialId = this.material.id) : (this.material = null, CC.materialUniqueId = this._scene.defaultMaterial.uniqueId, CC.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (CC.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (CC.skeletonId = this.skeleton.id, CC.skeletonUniqueId = this.skeleton.uniqueId, CC.numBoneInfluencers = this.numBoneInfluencers), this.YV()._getComponent(OC.d.NAME_PHYSICSENGINE)) {
          const DC = this.getPhysicsImpostor?.();
          DC && (CC.physicsMass = DC.getParam("MA"), CC.physicsFriction = DC.getParam("friction"), CC.physicsRestitution = DC.getParam("MA"), CC.physicsImpostor = DC.type)
        }
        this.metadata && (CC.metadata = this.metadata), 0 !== this.meshBlendingTag && (CC.meshBlendingTag = this.meshBlendingTag), CC.instances = [];
        for (let lC = 0; lC < this.instances.length; lC++) {
          const DC = this.instances[lC];
          if (DC.doNotSerialize) continue;
          const oC = {
            name: DC.name,
            id: DC.id,
            isEnabled: DC.isEnabled(!1),
            isVisible: DC.isVisible,
            zr: DC.zr,
            checkCollisions: DC.checkCollisions,
            position: DC.position.OaC(),
            xc: DC.xc.OaC()
          };
          if (DC.parent && DC.parent._serializeAsParent(oC), DC.rotationQuaternion ? oC.rotationQuaternion = DC.rotationQuaternion.OaC() : DC.rotation && (oC.rotation = DC.rotation.OaC()), this.YV()._getComponent(OC.d.NAME_PHYSICSENGINE)) {
            const CC = DC.getPhysicsImpostor?.();
            CC && (oC.physicsMass = CC.getParam("MA"), oC.physicsFriction = CC.getParam("friction"), oC.physicsRestitution = CC.getParam("MA"), oC.physicsImpostor = CC.type)
          }
          DC.metadata && (oC.metadata = DC.metadata), DC.actionManager && (oC.actions = DC.actionManager.serialize(DC.name)), CC.instances.push(oC), qC.e.AppendSerializedAnimations(DC, oC), oC.Ey = DC.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (CC.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.boC
          }, this._userThinInstanceBuffersStorage)) {
          const DC = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const CC in this._userThinInstanceBuffersStorage.data) DC.data[CC] = Array.from(this._userThinInstanceBuffersStorage.data[CC]), DC.sizes[CC] = this._userThinInstanceBuffersStorage.sizes[CC], DC.strides[CC] = this._userThinInstanceBuffersStorage.strides[CC];
          CC.thinInstances.userThinInstance = DC
        }
        return qC.e.AppendSerializedAnimations(this, CC), CC.Ey = this.serializeAnimationRanges(), CC.layerMask = this.layerMask, CC.alphaIndex = this.alphaIndex, CC.hasVertexAlpha = this.hasVertexAlpha, CC.overlayAlpha = this.overlayAlpha, CC.overlayColor = this.overlayColor.OaC(), CC.renderOverlay = this.renderOverlay, CC.applyFog = this.applyFog, this.actionManager && (CC.actions = this.actionManager.serialize(this.name)), CC
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const CC = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (CC && CC.vertexCount) {
          if (CC.vertexCount !== this.getTotalVertices()) return tC.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (CC.isUsingTextureForTargets) return;
          for (let DC = 0; DC < CC.numInfluencers; DC++) {
            const lC = CC.getActiveTarget(DC),
              oC = lC.getPositions();
            if (!oC) return void tC.c.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(BC.l.PositionKind + DC, oC, !1, 3);
            const aC = lC.getNormals();
            aC && this.geometry.setVerticesData(BC.l.NormalKind + DC, aC, !1, 3);
            const PC = lC.getTangents();
            PC && this.geometry.setVerticesData(BC.l.TangentKind + DC, PC, !1, 3);
            const AC = lC.getUVs();
            AC && this.geometry.setVerticesData(BC.l.UVKind + "_" + DC, AC, !1, 2);
            const KC = lC.getUV2s();
            KC && this.geometry.setVerticesData(BC.l.UV2Kind + "_" + DC, KC, !1, 2);
            const LC = lC.getColors();
            LC && this.geometry.setVerticesData(BC.l.ColorKind + DC, LC, !1, 4)
          }
        } else {
          let CC = 0;
          for (; this.geometry.isVerticesDataPresent(BC.l.PositionKind + CC);) this.geometry.removeVerticesData(BC.l.PositionKind + CC), this.geometry.isVerticesDataPresent(BC.l.NormalKind + CC) && this.geometry.removeVerticesData(BC.l.NormalKind + CC), this.geometry.isVerticesDataPresent(BC.l.TangentKind + CC) && this.geometry.removeVerticesData(BC.l.TangentKind + CC), this.geometry.isVerticesDataPresent(BC.l.UVKind + "_" + CC) && this.geometry.removeVerticesData(BC.l.UVKind + "_" + CC), this.geometry.isVerticesDataPresent(BC.l.UV2Kind + "_" + CC) && this.geometry.removeVerticesData(BC.l.UV2Kind + "_" + CC), this.geometry.isVerticesDataPresent(BC.l.ColorKind + CC) && this.geometry.removeVerticesData(BC.l.ColorKind + CC), CC++
        }
      }
      static Parse(CC, DC, lC) {
        let oC, aC = !1;
        if (CC.type && "LinesMesh" === CC.type ? oC = YC._LinesMeshParser(CC, DC) : CC.type && "GroundMesh" === CC.type ? oC = YC._GroundMeshParser(CC, DC) : CC.type && "GoldbergMesh" === CC.type ? oC = YC._GoldbergMeshParser(CC, DC) : CC.type && "GreasedLineMesh" === CC.type ? oC = YC._GreasedLineMeshParser(CC, DC) : CC.type && "TrailMesh" === CC.type ? oC = YC._TrailMeshParser(CC, DC) : CC.type && "GaussianSplattingMesh" === CC.type ? (oC = CC._isCompound ? YC._GaussianSplattingCompoundMeshParser(CC, DC) : YC._GaussianSplattingMeshParser(CC, DC), aC = !0) : CC.type && "GaussianSplattingPartProxyMesh" === CC.type ? (oC = YC._GaussianSplattingPartProxyMeshParser(CC, DC), aC = !0) : oC = new YC(CC.name, DC), oC.id = CC.id, oC._waitingParsedUniqueId = CC.uniqueId, xC.d && xC.d.AddTagsTo(oC, CC.tags), oC.position = uC.k.FromArray(CC.position), void 0 !== CC.metadata && (oC.metadata = CC.metadata), void 0 !== CC.meshBlendingTag && (oC.meshBlendingTag = CC.meshBlendingTag), CC.rotationQuaternion ? oC.rotationQuaternion = uC.e.FromArray(CC.rotationQuaternion) : CC.rotation && (oC.rotation = uC.k.FromArray(CC.rotation)), oC.xc = uC.k.FromArray(CC.xc), CC.localMatrix ? oC.setPreTransformMatrix(uC.d.FromArray(CC.localMatrix)) : CC.pivotMatrix && oC.setPivotMatrix(uC.d.FromArray(CC.pivotMatrix)), oC.fn(CC.isEnabled), oC.isVisible = CC.isVisible, oC.infiniteDistance = CC.infiniteDistance, oC.qQ = !!CC.qQ, oC.showBoundingBox = CC.showBoundingBox, oC.showSubMeshesBoundingBox = CC.showSubMeshesBoundingBox, void 0 !== CC.applyFog && (oC.applyFog = CC.applyFog), void 0 !== CC.pickable && (oC.zr = CC.pickable), void 0 !== CC.alphaIndex && (oC.alphaIndex = CC.alphaIndex), oC.receiveShadows = CC.receiveShadows, void 0 !== CC.billboardMode && (oC.billboardMode = CC.billboardMode), void 0 !== CC.visibility && (oC.visibility = CC.visibility), oC.checkCollisions = CC.checkCollisions, oC.JQ = !!CC.JQ, CC.ellipsoid && (oC.ellipsoid = uC.k.FromArray(CC.ellipsoid)), CC.ellipsoidOffset && (oC.ellipsoidOffset = uC.k.FromArray(CC.ellipsoidOffset)), null != CC.overrideMaterialSideOrientation && (oC.sideOrientation = CC.overrideMaterialSideOrientation), void 0 !== CC.sideOrientation && (oC.sideOrientation = CC.sideOrientation), void 0 !== CC.isBlocker && (oC.isBlocker = CC.isBlocker), oC._shouldGenerateFlatShading = CC.useFlatShading, CC.xH && (oC._waitingData.xH = CC.xH), void 0 !== CC.parentId && (oC._waitingParentId = CC.parentId), void 0 !== CC.parentInstanceIndex && (oC._waitingParentInstanceIndex = CC.parentInstanceIndex), void 0 !== CC.actions && (oC._waitingData.actions = CC.actions), void 0 !== CC.overlayAlpha && (oC.overlayAlpha = CC.overlayAlpha), void 0 !== CC.overlayColor && (oC.overlayColor = jC.e.FromArray(CC.overlayColor)), void 0 !== CC.renderOverlay && (oC.renderOverlay = CC.renderOverlay), oC.isUnIndexed = !!CC.isUnIndexed, oC.hasVertexAlpha = CC.hasVertexAlpha, CC.delayLoadingFile ? (oC.delayLoadState = 4, oC.delayLoadingFile = lC + CC.delayLoadingFile, oC.buildBoundingInfo(uC.k.FromArray(CC.boundingBoxMinimum), uC.k.FromArray(CC.boundingBoxMaximum)), CC._binaryInfo && (oC._binaryInfo = CC._binaryInfo), oC._delayInfo = [], CC.hasUVs && oC._delayInfo.push(BC.l.UVKind), CC.hasUVs2 && oC._delayInfo.push(BC.l.UV2Kind), CC.hasUVs3 && oC._delayInfo.push(BC.l.UV3Kind), CC.hasUVs4 && oC._delayInfo.push(BC.l.UV4Kind), CC.hasUVs5 && oC._delayInfo.push(BC.l.UV5Kind), CC.hasUVs6 && oC._delayInfo.push(BC.l.UV6Kind), CC.hasColors && oC._delayInfo.push(BC.l.ColorKind), CC.hasMatricesIndices && oC._delayInfo.push(BC.l.MatricesIndicesKind), CC.hasMatricesWeights && oC._delayInfo.push(BC.l.MatricesWeightsKind), oC._delayLoadingFunction = ZC.d._ImportGeometry, eC.d.ForceFullSceneLoadingForIncremental && oC._checkDelayState()) : aC || ZC.d._ImportGeometry(CC, oC), CC.materialUniqueId ? oC._waitingMaterialId = CC.materialUniqueId : CC.materialId && (oC._waitingMaterialId = CC.materialId), CC.morphTargetManagerId > -1 && (oC._waitingMorphTargetManagerId = CC.morphTargetManagerId), void 0 !== CC.skeletonId && null !== CC.skeletonId && (oC.skeleton = DC.getLastSkeletonById(CC.skeletonId), oC._waitingSkeletonId = CC.skeletonId, CC.numBoneInfluencers && (oC.numBoneInfluencers = CC.numBoneInfluencers)), void 0 !== CC.skeletonUniqueId && null !== CC.skeletonUniqueId && (oC._waitingSkeletonUniqueId = CC.skeletonUniqueId), CC.animations) {
          for (let DC = 0; DC < CC.animations.length; DC++) {
            const lC = CC.animations[DC],
              aC = (0, FC.e)("BABYLON.Animation");
            aC && oC.animations.push(aC.Parse(lC))
          }
          SC.c.ParseAnimationRanges(oC, CC, DC)
        }
        if (CC.autoAnimate && DC.beginAnimation(oC, CC.autoAnimateFrom, CC.autoAnimateTo, CC.autoAnimateLoop, CC.autoAnimateSpeed || 1), CC.layerMask && !isNaN(CC.layerMask) ? oC.layerMask = Math.abs(parseInt(CC.layerMask)) : oC.layerMask = 268435455, CC.physicsImpostor && (oC.physicsImpostor = YC._PhysicsImpostorParser(DC, oC, CC)), CC.lodMeshIds && (oC._waitingData.lods = {
            ids: CC.lodMeshIds,
            distances: CC.lodDistances ? CC.lodDistances : null,
            coverages: CC.lodCoverages ? CC.lodCoverages : null
          }), CC.instances)
          for (let PC = 0; PC < CC.instances.length; PC++) {
            const lC = CC.instances[PC],
              aC = oC.createInstance(lC.name);
            if (lC.id && (aC.id = lC.id), xC.d && (lC.tags ? xC.d.AddTagsTo(aC, lC.tags) : xC.d.AddTagsTo(aC, CC.tags)), aC.position = uC.k.FromArray(lC.position), void 0 !== lC.metadata && (aC.metadata = lC.metadata), void 0 !== lC.parentId && (aC._waitingParentId = lC.parentId), void 0 !== lC.parentInstanceIndex && (aC._waitingParentInstanceIndex = lC.parentInstanceIndex), void 0 !== lC.isEnabled && null !== lC.isEnabled && aC.fn(lC.isEnabled), void 0 !== lC.isVisible && null !== lC.isVisible && (aC.isVisible = lC.isVisible), void 0 !== lC.zr && null !== lC.zr && (aC.zr = lC.zr), lC.rotationQuaternion ? aC.rotationQuaternion = uC.e.FromArray(lC.rotationQuaternion) : lC.rotation && (aC.rotation = uC.k.FromArray(lC.rotation)), aC.xc = uC.k.FromArray(lC.xc), void 0 != lC.checkCollisions && null != lC.checkCollisions && (aC.checkCollisions = lC.checkCollisions), void 0 != lC.pickable && null != lC.pickable && (aC.zr = lC.pickable), void 0 != lC.showBoundingBox && null != lC.showBoundingBox && (aC.showBoundingBox = lC.showBoundingBox), void 0 != lC.showSubMeshesBoundingBox && null != lC.showSubMeshesBoundingBox && (aC.showSubMeshesBoundingBox = lC.showSubMeshesBoundingBox), void 0 != lC.alphaIndex && null != lC.showSubMeshesBoundingBox && (aC.alphaIndex = lC.alphaIndex), lC.physicsImpostor && (aC.physicsImpostor = YC._PhysicsImpostorParser(DC, aC, lC)), void 0 !== lC.actions && (aC._waitingData.actions = lC.actions), lC.animations) {
              for (let CC = 0; CC < lC.animations.length; CC++) {
                const DC = lC.animations[CC],
                  oC = (0, FC.e)("BABYLON.Animation");
                oC && aC.animations.push(oC.Parse(DC))
              }
              SC.c.ParseAnimationRanges(aC, lC, DC), lC.autoAnimate && DC.beginAnimation(aC, lC.autoAnimateFrom, lC.autoAnimateTo, lC.autoAnimateLoop, lC.autoAnimateSpeed || 1)
            }
          }
        if (CC.thinInstances) {
          const DC = CC.thinInstances;
          if (oC.boC = !!DC.enablePicking, DC.matrixData ? (oC.wDC("matrix", new Float32Array(DC.matrixData), 16, !1), oC._thinInstanceDataStorage.matrixBufferSize = DC.matrixBufferSize, oC._thinInstanceDataStorage.instancesCount = DC.instancesCount) : oC._thinInstanceDataStorage.matrixBufferSize = DC.matrixBufferSize, CC.thinInstances.userThinInstance) {
            const DC = CC.thinInstances.userThinInstance;
            for (const CC in DC.data) oC.wDC(CC, new Float32Array(DC.data[CC]), DC.strides[CC], !1), oC._userThinInstanceBuffersStorage.sizes[CC] = DC.sizes[CC]
          }
        }
        return oC
      }
      setPositionsForCPUSkinning() {
        const CC = this._internalMeshDataInfo;
        if (!CC._sourcePositions) {
          const DC = this.getVerticesData(BC.l.PositionKind);
          if (!DC) return CC._sourcePositions;
          CC._sourcePositions = new Float32Array(DC), this.isVertexBufferUpdatable(BC.l.PositionKind) || this.setVerticesData(BC.l.PositionKind, DC, !0)
        }
        return CC._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const CC = this._internalMeshDataInfo;
        if (!CC._sourceNormals) {
          const DC = this.getVerticesData(BC.l.NormalKind);
          if (!DC) return CC._sourceNormals;
          CC._sourceNormals = new Float32Array(DC), this.isVertexBufferUpdatable(BC.l.NormalKind) || this.setVerticesData(BC.l.NormalKind, DC, !0)
        }
        return CC._sourceNormals
      }
      applySkeleton(CC) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.YV().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.YV().getFrameId(), !this.isVerticesDataPresent(BC.l.PositionKind)) return this;
        if (!this.isVerticesDataPresent(BC.l.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(BC.l.MatricesWeightsKind)) return this;
        const DC = this.isVerticesDataPresent(BC.l.NormalKind),
          lC = this._internalMeshDataInfo;
        if (!lC._sourcePositions) {
          const CC = this.PU.slice();
          this.setPositionsForCPUSkinning(), this.PU = CC
        }
        DC && !lC._sourceNormals && this.setNormalsForCPUSkinning();
        let oC = this.getVerticesData(BC.l.PositionKind);
        if (!oC) return this;
        oC instanceof Float32Array || (oC = new Float32Array(oC));
        let aC = this.getVerticesData(BC.l.NormalKind);
        if (DC) {
          if (!aC) return this;
          aC instanceof Float32Array || (aC = new Float32Array(aC))
        }
        const PC = this.getVerticesData(BC.l.MatricesIndicesKind),
          AC = this.getVerticesData(BC.l.MatricesWeightsKind);
        if (!AC || !PC) return this;
        const KC = this.numBoneInfluencers > 4,
          LC = KC ? this.getVerticesData(BC.l.MatricesIndicesExtraKind) : null,
          vC = KC ? this.getVerticesData(BC.l.MatricesWeightsExtraKind) : null,
          bC = CC.getTransformMatrices(this),
          cC = uC.k.Zero(),
          hC = new uC.d,
          kC = new uC.d;
        let QC, rC = 0;
        for (let yC = 0; yC < oC.length; yC += 3, rC += 4) {
          let CC;
          for (QC = 0; QC < 4; QC++) CC = AC[rC + QC], CC > 0 && (uC.d.FromFloat32ArrayToRefScaled(bC, Math.floor(16 * PC[rC + QC]), CC, kC), hC.addToSelf(kC));
          if (KC)
            for (QC = 0; QC < 4; QC++) CC = vC[rC + QC], CC > 0 && (uC.d.FromFloat32ArrayToRefScaled(bC, Math.floor(16 * LC[rC + QC]), CC, kC), hC.addToSelf(kC));
          uC.k.TransformCoordinatesFromFloatsToRef(lC._sourcePositions[yC], lC._sourcePositions[yC + 1], lC._sourcePositions[yC + 2], hC, cC), cC.toArray(oC, yC), DC && (uC.k.TransformNormalFromFloatsToRef(lC._sourceNormals[yC], lC._sourceNormals[yC + 1], lC._sourceNormals[yC + 2], hC, cC), cC.toArray(aC, yC)), hC.reset()
        }
        return this.updateVerticesData(BC.l.PositionKind, oC), DC && this.updateVerticesData(BC.l.NormalKind, aC), this
      }
      static MinMax(CC) {
        let DC = null,
          lC = null;
        for (const oC of CC) {
          const CC = oC.cW().boundingBox;
          DC && lC ? (DC.minimizeInPlace(CC.minimumWorld), lC.maximizeInPlace(CC.maximumWorld)) : (DC = CC.minimumWorld.clone(), lC = CC.maximumWorld.clone())
        }
        return DC && lC ? {
          min: DC,
          max: lC
        } : {
          min: uC.k.Zero(),
          max: uC.k.Zero()
        }
      }
      static Center(CC) {
        const DC = CC instanceof Array ? YC.MinMax(CC) : CC;
        return uC.k.Center(DC.min, DC.max)
      }
      static MergeMeshes(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0,
          aC = arguments.length > 4 ? arguments[4] : void 0,
          PC = arguments.length > 5 ? arguments[5] : void 0;
        return (0, nC.h)(YC._MergeMeshesCoroutine(CC, DC, lC, oC, aC, PC, !1))
      }
      static async MergeMeshesAsync(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0,
          aC = arguments.length > 4 ? arguments[4] : void 0,
          PC = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, nC.e)(YC._MergeMeshesCoroutine(CC, DC, lC, oC, aC, PC, !0), (0, nC.b)())
      }
      static * _MergeMeshesCoroutine(CC) {
        let DC, lC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          oC = arguments.length > 2 ? arguments[2] : void 0,
          aC = arguments.length > 3 ? arguments[3] : void 0,
          PC = arguments.length > 4 ? arguments[4] : void 0,
          AC = arguments.length > 5 ? arguments[5] : void 0,
          KC = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (CC = CC.filter(Boolean)).length) return null;
        if (!oC) {
          let lC = 0;
          for (DC = 0; DC < CC.length; DC++)
            if (lC += CC[DC].getTotalVertices(), lC >= 65536) return tC.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const LC = CC[0];
        AC && (PC = !1, CC.sort(((CC, DC) => (CC.material?.uniqueId ?? -1) - (DC.material?.uniqueId ?? -1))));
        const vC = new Array,
          bC = new Array,
          cC = new Array,
          hC = CC[0].sideOrientation;
        for (DC = 0; DC < CC.length; DC++) {
          const lC = CC[DC];
          if (lC.lH) return tC.c.Warn("Cannot merge instance meshes."), null;
          if (hC !== lC.sideOrientation) return tC.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (PC || AC) {
            const CC = cC.reduce(((CC, DC) => Math.max(CC, DC.start + DC.count)), 0);
            if (AC)
              if (lC.material) {
                const DC = lC.material;
                if (DC instanceof IC.c) {
                  for (let CC = 0; CC < DC.jDC.length; CC++) vC.indexOf(DC.jDC[CC]) < 0 && vC.push(DC.jDC[CC]);
                  for (let oC = 0; oC < lC.PU.length; oC++) bC.push(vC.indexOf(DC.jDC[lC.PU[oC].materialIndex])), cC.push({
                    start: CC + lC.PU[oC].indexStart,
                    count: lC.PU[oC].indexCount
                  })
                } else {
                  vC.indexOf(DC) < 0 && vC.push(DC);
                  for (let oC = 0; oC < lC.PU.length; oC++) bC.push(vC.indexOf(DC)), cC.push({
                    start: CC + lC.PU[oC].indexStart,
                    count: lC.PU[oC].indexCount
                  })
                }
              } else
                for (let DC = 0; DC < lC.PU.length; DC++) bC.push(0), cC.push({
                  start: CC + lC.PU[DC].indexStart,
                  count: lC.PU[DC].indexCount
                });
            else cC.push({
              start: CC,
              count: lC.getTotalIndices()
            })
          }
        }
        if (AC && cC.length > 1) {
          let CC = 0;
          for (let DC = 1; DC < cC.length; DC++) {
            const lC = cC[CC],
              oC = cC[DC];
            bC[DC] === bC[CC] && lC.start + lC.count === oC.start ? lC.count += oC.count : (CC++, cC[CC] = oC, bC[CC] = bC[DC])
          }
          cC.length = CC + 1, bC.length = CC + 1
        }
        const kC = CC => {
            const DC = CC.computeWorldMatrix(!0);
            return {
              vertexData: sC.e.ExtractFromMesh(CC, !1, !1),
              transform: DC
            }
          },
          {
            vertexData: QC,
            transform: rC
          } = kC(CC[0]);
        KC && (yield);
        const yC = new Array(CC.length - 1);
        for (let nC = 1; nC < CC.length; nC++) yC[nC - 1] = kC(CC[nC]), KC && (yield);
        const iC = QC._mergeCoroutine(rC, yC, oC, KC, !lC);
        let XC = iC.next();
        for (; !XC.done;) KC && (yield), XC = iC.next();
        const RC = XC.value;
        aC || (aC = new YC(LC.name + "_merged", LC.YV()));
        const EC = RC._applyToCoroutine(aC, void 0, KC);
        let xC = EC.next();
        for (; !xC.done;) KC && (yield), xC = EC.next();
        if (aC.checkCollisions = LC.checkCollisions, aC.sideOrientation = LC.sideOrientation, lC)
          for (DC = 0; DC < CC.length; DC++) CC[DC].dispose();
        if (PC || AC) {
          for (aC.releaseSubMeshes(), DC = 0; DC < cC.length;) TC.d.CreateFromIndices(0, cC[DC].start, cC[DC].count, aC, void 0, !1), DC++;
          for (const CC of aC.PU) CC.refreshBoundingInfo();
          aC.computeWorldMatrix(!0)
        }
        if (AC) {
          const CC = new IC.c(LC.name + "_merged", LC.YV());
          CC.jDC = vC;
          for (let DC = 0; DC < aC.PU.length; DC++) aC.PU[DC].materialIndex = bC[DC];
          aC.material = CC
        } else aC.material = LC.material;
        return aC
      }
      cDC(CC) {
        CC._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(CC)
      }
      kDC(CC) {
        const DC = CC._indexInSourceMeshInstanceArray;
        if (-1 != DC) {
          if (DC !== this.instances.length - 1) {
            const CC = this.instances[this.instances.length - 1];
            this.instances[DC] = CC, CC._indexInSourceMeshInstanceArray = DC
          }
          CC._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === dC.b.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(CC) {
        const DC = this.YV();
        return DC.forcePointsCloud ? dC.b.PointFillMode : DC.forceWireframe ? dC.b.WireFrameFillMode : this.overrideRenderingFillMode ?? CC
      }
      setMaterialByID(CC) {
        return this.setMaterialById(CC)
      }
      static CreateRibbon(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(CC, DC, lC, oC, aC, PC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(CC, DC, lC, oC, aC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(CC, DC, lC, oC, aC, PC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(CC, DC, lC, oC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(CC, DC, lC, oC, aC, PC, AC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(CC, DC, lC, oC, aC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(CC, DC, lC, oC, aC, PC, AC, KC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(CC, DC, lC, oC, aC, PC, AC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(CC, DC, lC, oC, aC, PC, AC, KC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(CC, DC, lC, oC, aC, PC, AC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(CC, DC, lC, oC, aC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(CC, DC, lC, oC, aC, PC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(CC, DC, lC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(CC, DC, lC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(CC, DC, lC, oC, aC, PC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(CC, DC, lC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(CC) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    YC.FRONTSIDE = sC.e.FRONTSIDE, YC.BACKSIDE = sC.e.BACKSIDE, YC.DOUBLESIDE = sC.e.DOUBLESIDE, YC.DEFAULTSIDE = sC.e.DEFAULTSIDE, YC.NO_CAP = 0, YC.CAP_START = 1, YC.CAP_END = 2, YC.CAP_ALL = 3, YC.NO_FLIP = 0, YC.FLIP_TILE = 1, YC.ROTATE_TILE = 2, YC.FLIP_ROW = 3, YC.ROTATE_ROW = 4, YC.FLIP_N_ROTATE_TILE = 5, YC.FLIP_N_ROTATE_ROW = 6, YC.CENTER = 0, YC.LEFT = 1, YC.RIGHT = 2, YC.TOP = 3, YC.BOTTOM = 4, YC.INSTANCEDMESH_SORT_TRANSPARENT = !1, YC._GroundMeshParser = (CC, DC) => {
      throw (0, JC.l)("GroundMesh")
    }, YC._GoldbergMeshParser = (CC, DC) => {
      throw (0, JC.l)("GoldbergMesh")
    }, YC._LinesMeshParser = (CC, DC) => {
      throw (0, JC.l)("LinesMesh")
    }, YC._GreasedLineMeshParser = (CC, DC) => {
      throw (0, JC.l)("GreasedLineMesh")
    }, YC._GreasedLineRibbonMeshParser = (CC, DC) => {
      throw (0, JC.l)("GreasedLineRibbonMesh")
    }, YC._TrailMeshParser = (CC, DC) => {
      throw (0, JC.l)("TrailMesh")
    }, YC._GaussianSplattingMeshParser = (CC, DC) => {
      throw (0, JC.l)("GaussianSplattingMesh")
    }, YC._GaussianSplattingPartProxyMeshParser = (CC, DC) => {
      throw (0, JC.l)("GaussianSplattingPartProxyMesh")
    }, YC._GaussianSplattingCompoundMeshParser = (CC, DC) => {
      throw (0, JC.l)("GaussianSplattingCompoundMesh")
    };
    let NC = !1;

    function pC() {
      NC || (NC = !0, (0, FC.f)("BABYLON.Mesh", YC))
    }(oC = YC.prototype).oW ?? (oC.oW = (0, JC.i)("Mesh", "oW")), (aC = YC.prototype).simplify ?? (aC.simplify = (0, JC.i)("Mesh", "simplify")), (PC = YC.prototype).thinInstanceAdd ?? (PC.thinInstanceAdd = (0, JC.i)("Mesh", "thinInstanceAdd")), (AC = YC.prototype).thinInstanceAddSelf ?? (AC.thinInstanceAddSelf = (0, JC.i)("Mesh", "thinInstanceAddSelf")), (KC = YC.prototype).thinInstanceRegisterAttribute ?? (KC.thinInstanceRegisterAttribute = (0, JC.i)("Mesh", "thinInstanceRegisterAttribute")), (LC = YC.prototype).thinInstanceSetMatrixAt ?? (LC.thinInstanceSetMatrixAt = (0, JC.i)("Mesh", "thinInstanceSetMatrixAt")), (vC = YC.prototype).thinInstanceSetAttributeAt ?? (vC.thinInstanceSetAttributeAt = (0, JC.i)("Mesh", "thinInstanceSetAttributeAt")), (bC = YC.prototype).wDC ?? (bC.wDC = (0, JC.i)("Mesh", "wDC")), (cC = YC.prototype).thinInstanceGetWorldMatrices ?? (cC.thinInstanceGetWorldMatrices = (0, JC.i)("Mesh", "thinInstanceGetWorldMatrices")), (hC = YC.prototype).iDC ?? (hC.iDC = (0, JC.i)("Mesh", "iDC")), (kC = YC.prototype).thinInstancePartialBufferUpdate ?? (kC.thinInstancePartialBufferUpdate = (0, JC.i)("Mesh", "thinInstancePartialBufferUpdate")), (QC = YC.prototype).thinInstanceRefreshBoundingInfo ?? (QC.thinInstanceRefreshBoundingInfo = (0, JC.i)("Mesh", "thinInstanceRefreshBoundingInfo")), (rC = YC.prototype).getEmittedParticleSystems ?? (rC.getEmittedParticleSystems = (0, JC.i)("Mesh", "getEmittedParticleSystems")), (yC = YC.prototype).getHierarchyEmittedParticleSystems ?? (yC.getHierarchyEmittedParticleSystems = (0, JC.i)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(YC.prototype, "edgesShareWithInstances") || Object.defineProperty(YC.prototype, "edgesShareWithInstances", (0, JC.h)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(YC.prototype, "boC") || Object.defineProperty(YC.prototype, "boC", (0, JC.h)("Mesh", "boC")), Object.getOwnPropertyDescriptor(YC.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(YC.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, JC.h)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(YC.prototype, "ADC") || Object.defineProperty(YC.prototype, "ADC", (0, JC.h)("Mesh", "ADC"))
  },
  42951: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => QC
    });
    var oC = lC(42530),
      aC = lC(39144),
      PC = lC(42704),
      AC = lC(42405),
      KC = lC(39268),
      LC = lC(40814),
      vC = lC(42534),
      bC = lC(42947),
      cC = lC(42601),
      hC = lC(42848);
    class kC {}
    let QC = (() => {
      var CC;
      let DC, lC, QC, rC, yC = [];
      return CC = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, bC.d)(this._applyToCoroutine.bind(this)), this.uniqueId = CC._UniqueIdGenerator, CC._UniqueIdGenerator++
        }
        set(CC, DC) {
          switch (CC.length || LC.c.Warn(`Setting vertex data kind '${DC}' with an empty array`), DC) {
            case PC.l.PositionKind:
              this.positions = CC;
              break;
            case PC.l.NormalKind:
              this.normals = CC;
              break;
            case PC.l.TangentKind:
              this.tangents = CC;
              break;
            case PC.l.UVKind:
              this.uvs = CC;
              break;
            case PC.l.UV2Kind:
              this.uvs2 = CC;
              break;
            case PC.l.UV3Kind:
              this.uvs3 = CC;
              break;
            case PC.l.UV4Kind:
              this.uvs4 = CC;
              break;
            case PC.l.UV5Kind:
              this.uvs5 = CC;
              break;
            case PC.l.UV6Kind:
              this.uvs6 = CC;
              break;
            case PC.l.ColorKind:
              this.colors = CC;
              break;
            case PC.l.MatricesIndicesKind:
              this.matricesIndices = CC;
              break;
            case PC.l.MatricesWeightsKind:
              this.matricesWeights = CC;
              break;
            case PC.l.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = CC;
              break;
            case PC.l.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = CC
          }
        }
        applyToMesh(CC, DC) {
          return this._applyTo(CC, DC, !1), this
        }
        applyToGeometry(CC, DC) {
          return this._applyTo(CC, DC, !1), this
        }
        updateMesh(CC) {
          return this._update(CC), this
        }
        updateGeometry(CC) {
          return this._update(CC), this
        }* _applyToCoroutine(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            lC = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (CC.setVerticesData(PC.l.PositionKind, this.positions, DC), lC && (yield)), this.normals && (CC.setVerticesData(PC.l.NormalKind, this.normals, DC), lC && (yield)), this.tangents && (CC.setVerticesData(PC.l.TangentKind, this.tangents, DC), lC && (yield)), this.uvs && (CC.setVerticesData(PC.l.UVKind, this.uvs, DC), lC && (yield)), this.uvs2 && (CC.setVerticesData(PC.l.UV2Kind, this.uvs2, DC), lC && (yield)), this.uvs3 && (CC.setVerticesData(PC.l.UV3Kind, this.uvs3, DC), lC && (yield)), this.uvs4 && (CC.setVerticesData(PC.l.UV4Kind, this.uvs4, DC), lC && (yield)), this.uvs5 && (CC.setVerticesData(PC.l.UV5Kind, this.uvs5, DC), lC && (yield)), this.uvs6 && (CC.setVerticesData(PC.l.UV6Kind, this.uvs6, DC), lC && (yield)), this.colors) {
            const oC = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            CC.setVerticesData(PC.l.ColorKind, this.colors, DC, oC), this.hasVertexAlpha && void 0 !== CC.hasVertexAlpha && (CC.hasVertexAlpha = !0), lC && (yield)
          }
          if (this.matricesIndices && (CC.setVerticesData(PC.l.MatricesIndicesKind, this.matricesIndices, DC), lC && (yield)), this.matricesWeights && (CC.setVerticesData(PC.l.MatricesWeightsKind, this.matricesWeights, DC), lC && (yield)), this.matricesIndicesExtra && (CC.setVerticesData(PC.l.MatricesIndicesExtraKind, this.matricesIndicesExtra, DC), lC && (yield)), this.matricesWeightsExtra && (CC.setVerticesData(PC.l.MatricesWeightsExtraKind, this.matricesWeightsExtra, DC), lC && (yield)), this.indices ? (CC.setIndices(this.indices, null, DC), lC && (yield)) : CC.setIndices([], null), CC.PU && this.materialInfos && this.materialInfos.length > 1) {
            const DC = CC;
            DC.PU = [];
            for (const CC of this.materialInfos) new hC.d(CC.materialIndex, CC.verticesStart, CC.verticesCount, CC.indexStart, CC.indexCount, DC)
          }
          return this
        }
        _update(CC, DC, lC) {
          return this.positions && CC.updateVerticesData(PC.l.PositionKind, this.positions, DC, lC), this.normals && CC.updateVerticesData(PC.l.NormalKind, this.normals, DC, lC), this.tangents && CC.updateVerticesData(PC.l.TangentKind, this.tangents, DC, lC), this.uvs && CC.updateVerticesData(PC.l.UVKind, this.uvs, DC, lC), this.uvs2 && CC.updateVerticesData(PC.l.UV2Kind, this.uvs2, DC, lC), this.uvs3 && CC.updateVerticesData(PC.l.UV3Kind, this.uvs3, DC, lC), this.uvs4 && CC.updateVerticesData(PC.l.UV4Kind, this.uvs4, DC, lC), this.uvs5 && CC.updateVerticesData(PC.l.UV5Kind, this.uvs5, DC, lC), this.uvs6 && CC.updateVerticesData(PC.l.UV6Kind, this.uvs6, DC, lC), this.colors && CC.updateVerticesData(PC.l.ColorKind, this.colors, DC, lC), this.matricesIndices && CC.updateVerticesData(PC.l.MatricesIndicesKind, this.matricesIndices, DC, lC), this.matricesWeights && CC.updateVerticesData(PC.l.MatricesWeightsKind, this.matricesWeights, DC, lC), this.matricesIndicesExtra && CC.updateVerticesData(PC.l.MatricesIndicesExtraKind, this.matricesIndicesExtra, DC, lC), this.matricesWeightsExtra && CC.updateVerticesData(PC.l.MatricesWeightsExtraKind, this.matricesWeightsExtra, DC, lC), this.indices && CC.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.length;
          const PC = aC.g.tQ[0],
            AC = aC.g.tQ[1];
          for (let KC = lC; KC < lC + oC; KC += 3) aC.k.FromArrayToRef(CC, KC, PC), aC.k.TransformCoordinatesToRef(PC, DC, AC), CC[KC] = AC.x, CC[KC + 1] = AC.y, CC[KC + 2] = AC.z
        }
        static _TransformVector3Normals(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.length;
          const PC = aC.g.tQ[0],
            AC = aC.g.tQ[1];
          for (let KC = lC; KC < lC + oC; KC += 3) aC.k.FromArrayToRef(CC, KC, PC), aC.k.TransformNormalToRef(PC, DC, AC), CC[KC] = AC.x, CC[KC + 1] = AC.y, CC[KC + 2] = AC.z
        }
        static _TransformVector4Normals(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.length;
          const PC = aC.g.Vector4[0],
            AC = aC.g.Vector4[1];
          for (let KC = lC; KC < lC + oC; KC += 4) aC.l.FromArrayToRef(CC, KC, PC), aC.l.TransformNormalToRef(PC, DC, AC), CC[KC] = AC.x, CC[KC + 1] = AC.y, CC[KC + 2] = AC.z, CC[KC + 3] = AC.w
        }
        static _FlipFaces(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC.length;
          for (let oC = DC; oC < DC + lC; oC += 3) {
            const DC = CC[oC + 1];
            CC[oC + 1] = CC[oC + 2], CC[oC + 2] = DC
          }
        }
        transform(DC) {
          const lC = DC.determinant() < 0;
          return this.positions && CC._TransformVector3Coordinates(this.positions, DC), this.normals && CC._TransformVector3Normals(this.normals, DC), this.tangents && CC._TransformVector4Normals(this.tangents, DC), lC && this.indices && CC._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const DC = [];
          for (const lC of this.materialInfos) {
            const oC = new CC;
            if (this.positions && (oC.positions = this.positions.slice(3 * lC.verticesStart, 3 * (lC.verticesCount + lC.verticesStart))), this.normals && (oC.normals = this.normals.slice(3 * lC.verticesStart, 3 * (lC.verticesCount + lC.verticesStart))), this.tangents && (oC.tangents = this.tangents.slice(4 * lC.verticesStart, 4 * (lC.verticesCount + lC.verticesStart))), this.colors && (oC.colors = this.colors.slice(4 * lC.verticesStart, 4 * (lC.verticesCount + lC.verticesStart))), this.uvs && (oC.uvs = this.uvs.slice(2 * lC.verticesStart, 2 * (lC.verticesCount + lC.verticesStart))), this.uvs2 && (oC.uvs2 = this.uvs2.slice(2 * lC.verticesStart, 2 * (lC.verticesCount + lC.verticesStart))), this.uvs3 && (oC.uvs3 = this.uvs3.slice(2 * lC.verticesStart, 2 * (lC.verticesCount + lC.verticesStart))), this.uvs4 && (oC.uvs4 = this.uvs4.slice(2 * lC.verticesStart, 2 * (lC.verticesCount + lC.verticesStart))), this.uvs5 && (oC.uvs5 = this.uvs5.slice(2 * lC.verticesStart, 2 * (lC.verticesCount + lC.verticesStart))), this.uvs6 && (oC.uvs6 = this.uvs6.slice(2 * lC.verticesStart, 2 * (lC.verticesCount + lC.verticesStart))), this.matricesIndices && (oC.matricesIndices = this.matricesIndices.slice(4 * lC.verticesStart, 4 * (lC.verticesCount + lC.verticesStart))), this.matricesIndicesExtra && (oC.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * lC.verticesStart, 4 * (lC.verticesCount + lC.verticesStart))), this.matricesWeights && (oC.matricesWeights = this.matricesWeights.slice(4 * lC.verticesStart, 4 * (lC.verticesCount + lC.verticesStart))), this.matricesWeightsExtra && (oC.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * lC.verticesStart, 4 * (lC.verticesCount + lC.verticesStart))), this.indices) {
              oC.indices = [];
              for (let CC = lC.indexStart; CC < lC.indexStart + lC.indexCount; CC++) oC.indices.push(this.indices[CC] - lC.verticesStart)
            }
            const aC = new kC;
            aC.indexStart = 0, aC.indexCount = oC.indices ? oC.indices.length : 0, aC.materialIndex = lC.materialIndex, aC.verticesStart = 0, aC.verticesCount = (oC.positions ? oC.positions.length : 0) / 3, oC.materialInfos = [aC], DC.push(oC)
          }
          return DC
        }
        merge(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const PC = Array.isArray(CC) ? CC.map((CC => ({
            vertexData: CC
          }))) : [{
            vertexData: CC
          }];
          return (0, bC.h)(this._mergeCoroutine(void 0, PC, DC, !1, lC, oC, aC))
        }* _mergeCoroutine(DC, lC) {
          let oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            aC = arguments.length > 3 ? arguments[3] : void 0,
            AC = arguments.length > 4 ? arguments[4] : void 0,
            KC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            LC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let vC = lC.map((CC => CC.vertexData)),
            bC = this;
          if (LC)
            for (const CC of vC) CC && (CC._validate(), !this.normals && CC.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && CC.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && CC.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && CC.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && CC.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && CC.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && CC.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && CC.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && CC.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && CC.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && CC.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && CC.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && CC.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const CC of vC)
            if (CC)
              if (LC) this.normals && !CC.normals && (CC.normals = new Float32Array(CC.positions.length)), this.tangents && !CC.tangents && (CC.tangents = new Float32Array(CC.positions.length / 3 * 4)), this.uvs && !CC.uvs && (CC.uvs = new Float32Array(CC.positions.length / 3 * 2)), this.uvs2 && !CC.uvs2 && (CC.uvs2 = new Float32Array(CC.positions.length / 3 * 2)), this.uvs3 && !CC.uvs3 && (CC.uvs3 = new Float32Array(CC.positions.length / 3 * 2)), this.uvs4 && !CC.uvs4 && (CC.uvs4 = new Float32Array(CC.positions.length / 3 * 2)), this.uvs5 && !CC.uvs5 && (CC.uvs5 = new Float32Array(CC.positions.length / 3 * 2)), this.uvs6 && !CC.uvs6 && (CC.uvs6 = new Float32Array(CC.positions.length / 3 * 2)), this.colors && !CC.colors && (CC.colors = new Float32Array(CC.positions.length / 3 * 4), CC.colors.fill(1)), this.matricesIndices && !CC.matricesIndices && (CC.matricesIndices = new Float32Array(CC.positions.length / 3 * 4)), this.matricesWeights && !CC.matricesWeights && (CC.matricesWeights = new Float32Array(CC.positions.length / 3 * 4)), this.matricesIndicesExtra && !CC.matricesIndicesExtra && (CC.matricesIndicesExtra = new Float32Array(CC.positions.length / 3 * 4)), this.matricesWeightsExtra && !CC.matricesWeightsExtra && (CC.matricesWeightsExtra = new Float32Array(CC.positions.length / 3 * 4));
              else if (CC._validate(), !this.normals !== !CC.normals || !this.tangents !== !CC.tangents || !this.uvs !== !CC.uvs || !this.uvs2 !== !CC.uvs2 || !this.uvs3 !== !CC.uvs3 || !this.uvs4 !== !CC.uvs4 || !this.uvs5 !== !CC.uvs5 || !this.uvs6 !== !CC.uvs6 || !this.colors !== !CC.colors || !this.matricesIndices !== !CC.matricesIndices || !this.matricesWeights !== !CC.matricesWeights || !this.matricesIndicesExtra !== !CC.matricesIndicesExtra || !this.matricesWeightsExtra !== !CC.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (KC) {
            let CC, oC = 0,
              aC = 0;
            const PC = [];
            let AC = null;
            const KC = [];
            for (const lC of this.splitBasedOnMaterialID()) KC.push({
              vertexData: lC,
              transform: DC
            });
            for (const DC of lC)
              if (DC.vertexData)
                for (const CC of DC.vertexData.splitBasedOnMaterialID()) KC.push({
                  vertexData: CC,
                  transform: DC.transform
                });
            KC.sort(((CC, DC) => {
              const lC = CC.vertexData.materialInfos ? CC.vertexData.materialInfos[0].materialIndex : 0,
                oC = DC.vertexData.materialInfos ? DC.vertexData.materialInfos[0].materialIndex : 0;
              return lC > oC ? 1 : lC === oC ? 0 : -1
            }));
            for (const DC of KC) {
              const lC = DC.vertexData;
              if (CC = lC.materialInfos ? lC.materialInfos[0].materialIndex : 0, AC && AC.materialIndex === CC) AC.indexCount += lC.indices.length, AC.verticesCount += lC.positions.length / 3;
              else {
                const DC = new kC;
                DC.materialIndex = CC, DC.indexStart = oC, DC.indexCount = lC.indices.length, DC.verticesStart = aC, DC.verticesCount = lC.positions.length / 3, PC.push(DC), AC = DC
              }
              oC += lC.indices.length, aC += lC.positions.length / 3
            }
            const LC = KC.splice(0, 1)[0];
            bC = LC.vertexData, DC = LC.transform, vC = KC.map((CC => CC.vertexData)), lC = KC, this.materialInfos = PC
          }
          const cC = vC.reduce(((CC, DC) => CC + (DC.indices?.length ?? 0)), bC.indices?.length ?? 0);
          let hC = AC || vC.some((CC => CC.indices === bC.indices)) ? bC.indices?.slice() : bC.indices;
          if (cC > 0) {
            let PC = hC?.length ?? 0;
            if (hC || (hC = new Array(cC)), hC.length !== cC) {
              if (Array.isArray(hC)) hC.length = cC;
              else {
                const CC = oC || hC instanceof Uint32Array ? new Uint32Array(cC) : new Uint16Array(cC);
                CC.set(hC), hC = CC
              }
              DC && DC.determinant() < 0 && CC._FlipFaces(hC, 0, PC)
            }
            let AC = bC.positions ? bC.positions.length / 3 : 0;
            for (const {
                vertexData: DC,
                transform: oC
              }
              of lC)
              if (DC.indices) {
                for (let CC = 0; CC < DC.indices.length; CC++) hC[PC + CC] = DC.indices[CC] + AC;
                oC && oC.determinant() < 0 && CC._FlipFaces(hC, PC, DC.indices.length), AC += DC.positions.length / 3, PC += DC.indices.length, aC && (yield)
              }
          }
          return this.indices = hC, this.positions = CC._MergeElement(PC.l.PositionKind, bC.positions, DC, lC.map((CC => [CC.vertexData.positions, CC.transform]))), aC && (yield), bC.normals && (this.normals = CC._MergeElement(PC.l.NormalKind, bC.normals, DC, lC.map((CC => [CC.vertexData.normals, CC.transform]))), aC && (yield)), bC.tangents && (this.tangents = CC._MergeElement(PC.l.TangentKind, bC.tangents, DC, lC.map((CC => [CC.vertexData.tangents, CC.transform]))), aC && (yield)), bC.uvs && (this.uvs = CC._MergeElement(PC.l.UVKind, bC.uvs, DC, lC.map((CC => [CC.vertexData.uvs, CC.transform]))), aC && (yield)), bC.uvs2 && (this.uvs2 = CC._MergeElement(PC.l.UV2Kind, bC.uvs2, DC, lC.map((CC => [CC.vertexData.uvs2, CC.transform]))), aC && (yield)), bC.uvs3 && (this.uvs3 = CC._MergeElement(PC.l.UV3Kind, bC.uvs3, DC, lC.map((CC => [CC.vertexData.uvs3, CC.transform]))), aC && (yield)), bC.uvs4 && (this.uvs4 = CC._MergeElement(PC.l.UV4Kind, bC.uvs4, DC, lC.map((CC => [CC.vertexData.uvs4, CC.transform]))), aC && (yield)), bC.uvs5 && (this.uvs5 = CC._MergeElement(PC.l.UV5Kind, bC.uvs5, DC, lC.map((CC => [CC.vertexData.uvs5, CC.transform]))), aC && (yield)), bC.uvs6 && (this.uvs6 = CC._MergeElement(PC.l.UV6Kind, bC.uvs6, DC, lC.map((CC => [CC.vertexData.uvs6, CC.transform]))), aC && (yield)), bC.colors && (this.colors = CC._MergeElement(PC.l.ColorKind, bC.colors, DC, lC.map((CC => [CC.vertexData.colors, CC.transform]))), (void 0 !== bC.hasVertexAlpha || lC.some((CC => void 0 !== CC.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = bC.hasVertexAlpha || lC.some((CC => CC.vertexData.hasVertexAlpha))), aC && (yield)), bC.matricesIndices && (this.matricesIndices = CC._MergeElement(PC.l.MatricesIndicesKind, bC.matricesIndices, DC, lC.map((CC => [CC.vertexData.matricesIndices, CC.transform]))), aC && (yield)), bC.matricesWeights && (this.matricesWeights = CC._MergeElement(PC.l.MatricesWeightsKind, bC.matricesWeights, DC, lC.map((CC => [CC.vertexData.matricesWeights, CC.transform]))), aC && (yield)), bC.matricesIndicesExtra && (this.matricesIndicesExtra = CC._MergeElement(PC.l.MatricesIndicesExtraKind, bC.matricesIndicesExtra, DC, lC.map((CC => [CC.vertexData.matricesIndicesExtra, CC.transform]))), aC && (yield)), bC.matricesWeightsExtra && (this.matricesWeightsExtra = CC._MergeElement(PC.l.MatricesWeightsExtraKind, bC.matricesWeightsExtra, DC, lC.map((CC => [CC.vertexData.matricesWeightsExtra, CC.transform])))), this
        }
        static _MergeElement(DC, lC, oC, aC) {
          const AC = aC.filter((CC => null !== CC[0] && void 0 !== CC[0]));
          if (!lC && 0 == AC.length) return lC;
          if (!lC) return this._MergeElement(DC, AC[0][0], AC[0][1], AC.slice(1));
          const KC = AC.reduce(((CC, DC) => CC + DC[0].length), lC.length),
            LC = DC === PC.l.PositionKind ? CC._TransformVector3Coordinates : DC === PC.l.NormalKind ? CC._TransformVector3Normals : DC === PC.l.TangentKind ? CC._TransformVector4Normals : () => {};
          if (lC instanceof Float32Array) {
            const CC = new Float32Array(KC);
            CC.set(lC), oC && LC(CC, oC, 0, lC.length);
            let DC = lC.length;
            for (const [lC, oC] of AC) CC.set(lC, DC), oC && LC(CC, oC, DC, lC.length), DC += lC.length;
            return CC
          } {
            const CC = new Array(KC);
            for (let oC = 0; oC < lC.length; oC++) CC[oC] = lC[oC];
            oC && LC(CC, oC, 0, lC.length);
            let DC = lC.length;
            for (const [lC, oC] of AC) {
              for (let oC = 0; oC < lC.length; oC++) CC[DC + oC] = lC[oC];
              oC && LC(CC, oC, DC, lC.length), DC += lC.length
            }
            return CC
          }
        }
        _validate() {
          if (!this.positions) throw new cC.g("Positions are required", cC.d.MeshInvalidPositionsError);
          const CC = (CC, DC) => {
              const lC = (0, PC.i)(CC);
              if (DC.length % lC !== 0) throw new Error("The " + CC + "s array count must be a multiple of " + lC);
              return DC.length / lC
            },
            DC = CC(PC.l.PositionKind, this.positions),
            lC = (lC, oC) => {
              const aC = CC(lC, oC);
              if (aC !== DC) throw new Error("The " + lC + "s element count (" + aC + ") does not match the positions count (" + DC + ")")
            };
          this.normals && lC(PC.l.NormalKind, this.normals), this.tangents && lC(PC.l.TangentKind, this.tangents), this.uvs && lC(PC.l.UVKind, this.uvs), this.uvs2 && lC(PC.l.UV2Kind, this.uvs2), this.uvs3 && lC(PC.l.UV3Kind, this.uvs3), this.uvs4 && lC(PC.l.UV4Kind, this.uvs4), this.uvs5 && lC(PC.l.UV5Kind, this.uvs5), this.uvs6 && lC(PC.l.UV6Kind, this.uvs6), this.colors && lC(PC.l.ColorKind, this.colors), this.matricesIndices && lC(PC.l.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && lC(PC.l.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && lC(PC.l.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && lC(PC.l.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const DC = this.serialize();
          return CC.Parse(DC)
        }
        serialize() {
          const CC = {};
          if (this.positions && (CC.positions = Array.from(this.positions)), this.normals && (CC.normals = Array.from(this.normals)), this.tangents && (CC.tangents = Array.from(this.tangents)), this.uvs && (CC.uvs = Array.from(this.uvs)), this.uvs2 && (CC.uvs2 = Array.from(this.uvs2)), this.uvs3 && (CC.uvs3 = Array.from(this.uvs3)), this.uvs4 && (CC.uvs4 = Array.from(this.uvs4)), this.uvs5 && (CC.uvs5 = Array.from(this.uvs5)), this.uvs6 && (CC.uvs6 = Array.from(this.uvs6)), this.colors && (CC.colors = Array.from(this.colors), CC.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (CC.matricesIndices = Array.from(this.matricesIndices), CC.matricesIndicesExpanded = !0), this.matricesWeights && (CC.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (CC.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), CC.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (CC.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), CC.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            CC.materialInfos = [];
            for (const DC of this.materialInfos) {
              const lC = {
                indexStart: DC.indexStart,
                indexCount: DC.indexCount,
                materialIndex: DC.materialIndex,
                verticesStart: DC.verticesStart,
                verticesCount: DC.verticesCount
              };
              CC.materialInfos.push(lC)
            }
          }
          return CC
        }
        static ExtractFromMesh(DC, lC, oC) {
          return CC._ExtractFrom(DC, lC, oC)
        }
        static ExtractFromGeometry(DC, lC, oC) {
          return CC._ExtractFrom(DC, lC, oC)
        }
        static _ExtractFrom(DC, lC, oC) {
          const aC = new CC;
          if (DC.isVerticesDataPresent(PC.l.PositionKind) && (aC.positions = DC.getVerticesData(PC.l.PositionKind, lC, oC)), DC.isVerticesDataPresent(PC.l.NormalKind) && (aC.normals = DC.getVerticesData(PC.l.NormalKind, lC, oC)), DC.isVerticesDataPresent(PC.l.TangentKind) && (aC.tangents = DC.getVerticesData(PC.l.TangentKind, lC, oC)), DC.isVerticesDataPresent(PC.l.UVKind) && (aC.uvs = DC.getVerticesData(PC.l.UVKind, lC, oC)), DC.isVerticesDataPresent(PC.l.UV2Kind) && (aC.uvs2 = DC.getVerticesData(PC.l.UV2Kind, lC, oC)), DC.isVerticesDataPresent(PC.l.UV3Kind) && (aC.uvs3 = DC.getVerticesData(PC.l.UV3Kind, lC, oC)), DC.isVerticesDataPresent(PC.l.UV4Kind) && (aC.uvs4 = DC.getVerticesData(PC.l.UV4Kind, lC, oC)), DC.isVerticesDataPresent(PC.l.UV5Kind) && (aC.uvs5 = DC.getVerticesData(PC.l.UV5Kind, lC, oC)), DC.isVerticesDataPresent(PC.l.UV6Kind) && (aC.uvs6 = DC.getVerticesData(PC.l.UV6Kind, lC, oC)), DC.isVerticesDataPresent(PC.l.ColorKind)) {
            const CC = DC.geometry || DC,
              AC = CC.getVertexBuffer(PC.l.ColorKind),
              KC = CC.getVerticesData(PC.l.ColorKind, lC, oC);
            if (3 === AC.getSize()) {
              const CC = new Float32Array(4 * KC.length / 3);
              for (let DC = 0, lC = 0; DC < KC.length; DC += 3, lC += 4) CC[lC] = KC[DC], CC[lC + 1] = KC[DC + 1], CC[lC + 2] = KC[DC + 2], CC[lC + 3] = 1;
              aC.colors = CC
            } else {
              if (4 !== AC.getSize()) throw new Error(`Unexpected number of color components: ${AC.getSize()}`);
              aC.colors = KC
            }
          }
          return DC.isVerticesDataPresent(PC.l.MatricesIndicesKind) && (aC.matricesIndices = DC.getVerticesData(PC.l.MatricesIndicesKind, lC, oC)), DC.isVerticesDataPresent(PC.l.MatricesWeightsKind) && (aC.matricesWeights = DC.getVerticesData(PC.l.MatricesWeightsKind, lC, oC)), DC.isVerticesDataPresent(PC.l.MatricesIndicesExtraKind) && (aC.matricesIndicesExtra = DC.getVerticesData(PC.l.MatricesIndicesExtraKind, lC, oC)), DC.isVerticesDataPresent(PC.l.MatricesWeightsExtraKind) && (aC.matricesWeightsExtra = DC.getVerticesData(PC.l.MatricesWeightsExtraKind, lC, oC)), aC.indices = DC.VaC(lC, oC), aC
        }
        static CreateRibbon(CC) {
          throw (0, AC.l)("ribbonBuilder")
        }
        static CreateBox(CC) {
          throw (0, AC.l)("boxBuilder")
        }
        static CreateTiledBox(CC) {
          throw (0, AC.l)("tiledBoxBuilder")
        }
        static CreateTiledPlane(CC) {
          throw (0, AC.l)("tiledPlaneBuilder")
        }
        static CreateSphere(CC) {
          throw (0, AC.l)("sphereBuilder")
        }
        static CreateCylinder(CC) {
          throw (0, AC.l)("cylinderBuilder")
        }
        static CreateTorus(CC) {
          throw (0, AC.l)("torusBuilder")
        }
        static CreateLineSystem(CC) {
          throw (0, AC.l)("linesBuilder")
        }
        static CreateDashedLines(CC) {
          throw (0, AC.l)("linesBuilder")
        }
        static CreateGround(CC) {
          throw (0, AC.l)("groundBuilder")
        }
        static CreateTiledGround(CC) {
          throw (0, AC.l)("groundBuilder")
        }
        static CreateGroundFromHeightMap(CC) {
          throw (0, AC.l)("groundBuilder")
        }
        static CreatePlane(CC) {
          throw (0, AC.l)("planeBuilder")
        }
        static CreateDisc(CC) {
          throw (0, AC.l)("discBuilder")
        }
        static CreatePolygon(CC, DC, lC, oC, aC, PC, KC) {
          throw (0, AC.l)("polygonBuilder")
        }
        static CreateIcoSphere(CC) {
          throw (0, AC.l)("icoSphereBuilder")
        }
        static CreatePolyhedron(CC) {
          throw (0, AC.l)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || aC.k.Up();
          throw (0, AC.l)("capsuleBuilder")
        }
        static CreateTorusKnot(CC) {
          throw (0, AC.l)("torusKnotBuilder")
        }
        static ComputeNormals(CC, DC, lC, oC) {
          let PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC = !1,
            SC = !1,
            BC = !1,
            sC = !1,
            ZC = 1,
            UC = 0,
            TC = null;
          oC && (jC = !!oC.facetNormals, SC = !!oC.facetPositions, BC = !!oC.facetPartitioning, ZC = !0 === oC.useRightHandedSystem ? -1 : 1, UC = oC.ratio || 0, sC = !!oC.depthSort, TC = oC.distanceTo, sC && void 0 === TC && (TC = aC.k.Zero()));
          let dC = 0,
            MC = 0,
            IC = 0,
            eC = 0;
          for (BC && oC && oC.bbSize && (dC = oC.subDiv.X * UC / oC.bbSize.x, MC = oC.subDiv.Y * UC / oC.bbSize.y, IC = oC.subDiv.Z * UC / oC.bbSize.z, eC = oC.subDiv.max * oC.subDiv.max, oC.facetPartitioning.length = 0), PC = 0; PC < CC.length; PC++) lC[PC] = 0;
          const qC = DC.length / 3 | 0;
          for (PC = 0; PC < qC; PC++) {
            if (yC = 3 * DC[3 * PC], iC = yC + 1, XC = yC + 2, RC = 3 * DC[3 * PC + 1], EC = RC + 1, xC = RC + 2, nC = 3 * DC[3 * PC + 2], wC = nC + 1, uC = nC + 2, AC = CC[yC] - CC[RC], KC = CC[iC] - CC[EC], LC = CC[XC] - CC[xC], vC = CC[nC] - CC[RC], bC = CC[wC] - CC[EC], cC = CC[uC] - CC[xC], hC = ZC * (KC * cC - LC * bC), kC = ZC * (LC * vC - AC * cC), QC = ZC * (AC * bC - KC * vC), rC = Math.sqrt(hC * hC + kC * kC + QC * QC), rC = 0 === rC ? 1 : rC, hC /= rC, kC /= rC, QC /= rC, jC && oC && (oC.facetNormals[PC].x = hC, oC.facetNormals[PC].y = kC, oC.facetNormals[PC].z = QC), SC && oC && (oC.facetPositions[PC].x = (CC[yC] + CC[RC] + CC[nC]) / 3, oC.facetPositions[PC].y = (CC[iC] + CC[EC] + CC[wC]) / 3, oC.facetPositions[PC].z = (CC[XC] + CC[xC] + CC[uC]) / 3), BC && oC) {
              const DC = Math.floor((oC.facetPositions[PC].x - oC.bInfo.minimum.x * UC) * dC),
                lC = Math.floor((oC.facetPositions[PC].y - oC.bInfo.minimum.y * UC) * MC),
                aC = Math.floor((oC.facetPositions[PC].z - oC.bInfo.minimum.z * UC) * IC),
                AC = Math.floor((CC[yC] - oC.bInfo.minimum.x * UC) * dC),
                KC = Math.floor((CC[iC] - oC.bInfo.minimum.y * UC) * MC),
                LC = Math.floor((CC[XC] - oC.bInfo.minimum.z * UC) * IC),
                vC = Math.floor((CC[RC] - oC.bInfo.minimum.x * UC) * dC),
                bC = Math.floor((CC[EC] - oC.bInfo.minimum.y * UC) * MC),
                cC = Math.floor((CC[xC] - oC.bInfo.minimum.z * UC) * IC),
                hC = Math.floor((CC[nC] - oC.bInfo.minimum.x * UC) * dC),
                kC = Math.floor((CC[wC] - oC.bInfo.minimum.y * UC) * MC),
                QC = Math.floor((CC[uC] - oC.bInfo.minimum.z * UC) * IC),
                rC = AC + oC.subDiv.max * KC + eC * LC,
                jC = vC + oC.subDiv.max * bC + eC * cC,
                SC = hC + oC.subDiv.max * kC + eC * QC,
                BC = DC + oC.subDiv.max * lC + eC * aC;
              oC.facetPartitioning[BC] = oC.facetPartitioning[BC] ? oC.facetPartitioning[BC] : [], oC.facetPartitioning[rC] = oC.facetPartitioning[rC] ? oC.facetPartitioning[rC] : [], oC.facetPartitioning[jC] = oC.facetPartitioning[jC] ? oC.facetPartitioning[jC] : [], oC.facetPartitioning[SC] = oC.facetPartitioning[SC] ? oC.facetPartitioning[SC] : [], oC.facetPartitioning[rC].push(PC), jC != rC && oC.facetPartitioning[jC].push(PC), SC != jC && SC != rC && oC.facetPartitioning[SC].push(PC), BC != rC && BC != jC && BC != SC && oC.facetPartitioning[BC].push(PC)
            }
            if (sC && oC && oC.facetPositions) {
              const CC = oC.depthSortedFacets[PC];
              CC.ind = 3 * PC, CC.sqDistance = aC.k.DistanceSquared(oC.facetPositions[PC], TC)
            }
            lC[yC] += hC, lC[iC] += kC, lC[XC] += QC, lC[RC] += hC, lC[EC] += kC, lC[xC] += QC, lC[nC] += hC, lC[wC] += kC, lC[uC] += QC
          }
          for (PC = 0; PC < lC.length / 3; PC++) hC = lC[3 * PC], kC = lC[3 * PC + 1], QC = lC[3 * PC + 2], rC = Math.sqrt(hC * hC + kC * kC + QC * QC), rC = 0 === rC ? 1 : rC, hC /= rC, kC /= rC, QC /= rC, lC[3 * PC] = hC, lC[3 * PC + 1] = kC, lC[3 * PC + 2] = QC
        }
        static _ComputeSides(DC, lC, oC, PC, AC, KC, LC) {
          const vC = oC.length,
            bC = PC.length;
          let cC, hC;
          switch (DC = DC || CC.DEFAULTSIDE) {
            case CC.FRONTSIDE:
              break;
            case CC.BACKSIDE:
              for (cC = 0; cC < vC; cC += 3) {
                const CC = oC[cC];
                oC[cC] = oC[cC + 2], oC[cC + 2] = CC
              }
              for (hC = 0; hC < bC; hC++) PC[hC] = -PC[hC];
              break;
            case CC.DOUBLESIDE: {
              const CC = lC.length,
                DC = CC / 3;
              for (let oC = 0; oC < CC; oC++) lC[CC + oC] = lC[oC];
              for (cC = 0; cC < vC; cC += 3) oC[cC + vC] = oC[cC + 2] + DC, oC[cC + 1 + vC] = oC[cC + 1] + DC, oC[cC + 2 + vC] = oC[cC] + DC;
              for (hC = 0; hC < bC; hC++) PC[bC + hC] = -PC[hC];
              const kC = AC.length;
              let QC;
              for (QC = 0; QC < kC; QC++) AC[QC + kC] = AC[QC];
              for (KC = KC || new aC.l(0, 0, 1, 1), LC = LC || new aC.l(0, 0, 1, 1), QC = 0, cC = 0; cC < kC / 2; cC++) AC[QC] = KC.x + (KC.z - KC.x) * AC[QC], AC[QC + 1] = KC.y + (KC.w - KC.y) * AC[QC + 1], AC[QC + kC] = LC.x + (LC.z - LC.x) * AC[QC + kC], AC[QC + kC + 1] = LC.y + (LC.w - LC.y) * AC[QC + kC + 1], QC += 2;
              break
            }
          }
        }
        static Parse(DC) {
          const lC = new CC,
            oC = DC.positions;
          oC && lC.set(oC, PC.l.PositionKind);
          const aC = DC.normals;
          aC && lC.set(aC, PC.l.NormalKind);
          const AC = DC.tangents;
          AC && lC.set(AC, PC.l.TangentKind);
          const LC = DC.uvs;
          LC && lC.set(LC, PC.l.UVKind);
          const vC = DC.uvs2;
          vC && lC.set(vC, PC.l.UV2Kind);
          const bC = DC.uvs3;
          bC && lC.set(bC, PC.l.UV3Kind);
          const cC = DC.uvs4;
          cC && lC.set(cC, PC.l.UV4Kind);
          const hC = DC.uvs5;
          hC && lC.set(hC, PC.l.UV5Kind);
          const QC = DC.uvs6;
          QC && lC.set(QC, PC.l.UV6Kind);
          const rC = DC.colors;
          rC && (lC.set(KC.f.CheckColors4(rC, oC.length / 3), PC.l.ColorKind), void 0 !== DC.hasVertexAlpha && (lC.hasVertexAlpha = DC.hasVertexAlpha));
          const yC = DC.matricesIndices;
          yC && lC.set(yC, PC.l.MatricesIndicesKind);
          const iC = DC.matricesWeights;
          iC && lC.set(iC, PC.l.MatricesWeightsKind);
          const XC = DC.indices;
          XC && (lC.indices = XC);
          const RC = DC.materialInfos;
          if (RC) {
            lC.materialInfos = [];
            for (const CC of RC) {
              const DC = new kC;
              DC.indexCount = CC.indexCount, DC.indexStart = CC.indexStart, DC.verticesCount = CC.verticesCount, DC.verticesStart = CC.verticesStart, DC.materialIndex = CC.materialIndex, lC.materialInfos.push(DC)
            }
          }
          return lC
        }
        static ImportVertexData(DC, lC) {
          const oC = CC.Parse(DC);
          lC.setAllVerticesData(oC, DC.updatable)
        }
      }, (() => {
        const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [vC.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], lC = [vC.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], QC = [vC.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], rC = [vC.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, oC.g)(CC, null, DC, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: CC => "_TransformVector3Coordinates" in CC,
            get: CC => CC._TransformVector3Coordinates
          },
          metadata: aC
        }, null, yC), (0, oC.g)(CC, null, lC, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: CC => "_TransformVector3Normals" in CC,
            get: CC => CC._TransformVector3Normals
          },
          metadata: aC
        }, null, yC), (0, oC.g)(CC, null, QC, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: CC => "_TransformVector4Normals" in CC,
            get: CC => CC._TransformVector4Normals
          },
          metadata: aC
        }, null, yC), (0, oC.g)(CC, null, rC, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: CC => "_FlipFaces" in CC,
            get: CC => CC._FlipFaces
          },
          metadata: aC
        }, null, yC), aC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aC
        })
      })(), CC.FRONTSIDE = ((0, oC.k)(CC, yC), 0), CC.BACKSIDE = 1, CC.DOUBLESIDE = 2, CC.DEFAULTSIDE = 0, CC._UniqueIdGenerator = 0, CC
    })()
  },
  43008: (CC, DC, lC) => {
    var oC = lC(39144),
      aC = lC(40814),
      PC = lC(42854),
      AC = lC(42942),
      KC = lC(42704);
    const LC = "bakedVertexAnimationSettingsInstanced";

    function vC(CC) {
      const DC = CC.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return DC instanceof Float32Array || DC instanceof Uint16Array
    }

    function bC(CC, DC, lC, oC) {
      lC.pCC(Number.POSITIVE_INFINITY), oC.pCC(Number.NEGATIVE_INFINITY);
      for (let aC = 0; aC < 3 * DC; aC += 3) {
        const DC = CC[aC],
          PC = CC[aC + 1],
          AC = CC[aC + 2];
        DC < lC.x && (lC.x = DC), PC < lC.y && (lC.y = PC), AC < lC.z && (lC.z = AC), DC > oC.x && (oC.x = DC), PC > oC.y && (oC.y = PC), AC > oC.z && (oC.z = AC)
      }
    }

    function cC(CC, DC, lC) {
      lC && (CC.x -= CC.x * lC.x + lC.y, CC.y -= CC.y * lC.x + lC.y, CC.z -= CC.z * lC.x + lC.y, DC.x += DC.x * lC.x + lC.y, DC.y += DC.y * lC.x + lC.y, DC.z += DC.z * lC.x + lC.y)
    }

    function hC(CC, DC, lC, aC, PC) {
      const AC = oC.g.tQ[7],
        KC = oC.g.tQ[8];
      for (let LC = 0; LC < 2; ++LC)
        for (let vC = 0; vC < 2; ++vC)
          for (let bC = 0; bC < 2; ++bC) AC.set(LC ? DC.x : CC.x, vC ? DC.y : CC.y, bC ? DC.z : CC.z), oC.k.TransformCoordinatesToRef(AC, lC, KC), aC.minimizeInPlace(KC), PC.maximizeInPlace(KC)
    }

    function kC(CC, DC, lC, aC, PC) {
      const AC = oC.g.tQ[7];
      for (let KC = 0; KC < 3 * DC; KC += 3) oC.k.TransformCoordinatesFromFloatsToRef(CC[KC], CC[KC + 1], CC[KC + 2], lC, AC), aC.minimizeInPlace(AC), PC.maximizeInPlace(AC)
    }
    let QC = !1;
    QC || (QC = !0, AC.b.prototype.thinInstanceAdd = function(CC) {
      let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.YV().eQ().getCaps().instancedArrays) return aC.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(CC) ? CC.length : 1);
      const lC = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(CC))
        for (let oC = 0; oC < CC.length; ++oC) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, CC[oC], oC === CC.length - 1 && DC);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, CC, DC);
      return lC
    }, AC.b.prototype.thinInstanceAddSelf = function() {
      let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(oC.d.IdentityReadOnly, CC)
    }, AC.b.prototype.thinInstanceRegisterAttribute = function(CC, DC) {
      CC === KC.l.ColorKind && (CC = KC.l.ColorInstanceKind), this.removeVerticesData(CC), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[CC] = DC, this._userThinInstanceBuffersStorage.sizes[CC] = DC * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[CC] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[CC]), this._userThinInstanceBuffersStorage.vertexBuffers[CC] = new KC.l(this.eQ(), this._userThinInstanceBuffersStorage.data[CC], CC, !0, !1, DC, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[CC])
    }, AC.b.prototype.thinInstanceSetMatrixAt = function(CC, DC) {
      let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || CC >= this._thinInstanceDataStorage.instancesCount) return !1;
      const oC = this._thinInstanceDataStorage.matrixData;
      return DC.copyToArray(oC, 16 * CC), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[CC] = DC), lC && (this.iDC("matrix"), this.JQ || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, AC.b.prototype.thinInstanceSetAttributeAt = function(CC, DC, lC) {
      let oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return CC === KC.l.ColorKind && (CC = KC.l.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[CC] || DC >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(CC, 0), this._userThinInstanceBuffersStorage.data[CC].set(lC, DC * this._userThinInstanceBuffersStorage.strides[CC]), oC && this.iDC(CC), !0)
    }, Object.defineProperty(AC.b.prototype, "ADC", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(CC) {
        const DC = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        CC <= (DC ? DC.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = CC)
      },
      enumerable: !0,
      configurable: !0
    }), AC.b.prototype._thinInstanceCreateMatrixBuffer = function(CC, DC) {
      let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const oC = new KC.b(this.eQ(), DC, !lC, 16, !1, !0);
      for (let aC = 0; aC < 4; aC++) this.setVerticesBuffer(oC.createVertexBuffer(CC + aC, 4 * aC, 4));
      return oC
    }, AC.b.prototype.wDC = function(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (lC = lC || 16, "matrix" === CC) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = DC ? DC.length : 32 * lC, this._thinInstanceDataStorage.matrixData = DC, this._thinInstanceDataStorage.worldMatrices = null, null !== DC ? (this._thinInstanceDataStorage.instancesCount = DC.length / lC, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", DC, oC), this.JQ || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.JQ || this.refreshBoundingInfo());
      else if ("previousMatrix" === CC) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = DC, null !== DC && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", DC, oC));
      else if ("splatIndex" === CC && DC) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = DC.length / lC, this._userThinInstanceBuffersStorage.data[CC] = DC, this._userThinInstanceBuffersStorage.strides[CC] = lC, this._userThinInstanceBuffersStorage.sizes[CC] = DC.length;
        const oC = new KC.b(this.eQ(), DC, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = oC;
        for (let DC = 0; DC < 4; DC++) this.setVerticesBuffer(oC.createVertexBuffer(CC + DC, 4 * DC, 4))
      } else CC === KC.l.ColorKind && (CC = KC.l.ColorInstanceKind), null === DC ? this._userThinInstanceBuffersStorage?.data[CC] && (this.removeVerticesData(CC), delete this._userThinInstanceBuffersStorage.data[CC], delete this._userThinInstanceBuffersStorage.strides[CC], delete this._userThinInstanceBuffersStorage.sizes[CC], delete this._userThinInstanceBuffersStorage.vertexBuffers[CC]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[CC] = DC, this._userThinInstanceBuffersStorage.strides[CC] = lC, this._userThinInstanceBuffersStorage.sizes[CC] = DC.length, this._userThinInstanceBuffersStorage.vertexBuffers[CC] = new KC.l(this.eQ(), DC, CC, !oC, !1, lC, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[CC]))
    }, AC.b.prototype.iDC = function(CC) {
      "matrix" === CC ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(CC), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === CC ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(CC), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === CC ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[CC], 0, this._thinInstanceDataStorage.instancesCount) : (CC === KC.l.ColorKind && (CC = KC.l.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[CC] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[CC].isUpdatable() && this._thinInstanceRecreateBuffer(CC), this._userThinInstanceBuffersStorage.vertexBuffers[CC].updateDirectly(this._userThinInstanceBuffersStorage.data[CC], 0)))
    }, AC.b.prototype.thinInstancePartialBufferUpdate = function(CC, DC, lC) {
      if ("matrix" === CC) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof DC ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * lC * Float32Array.BYTES_PER_ELEMENT, 16 * DC), 16 * lC) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(DC, lC));
      else if (CC === KC.l.ColorKind && (CC = KC.l.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[CC]) {
        const oC = this._userThinInstanceBuffersStorage.vertexBuffers[CC];
        if ("number" === typeof DC) {
          const oC = new Float32Array(this._userThinInstanceBuffersStorage.data[CC].buffer, this._userThinInstanceBuffersStorage.data[CC].byteOffset + lC * this._userThinInstanceBuffersStorage.strides[CC] * Float32Array.BYTES_PER_ELEMENT, DC * this._userThinInstanceBuffersStorage.strides[CC]);
          this._userThinInstanceBuffersStorage.vertexBuffers[CC].updateDirectly(oC, lC * this._userThinInstanceBuffersStorage.strides[CC])
        } else oC.updateDirectly(DC, lC)
      }
    }, AC.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const CC = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let DC = 0; DC < this._thinInstanceDataStorage.instancesCount; ++DC) this._thinInstanceDataStorage.worldMatrices[DC] = oC.d.FromArray(CC, 16 * DC)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, AC.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        aC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const AC = this._thinInstanceDataStorage.boundingVectors;
      if (CC || !this.rawBoundingInfo) {
        if (AC.length = 0, aC && function(CC, DC, lC) {
            const aC = CC._userThinInstanceBuffersStorage,
              AC = aC?.data[LC],
              QC = aC?.strides[LC];
            if (!AC || !QC || QC < 4 || !vC(CC)) return !1;
            const rC = CC._thinInstanceDataStorage.matrixData;
            if (!rC) return !1;
            const yC = {},
              iC = oC.g.Vector4[0],
              XC = oC.g.tQ[1],
              RC = oC.g.tQ[2],
              EC = oC.g.tQ[3],
              xC = oC.g.tQ[4],
              nC = oC.g.tQ[5],
              wC = oC.g.tQ[6],
              uC = oC.g.Matrix[2],
              jC = CC.geometry ? CC.geometry.boundingBias : null,
              SC = CC.getTotalVertices();
            XC.pCC(Number.POSITIVE_INFINITY), RC.pCC(Number.NEGATIVE_INFINITY), EC.pCC(Number.POSITIVE_INFINITY), xC.pCC(Number.NEGATIVE_INFINITY);
            for (let PC = 0; PC < CC._thinInstanceDataStorage.instancesCount; ++PC) {
              const DC = PC * QC;
              iC.set(AC[DC], AC[DC + 1], AC[DC + 2], AC[DC + 3]);
              const aC = CC._getData({
                applyMorph: lC,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: iC,
                updatePositionsArray: !1,
                cache: yC
              }, null, KC.l.PositionKind);
              if (!aC) return !1;
              bC(aC, SC, nC, wC), cC(nC, wC, jC), XC.minimizeInPlace(nC), RC.maximizeInPlace(wC), oC.d.FromArrayToRef(rC, 16 * PC, uC), jC ? hC(nC, wC, uC, EC, xC) : kC(aC, SC, uC, EC, xC)
            }
            return !(!isFinite(XC.x) || !isFinite(EC.x)) && (CC.cW().reConstruct(EC, xC), CC.rawBoundingInfo = new PC.d(XC, RC), function(CC, DC) {
              CC.length = 0;
              for (let lC = 0; lC < DC.boundingBox.vectors.length; ++lC) CC.push(DC.boundingBox.vectors[lC].clone())
            }(DC, CC.rawBoundingInfo), CC._updateBoundingInfo(), !0)
          }(this, AC, lC)) return;
        aC && this.bakedVertexAnimationManager?.isEnabled && vC(this) ? this.refreshBoundingInfo({
          applySkeleton: DC,
          applyMorph: lC,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(DC, lC);
        const CC = this.cW();
        this.rawBoundingInfo = new PC.d(CC.minimum, CC.maximum)
      }
      const QC = this.cW(),
        rC = this._thinInstanceDataStorage.matrixData;
      if (0 === AC.length)
        for (let oC = 0; oC < QC.boundingBox.vectors.length; ++oC) AC.push(QC.boundingBox.vectors[oC].clone());
      oC.g.tQ[0].pCC(Number.POSITIVE_INFINITY), oC.g.tQ[1].pCC(Number.NEGATIVE_INFINITY);
      for (let PC = 0; PC < this._thinInstanceDataStorage.instancesCount; ++PC) {
        oC.d.FromArrayToRef(rC, 16 * PC, oC.g.Matrix[0]);
        for (let CC = 0; CC < AC.length; ++CC) oC.k.TransformCoordinatesToRef(AC[CC], oC.g.Matrix[0], oC.g.tQ[2]), oC.g.tQ[0].minimizeInPlace(oC.g.tQ[2]), oC.g.tQ[1].maximizeInPlace(oC.g.tQ[2])
      }
      QC.reConstruct(oC.g.tQ[0], oC.g.tQ[1]), this._updateBoundingInfo()
    }, AC.b.prototype._thinInstanceRecreateBuffer = function(CC) {
      let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === CC ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, DC)) : "previousMatrix" === CC ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, DC)) : (CC === KC.l.ColorKind && (CC = KC.l.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[CC]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[CC] = new KC.l(this.eQ(), this._userThinInstanceBuffersStorage.data[CC], CC, !DC, !1, this._userThinInstanceBuffersStorage.strides[CC], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[CC]))
    }, AC.b.prototype._thinInstanceUpdateBufferSize = function(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      CC === KC.l.ColorKind && (CC = KC.l.ColorInstanceKind);
      const lC = "matrix" === CC;
      if (!lC && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[CC])) return;
      const oC = lC ? 16 : this._userThinInstanceBuffersStorage.strides[CC],
        aC = lC ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[CC];
      let PC = lC ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[CC];
      const AC = (this._thinInstanceDataStorage.instancesCount + DC) * oC;
      let LC = aC;
      for (; LC < AC;) LC *= 2;
      if (!PC || aC != LC) {
        if (PC) {
          const CC = new Float32Array(LC);
          CC.set(PC, 0), PC = CC
        } else PC = new Float32Array(LC);
        lC ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", PC, !1), this._thinInstanceDataStorage.matrixData = PC, this._thinInstanceDataStorage.matrixBufferSize = LC, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", PC, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[CC]?.dispose(), this._userThinInstanceBuffersStorage.data[CC] = PC, this._userThinInstanceBuffersStorage.sizes[CC] = LC, this._userThinInstanceBuffersStorage.vertexBuffers[CC] = new KC.l(this.eQ(), PC, CC, !0, !1, oC, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[CC]))
      }
    }, AC.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, AC.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  42975: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => XC,
      g: () => rC
    });
    var oC, aC, PC, AC, KC = lC(42530),
      LC = lC(42534),
      vC = lC(42557),
      bC = lC(39174),
      cC = lC(39144),
      hC = lC(42763),
      kC = lC(39182),
      QC = lC(42405);
    let rC = (() => {
      var CC;
      let DC, lC, oC, aC, PC, AC, kC, QC, rC, yC = hC.c,
        iC = [],
        XC = [],
        RC = [],
        EC = [],
        xC = [],
        nC = [],
        wC = [],
        uC = [],
        jC = [],
        SC = [],
        BC = [],
        sC = [],
        ZC = [],
        UC = [],
        TC = [],
        dC = [],
        MC = [],
        IC = [];
      return CC = class extends yC {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(DC) {
          this._billboardMode !== DC && (this._billboardMode = DC, this._cache.useBillboardPosition = 0 !== (this._billboardMode & CC.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(CC) {
          this._infiniteDistance !== CC && (this._infiniteDistance = CC)
        }
        constructor(DC) {
          let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(DC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new cC.k(0, 0, 1), this._up = new cC.k(0, 1, 0), this._right = new cC.k(1, 0, 0), this._position = (0, KC.k)(this, iC, cC.k.Zero()), this._rotation = ((0, KC.k)(this, XC), (0, KC.k)(this, RC, cC.k.Zero())), this._rotationQuaternion = ((0, KC.k)(this, EC), (0, KC.k)(this, xC, null)), this._scaling = ((0, KC.k)(this, nC), (0, KC.k)(this, wC, cC.k.One())), this._transformToBoneReferal = ((0, KC.k)(this, uC), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, KC.k)(this, jC, CC.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, KC.k)(this, SC), (0, KC.k)(this, BC, 1)), this._infiniteDistance = ((0, KC.k)(this, sC), (0, KC.k)(this, ZC, !1)), this.ignoreNonUniformScaling = ((0, KC.k)(this, UC), (0, KC.k)(this, TC, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, KC.k)(this, dC), (0, KC.k)(this, MC, !1)), this._poseMatrix = ((0, KC.k)(this, IC), null), this._localMatrix = cC.d.Zero(), this._usePivotMatrix = !1, this._absolutePosition = cC.k.Zero(), this._absoluteScaling = cC.k.Zero(), this._absoluteRotationQuaternion = cC.e.Identity(), this._pivotMatrix = cC.d.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new bC.c, this._nonUniformScaling = !1, lC && this.YV().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(CC) {
          this._position = CC, this._markAsDirtyInternal()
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
        set rotation(CC) {
          this._rotation = CC, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get xc() {
          return this._scaling
        }
        set xc(CC) {
          this._scaling = CC, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(CC) {
          this._rotationQuaternion = CC, CC && this._rotation.pCC(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return cC.k.TransformNormalFromFloatsToRef(0, 0, this.YV().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return cC.k.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return cC.k.TransformNormalFromFloatsToRef(this.YV().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(CC) {
          return this._poseMatrix ? (this._poseMatrix.mF(CC), this) : (this._poseMatrix = CC.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = cC.d.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const DC = this._cache;
          return this._billboardMode === DC.billboardMode && this._billboardMode === CC.BILLBOARDMODE_NONE && (!DC.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const CC = this._cache;
          CC.localMatrixUpdated = !1, CC.billboardMode = -1, CC.infiniteDistance = !1, CC.useBillboardPosition = !1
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
        setPreTransformMatrix(CC) {
          return this.setPivotMatrix(CC, !1)
        }
        setPivotMatrix(CC) {
          let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.mF(CC), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = DC, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = cC.d.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            DC = arguments.length > 1 ? arguments[1] : void 0,
            lC = arguments.length > 2 ? arguments[2] : void 0;
          const oC = this.clone("Clone of " + (this.name || this.id), CC || this.parent, !0);
          oC && lC && lC(this, oC);
          for (const aC of this.getChildTransformNodes(!0)) aC.instantiateHierarchy(oC, DC, lC);
          return oC
        }
        xH() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return CC ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.pCC(0), this._rotationQuaternion = this._rotationQuaternion || cC.e.Identity(), CC.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = CC, this._absolutePosition.ZDC(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get tLC() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(CC) {
          if (!CC) return this;
          let DC, lC, oC;
          if (void 0 === CC.x) {
            if (arguments.length < 3) return this;
            DC = arguments[0], lC = arguments[1], oC = arguments[2]
          } else DC = CC.x, lC = CC.y, oC = CC.z;
          if (this.parent) {
            const CC = cC.g.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(CC), cC.k.TransformCoordinatesFromFloatsToRef(DC, lC, oC, CC, this.position)
          } else this.position.x = DC, this.position.y = lC, this.position.z = oC;
          return this._absolutePosition.mF(CC), this
        }
        setPositionWithLocalVector(CC) {
          return this.computeWorldMatrix(), this.position = cC.k.TransformNormal(CC, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const CC = cC.g.Matrix[0];
          return this._localMatrix.invertToRef(CC), cC.k.TransformNormal(this.position, CC)
        }
        locallyTranslate(CC) {
          return this.computeWorldMatrix(!0), this.position = cC.k.TransformCoordinates(CC, this._localMatrix), this
        }
        lookAt(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const AC = CC._LookAtVectorCache,
            KC = 0 === PC ? this.position : this.getAbsolutePosition();
          if (DC.subtractToRef(KC, AC), this.setDirection(AC, lC, oC, aC), 1 === PC && this.parent)
            if (this.rotationQuaternion) {
              const CC = cC.g.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(CC);
              const DC = cC.g.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(DC), DC.invert(), CC.multiplyToRef(DC, CC), this.rotationQuaternion.fromRotationMatrix(CC)
            } else {
              const CC = cC.g.Quaternion[0];
              cC.e.FromEulerVectorToRef(this.rotation, CC);
              const DC = cC.g.Matrix[0];
              CC.toRotationMatrix(DC);
              const lC = cC.g.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(lC), lC.invert(), DC.multiplyToRef(lC, DC), CC.fromRotationMatrix(DC), CC.toEulerAnglesToRef(this.rotation)
            } return this
        }
        Z5(CC) {
          const DC = cC.k.Zero();
          return this.getDirectionToRef(CC, DC), DC
        }
        getDirectionToRef(CC, DC) {
          return cC.k.TransformNormalToRef(CC, this.getWorldMatrix(), DC), this
        }
        setDirection(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const aC = -Math.atan2(CC.z, CC.x) + Math.PI / 2,
            PC = Math.sqrt(CC.x * CC.x + CC.z * CC.z),
            AC = -Math.atan2(CC.y, PC);
          return this.rotationQuaternion ? cC.e.RotationYawPitchRollToRef(aC + DC, AC + lC, oC, this.rotationQuaternion) : (this.rotation.x = AC + lC, this.rotation.y = aC + DC, this.rotation.z = oC), this
        }
        setPivotPoint(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.YV().getRenderId() && this.computeWorldMatrix(!0);
          const lC = this.getWorldMatrix();
          if (1 == DC) {
            const DC = cC.g.Matrix[0];
            lC.invertToRef(DC), CC = cC.k.TransformCoordinates(CC, DC)
          }
          return this.setPivotMatrix(cC.d.Translation(-CC.x, -CC.y, -CC.z), !0)
        }
        getPivotPoint() {
          const CC = cC.k.Zero();
          return this.getPivotPointToRef(CC), CC
        }
        getPivotPointToRef(CC) {
          return CC.x = -this._pivotMatrix.m[12], CC.y = -this._pivotMatrix.m[13], CC.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const CC = cC.k.Zero();
          return this.getAbsolutePivotPointToRef(CC), CC
        }
        getAbsolutePivotPointToRef(CC) {
          return this.getPivotPointToRef(CC), cC.k.TransformCoordinatesToRef(CC, this.getWorldMatrix(), CC), this
        }
        RoC(CC) {
          if (this._isDirty) return this;
          if (this._children)
            for (const DC of this._children) DC.RoC(CC);
          return super.RoC(CC)
        }
        setParent(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!DC && !this.parent) return this;
          const aC = cC.g.Quaternion[0],
            PC = cC.g.tQ[0],
            AC = cC.g.tQ[1],
            KC = cC.g.Matrix[1];
          cC.d.IdentityToRef(KC);
          const LC = cC.g.Matrix[0];
          this.computeWorldMatrix(!0);
          let vC = this.rotationQuaternion;
          return vC || (vC = CC._TmpRotation, cC.e.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, vC)), cC.d.ComposeToRef(this.xc, vC, this.position, LC), this.parent && LC.multiplyToRef(this.parent.computeWorldMatrix(!0), LC), DC && (DC.computeWorldMatrix(!0).invertToRef(KC), LC.multiplyToRef(KC, LC)), LC.decompose(AC, aC, PC, lC ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.mF(aC) : aC.toEulerAnglesToRef(this.rotation), this.xc.mF(AC), this.position.mF(PC), this.parent = DC, oC && this.setPivotMatrix(cC.d.Identity()), this
        }
        addChild(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return CC.setParent(this, DC), this
        }
        removeChild(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return CC.parent !== this || CC.setParent(null, DC), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(CC) {
          return this._nonUniformScaling !== CC && (this._nonUniformScaling = CC, !0)
        }
        attachToBone(CC, DC) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = DC, this.parent = CC, CC.getSkeleton().prepare(!0), CC.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = CC ? this._currentParentWhenAttachingToBone : null, this) : (CC && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(DC, lC, oC) {
          let aC;
          if (DC.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.pCC(0)), oC && 0 !== oC) {
            if (this.parent) {
              const CC = this.parent.getWorldMatrix(),
                oC = cC.g.Matrix[0];
              CC.invertToRef(oC), DC = cC.k.TransformNormal(DC, oC), CC.determinant() < 0 && (lC *= -1)
            }
            aC = cC.e.RotationAxisToRef(DC, lC, CC._RotationAxisCache), aC.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else aC = cC.e.RotationAxisToRef(DC, lC, CC._RotationAxisCache), this.rotationQuaternion.multiplyToRef(aC, this.rotationQuaternion);
          return this
        }
        rotateAround(CC, DC, lC) {
          DC.normalize(), this.rotationQuaternion || (this.rotationQuaternion = cC.e.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.pCC(0));
          const oC = cC.g.tQ[0],
            aC = cC.g.tQ[1],
            PC = cC.g.tQ[2],
            AC = cC.g.Quaternion[0],
            KC = cC.g.Matrix[0],
            LC = cC.g.Matrix[1],
            vC = cC.g.Matrix[2],
            bC = cC.g.Matrix[3];
          return CC.subtractToRef(this.position, oC), cC.d.TranslationToRef(oC.x, oC.y, oC.z, KC), cC.d.TranslationToRef(-oC.x, -oC.y, -oC.z, LC), cC.d.RotationAxisToRef(DC, lC, vC), LC.multiplyToRef(vC, bC), bC.multiplyToRef(KC, bC), bC.decompose(aC, AC, PC), this.position.addInPlace(PC), AC.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(CC, DC, lC) {
          const oC = CC.scale(DC);
          if (lC && 0 !== lC) this.setAbsolutePosition(this.getAbsolutePosition().add(oC));
          else {
            const CC = this.getPositionExpressedInLocalSpace().add(oC);
            this.setPositionWithLocalVector(CC)
          }
          return this
        }
        addRotation(CC, DC, lC) {
          let oC;
          this.rotationQuaternion ? oC = this.rotationQuaternion : (oC = cC.g.Quaternion[1], cC.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, oC));
          const aC = cC.g.Quaternion[0];
          return cC.e.RotationYawPitchRollToRef(DC, CC, lC, aC), oC.multiplyInPlace(aC), this.rotationQuaternion || oC.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== CC.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const oC = this.YV().getRenderId();
          if (!this._isDirty && !DC && (this._currentRenderId === oC || this.isSynchronized())) return this._currentRenderId = oC, this._worldMatrix;
          lC = lC || this.YV().activeCamera, this._updateCache();
          const aC = this._cache;
          aC.pivotMatrixUpdated = !1, aC.billboardMode = this.billboardMode, aC.infiniteDistance = this.infiniteDistance, aC.parent = this._parentNode, this._currentRenderId = oC, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const PC = this._getEffectiveParent(),
            AC = CC._TmpScaling;
          let KC, LC = this._position;
          if (this._infiniteDistance && !this.parent && lC) {
            const DC = lC.getWorldMatrix().m;
            LC = CC._TmpTranslation, LC.ZDC(this._position.x + DC[12], this._position.y + DC[13], this._position.z + DC[14])
          }
          if (AC.ZDC(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, KC = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(cC.e.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.ZDC(0, 0, 0))
            }
          } else KC = CC._TmpRotation, cC.e.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, KC);
          if (this._usePivotMatrix) {
            const CC = cC.g.Matrix[1];
            cC.d.ScalingToRef(AC.x, AC.y, AC.z, CC);
            const DC = cC.g.Matrix[0];
            KC.toRotationMatrix(DC), this._pivotMatrix.multiplyToRef(CC, cC.g.Matrix[4]), cC.g.Matrix[4].multiplyToRef(DC, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(LC.x, LC.y, LC.z)
          } else cC.d.ComposeToRef(AC, KC, LC, this._localMatrix);
          if (PC && PC.getWorldMatrix) {
            if (DC && PC.computeWorldMatrix(DC), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const CC = this.parent;
                CC.getSkeleton().prepare(), CC.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), cC.g.Matrix[7])
              } else cC.g.Matrix[7].mF(PC.getWorldMatrix());
              const DC = cC.g.tQ[5],
                lC = cC.g.tQ[6],
                oC = cC.g.Quaternion[0];
              cC.g.Matrix[7].decompose(lC, oC, DC), cC.d.ScalingToRef(lC.x, lC.y, lC.z, cC.g.Matrix[7]), cC.g.Matrix[7].setTranslation(DC), CC.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(oC, DC), this._localMatrix.setTranslation(DC)), this._localMatrix.multiplyToRef(cC.g.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const CC = this.parent;
              CC.getSkeleton().prepare(), this._localMatrix.multiplyToRef(CC.getFinalMatrix(), cC.g.Matrix[6]), cC.g.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(PC.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.mF(this._localMatrix);
          if (lC && this.billboardMode)
            if (aC.useBillboardPosition) {
              const DC = cC.g.tQ[0];
              this._worldMatrix.getTranslationToRef(DC);
              const oC = lC.globalPosition;
              this._worldMatrix.invertToRef(cC.g.Matrix[1]);
              const aC = cC.g.tQ[1];
              cC.k.TransformCoordinatesToRef(oC, cC.g.Matrix[1], aC), aC.normalize();
              const PC = -Math.atan2(aC.z, aC.x) + Math.PI / 2,
                AC = Math.sqrt(aC.x * aC.x + aC.z * aC.z),
                KC = -Math.atan2(aC.y, AC);
              if (cC.e.RotationYawPitchRollToRef(PC, KC, 0, cC.g.Quaternion[0]), (this.billboardMode & CC.BILLBOARDMODE_ALL) !== CC.BILLBOARDMODE_ALL) {
                const DC = cC.g.tQ[1];
                cC.g.Quaternion[0].toEulerAnglesToRef(DC), (this.billboardMode & CC.BILLBOARDMODE_X) !== CC.BILLBOARDMODE_X && (DC.x = 0), (this.billboardMode & CC.BILLBOARDMODE_Y) !== CC.BILLBOARDMODE_Y && (DC.y = 0), (this.billboardMode & CC.BILLBOARDMODE_Z) !== CC.BILLBOARDMODE_Z && (DC.z = 0), cC.d.RotationYawPitchRollToRef(DC.y, DC.x, DC.z, cC.g.Matrix[0])
              } else cC.d.FromQuaternionToRef(cC.g.Quaternion[0], cC.g.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(cC.g.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(cC.g.tQ[0])
            } else {
              const DC = cC.g.tQ[0];
              this._worldMatrix.getTranslationToRef(DC), cC.g.Matrix[1].mF(lC.getViewMatrix());
              const oC = this.YV().useRightHandedSystem;
              if (oC && cC.g.Matrix[1].multiplyToRef(CC._TmpRHRestore, cC.g.Matrix[1]), cC.g.Matrix[1].setTranslationFromFloats(0, 0, 0), cC.g.Matrix[1].invertToRef(cC.g.Matrix[0]), (this.billboardMode & CC.BILLBOARDMODE_ALL) !== CC.BILLBOARDMODE_ALL) {
                cC.g.Matrix[0].decompose(void 0, cC.g.Quaternion[0], void 0);
                const DC = cC.g.tQ[1];
                cC.g.Quaternion[0].toEulerAnglesToRef(DC), (this.billboardMode & CC.BILLBOARDMODE_X) !== CC.BILLBOARDMODE_X && (DC.x = 0), (this.billboardMode & CC.BILLBOARDMODE_Y) !== CC.BILLBOARDMODE_Y && (DC.y = 0), (this.billboardMode & CC.BILLBOARDMODE_Z) !== CC.BILLBOARDMODE_Z && (DC.z = 0), oC && (DC.y += Math.PI), cC.d.RotationYawPitchRollToRef(DC.y, DC.x, DC.z, cC.g.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(cC.g.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(cC.g.tQ[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : PC && PC._nonUniformScaling ? this._updateNonUniformScalingState(PC._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.ZDC(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = cC.d.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), CC) {
            const CC = this.getChildren();
            for (let DC = 0; DC < CC.length; ++DC) {
              const lC = CC[DC];
              if (lC) {
                lC.computeWorldMatrix();
                const CC = cC.g.Matrix[0];
                lC._localMatrix.multiplyToRef(this._localMatrix, CC);
                const DC = cC.g.Quaternion[0];
                CC.decompose(lC.xc, DC, lC.position), lC.rotationQuaternion ? lC.rotationQuaternion.mF(DC) : DC.toEulerAnglesToRef(lC.rotation)
              }
            }
          }
          this.xc.ZDC(1, 1, 1), this.position.ZDC(0, 0, 0), this.rotation.ZDC(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = cC.e.Identity()), this._worldMatrix = cC.d.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(CC) {
          return this.onAfterWorldMatrixUpdateObservable.add(CC), this
        }
        unregisterAfterWorldMatrixUpdate(CC) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(CC), this
        }
        getPositionInCameraSpace() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return CC || (CC = this.YV().activeCamera), cC.k.TransformCoordinates(this.getAbsolutePosition(), CC.getViewMatrix())
        }
        getDistanceToCamera() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return CC || (CC = this.YV().activeCamera), this.getAbsolutePosition().subtract(CC.globalPosition).length()
        }
        clone(DC, lC, oC) {
          const aC = vC.e.Clone((() => new CC(DC, this.YV())), this);
          if (aC.name = DC, aC.id = DC, lC && (aC.parent = lC), !oC) {
            const CC = this.getDescendants(!0);
            for (let lC = 0; lC < CC.length; lC++) {
              const oC = CC[lC];
              oC.clone && oC.clone(DC + "." + oC.name, aC)
            }
          }
          return aC
        }
        serialize(CC) {
          const DC = vC.e.Serialize(this, CC);
          return DC.type = this.getClassName(), DC.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(DC), DC.localMatrix = this.getPivotMatrix().OaC(), DC.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (DC.xH = !0), vC.e.AppendSerializedAnimations(this, DC), DC.Ey = this.serializeAnimationRanges(), DC
        }
        getChildTransformNodes(DC, lC) {
          const oC = [];
          return this._getDescendants(oC, DC, (DC => (!lC || lC(DC)) && DC instanceof CC)), oC
        }
        dispose(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.YV().stopAnimation(this), this.YV().removeTransformNode(this), this._parentContainer) {
            const CC = this._parentContainer.transformNodes.indexOf(this);
            CC > -1 && this._parentContainer.transformNodes.splice(CC, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), CC) {
            const CC = this.getChildTransformNodes(!0);
            for (const DC of CC) DC.parent = null, DC.computeWorldMatrix(!0)
          }
          super.dispose(CC, DC)
        }
        normalizeToUnitCube() {
          let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            lC = arguments.length > 2 ? arguments[2] : void 0,
            oC = null,
            aC = null;
          DC && (this.rotationQuaternion ? (aC = this.rotationQuaternion.clone(), this.rotationQuaternion.ZDC(0, 0, 0, 1)) : this.rotation && (oC = this.rotation.clone(), this.rotation.ZDC(0, 0, 0)));
          const PC = this.getHierarchyBoundingVectors(CC, lC),
            AC = PC.max.subtract(PC.min),
            KC = Math.max(AC.x, AC.y, AC.z);
          if (0 === KC) return this;
          const LC = 1 / KC;
          return this.xc.scaleInPlace(LC), DC && (this.rotationQuaternion && aC ? this.rotationQuaternion.mF(aC) : this.rotation && oC && this.rotation.mF(oC)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const vC = "function" === typeof Symbol && Symbol.metadata ? Object.create(yC[Symbol.metadata] ?? null) : void 0;
        DC = [(0, LC.F)("position")], lC = [(0, LC.F)("rotation")], oC = [(0, LC.y)("rotationQuaternion")], aC = [(0, LC.F)("xc")], PC = [(0, LC.J)("billboardMode")], AC = [(0, LC.J)()], kC = [(0, LC.J)("infiniteDistance")], QC = [(0, LC.J)()], rC = [(0, LC.J)()], (0, KC.g)(null, null, DC, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: CC => "_position" in CC,
            get: CC => CC._position,
            set: (CC, DC) => {
              CC._position = DC
            }
          },
          metadata: vC
        }, iC, XC), (0, KC.g)(null, null, lC, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: CC => "_rotation" in CC,
            get: CC => CC._rotation,
            set: (CC, DC) => {
              CC._rotation = DC
            }
          },
          metadata: vC
        }, RC, EC), (0, KC.g)(null, null, oC, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: CC => "_rotationQuaternion" in CC,
            get: CC => CC._rotationQuaternion,
            set: (CC, DC) => {
              CC._rotationQuaternion = DC
            }
          },
          metadata: vC
        }, xC, nC), (0, KC.g)(null, null, aC, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: CC => "_scaling" in CC,
            get: CC => CC._scaling,
            set: (CC, DC) => {
              CC._scaling = DC
            }
          },
          metadata: vC
        }, wC, uC), (0, KC.g)(null, null, PC, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "_billboardMode" in CC,
            get: CC => CC._billboardMode,
            set: (CC, DC) => {
              CC._billboardMode = DC
            }
          },
          metadata: vC
        }, jC, SC), (0, KC.g)(null, null, AC, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: CC => "scalingDeterminant" in CC,
            get: CC => CC.scalingDeterminant,
            set: (CC, DC) => {
              CC.scalingDeterminant = DC
            }
          },
          metadata: vC
        }, BC, sC), (0, KC.g)(null, null, kC, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: CC => "_infiniteDistance" in CC,
            get: CC => CC._infiniteDistance,
            set: (CC, DC) => {
              CC._infiniteDistance = DC
            }
          },
          metadata: vC
        }, ZC, UC), (0, KC.g)(null, null, QC, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: CC => "ignoreNonUniformScaling" in CC,
            get: CC => CC.ignoreNonUniformScaling,
            set: (CC, DC) => {
              CC.ignoreNonUniformScaling = DC
            }
          },
          metadata: vC
        }, TC, dC), (0, KC.g)(null, null, rC, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: CC => "reIntegrateRotationIntoRotationQuaternion" in CC,
            get: CC => CC.reIntegrateRotationIntoRotationQuaternion,
            set: (CC, DC) => {
              CC.reIntegrateRotationIntoRotationQuaternion = DC
            }
          },
          metadata: vC
        }, MC, IC), vC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vC
        })
      })(), CC.BILLBOARDMODE_NONE = 0, CC.BILLBOARDMODE_X = 1, CC.BILLBOARDMODE_Y = 2, CC.BILLBOARDMODE_Z = 4, CC.BILLBOARDMODE_ALL = 7, CC.BILLBOARDMODE_USE_POSITION = 128, CC.BillboardUseParentOrientation = !1, CC._TmpRotation = cC.e.Zero(), CC._TmpScaling = cC.k.Zero(), CC._TmpTranslation = cC.k.Zero(), CC._TmpRHRestore = cC.d.Scaling(1, 1, -1), CC._LookAtVectorCache = new cC.k(0, 0, 0), CC._RotationAxisCache = new cC.e, CC
    })();

    function yC(CC, DC, lC) {
      const oC = vC.e.Parse((() => new rC(CC.name, DC)), CC, DC, lC);
      if (CC.localMatrix ? oC.setPreTransformMatrix(cC.d.FromArray(CC.localMatrix)) : CC.pivotMatrix && oC.setPivotMatrix(cC.d.FromArray(CC.pivotMatrix)), oC.fn(CC.isEnabled), oC._waitingParsedUniqueId = CC.uniqueId, void 0 !== CC.parentId && (oC._waitingParentId = CC.parentId), void 0 !== CC.parentInstanceIndex && (oC._waitingParentInstanceIndex = CC.parentInstanceIndex), CC.xH && (oC._waitingFreezeWorldMatrix = CC.xH), CC.animations) {
        for (let DC = 0; DC < CC.animations.length; DC++) {
          const lC = CC.animations[DC],
            aC = (0, kC.e)("BABYLON.Animation");
          aC && oC.animations.push(aC.Parse(lC))
        }
        hC.c.ParseAnimationRanges(oC, CC, DC)
      }
      return CC.autoAnimate && DC.beginAnimation(oC, CC.autoAnimateFrom, CC.autoAnimateTo, CC.autoAnimateLoop, CC.autoAnimateSpeed || 1), oC
    }
    let iC = !1;

    function XC() {
      iC || (iC = !0, rC.Parse = yC)
    }(oC = rC.prototype).RY ?? (oC.RY = (0, QC.i)("TransformNode", "RY")), (aC = rC.prototype).applyImpulse ?? (aC.applyImpulse = (0, QC.i)("TransformNode", "applyImpulse")), (PC = rC.prototype).applyAngularImpulse ?? (PC.applyAngularImpulse = (0, QC.i)("TransformNode", "applyAngularImpulse")), (AC = rC.prototype).applyTorque ?? (AC.applyTorque = (0, QC.i)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(rC.prototype, "physicsBody") || Object.defineProperty(rC.prototype, "physicsBody", (0, QC.h)("TransformNode", "physicsBody"))
  },
  42947: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      try {
        const oC = CC.next();
        oC.done ? DC(oC) : oC.value ? oC.value.then((() => {
          oC.value = void 0, DC(oC)
        }), lC) : DC(oC)
      } catch (oC) {
        lC(oC)
      }
    }

    function aC() {
      let CC, DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (lC, aC, PC) => {
        const AC = performance.now();
        void 0 === CC || AC - CC > DC ? (CC = AC, setTimeout((() => {
          oC(lC, aC, PC)
        }), 0)) : oC(lC, aC, PC)
      }
    }

    function PC(CC, DC, lC, oC, aC) {
      const PC = () => {
        let AC;
        const KC = CC => {
          CC.done ? lC(CC.value) : void 0 === AC ? AC = !0 : PC()
        };
        do {
          AC = void 0, aC && aC.aborted ? oC(new Error("Aborted")) : DC(CC, KC, oC), void 0 === AC && (AC = !1)
        } while (AC)
      };
      PC()
    }

    function AC(CC, DC) {
      let lC;
      return PC(CC, oC, (CC => lC = CC), (CC => {
        throw CC
      }), DC), lC
    }
    async function KC(CC, DC, lC) {
      return await new Promise(((oC, aC) => {
        PC(CC, DC, oC, aC, lC)
      }))
    }

    function LC(CC, DC) {
      return function() {
        return AC(CC(...arguments), DC)
      }
    }
    lC.d(DC, {
      b: () => aC,
      d: () => LC,
      e: () => KC,
      h: () => AC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);