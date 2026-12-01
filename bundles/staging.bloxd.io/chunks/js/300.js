export const id = 300;
export const ids = [300];
export const modules = {
  42982: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      h: () => wr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(42879),
      Cr = tr(39312),
      br = tr(39282),
      kr = tr(42988),
      Sr = tr(41029),
      Rr = tr(39332),
      Nr = tr(42666),
      yr = tr(40320),
      qr = tr(39991),
      Br = tr(42737),
      ar = tr(42797);
    let er = (() => {
      var rr;
      let Lr, tr, Rr, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr, ir = kr.d,
        nr = [],
        Dr = [],
        Tr = [],
        Jr = [],
        Wr = [],
        Pr = [],
        or = [],
        Or = [],
        Ar = [],
        dr = [],
        Ir = [],
        Xr = [],
        Mr = [],
        hr = [],
        mr = [],
        Gr = [],
        Qr = [],
        Vr = [],
        zr = [],
        Ur = [],
        rL = [],
        LL = [],
        tL = [],
        pL = [],
        sL = [];
      return rr = class extends ir {
        get position() {
          return this._position
        }
        set position(rr) {
          this._position = rr
        }
        set upVector(rr) {
          this._upVector = rr
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let Lr, tr;
          if (this.mode === rr.PERSPECTIVE_CAMERA) this.fovMode === rr.FOVMODE_VERTICAL_FIXED ? (tr = 2 * this.minZ * Math.tan(this.fov / 2), Lr = this.zB().getAspectRatio(this) * tr) : (Lr = 2 * this.minZ * Math.tan(this.fov / 2), tr = Lr / this.zB().getAspectRatio(this));
          else {
            const rr = this.zB().getRenderWidth() / 2,
              pr = this.zB().getRenderHeight() / 2;
            Lr = (this.orthoRight ?? rr) - (this.orthoLeft ?? -rr), tr = (this.orthoTop ?? pr) - (this.orthoBottom ?? -pr)
          }
          return Lr * tr
        }
        set orthoLeft(rr) {
          this._orthoLeft = rr;
          for (const Lr of this._rigCameras) Lr.orthoLeft = rr
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(rr) {
          this._orthoRight = rr;
          for (const Lr of this._rigCameras) Lr.orthoRight = rr
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(rr) {
          this._orthoBottom = rr;
          for (const Lr of this._rigCameras) Lr.orthoBottom = rr
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(rr) {
          this._orthoTop = rr;
          for (const Lr of this._rigCameras) Lr.orthoTop = rr
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(Lr / (2 * rr))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(rr) {
          this._baseInertia = rr
        }
        set mode(rr) {
          this._mode = rr;
          for (const Lr of this._rigCameras) Lr.mode = rr
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(Lr, tr, sr) {
          let kr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, Br.d)(), super(Lr, sr, !1), this.inputs = (0, pr.j)(this, nr), this._position = (0, pr.j)(this, Dr, br.r.Zero()), this._upVector = ((0, pr.j)(this, Tr), (0, pr.j)(this, Jr, br.r.Up())), this.oblique = ((0, pr.j)(this, Wr), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, pr.j)(this, Pr, .8), this.projectionPlaneTilt = ((0, pr.j)(this, or), (0, pr.j)(this, Or, 0)), this.minZ = ((0, pr.j)(this, Ar), (0, pr.j)(this, dr, 1)), this.maxZ = ((0, pr.j)(this, Ir), (0, pr.j)(this, Xr, 1e4)), this._baseInertia = ((0, pr.j)(this, Mr), .9), this._mode = rr.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new yr.b(0, 0, 1, 1), this.layerMask = (0, pr.j)(this, hr, 268435455), this.fovMode = ((0, pr.j)(this, mr), (0, pr.j)(this, Gr, rr.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, pr.j)(this, Qr), (0, pr.j)(this, Vr, rr.RIG_MODE_NONE)), this.interaxialDistance = ((0, pr.j)(this, zr), (0, pr.j)(this, Ur, void 0)), this.isStereoscopicSideBySide = ((0, pr.j)(this, rL), (0, pr.j)(this, LL, void 0)), this.ignoreCameraMaxZ = ((0, pr.j)(this, tL), (0, pr.j)(this, pL, !1)), this.customRenderTargets = ((0, pr.j)(this, sL), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new Cr.c, this.onProjectionMatrixChangedObservable = new Cr.c, this.onAfterCheckInputsObservable = new Cr.c, this.onRestoreStateObservable = new Cr.c, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new br.c, this._postProcesses = new Array, this._activeMeshes = new Kr.f(256), this._globalPosition = br.r.Zero(), this._computedViewMatrix = br.c.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = br.c.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = br.e.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.rM().defaultCameraLayerMask, this.rM().addCamera(this), kr && !this.rM().activeCamera && (this.rM().activeCamera = this), this.position = tr, this.renderPassId = this.rM().zB().createRenderPassId(`Camera ${Lr}`)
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
          return "BZ"
        }
        toString(rr) {
          let Lr = "Name: " + this.name;
          if (Lr += ", type: " + this.getClassName(), this.animations)
            for (let tr = 0; tr < this.animations.length; tr++) Lr += ", animation[0]: " + this.animations[tr].toString(rr);
          return Lr
        }
        applyVerticalCorrection() {
          const rr = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -rr.x : rr.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(rr) {
          return -1 !== this._activeMeshes.indexOf(rr)
        }
        isReady() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (rr)
            for (const Lr of this._postProcesses)
              if (Lr && !Lr.isReady()) return !1;
          return super.isReady(rr)
        }
        _initCache() {
          super._initCache(), this._cache.position = new br.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new br.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(rr) {
          rr || super._updateCache(), this._cache.position.gJ(this.position), this._cache.upVector.gJ(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const Lr = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let tr = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === Lr;
          if (!tr) return !1;
          const pr = this.zB();
          return this.mode === rr.PERSPECTIVE_CAMERA ? tr = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === pr.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (tr = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === pr.getRenderWidth() && this._cache.renderHeight === pr.getRenderHeight(), this.oblique && (tr = tr && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), tr
        }
        attachControl(rr, Lr) {}
        detachControl(rr) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== rr.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let rr = 0; rr < this._postProcesses.length; rr++)
            if (null !== this._postProcesses[rr]) return this._postProcesses[rr];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const rr = this._getFirstPostProcess();
          rr && rr.markTextureDirty();
          for (let Lr = 0, tr = this._rigCameras.length; Lr < tr; Lr++) {
            const rr = this._rigCameras[Lr],
              tr = rr._rigPostProcess;
            if (tr) {
              "pass" === tr.getEffectName() && (rr.isIntermediate = 0 === this._postProcesses.length), rr._postProcesses = this._postProcesses.slice(0).concat(tr), tr.markTextureDirty()
            } else rr._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !rr.isReusable() && this._postProcesses.indexOf(rr) > -1 ? (Sr.b.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Lr || Lr < 0 ? this._postProcesses.push(rr) : null === this._postProcesses[Lr] ? this._postProcesses[Lr] = rr : this._postProcesses.splice(Lr, 0, rr), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.Zsr(), this._postProcesses.indexOf(rr))
        }
        detachPostProcess(rr) {
          const Lr = this._postProcesses.indexOf(rr); - 1 !== Lr && (this._postProcesses[Lr] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.Zsr(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return br.c.Identity()
        }
        getViewMatrix(rr) {
          return !rr && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.rM().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(rr) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== rr && (this._projectionMatrix = rr)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(Lr) {
          if (this._doNotComputeProjectionMatrix || !Lr && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const tr = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = tr, this._refreshFrustumPlanes = !0;
          const pr = this.zB(),
            sr = this.rM(),
            Kr = pr.GKr;
          if (this.mode === rr.PERSPECTIVE_CAMERA) {
            let Lr;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = pr.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Lr = sr.useRightHandedSystem ? br.c.PerspectiveFovRHToRef : br.c.PerspectiveFovLHToRef, Lr(this.fov, pr.getAspectRatio(this), Kr ? tr : this.minZ, Kr ? this.minZ : tr, this._projectionMatrix, this.fovMode === rr.FOVMODE_VERTICAL_FIXED, pr.isNDCHalfZRange, this.projectionPlaneTilt, Kr)
          } else {
            const rr = pr.getRenderWidth() / 2,
              Lr = pr.getRenderHeight() / 2;
            sr.useRightHandedSystem ? this.oblique ? br.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -rr, this.orthoRight ?? rr, this.orthoBottom ?? -Lr, this.orthoTop ?? Lr, Kr ? tr : this.minZ, Kr ? this.minZ : tr, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, pr.isNDCHalfZRange) : br.c.OrthoOffCenterRHToRef(this.orthoLeft ?? -rr, this.orthoRight ?? rr, this.orthoBottom ?? -Lr, this.orthoTop ?? Lr, Kr ? tr : this.minZ, Kr ? this.minZ : tr, this._projectionMatrix, pr.isNDCHalfZRange) : this.oblique ? br.c.ObliqueOffCenterLHToRef(this.orthoLeft ?? -rr, this.orthoRight ?? rr, this.orthoBottom ?? -Lr, this.orthoTop ?? Lr, Kr ? tr : this.minZ, Kr ? this.minZ : tr, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, pr.isNDCHalfZRange) : br.c.OrthoOffCenterLHToRef(this.orthoLeft ?? -rr, this.orthoRight ?? rr, this.orthoBottom ?? -Lr, this.orthoTop ?? Lr, Kr ? tr : this.minZ, Kr ? this.minZ : tr, this._projectionMatrix, pr.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = pr.getRenderWidth(), this._cache.renderHeight = pr.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(rr) {
          return (this.radius || (this.target ? br.r.Distance(this.position, this.target) : this.position.length())) + rr
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? qr.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = qr.c.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), Lr && this.rigCameras.length > 0) {
            let Lr = !1;
            for (const tr of this.rigCameras) tr._updateFrustumPlanes(), Lr = Lr || rr.isInFrustum(tr._frustumPlanes);
            return Lr
          }
          return rr.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(rr) {
          return this._updateFrustumPlanes(), rr.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, Nr.k)("Ray")
        }
        getForwardRayToRef(rr) {
          throw (0, Nr.k)("Ray")
        }
        dispose(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.rM().stopAnimation(this), this.rM().removeCamera(this); this._rigCameras.length > 0;) {
            const rr = this._rigCameras.pop();
            rr && rr.dispose()
          }
          if (this._parentContainer) {
            const rr = this._parentContainer.cameras.indexOf(this);
            rr > -1 && this._parentContainer.cameras.splice(rr, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== rr.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let rr = this._postProcesses.length;
            for (; --rr >= 0;) {
              const Lr = this._postProcesses[rr];
              Lr && Lr.dispose(this)
            }
          }
          let pr = this.customRenderTargets.length;
          for (; --pr >= 0;) this.customRenderTargets[pr].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.rM().zB().releaseRenderPassId(this.renderPassId), super.dispose(Lr, tr)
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
        setCameraRigMode(Lr, tr) {
          if (this.cameraRigMode !== Lr) {
            for (; this._rigCameras.length > 0;) {
              const rr = this._rigCameras.pop();
              rr && rr.dispose()
            }
            if (this.cameraRigMode = Lr, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = tr.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== rr.RIG_MODE_NONE) {
              const rr = this.createRigCamera(this.name + "_L", 0);
              rr && (rr._isLeftCamera = !0);
              const Lr = this.createRigCamera(this.name + "_R", 1);
              Lr && (Lr._isRightCamera = !0), rr && Lr && (this._rigCameras.push(rr), this._rigCameras.push(Lr))
            }
            this._setRigMode(tr), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(rr) {}
        _getVRProjectionMatrix() {
          return br.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.zB().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(rr, Lr) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[rr] = Lr, "interaxialDistance" === rr && (this._cameraRigParams.stereoHalfAngle = Lr / .0637 * (Math.PI / 180))
        }
        createRigCamera(rr, Lr) {
          return null
        }
        _updateRigCameras() {
          for (let rr = 0; rr < this._rigCameras.length; rr++) this._rigCameras[rr].minZ = this.minZ, this._rigCameras[rr].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[rr].fov = this.fov, this._rigCameras[rr].upVector.gJ(this.upVector);
          this.cameraRigMode === rr.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const rr = ar.e.Serialize(this);
          return rr.uniqueId = this.uniqueId, rr.type = this.getClassName(), this.parent && this.parent._serializeAsParent(rr), this.inputs && this.inputs.serialize(rr), ar.e.AppendSerializedAnimations(this, rr), rr.Ye = this.serializeAnimationRanges(), rr.isEnabled = this.isEnabled(), rr
        }
        clone(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const pr = ar.e.Clone(rr.GetConstructorFromName(this.getClassName(), Lr, this.rM(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return pr.name = Lr, pr.parent = tr, this.onClonedObservable.notifyObservers(pr), pr
        }
        xrr(rr) {
          const Lr = br.r.Zero();
          return this.getDirectionToRef(rr, Lr), Lr
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(rr, Lr) {
          br.r.TransformNormalToRef(rr, this.getWorldMatrix(), Lr)
        }
        static GetConstructorFromName(Lr, tr, pr) {
          let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Kr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Cr = kr.d.Construct(Lr, tr, pr, {
            interaxial_distance: sr,
            isStereoscopicSideBySide: Kr
          });
          return Cr || (() => rr._CreateDefaultParsedCamera(tr, pr))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let rr = this.rM().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (rr *= -1), rr
        }
      }, (() => {
        const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(ir[Symbol.metadata] ?? null) : void 0;
        Lr = [(0, sr.P)("position")], tr = [(0, sr.P)("upVector")], Rr = [(0, sr.T)()], er = [(0, sr.T)()], Zr = [(0, sr.T)()], vr = [(0, sr.T)()], wr = [(0, sr.T)()], xr = [(0, sr.T)()], jr = [(0, sr.T)()], gr = [(0, sr.T)()], cr = [(0, sr.T)()], lr = [(0, sr.T)()], fr = [(0, sr.T)()], ur = [(0, sr.T)()], Hr = [(0, sr.T)()], Er = [(0, sr.T)()], Yr = [(0, sr.T)()], Fr = [(0, sr.T)()], (0, pr.h)(rr, null, Rr, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: rr => "orthoLeft" in rr,
            get: rr => rr.orthoLeft
          },
          metadata: Kr
        }, null, nr), (0, pr.h)(rr, null, er, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: rr => "orthoRight" in rr,
            get: rr => rr.orthoRight
          },
          metadata: Kr
        }, null, nr), (0, pr.h)(rr, null, Zr, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: rr => "orthoBottom" in rr,
            get: rr => rr.orthoBottom
          },
          metadata: Kr
        }, null, nr), (0, pr.h)(rr, null, vr, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: rr => "orthoTop" in rr,
            get: rr => rr.orthoTop
          },
          metadata: Kr
        }, null, nr), (0, pr.h)(rr, null, cr, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: rr => "inertia" in rr,
            get: rr => rr.inertia
          },
          metadata: Kr
        }, null, nr), (0, pr.h)(rr, null, lr, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: rr => "mode" in rr,
            get: rr => rr.mode
          },
          metadata: Kr
        }, null, nr), (0, pr.h)(null, null, Lr, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: rr => "_position" in rr,
            get: rr => rr._position,
            set: (rr, Lr) => {
              rr._position = Lr
            }
          },
          metadata: Kr
        }, Dr, Tr), (0, pr.h)(null, null, tr, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: rr => "_upVector" in rr,
            get: rr => rr._upVector,
            set: (rr, Lr) => {
              rr._upVector = Lr
            }
          },
          metadata: Kr
        }, Jr, Wr), (0, pr.h)(null, null, wr, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: rr => "fov" in rr,
            get: rr => rr.fov,
            set: (rr, Lr) => {
              rr.fov = Lr
            }
          },
          metadata: Kr
        }, Pr, or), (0, pr.h)(null, null, xr, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: rr => "projectionPlaneTilt" in rr,
            get: rr => rr.projectionPlaneTilt,
            set: (rr, Lr) => {
              rr.projectionPlaneTilt = Lr
            }
          },
          metadata: Kr
        }, Or, Ar), (0, pr.h)(null, null, jr, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: rr => "minZ" in rr,
            get: rr => rr.minZ,
            set: (rr, Lr) => {
              rr.minZ = Lr
            }
          },
          metadata: Kr
        }, dr, Ir), (0, pr.h)(null, null, gr, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: rr => "maxZ" in rr,
            get: rr => rr.maxZ,
            set: (rr, Lr) => {
              rr.maxZ = Lr
            }
          },
          metadata: Kr
        }, Xr, Mr), (0, pr.h)(null, null, fr, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: rr => "layerMask" in rr,
            get: rr => rr.layerMask,
            set: (rr, Lr) => {
              rr.layerMask = Lr
            }
          },
          metadata: Kr
        }, hr, mr), (0, pr.h)(null, null, ur, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "fovMode" in rr,
            get: rr => rr.fovMode,
            set: (rr, Lr) => {
              rr.fovMode = Lr
            }
          },
          metadata: Kr
        }, Gr, Qr), (0, pr.h)(null, null, Hr, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "cameraRigMode" in rr,
            get: rr => rr.cameraRigMode,
            set: (rr, Lr) => {
              rr.cameraRigMode = Lr
            }
          },
          metadata: Kr
        }, Vr, zr), (0, pr.h)(null, null, Er, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: rr => "interaxialDistance" in rr,
            get: rr => rr.interaxialDistance,
            set: (rr, Lr) => {
              rr.interaxialDistance = Lr
            }
          },
          metadata: Kr
        }, Ur, rL), (0, pr.h)(null, null, Yr, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: rr => "isStereoscopicSideBySide" in rr,
            get: rr => rr.isStereoscopicSideBySide,
            set: (rr, Lr) => {
              rr.isStereoscopicSideBySide = Lr
            }
          },
          metadata: Kr
        }, LL, tL), (0, pr.h)(null, null, Fr, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: rr => "ignoreCameraMaxZ" in rr,
            get: rr => rr.ignoreCameraMaxZ,
            set: (rr, Lr) => {
              rr.ignoreCameraMaxZ = Lr
            }
          },
          metadata: Kr
        }, pL, sL), Kr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kr
        })
      })(), rr._CreateDefaultParsedCamera = (rr, Lr) => {
        throw (0, Nr.k)("UniversalCamera")
      }, rr.PERSPECTIVE_CAMERA = 0, rr.ORTHOGRAPHIC_CAMERA = 1, rr.FOVMODE_VERTICAL_FIXED = 0, rr.FOVMODE_HORIZONTAL_FIXED = 1, rr.RIG_MODE_NONE = 0, rr.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, rr.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, rr.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, rr.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, rr.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, rr.RIG_MODE_VR = 20, rr.RIG_MODE_CUSTOM = 22, rr.ForceAttachControlToAlwaysPreventDefault = !1, rr
    })();

    function Zr(rr, Lr) {
      const tr = rr.type,
        pr = er.GetConstructorFromName(tr, rr.name, Lr, rr.interaxial_distance, rr.isStereoscopicSideBySide),
        sr = ar.e.Parse(pr, rr, Lr);
      if (void 0 !== rr.parentId && (sr._waitingParentId = rr.parentId), void 0 !== rr.parentInstanceIndex && (sr._waitingParentInstanceIndex = rr.parentInstanceIndex), sr.inputs && (sr.inputs.parse(rr), sr._setupInputs()), rr.upVector && (sr.upVector = br.r.FromArray(rr.upVector)), sr.setPosition && (sr.position.jtr(0, 0, 0), sr.setPosition(br.r.FromArray(rr.position))), rr.target && sr.setTarget && sr.setTarget(br.r.FromArray(rr.target)), rr.cameraRigMode) {
        const Lr = rr.interaxial_distance ? {
          interaxialDistance: rr.interaxial_distance
        } : {};
        sr.setCameraRigMode(rr.cameraRigMode, Lr)
      }
      if (rr.animations) {
        for (let Lr = 0; Lr < rr.animations.length; Lr++) {
          const tr = rr.animations[Lr],
            pr = (0, Rr.d)("BABYLON.Animation");
          pr && sr.animations.push(pr.Parse(tr))
        }
        kr.d.ParseAnimationRanges(sr, rr, Lr)
      }
      return rr.autoAnimate && Lr.beginAnimation(sr, rr.autoAnimateFrom, rr.autoAnimateTo, rr.autoAnimateLoop, rr.autoAnimateSpeed || 1), void 0 !== rr.isEnabled && sr.UH(rr.isEnabled), sr
    }
    let vr = !1;

    function wr() {
      vr || (vr = !0, er.Parse = Zr)
    }
  },
  43002: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = tr(39282);
    class sr {
      constructor(rr, Lr, tr) {
        this._cameraPosition = Lr, this._behavior = tr, this.activeInput = !1, this.speed = 1, this.W4 = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new pr.r, this.rotationAccumulatedPixels = new pr.r, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = pr.r.Zero(), this.rotationDeltaCurrentFrame = pr.r.Zero(), this._zoomVelocity = 0, this._panVelocity = new pr.r, this.referenceFrameRate = 60, this._rotationVelocity = new pr.r, this._prevFrameTimeMs = 0, this._scene = rr
      }
      computeCurrentFrameDeltas() {
        const rr = this._scene.zB().getDeltaTime(),
          Lr = this._getEffectiveDeltaMs(rr);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.ILr(0), this.rotationDeltaCurrentFrame.ILr(0), this.zoomDeltaCurrentFrame = 0, void(rr > 0 && (this._prevFrameTimeMs = rr));
        this.panDeltaCurrentFrame.ILr(0), this.rotationDeltaCurrentFrame.ILr(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.jtr(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * Lr, this.panDeltaCurrentFrame), this._rotationVelocity.jtr(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.jtr(this._rotationVelocity.x * this.speed * this.rotationXSpeed * Lr, this._rotationVelocity.y * this.speed * this.rotationYSpeed * Lr, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.W4 * this._zoomSpeedMultiplier) * Lr, rr > 0 && (this._prevFrameTimeMs = rr), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.ILr(0), this.rotationAccumulatedPixels.ILr(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.ILr(0), this.rotationAccumulatedPixels.ILr(0)
      }
      resetPanVelocity() {
        this._panVelocity.ILr(0), this.panAccumulatedPixels.ILr(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(rr) {
        const Lr = this._scene.zB().getDeltaTime(),
          tr = this._getEffectiveDeltaMs(Lr),
          pr = 1e3 / this.referenceFrameRate;
        return Math.pow(rr, tr / pr)
      }
      getFrameIndependentInputScale(rr) {
        const Lr = 1 - rr;
        if (Lr <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(rr)) / Lr
      }
      _getEffectiveDeltaMs(rr) {
        return rr > 0 ? rr : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(rr, Lr, tr) {
        let pr = rr;
        const sr = this._scene.zB().getDeltaTime(),
          Kr = this._getEffectiveDeltaMs(sr);
        if (0 === Kr) return pr;
        const Cr = this.getFrameIndependentDecay(tr);
        if (pr *= Cr, 0 !== Lr || this.activeInput) {
          const rr = 1 - tr;
          pr += Lr / Kr * (rr > 0 ? (1 - Cr) / rr : 1)
        } else Math.abs(pr) < 1e-6 && (pr = 0);
        return pr
      }
    }
  },
  43010: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    class pr {
      constructor(rr, Lr) {
        this.inputMap = [], this.handlers = rr, this._createDefaultEntries = Lr, this.resetInputMap()
      }
      resolveInteraction(rr, Lr) {
        for (const tr of this.inputMap)
          if (tr.source === rr && this._entryMatches(tr, Lr)) return tr;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(rr, Lr, tr) {
        const pr = this.inputMap;
        for (let sr = 0; sr < pr.length; sr++) {
          const Kr = pr[sr];
          if (Kr.source === rr && Kr.interaction === Lr && this._entryConditionsMatch(Kr, tr)) return Kr
        }
      }
      getEntries(rr, Lr, tr) {
        const pr = [],
          sr = this.inputMap;
        for (let Kr = 0; Kr < sr.length; Kr++) {
          const Cr = sr[Kr];
          Cr.source === rr && Cr.interaction === Lr && this._entryConditionsMatch(Cr, tr) && pr.push(Cr)
        }
        return pr
      }
      addEntry(rr) {
        const Lr = this._entrySpecificity(rr);
        let tr = this.inputMap.length;
        for (let pr = 0; pr < this.inputMap.length; pr++)
          if (this._entrySpecificity(this.inputMap[pr]) < Lr) {
            tr = pr;
            break
          } this.inputMap.splice(tr, 0, rr)
      }
      setInteraction(rr, Lr, tr) {
        const pr = this.resolveInteraction(rr, Lr);
        return pr && this._entryCoversAllConditionsOf(pr, Lr) ? (pr.interaction = tr, !0) : (this.addEntry({
          source: rr,
          ...Lr ?? {},
          interaction: tr
        }), !0)
      }
      _entryCoversAllConditionsOf(rr, Lr) {
        if (!Lr) return !0;
        const tr = rr;
        for (const pr of Object.keys(Lr)) {
          const rr = Lr[pr];
          if (void 0 !== rr)
            if ("modifiers" === pr) {
              const Lr = tr.modifiers ?? {};
              for (const tr of Object.keys(rr))
                if (void 0 !== rr[tr] && void 0 === Lr[tr]) return !1
            } else if (void 0 === tr[pr]) return !1
        }
        return !0
      }
      setInteractions(rr, Lr, tr) {
        let pr = 0;
        const sr = this.inputMap;
        for (let Kr = 0; Kr < sr.length; Kr++) {
          const Cr = sr[Kr];
          Cr.source === rr && this._entryMatches(Cr, Lr) && (Cr.interaction = tr, pr++)
        }
        return pr
      }
      _entryMatches(rr, Lr) {
        switch (rr.source) {
          case "pointer":
            return (void 0 === rr.button || rr.button === Lr?.button) && this._matchModifiers(rr.modifiers, Lr?.modifiers);
          case "wheel":
            return this._matchModifiers(rr.modifiers, Lr?.modifiers);
          case "touch":
            return void 0 === rr.touchCount || rr.touchCount === Lr?.touchCount;
          case "keyboard":
            return (void 0 === rr.key || (Array.isArray(rr.key) ? -1 !== rr.key.indexOf(Lr?.key ?? -1) : rr.key === Lr?.key)) && this._matchModifiers(rr.modifiers, Lr?.modifiers)
        }
      }
      _entryConditionsMatch(rr, Lr) {
        if (!Lr) return !0;
        switch (rr.source) {
          case "pointer":
            return (!("button" in Lr) || rr.button === Lr.button) && (!("modifiers" in Lr) || this._entryModifiersMatch(rr.modifiers, Lr.modifiers));
          case "wheel":
            return !("modifiers" in Lr) || this._entryModifiersMatch(rr.modifiers, Lr.modifiers);
          case "touch":
            return !("touchCount" in Lr) || rr.touchCount === Lr.touchCount;
          case "keyboard":
            if ("key" in Lr) {
              if (void 0 === rr.key) return void 0 === Lr.key;
              if (void 0 === Lr.key || (Array.isArray(rr.key) ? -1 === rr.key.indexOf(Lr.key) : rr.key !== Lr.key)) return !1
            }
            return !("modifiers" in Lr) || this._entryModifiersMatch(rr.modifiers, Lr.modifiers)
        }
      }
      _entrySpecificity(rr) {
        let Lr = 0;
        return "button" in rr && void 0 !== rr.button && Lr++, "key" in rr && void 0 !== rr.key && Lr++, "touchCount" in rr && void 0 !== rr.touchCount && Lr++, "modifiers" in rr && rr.modifiers && Lr++, Lr
      }
      _matchModifiers(rr, Lr) {
        return !rr || (void 0 === rr.ctrl || rr.ctrl === (Lr?.ctrl ?? !1)) && ((void 0 === rr.shift || rr.shift === (Lr?.shift ?? !1)) && (void 0 === rr.alt || rr.alt === (Lr?.alt ?? !1)))
      }
      _entryModifiersMatch(rr, Lr) {
        if (!Lr) return !rr;
        return void 0 !== Lr.ctrl || void 0 !== Lr.shift || void 0 !== Lr.alt ? (void 0 === Lr.ctrl || rr?.ctrl === Lr.ctrl) && ((void 0 === Lr.shift || rr?.shift === Lr.shift) && (void 0 === Lr.alt || rr?.alt === Lr.alt)) : !rr || void 0 === rr.ctrl && void 0 === rr.shift && void 0 === rr.alt
      }
    }
  },
  42973: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Zr,
      e: () => ar
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(42982),
      Cr = tr(39282),
      br = tr(39287),
      kr = tr(42997),
      Sr = tr(42988),
      Rr = tr(43002),
      Nr = tr(43010);
    class yr extends Rr.e {
      constructor(rr, Lr, tr) {
        super(rr, Lr, tr), this.input = new Nr.e({
          translate: (rr, Lr, tr) => {
            this.panAccumulatedPixels.x += rr, this.panAccumulatedPixels.y += Lr, this.panAccumulatedPixels.z += tr
          },
          rotate: (rr, Lr) => {
            this.rotationAccumulatedPixels.x += rr, this.rotationAccumulatedPixels.y += Lr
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
    const qr = Cr.c.Zero(),
      Br = Cr.e.Identity();
    let ar = (() => {
        var rr;
        let Lr, tr, Sr, Rr, Nr = Kr.d,
          ar = [],
          er = [],
          Zr = [],
          vr = [],
          wr = [],
          xr = [],
          jr = [],
          gr = [];
        return rr = class extends Nr {
          get inertia() {
            return this._targetInertia
          }
          set inertia(rr) {
            this._targetInertia = rr, this.movement && (this.movement.panInertia = rr, this.movement.rotationInertia = rr)
          }
          constructor(rr, Lr, tr) {
            super(rr, Lr, tr, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Cr.r(0, 0, 0), this.cameraRotation = new Cr.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, pr.j)(this, ar, !1), this.rotation = ((0, pr.j)(this, er), (0, pr.j)(this, Zr, void 0)), this.rotationQuaternion = (0, pr.j)(this, vr), this.speed = (0, pr.j)(this, wr, 2), this.noRotationConstraint = ((0, pr.j)(this, xr), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = br.b, this._rotationEpsilon = br.b, this.lockedTarget = (0, pr.j)(this, jr, null), this._currentTarget = ((0, pr.j)(this, gr), Cr.r.Zero()), this._initialFocalDistance = 1, this._viewMatrix = Cr.c.Zero(), this._cameraTransformMatrix = Cr.c.Zero(), this._cameraRotationMatrix = Cr.c.Zero(), this._transformedReferencePoint = Cr.r.Zero(), this._deferredPositionUpdate = new Cr.r, this._deferredRotationQuaternionUpdate = new Cr.e, this._deferredRotationUpdate = new Cr.r, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = Cr.r.Forward(this.rM().useRightHandedSystem), this.rotation = new Cr.r(0, this.rM().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new yr(this.rM(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(rr) {
            this.getWorldMatrix();
            const Lr = Cr.k.ra[0],
              tr = Cr.k.ra[1];
            return tr.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(tr, Lr), Lr.scaleInPlace(rr), this.globalPosition.add(Lr)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const rr = this.lockedTarget;
              rr.computeWorldMatrix().getTranslationToRef(rr.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.jtr(0, 0, 0), this.cameraRotation.jtr(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new Cr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Cr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Cr.e(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(rr) {
            rr || super._updateCache();
            const Lr = this._getLockedTargetPosition();
            Lr ? this._cache.lockedTarget ? this._cache.lockedTarget.gJ(Lr) : this._cache.lockedTarget = Lr.clone() : this._cache.lockedTarget = null, this._cache.rotation.gJ(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.gJ(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const rr = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(rr) : !rr) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const rr = this.zB();
            return this.speed * Math.sqrt(rr.getDeltaTime() / (100 * rr.getFps()))
          }
          setTarget(rr) {
            this.upVector.normalize(), this._initialFocalDistance = rr.subtract(this.position).length(), this.position.z === rr.z && (this.position.z += br.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.rM().useRightHandedSystem ? Cr.c.LookAtRHToRef(this.position, rr, Cr.r.UpReadOnly, qr) : Cr.c.LookAtLHToRef(this.position, rr, Cr.r.UpReadOnly, qr), qr.invert();
            const Lr = this.rotationQuaternion || Br;
            Cr.e.FromRotationMatrixToRef(qr, Lr), Lr.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(rr) {
            this.setTarget(rr)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(Cr.k.Matrix[0]), Cr.r.TransformNormalToRef(this.cameraDirection, Cr.k.Matrix[0], Cr.k.ra[0]), this._deferredPositionUpdate.addInPlace(Cr.k.ra[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.gJ(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.gJ(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const rr = this.movement,
              Lr = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            rr.panAccumulatedPixels.addInPlace(this.cameraDirection), rr.rotationAccumulatedPixels.x += this.cameraRotation.x, rr.rotationAccumulatedPixels.y += this.cameraRotation.y, rr.computeCurrentFrameDeltas(), this.cameraDirection.gJ(rr.panDeltaCurrentFrame), this.cameraRotation.set(rr.rotationDeltaCurrentFrame.x, rr.rotationDeltaCurrentFrame.y);
            const tr = this.speed * this._panningEpsilon;
            !Lr && Math.abs(this.cameraDirection.x) < tr && Math.abs(this.cameraDirection.y) < tr && Math.abs(this.cameraDirection.z) < tr && (this.cameraDirection.ILr(0), rr.resetPanVelocity());
            const pr = this.invertRotation ? -this.inverseRotationSpeed : 1,
              sr = this._decideIfNeedsToMove(),
              Kr = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.gJ(this.rotation), this._deferredPositionUpdate.gJ(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.gJ(this.rotationQuaternion), sr && this._updatePosition(), Kr) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * pr, this._deferredRotationUpdate.y += this.cameraRotation.y * pr, !this.noRotationConstraint) {
                const rr = 1.570796;
                this._deferredRotationUpdate.x > rr && (this._deferredRotationUpdate.x = rr), this._deferredRotationUpdate.x < -rr && (this._deferredRotationUpdate.x = -rr)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.gJ(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (Cr.e.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.gJ(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.ILr(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Cr.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return Cr.r.TransformNormalToRef(Cr.r.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), Cr.r.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? kr.d.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (Cr.e.FromEulerVectorToRef(this.rotation, Br), kr.d.Y.rotateByQuaternionToRef(Br, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(rr, Lr, tr) {
            if (this.rM().useRightHandedSystem ? Cr.c.LookAtRHToRef(rr, Lr, tr, this._viewMatrix) : Cr.c.LookAtLHToRef(rr, Lr, tr, this._viewMatrix), this.parent) {
              const rr = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(rr, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(Lr, tr) {
            if (this.cameraRigMode !== Kr.d.RIG_MODE_NONE) {
              const tr = new rr(Lr, this.position.clone(), this.rM());
              return tr.isRigCamera = !0, tr.rigParent = this, this.cameraRigMode === Kr.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Cr.e), tr._cameraRigParams = {}, tr.rotationQuaternion = new Cr.e), tr.mode = this.mode, tr.orthoLeft = this.orthoLeft, tr.orthoRight = this.orthoRight, tr.orthoTop = this.orthoTop, tr.orthoBottom = this.orthoBottom, tr
            }
            return null
          }
          _updateRigCameras() {
            const rr = this._rigCameras[0],
              Lr = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case Kr.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Kr.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Kr.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case Kr.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Kr.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const tr = this.cameraRigMode === Kr.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  pr = this.cameraRigMode === Kr.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * tr, rr), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * pr, Lr);
                break
              }
              case Kr.d.RIG_MODE_VR:
                rr.rotationQuaternion && Lr.rotationQuaternion && this.rotationQuaternion ? (rr.rotationQuaternion.gJ(this.rotationQuaternion), Lr.rotationQuaternion.gJ(this.rotationQuaternion)) : (rr.rotation.gJ(this.rotation), Lr.rotation.gJ(this.rotation)), rr.position.gJ(this.position), Lr.position.gJ(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(Lr, tr) {
            this.getTarget().subtractToRef(this.position, rr._TargetFocalPoint), rr._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const pr = rr._TargetFocalPoint.addInPlace(this.position);
            Cr.c.TranslationToRef(-pr.x, -pr.y, -pr.z, rr._TargetTransformMatrix), rr._TargetTransformMatrix.multiplyToRef(Cr.c.RotationAxis(tr.upVector, Lr), rr._RigCamTransformMatrix), Cr.c.TranslationToRef(pr.x, pr.y, pr.z, rr._TargetTransformMatrix), rr._RigCamTransformMatrix.multiplyToRef(rr._TargetTransformMatrix, rr._RigCamTransformMatrix), Cr.r.TransformCoordinatesToRef(this.position, rr._RigCamTransformMatrix, tr.position), tr.setTarget(pr)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Nr[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.T)()], tr = [(0, sr.P)()], Sr = [(0, sr.T)()], Rr = [(0, sr.B)("lockedTargetId")], (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: rr => "updateUpVectorFromRotation" in rr,
              get: rr => rr.updateUpVectorFromRotation,
              set: (rr, Lr) => {
                rr.updateUpVectorFromRotation = Lr
              }
            },
            metadata: Kr
          }, ar, er), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: rr => "rotation" in rr,
              get: rr => rr.rotation,
              set: (rr, Lr) => {
                rr.rotation = Lr
              }
            },
            metadata: Kr
          }, Zr, vr), (0, pr.h)(null, null, Sr, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: rr => "speed" in rr,
              get: rr => rr.speed,
              set: (rr, Lr) => {
                rr.speed = Lr
              }
            },
            metadata: Kr
          }, wr, xr), (0, pr.h)(null, null, Rr, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: rr => "lockedTarget" in rr,
              get: rr => rr.lockedTarget,
              set: (rr, Lr) => {
                rr.lockedTarget = Lr
              }
            },
            metadata: Kr
          }, jr, gr), Kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kr
          })
        })(), rr._RigCamTransformMatrix = new Cr.c, rr._TargetTransformMatrix = new Cr.c, rr._TargetFocalPoint = new Cr.r, rr
      })(),
      er = !1;

    function Zr() {
      er || (er = !0, Sr.d.AddNodeConstructor("TargetCamera", ((rr, Lr) => () => new ar(rr, Cr.r.Zero(), Lr))))
    }
  },
  42733: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(42680);
    let sr = !1;

    function Kr() {
      sr || (sr = !0, pr.e.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, pr.e.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, pr.e.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, pr.e.prototype.getAspectRatio = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = rr.viewport;
        return this.getRenderWidth(Lr) * tr.width / (this.getRenderHeight(Lr) * tr.height)
      }, pr.e.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, pr.e.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  42809: (rr, Lr, tr) => {
    var pr = tr(42680),
      sr = tr(42811);
    let Kr = !1;
    Kr || (Kr = !0, (0, sr.B)(), pr.e.prototype._loadFileAsync = async function(rr, Lr, tr) {
      return await new Promise(((pr, sr) => {
        this._loadFile(rr, (rr => {
          pr(rr)
        }), void 0, Lr, tr, ((rr, Lr) => {
          sr(Lr)
        }))
      }))
    })
  },
  42805: (rr, Lr, tr) => {
    (0, tr(42737).d)()
  },
  42737: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(42680);
    let sr = !1;

    function Kr() {
      sr || (sr = !0, pr.e.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, pr.e.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, pr.e.prototype.createRenderPassId = function(rr) {
        const Lr = ++pr.e._RenderPassIdCounter;
        return this._renderPassNames[Lr] = rr ?? "NONAME", Lr
      }, pr.e.prototype.releaseRenderPassId = function(rr) {
        this._renderPassNames[rr] = void 0;
        for (let Lr = 0; Lr < this.scenes.length; ++Lr) {
          const tr = this.scenes[Lr];
          for (let Lr = 0; Lr < tr.meshes.length; ++Lr) {
            const pr = tr.meshes[Lr];
            if (pr._releaseRenderPassId(rr), pr.hY)
              for (let Lr = 0; Lr < pr.hY.length; ++Lr) {
                pr.hY[Lr]._removeDrawWrapper(rr)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(rr)
      })
    }
  },
  42845: (rr, Lr, tr) => {
    var pr = tr(42853),
      sr = tr(42680);
    let Kr = !1;
    Kr || (Kr = !0, sr.e.GetCompatibleTextureLoader = pr.c)
  },
  42742: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(42622);
    let sr = !1;

    function Kr() {
      sr || (sr = !0, pr.ThinEngine.prototype.setAlphaMode = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[tr] === rr) {
          if (!Lr) {
            const Lr = 0 === rr;
            this.depthCullingState.depthMask !== Lr && (this.depthCullingState.depthMask = Lr)
          }
          return
        }
        const pr = 0 === rr;
        this._alphaState.setAlphaBlend(!pr, tr), this._alphaState.setAlphaMode(rr, tr), Lr || (this.depthCullingState.depthMask = pr), this._alphaMode[tr] = rr
      })
    }
  },
  42752: (rr, Lr, tr) => {
    var pr = tr(42611),
      sr = tr(41029),
      Kr = tr(42622),
      Cr = tr(42754),
      br = tr(42717);
    class kr extends Cr.b {
      setDepthStencilTexture(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(rr, Lr), !rr) return;
        const tr = this._engine,
          pr = this._context,
          sr = rr._hardwareTexture;
        if (sr && rr._autoMSAAManagement && this._MSAAFramebuffer) {
          const Lr = tr._currentFramebuffer;
          tr._bindUnboundFramebuffer(this._MSAAFramebuffer), pr.framebufferRenderbuffer(pr.FRAMEBUFFER, (0, br.c)(rr.format) ? pr.DEPTH_STENCIL_ATTACHMENT : pr.DEPTH_ATTACHMENT, pr.RENDERBUFFER, sr.getMSAARenderBuffer()), tr._bindUnboundFramebuffer(Lr)
        }
      }
      constructor(rr, Lr, tr, pr, sr) {
        super(rr, Lr, tr, pr), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = sr
      }
      _cloneRenderTargetWrapper() {
        let rr;
        return this._colorTextureArray && this._depthStencilTextureArray ? (rr = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), rr.texture.isReady = !0) : rr = super._cloneRenderTargetWrapper(), rr
      }
      _swapRenderTargetWrapper(rr) {
        super._swapRenderTargetWrapper(rr), rr._framebuffer = this._framebuffer, rr._depthStencilBuffer = this._depthStencilBuffer, rr._MSAAFramebuffer = this._MSAAFramebuffer, rr._colorTextureArray = this._colorTextureArray, rr._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Kr = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const rr = this._engine,
            Lr = rr._currentFramebuffer,
            tr = this._context;
          rr._bindUnboundFramebuffer(this._framebuffer), tr.framebufferRenderbuffer(tr.FRAMEBUFFER, tr.DEPTH_STENCIL_ATTACHMENT, tr.RENDERBUFFER, null), tr.framebufferRenderbuffer(tr.FRAMEBUFFER, tr.DEPTH_ATTACHMENT, tr.RENDERBUFFER, null), tr.framebufferRenderbuffer(tr.FRAMEBUFFER, tr.STENCIL_ATTACHMENT, tr.RENDERBUFFER, null), rr._bindUnboundFramebuffer(Lr), tr.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(rr, Lr, tr, pr, sr, Kr)
      }
      shareDepth(rr) {
        super.shareDepth(rr);
        const Lr = this._context,
          tr = this._depthStencilBuffer,
          pr = rr._MSAAFramebuffer || rr._framebuffer,
          sr = this._engine;
        rr._depthStencilBuffer && rr._depthStencilBuffer !== tr && Lr.deleteRenderbuffer(rr._depthStencilBuffer), rr._depthStencilBuffer = tr;
        const Kr = rr._generateStencilBuffer ? Lr.DEPTH_STENCIL_ATTACHMENT : Lr.DEPTH_ATTACHMENT;
        sr._bindUnboundFramebuffer(pr), Lr.framebufferRenderbuffer(Lr.FRAMEBUFFER, Kr, Lr.RENDERBUFFER, tr), sr._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sr = rr._hardwareTexture;
        if (!sr) return;
        const Kr = this._framebuffer,
          Cr = this._engine,
          br = Cr._currentFramebuffer;
        let kr;
        if (Cr._bindUnboundFramebuffer(Kr), Cr.Ea > 1) {
          const Kr = this._context;
          kr = Kr["COLOR_ATTACHMENT" + Lr], rr.is2DArray || rr.is3D ? (tr = tr ?? this.layerIndices?.[Lr] ?? 0, Kr.framebufferTextureLayer(Kr.FRAMEBUFFER, kr, sr.underlyingResource, pr, tr)) : rr.isCube ? (tr = tr ?? this.faceIndices?.[Lr] ?? 0, Kr.framebufferTexture2D(Kr.FRAMEBUFFER, kr, Kr.TEXTURE_CUBE_MAP_POSITIVE_X + tr, sr.underlyingResource, pr)) : Kr.framebufferTexture2D(Kr.FRAMEBUFFER, kr, Kr.TEXTURE_2D, sr.underlyingResource, pr)
        } else {
          const rr = this._context;
          kr = rr["COLOR_ATTACHMENT" + Lr + "_WEBGL"];
          const Kr = void 0 !== tr ? rr.TEXTURE_CUBE_MAP_POSITIVE_X + tr : rr.TEXTURE_2D;
          rr.framebufferTexture2D(rr.FRAMEBUFFER, kr, Kr, sr.underlyingResource, pr)
        }
        if (rr._autoMSAAManagement && this._MSAAFramebuffer) {
          const rr = this._context;
          Cr._bindUnboundFramebuffer(this._MSAAFramebuffer), rr.framebufferRenderbuffer(rr.FRAMEBUFFER, kr, rr.RENDERBUFFER, sr.getMSAARenderBuffer())
        }
        Cr._bindUnboundFramebuffer(br)
      }
      setTexture(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(rr, Lr, tr), this._bindTextureRenderTarget(rr, Lr)
      }
      setLayerAndFaceIndices(rr, Lr) {
        if (super.setLayerAndFaceIndices(rr, Lr), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const tr = this._attachments?.length ?? this.textures.length;
        for (let pr = 0; pr < tr; pr++) {
          const rr = this.textures[pr];
          rr && (rr.is2DArray || rr.is3D ? this._bindTextureRenderTarget(rr, pr, this.layerIndices[pr]) : rr.isCube ? this._bindTextureRenderTarget(rr, pr, this.faceIndices[pr]) : this._bindTextureRenderTarget(rr, pr))
        }
      }
      setLayerAndFaceIndex() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(rr, Lr, tr), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const pr = this.textures[rr];
        pr.is2DArray || pr.is3D ? this._bindTextureRenderTarget(this.textures[rr], rr, this.layerIndices[rr]) : pr.isCube && this._bindTextureRenderTarget(this.textures[rr], rr, this.faceIndices[rr])
      }
      resolveMSAATextures() {
        const rr = this._engine,
          Lr = rr._currentFramebuffer;
        rr._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), rr._bindUnboundFramebuffer(Lr)
      }
      dispose() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const Lr = this._context;
        rr || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (Lr.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (Lr.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (Lr.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(rr)
      }
    }
    let Sr = !1;
    Sr || (Sr = !0, Kr.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(rr, Lr, tr) {
      const pr = new kr(rr, Lr, tr, this, this._gl);
      return this._renderTargetWrapperCache.push(pr), pr
    }, Kr.ThinEngine.prototype.createRenderTargetTexture = function(rr, Lr) {
      const tr = this._createHardwareRenderTargetWrapper(!1, !1, rr);
      let pr, sr, Kr = !0,
        Cr = !1,
        br = !1,
        kr = 1;
      void 0 !== Lr && "object" === typeof Lr && (Kr = Lr.generateDepthBuffer ?? !0, Cr = !!Lr.generateStencilBuffer, br = !!Lr.noColorAttachment, pr = Lr.colorAttachment, kr = Lr.samples ?? 1, sr = Lr.label);
      const Sr = pr || (br ? null : this._createInternalTexture(rr, Lr, !0, 5)),
        Rr = rr.width || rr,
        Nr = rr.height || rr,
        yr = this._currentFramebuffer,
        qr = this._gl,
        Br = qr.createFramebuffer();
      if (this._bindUnboundFramebuffer(Br), tr._depthStencilBuffer = this._setupFramebufferDepthAttachments(Cr, Kr, Rr, Nr), !Sr || Sr.is2DArray || Sr.is3D || qr.framebufferTexture2D(qr.FRAMEBUFFER, qr.COLOR_ATTACHMENT0, qr.TEXTURE_2D, Sr._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(yr), tr.label = sr ?? "RenderTargetWrapper", tr._framebuffer = Br, tr._generateDepthBuffer = Kr, tr._generateStencilBuffer = Cr, tr.setTextures(Sr), pr) {
        if (tr._samples = pr.samples, pr.samples > 1) {
          const rr = pr._hardwareTexture.getMSAARenderBuffer(0);
          tr._MSAAFramebuffer = qr.createFramebuffer(), this._bindUnboundFramebuffer(tr._MSAAFramebuffer), qr.framebufferRenderbuffer(qr.FRAMEBUFFER, qr.COLOR_ATTACHMENT0, qr.RENDERBUFFER, rr), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(tr, kr);
      return tr
    }, Kr.ThinEngine.prototype._createDepthStencilTexture = function(rr, Lr, tr) {
      const Kr = this._gl,
        Cr = rr.layers || 0,
        kr = rr.depth || 0;
      let Sr = Kr.TEXTURE_2D;
      0 !== Cr ? Sr = Kr.TEXTURE_2D_ARRAY : 0 !== kr && (Sr = Kr.TEXTURE_3D);
      const Rr = new pr.b(this, 12);
      if (Rr.label = Lr.label, !this._caps.depthTextureExtension) return sr.b.Error("Depth texture is not supported by your browser or hardware."), Rr;
      const Nr = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...Lr
      };
      if (this._bindTextureDirectly(Sr, Rr, !0), this._setupDepthStencilTexture(Rr, rr, 0 !== Nr.comparisonFunction && Nr.bilinearFiltering, Nr.comparisonFunction, Nr.samples), void 0 !== Nr.depthTextureFormat) {
        if (15 !== Nr.depthTextureFormat && 16 !== Nr.depthTextureFormat && 17 !== Nr.depthTextureFormat && 13 !== Nr.depthTextureFormat && 14 !== Nr.depthTextureFormat && 18 !== Nr.depthTextureFormat) return sr.b.Error(`Depth texture ${Nr.depthTextureFormat} format is not supported.`), Rr;
        Rr.format = Nr.depthTextureFormat
      } else Rr.format = Nr.generateStencil ? 13 : 16;
      const yr = (0, br.c)(Rr.format),
        qr = this._getWebGLTextureTypeFromDepthTextureFormat(Rr.format),
        Br = yr ? Kr.DEPTH_STENCIL : Kr.DEPTH_COMPONENT,
        ar = this._getInternalFormatFromDepthTextureFormat(Rr.format, !0, yr);
      return Rr.is2DArray ? Kr.texImage3D(Sr, 0, ar, Rr.width, Rr.height, Cr, 0, Br, qr, null) : Rr.is3D ? Kr.texImage3D(Sr, 0, ar, Rr.width, Rr.height, kr, 0, Br, qr, null) : Kr.texImage2D(Sr, 0, ar, Rr.width, Rr.height, 0, Br, qr, null), this._bindTextureDirectly(Sr, null), this._internalTexturesCache.push(Rr), tr._depthStencilBuffer && (Kr.deleteRenderbuffer(tr._depthStencilBuffer), tr._depthStencilBuffer = null), this._bindUnboundFramebuffer(tr._MSAAFramebuffer ?? tr._framebuffer), tr._generateStencilBuffer = yr, tr._depthStencilTextureWithStencil = yr, tr._depthStencilBuffer = this._setupFramebufferDepthAttachments(tr._generateStencilBuffer, tr._generateDepthBuffer, tr.width, tr.height, tr.samples, Rr.format), this._bindUnboundFramebuffer(null), Rr
    }, Kr.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(rr, Lr) {
      if (this.Ea < 2 || !rr) return 1;
      if (rr.samples === Lr) return Lr;
      const tr = this._gl;
      Lr = Math.min(Lr, this.getCaps().maxMSAASamples), rr._depthStencilBuffer && (tr.deleteRenderbuffer(rr._depthStencilBuffer), rr._depthStencilBuffer = null), rr._MSAAFramebuffer && (tr.deleteFramebuffer(rr._MSAAFramebuffer), rr._MSAAFramebuffer = null);
      const pr = rr.texture?._hardwareTexture;
      if (pr?.releaseMSAARenderBuffers(), rr.texture && Lr > 1 && "function" === typeof tr.renderbufferStorageMultisample) {
        const sr = tr.createFramebuffer();
        if (!sr) throw new Error("Unable to create multi sampled framebuffer");
        rr._MSAAFramebuffer = sr, this._bindUnboundFramebuffer(rr._MSAAFramebuffer);
        const Kr = this._createRenderBuffer(rr.texture.width, rr.texture.height, Lr, -1, this._getRGBABufferInternalSizedFormat(rr.texture.type, rr.texture.format, rr.texture._useSRGBBuffer), tr.COLOR_ATTACHMENT0, !1);
        if (!Kr) throw new Error("Unable to create multi sampled framebuffer");
        pr?.addMSAARenderBuffer(Kr)
      }
      this._bindUnboundFramebuffer(rr._MSAAFramebuffer ?? rr._framebuffer), rr.texture && (rr.texture.samples = Lr), rr._samples = Lr;
      const sr = rr._depthStencilTexture ? rr._depthStencilTexture.format : void 0;
      return rr._depthStencilBuffer = this._setupFramebufferDepthAttachments(rr._generateStencilBuffer, rr._generateDepthBuffer, rr.width, rr.height, Lr, sr), this._bindUnboundFramebuffer(null), Lr
    }, Kr.ThinEngine.prototype._setupDepthStencilTexture = function(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const Kr = Lr.width ?? Lr,
        Cr = Lr.height ?? Lr,
        br = Lr.layers || 0,
        kr = Lr.depth || 0;
      rr.baseWidth = Kr, rr.baseHeight = Cr, rr.width = Kr, rr.height = Cr, rr.is2DArray = br > 0, rr.depth = br || kr, rr.isReady = !0, rr.samples = sr, rr.generateMipMaps = !1, rr.samplingMode = tr ? 2 : 1, rr.type = 0, rr._comparisonFunction = pr;
      const Sr = this._gl,
        Rr = this._getTextureTarget(rr),
        Nr = this._getSamplingParameters(rr.samplingMode, !1);
      Sr.texParameteri(Rr, Sr.TEXTURE_MAG_FILTER, Nr.mag), Sr.texParameteri(Rr, Sr.TEXTURE_MIN_FILTER, Nr.min), Sr.texParameteri(Rr, Sr.TEXTURE_WRAP_S, Sr.CLAMP_TO_EDGE), Sr.texParameteri(Rr, Sr.TEXTURE_WRAP_T, Sr.CLAMP_TO_EDGE), this.Ea > 1 && (0 === pr ? (Sr.texParameteri(Rr, Sr.TEXTURE_COMPARE_FUNC, 515), Sr.texParameteri(Rr, Sr.TEXTURE_COMPARE_MODE, Sr.NONE)) : (Sr.texParameteri(Rr, Sr.TEXTURE_COMPARE_FUNC, pr), Sr.texParameteri(Rr, Sr.TEXTURE_COMPARE_MODE, Sr.COMPARE_REF_TO_TEXTURE)))
    })
  },
  42601: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.d
    });
    var pr = tr(42604);
    (0, tr(42742).e)();
    var sr = tr(42622);
    let Kr = !1;
    ! function() {
      if (Kr) return;
      Kr = !0;
      const rr = new WeakMap,
        Lr = new WeakMap,
        tr = new WeakMap,
        pr = new WeakMap;
      sr.ThinEngine.prototype.getAlphaToCoverage = function() {
        return rr.get(this) ?? !1
      }, sr.ThinEngine.prototype.setAlphaToCoverage = function(tr) {
        (rr.get(this) !== tr || this._gl && Lr.get(this) !== this._gl) && (rr.set(this, tr), this._gl && (tr ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), Lr.set(this, this._gl)))
      }, Object.defineProperty(sr.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (pr.get(this) !== this._gl && (tr.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), pr.set(this, this._gl)), tr.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var Cr = tr(42611),
      br = tr(41029),
      kr = tr(42704);
    let Sr = !1;
    ! function() {
      function rr(rr, Lr, tr, pr) {
        let sr, Kr = 1;
        1 === pr ? sr = new Float32Array(Lr * tr * 4) : 2 === pr ? (sr = new Uint16Array(Lr * tr * 4), Kr = 15360) : sr = 7 === pr ? new Uint32Array(Lr * tr * 4) : new Uint8Array(Lr * tr * 4);
        for (let Cr = 0; Cr < Lr; Cr++)
          for (let pr = 0; pr < tr; pr++) {
            const tr = 3 * (pr * Lr + Cr),
              br = 4 * (pr * Lr + Cr);
            sr[br + 0] = rr[tr + 0], sr[br + 1] = rr[tr + 1], sr[br + 2] = rr[tr + 2], sr[br + 3] = Kr
          }
        return sr
      }

      function Lr(rr) {
        return function(Lr, tr, pr, sr, Kr, br, kr, Sr) {
          let Rr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Nr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const yr = rr ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            qr = rr ? 10 : 11,
            Br = new Cr.b(this, qr);
          Br.baseWidth = tr, Br.baseHeight = pr, Br.baseDepth = sr, Br.width = tr, Br.height = pr, Br.depth = sr, Br.format = Kr, Br.type = Nr, Br.generateMipMaps = br, Br.samplingMode = Sr, rr ? Br.is3D = !0 : Br.is2DArray = !0, this._doNotHandleContextLost || (Br._bufferView = Lr), rr ? this.updateRawTexture3D(Br, Lr, Kr, kr, Rr, Nr) : this.updateRawTexture2DArray(Br, Lr, Kr, kr, Rr, Nr), this._bindTextureDirectly(yr, Br, !0);
          const ar = this._getSamplingParameters(Sr, br);
          return this._gl.texParameteri(yr, this._gl.TEXTURE_MAG_FILTER, ar.mag), this._gl.texParameteri(yr, this._gl.TEXTURE_MIN_FILTER, ar.min), br && this._gl.generateMipmap(yr), this._bindTextureDirectly(yr, null), this._internalTexturesCache.push(Br), Br
        }
      }

      function tr(rr) {
        return function(Lr, tr, pr, sr) {
          let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const br = rr ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            kr = this._getWebGLTextureType(Cr),
            Sr = this._getInternalFormat(pr),
            Rr = this._getRGBABufferInternalSizedFormat(Cr, pr);
          this._bindTextureDirectly(br, Lr, !0), this._unpackFlipY(void 0 === sr || !!sr), this._doNotHandleContextLost || (Lr._bufferView = tr, Lr.format = pr, Lr.invertY = sr, Lr._compression = Kr), Lr.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Kr && tr ? this._gl.compressedTexImage3D(br, 0, this.getCaps().s3tc[Kr], Lr.width, Lr.height, Lr.depth, 0, tr) : this._gl.texImage3D(br, 0, Rr, Lr.width, Lr.height, Lr.depth, 0, Sr, kr, tr), Lr.generateMipMaps && this._gl.generateMipmap(br), this._bindTextureDirectly(br, null), Lr.isReady = !0
        }
      }
      Sr || (Sr = !0, sr.ThinEngine.prototype.updateRawTexture = function(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!rr) return;
        const br = this._getRGBABufferInternalSizedFormat(Kr, tr, Cr),
          kr = this._getInternalFormat(tr),
          Sr = this._getWebGLTextureType(Kr);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, rr, !0), this._unpackFlipY(void 0 === pr || !!pr), this._doNotHandleContextLost || (rr._bufferView = Lr, rr.format = tr, rr.type = Kr, rr.invertY = pr, rr._compression = sr), rr.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), sr && Lr ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[sr], rr.width, rr.height, 0, Lr) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, br, rr.width, rr.height, 0, kr, Sr, Lr), rr.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), rr.isReady = !0
      }, sr.ThinEngine.prototype.createRawTexture = function(rr, Lr, tr, pr, sr, Kr, br) {
        let kr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Sr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Rr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Nr = new Cr.b(this, 3);
        Nr.baseWidth = Lr, Nr.baseHeight = tr, Nr.width = Lr, Nr.height = tr, Nr.format = pr, Nr.generateMipMaps = sr, Nr.samplingMode = br, Nr.invertY = Kr, Nr._compression = kr, Nr.type = Sr, Nr._useSRGBBuffer = this._getUseSRGBBuffer(Rr, !sr), this._doNotHandleContextLost || (Nr._bufferView = rr), this.updateRawTexture(Nr, rr, pr, Kr, kr, Sr, Nr._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, Nr, !0);
        const yr = this._getSamplingParameters(br, sr);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, yr.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, yr.min), sr && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(Nr), Nr
      }, sr.ThinEngine.prototype.createRawCubeTexture = function(rr, Lr, tr, pr, sr, Kr, Sr) {
        let Rr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const Nr = this._gl,
          yr = new Cr.b(this, 8);
        yr.isCube = !0, yr.format = tr, yr.type = pr, this._doNotHandleContextLost || (yr._bufferViewArray = rr);
        const qr = this._getWebGLTextureType(pr);
        let Br = this._getInternalFormat(tr);
        Br === Nr.RGB && (Br = Nr.RGBA), qr !== Nr.FLOAT || this._caps.textureFloatLinearFiltering ? qr !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? qr !== Nr.FLOAT || this._caps.textureFloatRender ? qr !== Nr.HALF_FLOAT || this._caps.colorBufferFloat || (sr = !1, br.b.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (sr = !1, br.b.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (sr = !1, Sr = 1, br.b.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (sr = !1, Sr = 1, br.b.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const ar = Lr,
          er = ar;
        yr.width = ar, yr.height = er, yr.invertY = Kr, yr._compression = Rr;
        if (!this.needPOTTextures || (0, kr.g)(yr.width) && (0, kr.g)(yr.height) || (sr = !1), rr) this.updateRawCubeTexture(yr, rr, tr, pr, Kr, Rr);
        else {
          const rr = this._getRGBABufferInternalSizedFormat(pr),
            Lr = 0;
          this._bindTextureDirectly(Nr.TEXTURE_CUBE_MAP, yr, !0);
          for (let tr = 0; tr < 6; tr++) Rr ? Nr.compressedTexImage2D(Nr.TEXTURE_CUBE_MAP_POSITIVE_X + tr, Lr, this.getCaps().s3tc[Rr], yr.width, yr.height, 0, void 0) : Nr.texImage2D(Nr.TEXTURE_CUBE_MAP_POSITIVE_X + tr, Lr, rr, yr.width, yr.height, 0, Br, qr, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, yr, !0), rr && sr && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const Zr = this._getSamplingParameters(Sr, sr);
        return Nr.texParameteri(Nr.TEXTURE_CUBE_MAP, Nr.TEXTURE_MAG_FILTER, Zr.mag), Nr.texParameteri(Nr.TEXTURE_CUBE_MAP, Nr.TEXTURE_MIN_FILTER, Zr.min), Nr.texParameteri(Nr.TEXTURE_CUBE_MAP, Nr.TEXTURE_WRAP_S, Nr.CLAMP_TO_EDGE), Nr.texParameteri(Nr.TEXTURE_CUBE_MAP, Nr.TEXTURE_WRAP_T, Nr.CLAMP_TO_EDGE), this._bindTextureDirectly(Nr.TEXTURE_CUBE_MAP, null), yr.generateMipMaps = sr, yr.samplingMode = Sr, yr.isReady = !0, yr
      }, sr.ThinEngine.prototype.updateRawCubeTexture = function(Lr, tr, pr, sr, Kr) {
        let Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        Lr._bufferViewArray = tr, Lr.format = pr, Lr.type = sr, Lr.invertY = Kr, Lr._compression = Cr;
        const Sr = this._gl,
          Rr = this._getWebGLTextureType(sr);
        let Nr = this._getInternalFormat(pr);
        const yr = this._getRGBABufferInternalSizedFormat(sr);
        let qr = !1;
        Nr === Sr.RGB && (Nr = Sr.RGBA, qr = !0), this._bindTextureDirectly(Sr.TEXTURE_CUBE_MAP, Lr, !0), this._unpackFlipY(void 0 === Kr || !!Kr), Lr.width % 4 !== 0 && Sr.pixelStorei(Sr.UNPACK_ALIGNMENT, 1);
        for (let kr = 0; kr < 6; kr++) {
          let pr = tr[kr];
          Cr ? Sr.compressedTexImage2D(Sr.TEXTURE_CUBE_MAP_POSITIVE_X + kr, br, this.getCaps().s3tc[Cr], Lr.width, Lr.height, 0, pr) : (qr && (pr = rr(pr, Lr.width, Lr.height, sr)), Sr.texImage2D(Sr.TEXTURE_CUBE_MAP_POSITIVE_X + kr, br, yr, Lr.width, Lr.height, 0, Nr, Rr, pr))
        }(!this.needPOTTextures || (0, kr.g)(Lr.width) && (0, kr.g)(Lr.height)) && Lr.generateMipMaps && 0 === br && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Lr.isReady = !0
      }, sr.ThinEngine.prototype.createRawCubeTextureFromUrl = function(Lr, tr, pr, sr, Kr, Cr, br, kr) {
        let Sr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Rr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Nr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          yr = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const qr = this._gl,
          Br = this.createRawCubeTexture(null, pr, sr, Kr, !Cr, yr, Nr, null);
        tr?.addPendingData(Br), Br.url = Lr, Br.isReady = !1, this._internalTexturesCache.push(Br);
        const ar = (rr, Lr) => {
            tr?.removePendingData(Br), Rr && Rr(rr ? rr.status + " " + rr.statusText : "Failed to parse texture data", Lr)
          },
          er = async Lr => {
            if (!Br._hardwareTexture) return;
            const pr = br(Lr);
            if (!pr) return;
            const Cr = pr instanceof Promise ? await pr : pr,
              Rr = Br.width;
            if (kr) {
              const Lr = this._getWebGLTextureType(Kr);
              let tr = this._getInternalFormat(sr);
              const pr = this._getRGBABufferInternalSizedFormat(Kr);
              let br = !1;
              tr === qr.RGB && (tr = qr.RGBA, br = !0), this._bindTextureDirectly(qr.TEXTURE_CUBE_MAP, Br, !0), this._unpackFlipY(!1);
              const Sr = kr(Cr);
              for (let sr = 0; sr < Sr.length; sr++) {
                const Cr = Rr >> sr;
                for (let kr = 0; kr < 6; kr++) {
                  let Rr = Sr[sr][kr];
                  br && (Rr = rr(Rr, Cr, Cr, Kr)), qr.texImage2D(kr, sr, pr, Cr, Cr, 0, tr, Lr, Rr)
                }
              }
              this._bindTextureDirectly(qr.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(Br, Cr, sr, Kr, yr);
            Br.isReady = !0, tr?.removePendingData(Br), Br.onLoadedObservable.notifyObservers(Br), Br.onLoadedObservable.clear(), Sr && Sr()
          };
        return this._loadFile(Lr, (rr => {
          er(rr).catch((rr => {
            ar(void 0, rr)
          }))
        }), void 0, tr?.offlineProvider, !0, ar), Br
      }, sr.ThinEngine.prototype.createRawTexture2DArray = Lr(!1), sr.ThinEngine.prototype.createRawTexture3D = Lr(!0), sr.ThinEngine.prototype.updateRawTexture2DArray = tr(!1), sr.ThinEngine.prototype.updateRawTexture3D = tr(!0))
    }();
    var Rr = tr(42664);
    let Nr = !1;
    Nr || (Nr = !0, sr.ThinEngine.prototype._readTexturePixelsSync = function(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Cr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        kr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        Sr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const Nr = this._gl;
      if (!Nr) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const rr = Nr.createFramebuffer();
        if (!rr) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = rr
      }
      Nr.bindFramebuffer(Nr.FRAMEBUFFER, this._dummyFramebuffer), pr > -1 && (rr.is2DArray || rr.is3D) ? Nr.framebufferTextureLayer(Nr.FRAMEBUFFER, Nr.COLOR_ATTACHMENT0, rr._hardwareTexture?.underlyingResource, sr, pr) : pr > -1 ? Nr.framebufferTexture2D(Nr.FRAMEBUFFER, Nr.COLOR_ATTACHMENT0, Nr.TEXTURE_CUBE_MAP_POSITIVE_X + pr, rr._hardwareTexture?.underlyingResource, sr) : Nr.framebufferTexture2D(Nr.FRAMEBUFFER, Nr.COLOR_ATTACHMENT0, Nr.TEXTURE_2D, rr._hardwareTexture?.underlyingResource, sr);
      let yr = void 0 !== rr.type ? this._getWebGLTextureType(rr.type) : Nr.UNSIGNED_BYTE;
      return br ? Kr || (Kr = (0, Rr.r)(rr.type, 4 * Lr * tr)) : yr === Nr.UNSIGNED_BYTE ? (Kr || (Kr = new Uint8Array(4 * Lr * tr)), yr = Nr.UNSIGNED_BYTE) : (Kr || (Kr = new Float32Array(4 * Lr * tr)), yr = Nr.FLOAT), Cr && this.flushFramebuffer(), Nr.readPixels(kr, Sr, Lr, tr, Nr.RGBA, yr, Kr), Nr.bindFramebuffer(Nr.FRAMEBUFFER, this._currentFramebuffer), Kr
    }, sr.ThinEngine.prototype._readTexturePixels = function(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Cr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        kr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        Sr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr))
    }), (0, tr(42746).e)();
    let yr = !1;
    yr || (yr = !0, sr.ThinEngine.prototype._createDepthStencilCubeTexture = function(rr, Lr) {
      const tr = new Cr.b(this, 12);
      if (tr.isCube = !0, 1 === this.Ea) return br.b.Error("Depth cube texture is not supported by WebGL 1."), tr;
      const pr = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...Lr
        },
        sr = this._gl;
      this._bindTextureDirectly(sr.TEXTURE_CUBE_MAP, tr, !0), this._setupDepthStencilTexture(tr, rr, pr.bilinearFiltering, pr.comparisonFunction);
      for (let Kr = 0; Kr < 6; Kr++) pr.generateStencil ? sr.texImage2D(sr.TEXTURE_CUBE_MAP_POSITIVE_X + Kr, 0, sr.DEPTH24_STENCIL8, rr, rr, 0, sr.DEPTH_STENCIL, sr.UNSIGNED_INT_24_8, null) : sr.texImage2D(sr.TEXTURE_CUBE_MAP_POSITIVE_X + Kr, 0, sr.DEPTH_COMPONENT24, rr, rr, 0, sr.DEPTH_COMPONENT, sr.UNSIGNED_INT, null);
      return this._bindTextureDirectly(sr.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(tr), tr
    }, sr.ThinEngine.prototype._setCubeMapTextureParams = function(rr, Lr, tr) {
      const pr = this._gl;
      pr.texParameteri(pr.TEXTURE_CUBE_MAP, pr.TEXTURE_MAG_FILTER, pr.LINEAR), pr.texParameteri(pr.TEXTURE_CUBE_MAP, pr.TEXTURE_MIN_FILTER, Lr ? pr.LINEAR_MIPMAP_LINEAR : pr.LINEAR), pr.texParameteri(pr.TEXTURE_CUBE_MAP, pr.TEXTURE_WRAP_S, pr.CLAMP_TO_EDGE), pr.texParameteri(pr.TEXTURE_CUBE_MAP, pr.TEXTURE_WRAP_T, pr.CLAMP_TO_EDGE), rr.samplingMode = Lr ? 3 : 2, Lr && this.getCaps().textureMaxLevel && void 0 !== tr && tr > 0 && (pr.texParameteri(pr.TEXTURE_CUBE_MAP, pr.TEXTURE_MAX_LEVEL, tr), rr._maxLodLevel = tr), this._bindTextureDirectly(pr.TEXTURE_CUBE_MAP, null)
    }, sr.ThinEngine.prototype.createCubeTexture = function(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Cr = arguments.length > 6 ? arguments[6] : void 0,
        Sr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Rr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Nr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        yr = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        qr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        Br = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        ar = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const er = this._gl;
      return this.createCubeTextureBase(rr, Lr, tr, !!pr, sr, Kr, Cr, Sr, Rr, Nr, yr, qr, (rr => this._bindTextureDirectly(er.TEXTURE_CUBE_MAP, rr, !0)), ((rr, Lr) => {
        const tr = this.needPOTTextures ? (0, kr.d)(Lr[0].width, this._caps.maxCubemapTextureSize) : Lr[0].width,
          Kr = tr,
          Sr = [er.TEXTURE_CUBE_MAP_POSITIVE_X, er.TEXTURE_CUBE_MAP_POSITIVE_Y, er.TEXTURE_CUBE_MAP_POSITIVE_Z, er.TEXTURE_CUBE_MAP_NEGATIVE_X, er.TEXTURE_CUBE_MAP_NEGATIVE_Y, er.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(er.TEXTURE_CUBE_MAP, rr, !0), this._unpackFlipY(!1);
        const Rr = Cr ? this._getInternalFormat(Cr, rr._useSRGBBuffer) : rr._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : er.RGBA;
        let Nr = Cr ? this._getInternalFormat(Cr) : er.RGBA;
        rr._useSRGBBuffer && 1 === this.Ea && (Nr = Rr);
        for (let pr = 0; pr < Sr.length; pr++)
          if (Lr[pr].width !== tr || Lr[pr].height !== Kr) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void br.b.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = tr, this._workingCanvas.height = Kr, this._workingContext.drawImage(Lr[pr], 0, 0, Lr[pr].width, Lr[pr].height, 0, 0, tr, Kr), er.texImage2D(Sr[pr], 0, Rr, Nr, er.UNSIGNED_BYTE, this._workingCanvas)
          } else er.texImage2D(Sr[pr], 0, Rr, Nr, er.UNSIGNED_BYTE, Lr[pr]);
        pr || er.generateMipmap(er.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(rr, !pr), rr.width = tr, rr.height = Kr, rr.isReady = !0, Cr && (rr.format = Cr), rr.onLoadedObservable.notifyObservers(rr), rr.onLoadedObservable.clear(), sr && sr()
      }), !!Br, ar)
    }, sr.ThinEngine.prototype.generateMipMapsForCubemap = function(rr) {
      let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (rr.generateMipMaps) {
        const tr = this._gl;
        this._bindTextureDirectly(tr.TEXTURE_CUBE_MAP, rr, !0), tr.generateMipmap(tr.TEXTURE_CUBE_MAP), Lr && this._bindTextureDirectly(tr.TEXTURE_CUBE_MAP, null)
      }
    });
    tr(42752);
    let qr = !1;
    qr || (qr = !0, sr.ThinEngine.prototype.setDepthStencilTexture = function(rr, Lr, tr, pr) {
      void 0 !== rr && (Lr && (this._boundUniforms[rr] = Lr), tr && tr.depthStencilTexture ? this._setTexture(rr, tr, !1, !0, pr) : this._setTexture(rr, null, void 0, void 0, pr))
    });
    let Br = !1;
    Br || (Br = !0, sr.ThinEngine.prototype.createRenderTargetCubeTexture = function(rr, Lr) {
      const tr = this._createHardwareRenderTargetWrapper(!1, !0, rr),
        pr = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...Lr
        };
      pr.generateStencilBuffer = pr.generateDepthBuffer && pr.generateStencilBuffer, (1 !== pr.type || this._caps.textureFloatLinearFiltering) && (2 !== pr.type || this._caps.textureHalfFloatLinearFiltering) || (pr.samplingMode = 1);
      const sr = this._gl,
        Kr = new Cr.b(this, 5);
      this._bindTextureDirectly(sr.TEXTURE_CUBE_MAP, Kr, !0);
      const kr = this._getSamplingParameters(pr.samplingMode, pr.generateMipMaps);
      1 !== pr.type || this._caps.textureFloat || (pr.type = 0, br.b.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), sr.texParameteri(sr.TEXTURE_CUBE_MAP, sr.TEXTURE_MAG_FILTER, kr.mag), sr.texParameteri(sr.TEXTURE_CUBE_MAP, sr.TEXTURE_MIN_FILTER, kr.min), sr.texParameteri(sr.TEXTURE_CUBE_MAP, sr.TEXTURE_WRAP_S, sr.CLAMP_TO_EDGE), sr.texParameteri(sr.TEXTURE_CUBE_MAP, sr.TEXTURE_WRAP_T, sr.CLAMP_TO_EDGE);
      for (let Cr = 0; Cr < 6; Cr++) sr.texImage2D(sr.TEXTURE_CUBE_MAP_POSITIVE_X + Cr, 0, this._getRGBABufferInternalSizedFormat(pr.type, pr.format), rr, rr, 0, this._getInternalFormat(pr.format), this._getWebGLTextureType(pr.type), null);
      const Sr = sr.createFramebuffer();
      return this._bindUnboundFramebuffer(Sr), tr._depthStencilBuffer = this._setupFramebufferDepthAttachments(pr.generateStencilBuffer, pr.generateDepthBuffer, rr, rr), pr.generateMipMaps && sr.generateMipmap(sr.TEXTURE_CUBE_MAP), this._bindTextureDirectly(sr.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), tr._framebuffer = Sr, tr._generateDepthBuffer = pr.generateDepthBuffer, tr._generateStencilBuffer = pr.generateStencilBuffer, Kr.width = rr, Kr.height = rr, Kr.isReady = !0, Kr.isCube = !0, Kr.samples = 1, Kr.generateMipMaps = pr.generateMipMaps, Kr.samplingMode = pr.samplingMode, Kr.type = pr.type, Kr.format = pr.format, this._internalTexturesCache.push(Kr), tr.setTextures(Kr), tr
    });
    var ar = tr(42762),
      er = tr(42771);
    let Zr = !1;
    Zr || (Zr = !0, sr.ThinEngine.prototype.createPrefilteredCubeTexture = function(rr, Lr, pr, sr) {
      let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Sr = arguments.length > 6 ? arguments[6] : void 0,
        Rr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Nr = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        yr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(rr, Lr, null, !1, (async rr => {
        if (!rr) return void(Kr && Kr(null));
        const kr = rr.texture;
        if (Nr ? rr.info.sphericalPolynomial && (kr._sphericalPolynomial = rr.info.sphericalPolynomial) : kr._sphericalPolynomial = kr._sphericalPolynomial ?? new ar.i, kr._source = 9, this.getCaps().textureLOD) return void(Kr && Kr(kr));
        const Sr = this._gl,
          Rr = rr.width;
        if (!Rr) return;
        const {
          DDSTools: yr
        } = await tr.e(640).then((() => tr(55034))), qr = [];
        for (let tr = 0; tr < 3; tr++) {
          const Kr = 1 - tr / 2,
            Nr = sr,
            Br = Math.log2(Rr) * pr + sr,
            ar = Nr + (Br - Nr) * Kr,
            Zr = Math.round(Math.min(Math.max(ar, 0), Br)),
            vr = new Cr.b(this, 2);
          if (vr.type = kr.type, vr.format = kr.format, vr.width = Math.pow(2, Math.max(Math.log2(Rr) - Zr, 0)), vr.height = vr.width, vr.isCube = !0, vr._cachedWrapU = 0, vr._cachedWrapV = 0, this._bindTextureDirectly(Sr.TEXTURE_CUBE_MAP, vr, !0), vr.samplingMode = 2, Sr.texParameteri(Sr.TEXTURE_CUBE_MAP, Sr.TEXTURE_MAG_FILTER, Sr.LINEAR), Sr.texParameteri(Sr.TEXTURE_CUBE_MAP, Sr.TEXTURE_MIN_FILTER, Sr.LINEAR), Sr.texParameteri(Sr.TEXTURE_CUBE_MAP, Sr.TEXTURE_WRAP_S, Sr.CLAMP_TO_EDGE), Sr.texParameteri(Sr.TEXTURE_CUBE_MAP, Sr.TEXTURE_WRAP_T, Sr.CLAMP_TO_EDGE), rr.isDDS) {
            const Lr = rr.info,
              tr = rr.data;
            this._unpackFlipY(Lr.isCompressed), yr.UploadDDSLevels(this, vr, tr, Lr, !0, 6, Zr)
          } else br.b.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(Sr.TEXTURE_CUBE_MAP, null);
          const wr = new er.c(Lr);
          wr._isCube = !0, wr._texture = vr, vr.isReady = !0, qr.push(wr)
        }
        kr._lodTextureHigh = qr[2], kr._lodTextureMid = qr[1], kr._lodTextureLow = qr[0], Kr && Kr(kr)
      }), kr, Sr, Rr, Nr, pr, sr, null, void 0, !1, yr)
    });
    var vr = tr(42697);
    let wr = !1;
    wr || (wr = !0, sr.ThinEngine.prototype.createUniformBuffer = function(rr, Lr) {
      const tr = this._gl.createBuffer();
      if (!tr) throw new Error("Unable to create uniform buffer");
      const pr = new vr.c(tr);
      return this.bindUniformBuffer(pr), rr instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, rr, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(rr), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), pr.references = 1, pr
    }, sr.ThinEngine.prototype.createDynamicUniformBuffer = function(rr, Lr) {
      const tr = this._gl.createBuffer();
      if (!tr) throw new Error("Unable to create dynamic uniform buffer");
      const pr = new vr.c(tr);
      return this.bindUniformBuffer(pr), rr instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, rr, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(rr), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), pr.references = 1, pr
    }, sr.ThinEngine.prototype.updateUniformBuffer = function(rr, Lr, tr, pr) {
      this.bindUniformBuffer(rr), void 0 === tr && (tr = 0), void 0 === pr ? Lr instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, tr, Lr) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, tr, new Float32Array(Lr)) : Lr instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, Lr.subarray(tr, tr + pr)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(Lr).subarray(tr, tr + pr)), this.bindUniformBuffer(null)
    }, sr.ThinEngine.prototype.bindUniformBuffer = function(rr) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, rr ? rr.underlyingResource : null)
    }, sr.ThinEngine.prototype.bindUniformBufferBase = function(rr, Lr, tr) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, Lr, rr ? rr.underlyingResource : null)
    }, sr.ThinEngine.prototype.bindUniformBlock = function(rr, Lr, tr) {
      const pr = rr.program,
        sr = this._gl.getUniformBlockIndex(pr, Lr);
      4294967295 !== sr && this._gl.uniformBlockBinding(pr, sr, tr)
    });
    var xr = tr(42648),
      jr = tr(42680);
    let gr = !1;
    gr || (gr = !0, jr.e.prototype.displayLoadingUI = function() {
      if (!(0, xr.n)()) return;
      const rr = this.loadingScreen;
      rr && rr.displayLoadingUI()
    }, jr.e.prototype.hideLoadingUI = function() {
      if (!(0, xr.n)()) return;
      const rr = this._loadingScreen;
      rr && rr.hideLoadingUI()
    }, Object.defineProperty(jr.e.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = jr.e.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(rr) {
        this._loadingScreen = rr
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(jr.e.prototype, "loadingUIText", {
      set: function(rr) {
        this.loadingScreen.loadingUIText = rr
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(jr.e.prototype, "loadingUIBackgroundColor", {
      set: function(rr) {
        this.loadingScreen.loadingUIBackgroundColor = rr
      },
      enumerable: !0,
      configurable: !0
    })), (0, tr(42733).d)();
    let cr = !1;
    cr || (cr = !0, jr.e.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, jr.e.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, jr.e.prototype.setDepthFunction = function(rr) {
      this._depthCullingState.depthFunc = rr
    }, jr.e.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, jr.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, jr.e.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, jr.e.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, jr.e.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, jr.e.prototype.setDepthWrite = function(rr) {
      this._depthCullingState.depthMask = rr
    }, jr.e.prototype.setAlphaConstants = function(rr, Lr, tr, pr) {
      this._alphaState.setAlphaBlendConstants(rr, Lr, tr, pr)
    }, jr.e.prototype.getAlphaMode = function() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[rr]
    }, jr.e.prototype.getAlphaEquation = function() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[rr]
    });
    let lr = !1;
    lr || (lr = !0, jr.e.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, jr.e.prototype.setStencilBuffer = function(rr) {
      this._stencilState.stencilTest = rr
    }, jr.e.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, jr.e.prototype.setStencilMask = function(rr) {
      this._stencilState.stencilMask = rr
    }, jr.e.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, jr.e.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, jr.e.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, jr.e.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, jr.e.prototype.setStencilFunction = function(rr) {
      this._stencilState.stencilFunc = rr
    }, jr.e.prototype.setStencilBackFunction = function(rr) {
      this._stencilState.stencilBackFunc = rr
    }, jr.e.prototype.setStencilFunctionReference = function(rr) {
      this._stencilState.stencilFuncRef = rr
    }, jr.e.prototype.setStencilFunctionMask = function(rr) {
      this._stencilState.stencilFuncMask = rr
    }, jr.e.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, jr.e.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, jr.e.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, jr.e.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, jr.e.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, jr.e.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, jr.e.prototype.setStencilOperationFail = function(rr) {
      this._stencilState.stencilOpStencilFail = rr
    }, jr.e.prototype.setStencilBackOperationFail = function(rr) {
      this._stencilState.stencilBackOpStencilFail = rr
    }, jr.e.prototype.setStencilOperationDepthFail = function(rr) {
      this._stencilState.stencilOpDepthFail = rr
    }, jr.e.prototype.setStencilBackOperationDepthFail = function(rr) {
      this._stencilState.stencilBackOpDepthFail = rr
    }, jr.e.prototype.setStencilOperationPass = function(rr) {
      this._stencilState.stencilOpStencilDepthPass = rr
    }, jr.e.prototype.setStencilBackOperationPass = function(rr) {
      this._stencilState.stencilBackOpStencilDepthPass = rr
    }, jr.e.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, jr.e.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    tr(42805);
    let fr = !1;
    fr || (fr = !0, jr.e.prototype.createDepthStencilTexture = function(rr, Lr, tr) {
      if (Lr.isCube) {
        const tr = rr.width || rr;
        return this._createDepthStencilCubeTexture(tr, Lr)
      }
      return this._createDepthStencilTexture(rr, Lr, tr)
    });
    tr(42809), tr(42845);
    let ur = !1;
    ur || (ur = !0, sr.ThinEngine.prototype.enableScissor = function(rr, Lr, tr, pr) {
      const sr = this._gl;
      sr.enable(sr.SCISSOR_TEST), sr.scissor(rr, Lr, tr, pr)
    }, sr.ThinEngine.prototype.disableScissor = function() {
      const rr = this._gl;
      rr.disable(rr.SCISSOR_TEST)
    })
  },
  42604: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => jr
    });
    var pr = tr(42611),
      sr = tr(39303),
      Kr = tr(42622),
      Cr = tr(42683);
    class br {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new kr(rr)
      }
      sampleFrame() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.b.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const Lr = rr - this._lastFrameTimeMs;
            this._rollingFrameTime.add(Lr)
          }
          this._lastFrameTimeMs = rr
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
        const rr = this._rollingFrameTime.history(0);
        return 0 === rr ? 0 : 1e3 / rr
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
    class kr {
      constructor(rr) {
        this._samples = new Array(rr), this.reset()
      }
      add(rr) {
        let Lr;
        if (this.isSaturated()) {
          const rr = this._samples[this._pos];
          Lr = rr - this.average, this.average -= Lr / (this._sampleCount - 1), this._m2 -= Lr * (rr - this.average)
        } else this._sampleCount++;
        Lr = rr - this.average, this.average += Lr / this._sampleCount, this._m2 += Lr * (rr - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = rr, this._pos++, this._pos %= this._samples.length
      }
      history(rr) {
        if (rr >= this._sampleCount || rr >= this._samples.length) return 0;
        const Lr = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(Lr - rr)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(rr) {
        const Lr = this._samples.length;
        return (rr % Lr + Lr) % Lr
      }
    }
    var Sr = tr(42697),
      Rr = tr(41029),
      Nr = tr(42710),
      yr = tr(42680),
      qr = tr(42648);

    function Br(rr) {
      const Lr = function(rr) {
        if (!(0, qr.h)() || !document.body) return null;
        const Lr = document.createElement("span");
        Lr.textContent = "Hg", Lr.style.font = rr;
        const tr = document.createElement("div");
        tr.style.display = "inline-block", tr.style.width = "1px", tr.style.height = "0px", tr.style.verticalAlign = "bottom";
        const pr = document.createElement("div");
        let sr, Kr;
        pr.style.whiteSpace = "nowrap", pr.appendChild(Lr), pr.appendChild(tr), document.body.appendChild(pr);
        try {
          Kr = tr.getBoundingClientRect().top - Lr.getBoundingClientRect().top, tr.style.verticalAlign = "baseline", sr = tr.getBoundingClientRect().top - Lr.getBoundingClientRect().top
        } finally {
          document.body.removeChild(pr)
        }
        const Cr = {
          ascent: sr,
          height: Kr,
          descent: Kr - sr
        };
        return ar(Cr) ? Cr : null
      }(rr);
      if (Lr) return Lr;
      const tr = function(rr) {
        let Lr = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? Lr = new OffscreenCanvas(64, 64) : (0, qr.h)() && "function" === typeof document.createElement && (Lr = document.createElement("canvas"), Lr.width = 64, Lr.height = 64);
          const tr = Lr?.getContext("2d");
          if (!tr) return null;
          tr.font = rr;
          const pr = tr.measureText("Hg"),
            sr = Number(pr.actualBoundingBoxAscent ?? pr.fontBoundingBoxAscent),
            Kr = Number(pr.actualBoundingBoxDescent ?? pr.fontBoundingBoxDescent),
            Cr = {
              ascent: sr,
              height: sr + Kr,
              descent: Kr
            };
          return ar(Cr) ? Cr : null
        } catch {
          return null
        } finally {
          const rr = Lr;
          "function" === typeof rr?.dispose && rr.dispose()
        }
      }(rr);
      return tr || function(rr) {
        const Lr = Math.max(1, function(rr) {
            const Lr = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(rr || ""));
            return Lr ? Number(Lr[1]) : 16
          }(rr)),
          tr = .8 * Lr,
          pr = .2 * Lr;
        return {
          ascent: tr,
          height: tr + pr,
          descent: pr
        }
      }(rr)
    }

    function ar(rr) {
      return Number.isFinite(rr.ascent) && Number.isFinite(rr.height) && Number.isFinite(rr.descent) && rr.height > 0
    }

    function er(rr) {
      if (rr.requestPointerLock) {
        const Lr = rr.requestPointerLock();
        Lr instanceof Promise ? Lr.then((() => {
          rr.focus()
        })).catch((() => {})) : rr.focus()
      }
    }
    var Zr = tr(42726),
      vr = tr(42678),
      wr = tr(42733),
      xr = tr(42737);
    class jr extends Kr.ThinEngine {
      static get NpmPackage() {
        return yr.e.NpmPackage
      }
      static get Version() {
        return yr.e.Version
      }
      static get Instances() {
        return sr.c.Instances
      }
      static get LastCreatedEngine() {
        return sr.c.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return sr.c.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(rr) {
        return yr.e.DefaultLoadingScreenFactory(rr)
      }
      get _supportsHardwareTextureRescaling() {
        return !!jr._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, wr.d)(), (0, xr.d)(), super(rr, Lr, tr, pr), this._performanceMonitor = new br, this._drawCalls = new Zr.b, rr && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(rr) {
        super._sharedInit(rr),
          function(rr, Lr, tr) {
            rr._onCanvasFocus = () => {
              rr.onCanvasFocusObservable.notifyObservers(rr)
            }, rr._onCanvasBlur = () => {
              rr.onCanvasBlurObservable.notifyObservers(rr)
            }, rr._onCanvasContextMenu = Lr => {
              rr.disableContextMenu && Lr.preventDefault()
            }, Lr.addEventListener("focus", rr._onCanvasFocus), Lr.addEventListener("blur", rr._onCanvasBlur), Lr.addEventListener("contextmenu", rr._onCanvasContextMenu), rr._onBlur = () => {
              rr.disablePerformanceMonitorInBackground && rr.performanceMonitor.disable(), rr._windowIsBackground = !0
            }, rr._onFocus = () => {
              rr.disablePerformanceMonitorInBackground && rr.performanceMonitor.enable(), rr._windowIsBackground = !1
            }, rr._onCanvasPointerOut = tr => {
              document.elementFromPoint(tr.clientX, tr.clientY) !== Lr && rr.onCanvasPointerOutObservable.notifyObservers(tr)
            };
            const pr = rr.getHostWindow();
            pr && "function" === typeof pr.addEventListener && (pr.addEventListener("blur", rr._onBlur), pr.addEventListener("focus", rr._onFocus)), Lr.addEventListener("pointerout", rr._onCanvasPointerOut), tr.doNotHandleTouchAction || function(rr) {
              rr && rr.setAttribute && (rr.setAttribute("touch-action", "none"), rr.style.touchAction = "none", rr.style.webkitTapHighlightColor = "transparent")
            }(Lr), !yr.e.audioEngine && tr.audioEngine && yr.e.AudioEngineFactory && (yr.e.audioEngine = yr.e.AudioEngineFactory(rr.getRenderingCanvas(), rr.getAudioContext(), rr.getAudioDestination())), (0, qr.h)() && (rr._onFullscreenChange = () => {
              rr.isFullscreen = !!document.fullscreenElement, rr.isFullscreen && rr._pointerLockRequested && Lr && er(Lr)
            }, document.addEventListener("fullscreenchange", rr._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", rr._onFullscreenChange, !1), rr._onPointerLockChange = () => {
              rr.isPointerLock = document.pointerLockElement === Lr
            }, document.addEventListener("pointerlockchange", rr._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", rr._onPointerLockChange, !1)), rr.enableOfflineSupport = void 0 !== yr.e.OfflineProviderFactory, rr._deterministicLockstep = !!tr.deterministicLockstep, rr._lockstepMaxSteps = tr.lockstepMaxSteps || 0, rr._timeStep = tr.timeStep || 1 / 60
          }(this, rr, this._creationOptions)
      }
      resizeImageBitmap(rr, Lr, tr) {
        return function(rr, Lr, tr, pr) {
          const sr = rr.createCanvas(tr, pr).getContext("2d");
          if (!sr) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return sr.drawImage(Lr, 0, 0), sr.getImageData(0, 0, tr, pr).data
        }(this, rr, Lr, tr)
      }
      async _createImageBitmapFromSource(rr, Lr) {
        return await async function(rr, Lr, tr) {
          return await new Promise(((pr, sr) => {
            const Kr = new Image;
            Kr.onload = () => {
              Kr.decode().then((() => {
                rr.createImageBitmap(Kr, tr).then((rr => {
                  pr(rr)
                }))
              }))
            }, Kr.onerror = () => {
              sr(`Error loading image ${Kr.src}`)
            }, Kr.src = Lr
          }))
        }(this, rr, Lr)
      }
      switchFullscreen(rr) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(rr)
      }
      enterFullscreen(rr) {
        this.isFullscreen || (this._pointerLockRequested = rr, this._renderingCanvas && function(rr) {
          const Lr = rr.requestFullscreen || rr.webkitRequestFullscreen;
          Lr && Lr.call(rr)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const rr = document;
          document.exitFullscreen ? document.exitFullscreen() : rr.webkitCancelFullScreen && rr.webkitCancelFullScreen()
        }()
      }
      setDitheringState(rr) {
        rr ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(rr) {
        rr ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(rr, Lr, tr, pr) {
        const sr = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(rr, Lr, tr, pr), sr
      }
      scissorClear(rr, Lr, tr, pr, sr) {
        this.enableScissor(rr, Lr, tr, pr), this.clear(sr, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(rr) {
        const Lr = this._gl.getAttachedShaders(rr);
        return Lr ? this._gl.getShaderSource(Lr[0]) : null
      }
      getFragmentShaderSource(rr) {
        const Lr = this._gl.getAttachedShaders(rr);
        return Lr ? this._gl.getShaderSource(Lr[1]) : null
      }
      set framebufferDimensionsObject(rr) {
        this._framebufferDimensionsObject = rr, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const rr of this.scenes) rr.resetCachedMaterial(), rr._rebuildGeometries();
        for (const rr of this._virtualScenes) rr.resetCachedMaterial(), rr._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(rr) {
        return Br(rr)
      }
      enterPointerlock() {
        this._renderingCanvas && er(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      EY() {
        this._measureFps(), super.EY()
      }
      _deletePipelineContext(rr) {
        const Lr = rr;
        Lr && Lr.program && Lr.transformFeedback && (this.deleteTransformFeedback(Lr.transformFeedback), Lr.transformFeedback = null), super._deletePipelineContext(rr)
      }
      createShaderProgram(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        sr = sr || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const Cr = super.createShaderProgram(rr, Lr, tr, pr, sr, Kr);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), Cr
      }
      _createShaderProgram(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Kr = pr.createProgram();
        if (rr.program = Kr, !Kr) throw new Error("Unable to create program");
        if (pr.attachShader(Kr, Lr), pr.attachShader(Kr, tr), this.Ea > 1 && sr) {
          const Lr = this.createTransformFeedback();
          this.bindTransformFeedback(Lr), this.setTranformFeedbackVaryings(Kr, sr), rr.transformFeedback = Lr
        }
        return pr.linkProgram(Kr), this.Ea > 1 && sr && this.bindTransformFeedback(null), rr.context = pr, rr.vertexShader = Lr, rr.fragmentShader = tr, rr.isParallelCompiled || this._finalizePipelineContext(rr), Kr
      }
      _releaseTexture(rr) {
        super._releaseTexture(rr)
      }
      _releaseRenderTargetWrapper(rr) {
        super._releaseRenderTargetWrapper(rr);
        for (const Lr of this.scenes) {
          for (const tr of Lr.postProcesses) tr._outputTexture === rr && (tr._outputTexture = null);
          for (const tr of Lr.cameras)
            for (const Lr of tr._postProcesses) Lr && Lr._outputTexture === rr && (Lr._outputTexture = null)
        }
      }
      _rescaleTexture(rr, Lr, tr, pr, sr) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const Kr = this.createRenderTargetTexture({
          width: Lr.width,
          height: Lr.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && jr._RescalePostProcessFactory && (this._rescalePostProcess = jr._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const Cr = () => {
              this._rescalePostProcess.onApply = function(Lr) {
                Lr._bindTexture("textureSampler", rr)
              };
              let Cr = tr;
              Cr || (Cr = this.scenes[this.scenes.length - 1]), Cr.postProcessManager.directRender([this._rescalePostProcess], Kr, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, Lr, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, pr, 0, 0, Lr.width, Lr.height, 0), this.unBindFramebuffer(Kr), Kr.dispose(), sr && sr()
            },
            br = this._rescalePostProcess.getEffect();
          br ? br.executeWhenCompiled(Cr) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((rr => {
            rr.executeWhenCompiled(Cr)
          }))
        }
      }
      wrapWebGLTexture(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Cr = new Nr.e(rr, this._gl),
          br = new pr.b(this, 15, !0);
        return br._hardwareTexture = Cr, br.baseWidth = sr, br.baseHeight = Kr, br.width = sr, br.height = Kr, br.isReady = !0, br.useMipMaps = Lr, this.updateTextureSamplingMode(tr, br), br
      }
      updateWrappedWebGLTexture(rr, Lr) {
        if (15 !== rr.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const pr of this._renderTargetWrapperCache)
          if (pr.textures?.includes(rr)) {
            if (pr.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (pr._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } rr._hardwareTexture = new Nr.e(Lr, this._gl), rr.isReady = !0, rr._cachedCoordinatesMode = null, rr._cachedWrapU = null, rr._cachedWrapV = null, rr._cachedWrapR = null, rr._cachedAnisotropicFilteringLevel = null;
        for (const pr in this._boundTexturesCache) this._boundTexturesCache[pr] === rr && (this._boundTexturesCache[pr] = null);
        this.updateTextureSamplingMode(rr.samplingMode, rr);
        const tr = this._gl;
        for (const pr of this._renderTargetWrapperCache) {
          if (pr.texture !== rr) continue;
          const sr = pr,
            Kr = pr.samples,
            Cr = Kr > 1;
          sr._framebuffer && tr.deleteFramebuffer(sr._framebuffer), !Cr && sr._depthStencilBuffer && (tr.deleteRenderbuffer(sr._depthStencilBuffer), sr._depthStencilBuffer = null);
          const br = this._currentFramebuffer,
            kr = tr.createFramebuffer();
          this._bindUnboundFramebuffer(kr), tr.framebufferTexture2D(tr.FRAMEBUFFER, tr.COLOR_ATTACHMENT0, tr.TEXTURE_2D, Lr, 0), Cr || (sr._depthStencilBuffer = this._setupFramebufferDepthAttachments(pr._generateStencilBuffer, pr._generateDepthBuffer, pr.width, pr.height)), this._bindUnboundFramebuffer(br), sr._framebuffer = kr, Cr && (pr._samples = 1, this.updateRenderTargetTextureSampleCount(sr, Kr))
        }
      }
      _uploadImageToTexture(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sr = this._gl,
          Kr = this._getWebGLTextureType(rr.type),
          Cr = this._getInternalFormat(rr.format),
          br = this._getRGBABufferInternalSizedFormat(rr.type, Cr),
          kr = rr.isCube ? sr.TEXTURE_CUBE_MAP : sr.TEXTURE_2D;
        this._bindTextureDirectly(kr, rr, !0), this._unpackFlipY(rr.invertY);
        let Sr = sr.TEXTURE_2D;
        rr.isCube && (Sr = sr.TEXTURE_CUBE_MAP_POSITIVE_X + tr), sr.texImage2D(Sr, pr, br, Cr, Kr, Lr), this._bindTextureDirectly(kr, null, !0)
      }
      updateTextureComparisonFunction(rr, Lr) {
        if (1 === this.Ea) return void Rr.b.Error("WebGL 1 does not support texture comparison.");
        const tr = this._gl;
        rr.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, rr, !0), 0 === Lr ? (tr.texParameteri(tr.TEXTURE_CUBE_MAP, tr.TEXTURE_COMPARE_FUNC, 515), tr.texParameteri(tr.TEXTURE_CUBE_MAP, tr.TEXTURE_COMPARE_MODE, tr.NONE)) : (tr.texParameteri(tr.TEXTURE_CUBE_MAP, tr.TEXTURE_COMPARE_FUNC, Lr), tr.texParameteri(tr.TEXTURE_CUBE_MAP, tr.TEXTURE_COMPARE_MODE, tr.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, rr, !0), 0 === Lr ? (tr.texParameteri(tr.TEXTURE_2D, tr.TEXTURE_COMPARE_FUNC, 515), tr.texParameteri(tr.TEXTURE_2D, tr.TEXTURE_COMPARE_MODE, tr.NONE)) : (tr.texParameteri(tr.TEXTURE_2D, tr.TEXTURE_COMPARE_FUNC, Lr), tr.texParameteri(tr.TEXTURE_2D, tr.TEXTURE_COMPARE_MODE, tr.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), rr._comparisonFunction = Lr
      }
      createInstancesBuffer(rr) {
        const Lr = this._gl.createBuffer();
        if (!Lr) throw new Error("Unable to create instance buffer");
        const tr = new Sr.c(Lr);
        return tr.Ky = rr, this.bindArrayBuffer(tr), this._gl.bufferData(this._gl.ARRAY_BUFFER, rr, this._gl.DYNAMIC_DRAW), tr.references = 1, tr
      }
      deleteInstancesBuffer(rr) {
        this._gl.deleteBuffer(rr)
      }
      async _clientWaitAsync(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const pr = this._gl;
        return await new Promise(((sr, Kr) => {
          (0, vr.f)((() => {
            const tr = pr.clientWaitSync(rr, Lr, 0);
            if (tr == pr.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return tr != pr.TIMEOUT_EXPIRED
          }), sr, Kr, tr)
        }))
      }
      _readPixelsAsync(rr, Lr, tr, pr, sr, Kr, Cr) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const br = this._gl,
          kr = br.createBuffer();
        br.bindBuffer(br.PIXEL_PACK_BUFFER, kr), br.bufferData(br.PIXEL_PACK_BUFFER, Cr.byteLength, br.STREAM_READ), br.readPixels(rr, Lr, tr, pr, sr, Kr, 0), br.bindBuffer(br.PIXEL_PACK_BUFFER, null);
        const Sr = br.fenceSync(br.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return Sr ? (br.flush(), this._clientWaitAsync(Sr, 0, 10).then((() => (br.deleteSync(Sr), br.bindBuffer(br.PIXEL_PACK_BUFFER, kr), br.getBufferSubData(br.PIXEL_PACK_BUFFER, 0, Cr), br.bindBuffer(br.PIXEL_PACK_BUFFER, null), br.deleteBuffer(kr), Cr)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(rr, Lr) {
            1 === sr.c.Instances.length && yr.e.audioEngine && (yr.e.audioEngine.dispose(), yr.e.audioEngine = null);
            const tr = rr.getHostWindow();
            tr && "function" === typeof tr.removeEventListener && (tr.removeEventListener("blur", rr._onBlur), tr.removeEventListener("focus", rr._onFocus)), Lr && (Lr.removeEventListener("focus", rr._onCanvasFocus), Lr.removeEventListener("blur", rr._onCanvasBlur), Lr.removeEventListener("pointerout", rr._onCanvasPointerOut), Lr.removeEventListener("contextmenu", rr._onCanvasContextMenu)), (0, qr.h)() && (document.removeEventListener("fullscreenchange", rr._onFullscreenChange), document.removeEventListener("mozfullscreenchange", rr._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", rr._onFullscreenChange), document.removeEventListener("msfullscreenchange", rr._onFullscreenChange), document.removeEventListener("pointerlockchange", rr._onPointerLockChange), document.removeEventListener("mspointerlockchange", rr._onPointerLockChange), document.removeEventListener("mozpointerlockchange", rr._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", rr._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    jr.ALPHA_DISABLE = 0, jr.ALPHA_ADD = 1, jr.ALPHA_COMBINE = 2, jr.ALPHA_SUBTRACT = 3, jr.ALPHA_MULTIPLY = 4, jr.ALPHA_MAXIMIZED = 5, jr.ALPHA_ONEONE = 6, jr.ALPHA_PREMULTIPLIED = 7, jr.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, jr.ALPHA_INTERPOLATE = 9, jr.ALPHA_SCREENMODE = 10, jr.DELAYLOADSTATE_NONE = 0, jr.DELAYLOADSTATE_LOADED = 1, jr.DELAYLOADSTATE_LOADING = 2, jr.DELAYLOADSTATE_NOTLOADED = 4, jr.NEVER = 512, jr.ALWAYS = 519, jr.LESS = 513, jr.EQUAL = 514, jr.LEQUAL = 515, jr.GREATER = 516, jr.GEQUAL = 518, jr.NOTEQUAL = 517, jr.KEEP = 7680, jr.REPLACE = 7681, jr.INCR = 7682, jr.DECR = 7683, jr.INVERT = 5386, jr.INCR_WRAP = 34055, jr.DECR_WRAP = 34056, jr.TEXTURE_CLAMP_ADDRESSMODE = 0, jr.TEXTURE_WRAP_ADDRESSMODE = 1, jr.TEXTURE_MIRROR_ADDRESSMODE = 2, jr.TEXTUREFORMAT_ALPHA = 0, jr.TEXTUREFORMAT_LUMINANCE = 1, jr.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, jr.TEXTUREFORMAT_RGB = 4, jr.TEXTUREFORMAT_RGBA = 5, jr.TEXTUREFORMAT_RED = 6, jr.TEXTUREFORMAT_R = 6, jr.TEXTUREFORMAT_R16_UNORM = 33322, jr.TEXTUREFORMAT_RG16_UNORM = 33324, jr.TEXTUREFORMAT_RGB16_UNORM = 32852, jr.TEXTUREFORMAT_RGBA16_UNORM = 32859, jr.TEXTUREFORMAT_R16_SNORM = 36760, jr.TEXTUREFORMAT_RG16_SNORM = 36761, jr.TEXTUREFORMAT_RGB16_SNORM = 36762, jr.TEXTUREFORMAT_RGBA16_SNORM = 36763, jr.TEXTUREFORMAT_RG = 7, jr.TEXTUREFORMAT_RED_INTEGER = 8, jr.TEXTUREFORMAT_R_INTEGER = 8, jr.TEXTUREFORMAT_RG_INTEGER = 9, jr.TEXTUREFORMAT_RGB_INTEGER = 10, jr.TEXTUREFORMAT_RGBA_INTEGER = 11, jr.TEXTURETYPE_UNSIGNED_BYTE = 0, jr.TEXTURETYPE_UNSIGNED_INT = 0, jr.TEXTURETYPE_FLOAT = 1, jr.TEXTURETYPE_HALF_FLOAT = 2, jr.TEXTURETYPE_BYTE = 3, jr.TEXTURETYPE_SHORT = 4, jr.TEXTURETYPE_UNSIGNED_SHORT = 5, jr.TEXTURETYPE_INT = 6, jr.TEXTURETYPE_UNSIGNED_INTEGER = 7, jr.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, jr.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, jr.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, jr.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, jr.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, jr.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, jr.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, jr.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, jr.TEXTURE_NEAREST_SAMPLINGMODE = 1, jr.TEXTURE_BILINEAR_SAMPLINGMODE = 2, jr.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, jr.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, jr.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, jr.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, jr.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, jr.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, jr.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, jr.TEXTURE_NEAREST_LINEAR = 7, jr.TEXTURE_NEAREST_NEAREST = 1, jr.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, jr.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, jr.TEXTURE_LINEAR_LINEAR = 2, jr.TEXTURE_LINEAR_NEAREST = 12, jr.TEXTURE_EXPLICIT_MODE = 0, jr.TEXTURE_SPHERICAL_MODE = 1, jr.TEXTURE_PLANAR_MODE = 2, jr.TEXTURE_CUBIC_MODE = 3, jr.TEXTURE_PROJECTION_MODE = 4, jr.TEXTURE_SKYBOX_MODE = 5, jr.TEXTURE_INVCUBIC_MODE = 6, jr.TEXTURE_EQUIRECTANGULAR_MODE = 7, jr.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, jr.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, jr.SCALEMODE_FLOOR = 1, jr.SCALEMODE_NEAREST = 2, jr.SCALEMODE_CEILING = 3
  },
  42754: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr
    });
    var pr = tr(42717);
    class sr {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(rr) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = rr, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, rr && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, pr.c)(rr.format))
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
      getBaseArrayLayer(rr) {
        if (!this._textures) return -1;
        const Lr = this._textures[rr],
          tr = this._layerIndices?.[rr] ?? 0,
          pr = this._faceIndices?.[rr] ?? 0;
        return Lr.isCube ? 6 * tr + pr : Lr.is3D ? 0 : tr
      }
      get samples() {
        return this._samples
      }
      setSamples(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === rr && !tr) return rr;
        const pr = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, rr, Lr) : this._engine.updateRenderTargetTextureSampleCount(this, rr);
        return this._samples = rr, pr
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(rr, Lr, tr, pr, sr) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = rr, this._isCube = Lr, this._size = tr, this._engine = pr, this._depthStencilTexture = null, this.label = sr
      }
      setTextures(rr) {
        Array.isArray(rr) ? this._textures = rr : this._textures = rr ? [rr] : null
      }
      setTexture(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[Lr] !== rr && (this._textures[Lr] && tr && this._textures[Lr].dispose(), this._textures[Lr] = rr)
      }
      setLayerAndFaceIndices(rr, Lr) {
        this._layerIndices = rr, this._faceIndices = Lr
      }
      setLayerAndFaceIndex() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Lr && Lr >= 0 && (this._layerIndices[rr] = Lr), void 0 !== tr && tr >= 0 && (this._faceIndices[rr] = tr)
      }
      createDepthStencilTexture() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Kr = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = tr, this._depthStencilTextureLabel = Kr, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: Lr,
          comparisonFunction: rr,
          generateStencil: tr,
          isCube: this._isCube,
          samples: pr,
          depthTextureFormat: sr,
          label: Kr
        }, this), this._depthStencilTexture
      }
      _shareDepth(rr) {
        this.shareDepth(rr)
      }
      shareDepth(rr) {
        this._depthStencilTexture && (rr._depthStencilTexture && rr._depthStencilTexture.dispose(), rr._depthStencilTexture = this._depthStencilTexture, rr._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(rr) {
        this.texture && this.texture._swapAndDie(rr), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let rr = null;
        if (this._isMulti) {
          const Lr = this.textures;
          if (Lr && Lr.length > 0) {
            let tr = !1,
              pr = Lr.length,
              sr = -1;
            const Kr = Lr[Lr.length - 1]._source;
            14 !== Kr && 12 !== Kr || (tr = !0, sr = Lr[Lr.length - 1].format, pr--);
            const Cr = [],
              br = [],
              kr = [],
              Sr = [],
              Rr = [],
              Nr = [],
              yr = [],
              qr = {};
            for (let rr = 0; rr < pr; ++rr) {
              const tr = Lr[rr];
              Cr.push(tr.samplingMode), br.push(tr.type), kr.push(tr.format);
              void 0 !== qr[tr.uniqueId] ? (Sr.push(-1), yr.push(0)) : (qr[tr.uniqueId] = rr, tr.is2DArray ? (Sr.push(35866), yr.push(tr.depth)) : tr.isCube ? (Sr.push(34067), yr.push(0)) : tr.is3D ? (Sr.push(32879), yr.push(tr.depth)) : (Sr.push(3553), yr.push(0))), this._faceIndices && Rr.push(this._faceIndices[rr] ?? 0), this._layerIndices && Nr.push(this._layerIndices[rr] ?? 0)
            }
            const Br = {
                samplingModes: Cr,
                generateMipMaps: Lr[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: tr,
                depthTextureFormat: sr,
                types: br,
                formats: kr,
                ESr: pr,
                targetTypes: Sr,
                faceIndex: Rr,
                layerIndex: Nr,
                layerCounts: yr,
                label: this.label
              },
              ar = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            rr = this._engine.createMultipleRenderTarget(ar, Br);
            for (let er = 0; er < pr; ++er) {
              if (-1 !== Sr[er]) continue;
              const tr = qr[Lr[er].uniqueId];
              rr.setTexture(rr.textures[tr], er)
            }
          }
        } else {
          const Lr = {};
          if (Lr.generateDepthBuffer = this._generateDepthBuffer, Lr.generateMipMaps = this.texture?.generateMipMaps ?? !1, Lr.generateStencilBuffer = this._generateStencilBuffer, Lr.samplingMode = this.texture?.samplingMode, Lr.type = this.texture?.type, Lr.format = this.texture?.format, Lr.noColorAttachment = !this._textures, Lr.label = this.label, this.isCube) rr = this._engine.createRenderTargetCubeTexture(this.width, Lr);
          else {
            const tr = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            rr = this._engine.createRenderTargetTexture(tr, Lr)
          }
          rr.texture && (rr.texture.isReady = !0)
        }
        return rr
      }
      _swapRenderTargetWrapper(rr) {
        if (this._textures && rr._textures)
          for (let Lr = 0; Lr < this._textures.length; ++Lr) this._textures[Lr]._swapAndDie(rr._textures[Lr], !1), rr._textures[Lr].isReady = !0;
        this._depthStencilTexture && rr._depthStencilTexture && (this._depthStencilTexture._swapAndDie(rr._depthStencilTexture), rr._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const rr = this._cloneRenderTargetWrapper();
        if (rr) {
          if (this._depthStencilTexture) {
            const Lr = this._depthStencilTexture.samplingMode,
              tr = this._depthStencilTexture.format,
              pr = 2 === Lr || 3 === Lr || 11 === Lr;
            rr.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, pr, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, tr, this._depthStencilTextureLabel)
          }
          this.samples > 1 && rr.setSamples(this.samples), rr._swapRenderTargetWrapper(this), rr.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let rr = 0; rr < this._textures.length; ++rr) this._textures[rr].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  43203: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      static get ForceFullSceneLoadingForIncremental() {
        return pr._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(rr) {
        pr._ForceFullSceneLoadingForIncremental = rr
      }
      static get ShowLoadingScreen() {
        return pr._ShowLoadingScreen
      }
      static set ShowLoadingScreen(rr) {
        pr._ShowLoadingScreen = rr
      }
      static get loggingLevel() {
        return pr._LoggingLevel
      }
      static set loggingLevel(rr) {
        pr._LoggingLevel = rr
      }
      static get CleanBoneMatrixWeights() {
        return pr._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(rr) {
        pr._CleanBoneMatrixWeights = rr
      }
    }
    pr._ForceFullSceneLoadingForIncremental = !1, pr._ShowLoadingScreen = !0, pr._CleanBoneMatrixWeights = !1, pr._LoggingLevel = 0
  },
  42853: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    var pr = tr(41029);
    const sr = new Map;

    function Kr(rr, Lr) {
      (function(rr) {
        return sr.delete(rr)
      })(rr) && pr.b.Warn(`Extension with the name '${rr}' already exists`), sr.set(rr, Lr)
    }

    function Cr(rr, Lr) {
      "image/ktx" !== Lr && "image/ktx2" !== Lr || (rr = ".ktx"), sr.has(rr) || (rr.endsWith(".ies") && Kr(".ies", (async () => await tr.e(643).then((() => tr(55043))).then((rr => new rr._IESTextureLoader)))), rr.endsWith(".dds") && Kr(".dds", (async () => await tr.e(641).then((() => tr(55047))).then((rr => new rr._DDSTextureLoader)))), rr.endsWith(".basis") && Kr(".basis", (async () => await tr.e(644).then((() => tr(55049))).then((rr => new rr._BasisTextureLoader)))), rr.endsWith(".env") && Kr(".env", (async () => await Promise.all([tr.e(645), tr.e(642)]).then((() => tr(55053))).then((rr => new rr._ENVTextureLoader)))), rr.endsWith(".hdr") && Kr(".hdr", (async () => await tr.e(646).then((() => tr(55103))).then((rr => new rr._HDRTextureLoader)))), (rr.endsWith(".ktx") || rr.endsWith(".ktx2")) && (Kr(".ktx", (async () => await tr.e(647).then((() => tr(55108))).then((rr => new rr._KTXTextureLoader)))), Kr(".ktx2", (async () => await tr.e(647).then((() => tr(55108))).then((rr => new rr._KTXTextureLoader))))), rr.endsWith(".tga") && Kr(".tga", (async () => await tr.e(648).then((() => tr(55117))).then((rr => new rr._TGATextureLoader)))), rr.endsWith(".exr") && Kr(".exr", (async () => await tr.e(649).then((() => tr(55125))).then((rr => new rr._ExrTextureLoader)))));
      const pr = sr.get(rr);
      return pr ? Promise.resolve(pr(Lr)) : null
    }
  },
  43227: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      d: () => Sr
    });
    var pr = tr(43077),
      sr = tr(42800),
      Kr = tr(39332);
    class Cr extends pr.c {
      get Ztr() {
        return this._subMaterials
      }
      set Ztr(rr) {
        this._subMaterials = rr, this._hookArray(rr)
      }
      getChildren() {
        return this.Ztr
      }
      constructor(rr, Lr) {
        super(rr, Lr, !0), this._waitingSubMaterialsUniqueIds = [], this.rM().addMultiMaterial(this), this.Ztr = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(rr) {
        var Lr = this;
        const tr = rr.push;
        rr.push = function() {
          for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
          const Cr = tr.apply(rr, sr);
          return Lr._markAllSubMeshesAsTexturesDirty(), Cr
        };
        const pr = rr.splice;
        rr.splice = (Lr, tr) => {
          const sr = pr.call(rr, Lr, tr ?? rr.length);
          return this._markAllSubMeshesAsTexturesDirty(), sr
        }
      }
      getSubMaterial(rr) {
        return rr < 0 || rr >= this.Ztr.length ? this.rM().defaultMaterial : this.Ztr[rr]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.Ztr.map((rr => rr ? rr.getActiveTextures() : [])))
      }
      hasTexture(rr) {
        if (super.hasTexture(rr)) return !0;
        for (let Lr = 0; Lr < this.Ztr.length; Lr++)
          if (this.Ztr[Lr]?.hasTexture(rr)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(rr, Lr, tr) {
        for (let pr = 0; pr < this.Ztr.length; pr++) {
          const sr = this.Ztr[pr];
          if (sr) {
            if (sr._storeEffectOnSubMeshes) {
              if (!sr.isReadyForSubMesh(rr, Lr, tr)) return !1;
              continue
            }
            if (!sr.isReady(rr)) return !1
          }
        }
        return !0
      }
      clone(rr, Lr) {
        const tr = new Cr(rr, this.rM());
        for (let pr = 0; pr < this.Ztr.length; pr++) {
          let sr;
          const Kr = this.Ztr[pr];
          sr = Lr && Kr ? Kr.clone(rr + "-" + Kr.name) : this.Ztr[pr], tr.Ztr.push(sr)
        }
        return tr
      }
      serialize() {
        const rr = {};
        rr.name = this.name, rr.id = this.id, rr.uniqueId = this.uniqueId, sr.e && (rr.tags = sr.e.GetTags(this)), rr.materialsUniqueIds = [], rr.materials = [];
        for (let Lr = 0; Lr < this.Ztr.length; Lr++) {
          const tr = this.Ztr[Lr];
          tr ? (rr.materialsUniqueIds.push(tr.uniqueId), rr.materials.push(tr.id)) : (rr.materialsUniqueIds.push(null), rr.materials.push(null))
        }
        return rr
      }
      dispose(rr, Lr, tr) {
        const pr = this.rM();
        if (!pr) return;
        if (tr)
          for (let Kr = 0; Kr < this.Ztr.length; Kr++) {
            const tr = this.Ztr[Kr];
            tr && tr.dispose(rr, Lr)
          }
        const sr = pr.multiMaterials.indexOf(this);
        sr >= 0 && pr.multiMaterials.splice(sr, 1), super.dispose(rr, Lr)
      }
    }
    let br = !1;

    function kr(rr, Lr) {
      const tr = new Cr(rr.name, Lr);
      if (tr.id = rr.id, tr._loadedUniqueId = rr.uniqueId, sr.e && sr.e.AddTagsTo(tr, rr.tags), rr.materialsUniqueIds) tr._waitingSubMaterialsUniqueIds = rr.materialsUniqueIds;
      else
        for (const pr of rr.materials) tr.Ztr.push(Lr.getLastMaterialById(pr));
      return tr
    }

    function Sr() {
      br || (br = !0, Cr.ParseMultiMaterial = kr, (0, Kr.h)("BABYLON.MultiMaterial", Cr))
    }
  },
  42997: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr, sr, Kr = tr(39282);
    ! function(rr) {
      rr[rr.LOCAL = 0] = "LOCAL", rr[rr.WORLD = 1] = "WORLD", rr[rr.BONE = 2] = "BONE"
    }(pr || (pr = {}));
    class Cr {}
    Cr.X = new Kr.r(1, 0, 0), Cr.Y = new Kr.r(0, 1, 0), Cr.Z = new Kr.r(0, 0, 1),
      function(rr) {
        rr[rr.X = 0] = "X", rr[rr.Y = 1] = "Y", rr[rr.Z = 2] = "Z"
      }(sr || (sr = {}))
  },
  42762: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr,
      i: () => Sr
    });
    var pr = tr(39282);
    const sr = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      Kr = [() => 1, rr => rr.y, rr => rr.z, rr => rr.x, rr => rr.x * rr.y, rr => rr.y * rr.z, rr => 3 * rr.z * rr.z - 1, rr => rr.x * rr.z, rr => rr.x * rr.x - rr.y * rr.y],
      Cr = (rr, Lr) => sr[rr] * Kr[rr](Lr),
      br = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class kr {
      constructor() {
        this.preScaled = !1, this.l00 = pr.r.Zero(), this.l1_1 = pr.r.Zero(), this.l10 = pr.r.Zero(), this.l11 = pr.r.Zero(), this.l2_2 = pr.r.Zero(), this.l2_1 = pr.r.Zero(), this.l20 = pr.r.Zero(), this.l21 = pr.r.Zero(), this.l22 = pr.r.Zero()
      }
      addLight(rr, Lr, tr) {
        pr.k.ra[0].set(Lr.r, Lr.g, Lr.b);
        const sr = pr.k.ra[0],
          Kr = pr.k.ra[1];
        sr.scaleToRef(tr, Kr), Kr.scaleToRef(Cr(0, rr), pr.k.ra[2]), this.l00.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(1, rr), pr.k.ra[2]), this.l1_1.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(2, rr), pr.k.ra[2]), this.l10.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(3, rr), pr.k.ra[2]), this.l11.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(4, rr), pr.k.ra[2]), this.l2_2.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(5, rr), pr.k.ra[2]), this.l2_1.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(6, rr), pr.k.ra[2]), this.l20.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(7, rr), pr.k.ra[2]), this.l21.addInPlace(pr.k.ra[2]), Kr.scaleToRef(Cr(8, rr), pr.k.ra[2]), this.l22.addInPlace(pr.k.ra[2])
      }
      scaleInPlace(rr) {
        this.l00.scaleInPlace(rr), this.l1_1.scaleInPlace(rr), this.l10.scaleInPlace(rr), this.l11.scaleInPlace(rr), this.l2_2.scaleInPlace(rr), this.l2_1.scaleInPlace(rr), this.l20.scaleInPlace(rr), this.l21.scaleInPlace(rr), this.l22.scaleInPlace(rr)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(br[0]), this.l1_1.scaleInPlace(br[1]), this.l10.scaleInPlace(br[2]), this.l11.scaleInPlace(br[3]), this.l2_2.scaleInPlace(br[4]), this.l2_1.scaleInPlace(br[5]), this.l20.scaleInPlace(br[6]), this.l21.scaleInPlace(br[7]), this.l22.scaleInPlace(br[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(sr[0]), this.l1_1.scaleInPlace(sr[1]), this.l10.scaleInPlace(sr[2]), this.l11.scaleInPlace(sr[3]), this.l2_2.scaleInPlace(sr[4]), this.l2_1.scaleInPlace(sr[5]), this.l20.scaleInPlace(sr[6]), this.l21.scaleInPlace(sr[7]), this.l22.scaleInPlace(sr[8])
      }
      updateFromArray(rr) {
        return pr.r.FromArrayToRef(rr[0], 0, this.l00), pr.r.FromArrayToRef(rr[1], 0, this.l1_1), pr.r.FromArrayToRef(rr[2], 0, this.l10), pr.r.FromArrayToRef(rr[3], 0, this.l11), pr.r.FromArrayToRef(rr[4], 0, this.l2_2), pr.r.FromArrayToRef(rr[5], 0, this.l2_1), pr.r.FromArrayToRef(rr[6], 0, this.l20), pr.r.FromArrayToRef(rr[7], 0, this.l21), pr.r.FromArrayToRef(rr[8], 0, this.l22), this
      }
      updateFromFloatsArray(rr) {
        return pr.r.FromFloatsToRef(rr[0], rr[1], rr[2], this.l00), pr.r.FromFloatsToRef(rr[3], rr[4], rr[5], this.l1_1), pr.r.FromFloatsToRef(rr[6], rr[7], rr[8], this.l10), pr.r.FromFloatsToRef(rr[9], rr[10], rr[11], this.l11), pr.r.FromFloatsToRef(rr[12], rr[13], rr[14], this.l2_2), pr.r.FromFloatsToRef(rr[15], rr[16], rr[17], this.l2_1), pr.r.FromFloatsToRef(rr[18], rr[19], rr[20], this.l20), pr.r.FromFloatsToRef(rr[21], rr[22], rr[23], this.l21), pr.r.FromFloatsToRef(rr[24], rr[25], rr[26], this.l22), this
      }
      static FromArray(rr) {
        return (new kr).updateFromArray(rr)
      }
      static FromPolynomial(rr) {
        const Lr = new kr;
        return Lr.l00 = rr.xx.scale(.376127).add(rr.yy.scale(.376127)).add(rr.zz.scale(.376126)), Lr.l1_1 = rr.y.scale(.977204), Lr.l10 = rr.z.scale(.977204), Lr.l11 = rr.x.scale(.977204), Lr.l2_2 = rr.xy.scale(1.16538), Lr.l2_1 = rr.yz.scale(1.16538), Lr.l20 = rr.zz.scale(1.34567).subtract(rr.xx.scale(.672834)).subtract(rr.yy.scale(.672834)), Lr.l21 = rr.zx.scale(1.16538), Lr.l22 = rr.xx.scale(1.16538).subtract(rr.yy.scale(1.16538)), Lr.l1_1.scaleInPlace(-1), Lr.l11.scaleInPlace(-1), Lr.l2_1.scaleInPlace(-1), Lr.l21.scaleInPlace(-1), Lr.scaleInPlace(Math.PI), Lr
      }
    }
    class Sr {
      constructor() {
        this.x = pr.r.Zero(), this.y = pr.r.Zero(), this.z = pr.r.Zero(), this.xx = pr.r.Zero(), this.yy = pr.r.Zero(), this.zz = pr.r.Zero(), this.xy = pr.r.Zero(), this.yz = pr.r.Zero(), this.zx = pr.r.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = kr.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(rr) {
        pr.k.ra[0].jtr(rr.r, rr.g, rr.b);
        const Lr = pr.k.ra[0];
        this.xx.addInPlace(Lr), this.yy.addInPlace(Lr), this.zz.addInPlace(Lr)
      }
      scaleInPlace(rr) {
        this.x.scaleInPlace(rr), this.y.scaleInPlace(rr), this.z.scaleInPlace(rr), this.xx.scaleInPlace(rr), this.yy.scaleInPlace(rr), this.zz.scaleInPlace(rr), this.yz.scaleInPlace(rr), this.zx.scaleInPlace(rr), this.xy.scaleInPlace(rr)
      }
      updateFromHarmonics(rr) {
        return this._harmonics = rr, this.x.gJ(rr.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.gJ(rr.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.gJ(rr.l10), this.z.scaleInPlace(1.02333), this.xx.gJ(rr.l00), pr.k.ra[0].gJ(rr.l20).scaleInPlace(.247708), pr.k.ra[1].gJ(rr.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).rSr(pr.k.ra[0]).addInPlace(pr.k.ra[1]), this.yy.gJ(rr.l00), this.yy.scaleInPlace(.886277).rSr(pr.k.ra[0]).rSr(pr.k.ra[1]), this.zz.gJ(rr.l00), pr.k.ra[0].gJ(rr.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(pr.k.ra[0]), this.yz.gJ(rr.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.gJ(rr.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.gJ(rr.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(rr) {
        return (new Sr).updateFromHarmonics(rr)
      }
      static FromArray(rr) {
        const Lr = new Sr;
        return pr.r.FromArrayToRef(rr[0], 0, Lr.x), pr.r.FromArrayToRef(rr[1], 0, Lr.y), pr.r.FromArrayToRef(rr[2], 0, Lr.z), pr.r.FromArrayToRef(rr[3], 0, Lr.xx), pr.r.FromArrayToRef(rr[4], 0, Lr.yy), pr.r.FromArrayToRef(rr[5], 0, Lr.zz), pr.r.FromArrayToRef(rr[6], 0, Lr.yz), pr.r.FromArrayToRef(rr[7], 0, Lr.zx), pr.r.FromArrayToRef(rr[8], 0, Lr.xy), Lr
      }
    }
  },
  43219: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => ir,
      c: () => Dr
    });
    var pr = tr(42778),
      sr = tr(39312),
      Kr = tr(39282),
      Cr = tr(42911),
      br = tr(43195),
      kr = tr(43223),
      Sr = tr(42903),
      Rr = tr(43092),
      Nr = tr(42901);
    class yr {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Kr.r(0, 0, 0), this._diffPositionForCollisions = new Kr.r(0, 0, 0), this._collisionResponse = !0
      }
    }
    var qr, Br, ar, er = tr(42666),
      Zr = tr(42839),
      vr = tr(43103),
      wr = tr(39406),
      xr = tr(39287),
      jr = tr(42997),
      gr = tr(41029),
      cr = tr(42784),
      lr = tr(42680),
      fr = tr(39332);

    function ur(rr, Lr) {
      return rr - Math.floor(rr / Lr) * Lr
    }

    function Hr(rr, Lr, tr) {
      rr instanceof Float32Array ? Kr.c.FromArrayToRef(rr, Lr, tr) : tr.jtr((0, Zr.c)(rr[Lr]), (0, Zr.c)(rr[Lr + 1]), (0, Zr.c)(rr[Lr + 2]), (0, Zr.c)(rr[Lr + 3]), (0, Zr.c)(rr[Lr + 4]), (0, Zr.c)(rr[Lr + 5]), (0, Zr.c)(rr[Lr + 6]), (0, Zr.c)(rr[Lr + 7]), (0, Zr.c)(rr[Lr + 8]), (0, Zr.c)(rr[Lr + 9]), (0, Zr.c)(rr[Lr + 10]), (0, Zr.c)(rr[Lr + 11]), (0, Zr.c)(rr[Lr + 12]), (0, Zr.c)(rr[Lr + 13]), (0, Zr.c)(rr[Lr + 14]), (0, Zr.c)(rr[Lr + 15]))
    }

    function Er(rr, Lr, tr, pr, sr, br, kr, Sr, Rr) {
      const Nr = tr.texture,
        yr = Nr?.getInternalTexture(),
        qr = yr?._bufferView;
      if (!(qr instanceof Float32Array) && !(qr instanceof Uint16Array)) return gr.b.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const Br = Nr.getSize(),
        ar = function(rr, Lr) {
          const tr = rr.y - rr.x + 1,
            pr = Lr * rr.w / tr,
            sr = pr < 1 ? 0 : 1,
            Kr = tr - sr;
          let Cr = ur(pr - Math.floor(pr), 1) * Kr;
          return Cr = ur(Cr + rr.z, Kr), Math.floor(Cr) + rr.x + sr
        }(pr, tr.time);
      if (!isFinite(ar) || ar < 0 || ar >= Br.height) return gr.b.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const er = Kr.k.ra[0],
        Zr = Kr.k.Matrix[0],
        vr = Kr.k.Matrix[1],
        wr = ar * Br.width * 4,
        xr = Lr === Cr.m.NormalKind ? Kr.r.TransformNormalFromFloatsToRef : Kr.r.TransformCoordinatesFromFloatsToRef;
      for (let Kr = 0, Cr = 0; Kr < rr.length; Kr += 3, Cr += 4) {
        let Lr, tr;
        for (Zr.reset(), Lr = 0; Lr < 4 && Lr < Rr; Lr++) tr = br[Cr + Lr], tr > 0 && (Hr(qr, wr + 16 * Math.floor(sr[Cr + Lr]), vr), vr.scaleAndAddToRef(tr, Zr));
        if (kr && Sr)
          for (Lr = 0; Lr < 4 && Lr + 4 < Rr; Lr++) tr = Sr[Cr + Lr], tr > 0 && (Hr(qr, wr + 16 * Math.floor(kr[Cr + Lr]), vr), vr.scaleAndAddToRef(tr, Zr));
        xr(rr[Kr], rr[Kr + 1], rr[Kr + 2], Zr, er), er.toArray(rr, Kr)
      }
      return !0
    }
    class Yr {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Kr.r.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class Fr {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new Yr, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new yr, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let ir = (() => {
        var rr;
        let Lr, yr = kr.h,
          qr = [];
        return rr = class extends yr {
          static get BILLBOARDMODE_NONE() {
            return kr.h.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return kr.h.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return kr.h.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return kr.h.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return kr.h.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return kr.h.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(rr) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = rr
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(rr) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = rr
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(rr) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = rr
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(rr) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = rr
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(rr) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = rr
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(rr) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== rr && (this._internalAbstractMeshDataInfo._morphTargetManager = rr, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(rr) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== rr && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = rr, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(rr) {
            return !!super._updateNonUniformScalingState(rr) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(rr) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = rr
          }
          set Vy(rr) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(rr)
          }
          set onCollisionPositionChange(rr) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(rr)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(rr) {
            if (this._internalAbstractMeshDataInfo._visibility === rr) return;
            const Lr = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = rr, (1 === Lr && 1 !== rr || 1 !== Lr && 1 === rr) && this._markSubMeshesAsDirty((rr => {
              rr.markAsMiscDirty(), rr.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(rr) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = rr
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(rr) {
            this._internalAbstractMeshDataInfo._renderingGroupId = rr
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(rr) {
            if (!Number.isInteger(rr) || rr < 0 || rr > 255 || 0 !== rr && 0 === (63 & rr)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = rr
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(rr) {
            this._setMaterial(rr)
          }
          _setMaterial(rr) {
            this._internalAbstractMeshDataInfo._material !== rr && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = rr, rr && rr.meshMap && (rr.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.hY && (this.resetDrawCache(void 0, null == rr), this._unBindEffect()))
          }
          getMaterialForRenderPass(rr) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[rr]
          }
          setMaterialForRenderPass(rr, Lr) {
            this.resetDrawCache(rr), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const tr = this._internalAbstractMeshDataInfo._materialForRenderPass[rr];
            tr?.meshMap?.[this.uniqueId] && (tr.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[rr] = Lr, Lr && Lr.meshMap && (Lr.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(rr) {
            this._internalAbstractMeshDataInfo._receiveShadows !== rr && (this._internalAbstractMeshDataInfo._receiveShadows = rr, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(rr) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== rr && (this._internalAbstractMeshDataInfo._hasVertexAlpha = rr, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(rr) {
            this._internalAbstractMeshDataInfo._useVertexColors !== rr && (this._internalAbstractMeshDataInfo._useVertexColors = rr, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(rr) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== rr && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = rr, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(rr) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== rr && (this._internalAbstractMeshDataInfo._numBoneInfluencers = rr, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(rr) {
            this._internalAbstractMeshDataInfo._applyFog !== rr && (this._internalAbstractMeshDataInfo._applyFog = rr, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(rr) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = rr
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(rr) {
            rr !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = rr, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(rr) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(rr) ? -1 : rr
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(rr) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = rr
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(rr) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(rr) ? -1 : rr
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(rr) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = rr
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(rr) {
            const Lr = this._internalAbstractMeshDataInfo._skeleton;
            Lr && Lr.needInitialSkinMatrix && Lr._unregisterMeshWithPoseMatrix(this), rr && rr.needInitialSkinMatrix && rr._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = rr, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(Lr) {
            var tr;
            let pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(Lr, pr, !1), tr = this, this._internalAbstractMeshDataInfo = new Fr, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = rr.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new sr.c, this.onCollisionPositionChangeObservable = new sr.c, this.onMaterialChangedObservable = new sr.c, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.ye = rr.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = wr.d.Red(), this.outlineWidth = .02, this.overlayColor = wr.d.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.UB = !1, this.sa = !1, this.actionManager = null, this.ellipsoid = new Kr.r(.5, 1, .5), this.ellipsoidOffset = new Kr.r(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new wr.f(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                qm: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new sr.c, this._onCollisionPositionChange = function(rr, Lr) {
                let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                Lr.subtractToRef(tr._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, tr._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), tr._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > lr.e.CollisionsEpsilon && tr.position.addInPlace(tr._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), pr && tr.onCollideObservable.notifyObservers(pr), tr.onCollisionPositionChangeObservable.notifyObservers(tr.position)
              }, pr = this.rM(), this.layerMask = pr.defaultRenderableLayerMask, pr.mKr(this), this._resyncLightSources(), this._uniformBuffer = new Nr.e(this.rM().zB(), void 0, void 0, Lr, !this.rM().zB().isWebGPU), this._buildUniformLayout(), pr.performancePriority) {
              case 2:
                this.sa = !0;
              case 1:
                this.UB = !0, this.ye = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(rr) {
            const Lr = this._uniformBuffer;
            Lr.Ctr("world", rr), Lr.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Lr.update()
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
          toString(rr) {
            let Lr = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            Lr += ", # of submeshes: " + (this.hY ? this.hY.length : 0);
            const tr = this._internalAbstractMeshDataInfo._skeleton;
            return tr && (Lr += ", skeleton: " + tr.name), rr && (Lr += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Lr += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.qm ? "YES" : "NO")), Lr
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== kr.h.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(rr) {
            let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (Lr || this.actionManager.isRecursive)) {
              if (!rr) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(rr)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(rr, !1) : null
          }
          _releaseRenderPassId(rr) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.hY) {
              for (const rr of this.hY) rr._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const rr of this.rM().lights) rr.isEnabled() && rr.canAffectMesh(this) && this._lightSources.push(rr);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(rr) {
            const Lr = rr.isEnabled() && rr.canAffectMesh(this),
              tr = this._lightSources.indexOf(rr);
            let pr = !1;
            if (-1 === tr) {
              if (!Lr) return;
              this._lightSources.push(rr)
            } else {
              if (Lr) return;
              pr = !0, this._lightSources.splice(tr, 1)
            }
            this._markSubMeshesAsLightDirty(pr)
          }
          _unBindEffect() {
            for (const rr of this.hY) rr.setEffect(null)
          }
          _removeLightSource(rr, Lr) {
            const tr = this._lightSources.indexOf(rr); - 1 !== tr && (this._lightSources.splice(tr, 1), this._markSubMeshesAsLightDirty(Lr))
          }
          _markSubMeshesAsDirty(rr) {
            if (this.hY)
              for (const Lr of this.hY)
                for (let tr = 0; tr < Lr._drawWrappers.length; ++tr) {
                  const pr = Lr._drawWrappers[tr];
                  pr && pr.defines && pr.defines.markAllAsDirty && rr(pr.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((Lr => Lr.markAsLightDirty(rr)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((rr => rr.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((rr => rr.markAsMiscDirty()))
          }
          Zsr(rr) {
            return this._currentRenderId = Number.MAX_VALUE, super.Zsr(rr), this._isDirty = !0, this
          }
          resetDrawCache(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.hY)
              for (const tr of this.hY) tr.resetDrawCache(rr, Lr)
          }
          get isBlocked() {
            return !1
          }
          getLOD(rr) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          zKr() {
            return null
          }
          getVerticesData(rr) {
            return null
          }
          setVerticesData(rr, Lr, tr, pr) {
            return this
          }
          updateVerticesData(rr, Lr, tr, pr) {
            return this
          }
          setIndices(rr, Lr) {
            return this
          }
          isVerticesDataPresent(rr) {
            return !1
          }
          YG() {
            return this._masterMesh ? this._masterMesh.YG() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.YG()
          }
          setBoundingInfo(rr) {
            return this._boundingInfo = rr, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(rr, Lr, tr) {
            return this._boundingInfo = new Rr.b(rr, Lr, tr), this._boundingInfo
          }
          normalizeToUnitCube() {
            let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              tr = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(rr, Lr, tr)
          }
          get useBones() {
            return this.skeleton && this.rM().skeletonsEnabled && this.isVerticesDataPresent(Cr.m.MatricesIndicesKind) && this.isVerticesDataPresent(Cr.m.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(rr) {}
          _activate(rr, Lr) {
            return this._renderId = rr, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === kr.h.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get bM() {
            return !1
          }
          get lSr() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(rr, Lr, tr) {
            return this.position.addInPlace(this.calcMovePOV(rr, Lr, tr)), this
          }
          calcMovePOV(rr, Lr, tr) {
            const pr = new Kr.c;
            (this.rotationQuaternion ? this.rotationQuaternion : Kr.e.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(pr);
            const sr = Kr.r.Zero(),
              Cr = this.definedFacingForward ? -1 : 1;
            return Kr.r.TransformCoordinatesFromFloatsToRef(rr * Cr, Lr, tr * Cr, pr, sr), sr
          }
          rotatePOV(rr, Lr, tr) {
            return this.rotation.addInPlace(this.calcRotatePOV(rr, Lr, tr)), this
          }
          calcRotatePOV(rr, Lr, tr) {
            const pr = this.definedFacingForward ? 1 : -1;
            return new Kr.r(rr * pr, Lr, tr * pr)
          }
          _refreshBoundingInfo(rr, Lr) {
            if (rr) {
              const tr = (0, vr.c)(rr, 0, this.getTotalVertices(), Lr);
              this._boundingInfo ? this._boundingInfo.reConstruct(tr.minimum, tr.maximum) : this._boundingInfo = new Rr.b(tr.minimum, tr.maximum)
            }
            if (this.hY)
              for (let tr = 0; tr < this.hY.length; tr++) this.hY[tr].refreshBoundingInfo(rr);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(rr) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(rr.minimum, rr.maximum) : this._boundingInfo = new Rr.b(rr.minimum, rr.maximum), this.hY)
              for (let Lr = 0; Lr < this.hY.length; Lr++) this.hY[Lr].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(rr, Lr, tr, pr, sr, br, kr) {
            ! function(rr, Lr, tr, pr, sr, br, kr) {
              const Sr = Kr.k.ra[0],
                Rr = Kr.k.Matrix[0],
                Nr = Kr.k.Matrix[1],
                yr = Lr === Cr.m.NormalKind ? Kr.r.TransformNormalFromFloatsToRef : Kr.r.TransformCoordinatesFromFloatsToRef;
              for (let Cr = 0, qr = 0; Cr < rr.length; Cr += 3, qr += 4) {
                let Lr, Br;
                for (Rr.reset(), Lr = 0; Lr < 4; Lr++) Br = sr[qr + Lr], Br > 0 && (Kr.c.FromFloat32ArrayToRefScaled(tr, Math.floor(16 * pr[qr + Lr]), Br, Nr), Rr.addToSelf(Nr));
                if (br && kr)
                  for (Lr = 0; Lr < 4; Lr++) Br = kr[qr + Lr], Br > 0 && (Kr.c.FromFloat32ArrayToRefScaled(tr, Math.floor(16 * br[qr + Lr]), Br, Nr), Rr.addToSelf(Nr));
                yr(rr[Cr], rr[Cr + 1], rr[Cr + 2], Rr, Sr), Sr.toArray(rr, Cr)
              }
            }(rr, Lr, tr, pr, sr, br, kr)
          }
          _getData(Lr, tr) {
            let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cr.m.PositionKind;
            const sr = Lr.cache,
              br = rr => {
                if (sr) {
                  const Lr = sr._vertexData || (sr._vertexData = {});
                  return Lr[rr] || this.copyVerticesData(rr, Lr), Lr[rr]
                }
                return this.getVerticesData(rr)
              };
            if (tr || (tr = br(pr)), !tr) return null;
            sr ? (sr._outputData ? sr._outputData.set(tr) : sr._outputData = new Float32Array(tr), tr = sr._outputData) : (Lr.applyMorph && this.morphTargetManager || Lr.applySkeleton && this.skeleton || Lr.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (tr = tr.slice()), Lr.applyMorph && this.morphTargetManager && function(rr, Lr, tr) {
              let pr;
              switch (Lr) {
                case Cr.m.PositionKind:
                  pr = rr => rr.getPositions();
                  break;
                case Cr.m.NormalKind:
                  pr = rr => rr.getNormals();
                  break;
                case Cr.m.TangentKind:
                  pr = rr => rr.getTangents();
                  break;
                case Cr.m.UVKind:
                  pr = rr => rr.getUVs();
                  break;
                case Cr.m.UV2Kind:
                  pr = rr => rr.getUV2s();
                  break;
                case Cr.m.ColorKind:
                  pr = rr => rr.getColors();
                  break;
                default:
                  return
              }
              for (let sr = 0; sr < rr.length; sr++) {
                let Lr = rr[sr];
                for (let Kr = 0; Kr < tr.numTargets; Kr++) {
                  const Cr = tr.getTarget(Kr),
                    br = Cr.influence;
                  if (0 !== br) {
                    const tr = pr(Cr);
                    tr && (Lr += (tr[sr] - rr[sr]) * br)
                  }
                }
                rr[sr] = Lr
              }
            }(tr, pr, this.morphTargetManager);
            const kr = this.bakedVertexAnimationManager;
            let Sr = !1;
            if (Lr.applyBakedVertexAnimation && kr?.isEnabled) {
              const rr = br(Cr.m.MatricesIndicesKind),
                sr = br(Cr.m.MatricesWeightsKind);
              if (sr && rr) {
                const Kr = this.numBoneInfluencers > 4,
                  Rr = Kr ? br(Cr.m.MatricesIndicesExtraKind) : null,
                  Nr = Kr ? br(Cr.m.MatricesWeightsExtraKind) : null;
                Sr = Er(tr, pr, kr, Lr.bakedVertexAnimationSettings ?? kr.animationParameters, rr, sr, Rr, Nr, this.numBoneInfluencers)
              }
            }
            if (!Sr && Lr.applySkeleton && this.skeleton) {
              const Lr = br(Cr.m.MatricesIndicesKind),
                sr = br(Cr.m.MatricesWeightsKind);
              if (sr && Lr) {
                const Kr = this.numBoneInfluencers > 4,
                  kr = Kr ? br(Cr.m.MatricesIndicesExtraKind) : null,
                  Sr = Kr ? br(Cr.m.MatricesWeightsExtraKind) : null,
                  Rr = this.skeleton.getTransformMatrices(this);
                rr._ApplySkeleton(tr, pr, Rr, Lr, sr, kr, Sr)
              }
            }
            if (!1 !== Lr.updatePositionsArray && pr === Cr.m.PositionKind) {
              const rr = this._internalAbstractMeshDataInfo._positions || [],
                Lr = rr.length;
              if (rr.length = tr.length / 3, Lr < rr.length)
                for (let tr = Lr; tr < rr.length; tr++) rr[tr] = new Kr.r;
              for (let pr = 0, sr = 0; pr < rr.length; pr++, sr += 3) rr[pr].jtr(tr[sr], tr[sr + 1], tr[sr + 2]);
              this._internalAbstractMeshDataInfo._positions = rr
            }
            return tr
          }
          getNormalsData() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: rr,
              applyMorph: Lr,
              updatePositionsArray: !1
            }, null, Cr.m.NormalKind)
          }
          A4() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: rr,
              applyMorph: Lr,
              updatePositionsArray: !1
            }, tr, Cr.m.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Rr.b(Kr.r.Zero(), Kr.r.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(rr) {
            if (!this.hY) return this;
            const Lr = this.hY.length;
            for (let tr = 0; tr < Lr; tr++) {
              const pr = this.hY[tr];
              (Lr > 1 || !pr.IsGlobal) && pr.updateBoundingInfo(rr)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.sa || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(rr) {
            return this.YG().isInFrustum(rr, this.cullingStrategy)
          }
          isCompletelyInFrustum(rr) {
            return this.YG().isCompletelyInFrustum(rr)
          }
          xSr(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              tr = arguments.length > 2 ? arguments[2] : void 0;
            const pr = this.YG(),
              sr = rr.YG();
            if (pr.intersects(sr, Lr)) return !0;
            if (tr)
              for (const Kr of this.getChildMeshes())
                if (Kr.xSr(rr, Lr, !0)) return !0;
            return !1
          }
          intersectsPoint(rr) {
            return this.YG().intersectsPoint(rr)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(rr) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = rr
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(rr) {
            let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const tr = this.rM().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = tr.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, tr.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, rr, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, Lr), this
          }
          _collideForSubMesh(rr, Lr, tr) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!rr._lastColliderWorldVertices || !rr._lastColliderTransformMatrix.equals(Lr)) {
              rr._lastColliderTransformMatrix = Lr.clone(), rr._lastColliderWorldVertices = [], rr._trianglePlanes = [];
              const tr = rr.verticesStart,
                pr = rr.verticesStart + rr.verticesCount;
              for (let sr = tr; sr < pr; sr++) rr._lastColliderWorldVertices.push(Kr.r.TransformCoordinates(this._positions[sr], Lr))
            }
            return tr._collide(rr._trianglePlanes, rr._lastColliderWorldVertices, this.zKr(), rr.indexStart, rr.indexStart + rr.indexCount, rr.verticesStart, !!rr.Ka(), this, this._shouldConvertRHS(), 7 === rr.Ka()?.fillMode), this
          }
          _processCollisionsForSubMeshes(rr, Lr) {
            const tr = this._scene.getCollidingSubMeshCandidates(this, rr),
              pr = tr.length;
            for (let sr = 0; sr < pr; sr++) {
              const Kr = tr.data[sr];
              pr > 1 && !Kr._checkCollision(rr) || this._collideForSubMesh(Kr, Lr, rr)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(rr) {
            if (!this.YG()._checkCollision(rr)) return this;
            const Lr = Kr.k.Matrix[0],
              tr = Kr.k.Matrix[1];
            return Kr.c.ScalingToRef(1 / rr._radius.x, 1 / rr._radius.y, 1 / rr._radius.z, Lr), this.worldMatrixFromCache.multiplyToRef(Lr, tr), this._processCollisionsForSubMeshes(rr, tr), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(rr, Lr, tr) {
            let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sr = arguments.length > 4 ? arguments[4] : void 0,
              Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const br = new Sr.e,
              kr = this.getClassName(),
              Rr = "InstancedLinesMesh" === kr || "LinesMesh" === kr || "GreasedLineMesh" === kr ? this.intersectionThreshold : 0,
              Nr = this.YG();
            if (!this.hY) return br;
            if (!Cr && (!rr.intersectsSphere(Nr.sSr, Rr) || !rr.intersectsBox(Nr.boundingBox, Rr))) return br;
            if (pr) return br.hit = !Cr, br.pickedMesh = Cr ? null : this, br.distance = Cr ? 0 : Kr.r.Distance(rr.origin, Nr.sSr.center), br.subMeshId = 0, br;
            if (!this._generatePointsArray()) return br;
            let yr = null;
            const qr = this._scene.getIntersectingSubMeshCandidates(this, rr),
              Br = qr.length;
            let ar = !1;
            for (let Kr = 0; Kr < Br; Kr++) {
              const rr = qr.data[Kr].Ka();
              if (rr && (7 == rr.fillMode || 0 == rr.fillMode || 1 == rr.fillMode || 2 == rr.fillMode || 4 == rr.fillMode)) {
                ar = !0;
                break
              }
            }
            if (!ar) return br.hit = !0, br.pickedMesh = this, br.distance = Kr.r.Distance(rr.origin, Nr.sSr.center), br.subMeshId = -1, br;
            for (let Kr = 0; Kr < Br; Kr++) {
              const pr = qr.data[Kr];
              if (Br > 1 && !Cr && !pr.canIntersects(rr)) continue;
              const sr = pr.intersects(rr, this._positions, this.zKr(), Lr, tr);
              if (sr && (Lr || !yr || sr.distance < yr.distance) && (yr = sr, yr.subMeshId = pr._id, yr._internalSubMeshId = Kr, Lr)) break
            }
            if (yr) {
              const Lr = sr ?? this.getWorldMatrix(),
                tr = Kr.k.ra[0],
                pr = Kr.k.ra[1];
              Kr.r.TransformCoordinatesToRef(rr.origin, Lr, tr), rr.direction.scaleToRef(yr.distance, pr);
              const Cr = Kr.r.TransformNormal(pr, Lr).addInPlace(tr);
              return br.hit = !0, br.distance = Kr.r.Distance(tr, Cr), br.pickedPoint = Cr, br.pickedMesh = this, br.bu = yr.bu || 0, br.bv = yr.bv || 0, br.subMeshFaceId = yr.faceId, br.faceId = yr.faceId + qr.data[yr._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), br.subMeshId = yr.subMeshId, br
            }
            return br
          }
          clone(rr, Lr, tr) {
            return null
          }
          releaseSubMeshes() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.hY)
              for (; this.hY.length;) this.hY[0].dispose(rr);
            else this.hY = [];
            return this
          }
          dispose(rr) {
            let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const pr = this.rM();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), pr.freeActiveMeshes(), pr.freeRenderingGroups(), pr.renderingManager.maintainStateBetweenFrames && pr.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((rr => rr !== this && rr.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), Lr = 0; Lr < this._intersectionsInProgress.length; Lr++) {
              const rr = this._intersectionsInProgress[Lr],
                tr = rr._intersectionsInProgress.indexOf(this);
              rr._intersectionsInProgress.splice(tr, 1)
            }
            this._intersectionsInProgress.length = 0;
            const sr = pr.lights;
            for (const Cr of sr) {
              let rr = Cr.includedOnlyMeshes.indexOf(this); - 1 !== rr && Cr.includedOnlyMeshes.splice(rr, 1), rr = Cr.excludedMeshes.indexOf(this), -1 !== rr && Cr.excludedMeshes.splice(rr, 1);
              const Lr = Cr.getShadowGenerators();
              if (Lr) {
                const tr = Lr.values();
                for (let Lr = tr.next(); !0 !== Lr.done; Lr = tr.next()) {
                  const tr = Lr.value.getShadowMap();
                  tr && tr.renderList && (rr = tr.renderList.indexOf(this), -1 !== rr && tr.renderList.splice(rr, 1))
                }
              }
            }
            this.releaseSubMeshes(pr._isDisposing);
            const Kr = pr.zB();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Kr.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Kr.wipeCaches(), pr.Tm(this), this._parentContainer) {
              const rr = this._parentContainer.meshes.indexOf(this);
              rr > -1 && this._parentContainer.meshes.splice(rr, 1), this._parentContainer = null
            }
            if (tr && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !rr)
              for (Lr = 0; Lr < pr.mY.length; Lr++) pr.mY[Lr].emitter === this && (pr.mY[Lr].dispose(), Lr--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(rr, tr)
          }
          _initFacetData() {
            const rr = this._internalAbstractMeshDataInfo._facetData;
            rr.facetNormals || (rr.facetNormals = []), rr.facetPositions || (rr.facetPositions = []), rr.facetPartitioning || (rr.facetPartitioning = new Array), rr.facetNb = this.zKr().length / 3 | 0, rr.partitioningSubdivisions = rr.partitioningSubdivisions ? rr.partitioningSubdivisions : 10, rr.partitioningBBoxRatio = rr.partitioningBBoxRatio ? rr.partitioningBBoxRatio : 1.01;
            for (let Lr = 0; Lr < rr.facetNb; Lr++) rr.facetNormals[Lr] = Kr.r.Zero(), rr.facetPositions[Lr] = Kr.r.Zero();
            return rr.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const rr = this._internalAbstractMeshDataInfo._facetData;
            rr.facetDataEnabled || this._initFacetData();
            const Lr = this.getVerticesData(Cr.m.PositionKind),
              tr = this.zKr(),
              pr = this.getVerticesData(Cr.m.NormalKind)?.slice(),
              sr = this.YG();
            if (rr.facetDepthSort && !rr.facetDepthSortEnabled) {
              if (rr.facetDepthSortEnabled = !0, tr instanceof Uint16Array) rr.depthSortedIndices = new Uint16Array(tr);
              else if (tr instanceof Uint32Array) rr.depthSortedIndices = new Uint32Array(tr);
              else {
                let Lr = !1;
                for (let rr = 0; rr < tr.length; rr++)
                  if (tr[rr] > 65535) {
                    Lr = !0;
                    break
                  } rr.depthSortedIndices = Lr ? new Uint32Array(tr) : new Uint16Array(tr)
              }
              if (rr.facetDepthSortFunction = function(rr, Lr) {
                  return Lr.sqDistance - rr.sqDistance
                }, !rr.facetDepthSortFrom) {
                const Lr = this.rM().activeCamera;
                rr.facetDepthSortFrom = Lr ? Lr.position : Kr.r.Zero()
              }
              rr.depthSortedFacets = [];
              for (let Lr = 0; Lr < rr.facetNb; Lr++) {
                const tr = {
                  ind: 3 * Lr,
                  sqDistance: 0
                };
                rr.depthSortedFacets.push(tr)
              }
              rr.invertedMatrix = Kr.c.Identity(), rr.facetDepthSortOrigin = Kr.r.Zero()
            }
            rr.bbSize.x = sr.maximum.x - sr.minimum.x > xr.b ? sr.maximum.x - sr.minimum.x : xr.b, rr.bbSize.y = sr.maximum.y - sr.minimum.y > xr.b ? sr.maximum.y - sr.minimum.y : xr.b, rr.bbSize.z = sr.maximum.z - sr.minimum.z > xr.b ? sr.maximum.z - sr.minimum.z : xr.b;
            let kr = rr.bbSize.x > rr.bbSize.y ? rr.bbSize.x : rr.bbSize.y;
            if (kr = kr > rr.bbSize.z ? kr : rr.bbSize.z, rr.subDiv.max = rr.partitioningSubdivisions, rr.subDiv.X = Math.floor(rr.subDiv.max * rr.bbSize.x / kr), rr.subDiv.Y = Math.floor(rr.subDiv.max * rr.bbSize.y / kr), rr.subDiv.Z = Math.floor(rr.subDiv.max * rr.bbSize.z / kr), rr.subDiv.X = rr.subDiv.X < 1 ? 1 : rr.subDiv.X, rr.subDiv.Y = rr.subDiv.Y < 1 ? 1 : rr.subDiv.Y, rr.subDiv.Z = rr.subDiv.Z < 1 ? 1 : rr.subDiv.Z, rr.facetParameters.facetNormals = this.getFacetLocalNormals(), rr.facetParameters.facetPositions = this.getFacetLocalPositions(), rr.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), rr.facetParameters.bInfo = sr, rr.facetParameters.bbSize = rr.bbSize, rr.facetParameters.subDiv = rr.subDiv, rr.facetParameters.ratio = this.partitioningBBoxRatio, rr.facetParameters.depthSort = rr.facetDepthSort, rr.facetDepthSort && rr.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(rr.invertedMatrix), Kr.r.TransformCoordinatesToRef(rr.facetDepthSortFrom, rr.invertedMatrix, rr.facetDepthSortOrigin), rr.facetParameters.distanceTo = rr.facetDepthSortOrigin), rr.facetParameters.depthSortedFacets = rr.depthSortedFacets, pr && br.b.ComputeNormals(Lr, tr, pr, rr.facetParameters), rr.facetDepthSort && rr.facetDepthSortEnabled) {
              rr.depthSortedFacets.sort(rr.facetDepthSortFunction);
              const Lr = rr.depthSortedIndices.length / 3 | 0;
              for (let pr = 0; pr < Lr; pr++) {
                const Lr = rr.depthSortedFacets[pr].ind;
                rr.depthSortedIndices[3 * pr] = tr[Lr], rr.depthSortedIndices[3 * pr + 1] = tr[Lr + 1], rr.depthSortedIndices[3 * pr + 2] = tr[Lr + 2]
              }
              this.updateIndices(rr.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const rr = this._internalAbstractMeshDataInfo._facetData;
            return rr.facetNormals || this.updateFacetData(), rr.facetNormals
          }
          getFacetLocalPositions() {
            const rr = this._internalAbstractMeshDataInfo._facetData;
            return rr.facetPositions || this.updateFacetData(), rr.facetPositions
          }
          getFacetLocalPartitioning() {
            const rr = this._internalAbstractMeshDataInfo._facetData;
            return rr.facetPartitioning || this.updateFacetData(), rr.facetPartitioning
          }
          getFacetPosition(rr) {
            const Lr = Kr.r.Zero();
            return this.getFacetPositionToRef(rr, Lr), Lr
          }
          getFacetPositionToRef(rr, Lr) {
            const tr = this.getFacetLocalPositions()[rr],
              pr = this.getWorldMatrix();
            return Kr.r.TransformCoordinatesToRef(tr, pr, Lr), this
          }
          getFacetNormal(rr) {
            const Lr = Kr.r.Zero();
            return this.getFacetNormalToRef(rr, Lr), Lr
          }
          getFacetNormalToRef(rr, Lr) {
            const tr = this.getFacetLocalNormals()[rr];
            return Kr.r.TransformNormalToRef(tr, this.getWorldMatrix(), Lr), this
          }
          getFacetsAtLocalCoordinates(rr, Lr, tr) {
            const pr = this.YG(),
              sr = this._internalAbstractMeshDataInfo._facetData,
              Kr = Math.floor((rr - pr.minimum.x * sr.partitioningBBoxRatio) * sr.subDiv.X * sr.partitioningBBoxRatio / sr.bbSize.x),
              Cr = Math.floor((Lr - pr.minimum.y * sr.partitioningBBoxRatio) * sr.subDiv.Y * sr.partitioningBBoxRatio / sr.bbSize.y),
              br = Math.floor((tr - pr.minimum.z * sr.partitioningBBoxRatio) * sr.subDiv.Z * sr.partitioningBBoxRatio / sr.bbSize.z);
            return Kr < 0 || Kr > sr.subDiv.max || Cr < 0 || Cr > sr.subDiv.max || br < 0 || br > sr.subDiv.max ? null : sr.facetPartitioning[Kr + sr.subDiv.max * Cr + sr.subDiv.max * sr.subDiv.max * br]
          }
          getClosestFacetAtCoordinates(rr, Lr, tr, pr) {
            let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Cr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const br = this.getWorldMatrix(),
              kr = Kr.k.Matrix[5];
            br.invertToRef(kr);
            const Sr = Kr.k.ra[8];
            Kr.r.TransformCoordinatesFromFloatsToRef(rr, Lr, tr, kr, Sr);
            const Rr = this.getClosestFacetAtLocalCoordinates(Sr.x, Sr.y, Sr.z, pr, sr, Cr);
            return pr && Kr.r.TransformCoordinatesFromFloatsToRef(pr.x, pr.y, pr.z, br, pr), Rr
          }
          getClosestFacetAtLocalCoordinates(rr, Lr, tr, pr) {
            let sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              qr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Br = null;
            const ar = this.getFacetLocalPositions(),
              er = this.getFacetLocalNormals(),
              Zr = this.getFacetsAtLocalCoordinates(rr, Lr, tr);
            if (!Zr) return null;
            let vr, wr, xr, jr, gr = Number.MAX_VALUE;
            for (let cr = 0; cr < Zr.length; cr++) wr = Zr[cr], xr = er[wr], jr = ar[wr], br = (rr - jr.x) * xr.x + (Lr - jr.y) * xr.y + (tr - jr.z) * xr.z, (!yr || yr && qr && br >= 0 || yr && !qr && br <= 0) && (br = xr.x * jr.x + xr.y * jr.y + xr.z * jr.z, kr = -(xr.x * rr + xr.y * Lr + xr.z * tr - br) / (xr.x * xr.x + xr.y * xr.y + xr.z * xr.z), Sr = rr + xr.x * kr, Rr = Lr + xr.y * kr, Nr = tr + xr.z * kr, sr = Sr - rr, Kr = Rr - Lr, Cr = Nr - tr, vr = sr * sr + Kr * Kr + Cr * Cr, vr < gr && (gr = vr, Br = wr, pr && (pr.x = Sr, pr.y = Rr, pr.z = Nr)));
            return Br
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const rr = this._internalAbstractMeshDataInfo._facetData;
            return rr.facetDataEnabled && (rr.facetDataEnabled = !1, rr.facetPositions = [], rr.facetNormals = [], rr.facetPartitioning = new Array, rr.facetParameters = {}, rr.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(rr, Lr) {
            return this
          }
          createNormals(rr) {
            const Lr = this.getVerticesData(Cr.m.PositionKind),
              tr = this.zKr();
            let pr;
            return pr = this.isVerticesDataPresent(Cr.m.NormalKind) ? this.getVerticesData(Cr.m.NormalKind) : [], br.b.ComputeNormals(Lr, tr, pr, {
              useRightHandedSystem: this.rM().useRightHandedSystem
            }), this.setVerticesData(Cr.m.NormalKind, pr, rr), this
          }
          async optimizeIndicesAsync() {
            const rr = this.zKr();
            if (!rr) return this;
            const {
              OptimizeIndices: Lr
            } = await tr.e(685).then((() => tr(55812)));
            return Lr(rr), this.setIndices(rr, this.getTotalVertices()), this
          }
          alignWithNormal(rr, Lr) {
            Lr || (Lr = jr.d.Y);
            const tr = Kr.k.ra[0],
              pr = Kr.k.ra[1];
            return Kr.r.CrossToRef(Lr, rr, pr), Kr.r.CrossToRef(rr, pr, tr), this.rotationQuaternion ? Kr.e.RotationQuaternionFromAxisToRef(tr, rr, pr, this.rotationQuaternion) : Kr.r.RotationFromAxisToRef(tr, rr, pr, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, er.k)("EdgesRenderer")
          }
          enableEdgesRendering(rr, Lr, tr) {
            throw (0, er.k)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.mY.filter((rr => rr.emitter === this))
          }
        }, (() => {
          const tr = "function" === typeof Symbol && Symbol.metadata ? Object.create(yr[Symbol.metadata] ?? null) : void 0;
          Lr = [cr.j.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, pr.h)(rr, null, Lr, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: rr => "_ApplySkeleton" in rr,
              get: rr => rr._ApplySkeleton
            },
            metadata: tr
          }, null, qr), tr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: tr
          })
        })(), rr.OCCLUSION_TYPE_NONE = ((0, pr.j)(rr, qr), 0), rr.OCCLUSION_TYPE_OPTIMISTIC = 1, rr.OCCLUSION_TYPE_STRICT = 2, rr.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, rr.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, rr.CULLINGSTRATEGY_STANDARD = 0, rr.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, rr.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, rr.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, rr.DefaultIsPickable = !0, rr
      })(),
      nr = !1;

    function Dr() {
      nr || (nr = !0, (0, fr.h)("BABYLON.AbstractMesh", ir))
    }(qr = ir.prototype).createOrUpdateSubmeshesOctree ?? (qr.createOrUpdateSubmeshesOctree = (0, er.h)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Br = ir.prototype).getPhysicsImpostor ?? (Br.getPhysicsImpostor = (0, er.h)("AbstractMesh", "getPhysicsImpostor")), (ar = ir.prototype).setPhysicsLinkWith ?? (ar.setPhysicsLinkWith = (0, er.h)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(ir.prototype, "occlusionRetryCount") || Object.defineProperty(ir.prototype, "occlusionRetryCount", (0, er.e)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(ir.prototype, "occlusionType") || Object.defineProperty(ir.prototype, "occlusionType", (0, er.e)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(ir.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(ir.prototype, "occlusionQueryAlgorithmType", (0, er.e)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(ir.prototype, "isOccluded") || Object.defineProperty(ir.prototype, "isOccluded", (0, er.e)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(ir.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(ir.prototype, "isOcclusionQueryInProgress", (0, er.e)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(ir.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(ir.prototype, "forceRenderingWhenOccluded", (0, er.e)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(ir.prototype, "occlusionForRenderPassId") || Object.defineProperty(ir.prototype, "occlusionForRenderPassId", (0, er.e)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(ir.prototype, "decalMap") || Object.defineProperty(ir.prototype, "decalMap", (0, er.e)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(ir.prototype, "xG") || Object.defineProperty(ir.prototype, "xG", (0, er.e)("AbstractMesh", "xG")), Object.getOwnPropertyDescriptor(ir.prototype, "physicsImpostor") || Object.defineProperty(ir.prototype, "physicsImpostor", (0, er.e)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(ir.prototype, "showBoundingBox") || Object.defineProperty(ir.prototype, "showBoundingBox", (0, er.e)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(ir.prototype, "edgesRenderer") || Object.defineProperty(ir.prototype, "edgesRenderer", (0, er.e)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(ir.prototype, "renderOutline") || Object.defineProperty(ir.prototype, "renderOutline", (0, er.e)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(ir.prototype, "renderOverlay") || Object.defineProperty(ir.prototype, "renderOverlay", (0, er.e)("AbstractMesh", "renderOverlay"))
  },
  43197: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Zr
    });
    var pr = tr(39282),
      sr = tr(39406),
      Kr = tr(43195),
      Cr = tr(42911),
      br = tr(43079),
      kr = tr(43203),
      Sr = tr(43092),
      Rr = tr(42866),
      Nr = tr(41029),
      yr = tr(42800),
      qr = tr(43103),
      Br = tr(39303),
      ar = tr(43212),
      er = tr(42830);
    class Zr {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(rr) {
        this._boundingBias ? this._boundingBias.gJ(rr) : this._boundingBias = rr.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(rr) {
        const Lr = new Zr(Zr.RandomId(), rr.rM());
        return Lr.applyToMesh(rr), Lr
      }
      get meshes() {
        return this._meshes
      }
      constructor(rr, Lr, tr) {
        let sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new pr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new pr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Lr || Br.c.LastCreatedScene, this._scene && (this.id = rr, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.zB(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = sr, null !== Cr && (this._totalVertices = Cr), tr ? this.setAllVerticesData(tr, sr) : null === Cr && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), Kr && (this.applyToMesh(Kr), Kr.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      rM() {
        return this._scene
      }
      zB() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let rr = 0; rr < this._meshes.length; rr++)
          if (!this._meshes[rr].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const rr = new Set;
        for (const Lr in this._vertexBuffers) rr.add(this._vertexBuffers[Lr].getWrapperBuffer());
        rr.forEach((rr => {
          rr._rebuild()
        }))
      }
      setAllVerticesData(rr, Lr) {
        rr.applyToGeometry(this, Lr), this._notifyUpdate()
      }
      setVerticesData(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 ? arguments[3] : void 0;
        tr && Array.isArray(Lr) && (Lr = new Float32Array(Lr));
        const sr = new Cr.m(this._engine, Lr, rr, {
          updatable: tr,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: pr,
          label: "Geometry_" + this.id + "_" + rr
        });
        this.setVerticesBuffer(sr)
      }
      removeVerticesData(rr) {
        this._vertexBuffers[rr] && (this._vertexBuffers[rr].dispose(), delete this._vertexBuffers[rr]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const sr = rr.getKind();
        this._vertexBuffers[sr] && tr && this._vertexBuffers[sr].dispose(), rr._buffer && rr._ownsBuffer && rr._buffer._increaseReferences(), this._vertexBuffers[sr] = rr;
        const Kr = this._meshes,
          br = Kr.length;
        if (sr === Cr.m.PositionKind) {
          this._totalVertices = Lr ?? rr._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : rr.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const tr = this._extend && this._extend.minimum || new pr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            sr = this._extend && this._extend.maximum || new pr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let rr = 0; rr < br; rr++) {
            const Lr = Kr[rr];
            Lr.buildBoundingInfo(tr, sr), Lr._createGlobalSubMesh(Lr.isUnIndexed), Lr.computeWorldMatrix(!0), Lr.synchronizeInstances()
          }
        }
        this._notifyUpdate(sr)
      }
      updateVerticesDataDirectly(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sr = this.getVertexBuffer(rr);
        sr && (sr.updateDirectly(Lr, tr, pr), this._notifyUpdate(rr))
      }
      updateVerticesData(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = this.getVertexBuffer(rr);
        pr && (pr.update(Lr), rr === Cr.m.PositionKind && this._updateBoundingInfo(tr, Lr), this._notifyUpdate(rr))
      }
      _updateBoundingInfo(rr, Lr) {
        if (rr && this._updateExtend(Lr), this._resetPointsArrayCache(), rr) {
          const rr = this._meshes;
          for (const Lr of rr) {
            Lr.hasBoundingInfo ? Lr.YG().reConstruct(this._extend.minimum, this._extend.maximum) : Lr.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const rr = Lr.hY;
            for (const Lr of rr) Lr.refreshBoundingInfo()
          }
        }
      }
      _bind(rr, Lr, tr, pr) {
        if (!rr) return;
        void 0 === Lr && (Lr = this._indexBuffer);
        const sr = this.getVertexBuffers();
        if (!sr) return;
        if (Lr != this._indexBuffer || !this._vertexArrayObjects && !pr) return void this._engine.bindBuffers(sr, Lr, rr, tr);
        const Kr = pr || this._vertexArrayObjects,
          Cr = this._engine;
        Kr[rr.key] || (Kr[rr.key] = Cr.recordVertexArrayObject(sr, Lr, rr, tr)), Cr.bindVertexArrayObject(Kr[rr.key], Lr)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(rr, Lr, tr) {
        const pr = this.getVertexBuffer(rr);
        return pr ? pr.getFloatData(this._totalVertices, tr || Lr && 1 !== this._meshes.length) : null
      }
      copyVerticesData(rr, Lr) {
        const tr = this.getVertexBuffer(rr);
        if (!tr) return;
        Lr[rr] || (Lr[rr] = new Float32Array(this._totalVertices * tr.getSize()));
        const pr = tr.getData();
        pr && (0, er.g)(pr, tr.getSize(), tr.type, tr.byteOffset, tr.byteStride, tr.normalized, this._totalVertices, Lr[rr])
      }
      isVertexBufferUpdatable(rr) {
        const Lr = this._vertexBuffers[rr];
        return !!Lr && Lr.isUpdatable()
      }
      getVertexBuffer(rr) {
        return this.isReady() ? this._vertexBuffers[rr] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(rr) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[rr] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(rr)
      }
      getVerticesDataKinds() {
        const rr = [];
        let Lr;
        if (!this._vertexBuffers && this._delayInfo)
          for (Lr in this._delayInfo) rr.push(Lr);
        else
          for (Lr in this._vertexBuffers) rr.push(Lr);
        return rr
      }
      updateIndices(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const pr = rr.length !== this._indices.length;
            if (tr || (this._indices = rr.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, rr, Lr), pr)
              for (const rr of this._meshes) rr._createGlobalSubMesh(!0)
          } else this.setIndices(rr, null, !0)
      }
      setIndexBuffer(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = rr, this._totalVertices = Lr, this._totalIndices = tr, rr.is32Bits = null === pr ? Lr > 65535 : pr;
        for (const sr of this._meshes) sr._createGlobalSubMesh(!0), sr.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = rr, this._indexBufferIsUpdatable = tr, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, tr, "Geometry_" + this.id + "_IndexBuffer")), void 0 != Lr && (this._totalVertices = Lr);
        for (const sr of this._meshes) sr._createGlobalSubMesh(!pr), sr.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      zKr(rr, Lr) {
        if (!this.isReady()) return null;
        const tr = this._indices;
        return Lr || rr && 1 !== this._meshes.length ? tr.slice() : tr
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        rr && this._vertexArrayObjects && this._vertexArrayObjects[rr.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[rr.key]), delete this._vertexArrayObjects[rr.key])
      }
      releaseForMesh(rr, Lr) {
        const tr = this._meshes,
          pr = tr.indexOf(rr); - 1 !== pr && (tr.splice(pr, 1), this._vertexArrayObjects && rr._invalidateInstanceVertexArrayObject(), rr._geometry = null, 0 === tr.length && Lr && this.dispose())
      }
      applyToMesh(rr) {
        if (rr._geometry === this) return;
        const Lr = rr._geometry;
        Lr && Lr.releaseForMesh(rr), this._vertexArrayObjects && rr._invalidateInstanceVertexArrayObject();
        const tr = this._meshes;
        rr._geometry = this, rr._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), tr.push(rr), this.isReady() ? this._applyToMesh(rr) : this._boundingInfo && rr.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!rr && (rr = this.getVerticesData(Cr.m.PositionKind), !rr)) return;
          this._extend = (0, qr.c)(rr, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(rr) {
        for (const Lr in this._vertexBuffers) {
          const tr = this._vertexBuffers[Lr];
          tr._buffer.getBuffer() || tr.create(), Lr === Cr.m.PositionKind && (this._extend || this._updateExtend(), rr.buildBoundingInfo(this._extend.minimum, this._extend.maximum), rr._createGlobalSubMesh(rr.isUnIndexed), rr._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), rr._syncGeometryWithMorphTargetManager(), rr.synchronizeInstances()
      }
      _notifyUpdate(rr) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, rr), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const Lr of this._meshes) Lr._markSubMeshesAsAttributesDirty()
      }
      load(rr, Lr) {
        2 !== this.delayLoadState && (this.isReady() ? Lr && Lr() : (this.delayLoadState = 2, this._queueLoad(rr, Lr)))
      }
      _queueLoad(rr, Lr) {
        this.delayLoadingFile && (rr.addPendingData(this), (async () => {
          try {
            const tr = await rr._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void rr.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(tr), this), this.delayLoadState = 1, this._delayInfo = [], rr.removePendingData(this);
            const pr = this._meshes,
              sr = pr.length;
            for (let rr = 0; rr < sr; rr++) this._applyToMesh(pr[rr]);
            Lr && Lr()
          } catch (tr) {
            rr.removePendingData(this), rr.fn || Nr.b.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${tr}`)
          }
        })())
      }
      toLeftHanded() {
        const rr = this.zKr(!1);
        if (null != rr && rr.length > 0) {
          for (let Lr = 0; Lr < rr.length; Lr += 3) {
            const tr = rr[Lr + 0];
            rr[Lr + 0] = rr[Lr + 2], rr[Lr + 2] = tr
          }
          this.setIndices(rr)
        }
        const Lr = this.getVerticesData(Cr.m.PositionKind, !1);
        if (null != Lr && Lr.length > 0) {
          for (let rr = 0; rr < Lr.length; rr += 3) Lr[rr + 2] = -Lr[rr + 2];
          this.setVerticesData(Cr.m.PositionKind, Lr, !1)
        }
        const tr = this.getVerticesData(Cr.m.NormalKind, !1);
        if (null != tr && tr.length > 0) {
          for (let rr = 0; rr < tr.length; rr += 3) tr[rr + 2] = -tr[rr + 2];
          this.setVerticesData(Cr.m.NormalKind, tr, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const rr = this.getVerticesData(Cr.m.PositionKind);
        if (!rr || 0 === rr.length) return !1;
        for (let Lr = 3 * this._positionsCache.length, tr = this._positionsCache.length; Lr < rr.length; Lr += 3, ++tr) this._positionsCache[tr] = pr.r.FromArray(rr, Lr);
        for (let Lr = 0, tr = 0; Lr < rr.length; Lr += 3, ++tr) this._positionsCache[tr].set(rr[0 + Lr], rr[1 + Lr], rr[2 + Lr]);
        return this._positionsCache.length = rr.length / 3, this._positions = this._positionsCache, !0
      }
      fn() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const tr in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[tr]);
          this._vertexArrayObjects = {};
          const rr = this._meshes,
            Lr = rr.length;
          for (let tr = 0; tr < Lr; tr++) rr[tr]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const rr = this._meshes,
          Lr = rr.length;
        let tr;
        for (tr = 0; tr < Lr; tr++) this.releaseForMesh(rr[tr]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const pr in this._vertexBuffers) this._vertexBuffers[pr].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const rr = this._parentContainer.geometries.indexOf(this);
          rr > -1 && this._parentContainer.geometries.splice(rr, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(rr) {
        const Lr = new Zr(rr, this._scene),
          tr = this.zKr(void 0, !0);
        tr && Lr.setIndices(tr);
        let pr, sr = !1;
        for (pr in this._vertexBuffers) {
          const rr = this.getVertexBuffer(pr),
            tr = rr.getData();
          if (!tr) continue;
          const Kr = rr.isUpdatable(),
            br = rr.getSize(),
            {
              type: kr,
              byteOffset: Sr,
              byteStride: Rr,
              normalized: Nr
            } = rr;
          sr = sr || Kr;
          let yr = this._totalVertices;
          if (rr.getIsInstanced()) {
            let rr;
            rr = tr instanceof Array ? 4 * tr.length : tr.byteLength, yr = rr / Rr
          }
          const qr = (0, er.v)(tr, br, kr, Sr, Rr, yr, !0),
            Br = new Cr.m(this._engine, qr, pr, {
              updatable: Kr,
              useBytes: !1,
              stride: br,
              size: br,
              offset: 0,
              type: kr,
              normalized: Nr,
              takeBufferOwnership: !0,
              instanced: rr.getIsInstanced()
            });
          Lr.setVerticesBuffer(Br, yr)
        }
        for (pr in Lr._updatable = sr, Lr.delayLoadState = this.delayLoadState, Lr.delayLoadingFile = this.delayLoadingFile, Lr._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) Lr._delayInfo = Lr._delayInfo || [], Lr._delayInfo.push(pr);
        return Lr._boundingInfo = new Sr.b(this._extend.minimum, this._extend.maximum), Lr
      }
      serialize() {
        const rr = {};
        return rr.id = this.id, rr.uniqueId = this.uniqueId, rr.updatable = this._updatable, yr.e && yr.e.HasTags(this) && (rr.tags = yr.e.GetTags(this)), rr
      }
      _toNumberArray(rr) {
        return Array.isArray(rr) ? rr : Array.prototype.slice.call(rr)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const rr in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, rr) && (this._vertexBuffers[rr]._buffer._data = null)
      }
      serializeVerticeData() {
        const rr = this.serialize();
        return this.isVerticesDataPresent(Cr.m.PositionKind) && (rr.positions = this._toNumberArray(this.getVerticesData(Cr.m.PositionKind)), this.isVertexBufferUpdatable(Cr.m.PositionKind) && (rr.positionsUpdatable = !0)), this.isVerticesDataPresent(Cr.m.NormalKind) && (rr.normals = this._toNumberArray(this.getVerticesData(Cr.m.NormalKind)), this.isVertexBufferUpdatable(Cr.m.NormalKind) && (rr.normalsUpdatable = !0)), this.isVerticesDataPresent(Cr.m.TangentKind) && (rr.tangents = this._toNumberArray(this.getVerticesData(Cr.m.TangentKind)), this.isVertexBufferUpdatable(Cr.m.TangentKind) && (rr.tangentsUpdatable = !0)), this.isVerticesDataPresent(Cr.m.UVKind) && (rr.uvs = this._toNumberArray(this.getVerticesData(Cr.m.UVKind)), this.isVertexBufferUpdatable(Cr.m.UVKind) && (rr.uvsUpdatable = !0)), this.isVerticesDataPresent(Cr.m.UV2Kind) && (rr.uvs2 = this._toNumberArray(this.getVerticesData(Cr.m.UV2Kind)), this.isVertexBufferUpdatable(Cr.m.UV2Kind) && (rr.uvs2Updatable = !0)), this.isVerticesDataPresent(Cr.m.UV3Kind) && (rr.uvs3 = this._toNumberArray(this.getVerticesData(Cr.m.UV3Kind)), this.isVertexBufferUpdatable(Cr.m.UV3Kind) && (rr.uvs3Updatable = !0)), this.isVerticesDataPresent(Cr.m.UV4Kind) && (rr.uvs4 = this._toNumberArray(this.getVerticesData(Cr.m.UV4Kind)), this.isVertexBufferUpdatable(Cr.m.UV4Kind) && (rr.uvs4Updatable = !0)), this.isVerticesDataPresent(Cr.m.UV5Kind) && (rr.uvs5 = this._toNumberArray(this.getVerticesData(Cr.m.UV5Kind)), this.isVertexBufferUpdatable(Cr.m.UV5Kind) && (rr.uvs5Updatable = !0)), this.isVerticesDataPresent(Cr.m.UV6Kind) && (rr.uvs6 = this._toNumberArray(this.getVerticesData(Cr.m.UV6Kind)), this.isVertexBufferUpdatable(Cr.m.UV6Kind) && (rr.uvs6Updatable = !0)), this.isVerticesDataPresent(Cr.m.ColorKind) && (rr.colors = this._toNumberArray(this.getVerticesData(Cr.m.ColorKind)), this.isVertexBufferUpdatable(Cr.m.ColorKind) && (rr.colorsUpdatable = !0)), this.isVerticesDataPresent(Cr.m.MatricesIndicesKind) && (rr.matricesIndices = this._toNumberArray(this.getVerticesData(Cr.m.MatricesIndicesKind)), rr.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(Cr.m.MatricesIndicesKind) && (rr.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(Cr.m.MatricesWeightsKind) && (rr.matricesWeights = this._toNumberArray(this.getVerticesData(Cr.m.MatricesWeightsKind)), this.isVertexBufferUpdatable(Cr.m.MatricesWeightsKind) && (rr.matricesWeightsUpdatable = !0)), rr.indices = this._toNumberArray(this.zKr()), rr
      }
      static ExtractFromMesh(rr, Lr) {
        const tr = rr._geometry;
        return tr ? tr.copy(Lr) : null
      }
      static RandomId() {
        return Rr.j.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(rr, Lr) {
        for (let tr = 0; tr < Lr.geometries.length; tr++)
          if (Lr.geometries[tr]._loadedUniqueId === rr) return Lr.geometries[tr];
        return null
      }
      static _ImportGeometry(rr, Lr) {
        const tr = Lr.rM(),
          pr = rr.geometryUniqueId,
          Kr = rr.geometryId;
        if (pr || Kr) {
          const rr = pr ? this._GetGeometryByLoadedUniqueId(pr, tr) : tr.getGeometryById(Kr);
          rr && rr.applyToMesh(Lr)
        } else if (rr instanceof ArrayBuffer) {
          const tr = Lr._binaryInfo;
          if (tr.positionsAttrDesc && tr.positionsAttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.positionsAttrDesc.offset, tr.positionsAttrDesc.count);
            Lr.setVerticesData(Cr.m.PositionKind, pr, !1)
          }
          if (tr.normalsAttrDesc && tr.normalsAttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.normalsAttrDesc.offset, tr.normalsAttrDesc.count);
            Lr.setVerticesData(Cr.m.NormalKind, pr, !1)
          }
          if (tr.tangetsAttrDesc && tr.tangetsAttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.tangetsAttrDesc.offset, tr.tangetsAttrDesc.count);
            Lr.setVerticesData(Cr.m.TangentKind, pr, !1)
          }
          if (tr.uvsAttrDesc && tr.uvsAttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.uvsAttrDesc.offset, tr.uvsAttrDesc.count);
            if (ar.b)
              for (let rr = 1; rr < pr.length; rr += 2) pr[rr] = 1 - pr[rr];
            Lr.setVerticesData(Cr.m.UVKind, pr, !1)
          }
          if (tr.uvs2AttrDesc && tr.uvs2AttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.uvs2AttrDesc.offset, tr.uvs2AttrDesc.count);
            if (ar.b)
              for (let rr = 1; rr < pr.length; rr += 2) pr[rr] = 1 - pr[rr];
            Lr.setVerticesData(Cr.m.UV2Kind, pr, !1)
          }
          if (tr.uvs3AttrDesc && tr.uvs3AttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.uvs3AttrDesc.offset, tr.uvs3AttrDesc.count);
            if (ar.b)
              for (let rr = 1; rr < pr.length; rr += 2) pr[rr] = 1 - pr[rr];
            Lr.setVerticesData(Cr.m.UV3Kind, pr, !1)
          }
          if (tr.uvs4AttrDesc && tr.uvs4AttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.uvs4AttrDesc.offset, tr.uvs4AttrDesc.count);
            if (ar.b)
              for (let rr = 1; rr < pr.length; rr += 2) pr[rr] = 1 - pr[rr];
            Lr.setVerticesData(Cr.m.UV4Kind, pr, !1)
          }
          if (tr.uvs5AttrDesc && tr.uvs5AttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.uvs5AttrDesc.offset, tr.uvs5AttrDesc.count);
            if (ar.b)
              for (let rr = 1; rr < pr.length; rr += 2) pr[rr] = 1 - pr[rr];
            Lr.setVerticesData(Cr.m.UV5Kind, pr, !1)
          }
          if (tr.uvs6AttrDesc && tr.uvs6AttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.uvs6AttrDesc.offset, tr.uvs6AttrDesc.count);
            if (ar.b)
              for (let rr = 1; rr < pr.length; rr += 2) pr[rr] = 1 - pr[rr];
            Lr.setVerticesData(Cr.m.UV6Kind, pr, !1)
          }
          if (tr.colorsAttrDesc && tr.colorsAttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.colorsAttrDesc.offset, tr.colorsAttrDesc.count);
            Lr.setVerticesData(Cr.m.ColorKind, pr, !1, tr.colorsAttrDesc.stride)
          }
          if (tr.matricesIndicesAttrDesc && tr.matricesIndicesAttrDesc.count > 0) {
            const pr = new Int32Array(rr, tr.matricesIndicesAttrDesc.offset, tr.matricesIndicesAttrDesc.count),
              sr = [];
            for (let rr = 0; rr < pr.length; rr++) {
              const Lr = pr[rr];
              sr.push(255 & Lr), sr.push((65280 & Lr) >> 8), sr.push((16711680 & Lr) >> 16), sr.push(Lr >> 24 & 255)
            }
            Lr.setVerticesData(Cr.m.MatricesIndicesKind, sr, !1)
          }
          if (tr.matricesIndicesExtraAttrDesc && tr.matricesIndicesExtraAttrDesc.count > 0) {
            const pr = new Int32Array(rr, tr.matricesIndicesExtraAttrDesc.offset, tr.matricesIndicesExtraAttrDesc.count),
              sr = [];
            for (let rr = 0; rr < pr.length; rr++) {
              const Lr = pr[rr];
              sr.push(255 & Lr), sr.push((65280 & Lr) >> 8), sr.push((16711680 & Lr) >> 16), sr.push(Lr >> 24 & 255)
            }
            Lr.setVerticesData(Cr.m.MatricesIndicesExtraKind, sr, !1)
          }
          if (tr.matricesWeightsAttrDesc && tr.matricesWeightsAttrDesc.count > 0) {
            const pr = new Float32Array(rr, tr.matricesWeightsAttrDesc.offset, tr.matricesWeightsAttrDesc.count);
            Lr.setVerticesData(Cr.m.MatricesWeightsKind, pr, !1)
          }
          if (tr.indicesAttrDesc && tr.indicesAttrDesc.count > 0) {
            const pr = new Int32Array(rr, tr.indicesAttrDesc.offset, tr.indicesAttrDesc.count);
            Lr.setIndices(pr, null)
          }
          if (tr.subMeshesAttrDesc && tr.subMeshesAttrDesc.count > 0) {
            const pr = new Int32Array(rr, tr.subMeshesAttrDesc.offset, 5 * tr.subMeshesAttrDesc.count);
            Lr.hY = [];
            for (let rr = 0; rr < tr.subMeshesAttrDesc.count; rr++) {
              const tr = pr[5 * rr + 0],
                sr = pr[5 * rr + 1],
                Kr = pr[5 * rr + 2],
                Cr = pr[5 * rr + 3],
                kr = pr[5 * rr + 4];
              br.e.AddToMesh(tr, sr, Kr, Cr, kr, Lr)
            }
          }
        } else if (rr.positions && rr.normals && rr.indices) {
          if (Lr.setVerticesData(Cr.m.PositionKind, rr.positions, rr.positions._updatable || rr.positionsUpdatable), Lr.setVerticesData(Cr.m.NormalKind, rr.normals, rr.normals._updatable || rr.normalsUpdatable), rr.tangents && Lr.setVerticesData(Cr.m.TangentKind, rr.tangents, rr.tangents._updatable || rr.tangentsUpdatable), rr.uvs && Lr.setVerticesData(Cr.m.UVKind, rr.uvs, rr.uvs._updatable || rr.uvsUpdatable), rr.uvs2 && Lr.setVerticesData(Cr.m.UV2Kind, rr.uvs2, rr.uvs2._updatable || rr.uvs2Updatable), rr.uvs3 && Lr.setVerticesData(Cr.m.UV3Kind, rr.uvs3, rr.uvs3._updatable || rr.uvs3Updatable), rr.uvs4 && Lr.setVerticesData(Cr.m.UV4Kind, rr.uvs4, rr.uvs4._updatable || rr.uvs4Updatable), rr.uvs5 && Lr.setVerticesData(Cr.m.UV5Kind, rr.uvs5, rr.uvs5._updatable || rr.uvs5Updatable), rr.uvs6 && Lr.setVerticesData(Cr.m.UV6Kind, rr.uvs6, rr.uvs6._updatable || rr.uvs6Updatable), rr.colors && Lr.setVerticesData(Cr.m.ColorKind, sr.f.CheckColors4(rr.colors, rr.positions.length / 3), rr.colors._updatable), rr.matricesIndices)
            if (rr.matricesIndices._isExpanded || rr.matricesIndicesExpanded) delete rr.matricesIndices._isExpanded, delete rr.matricesIndicesExpanded, Lr.setVerticesData(Cr.m.MatricesIndicesKind, rr.matricesIndices, rr.matricesIndices._updatable || rr.matricesIndicesUpdatable);
            else {
              const tr = [];
              for (let Lr = 0; Lr < rr.matricesIndices.length; Lr++) {
                const pr = rr.matricesIndices[Lr];
                tr.push(255 & pr), tr.push((65280 & pr) >> 8), tr.push((16711680 & pr) >> 16), tr.push(pr >> 24 & 255)
              }
              Lr.setVerticesData(Cr.m.MatricesIndicesKind, tr, rr.matricesIndices._updatable || rr.matricesIndicesUpdatable)
            } if (rr.matricesIndicesExtra)
            if (rr.matricesIndicesExtraExpanded || rr.matricesIndicesExtra._isExpanded) delete rr.matricesIndices._isExpanded, delete rr.matricesIndicesExtraExpanded, Lr.setVerticesData(Cr.m.MatricesIndicesExtraKind, rr.matricesIndicesExtra, rr.matricesIndicesExtra._updatable || rr.matricesIndicesExtraUpdatable);
            else {
              const tr = [];
              for (let Lr = 0; Lr < rr.matricesIndicesExtra.length; Lr++) {
                const pr = rr.matricesIndicesExtra[Lr];
                tr.push(255 & pr), tr.push((65280 & pr) >> 8), tr.push((16711680 & pr) >> 16), tr.push(pr >> 24 & 255)
              }
              Lr.setVerticesData(Cr.m.MatricesIndicesExtraKind, tr, rr.matricesIndicesExtra._updatable || rr.matricesIndicesExtraUpdatable)
            } rr.matricesWeights && (Zr._CleanMatricesWeights(rr, Lr), Lr.setVerticesData(Cr.m.MatricesWeightsKind, rr.matricesWeights, rr.matricesWeights._updatable)), rr.matricesWeightsExtra && Lr.setVerticesData(Cr.m.MatricesWeightsExtraKind, rr.matricesWeightsExtra, rr.matricesWeights._updatable), Lr.setIndices(rr.indices, null)
        }
        if (rr.hY) {
          Lr.hY = [];
          for (let tr = 0; tr < rr.hY.length; tr++) {
            const pr = rr.hY[tr];
            br.e.AddToMesh(pr.materialIndex, pr.verticesStart, pr.verticesCount, pr.indexStart, pr.indexCount, Lr)
          }
        }
        Lr._shouldGenerateFlatShading && (Lr.convertToFlatShadedMesh(), Lr._shouldGenerateFlatShading = !1), Lr.computeWorldMatrix(!0), tr.onMeshImportedObservable.notifyObservers(Lr)
      }
      static _CleanMatricesWeights(rr, Lr) {
        const tr = .001;
        if (!kr.b.CleanBoneMatrixWeights) return;
        let pr;
        if (!(rr.skeletonId > -1)) return;
        {
          const tr = Lr.rM().getLastSkeletonById(rr.skeletonId);
          if (!tr) return;
          pr = tr.bones.length
        }
        const sr = Lr.getVerticesData(Cr.m.MatricesIndicesKind),
          Kr = Lr.getVerticesData(Cr.m.MatricesIndicesExtraKind),
          br = rr.matricesWeights,
          Sr = rr.matricesWeightsExtra,
          Rr = rr.numBoneInfluencer,
          Nr = br.length;
        for (let Cr = 0; Cr < Nr; Cr += 4) {
          let rr = 0,
            Lr = -1;
          for (let pr = 0; pr < 4; pr++) {
            const sr = br[Cr + pr];
            rr += sr, sr < tr && Lr < 0 && (Lr = pr)
          }
          if (Sr)
            for (let pr = 0; pr < 4; pr++) {
              const sr = Sr[Cr + pr];
              rr += sr, sr < tr && Lr < 0 && (Lr = pr + 4)
            }
          if ((Lr < 0 || Lr > Rr - 1) && (Lr = Rr - 1), rr > tr) {
            const Lr = 1 / rr;
            for (let rr = 0; rr < 4; rr++) br[Cr + rr] *= Lr;
            if (Sr)
              for (let rr = 0; rr < 4; rr++) Sr[Cr + rr] *= Lr
          } else Lr >= 4 ? (Sr[Cr + Lr - 4] = 1 - rr, Kr[Cr + Lr - 4] = pr) : (br[Cr + Lr] = 1 - rr, sr[Cr + Lr] = pr)
        }
        Lr.setVerticesData(Cr.m.MatricesIndicesKind, sr), rr.matricesWeightsExtra && Lr.setVerticesData(Cr.m.MatricesIndicesExtraKind, Kr)
      }
      static Parse(rr, Lr, tr) {
        const sr = new Zr(rr.id, Lr, void 0, rr.updatable);
        return sr._loadedUniqueId = rr.uniqueId, yr.e && yr.e.AddTagsTo(sr, rr.tags), rr.delayLoadingFile ? (sr.delayLoadState = 4, sr.delayLoadingFile = tr + rr.delayLoadingFile, sr._boundingInfo = new Sr.b(pr.r.FromArray(rr.boundingBoxMinimum), pr.r.FromArray(rr.boundingBoxMaximum)), sr._delayInfo = [], rr.hasUVs && sr._delayInfo.push(Cr.m.UVKind), rr.hasUVs2 && sr._delayInfo.push(Cr.m.UV2Kind), rr.hasUVs3 && sr._delayInfo.push(Cr.m.UV3Kind), rr.hasUVs4 && sr._delayInfo.push(Cr.m.UV4Kind), rr.hasUVs5 && sr._delayInfo.push(Cr.m.UV5Kind), rr.hasUVs6 && sr._delayInfo.push(Cr.m.UV6Kind), rr.hasColors && sr._delayInfo.push(Cr.m.ColorKind), rr.hasMatricesIndices && sr._delayInfo.push(Cr.m.MatricesIndicesKind), rr.hasMatricesWeights && sr._delayInfo.push(Cr.m.MatricesWeightsKind), sr._delayLoadingFunction = Kr.b.ImportVertexData) : Kr.b.ImportVertexData(rr, sr), Lr.pushGeometry(sr, !0), sr
      }
    }
  },
  43242: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Nr,
      g: () => Br
    });
    var pr = tr(39282),
      sr = tr(41029),
      Kr = tr(43219),
      Cr = tr(43186),
      br = tr(41024),
      kr = tr(43223),
      Sr = tr(42911),
      Rr = tr(39332);
    class Nr extends Kr.b {
      constructor(rr, Lr) {
        super(rr, Lr.rM()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Lr.Ltr(this), this._sourceMesh = Lr, this._unIndexed = Lr._unIndexed, this.position.gJ(Lr.position), this.rotation.gJ(Lr.rotation), this.JN.gJ(Lr.JN), Lr.rotationQuaternion && (this.rotationQuaternion = Lr.rotationQuaternion.clone()), this.animations = Lr.animations.slice();
        for (const tr of Lr.getAnimationRanges()) null != tr && this.createAnimationRange(tr.name, tr.from, tr.to);
        if (this.infiniteDistance = Lr.infiniteDistance, this.setPivotMatrix(Lr.getPivotMatrix()), Lr.skeleton || Lr.morphTargetManager || !Lr.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const rr = Lr.YG();
          this.buildBoundingInfo(rr.minimum, rr.maximum)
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
      set receiveShadows(rr) {
        this._sourceMesh?.receiveShadows !== rr && sr.b.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(rr) {
        this._sourceMesh?.material !== rr && sr.b.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(rr) {
        this._sourceMesh?.visibility !== rr && sr.b.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(rr) {
        this._sourceMesh?.skeleton !== rr && sr.b.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(rr) {
        this._sourceMesh && rr !== this._sourceMesh.renderingGroupId && sr.b.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(rr) {
        this._sourceMesh && rr !== this._sourceMesh.meshBlendingTag && sr.b.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get fSr() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(rr) {
        return this._sourceMesh.createInstance(rr)
      }
      isReady() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(rr, !0)
      }
      getVerticesData(rr, Lr, tr) {
        return this._sourceMesh.getVerticesData(rr, Lr, tr)
      }
      copyVerticesData(rr, Lr) {
        this._sourceMesh.copyVerticesData(rr, Lr)
      }
      getVertexBuffer(rr, Lr) {
        return this._sourceMesh.getVertexBuffer(rr, Lr)
      }
      setVerticesData(rr, Lr, tr, pr) {
        return this.fSr && this.fSr.setVerticesData(rr, Lr, tr, pr), this.fSr
      }
      updateVerticesData(rr, Lr, tr, pr) {
        return this.fSr && this.fSr.updateVerticesData(rr, Lr, tr, pr), this.fSr
      }
      setIndices(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.fSr && this.fSr.setIndices(rr, Lr), this.fSr
      }
      isVerticesDataPresent(rr) {
        return this._sourceMesh.isVerticesDataPresent(rr)
      }
      zKr() {
        return this._sourceMesh.zKr()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let rr, Lr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          tr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.YG().isLocked) return this;
        rr = "object" === typeof Lr ? Lr : {
          applySkeleton: Lr,
          applyMorph: tr
        };
        const pr = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(rr, null, Sr.m.PositionKind), pr), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(rr, Lr) {
        if (super._activate(rr, Lr), this._sourceMesh.hY || sr.b.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, rr), Lr) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== kr.h.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new pr.c);
          const rr = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, pr.k.ra[7].gJ(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.gJ(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.gJ(pr.k.ra[7]), this._currentLOD._masterMesh = rr, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get bM() {
        return !0
      }
      getLOD(rr) {
        if (!rr) return this;
        const Lr = this.fSr.getLODLevels();
        if (Lr && 0 !== Lr.length) {
          const Lr = this.YG();
          this._currentLOD = this.fSr.getLOD(rr, Lr.sSr)
        } else this._currentLOD = this.fSr;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(rr) {
        return this.fSr._preActivateForIntermediateRendering(rr)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.hY)
          for (let rr = 0; rr < this._sourceMesh.hY.length; rr++) this._sourceMesh.hY[rr].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.YG().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const pr = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(rr);
        if (br.e.DeepCopy(this, pr, ["name", "hY", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "fSr", "bM", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "lSr", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "DSr", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), Lr && (pr.parent = Lr), !tr)
          for (let sr = 0; sr < this.rM().meshes.length; sr++) {
            const rr = this.rM().meshes[sr];
            rr.parent === this && rr.clone(rr.name, pr)
          }
        return pr.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(pr), pr
      }
      dispose(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.Ktr(this), super.dispose(rr, Lr)
      }
      _serializeAsParent(rr) {
        super._serializeAsParent(rr), rr.parentId = this._sourceMesh.uniqueId, rr.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const pr = this.clone("Clone of " + (this.name || this.id), rr || this.parent, !0, Lr && Lr.newSourcedMesh);
        pr && tr && tr(this, pr);
        for (const sr of this.getChildTransformNodes(!0)) sr.instantiateHierarchy(pr, Lr, tr);
        return pr
      }
    }
    let yr = !1;

    function qr(rr, Lr, tr, pr, sr) {
      for (let Kr = 0; Kr < Lr.length; Kr++) {
        const Cr = rr[Lr[Kr]] ?? 0,
          br = sr + tr[Kr];
        Cr.toArray ? Cr.toArray(pr, br) : Cr.copyToArray ? Cr.copyToArray(pr, br) : pr[br] = Cr
      }
    }

    function Br() {
      yr || (yr = !0, Cr.c._instancedMeshFactory = (rr, Lr) => {
        const tr = new Nr(rr, Lr);
        if (Lr.xG) {
          tr.xG = {};
          for (const rr in Lr.xG) tr.xG[rr] = Lr.xG[rr]
        }
        return tr
      }, Cr.c.prototype.vG = function(rr, Lr) {
        if (!this.xG) {
          this.xG = {};
          for (const rr of this.instances) rr.xG = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.zB().getCaps().vertexArrayObject ? {} : void 0
        }), this.xG[rr] = null, this._userInstancedBuffersStorage.strides[rr] = Lr;
        const tr = this._userInstancedBuffersStorage;
        tr.interleavedKinds = [], tr.interleavedOffsets = [], tr.interleavedRowStride = 0;
        for (const pr in tr.strides) tr.interleavedKinds.push(pr), tr.interleavedOffsets.push(tr.interleavedRowStride), tr.interleavedRowStride += tr.strides[pr];
        tr.interleavedData = new Float32Array(32 * tr.interleavedRowStride);
        for (const pr in tr.interleavedBuffers) tr.interleavedBuffers[pr].buffer.dispose();
        tr.interleavedBuffers = {}, tr.vertexBuffers[rr] = null;
        for (const pr of this.instances) pr.xG[rr] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, Cr.c.prototype._processInstancedBuffers = function(rr, Lr) {
        const tr = this._userInstancedBuffersStorage,
          pr = tr.interleavedRowStride;
        if (!pr) return;
        const sr = rr ? rr.length : 0,
          Kr = (sr + 1) * pr;
        let Cr = tr.interleavedData;
        if (Cr.length < Kr) {
          let rr = Cr.length;
          for (; rr < Kr;) rr *= 2;
          Cr = tr.interleavedData = new Float32Array(rr)
        }
        const br = tr.interleavedKinds,
          kr = tr.interleavedOffsets;
        let Rr = 0;
        Lr && (qr(this.xG, br, kr, Cr, Rr), Rr += pr);
        for (let Sr = 0; Sr < sr; Sr++) qr(rr[Sr].xG, br, kr, Cr, Rr), Rr += pr;
        let Nr = "shared",
          yr = tr.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (Nr = this._instanceDataStorage.engine.currentRenderPassId, tr.renderPasses || (tr.renderPasses = {}), tr.renderPasses[Nr] || (tr.renderPasses[Nr] = {}), yr = tr.renderPasses[Nr]);
        const Br = tr.interleavedBuffers[Nr];
        let ar = !Br || Br.data !== Cr;
        for (let Sr = 0; !ar && Sr < br.length; Sr++) ar = !yr[br[Sr]];
        if (!ar) return void Br.buffer.updateDirectly(Cr, 0);
        Br?.buffer.dispose();
        const er = new Sr.e(this.zB(), Cr, !0, pr, !1, !0);
        for (let Sr = 0; Sr < br.length; Sr++) {
          const rr = br[Sr],
            Lr = er.createVertexBuffer(rr, kr[Sr], tr.strides[rr]);
          Lr.hashCode += Lr.byteOffset * 2 ** 24, yr[rr] = Lr
        }
        tr.interleavedBuffers[Nr] = {
          buffer: er,
          data: Cr
        }, this._invalidateInstanceVertexArrayObject()
      }, Cr.c.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const rr in this._userInstancedBuffersStorage.vertexArrayObjects) this.zB().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[rr]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, Cr.c.prototype._disposeInstanceSpecificData = function() {
        for (const Lr in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[Lr].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const Lr in this.xG) this._userInstancedBuffersStorage.vertexBuffers[Lr] && this._userInstancedBuffersStorage.vertexBuffers[Lr].dispose();
        const rr = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (rr) {
          for (const Lr in rr) rr[Lr].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.xG = {}
      }, (0, Rr.h)("BABYLON.InstancedMesh", Nr))
    }
  },
  43186: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Vr,
      e: () => Ur,
      f: () => Ir
    });
    var pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr = tr(39312),
      vr = tr(42866),
      wr = tr(42811),
      xr = tr(41024),
      jr = tr(42800),
      gr = tr(43191),
      cr = tr(42982),
      lr = tr(39282),
      fr = tr(39406),
      ur = tr(42988),
      Hr = tr(42911),
      Er = tr(43195),
      Yr = tr(43197),
      Fr = tr(43219),
      ir = tr(43079),
      nr = tr(43077),
      Dr = tr(43163),
      Tr = tr(43227),
      Jr = tr(43203),
      Wr = tr(42797),
      Pr = tr(41029),
      or = tr(39332),
      Or = tr(42666),
      Ar = tr(42935);
    class dr {
      constructor(rr, Lr) {
        this.distanceOrScreenCoverage = rr, this.mesh = Lr
      }
    }
    class Ir {}
    class Xr {
      constructor() {
        this.batchCache = new hr(this), this.batchCacheReplacementModeInFrozenMode = new hr(this), this.instancesBufferSize = 2048
      }
    }
    class Mr {
      constructor() {
        this.renderPasses = {}
      }
    }
    class hr {
      constructor(rr) {
        this.parent = rr, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class mr {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class Gr {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const Qr = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class Vr extends Fr.b {
      static _GetDefaultSideOrientation(rr) {
        return rr || Vr.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(rr) {
        this._internalMeshDataInfo._useLODScreenCoverage = rr, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(rr) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== rr && (rr && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(Hr.m.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(Hr.m.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = rr, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new Zr.c), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new Zr.c), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new Zr.c), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new Zr.c), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new Zr.c), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(rr) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(rr)
      }
      get lSr() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(rr) {
        this._internalMeshDataInfo._forcedInstanceCount = rr
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(rr) {
        this._internalMeshDataInfo._sideOrientation = rr, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === rr || !this._scene.useRightHandedSystem && 0 === rr
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(rr) {
        this.sideOrientation = rr, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(rr) {
        this._internalMeshDataInfo._overrideRenderingFillMode = rr
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(rr) {
        rr && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (rr.sideOrientation = null), this._setMaterial(rr)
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
      set isUnIndexed(rr) {
        this._unIndexed !== rr && (this._unIndexed = rr, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const rr = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return rr ? rr.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const rr = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return rr ? rr.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(rr) {
        this._instanceDataStorage.manualUpdate = rr
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(rr) {
        this._instanceDataStorage.previousManualUpdate = rr
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(rr) {
        this._instanceDataStorage.forceMatrixUpdates = rr
      }
      _copySource(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sr = this.rM();
        if (rr._geometry && rr._geometry.applyToMesh(this), xr.e.DeepCopy(rr, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "lSr", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "bM", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "DSr", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = rr, sr.useClonedMeshMap && (rr._internalMeshDataInfo.meshMap || (rr._internalMeshDataInfo.meshMap = {}), rr._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = rr._originalBuilderSideOrientation, this._creationDataStorage = rr._creationDataStorage, rr._ranges) {
          const Lr = rr._ranges;
          for (const rr in Lr) Object.prototype.hasOwnProperty.call(Lr, rr) && Lr[rr] && this.createAnimationRange(rr, Lr[rr].from, Lr[rr].to)
        }
        if (rr.metadata && rr.metadata.clone ? this.metadata = rr.metadata.clone() : this.metadata = rr.metadata, this._internalMetadata = rr._internalMetadata, this.meshBlendingTag = rr.meshBlendingTag, jr.e && jr.e.HasTags(rr) && jr.e.AddTagsTo(this, jr.e.GetTags(rr, !0)), this.UH(rr.isEnabled(!1)), this.parent = rr.parent, this.setPivotMatrix(rr.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + rr.id, this.material = rr.material, !Lr) {
          const sr = rr.getDescendants(!0);
          for (let rr = 0; rr < sr.length; rr++) {
            const Kr = sr[rr];
            Kr._isMesh ? (Qr.parent = this, Qr.doNotCloneChildren = Lr, Qr.clonePhysicsImpostor = tr, Qr.cloneThinInstances = pr, Kr.clone(this.name + "." + Kr.name, Qr)) : Kr.clone && Kr.clone(this.name + "." + Kr.name, this)
          }
        }
        if (rr.morphTargetManager && (this.morphTargetManager = rr.morphTargetManager), (0, Or.b)(sr.getPhysicsEngine)) {
          const Lr = sr.getPhysicsEngine();
          if (tr && Lr)
            if (1 === Lr.getPluginVersion()) {
              const tr = Lr.getImpostorForPhysicsObject(rr);
              tr && (this.physicsImpostor = tr.clone(this))
            } else 2 === Lr.getPluginVersion() && rr.physicsBody && rr.physicsBody.clone(this)
        }
        for (let Kr = 0; Kr < sr.mY.length; Kr++) {
          const Lr = sr.mY[Kr];
          Lr.emitter === rr && Lr.clone(Lr.name, this)
        }
        if (this.skeleton = rr.skeleton, pr && (rr._thinInstanceDataStorage.matrixData ? (this.atr("matrix", new Float32Array(rr._thinInstanceDataStorage.matrixData), 16, !rr._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = rr._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = rr._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = rr._thinInstanceDataStorage.matrixBufferSize, rr._userThinInstanceBuffersStorage)) {
          const Lr = rr._userThinInstanceBuffersStorage;
          for (const rr in Lr.data) this.atr(rr, new Float32Array(Lr.data[rr]), Lr.strides[rr], !Lr.vertexBuffers?.[rr]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[rr] = Lr.sizes[rr]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(rr) {
        let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Kr = arguments.length > 4 ? arguments[4] : void 0,
          Cr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(rr, tr), this._internalMeshDataInfo = new Gr, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new mr, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = Vr.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, tr = this.rM(), this._instanceDataStorage = new Mr, this._instanceDataStorage.engine = tr.zB(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new Xr), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (rr, Lr, tr) => {
          rr && tr && (this._uniformBuffer ? this.transferToEffect(Lr) : tr.bindOnlyWorldMatrix(Lr))
        };
        let br = !1;
        if (pr && void 0 === pr._addToSceneRootNodes) {
          const rr = pr;
          Lr = rr.parent ?? null, sr = rr.source ?? null, Kr = rr.doNotCloneChildren ?? !1, Cr = rr.clonePhysicsImpostor ?? !0, br = rr.cloneThinInstances ?? !1
        } else Lr = pr;
        sr && this._copySource(sr, Kr, Cr, br), null !== Lr && (this.parent = Lr), this._instanceDataStorage.hardwareInstancedRendering = this.zB().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = rr => {
          rr.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new Zr.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), sr && sr.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const pr = 0 === this.getTotalVertices() || Lr && Lr.doNotInstantiate && (!0 === Lr.doNotInstantiate || Lr.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), rr || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        pr.parent = rr || this.parent, pr.position = this.position.clone(), pr.JN = this.JN.clone(), this.rotationQuaternion ? pr.rotationQuaternion = this.rotationQuaternion.clone() : pr.rotation = this.rotation.clone(), tr && tr(this, pr);
        for (const sr of this.getChildTransformNodes(!0)) "InstancedMesh" === sr.getClassName() && "Mesh" === pr.getClassName() && sr.fSr === this ? sr.instantiateHierarchy(pr, {
          doNotInstantiate: Lr && Lr.doNotInstantiate || !1,
          newSourcedMesh: pr
        }, tr) : sr.instantiateHierarchy(pr, Lr, tr);
        return pr
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(rr) {
        let Lr = super.toString(rr);
        if (Lr += ", n vertices: " + this.getTotalVertices(), Lr += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let tr = 0; tr < this.animations.length; tr++) Lr += ", animation[0]: " + this.animations[tr].toString(rr);
        if (rr)
          if (this._geometry) {
            const rr = this.zKr(),
              tr = this.getVerticesData(Hr.m.PositionKind);
            tr && rr && (Lr += ", flat shading: " + (tr.length / 3 === rr.length ? "YES" : "NO"))
          } else Lr += ", flat shading: UNKNOWN";
        return Lr
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const rr of this.instances) rr._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const rr = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((Lr, tr) => Lr.distanceOrScreenCoverage < tr.distanceOrScreenCoverage ? rr : Lr.distanceOrScreenCoverage > tr.distanceOrScreenCoverage ? -rr : 0))
      }
      addLODLevel(rr, Lr) {
        if (Lr && Lr._masterMesh) return Pr.b.Warn("You cannot use a mesh as LOD level twice"), this;
        const tr = new dr(rr, Lr);
        return this._internalMeshDataInfo._LODLevels.push(tr), Lr && (Lr._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(rr) {
        const Lr = this._internalMeshDataInfo;
        for (let tr = 0; tr < Lr._LODLevels.length; tr++) {
          const pr = Lr._LODLevels[tr];
          if (pr.distanceOrScreenCoverage === rr) return pr.mesh
        }
        return null
      }
      removeLODLevel(rr) {
        const Lr = this._internalMeshDataInfo;
        for (let tr = 0; tr < Lr._LODLevels.length; tr++) Lr._LODLevels[tr].mesh === rr && (Lr._LODLevels.splice(tr, 1), rr && (rr._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(rr, Lr) {
        const tr = this._internalMeshDataInfo;
        if (!tr._LODLevels || 0 === tr._LODLevels.length) return this;
        const pr = Lr || this.YG().sSr,
          sr = rr.mode === cr.d.ORTHOGRAPHIC_CAMERA ? rr.minZ : pr.centerWorld.subtract(rr.globalPosition).length();
        let Kr = sr,
          Cr = 1;
        if (tr._useLODScreenCoverage) {
          const Lr = rr.screenArea;
          let tr = pr.radiusWorld * rr.minZ / sr;
          tr = tr * tr * Math.PI, Kr = tr / Lr, Cr = -1
        }
        if (Cr * tr._LODLevels[tr._LODLevels.length - 1].distanceOrScreenCoverage > Cr * Kr) return this.onLODLevelSelection && this.onLODLevelSelection(Kr, this, this), this;
        for (let br = 0; br < tr._LODLevels.length; br++) {
          const rr = tr._LODLevels[br];
          if (Cr * rr.distanceOrScreenCoverage < Cr * Kr) {
            if (rr.mesh) {
              if (4 === rr.mesh.delayLoadState) return rr.mesh._checkDelayState(), this;
              if (2 === rr.mesh.delayLoadState) return this;
              rr.mesh._preActivate(), rr.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(Kr, this, rr.mesh), rr.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(Kr, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(rr, Lr, tr, pr) {
        if (!this._geometry) return null;
        let sr = pr ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[rr]?.getFloatData(this.instances.length + 1, tr || Lr && 1 !== this._geometry.meshes.length);
        return sr || (sr = this._geometry.getVerticesData(rr, Lr, tr)), sr
      }
      copyVerticesData(rr, Lr) {
        this._geometry && this._geometry.copyVerticesData(rr, Lr)
      }
      getVertexBuffer(rr, Lr) {
        return this._geometry ? (Lr ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[rr]) ?? this._geometry.getVertexBuffer(rr) : null
      }
      isVerticesDataPresent(rr, Lr) {
        return this._geometry ? !Lr && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[rr] || this._geometry.isVerticesDataPresent(rr) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(rr)
      }
      isVertexBufferUpdatable(rr, Lr) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(rr);
        if (!Lr) {
          const Lr = this._userInstancedBuffersStorage?.vertexBuffers[rr];
          if (Lr) return Lr.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(rr)
      }
      getVerticesDataKinds(rr) {
        if (!this._geometry) {
          const rr = [];
          if (this._delayInfo)
            for (const Lr of this._delayInfo) rr.push(Lr);
          return rr
        }
        const Lr = this._geometry.getVerticesDataKinds();
        if (!rr && this._userInstancedBuffersStorage)
          for (const tr in this._userInstancedBuffersStorage.vertexBuffers) - 1 === Lr.indexOf(tr) && Lr.push(tr);
        return Lr
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      zKr(rr, Lr) {
        return this._geometry ? this._geometry.zKr(rr, Lr) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(rr)) return !1;
        if (!this.hY || 0 === this.hY.length) return !0;
        if (!rr) return !0;
        const tr = this.zB(),
          pr = this.rM(),
          sr = Lr || tr.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const Kr = this.material || pr.defaultMaterial;
        if (Kr)
          if (Kr._storeEffectOnSubMeshes)
            for (const br of this.hY) {
              const rr = br.Ka();
              if (rr)
                if (rr._storeEffectOnSubMeshes) {
                  if (!rr.isReadyForSubMesh(this, br, sr)) return !1
                } else if (!rr.isReady(this, sr)) return !1
            } else if (!Kr.isReady(this, sr)) return !1;
        const Cr = tr.currentRenderPassId;
        for (const br of this.lightSources) {
          const rr = br.getShadowGenerators();
          if (!rr) continue;
          const Lr = rr.values();
          for (let pr = Lr.next(); !0 !== pr.done; pr = Lr.next()) {
            const rr = pr.value;
            if (rr && (!rr.getShadowMap()?.renderList || rr.getShadowMap()?.renderList && -1 !== rr.getShadowMap()?.renderList?.indexOf(this))) {
              const Lr = rr.getShadowMap().renderPassIds ?? [tr.currentRenderPassId];
              for (let pr = 0; pr < Lr.length; ++pr) {
                tr.currentRenderPassId = Lr[pr];
                for (const Lr of this.hY)
                  if (!rr.isReady(Lr, sr, Lr.Ka()?.needAlphaBlendingForMesh(this) ?? !1)) return tr.currentRenderPassId = Cr, !1
              }
              tr.currentRenderPassId = Cr
            }
          }
        }
        for (const br of this._internalMeshDataInfo._LODLevels)
          if (br.mesh && !br.mesh.isReady(sr)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      Ca() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(rr) {
        this._instanceDataStorage.overridenInstanceCount = rr
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const rr = this._instanceDataStorage.engine.currentRenderPassId;
        let Lr = this._instanceDataStorage.renderPasses[rr];
        return Lr || (Lr = new Xr, this._instanceDataStorage.renderPasses[rr] = Lr), Lr
      }
      _preActivate() {
        const rr = this._internalMeshDataInfo,
          Lr = this.rM().getRenderId();
        return rr._preActivateId === Lr || (rr._preActivateId = Lr, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(rr) {
        const Lr = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Lr.visibleInstances && (Lr.visibleInstances.intermediateDefaultRenderId = rr), this
      }
      _registerInstanceForRenderId(rr, Lr) {
        const tr = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return tr.visibleInstances || (tr.visibleInstances = {
          defaultRenderId: Lr,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), tr.visibleInstances[Lr] || (void 0 === tr.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete tr.visibleInstances[tr.previousRenderId], tr.previousRenderId = Lr, tr.visibleInstances[Lr] = new Array), tr.visibleInstances[Lr].push(rr), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.sa || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let rr, Lr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          tr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.YG().isLocked) return this;
        rr = "object" === typeof Lr ? Lr : {
          applySkeleton: Lr,
          applyMorph: tr
        };
        const pr = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(rr, null, Hr.m.PositionKind), pr), this
      }
      _createGlobalSubMesh(rr) {
        const Lr = this.getTotalVertices();
        if (!Lr || !this.zKr()) return null;
        if (this.hY && this.hY.length > 0) {
          const tr = this.zKr();
          if (!tr) return null;
          const pr = tr.length;
          let sr = !1;
          if (rr) sr = !0;
          else
            for (const rr of this.hY) {
              if (rr.indexStart + rr.indexCount > pr) {
                sr = !0;
                break
              }
              if (rr.verticesStart + rr.verticesCount > Lr) {
                sr = !0;
                break
              }
            }
          if (!sr) return this.hY[0]
        }
        return this.releaseSubMeshes(), new ir.e(0, 0, Lr, 0, this.getTotalIndices() || (this.isUnIndexed ? Lr : 0), this)
      }
      subdivide(rr) {
        if (rr < 1) return;
        const Lr = this.getTotalIndices();
        let tr = Lr / rr | 0,
          pr = 0;
        for (; tr % 3 !== 0;) tr++;
        this.releaseSubMeshes();
        for (let sr = 0; sr < rr && !(pr >= Lr); sr++) ir.e.CreateFromIndices(0, pr, pr + tr >= Lr ? Lr - pr : tr, this, void 0, !1), pr += tr;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(rr, Lr, tr, pr);
        else {
          const pr = new Er.b;
          pr.set(Lr, rr);
          const sr = this.rM();
          new Yr.b(Yr.b.RandomId(), sr, pr, tr, this)
        }
        return this
      }
      removeVerticesData(rr) {
        this._geometry && this._geometry.removeVerticesData(rr)
      }
      markVerticesDataAsUpdatable(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const tr = this.getVertexBuffer(rr);
        tr && tr.isUpdatable() !== Lr && this.setVerticesData(rr, this.getVerticesData(rr), Lr)
      }
      setVerticesBuffer(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = Yr.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(rr, tr, Lr), this
      }
      updateVerticesData(rr, Lr, tr, pr) {
        return this._geometry ? (pr ? (this.makeGeometryUnique(), this.updateVerticesData(rr, Lr, tr, !1)) : this._geometry.updateVerticesData(rr, Lr, tr), this) : this
      }
      updateMeshPositions(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const tr = this.getVerticesData(Hr.m.PositionKind);
        if (!tr) return this;
        if (rr(tr), this.updateVerticesData(Hr.m.PositionKind, tr, !1, !1), Lr) {
          const rr = this.zKr(),
            Lr = this.getVerticesData(Hr.m.NormalKind);
          if (!Lr) return this;
          Er.b.ComputeNormals(tr, rr, Lr), this.updateVerticesData(Hr.m.NormalKind, Lr, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const rr = this._geometry,
          Lr = this._geometry.copy(Yr.b.RandomId());
        return rr.releaseForMesh(this, !0), Lr.applyToMesh(this), this
      }
      setIndexBuffer(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sr = this._geometry;
        sr || (sr = new Yr.b(Yr.b.RandomId(), this.rM(), void 0, void 0, this)), sr.setIndexBuffer(rr, Lr, tr, pr)
      }
      setIndices(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(rr, Lr, tr, pr);
        else {
          const pr = new Er.b;
          pr.indices = rr;
          const sr = this.rM();
          new Yr.b(Yr.b.RandomId(), sr, pr, tr, this, Lr)
        }
        return this
      }
      updateIndices(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(rr, Lr, tr), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(rr, Lr, tr) {
        let pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const sr = this.rM().zB();
        let Kr;
        if (this._unIndexed)
          if (this._getRenderingFillMode(tr) === nr.c.WireFrameFillMode) Kr = rr._getLinesIndexBuffer(this.zKr(), sr);
          else Kr = null;
        else switch (this._getRenderingFillMode(tr)) {
          case nr.c.PointFillMode:
            Kr = null;
            break;
          case nr.c.WireFrameFillMode:
            Kr = rr._getLinesIndexBuffer(this.zKr(), sr);
            break;
          default:
          case nr.c.TriangleFillMode:
            Kr = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(Lr, Kr, pr)
      }
      _bindDirect(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(rr), tr && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const rr = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const Lr in rr) this._userInstancedBuffersStorage.vertexBuffers[Lr] = rr[Lr]
          }
          this._geometry._bind(rr, Lr, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(rr, Lr);
        return this
      }
      _draw(rr, Lr, tr) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const pr = this.rM().zB(),
          sr = pr._currentMaterialContext,
          Kr = sr && sr.useVertexPulling;
        return this._unIndexed && Lr !== nr.c.WireFrameFillMode || Lr == nr.c.PointFillMode ? pr.drawArraysType(Lr, rr.verticesStart, rr.verticesCount, this.forcedInstanceCount || tr) : Lr == nr.c.WireFrameFillMode ? pr.drawElementsType(Lr, 0, rr._linesIndexCount, this.forcedInstanceCount || tr) : Kr ? pr.drawArraysType(Lr, rr.indexStart, rr.indexCount, this.forcedInstanceCount || tr) : pr.drawElementsType(Lr, rr.indexStart, rr.indexCount, this.forcedInstanceCount || tr), this
      }
      registerBeforeRender(rr) {
        return this.onBeforeRenderObservable.add(rr), this
      }
      unregisterBeforeRender(rr) {
        return this.onBeforeRenderObservable.removeCallback(rr), this
      }
      registerAfterRender(rr) {
        return this.onAfterRenderObservable.add(rr), this
      }
      unregisterAfterRender(rr) {
        return this.onAfterRenderObservable.removeCallback(rr), this
      }
      _getInstancesRenderList(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (Lr) return tr.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[rr] = !1, tr.batchCacheReplacementModeInFrozenMode.renderSelf[rr] = !0, tr.batchCacheReplacementModeInFrozenMode;
          if (tr.previousBatch) return tr.previousBatch
        }
        const pr = this.rM(),
          sr = pr._isInIntermediateRendering(),
          Kr = sr ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          Cr = tr.batchCache;
        if (Cr.mustReturn = !1, Cr.renderSelf[rr] = Lr || !Kr && this.isEnabled() && this.isVisible, Cr.visibleInstances[rr] = null, tr.visibleInstances && !Lr) {
          const Lr = tr.visibleInstances,
            Kr = pr.getRenderId(),
            br = sr ? Lr.intermediateDefaultRenderId : Lr.defaultRenderId;
          Cr.visibleInstances[rr] = Lr[Kr], !Cr.visibleInstances[rr] && br && (Cr.visibleInstances[rr] = Lr[br])
        }
        return Cr.hardwareInstancedRendering[rr] = !Lr && this._instanceDataStorage.hardwareInstancedRendering && null !== Cr.visibleInstances[rr] && void 0 !== Cr.visibleInstances[rr], tr.previousBatch = Cr, Cr
      }
      _updateInstancedBuffers(rr, Lr, tr, pr, sr, Kr) {
        const Cr = Lr.visibleInstances[rr._id],
          br = Cr ? Cr.length : 0,
          kr = Lr.parent,
          Sr = this._instanceDataStorage;
        let Rr = kr.instancesBuffer,
          Nr = kr.instancesPreviousBuffer,
          yr = 0,
          qr = 0;
        const Br = Lr.renderSelf[rr._id],
          ar = this._scene.floatingOriginOffset,
          er = !Rr || tr !== kr.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !kr.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || Sr.isFrozen && !er) qr = (Br ? 1 : 0) + br;
        else {
          const Lr = this.getWorldMatrix();
          if (Br) {
            this._scene.needsPreviousWorldMatrices && (Sr.masterMeshPreviousWorldMatrix ? (Sr.masterMeshPreviousWorldMatrix.copyToArray(kr.instancesPreviousData, yr), Sr.masterMeshPreviousWorldMatrix.gJ(Lr)) : (Sr.masterMeshPreviousWorldMatrix = Lr.clone(), Sr.masterMeshPreviousWorldMatrix.copyToArray(kr.instancesPreviousData, yr))), Lr.copyToArray(kr.instancesData, yr);
            const rr = Lr.VKr();
            kr.instancesData[yr + 12] = rr[12] - ar.x, kr.instancesData[yr + 13] = rr[13] - ar.y, kr.instancesData[yr + 14] = rr[14] - ar.z, yr += 16, qr++
          }
          if (Cr) {
            if (Vr.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && rr.Ka()?.needAlphaBlendingForMesh(rr.getRenderingMesh())) {
              const rr = this._scene.activeCamera.globalPosition;
              for (let Lr = 0; Lr < Cr.length; Lr++) {
                const tr = Cr[Lr];
                tr._distanceToCamera = lr.r.Distance(tr.YG().sSr.centerWorld, rr)
              }
              Cr.sort(((rr, Lr) => rr._distanceToCamera > Lr._distanceToCamera ? -1 : rr._distanceToCamera < Lr._distanceToCamera ? 1 : 0))
            }
            for (let rr = 0; rr < Cr.length; rr++) {
              const Lr = Cr[rr],
                tr = Lr.getWorldMatrix();
              tr.copyToArray(kr.instancesData, yr), this._scene.needsPreviousWorldMatrices && (Lr._previousWorldMatrix ? (Lr._previousWorldMatrix.copyToArray(kr.instancesPreviousData, yr), Lr._previousWorldMatrix.gJ(tr)) : (Lr._previousWorldMatrix = tr.clone(), Lr._previousWorldMatrix.copyToArray(kr.instancesPreviousData, yr)));
              const pr = tr.VKr();
              kr.instancesData[yr + 12] = pr[12] - ar.x, kr.instancesData[yr + 13] = pr[13] - ar.y, kr.instancesData[yr + 14] = pr[14] - ar.z, yr += 16, qr++
            }
          }
        }
        if (er) {
          let rr;
          if (Rr && Rr.dispose(), Nr && Nr.dispose(), Rr = new Hr.e(pr, kr.instancesData, !0, 16, !1, !0), kr.instancesBuffer = Rr, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.zB().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) rr = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const Lr = this._instanceDataStorage.engine.currentRenderPassId;
            rr = this._userInstancedBuffersStorage.renderPasses[Lr], rr || (this._userInstancedBuffersStorage.renderPasses[Lr] = rr = {})
          }
          rr.world0 = Rr.createVertexBuffer("world0", 0, 4), rr.world1 = Rr.createVertexBuffer("world1", 4, 4), rr.world2 = Rr.createVertexBuffer("world2", 8, 4), rr.world3 = Rr.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Nr = new Hr.e(pr, kr.instancesPreviousData, !0, 16, !1, !0), kr.instancesPreviousBuffer = Nr, rr.previousWorld0 = Nr.createVertexBuffer("previousWorld0", 0, 4), rr.previousWorld1 = Nr.createVertexBuffer("previousWorld1", 4, 4), rr.previousWorld2 = Nr.createVertexBuffer("previousWorld2", 8, 4), rr.previousWorld3 = Nr.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (Rr.updateDirectly(kr.instancesData, 0, qr), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || Nr.updateDirectly(kr.instancesPreviousData, 0, qr));
        this._processInstancedBuffers(Cr, Br), Kr && void 0 !== sr && (this.rM()._activeIndices.addCount(rr.indexCount * qr, !1), pr._currentDrawContext && (pr._currentDrawContext.useInstancing = !0), this._bind(rr, Kr, sr), this._draw(rr, sr, qr)), !this._scene.needsPreviousWorldMatrices || er || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || Nr.updateDirectly(kr.instancesData, 0, qr)
      }
      _renderWithInstances(rr, Lr, tr, pr, sr) {
        const Kr = tr.visibleInstances[rr._id],
          Cr = Kr ? Kr.length : 0,
          br = tr.parent,
          kr = br.instancesBufferSize,
          Sr = 16 * (Cr + 1) * 4;
        for (; br.instancesBufferSize < Sr;) br.instancesBufferSize *= 2;
        return br.instancesData && kr == br.instancesBufferSize || (br.instancesData = new Float32Array(br.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !br.instancesPreviousData || kr != br.instancesBufferSize) && (br.instancesPreviousData = new Float32Array(br.instancesBufferSize / 4)), this._updateInstancedBuffers(rr, tr, kr, sr, Lr, pr), sr.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(rr, Lr, tr, pr) {
        const sr = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.rM()._activeIndices.addCount(rr.indexCount * sr, !1), pr._currentDrawContext && (pr._currentDrawContext.useInstancing = !0), this._bind(rr, tr, Lr), this._draw(rr, Lr, sr), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, sr) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), pr.unbindInstanceAttributes()
      }
      _processInstancedBuffers(rr, Lr) {}
      _processRendering(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        const kr = this.rM(),
          Sr = kr.zB();
        if (pr = this._getRenderingFillMode(pr), Kr && Lr.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(Lr, pr, tr, Sr), this;
        if (Kr) this._renderWithInstances(Lr, pr, sr, tr, Sr);
        else {
          Sr._currentDrawContext && (Sr._currentDrawContext.useInstancing = !1);
          let tr = 0;
          sr.renderSelf[Lr._id] && (Cr && Cr(!1, rr.getWorldMatrix(), br), tr++, this._draw(Lr, pr, this._instanceDataStorage.overridenInstanceCount));
          const Kr = sr.visibleInstances[Lr._id];
          if (Kr) {
            const rr = Kr.length;
            tr += rr;
            for (let tr = 0; tr < rr; tr++) {
              const rr = Kr[tr].getWorldMatrix();
              Cr && Cr(!0, rr, br), this._draw(Lr, pr)
            }
          }
          kr._activeIndices.addCount(Lr.indexCount * tr, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        rr?.instancesBuffer && (Lr && rr.instancesBuffer.dispose(), rr.instancesBuffer = null), rr?.instancesPreviousBuffer && (Lr && rr.instancesPreviousBuffer.dispose(), rr.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Lr in this._instanceDataStorage.renderPasses) {
          const tr = this._instanceDataStorage.renderPasses[Lr];
          this._disposeInstanceDataStorageRenderPass(tr, rr)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, rr), this._userInstancedBuffersStorage) {
          for (const Lr in this._userInstancedBuffersStorage.vertexBuffers) {
            const tr = this._userInstancedBuffersStorage.vertexBuffers[Lr];
            tr && (rr && tr.dispose(), this._userInstancedBuffersStorage.vertexBuffers[Lr] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(rr)
      }
      _releaseRenderPassId(rr) {
        const Lr = this._instanceDataStorage.renderPasses[rr];
        if (Lr && (this._disposeInstanceDataStorageRenderPass(Lr, !0), delete this._instanceDataStorage.renderPasses[rr]), this._userInstancedBuffersStorage?.renderPasses) {
          const Lr = this._userInstancedBuffersStorage.renderPasses[rr];
          if (Lr)
            for (const rr in Lr) Lr[rr]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[rr]
        }
        const tr = this._userInstancedBuffersStorage?.interleavedBuffers;
        tr?.[rr] && (tr[rr].buffer.dispose(), delete tr[rr])
      }
      _freeze() {
        if (this.hY) {
          for (let rr = 0; rr < this.hY.length; rr++) this._getInstancesRenderList(rr);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const rr in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[rr].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(rr, Lr, tr, pr) {
        let sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Kr = this._scene.zB(),
          Cr = Kr.currentRenderPassId;
        if (void 0 !== rr && (Kr.currentRenderPassId = rr), pr)(!sr || sr && pr.isInFrustum(this._scene._frustumPlanes)) && this.render(pr, !!Lr, tr);
        else
          for (let br = 0; br < this.hY.length; br++) {
            const rr = this.hY[br];
            (!sr || sr && rr.isInFrustum(this._scene._frustumPlanes)) && this.render(rr, !!Lr, tr)
          }
        return void 0 !== rr && (Kr.currentRenderPassId = Cr), this
      }
      directRender() {
        if (!this.hY) return this;
        for (const rr of this.hY) this.render(rr, !1);
        return this
      }
      render(rr, Lr, tr) {
        const pr = this.rM(),
          sr = pr.zB();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const Kr = pr.activeCameras?.length ?? 0,
          Cr = Kr > 1 && pr.activeCamera === pr.activeCameras[0] || Kr <= 1,
          br = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== sr.currentRenderPassId;
        if (Cr && this._checkOcclusionQuery(br) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const kr = this._getInstancesRenderList(rr._id, !!tr);
        if (kr.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let Sr = 0,
          Rr = null;
        this.ignoreCameraMaxZ && pr.activeCamera && !pr._isInIntermediateRendering() && (Sr = pr.activeCamera.maxZ, Rr = pr.activeCamera, pr.activeCamera.maxZ = 0, pr.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const Nr = rr.getRenderingMesh(),
          yr = kr.hardwareInstancedRendering[rr._id] || Nr.hasThinInstances || !!this._userInstancedBuffersStorage && !rr.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          qr = this._instanceDataStorage,
          Br = rr.Ka();
        if (!Br) return Rr && (Rr.maxZ = Sr, pr.updateTransformMatrix(!0)), this;
        if (qr.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === Br) {
          if (Br._storeEffectOnSubMeshes && !rr._drawWrapper?._wasPreviouslyReady || !Br._storeEffectOnSubMeshes && !Br._getDrawWrapper()._wasPreviouslyReady) return Rr && (Rr.maxZ = Sr, pr.updateTransformMatrix(!0)), this
        } else {
          if (Br._storeEffectOnSubMeshes) {
            if (!Br.isReadyForSubMesh(this, rr, yr)) return Rr && (Rr.maxZ = Sr, pr.updateTransformMatrix(!0)), this
          } else if (!Br.isReady(this, yr)) return Rr && (Rr.maxZ = Sr, pr.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = Br
        }
        if (Lr) {
          const rr = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === rr.alphaModes.length) sr.setAlphaMode(rr.alphaMode);
          else
            for (let Lr = 0; Lr < rr.alphaModes.length; Lr++) {
              const tr = rr.alphaModes[Lr];
              sr.setAlphaMode(void 0 !== tr ? tr : 2, !1, Lr)
            }
        }
        let ar;
        ar = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? rr._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const er = ar?.effect ?? null;
        for (let cr = 0, lr = pr._beforeRenderingMeshStage; cr < lr.length; cr++) {
          lr[cr].action(this, rr, kr, er)
        }
        if (!ar || !er) return Rr && (Rr.maxZ = Sr, pr.updateTransformMatrix(!0)), this;
        const Zr = tr || this;
        let vr;
        if (!qr.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const rr = Zr._getWorldMatrixDeterminant();
          vr = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), rr < 0 && (vr = vr === nr.c.ClockWiseSideOrientation ? nr.c.CounterClockWiseSideOrientation : nr.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = vr
        }
        const wr = this._internalMeshDataInfo._effectiveMaterial._preBind(ar, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && sr.setDepthWrite(!0);
        const xr = this._internalMeshDataInfo._effectiveMaterial,
          jr = xr.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), yr || this._bind(rr, er, jr, !1);
        const gr = Zr.getWorldMatrix();
        xr._storeEffectOnSubMeshes ? xr.bindForSubMesh(gr, this, rr) : xr.bind(gr, this);
        try {
          Dr.c._BindAttachmentsForEffect(sr, er) && (!xr.backFaceCulling && xr.separateCullingPass && (sr.setState(!0, xr.zOffset, !1, !wr, xr.cullBackFaces, xr.stencil, xr.zOffsetUnits), this._processRendering(this, rr, er, jr, kr, yr, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), sr.setState(!0, xr.zOffset, !1, wr, xr.cullBackFaces, xr.stencil, xr.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(rr)), this._processRendering(this, rr, er, jr, kr, yr, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          Dr.c._RestoreAttachments(sr)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let cr = 0, lr = pr._afterRenderingMeshStage; cr < lr.length; cr++) {
          lr[cr].action(this, rr, kr, er)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), Rr && (Rr.maxZ = Sr, pr.updateTransformMatrix(!0)), 2 !== pr.performancePriority || qr.isFrozen || this._freeze(), this
      }
      _renderRunFollower(rr, Lr) {
        const tr = this._scene,
          pr = tr._engine;
        if (pr.isWebGPU || rr._mesh !== this || 0 !== this.instances.length || this.render !== Vr.prototype.render) return !1;
        const sr = rr.Ka();
        if (!sr || sr !== tr._cachedMaterial || void 0 === sr._canBindRunFollower) return !1;
        const Kr = rr._drawWrapper,
          Cr = Kr?.effect;
        if (!Cr || Cr !== tr._cachedEffect || this.visibility !== tr._cachedVisibility || Kr._forceRebindOnNextCall) return !1;
        const br = this.hasThinInstances;
        if (!br && this._userInstancedBuffersStorage) return !1;
        if (!Kr._wasPreviouslyReady || Kr._wasPreviouslyUsingInstances !== br) return !1;
        const kr = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || tr._isInIntermediateRendering() || 0 !== tr._beforeRenderingMeshStage.length || 0 !== tr._afterRenderingMeshStage.length || kr._onBeforeRenderObservable?.hasObservers() || kr._onBeforeBindObservable?.hasObservers() || kr._onAfterRenderObservable?.hasObservers()) return !1;
        const Sr = this.occlusionType;
        if (void 0 !== Sr && Sr !== Fr.b.OCCLUSION_TYPE_NONE || !sr._canBindRunFollower(tr, pr, this, rr, Cr)) return !1;
        const Rr = this._internalAbstractMeshDataInfo,
          Nr = Rr._isActiveIntermediate;
        Nr ? Rr._isActiveIntermediate = !1 : Rr._isActive = !1;
        const yr = tr.activeCameras?.length ?? 0;
        (yr > 1 && tr.activeCamera === tr.activeCameras[0] || yr <= 1) && this._checkOcclusionQuery(!1);
        const qr = this._getInstancesRenderList(rr._id);
        if (qr.mustReturn) return !0;
        if (!br && !qr.renderSelf[rr._id]) return Nr ? Rr._isActiveIntermediate = !0 : Rr._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (kr._effectiveMaterial = sr, Lr)
          if (1 === sr.alphaModes.length) pr.setAlphaMode(sr.alphaMode);
          else
            for (let ar = 0; ar < sr.alphaModes.length; ar++) {
              const rr = sr.alphaModes[ar];
              pr.setAlphaMode(void 0 !== rr ? rr : 2, !1, ar)
            }
        if (sr.backFaceCulling || null !== sr.sideOrientation || sr._twoSidedLighting) {
          const rr = this._getWorldMatrixDeterminant();
          let Lr = sr._getEffectiveOrientation(this);
          rr < 0 && (Lr = Lr === nr.c.ClockWiseSideOrientation ? nr.c.CounterClockWiseSideOrientation : nr.c.ClockWiseSideOrientation), kr._effectiveSideOrientation = Lr
        }
        sr._preBind(Kr, kr._effectiveSideOrientation), sr.forceDepthWrite && pr.setDepthWrite(!0);
        const Br = sr.fillMode;
        return br || this._bind(rr, Cr, Br, !1), sr._bindRunFollower(this.getWorldMatrix(), this, rr, Cr), this._processRendering(this, rr, Cr, Br, qr, br, this._onBeforeDraw, sr), sr.unbind(), 2 === tr.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(Hr.m.MatricesWeightsKind) && (this.isVerticesDataPresent(Hr.m.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const rr = this.getVerticesData(Hr.m.MatricesWeightsKind),
          Lr = rr.length;
        for (let tr = 0; tr < Lr; tr += 4) {
          const Lr = rr[tr] + rr[tr + 1] + rr[tr + 2] + rr[tr + 3];
          if (0 === Lr) rr[tr] = 1;
          else {
            const pr = 1 / Lr;
            rr[tr] *= pr, rr[tr + 1] *= pr, rr[tr + 2] *= pr, rr[tr + 3] *= pr
          }
        }
        this.setVerticesData(Hr.m.MatricesWeightsKind, rr)
      }
      _normalizeSkinWeightsAndExtra() {
        const rr = this.getVerticesData(Hr.m.MatricesWeightsExtraKind),
          Lr = this.getVerticesData(Hr.m.MatricesWeightsKind),
          tr = Lr.length;
        for (let pr = 0; pr < tr; pr += 4) {
          let tr = Lr[pr] + Lr[pr + 1] + Lr[pr + 2] + Lr[pr + 3];
          if (tr += rr[pr] + rr[pr + 1] + rr[pr + 2] + rr[pr + 3], 0 === tr) Lr[pr] = 1;
          else {
            const sr = 1 / tr;
            Lr[pr] *= sr, Lr[pr + 1] *= sr, Lr[pr + 2] *= sr, Lr[pr + 3] *= sr, rr[pr] *= sr, rr[pr + 1] *= sr, rr[pr + 2] *= sr, rr[pr + 3] *= sr
          }
        }
        this.setVerticesData(Hr.m.MatricesWeightsKind, Lr), this.setVerticesData(Hr.m.MatricesWeightsKind, rr)
      }
      validateSkinning() {
        const rr = this.getVerticesData(Hr.m.MatricesWeightsExtraKind),
          Lr = this.getVerticesData(Hr.m.MatricesWeightsKind);
        if (null === Lr || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          jN: "not skinned"
        };
        const tr = Lr.length;
        let pr = 0,
          sr = 0,
          Kr = 0,
          Cr = 0;
        const br = null === rr ? 4 : 8,
          kr = [];
        for (let qr = 0; qr <= br; qr++) kr[qr] = 0;
        for (let qr = 0; qr < tr; qr += 4) {
          let tr = Lr[qr],
            Sr = tr,
            Rr = 0 === Sr ? 0 : 1;
          for (let sr = 1; sr < br; sr++) {
            const Kr = sr < 4 ? Lr[qr + sr] : rr[qr + sr - 4];
            Kr > tr && pr++, 0 !== Kr && Rr++, Sr += Kr, tr = Kr
          }
          if (kr[Rr]++, Rr > Kr && (Kr = Rr), 0 === Sr) sr++;
          else {
            const tr = 1 / Sr;
            let pr = 0;
            for (let sr = 0; sr < br; sr++) pr += sr < 4 ? Math.abs(Lr[qr + sr] - Lr[qr + sr] * tr) : Math.abs(rr[qr + sr - 4] - rr[qr + sr - 4] * tr);
            pr > .001 && Cr++
          }
        }
        const Sr = this.skeleton.bones.length,
          Rr = this.getVerticesData(Hr.m.MatricesIndicesKind),
          Nr = this.getVerticesData(Hr.m.MatricesIndicesExtraKind);
        let yr = 0;
        for (let qr = 0; qr < tr; qr += 4)
          for (let rr = 0; rr < br; rr++) {
            const Lr = rr < 4 ? Rr[qr + rr] : Nr[qr + rr - 4];
            (Lr >= Sr || Lr < 0) && yr++
          }
        return {
          skinned: !0,
          valid: 0 === sr && 0 === Cr && 0 === yr,
          jN: "Number of Weights = " + tr / 4 + "\nMaximum influences = " + Kr + "\nMissing Weights = " + sr + "\nNot Sorted = " + pr + "\nNot Normalized = " + Cr + "\nWeightCounts = [" + kr + "]\nNumber of bones = " + Sr + "\nBad Bone Indices = " + yr
        }
      }
      _checkDelayState() {
        const rr = this.rM();
        return this._geometry ? this._geometry.load(rr) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(rr)), this
      }
      _queueLoad(rr) {
        rr.addPendingData(this);
        const Lr = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const tr = await rr._loadDelayedFileAsync(this.delayLoadingFile, Lr, !0);
            tr instanceof ArrayBuffer ? this._delayLoadingFunction(tr, this) : this._delayLoadingFunction(JSON.parse(tr), this);
            for (const rr of this.instances) rr.refreshBoundingInfo(), rr._syncSubMeshes();
            this.delayLoadState = 1, rr.removePendingData(this)
          } catch (tr) {
            rr.removePendingData(this), rr.fn || Pr.b.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${tr}`)
          }
        })(), this
      }
      isInFrustum(rr) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(rr) && (this._checkDelayState(), !0))
      }
      setMaterialById(rr) {
        const Lr = this.rM().materials;
        let tr;
        for (tr = Lr.length - 1; tr > -1; tr--)
          if (Lr[tr].id === rr) return this.material = Lr[tr], this;
        const pr = this.rM().multiMaterials;
        for (tr = pr.length - 1; tr > -1; tr--)
          if (pr[tr].id === rr) return this.material = pr[tr], this;
        return this
      }
      getAnimatables() {
        const rr = [];
        return this.material && rr.push(this.material), this.skeleton && rr.push(this.skeleton), rr
      }
      bakeTransformIntoVertices(rr) {
        if (!this.isVerticesDataPresent(Hr.m.PositionKind)) return this;
        const Lr = this.hY.splice(0);
        this._resetPointsArrayCache();
        let tr = this.getVerticesData(Hr.m.PositionKind);
        const pr = lr.r.Zero();
        let sr;
        for (sr = 0; sr < tr.length; sr += 3) lr.r.TransformCoordinatesFromFloatsToRef(tr[sr], tr[sr + 1], tr[sr + 2], rr, pr).toArray(tr, sr);
        if (this.setVerticesData(Hr.m.PositionKind, tr, this.getVertexBuffer(Hr.m.PositionKind).isUpdatable()), this.isVerticesDataPresent(Hr.m.NormalKind)) {
          for (tr = this.getVerticesData(Hr.m.NormalKind), sr = 0; sr < tr.length; sr += 3) lr.r.TransformNormalFromFloatsToRef(tr[sr], tr[sr + 1], tr[sr + 2], rr, pr).normalize().toArray(tr, sr);
          this.setVerticesData(Hr.m.NormalKind, tr, this.getVertexBuffer(Hr.m.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(Hr.m.TangentKind)) {
          for (tr = this.getVerticesData(Hr.m.TangentKind), sr = 0; sr < tr.length; sr += 4) lr.r.TransformNormalFromFloatsToRef(tr[sr], tr[sr + 1], tr[sr + 2], rr, pr).normalize().toArray(tr, sr);
          this.setVerticesData(Hr.m.TangentKind, tr, this.getVertexBuffer(Hr.m.TangentKind).isUpdatable())
        }
        return rr.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.hY = Lr, this
      }
      bakeCurrentTransformIntoVertices() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(rr), this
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
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (Lr && void 0 === Lr._addToSceneRootNodes) {
          const tr = Lr;
          return Qr.source = this, Qr.doNotCloneChildren = tr.doNotCloneChildren, Qr.clonePhysicsImpostor = tr.clonePhysicsImpostor, Qr.cloneThinInstances = tr.cloneThinInstances, new Vr(rr, this.rM(), Qr)
        }
        return new Vr(rr, this.rM(), Lr, this, tr, pr)
      }
      dispose(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const tr = this._internalMeshDataInfo;
        if (tr._onBeforeDrawObservable && tr._onBeforeDrawObservable.clear(), tr._onBeforeBindObservable && tr._onBeforeBindObservable.clear(), tr._onBeforeRenderObservable && tr._onBeforeRenderObservable.clear(), tr._onAfterRenderObservable && tr._onAfterRenderObservable.clear(), tr._onBetweenPassObservable && tr._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (tr.meshMap)
            for (const rr in tr.meshMap) {
              const Lr = tr.meshMap[rr];
              Lr && (Lr._internalMeshDataInfo._source = null, tr.meshMap[rr] = void 0)
            }
          tr._source && tr._source._internalMeshDataInfo.meshMap && (tr._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const rr = this.rM().meshes;
          for (const Lr of rr) {
            const rr = Lr;
            rr._internalMeshDataInfo && rr._internalMeshDataInfo._source && rr._internalMeshDataInfo._source === this && (rr._internalMeshDataInfo._source = null)
          }
        }
        tr._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(rr, Lr)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(rr, Lr, tr, pr, sr, Kr) {
        let Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          br = arguments.length > 7 ? arguments[7] : void 0;
        const kr = this.rM();
        return (0, wr.u)(rr, (rr => {
          const br = rr.width,
            kr = rr.height,
            Sr = this.zB().createCanvas(br, kr).getContext("2d");
          Sr.drawImage(rr, 0, 0);
          const Rr = Sr.getImageData(0, 0, br, kr).data;
          this.applyDisplacementMapFromBuffer(Rr, br, kr, Lr, tr, sr, Kr, Cr), pr && pr(this)
        }), br || (() => {}), kr.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(rr, Lr, tr, pr, sr, Kr, Cr) {
        let br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(Hr.m.PositionKind) || !this.isVerticesDataPresent(Hr.m.NormalKind) || !this.isVerticesDataPresent(Hr.m.UVKind)) return Pr.b.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const kr = this.getVerticesData(Hr.m.PositionKind, !0, !0),
          Sr = this.getVerticesData(Hr.m.NormalKind),
          Rr = this.getVerticesData(Hr.m.UVKind);
        let Nr = lr.r.Zero();
        const yr = lr.r.Zero(),
          qr = lr.n.Zero();
        Kr = Kr || lr.n.Zero(), Cr = Cr || new lr.n(1, 1);
        for (let Br = 0; Br < kr.length; Br += 3) {
          lr.r.FromArrayToRef(kr, Br, Nr), lr.r.FromArrayToRef(Sr, Br, yr), lr.n.FromArrayToRef(Rr, Br / 3 * 2, qr);
          const br = 4 * ((Math.abs(qr.x * Cr.x + Kr.x % 1) * (Lr - 1) % Lr | 0) + (Math.abs(qr.y * Cr.y + Kr.y % 1) * (tr - 1) % tr | 0) * Lr),
            ar = .3 * (rr[br] / 255) + .59 * (rr[br + 1] / 255) + .11 * (rr[br + 2] / 255);
          yr.normalize(), yr.scaleInPlace(pr + (sr - pr) * ar), Nr = Nr.add(yr), Nr.toArray(kr, Br)
        }
        return Er.b.ComputeNormals(kr, this.zKr(), Sr), br ? (this.setVerticesData(Hr.m.PositionKind, kr), this.setVerticesData(Hr.m.NormalKind, Sr), this.setVerticesData(Hr.m.UVKind, Rr)) : (this.updateVerticesData(Hr.m.PositionKind, kr), this.updateVerticesData(Hr.m.NormalKind, Sr)), this
      }
      _getFlattenedNormals(rr, Lr) {
        const tr = new Float32Array(3 * rr.length);
        let pr = 0;
        const sr = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let Kr = 0; Kr < rr.length; Kr += 3) {
          const Cr = lr.r.FromArray(Lr, 3 * rr[Kr]),
            br = lr.r.FromArray(Lr, 3 * rr[Kr + 1]),
            kr = lr.r.FromArray(Lr, 3 * rr[Kr + 2]),
            Sr = Cr.subtract(br),
            Rr = kr.subtract(br),
            Nr = lr.r.Normalize(lr.r.Cross(Sr, Rr));
          sr && Nr.scaleInPlace(-1);
          for (let rr = 0; rr < 3; rr++) tr[pr++] = Nr.x, tr[pr++] = Nr.y, tr[pr++] = Nr.z
        }
        return tr
      }
      _convertToUnIndexedMesh() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = this.getVerticesDataKinds().filter((rr => !this.getVertexBuffer(rr)?.getIsInstanced())),
          tr = this.zKr(!1, !0),
          pr = {},
          sr = (rr, Lr) => {
            const pr = new Float32Array(tr.length * Lr);
            let sr = 0;
            for (let Kr = 0; Kr < tr.length; Kr++)
              for (let Cr = 0; Cr < Lr; Cr++) pr[sr++] = rr[tr[Kr] * Lr + Cr];
            return pr
          },
          Kr = this.YG(),
          Cr = this.geometry ? this.hY.slice(0) : [];
        for (const br of Lr) pr[br] = this.getVerticesData(br);
        for (const br of Lr) {
          const Lr = this.getVertexBuffer(br),
            Kr = Lr.getSize();
          if (rr && br === Hr.m.NormalKind) {
            const rr = this._getFlattenedNormals(tr, pr[Hr.m.PositionKind]);
            this.setVerticesData(Hr.m.NormalKind, rr, Lr.isUpdatable(), Kr)
          } else this.setVerticesData(br, sr(pr[br], Kr), Lr.isUpdatable(), Kr)
        }
        if (this.morphTargetManager) {
          for (let Lr = 0; Lr < this.morphTargetManager.numTargets; Lr++) {
            const pr = this.morphTargetManager.getTarget(Lr),
              Kr = pr.getPositions();
            pr.YSr(sr(Kr, 3));
            const Cr = pr.getNormals();
            Cr && pr.setNormals(rr ? this._getFlattenedNormals(tr, Kr) : sr(Cr, 3));
            const br = pr.getTangents();
            br && pr.setTangents(sr(br, 3));
            const kr = pr.getUVs();
            kr && pr.setUVs(sr(kr, 2));
            const Sr = pr.getColors();
            Sr && pr.setColors(sr(Sr, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let br = 0; br < tr.length; br++) tr[br] = br;
        this.setIndices(tr), this._unIndexed = !0, this.releaseSubMeshes();
        for (const br of Cr) {
          const rr = br.YG();
          ir.e.AddToMesh(br.materialIndex, br.indexStart, br.indexCount, br.indexStart, br.indexCount, this).setBoundingInfo(rr)
        }
        return this.setBoundingInfo(Kr), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = Er.b.ExtractFromMesh(this);
        let tr;
        if (rr && this.isVerticesDataPresent(Hr.m.NormalKind) && Lr.normals) {
          for (tr = 0; tr < Lr.normals.length; tr++) Lr.normals[tr] *= -1;
          this.setVerticesData(Hr.m.NormalKind, Lr.normals, this.isVertexBufferUpdatable(Hr.m.NormalKind))
        }
        if (Lr.indices) {
          let rr;
          for (tr = 0; tr < Lr.indices.length; tr += 3) rr = Lr.indices[tr + 1], Lr.indices[tr + 1] = Lr.indices[tr + 2], Lr.indices[tr + 2] = rr;
          this.setIndices(Lr.indices, null, this.isVertexBufferUpdatable(Hr.m.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const Lr = Er.b.ExtractFromMesh(this),
          tr = Lr.indices && !Array.isArray(Lr.indices) && Array.from ? Array.from(Lr.indices) : Lr.indices,
          pr = Lr.positions && !Array.isArray(Lr.positions) && Array.from ? Array.from(Lr.positions) : Lr.positions,
          sr = Lr.uvs && !Array.isArray(Lr.uvs) && Array.from ? Array.from(Lr.uvs) : Lr.uvs,
          Kr = Lr.normals && !Array.isArray(Lr.normals) && Array.from ? Array.from(Lr.normals) : Lr.normals;
        if (tr && pr) {
          Lr.indices = tr, Lr.positions = pr, sr && (Lr.uvs = sr), Kr && (Lr.normals = Kr);
          const Cr = rr + 1,
            br = [];
          for (let rr = 0; rr < Cr + 1; rr++) br[rr] = [];
          let kr, Sr;
          const Rr = new lr.r(0, 0, 0),
            Nr = new lr.r(0, 0, 0),
            yr = new lr.n(0, 0),
            qr = [],
            Br = [],
            ar = [];
          let er, Zr, vr, wr = pr.length;
          sr && (Zr = sr.length), Kr && (vr = Kr.length);
          for (let rr = 0; rr < tr.length; rr += 3) {
            Br[0] = tr[rr], Br[1] = tr[rr + 1], Br[2] = tr[rr + 2];
            for (let rr = 0; rr < 3; rr++)
              if (kr = Br[rr], Sr = Br[(rr + 1) % 3], void 0 === ar[kr] && void 0 === ar[Sr] ? (ar[kr] = [], ar[Sr] = []) : (void 0 === ar[kr] && (ar[kr] = []), void 0 === ar[Sr] && (ar[Sr] = [])), void 0 === ar[kr][Sr] && void 0 === ar[Sr][kr]) {
                ar[kr][Sr] = [], Rr.x = (pr[3 * Sr] - pr[3 * kr]) / Cr, Rr.y = (pr[3 * Sr + 1] - pr[3 * kr + 1]) / Cr, Rr.z = (pr[3 * Sr + 2] - pr[3 * kr + 2]) / Cr, Kr && (Nr.x = (Kr[3 * Sr] - Kr[3 * kr]) / Cr, Nr.y = (Kr[3 * Sr + 1] - Kr[3 * kr + 1]) / Cr, Nr.z = (Kr[3 * Sr + 2] - Kr[3 * kr + 2]) / Cr), sr && (yr.x = (sr[2 * Sr] - sr[2 * kr]) / Cr, yr.y = (sr[2 * Sr + 1] - sr[2 * kr + 1]) / Cr), ar[kr][Sr].push(kr);
                for (let rr = 1; rr < Cr; rr++) ar[kr][Sr].push(pr.length / 3), pr[wr++] = pr[3 * kr] + rr * Rr.x, pr[wr++] = pr[3 * kr + 1] + rr * Rr.y, pr[wr++] = pr[3 * kr + 2] + rr * Rr.z, Kr && (Kr[vr++] = Kr[3 * kr] + rr * Nr.x, Kr[vr++] = Kr[3 * kr + 1] + rr * Nr.y, Kr[vr++] = Kr[3 * kr + 2] + rr * Nr.z), sr && (sr[Zr++] = sr[2 * kr] + rr * yr.x, sr[Zr++] = sr[2 * kr + 1] + rr * yr.y);
                ar[kr][Sr].push(Sr), ar[Sr][kr] = [], er = ar[kr][Sr].length;
                for (let rr = 0; rr < er; rr++) ar[Sr][kr][rr] = ar[kr][Sr][er - 1 - rr]
              } br[0][0] = tr[rr], br[1][0] = ar[tr[rr]][tr[rr + 1]][1], br[1][1] = ar[tr[rr]][tr[rr + 2]][1];
            for (let Lr = 2; Lr < Cr; Lr++) {
              br[Lr][0] = ar[tr[rr]][tr[rr + 1]][Lr], br[Lr][Lr] = ar[tr[rr]][tr[rr + 2]][Lr], Rr.x = (pr[3 * br[Lr][Lr]] - pr[3 * br[Lr][0]]) / Lr, Rr.y = (pr[3 * br[Lr][Lr] + 1] - pr[3 * br[Lr][0] + 1]) / Lr, Rr.z = (pr[3 * br[Lr][Lr] + 2] - pr[3 * br[Lr][0] + 2]) / Lr, Kr && (Nr.x = (Kr[3 * br[Lr][Lr]] - Kr[3 * br[Lr][0]]) / Lr, Nr.y = (Kr[3 * br[Lr][Lr] + 1] - Kr[3 * br[Lr][0] + 1]) / Lr, Nr.z = (Kr[3 * br[Lr][Lr] + 2] - Kr[3 * br[Lr][0] + 2]) / Lr), sr && (yr.x = (sr[2 * br[Lr][Lr]] - sr[2 * br[Lr][0]]) / Lr, yr.y = (sr[2 * br[Lr][Lr] + 1] - sr[2 * br[Lr][0] + 1]) / Lr);
              for (let rr = 1; rr < Lr; rr++) br[Lr][rr] = pr.length / 3, pr[wr++] = pr[3 * br[Lr][0]] + rr * Rr.x, pr[wr++] = pr[3 * br[Lr][0] + 1] + rr * Rr.y, pr[wr++] = pr[3 * br[Lr][0] + 2] + rr * Rr.z, Kr && (Kr[vr++] = Kr[3 * br[Lr][0]] + rr * Nr.x, Kr[vr++] = Kr[3 * br[Lr][0] + 1] + rr * Nr.y, Kr[vr++] = Kr[3 * br[Lr][0] + 2] + rr * Nr.z), sr && (sr[Zr++] = sr[2 * br[Lr][0]] + rr * yr.x, sr[Zr++] = sr[2 * br[Lr][0] + 1] + rr * yr.y)
            }
            br[Cr] = ar[tr[rr + 1]][tr[rr + 2]], qr.push(br[0][0], br[1][0], br[1][1]);
            for (let rr = 1; rr < Cr; rr++) {
              let Lr;
              for (Lr = 0; Lr < rr; Lr++) qr.push(br[rr][Lr], br[rr + 1][Lr], br[rr + 1][Lr + 1]), qr.push(br[rr][Lr], br[rr + 1][Lr + 1], br[rr][Lr + 1]);
              qr.push(br[rr][Lr], br[rr + 1][Lr], br[rr + 1][Lr + 1])
            }
          }
          Lr.indices = qr, Lr.applyToMesh(this, this.isVertexBufferUpdatable(Hr.m.PositionKind))
        } else Pr.b.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const rr = Er.b.ExtractFromMesh(this),
          Lr = rr.uvs,
          tr = rr.indices,
          pr = rr.positions,
          sr = rr.colors,
          Kr = rr.matricesIndices,
          Cr = rr.matricesWeights,
          br = rr.matricesIndicesExtra,
          kr = rr.matricesWeightsExtra;
        if (void 0 === tr || void 0 === pr || null === tr || null === pr) Pr.b.Warn("VertexData contains empty entries");
        else {
          const Sr = [],
            Rr = [],
            Nr = [],
            yr = [],
            qr = [],
            Br = [],
            ar = [],
            er = [];
          let Zr, vr = 0;
          const wr = {};
          let xr, jr;
          for (let rr = 0; rr < tr.length; rr += 3) {
            jr = [tr[rr], tr[rr + 1], tr[rr + 2]], Zr = [];
            for (let rr = 0; rr < 3; rr++) {
              Zr[rr] = "";
              for (let Lr = 0; Lr < 3; Lr++) Math.abs(pr[3 * jr[rr] + Lr]) < 1e-8 && (pr[3 * jr[rr] + Lr] = 0), Zr[rr] += pr[3 * jr[rr] + Lr] + "|"
            }
            if (Zr[0] != Zr[1] && Zr[0] != Zr[2] && Zr[1] != Zr[2])
              for (let rr = 0; rr < 3; rr++) {
                if (xr = wr[Zr[rr]], void 0 === xr) {
                  wr[Zr[rr]] = vr, xr = vr++;
                  for (let Lr = 0; Lr < 3; Lr++) Sr.push(pr[3 * jr[rr] + Lr]);
                  if (null !== sr && void 0 !== sr)
                    for (let Lr = 0; Lr < 4; Lr++) yr.push(sr[4 * jr[rr] + Lr]);
                  if (null !== Lr && void 0 !== Lr)
                    for (let tr = 0; tr < 2; tr++) Nr.push(Lr[2 * jr[rr] + tr]);
                  if (null !== Kr && void 0 !== Kr)
                    for (let Lr = 0; Lr < 4; Lr++) qr.push(Kr[4 * jr[rr] + Lr]);
                  if (null !== Cr && void 0 !== Cr)
                    for (let Lr = 0; Lr < 4; Lr++) Br.push(Cr[4 * jr[rr] + Lr]);
                  if (null !== br && void 0 !== br)
                    for (let Lr = 0; Lr < 4; Lr++) ar.push(br[4 * jr[rr] + Lr]);
                  if (null !== kr && void 0 !== kr)
                    for (let Lr = 0; Lr < 4; Lr++) er.push(kr[4 * jr[rr] + Lr])
                }
                Rr.push(xr)
              }
          }
          const gr = [];
          Er.b.ComputeNormals(Sr, Rr, gr), rr.positions = Sr, rr.indices = Rr, rr.normals = gr, null !== Lr && void 0 !== Lr && (rr.uvs = Nr), null !== sr && void 0 !== sr && (rr.colors = yr), null !== Kr && void 0 !== Kr && (rr.matricesIndices = qr), null !== Cr && void 0 !== Cr && (rr.matricesWeights = Br), null !== br && void 0 !== br && (rr.matricesIndicesExtra = ar), null !== Cr && void 0 !== Cr && (rr.matricesWeightsExtra = er), rr.applyToMesh(this, this.isVertexBufferUpdatable(Hr.m.PositionKind))
        }
      }
      static _instancedMeshFactory(rr, Lr) {
        throw (0, Or.k)("InstancedMesh")
      }
      static _PhysicsImpostorParser(rr, Lr, tr) {
        throw (0, Or.k)("PhysicsImpostor")
      }
      createInstance(rr) {
        const Lr = Vr._instancedMeshFactory(rr, this);
        return Lr.parent = this.parent, Lr
      }
      synchronizeInstances() {
        for (let rr = 0; rr < this.instances.length; rr++) {
          this.instances[rr]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(rr) {
        const Lr = this.zKr(),
          tr = this.getVerticesData(Hr.m.PositionKind);
        if (!tr || !Lr) return this;
        const pr = [];
        for (let Kr = 0; Kr < tr.length; Kr += 3) pr.push(lr.r.FromArray(tr, Kr));
        const sr = [];
        return vr.d.SyncAsyncForLoop(pr.length, 40, (rr => {
          const Lr = pr.length - 1 - rr,
            tr = pr[Lr];
          for (let Kr = 0; Kr < Lr; ++Kr) {
            const rr = pr[Kr];
            if (tr.equals(rr)) {
              sr[Lr] = Kr;
              break
            }
          }
        }), (() => {
          for (let rr = 0; rr < Lr.length; ++rr) Lr[rr] = sr[Lr[rr]] || Lr[rr];
          const tr = this.hY.slice(0);
          this.setIndices(Lr), this.hY = tr, rr && rr(this)
        })), this
      }
      serialize() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        rr.name = this.name, rr.id = this.id, rr.uniqueId = this.uniqueId, rr.type = this.getClassName(), jr.e && jr.e.HasTags(this) && (rr.tags = jr.e.GetTags(this)), rr.position = this.position.VKr(), this.rotationQuaternion ? rr.rotationQuaternion = this.rotationQuaternion.VKr() : this.rotation && (rr.rotation = this.rotation.VKr()), rr.JN = this.JN.VKr(), this._postMultiplyPivotMatrix ? rr.pivotMatrix = this.getPivotMatrix().VKr() : rr.localMatrix = this.getPivotMatrix().VKr(), rr.isEnabled = this.isEnabled(!1), rr.isVisible = this.isVisible, rr.infiniteDistance = this.infiniteDistance, rr.pickable = this.ye, rr.receiveShadows = this.receiveShadows, rr.billboardMode = this.billboardMode, rr.visibility = this.visibility, rr.UB = this.UB, rr.checkCollisions = this.checkCollisions, rr.ellipsoid = this.ellipsoid.VKr(), rr.ellipsoidOffset = this.ellipsoidOffset.VKr(), rr.sa = this.sa, rr.isBlocker = this.isBlocker, rr.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (rr.qm = !0), this.parent && this.parent._serializeAsParent(rr), rr.isUnIndexed = this.isUnIndexed;
        const Lr = this._geometry;
        if (Lr && this.hY) {
          rr.geometryUniqueId = Lr.uniqueId, rr.geometryId = Lr.id, rr.hY = [];
          for (let Lr = 0; Lr < this.hY.length; Lr++) {
            const tr = this.hY[Lr];
            rr.hY.push({
              materialIndex: tr.materialIndex,
              verticesStart: tr.verticesStart,
              verticesCount: tr.verticesCount,
              indexStart: tr.indexStart,
              indexCount: tr.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (rr.materialUniqueId = this.material.uniqueId, rr.materialId = this.material.id) : (this.material = null, rr.materialUniqueId = this._scene.defaultMaterial.uniqueId, rr.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (rr.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (rr.skeletonId = this.skeleton.id, rr.skeletonUniqueId = this.skeleton.uniqueId, rr.numBoneInfluencers = this.numBoneInfluencers), this.rM()._getComponent(Ar.b.NAME_PHYSICSENGINE)) {
          const Lr = this.getPhysicsImpostor?.();
          Lr && (rr.physicsMass = Lr.getParam("JC"), rr.physicsFriction = Lr.getParam("friction"), rr.physicsRestitution = Lr.getParam("JC"), rr.physicsImpostor = Lr.type)
        }
        this.metadata && (rr.metadata = this.metadata), 0 !== this.meshBlendingTag && (rr.meshBlendingTag = this.meshBlendingTag), rr.instances = [];
        for (let tr = 0; tr < this.instances.length; tr++) {
          const Lr = this.instances[tr];
          if (Lr.doNotSerialize) continue;
          const pr = {
            name: Lr.name,
            id: Lr.id,
            isEnabled: Lr.isEnabled(!1),
            isVisible: Lr.isVisible,
            ye: Lr.ye,
            checkCollisions: Lr.checkCollisions,
            position: Lr.position.VKr(),
            JN: Lr.JN.VKr()
          };
          if (Lr.parent && Lr.parent._serializeAsParent(pr), Lr.rotationQuaternion ? pr.rotationQuaternion = Lr.rotationQuaternion.VKr() : Lr.rotation && (pr.rotation = Lr.rotation.VKr()), this.rM()._getComponent(Ar.b.NAME_PHYSICSENGINE)) {
            const rr = Lr.getPhysicsImpostor?.();
            rr && (pr.physicsMass = rr.getParam("JC"), pr.physicsFriction = rr.getParam("friction"), pr.physicsRestitution = rr.getParam("JC"), pr.physicsImpostor = rr.type)
          }
          Lr.metadata && (pr.metadata = Lr.metadata), Lr.actionManager && (pr.actions = Lr.actionManager.serialize(Lr.name)), rr.instances.push(pr), Wr.e.AppendSerializedAnimations(Lr, pr), pr.Ye = Lr.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (rr.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.ksr
          }, this._userThinInstanceBuffersStorage)) {
          const Lr = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const rr in this._userThinInstanceBuffersStorage.data) Lr.data[rr] = Array.from(this._userThinInstanceBuffersStorage.data[rr]), Lr.sizes[rr] = this._userThinInstanceBuffersStorage.sizes[rr], Lr.strides[rr] = this._userThinInstanceBuffersStorage.strides[rr];
          rr.thinInstances.userThinInstance = Lr
        }
        return Wr.e.AppendSerializedAnimations(this, rr), rr.Ye = this.serializeAnimationRanges(), rr.layerMask = this.layerMask, rr.alphaIndex = this.alphaIndex, rr.hasVertexAlpha = this.hasVertexAlpha, rr.overlayAlpha = this.overlayAlpha, rr.overlayColor = this.overlayColor.VKr(), rr.renderOverlay = this.renderOverlay, rr.applyFog = this.applyFog, this.actionManager && (rr.actions = this.actionManager.serialize(this.name)), rr
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const rr = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (rr && rr.vertexCount) {
          if (rr.vertexCount !== this.getTotalVertices()) return Pr.b.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (rr.isUsingTextureForTargets) return;
          for (let Lr = 0; Lr < rr.numInfluencers; Lr++) {
            const tr = rr.getActiveTarget(Lr),
              pr = tr.getPositions();
            if (!pr) return void Pr.b.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(Hr.m.PositionKind + Lr, pr, !1, 3);
            const sr = tr.getNormals();
            sr && this.geometry.setVerticesData(Hr.m.NormalKind + Lr, sr, !1, 3);
            const Kr = tr.getTangents();
            Kr && this.geometry.setVerticesData(Hr.m.TangentKind + Lr, Kr, !1, 3);
            const Cr = tr.getUVs();
            Cr && this.geometry.setVerticesData(Hr.m.UVKind + "_" + Lr, Cr, !1, 2);
            const br = tr.getUV2s();
            br && this.geometry.setVerticesData(Hr.m.UV2Kind + "_" + Lr, br, !1, 2);
            const kr = tr.getColors();
            kr && this.geometry.setVerticesData(Hr.m.ColorKind + Lr, kr, !1, 4)
          }
        } else {
          let rr = 0;
          for (; this.geometry.isVerticesDataPresent(Hr.m.PositionKind + rr);) this.geometry.removeVerticesData(Hr.m.PositionKind + rr), this.geometry.isVerticesDataPresent(Hr.m.NormalKind + rr) && this.geometry.removeVerticesData(Hr.m.NormalKind + rr), this.geometry.isVerticesDataPresent(Hr.m.TangentKind + rr) && this.geometry.removeVerticesData(Hr.m.TangentKind + rr), this.geometry.isVerticesDataPresent(Hr.m.UVKind + "_" + rr) && this.geometry.removeVerticesData(Hr.m.UVKind + "_" + rr), this.geometry.isVerticesDataPresent(Hr.m.UV2Kind + "_" + rr) && this.geometry.removeVerticesData(Hr.m.UV2Kind + "_" + rr), this.geometry.isVerticesDataPresent(Hr.m.ColorKind + rr) && this.geometry.removeVerticesData(Hr.m.ColorKind + rr), rr++
        }
      }
      static Parse(rr, Lr, tr) {
        let pr, sr = !1;
        if (rr.type && "LinesMesh" === rr.type ? pr = Vr._LinesMeshParser(rr, Lr) : rr.type && "GroundMesh" === rr.type ? pr = Vr._GroundMeshParser(rr, Lr) : rr.type && "GoldbergMesh" === rr.type ? pr = Vr._GoldbergMeshParser(rr, Lr) : rr.type && "GreasedLineMesh" === rr.type ? pr = Vr._GreasedLineMeshParser(rr, Lr) : rr.type && "TrailMesh" === rr.type ? pr = Vr._TrailMeshParser(rr, Lr) : rr.type && "GaussianSplattingMesh" === rr.type ? (pr = rr._isCompound ? Vr._GaussianSplattingCompoundMeshParser(rr, Lr) : Vr._GaussianSplattingMeshParser(rr, Lr), sr = !0) : rr.type && "GaussianSplattingPartProxyMesh" === rr.type ? (pr = Vr._GaussianSplattingPartProxyMeshParser(rr, Lr), sr = !0) : pr = new Vr(rr.name, Lr), pr.id = rr.id, pr._waitingParsedUniqueId = rr.uniqueId, jr.e && jr.e.AddTagsTo(pr, rr.tags), pr.position = lr.r.FromArray(rr.position), void 0 !== rr.metadata && (pr.metadata = rr.metadata), void 0 !== rr.meshBlendingTag && (pr.meshBlendingTag = rr.meshBlendingTag), rr.rotationQuaternion ? pr.rotationQuaternion = lr.e.FromArray(rr.rotationQuaternion) : rr.rotation && (pr.rotation = lr.r.FromArray(rr.rotation)), pr.JN = lr.r.FromArray(rr.JN), rr.localMatrix ? pr.setPreTransformMatrix(lr.c.FromArray(rr.localMatrix)) : rr.pivotMatrix && pr.setPivotMatrix(lr.c.FromArray(rr.pivotMatrix)), pr.UH(rr.isEnabled), pr.isVisible = rr.isVisible, pr.infiniteDistance = rr.infiniteDistance, pr.UB = !!rr.UB, pr.showBoundingBox = rr.showBoundingBox, pr.showSubMeshesBoundingBox = rr.showSubMeshesBoundingBox, void 0 !== rr.applyFog && (pr.applyFog = rr.applyFog), void 0 !== rr.pickable && (pr.ye = rr.pickable), void 0 !== rr.alphaIndex && (pr.alphaIndex = rr.alphaIndex), pr.receiveShadows = rr.receiveShadows, void 0 !== rr.billboardMode && (pr.billboardMode = rr.billboardMode), void 0 !== rr.visibility && (pr.visibility = rr.visibility), pr.checkCollisions = rr.checkCollisions, pr.sa = !!rr.sa, rr.ellipsoid && (pr.ellipsoid = lr.r.FromArray(rr.ellipsoid)), rr.ellipsoidOffset && (pr.ellipsoidOffset = lr.r.FromArray(rr.ellipsoidOffset)), null != rr.overrideMaterialSideOrientation && (pr.sideOrientation = rr.overrideMaterialSideOrientation), void 0 !== rr.sideOrientation && (pr.sideOrientation = rr.sideOrientation), void 0 !== rr.isBlocker && (pr.isBlocker = rr.isBlocker), pr._shouldGenerateFlatShading = rr.useFlatShading, rr.qm && (pr._waitingData.qm = rr.qm), void 0 !== rr.parentId && (pr._waitingParentId = rr.parentId), void 0 !== rr.parentInstanceIndex && (pr._waitingParentInstanceIndex = rr.parentInstanceIndex), void 0 !== rr.actions && (pr._waitingData.actions = rr.actions), void 0 !== rr.overlayAlpha && (pr.overlayAlpha = rr.overlayAlpha), void 0 !== rr.overlayColor && (pr.overlayColor = fr.d.FromArray(rr.overlayColor)), void 0 !== rr.renderOverlay && (pr.renderOverlay = rr.renderOverlay), pr.isUnIndexed = !!rr.isUnIndexed, pr.hasVertexAlpha = rr.hasVertexAlpha, rr.delayLoadingFile ? (pr.delayLoadState = 4, pr.delayLoadingFile = tr + rr.delayLoadingFile, pr.buildBoundingInfo(lr.r.FromArray(rr.boundingBoxMinimum), lr.r.FromArray(rr.boundingBoxMaximum)), rr._binaryInfo && (pr._binaryInfo = rr._binaryInfo), pr._delayInfo = [], rr.hasUVs && pr._delayInfo.push(Hr.m.UVKind), rr.hasUVs2 && pr._delayInfo.push(Hr.m.UV2Kind), rr.hasUVs3 && pr._delayInfo.push(Hr.m.UV3Kind), rr.hasUVs4 && pr._delayInfo.push(Hr.m.UV4Kind), rr.hasUVs5 && pr._delayInfo.push(Hr.m.UV5Kind), rr.hasUVs6 && pr._delayInfo.push(Hr.m.UV6Kind), rr.hasColors && pr._delayInfo.push(Hr.m.ColorKind), rr.hasMatricesIndices && pr._delayInfo.push(Hr.m.MatricesIndicesKind), rr.hasMatricesWeights && pr._delayInfo.push(Hr.m.MatricesWeightsKind), pr._delayLoadingFunction = Yr.b._ImportGeometry, Jr.b.ForceFullSceneLoadingForIncremental && pr._checkDelayState()) : sr || Yr.b._ImportGeometry(rr, pr), rr.materialUniqueId ? pr._waitingMaterialId = rr.materialUniqueId : rr.materialId && (pr._waitingMaterialId = rr.materialId), rr.morphTargetManagerId > -1 && (pr._waitingMorphTargetManagerId = rr.morphTargetManagerId), void 0 !== rr.skeletonId && null !== rr.skeletonId && (pr.skeleton = Lr.getLastSkeletonById(rr.skeletonId), pr._waitingSkeletonId = rr.skeletonId, rr.numBoneInfluencers && (pr.numBoneInfluencers = rr.numBoneInfluencers)), void 0 !== rr.skeletonUniqueId && null !== rr.skeletonUniqueId && (pr._waitingSkeletonUniqueId = rr.skeletonUniqueId), rr.animations) {
          for (let Lr = 0; Lr < rr.animations.length; Lr++) {
            const tr = rr.animations[Lr],
              sr = (0, or.d)("BABYLON.Animation");
            sr && pr.animations.push(sr.Parse(tr))
          }
          ur.d.ParseAnimationRanges(pr, rr, Lr)
        }
        if (rr.autoAnimate && Lr.beginAnimation(pr, rr.autoAnimateFrom, rr.autoAnimateTo, rr.autoAnimateLoop, rr.autoAnimateSpeed || 1), rr.layerMask && !isNaN(rr.layerMask) ? pr.layerMask = Math.abs(parseInt(rr.layerMask)) : pr.layerMask = 268435455, rr.physicsImpostor && (pr.physicsImpostor = Vr._PhysicsImpostorParser(Lr, pr, rr)), rr.lodMeshIds && (pr._waitingData.lods = {
            ids: rr.lodMeshIds,
            distances: rr.lodDistances ? rr.lodDistances : null,
            coverages: rr.lodCoverages ? rr.lodCoverages : null
          }), rr.instances)
          for (let Kr = 0; Kr < rr.instances.length; Kr++) {
            const tr = rr.instances[Kr],
              sr = pr.createInstance(tr.name);
            if (tr.id && (sr.id = tr.id), jr.e && (tr.tags ? jr.e.AddTagsTo(sr, tr.tags) : jr.e.AddTagsTo(sr, rr.tags)), sr.position = lr.r.FromArray(tr.position), void 0 !== tr.metadata && (sr.metadata = tr.metadata), void 0 !== tr.parentId && (sr._waitingParentId = tr.parentId), void 0 !== tr.parentInstanceIndex && (sr._waitingParentInstanceIndex = tr.parentInstanceIndex), void 0 !== tr.isEnabled && null !== tr.isEnabled && sr.UH(tr.isEnabled), void 0 !== tr.isVisible && null !== tr.isVisible && (sr.isVisible = tr.isVisible), void 0 !== tr.ye && null !== tr.ye && (sr.ye = tr.ye), tr.rotationQuaternion ? sr.rotationQuaternion = lr.e.FromArray(tr.rotationQuaternion) : tr.rotation && (sr.rotation = lr.r.FromArray(tr.rotation)), sr.JN = lr.r.FromArray(tr.JN), void 0 != tr.checkCollisions && null != tr.checkCollisions && (sr.checkCollisions = tr.checkCollisions), void 0 != tr.pickable && null != tr.pickable && (sr.ye = tr.pickable), void 0 != tr.showBoundingBox && null != tr.showBoundingBox && (sr.showBoundingBox = tr.showBoundingBox), void 0 != tr.showSubMeshesBoundingBox && null != tr.showSubMeshesBoundingBox && (sr.showSubMeshesBoundingBox = tr.showSubMeshesBoundingBox), void 0 != tr.alphaIndex && null != tr.showSubMeshesBoundingBox && (sr.alphaIndex = tr.alphaIndex), tr.physicsImpostor && (sr.physicsImpostor = Vr._PhysicsImpostorParser(Lr, sr, tr)), void 0 !== tr.actions && (sr._waitingData.actions = tr.actions), tr.animations) {
              for (let rr = 0; rr < tr.animations.length; rr++) {
                const Lr = tr.animations[rr],
                  pr = (0, or.d)("BABYLON.Animation");
                pr && sr.animations.push(pr.Parse(Lr))
              }
              ur.d.ParseAnimationRanges(sr, tr, Lr), tr.autoAnimate && Lr.beginAnimation(sr, tr.autoAnimateFrom, tr.autoAnimateTo, tr.autoAnimateLoop, tr.autoAnimateSpeed || 1)
            }
          }
        if (rr.thinInstances) {
          const Lr = rr.thinInstances;
          if (pr.ksr = !!Lr.enablePicking, Lr.matrixData ? (pr.atr("matrix", new Float32Array(Lr.matrixData), 16, !1), pr._thinInstanceDataStorage.matrixBufferSize = Lr.matrixBufferSize, pr._thinInstanceDataStorage.instancesCount = Lr.instancesCount) : pr._thinInstanceDataStorage.matrixBufferSize = Lr.matrixBufferSize, rr.thinInstances.userThinInstance) {
            const Lr = rr.thinInstances.userThinInstance;
            for (const rr in Lr.data) pr.atr(rr, new Float32Array(Lr.data[rr]), Lr.strides[rr], !1), pr._userThinInstanceBuffersStorage.sizes[rr] = Lr.sizes[rr]
          }
        }
        return pr
      }
      setPositionsForCPUSkinning() {
        const rr = this._internalMeshDataInfo;
        if (!rr._sourcePositions) {
          const Lr = this.getVerticesData(Hr.m.PositionKind);
          if (!Lr) return rr._sourcePositions;
          rr._sourcePositions = new Float32Array(Lr), this.isVertexBufferUpdatable(Hr.m.PositionKind) || this.setVerticesData(Hr.m.PositionKind, Lr, !0)
        }
        return rr._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const rr = this._internalMeshDataInfo;
        if (!rr._sourceNormals) {
          const Lr = this.getVerticesData(Hr.m.NormalKind);
          if (!Lr) return rr._sourceNormals;
          rr._sourceNormals = new Float32Array(Lr), this.isVertexBufferUpdatable(Hr.m.NormalKind) || this.setVerticesData(Hr.m.NormalKind, Lr, !0)
        }
        return rr._sourceNormals
      }
      applySkeleton(rr) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.rM().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.rM().getFrameId(), !this.isVerticesDataPresent(Hr.m.PositionKind)) return this;
        if (!this.isVerticesDataPresent(Hr.m.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(Hr.m.MatricesWeightsKind)) return this;
        const Lr = this.isVerticesDataPresent(Hr.m.NormalKind),
          tr = this._internalMeshDataInfo;
        if (!tr._sourcePositions) {
          const rr = this.hY.slice();
          this.setPositionsForCPUSkinning(), this.hY = rr
        }
        Lr && !tr._sourceNormals && this.setNormalsForCPUSkinning();
        let pr = this.getVerticesData(Hr.m.PositionKind);
        if (!pr) return this;
        pr instanceof Float32Array || (pr = new Float32Array(pr));
        let sr = this.getVerticesData(Hr.m.NormalKind);
        if (Lr) {
          if (!sr) return this;
          sr instanceof Float32Array || (sr = new Float32Array(sr))
        }
        const Kr = this.getVerticesData(Hr.m.MatricesIndicesKind),
          Cr = this.getVerticesData(Hr.m.MatricesWeightsKind);
        if (!Cr || !Kr) return this;
        const br = this.numBoneInfluencers > 4,
          kr = br ? this.getVerticesData(Hr.m.MatricesIndicesExtraKind) : null,
          Sr = br ? this.getVerticesData(Hr.m.MatricesWeightsExtraKind) : null,
          Rr = rr.getTransformMatrices(this),
          Nr = lr.r.Zero(),
          yr = new lr.c,
          qr = new lr.c;
        let Br, ar = 0;
        for (let er = 0; er < pr.length; er += 3, ar += 4) {
          let rr;
          for (Br = 0; Br < 4; Br++) rr = Cr[ar + Br], rr > 0 && (lr.c.FromFloat32ArrayToRefScaled(Rr, Math.floor(16 * Kr[ar + Br]), rr, qr), yr.addToSelf(qr));
          if (br)
            for (Br = 0; Br < 4; Br++) rr = Sr[ar + Br], rr > 0 && (lr.c.FromFloat32ArrayToRefScaled(Rr, Math.floor(16 * kr[ar + Br]), rr, qr), yr.addToSelf(qr));
          lr.r.TransformCoordinatesFromFloatsToRef(tr._sourcePositions[er], tr._sourcePositions[er + 1], tr._sourcePositions[er + 2], yr, Nr), Nr.toArray(pr, er), Lr && (lr.r.TransformNormalFromFloatsToRef(tr._sourceNormals[er], tr._sourceNormals[er + 1], tr._sourceNormals[er + 2], yr, Nr), Nr.toArray(sr, er)), yr.reset()
        }
        return this.updateVerticesData(Hr.m.PositionKind, pr), Lr && this.updateVerticesData(Hr.m.NormalKind, sr), this
      }
      static MinMax(rr) {
        let Lr = null,
          tr = null;
        for (const pr of rr) {
          const rr = pr.YG().boundingBox;
          Lr && tr ? (Lr.minimizeInPlace(rr.minimumWorld), tr.maximizeInPlace(rr.maximumWorld)) : (Lr = rr.minimumWorld.clone(), tr = rr.maximumWorld.clone())
        }
        return Lr && tr ? {
          min: Lr,
          max: tr
        } : {
          min: lr.r.Zero(),
          max: lr.r.Zero()
        }
      }
      static Center(rr) {
        const Lr = rr instanceof Array ? Vr.MinMax(rr) : rr;
        return lr.r.Center(Lr.min, Lr.max)
      }
      static MergeMeshes(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0,
          sr = arguments.length > 4 ? arguments[4] : void 0,
          Kr = arguments.length > 5 ? arguments[5] : void 0;
        return (0, gr.k)(Vr._MergeMeshesCoroutine(rr, Lr, tr, pr, sr, Kr, !1))
      }
      static async MergeMeshesAsync(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0,
          sr = arguments.length > 4 ? arguments[4] : void 0,
          Kr = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, gr.g)(Vr._MergeMeshesCoroutine(rr, Lr, tr, pr, sr, Kr, !0), (0, gr.e)())
      }
      static * _MergeMeshesCoroutine(rr) {
        let Lr, tr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pr = arguments.length > 2 ? arguments[2] : void 0,
          sr = arguments.length > 3 ? arguments[3] : void 0,
          Kr = arguments.length > 4 ? arguments[4] : void 0,
          Cr = arguments.length > 5 ? arguments[5] : void 0,
          br = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (rr = rr.filter(Boolean)).length) return null;
        if (!pr) {
          let tr = 0;
          for (Lr = 0; Lr < rr.length; Lr++)
            if (tr += rr[Lr].getTotalVertices(), tr >= 65536) return Pr.b.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const kr = rr[0];
        Cr && (Kr = !1, rr.sort(((rr, Lr) => (rr.material?.uniqueId ?? -1) - (Lr.material?.uniqueId ?? -1))));
        const Sr = new Array,
          Rr = new Array,
          Nr = new Array,
          yr = rr[0].sideOrientation;
        for (Lr = 0; Lr < rr.length; Lr++) {
          const tr = rr[Lr];
          if (tr.bM) return Pr.b.Warn("Cannot merge instance meshes."), null;
          if (yr !== tr.sideOrientation) return Pr.b.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (Kr || Cr) {
            const rr = Nr.reduce(((rr, Lr) => Math.max(rr, Lr.start + Lr.count)), 0);
            if (Cr)
              if (tr.material) {
                const Lr = tr.material;
                if (Lr instanceof Tr.b) {
                  for (let rr = 0; rr < Lr.Ztr.length; rr++) Sr.indexOf(Lr.Ztr[rr]) < 0 && Sr.push(Lr.Ztr[rr]);
                  for (let pr = 0; pr < tr.hY.length; pr++) Rr.push(Sr.indexOf(Lr.Ztr[tr.hY[pr].materialIndex])), Nr.push({
                    start: rr + tr.hY[pr].indexStart,
                    count: tr.hY[pr].indexCount
                  })
                } else {
                  Sr.indexOf(Lr) < 0 && Sr.push(Lr);
                  for (let pr = 0; pr < tr.hY.length; pr++) Rr.push(Sr.indexOf(Lr)), Nr.push({
                    start: rr + tr.hY[pr].indexStart,
                    count: tr.hY[pr].indexCount
                  })
                }
              } else
                for (let Lr = 0; Lr < tr.hY.length; Lr++) Rr.push(0), Nr.push({
                  start: rr + tr.hY[Lr].indexStart,
                  count: tr.hY[Lr].indexCount
                });
            else Nr.push({
              start: rr,
              count: tr.getTotalIndices()
            })
          }
        }
        if (Cr && Nr.length > 1) {
          let rr = 0;
          for (let Lr = 1; Lr < Nr.length; Lr++) {
            const tr = Nr[rr],
              pr = Nr[Lr];
            Rr[Lr] === Rr[rr] && tr.start + tr.count === pr.start ? tr.count += pr.count : (rr++, Nr[rr] = pr, Rr[rr] = Rr[Lr])
          }
          Nr.length = rr + 1, Rr.length = rr + 1
        }
        const qr = rr => {
            const Lr = rr.computeWorldMatrix(!0);
            return {
              vertexData: Er.b.ExtractFromMesh(rr, !1, !1),
              transform: Lr
            }
          },
          {
            vertexData: Br,
            transform: ar
          } = qr(rr[0]);
        br && (yield);
        const er = new Array(rr.length - 1);
        for (let gr = 1; gr < rr.length; gr++) er[gr - 1] = qr(rr[gr]), br && (yield);
        const Zr = Br._mergeCoroutine(ar, er, pr, br, !tr);
        let vr = Zr.next();
        for (; !vr.done;) br && (yield), vr = Zr.next();
        const wr = vr.value;
        sr || (sr = new Vr(kr.name + "_merged", kr.rM()));
        const xr = wr._applyToCoroutine(sr, void 0, br);
        let jr = xr.next();
        for (; !jr.done;) br && (yield), jr = xr.next();
        if (sr.checkCollisions = kr.checkCollisions, sr.sideOrientation = kr.sideOrientation, tr)
          for (Lr = 0; Lr < rr.length; Lr++) rr[Lr].dispose();
        if (Kr || Cr) {
          for (sr.releaseSubMeshes(), Lr = 0; Lr < Nr.length;) ir.e.CreateFromIndices(0, Nr[Lr].start, Nr[Lr].count, sr, void 0, !1), Lr++;
          for (const rr of sr.hY) rr.refreshBoundingInfo();
          sr.computeWorldMatrix(!0)
        }
        if (Cr) {
          const rr = new Tr.b(kr.name + "_merged", kr.rM());
          rr.Ztr = Sr;
          for (let Lr = 0; Lr < sr.hY.length; Lr++) sr.hY[Lr].materialIndex = Rr[Lr];
          sr.material = rr
        } else sr.material = kr.material;
        return sr
      }
      Ltr(rr) {
        rr._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(rr)
      }
      Ktr(rr) {
        const Lr = rr._indexInSourceMeshInstanceArray;
        if (-1 != Lr) {
          if (Lr !== this.instances.length - 1) {
            const rr = this.instances[this.instances.length - 1];
            this.instances[Lr] = rr, rr._indexInSourceMeshInstanceArray = Lr
          }
          rr._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === nr.c.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(rr) {
        const Lr = this.rM();
        return Lr.forcePointsCloud ? nr.c.PointFillMode : Lr.forceWireframe ? nr.c.WireFrameFillMode : this.overrideRenderingFillMode ?? rr
      }
      setMaterialByID(rr) {
        return this.setMaterialById(rr)
      }
      static CreateRibbon(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(rr, Lr, tr, pr, sr, Kr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(rr, Lr, tr, pr, sr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(rr, Lr, tr, pr, sr, Kr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(rr, Lr, tr, pr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(rr, Lr, tr, pr, sr, Kr, Cr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(rr, Lr, tr, pr, sr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(rr, Lr, tr, pr, sr, Kr, Cr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(rr, Lr, tr, pr, sr, Kr, Cr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(rr, Lr, tr, pr, sr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(rr, Lr, tr, pr, sr, Kr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(rr, Lr, tr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(rr, Lr, tr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(rr, Lr, tr, pr, sr, Kr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(rr, Lr, tr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(rr) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    Vr.FRONTSIDE = Er.b.FRONTSIDE, Vr.BACKSIDE = Er.b.BACKSIDE, Vr.DOUBLESIDE = Er.b.DOUBLESIDE, Vr.DEFAULTSIDE = Er.b.DEFAULTSIDE, Vr.NO_CAP = 0, Vr.CAP_START = 1, Vr.CAP_END = 2, Vr.CAP_ALL = 3, Vr.NO_FLIP = 0, Vr.FLIP_TILE = 1, Vr.ROTATE_TILE = 2, Vr.FLIP_ROW = 3, Vr.ROTATE_ROW = 4, Vr.FLIP_N_ROTATE_TILE = 5, Vr.FLIP_N_ROTATE_ROW = 6, Vr.CENTER = 0, Vr.LEFT = 1, Vr.RIGHT = 2, Vr.TOP = 3, Vr.BOTTOM = 4, Vr.INSTANCEDMESH_SORT_TRANSPARENT = !1, Vr._GroundMeshParser = (rr, Lr) => {
      throw (0, Or.k)("GroundMesh")
    }, Vr._GoldbergMeshParser = (rr, Lr) => {
      throw (0, Or.k)("GoldbergMesh")
    }, Vr._LinesMeshParser = (rr, Lr) => {
      throw (0, Or.k)("LinesMesh")
    }, Vr._GreasedLineMeshParser = (rr, Lr) => {
      throw (0, Or.k)("GreasedLineMesh")
    }, Vr._GreasedLineRibbonMeshParser = (rr, Lr) => {
      throw (0, Or.k)("GreasedLineRibbonMesh")
    }, Vr._TrailMeshParser = (rr, Lr) => {
      throw (0, Or.k)("TrailMesh")
    }, Vr._GaussianSplattingMeshParser = (rr, Lr) => {
      throw (0, Or.k)("GaussianSplattingMesh")
    }, Vr._GaussianSplattingPartProxyMeshParser = (rr, Lr) => {
      throw (0, Or.k)("GaussianSplattingPartProxyMesh")
    }, Vr._GaussianSplattingCompoundMeshParser = (rr, Lr) => {
      throw (0, Or.k)("GaussianSplattingCompoundMesh")
    };
    let zr = !1;

    function Ur() {
      zr || (zr = !0, (0, or.h)("BABYLON.Mesh", Vr))
    }(pr = Vr.prototype).vG ?? (pr.vG = (0, Or.h)("Mesh", "vG")), (sr = Vr.prototype).simplify ?? (sr.simplify = (0, Or.h)("Mesh", "simplify")), (Kr = Vr.prototype).thinInstanceAdd ?? (Kr.thinInstanceAdd = (0, Or.h)("Mesh", "thinInstanceAdd")), (Cr = Vr.prototype).thinInstanceAddSelf ?? (Cr.thinInstanceAddSelf = (0, Or.h)("Mesh", "thinInstanceAddSelf")), (br = Vr.prototype).thinInstanceRegisterAttribute ?? (br.thinInstanceRegisterAttribute = (0, Or.h)("Mesh", "thinInstanceRegisterAttribute")), (kr = Vr.prototype).thinInstanceSetMatrixAt ?? (kr.thinInstanceSetMatrixAt = (0, Or.h)("Mesh", "thinInstanceSetMatrixAt")), (Sr = Vr.prototype).thinInstanceSetAttributeAt ?? (Sr.thinInstanceSetAttributeAt = (0, Or.h)("Mesh", "thinInstanceSetAttributeAt")), (Rr = Vr.prototype).atr ?? (Rr.atr = (0, Or.h)("Mesh", "atr")), (Nr = Vr.prototype).thinInstanceGetWorldMatrices ?? (Nr.thinInstanceGetWorldMatrices = (0, Or.h)("Mesh", "thinInstanceGetWorldMatrices")), (yr = Vr.prototype).Rtr ?? (yr.Rtr = (0, Or.h)("Mesh", "Rtr")), (qr = Vr.prototype).thinInstancePartialBufferUpdate ?? (qr.thinInstancePartialBufferUpdate = (0, Or.h)("Mesh", "thinInstancePartialBufferUpdate")), (Br = Vr.prototype).thinInstanceRefreshBoundingInfo ?? (Br.thinInstanceRefreshBoundingInfo = (0, Or.h)("Mesh", "thinInstanceRefreshBoundingInfo")), (ar = Vr.prototype).getEmittedParticleSystems ?? (ar.getEmittedParticleSystems = (0, Or.h)("Mesh", "getEmittedParticleSystems")), (er = Vr.prototype).getHierarchyEmittedParticleSystems ?? (er.getHierarchyEmittedParticleSystems = (0, Or.h)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(Vr.prototype, "edgesShareWithInstances") || Object.defineProperty(Vr.prototype, "edgesShareWithInstances", (0, Or.e)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(Vr.prototype, "ksr") || Object.defineProperty(Vr.prototype, "ksr", (0, Or.e)("Mesh", "ksr")), Object.getOwnPropertyDescriptor(Vr.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(Vr.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, Or.e)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(Vr.prototype, "VLr") || Object.defineProperty(Vr.prototype, "VLr", (0, Or.e)("Mesh", "VLr"))
  },
  43195: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Br
    });
    var pr = tr(42778),
      sr = tr(39282),
      Kr = tr(42911),
      Cr = tr(42666),
      br = tr(39406),
      kr = tr(41029),
      Sr = tr(42784),
      Rr = tr(43191),
      Nr = tr(42818),
      yr = tr(43079);
    class qr {}
    let Br = (() => {
      var rr;
      let Lr, tr, Br, ar, er = [];
      return rr = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, Rr.f)(this._applyToCoroutine.bind(this)), this.uniqueId = rr._UniqueIdGenerator, rr._UniqueIdGenerator++
        }
        set(rr, Lr) {
          switch (rr.length || kr.b.Warn(`Setting vertex data kind '${Lr}' with an empty array`), Lr) {
            case Kr.m.PositionKind:
              this.positions = rr;
              break;
            case Kr.m.NormalKind:
              this.normals = rr;
              break;
            case Kr.m.TangentKind:
              this.tangents = rr;
              break;
            case Kr.m.UVKind:
              this.uvs = rr;
              break;
            case Kr.m.UV2Kind:
              this.uvs2 = rr;
              break;
            case Kr.m.UV3Kind:
              this.uvs3 = rr;
              break;
            case Kr.m.UV4Kind:
              this.uvs4 = rr;
              break;
            case Kr.m.UV5Kind:
              this.uvs5 = rr;
              break;
            case Kr.m.UV6Kind:
              this.uvs6 = rr;
              break;
            case Kr.m.ColorKind:
              this.colors = rr;
              break;
            case Kr.m.MatricesIndicesKind:
              this.matricesIndices = rr;
              break;
            case Kr.m.MatricesWeightsKind:
              this.matricesWeights = rr;
              break;
            case Kr.m.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = rr;
              break;
            case Kr.m.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = rr
          }
        }
        applyToMesh(rr, Lr) {
          return this._applyTo(rr, Lr, !1), this
        }
        applyToGeometry(rr, Lr) {
          return this._applyTo(rr, Lr, !1), this
        }
        updateMesh(rr) {
          return this._update(rr), this
        }
        updateGeometry(rr) {
          return this._update(rr), this
        }* _applyToCoroutine(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            tr = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (rr.setVerticesData(Kr.m.PositionKind, this.positions, Lr), tr && (yield)), this.normals && (rr.setVerticesData(Kr.m.NormalKind, this.normals, Lr), tr && (yield)), this.tangents && (rr.setVerticesData(Kr.m.TangentKind, this.tangents, Lr), tr && (yield)), this.uvs && (rr.setVerticesData(Kr.m.UVKind, this.uvs, Lr), tr && (yield)), this.uvs2 && (rr.setVerticesData(Kr.m.UV2Kind, this.uvs2, Lr), tr && (yield)), this.uvs3 && (rr.setVerticesData(Kr.m.UV3Kind, this.uvs3, Lr), tr && (yield)), this.uvs4 && (rr.setVerticesData(Kr.m.UV4Kind, this.uvs4, Lr), tr && (yield)), this.uvs5 && (rr.setVerticesData(Kr.m.UV5Kind, this.uvs5, Lr), tr && (yield)), this.uvs6 && (rr.setVerticesData(Kr.m.UV6Kind, this.uvs6, Lr), tr && (yield)), this.colors) {
            const pr = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            rr.setVerticesData(Kr.m.ColorKind, this.colors, Lr, pr), this.hasVertexAlpha && void 0 !== rr.hasVertexAlpha && (rr.hasVertexAlpha = !0), tr && (yield)
          }
          if (this.matricesIndices && (rr.setVerticesData(Kr.m.MatricesIndicesKind, this.matricesIndices, Lr), tr && (yield)), this.matricesWeights && (rr.setVerticesData(Kr.m.MatricesWeightsKind, this.matricesWeights, Lr), tr && (yield)), this.matricesIndicesExtra && (rr.setVerticesData(Kr.m.MatricesIndicesExtraKind, this.matricesIndicesExtra, Lr), tr && (yield)), this.matricesWeightsExtra && (rr.setVerticesData(Kr.m.MatricesWeightsExtraKind, this.matricesWeightsExtra, Lr), tr && (yield)), this.indices ? (rr.setIndices(this.indices, null, Lr), tr && (yield)) : rr.setIndices([], null), rr.hY && this.materialInfos && this.materialInfos.length > 1) {
            const Lr = rr;
            Lr.hY = [];
            for (const rr of this.materialInfos) new yr.e(rr.materialIndex, rr.verticesStart, rr.verticesCount, rr.indexStart, rr.indexCount, Lr)
          }
          return this
        }
        _update(rr, Lr, tr) {
          return this.positions && rr.updateVerticesData(Kr.m.PositionKind, this.positions, Lr, tr), this.normals && rr.updateVerticesData(Kr.m.NormalKind, this.normals, Lr, tr), this.tangents && rr.updateVerticesData(Kr.m.TangentKind, this.tangents, Lr, tr), this.uvs && rr.updateVerticesData(Kr.m.UVKind, this.uvs, Lr, tr), this.uvs2 && rr.updateVerticesData(Kr.m.UV2Kind, this.uvs2, Lr, tr), this.uvs3 && rr.updateVerticesData(Kr.m.UV3Kind, this.uvs3, Lr, tr), this.uvs4 && rr.updateVerticesData(Kr.m.UV4Kind, this.uvs4, Lr, tr), this.uvs5 && rr.updateVerticesData(Kr.m.UV5Kind, this.uvs5, Lr, tr), this.uvs6 && rr.updateVerticesData(Kr.m.UV6Kind, this.uvs6, Lr, tr), this.colors && rr.updateVerticesData(Kr.m.ColorKind, this.colors, Lr, tr), this.matricesIndices && rr.updateVerticesData(Kr.m.MatricesIndicesKind, this.matricesIndices, Lr, tr), this.matricesWeights && rr.updateVerticesData(Kr.m.MatricesWeightsKind, this.matricesWeights, Lr, tr), this.matricesIndicesExtra && rr.updateVerticesData(Kr.m.MatricesIndicesExtraKind, this.matricesIndicesExtra, Lr, tr), this.matricesWeightsExtra && rr.updateVerticesData(Kr.m.MatricesWeightsExtraKind, this.matricesWeightsExtra, Lr, tr), this.indices && rr.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length;
          const Kr = sr.k.ra[0],
            Cr = sr.k.ra[1];
          for (let br = tr; br < tr + pr; br += 3) sr.r.FromArrayToRef(rr, br, Kr), sr.r.TransformCoordinatesToRef(Kr, Lr, Cr), rr[br] = Cr.x, rr[br + 1] = Cr.y, rr[br + 2] = Cr.z
        }
        static _TransformVector3Normals(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length;
          const Kr = sr.k.ra[0],
            Cr = sr.k.ra[1];
          for (let br = tr; br < tr + pr; br += 3) sr.r.FromArrayToRef(rr, br, Kr), sr.r.TransformNormalToRef(Kr, Lr, Cr), rr[br] = Cr.x, rr[br + 1] = Cr.y, rr[br + 2] = Cr.z
        }
        static _TransformVector4Normals(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length;
          const Kr = sr.k.Vector4[0],
            Cr = sr.k.Vector4[1];
          for (let br = tr; br < tr + pr; br += 4) sr.u.FromArrayToRef(rr, br, Kr), sr.u.TransformNormalToRef(Kr, Lr, Cr), rr[br] = Cr.x, rr[br + 1] = Cr.y, rr[br + 2] = Cr.z, rr[br + 3] = Cr.w
        }
        static _FlipFaces(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr.length;
          for (let pr = Lr; pr < Lr + tr; pr += 3) {
            const Lr = rr[pr + 1];
            rr[pr + 1] = rr[pr + 2], rr[pr + 2] = Lr
          }
        }
        transform(Lr) {
          const tr = Lr.determinant() < 0;
          return this.positions && rr._TransformVector3Coordinates(this.positions, Lr), this.normals && rr._TransformVector3Normals(this.normals, Lr), this.tangents && rr._TransformVector4Normals(this.tangents, Lr), tr && this.indices && rr._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const Lr = [];
          for (const tr of this.materialInfos) {
            const pr = new rr;
            if (this.positions && (pr.positions = this.positions.slice(3 * tr.verticesStart, 3 * (tr.verticesCount + tr.verticesStart))), this.normals && (pr.normals = this.normals.slice(3 * tr.verticesStart, 3 * (tr.verticesCount + tr.verticesStart))), this.tangents && (pr.tangents = this.tangents.slice(4 * tr.verticesStart, 4 * (tr.verticesCount + tr.verticesStart))), this.colors && (pr.colors = this.colors.slice(4 * tr.verticesStart, 4 * (tr.verticesCount + tr.verticesStart))), this.uvs && (pr.uvs = this.uvs.slice(2 * tr.verticesStart, 2 * (tr.verticesCount + tr.verticesStart))), this.uvs2 && (pr.uvs2 = this.uvs2.slice(2 * tr.verticesStart, 2 * (tr.verticesCount + tr.verticesStart))), this.uvs3 && (pr.uvs3 = this.uvs3.slice(2 * tr.verticesStart, 2 * (tr.verticesCount + tr.verticesStart))), this.uvs4 && (pr.uvs4 = this.uvs4.slice(2 * tr.verticesStart, 2 * (tr.verticesCount + tr.verticesStart))), this.uvs5 && (pr.uvs5 = this.uvs5.slice(2 * tr.verticesStart, 2 * (tr.verticesCount + tr.verticesStart))), this.uvs6 && (pr.uvs6 = this.uvs6.slice(2 * tr.verticesStart, 2 * (tr.verticesCount + tr.verticesStart))), this.matricesIndices && (pr.matricesIndices = this.matricesIndices.slice(4 * tr.verticesStart, 4 * (tr.verticesCount + tr.verticesStart))), this.matricesIndicesExtra && (pr.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * tr.verticesStart, 4 * (tr.verticesCount + tr.verticesStart))), this.matricesWeights && (pr.matricesWeights = this.matricesWeights.slice(4 * tr.verticesStart, 4 * (tr.verticesCount + tr.verticesStart))), this.matricesWeightsExtra && (pr.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * tr.verticesStart, 4 * (tr.verticesCount + tr.verticesStart))), this.indices) {
              pr.indices = [];
              for (let rr = tr.indexStart; rr < tr.indexStart + tr.indexCount; rr++) pr.indices.push(this.indices[rr] - tr.verticesStart)
            }
            const sr = new qr;
            sr.indexStart = 0, sr.indexCount = pr.indices ? pr.indices.length : 0, sr.materialIndex = tr.materialIndex, sr.verticesStart = 0, sr.verticesCount = (pr.positions ? pr.positions.length : 0) / 3, pr.materialInfos = [sr], Lr.push(pr)
          }
          return Lr
        }
        merge(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const Kr = Array.isArray(rr) ? rr.map((rr => ({
            vertexData: rr
          }))) : [{
            vertexData: rr
          }];
          return (0, Rr.k)(this._mergeCoroutine(void 0, Kr, Lr, !1, tr, pr, sr))
        }* _mergeCoroutine(Lr, tr) {
          let pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            sr = arguments.length > 3 ? arguments[3] : void 0,
            Cr = arguments.length > 4 ? arguments[4] : void 0,
            br = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            kr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let Sr = tr.map((rr => rr.vertexData)),
            Rr = this;
          if (kr)
            for (const rr of Sr) rr && (rr._validate(), !this.normals && rr.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && rr.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && rr.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && rr.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && rr.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && rr.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && rr.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && rr.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && rr.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && rr.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && rr.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && rr.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && rr.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const rr of Sr)
            if (rr)
              if (kr) this.normals && !rr.normals && (rr.normals = new Float32Array(rr.positions.length)), this.tangents && !rr.tangents && (rr.tangents = new Float32Array(rr.positions.length / 3 * 4)), this.uvs && !rr.uvs && (rr.uvs = new Float32Array(rr.positions.length / 3 * 2)), this.uvs2 && !rr.uvs2 && (rr.uvs2 = new Float32Array(rr.positions.length / 3 * 2)), this.uvs3 && !rr.uvs3 && (rr.uvs3 = new Float32Array(rr.positions.length / 3 * 2)), this.uvs4 && !rr.uvs4 && (rr.uvs4 = new Float32Array(rr.positions.length / 3 * 2)), this.uvs5 && !rr.uvs5 && (rr.uvs5 = new Float32Array(rr.positions.length / 3 * 2)), this.uvs6 && !rr.uvs6 && (rr.uvs6 = new Float32Array(rr.positions.length / 3 * 2)), this.colors && !rr.colors && (rr.colors = new Float32Array(rr.positions.length / 3 * 4), rr.colors.fill(1)), this.matricesIndices && !rr.matricesIndices && (rr.matricesIndices = new Float32Array(rr.positions.length / 3 * 4)), this.matricesWeights && !rr.matricesWeights && (rr.matricesWeights = new Float32Array(rr.positions.length / 3 * 4)), this.matricesIndicesExtra && !rr.matricesIndicesExtra && (rr.matricesIndicesExtra = new Float32Array(rr.positions.length / 3 * 4)), this.matricesWeightsExtra && !rr.matricesWeightsExtra && (rr.matricesWeightsExtra = new Float32Array(rr.positions.length / 3 * 4));
              else if (rr._validate(), !this.normals !== !rr.normals || !this.tangents !== !rr.tangents || !this.uvs !== !rr.uvs || !this.uvs2 !== !rr.uvs2 || !this.uvs3 !== !rr.uvs3 || !this.uvs4 !== !rr.uvs4 || !this.uvs5 !== !rr.uvs5 || !this.uvs6 !== !rr.uvs6 || !this.colors !== !rr.colors || !this.matricesIndices !== !rr.matricesIndices || !this.matricesWeights !== !rr.matricesWeights || !this.matricesIndicesExtra !== !rr.matricesIndicesExtra || !this.matricesWeightsExtra !== !rr.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (br) {
            let rr, pr = 0,
              sr = 0;
            const Kr = [];
            let Cr = null;
            const br = [];
            for (const tr of this.splitBasedOnMaterialID()) br.push({
              vertexData: tr,
              transform: Lr
            });
            for (const Lr of tr)
              if (Lr.vertexData)
                for (const rr of Lr.vertexData.splitBasedOnMaterialID()) br.push({
                  vertexData: rr,
                  transform: Lr.transform
                });
            br.sort(((rr, Lr) => {
              const tr = rr.vertexData.materialInfos ? rr.vertexData.materialInfos[0].materialIndex : 0,
                pr = Lr.vertexData.materialInfos ? Lr.vertexData.materialInfos[0].materialIndex : 0;
              return tr > pr ? 1 : tr === pr ? 0 : -1
            }));
            for (const Lr of br) {
              const tr = Lr.vertexData;
              if (rr = tr.materialInfos ? tr.materialInfos[0].materialIndex : 0, Cr && Cr.materialIndex === rr) Cr.indexCount += tr.indices.length, Cr.verticesCount += tr.positions.length / 3;
              else {
                const Lr = new qr;
                Lr.materialIndex = rr, Lr.indexStart = pr, Lr.indexCount = tr.indices.length, Lr.verticesStart = sr, Lr.verticesCount = tr.positions.length / 3, Kr.push(Lr), Cr = Lr
              }
              pr += tr.indices.length, sr += tr.positions.length / 3
            }
            const kr = br.splice(0, 1)[0];
            Rr = kr.vertexData, Lr = kr.transform, Sr = br.map((rr => rr.vertexData)), tr = br, this.materialInfos = Kr
          }
          const Nr = Sr.reduce(((rr, Lr) => rr + (Lr.indices?.length ?? 0)), Rr.indices?.length ?? 0);
          let yr = Cr || Sr.some((rr => rr.indices === Rr.indices)) ? Rr.indices?.slice() : Rr.indices;
          if (Nr > 0) {
            let Kr = yr?.length ?? 0;
            if (yr || (yr = new Array(Nr)), yr.length !== Nr) {
              if (Array.isArray(yr)) yr.length = Nr;
              else {
                const rr = pr || yr instanceof Uint32Array ? new Uint32Array(Nr) : new Uint16Array(Nr);
                rr.set(yr), yr = rr
              }
              Lr && Lr.determinant() < 0 && rr._FlipFaces(yr, 0, Kr)
            }
            let Cr = Rr.positions ? Rr.positions.length / 3 : 0;
            for (const {
                vertexData: Lr,
                transform: pr
              }
              of tr)
              if (Lr.indices) {
                for (let rr = 0; rr < Lr.indices.length; rr++) yr[Kr + rr] = Lr.indices[rr] + Cr;
                pr && pr.determinant() < 0 && rr._FlipFaces(yr, Kr, Lr.indices.length), Cr += Lr.positions.length / 3, Kr += Lr.indices.length, sr && (yield)
              }
          }
          return this.indices = yr, this.positions = rr._MergeElement(Kr.m.PositionKind, Rr.positions, Lr, tr.map((rr => [rr.vertexData.positions, rr.transform]))), sr && (yield), Rr.normals && (this.normals = rr._MergeElement(Kr.m.NormalKind, Rr.normals, Lr, tr.map((rr => [rr.vertexData.normals, rr.transform]))), sr && (yield)), Rr.tangents && (this.tangents = rr._MergeElement(Kr.m.TangentKind, Rr.tangents, Lr, tr.map((rr => [rr.vertexData.tangents, rr.transform]))), sr && (yield)), Rr.uvs && (this.uvs = rr._MergeElement(Kr.m.UVKind, Rr.uvs, Lr, tr.map((rr => [rr.vertexData.uvs, rr.transform]))), sr && (yield)), Rr.uvs2 && (this.uvs2 = rr._MergeElement(Kr.m.UV2Kind, Rr.uvs2, Lr, tr.map((rr => [rr.vertexData.uvs2, rr.transform]))), sr && (yield)), Rr.uvs3 && (this.uvs3 = rr._MergeElement(Kr.m.UV3Kind, Rr.uvs3, Lr, tr.map((rr => [rr.vertexData.uvs3, rr.transform]))), sr && (yield)), Rr.uvs4 && (this.uvs4 = rr._MergeElement(Kr.m.UV4Kind, Rr.uvs4, Lr, tr.map((rr => [rr.vertexData.uvs4, rr.transform]))), sr && (yield)), Rr.uvs5 && (this.uvs5 = rr._MergeElement(Kr.m.UV5Kind, Rr.uvs5, Lr, tr.map((rr => [rr.vertexData.uvs5, rr.transform]))), sr && (yield)), Rr.uvs6 && (this.uvs6 = rr._MergeElement(Kr.m.UV6Kind, Rr.uvs6, Lr, tr.map((rr => [rr.vertexData.uvs6, rr.transform]))), sr && (yield)), Rr.colors && (this.colors = rr._MergeElement(Kr.m.ColorKind, Rr.colors, Lr, tr.map((rr => [rr.vertexData.colors, rr.transform]))), (void 0 !== Rr.hasVertexAlpha || tr.some((rr => void 0 !== rr.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = Rr.hasVertexAlpha || tr.some((rr => rr.vertexData.hasVertexAlpha))), sr && (yield)), Rr.matricesIndices && (this.matricesIndices = rr._MergeElement(Kr.m.MatricesIndicesKind, Rr.matricesIndices, Lr, tr.map((rr => [rr.vertexData.matricesIndices, rr.transform]))), sr && (yield)), Rr.matricesWeights && (this.matricesWeights = rr._MergeElement(Kr.m.MatricesWeightsKind, Rr.matricesWeights, Lr, tr.map((rr => [rr.vertexData.matricesWeights, rr.transform]))), sr && (yield)), Rr.matricesIndicesExtra && (this.matricesIndicesExtra = rr._MergeElement(Kr.m.MatricesIndicesExtraKind, Rr.matricesIndicesExtra, Lr, tr.map((rr => [rr.vertexData.matricesIndicesExtra, rr.transform]))), sr && (yield)), Rr.matricesWeightsExtra && (this.matricesWeightsExtra = rr._MergeElement(Kr.m.MatricesWeightsExtraKind, Rr.matricesWeightsExtra, Lr, tr.map((rr => [rr.vertexData.matricesWeightsExtra, rr.transform])))), this
        }
        static _MergeElement(Lr, tr, pr, sr) {
          const Cr = sr.filter((rr => null !== rr[0] && void 0 !== rr[0]));
          if (!tr && 0 == Cr.length) return tr;
          if (!tr) return this._MergeElement(Lr, Cr[0][0], Cr[0][1], Cr.slice(1));
          const br = Cr.reduce(((rr, Lr) => rr + Lr[0].length), tr.length),
            kr = Lr === Kr.m.PositionKind ? rr._TransformVector3Coordinates : Lr === Kr.m.NormalKind ? rr._TransformVector3Normals : Lr === Kr.m.TangentKind ? rr._TransformVector4Normals : () => {};
          if (tr instanceof Float32Array) {
            const rr = new Float32Array(br);
            rr.set(tr), pr && kr(rr, pr, 0, tr.length);
            let Lr = tr.length;
            for (const [tr, pr] of Cr) rr.set(tr, Lr), pr && kr(rr, pr, Lr, tr.length), Lr += tr.length;
            return rr
          } {
            const rr = new Array(br);
            for (let pr = 0; pr < tr.length; pr++) rr[pr] = tr[pr];
            pr && kr(rr, pr, 0, tr.length);
            let Lr = tr.length;
            for (const [tr, pr] of Cr) {
              for (let pr = 0; pr < tr.length; pr++) rr[Lr + pr] = tr[pr];
              pr && kr(rr, pr, Lr, tr.length), Lr += tr.length
            }
            return rr
          }
        }
        _validate() {
          if (!this.positions) throw new Nr.k("Positions are required", Nr.i.MeshInvalidPositionsError);
          const rr = (rr, Lr) => {
              const tr = (0, Kr.k)(rr);
              if (Lr.length % tr !== 0) throw new Error("The " + rr + "s array count must be a multiple of " + tr);
              return Lr.length / tr
            },
            Lr = rr(Kr.m.PositionKind, this.positions),
            tr = (tr, pr) => {
              const sr = rr(tr, pr);
              if (sr !== Lr) throw new Error("The " + tr + "s element count (" + sr + ") does not match the positions count (" + Lr + ")")
            };
          this.normals && tr(Kr.m.NormalKind, this.normals), this.tangents && tr(Kr.m.TangentKind, this.tangents), this.uvs && tr(Kr.m.UVKind, this.uvs), this.uvs2 && tr(Kr.m.UV2Kind, this.uvs2), this.uvs3 && tr(Kr.m.UV3Kind, this.uvs3), this.uvs4 && tr(Kr.m.UV4Kind, this.uvs4), this.uvs5 && tr(Kr.m.UV5Kind, this.uvs5), this.uvs6 && tr(Kr.m.UV6Kind, this.uvs6), this.colors && tr(Kr.m.ColorKind, this.colors), this.matricesIndices && tr(Kr.m.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && tr(Kr.m.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && tr(Kr.m.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && tr(Kr.m.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const Lr = this.serialize();
          return rr.Parse(Lr)
        }
        serialize() {
          const rr = {};
          if (this.positions && (rr.positions = Array.from(this.positions)), this.normals && (rr.normals = Array.from(this.normals)), this.tangents && (rr.tangents = Array.from(this.tangents)), this.uvs && (rr.uvs = Array.from(this.uvs)), this.uvs2 && (rr.uvs2 = Array.from(this.uvs2)), this.uvs3 && (rr.uvs3 = Array.from(this.uvs3)), this.uvs4 && (rr.uvs4 = Array.from(this.uvs4)), this.uvs5 && (rr.uvs5 = Array.from(this.uvs5)), this.uvs6 && (rr.uvs6 = Array.from(this.uvs6)), this.colors && (rr.colors = Array.from(this.colors), rr.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (rr.matricesIndices = Array.from(this.matricesIndices), rr.matricesIndicesExpanded = !0), this.matricesWeights && (rr.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (rr.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), rr.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (rr.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), rr.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            rr.materialInfos = [];
            for (const Lr of this.materialInfos) {
              const tr = {
                indexStart: Lr.indexStart,
                indexCount: Lr.indexCount,
                materialIndex: Lr.materialIndex,
                verticesStart: Lr.verticesStart,
                verticesCount: Lr.verticesCount
              };
              rr.materialInfos.push(tr)
            }
          }
          return rr
        }
        static ExtractFromMesh(Lr, tr, pr) {
          return rr._ExtractFrom(Lr, tr, pr)
        }
        static ExtractFromGeometry(Lr, tr, pr) {
          return rr._ExtractFrom(Lr, tr, pr)
        }
        static _ExtractFrom(Lr, tr, pr) {
          const sr = new rr;
          if (Lr.isVerticesDataPresent(Kr.m.PositionKind) && (sr.positions = Lr.getVerticesData(Kr.m.PositionKind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.NormalKind) && (sr.normals = Lr.getVerticesData(Kr.m.NormalKind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.TangentKind) && (sr.tangents = Lr.getVerticesData(Kr.m.TangentKind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.UVKind) && (sr.uvs = Lr.getVerticesData(Kr.m.UVKind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.UV2Kind) && (sr.uvs2 = Lr.getVerticesData(Kr.m.UV2Kind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.UV3Kind) && (sr.uvs3 = Lr.getVerticesData(Kr.m.UV3Kind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.UV4Kind) && (sr.uvs4 = Lr.getVerticesData(Kr.m.UV4Kind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.UV5Kind) && (sr.uvs5 = Lr.getVerticesData(Kr.m.UV5Kind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.UV6Kind) && (sr.uvs6 = Lr.getVerticesData(Kr.m.UV6Kind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.ColorKind)) {
            const rr = Lr.geometry || Lr,
              Cr = rr.getVertexBuffer(Kr.m.ColorKind),
              br = rr.getVerticesData(Kr.m.ColorKind, tr, pr);
            if (3 === Cr.getSize()) {
              const rr = new Float32Array(4 * br.length / 3);
              for (let Lr = 0, tr = 0; Lr < br.length; Lr += 3, tr += 4) rr[tr] = br[Lr], rr[tr + 1] = br[Lr + 1], rr[tr + 2] = br[Lr + 2], rr[tr + 3] = 1;
              sr.colors = rr
            } else {
              if (4 !== Cr.getSize()) throw new Error(`Unexpected number of color components: ${Cr.getSize()}`);
              sr.colors = br
            }
          }
          return Lr.isVerticesDataPresent(Kr.m.MatricesIndicesKind) && (sr.matricesIndices = Lr.getVerticesData(Kr.m.MatricesIndicesKind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.MatricesWeightsKind) && (sr.matricesWeights = Lr.getVerticesData(Kr.m.MatricesWeightsKind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.MatricesIndicesExtraKind) && (sr.matricesIndicesExtra = Lr.getVerticesData(Kr.m.MatricesIndicesExtraKind, tr, pr)), Lr.isVerticesDataPresent(Kr.m.MatricesWeightsExtraKind) && (sr.matricesWeightsExtra = Lr.getVerticesData(Kr.m.MatricesWeightsExtraKind, tr, pr)), sr.indices = Lr.zKr(tr, pr), sr
        }
        static CreateRibbon(rr) {
          throw (0, Cr.k)("ribbonBuilder")
        }
        static CreateBox(rr) {
          throw (0, Cr.k)("boxBuilder")
        }
        static CreateTiledBox(rr) {
          throw (0, Cr.k)("tiledBoxBuilder")
        }
        static CreateTiledPlane(rr) {
          throw (0, Cr.k)("tiledPlaneBuilder")
        }
        static CreateSphere(rr) {
          throw (0, Cr.k)("sphereBuilder")
        }
        static CreateCylinder(rr) {
          throw (0, Cr.k)("cylinderBuilder")
        }
        static CreateTorus(rr) {
          throw (0, Cr.k)("torusBuilder")
        }
        static CreateLineSystem(rr) {
          throw (0, Cr.k)("linesBuilder")
        }
        static CreateDashedLines(rr) {
          throw (0, Cr.k)("linesBuilder")
        }
        static CreateGround(rr) {
          throw (0, Cr.k)("groundBuilder")
        }
        static CreateTiledGround(rr) {
          throw (0, Cr.k)("groundBuilder")
        }
        static CreateGroundFromHeightMap(rr) {
          throw (0, Cr.k)("groundBuilder")
        }
        static CreatePlane(rr) {
          throw (0, Cr.k)("planeBuilder")
        }
        static CreateDisc(rr) {
          throw (0, Cr.k)("discBuilder")
        }
        static CreatePolygon(rr, Lr, tr, pr, sr, Kr, br) {
          throw (0, Cr.k)("polygonBuilder")
        }
        static CreateIcoSphere(rr) {
          throw (0, Cr.k)("icoSphereBuilder")
        }
        static CreatePolyhedron(rr) {
          throw (0, Cr.k)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || sr.r.Up();
          throw (0, Cr.k)("capsuleBuilder")
        }
        static CreateTorusKnot(rr) {
          throw (0, Cr.k)("torusKnotBuilder")
        }
        static ComputeNormals(rr, Lr, tr, pr) {
          let Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr = !1,
            ur = !1,
            Hr = !1,
            Er = !1,
            Yr = 1,
            Fr = 0,
            ir = null;
          pr && (fr = !!pr.facetNormals, ur = !!pr.facetPositions, Hr = !!pr.facetPartitioning, Yr = !0 === pr.useRightHandedSystem ? -1 : 1, Fr = pr.ratio || 0, Er = !!pr.depthSort, ir = pr.distanceTo, Er && void 0 === ir && (ir = sr.r.Zero()));
          let nr = 0,
            Dr = 0,
            Tr = 0,
            Jr = 0;
          for (Hr && pr && pr.bbSize && (nr = pr.subDiv.X * Fr / pr.bbSize.x, Dr = pr.subDiv.Y * Fr / pr.bbSize.y, Tr = pr.subDiv.Z * Fr / pr.bbSize.z, Jr = pr.subDiv.max * pr.subDiv.max, pr.facetPartitioning.length = 0), Kr = 0; Kr < rr.length; Kr++) tr[Kr] = 0;
          const Wr = Lr.length / 3 | 0;
          for (Kr = 0; Kr < Wr; Kr++) {
            if (er = 3 * Lr[3 * Kr], Zr = er + 1, vr = er + 2, wr = 3 * Lr[3 * Kr + 1], xr = wr + 1, jr = wr + 2, gr = 3 * Lr[3 * Kr + 2], cr = gr + 1, lr = gr + 2, Cr = rr[er] - rr[wr], br = rr[Zr] - rr[xr], kr = rr[vr] - rr[jr], Sr = rr[gr] - rr[wr], Rr = rr[cr] - rr[xr], Nr = rr[lr] - rr[jr], yr = Yr * (br * Nr - kr * Rr), qr = Yr * (kr * Sr - Cr * Nr), Br = Yr * (Cr * Rr - br * Sr), ar = Math.sqrt(yr * yr + qr * qr + Br * Br), ar = 0 === ar ? 1 : ar, yr /= ar, qr /= ar, Br /= ar, fr && pr && (pr.facetNormals[Kr].x = yr, pr.facetNormals[Kr].y = qr, pr.facetNormals[Kr].z = Br), ur && pr && (pr.facetPositions[Kr].x = (rr[er] + rr[wr] + rr[gr]) / 3, pr.facetPositions[Kr].y = (rr[Zr] + rr[xr] + rr[cr]) / 3, pr.facetPositions[Kr].z = (rr[vr] + rr[jr] + rr[lr]) / 3), Hr && pr) {
              const Lr = Math.floor((pr.facetPositions[Kr].x - pr.bInfo.minimum.x * Fr) * nr),
                tr = Math.floor((pr.facetPositions[Kr].y - pr.bInfo.minimum.y * Fr) * Dr),
                sr = Math.floor((pr.facetPositions[Kr].z - pr.bInfo.minimum.z * Fr) * Tr),
                Cr = Math.floor((rr[er] - pr.bInfo.minimum.x * Fr) * nr),
                br = Math.floor((rr[Zr] - pr.bInfo.minimum.y * Fr) * Dr),
                kr = Math.floor((rr[vr] - pr.bInfo.minimum.z * Fr) * Tr),
                Sr = Math.floor((rr[wr] - pr.bInfo.minimum.x * Fr) * nr),
                Rr = Math.floor((rr[xr] - pr.bInfo.minimum.y * Fr) * Dr),
                Nr = Math.floor((rr[jr] - pr.bInfo.minimum.z * Fr) * Tr),
                yr = Math.floor((rr[gr] - pr.bInfo.minimum.x * Fr) * nr),
                qr = Math.floor((rr[cr] - pr.bInfo.minimum.y * Fr) * Dr),
                Br = Math.floor((rr[lr] - pr.bInfo.minimum.z * Fr) * Tr),
                ar = Cr + pr.subDiv.max * br + Jr * kr,
                fr = Sr + pr.subDiv.max * Rr + Jr * Nr,
                ur = yr + pr.subDiv.max * qr + Jr * Br,
                Hr = Lr + pr.subDiv.max * tr + Jr * sr;
              pr.facetPartitioning[Hr] = pr.facetPartitioning[Hr] ? pr.facetPartitioning[Hr] : [], pr.facetPartitioning[ar] = pr.facetPartitioning[ar] ? pr.facetPartitioning[ar] : [], pr.facetPartitioning[fr] = pr.facetPartitioning[fr] ? pr.facetPartitioning[fr] : [], pr.facetPartitioning[ur] = pr.facetPartitioning[ur] ? pr.facetPartitioning[ur] : [], pr.facetPartitioning[ar].push(Kr), fr != ar && pr.facetPartitioning[fr].push(Kr), ur != fr && ur != ar && pr.facetPartitioning[ur].push(Kr), Hr != ar && Hr != fr && Hr != ur && pr.facetPartitioning[Hr].push(Kr)
            }
            if (Er && pr && pr.facetPositions) {
              const rr = pr.depthSortedFacets[Kr];
              rr.ind = 3 * Kr, rr.sqDistance = sr.r.DistanceSquared(pr.facetPositions[Kr], ir)
            }
            tr[er] += yr, tr[Zr] += qr, tr[vr] += Br, tr[wr] += yr, tr[xr] += qr, tr[jr] += Br, tr[gr] += yr, tr[cr] += qr, tr[lr] += Br
          }
          for (Kr = 0; Kr < tr.length / 3; Kr++) yr = tr[3 * Kr], qr = tr[3 * Kr + 1], Br = tr[3 * Kr + 2], ar = Math.sqrt(yr * yr + qr * qr + Br * Br), ar = 0 === ar ? 1 : ar, yr /= ar, qr /= ar, Br /= ar, tr[3 * Kr] = yr, tr[3 * Kr + 1] = qr, tr[3 * Kr + 2] = Br
        }
        static _ComputeSides(Lr, tr, pr, Kr, Cr, br, kr) {
          const Sr = pr.length,
            Rr = Kr.length;
          let Nr, yr;
          switch (Lr = Lr || rr.DEFAULTSIDE) {
            case rr.FRONTSIDE:
              break;
            case rr.BACKSIDE:
              for (Nr = 0; Nr < Sr; Nr += 3) {
                const rr = pr[Nr];
                pr[Nr] = pr[Nr + 2], pr[Nr + 2] = rr
              }
              for (yr = 0; yr < Rr; yr++) Kr[yr] = -Kr[yr];
              break;
            case rr.DOUBLESIDE: {
              const rr = tr.length,
                Lr = rr / 3;
              for (let pr = 0; pr < rr; pr++) tr[rr + pr] = tr[pr];
              for (Nr = 0; Nr < Sr; Nr += 3) pr[Nr + Sr] = pr[Nr + 2] + Lr, pr[Nr + 1 + Sr] = pr[Nr + 1] + Lr, pr[Nr + 2 + Sr] = pr[Nr] + Lr;
              for (yr = 0; yr < Rr; yr++) Kr[Rr + yr] = -Kr[yr];
              const qr = Cr.length;
              let Br;
              for (Br = 0; Br < qr; Br++) Cr[Br + qr] = Cr[Br];
              for (br = br || new sr.u(0, 0, 1, 1), kr = kr || new sr.u(0, 0, 1, 1), Br = 0, Nr = 0; Nr < qr / 2; Nr++) Cr[Br] = br.x + (br.z - br.x) * Cr[Br], Cr[Br + 1] = br.y + (br.w - br.y) * Cr[Br + 1], Cr[Br + qr] = kr.x + (kr.z - kr.x) * Cr[Br + qr], Cr[Br + qr + 1] = kr.y + (kr.w - kr.y) * Cr[Br + qr + 1], Br += 2;
              break
            }
          }
        }
        static Parse(Lr) {
          const tr = new rr,
            pr = Lr.positions;
          pr && tr.set(pr, Kr.m.PositionKind);
          const sr = Lr.normals;
          sr && tr.set(sr, Kr.m.NormalKind);
          const Cr = Lr.tangents;
          Cr && tr.set(Cr, Kr.m.TangentKind);
          const kr = Lr.uvs;
          kr && tr.set(kr, Kr.m.UVKind);
          const Sr = Lr.uvs2;
          Sr && tr.set(Sr, Kr.m.UV2Kind);
          const Rr = Lr.uvs3;
          Rr && tr.set(Rr, Kr.m.UV3Kind);
          const Nr = Lr.uvs4;
          Nr && tr.set(Nr, Kr.m.UV4Kind);
          const yr = Lr.uvs5;
          yr && tr.set(yr, Kr.m.UV5Kind);
          const Br = Lr.uvs6;
          Br && tr.set(Br, Kr.m.UV6Kind);
          const ar = Lr.colors;
          ar && (tr.set(br.f.CheckColors4(ar, pr.length / 3), Kr.m.ColorKind), void 0 !== Lr.hasVertexAlpha && (tr.hasVertexAlpha = Lr.hasVertexAlpha));
          const er = Lr.matricesIndices;
          er && tr.set(er, Kr.m.MatricesIndicesKind);
          const Zr = Lr.matricesWeights;
          Zr && tr.set(Zr, Kr.m.MatricesWeightsKind);
          const vr = Lr.indices;
          vr && (tr.indices = vr);
          const wr = Lr.materialInfos;
          if (wr) {
            tr.materialInfos = [];
            for (const rr of wr) {
              const Lr = new qr;
              Lr.indexCount = rr.indexCount, Lr.indexStart = rr.indexStart, Lr.verticesCount = rr.verticesCount, Lr.verticesStart = rr.verticesStart, Lr.materialIndex = rr.materialIndex, tr.materialInfos.push(Lr)
            }
          }
          return tr
        }
        static ImportVertexData(Lr, tr) {
          const pr = rr.Parse(Lr);
          tr.setAllVerticesData(pr, Lr.updatable)
        }
      }, (() => {
        const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lr = [Sr.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], tr = [Sr.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Br = [Sr.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], ar = [Sr.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, pr.h)(rr, null, Lr, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: rr => "_TransformVector3Coordinates" in rr,
            get: rr => rr._TransformVector3Coordinates
          },
          metadata: sr
        }, null, er), (0, pr.h)(rr, null, tr, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: rr => "_TransformVector3Normals" in rr,
            get: rr => rr._TransformVector3Normals
          },
          metadata: sr
        }, null, er), (0, pr.h)(rr, null, Br, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: rr => "_TransformVector4Normals" in rr,
            get: rr => rr._TransformVector4Normals
          },
          metadata: sr
        }, null, er), (0, pr.h)(rr, null, ar, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: rr => "_FlipFaces" in rr,
            get: rr => rr._FlipFaces
          },
          metadata: sr
        }, null, er), sr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sr
        })
      })(), rr.FRONTSIDE = ((0, pr.j)(rr, er), 0), rr.BACKSIDE = 1, rr.DOUBLESIDE = 2, rr.DEFAULTSIDE = 0, rr._UniqueIdGenerator = 0, rr
    })()
  },
  43258: (rr, Lr, tr) => {
    var pr = tr(39282),
      sr = tr(41029),
      Kr = tr(43092),
      Cr = tr(43186),
      br = tr(42911);
    const kr = "bakedVertexAnimationSettingsInstanced";

    function Sr(rr) {
      const Lr = rr.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return Lr instanceof Float32Array || Lr instanceof Uint16Array
    }

    function Rr(rr, Lr, tr, pr) {
      tr.ILr(Number.POSITIVE_INFINITY), pr.ILr(Number.NEGATIVE_INFINITY);
      for (let sr = 0; sr < 3 * Lr; sr += 3) {
        const Lr = rr[sr],
          Kr = rr[sr + 1],
          Cr = rr[sr + 2];
        Lr < tr.x && (tr.x = Lr), Kr < tr.y && (tr.y = Kr), Cr < tr.z && (tr.z = Cr), Lr > pr.x && (pr.x = Lr), Kr > pr.y && (pr.y = Kr), Cr > pr.z && (pr.z = Cr)
      }
    }

    function Nr(rr, Lr, tr) {
      tr && (rr.x -= rr.x * tr.x + tr.y, rr.y -= rr.y * tr.x + tr.y, rr.z -= rr.z * tr.x + tr.y, Lr.x += Lr.x * tr.x + tr.y, Lr.y += Lr.y * tr.x + tr.y, Lr.z += Lr.z * tr.x + tr.y)
    }

    function yr(rr, Lr, tr, sr, Kr) {
      const Cr = pr.k.ra[7],
        br = pr.k.ra[8];
      for (let kr = 0; kr < 2; ++kr)
        for (let Sr = 0; Sr < 2; ++Sr)
          for (let Rr = 0; Rr < 2; ++Rr) Cr.set(kr ? Lr.x : rr.x, Sr ? Lr.y : rr.y, Rr ? Lr.z : rr.z), pr.r.TransformCoordinatesToRef(Cr, tr, br), sr.minimizeInPlace(br), Kr.maximizeInPlace(br)
    }

    function qr(rr, Lr, tr, sr, Kr) {
      const Cr = pr.k.ra[7];
      for (let br = 0; br < 3 * Lr; br += 3) pr.r.TransformCoordinatesFromFloatsToRef(rr[br], rr[br + 1], rr[br + 2], tr, Cr), sr.minimizeInPlace(Cr), Kr.maximizeInPlace(Cr)
    }
    let Br = !1;
    Br || (Br = !0, Cr.c.prototype.thinInstanceAdd = function(rr) {
      let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.rM().zB().getCaps().instancedArrays) return sr.b.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(rr) ? rr.length : 1);
      const tr = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(rr))
        for (let pr = 0; pr < rr.length; ++pr) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, rr[pr], pr === rr.length - 1 && Lr);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, rr, Lr);
      return tr
    }, Cr.c.prototype.thinInstanceAddSelf = function() {
      let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(pr.c.IdentityReadOnly, rr)
    }, Cr.c.prototype.thinInstanceRegisterAttribute = function(rr, Lr) {
      rr === br.m.ColorKind && (rr = br.m.ColorInstanceKind), this.removeVerticesData(rr), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[rr] = Lr, this._userThinInstanceBuffersStorage.sizes[rr] = Lr * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[rr] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[rr]), this._userThinInstanceBuffersStorage.vertexBuffers[rr] = new br.m(this.zB(), this._userThinInstanceBuffersStorage.data[rr], rr, !0, !1, Lr, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[rr])
    }, Cr.c.prototype.thinInstanceSetMatrixAt = function(rr, Lr) {
      let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || rr >= this._thinInstanceDataStorage.instancesCount) return !1;
      const pr = this._thinInstanceDataStorage.matrixData;
      return Lr.copyToArray(pr, 16 * rr), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[rr] = Lr), tr && (this.Rtr("matrix"), this.sa || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, Cr.c.prototype.thinInstanceSetAttributeAt = function(rr, Lr, tr) {
      let pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return rr === br.m.ColorKind && (rr = br.m.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[rr] || Lr >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(rr, 0), this._userThinInstanceBuffersStorage.data[rr].set(tr, Lr * this._userThinInstanceBuffersStorage.strides[rr]), pr && this.Rtr(rr), !0)
    }, Object.defineProperty(Cr.c.prototype, "VLr", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(rr) {
        const Lr = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        rr <= (Lr ? Lr.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = rr)
      },
      enumerable: !0,
      configurable: !0
    }), Cr.c.prototype._thinInstanceCreateMatrixBuffer = function(rr, Lr) {
      let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const pr = new br.e(this.zB(), Lr, !tr, 16, !1, !0);
      for (let sr = 0; sr < 4; sr++) this.setVerticesBuffer(pr.createVertexBuffer(rr + sr, 4 * sr, 4));
      return pr
    }, Cr.c.prototype.atr = function(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (tr = tr || 16, "matrix" === rr) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Lr ? Lr.length : 32 * tr, this._thinInstanceDataStorage.matrixData = Lr, this._thinInstanceDataStorage.worldMatrices = null, null !== Lr ? (this._thinInstanceDataStorage.instancesCount = Lr.length / tr, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Lr, pr), this.sa || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.sa || this.refreshBoundingInfo());
      else if ("previousMatrix" === rr) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = Lr, null !== Lr && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Lr, pr));
      else if ("splatIndex" === rr && Lr) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = Lr.length / tr, this._userThinInstanceBuffersStorage.data[rr] = Lr, this._userThinInstanceBuffersStorage.strides[rr] = tr, this._userThinInstanceBuffersStorage.sizes[rr] = Lr.length;
        const pr = new br.e(this.zB(), Lr, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = pr;
        for (let Lr = 0; Lr < 4; Lr++) this.setVerticesBuffer(pr.createVertexBuffer(rr + Lr, 4 * Lr, 4))
      } else rr === br.m.ColorKind && (rr = br.m.ColorInstanceKind), null === Lr ? this._userThinInstanceBuffersStorage?.data[rr] && (this.removeVerticesData(rr), delete this._userThinInstanceBuffersStorage.data[rr], delete this._userThinInstanceBuffersStorage.strides[rr], delete this._userThinInstanceBuffersStorage.sizes[rr], delete this._userThinInstanceBuffersStorage.vertexBuffers[rr]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[rr] = Lr, this._userThinInstanceBuffersStorage.strides[rr] = tr, this._userThinInstanceBuffersStorage.sizes[rr] = Lr.length, this._userThinInstanceBuffersStorage.vertexBuffers[rr] = new br.m(this.zB(), Lr, rr, !pr, !1, tr, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[rr]))
    }, Cr.c.prototype.Rtr = function(rr) {
      "matrix" === rr ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(rr), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === rr ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(rr), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === rr ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[rr], 0, this._thinInstanceDataStorage.instancesCount) : (rr === br.m.ColorKind && (rr = br.m.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[rr] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[rr].isUpdatable() && this._thinInstanceRecreateBuffer(rr), this._userThinInstanceBuffersStorage.vertexBuffers[rr].updateDirectly(this._userThinInstanceBuffersStorage.data[rr], 0)))
    }, Cr.c.prototype.thinInstancePartialBufferUpdate = function(rr, Lr, tr) {
      if ("matrix" === rr) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof Lr ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * tr * Float32Array.BYTES_PER_ELEMENT, 16 * Lr), 16 * tr) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(Lr, tr));
      else if (rr === br.m.ColorKind && (rr = br.m.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[rr]) {
        const pr = this._userThinInstanceBuffersStorage.vertexBuffers[rr];
        if ("number" === typeof Lr) {
          const pr = new Float32Array(this._userThinInstanceBuffersStorage.data[rr].buffer, this._userThinInstanceBuffersStorage.data[rr].byteOffset + tr * this._userThinInstanceBuffersStorage.strides[rr] * Float32Array.BYTES_PER_ELEMENT, Lr * this._userThinInstanceBuffersStorage.strides[rr]);
          this._userThinInstanceBuffersStorage.vertexBuffers[rr].updateDirectly(pr, tr * this._userThinInstanceBuffersStorage.strides[rr])
        } else pr.updateDirectly(Lr, tr)
      }
    }, Cr.c.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const rr = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let Lr = 0; Lr < this._thinInstanceDataStorage.instancesCount; ++Lr) this._thinInstanceDataStorage.worldMatrices[Lr] = pr.c.FromArray(rr, 16 * Lr)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, Cr.c.prototype.thinInstanceRefreshBoundingInfo = function() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const Cr = this._thinInstanceDataStorage.boundingVectors;
      if (rr || !this.rawBoundingInfo) {
        if (Cr.length = 0, sr && function(rr, Lr, tr) {
            const sr = rr._userThinInstanceBuffersStorage,
              Cr = sr?.data[kr],
              Br = sr?.strides[kr];
            if (!Cr || !Br || Br < 4 || !Sr(rr)) return !1;
            const ar = rr._thinInstanceDataStorage.matrixData;
            if (!ar) return !1;
            const er = {},
              Zr = pr.k.Vector4[0],
              vr = pr.k.ra[1],
              wr = pr.k.ra[2],
              xr = pr.k.ra[3],
              jr = pr.k.ra[4],
              gr = pr.k.ra[5],
              cr = pr.k.ra[6],
              lr = pr.k.Matrix[2],
              fr = rr.geometry ? rr.geometry.boundingBias : null,
              ur = rr.getTotalVertices();
            vr.ILr(Number.POSITIVE_INFINITY), wr.ILr(Number.NEGATIVE_INFINITY), xr.ILr(Number.POSITIVE_INFINITY), jr.ILr(Number.NEGATIVE_INFINITY);
            for (let Kr = 0; Kr < rr._thinInstanceDataStorage.instancesCount; ++Kr) {
              const Lr = Kr * Br;
              Zr.set(Cr[Lr], Cr[Lr + 1], Cr[Lr + 2], Cr[Lr + 3]);
              const sr = rr._getData({
                applyMorph: tr,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: Zr,
                updatePositionsArray: !1,
                cache: er
              }, null, br.m.PositionKind);
              if (!sr) return !1;
              Rr(sr, ur, gr, cr), Nr(gr, cr, fr), vr.minimizeInPlace(gr), wr.maximizeInPlace(cr), pr.c.FromArrayToRef(ar, 16 * Kr, lr), fr ? yr(gr, cr, lr, xr, jr) : qr(sr, ur, lr, xr, jr)
            }
            return !(!isFinite(vr.x) || !isFinite(xr.x)) && (rr.YG().reConstruct(xr, jr), rr.rawBoundingInfo = new Kr.b(vr, wr), function(rr, Lr) {
              rr.length = 0;
              for (let tr = 0; tr < Lr.boundingBox.vectors.length; ++tr) rr.push(Lr.boundingBox.vectors[tr].clone())
            }(Lr, rr.rawBoundingInfo), rr._updateBoundingInfo(), !0)
          }(this, Cr, tr)) return;
        sr && this.bakedVertexAnimationManager?.isEnabled && Sr(this) ? this.refreshBoundingInfo({
          applySkeleton: Lr,
          applyMorph: tr,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(Lr, tr);
        const rr = this.YG();
        this.rawBoundingInfo = new Kr.b(rr.minimum, rr.maximum)
      }
      const Br = this.YG(),
        ar = this._thinInstanceDataStorage.matrixData;
      if (0 === Cr.length)
        for (let pr = 0; pr < Br.boundingBox.vectors.length; ++pr) Cr.push(Br.boundingBox.vectors[pr].clone());
      pr.k.ra[0].ILr(Number.POSITIVE_INFINITY), pr.k.ra[1].ILr(Number.NEGATIVE_INFINITY);
      for (let Kr = 0; Kr < this._thinInstanceDataStorage.instancesCount; ++Kr) {
        pr.c.FromArrayToRef(ar, 16 * Kr, pr.k.Matrix[0]);
        for (let rr = 0; rr < Cr.length; ++rr) pr.r.TransformCoordinatesToRef(Cr[rr], pr.k.Matrix[0], pr.k.ra[2]), pr.k.ra[0].minimizeInPlace(pr.k.ra[2]), pr.k.ra[1].maximizeInPlace(pr.k.ra[2])
      }
      Br.reConstruct(pr.k.ra[0], pr.k.ra[1]), this._updateBoundingInfo()
    }, Cr.c.prototype._thinInstanceRecreateBuffer = function(rr) {
      let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === rr ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Lr)) : "previousMatrix" === rr ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, Lr)) : (rr === br.m.ColorKind && (rr = br.m.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[rr]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[rr] = new br.m(this.zB(), this._userThinInstanceBuffersStorage.data[rr], rr, !Lr, !1, this._userThinInstanceBuffersStorage.strides[rr], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[rr]))
    }, Cr.c.prototype._thinInstanceUpdateBufferSize = function(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      rr === br.m.ColorKind && (rr = br.m.ColorInstanceKind);
      const tr = "matrix" === rr;
      if (!tr && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[rr])) return;
      const pr = tr ? 16 : this._userThinInstanceBuffersStorage.strides[rr],
        sr = tr ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[rr];
      let Kr = tr ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[rr];
      const Cr = (this._thinInstanceDataStorage.instancesCount + Lr) * pr;
      let kr = sr;
      for (; kr < Cr;) kr *= 2;
      if (!Kr || sr != kr) {
        if (Kr) {
          const rr = new Float32Array(kr);
          rr.set(Kr, 0), Kr = rr
        } else Kr = new Float32Array(kr);
        tr ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Kr, !1), this._thinInstanceDataStorage.matrixData = Kr, this._thinInstanceDataStorage.matrixBufferSize = kr, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Kr, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[rr]?.dispose(), this._userThinInstanceBuffersStorage.data[rr] = Kr, this._userThinInstanceBuffersStorage.sizes[rr] = kr, this._userThinInstanceBuffersStorage.vertexBuffers[rr] = new br.m(this.zB(), Kr, rr, !0, !1, pr, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[rr]))
      }
    }, Cr.c.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, Cr.c.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  43223: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => vr,
      h: () => ar
    });
    var pr, sr, Kr, Cr, br = tr(42778),
      kr = tr(42784),
      Sr = tr(42797),
      Rr = tr(39312),
      Nr = tr(39282),
      yr = tr(42988),
      qr = tr(39332),
      Br = tr(42666);
    let ar = (() => {
      var rr;
      let Lr, tr, pr, sr, Kr, Cr, qr, Br, ar, er = yr.d,
        Zr = [],
        vr = [],
        wr = [],
        xr = [],
        jr = [],
        gr = [],
        cr = [],
        lr = [],
        fr = [],
        ur = [],
        Hr = [],
        Er = [],
        Yr = [],
        Fr = [],
        ir = [],
        nr = [],
        Dr = [],
        Tr = [];
      return rr = class extends er {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(Lr) {
          this._billboardMode !== Lr && (this._billboardMode = Lr, this._cache.useBillboardPosition = 0 !== (this._billboardMode & rr.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(rr) {
          this._infiniteDistance !== rr && (this._infiniteDistance = rr)
        }
        constructor(Lr) {
          let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(Lr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Nr.r(0, 0, 1), this._up = new Nr.r(0, 1, 0), this._right = new Nr.r(1, 0, 0), this._position = (0, br.j)(this, Zr, Nr.r.Zero()), this._rotation = ((0, br.j)(this, vr), (0, br.j)(this, wr, Nr.r.Zero())), this._rotationQuaternion = ((0, br.j)(this, xr), (0, br.j)(this, jr, null)), this._scaling = ((0, br.j)(this, gr), (0, br.j)(this, cr, Nr.r.One())), this._transformToBoneReferal = ((0, br.j)(this, lr), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, br.j)(this, fr, rr.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, br.j)(this, ur), (0, br.j)(this, Hr, 1)), this._infiniteDistance = ((0, br.j)(this, Er), (0, br.j)(this, Yr, !1)), this.ignoreNonUniformScaling = ((0, br.j)(this, Fr), (0, br.j)(this, ir, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, br.j)(this, nr), (0, br.j)(this, Dr, !1)), this._poseMatrix = ((0, br.j)(this, Tr), null), this._localMatrix = Nr.c.Zero(), this._usePivotMatrix = !1, this._absolutePosition = Nr.r.Zero(), this._absoluteScaling = Nr.r.Zero(), this._absoluteRotationQuaternion = Nr.e.Identity(), this._pivotMatrix = Nr.c.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new Rr.c, this._nonUniformScaling = !1, tr && this.rM().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(rr) {
          this._position = rr, this._markAsDirtyInternal()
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
        set rotation(rr) {
          this._rotation = rr, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get JN() {
          return this._scaling
        }
        set JN(rr) {
          this._scaling = rr, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(rr) {
          this._rotationQuaternion = rr, rr && this._rotation.ILr(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return Nr.r.TransformNormalFromFloatsToRef(0, 0, this.rM().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return Nr.r.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return Nr.r.TransformNormalFromFloatsToRef(this.rM().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(rr) {
          return this._poseMatrix ? (this._poseMatrix.gJ(rr), this) : (this._poseMatrix = rr.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = Nr.c.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const Lr = this._cache;
          return this._billboardMode === Lr.billboardMode && this._billboardMode === rr.BILLBOARDMODE_NONE && (!Lr.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const rr = this._cache;
          rr.localMatrixUpdated = !1, rr.billboardMode = -1, rr.infiniteDistance = !1, rr.useBillboardPosition = !1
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
        setPreTransformMatrix(rr) {
          return this.setPivotMatrix(rr, !1)
        }
        setPivotMatrix(rr) {
          let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.gJ(rr), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = Lr, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = Nr.c.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            Lr = arguments.length > 1 ? arguments[1] : void 0,
            tr = arguments.length > 2 ? arguments[2] : void 0;
          const pr = this.clone("Clone of " + (this.name || this.id), rr || this.parent, !0);
          pr && tr && tr(this, pr);
          for (const sr of this.getChildTransformNodes(!0)) sr.instantiateHierarchy(pr, Lr, tr);
          return pr
        }
        qm() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return rr ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.ILr(0), this._rotationQuaternion = this._rotationQuaternion || Nr.e.Identity(), rr.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = rr, this._absolutePosition.jtr(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get DSr() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(rr) {
          if (!rr) return this;
          let Lr, tr, pr;
          if (void 0 === rr.x) {
            if (arguments.length < 3) return this;
            Lr = arguments[0], tr = arguments[1], pr = arguments[2]
          } else Lr = rr.x, tr = rr.y, pr = rr.z;
          if (this.parent) {
            const rr = Nr.k.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(rr), Nr.r.TransformCoordinatesFromFloatsToRef(Lr, tr, pr, rr, this.position)
          } else this.position.x = Lr, this.position.y = tr, this.position.z = pr;
          return this._absolutePosition.gJ(rr), this
        }
        setPositionWithLocalVector(rr) {
          return this.computeWorldMatrix(), this.position = Nr.r.TransformNormal(rr, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const rr = Nr.k.Matrix[0];
          return this._localMatrix.invertToRef(rr), Nr.r.TransformNormal(this.position, rr)
        }
        locallyTranslate(rr) {
          return this.computeWorldMatrix(!0), this.position = Nr.r.TransformCoordinates(rr, this._localMatrix), this
        }
        lookAt(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const Cr = rr._LookAtVectorCache,
            br = 0 === Kr ? this.position : this.getAbsolutePosition();
          if (Lr.subtractToRef(br, Cr), this.setDirection(Cr, tr, pr, sr), 1 === Kr && this.parent)
            if (this.rotationQuaternion) {
              const rr = Nr.k.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(rr);
              const Lr = Nr.k.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Lr), Lr.invert(), rr.multiplyToRef(Lr, rr), this.rotationQuaternion.fromRotationMatrix(rr)
            } else {
              const rr = Nr.k.Quaternion[0];
              Nr.e.FromEulerVectorToRef(this.rotation, rr);
              const Lr = Nr.k.Matrix[0];
              rr.toRotationMatrix(Lr);
              const tr = Nr.k.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(tr), tr.invert(), Lr.multiplyToRef(tr, Lr), rr.fromRotationMatrix(Lr), rr.toEulerAnglesToRef(this.rotation)
            } return this
        }
        xrr(rr) {
          const Lr = Nr.r.Zero();
          return this.getDirectionToRef(rr, Lr), Lr
        }
        getDirectionToRef(rr, Lr) {
          return Nr.r.TransformNormalToRef(rr, this.getWorldMatrix(), Lr), this
        }
        setDirection(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const sr = -Math.atan2(rr.z, rr.x) + Math.PI / 2,
            Kr = Math.sqrt(rr.x * rr.x + rr.z * rr.z),
            Cr = -Math.atan2(rr.y, Kr);
          return this.rotationQuaternion ? Nr.e.RotationYawPitchRollToRef(sr + Lr, Cr + tr, pr, this.rotationQuaternion) : (this.rotation.x = Cr + tr, this.rotation.y = sr + Lr, this.rotation.z = pr), this
        }
        setPivotPoint(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.rM().getRenderId() && this.computeWorldMatrix(!0);
          const tr = this.getWorldMatrix();
          if (1 == Lr) {
            const Lr = Nr.k.Matrix[0];
            tr.invertToRef(Lr), rr = Nr.r.TransformCoordinates(rr, Lr)
          }
          return this.setPivotMatrix(Nr.c.Translation(-rr.x, -rr.y, -rr.z), !0)
        }
        getPivotPoint() {
          const rr = Nr.r.Zero();
          return this.getPivotPointToRef(rr), rr
        }
        getPivotPointToRef(rr) {
          return rr.x = -this._pivotMatrix.m[12], rr.y = -this._pivotMatrix.m[13], rr.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const rr = Nr.r.Zero();
          return this.getAbsolutePivotPointToRef(rr), rr
        }
        getAbsolutePivotPointToRef(rr) {
          return this.getPivotPointToRef(rr), Nr.r.TransformCoordinatesToRef(rr, this.getWorldMatrix(), rr), this
        }
        Zsr(rr) {
          if (this._isDirty) return this;
          if (this._children)
            for (const Lr of this._children) Lr.Zsr(rr);
          return super.Zsr(rr)
        }
        setParent(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!Lr && !this.parent) return this;
          const sr = Nr.k.Quaternion[0],
            Kr = Nr.k.ra[0],
            Cr = Nr.k.ra[1],
            br = Nr.k.Matrix[1];
          Nr.c.IdentityToRef(br);
          const kr = Nr.k.Matrix[0];
          this.computeWorldMatrix(!0);
          let Sr = this.rotationQuaternion;
          return Sr || (Sr = rr._TmpRotation, Nr.e.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Sr)), Nr.c.ComposeToRef(this.JN, Sr, this.position, kr), this.parent && kr.multiplyToRef(this.parent.computeWorldMatrix(!0), kr), Lr && (Lr.computeWorldMatrix(!0).invertToRef(br), kr.multiplyToRef(br, kr)), kr.decompose(Cr, sr, Kr, tr ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.gJ(sr) : sr.toEulerAnglesToRef(this.rotation), this.JN.gJ(Cr), this.position.gJ(Kr), this.parent = Lr, pr && this.setPivotMatrix(Nr.c.Identity()), this
        }
        addChild(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return rr.setParent(this, Lr), this
        }
        removeChild(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return rr.parent !== this || rr.setParent(null, Lr), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(rr) {
          return this._nonUniformScaling !== rr && (this._nonUniformScaling = rr, !0)
        }
        attachToBone(rr, Lr) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = Lr, this.parent = rr, rr.getSkeleton().prepare(!0), rr.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = rr ? this._currentParentWhenAttachingToBone : null, this) : (rr && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(Lr, tr, pr) {
          let sr;
          if (Lr.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.ILr(0)), pr && 0 !== pr) {
            if (this.parent) {
              const rr = this.parent.getWorldMatrix(),
                pr = Nr.k.Matrix[0];
              rr.invertToRef(pr), Lr = Nr.r.TransformNormal(Lr, pr), rr.determinant() < 0 && (tr *= -1)
            }
            sr = Nr.e.RotationAxisToRef(Lr, tr, rr._RotationAxisCache), sr.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else sr = Nr.e.RotationAxisToRef(Lr, tr, rr._RotationAxisCache), this.rotationQuaternion.multiplyToRef(sr, this.rotationQuaternion);
          return this
        }
        rotateAround(rr, Lr, tr) {
          Lr.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Nr.e.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.ILr(0));
          const pr = Nr.k.ra[0],
            sr = Nr.k.ra[1],
            Kr = Nr.k.ra[2],
            Cr = Nr.k.Quaternion[0],
            br = Nr.k.Matrix[0],
            kr = Nr.k.Matrix[1],
            Sr = Nr.k.Matrix[2],
            Rr = Nr.k.Matrix[3];
          return rr.subtractToRef(this.position, pr), Nr.c.TranslationToRef(pr.x, pr.y, pr.z, br), Nr.c.TranslationToRef(-pr.x, -pr.y, -pr.z, kr), Nr.c.RotationAxisToRef(Lr, tr, Sr), kr.multiplyToRef(Sr, Rr), Rr.multiplyToRef(br, Rr), Rr.decompose(sr, Cr, Kr), this.position.addInPlace(Kr), Cr.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(rr, Lr, tr) {
          const pr = rr.scale(Lr);
          if (tr && 0 !== tr) this.setAbsolutePosition(this.getAbsolutePosition().add(pr));
          else {
            const rr = this.getPositionExpressedInLocalSpace().add(pr);
            this.setPositionWithLocalVector(rr)
          }
          return this
        }
        addRotation(rr, Lr, tr) {
          let pr;
          this.rotationQuaternion ? pr = this.rotationQuaternion : (pr = Nr.k.Quaternion[1], Nr.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, pr));
          const sr = Nr.k.Quaternion[0];
          return Nr.e.RotationYawPitchRollToRef(Lr, rr, tr, sr), pr.multiplyInPlace(sr), this.rotationQuaternion || pr.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== rr.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let Lr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const pr = this.rM().getRenderId();
          if (!this._isDirty && !Lr && (this._currentRenderId === pr || this.isSynchronized())) return this._currentRenderId = pr, this._worldMatrix;
          tr = tr || this.rM().activeCamera, this._updateCache();
          const sr = this._cache;
          sr.pivotMatrixUpdated = !1, sr.billboardMode = this.billboardMode, sr.infiniteDistance = this.infiniteDistance, sr.parent = this._parentNode, this._currentRenderId = pr, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const Kr = this._getEffectiveParent(),
            Cr = rr._TmpScaling;
          let br, kr = this._position;
          if (this._infiniteDistance && !this.parent && tr) {
            const Lr = tr.getWorldMatrix().m;
            kr = rr._TmpTranslation, kr.jtr(this._position.x + Lr[12], this._position.y + Lr[13], this._position.z + Lr[14])
          }
          if (Cr.jtr(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, br = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Nr.e.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.jtr(0, 0, 0))
            }
          } else br = rr._TmpRotation, Nr.e.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, br);
          if (this._usePivotMatrix) {
            const rr = Nr.k.Matrix[1];
            Nr.c.ScalingToRef(Cr.x, Cr.y, Cr.z, rr);
            const Lr = Nr.k.Matrix[0];
            br.toRotationMatrix(Lr), this._pivotMatrix.multiplyToRef(rr, Nr.k.Matrix[4]), Nr.k.Matrix[4].multiplyToRef(Lr, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(kr.x, kr.y, kr.z)
          } else Nr.c.ComposeToRef(Cr, br, kr, this._localMatrix);
          if (Kr && Kr.getWorldMatrix) {
            if (Lr && Kr.computeWorldMatrix(Lr), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const rr = this.parent;
                rr.getSkeleton().prepare(), rr.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Nr.k.Matrix[7])
              } else Nr.k.Matrix[7].gJ(Kr.getWorldMatrix());
              const Lr = Nr.k.ra[5],
                tr = Nr.k.ra[6],
                pr = Nr.k.Quaternion[0];
              Nr.k.Matrix[7].decompose(tr, pr, Lr), Nr.c.ScalingToRef(tr.x, tr.y, tr.z, Nr.k.Matrix[7]), Nr.k.Matrix[7].setTranslation(Lr), rr.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(pr, Lr), this._localMatrix.setTranslation(Lr)), this._localMatrix.multiplyToRef(Nr.k.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const rr = this.parent;
              rr.getSkeleton().prepare(), this._localMatrix.multiplyToRef(rr.getFinalMatrix(), Nr.k.Matrix[6]), Nr.k.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(Kr.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.gJ(this._localMatrix);
          if (tr && this.billboardMode)
            if (sr.useBillboardPosition) {
              const Lr = Nr.k.ra[0];
              this._worldMatrix.getTranslationToRef(Lr);
              const pr = tr.globalPosition;
              this._worldMatrix.invertToRef(Nr.k.Matrix[1]);
              const sr = Nr.k.ra[1];
              Nr.r.TransformCoordinatesToRef(pr, Nr.k.Matrix[1], sr), sr.normalize();
              const Kr = -Math.atan2(sr.z, sr.x) + Math.PI / 2,
                Cr = Math.sqrt(sr.x * sr.x + sr.z * sr.z),
                br = -Math.atan2(sr.y, Cr);
              if (Nr.e.RotationYawPitchRollToRef(Kr, br, 0, Nr.k.Quaternion[0]), (this.billboardMode & rr.BILLBOARDMODE_ALL) !== rr.BILLBOARDMODE_ALL) {
                const Lr = Nr.k.ra[1];
                Nr.k.Quaternion[0].toEulerAnglesToRef(Lr), (this.billboardMode & rr.BILLBOARDMODE_X) !== rr.BILLBOARDMODE_X && (Lr.x = 0), (this.billboardMode & rr.BILLBOARDMODE_Y) !== rr.BILLBOARDMODE_Y && (Lr.y = 0), (this.billboardMode & rr.BILLBOARDMODE_Z) !== rr.BILLBOARDMODE_Z && (Lr.z = 0), Nr.c.RotationYawPitchRollToRef(Lr.y, Lr.x, Lr.z, Nr.k.Matrix[0])
              } else Nr.c.FromQuaternionToRef(Nr.k.Quaternion[0], Nr.k.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Nr.k.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Nr.k.ra[0])
            } else {
              const Lr = Nr.k.ra[0];
              this._worldMatrix.getTranslationToRef(Lr), Nr.k.Matrix[1].gJ(tr.getViewMatrix());
              const pr = this.rM().useRightHandedSystem;
              if (pr && Nr.k.Matrix[1].multiplyToRef(rr._TmpRHRestore, Nr.k.Matrix[1]), Nr.k.Matrix[1].setTranslationFromFloats(0, 0, 0), Nr.k.Matrix[1].invertToRef(Nr.k.Matrix[0]), (this.billboardMode & rr.BILLBOARDMODE_ALL) !== rr.BILLBOARDMODE_ALL) {
                Nr.k.Matrix[0].decompose(void 0, Nr.k.Quaternion[0], void 0);
                const Lr = Nr.k.ra[1];
                Nr.k.Quaternion[0].toEulerAnglesToRef(Lr), (this.billboardMode & rr.BILLBOARDMODE_X) !== rr.BILLBOARDMODE_X && (Lr.x = 0), (this.billboardMode & rr.BILLBOARDMODE_Y) !== rr.BILLBOARDMODE_Y && (Lr.y = 0), (this.billboardMode & rr.BILLBOARDMODE_Z) !== rr.BILLBOARDMODE_Z && (Lr.z = 0), pr && (Lr.y += Math.PI), Nr.c.RotationYawPitchRollToRef(Lr.y, Lr.x, Lr.z, Nr.k.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Nr.k.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Nr.k.ra[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Kr && Kr._nonUniformScaling ? this._updateNonUniformScalingState(Kr._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.jtr(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = Nr.c.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), rr) {
            const rr = this.getChildren();
            for (let Lr = 0; Lr < rr.length; ++Lr) {
              const tr = rr[Lr];
              if (tr) {
                tr.computeWorldMatrix();
                const rr = Nr.k.Matrix[0];
                tr._localMatrix.multiplyToRef(this._localMatrix, rr);
                const Lr = Nr.k.Quaternion[0];
                rr.decompose(tr.JN, Lr, tr.position), tr.rotationQuaternion ? tr.rotationQuaternion.gJ(Lr) : Lr.toEulerAnglesToRef(tr.rotation)
              }
            }
          }
          this.JN.jtr(1, 1, 1), this.position.jtr(0, 0, 0), this.rotation.jtr(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Nr.e.Identity()), this._worldMatrix = Nr.c.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(rr) {
          return this.onAfterWorldMatrixUpdateObservable.add(rr), this
        }
        unregisterAfterWorldMatrixUpdate(rr) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(rr), this
        }
        getPositionInCameraSpace() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return rr || (rr = this.rM().activeCamera), Nr.r.TransformCoordinates(this.getAbsolutePosition(), rr.getViewMatrix())
        }
        getDistanceToCamera() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return rr || (rr = this.rM().activeCamera), this.getAbsolutePosition().subtract(rr.globalPosition).length()
        }
        clone(Lr, tr, pr) {
          const sr = Sr.e.Clone((() => new rr(Lr, this.rM())), this);
          if (sr.name = Lr, sr.id = Lr, tr && (sr.parent = tr), !pr) {
            const rr = this.getDescendants(!0);
            for (let tr = 0; tr < rr.length; tr++) {
              const pr = rr[tr];
              pr.clone && pr.clone(Lr + "." + pr.name, sr)
            }
          }
          return sr
        }
        serialize(rr) {
          const Lr = Sr.e.Serialize(this, rr);
          return Lr.type = this.getClassName(), Lr.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Lr), Lr.localMatrix = this.getPivotMatrix().VKr(), Lr.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Lr.qm = !0), Sr.e.AppendSerializedAnimations(this, Lr), Lr.Ye = this.serializeAnimationRanges(), Lr
        }
        getChildTransformNodes(Lr, tr) {
          const pr = [];
          return this._getDescendants(pr, Lr, (Lr => (!tr || tr(Lr)) && Lr instanceof rr)), pr
        }
        dispose(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.rM().stopAnimation(this), this.rM().removeTransformNode(this), this._parentContainer) {
            const rr = this._parentContainer.transformNodes.indexOf(this);
            rr > -1 && this._parentContainer.transformNodes.splice(rr, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), rr) {
            const rr = this.getChildTransformNodes(!0);
            for (const Lr of rr) Lr.parent = null, Lr.computeWorldMatrix(!0)
          }
          super.dispose(rr, Lr)
        }
        normalizeToUnitCube() {
          let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            tr = arguments.length > 2 ? arguments[2] : void 0,
            pr = null,
            sr = null;
          Lr && (this.rotationQuaternion ? (sr = this.rotationQuaternion.clone(), this.rotationQuaternion.jtr(0, 0, 0, 1)) : this.rotation && (pr = this.rotation.clone(), this.rotation.jtr(0, 0, 0)));
          const Kr = this.getHierarchyBoundingVectors(rr, tr),
            Cr = Kr.max.subtract(Kr.min),
            br = Math.max(Cr.x, Cr.y, Cr.z);
          if (0 === br) return this;
          const kr = 1 / br;
          return this.JN.scaleInPlace(kr), Lr && (this.rotationQuaternion && sr ? this.rotationQuaternion.gJ(sr) : this.rotation && pr && this.rotation.gJ(pr)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const Sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(er[Symbol.metadata] ?? null) : void 0;
        Lr = [(0, kr.P)("position")], tr = [(0, kr.P)("rotation")], pr = [(0, kr.E)("rotationQuaternion")], sr = [(0, kr.P)("JN")], Kr = [(0, kr.T)("billboardMode")], Cr = [(0, kr.T)()], qr = [(0, kr.T)("infiniteDistance")], Br = [(0, kr.T)()], ar = [(0, kr.T)()], (0, br.h)(null, null, Lr, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: rr => "_position" in rr,
            get: rr => rr._position,
            set: (rr, Lr) => {
              rr._position = Lr
            }
          },
          metadata: Sr
        }, Zr, vr), (0, br.h)(null, null, tr, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: rr => "_rotation" in rr,
            get: rr => rr._rotation,
            set: (rr, Lr) => {
              rr._rotation = Lr
            }
          },
          metadata: Sr
        }, wr, xr), (0, br.h)(null, null, pr, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: rr => "_rotationQuaternion" in rr,
            get: rr => rr._rotationQuaternion,
            set: (rr, Lr) => {
              rr._rotationQuaternion = Lr
            }
          },
          metadata: Sr
        }, jr, gr), (0, br.h)(null, null, sr, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: rr => "_scaling" in rr,
            get: rr => rr._scaling,
            set: (rr, Lr) => {
              rr._scaling = Lr
            }
          },
          metadata: Sr
        }, cr, lr), (0, br.h)(null, null, Kr, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: rr => "_billboardMode" in rr,
            get: rr => rr._billboardMode,
            set: (rr, Lr) => {
              rr._billboardMode = Lr
            }
          },
          metadata: Sr
        }, fr, ur), (0, br.h)(null, null, Cr, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: rr => "scalingDeterminant" in rr,
            get: rr => rr.scalingDeterminant,
            set: (rr, Lr) => {
              rr.scalingDeterminant = Lr
            }
          },
          metadata: Sr
        }, Hr, Er), (0, br.h)(null, null, qr, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: rr => "_infiniteDistance" in rr,
            get: rr => rr._infiniteDistance,
            set: (rr, Lr) => {
              rr._infiniteDistance = Lr
            }
          },
          metadata: Sr
        }, Yr, Fr), (0, br.h)(null, null, Br, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: rr => "ignoreNonUniformScaling" in rr,
            get: rr => rr.ignoreNonUniformScaling,
            set: (rr, Lr) => {
              rr.ignoreNonUniformScaling = Lr
            }
          },
          metadata: Sr
        }, ir, nr), (0, br.h)(null, null, ar, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: rr => "reIntegrateRotationIntoRotationQuaternion" in rr,
            get: rr => rr.reIntegrateRotationIntoRotationQuaternion,
            set: (rr, Lr) => {
              rr.reIntegrateRotationIntoRotationQuaternion = Lr
            }
          },
          metadata: Sr
        }, Dr, Tr), Sr && Object.defineProperty(rr, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Sr
        })
      })(), rr.BILLBOARDMODE_NONE = 0, rr.BILLBOARDMODE_X = 1, rr.BILLBOARDMODE_Y = 2, rr.BILLBOARDMODE_Z = 4, rr.BILLBOARDMODE_ALL = 7, rr.BILLBOARDMODE_USE_POSITION = 128, rr.BillboardUseParentOrientation = !1, rr._TmpRotation = Nr.e.Zero(), rr._TmpScaling = Nr.r.Zero(), rr._TmpTranslation = Nr.r.Zero(), rr._TmpRHRestore = Nr.c.Scaling(1, 1, -1), rr._LookAtVectorCache = new Nr.r(0, 0, 0), rr._RotationAxisCache = new Nr.e, rr
    })();

    function er(rr, Lr, tr) {
      const pr = Sr.e.Parse((() => new ar(rr.name, Lr)), rr, Lr, tr);
      if (rr.localMatrix ? pr.setPreTransformMatrix(Nr.c.FromArray(rr.localMatrix)) : rr.pivotMatrix && pr.setPivotMatrix(Nr.c.FromArray(rr.pivotMatrix)), pr.UH(rr.isEnabled), pr._waitingParsedUniqueId = rr.uniqueId, void 0 !== rr.parentId && (pr._waitingParentId = rr.parentId), void 0 !== rr.parentInstanceIndex && (pr._waitingParentInstanceIndex = rr.parentInstanceIndex), rr.qm && (pr._waitingFreezeWorldMatrix = rr.qm), rr.animations) {
        for (let Lr = 0; Lr < rr.animations.length; Lr++) {
          const tr = rr.animations[Lr],
            sr = (0, qr.d)("BABYLON.Animation");
          sr && pr.animations.push(sr.Parse(tr))
        }
        yr.d.ParseAnimationRanges(pr, rr, Lr)
      }
      return rr.autoAnimate && Lr.beginAnimation(pr, rr.autoAnimateFrom, rr.autoAnimateTo, rr.autoAnimateLoop, rr.autoAnimateSpeed || 1), pr
    }
    let Zr = !1;

    function vr() {
      Zr || (Zr = !0, ar.Parse = er)
    }(pr = ar.prototype).y_ ?? (pr.y_ = (0, Br.h)("TransformNode", "y_")), (sr = ar.prototype).applyImpulse ?? (sr.applyImpulse = (0, Br.h)("TransformNode", "applyImpulse")), (Kr = ar.prototype).applyAngularImpulse ?? (Kr.applyAngularImpulse = (0, Br.h)("TransformNode", "applyAngularImpulse")), (Cr = ar.prototype).applyTorque ?? (Cr.applyTorque = (0, Br.h)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(ar.prototype, "physicsBody") || Object.defineProperty(ar.prototype, "physicsBody", (0, Br.e)("TransformNode", "physicsBody"))
  },
  43191: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      try {
        const pr = rr.next();
        pr.done ? Lr(pr) : pr.value ? pr.value.then((() => {
          pr.value = void 0, Lr(pr)
        }), tr) : Lr(pr)
      } catch (pr) {
        tr(pr)
      }
    }

    function sr() {
      let rr, Lr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (tr, sr, Kr) => {
        const Cr = performance.now();
        void 0 === rr || Cr - rr > Lr ? (rr = Cr, setTimeout((() => {
          pr(tr, sr, Kr)
        }), 0)) : pr(tr, sr, Kr)
      }
    }

    function Kr(rr, Lr, tr, pr, sr) {
      const Kr = () => {
        let Cr;
        const br = rr => {
          rr.done ? tr(rr.value) : void 0 === Cr ? Cr = !0 : Kr()
        };
        do {
          Cr = void 0, sr && sr.aborted ? pr(new Error("Aborted")) : Lr(rr, br, pr), void 0 === Cr && (Cr = !1)
        } while (Cr)
      };
      Kr()
    }

    function Cr(rr, Lr) {
      let tr;
      return Kr(rr, pr, (rr => tr = rr), (rr => {
        throw rr
      }), Lr), tr
    }
    async function br(rr, Lr, tr) {
      return await new Promise(((pr, sr) => {
        Kr(rr, Lr, pr, sr, tr)
      }))
    }

    function kr(rr, Lr) {
      return function() {
        return Cr(rr(...arguments), Lr)
      }
    }
    tr.d(Lr, {
      e: () => sr,
      f: () => kr,
      g: () => br,
      k: () => Cr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);