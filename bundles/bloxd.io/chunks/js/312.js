export const id = 312;
export const ids = [312];
export const modules = {
  43751: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => is,
      e: () => Gs
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(43646),
      bs = qs(40093),
      gs = qs(40067),
      vs = qs(43753),
      Fs = qs(41789),
      zs = qs(40115),
      Xs = qs(43408),
      ds = qs(41144),
      os = qs(40801),
      Bs = qs(43487),
      Os = qs(43552);
    let is = (() => {
      var ss;
      let Ms, qs, zs, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs, Ss, ps, Hs, Ks, ns, Is = vs.c,
        ks = [],
        xs = [],
        Ls = [],
        Ts = [],
        ls = [],
        As = [],
        fs = [],
        Rs = [],
        ys = [],
        Cs = [],
        es = [],
        hs = [],
        Ns = [],
        us = [],
        Vs = [],
        ws = [],
        rs = [],
        ms = [],
        sM = [],
        MM = [],
        qM = [],
        PM = [],
        aM = [],
        YM = [],
        bM = [];
      return ss = class extends Is {
        get position() {
          return this._position
        }
        set position(ss) {
          this._position = ss
        }
        set upVector(ss) {
          this._upVector = ss
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let Ms, qs;
          if (this.mode === ss.PERSPECTIVE_CAMERA) this.fovMode === ss.FOVMODE_VERTICAL_FIXED ? (qs = 2 * this.minZ * Math.tan(this.fov / 2), Ms = this.hB().getAspectRatio(this) * qs) : (Ms = 2 * this.minZ * Math.tan(this.fov / 2), qs = Ms / this.hB().getAspectRatio(this));
          else {
            const ss = this.hB().getRenderWidth() / 2,
              Ps = this.hB().getRenderHeight() / 2;
            Ms = (this.orthoRight ?? ss) - (this.orthoLeft ?? -ss), qs = (this.orthoTop ?? Ps) - (this.orthoBottom ?? -Ps)
          }
          return Ms * qs
        }
        set orthoLeft(ss) {
          this._orthoLeft = ss;
          for (const Ms of this._rigCameras) Ms.orthoLeft = ss
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(ss) {
          this._orthoRight = ss;
          for (const Ms of this._rigCameras) Ms.orthoRight = ss
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(ss) {
          this._orthoBottom = ss;
          for (const Ms of this._rigCameras) Ms.orthoBottom = ss
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(ss) {
          this._orthoTop = ss;
          for (const Ms of this._rigCameras) Ms.orthoTop = ss
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(Ms / (2 * ss))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(ss) {
          this._baseInertia = ss
        }
        set mode(ss) {
          this._mode = ss;
          for (const Ms of this._rigCameras) Ms.mode = ss
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(Ms, qs, as) {
          let vs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, Bs.e)(), super(Ms, as, !1), this.inputs = (0, Ps.m)(this, ks), this._position = (0, Ps.m)(this, xs, gs.l.Zero()), this._upVector = ((0, Ps.m)(this, Ls), (0, Ps.m)(this, Ts, gs.l.Up())), this.oblique = ((0, Ps.m)(this, ls), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, Ps.m)(this, As, .8), this.projectionPlaneTilt = ((0, Ps.m)(this, fs), (0, Ps.m)(this, Rs, 0)), this.minZ = ((0, Ps.m)(this, ys), (0, Ps.m)(this, Cs, 1)), this.maxZ = ((0, Ps.m)(this, es), (0, Ps.m)(this, hs, 1e4)), this._baseInertia = ((0, Ps.m)(this, Ns), .9), this._mode = ss.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new ds.c(0, 0, 1, 1), this.layerMask = (0, Ps.m)(this, us, 268435455), this.fovMode = ((0, Ps.m)(this, Vs), (0, Ps.m)(this, ws, ss.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, Ps.m)(this, rs), (0, Ps.m)(this, ms, ss.RIG_MODE_NONE)), this.interaxialDistance = ((0, Ps.m)(this, sM), (0, Ps.m)(this, MM, void 0)), this.isStereoscopicSideBySide = ((0, Ps.m)(this, qM), (0, Ps.m)(this, PM, void 0)), this.ignoreCameraMaxZ = ((0, Ps.m)(this, aM), (0, Ps.m)(this, YM, !1)), this.customRenderTargets = ((0, Ps.m)(this, bM), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new bs.d, this.onProjectionMatrixChangedObservable = new bs.d, this.onAfterCheckInputsObservable = new bs.d, this.onRestoreStateObservable = new bs.d, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new gs.c, this._postProcesses = new Array, this._activeMeshes = new Ys.e(256), this._globalPosition = gs.l.Zero(), this._computedViewMatrix = gs.c.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = gs.c.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = gs.f.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.kN().defaultCameraLayerMask, this.kN().addCamera(this), vs && !this.kN().activeCamera && (this.kN().activeCamera = this), this.position = qs, this.renderPassId = this.kN().hB().createRenderPassId(`Camera ${Ms}`)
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
          return "gi"
        }
        toString(ss) {
          let Ms = "Name: " + this.name;
          if (Ms += ", type: " + this.getClassName(), this.animations)
            for (let qs = 0; qs < this.animations.length; qs++) Ms += ", animation[0]: " + this.animations[qs].toString(ss);
          return Ms
        }
        applyVerticalCorrection() {
          const ss = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -ss.x : ss.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(ss) {
          return -1 !== this._activeMeshes.indexOf(ss)
        }
        isReady() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (ss)
            for (const Ms of this._postProcesses)
              if (Ms && !Ms.isReady()) return !1;
          return super.isReady(ss)
        }
        _initCache() {
          super._initCache(), this._cache.position = new gs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new gs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(ss) {
          ss || super._updateCache(), this._cache.position.uL(this.position), this._cache.upVector.uL(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const Ms = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let qs = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === Ms;
          if (!qs) return !1;
          const Ps = this.hB();
          return this.mode === ss.PERSPECTIVE_CAMERA ? qs = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === Ps.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (qs = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === Ps.getRenderWidth() && this._cache.renderHeight === Ps.getRenderHeight(), this.oblique && (qs = qs && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), qs
        }
        attachControl(ss, Ms) {}
        detachControl(ss) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== ss.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let ss = 0; ss < this._postProcesses.length; ss++)
            if (null !== this._postProcesses[ss]) return this._postProcesses[ss];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const ss = this._getFirstPostProcess();
          ss && ss.markTextureDirty();
          for (let Ms = 0, qs = this._rigCameras.length; Ms < qs; Ms++) {
            const ss = this._rigCameras[Ms],
              qs = ss._rigPostProcess;
            if (qs) {
              "pass" === qs.getEffectName() && (ss.isIntermediate = 0 === this._postProcesses.length), ss._postProcesses = this._postProcesses.slice(0).concat(qs), qs.markTextureDirty()
            } else ss._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !ss.isReusable() && this._postProcesses.indexOf(ss) > -1 ? (Fs.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Ms || Ms < 0 ? this._postProcesses.push(ss) : null === this._postProcesses[Ms] ? this._postProcesses[Ms] = ss : this._postProcesses.splice(Ms, 0, ss), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.dYs(), this._postProcesses.indexOf(ss))
        }
        detachPostProcess(ss) {
          const Ms = this._postProcesses.indexOf(ss); - 1 !== Ms && (this._postProcesses[Ms] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.dYs(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return gs.c.Identity()
        }
        getViewMatrix(ss) {
          return !ss && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.kN().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(ss) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== ss && (this._projectionMatrix = ss)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(Ms) {
          if (this._doNotComputeProjectionMatrix || !Ms && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const qs = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = qs, this._refreshFrustumPlanes = !0;
          const Ps = this.hB(),
            as = this.kN(),
            Ys = Ps.wbs;
          if (this.mode === ss.PERSPECTIVE_CAMERA) {
            let Ms;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Ps.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Ms = as.useRightHandedSystem ? gs.c.PerspectiveFovRHToRef : gs.c.PerspectiveFovLHToRef, Ms(this.fov, Ps.getAspectRatio(this), Ys ? qs : this.minZ, Ys ? this.minZ : qs, this._projectionMatrix, this.fovMode === ss.FOVMODE_VERTICAL_FIXED, Ps.isNDCHalfZRange, this.projectionPlaneTilt, Ys)
          } else {
            const ss = Ps.getRenderWidth() / 2,
              Ms = Ps.getRenderHeight() / 2;
            as.useRightHandedSystem ? this.oblique ? gs.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Ms, this.orthoTop ?? Ms, Ys ? qs : this.minZ, Ys ? this.minZ : qs, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Ps.isNDCHalfZRange) : gs.c.OrthoOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Ms, this.orthoTop ?? Ms, Ys ? qs : this.minZ, Ys ? this.minZ : qs, this._projectionMatrix, Ps.isNDCHalfZRange) : this.oblique ? gs.c.ObliqueOffCenterLHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Ms, this.orthoTop ?? Ms, Ys ? qs : this.minZ, Ys ? this.minZ : qs, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Ps.isNDCHalfZRange) : gs.c.OrthoOffCenterLHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Ms, this.orthoTop ?? Ms, Ys ? qs : this.minZ, Ys ? this.minZ : qs, this._projectionMatrix, Ps.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = Ps.getRenderWidth(), this._cache.renderHeight = Ps.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(ss) {
          return (this.radius || (this.target ? gs.l.Distance(this.position, this.target) : this.position.length())) + ss
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? os.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = os.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), Ms && this.rigCameras.length > 0) {
            let Ms = !1;
            for (const qs of this.rigCameras) qs._updateFrustumPlanes(), Ms = Ms || ss.isInFrustum(qs._frustumPlanes);
            return Ms
          }
          return ss.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(ss) {
          return this._updateFrustumPlanes(), ss.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, Xs.m)("Ray")
        }
        getForwardRayToRef(ss) {
          throw (0, Xs.m)("Ray")
        }
        dispose(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.kN().stopAnimation(this), this.kN().removeCamera(this); this._rigCameras.length > 0;) {
            const ss = this._rigCameras.pop();
            ss && ss.dispose()
          }
          if (this._parentContainer) {
            const ss = this._parentContainer.cameras.indexOf(this);
            ss > -1 && this._parentContainer.cameras.splice(ss, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== ss.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let ss = this._postProcesses.length;
            for (; --ss >= 0;) {
              const Ms = this._postProcesses[ss];
              Ms && Ms.dispose(this)
            }
          }
          let Ps = this.customRenderTargets.length;
          for (; --Ps >= 0;) this.customRenderTargets[Ps].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.kN().hB().releaseRenderPassId(this.renderPassId), super.dispose(Ms, qs)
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
        setCameraRigMode(Ms, qs) {
          if (this.cameraRigMode !== Ms) {
            for (; this._rigCameras.length > 0;) {
              const ss = this._rigCameras.pop();
              ss && ss.dispose()
            }
            if (this.cameraRigMode = Ms, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = qs.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== ss.RIG_MODE_NONE) {
              const ss = this.createRigCamera(this.name + "_L", 0);
              ss && (ss._isLeftCamera = !0);
              const Ms = this.createRigCamera(this.name + "_R", 1);
              Ms && (Ms._isRightCamera = !0), ss && Ms && (this._rigCameras.push(ss), this._rigCameras.push(Ms))
            }
            this._setRigMode(qs), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(ss) {}
        _getVRProjectionMatrix() {
          return gs.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.hB().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(ss, Ms) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[ss] = Ms, "interaxialDistance" === ss && (this._cameraRigParams.stereoHalfAngle = Ms / .0637 * (Math.PI / 180))
        }
        createRigCamera(ss, Ms) {
          return null
        }
        _updateRigCameras() {
          for (let ss = 0; ss < this._rigCameras.length; ss++) this._rigCameras[ss].minZ = this.minZ, this._rigCameras[ss].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ss].fov = this.fov, this._rigCameras[ss].upVector.uL(this.upVector);
          this.cameraRigMode === ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const ss = Os.e.Serialize(this);
          return ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ss), this.inputs && this.inputs.serialize(ss), Os.e.AppendSerializedAnimations(this, ss), ss.GJ = this.serializeAnimationRanges(), ss.isEnabled = this.isEnabled(), ss
        }
        clone(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Ps = Os.e.Clone(ss.GetConstructorFromName(this.getClassName(), Ms, this.kN(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return Ps.name = Ms, Ps.parent = qs, this.onClonedObservable.notifyObservers(Ps), Ps
        }
        oMs(ss) {
          const Ms = gs.l.Zero();
          return this.getDirectionToRef(ss, Ms), Ms
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(ss, Ms) {
          gs.l.TransformNormalToRef(ss, this.getWorldMatrix(), Ms)
        }
        static GetConstructorFromName(Ms, qs, Ps) {
          let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Ys = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const bs = vs.c.Construct(Ms, qs, Ps, {
            interaxial_distance: as,
            isStereoscopicSideBySide: Ys
          });
          return bs || (() => ss._CreateDefaultParsedCamera(qs, Ps))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let ss = this.kN().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (ss *= -1), ss
        }
      }, (() => {
        const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(Is[Symbol.metadata] ?? null) : void 0;
        Ms = [(0, as.L)("position")], qs = [(0, as.L)("upVector")], zs = [(0, as.M)()], is = [(0, as.M)()], Ds = [(0, as.M)()], ts = [(0, as.M)()], Gs = [(0, as.M)()], Zs = [(0, as.M)()], Us = [(0, as.M)()], Qs = [(0, as.M)()], Ws = [(0, as.M)()], Es = [(0, as.M)()], cs = [(0, as.M)()], Ss = [(0, as.M)()], ps = [(0, as.M)()], Hs = [(0, as.M)()], Ks = [(0, as.M)()], ns = [(0, as.M)()], (0, Ps.i)(ss, null, zs, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoLeft" in ss,
            get: ss => ss.orthoLeft
          },
          metadata: Ys
        }, null, ks), (0, Ps.i)(ss, null, is, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoRight" in ss,
            get: ss => ss.orthoRight
          },
          metadata: Ys
        }, null, ks), (0, Ps.i)(ss, null, Ds, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoBottom" in ss,
            get: ss => ss.orthoBottom
          },
          metadata: Ys
        }, null, ks), (0, Ps.i)(ss, null, ts, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoTop" in ss,
            get: ss => ss.orthoTop
          },
          metadata: Ys
        }, null, ks), (0, Ps.i)(ss, null, Ws, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: ss => "inertia" in ss,
            get: ss => ss.inertia
          },
          metadata: Ys
        }, null, ks), (0, Ps.i)(ss, null, Es, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: ss => "mode" in ss,
            get: ss => ss.mode
          },
          metadata: Ys
        }, null, ks), (0, Ps.i)(null, null, Ms, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ss => "_position" in ss,
            get: ss => ss._position,
            set: (ss, Ms) => {
              ss._position = Ms
            }
          },
          metadata: Ys
        }, xs, Ls), (0, Ps.i)(null, null, qs, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: ss => "_upVector" in ss,
            get: ss => ss._upVector,
            set: (ss, Ms) => {
              ss._upVector = Ms
            }
          },
          metadata: Ys
        }, Ts, ls), (0, Ps.i)(null, null, Gs, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: ss => "fov" in ss,
            get: ss => ss.fov,
            set: (ss, Ms) => {
              ss.fov = Ms
            }
          },
          metadata: Ys
        }, As, fs), (0, Ps.i)(null, null, Zs, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: ss => "projectionPlaneTilt" in ss,
            get: ss => ss.projectionPlaneTilt,
            set: (ss, Ms) => {
              ss.projectionPlaneTilt = Ms
            }
          },
          metadata: Ys
        }, Rs, ys), (0, Ps.i)(null, null, Us, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "minZ" in ss,
            get: ss => ss.minZ,
            set: (ss, Ms) => {
              ss.minZ = Ms
            }
          },
          metadata: Ys
        }, Cs, es), (0, Ps.i)(null, null, Qs, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "maxZ" in ss,
            get: ss => ss.maxZ,
            set: (ss, Ms) => {
              ss.maxZ = Ms
            }
          },
          metadata: Ys
        }, hs, Ns), (0, Ps.i)(null, null, cs, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "layerMask" in ss,
            get: ss => ss.layerMask,
            set: (ss, Ms) => {
              ss.layerMask = Ms
            }
          },
          metadata: Ys
        }, us, Vs), (0, Ps.i)(null, null, Ss, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "fovMode" in ss,
            get: ss => ss.fovMode,
            set: (ss, Ms) => {
              ss.fovMode = Ms
            }
          },
          metadata: Ys
        }, ws, rs), (0, Ps.i)(null, null, ps, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "cameraRigMode" in ss,
            get: ss => ss.cameraRigMode,
            set: (ss, Ms) => {
              ss.cameraRigMode = Ms
            }
          },
          metadata: Ys
        }, ms, sM), (0, Ps.i)(null, null, Hs, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "interaxialDistance" in ss,
            get: ss => ss.interaxialDistance,
            set: (ss, Ms) => {
              ss.interaxialDistance = Ms
            }
          },
          metadata: Ys
        }, MM, qM), (0, Ps.i)(null, null, Ks, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: ss => "isStereoscopicSideBySide" in ss,
            get: ss => ss.isStereoscopicSideBySide,
            set: (ss, Ms) => {
              ss.isStereoscopicSideBySide = Ms
            }
          },
          metadata: Ys
        }, PM, aM), (0, Ps.i)(null, null, ns, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "ignoreCameraMaxZ" in ss,
            get: ss => ss.ignoreCameraMaxZ,
            set: (ss, Ms) => {
              ss.ignoreCameraMaxZ = Ms
            }
          },
          metadata: Ys
        }, YM, bM), Ys && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ys
        })
      })(), ss._CreateDefaultParsedCamera = (ss, Ms) => {
        throw (0, Xs.m)("UniversalCamera")
      }, ss.PERSPECTIVE_CAMERA = 0, ss.ORTHOGRAPHIC_CAMERA = 1, ss.FOVMODE_VERTICAL_FIXED = 0, ss.FOVMODE_HORIZONTAL_FIXED = 1, ss.RIG_MODE_NONE = 0, ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, ss.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, ss.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, ss.RIG_MODE_VR = 20, ss.RIG_MODE_CUSTOM = 22, ss.ForceAttachControlToAlwaysPreventDefault = !1, ss
    })();

    function Ds(ss, Ms) {
      const qs = ss.type,
        Ps = is.GetConstructorFromName(qs, ss.name, Ms, ss.interaxial_distance, ss.isStereoscopicSideBySide),
        as = Os.e.Parse(Ps, ss, Ms);
      if (void 0 !== ss.parentId && (as._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (as._waitingParentInstanceIndex = ss.parentInstanceIndex), as.inputs && (as.inputs.parse(ss), as._setupInputs()), ss.upVector && (as.upVector = gs.l.FromArray(ss.upVector)), as.setPosition && (as.position.BPs(0, 0, 0), as.setPosition(gs.l.FromArray(ss.position))), ss.target && as.setTarget && as.setTarget(gs.l.FromArray(ss.target)), ss.cameraRigMode) {
        const Ms = ss.interaxial_distance ? {
          interaxialDistance: ss.interaxial_distance
        } : {};
        as.setCameraRigMode(ss.cameraRigMode, Ms)
      }
      if (ss.animations) {
        for (let Ms = 0; Ms < ss.animations.length; Ms++) {
          const qs = ss.animations[Ms],
            Ps = (0, zs.b)("BABYLON.Animation");
          Ps && as.animations.push(Ps.Parse(qs))
        }
        vs.c.ParseAnimationRanges(as, ss, Ms)
      }
      return ss.autoAnimate && Ms.beginAnimation(as, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), void 0 !== ss.isEnabled && as.WU(ss.isEnabled), as
    }
    let ts = !1;

    function Gs() {
      ts || (ts = !0, is.Parse = Ds)
    }
  },
  43761: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(40067);
    class as {
      constructor(ss, Ms, qs) {
        this._cameraPosition = Ms, this._behavior = qs, this.activeInput = !1, this.speed = 1, this.Hss = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new Ps.l, this.rotationAccumulatedPixels = new Ps.l, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = Ps.l.Zero(), this.rotationDeltaCurrentFrame = Ps.l.Zero(), this._zoomVelocity = 0, this._panVelocity = new Ps.l, this.referenceFrameRate = 60, this._rotationVelocity = new Ps.l, this._prevFrameTimeMs = 0, this._scene = ss
      }
      computeCurrentFrameDeltas() {
        const ss = this._scene.hB().getDeltaTime(),
          Ms = this._getEffectiveDeltaMs(ss);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.lqs(0), this.rotationDeltaCurrentFrame.lqs(0), this.zoomDeltaCurrentFrame = 0, void(ss > 0 && (this._prevFrameTimeMs = ss));
        this.panDeltaCurrentFrame.lqs(0), this.rotationDeltaCurrentFrame.lqs(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.BPs(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * Ms, this.panDeltaCurrentFrame), this._rotationVelocity.BPs(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.BPs(this._rotationVelocity.x * this.speed * this.rotationXSpeed * Ms, this._rotationVelocity.y * this.speed * this.rotationYSpeed * Ms, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.Hss * this._zoomSpeedMultiplier) * Ms, ss > 0 && (this._prevFrameTimeMs = ss), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.lqs(0), this.rotationAccumulatedPixels.lqs(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.lqs(0), this.rotationAccumulatedPixels.lqs(0)
      }
      resetPanVelocity() {
        this._panVelocity.lqs(0), this.panAccumulatedPixels.lqs(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(ss) {
        const Ms = this._scene.hB().getDeltaTime(),
          qs = this._getEffectiveDeltaMs(Ms),
          Ps = 1e3 / this.referenceFrameRate;
        return Math.pow(ss, qs / Ps)
      }
      getFrameIndependentInputScale(ss) {
        const Ms = 1 - ss;
        if (Ms <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(ss)) / Ms
      }
      _getEffectiveDeltaMs(ss) {
        return ss > 0 ? ss : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(ss, Ms, qs) {
        let Ps = ss;
        const as = this._scene.hB().getDeltaTime(),
          Ys = this._getEffectiveDeltaMs(as);
        if (0 === Ys) return Ps;
        const bs = this.getFrameIndependentDecay(qs);
        if (Ps *= bs, 0 !== Ms || this.activeInput) {
          const ss = 1 - qs;
          Ps += Ms / Ys * (ss > 0 ? (1 - bs) / ss : 1)
        } else Math.abs(Ps) < 1e-6 && (Ps = 0);
        return Ps
      }
    }
  },
  43764: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    class Ps {
      constructor(ss, Ms) {
        this.inputMap = [], this.handlers = ss, this._createDefaultEntries = Ms, this.resetInputMap()
      }
      resolveInteraction(ss, Ms) {
        for (const qs of this.inputMap)
          if (qs.source === ss && this._entryMatches(qs, Ms)) return qs;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(ss, Ms, qs) {
        const Ps = this.inputMap;
        for (let as = 0; as < Ps.length; as++) {
          const Ys = Ps[as];
          if (Ys.source === ss && Ys.interaction === Ms && this._entryConditionsMatch(Ys, qs)) return Ys
        }
      }
      getEntries(ss, Ms, qs) {
        const Ps = [],
          as = this.inputMap;
        for (let Ys = 0; Ys < as.length; Ys++) {
          const bs = as[Ys];
          bs.source === ss && bs.interaction === Ms && this._entryConditionsMatch(bs, qs) && Ps.push(bs)
        }
        return Ps
      }
      addEntry(ss) {
        const Ms = this._entrySpecificity(ss);
        let qs = this.inputMap.length;
        for (let Ps = 0; Ps < this.inputMap.length; Ps++)
          if (this._entrySpecificity(this.inputMap[Ps]) < Ms) {
            qs = Ps;
            break
          } this.inputMap.splice(qs, 0, ss)
      }
      setInteraction(ss, Ms, qs) {
        const Ps = this.resolveInteraction(ss, Ms);
        return Ps && this._entryCoversAllConditionsOf(Ps, Ms) ? (Ps.interaction = qs, !0) : (this.addEntry({
          source: ss,
          ...Ms ?? {},
          interaction: qs
        }), !0)
      }
      _entryCoversAllConditionsOf(ss, Ms) {
        if (!Ms) return !0;
        const qs = ss;
        for (const Ps of Object.keys(Ms)) {
          const ss = Ms[Ps];
          if (void 0 !== ss)
            if ("modifiers" === Ps) {
              const Ms = qs.modifiers ?? {};
              for (const qs of Object.keys(ss))
                if (void 0 !== ss[qs] && void 0 === Ms[qs]) return !1
            } else if (void 0 === qs[Ps]) return !1
        }
        return !0
      }
      setInteractions(ss, Ms, qs) {
        let Ps = 0;
        const as = this.inputMap;
        for (let Ys = 0; Ys < as.length; Ys++) {
          const bs = as[Ys];
          bs.source === ss && this._entryMatches(bs, Ms) && (bs.interaction = qs, Ps++)
        }
        return Ps
      }
      _entryMatches(ss, Ms) {
        switch (ss.source) {
          case "pointer":
            return (void 0 === ss.button || ss.button === Ms?.button) && this._matchModifiers(ss.modifiers, Ms?.modifiers);
          case "wheel":
            return this._matchModifiers(ss.modifiers, Ms?.modifiers);
          case "touch":
            return void 0 === ss.touchCount || ss.touchCount === Ms?.touchCount;
          case "keyboard":
            return (void 0 === ss.key || (Array.isArray(ss.key) ? -1 !== ss.key.indexOf(Ms?.key ?? -1) : ss.key === Ms?.key)) && this._matchModifiers(ss.modifiers, Ms?.modifiers)
        }
      }
      _entryConditionsMatch(ss, Ms) {
        if (!Ms) return !0;
        switch (ss.source) {
          case "pointer":
            return (!("button" in Ms) || ss.button === Ms.button) && (!("modifiers" in Ms) || this._entryModifiersMatch(ss.modifiers, Ms.modifiers));
          case "wheel":
            return !("modifiers" in Ms) || this._entryModifiersMatch(ss.modifiers, Ms.modifiers);
          case "touch":
            return !("touchCount" in Ms) || ss.touchCount === Ms.touchCount;
          case "keyboard":
            if ("key" in Ms) {
              if (void 0 === ss.key) return void 0 === Ms.key;
              if (void 0 === Ms.key || (Array.isArray(ss.key) ? -1 === ss.key.indexOf(Ms.key) : ss.key !== Ms.key)) return !1
            }
            return !("modifiers" in Ms) || this._entryModifiersMatch(ss.modifiers, Ms.modifiers)
        }
      }
      _entrySpecificity(ss) {
        let Ms = 0;
        return "button" in ss && void 0 !== ss.button && Ms++, "key" in ss && void 0 !== ss.key && Ms++, "touchCount" in ss && void 0 !== ss.touchCount && Ms++, "modifiers" in ss && ss.modifiers && Ms++, Ms
      }
      _matchModifiers(ss, Ms) {
        return !ss || (void 0 === ss.ctrl || ss.ctrl === (Ms?.ctrl ?? !1)) && ((void 0 === ss.shift || ss.shift === (Ms?.shift ?? !1)) && (void 0 === ss.alt || ss.alt === (Ms?.alt ?? !1)))
      }
      _entryModifiersMatch(ss, Ms) {
        if (!Ms) return !ss;
        return void 0 !== Ms.ctrl || void 0 !== Ms.shift || void 0 !== Ms.alt ? (void 0 === Ms.ctrl || ss?.ctrl === Ms.ctrl) && ((void 0 === Ms.shift || ss?.shift === Ms.shift) && (void 0 === Ms.alt || ss?.alt === Ms.alt)) : !ss || void 0 === ss.ctrl && void 0 === ss.shift && void 0 === ss.alt
      }
    }
  },
  43745: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ds,
      e: () => Os
    });
    var Ps = qs(43529),
      as = qs(43533),
      Ys = qs(43751),
      bs = qs(40067),
      gs = qs(40076),
      vs = qs(43757),
      Fs = qs(43753),
      zs = qs(43761),
      Xs = qs(43764);
    class ds extends zs.d {
      constructor(ss, Ms, qs) {
        super(ss, Ms, qs), this.input = new Xs.c({
          translate: (ss, Ms, qs) => {
            this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += Ms, this.panAccumulatedPixels.z += qs
          },
          rotate: (ss, Ms) => {
            this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += Ms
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
    const os = bs.c.Zero(),
      Bs = bs.f.Identity();
    let Os = (() => {
        var ss;
        let Ms, qs, Fs, zs, Xs = Ys.b,
          Os = [],
          is = [],
          Ds = [],
          ts = [],
          Gs = [],
          Zs = [],
          Us = [],
          Qs = [];
        return ss = class extends Xs {
          get inertia() {
            return this._targetInertia
          }
          set inertia(ss) {
            this._targetInertia = ss, this.movement && (this.movement.panInertia = ss, this.movement.rotationInertia = ss)
          }
          constructor(ss, Ms, qs) {
            super(ss, Ms, qs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new bs.l(0, 0, 0), this.cameraRotation = new bs.k(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Ps.m)(this, Os, !1), this.rotation = ((0, Ps.m)(this, is), (0, Ps.m)(this, Ds, void 0)), this.rotationQuaternion = (0, Ps.m)(this, ts), this.speed = (0, Ps.m)(this, Gs, 2), this.noRotationConstraint = ((0, Ps.m)(this, Zs), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = gs.c, this._rotationEpsilon = gs.c, this.lockedTarget = (0, Ps.m)(this, Us, null), this._currentTarget = ((0, Ps.m)(this, Qs), bs.l.Zero()), this._initialFocalDistance = 1, this._viewMatrix = bs.c.Zero(), this._cameraTransformMatrix = bs.c.Zero(), this._cameraRotationMatrix = bs.c.Zero(), this._transformedReferencePoint = bs.l.Zero(), this._deferredPositionUpdate = new bs.l, this._deferredRotationQuaternionUpdate = new bs.f, this._deferredRotationUpdate = new bs.l, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = bs.l.Forward(this.kN().useRightHandedSystem), this.rotation = new bs.l(0, this.kN().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new ds(this.kN(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(ss) {
            this.getWorldMatrix();
            const Ms = bs.i.uB[0],
              qs = bs.i.uB[1];
            return qs.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(qs, Ms), Ms.scaleInPlace(ss), this.globalPosition.add(Ms)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const ss = this.lockedTarget;
              ss.computeWorldMatrix().getTranslationToRef(ss.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.BPs(0, 0, 0), this.cameraRotation.BPs(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new bs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new bs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new bs.f(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(ss) {
            ss || super._updateCache();
            const Ms = this._getLockedTargetPosition();
            Ms ? this._cache.lockedTarget ? this._cache.lockedTarget.uL(Ms) : this._cache.lockedTarget = Ms.clone() : this._cache.lockedTarget = null, this._cache.rotation.uL(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.uL(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const ss = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(ss) : !ss) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const ss = this.hB();
            return this.speed * Math.sqrt(ss.getDeltaTime() / (100 * ss.getFps()))
          }
          setTarget(ss) {
            this.upVector.normalize(), this._initialFocalDistance = ss.subtract(this.position).length(), this.position.z === ss.z && (this.position.z += gs.c), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.kN().useRightHandedSystem ? bs.c.LookAtRHToRef(this.position, ss, bs.l.UpReadOnly, os) : bs.c.LookAtLHToRef(this.position, ss, bs.l.UpReadOnly, os), os.invert();
            const Ms = this.rotationQuaternion || Bs;
            bs.f.FromRotationMatrixToRef(os, Ms), Ms.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(ss) {
            this.setTarget(ss)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(bs.i.Matrix[0]), bs.l.TransformNormalToRef(this.cameraDirection, bs.i.Matrix[0], bs.i.uB[0]), this._deferredPositionUpdate.addInPlace(bs.i.uB[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.uL(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.uL(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const ss = this.movement,
              Ms = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            ss.panAccumulatedPixels.addInPlace(this.cameraDirection), ss.rotationAccumulatedPixels.x += this.cameraRotation.x, ss.rotationAccumulatedPixels.y += this.cameraRotation.y, ss.computeCurrentFrameDeltas(), this.cameraDirection.uL(ss.panDeltaCurrentFrame), this.cameraRotation.set(ss.rotationDeltaCurrentFrame.x, ss.rotationDeltaCurrentFrame.y);
            const qs = this.speed * this._panningEpsilon;
            !Ms && Math.abs(this.cameraDirection.x) < qs && Math.abs(this.cameraDirection.y) < qs && Math.abs(this.cameraDirection.z) < qs && (this.cameraDirection.lqs(0), ss.resetPanVelocity());
            const Ps = this.invertRotation ? -this.inverseRotationSpeed : 1,
              as = this._decideIfNeedsToMove(),
              Ys = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.uL(this.rotation), this._deferredPositionUpdate.uL(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.uL(this.rotationQuaternion), as && this._updatePosition(), Ys) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * Ps, this._deferredRotationUpdate.y += this.cameraRotation.y * Ps, !this.noRotationConstraint) {
                const ss = 1.570796;
                this._deferredRotationUpdate.x > ss && (this._deferredRotationUpdate.x = ss), this._deferredRotationUpdate.x < -ss && (this._deferredRotationUpdate.x = -ss)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.uL(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (bs.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.uL(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.lqs(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : bs.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return bs.l.TransformNormalToRef(bs.l.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), bs.l.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? vs.d.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (bs.f.FromEulerVectorToRef(this.rotation, Bs), vs.d.Y.rotateByQuaternionToRef(Bs, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(ss, Ms, qs) {
            if (this.kN().useRightHandedSystem ? bs.c.LookAtRHToRef(ss, Ms, qs, this._viewMatrix) : bs.c.LookAtLHToRef(ss, Ms, qs, this._viewMatrix), this.parent) {
              const ss = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ss, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(Ms, qs) {
            if (this.cameraRigMode !== Ys.b.RIG_MODE_NONE) {
              const qs = new ss(Ms, this.position.clone(), this.kN());
              return qs.isRigCamera = !0, qs.rigParent = this, this.cameraRigMode === Ys.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new bs.f), qs._cameraRigParams = {}, qs.rotationQuaternion = new bs.f), qs.mode = this.mode, qs.orthoLeft = this.orthoLeft, qs.orthoRight = this.orthoRight, qs.orthoTop = this.orthoTop, qs.orthoBottom = this.orthoBottom, qs
            }
            return null
          }
          _updateRigCameras() {
            const ss = this._rigCameras[0],
              Ms = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case Ys.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Ys.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Ys.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case Ys.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Ys.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const qs = this.cameraRigMode === Ys.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  Ps = this.cameraRigMode === Ys.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * qs, ss), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Ps, Ms);
                break
              }
              case Ys.b.RIG_MODE_VR:
                ss.rotationQuaternion && Ms.rotationQuaternion && this.rotationQuaternion ? (ss.rotationQuaternion.uL(this.rotationQuaternion), Ms.rotationQuaternion.uL(this.rotationQuaternion)) : (ss.rotation.uL(this.rotation), Ms.rotation.uL(this.rotation)), ss.position.uL(this.position), Ms.position.uL(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(Ms, qs) {
            this.getTarget().subtractToRef(this.position, ss._TargetFocalPoint), ss._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const Ps = ss._TargetFocalPoint.addInPlace(this.position);
            bs.c.TranslationToRef(-Ps.x, -Ps.y, -Ps.z, ss._TargetTransformMatrix), ss._TargetTransformMatrix.multiplyToRef(bs.c.RotationAxis(qs.upVector, Ms), ss._RigCamTransformMatrix), bs.c.TranslationToRef(Ps.x, Ps.y, Ps.z, ss._TargetTransformMatrix), ss._RigCamTransformMatrix.multiplyToRef(ss._TargetTransformMatrix, ss._RigCamTransformMatrix), bs.l.TransformCoordinatesToRef(this.position, ss._RigCamTransformMatrix, qs.position), qs.setTarget(Ps)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const Ys = "function" === typeof Symbol && Symbol.metadata ? Object.create(Xs[Symbol.metadata] ?? null) : void 0;
          Ms = [(0, as.M)()], qs = [(0, as.L)()], Fs = [(0, as.M)()], zs = [(0, as.A)("lockedTargetId")], (0, Ps.i)(null, null, Ms, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: ss => "updateUpVectorFromRotation" in ss,
              get: ss => ss.updateUpVectorFromRotation,
              set: (ss, Ms) => {
                ss.updateUpVectorFromRotation = Ms
              }
            },
            metadata: Ys
          }, Os, is), (0, Ps.i)(null, null, qs, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: ss => "rotation" in ss,
              get: ss => ss.rotation,
              set: (ss, Ms) => {
                ss.rotation = Ms
              }
            },
            metadata: Ys
          }, Ds, ts), (0, Ps.i)(null, null, Fs, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: ss => "speed" in ss,
              get: ss => ss.speed,
              set: (ss, Ms) => {
                ss.speed = Ms
              }
            },
            metadata: Ys
          }, Gs, Zs), (0, Ps.i)(null, null, zs, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: ss => "lockedTarget" in ss,
              get: ss => ss.lockedTarget,
              set: (ss, Ms) => {
                ss.lockedTarget = Ms
              }
            },
            metadata: Ys
          }, Us, Qs), Ys && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ys
          })
        })(), ss._RigCamTransformMatrix = new bs.c, ss._TargetTransformMatrix = new bs.c, ss._TargetFocalPoint = new bs.l, ss
      })(),
      is = !1;

    function Ds() {
      is || (is = !0, Fs.c.AddNodeConstructor("TargetCamera", ((ss, Ms) => () => new Os(ss, bs.l.Zero(), Ms))))
    }
  },
  43478: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys
    });
    var Ps = qs(43425);
    let as = !1;

    function Ys() {
      as || (as = !0, Ps.d.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, Ps.d.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, Ps.d.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, Ps.d.prototype.getAspectRatio = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = ss.viewport;
        return this.getRenderWidth(Ms) * qs.width / (this.getRenderHeight(Ms) * qs.height)
      }, Ps.d.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, Ps.d.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  43571: (ss, Ms, qs) => {
    var Ps = qs(43425),
      as = qs(43580);
    let Ys = !1;
    Ys || (Ys = !0, (0, as.v)(), Ps.d.prototype._loadFileAsync = async function(ss, Ms, qs) {
      return await new Promise(((Ps, as) => {
        this._loadFile(ss, (ss => {
          Ps(ss)
        }), void 0, Ms, qs, ((ss, Ms) => {
          as(Ms)
        }))
      }))
    })
  },
  43569: (ss, Ms, qs) => {
    (0, qs(43487).e)()
  },
  43487: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(43425);
    let as = !1;

    function Ys() {
      as || (as = !0, Ps.d.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, Ps.d.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, Ps.d.prototype.createRenderPassId = function(ss) {
        const Ms = ++Ps.d._RenderPassIdCounter;
        return this._renderPassNames[Ms] = ss ?? "NONAME", Ms
      }, Ps.d.prototype.releaseRenderPassId = function(ss) {
        this._renderPassNames[ss] = void 0;
        for (let Ms = 0; Ms < this.scenes.length; ++Ms) {
          const qs = this.scenes[Ms];
          for (let Ms = 0; Ms < qs.meshes.length; ++Ms) {
            const Ps = qs.meshes[Ms];
            if (Ps._releaseRenderPassId(ss), Ps.iH)
              for (let Ms = 0; Ms < Ps.iH.length; ++Ms) {
                Ps.iH[Ms]._removeDrawWrapper(ss)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(ss)
      })
    }
  },
  43613: (ss, Ms, qs) => {
    var Ps = qs(43619),
      as = qs(43425);
    let Ys = !1;
    Ys || (Ys = !0, as.d.GetCompatibleTextureLoader = Ps.e)
  },
  43493: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys
    });
    var Ps = qs(43364);
    let as = !1;

    function Ys() {
      as || (as = !0, Ps.ThinEngine.prototype.setAlphaMode = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[qs] === ss) {
          if (!Ms) {
            const Ms = 0 === ss;
            this.depthCullingState.depthMask !== Ms && (this.depthCullingState.depthMask = Ms)
          }
          return
        }
        const Ps = 0 === ss;
        this._alphaState.setAlphaBlend(!Ps, qs), this._alphaState.setAlphaMode(ss, qs), Ms || (this.depthCullingState.depthMask = Ps), this._alphaMode[qs] = ss
      })
    }
  },
  43505: (ss, Ms, qs) => {
    var Ps = qs(43358),
      as = qs(41789),
      Ys = qs(43364),
      bs = qs(43514),
      gs = qs(43466);
    class vs extends bs.b {
      setDepthStencilTexture(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(ss, Ms), !ss) return;
        const qs = this._engine,
          Ps = this._context,
          as = ss._hardwareTexture;
        if (as && ss._autoMSAAManagement && this._MSAAFramebuffer) {
          const Ms = qs._currentFramebuffer;
          qs._bindUnboundFramebuffer(this._MSAAFramebuffer), Ps.framebufferRenderbuffer(Ps.FRAMEBUFFER, (0, gs.b)(ss.format) ? Ps.DEPTH_STENCIL_ATTACHMENT : Ps.DEPTH_ATTACHMENT, Ps.RENDERBUFFER, as.getMSAARenderBuffer()), qs._bindUnboundFramebuffer(Ms)
        }
      }
      constructor(ss, Ms, qs, Ps, as) {
        super(ss, Ms, qs, Ps), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = as
      }
      _cloneRenderTargetWrapper() {
        let ss;
        return this._colorTextureArray && this._depthStencilTextureArray ? (ss = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), ss.texture.isReady = !0) : ss = super._cloneRenderTargetWrapper(), ss
      }
      _swapRenderTargetWrapper(ss) {
        super._swapRenderTargetWrapper(ss), ss._framebuffer = this._framebuffer, ss._depthStencilBuffer = this._depthStencilBuffer, ss._MSAAFramebuffer = this._MSAAFramebuffer, ss._colorTextureArray = this._colorTextureArray, ss._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ys = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const ss = this._engine,
            Ms = ss._currentFramebuffer,
            qs = this._context;
          ss._bindUnboundFramebuffer(this._framebuffer), qs.framebufferRenderbuffer(qs.FRAMEBUFFER, qs.DEPTH_STENCIL_ATTACHMENT, qs.RENDERBUFFER, null), qs.framebufferRenderbuffer(qs.FRAMEBUFFER, qs.DEPTH_ATTACHMENT, qs.RENDERBUFFER, null), qs.framebufferRenderbuffer(qs.FRAMEBUFFER, qs.STENCIL_ATTACHMENT, qs.RENDERBUFFER, null), ss._bindUnboundFramebuffer(Ms), qs.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(ss, Ms, qs, Ps, as, Ys)
      }
      shareDepth(ss) {
        super.shareDepth(ss);
        const Ms = this._context,
          qs = this._depthStencilBuffer,
          Ps = ss._MSAAFramebuffer || ss._framebuffer,
          as = this._engine;
        ss._depthStencilBuffer && ss._depthStencilBuffer !== qs && Ms.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = qs;
        const Ys = ss._generateStencilBuffer ? Ms.DEPTH_STENCIL_ATTACHMENT : Ms.DEPTH_ATTACHMENT;
        as._bindUnboundFramebuffer(Ps), Ms.framebufferRenderbuffer(Ms.FRAMEBUFFER, Ys, Ms.RENDERBUFFER, qs), as._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const as = ss._hardwareTexture;
        if (!as) return;
        const Ys = this._framebuffer,
          bs = this._engine,
          gs = bs._currentFramebuffer;
        let vs;
        if (bs._bindUnboundFramebuffer(Ys), bs.tO > 1) {
          const Ys = this._context;
          vs = Ys["COLOR_ATTACHMENT" + Ms], ss.is2DArray || ss.is3D ? (qs = qs ?? this.layerIndices?.[Ms] ?? 0, Ys.framebufferTextureLayer(Ys.FRAMEBUFFER, vs, as.underlyingResource, Ps, qs)) : ss.isCube ? (qs = qs ?? this.faceIndices?.[Ms] ?? 0, Ys.framebufferTexture2D(Ys.FRAMEBUFFER, vs, Ys.TEXTURE_CUBE_MAP_POSITIVE_X + qs, as.underlyingResource, Ps)) : Ys.framebufferTexture2D(Ys.FRAMEBUFFER, vs, Ys.TEXTURE_2D, as.underlyingResource, Ps)
        } else {
          const ss = this._context;
          vs = ss["COLOR_ATTACHMENT" + Ms + "_WEBGL"];
          const Ys = void 0 !== qs ? ss.TEXTURE_CUBE_MAP_POSITIVE_X + qs : ss.TEXTURE_2D;
          ss.framebufferTexture2D(ss.FRAMEBUFFER, vs, Ys, as.underlyingResource, Ps)
        }
        if (ss._autoMSAAManagement && this._MSAAFramebuffer) {
          const ss = this._context;
          bs._bindUnboundFramebuffer(this._MSAAFramebuffer), ss.framebufferRenderbuffer(ss.FRAMEBUFFER, vs, ss.RENDERBUFFER, as.getMSAARenderBuffer())
        }
        bs._bindUnboundFramebuffer(gs)
      }
      setTexture(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(ss, Ms, qs), this._bindTextureRenderTarget(ss, Ms)
      }
      setLayerAndFaceIndices(ss, Ms) {
        if (super.setLayerAndFaceIndices(ss, Ms), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const qs = this._attachments?.length ?? this.textures.length;
        for (let Ps = 0; Ps < qs; Ps++) {
          const ss = this.textures[Ps];
          ss && (ss.is2DArray || ss.is3D ? this._bindTextureRenderTarget(ss, Ps, this.layerIndices[Ps]) : ss.isCube ? this._bindTextureRenderTarget(ss, Ps, this.faceIndices[Ps]) : this._bindTextureRenderTarget(ss, Ps))
        }
      }
      setLayerAndFaceIndex() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(ss, Ms, qs), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const Ps = this.textures[ss];
        Ps.is2DArray || Ps.is3D ? this._bindTextureRenderTarget(this.textures[ss], ss, this.layerIndices[ss]) : Ps.isCube && this._bindTextureRenderTarget(this.textures[ss], ss, this.faceIndices[ss])
      }
      resolveMSAATextures() {
        const ss = this._engine,
          Ms = ss._currentFramebuffer;
        ss._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), ss._bindUnboundFramebuffer(Ms)
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const Ms = this._context;
        ss || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (Ms.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (Ms.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (Ms.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(ss)
      }
    }
    let Fs = !1;
    Fs || (Fs = !0, Ys.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(ss, Ms, qs) {
      const Ps = new vs(ss, Ms, qs, this, this._gl);
      return this._renderTargetWrapperCache.push(Ps), Ps
    }, Ys.ThinEngine.prototype.createRenderTargetTexture = function(ss, Ms) {
      const qs = this._createHardwareRenderTargetWrapper(!1, !1, ss);
      let Ps, as, Ys = !0,
        bs = !1,
        gs = !1,
        vs = 1;
      void 0 !== Ms && "object" === typeof Ms && (Ys = Ms.generateDepthBuffer ?? !0, bs = !!Ms.generateStencilBuffer, gs = !!Ms.noColorAttachment, Ps = Ms.colorAttachment, vs = Ms.samples ?? 1, as = Ms.label);
      const Fs = Ps || (gs ? null : this._createInternalTexture(ss, Ms, !0, 5)),
        zs = ss.width || ss,
        Xs = ss.height || ss,
        ds = this._currentFramebuffer,
        os = this._gl,
        Bs = os.createFramebuffer();
      if (this._bindUnboundFramebuffer(Bs), qs._depthStencilBuffer = this._setupFramebufferDepthAttachments(bs, Ys, zs, Xs), !Fs || Fs.is2DArray || Fs.is3D || os.framebufferTexture2D(os.FRAMEBUFFER, os.COLOR_ATTACHMENT0, os.TEXTURE_2D, Fs._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(ds), qs.label = as ?? "RenderTargetWrapper", qs._framebuffer = Bs, qs._generateDepthBuffer = Ys, qs._generateStencilBuffer = bs, qs.setTextures(Fs), Ps) {
        if (qs._samples = Ps.samples, Ps.samples > 1) {
          const ss = Ps._hardwareTexture.getMSAARenderBuffer(0);
          qs._MSAAFramebuffer = os.createFramebuffer(), this._bindUnboundFramebuffer(qs._MSAAFramebuffer), os.framebufferRenderbuffer(os.FRAMEBUFFER, os.COLOR_ATTACHMENT0, os.RENDERBUFFER, ss), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(qs, vs);
      return qs
    }, Ys.ThinEngine.prototype._createDepthStencilTexture = function(ss, Ms, qs) {
      const Ys = this._gl,
        bs = ss.layers || 0,
        vs = ss.depth || 0;
      let Fs = Ys.TEXTURE_2D;
      0 !== bs ? Fs = Ys.TEXTURE_2D_ARRAY : 0 !== vs && (Fs = Ys.TEXTURE_3D);
      const zs = new Ps.e(this, 12);
      if (zs.label = Ms.label, !this._caps.depthTextureExtension) return as.e.Error("Depth texture is not supported by your browser or hardware."), zs;
      const Xs = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...Ms
      };
      if (this._bindTextureDirectly(Fs, zs, !0), this._setupDepthStencilTexture(zs, ss, 0 !== Xs.comparisonFunction && Xs.bilinearFiltering, Xs.comparisonFunction, Xs.samples), void 0 !== Xs.depthTextureFormat) {
        if (15 !== Xs.depthTextureFormat && 16 !== Xs.depthTextureFormat && 17 !== Xs.depthTextureFormat && 13 !== Xs.depthTextureFormat && 14 !== Xs.depthTextureFormat && 18 !== Xs.depthTextureFormat) return as.e.Error(`Depth texture ${Xs.depthTextureFormat} format is not supported.`), zs;
        zs.format = Xs.depthTextureFormat
      } else zs.format = Xs.generateStencil ? 13 : 16;
      const ds = (0, gs.b)(zs.format),
        os = this._getWebGLTextureTypeFromDepthTextureFormat(zs.format),
        Bs = ds ? Ys.DEPTH_STENCIL : Ys.DEPTH_COMPONENT,
        Os = this._getInternalFormatFromDepthTextureFormat(zs.format, !0, ds);
      return zs.is2DArray ? Ys.texImage3D(Fs, 0, Os, zs.width, zs.height, bs, 0, Bs, os, null) : zs.is3D ? Ys.texImage3D(Fs, 0, Os, zs.width, zs.height, vs, 0, Bs, os, null) : Ys.texImage2D(Fs, 0, Os, zs.width, zs.height, 0, Bs, os, null), this._bindTextureDirectly(Fs, null), this._internalTexturesCache.push(zs), qs._depthStencilBuffer && (Ys.deleteRenderbuffer(qs._depthStencilBuffer), qs._depthStencilBuffer = null), this._bindUnboundFramebuffer(qs._MSAAFramebuffer ?? qs._framebuffer), qs._generateStencilBuffer = ds, qs._depthStencilTextureWithStencil = ds, qs._depthStencilBuffer = this._setupFramebufferDepthAttachments(qs._generateStencilBuffer, qs._generateDepthBuffer, qs.width, qs.height, qs.samples, zs.format), this._bindUnboundFramebuffer(null), zs
    }, Ys.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(ss, Ms) {
      if (this.tO < 2 || !ss) return 1;
      if (ss.samples === Ms) return Ms;
      const qs = this._gl;
      Ms = Math.min(Ms, this.getCaps().maxMSAASamples), ss._depthStencilBuffer && (qs.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = null), ss._MSAAFramebuffer && (qs.deleteFramebuffer(ss._MSAAFramebuffer), ss._MSAAFramebuffer = null);
      const Ps = ss.texture?._hardwareTexture;
      if (Ps?.releaseMSAARenderBuffers(), ss.texture && Ms > 1 && "function" === typeof qs.renderbufferStorageMultisample) {
        const as = qs.createFramebuffer();
        if (!as) throw new Error("Unable to create multi sampled framebuffer");
        ss._MSAAFramebuffer = as, this._bindUnboundFramebuffer(ss._MSAAFramebuffer);
        const Ys = this._createRenderBuffer(ss.texture.width, ss.texture.height, Ms, -1, this._getRGBABufferInternalSizedFormat(ss.texture.type, ss.texture.format, ss.texture._useSRGBBuffer), qs.COLOR_ATTACHMENT0, !1);
        if (!Ys) throw new Error("Unable to create multi sampled framebuffer");
        Ps?.addMSAARenderBuffer(Ys)
      }
      this._bindUnboundFramebuffer(ss._MSAAFramebuffer ?? ss._framebuffer), ss.texture && (ss.texture.samples = Ms), ss._samples = Ms;
      const as = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
      return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, Ms, as), this._bindUnboundFramebuffer(null), Ms
    }, Ys.ThinEngine.prototype._setupDepthStencilTexture = function(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const Ys = Ms.width ?? Ms,
        bs = Ms.height ?? Ms,
        gs = Ms.layers || 0,
        vs = Ms.depth || 0;
      ss.baseWidth = Ys, ss.baseHeight = bs, ss.width = Ys, ss.height = bs, ss.is2DArray = gs > 0, ss.depth = gs || vs, ss.isReady = !0, ss.samples = as, ss.generateMipMaps = !1, ss.samplingMode = qs ? 2 : 1, ss.type = 0, ss._comparisonFunction = Ps;
      const Fs = this._gl,
        zs = this._getTextureTarget(ss),
        Xs = this._getSamplingParameters(ss.samplingMode, !1);
      Fs.texParameteri(zs, Fs.TEXTURE_MAG_FILTER, Xs.mag), Fs.texParameteri(zs, Fs.TEXTURE_MIN_FILTER, Xs.min), Fs.texParameteri(zs, Fs.TEXTURE_WRAP_S, Fs.CLAMP_TO_EDGE), Fs.texParameteri(zs, Fs.TEXTURE_WRAP_T, Fs.CLAMP_TO_EDGE), this.tO > 1 && (0 === Ps ? (Fs.texParameteri(zs, Fs.TEXTURE_COMPARE_FUNC, 515), Fs.texParameteri(zs, Fs.TEXTURE_COMPARE_MODE, Fs.NONE)) : (Fs.texParameteri(zs, Fs.TEXTURE_COMPARE_FUNC, Ps), Fs.texParameteri(zs, Fs.TEXTURE_COMPARE_MODE, Fs.COMPARE_REF_TO_TEXTURE)))
    })
  },
  43349: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps.e
    });
    var Ps = qs(43354);
    (0, qs(43493).c)();
    var as = qs(43364);
    let Ys = !1;
    ! function() {
      if (Ys) return;
      Ys = !0;
      const ss = new WeakMap,
        Ms = new WeakMap,
        qs = new WeakMap,
        Ps = new WeakMap;
      as.ThinEngine.prototype.getAlphaToCoverage = function() {
        return ss.get(this) ?? !1
      }, as.ThinEngine.prototype.setAlphaToCoverage = function(qs) {
        (ss.get(this) !== qs || this._gl && Ms.get(this) !== this._gl) && (ss.set(this, qs), this._gl && (qs ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), Ms.set(this, this._gl)))
      }, Object.defineProperty(as.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (Ps.get(this) !== this._gl && (qs.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), Ps.set(this, this._gl)), qs.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var bs = qs(43358),
      gs = qs(41789),
      vs = qs(43453);
    let Fs = !1;
    ! function() {
      function ss(ss, Ms, qs, Ps) {
        let as, Ys = 1;
        1 === Ps ? as = new Float32Array(Ms * qs * 4) : 2 === Ps ? (as = new Uint16Array(Ms * qs * 4), Ys = 15360) : as = 7 === Ps ? new Uint32Array(Ms * qs * 4) : new Uint8Array(Ms * qs * 4);
        for (let bs = 0; bs < Ms; bs++)
          for (let Ps = 0; Ps < qs; Ps++) {
            const qs = 3 * (Ps * Ms + bs),
              gs = 4 * (Ps * Ms + bs);
            as[gs + 0] = ss[qs + 0], as[gs + 1] = ss[qs + 1], as[gs + 2] = ss[qs + 2], as[gs + 3] = Ys
          }
        return as
      }

      function Ms(ss) {
        return function(Ms, qs, Ps, as, Ys, gs, vs, Fs) {
          let zs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Xs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const ds = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            os = ss ? 10 : 11,
            Bs = new bs.e(this, os);
          Bs.baseWidth = qs, Bs.baseHeight = Ps, Bs.baseDepth = as, Bs.width = qs, Bs.height = Ps, Bs.depth = as, Bs.format = Ys, Bs.type = Xs, Bs.generateMipMaps = gs, Bs.samplingMode = Fs, ss ? Bs.is3D = !0 : Bs.is2DArray = !0, this._doNotHandleContextLost || (Bs._bufferView = Ms), ss ? this.updateRawTexture3D(Bs, Ms, Ys, vs, zs, Xs) : this.updateRawTexture2DArray(Bs, Ms, Ys, vs, zs, Xs), this._bindTextureDirectly(ds, Bs, !0);
          const Os = this._getSamplingParameters(Fs, gs);
          return this._gl.texParameteri(ds, this._gl.TEXTURE_MAG_FILTER, Os.mag), this._gl.texParameteri(ds, this._gl.TEXTURE_MIN_FILTER, Os.min), gs && this._gl.generateMipmap(ds), this._bindTextureDirectly(ds, null), this._internalTexturesCache.push(Bs), Bs
        }
      }

      function qs(ss) {
        return function(Ms, qs, Ps, as) {
          let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const gs = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            vs = this._getWebGLTextureType(bs),
            Fs = this._getInternalFormat(Ps),
            zs = this._getRGBABufferInternalSizedFormat(bs, Ps);
          this._bindTextureDirectly(gs, Ms, !0), this._unpackFlipY(void 0 === as || !!as), this._doNotHandleContextLost || (Ms._bufferView = qs, Ms.format = Ps, Ms.invertY = as, Ms._compression = Ys), Ms.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Ys && qs ? this._gl.compressedTexImage3D(gs, 0, this.getCaps().s3tc[Ys], Ms.width, Ms.height, Ms.depth, 0, qs) : this._gl.texImage3D(gs, 0, zs, Ms.width, Ms.height, Ms.depth, 0, Fs, vs, qs), Ms.generateMipMaps && this._gl.generateMipmap(gs), this._bindTextureDirectly(gs, null), Ms.isReady = !0
        }
      }
      Fs || (Fs = !0, as.ThinEngine.prototype.updateRawTexture = function(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!ss) return;
        const gs = this._getRGBABufferInternalSizedFormat(Ys, qs, bs),
          vs = this._getInternalFormat(qs),
          Fs = this._getWebGLTextureType(Ys);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === Ps || !!Ps), this._doNotHandleContextLost || (ss._bufferView = Ms, ss.format = qs, ss.type = Ys, ss.invertY = Ps, ss._compression = as), ss.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), as && Ms ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[as], ss.width, ss.height, 0, Ms) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, gs, ss.width, ss.height, 0, vs, Fs, Ms), ss.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), ss.isReady = !0
      }, as.ThinEngine.prototype.createRawTexture = function(ss, Ms, qs, Ps, as, Ys, gs) {
        let vs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          zs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Xs = new bs.e(this, 3);
        Xs.baseWidth = Ms, Xs.baseHeight = qs, Xs.width = Ms, Xs.height = qs, Xs.format = Ps, Xs.generateMipMaps = as, Xs.samplingMode = gs, Xs.invertY = Ys, Xs._compression = vs, Xs.type = Fs, Xs._useSRGBBuffer = this._getUseSRGBBuffer(zs, !as), this._doNotHandleContextLost || (Xs._bufferView = ss), this.updateRawTexture(Xs, ss, Ps, Ys, vs, Fs, Xs._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, Xs, !0);
        const ds = this._getSamplingParameters(gs, as);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, ds.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, ds.min), as && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(Xs), Xs
      }, as.ThinEngine.prototype.createRawCubeTexture = function(ss, Ms, qs, Ps, as, Ys, Fs) {
        let zs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const Xs = this._gl,
          ds = new bs.e(this, 8);
        ds.isCube = !0, ds.format = qs, ds.type = Ps, this._doNotHandleContextLost || (ds._bufferViewArray = ss);
        const os = this._getWebGLTextureType(Ps);
        let Bs = this._getInternalFormat(qs);
        Bs === Xs.RGB && (Bs = Xs.RGBA), os !== Xs.FLOAT || this._caps.textureFloatLinearFiltering ? os !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? os !== Xs.FLOAT || this._caps.textureFloatRender ? os !== Xs.HALF_FLOAT || this._caps.colorBufferFloat || (as = !1, gs.e.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (as = !1, gs.e.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (as = !1, Fs = 1, gs.e.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (as = !1, Fs = 1, gs.e.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const Os = Ms,
          is = Os;
        ds.width = Os, ds.height = is, ds.invertY = Ys, ds._compression = zs;
        if (!this.needPOTTextures || (0, vs.f)(ds.width) && (0, vs.f)(ds.height) || (as = !1), ss) this.updateRawCubeTexture(ds, ss, qs, Ps, Ys, zs);
        else {
          const ss = this._getRGBABufferInternalSizedFormat(Ps),
            Ms = 0;
          this._bindTextureDirectly(Xs.TEXTURE_CUBE_MAP, ds, !0);
          for (let qs = 0; qs < 6; qs++) zs ? Xs.compressedTexImage2D(Xs.TEXTURE_CUBE_MAP_POSITIVE_X + qs, Ms, this.getCaps().s3tc[zs], ds.width, ds.height, 0, void 0) : Xs.texImage2D(Xs.TEXTURE_CUBE_MAP_POSITIVE_X + qs, Ms, ss, ds.width, ds.height, 0, Bs, os, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ds, !0), ss && as && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const Ds = this._getSamplingParameters(Fs, as);
        return Xs.texParameteri(Xs.TEXTURE_CUBE_MAP, Xs.TEXTURE_MAG_FILTER, Ds.mag), Xs.texParameteri(Xs.TEXTURE_CUBE_MAP, Xs.TEXTURE_MIN_FILTER, Ds.min), Xs.texParameteri(Xs.TEXTURE_CUBE_MAP, Xs.TEXTURE_WRAP_S, Xs.CLAMP_TO_EDGE), Xs.texParameteri(Xs.TEXTURE_CUBE_MAP, Xs.TEXTURE_WRAP_T, Xs.CLAMP_TO_EDGE), this._bindTextureDirectly(Xs.TEXTURE_CUBE_MAP, null), ds.generateMipMaps = as, ds.samplingMode = Fs, ds.isReady = !0, ds
      }, as.ThinEngine.prototype.updateRawCubeTexture = function(Ms, qs, Ps, as, Ys) {
        let bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          gs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        Ms._bufferViewArray = qs, Ms.format = Ps, Ms.type = as, Ms.invertY = Ys, Ms._compression = bs;
        const Fs = this._gl,
          zs = this._getWebGLTextureType(as);
        let Xs = this._getInternalFormat(Ps);
        const ds = this._getRGBABufferInternalSizedFormat(as);
        let os = !1;
        Xs === Fs.RGB && (Xs = Fs.RGBA, os = !0), this._bindTextureDirectly(Fs.TEXTURE_CUBE_MAP, Ms, !0), this._unpackFlipY(void 0 === Ys || !!Ys), Ms.width % 4 !== 0 && Fs.pixelStorei(Fs.UNPACK_ALIGNMENT, 1);
        for (let vs = 0; vs < 6; vs++) {
          let Ps = qs[vs];
          bs ? Fs.compressedTexImage2D(Fs.TEXTURE_CUBE_MAP_POSITIVE_X + vs, gs, this.getCaps().s3tc[bs], Ms.width, Ms.height, 0, Ps) : (os && (Ps = ss(Ps, Ms.width, Ms.height, as)), Fs.texImage2D(Fs.TEXTURE_CUBE_MAP_POSITIVE_X + vs, gs, ds, Ms.width, Ms.height, 0, Xs, zs, Ps))
        }(!this.needPOTTextures || (0, vs.f)(Ms.width) && (0, vs.f)(Ms.height)) && Ms.generateMipMaps && 0 === gs && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Ms.isReady = !0
      }, as.ThinEngine.prototype.createRawCubeTextureFromUrl = function(Ms, qs, Ps, as, Ys, bs, gs, vs) {
        let Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          zs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Xs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          ds = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const os = this._gl,
          Bs = this.createRawCubeTexture(null, Ps, as, Ys, !bs, ds, Xs, null);
        qs?.addPendingData(Bs), Bs.url = Ms, Bs.isReady = !1, this._internalTexturesCache.push(Bs);
        const Os = (ss, Ms) => {
            qs?.removePendingData(Bs), zs && zs(ss ? ss.status + " " + ss.statusText : "Failed to parse texture data", Ms)
          },
          is = async Ms => {
            if (!Bs._hardwareTexture) return;
            const Ps = gs(Ms);
            if (!Ps) return;
            const bs = Ps instanceof Promise ? await Ps : Ps,
              zs = Bs.width;
            if (vs) {
              const Ms = this._getWebGLTextureType(Ys);
              let qs = this._getInternalFormat(as);
              const Ps = this._getRGBABufferInternalSizedFormat(Ys);
              let gs = !1;
              qs === os.RGB && (qs = os.RGBA, gs = !0), this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, Bs, !0), this._unpackFlipY(!1);
              const Fs = vs(bs);
              for (let as = 0; as < Fs.length; as++) {
                const bs = zs >> as;
                for (let vs = 0; vs < 6; vs++) {
                  let zs = Fs[as][vs];
                  gs && (zs = ss(zs, bs, bs, Ys)), os.texImage2D(vs, as, Ps, bs, bs, 0, qs, Ms, zs)
                }
              }
              this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(Bs, bs, as, Ys, ds);
            Bs.isReady = !0, qs?.removePendingData(Bs), Bs.onLoadedObservable.notifyObservers(Bs), Bs.onLoadedObservable.clear(), Fs && Fs()
          };
        return this._loadFile(Ms, (ss => {
          is(ss).catch((ss => {
            Os(void 0, ss)
          }))
        }), void 0, qs?.offlineProvider, !0, Os), Bs
      }, as.ThinEngine.prototype.createRawTexture2DArray = Ms(!1), as.ThinEngine.prototype.createRawTexture3D = Ms(!0), as.ThinEngine.prototype.updateRawTexture2DArray = qs(!1), as.ThinEngine.prototype.updateRawTexture3D = qs(!0))
    }();
    var zs = qs(43404);
    let Xs = !1;
    Xs || (Xs = !0, as.ThinEngine.prototype._readTexturePixelsSync = function(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        gs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        Fs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const Xs = this._gl;
      if (!Xs) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const ss = Xs.createFramebuffer();
        if (!ss) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = ss
      }
      Xs.bindFramebuffer(Xs.FRAMEBUFFER, this._dummyFramebuffer), Ps > -1 && (ss.is2DArray || ss.is3D) ? Xs.framebufferTextureLayer(Xs.FRAMEBUFFER, Xs.COLOR_ATTACHMENT0, ss._hardwareTexture?.underlyingResource, as, Ps) : Ps > -1 ? Xs.framebufferTexture2D(Xs.FRAMEBUFFER, Xs.COLOR_ATTACHMENT0, Xs.TEXTURE_CUBE_MAP_POSITIVE_X + Ps, ss._hardwareTexture?.underlyingResource, as) : Xs.framebufferTexture2D(Xs.FRAMEBUFFER, Xs.COLOR_ATTACHMENT0, Xs.TEXTURE_2D, ss._hardwareTexture?.underlyingResource, as);
      let ds = void 0 !== ss.type ? this._getWebGLTextureType(ss.type) : Xs.UNSIGNED_BYTE;
      return gs ? Ys || (Ys = (0, zs.l)(ss.type, 4 * Ms * qs)) : ds === Xs.UNSIGNED_BYTE ? (Ys || (Ys = new Uint8Array(4 * Ms * qs)), ds = Xs.UNSIGNED_BYTE) : (Ys || (Ys = new Float32Array(4 * Ms * qs)), ds = Xs.FLOAT), bs && this.flushFramebuffer(), Xs.readPixels(vs, Fs, Ms, qs, Xs.RGBA, ds, Ys), Xs.bindFramebuffer(Xs.FRAMEBUFFER, this._currentFramebuffer), Ys
    }, as.ThinEngine.prototype._readTexturePixels = function(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        gs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        Fs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs))
    }), (0, qs(43502).e)();
    let ds = !1;
    ds || (ds = !0, as.ThinEngine.prototype._createDepthStencilCubeTexture = function(ss, Ms) {
      const qs = new bs.e(this, 12);
      if (qs.isCube = !0, 1 === this.tO) return gs.e.Error("Depth cube texture is not supported by WebGL 1."), qs;
      const Ps = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...Ms
        },
        as = this._gl;
      this._bindTextureDirectly(as.TEXTURE_CUBE_MAP, qs, !0), this._setupDepthStencilTexture(qs, ss, Ps.bilinearFiltering, Ps.comparisonFunction);
      for (let Ys = 0; Ys < 6; Ys++) Ps.generateStencil ? as.texImage2D(as.TEXTURE_CUBE_MAP_POSITIVE_X + Ys, 0, as.DEPTH24_STENCIL8, ss, ss, 0, as.DEPTH_STENCIL, as.UNSIGNED_INT_24_8, null) : as.texImage2D(as.TEXTURE_CUBE_MAP_POSITIVE_X + Ys, 0, as.DEPTH_COMPONENT24, ss, ss, 0, as.DEPTH_COMPONENT, as.UNSIGNED_INT, null);
      return this._bindTextureDirectly(as.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(qs), qs
    }, as.ThinEngine.prototype._setCubeMapTextureParams = function(ss, Ms, qs) {
      const Ps = this._gl;
      Ps.texParameteri(Ps.TEXTURE_CUBE_MAP, Ps.TEXTURE_MAG_FILTER, Ps.LINEAR), Ps.texParameteri(Ps.TEXTURE_CUBE_MAP, Ps.TEXTURE_MIN_FILTER, Ms ? Ps.LINEAR_MIPMAP_LINEAR : Ps.LINEAR), Ps.texParameteri(Ps.TEXTURE_CUBE_MAP, Ps.TEXTURE_WRAP_S, Ps.CLAMP_TO_EDGE), Ps.texParameteri(Ps.TEXTURE_CUBE_MAP, Ps.TEXTURE_WRAP_T, Ps.CLAMP_TO_EDGE), ss.samplingMode = Ms ? 3 : 2, Ms && this.getCaps().textureMaxLevel && void 0 !== qs && qs > 0 && (Ps.texParameteri(Ps.TEXTURE_CUBE_MAP, Ps.TEXTURE_MAX_LEVEL, qs), ss._maxLodLevel = qs), this._bindTextureDirectly(Ps.TEXTURE_CUBE_MAP, null)
    }, as.ThinEngine.prototype.createCubeTexture = function(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bs = arguments.length > 6 ? arguments[6] : void 0,
        Fs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Xs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        ds = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        os = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        Bs = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        Os = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const is = this._gl;
      return this.createCubeTextureBase(ss, Ms, qs, !!Ps, as, Ys, bs, Fs, zs, Xs, ds, os, (ss => this._bindTextureDirectly(is.TEXTURE_CUBE_MAP, ss, !0)), ((ss, Ms) => {
        const qs = this.needPOTTextures ? (0, vs.e)(Ms[0].width, this._caps.maxCubemapTextureSize) : Ms[0].width,
          Ys = qs,
          Fs = [is.TEXTURE_CUBE_MAP_POSITIVE_X, is.TEXTURE_CUBE_MAP_POSITIVE_Y, is.TEXTURE_CUBE_MAP_POSITIVE_Z, is.TEXTURE_CUBE_MAP_NEGATIVE_X, is.TEXTURE_CUBE_MAP_NEGATIVE_Y, is.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(is.TEXTURE_CUBE_MAP, ss, !0), this._unpackFlipY(!1);
        const zs = bs ? this._getInternalFormat(bs, ss._useSRGBBuffer) : ss._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : is.RGBA;
        let Xs = bs ? this._getInternalFormat(bs) : is.RGBA;
        ss._useSRGBBuffer && 1 === this.tO && (Xs = zs);
        for (let Ps = 0; Ps < Fs.length; Ps++)
          if (Ms[Ps].width !== qs || Ms[Ps].height !== Ys) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void gs.e.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = qs, this._workingCanvas.height = Ys, this._workingContext.drawImage(Ms[Ps], 0, 0, Ms[Ps].width, Ms[Ps].height, 0, 0, qs, Ys), is.texImage2D(Fs[Ps], 0, zs, Xs, is.UNSIGNED_BYTE, this._workingCanvas)
          } else is.texImage2D(Fs[Ps], 0, zs, Xs, is.UNSIGNED_BYTE, Ms[Ps]);
        Ps || is.generateMipmap(is.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(ss, !Ps), ss.width = qs, ss.height = Ys, ss.isReady = !0, bs && (ss.format = bs), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear(), as && as()
      }), !!Bs, Os)
    }, as.ThinEngine.prototype.generateMipMapsForCubemap = function(ss) {
      let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss.generateMipMaps) {
        const qs = this._gl;
        this._bindTextureDirectly(qs.TEXTURE_CUBE_MAP, ss, !0), qs.generateMipmap(qs.TEXTURE_CUBE_MAP), Ms && this._bindTextureDirectly(qs.TEXTURE_CUBE_MAP, null)
      }
    });
    qs(43505);
    let os = !1;
    os || (os = !0, as.ThinEngine.prototype.setDepthStencilTexture = function(ss, Ms, qs, Ps) {
      void 0 !== ss && (Ms && (this._boundUniforms[ss] = Ms), qs && qs.depthStencilTexture ? this._setTexture(ss, qs, !1, !0, Ps) : this._setTexture(ss, null, void 0, void 0, Ps))
    });
    let Bs = !1;
    Bs || (Bs = !0, as.ThinEngine.prototype.createRenderTargetCubeTexture = function(ss, Ms) {
      const qs = this._createHardwareRenderTargetWrapper(!1, !0, ss),
        Ps = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...Ms
        };
      Ps.generateStencilBuffer = Ps.generateDepthBuffer && Ps.generateStencilBuffer, (1 !== Ps.type || this._caps.textureFloatLinearFiltering) && (2 !== Ps.type || this._caps.textureHalfFloatLinearFiltering) || (Ps.samplingMode = 1);
      const as = this._gl,
        Ys = new bs.e(this, 5);
      this._bindTextureDirectly(as.TEXTURE_CUBE_MAP, Ys, !0);
      const vs = this._getSamplingParameters(Ps.samplingMode, Ps.generateMipMaps);
      1 !== Ps.type || this._caps.textureFloat || (Ps.type = 0, gs.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), as.texParameteri(as.TEXTURE_CUBE_MAP, as.TEXTURE_MAG_FILTER, vs.mag), as.texParameteri(as.TEXTURE_CUBE_MAP, as.TEXTURE_MIN_FILTER, vs.min), as.texParameteri(as.TEXTURE_CUBE_MAP, as.TEXTURE_WRAP_S, as.CLAMP_TO_EDGE), as.texParameteri(as.TEXTURE_CUBE_MAP, as.TEXTURE_WRAP_T, as.CLAMP_TO_EDGE);
      for (let bs = 0; bs < 6; bs++) as.texImage2D(as.TEXTURE_CUBE_MAP_POSITIVE_X + bs, 0, this._getRGBABufferInternalSizedFormat(Ps.type, Ps.format), ss, ss, 0, this._getInternalFormat(Ps.format), this._getWebGLTextureType(Ps.type), null);
      const Fs = as.createFramebuffer();
      return this._bindUnboundFramebuffer(Fs), qs._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ps.generateStencilBuffer, Ps.generateDepthBuffer, ss, ss), Ps.generateMipMaps && as.generateMipmap(as.TEXTURE_CUBE_MAP), this._bindTextureDirectly(as.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), qs._framebuffer = Fs, qs._generateDepthBuffer = Ps.generateDepthBuffer, qs._generateStencilBuffer = Ps.generateStencilBuffer, Ys.width = ss, Ys.height = ss, Ys.isReady = !0, Ys.isCube = !0, Ys.samples = 1, Ys.generateMipMaps = Ps.generateMipMaps, Ys.samplingMode = Ps.samplingMode, Ys.type = Ps.type, Ys.format = Ps.format, this._internalTexturesCache.push(Ys), qs.setTextures(Ys), qs
    });
    var Os = qs(43523),
      is = qs(43527);
    let Ds = !1;
    Ds || (Ds = !0, as.ThinEngine.prototype.createPrefilteredCubeTexture = function(ss, Ms, Ps, as) {
      let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        vs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Fs = arguments.length > 6 ? arguments[6] : void 0,
        zs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Xs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        ds = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(ss, Ms, null, !1, (async ss => {
        if (!ss) return void(Ys && Ys(null));
        const vs = ss.texture;
        if (Xs ? ss.info.sphericalPolynomial && (vs._sphericalPolynomial = ss.info.sphericalPolynomial) : vs._sphericalPolynomial = vs._sphericalPolynomial ?? new Os.g, vs._source = 9, this.getCaps().textureLOD) return void(Ys && Ys(vs));
        const Fs = this._gl,
          zs = ss.width;
        if (!zs) return;
        const {
          DDSTools: ds
        } = await qs.e(658).then((() => qs(56671))), os = [];
        for (let qs = 0; qs < 3; qs++) {
          const Ys = 1 - qs / 2,
            Xs = as,
            Bs = Math.log2(zs) * Ps + as,
            Os = Xs + (Bs - Xs) * Ys,
            Ds = Math.round(Math.min(Math.max(Os, 0), Bs)),
            ts = new bs.e(this, 2);
          if (ts.type = vs.type, ts.format = vs.format, ts.width = Math.pow(2, Math.max(Math.log2(zs) - Ds, 0)), ts.height = ts.width, ts.isCube = !0, ts._cachedWrapU = 0, ts._cachedWrapV = 0, this._bindTextureDirectly(Fs.TEXTURE_CUBE_MAP, ts, !0), ts.samplingMode = 2, Fs.texParameteri(Fs.TEXTURE_CUBE_MAP, Fs.TEXTURE_MAG_FILTER, Fs.LINEAR), Fs.texParameteri(Fs.TEXTURE_CUBE_MAP, Fs.TEXTURE_MIN_FILTER, Fs.LINEAR), Fs.texParameteri(Fs.TEXTURE_CUBE_MAP, Fs.TEXTURE_WRAP_S, Fs.CLAMP_TO_EDGE), Fs.texParameteri(Fs.TEXTURE_CUBE_MAP, Fs.TEXTURE_WRAP_T, Fs.CLAMP_TO_EDGE), ss.isDDS) {
            const Ms = ss.info,
              qs = ss.data;
            this._unpackFlipY(Ms.isCompressed), ds.UploadDDSLevels(this, ts, qs, Ms, !0, 6, Ds)
          } else gs.e.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(Fs.TEXTURE_CUBE_MAP, null);
          const Gs = new is.d(Ms);
          Gs._isCube = !0, Gs._texture = ts, ts.isReady = !0, os.push(Gs)
        }
        vs._lodTextureHigh = os[2], vs._lodTextureMid = os[1], vs._lodTextureLow = os[0], Ys && Ys(vs)
      }), vs, Fs, zs, Xs, Ps, as, null, void 0, !1, ds)
    });
    var ts = qs(43443);
    let Gs = !1;
    Gs || (Gs = !0, as.ThinEngine.prototype.createUniformBuffer = function(ss, Ms) {
      const qs = this._gl.createBuffer();
      if (!qs) throw new Error("Unable to create uniform buffer");
      const Ps = new ts.d(qs);
      return this.bindUniformBuffer(Ps), ss instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ss, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ss), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), Ps.references = 1, Ps
    }, as.ThinEngine.prototype.createDynamicUniformBuffer = function(ss, Ms) {
      const qs = this._gl.createBuffer();
      if (!qs) throw new Error("Unable to create dynamic uniform buffer");
      const Ps = new ts.d(qs);
      return this.bindUniformBuffer(Ps), ss instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ss, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ss), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), Ps.references = 1, Ps
    }, as.ThinEngine.prototype.updateUniformBuffer = function(ss, Ms, qs, Ps) {
      this.bindUniformBuffer(ss), void 0 === qs && (qs = 0), void 0 === Ps ? Ms instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, qs, Ms) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, qs, new Float32Array(Ms)) : Ms instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, Ms.subarray(qs, qs + Ps)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(Ms).subarray(qs, qs + Ps)), this.bindUniformBuffer(null)
    }, as.ThinEngine.prototype.bindUniformBuffer = function(ss) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, ss ? ss.underlyingResource : null)
    }, as.ThinEngine.prototype.bindUniformBufferBase = function(ss, Ms, qs) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, Ms, ss ? ss.underlyingResource : null)
    }, as.ThinEngine.prototype.bindUniformBlock = function(ss, Ms, qs) {
      const Ps = ss.program,
        as = this._gl.getUniformBlockIndex(Ps, Ms);
      4294967295 !== as && this._gl.uniformBlockBinding(Ps, as, qs)
    });
    var Zs = qs(43395),
      Us = qs(43425);
    let Qs = !1;
    Qs || (Qs = !0, Us.d.prototype.displayLoadingUI = function() {
      if (!(0, Zs.j)()) return;
      const ss = this.loadingScreen;
      ss && ss.displayLoadingUI()
    }, Us.d.prototype.hideLoadingUI = function() {
      if (!(0, Zs.j)()) return;
      const ss = this._loadingScreen;
      ss && ss.hideLoadingUI()
    }, Object.defineProperty(Us.d.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = Us.d.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(ss) {
        this._loadingScreen = ss
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(Us.d.prototype, "loadingUIText", {
      set: function(ss) {
        this.loadingScreen.loadingUIText = ss
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(Us.d.prototype, "loadingUIBackgroundColor", {
      set: function(ss) {
        this.loadingScreen.loadingUIBackgroundColor = ss
      },
      enumerable: !0,
      configurable: !0
    })), (0, qs(43478).c)();
    let Ws = !1;
    Ws || (Ws = !0, Us.d.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, Us.d.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, Us.d.prototype.setDepthFunction = function(ss) {
      this._depthCullingState.depthFunc = ss
    }, Us.d.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, Us.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, Us.d.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, Us.d.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, Us.d.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, Us.d.prototype.setDepthWrite = function(ss) {
      this._depthCullingState.depthMask = ss
    }, Us.d.prototype.setAlphaConstants = function(ss, Ms, qs, Ps) {
      this._alphaState.setAlphaBlendConstants(ss, Ms, qs, Ps)
    }, Us.d.prototype.getAlphaMode = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[ss]
    }, Us.d.prototype.getAlphaEquation = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[ss]
    });
    let Es = !1;
    Es || (Es = !0, Us.d.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, Us.d.prototype.setStencilBuffer = function(ss) {
      this._stencilState.stencilTest = ss
    }, Us.d.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, Us.d.prototype.setStencilMask = function(ss) {
      this._stencilState.stencilMask = ss
    }, Us.d.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, Us.d.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, Us.d.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, Us.d.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, Us.d.prototype.setStencilFunction = function(ss) {
      this._stencilState.stencilFunc = ss
    }, Us.d.prototype.setStencilBackFunction = function(ss) {
      this._stencilState.stencilBackFunc = ss
    }, Us.d.prototype.setStencilFunctionReference = function(ss) {
      this._stencilState.stencilFuncRef = ss
    }, Us.d.prototype.setStencilFunctionMask = function(ss) {
      this._stencilState.stencilFuncMask = ss
    }, Us.d.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, Us.d.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, Us.d.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, Us.d.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, Us.d.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, Us.d.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, Us.d.prototype.setStencilOperationFail = function(ss) {
      this._stencilState.stencilOpStencilFail = ss
    }, Us.d.prototype.setStencilBackOperationFail = function(ss) {
      this._stencilState.stencilBackOpStencilFail = ss
    }, Us.d.prototype.setStencilOperationDepthFail = function(ss) {
      this._stencilState.stencilOpDepthFail = ss
    }, Us.d.prototype.setStencilBackOperationDepthFail = function(ss) {
      this._stencilState.stencilBackOpDepthFail = ss
    }, Us.d.prototype.setStencilOperationPass = function(ss) {
      this._stencilState.stencilOpStencilDepthPass = ss
    }, Us.d.prototype.setStencilBackOperationPass = function(ss) {
      this._stencilState.stencilBackOpStencilDepthPass = ss
    }, Us.d.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, Us.d.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    qs(43569);
    let cs = !1;
    cs || (cs = !0, Us.d.prototype.createDepthStencilTexture = function(ss, Ms, qs) {
      if (Ms.isCube) {
        const qs = ss.width || ss;
        return this._createDepthStencilCubeTexture(qs, Ms)
      }
      return this._createDepthStencilTexture(ss, Ms, qs)
    });
    qs(43571), qs(43613);
    let Ss = !1;
    Ss || (Ss = !0, as.ThinEngine.prototype.enableScissor = function(ss, Ms, qs, Ps) {
      const as = this._gl;
      as.enable(as.SCISSOR_TEST), as.scissor(ss, Ms, qs, Ps)
    }, as.ThinEngine.prototype.disableScissor = function() {
      const ss = this._gl;
      ss.disable(ss.SCISSOR_TEST)
    })
  },
  43354: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Us
    });
    var Ps = qs(43358),
      as = qs(40091),
      Ys = qs(43364),
      bs = qs(43434);
    class gs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new vs(ss)
      }
      sampleFrame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.b.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const Ms = ss - this._lastFrameTimeMs;
            this._rollingFrameTime.add(Ms)
          }
          this._lastFrameTimeMs = ss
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
        const ss = this._rollingFrameTime.history(0);
        return 0 === ss ? 0 : 1e3 / ss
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
    class vs {
      constructor(ss) {
        this._samples = new Array(ss), this.reset()
      }
      add(ss) {
        let Ms;
        if (this.isSaturated()) {
          const ss = this._samples[this._pos];
          Ms = ss - this.average, this.average -= Ms / (this._sampleCount - 1), this._m2 -= Ms * (ss - this.average)
        } else this._sampleCount++;
        Ms = ss - this.average, this.average += Ms / this._sampleCount, this._m2 += Ms * (ss - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ss, this._pos++, this._pos %= this._samples.length
      }
      history(ss) {
        if (ss >= this._sampleCount || ss >= this._samples.length) return 0;
        const Ms = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(Ms - ss)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(ss) {
        const Ms = this._samples.length;
        return (ss % Ms + Ms) % Ms
      }
    }
    var Fs = qs(43443),
      zs = qs(41789),
      Xs = qs(43461),
      ds = qs(43425),
      os = qs(43395);

    function Bs(ss) {
      const Ms = function(ss) {
        if (!(0, os.d)() || !document.body) return null;
        const Ms = document.createElement("span");
        Ms.textContent = "Hg", Ms.style.font = ss;
        const qs = document.createElement("div");
        qs.style.display = "inline-block", qs.style.width = "1px", qs.style.height = "0px", qs.style.verticalAlign = "bottom";
        const Ps = document.createElement("div");
        let as, Ys;
        Ps.style.whiteSpace = "nowrap", Ps.appendChild(Ms), Ps.appendChild(qs), document.body.appendChild(Ps);
        try {
          Ys = qs.getBoundingClientRect().top - Ms.getBoundingClientRect().top, qs.style.verticalAlign = "baseline", as = qs.getBoundingClientRect().top - Ms.getBoundingClientRect().top
        } finally {
          document.body.removeChild(Ps)
        }
        const bs = {
          ascent: as,
          height: Ys,
          descent: Ys - as
        };
        return Os(bs) ? bs : null
      }(ss);
      if (Ms) return Ms;
      const qs = function(ss) {
        let Ms = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? Ms = new OffscreenCanvas(64, 64) : (0, os.d)() && "function" === typeof document.createElement && (Ms = document.createElement("canvas"), Ms.width = 64, Ms.height = 64);
          const qs = Ms?.getContext("2d");
          if (!qs) return null;
          qs.font = ss;
          const Ps = qs.measureText("Hg"),
            as = Number(Ps.actualBoundingBoxAscent ?? Ps.fontBoundingBoxAscent),
            Ys = Number(Ps.actualBoundingBoxDescent ?? Ps.fontBoundingBoxDescent),
            bs = {
              ascent: as,
              height: as + Ys,
              descent: Ys
            };
          return Os(bs) ? bs : null
        } catch {
          return null
        } finally {
          const ss = Ms;
          "function" === typeof ss?.dispose && ss.dispose()
        }
      }(ss);
      return qs || function(ss) {
        const Ms = Math.max(1, function(ss) {
            const Ms = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(ss || ""));
            return Ms ? Number(Ms[1]) : 16
          }(ss)),
          qs = .8 * Ms,
          Ps = .2 * Ms;
        return {
          ascent: qs,
          height: qs + Ps,
          descent: Ps
        }
      }(ss)
    }

    function Os(ss) {
      return Number.isFinite(ss.ascent) && Number.isFinite(ss.height) && Number.isFinite(ss.descent) && ss.height > 0
    }

    function is(ss) {
      if (ss.requestPointerLock) {
        const Ms = ss.requestPointerLock();
        Ms instanceof Promise ? Ms.then((() => {
          ss.focus()
        })).catch((() => {})) : ss.focus()
      }
    }
    var Ds = qs(43473),
      ts = qs(43419),
      Gs = qs(43478),
      Zs = qs(43487);
    class Us extends Ys.ThinEngine {
      static get NpmPackage() {
        return ds.d.NpmPackage
      }
      static get Version() {
        return ds.d.Version
      }
      static get Instances() {
        return as.d.Instances
      }
      static get LastCreatedEngine() {
        return as.d.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return as.d.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(ss) {
        return ds.d.DefaultLoadingScreenFactory(ss)
      }
      get _supportsHardwareTextureRescaling() {
        return !!Us._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, Gs.c)(), (0, Zs.e)(), super(ss, Ms, qs, Ps), this._performanceMonitor = new gs, this._drawCalls = new Ds.d, ss && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(ss) {
        super._sharedInit(ss),
          function(ss, Ms, qs) {
            ss._onCanvasFocus = () => {
              ss.onCanvasFocusObservable.notifyObservers(ss)
            }, ss._onCanvasBlur = () => {
              ss.onCanvasBlurObservable.notifyObservers(ss)
            }, ss._onCanvasContextMenu = Ms => {
              ss.disableContextMenu && Ms.preventDefault()
            }, Ms.addEventListener("focus", ss._onCanvasFocus), Ms.addEventListener("blur", ss._onCanvasBlur), Ms.addEventListener("contextmenu", ss._onCanvasContextMenu), ss._onBlur = () => {
              ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.disable(), ss._windowIsBackground = !0
            }, ss._onFocus = () => {
              ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.enable(), ss._windowIsBackground = !1
            }, ss._onCanvasPointerOut = qs => {
              document.elementFromPoint(qs.clientX, qs.clientY) !== Ms && ss.onCanvasPointerOutObservable.notifyObservers(qs)
            };
            const Ps = ss.getHostWindow();
            Ps && "function" === typeof Ps.addEventListener && (Ps.addEventListener("blur", ss._onBlur), Ps.addEventListener("focus", ss._onFocus)), Ms.addEventListener("pointerout", ss._onCanvasPointerOut), qs.doNotHandleTouchAction || function(ss) {
              ss && ss.setAttribute && (ss.setAttribute("touch-action", "none"), ss.style.touchAction = "none", ss.style.webkitTapHighlightColor = "transparent")
            }(Ms), !ds.d.audioEngine && qs.audioEngine && ds.d.AudioEngineFactory && (ds.d.audioEngine = ds.d.AudioEngineFactory(ss.getRenderingCanvas(), ss.getAudioContext(), ss.getAudioDestination())), (0, os.d)() && (ss._onFullscreenChange = () => {
              ss.isFullscreen = !!document.fullscreenElement, ss.isFullscreen && ss._pointerLockRequested && Ms && is(Ms)
            }, document.addEventListener("fullscreenchange", ss._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", ss._onFullscreenChange, !1), ss._onPointerLockChange = () => {
              ss.isPointerLock = document.pointerLockElement === Ms
            }, document.addEventListener("pointerlockchange", ss._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ss._onPointerLockChange, !1)), ss.enableOfflineSupport = void 0 !== ds.d.OfflineProviderFactory, ss._deterministicLockstep = !!qs.deterministicLockstep, ss._lockstepMaxSteps = qs.lockstepMaxSteps || 0, ss._timeStep = qs.timeStep || 1 / 60
          }(this, ss, this._creationOptions)
      }
      resizeImageBitmap(ss, Ms, qs) {
        return function(ss, Ms, qs, Ps) {
          const as = ss.createCanvas(qs, Ps).getContext("2d");
          if (!as) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return as.drawImage(Ms, 0, 0), as.getImageData(0, 0, qs, Ps).data
        }(this, ss, Ms, qs)
      }
      async _createImageBitmapFromSource(ss, Ms) {
        return await async function(ss, Ms, qs) {
          return await new Promise(((Ps, as) => {
            const Ys = new Image;
            Ys.onload = () => {
              Ys.decode().then((() => {
                ss.createImageBitmap(Ys, qs).then((ss => {
                  Ps(ss)
                }))
              }))
            }, Ys.onerror = () => {
              as(`Error loading image ${Ys.src}`)
            }, Ys.src = Ms
          }))
        }(this, ss, Ms)
      }
      switchFullscreen(ss) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(ss)
      }
      enterFullscreen(ss) {
        this.isFullscreen || (this._pointerLockRequested = ss, this._renderingCanvas && function(ss) {
          const Ms = ss.requestFullscreen || ss.webkitRequestFullscreen;
          Ms && Ms.call(ss)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const ss = document;
          document.exitFullscreen ? document.exitFullscreen() : ss.webkitCancelFullScreen && ss.webkitCancelFullScreen()
        }()
      }
      setDitheringState(ss) {
        ss ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(ss) {
        ss ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(ss, Ms, qs, Ps) {
        const as = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(ss, Ms, qs, Ps), as
      }
      scissorClear(ss, Ms, qs, Ps, as) {
        this.enableScissor(ss, Ms, qs, Ps), this.clear(as, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(ss) {
        const Ms = this._gl.getAttachedShaders(ss);
        return Ms ? this._gl.getShaderSource(Ms[0]) : null
      }
      getFragmentShaderSource(ss) {
        const Ms = this._gl.getAttachedShaders(ss);
        return Ms ? this._gl.getShaderSource(Ms[1]) : null
      }
      set framebufferDimensionsObject(ss) {
        this._framebufferDimensionsObject = ss, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const ss of this.scenes) ss.resetCachedMaterial(), ss._rebuildGeometries();
        for (const ss of this._virtualScenes) ss.resetCachedMaterial(), ss._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(ss) {
        return Bs(ss)
      }
      enterPointerlock() {
        this._renderingCanvas && is(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      yE() {
        this._measureFps(), super.yE()
      }
      _deletePipelineContext(ss) {
        const Ms = ss;
        Ms && Ms.program && Ms.transformFeedback && (this.deleteTransformFeedback(Ms.transformFeedback), Ms.transformFeedback = null), super._deletePipelineContext(ss)
      }
      createShaderProgram(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        as = as || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const bs = super.createShaderProgram(ss, Ms, qs, Ps, as, Ys);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), bs
      }
      _createShaderProgram(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ys = Ps.createProgram();
        if (ss.program = Ys, !Ys) throw new Error("Unable to create program");
        if (Ps.attachShader(Ys, Ms), Ps.attachShader(Ys, qs), this.tO > 1 && as) {
          const Ms = this.createTransformFeedback();
          this.bindTransformFeedback(Ms), this.setTranformFeedbackVaryings(Ys, as), ss.transformFeedback = Ms
        }
        return Ps.linkProgram(Ys), this.tO > 1 && as && this.bindTransformFeedback(null), ss.context = Ps, ss.vertexShader = Ms, ss.fragmentShader = qs, ss.isParallelCompiled || this._finalizePipelineContext(ss), Ys
      }
      _releaseTexture(ss) {
        super._releaseTexture(ss)
      }
      _releaseRenderTargetWrapper(ss) {
        super._releaseRenderTargetWrapper(ss);
        for (const Ms of this.scenes) {
          for (const qs of Ms.postProcesses) qs._outputTexture === ss && (qs._outputTexture = null);
          for (const qs of Ms.cameras)
            for (const Ms of qs._postProcesses) Ms && Ms._outputTexture === ss && (Ms._outputTexture = null)
        }
      }
      _rescaleTexture(ss, Ms, qs, Ps, as) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const Ys = this.createRenderTargetTexture({
          width: Ms.width,
          height: Ms.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && Us._RescalePostProcessFactory && (this._rescalePostProcess = Us._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const bs = () => {
              this._rescalePostProcess.onApply = function(Ms) {
                Ms._bindTexture("textureSampler", ss)
              };
              let bs = qs;
              bs || (bs = this.scenes[this.scenes.length - 1]), bs.postProcessManager.directRender([this._rescalePostProcess], Ys, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, Ms, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, Ps, 0, 0, Ms.width, Ms.height, 0), this.unBindFramebuffer(Ys), Ys.dispose(), as && as()
            },
            gs = this._rescalePostProcess.getEffect();
          gs ? gs.executeWhenCompiled(bs) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((ss => {
            ss.executeWhenCompiled(bs)
          }))
        }
      }
      wrapWebGLTexture(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const bs = new Xs.d(ss, this._gl),
          gs = new Ps.e(this, 15, !0);
        return gs._hardwareTexture = bs, gs.baseWidth = as, gs.baseHeight = Ys, gs.width = as, gs.height = Ys, gs.isReady = !0, gs.useMipMaps = Ms, this.updateTextureSamplingMode(qs, gs), gs
      }
      updateWrappedWebGLTexture(ss, Ms) {
        if (15 !== ss.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const Ps of this._renderTargetWrapperCache)
          if (Ps.textures?.includes(ss)) {
            if (Ps.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (Ps._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } ss._hardwareTexture = new Xs.d(Ms, this._gl), ss.isReady = !0, ss._cachedCoordinatesMode = null, ss._cachedWrapU = null, ss._cachedWrapV = null, ss._cachedWrapR = null, ss._cachedAnisotropicFilteringLevel = null;
        for (const Ps in this._boundTexturesCache) this._boundTexturesCache[Ps] === ss && (this._boundTexturesCache[Ps] = null);
        this.updateTextureSamplingMode(ss.samplingMode, ss);
        const qs = this._gl;
        for (const Ps of this._renderTargetWrapperCache) {
          if (Ps.texture !== ss) continue;
          const as = Ps,
            Ys = Ps.samples,
            bs = Ys > 1;
          as._framebuffer && qs.deleteFramebuffer(as._framebuffer), !bs && as._depthStencilBuffer && (qs.deleteRenderbuffer(as._depthStencilBuffer), as._depthStencilBuffer = null);
          const gs = this._currentFramebuffer,
            vs = qs.createFramebuffer();
          this._bindUnboundFramebuffer(vs), qs.framebufferTexture2D(qs.FRAMEBUFFER, qs.COLOR_ATTACHMENT0, qs.TEXTURE_2D, Ms, 0), bs || (as._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ps._generateStencilBuffer, Ps._generateDepthBuffer, Ps.width, Ps.height)), this._bindUnboundFramebuffer(gs), as._framebuffer = vs, bs && (Ps._samples = 1, this.updateRenderTargetTextureSampleCount(as, Ys))
        }
      }
      _uploadImageToTexture(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const as = this._gl,
          Ys = this._getWebGLTextureType(ss.type),
          bs = this._getInternalFormat(ss.format),
          gs = this._getRGBABufferInternalSizedFormat(ss.type, bs),
          vs = ss.isCube ? as.TEXTURE_CUBE_MAP : as.TEXTURE_2D;
        this._bindTextureDirectly(vs, ss, !0), this._unpackFlipY(ss.invertY);
        let Fs = as.TEXTURE_2D;
        ss.isCube && (Fs = as.TEXTURE_CUBE_MAP_POSITIVE_X + qs), as.texImage2D(Fs, Ps, gs, bs, Ys, Ms), this._bindTextureDirectly(vs, null, !0)
      }
      updateTextureComparisonFunction(ss, Ms) {
        if (1 === this.tO) return void zs.e.Error("WebGL 1 does not support texture comparison.");
        const qs = this._gl;
        ss.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ss, !0), 0 === Ms ? (qs.texParameteri(qs.TEXTURE_CUBE_MAP, qs.TEXTURE_COMPARE_FUNC, 515), qs.texParameteri(qs.TEXTURE_CUBE_MAP, qs.TEXTURE_COMPARE_MODE, qs.NONE)) : (qs.texParameteri(qs.TEXTURE_CUBE_MAP, qs.TEXTURE_COMPARE_FUNC, Ms), qs.texParameteri(qs.TEXTURE_CUBE_MAP, qs.TEXTURE_COMPARE_MODE, qs.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), 0 === Ms ? (qs.texParameteri(qs.TEXTURE_2D, qs.TEXTURE_COMPARE_FUNC, 515), qs.texParameteri(qs.TEXTURE_2D, qs.TEXTURE_COMPARE_MODE, qs.NONE)) : (qs.texParameteri(qs.TEXTURE_2D, qs.TEXTURE_COMPARE_FUNC, Ms), qs.texParameteri(qs.TEXTURE_2D, qs.TEXTURE_COMPARE_MODE, qs.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), ss._comparisonFunction = Ms
      }
      createInstancesBuffer(ss) {
        const Ms = this._gl.createBuffer();
        if (!Ms) throw new Error("Unable to create instance buffer");
        const qs = new Fs.d(Ms);
        return qs.capacity = ss, this.bindArrayBuffer(qs), this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, this._gl.DYNAMIC_DRAW), qs.references = 1, qs
      }
      deleteInstancesBuffer(ss) {
        this._gl.deleteBuffer(ss)
      }
      async _clientWaitAsync(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const Ps = this._gl;
        return await new Promise(((as, Ys) => {
          (0, ts.g)((() => {
            const qs = Ps.clientWaitSync(ss, Ms, 0);
            if (qs == Ps.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return qs != Ps.TIMEOUT_EXPIRED
          }), as, Ys, qs)
        }))
      }
      _readPixelsAsync(ss, Ms, qs, Ps, as, Ys, bs) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const gs = this._gl,
          vs = gs.createBuffer();
        gs.bindBuffer(gs.PIXEL_PACK_BUFFER, vs), gs.bufferData(gs.PIXEL_PACK_BUFFER, bs.byteLength, gs.STREAM_READ), gs.readPixels(ss, Ms, qs, Ps, as, Ys, 0), gs.bindBuffer(gs.PIXEL_PACK_BUFFER, null);
        const Fs = gs.fenceSync(gs.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return Fs ? (gs.flush(), this._clientWaitAsync(Fs, 0, 10).then((() => (gs.deleteSync(Fs), gs.bindBuffer(gs.PIXEL_PACK_BUFFER, vs), gs.getBufferSubData(gs.PIXEL_PACK_BUFFER, 0, bs), gs.bindBuffer(gs.PIXEL_PACK_BUFFER, null), gs.deleteBuffer(vs), bs)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(ss, Ms) {
            1 === as.d.Instances.length && ds.d.audioEngine && (ds.d.audioEngine.dispose(), ds.d.audioEngine = null);
            const qs = ss.getHostWindow();
            qs && "function" === typeof qs.removeEventListener && (qs.removeEventListener("blur", ss._onBlur), qs.removeEventListener("focus", ss._onFocus)), Ms && (Ms.removeEventListener("focus", ss._onCanvasFocus), Ms.removeEventListener("blur", ss._onCanvasBlur), Ms.removeEventListener("pointerout", ss._onCanvasPointerOut), Ms.removeEventListener("contextmenu", ss._onCanvasContextMenu)), (0, os.d)() && (document.removeEventListener("fullscreenchange", ss._onFullscreenChange), document.removeEventListener("mozfullscreenchange", ss._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", ss._onFullscreenChange), document.removeEventListener("msfullscreenchange", ss._onFullscreenChange), document.removeEventListener("pointerlockchange", ss._onPointerLockChange), document.removeEventListener("mspointerlockchange", ss._onPointerLockChange), document.removeEventListener("mozpointerlockchange", ss._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", ss._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    Us.ALPHA_DISABLE = 0, Us.ALPHA_ADD = 1, Us.ALPHA_COMBINE = 2, Us.ALPHA_SUBTRACT = 3, Us.ALPHA_MULTIPLY = 4, Us.ALPHA_MAXIMIZED = 5, Us.ALPHA_ONEONE = 6, Us.ALPHA_PREMULTIPLIED = 7, Us.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Us.ALPHA_INTERPOLATE = 9, Us.ALPHA_SCREENMODE = 10, Us.DELAYLOADSTATE_NONE = 0, Us.DELAYLOADSTATE_LOADED = 1, Us.DELAYLOADSTATE_LOADING = 2, Us.DELAYLOADSTATE_NOTLOADED = 4, Us.NEVER = 512, Us.ALWAYS = 519, Us.LESS = 513, Us.EQUAL = 514, Us.LEQUAL = 515, Us.GREATER = 516, Us.GEQUAL = 518, Us.NOTEQUAL = 517, Us.KEEP = 7680, Us.REPLACE = 7681, Us.INCR = 7682, Us.DECR = 7683, Us.INVERT = 5386, Us.INCR_WRAP = 34055, Us.DECR_WRAP = 34056, Us.TEXTURE_CLAMP_ADDRESSMODE = 0, Us.TEXTURE_WRAP_ADDRESSMODE = 1, Us.TEXTURE_MIRROR_ADDRESSMODE = 2, Us.TEXTUREFORMAT_ALPHA = 0, Us.TEXTUREFORMAT_LUMINANCE = 1, Us.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Us.TEXTUREFORMAT_RGB = 4, Us.TEXTUREFORMAT_RGBA = 5, Us.TEXTUREFORMAT_RED = 6, Us.TEXTUREFORMAT_R = 6, Us.TEXTUREFORMAT_R16_UNORM = 33322, Us.TEXTUREFORMAT_RG16_UNORM = 33324, Us.TEXTUREFORMAT_RGB16_UNORM = 32852, Us.TEXTUREFORMAT_RGBA16_UNORM = 32859, Us.TEXTUREFORMAT_R16_SNORM = 36760, Us.TEXTUREFORMAT_RG16_SNORM = 36761, Us.TEXTUREFORMAT_RGB16_SNORM = 36762, Us.TEXTUREFORMAT_RGBA16_SNORM = 36763, Us.TEXTUREFORMAT_RG = 7, Us.TEXTUREFORMAT_RED_INTEGER = 8, Us.TEXTUREFORMAT_R_INTEGER = 8, Us.TEXTUREFORMAT_RG_INTEGER = 9, Us.TEXTUREFORMAT_RGB_INTEGER = 10, Us.TEXTUREFORMAT_RGBA_INTEGER = 11, Us.TEXTURETYPE_UNSIGNED_BYTE = 0, Us.TEXTURETYPE_UNSIGNED_INT = 0, Us.TEXTURETYPE_FLOAT = 1, Us.TEXTURETYPE_HALF_FLOAT = 2, Us.TEXTURETYPE_BYTE = 3, Us.TEXTURETYPE_SHORT = 4, Us.TEXTURETYPE_UNSIGNED_SHORT = 5, Us.TEXTURETYPE_INT = 6, Us.TEXTURETYPE_UNSIGNED_INTEGER = 7, Us.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Us.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Us.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Us.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Us.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Us.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Us.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Us.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Us.TEXTURE_NEAREST_SAMPLINGMODE = 1, Us.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Us.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Us.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Us.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Us.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Us.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Us.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Us.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Us.TEXTURE_NEAREST_LINEAR = 7, Us.TEXTURE_NEAREST_NEAREST = 1, Us.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Us.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Us.TEXTURE_LINEAR_LINEAR = 2, Us.TEXTURE_LINEAR_NEAREST = 12, Us.TEXTURE_EXPLICIT_MODE = 0, Us.TEXTURE_SPHERICAL_MODE = 1, Us.TEXTURE_PLANAR_MODE = 2, Us.TEXTURE_CUBIC_MODE = 3, Us.TEXTURE_PROJECTION_MODE = 4, Us.TEXTURE_SKYBOX_MODE = 5, Us.TEXTURE_INVCUBIC_MODE = 6, Us.TEXTURE_EQUIRECTANGULAR_MODE = 7, Us.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Us.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Us.SCALEMODE_FLOOR = 1, Us.SCALEMODE_NEAREST = 2, Us.SCALEMODE_CEILING = 3
  },
  43514: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(43466);
    class as {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(ss) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ss, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, ss && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, Ps.b)(ss.format))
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
      getBaseArrayLayer(ss) {
        if (!this._textures) return -1;
        const Ms = this._textures[ss],
          qs = this._layerIndices?.[ss] ?? 0,
          Ps = this._faceIndices?.[ss] ?? 0;
        return Ms.isCube ? 6 * qs + Ps : Ms.is3D ? 0 : qs
      }
      get samples() {
        return this._samples
      }
      setSamples(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === ss && !qs) return ss;
        const Ps = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, ss, Ms) : this._engine.updateRenderTargetTextureSampleCount(this, ss);
        return this._samples = ss, Ps
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(ss, Ms, qs, Ps, as) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = ss, this._isCube = Ms, this._size = qs, this._engine = Ps, this._depthStencilTexture = null, this.label = as
      }
      setTextures(ss) {
        Array.isArray(ss) ? this._textures = ss : this._textures = ss ? [ss] : null
      }
      setTexture(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[Ms] !== ss && (this._textures[Ms] && qs && this._textures[Ms].dispose(), this._textures[Ms] = ss)
      }
      setLayerAndFaceIndices(ss, Ms) {
        this._layerIndices = ss, this._faceIndices = Ms
      }
      setLayerAndFaceIndex() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Ms && Ms >= 0 && (this._layerIndices[ss] = Ms), void 0 !== qs && qs >= 0 && (this._faceIndices[ss] = qs)
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ys = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = qs, this._depthStencilTextureLabel = Ys, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: Ms,
          comparisonFunction: ss,
          generateStencil: qs,
          isCube: this._isCube,
          samples: Ps,
          depthTextureFormat: as,
          label: Ys
        }, this), this._depthStencilTexture
      }
      _shareDepth(ss) {
        this.shareDepth(ss)
      }
      shareDepth(ss) {
        this._depthStencilTexture && (ss._depthStencilTexture && ss._depthStencilTexture.dispose(), ss._depthStencilTexture = this._depthStencilTexture, ss._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(ss) {
        this.texture && this.texture._swapAndDie(ss), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let ss = null;
        if (this._isMulti) {
          const Ms = this.textures;
          if (Ms && Ms.length > 0) {
            let qs = !1,
              Ps = Ms.length,
              as = -1;
            const Ys = Ms[Ms.length - 1]._source;
            14 !== Ys && 12 !== Ys || (qs = !0, as = Ms[Ms.length - 1].format, Ps--);
            const bs = [],
              gs = [],
              vs = [],
              Fs = [],
              zs = [],
              Xs = [],
              ds = [],
              os = {};
            for (let ss = 0; ss < Ps; ++ss) {
              const qs = Ms[ss];
              bs.push(qs.samplingMode), gs.push(qs.type), vs.push(qs.format);
              void 0 !== os[qs.uniqueId] ? (Fs.push(-1), ds.push(0)) : (os[qs.uniqueId] = ss, qs.is2DArray ? (Fs.push(35866), ds.push(qs.depth)) : qs.isCube ? (Fs.push(34067), ds.push(0)) : qs.is3D ? (Fs.push(32879), ds.push(qs.depth)) : (Fs.push(3553), ds.push(0))), this._faceIndices && zs.push(this._faceIndices[ss] ?? 0), this._layerIndices && Xs.push(this._layerIndices[ss] ?? 0)
            }
            const Bs = {
                samplingModes: bs,
                generateMipMaps: Ms[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: qs,
                depthTextureFormat: as,
                types: gs,
                formats: vs,
                Kzs: Ps,
                targetTypes: Fs,
                faceIndex: zs,
                layerIndex: Xs,
                layerCounts: ds,
                label: this.label
              },
              Os = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            ss = this._engine.createMultipleRenderTarget(Os, Bs);
            for (let is = 0; is < Ps; ++is) {
              if (-1 !== Fs[is]) continue;
              const qs = os[Ms[is].uniqueId];
              ss.setTexture(ss.textures[qs], is)
            }
          }
        } else {
          const Ms = {};
          if (Ms.generateDepthBuffer = this._generateDepthBuffer, Ms.generateMipMaps = this.texture?.generateMipMaps ?? !1, Ms.generateStencilBuffer = this._generateStencilBuffer, Ms.samplingMode = this.texture?.samplingMode, Ms.type = this.texture?.type, Ms.format = this.texture?.format, Ms.noColorAttachment = !this._textures, Ms.label = this.label, this.isCube) ss = this._engine.createRenderTargetCubeTexture(this.width, Ms);
          else {
            const qs = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            ss = this._engine.createRenderTargetTexture(qs, Ms)
          }
          ss.texture && (ss.texture.isReady = !0)
        }
        return ss
      }
      _swapRenderTargetWrapper(ss) {
        if (this._textures && ss._textures)
          for (let Ms = 0; Ms < this._textures.length; ++Ms) this._textures[Ms]._swapAndDie(ss._textures[Ms], !1), ss._textures[Ms].isReady = !0;
        this._depthStencilTexture && ss._depthStencilTexture && (this._depthStencilTexture._swapAndDie(ss._depthStencilTexture), ss._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const ss = this._cloneRenderTargetWrapper();
        if (ss) {
          if (this._depthStencilTexture) {
            const Ms = this._depthStencilTexture.samplingMode,
              qs = this._depthStencilTexture.format,
              Ps = 2 === Ms || 3 === Ms || 11 === Ms;
            ss.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, Ps, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, qs, this._depthStencilTextureLabel)
          }
          this.samples > 1 && ss.setSamples(this.samples), ss._swapRenderTargetWrapper(this), ss.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let ss = 0; ss < this._textures.length; ++ss) this._textures[ss].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  43963: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    class Ps {
      static get ForceFullSceneLoadingForIncremental() {
        return Ps._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(ss) {
        Ps._ForceFullSceneLoadingForIncremental = ss
      }
      static get ShowLoadingScreen() {
        return Ps._ShowLoadingScreen
      }
      static set ShowLoadingScreen(ss) {
        Ps._ShowLoadingScreen = ss
      }
      static get loggingLevel() {
        return Ps._LoggingLevel
      }
      static set loggingLevel(ss) {
        Ps._LoggingLevel = ss
      }
      static get CleanBoneMatrixWeights() {
        return Ps._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(ss) {
        Ps._CleanBoneMatrixWeights = ss
      }
    }
    Ps._ForceFullSceneLoadingForIncremental = !1, Ps._ShowLoadingScreen = !0, Ps._CleanBoneMatrixWeights = !1, Ps._LoggingLevel = 0
  },
  43619: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs
    });
    var Ps = qs(41789);
    const as = new Map;

    function Ys(ss, Ms) {
      (function(ss) {
        return as.delete(ss)
      })(ss) && Ps.e.Warn(`Extension with the name '${ss}' already exists`), as.set(ss, Ms)
    }

    function bs(ss, Ms) {
      "image/ktx" !== Ms && "image/ktx2" !== Ms || (ss = ".ktx"), as.has(ss) || (ss.endsWith(".ies") && Ys(".ies", (async () => await qs.e(661).then((() => qs(56682))).then((ss => new ss._IESTextureLoader)))), ss.endsWith(".dds") && Ys(".dds", (async () => await qs.e(659).then((() => qs(56689))).then((ss => new ss._DDSTextureLoader)))), ss.endsWith(".basis") && Ys(".basis", (async () => await qs.e(662).then((() => qs(56695))).then((ss => new ss._BasisTextureLoader)))), ss.endsWith(".env") && Ys(".env", (async () => await Promise.all([qs.e(663), qs.e(660)]).then((() => qs(56703))).then((ss => new ss._ENVTextureLoader)))), ss.endsWith(".hdr") && Ys(".hdr", (async () => await qs.e(664).then((() => qs(56760))).then((ss => new ss._HDRTextureLoader)))), (ss.endsWith(".ktx") || ss.endsWith(".ktx2")) && (Ys(".ktx", (async () => await qs.e(665).then((() => qs(56766))).then((ss => new ss._KTXTextureLoader)))), Ys(".ktx2", (async () => await qs.e(665).then((() => qs(56766))).then((ss => new ss._KTXTextureLoader))))), ss.endsWith(".tga") && Ys(".tga", (async () => await qs.e(666).then((() => qs(56782))).then((ss => new ss._TGATextureLoader)))), ss.endsWith(".exr") && Ys(".exr", (async () => await qs.e(667).then((() => qs(56791))).then((ss => new ss._ExrTextureLoader)))));
      const Ps = as.get(ss);
      return Ps ? Promise.resolve(Ps(Ms)) : null
    }
  },
  43979: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      e: () => Fs
    });
    var Ps = qs(43825),
      as = qs(43561),
      Ys = qs(40115);
    class bs extends Ps.b {
      get zPs() {
        return this._subMaterials
      }
      set zPs(ss) {
        this._subMaterials = ss, this._hookArray(ss)
      }
      getChildren() {
        return this.zPs
      }
      constructor(ss, Ms) {
        super(ss, Ms, !0), this._waitingSubMaterialsUniqueIds = [], this.kN().addMultiMaterial(this), this.zPs = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(ss) {
        var Ms = this;
        const qs = ss.push;
        ss.push = function() {
          for (var Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
          const bs = qs.apply(ss, as);
          return Ms._markAllSubMeshesAsTexturesDirty(), bs
        };
        const Ps = ss.splice;
        ss.splice = (Ms, qs) => {
          const as = Ps.call(ss, Ms, qs ?? ss.length);
          return this._markAllSubMeshesAsTexturesDirty(), as
        }
      }
      getSubMaterial(ss) {
        return ss < 0 || ss >= this.zPs.length ? this.kN().defaultMaterial : this.zPs[ss]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.zPs.map((ss => ss ? ss.getActiveTextures() : [])))
      }
      hasTexture(ss) {
        if (super.hasTexture(ss)) return !0;
        for (let Ms = 0; Ms < this.zPs.length; Ms++)
          if (this.zPs[Ms]?.hasTexture(ss)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(ss, Ms, qs) {
        for (let Ps = 0; Ps < this.zPs.length; Ps++) {
          const as = this.zPs[Ps];
          if (as) {
            if (as._storeEffectOnSubMeshes) {
              if (!as.isReadyForSubMesh(ss, Ms, qs)) return !1;
              continue
            }
            if (!as.isReady(ss)) return !1
          }
        }
        return !0
      }
      clone(ss, Ms) {
        const qs = new bs(ss, this.kN());
        for (let Ps = 0; Ps < this.zPs.length; Ps++) {
          let as;
          const Ys = this.zPs[Ps];
          as = Ms && Ys ? Ys.clone(ss + "-" + Ys.name) : this.zPs[Ps], qs.zPs.push(as)
        }
        return qs
      }
      serialize() {
        const ss = {};
        ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, as.d && (ss.tags = as.d.GetTags(this)), ss.materialsUniqueIds = [], ss.materials = [];
        for (let Ms = 0; Ms < this.zPs.length; Ms++) {
          const qs = this.zPs[Ms];
          qs ? (ss.materialsUniqueIds.push(qs.uniqueId), ss.materials.push(qs.id)) : (ss.materialsUniqueIds.push(null), ss.materials.push(null))
        }
        return ss
      }
      dispose(ss, Ms, qs) {
        const Ps = this.kN();
        if (!Ps) return;
        if (qs)
          for (let Ys = 0; Ys < this.zPs.length; Ys++) {
            const qs = this.zPs[Ys];
            qs && qs.dispose(ss, Ms)
          }
        const as = Ps.multiMaterials.indexOf(this);
        as >= 0 && Ps.multiMaterials.splice(as, 1), super.dispose(ss, Ms)
      }
    }
    let gs = !1;

    function vs(ss, Ms) {
      const qs = new bs(ss.name, Ms);
      if (qs.id = ss.id, qs._loadedUniqueId = ss.uniqueId, as.d && as.d.AddTagsTo(qs, ss.tags), ss.materialsUniqueIds) qs._waitingSubMaterialsUniqueIds = ss.materialsUniqueIds;
      else
        for (const Ps of ss.materials) qs.zPs.push(Ms.getLastMaterialById(Ps));
      return qs
    }

    function Fs() {
      gs || (gs = !0, bs.ParseMultiMaterial = vs, (0, Ys.e)("BABYLON.MultiMaterial", bs))
    }
  },
  43757: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps, as, Ys = qs(40067);
    ! function(ss) {
      ss[ss.LOCAL = 0] = "LOCAL", ss[ss.WORLD = 1] = "WORLD", ss[ss.BONE = 2] = "BONE"
    }(Ps || (Ps = {}));
    class bs {}
    bs.X = new Ys.l(1, 0, 0), bs.Y = new Ys.l(0, 1, 0), bs.Z = new Ys.l(0, 0, 1),
      function(ss) {
        ss[ss.X = 0] = "X", ss[ss.Y = 1] = "Y", ss[ss.Z = 2] = "Z"
      }(as || (as = {}))
  },
  43523: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      g: () => Fs
    });
    var Ps = qs(40067);
    const as = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      Ys = [() => 1, ss => ss.y, ss => ss.z, ss => ss.x, ss => ss.x * ss.y, ss => ss.y * ss.z, ss => 3 * ss.z * ss.z - 1, ss => ss.x * ss.z, ss => ss.x * ss.x - ss.y * ss.y],
      bs = (ss, Ms) => as[ss] * Ys[ss](Ms),
      gs = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class vs {
      constructor() {
        this.preScaled = !1, this.l00 = Ps.l.Zero(), this.l1_1 = Ps.l.Zero(), this.l10 = Ps.l.Zero(), this.l11 = Ps.l.Zero(), this.l2_2 = Ps.l.Zero(), this.l2_1 = Ps.l.Zero(), this.l20 = Ps.l.Zero(), this.l21 = Ps.l.Zero(), this.l22 = Ps.l.Zero()
      }
      addLight(ss, Ms, qs) {
        Ps.i.uB[0].set(Ms.r, Ms.g, Ms.b);
        const as = Ps.i.uB[0],
          Ys = Ps.i.uB[1];
        as.scaleToRef(qs, Ys), Ys.scaleToRef(bs(0, ss), Ps.i.uB[2]), this.l00.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(1, ss), Ps.i.uB[2]), this.l1_1.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(2, ss), Ps.i.uB[2]), this.l10.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(3, ss), Ps.i.uB[2]), this.l11.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(4, ss), Ps.i.uB[2]), this.l2_2.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(5, ss), Ps.i.uB[2]), this.l2_1.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(6, ss), Ps.i.uB[2]), this.l20.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(7, ss), Ps.i.uB[2]), this.l21.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(8, ss), Ps.i.uB[2]), this.l22.addInPlace(Ps.i.uB[2])
      }
      scaleInPlace(ss) {
        this.l00.scaleInPlace(ss), this.l1_1.scaleInPlace(ss), this.l10.scaleInPlace(ss), this.l11.scaleInPlace(ss), this.l2_2.scaleInPlace(ss), this.l2_1.scaleInPlace(ss), this.l20.scaleInPlace(ss), this.l21.scaleInPlace(ss), this.l22.scaleInPlace(ss)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(gs[0]), this.l1_1.scaleInPlace(gs[1]), this.l10.scaleInPlace(gs[2]), this.l11.scaleInPlace(gs[3]), this.l2_2.scaleInPlace(gs[4]), this.l2_1.scaleInPlace(gs[5]), this.l20.scaleInPlace(gs[6]), this.l21.scaleInPlace(gs[7]), this.l22.scaleInPlace(gs[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(as[0]), this.l1_1.scaleInPlace(as[1]), this.l10.scaleInPlace(as[2]), this.l11.scaleInPlace(as[3]), this.l2_2.scaleInPlace(as[4]), this.l2_1.scaleInPlace(as[5]), this.l20.scaleInPlace(as[6]), this.l21.scaleInPlace(as[7]), this.l22.scaleInPlace(as[8])
      }
      updateFromArray(ss) {
        return Ps.l.FromArrayToRef(ss[0], 0, this.l00), Ps.l.FromArrayToRef(ss[1], 0, this.l1_1), Ps.l.FromArrayToRef(ss[2], 0, this.l10), Ps.l.FromArrayToRef(ss[3], 0, this.l11), Ps.l.FromArrayToRef(ss[4], 0, this.l2_2), Ps.l.FromArrayToRef(ss[5], 0, this.l2_1), Ps.l.FromArrayToRef(ss[6], 0, this.l20), Ps.l.FromArrayToRef(ss[7], 0, this.l21), Ps.l.FromArrayToRef(ss[8], 0, this.l22), this
      }
      updateFromFloatsArray(ss) {
        return Ps.l.FromFloatsToRef(ss[0], ss[1], ss[2], this.l00), Ps.l.FromFloatsToRef(ss[3], ss[4], ss[5], this.l1_1), Ps.l.FromFloatsToRef(ss[6], ss[7], ss[8], this.l10), Ps.l.FromFloatsToRef(ss[9], ss[10], ss[11], this.l11), Ps.l.FromFloatsToRef(ss[12], ss[13], ss[14], this.l2_2), Ps.l.FromFloatsToRef(ss[15], ss[16], ss[17], this.l2_1), Ps.l.FromFloatsToRef(ss[18], ss[19], ss[20], this.l20), Ps.l.FromFloatsToRef(ss[21], ss[22], ss[23], this.l21), Ps.l.FromFloatsToRef(ss[24], ss[25], ss[26], this.l22), this
      }
      static FromArray(ss) {
        return (new vs).updateFromArray(ss)
      }
      static FromPolynomial(ss) {
        const Ms = new vs;
        return Ms.l00 = ss.xx.scale(.376127).add(ss.yy.scale(.376127)).add(ss.zz.scale(.376126)), Ms.l1_1 = ss.y.scale(.977204), Ms.l10 = ss.z.scale(.977204), Ms.l11 = ss.x.scale(.977204), Ms.l2_2 = ss.xy.scale(1.16538), Ms.l2_1 = ss.yz.scale(1.16538), Ms.l20 = ss.zz.scale(1.34567).subtract(ss.xx.scale(.672834)).subtract(ss.yy.scale(.672834)), Ms.l21 = ss.zx.scale(1.16538), Ms.l22 = ss.xx.scale(1.16538).subtract(ss.yy.scale(1.16538)), Ms.l1_1.scaleInPlace(-1), Ms.l11.scaleInPlace(-1), Ms.l2_1.scaleInPlace(-1), Ms.l21.scaleInPlace(-1), Ms.scaleInPlace(Math.PI), Ms
      }
    }
    class Fs {
      constructor() {
        this.x = Ps.l.Zero(), this.y = Ps.l.Zero(), this.z = Ps.l.Zero(), this.xx = Ps.l.Zero(), this.yy = Ps.l.Zero(), this.zz = Ps.l.Zero(), this.xy = Ps.l.Zero(), this.yz = Ps.l.Zero(), this.zx = Ps.l.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = vs.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(ss) {
        Ps.i.uB[0].BPs(ss.r, ss.g, ss.b);
        const Ms = Ps.i.uB[0];
        this.xx.addInPlace(Ms), this.yy.addInPlace(Ms), this.zz.addInPlace(Ms)
      }
      scaleInPlace(ss) {
        this.x.scaleInPlace(ss), this.y.scaleInPlace(ss), this.z.scaleInPlace(ss), this.xx.scaleInPlace(ss), this.yy.scaleInPlace(ss), this.zz.scaleInPlace(ss), this.yz.scaleInPlace(ss), this.zx.scaleInPlace(ss), this.xy.scaleInPlace(ss)
      }
      updateFromHarmonics(ss) {
        return this._harmonics = ss, this.x.uL(ss.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.uL(ss.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.uL(ss.l10), this.z.scaleInPlace(1.02333), this.xx.uL(ss.l00), Ps.i.uB[0].uL(ss.l20).scaleInPlace(.247708), Ps.i.uB[1].uL(ss.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).Mzs(Ps.i.uB[0]).addInPlace(Ps.i.uB[1]), this.yy.uL(ss.l00), this.yy.scaleInPlace(.886277).Mzs(Ps.i.uB[0]).Mzs(Ps.i.uB[1]), this.zz.uL(ss.l00), Ps.i.uB[0].uL(ss.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(Ps.i.uB[0]), this.yz.uL(ss.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.uL(ss.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.uL(ss.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(ss) {
        return (new Fs).updateFromHarmonics(ss)
      }
      static FromArray(ss) {
        const Ms = new Fs;
        return Ps.l.FromArrayToRef(ss[0], 0, Ms.x), Ps.l.FromArrayToRef(ss[1], 0, Ms.y), Ps.l.FromArrayToRef(ss[2], 0, Ms.z), Ps.l.FromArrayToRef(ss[3], 0, Ms.xx), Ps.l.FromArrayToRef(ss[4], 0, Ms.yy), Ps.l.FromArrayToRef(ss[5], 0, Ms.zz), Ps.l.FromArrayToRef(ss[6], 0, Ms.yz), Ps.l.FromArrayToRef(ss[7], 0, Ms.zx), Ps.l.FromArrayToRef(ss[8], 0, Ms.xy), Ms
      }
    }
  },
  43972: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Is,
      g: () => xs
    });
    var Ps = qs(43529),
      as = qs(40093),
      Ys = qs(40067),
      bs = qs(43680),
      gs = qs(43956),
      vs = qs(43974),
      Fs = qs(43677),
      zs = qs(43846),
      Xs = qs(43671);
    class ds {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Ys.l(0, 0, 0), this._diffPositionForCollisions = new Ys.l(0, 0, 0), this._collisionResponse = !0
      }
    }
    var os, Bs, Os, is = qs(43408),
      Ds = qs(43611),
      ts = qs(43857),
      Gs = qs(40196),
      Zs = qs(40076),
      Us = qs(43757),
      Qs = qs(41789),
      Ws = qs(43533),
      Es = qs(43425),
      cs = qs(40115);

    function Ss(ss, Ms) {
      return ss - Math.floor(ss / Ms) * Ms
    }

    function ps(ss, Ms, qs) {
      ss instanceof Float32Array ? Ys.c.FromArrayToRef(ss, Ms, qs) : qs.BPs((0, Ds.d)(ss[Ms]), (0, Ds.d)(ss[Ms + 1]), (0, Ds.d)(ss[Ms + 2]), (0, Ds.d)(ss[Ms + 3]), (0, Ds.d)(ss[Ms + 4]), (0, Ds.d)(ss[Ms + 5]), (0, Ds.d)(ss[Ms + 6]), (0, Ds.d)(ss[Ms + 7]), (0, Ds.d)(ss[Ms + 8]), (0, Ds.d)(ss[Ms + 9]), (0, Ds.d)(ss[Ms + 10]), (0, Ds.d)(ss[Ms + 11]), (0, Ds.d)(ss[Ms + 12]), (0, Ds.d)(ss[Ms + 13]), (0, Ds.d)(ss[Ms + 14]), (0, Ds.d)(ss[Ms + 15]))
    }

    function Hs(ss, Ms, qs, Ps, as, gs, vs, Fs, zs) {
      const Xs = qs.texture,
        ds = Xs?.getInternalTexture(),
        os = ds?._bufferView;
      if (!(os instanceof Float32Array) && !(os instanceof Uint16Array)) return Qs.e.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const Bs = Xs.getSize(),
        Os = function(ss, Ms) {
          const qs = ss.y - ss.x + 1,
            Ps = Ms * ss.w / qs,
            as = Ps < 1 ? 0 : 1,
            Ys = qs - as;
          let bs = Ss(Ps - Math.floor(Ps), 1) * Ys;
          return bs = Ss(bs + ss.z, Ys), Math.floor(bs) + ss.x + as
        }(Ps, qs.time);
      if (!isFinite(Os) || Os < 0 || Os >= Bs.height) return Qs.e.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const is = Ys.i.uB[0],
        Ds = Ys.i.Matrix[0],
        ts = Ys.i.Matrix[1],
        Gs = Os * Bs.width * 4,
        Zs = Ms === bs.g.NormalKind ? Ys.l.TransformNormalFromFloatsToRef : Ys.l.TransformCoordinatesFromFloatsToRef;
      for (let Ys = 0, bs = 0; Ys < ss.length; Ys += 3, bs += 4) {
        let Ms, qs;
        for (Ds.reset(), Ms = 0; Ms < 4 && Ms < zs; Ms++) qs = gs[bs + Ms], qs > 0 && (ps(os, Gs + 16 * Math.floor(as[bs + Ms]), ts), ts.scaleAndAddToRef(qs, Ds));
        if (vs && Fs)
          for (Ms = 0; Ms < 4 && Ms + 4 < zs; Ms++) qs = Fs[bs + Ms], qs > 0 && (ps(os, Gs + 16 * Math.floor(vs[bs + Ms]), ts), ts.scaleAndAddToRef(qs, Ds));
        Zs(ss[Ys], ss[Ys + 1], ss[Ys + 2], Ds, is), is.toArray(ss, Ys)
      }
      return !0
    }
    class Ks {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Ys.l.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class ns {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new Ks, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new ds, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let Is = (() => {
        var ss;
        let Ms, ds = vs.c,
          os = [];
        return ss = class extends ds {
          static get BILLBOARDMODE_NONE() {
            return vs.c.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return vs.c.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return vs.c.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return vs.c.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return vs.c.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return vs.c.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(ss) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = ss
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(ss) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = ss
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(ss) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = ss
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(ss) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = ss
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(ss) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = ss
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(ss) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== ss && (this._internalAbstractMeshDataInfo._morphTargetManager = ss, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(ss) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== ss && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = ss, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(ss) {
            return !!super._updateNonUniformScalingState(ss) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(ss) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = ss
          }
          set Kd(ss) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(ss)
          }
          set onCollisionPositionChange(ss) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(ss)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(ss) {
            if (this._internalAbstractMeshDataInfo._visibility === ss) return;
            const Ms = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = ss, (1 === Ms && 1 !== ss || 1 !== Ms && 1 === ss) && this._markSubMeshesAsDirty((ss => {
              ss.markAsMiscDirty(), ss.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(ss) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = ss
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(ss) {
            this._internalAbstractMeshDataInfo._renderingGroupId = ss
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(ss) {
            if (!Number.isInteger(ss) || ss < 0 || ss > 255 || 0 !== ss && 0 === (63 & ss)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = ss
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(ss) {
            this._setMaterial(ss)
          }
          _setMaterial(ss) {
            this._internalAbstractMeshDataInfo._material !== ss && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = ss, ss && ss.meshMap && (ss.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.iH && (this.resetDrawCache(void 0, null == ss), this._unBindEffect()))
          }
          getMaterialForRenderPass(ss) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[ss]
          }
          setMaterialForRenderPass(ss, Ms) {
            this.resetDrawCache(ss), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const qs = this._internalAbstractMeshDataInfo._materialForRenderPass[ss];
            qs?.meshMap?.[this.uniqueId] && (qs.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[ss] = Ms, Ms && Ms.meshMap && (Ms.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(ss) {
            this._internalAbstractMeshDataInfo._receiveShadows !== ss && (this._internalAbstractMeshDataInfo._receiveShadows = ss, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(ss) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== ss && (this._internalAbstractMeshDataInfo._hasVertexAlpha = ss, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(ss) {
            this._internalAbstractMeshDataInfo._useVertexColors !== ss && (this._internalAbstractMeshDataInfo._useVertexColors = ss, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(ss) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ss && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = ss, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(ss) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== ss && (this._internalAbstractMeshDataInfo._numBoneInfluencers = ss, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(ss) {
            this._internalAbstractMeshDataInfo._applyFog !== ss && (this._internalAbstractMeshDataInfo._applyFog = ss, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(ss) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = ss
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(ss) {
            ss !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = ss, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(ss) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(ss) ? -1 : ss
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(ss) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = ss
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(ss) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(ss) ? -1 : ss
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(ss) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = ss
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(ss) {
            const Ms = this._internalAbstractMeshDataInfo._skeleton;
            Ms && Ms.needInitialSkinMatrix && Ms._unregisterMeshWithPoseMatrix(this), ss && ss.needInitialSkinMatrix && ss._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = ss, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(Ms) {
            var qs;
            let Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(Ms, Ps, !1), qs = this, this._internalAbstractMeshDataInfo = new ns, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = ss.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new as.d, this.onCollisionPositionChangeObservable = new as.d, this.onMaterialChangedObservable = new as.d, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.MJ = ss.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = Gs.c.Red(), this.outlineWidth = .02, this.overlayColor = Gs.c.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.NB = !1, this.wB = !1, this.actionManager = null, this.ellipsoid = new Ys.l(.5, 1, .5), this.ellipsoidOffset = new Ys.l(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new Gs.f(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                oV: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new as.d, this._onCollisionPositionChange = function(ss, Ms) {
                let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                Ms.subtractToRef(qs._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, qs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), qs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > Es.d.CollisionsEpsilon && qs.position.addInPlace(qs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Ps && qs.onCollideObservable.notifyObservers(Ps), qs.onCollisionPositionChangeObservable.notifyObservers(qs.position)
              }, Ps = this.kN(), this.layerMask = Ps.defaultRenderableLayerMask, Ps.Vbs(this), this._resyncLightSources(), this._uniformBuffer = new Xs.c(this.kN().hB(), void 0, void 0, Ms, !this.kN().hB().isWebGPU), this._buildUniformLayout(), Ps.performancePriority) {
              case 2:
                this.wB = !0;
              case 1:
                this.NB = !0, this.MJ = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(ss) {
            const Ms = this._uniformBuffer;
            Ms.jqs("world", ss), Ms.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Ms.update()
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
          toString(ss) {
            let Ms = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            Ms += ", # of submeshes: " + (this.iH ? this.iH.length : 0);
            const qs = this._internalAbstractMeshDataInfo._skeleton;
            return qs && (Ms += ", skeleton: " + qs.name), ss && (Ms += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Ms += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.oV ? "YES" : "NO")), Ms
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== vs.c.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(ss) {
            let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (Ms || this.actionManager.isRecursive)) {
              if (!ss) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(ss)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(ss, !1) : null
          }
          _releaseRenderPassId(ss) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.iH) {
              for (const ss of this.iH) ss._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const ss of this.kN().lights) ss.isEnabled() && ss.canAffectMesh(this) && this._lightSources.push(ss);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(ss) {
            const Ms = ss.isEnabled() && ss.canAffectMesh(this),
              qs = this._lightSources.indexOf(ss);
            let Ps = !1;
            if (-1 === qs) {
              if (!Ms) return;
              this._lightSources.push(ss)
            } else {
              if (Ms) return;
              Ps = !0, this._lightSources.splice(qs, 1)
            }
            this._markSubMeshesAsLightDirty(Ps)
          }
          _unBindEffect() {
            for (const ss of this.iH) ss.setEffect(null)
          }
          _removeLightSource(ss, Ms) {
            const qs = this._lightSources.indexOf(ss); - 1 !== qs && (this._lightSources.splice(qs, 1), this._markSubMeshesAsLightDirty(Ms))
          }
          _markSubMeshesAsDirty(ss) {
            if (this.iH)
              for (const Ms of this.iH)
                for (let qs = 0; qs < Ms._drawWrappers.length; ++qs) {
                  const Ps = Ms._drawWrappers[qs];
                  Ps && Ps.defines && Ps.defines.markAllAsDirty && ss(Ps.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((Ms => Ms.markAsLightDirty(ss)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((ss => ss.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((ss => ss.markAsMiscDirty()))
          }
          dYs(ss) {
            return this._currentRenderId = Number.MAX_VALUE, super.dYs(ss), this._isDirty = !0, this
          }
          resetDrawCache(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.iH)
              for (const qs of this.iH) qs.resetDrawCache(ss, Ms)
          }
          get isBlocked() {
            return !1
          }
          getLOD(ss) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          Mgs() {
            return null
          }
          getVerticesData(ss) {
            return null
          }
          setVerticesData(ss, Ms, qs, Ps) {
            return this
          }
          updateVerticesData(ss, Ms, qs, Ps) {
            return this
          }
          setIndices(ss, Ms) {
            return this
          }
          isVerticesDataPresent(ss) {
            return !1
          }
          mw() {
            return this._masterMesh ? this._masterMesh.mw() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.mw()
          }
          setBoundingInfo(ss) {
            return this._boundingInfo = ss, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(ss, Ms, qs) {
            return this._boundingInfo = new zs.d(ss, Ms, qs), this._boundingInfo
          }
          normalizeToUnitCube() {
            let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              qs = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(ss, Ms, qs)
          }
          get useBones() {
            return this.skeleton && this.kN().skeletonsEnabled && this.isVerticesDataPresent(bs.g.MatricesIndicesKind) && this.isVerticesDataPresent(bs.g.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(ss) {}
          _activate(ss, Ms) {
            return this._renderId = ss, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === vs.c.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get yN() {
            return !1
          }
          get czs() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(ss, Ms, qs) {
            return this.position.addInPlace(this.calcMovePOV(ss, Ms, qs)), this
          }
          calcMovePOV(ss, Ms, qs) {
            const Ps = new Ys.c;
            (this.rotationQuaternion ? this.rotationQuaternion : Ys.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(Ps);
            const as = Ys.l.Zero(),
              bs = this.definedFacingForward ? -1 : 1;
            return Ys.l.TransformCoordinatesFromFloatsToRef(ss * bs, Ms, qs * bs, Ps, as), as
          }
          rotatePOV(ss, Ms, qs) {
            return this.rotation.addInPlace(this.calcRotatePOV(ss, Ms, qs)), this
          }
          calcRotatePOV(ss, Ms, qs) {
            const Ps = this.definedFacingForward ? 1 : -1;
            return new Ys.l(ss * Ps, Ms, qs * Ps)
          }
          _refreshBoundingInfo(ss, Ms) {
            if (ss) {
              const qs = (0, ts.d)(ss, 0, this.getTotalVertices(), Ms);
              this._boundingInfo ? this._boundingInfo.reConstruct(qs.minimum, qs.maximum) : this._boundingInfo = new zs.d(qs.minimum, qs.maximum)
            }
            if (this.iH)
              for (let qs = 0; qs < this.iH.length; qs++) this.iH[qs].refreshBoundingInfo(ss);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(ss) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(ss.minimum, ss.maximum) : this._boundingInfo = new zs.d(ss.minimum, ss.maximum), this.iH)
              for (let Ms = 0; Ms < this.iH.length; Ms++) this.iH[Ms].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(ss, Ms, qs, Ps, as, gs, vs) {
            ! function(ss, Ms, qs, Ps, as, gs, vs) {
              const Fs = Ys.i.uB[0],
                zs = Ys.i.Matrix[0],
                Xs = Ys.i.Matrix[1],
                ds = Ms === bs.g.NormalKind ? Ys.l.TransformNormalFromFloatsToRef : Ys.l.TransformCoordinatesFromFloatsToRef;
              for (let bs = 0, os = 0; bs < ss.length; bs += 3, os += 4) {
                let Ms, Bs;
                for (zs.reset(), Ms = 0; Ms < 4; Ms++) Bs = as[os + Ms], Bs > 0 && (Ys.c.FromFloat32ArrayToRefScaled(qs, Math.floor(16 * Ps[os + Ms]), Bs, Xs), zs.addToSelf(Xs));
                if (gs && vs)
                  for (Ms = 0; Ms < 4; Ms++) Bs = vs[os + Ms], Bs > 0 && (Ys.c.FromFloat32ArrayToRefScaled(qs, Math.floor(16 * gs[os + Ms]), Bs, Xs), zs.addToSelf(Xs));
                ds(ss[bs], ss[bs + 1], ss[bs + 2], zs, Fs), Fs.toArray(ss, bs)
              }
            }(ss, Ms, qs, Ps, as, gs, vs)
          }
          _getData(Ms, qs) {
            let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bs.g.PositionKind;
            const as = Ms.cache,
              gs = ss => {
                if (as) {
                  const Ms = as._vertexData || (as._vertexData = {});
                  return Ms[ss] || this.copyVerticesData(ss, Ms), Ms[ss]
                }
                return this.getVerticesData(ss)
              };
            if (qs || (qs = gs(Ps)), !qs) return null;
            as ? (as._outputData ? as._outputData.set(qs) : as._outputData = new Float32Array(qs), qs = as._outputData) : (Ms.applyMorph && this.morphTargetManager || Ms.applySkeleton && this.skeleton || Ms.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (qs = qs.slice()), Ms.applyMorph && this.morphTargetManager && function(ss, Ms, qs) {
              let Ps;
              switch (Ms) {
                case bs.g.PositionKind:
                  Ps = ss => ss.getPositions();
                  break;
                case bs.g.NormalKind:
                  Ps = ss => ss.getNormals();
                  break;
                case bs.g.TangentKind:
                  Ps = ss => ss.getTangents();
                  break;
                case bs.g.UVKind:
                  Ps = ss => ss.getUVs();
                  break;
                case bs.g.UV2Kind:
                  Ps = ss => ss.getUV2s();
                  break;
                case bs.g.ColorKind:
                  Ps = ss => ss.getColors();
                  break;
                default:
                  return
              }
              for (let as = 0; as < ss.length; as++) {
                let Ms = ss[as];
                for (let Ys = 0; Ys < qs.numTargets; Ys++) {
                  const bs = qs.getTarget(Ys),
                    gs = bs.influence;
                  if (0 !== gs) {
                    const qs = Ps(bs);
                    qs && (Ms += (qs[as] - ss[as]) * gs)
                  }
                }
                ss[as] = Ms
              }
            }(qs, Ps, this.morphTargetManager);
            const vs = this.bakedVertexAnimationManager;
            let Fs = !1;
            if (Ms.applyBakedVertexAnimation && vs?.isEnabled) {
              const ss = gs(bs.g.MatricesIndicesKind),
                as = gs(bs.g.MatricesWeightsKind);
              if (as && ss) {
                const Ys = this.numBoneInfluencers > 4,
                  zs = Ys ? gs(bs.g.MatricesIndicesExtraKind) : null,
                  Xs = Ys ? gs(bs.g.MatricesWeightsExtraKind) : null;
                Fs = Hs(qs, Ps, vs, Ms.bakedVertexAnimationSettings ?? vs.animationParameters, ss, as, zs, Xs, this.numBoneInfluencers)
              }
            }
            if (!Fs && Ms.applySkeleton && this.skeleton) {
              const Ms = gs(bs.g.MatricesIndicesKind),
                as = gs(bs.g.MatricesWeightsKind);
              if (as && Ms) {
                const Ys = this.numBoneInfluencers > 4,
                  vs = Ys ? gs(bs.g.MatricesIndicesExtraKind) : null,
                  Fs = Ys ? gs(bs.g.MatricesWeightsExtraKind) : null,
                  zs = this.skeleton.getTransformMatrices(this);
                ss._ApplySkeleton(qs, Ps, zs, Ms, as, vs, Fs)
              }
            }
            if (!1 !== Ms.updatePositionsArray && Ps === bs.g.PositionKind) {
              const ss = this._internalAbstractMeshDataInfo._positions || [],
                Ms = ss.length;
              if (ss.length = qs.length / 3, Ms < ss.length)
                for (let qs = Ms; qs < ss.length; qs++) ss[qs] = new Ys.l;
              for (let Ps = 0, as = 0; Ps < ss.length; Ps++, as += 3) ss[Ps].BPs(qs[as], qs[as + 1], qs[as + 2]);
              this._internalAbstractMeshDataInfo._positions = ss
            }
            return qs
          }
          getNormalsData() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: ss,
              applyMorph: Ms,
              updatePositionsArray: !1
            }, null, bs.g.NormalKind)
          }
          Iss() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: ss,
              applyMorph: Ms,
              updatePositionsArray: !1
            }, qs, bs.g.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new zs.d(Ys.l.Zero(), Ys.l.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(ss) {
            if (!this.iH) return this;
            const Ms = this.iH.length;
            for (let qs = 0; qs < Ms; qs++) {
              const Ps = this.iH[qs];
              (Ms > 1 || !Ps.IsGlobal) && Ps.updateBoundingInfo(ss)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.wB || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(ss) {
            return this.mw().isInFrustum(ss, this.cullingStrategy)
          }
          isCompletelyInFrustum(ss) {
            return this.mw().isCompletelyInFrustum(ss)
          }
          Uzs(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              qs = arguments.length > 2 ? arguments[2] : void 0;
            const Ps = this.mw(),
              as = ss.mw();
            if (Ps.intersects(as, Ms)) return !0;
            if (qs)
              for (const Ys of this.getChildMeshes())
                if (Ys.Uzs(ss, Ms, !0)) return !0;
            return !1
          }
          intersectsPoint(ss) {
            return this.mw().intersectsPoint(ss)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(ss) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = ss
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(ss) {
            let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const qs = this.kN().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = qs.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, qs.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, ss, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, Ms), this
          }
          _collideForSubMesh(ss, Ms, qs) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!ss._lastColliderWorldVertices || !ss._lastColliderTransformMatrix.equals(Ms)) {
              ss._lastColliderTransformMatrix = Ms.clone(), ss._lastColliderWorldVertices = [], ss._trianglePlanes = [];
              const qs = ss.verticesStart,
                Ps = ss.verticesStart + ss.verticesCount;
              for (let as = qs; as < Ps; as++) ss._lastColliderWorldVertices.push(Ys.l.TransformCoordinates(this._positions[as], Ms))
            }
            return qs._collide(ss._trianglePlanes, ss._lastColliderWorldVertices, this.Mgs(), ss.indexStart, ss.indexStart + ss.indexCount, ss.verticesStart, !!ss.rB(), this, this._shouldConvertRHS(), 7 === ss.rB()?.fillMode), this
          }
          _processCollisionsForSubMeshes(ss, Ms) {
            const qs = this._scene.getCollidingSubMeshCandidates(this, ss),
              Ps = qs.length;
            for (let as = 0; as < Ps; as++) {
              const Ys = qs.data[as];
              Ps > 1 && !Ys._checkCollision(ss) || this._collideForSubMesh(Ys, Ms, ss)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(ss) {
            if (!this.mw()._checkCollision(ss)) return this;
            const Ms = Ys.i.Matrix[0],
              qs = Ys.i.Matrix[1];
            return Ys.c.ScalingToRef(1 / ss._radius.x, 1 / ss._radius.y, 1 / ss._radius.z, Ms), this.worldMatrixFromCache.multiplyToRef(Ms, qs), this._processCollisionsForSubMeshes(ss, qs), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(ss, Ms, qs) {
            let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              as = arguments.length > 4 ? arguments[4] : void 0,
              bs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const gs = new Fs.b,
              vs = this.getClassName(),
              zs = "InstancedLinesMesh" === vs || "LinesMesh" === vs || "GreasedLineMesh" === vs ? this.intersectionThreshold : 0,
              Xs = this.mw();
            if (!this.iH) return gs;
            if (!bs && (!ss.intersectsSphere(Xs.Yzs, zs) || !ss.intersectsBox(Xs.boundingBox, zs))) return gs;
            if (Ps) return gs.hit = !bs, gs.pickedMesh = bs ? null : this, gs.distance = bs ? 0 : Ys.l.Distance(ss.origin, Xs.Yzs.center), gs.subMeshId = 0, gs;
            if (!this._generatePointsArray()) return gs;
            let ds = null;
            const os = this._scene.getIntersectingSubMeshCandidates(this, ss),
              Bs = os.length;
            let Os = !1;
            for (let Ys = 0; Ys < Bs; Ys++) {
              const ss = os.data[Ys].rB();
              if (ss && (7 == ss.fillMode || 0 == ss.fillMode || 1 == ss.fillMode || 2 == ss.fillMode || 4 == ss.fillMode)) {
                Os = !0;
                break
              }
            }
            if (!Os) return gs.hit = !0, gs.pickedMesh = this, gs.distance = Ys.l.Distance(ss.origin, Xs.Yzs.center), gs.subMeshId = -1, gs;
            for (let Ys = 0; Ys < Bs; Ys++) {
              const Ps = os.data[Ys];
              if (Bs > 1 && !bs && !Ps.canIntersects(ss)) continue;
              const as = Ps.intersects(ss, this._positions, this.Mgs(), Ms, qs);
              if (as && (Ms || !ds || as.distance < ds.distance) && (ds = as, ds.subMeshId = Ps._id, ds._internalSubMeshId = Ys, Ms)) break
            }
            if (ds) {
              const Ms = as ?? this.getWorldMatrix(),
                qs = Ys.i.uB[0],
                Ps = Ys.i.uB[1];
              Ys.l.TransformCoordinatesToRef(ss.origin, Ms, qs), ss.direction.scaleToRef(ds.distance, Ps);
              const bs = Ys.l.TransformNormal(Ps, Ms).addInPlace(qs);
              return gs.hit = !0, gs.distance = Ys.l.Distance(qs, bs), gs.pickedPoint = bs, gs.pickedMesh = this, gs.bu = ds.bu || 0, gs.bv = ds.bv || 0, gs.subMeshFaceId = ds.faceId, gs.faceId = ds.faceId + os.data[ds._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), gs.subMeshId = ds.subMeshId, gs
            }
            return gs
          }
          clone(ss, Ms, qs) {
            return null
          }
          releaseSubMeshes() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.iH)
              for (; this.iH.length;) this.iH[0].dispose(ss);
            else this.iH = [];
            return this
          }
          dispose(ss) {
            let Ms, qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const Ps = this.kN();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), Ps.freeActiveMeshes(), Ps.freeRenderingGroups(), Ps.renderingManager.maintainStateBetweenFrames && Ps.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((ss => ss !== this && ss.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), Ms = 0; Ms < this._intersectionsInProgress.length; Ms++) {
              const ss = this._intersectionsInProgress[Ms],
                qs = ss._intersectionsInProgress.indexOf(this);
              ss._intersectionsInProgress.splice(qs, 1)
            }
            this._intersectionsInProgress.length = 0;
            const as = Ps.lights;
            for (const bs of as) {
              let ss = bs.includedOnlyMeshes.indexOf(this); - 1 !== ss && bs.includedOnlyMeshes.splice(ss, 1), ss = bs.excludedMeshes.indexOf(this), -1 !== ss && bs.excludedMeshes.splice(ss, 1);
              const Ms = bs.getShadowGenerators();
              if (Ms) {
                const qs = Ms.values();
                for (let Ms = qs.next(); !0 !== Ms.done; Ms = qs.next()) {
                  const qs = Ms.value.getShadowMap();
                  qs && qs.renderList && (ss = qs.renderList.indexOf(this), -1 !== ss && qs.renderList.splice(ss, 1))
                }
              }
            }
            this.releaseSubMeshes(Ps._isDisposing);
            const Ys = Ps.hB();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Ys.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Ys.wipeCaches(), Ps.tV(this), this._parentContainer) {
              const ss = this._parentContainer.meshes.indexOf(this);
              ss > -1 && this._parentContainer.meshes.splice(ss, 1), this._parentContainer = null
            }
            if (qs && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !ss)
              for (Ms = 0; Ms < Ps.DH.length; Ms++) Ps.DH[Ms].emitter === this && (Ps.DH[Ms].dispose(), Ms--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(ss, qs)
          }
          _initFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            ss.facetNormals || (ss.facetNormals = []), ss.facetPositions || (ss.facetPositions = []), ss.facetPartitioning || (ss.facetPartitioning = new Array), ss.facetNb = this.Mgs().length / 3 | 0, ss.partitioningSubdivisions = ss.partitioningSubdivisions ? ss.partitioningSubdivisions : 10, ss.partitioningBBoxRatio = ss.partitioningBBoxRatio ? ss.partitioningBBoxRatio : 1.01;
            for (let Ms = 0; Ms < ss.facetNb; Ms++) ss.facetNormals[Ms] = Ys.l.Zero(), ss.facetPositions[Ms] = Ys.l.Zero();
            return ss.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            ss.facetDataEnabled || this._initFacetData();
            const Ms = this.getVerticesData(bs.g.PositionKind),
              qs = this.Mgs(),
              Ps = this.getVerticesData(bs.g.NormalKind)?.slice(),
              as = this.mw();
            if (ss.facetDepthSort && !ss.facetDepthSortEnabled) {
              if (ss.facetDepthSortEnabled = !0, qs instanceof Uint16Array) ss.depthSortedIndices = new Uint16Array(qs);
              else if (qs instanceof Uint32Array) ss.depthSortedIndices = new Uint32Array(qs);
              else {
                let Ms = !1;
                for (let ss = 0; ss < qs.length; ss++)
                  if (qs[ss] > 65535) {
                    Ms = !0;
                    break
                  } ss.depthSortedIndices = Ms ? new Uint32Array(qs) : new Uint16Array(qs)
              }
              if (ss.facetDepthSortFunction = function(ss, Ms) {
                  return Ms.sqDistance - ss.sqDistance
                }, !ss.facetDepthSortFrom) {
                const Ms = this.kN().activeCamera;
                ss.facetDepthSortFrom = Ms ? Ms.position : Ys.l.Zero()
              }
              ss.depthSortedFacets = [];
              for (let Ms = 0; Ms < ss.facetNb; Ms++) {
                const qs = {
                  ind: 3 * Ms,
                  sqDistance: 0
                };
                ss.depthSortedFacets.push(qs)
              }
              ss.invertedMatrix = Ys.c.Identity(), ss.facetDepthSortOrigin = Ys.l.Zero()
            }
            ss.bbSize.x = as.maximum.x - as.minimum.x > Zs.c ? as.maximum.x - as.minimum.x : Zs.c, ss.bbSize.y = as.maximum.y - as.minimum.y > Zs.c ? as.maximum.y - as.minimum.y : Zs.c, ss.bbSize.z = as.maximum.z - as.minimum.z > Zs.c ? as.maximum.z - as.minimum.z : Zs.c;
            let vs = ss.bbSize.x > ss.bbSize.y ? ss.bbSize.x : ss.bbSize.y;
            if (vs = vs > ss.bbSize.z ? vs : ss.bbSize.z, ss.subDiv.max = ss.partitioningSubdivisions, ss.subDiv.X = Math.floor(ss.subDiv.max * ss.bbSize.x / vs), ss.subDiv.Y = Math.floor(ss.subDiv.max * ss.bbSize.y / vs), ss.subDiv.Z = Math.floor(ss.subDiv.max * ss.bbSize.z / vs), ss.subDiv.X = ss.subDiv.X < 1 ? 1 : ss.subDiv.X, ss.subDiv.Y = ss.subDiv.Y < 1 ? 1 : ss.subDiv.Y, ss.subDiv.Z = ss.subDiv.Z < 1 ? 1 : ss.subDiv.Z, ss.facetParameters.facetNormals = this.getFacetLocalNormals(), ss.facetParameters.facetPositions = this.getFacetLocalPositions(), ss.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), ss.facetParameters.bInfo = as, ss.facetParameters.bbSize = ss.bbSize, ss.facetParameters.subDiv = ss.subDiv, ss.facetParameters.ratio = this.partitioningBBoxRatio, ss.facetParameters.depthSort = ss.facetDepthSort, ss.facetDepthSort && ss.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(ss.invertedMatrix), Ys.l.TransformCoordinatesToRef(ss.facetDepthSortFrom, ss.invertedMatrix, ss.facetDepthSortOrigin), ss.facetParameters.distanceTo = ss.facetDepthSortOrigin), ss.facetParameters.depthSortedFacets = ss.depthSortedFacets, Ps && gs.e.ComputeNormals(Ms, qs, Ps, ss.facetParameters), ss.facetDepthSort && ss.facetDepthSortEnabled) {
              ss.depthSortedFacets.sort(ss.facetDepthSortFunction);
              const Ms = ss.depthSortedIndices.length / 3 | 0;
              for (let Ps = 0; Ps < Ms; Ps++) {
                const Ms = ss.depthSortedFacets[Ps].ind;
                ss.depthSortedIndices[3 * Ps] = qs[Ms], ss.depthSortedIndices[3 * Ps + 1] = qs[Ms + 1], ss.depthSortedIndices[3 * Ps + 2] = qs[Ms + 2]
              }
              this.updateIndices(ss.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            return ss.facetNormals || this.updateFacetData(), ss.facetNormals
          }
          getFacetLocalPositions() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            return ss.facetPositions || this.updateFacetData(), ss.facetPositions
          }
          getFacetLocalPartitioning() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            return ss.facetPartitioning || this.updateFacetData(), ss.facetPartitioning
          }
          getFacetPosition(ss) {
            const Ms = Ys.l.Zero();
            return this.getFacetPositionToRef(ss, Ms), Ms
          }
          getFacetPositionToRef(ss, Ms) {
            const qs = this.getFacetLocalPositions()[ss],
              Ps = this.getWorldMatrix();
            return Ys.l.TransformCoordinatesToRef(qs, Ps, Ms), this
          }
          getFacetNormal(ss) {
            const Ms = Ys.l.Zero();
            return this.getFacetNormalToRef(ss, Ms), Ms
          }
          getFacetNormalToRef(ss, Ms) {
            const qs = this.getFacetLocalNormals()[ss];
            return Ys.l.TransformNormalToRef(qs, this.getWorldMatrix(), Ms), this
          }
          getFacetsAtLocalCoordinates(ss, Ms, qs) {
            const Ps = this.mw(),
              as = this._internalAbstractMeshDataInfo._facetData,
              Ys = Math.floor((ss - Ps.minimum.x * as.partitioningBBoxRatio) * as.subDiv.X * as.partitioningBBoxRatio / as.bbSize.x),
              bs = Math.floor((Ms - Ps.minimum.y * as.partitioningBBoxRatio) * as.subDiv.Y * as.partitioningBBoxRatio / as.bbSize.y),
              gs = Math.floor((qs - Ps.minimum.z * as.partitioningBBoxRatio) * as.subDiv.Z * as.partitioningBBoxRatio / as.bbSize.z);
            return Ys < 0 || Ys > as.subDiv.max || bs < 0 || bs > as.subDiv.max || gs < 0 || gs > as.subDiv.max ? null : as.facetPartitioning[Ys + as.subDiv.max * bs + as.subDiv.max * as.subDiv.max * gs]
          }
          getClosestFacetAtCoordinates(ss, Ms, qs, Ps) {
            let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              bs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const gs = this.getWorldMatrix(),
              vs = Ys.i.Matrix[5];
            gs.invertToRef(vs);
            const Fs = Ys.i.uB[8];
            Ys.l.TransformCoordinatesFromFloatsToRef(ss, Ms, qs, vs, Fs);
            const zs = this.getClosestFacetAtLocalCoordinates(Fs.x, Fs.y, Fs.z, Ps, as, bs);
            return Ps && Ys.l.TransformCoordinatesFromFloatsToRef(Ps.x, Ps.y, Ps.z, gs, Ps), zs
          }
          getClosestFacetAtLocalCoordinates(ss, Ms, qs, Ps) {
            let as, Ys, bs, gs, vs, Fs, zs, Xs, ds = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              os = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Bs = null;
            const Os = this.getFacetLocalPositions(),
              is = this.getFacetLocalNormals(),
              Ds = this.getFacetsAtLocalCoordinates(ss, Ms, qs);
            if (!Ds) return null;
            let ts, Gs, Zs, Us, Qs = Number.MAX_VALUE;
            for (let Ws = 0; Ws < Ds.length; Ws++) Gs = Ds[Ws], Zs = is[Gs], Us = Os[Gs], gs = (ss - Us.x) * Zs.x + (Ms - Us.y) * Zs.y + (qs - Us.z) * Zs.z, (!ds || ds && os && gs >= 0 || ds && !os && gs <= 0) && (gs = Zs.x * Us.x + Zs.y * Us.y + Zs.z * Us.z, vs = -(Zs.x * ss + Zs.y * Ms + Zs.z * qs - gs) / (Zs.x * Zs.x + Zs.y * Zs.y + Zs.z * Zs.z), Fs = ss + Zs.x * vs, zs = Ms + Zs.y * vs, Xs = qs + Zs.z * vs, as = Fs - ss, Ys = zs - Ms, bs = Xs - qs, ts = as * as + Ys * Ys + bs * bs, ts < Qs && (Qs = ts, Bs = Gs, Ps && (Ps.x = Fs, Ps.y = zs, Ps.z = Xs)));
            return Bs
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            return ss.facetDataEnabled && (ss.facetDataEnabled = !1, ss.facetPositions = [], ss.facetNormals = [], ss.facetPartitioning = new Array, ss.facetParameters = {}, ss.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(ss, Ms) {
            return this
          }
          createNormals(ss) {
            const Ms = this.getVerticesData(bs.g.PositionKind),
              qs = this.Mgs();
            let Ps;
            return Ps = this.isVerticesDataPresent(bs.g.NormalKind) ? this.getVerticesData(bs.g.NormalKind) : [], gs.e.ComputeNormals(Ms, qs, Ps, {
              useRightHandedSystem: this.kN().useRightHandedSystem
            }), this.setVerticesData(bs.g.NormalKind, Ps, ss), this
          }
          async optimizeIndicesAsync() {
            const ss = this.Mgs();
            if (!ss) return this;
            const {
              OptimizeIndices: Ms
            } = await qs.e(703).then((() => qs(57430)));
            return Ms(ss), this.setIndices(ss, this.getTotalVertices()), this
          }
          alignWithNormal(ss, Ms) {
            Ms || (Ms = Us.d.Y);
            const qs = Ys.i.uB[0],
              Ps = Ys.i.uB[1];
            return Ys.l.CrossToRef(Ms, ss, Ps), Ys.l.CrossToRef(ss, Ps, qs), this.rotationQuaternion ? Ys.f.RotationQuaternionFromAxisToRef(qs, ss, Ps, this.rotationQuaternion) : Ys.l.RotationFromAxisToRef(qs, ss, Ps, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, is.m)("EdgesRenderer")
          }
          enableEdgesRendering(ss, Ms, qs) {
            throw (0, is.m)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.DH.filter((ss => ss.emitter === this))
          }
        }, (() => {
          const qs = "function" === typeof Symbol && Symbol.metadata ? Object.create(ds[Symbol.metadata] ?? null) : void 0;
          Ms = [Ws.k.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, Ps.i)(ss, null, Ms, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: ss => "_ApplySkeleton" in ss,
              get: ss => ss._ApplySkeleton
            },
            metadata: qs
          }, null, os), qs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: qs
          })
        })(), ss.OCCLUSION_TYPE_NONE = ((0, Ps.m)(ss, os), 0), ss.OCCLUSION_TYPE_OPTIMISTIC = 1, ss.OCCLUSION_TYPE_STRICT = 2, ss.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, ss.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, ss.CULLINGSTRATEGY_STANDARD = 0, ss.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, ss.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, ss.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, ss.DefaultIsPickable = !0, ss
      })(),
      ks = !1;

    function xs() {
      ks || (ks = !0, (0, cs.e)("BABYLON.AbstractMesh", Is))
    }(os = Is.prototype).createOrUpdateSubmeshesOctree ?? (os.createOrUpdateSubmeshesOctree = (0, is.k)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Bs = Is.prototype).getPhysicsImpostor ?? (Bs.getPhysicsImpostor = (0, is.k)("AbstractMesh", "getPhysicsImpostor")), (Os = Is.prototype).setPhysicsLinkWith ?? (Os.setPhysicsLinkWith = (0, is.k)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(Is.prototype, "occlusionRetryCount") || Object.defineProperty(Is.prototype, "occlusionRetryCount", (0, is.g)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(Is.prototype, "occlusionType") || Object.defineProperty(Is.prototype, "occlusionType", (0, is.g)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(Is.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(Is.prototype, "occlusionQueryAlgorithmType", (0, is.g)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(Is.prototype, "isOccluded") || Object.defineProperty(Is.prototype, "isOccluded", (0, is.g)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(Is.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(Is.prototype, "isOcclusionQueryInProgress", (0, is.g)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(Is.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(Is.prototype, "forceRenderingWhenOccluded", (0, is.g)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(Is.prototype, "occlusionForRenderPassId") || Object.defineProperty(Is.prototype, "occlusionForRenderPassId", (0, is.g)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(Is.prototype, "decalMap") || Object.defineProperty(Is.prototype, "decalMap", (0, is.g)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(Is.prototype, "Gw") || Object.defineProperty(Is.prototype, "Gw", (0, is.g)("AbstractMesh", "Gw")), Object.getOwnPropertyDescriptor(Is.prototype, "physicsImpostor") || Object.defineProperty(Is.prototype, "physicsImpostor", (0, is.g)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(Is.prototype, "showBoundingBox") || Object.defineProperty(Is.prototype, "showBoundingBox", (0, is.g)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(Is.prototype, "edgesRenderer") || Object.defineProperty(Is.prototype, "edgesRenderer", (0, is.g)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(Is.prototype, "renderOutline") || Object.defineProperty(Is.prototype, "renderOutline", (0, is.g)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(Is.prototype, "renderOverlay") || Object.defineProperty(Is.prototype, "renderOverlay", (0, is.g)("AbstractMesh", "renderOverlay"))
  },
  43961: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ds
    });
    var Ps = qs(40067),
      as = qs(40196),
      Ys = qs(43956),
      bs = qs(43680),
      gs = qs(43834),
      vs = qs(43963),
      Fs = qs(43846),
      zs = qs(43637),
      Xs = qs(41789),
      ds = qs(43561),
      os = qs(43857),
      Bs = qs(40091),
      Os = qs(43967),
      is = qs(43604);
    class Ds {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(ss) {
        this._boundingBias ? this._boundingBias.uL(ss) : this._boundingBias = ss.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(ss) {
        const Ms = new Ds(Ds.RandomId(), ss.kN());
        return Ms.applyToMesh(ss), Ms
      }
      get meshes() {
        return this._meshes
      }
      constructor(ss, Ms, qs) {
        let as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new Ps.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new Ps.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Ms || Bs.d.LastCreatedScene, this._scene && (this.id = ss, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.hB(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = as, null !== bs && (this._totalVertices = bs), qs ? this.setAllVerticesData(qs, as) : null === bs && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), Ys && (this.applyToMesh(Ys), Ys.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      kN() {
        return this._scene
      }
      hB() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let ss = 0; ss < this._meshes.length; ss++)
          if (!this._meshes[ss].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const ss = new Set;
        for (const Ms in this._vertexBuffers) ss.add(this._vertexBuffers[Ms].getWrapperBuffer());
        ss.forEach((ss => {
          ss._rebuild()
        }))
      }
      setAllVerticesData(ss, Ms) {
        ss.applyToGeometry(this, Ms), this._notifyUpdate()
      }
      setVerticesData(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        qs && Array.isArray(Ms) && (Ms = new Float32Array(Ms));
        const as = new bs.g(this._engine, Ms, ss, {
          updatable: qs,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: Ps,
          label: "Geometry_" + this.id + "_" + ss
        });
        this.setVerticesBuffer(as)
      }
      removeVerticesData(ss) {
        this._vertexBuffers[ss] && (this._vertexBuffers[ss].dispose(), delete this._vertexBuffers[ss]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const as = ss.getKind();
        this._vertexBuffers[as] && qs && this._vertexBuffers[as].dispose(), ss._buffer && ss._ownsBuffer && ss._buffer._increaseReferences(), this._vertexBuffers[as] = ss;
        const Ys = this._meshes,
          gs = Ys.length;
        if (as === bs.g.PositionKind) {
          this._totalVertices = Ms ?? ss._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : ss.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const qs = this._extend && this._extend.minimum || new Ps.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            as = this._extend && this._extend.maximum || new Ps.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let ss = 0; ss < gs; ss++) {
            const Ms = Ys[ss];
            Ms.buildBoundingInfo(qs, as), Ms._createGlobalSubMesh(Ms.isUnIndexed), Ms.computeWorldMatrix(!0), Ms.synchronizeInstances()
          }
        }
        this._notifyUpdate(as)
      }
      updateVerticesDataDirectly(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const as = this.getVertexBuffer(ss);
        as && (as.updateDirectly(Ms, qs, Ps), this._notifyUpdate(ss))
      }
      updateVerticesData(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = this.getVertexBuffer(ss);
        Ps && (Ps.update(Ms), ss === bs.g.PositionKind && this._updateBoundingInfo(qs, Ms), this._notifyUpdate(ss))
      }
      _updateBoundingInfo(ss, Ms) {
        if (ss && this._updateExtend(Ms), this._resetPointsArrayCache(), ss) {
          const ss = this._meshes;
          for (const Ms of ss) {
            Ms.hasBoundingInfo ? Ms.mw().reConstruct(this._extend.minimum, this._extend.maximum) : Ms.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const ss = Ms.iH;
            for (const Ms of ss) Ms.refreshBoundingInfo()
          }
        }
      }
      _bind(ss, Ms, qs, Ps) {
        if (!ss) return;
        void 0 === Ms && (Ms = this._indexBuffer);
        const as = this.getVertexBuffers();
        if (!as) return;
        if (Ms != this._indexBuffer || !this._vertexArrayObjects && !Ps) return void this._engine.bindBuffers(as, Ms, ss, qs);
        const Ys = Ps || this._vertexArrayObjects,
          bs = this._engine;
        Ys[ss.key] || (Ys[ss.key] = bs.recordVertexArrayObject(as, Ms, ss, qs)), bs.bindVertexArrayObject(Ys[ss.key], Ms)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(ss, Ms, qs) {
        const Ps = this.getVertexBuffer(ss);
        return Ps ? Ps.getFloatData(this._totalVertices, qs || Ms && 1 !== this._meshes.length) : null
      }
      copyVerticesData(ss, Ms) {
        const qs = this.getVertexBuffer(ss);
        if (!qs) return;
        Ms[ss] || (Ms[ss] = new Float32Array(this._totalVertices * qs.getSize()));
        const Ps = qs.getData();
        Ps && (0, is.f)(Ps, qs.getSize(), qs.type, qs.byteOffset, qs.byteStride, qs.normalized, this._totalVertices, Ms[ss])
      }
      isVertexBufferUpdatable(ss) {
        const Ms = this._vertexBuffers[ss];
        return !!Ms && Ms.isUpdatable()
      }
      getVertexBuffer(ss) {
        return this.isReady() ? this._vertexBuffers[ss] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(ss) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[ss] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss)
      }
      getVerticesDataKinds() {
        const ss = [];
        let Ms;
        if (!this._vertexBuffers && this._delayInfo)
          for (Ms in this._delayInfo) ss.push(Ms);
        else
          for (Ms in this._vertexBuffers) ss.push(Ms);
        return ss
      }
      updateIndices(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const Ps = ss.length !== this._indices.length;
            if (qs || (this._indices = ss.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, ss, Ms), Ps)
              for (const ss of this._meshes) ss._createGlobalSubMesh(!0)
          } else this.setIndices(ss, null, !0)
      }
      setIndexBuffer(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = ss, this._totalVertices = Ms, this._totalIndices = qs, ss.is32Bits = null === Ps ? Ms > 65535 : Ps;
        for (const as of this._meshes) as._createGlobalSubMesh(!0), as.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = ss, this._indexBufferIsUpdatable = qs, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, qs, "Geometry_" + this.id + "_IndexBuffer")), void 0 != Ms && (this._totalVertices = Ms);
        for (const as of this._meshes) as._createGlobalSubMesh(!Ps), as.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      Mgs(ss, Ms) {
        if (!this.isReady()) return null;
        const qs = this._indices;
        return Ms || ss && 1 !== this._meshes.length ? qs.slice() : qs
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        ss && this._vertexArrayObjects && this._vertexArrayObjects[ss.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[ss.key]), delete this._vertexArrayObjects[ss.key])
      }
      releaseForMesh(ss, Ms) {
        const qs = this._meshes,
          Ps = qs.indexOf(ss); - 1 !== Ps && (qs.splice(Ps, 1), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject(), ss._geometry = null, 0 === qs.length && Ms && this.dispose())
      }
      applyToMesh(ss) {
        if (ss._geometry === this) return;
        const Ms = ss._geometry;
        Ms && Ms.releaseForMesh(ss), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject();
        const qs = this._meshes;
        ss._geometry = this, ss._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), qs.push(ss), this.isReady() ? this._applyToMesh(ss) : this._boundingInfo && ss.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!ss && (ss = this.getVerticesData(bs.g.PositionKind), !ss)) return;
          this._extend = (0, os.d)(ss, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(ss) {
        for (const Ms in this._vertexBuffers) {
          const qs = this._vertexBuffers[Ms];
          qs._buffer.getBuffer() || qs.create(), Ms === bs.g.PositionKind && (this._extend || this._updateExtend(), ss.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ss._createGlobalSubMesh(ss.isUnIndexed), ss._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), ss._syncGeometryWithMorphTargetManager(), ss.synchronizeInstances()
      }
      _notifyUpdate(ss) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, ss), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const Ms of this._meshes) Ms._markSubMeshesAsAttributesDirty()
      }
      load(ss, Ms) {
        2 !== this.delayLoadState && (this.isReady() ? Ms && Ms() : (this.delayLoadState = 2, this._queueLoad(ss, Ms)))
      }
      _queueLoad(ss, Ms) {
        this.delayLoadingFile && (ss.addPendingData(this), (async () => {
          try {
            const qs = await ss._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void ss.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(qs), this), this.delayLoadState = 1, this._delayInfo = [], ss.removePendingData(this);
            const Ps = this._meshes,
              as = Ps.length;
            for (let ss = 0; ss < as; ss++) this._applyToMesh(Ps[ss]);
            Ms && Ms()
          } catch (qs) {
            ss.removePendingData(this), ss.WK || Xs.e.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${qs}`)
          }
        })())
      }
      toLeftHanded() {
        const ss = this.Mgs(!1);
        if (null != ss && ss.length > 0) {
          for (let Ms = 0; Ms < ss.length; Ms += 3) {
            const qs = ss[Ms + 0];
            ss[Ms + 0] = ss[Ms + 2], ss[Ms + 2] = qs
          }
          this.setIndices(ss)
        }
        const Ms = this.getVerticesData(bs.g.PositionKind, !1);
        if (null != Ms && Ms.length > 0) {
          for (let ss = 0; ss < Ms.length; ss += 3) Ms[ss + 2] = -Ms[ss + 2];
          this.setVerticesData(bs.g.PositionKind, Ms, !1)
        }
        const qs = this.getVerticesData(bs.g.NormalKind, !1);
        if (null != qs && qs.length > 0) {
          for (let ss = 0; ss < qs.length; ss += 3) qs[ss + 2] = -qs[ss + 2];
          this.setVerticesData(bs.g.NormalKind, qs, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const ss = this.getVerticesData(bs.g.PositionKind);
        if (!ss || 0 === ss.length) return !1;
        for (let Ms = 3 * this._positionsCache.length, qs = this._positionsCache.length; Ms < ss.length; Ms += 3, ++qs) this._positionsCache[qs] = Ps.l.FromArray(ss, Ms);
        for (let Ms = 0, qs = 0; Ms < ss.length; Ms += 3, ++qs) this._positionsCache[qs].set(ss[0 + Ms], ss[1 + Ms], ss[2 + Ms]);
        return this._positionsCache.length = ss.length / 3, this._positions = this._positionsCache, !0
      }
      WK() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const qs in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[qs]);
          this._vertexArrayObjects = {};
          const ss = this._meshes,
            Ms = ss.length;
          for (let qs = 0; qs < Ms; qs++) ss[qs]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const ss = this._meshes,
          Ms = ss.length;
        let qs;
        for (qs = 0; qs < Ms; qs++) this.releaseForMesh(ss[qs]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const Ps in this._vertexBuffers) this._vertexBuffers[Ps].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const ss = this._parentContainer.geometries.indexOf(this);
          ss > -1 && this._parentContainer.geometries.splice(ss, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(ss) {
        const Ms = new Ds(ss, this._scene),
          qs = this.Mgs(void 0, !0);
        qs && Ms.setIndices(qs);
        let Ps, as = !1;
        for (Ps in this._vertexBuffers) {
          const ss = this.getVertexBuffer(Ps),
            qs = ss.getData();
          if (!qs) continue;
          const Ys = ss.isUpdatable(),
            gs = ss.getSize(),
            {
              type: vs,
              byteOffset: Fs,
              byteStride: zs,
              normalized: Xs
            } = ss;
          as = as || Ys;
          let ds = this._totalVertices;
          if (ss.getIsInstanced()) {
            let ss;
            ss = qs instanceof Array ? 4 * qs.length : qs.byteLength, ds = ss / zs
          }
          const os = (0, is.r)(qs, gs, vs, Fs, zs, ds, !0),
            Bs = new bs.g(this._engine, os, Ps, {
              updatable: Ys,
              useBytes: !1,
              stride: gs,
              size: gs,
              offset: 0,
              type: vs,
              normalized: Xs,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            });
          Ms.setVerticesBuffer(Bs, ds)
        }
        for (Ps in Ms._updatable = as, Ms.delayLoadState = this.delayLoadState, Ms.delayLoadingFile = this.delayLoadingFile, Ms._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) Ms._delayInfo = Ms._delayInfo || [], Ms._delayInfo.push(Ps);
        return Ms._boundingInfo = new Fs.d(this._extend.minimum, this._extend.maximum), Ms
      }
      serialize() {
        const ss = {};
        return ss.id = this.id, ss.uniqueId = this.uniqueId, ss.updatable = this._updatable, ds.d && ds.d.HasTags(this) && (ss.tags = ds.d.GetTags(this)), ss
      }
      _toNumberArray(ss) {
        return Array.isArray(ss) ? ss : Array.prototype.slice.call(ss)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const ss in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, ss) && (this._vertexBuffers[ss]._buffer._data = null)
      }
      serializeVerticeData() {
        const ss = this.serialize();
        return this.isVerticesDataPresent(bs.g.PositionKind) && (ss.positions = this._toNumberArray(this.getVerticesData(bs.g.PositionKind)), this.isVertexBufferUpdatable(bs.g.PositionKind) && (ss.positionsUpdatable = !0)), this.isVerticesDataPresent(bs.g.NormalKind) && (ss.normals = this._toNumberArray(this.getVerticesData(bs.g.NormalKind)), this.isVertexBufferUpdatable(bs.g.NormalKind) && (ss.normalsUpdatable = !0)), this.isVerticesDataPresent(bs.g.TangentKind) && (ss.tangents = this._toNumberArray(this.getVerticesData(bs.g.TangentKind)), this.isVertexBufferUpdatable(bs.g.TangentKind) && (ss.tangentsUpdatable = !0)), this.isVerticesDataPresent(bs.g.UVKind) && (ss.uvs = this._toNumberArray(this.getVerticesData(bs.g.UVKind)), this.isVertexBufferUpdatable(bs.g.UVKind) && (ss.uvsUpdatable = !0)), this.isVerticesDataPresent(bs.g.UV2Kind) && (ss.uvs2 = this._toNumberArray(this.getVerticesData(bs.g.UV2Kind)), this.isVertexBufferUpdatable(bs.g.UV2Kind) && (ss.uvs2Updatable = !0)), this.isVerticesDataPresent(bs.g.UV3Kind) && (ss.uvs3 = this._toNumberArray(this.getVerticesData(bs.g.UV3Kind)), this.isVertexBufferUpdatable(bs.g.UV3Kind) && (ss.uvs3Updatable = !0)), this.isVerticesDataPresent(bs.g.UV4Kind) && (ss.uvs4 = this._toNumberArray(this.getVerticesData(bs.g.UV4Kind)), this.isVertexBufferUpdatable(bs.g.UV4Kind) && (ss.uvs4Updatable = !0)), this.isVerticesDataPresent(bs.g.UV5Kind) && (ss.uvs5 = this._toNumberArray(this.getVerticesData(bs.g.UV5Kind)), this.isVertexBufferUpdatable(bs.g.UV5Kind) && (ss.uvs5Updatable = !0)), this.isVerticesDataPresent(bs.g.UV6Kind) && (ss.uvs6 = this._toNumberArray(this.getVerticesData(bs.g.UV6Kind)), this.isVertexBufferUpdatable(bs.g.UV6Kind) && (ss.uvs6Updatable = !0)), this.isVerticesDataPresent(bs.g.ColorKind) && (ss.colors = this._toNumberArray(this.getVerticesData(bs.g.ColorKind)), this.isVertexBufferUpdatable(bs.g.ColorKind) && (ss.colorsUpdatable = !0)), this.isVerticesDataPresent(bs.g.MatricesIndicesKind) && (ss.matricesIndices = this._toNumberArray(this.getVerticesData(bs.g.MatricesIndicesKind)), ss.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(bs.g.MatricesIndicesKind) && (ss.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(bs.g.MatricesWeightsKind) && (ss.matricesWeights = this._toNumberArray(this.getVerticesData(bs.g.MatricesWeightsKind)), this.isVertexBufferUpdatable(bs.g.MatricesWeightsKind) && (ss.matricesWeightsUpdatable = !0)), ss.indices = this._toNumberArray(this.Mgs()), ss
      }
      static ExtractFromMesh(ss, Ms) {
        const qs = ss._geometry;
        return qs ? qs.copy(Ms) : null
      }
      static RandomId() {
        return zs.j.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(ss, Ms) {
        for (let qs = 0; qs < Ms.geometries.length; qs++)
          if (Ms.geometries[qs]._loadedUniqueId === ss) return Ms.geometries[qs];
        return null
      }
      static _ImportGeometry(ss, Ms) {
        const qs = Ms.kN(),
          Ps = ss.geometryUniqueId,
          Ys = ss.geometryId;
        if (Ps || Ys) {
          const ss = Ps ? this._GetGeometryByLoadedUniqueId(Ps, qs) : qs.getGeometryById(Ys);
          ss && ss.applyToMesh(Ms)
        } else if (ss instanceof ArrayBuffer) {
          const qs = Ms._binaryInfo;
          if (qs.positionsAttrDesc && qs.positionsAttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.positionsAttrDesc.offset, qs.positionsAttrDesc.count);
            Ms.setVerticesData(bs.g.PositionKind, Ps, !1)
          }
          if (qs.normalsAttrDesc && qs.normalsAttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.normalsAttrDesc.offset, qs.normalsAttrDesc.count);
            Ms.setVerticesData(bs.g.NormalKind, Ps, !1)
          }
          if (qs.tangetsAttrDesc && qs.tangetsAttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.tangetsAttrDesc.offset, qs.tangetsAttrDesc.count);
            Ms.setVerticesData(bs.g.TangentKind, Ps, !1)
          }
          if (qs.uvsAttrDesc && qs.uvsAttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.uvsAttrDesc.offset, qs.uvsAttrDesc.count);
            if (Os.b)
              for (let ss = 1; ss < Ps.length; ss += 2) Ps[ss] = 1 - Ps[ss];
            Ms.setVerticesData(bs.g.UVKind, Ps, !1)
          }
          if (qs.uvs2AttrDesc && qs.uvs2AttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.uvs2AttrDesc.offset, qs.uvs2AttrDesc.count);
            if (Os.b)
              for (let ss = 1; ss < Ps.length; ss += 2) Ps[ss] = 1 - Ps[ss];
            Ms.setVerticesData(bs.g.UV2Kind, Ps, !1)
          }
          if (qs.uvs3AttrDesc && qs.uvs3AttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.uvs3AttrDesc.offset, qs.uvs3AttrDesc.count);
            if (Os.b)
              for (let ss = 1; ss < Ps.length; ss += 2) Ps[ss] = 1 - Ps[ss];
            Ms.setVerticesData(bs.g.UV3Kind, Ps, !1)
          }
          if (qs.uvs4AttrDesc && qs.uvs4AttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.uvs4AttrDesc.offset, qs.uvs4AttrDesc.count);
            if (Os.b)
              for (let ss = 1; ss < Ps.length; ss += 2) Ps[ss] = 1 - Ps[ss];
            Ms.setVerticesData(bs.g.UV4Kind, Ps, !1)
          }
          if (qs.uvs5AttrDesc && qs.uvs5AttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.uvs5AttrDesc.offset, qs.uvs5AttrDesc.count);
            if (Os.b)
              for (let ss = 1; ss < Ps.length; ss += 2) Ps[ss] = 1 - Ps[ss];
            Ms.setVerticesData(bs.g.UV5Kind, Ps, !1)
          }
          if (qs.uvs6AttrDesc && qs.uvs6AttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.uvs6AttrDesc.offset, qs.uvs6AttrDesc.count);
            if (Os.b)
              for (let ss = 1; ss < Ps.length; ss += 2) Ps[ss] = 1 - Ps[ss];
            Ms.setVerticesData(bs.g.UV6Kind, Ps, !1)
          }
          if (qs.colorsAttrDesc && qs.colorsAttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.colorsAttrDesc.offset, qs.colorsAttrDesc.count);
            Ms.setVerticesData(bs.g.ColorKind, Ps, !1, qs.colorsAttrDesc.stride)
          }
          if (qs.matricesIndicesAttrDesc && qs.matricesIndicesAttrDesc.count > 0) {
            const Ps = new Int32Array(ss, qs.matricesIndicesAttrDesc.offset, qs.matricesIndicesAttrDesc.count),
              as = [];
            for (let ss = 0; ss < Ps.length; ss++) {
              const Ms = Ps[ss];
              as.push(255 & Ms), as.push((65280 & Ms) >> 8), as.push((16711680 & Ms) >> 16), as.push(Ms >> 24 & 255)
            }
            Ms.setVerticesData(bs.g.MatricesIndicesKind, as, !1)
          }
          if (qs.matricesIndicesExtraAttrDesc && qs.matricesIndicesExtraAttrDesc.count > 0) {
            const Ps = new Int32Array(ss, qs.matricesIndicesExtraAttrDesc.offset, qs.matricesIndicesExtraAttrDesc.count),
              as = [];
            for (let ss = 0; ss < Ps.length; ss++) {
              const Ms = Ps[ss];
              as.push(255 & Ms), as.push((65280 & Ms) >> 8), as.push((16711680 & Ms) >> 16), as.push(Ms >> 24 & 255)
            }
            Ms.setVerticesData(bs.g.MatricesIndicesExtraKind, as, !1)
          }
          if (qs.matricesWeightsAttrDesc && qs.matricesWeightsAttrDesc.count > 0) {
            const Ps = new Float32Array(ss, qs.matricesWeightsAttrDesc.offset, qs.matricesWeightsAttrDesc.count);
            Ms.setVerticesData(bs.g.MatricesWeightsKind, Ps, !1)
          }
          if (qs.indicesAttrDesc && qs.indicesAttrDesc.count > 0) {
            const Ps = new Int32Array(ss, qs.indicesAttrDesc.offset, qs.indicesAttrDesc.count);
            Ms.setIndices(Ps, null)
          }
          if (qs.subMeshesAttrDesc && qs.subMeshesAttrDesc.count > 0) {
            const Ps = new Int32Array(ss, qs.subMeshesAttrDesc.offset, 5 * qs.subMeshesAttrDesc.count);
            Ms.iH = [];
            for (let ss = 0; ss < qs.subMeshesAttrDesc.count; ss++) {
              const qs = Ps[5 * ss + 0],
                as = Ps[5 * ss + 1],
                Ys = Ps[5 * ss + 2],
                bs = Ps[5 * ss + 3],
                vs = Ps[5 * ss + 4];
              gs.c.AddToMesh(qs, as, Ys, bs, vs, Ms)
            }
          }
        } else if (ss.positions && ss.normals && ss.indices) {
          if (Ms.setVerticesData(bs.g.PositionKind, ss.positions, ss.positions._updatable || ss.positionsUpdatable), Ms.setVerticesData(bs.g.NormalKind, ss.normals, ss.normals._updatable || ss.normalsUpdatable), ss.tangents && Ms.setVerticesData(bs.g.TangentKind, ss.tangents, ss.tangents._updatable || ss.tangentsUpdatable), ss.uvs && Ms.setVerticesData(bs.g.UVKind, ss.uvs, ss.uvs._updatable || ss.uvsUpdatable), ss.uvs2 && Ms.setVerticesData(bs.g.UV2Kind, ss.uvs2, ss.uvs2._updatable || ss.uvs2Updatable), ss.uvs3 && Ms.setVerticesData(bs.g.UV3Kind, ss.uvs3, ss.uvs3._updatable || ss.uvs3Updatable), ss.uvs4 && Ms.setVerticesData(bs.g.UV4Kind, ss.uvs4, ss.uvs4._updatable || ss.uvs4Updatable), ss.uvs5 && Ms.setVerticesData(bs.g.UV5Kind, ss.uvs5, ss.uvs5._updatable || ss.uvs5Updatable), ss.uvs6 && Ms.setVerticesData(bs.g.UV6Kind, ss.uvs6, ss.uvs6._updatable || ss.uvs6Updatable), ss.colors && Ms.setVerticesData(bs.g.ColorKind, as.f.CheckColors4(ss.colors, ss.positions.length / 3), ss.colors._updatable), ss.matricesIndices)
            if (ss.matricesIndices._isExpanded || ss.matricesIndicesExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExpanded, Ms.setVerticesData(bs.g.MatricesIndicesKind, ss.matricesIndices, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable);
            else {
              const qs = [];
              for (let Ms = 0; Ms < ss.matricesIndices.length; Ms++) {
                const Ps = ss.matricesIndices[Ms];
                qs.push(255 & Ps), qs.push((65280 & Ps) >> 8), qs.push((16711680 & Ps) >> 16), qs.push(Ps >> 24 & 255)
              }
              Ms.setVerticesData(bs.g.MatricesIndicesKind, qs, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable)
            } if (ss.matricesIndicesExtra)
            if (ss.matricesIndicesExtraExpanded || ss.matricesIndicesExtra._isExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExtraExpanded, Ms.setVerticesData(bs.g.MatricesIndicesExtraKind, ss.matricesIndicesExtra, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable);
            else {
              const qs = [];
              for (let Ms = 0; Ms < ss.matricesIndicesExtra.length; Ms++) {
                const Ps = ss.matricesIndicesExtra[Ms];
                qs.push(255 & Ps), qs.push((65280 & Ps) >> 8), qs.push((16711680 & Ps) >> 16), qs.push(Ps >> 24 & 255)
              }
              Ms.setVerticesData(bs.g.MatricesIndicesExtraKind, qs, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable)
            } ss.matricesWeights && (Ds._CleanMatricesWeights(ss, Ms), Ms.setVerticesData(bs.g.MatricesWeightsKind, ss.matricesWeights, ss.matricesWeights._updatable)), ss.matricesWeightsExtra && Ms.setVerticesData(bs.g.MatricesWeightsExtraKind, ss.matricesWeightsExtra, ss.matricesWeights._updatable), Ms.setIndices(ss.indices, null)
        }
        if (ss.iH) {
          Ms.iH = [];
          for (let qs = 0; qs < ss.iH.length; qs++) {
            const Ps = ss.iH[qs];
            gs.c.AddToMesh(Ps.materialIndex, Ps.verticesStart, Ps.verticesCount, Ps.indexStart, Ps.indexCount, Ms)
          }
        }
        Ms._shouldGenerateFlatShading && (Ms.convertToFlatShadedMesh(), Ms._shouldGenerateFlatShading = !1), Ms.computeWorldMatrix(!0), qs.onMeshImportedObservable.notifyObservers(Ms)
      }
      static _CleanMatricesWeights(ss, Ms) {
        const qs = .001;
        if (!vs.d.CleanBoneMatrixWeights) return;
        let Ps;
        if (!(ss.skeletonId > -1)) return;
        {
          const qs = Ms.kN().getLastSkeletonById(ss.skeletonId);
          if (!qs) return;
          Ps = qs.bones.length
        }
        const as = Ms.getVerticesData(bs.g.MatricesIndicesKind),
          Ys = Ms.getVerticesData(bs.g.MatricesIndicesExtraKind),
          gs = ss.matricesWeights,
          Fs = ss.matricesWeightsExtra,
          zs = ss.numBoneInfluencer,
          Xs = gs.length;
        for (let bs = 0; bs < Xs; bs += 4) {
          let ss = 0,
            Ms = -1;
          for (let Ps = 0; Ps < 4; Ps++) {
            const as = gs[bs + Ps];
            ss += as, as < qs && Ms < 0 && (Ms = Ps)
          }
          if (Fs)
            for (let Ps = 0; Ps < 4; Ps++) {
              const as = Fs[bs + Ps];
              ss += as, as < qs && Ms < 0 && (Ms = Ps + 4)
            }
          if ((Ms < 0 || Ms > zs - 1) && (Ms = zs - 1), ss > qs) {
            const Ms = 1 / ss;
            for (let ss = 0; ss < 4; ss++) gs[bs + ss] *= Ms;
            if (Fs)
              for (let ss = 0; ss < 4; ss++) Fs[bs + ss] *= Ms
          } else Ms >= 4 ? (Fs[bs + Ms - 4] = 1 - ss, Ys[bs + Ms - 4] = Ps) : (gs[bs + Ms] = 1 - ss, as[bs + Ms] = Ps)
        }
        Ms.setVerticesData(bs.g.MatricesIndicesKind, as), ss.matricesWeightsExtra && Ms.setVerticesData(bs.g.MatricesIndicesExtraKind, Ys)
      }
      static Parse(ss, Ms, qs) {
        const as = new Ds(ss.id, Ms, void 0, ss.updatable);
        return as._loadedUniqueId = ss.uniqueId, ds.d && ds.d.AddTagsTo(as, ss.tags), ss.delayLoadingFile ? (as.delayLoadState = 4, as.delayLoadingFile = qs + ss.delayLoadingFile, as._boundingInfo = new Fs.d(Ps.l.FromArray(ss.boundingBoxMinimum), Ps.l.FromArray(ss.boundingBoxMaximum)), as._delayInfo = [], ss.hasUVs && as._delayInfo.push(bs.g.UVKind), ss.hasUVs2 && as._delayInfo.push(bs.g.UV2Kind), ss.hasUVs3 && as._delayInfo.push(bs.g.UV3Kind), ss.hasUVs4 && as._delayInfo.push(bs.g.UV4Kind), ss.hasUVs5 && as._delayInfo.push(bs.g.UV5Kind), ss.hasUVs6 && as._delayInfo.push(bs.g.UV6Kind), ss.hasColors && as._delayInfo.push(bs.g.ColorKind), ss.hasMatricesIndices && as._delayInfo.push(bs.g.MatricesIndicesKind), ss.hasMatricesWeights && as._delayInfo.push(bs.g.MatricesWeightsKind), as._delayLoadingFunction = Ys.e.ImportVertexData) : Ys.e.ImportVertexData(ss, as), Ms.pushGeometry(as, !0), as
      }
    }
  },
  44e3: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Xs,
      e: () => Bs
    });
    var Ps = qs(40067),
      as = qs(41789),
      Ys = qs(43972),
      bs = qs(43943),
      gs = qs(41785),
      vs = qs(43974),
      Fs = qs(43680),
      zs = qs(40115);
    class Xs extends Ys.d {
      constructor(ss, Ms) {
        super(ss, Ms.kN()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Ms.Vqs(this), this._sourceMesh = Ms, this._unIndexed = Ms._unIndexed, this.position.uL(Ms.position), this.rotation.uL(Ms.rotation), this.oX.uL(Ms.oX), Ms.rotationQuaternion && (this.rotationQuaternion = Ms.rotationQuaternion.clone()), this.animations = Ms.animations.slice();
        for (const qs of Ms.getAnimationRanges()) null != qs && this.createAnimationRange(qs.name, qs.from, qs.to);
        if (this.infiniteDistance = Ms.infiniteDistance, this.setPivotMatrix(Ms.getPivotMatrix()), Ms.skeleton || Ms.morphTargetManager || !Ms.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const ss = Ms.mw();
          this.buildBoundingInfo(ss.minimum, ss.maximum)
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
      set receiveShadows(ss) {
        this._sourceMesh?.receiveShadows !== ss && as.e.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(ss) {
        this._sourceMesh?.material !== ss && as.e.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(ss) {
        this._sourceMesh?.visibility !== ss && as.e.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(ss) {
        this._sourceMesh?.skeleton !== ss && as.e.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(ss) {
        this._sourceMesh && ss !== this._sourceMesh.renderingGroupId && as.e.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(ss) {
        this._sourceMesh && ss !== this._sourceMesh.meshBlendingTag && as.e.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get Szs() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(ss) {
        return this._sourceMesh.createInstance(ss)
      }
      isReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(ss, !0)
      }
      getVerticesData(ss, Ms, qs) {
        return this._sourceMesh.getVerticesData(ss, Ms, qs)
      }
      copyVerticesData(ss, Ms) {
        this._sourceMesh.copyVerticesData(ss, Ms)
      }
      getVertexBuffer(ss, Ms) {
        return this._sourceMesh.getVertexBuffer(ss, Ms)
      }
      setVerticesData(ss, Ms, qs, Ps) {
        return this.Szs && this.Szs.setVerticesData(ss, Ms, qs, Ps), this.Szs
      }
      updateVerticesData(ss, Ms, qs, Ps) {
        return this.Szs && this.Szs.updateVerticesData(ss, Ms, qs, Ps), this.Szs
      }
      setIndices(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.Szs && this.Szs.setIndices(ss, Ms), this.Szs
      }
      isVerticesDataPresent(ss) {
        return this._sourceMesh.isVerticesDataPresent(ss)
      }
      Mgs() {
        return this._sourceMesh.Mgs()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let ss, Ms = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.mw().isLocked) return this;
        ss = "object" === typeof Ms ? Ms : {
          applySkeleton: Ms,
          applyMorph: qs
        };
        const Ps = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(ss, null, Fs.g.PositionKind), Ps), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(ss, Ms) {
        if (super._activate(ss, Ms), this._sourceMesh.iH || as.e.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, ss), Ms) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== vs.c.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new Ps.c);
          const ss = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, Ps.i.uB[7].uL(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.uL(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.uL(Ps.i.uB[7]), this._currentLOD._masterMesh = ss, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get yN() {
        return !0
      }
      getLOD(ss) {
        if (!ss) return this;
        const Ms = this.Szs.getLODLevels();
        if (Ms && 0 !== Ms.length) {
          const Ms = this.mw();
          this._currentLOD = this.Szs.getLOD(ss, Ms.Yzs)
        } else this._currentLOD = this.Szs;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(ss) {
        return this.Szs._preActivateForIntermediateRendering(ss)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.iH)
          for (let ss = 0; ss < this._sourceMesh.iH.length; ss++) this._sourceMesh.iH[ss].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.mw().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const Ps = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(ss);
        if (gs.d.DeepCopy(this, Ps, ["name", "iH", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "Szs", "yN", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "czs", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "Tzs", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), Ms && (Ps.parent = Ms), !qs)
          for (let as = 0; as < this.kN().meshes.length; as++) {
            const ss = this.kN().meshes[as];
            ss.parent === this && ss.clone(ss.name, Ps)
          }
        return Ps.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(Ps), Ps
      }
      dispose(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.rqs(this), super.dispose(ss, Ms)
      }
      _serializeAsParent(ss) {
        super._serializeAsParent(ss), ss.parentId = this._sourceMesh.uniqueId, ss.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const Ps = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0, Ms && Ms.newSourcedMesh);
        Ps && qs && qs(this, Ps);
        for (const as of this.getChildTransformNodes(!0)) as.instantiateHierarchy(Ps, Ms, qs);
        return Ps
      }
    }
    let ds = !1;

    function os(ss, Ms, qs, Ps, as) {
      for (let Ys = 0; Ys < Ms.length; Ys++) {
        const bs = ss[Ms[Ys]] ?? 0,
          gs = as + qs[Ys];
        bs.toArray ? bs.toArray(Ps, gs) : bs.copyToArray ? bs.copyToArray(Ps, gs) : Ps[gs] = bs
      }
    }

    function Bs() {
      ds || (ds = !0, bs.b._instancedMeshFactory = (ss, Ms) => {
        const qs = new Xs(ss, Ms);
        if (Ms.Gw) {
          qs.Gw = {};
          for (const ss in Ms.Gw) qs.Gw[ss] = Ms.Gw[ss]
        }
        return qs
      }, bs.b.prototype.Jw = function(ss, Ms) {
        if (!this.Gw) {
          this.Gw = {};
          for (const ss of this.instances) ss.Gw = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.hB().getCaps().vertexArrayObject ? {} : void 0
        }), this.Gw[ss] = null, this._userInstancedBuffersStorage.strides[ss] = Ms;
        const qs = this._userInstancedBuffersStorage;
        qs.interleavedKinds = [], qs.interleavedOffsets = [], qs.interleavedRowStride = 0;
        for (const Ps in qs.strides) qs.interleavedKinds.push(Ps), qs.interleavedOffsets.push(qs.interleavedRowStride), qs.interleavedRowStride += qs.strides[Ps];
        qs.interleavedData = new Float32Array(32 * qs.interleavedRowStride);
        for (const Ps in qs.interleavedBuffers) qs.interleavedBuffers[Ps].buffer.dispose();
        qs.interleavedBuffers = {}, qs.vertexBuffers[ss] = null;
        for (const Ps of this.instances) Ps.Gw[ss] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, bs.b.prototype._processInstancedBuffers = function(ss, Ms) {
        const qs = this._userInstancedBuffersStorage,
          Ps = qs.interleavedRowStride;
        if (!Ps) return;
        const as = ss ? ss.length : 0,
          Ys = (as + 1) * Ps;
        let bs = qs.interleavedData;
        if (bs.length < Ys) {
          let ss = bs.length;
          for (; ss < Ys;) ss *= 2;
          bs = qs.interleavedData = new Float32Array(ss)
        }
        const gs = qs.interleavedKinds,
          vs = qs.interleavedOffsets;
        let zs = 0;
        Ms && (os(this.Gw, gs, vs, bs, zs), zs += Ps);
        for (let Fs = 0; Fs < as; Fs++) os(ss[Fs].Gw, gs, vs, bs, zs), zs += Ps;
        let Xs = "shared",
          ds = qs.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (Xs = this._instanceDataStorage.engine.currentRenderPassId, qs.renderPasses || (qs.renderPasses = {}), qs.renderPasses[Xs] || (qs.renderPasses[Xs] = {}), ds = qs.renderPasses[Xs]);
        const Bs = qs.interleavedBuffers[Xs];
        let Os = !Bs || Bs.data !== bs;
        for (let Fs = 0; !Os && Fs < gs.length; Fs++) Os = !ds[gs[Fs]];
        if (!Os) return void Bs.buffer.updateDirectly(bs, 0);
        Bs?.buffer.dispose();
        const is = new Fs.d(this.hB(), bs, !0, Ps, !1, !0);
        for (let Fs = 0; Fs < gs.length; Fs++) {
          const ss = gs[Fs],
            Ms = is.createVertexBuffer(ss, vs[Fs], qs.strides[ss]);
          Ms.hashCode += Ms.byteOffset * 2 ** 24, ds[ss] = Ms
        }
        qs.interleavedBuffers[Xs] = {
          buffer: is,
          data: bs
        }, this._invalidateInstanceVertexArrayObject()
      }, bs.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const ss in this._userInstancedBuffersStorage.vertexArrayObjects) this.hB().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[ss]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, bs.b.prototype._disposeInstanceSpecificData = function() {
        for (const Ms in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[Ms].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const Ms in this.Gw) this._userInstancedBuffersStorage.vertexBuffers[Ms] && this._userInstancedBuffersStorage.vertexBuffers[Ms].dispose();
        const ss = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (ss) {
          for (const Ms in ss) ss[Ms].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.Gw = {}
      }, (0, zs.e)("BABYLON.InstancedMesh", Xs))
    }
  },
  43943: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ms,
      e: () => MM,
      i: () => es
    });
    var Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds = qs(40093),
      ts = qs(43637),
      Gs = qs(43580),
      Zs = qs(41785),
      Us = qs(43561),
      Qs = qs(43950),
      Ws = qs(43751),
      Es = qs(40067),
      cs = qs(40196),
      Ss = qs(43753),
      ps = qs(43680),
      Hs = qs(43956),
      Ks = qs(43961),
      ns = qs(43972),
      Is = qs(43834),
      ks = qs(43825),
      xs = qs(43921),
      Ls = qs(43979),
      Ts = qs(43963),
      ls = qs(43552),
      As = qs(41789),
      fs = qs(40115),
      Rs = qs(43408),
      ys = qs(43711);
    class Cs {
      constructor(ss, Ms) {
        this.distanceOrScreenCoverage = ss, this.mesh = Ms
      }
    }
    class es {}
    class hs {
      constructor() {
        this.batchCache = new us(this), this.batchCacheReplacementModeInFrozenMode = new us(this), this.instancesBufferSize = 2048
      }
    }
    class Ns {
      constructor() {
        this.renderPasses = {}
      }
    }
    class us {
      constructor(ss) {
        this.parent = ss, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class Vs {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class ws {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const rs = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class ms extends ns.d {
      static _GetDefaultSideOrientation(ss) {
        return ss || ms.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(ss) {
        this._internalMeshDataInfo._useLODScreenCoverage = ss, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(ss) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ss && (ss && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(ps.g.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(ps.g.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = ss, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new Ds.d), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new Ds.d), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new Ds.d), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new Ds.d), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new Ds.d), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(ss) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(ss)
      }
      get czs() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(ss) {
        this._internalMeshDataInfo._forcedInstanceCount = ss
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(ss) {
        this._internalMeshDataInfo._sideOrientation = ss, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === ss || !this._scene.useRightHandedSystem && 0 === ss
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(ss) {
        this.sideOrientation = ss, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(ss) {
        this._internalMeshDataInfo._overrideRenderingFillMode = ss
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(ss) {
        ss && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (ss.sideOrientation = null), this._setMaterial(ss)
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
      set isUnIndexed(ss) {
        this._unIndexed !== ss && (this._unIndexed = ss, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const ss = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return ss ? ss.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const ss = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return ss ? ss.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(ss) {
        this._instanceDataStorage.manualUpdate = ss
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(ss) {
        this._instanceDataStorage.previousManualUpdate = ss
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(ss) {
        this._instanceDataStorage.forceMatrixUpdates = ss
      }
      _copySource(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const as = this.kN();
        if (ss._geometry && ss._geometry.applyToMesh(this), Zs.d.DeepCopy(ss, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "czs", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "yN", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "Tzs", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = ss, as.useClonedMeshMap && (ss._internalMeshDataInfo.meshMap || (ss._internalMeshDataInfo.meshMap = {}), ss._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = ss._originalBuilderSideOrientation, this._creationDataStorage = ss._creationDataStorage, ss._ranges) {
          const Ms = ss._ranges;
          for (const ss in Ms) Object.prototype.hasOwnProperty.call(Ms, ss) && Ms[ss] && this.createAnimationRange(ss, Ms[ss].from, Ms[ss].to)
        }
        if (ss.metadata && ss.metadata.clone ? this.metadata = ss.metadata.clone() : this.metadata = ss.metadata, this._internalMetadata = ss._internalMetadata, this.meshBlendingTag = ss.meshBlendingTag, Us.d && Us.d.HasTags(ss) && Us.d.AddTagsTo(this, Us.d.GetTags(ss, !0)), this.WU(ss.isEnabled(!1)), this.parent = ss.parent, this.setPivotMatrix(ss.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + ss.id, this.material = ss.material, !Ms) {
          const as = ss.getDescendants(!0);
          for (let ss = 0; ss < as.length; ss++) {
            const Ys = as[ss];
            Ys._isMesh ? (rs.parent = this, rs.doNotCloneChildren = Ms, rs.clonePhysicsImpostor = qs, rs.cloneThinInstances = Ps, Ys.clone(this.name + "." + Ys.name, rs)) : Ys.clone && Ys.clone(this.name + "." + Ys.name, this)
          }
        }
        if (ss.morphTargetManager && (this.morphTargetManager = ss.morphTargetManager), (0, Rs.e)(as.getPhysicsEngine)) {
          const Ms = as.getPhysicsEngine();
          if (qs && Ms)
            if (1 === Ms.getPluginVersion()) {
              const qs = Ms.getImpostorForPhysicsObject(ss);
              qs && (this.physicsImpostor = qs.clone(this))
            } else 2 === Ms.getPluginVersion() && ss.physicsBody && ss.physicsBody.clone(this)
        }
        for (let Ys = 0; Ys < as.DH.length; Ys++) {
          const Ms = as.DH[Ys];
          Ms.emitter === ss && Ms.clone(Ms.name, this)
        }
        if (this.skeleton = ss.skeleton, Ps && (ss._thinInstanceDataStorage.matrixData ? (this.bPs("matrix", new Float32Array(ss._thinInstanceDataStorage.matrixData), 16, !ss._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = ss._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = ss._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = ss._thinInstanceDataStorage.matrixBufferSize, ss._userThinInstanceBuffersStorage)) {
          const Ms = ss._userThinInstanceBuffersStorage;
          for (const ss in Ms.data) this.bPs(ss, new Float32Array(Ms.data[ss]), Ms.strides[ss], !Ms.vertexBuffers?.[ss]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[ss] = Ms.sizes[ss]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(ss) {
        let Ms, qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ys = arguments.length > 4 ? arguments[4] : void 0,
          bs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(ss, qs), this._internalMeshDataInfo = new ws, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Vs, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = ms.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, qs = this.kN(), this._instanceDataStorage = new Ns, this._instanceDataStorage.engine = qs.hB(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new hs), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (ss, Ms, qs) => {
          ss && qs && (this._uniformBuffer ? this.transferToEffect(Ms) : qs.bindOnlyWorldMatrix(Ms))
        };
        let gs = !1;
        if (Ps && void 0 === Ps._addToSceneRootNodes) {
          const ss = Ps;
          Ms = ss.parent ?? null, as = ss.source ?? null, Ys = ss.doNotCloneChildren ?? !1, bs = ss.clonePhysicsImpostor ?? !0, gs = ss.cloneThinInstances ?? !1
        } else Ms = Ps;
        as && this._copySource(as, Ys, bs, gs), null !== Ms && (this.parent = Ms), this._instanceDataStorage.hardwareInstancedRendering = this.hB().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ss => {
          ss.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new Ds.d(this._internalMeshDataInfo._onMeshReadyObserverAdded), as && as.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const Ps = 0 === this.getTotalVertices() || Ms && Ms.doNotInstantiate && (!0 === Ms.doNotInstantiate || Ms.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        Ps.parent = ss || this.parent, Ps.position = this.position.clone(), Ps.oX = this.oX.clone(), this.rotationQuaternion ? Ps.rotationQuaternion = this.rotationQuaternion.clone() : Ps.rotation = this.rotation.clone(), qs && qs(this, Ps);
        for (const as of this.getChildTransformNodes(!0)) "InstancedMesh" === as.getClassName() && "Mesh" === Ps.getClassName() && as.Szs === this ? as.instantiateHierarchy(Ps, {
          doNotInstantiate: Ms && Ms.doNotInstantiate || !1,
          newSourcedMesh: Ps
        }, qs) : as.instantiateHierarchy(Ps, Ms, qs);
        return Ps
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(ss) {
        let Ms = super.toString(ss);
        if (Ms += ", n vertices: " + this.getTotalVertices(), Ms += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let qs = 0; qs < this.animations.length; qs++) Ms += ", animation[0]: " + this.animations[qs].toString(ss);
        if (ss)
          if (this._geometry) {
            const ss = this.Mgs(),
              qs = this.getVerticesData(ps.g.PositionKind);
            qs && ss && (Ms += ", flat shading: " + (qs.length / 3 === ss.length ? "YES" : "NO"))
          } else Ms += ", flat shading: UNKNOWN";
        return Ms
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const ss of this.instances) ss._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const ss = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((Ms, qs) => Ms.distanceOrScreenCoverage < qs.distanceOrScreenCoverage ? ss : Ms.distanceOrScreenCoverage > qs.distanceOrScreenCoverage ? -ss : 0))
      }
      addLODLevel(ss, Ms) {
        if (Ms && Ms._masterMesh) return As.e.Warn("You cannot use a mesh as LOD level twice"), this;
        const qs = new Cs(ss, Ms);
        return this._internalMeshDataInfo._LODLevels.push(qs), Ms && (Ms._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(ss) {
        const Ms = this._internalMeshDataInfo;
        for (let qs = 0; qs < Ms._LODLevels.length; qs++) {
          const Ps = Ms._LODLevels[qs];
          if (Ps.distanceOrScreenCoverage === ss) return Ps.mesh
        }
        return null
      }
      removeLODLevel(ss) {
        const Ms = this._internalMeshDataInfo;
        for (let qs = 0; qs < Ms._LODLevels.length; qs++) Ms._LODLevels[qs].mesh === ss && (Ms._LODLevels.splice(qs, 1), ss && (ss._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(ss, Ms) {
        const qs = this._internalMeshDataInfo;
        if (!qs._LODLevels || 0 === qs._LODLevels.length) return this;
        const Ps = Ms || this.mw().Yzs,
          as = ss.mode === Ws.b.ORTHOGRAPHIC_CAMERA ? ss.minZ : Ps.centerWorld.subtract(ss.globalPosition).length();
        let Ys = as,
          bs = 1;
        if (qs._useLODScreenCoverage) {
          const Ms = ss.screenArea;
          let qs = Ps.radiusWorld * ss.minZ / as;
          qs = qs * qs * Math.PI, Ys = qs / Ms, bs = -1
        }
        if (bs * qs._LODLevels[qs._LODLevels.length - 1].distanceOrScreenCoverage > bs * Ys) return this.onLODLevelSelection && this.onLODLevelSelection(Ys, this, this), this;
        for (let gs = 0; gs < qs._LODLevels.length; gs++) {
          const ss = qs._LODLevels[gs];
          if (bs * ss.distanceOrScreenCoverage < bs * Ys) {
            if (ss.mesh) {
              if (4 === ss.mesh.delayLoadState) return ss.mesh._checkDelayState(), this;
              if (2 === ss.mesh.delayLoadState) return this;
              ss.mesh._preActivate(), ss.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(Ys, this, ss.mesh), ss.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(Ys, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(ss, Ms, qs, Ps) {
        if (!this._geometry) return null;
        let as = Ps ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]?.getFloatData(this.instances.length + 1, qs || Ms && 1 !== this._geometry.meshes.length);
        return as || (as = this._geometry.getVerticesData(ss, Ms, qs)), as
      }
      copyVerticesData(ss, Ms) {
        this._geometry && this._geometry.copyVerticesData(ss, Ms)
      }
      getVertexBuffer(ss, Ms) {
        return this._geometry ? (Ms ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]) ?? this._geometry.getVertexBuffer(ss) : null
      }
      isVerticesDataPresent(ss, Ms) {
        return this._geometry ? !Ms && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[ss] || this._geometry.isVerticesDataPresent(ss) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss)
      }
      isVertexBufferUpdatable(ss, Ms) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss);
        if (!Ms) {
          const Ms = this._userInstancedBuffersStorage?.vertexBuffers[ss];
          if (Ms) return Ms.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(ss)
      }
      getVerticesDataKinds(ss) {
        if (!this._geometry) {
          const ss = [];
          if (this._delayInfo)
            for (const Ms of this._delayInfo) ss.push(Ms);
          return ss
        }
        const Ms = this._geometry.getVerticesDataKinds();
        if (!ss && this._userInstancedBuffersStorage)
          for (const qs in this._userInstancedBuffersStorage.vertexBuffers) - 1 === Ms.indexOf(qs) && Ms.push(qs);
        return Ms
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      Mgs(ss, Ms) {
        return this._geometry ? this._geometry.Mgs(ss, Ms) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(ss)) return !1;
        if (!this.iH || 0 === this.iH.length) return !0;
        if (!ss) return !0;
        const qs = this.hB(),
          Ps = this.kN(),
          as = Ms || qs.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const Ys = this.material || Ps.defaultMaterial;
        if (Ys)
          if (Ys._storeEffectOnSubMeshes)
            for (const gs of this.iH) {
              const ss = gs.rB();
              if (ss)
                if (ss._storeEffectOnSubMeshes) {
                  if (!ss.isReadyForSubMesh(this, gs, as)) return !1
                } else if (!ss.isReady(this, as)) return !1
            } else if (!Ys.isReady(this, as)) return !1;
        const bs = qs.currentRenderPassId;
        for (const gs of this.lightSources) {
          const ss = gs.getShadowGenerators();
          if (!ss) continue;
          const Ms = ss.values();
          for (let Ps = Ms.next(); !0 !== Ps.done; Ps = Ms.next()) {
            const ss = Ps.value;
            if (ss && (!ss.getShadowMap()?.renderList || ss.getShadowMap()?.renderList && -1 !== ss.getShadowMap()?.renderList?.indexOf(this))) {
              const Ms = ss.getShadowMap().renderPassIds ?? [qs.currentRenderPassId];
              for (let Ps = 0; Ps < Ms.length; ++Ps) {
                qs.currentRenderPassId = Ms[Ps];
                for (const Ms of this.iH)
                  if (!ss.isReady(Ms, as, Ms.rB()?.needAlphaBlendingForMesh(this) ?? !1)) return qs.currentRenderPassId = bs, !1
              }
              qs.currentRenderPassId = bs
            }
          }
        }
        for (const gs of this._internalMeshDataInfo._LODLevels)
          if (gs.mesh && !gs.mesh.isReady(as)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      jB() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(ss) {
        this._instanceDataStorage.overridenInstanceCount = ss
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const ss = this._instanceDataStorage.engine.currentRenderPassId;
        let Ms = this._instanceDataStorage.renderPasses[ss];
        return Ms || (Ms = new hs, this._instanceDataStorage.renderPasses[ss] = Ms), Ms
      }
      _preActivate() {
        const ss = this._internalMeshDataInfo,
          Ms = this.kN().getRenderId();
        return ss._preActivateId === Ms || (ss._preActivateId = Ms, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(ss) {
        const Ms = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Ms.visibleInstances && (Ms.visibleInstances.intermediateDefaultRenderId = ss), this
      }
      _registerInstanceForRenderId(ss, Ms) {
        const qs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return qs.visibleInstances || (qs.visibleInstances = {
          defaultRenderId: Ms,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), qs.visibleInstances[Ms] || (void 0 === qs.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete qs.visibleInstances[qs.previousRenderId], qs.previousRenderId = Ms, qs.visibleInstances[Ms] = new Array), qs.visibleInstances[Ms].push(ss), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.wB || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let ss, Ms = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.mw().isLocked) return this;
        ss = "object" === typeof Ms ? Ms : {
          applySkeleton: Ms,
          applyMorph: qs
        };
        const Ps = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(ss, null, ps.g.PositionKind), Ps), this
      }
      _createGlobalSubMesh(ss) {
        const Ms = this.getTotalVertices();
        if (!Ms || !this.Mgs()) return null;
        if (this.iH && this.iH.length > 0) {
          const qs = this.Mgs();
          if (!qs) return null;
          const Ps = qs.length;
          let as = !1;
          if (ss) as = !0;
          else
            for (const ss of this.iH) {
              if (ss.indexStart + ss.indexCount > Ps) {
                as = !0;
                break
              }
              if (ss.verticesStart + ss.verticesCount > Ms) {
                as = !0;
                break
              }
            }
          if (!as) return this.iH[0]
        }
        return this.releaseSubMeshes(), new Is.c(0, 0, Ms, 0, this.getTotalIndices() || (this.isUnIndexed ? Ms : 0), this)
      }
      subdivide(ss) {
        if (ss < 1) return;
        const Ms = this.getTotalIndices();
        let qs = Ms / ss | 0,
          Ps = 0;
        for (; qs % 3 !== 0;) qs++;
        this.releaseSubMeshes();
        for (let as = 0; as < ss && !(Ps >= Ms); as++) Is.c.CreateFromIndices(0, Ps, Ps + qs >= Ms ? Ms - Ps : qs, this, void 0, !1), Ps += qs;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(ss, Ms, qs, Ps);
        else {
          const Ps = new Hs.e;
          Ps.set(Ms, ss);
          const as = this.kN();
          new Ks.e(Ks.e.RandomId(), as, Ps, qs, this)
        }
        return this
      }
      removeVerticesData(ss) {
        this._geometry && this._geometry.removeVerticesData(ss)
      }
      markVerticesDataAsUpdatable(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const qs = this.getVertexBuffer(ss);
        qs && qs.isUpdatable() !== Ms && this.setVerticesData(ss, this.getVerticesData(ss), Ms)
      }
      setVerticesBuffer(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = Ks.e.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ss, qs, Ms), this
      }
      updateVerticesData(ss, Ms, qs, Ps) {
        return this._geometry ? (Ps ? (this.makeGeometryUnique(), this.updateVerticesData(ss, Ms, qs, !1)) : this._geometry.updateVerticesData(ss, Ms, qs), this) : this
      }
      updateMeshPositions(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const qs = this.getVerticesData(ps.g.PositionKind);
        if (!qs) return this;
        if (ss(qs), this.updateVerticesData(ps.g.PositionKind, qs, !1, !1), Ms) {
          const ss = this.Mgs(),
            Ms = this.getVerticesData(ps.g.NormalKind);
          if (!Ms) return this;
          Hs.e.ComputeNormals(qs, ss, Ms), this.updateVerticesData(ps.g.NormalKind, Ms, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const ss = this._geometry,
          Ms = this._geometry.copy(Ks.e.RandomId());
        return ss.releaseForMesh(this, !0), Ms.applyToMesh(this), this
      }
      setIndexBuffer(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          as = this._geometry;
        as || (as = new Ks.e(Ks.e.RandomId(), this.kN(), void 0, void 0, this)), as.setIndexBuffer(ss, Ms, qs, Ps)
      }
      setIndices(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(ss, Ms, qs, Ps);
        else {
          const Ps = new Hs.e;
          Ps.indices = ss;
          const as = this.kN();
          new Ks.e(Ks.e.RandomId(), as, Ps, qs, this, Ms)
        }
        return this
      }
      updateIndices(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(ss, Ms, qs), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(ss, Ms, qs) {
        let Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const as = this.kN().hB();
        let Ys;
        if (this._unIndexed)
          if (this._getRenderingFillMode(qs) === ks.b.WireFrameFillMode) Ys = ss._getLinesIndexBuffer(this.Mgs(), as);
          else Ys = null;
        else switch (this._getRenderingFillMode(qs)) {
          case ks.b.PointFillMode:
            Ys = null;
            break;
          case ks.b.WireFrameFillMode:
            Ys = ss._getLinesIndexBuffer(this.Mgs(), as);
            break;
          default:
          case ks.b.TriangleFillMode:
            Ys = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(Ms, Ys, Ps)
      }
      _bindDirect(ss, Ms) {
        let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(ss), qs && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const ss = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const Ms in ss) this._userInstancedBuffersStorage.vertexBuffers[Ms] = ss[Ms]
          }
          this._geometry._bind(ss, Ms, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(ss, Ms);
        return this
      }
      _draw(ss, Ms, qs) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const Ps = this.kN().hB(),
          as = Ps._currentMaterialContext,
          Ys = as && as.useVertexPulling;
        return this._unIndexed && Ms !== ks.b.WireFrameFillMode || Ms == ks.b.PointFillMode ? Ps.drawArraysType(Ms, ss.verticesStart, ss.verticesCount, this.forcedInstanceCount || qs) : Ms == ks.b.WireFrameFillMode ? Ps.drawElementsType(Ms, 0, ss._linesIndexCount, this.forcedInstanceCount || qs) : Ys ? Ps.drawArraysType(Ms, ss.indexStart, ss.indexCount, this.forcedInstanceCount || qs) : Ps.drawElementsType(Ms, ss.indexStart, ss.indexCount, this.forcedInstanceCount || qs), this
      }
      registerBeforeRender(ss) {
        return this.onBeforeRenderObservable.add(ss), this
      }
      unregisterBeforeRender(ss) {
        return this.onBeforeRenderObservable.removeCallback(ss), this
      }
      registerAfterRender(ss) {
        return this.onAfterRenderObservable.add(ss), this
      }
      unregisterAfterRender(ss) {
        return this.onAfterRenderObservable.removeCallback(ss), this
      }
      _getInstancesRenderList(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (Ms) return qs.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[ss] = !1, qs.batchCacheReplacementModeInFrozenMode.renderSelf[ss] = !0, qs.batchCacheReplacementModeInFrozenMode;
          if (qs.previousBatch) return qs.previousBatch
        }
        const Ps = this.kN(),
          as = Ps._isInIntermediateRendering(),
          Ys = as ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          bs = qs.batchCache;
        if (bs.mustReturn = !1, bs.renderSelf[ss] = Ms || !Ys && this.isEnabled() && this.isVisible, bs.visibleInstances[ss] = null, qs.visibleInstances && !Ms) {
          const Ms = qs.visibleInstances,
            Ys = Ps.getRenderId(),
            gs = as ? Ms.intermediateDefaultRenderId : Ms.defaultRenderId;
          bs.visibleInstances[ss] = Ms[Ys], !bs.visibleInstances[ss] && gs && (bs.visibleInstances[ss] = Ms[gs])
        }
        return bs.hardwareInstancedRendering[ss] = !Ms && this._instanceDataStorage.hardwareInstancedRendering && null !== bs.visibleInstances[ss] && void 0 !== bs.visibleInstances[ss], qs.previousBatch = bs, bs
      }
      _updateInstancedBuffers(ss, Ms, qs, Ps, as, Ys) {
        const bs = Ms.visibleInstances[ss._id],
          gs = bs ? bs.length : 0,
          vs = Ms.parent,
          Fs = this._instanceDataStorage;
        let zs = vs.instancesBuffer,
          Xs = vs.instancesPreviousBuffer,
          ds = 0,
          os = 0;
        const Bs = Ms.renderSelf[ss._id],
          Os = this._scene.floatingOriginOffset,
          is = !zs || qs !== vs.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !vs.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || Fs.isFrozen && !is) os = (Bs ? 1 : 0) + gs;
        else {
          const Ms = this.getWorldMatrix();
          if (Bs) {
            this._scene.needsPreviousWorldMatrices && (Fs.masterMeshPreviousWorldMatrix ? (Fs.masterMeshPreviousWorldMatrix.copyToArray(vs.instancesPreviousData, ds), Fs.masterMeshPreviousWorldMatrix.uL(Ms)) : (Fs.masterMeshPreviousWorldMatrix = Ms.clone(), Fs.masterMeshPreviousWorldMatrix.copyToArray(vs.instancesPreviousData, ds))), Ms.copyToArray(vs.instancesData, ds);
            const ss = Ms.mbs();
            vs.instancesData[ds + 12] = ss[12] - Os.x, vs.instancesData[ds + 13] = ss[13] - Os.y, vs.instancesData[ds + 14] = ss[14] - Os.z, ds += 16, os++
          }
          if (bs) {
            if (ms.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ss.rB()?.needAlphaBlendingForMesh(ss.getRenderingMesh())) {
              const ss = this._scene.activeCamera.globalPosition;
              for (let Ms = 0; Ms < bs.length; Ms++) {
                const qs = bs[Ms];
                qs._distanceToCamera = Es.l.Distance(qs.mw().Yzs.centerWorld, ss)
              }
              bs.sort(((ss, Ms) => ss._distanceToCamera > Ms._distanceToCamera ? -1 : ss._distanceToCamera < Ms._distanceToCamera ? 1 : 0))
            }
            for (let ss = 0; ss < bs.length; ss++) {
              const Ms = bs[ss],
                qs = Ms.getWorldMatrix();
              qs.copyToArray(vs.instancesData, ds), this._scene.needsPreviousWorldMatrices && (Ms._previousWorldMatrix ? (Ms._previousWorldMatrix.copyToArray(vs.instancesPreviousData, ds), Ms._previousWorldMatrix.uL(qs)) : (Ms._previousWorldMatrix = qs.clone(), Ms._previousWorldMatrix.copyToArray(vs.instancesPreviousData, ds)));
              const Ps = qs.mbs();
              vs.instancesData[ds + 12] = Ps[12] - Os.x, vs.instancesData[ds + 13] = Ps[13] - Os.y, vs.instancesData[ds + 14] = Ps[14] - Os.z, ds += 16, os++
            }
          }
        }
        if (is) {
          let ss;
          if (zs && zs.dispose(), Xs && Xs.dispose(), zs = new ps.d(Ps, vs.instancesData, !0, 16, !1, !0), vs.instancesBuffer = zs, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.hB().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) ss = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const Ms = this._instanceDataStorage.engine.currentRenderPassId;
            ss = this._userInstancedBuffersStorage.renderPasses[Ms], ss || (this._userInstancedBuffersStorage.renderPasses[Ms] = ss = {})
          }
          ss.world0 = zs.createVertexBuffer("world0", 0, 4), ss.world1 = zs.createVertexBuffer("world1", 4, 4), ss.world2 = zs.createVertexBuffer("world2", 8, 4), ss.world3 = zs.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Xs = new ps.d(Ps, vs.instancesPreviousData, !0, 16, !1, !0), vs.instancesPreviousBuffer = Xs, ss.previousWorld0 = Xs.createVertexBuffer("previousWorld0", 0, 4), ss.previousWorld1 = Xs.createVertexBuffer("previousWorld1", 4, 4), ss.previousWorld2 = Xs.createVertexBuffer("previousWorld2", 8, 4), ss.previousWorld3 = Xs.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (zs.updateDirectly(vs.instancesData, 0, os), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || Xs.updateDirectly(vs.instancesPreviousData, 0, os));
        this._processInstancedBuffers(bs, Bs), Ys && void 0 !== as && (this.kN()._activeIndices.addCount(ss.indexCount * os, !1), Ps._currentDrawContext && (Ps._currentDrawContext.useInstancing = !0), this._bind(ss, Ys, as), this._draw(ss, as, os)), !this._scene.needsPreviousWorldMatrices || is || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || Xs.updateDirectly(vs.instancesData, 0, os)
      }
      _renderWithInstances(ss, Ms, qs, Ps, as) {
        const Ys = qs.visibleInstances[ss._id],
          bs = Ys ? Ys.length : 0,
          gs = qs.parent,
          vs = gs.instancesBufferSize,
          Fs = 16 * (bs + 1) * 4;
        for (; gs.instancesBufferSize < Fs;) gs.instancesBufferSize *= 2;
        return gs.instancesData && vs == gs.instancesBufferSize || (gs.instancesData = new Float32Array(gs.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !gs.instancesPreviousData || vs != gs.instancesBufferSize) && (gs.instancesPreviousData = new Float32Array(gs.instancesBufferSize / 4)), this._updateInstancedBuffers(ss, qs, vs, as, Ms, Ps), as.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(ss, Ms, qs, Ps) {
        const as = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.kN()._activeIndices.addCount(ss.indexCount * as, !1), Ps._currentDrawContext && (Ps._currentDrawContext.useInstancing = !0), this._bind(ss, qs, Ms), this._draw(ss, Ms, as), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, as) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), Ps.unbindInstanceAttributes()
      }
      _processInstancedBuffers(ss, Ms) {}
      _processRendering(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        const vs = this.kN(),
          Fs = vs.hB();
        if (Ps = this._getRenderingFillMode(Ps), Ys && Ms.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(Ms, Ps, qs, Fs), this;
        if (Ys) this._renderWithInstances(Ms, Ps, as, qs, Fs);
        else {
          Fs._currentDrawContext && (Fs._currentDrawContext.useInstancing = !1);
          let qs = 0;
          as.renderSelf[Ms._id] && (bs && bs(!1, ss.getWorldMatrix(), gs), qs++, this._draw(Ms, Ps, this._instanceDataStorage.overridenInstanceCount));
          const Ys = as.visibleInstances[Ms._id];
          if (Ys) {
            const ss = Ys.length;
            qs += ss;
            for (let qs = 0; qs < ss; qs++) {
              const ss = Ys[qs].getWorldMatrix();
              bs && bs(!0, ss, gs), this._draw(Ms, Ps)
            }
          }
          vs._activeIndices.addCount(Ms.indexCount * qs, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss?.instancesBuffer && (Ms && ss.instancesBuffer.dispose(), ss.instancesBuffer = null), ss?.instancesPreviousBuffer && (Ms && ss.instancesPreviousBuffer.dispose(), ss.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Ms in this._instanceDataStorage.renderPasses) {
          const qs = this._instanceDataStorage.renderPasses[Ms];
          this._disposeInstanceDataStorageRenderPass(qs, ss)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, ss), this._userInstancedBuffersStorage) {
          for (const Ms in this._userInstancedBuffersStorage.vertexBuffers) {
            const qs = this._userInstancedBuffersStorage.vertexBuffers[Ms];
            qs && (ss && qs.dispose(), this._userInstancedBuffersStorage.vertexBuffers[Ms] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(ss)
      }
      _releaseRenderPassId(ss) {
        const Ms = this._instanceDataStorage.renderPasses[ss];
        if (Ms && (this._disposeInstanceDataStorageRenderPass(Ms, !0), delete this._instanceDataStorage.renderPasses[ss]), this._userInstancedBuffersStorage?.renderPasses) {
          const Ms = this._userInstancedBuffersStorage.renderPasses[ss];
          if (Ms)
            for (const ss in Ms) Ms[ss]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[ss]
        }
        const qs = this._userInstancedBuffersStorage?.interleavedBuffers;
        qs?.[ss] && (qs[ss].buffer.dispose(), delete qs[ss])
      }
      _freeze() {
        if (this.iH) {
          for (let ss = 0; ss < this.iH.length; ss++) this._getInstancesRenderList(ss);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const ss in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[ss].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(ss, Ms, qs, Ps) {
        let as = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Ys = this._scene.hB(),
          bs = Ys.currentRenderPassId;
        if (void 0 !== ss && (Ys.currentRenderPassId = ss), Ps)(!as || as && Ps.isInFrustum(this._scene._frustumPlanes)) && this.render(Ps, !!Ms, qs);
        else
          for (let gs = 0; gs < this.iH.length; gs++) {
            const ss = this.iH[gs];
            (!as || as && ss.isInFrustum(this._scene._frustumPlanes)) && this.render(ss, !!Ms, qs)
          }
        return void 0 !== ss && (Ys.currentRenderPassId = bs), this
      }
      directRender() {
        if (!this.iH) return this;
        for (const ss of this.iH) this.render(ss, !1);
        return this
      }
      render(ss, Ms, qs) {
        const Ps = this.kN(),
          as = Ps.hB();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const Ys = Ps.activeCameras?.length ?? 0,
          bs = Ys > 1 && Ps.activeCamera === Ps.activeCameras[0] || Ys <= 1,
          gs = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== as.currentRenderPassId;
        if (bs && this._checkOcclusionQuery(gs) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const vs = this._getInstancesRenderList(ss._id, !!qs);
        if (vs.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let Fs = 0,
          zs = null;
        this.ignoreCameraMaxZ && Ps.activeCamera && !Ps._isInIntermediateRendering() && (Fs = Ps.activeCamera.maxZ, zs = Ps.activeCamera, Ps.activeCamera.maxZ = 0, Ps.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const Xs = ss.getRenderingMesh(),
          ds = vs.hardwareInstancedRendering[ss._id] || Xs.hasThinInstances || !!this._userInstancedBuffersStorage && !ss.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          os = this._instanceDataStorage,
          Bs = ss.rB();
        if (!Bs) return zs && (zs.maxZ = Fs, Ps.updateTransformMatrix(!0)), this;
        if (os.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === Bs) {
          if (Bs._storeEffectOnSubMeshes && !ss._drawWrapper?._wasPreviouslyReady || !Bs._storeEffectOnSubMeshes && !Bs._getDrawWrapper()._wasPreviouslyReady) return zs && (zs.maxZ = Fs, Ps.updateTransformMatrix(!0)), this
        } else {
          if (Bs._storeEffectOnSubMeshes) {
            if (!Bs.isReadyForSubMesh(this, ss, ds)) return zs && (zs.maxZ = Fs, Ps.updateTransformMatrix(!0)), this
          } else if (!Bs.isReady(this, ds)) return zs && (zs.maxZ = Fs, Ps.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = Bs
        }
        if (Ms) {
          const ss = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === ss.alphaModes.length) as.setAlphaMode(ss.alphaMode);
          else
            for (let Ms = 0; Ms < ss.alphaModes.length; Ms++) {
              const qs = ss.alphaModes[Ms];
              as.setAlphaMode(void 0 !== qs ? qs : 2, !1, Ms)
            }
        }
        let Os;
        Os = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? ss._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const is = Os?.effect ?? null;
        for (let Ws = 0, Es = Ps._beforeRenderingMeshStage; Ws < Es.length; Ws++) {
          Es[Ws].action(this, ss, vs, is)
        }
        if (!Os || !is) return zs && (zs.maxZ = Fs, Ps.updateTransformMatrix(!0)), this;
        const Ds = qs || this;
        let ts;
        if (!os.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const ss = Ds._getWorldMatrixDeterminant();
          ts = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ss < 0 && (ts = ts === ks.b.ClockWiseSideOrientation ? ks.b.CounterClockWiseSideOrientation : ks.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = ts
        }
        const Gs = this._internalMeshDataInfo._effectiveMaterial._preBind(Os, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && as.setDepthWrite(!0);
        const Zs = this._internalMeshDataInfo._effectiveMaterial,
          Us = Zs.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), ds || this._bind(ss, is, Us, !1);
        const Qs = Ds.getWorldMatrix();
        Zs._storeEffectOnSubMeshes ? Zs.bindForSubMesh(Qs, this, ss) : Zs.bind(Qs, this);
        try {
          xs.d._BindAttachmentsForEffect(as, is) && (!Zs.backFaceCulling && Zs.separateCullingPass && (as.setState(!0, Zs.zOffset, !1, !Gs, Zs.cullBackFaces, Zs.stencil, Zs.zOffsetUnits), this._processRendering(this, ss, is, Us, vs, ds, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), as.setState(!0, Zs.zOffset, !1, Gs, Zs.cullBackFaces, Zs.stencil, Zs.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(ss)), this._processRendering(this, ss, is, Us, vs, ds, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          xs.d._RestoreAttachments(as)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let Ws = 0, Es = Ps._afterRenderingMeshStage; Ws < Es.length; Ws++) {
          Es[Ws].action(this, ss, vs, is)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), zs && (zs.maxZ = Fs, Ps.updateTransformMatrix(!0)), 2 !== Ps.performancePriority || os.isFrozen || this._freeze(), this
      }
      _renderRunFollower(ss, Ms) {
        const qs = this._scene,
          Ps = qs._engine;
        if (Ps.isWebGPU || ss._mesh !== this || 0 !== this.instances.length || this.render !== ms.prototype.render) return !1;
        const as = ss.rB();
        if (!as || as !== qs._cachedMaterial || void 0 === as._canBindRunFollower) return !1;
        const Ys = ss._drawWrapper,
          bs = Ys?.effect;
        if (!bs || bs !== qs._cachedEffect || this.visibility !== qs._cachedVisibility || Ys._forceRebindOnNextCall) return !1;
        const gs = this.hasThinInstances;
        if (!gs && this._userInstancedBuffersStorage) return !1;
        if (!Ys._wasPreviouslyReady || Ys._wasPreviouslyUsingInstances !== gs) return !1;
        const vs = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || qs._isInIntermediateRendering() || 0 !== qs._beforeRenderingMeshStage.length || 0 !== qs._afterRenderingMeshStage.length || vs._onBeforeRenderObservable?.hasObservers() || vs._onBeforeBindObservable?.hasObservers() || vs._onAfterRenderObservable?.hasObservers()) return !1;
        const Fs = this.occlusionType;
        if (void 0 !== Fs && Fs !== ns.d.OCCLUSION_TYPE_NONE || !as._canBindRunFollower(qs, Ps, this, ss, bs)) return !1;
        const zs = this._internalAbstractMeshDataInfo,
          Xs = zs._isActiveIntermediate;
        Xs ? zs._isActiveIntermediate = !1 : zs._isActive = !1;
        const ds = qs.activeCameras?.length ?? 0;
        (ds > 1 && qs.activeCamera === qs.activeCameras[0] || ds <= 1) && this._checkOcclusionQuery(!1);
        const os = this._getInstancesRenderList(ss._id);
        if (os.mustReturn) return !0;
        if (!gs && !os.renderSelf[ss._id]) return Xs ? zs._isActiveIntermediate = !0 : zs._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (vs._effectiveMaterial = as, Ms)
          if (1 === as.alphaModes.length) Ps.setAlphaMode(as.alphaMode);
          else
            for (let Os = 0; Os < as.alphaModes.length; Os++) {
              const ss = as.alphaModes[Os];
              Ps.setAlphaMode(void 0 !== ss ? ss : 2, !1, Os)
            }
        if (as.backFaceCulling || null !== as.sideOrientation || as._twoSidedLighting) {
          const ss = this._getWorldMatrixDeterminant();
          let Ms = as._getEffectiveOrientation(this);
          ss < 0 && (Ms = Ms === ks.b.ClockWiseSideOrientation ? ks.b.CounterClockWiseSideOrientation : ks.b.ClockWiseSideOrientation), vs._effectiveSideOrientation = Ms
        }
        as._preBind(Ys, vs._effectiveSideOrientation), as.forceDepthWrite && Ps.setDepthWrite(!0);
        const Bs = as.fillMode;
        return gs || this._bind(ss, bs, Bs, !1), as._bindRunFollower(this.getWorldMatrix(), this, ss, bs), this._processRendering(this, ss, bs, Bs, os, gs, this._onBeforeDraw, as), as.unbind(), 2 === qs.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(ps.g.MatricesWeightsKind) && (this.isVerticesDataPresent(ps.g.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const ss = this.getVerticesData(ps.g.MatricesWeightsKind),
          Ms = ss.length;
        for (let qs = 0; qs < Ms; qs += 4) {
          const Ms = ss[qs] + ss[qs + 1] + ss[qs + 2] + ss[qs + 3];
          if (0 === Ms) ss[qs] = 1;
          else {
            const Ps = 1 / Ms;
            ss[qs] *= Ps, ss[qs + 1] *= Ps, ss[qs + 2] *= Ps, ss[qs + 3] *= Ps
          }
        }
        this.setVerticesData(ps.g.MatricesWeightsKind, ss)
      }
      _normalizeSkinWeightsAndExtra() {
        const ss = this.getVerticesData(ps.g.MatricesWeightsExtraKind),
          Ms = this.getVerticesData(ps.g.MatricesWeightsKind),
          qs = Ms.length;
        for (let Ps = 0; Ps < qs; Ps += 4) {
          let qs = Ms[Ps] + Ms[Ps + 1] + Ms[Ps + 2] + Ms[Ps + 3];
          if (qs += ss[Ps] + ss[Ps + 1] + ss[Ps + 2] + ss[Ps + 3], 0 === qs) Ms[Ps] = 1;
          else {
            const as = 1 / qs;
            Ms[Ps] *= as, Ms[Ps + 1] *= as, Ms[Ps + 2] *= as, Ms[Ps + 3] *= as, ss[Ps] *= as, ss[Ps + 1] *= as, ss[Ps + 2] *= as, ss[Ps + 3] *= as
          }
        }
        this.setVerticesData(ps.g.MatricesWeightsKind, Ms), this.setVerticesData(ps.g.MatricesWeightsKind, ss)
      }
      validateSkinning() {
        const ss = this.getVerticesData(ps.g.MatricesWeightsExtraKind),
          Ms = this.getVerticesData(ps.g.MatricesWeightsKind);
        if (null === Ms || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          mz: "not skinned"
        };
        const qs = Ms.length;
        let Ps = 0,
          as = 0,
          Ys = 0,
          bs = 0;
        const gs = null === ss ? 4 : 8,
          vs = [];
        for (let os = 0; os <= gs; os++) vs[os] = 0;
        for (let os = 0; os < qs; os += 4) {
          let qs = Ms[os],
            Fs = qs,
            zs = 0 === Fs ? 0 : 1;
          for (let as = 1; as < gs; as++) {
            const Ys = as < 4 ? Ms[os + as] : ss[os + as - 4];
            Ys > qs && Ps++, 0 !== Ys && zs++, Fs += Ys, qs = Ys
          }
          if (vs[zs]++, zs > Ys && (Ys = zs), 0 === Fs) as++;
          else {
            const qs = 1 / Fs;
            let Ps = 0;
            for (let as = 0; as < gs; as++) Ps += as < 4 ? Math.abs(Ms[os + as] - Ms[os + as] * qs) : Math.abs(ss[os + as - 4] - ss[os + as - 4] * qs);
            Ps > .001 && bs++
          }
        }
        const Fs = this.skeleton.bones.length,
          zs = this.getVerticesData(ps.g.MatricesIndicesKind),
          Xs = this.getVerticesData(ps.g.MatricesIndicesExtraKind);
        let ds = 0;
        for (let os = 0; os < qs; os += 4)
          for (let ss = 0; ss < gs; ss++) {
            const Ms = ss < 4 ? zs[os + ss] : Xs[os + ss - 4];
            (Ms >= Fs || Ms < 0) && ds++
          }
        return {
          skinned: !0,
          valid: 0 === as && 0 === bs && 0 === ds,
          mz: "Number of Weights = " + qs / 4 + "\nMaximum influences = " + Ys + "\nMissing Weights = " + as + "\nNot Sorted = " + Ps + "\nNot Normalized = " + bs + "\nWeightCounts = [" + vs + "]\nNumber of bones = " + Fs + "\nBad Bone Indices = " + ds
        }
      }
      _checkDelayState() {
        const ss = this.kN();
        return this._geometry ? this._geometry.load(ss) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(ss)), this
      }
      _queueLoad(ss) {
        ss.addPendingData(this);
        const Ms = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const qs = await ss._loadDelayedFileAsync(this.delayLoadingFile, Ms, !0);
            qs instanceof ArrayBuffer ? this._delayLoadingFunction(qs, this) : this._delayLoadingFunction(JSON.parse(qs), this);
            for (const ss of this.instances) ss.refreshBoundingInfo(), ss._syncSubMeshes();
            this.delayLoadState = 1, ss.removePendingData(this)
          } catch (qs) {
            ss.removePendingData(this), ss.WK || As.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${qs}`)
          }
        })(), this
      }
      isInFrustum(ss) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(ss) && (this._checkDelayState(), !0))
      }
      setMaterialById(ss) {
        const Ms = this.kN().materials;
        let qs;
        for (qs = Ms.length - 1; qs > -1; qs--)
          if (Ms[qs].id === ss) return this.material = Ms[qs], this;
        const Ps = this.kN().multiMaterials;
        for (qs = Ps.length - 1; qs > -1; qs--)
          if (Ps[qs].id === ss) return this.material = Ps[qs], this;
        return this
      }
      getAnimatables() {
        const ss = [];
        return this.material && ss.push(this.material), this.skeleton && ss.push(this.skeleton), ss
      }
      bakeTransformIntoVertices(ss) {
        if (!this.isVerticesDataPresent(ps.g.PositionKind)) return this;
        const Ms = this.iH.splice(0);
        this._resetPointsArrayCache();
        let qs = this.getVerticesData(ps.g.PositionKind);
        const Ps = Es.l.Zero();
        let as;
        for (as = 0; as < qs.length; as += 3) Es.l.TransformCoordinatesFromFloatsToRef(qs[as], qs[as + 1], qs[as + 2], ss, Ps).toArray(qs, as);
        if (this.setVerticesData(ps.g.PositionKind, qs, this.getVertexBuffer(ps.g.PositionKind).isUpdatable()), this.isVerticesDataPresent(ps.g.NormalKind)) {
          for (qs = this.getVerticesData(ps.g.NormalKind), as = 0; as < qs.length; as += 3) Es.l.TransformNormalFromFloatsToRef(qs[as], qs[as + 1], qs[as + 2], ss, Ps).normalize().toArray(qs, as);
          this.setVerticesData(ps.g.NormalKind, qs, this.getVertexBuffer(ps.g.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(ps.g.TangentKind)) {
          for (qs = this.getVerticesData(ps.g.TangentKind), as = 0; as < qs.length; as += 4) Es.l.TransformNormalFromFloatsToRef(qs[as], qs[as + 1], qs[as + 2], ss, Ps).normalize().toArray(qs, as);
          this.setVerticesData(ps.g.TangentKind, qs, this.getVertexBuffer(ps.g.TangentKind).isUpdatable())
        }
        return ss.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.iH = Ms, this
      }
      bakeCurrentTransformIntoVertices() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(ss), this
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
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (Ms && void 0 === Ms._addToSceneRootNodes) {
          const qs = Ms;
          return rs.source = this, rs.doNotCloneChildren = qs.doNotCloneChildren, rs.clonePhysicsImpostor = qs.clonePhysicsImpostor, rs.cloneThinInstances = qs.cloneThinInstances, new ms(ss, this.kN(), rs)
        }
        return new ms(ss, this.kN(), Ms, this, qs, Ps)
      }
      dispose(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const qs = this._internalMeshDataInfo;
        if (qs._onBeforeDrawObservable && qs._onBeforeDrawObservable.clear(), qs._onBeforeBindObservable && qs._onBeforeBindObservable.clear(), qs._onBeforeRenderObservable && qs._onBeforeRenderObservable.clear(), qs._onAfterRenderObservable && qs._onAfterRenderObservable.clear(), qs._onBetweenPassObservable && qs._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (qs.meshMap)
            for (const ss in qs.meshMap) {
              const Ms = qs.meshMap[ss];
              Ms && (Ms._internalMeshDataInfo._source = null, qs.meshMap[ss] = void 0)
            }
          qs._source && qs._source._internalMeshDataInfo.meshMap && (qs._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const ss = this.kN().meshes;
          for (const Ms of ss) {
            const ss = Ms;
            ss._internalMeshDataInfo && ss._internalMeshDataInfo._source && ss._internalMeshDataInfo._source === this && (ss._internalMeshDataInfo._source = null)
          }
        }
        qs._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(ss, Ms)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(ss, Ms, qs, Ps, as, Ys) {
        let bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          gs = arguments.length > 7 ? arguments[7] : void 0;
        const vs = this.kN();
        return (0, Gs.p)(ss, (ss => {
          const gs = ss.width,
            vs = ss.height,
            Fs = this.hB().createCanvas(gs, vs).getContext("2d");
          Fs.drawImage(ss, 0, 0);
          const zs = Fs.getImageData(0, 0, gs, vs).data;
          this.applyDisplacementMapFromBuffer(zs, gs, vs, Ms, qs, as, Ys, bs), Ps && Ps(this)
        }), gs || (() => {}), vs.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(ss, Ms, qs, Ps, as, Ys, bs) {
        let gs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(ps.g.PositionKind) || !this.isVerticesDataPresent(ps.g.NormalKind) || !this.isVerticesDataPresent(ps.g.UVKind)) return As.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const vs = this.getVerticesData(ps.g.PositionKind, !0, !0),
          Fs = this.getVerticesData(ps.g.NormalKind),
          zs = this.getVerticesData(ps.g.UVKind);
        let Xs = Es.l.Zero();
        const ds = Es.l.Zero(),
          os = Es.k.Zero();
        Ys = Ys || Es.k.Zero(), bs = bs || new Es.k(1, 1);
        for (let Bs = 0; Bs < vs.length; Bs += 3) {
          Es.l.FromArrayToRef(vs, Bs, Xs), Es.l.FromArrayToRef(Fs, Bs, ds), Es.k.FromArrayToRef(zs, Bs / 3 * 2, os);
          const gs = 4 * ((Math.abs(os.x * bs.x + Ys.x % 1) * (Ms - 1) % Ms | 0) + (Math.abs(os.y * bs.y + Ys.y % 1) * (qs - 1) % qs | 0) * Ms),
            Os = .3 * (ss[gs] / 255) + .59 * (ss[gs + 1] / 255) + .11 * (ss[gs + 2] / 255);
          ds.normalize(), ds.scaleInPlace(Ps + (as - Ps) * Os), Xs = Xs.add(ds), Xs.toArray(vs, Bs)
        }
        return Hs.e.ComputeNormals(vs, this.Mgs(), Fs), gs ? (this.setVerticesData(ps.g.PositionKind, vs), this.setVerticesData(ps.g.NormalKind, Fs), this.setVerticesData(ps.g.UVKind, zs)) : (this.updateVerticesData(ps.g.PositionKind, vs), this.updateVerticesData(ps.g.NormalKind, Fs)), this
      }
      _getFlattenedNormals(ss, Ms) {
        const qs = new Float32Array(3 * ss.length);
        let Ps = 0;
        const as = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let Ys = 0; Ys < ss.length; Ys += 3) {
          const bs = Es.l.FromArray(Ms, 3 * ss[Ys]),
            gs = Es.l.FromArray(Ms, 3 * ss[Ys + 1]),
            vs = Es.l.FromArray(Ms, 3 * ss[Ys + 2]),
            Fs = bs.subtract(gs),
            zs = vs.subtract(gs),
            Xs = Es.l.Normalize(Es.l.Cross(Fs, zs));
          as && Xs.scaleInPlace(-1);
          for (let ss = 0; ss < 3; ss++) qs[Ps++] = Xs.x, qs[Ps++] = Xs.y, qs[Ps++] = Xs.z
        }
        return qs
      }
      _convertToUnIndexedMesh() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = this.getVerticesDataKinds().filter((ss => !this.getVertexBuffer(ss)?.getIsInstanced())),
          qs = this.Mgs(!1, !0),
          Ps = {},
          as = (ss, Ms) => {
            const Ps = new Float32Array(qs.length * Ms);
            let as = 0;
            for (let Ys = 0; Ys < qs.length; Ys++)
              for (let bs = 0; bs < Ms; bs++) Ps[as++] = ss[qs[Ys] * Ms + bs];
            return Ps
          },
          Ys = this.mw(),
          bs = this.geometry ? this.iH.slice(0) : [];
        for (const gs of Ms) Ps[gs] = this.getVerticesData(gs);
        for (const gs of Ms) {
          const Ms = this.getVertexBuffer(gs),
            Ys = Ms.getSize();
          if (ss && gs === ps.g.NormalKind) {
            const ss = this._getFlattenedNormals(qs, Ps[ps.g.PositionKind]);
            this.setVerticesData(ps.g.NormalKind, ss, Ms.isUpdatable(), Ys)
          } else this.setVerticesData(gs, as(Ps[gs], Ys), Ms.isUpdatable(), Ys)
        }
        if (this.morphTargetManager) {
          for (let Ms = 0; Ms < this.morphTargetManager.numTargets; Ms++) {
            const Ps = this.morphTargetManager.getTarget(Ms),
              Ys = Ps.getPositions();
            Ps.nzs(as(Ys, 3));
            const bs = Ps.getNormals();
            bs && Ps.setNormals(ss ? this._getFlattenedNormals(qs, Ys) : as(bs, 3));
            const gs = Ps.getTangents();
            gs && Ps.setTangents(as(gs, 3));
            const vs = Ps.getUVs();
            vs && Ps.setUVs(as(vs, 2));
            const Fs = Ps.getColors();
            Fs && Ps.setColors(as(Fs, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let gs = 0; gs < qs.length; gs++) qs[gs] = gs;
        this.setIndices(qs), this._unIndexed = !0, this.releaseSubMeshes();
        for (const gs of bs) {
          const ss = gs.mw();
          Is.c.AddToMesh(gs.materialIndex, gs.indexStart, gs.indexCount, gs.indexStart, gs.indexCount, this).setBoundingInfo(ss)
        }
        return this.setBoundingInfo(Ys), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = Hs.e.ExtractFromMesh(this);
        let qs;
        if (ss && this.isVerticesDataPresent(ps.g.NormalKind) && Ms.normals) {
          for (qs = 0; qs < Ms.normals.length; qs++) Ms.normals[qs] *= -1;
          this.setVerticesData(ps.g.NormalKind, Ms.normals, this.isVertexBufferUpdatable(ps.g.NormalKind))
        }
        if (Ms.indices) {
          let ss;
          for (qs = 0; qs < Ms.indices.length; qs += 3) ss = Ms.indices[qs + 1], Ms.indices[qs + 1] = Ms.indices[qs + 2], Ms.indices[qs + 2] = ss;
          this.setIndices(Ms.indices, null, this.isVertexBufferUpdatable(ps.g.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const Ms = Hs.e.ExtractFromMesh(this),
          qs = Ms.indices && !Array.isArray(Ms.indices) && Array.from ? Array.from(Ms.indices) : Ms.indices,
          Ps = Ms.positions && !Array.isArray(Ms.positions) && Array.from ? Array.from(Ms.positions) : Ms.positions,
          as = Ms.uvs && !Array.isArray(Ms.uvs) && Array.from ? Array.from(Ms.uvs) : Ms.uvs,
          Ys = Ms.normals && !Array.isArray(Ms.normals) && Array.from ? Array.from(Ms.normals) : Ms.normals;
        if (qs && Ps) {
          Ms.indices = qs, Ms.positions = Ps, as && (Ms.uvs = as), Ys && (Ms.normals = Ys);
          const bs = ss + 1,
            gs = [];
          for (let ss = 0; ss < bs + 1; ss++) gs[ss] = [];
          let vs, Fs;
          const zs = new Es.l(0, 0, 0),
            Xs = new Es.l(0, 0, 0),
            ds = new Es.k(0, 0),
            os = [],
            Bs = [],
            Os = [];
          let is, Ds, ts, Gs = Ps.length;
          as && (Ds = as.length), Ys && (ts = Ys.length);
          for (let ss = 0; ss < qs.length; ss += 3) {
            Bs[0] = qs[ss], Bs[1] = qs[ss + 1], Bs[2] = qs[ss + 2];
            for (let ss = 0; ss < 3; ss++)
              if (vs = Bs[ss], Fs = Bs[(ss + 1) % 3], void 0 === Os[vs] && void 0 === Os[Fs] ? (Os[vs] = [], Os[Fs] = []) : (void 0 === Os[vs] && (Os[vs] = []), void 0 === Os[Fs] && (Os[Fs] = [])), void 0 === Os[vs][Fs] && void 0 === Os[Fs][vs]) {
                Os[vs][Fs] = [], zs.x = (Ps[3 * Fs] - Ps[3 * vs]) / bs, zs.y = (Ps[3 * Fs + 1] - Ps[3 * vs + 1]) / bs, zs.z = (Ps[3 * Fs + 2] - Ps[3 * vs + 2]) / bs, Ys && (Xs.x = (Ys[3 * Fs] - Ys[3 * vs]) / bs, Xs.y = (Ys[3 * Fs + 1] - Ys[3 * vs + 1]) / bs, Xs.z = (Ys[3 * Fs + 2] - Ys[3 * vs + 2]) / bs), as && (ds.x = (as[2 * Fs] - as[2 * vs]) / bs, ds.y = (as[2 * Fs + 1] - as[2 * vs + 1]) / bs), Os[vs][Fs].push(vs);
                for (let ss = 1; ss < bs; ss++) Os[vs][Fs].push(Ps.length / 3), Ps[Gs++] = Ps[3 * vs] + ss * zs.x, Ps[Gs++] = Ps[3 * vs + 1] + ss * zs.y, Ps[Gs++] = Ps[3 * vs + 2] + ss * zs.z, Ys && (Ys[ts++] = Ys[3 * vs] + ss * Xs.x, Ys[ts++] = Ys[3 * vs + 1] + ss * Xs.y, Ys[ts++] = Ys[3 * vs + 2] + ss * Xs.z), as && (as[Ds++] = as[2 * vs] + ss * ds.x, as[Ds++] = as[2 * vs + 1] + ss * ds.y);
                Os[vs][Fs].push(Fs), Os[Fs][vs] = [], is = Os[vs][Fs].length;
                for (let ss = 0; ss < is; ss++) Os[Fs][vs][ss] = Os[vs][Fs][is - 1 - ss]
              } gs[0][0] = qs[ss], gs[1][0] = Os[qs[ss]][qs[ss + 1]][1], gs[1][1] = Os[qs[ss]][qs[ss + 2]][1];
            for (let Ms = 2; Ms < bs; Ms++) {
              gs[Ms][0] = Os[qs[ss]][qs[ss + 1]][Ms], gs[Ms][Ms] = Os[qs[ss]][qs[ss + 2]][Ms], zs.x = (Ps[3 * gs[Ms][Ms]] - Ps[3 * gs[Ms][0]]) / Ms, zs.y = (Ps[3 * gs[Ms][Ms] + 1] - Ps[3 * gs[Ms][0] + 1]) / Ms, zs.z = (Ps[3 * gs[Ms][Ms] + 2] - Ps[3 * gs[Ms][0] + 2]) / Ms, Ys && (Xs.x = (Ys[3 * gs[Ms][Ms]] - Ys[3 * gs[Ms][0]]) / Ms, Xs.y = (Ys[3 * gs[Ms][Ms] + 1] - Ys[3 * gs[Ms][0] + 1]) / Ms, Xs.z = (Ys[3 * gs[Ms][Ms] + 2] - Ys[3 * gs[Ms][0] + 2]) / Ms), as && (ds.x = (as[2 * gs[Ms][Ms]] - as[2 * gs[Ms][0]]) / Ms, ds.y = (as[2 * gs[Ms][Ms] + 1] - as[2 * gs[Ms][0] + 1]) / Ms);
              for (let ss = 1; ss < Ms; ss++) gs[Ms][ss] = Ps.length / 3, Ps[Gs++] = Ps[3 * gs[Ms][0]] + ss * zs.x, Ps[Gs++] = Ps[3 * gs[Ms][0] + 1] + ss * zs.y, Ps[Gs++] = Ps[3 * gs[Ms][0] + 2] + ss * zs.z, Ys && (Ys[ts++] = Ys[3 * gs[Ms][0]] + ss * Xs.x, Ys[ts++] = Ys[3 * gs[Ms][0] + 1] + ss * Xs.y, Ys[ts++] = Ys[3 * gs[Ms][0] + 2] + ss * Xs.z), as && (as[Ds++] = as[2 * gs[Ms][0]] + ss * ds.x, as[Ds++] = as[2 * gs[Ms][0] + 1] + ss * ds.y)
            }
            gs[bs] = Os[qs[ss + 1]][qs[ss + 2]], os.push(gs[0][0], gs[1][0], gs[1][1]);
            for (let ss = 1; ss < bs; ss++) {
              let Ms;
              for (Ms = 0; Ms < ss; Ms++) os.push(gs[ss][Ms], gs[ss + 1][Ms], gs[ss + 1][Ms + 1]), os.push(gs[ss][Ms], gs[ss + 1][Ms + 1], gs[ss][Ms + 1]);
              os.push(gs[ss][Ms], gs[ss + 1][Ms], gs[ss + 1][Ms + 1])
            }
          }
          Ms.indices = os, Ms.applyToMesh(this, this.isVertexBufferUpdatable(ps.g.PositionKind))
        } else As.e.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const ss = Hs.e.ExtractFromMesh(this),
          Ms = ss.uvs,
          qs = ss.indices,
          Ps = ss.positions,
          as = ss.colors,
          Ys = ss.matricesIndices,
          bs = ss.matricesWeights,
          gs = ss.matricesIndicesExtra,
          vs = ss.matricesWeightsExtra;
        if (void 0 === qs || void 0 === Ps || null === qs || null === Ps) As.e.Warn("VertexData contains empty entries");
        else {
          const Fs = [],
            zs = [],
            Xs = [],
            ds = [],
            os = [],
            Bs = [],
            Os = [],
            is = [];
          let Ds, ts = 0;
          const Gs = {};
          let Zs, Us;
          for (let ss = 0; ss < qs.length; ss += 3) {
            Us = [qs[ss], qs[ss + 1], qs[ss + 2]], Ds = [];
            for (let ss = 0; ss < 3; ss++) {
              Ds[ss] = "";
              for (let Ms = 0; Ms < 3; Ms++) Math.abs(Ps[3 * Us[ss] + Ms]) < 1e-8 && (Ps[3 * Us[ss] + Ms] = 0), Ds[ss] += Ps[3 * Us[ss] + Ms] + "|"
            }
            if (Ds[0] != Ds[1] && Ds[0] != Ds[2] && Ds[1] != Ds[2])
              for (let ss = 0; ss < 3; ss++) {
                if (Zs = Gs[Ds[ss]], void 0 === Zs) {
                  Gs[Ds[ss]] = ts, Zs = ts++;
                  for (let Ms = 0; Ms < 3; Ms++) Fs.push(Ps[3 * Us[ss] + Ms]);
                  if (null !== as && void 0 !== as)
                    for (let Ms = 0; Ms < 4; Ms++) ds.push(as[4 * Us[ss] + Ms]);
                  if (null !== Ms && void 0 !== Ms)
                    for (let qs = 0; qs < 2; qs++) Xs.push(Ms[2 * Us[ss] + qs]);
                  if (null !== Ys && void 0 !== Ys)
                    for (let Ms = 0; Ms < 4; Ms++) os.push(Ys[4 * Us[ss] + Ms]);
                  if (null !== bs && void 0 !== bs)
                    for (let Ms = 0; Ms < 4; Ms++) Bs.push(bs[4 * Us[ss] + Ms]);
                  if (null !== gs && void 0 !== gs)
                    for (let Ms = 0; Ms < 4; Ms++) Os.push(gs[4 * Us[ss] + Ms]);
                  if (null !== vs && void 0 !== vs)
                    for (let Ms = 0; Ms < 4; Ms++) is.push(vs[4 * Us[ss] + Ms])
                }
                zs.push(Zs)
              }
          }
          const Qs = [];
          Hs.e.ComputeNormals(Fs, zs, Qs), ss.positions = Fs, ss.indices = zs, ss.normals = Qs, null !== Ms && void 0 !== Ms && (ss.uvs = Xs), null !== as && void 0 !== as && (ss.colors = ds), null !== Ys && void 0 !== Ys && (ss.matricesIndices = os), null !== bs && void 0 !== bs && (ss.matricesWeights = Bs), null !== gs && void 0 !== gs && (ss.matricesIndicesExtra = Os), null !== bs && void 0 !== bs && (ss.matricesWeightsExtra = is), ss.applyToMesh(this, this.isVertexBufferUpdatable(ps.g.PositionKind))
        }
      }
      static _instancedMeshFactory(ss, Ms) {
        throw (0, Rs.m)("InstancedMesh")
      }
      static _PhysicsImpostorParser(ss, Ms, qs) {
        throw (0, Rs.m)("PhysicsImpostor")
      }
      createInstance(ss) {
        const Ms = ms._instancedMeshFactory(ss, this);
        return Ms.parent = this.parent, Ms
      }
      synchronizeInstances() {
        for (let ss = 0; ss < this.instances.length; ss++) {
          this.instances[ss]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(ss) {
        const Ms = this.Mgs(),
          qs = this.getVerticesData(ps.g.PositionKind);
        if (!qs || !Ms) return this;
        const Ps = [];
        for (let Ys = 0; Ys < qs.length; Ys += 3) Ps.push(Es.l.FromArray(qs, Ys));
        const as = [];
        return ts.e.SyncAsyncForLoop(Ps.length, 40, (ss => {
          const Ms = Ps.length - 1 - ss,
            qs = Ps[Ms];
          for (let Ys = 0; Ys < Ms; ++Ys) {
            const ss = Ps[Ys];
            if (qs.equals(ss)) {
              as[Ms] = Ys;
              break
            }
          }
        }), (() => {
          for (let ss = 0; ss < Ms.length; ++ss) Ms[ss] = as[Ms[ss]] || Ms[ss];
          const qs = this.iH.slice(0);
          this.setIndices(Ms), this.iH = qs, ss && ss(this)
        })), this
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), Us.d && Us.d.HasTags(this) && (ss.tags = Us.d.GetTags(this)), ss.position = this.position.mbs(), this.rotationQuaternion ? ss.rotationQuaternion = this.rotationQuaternion.mbs() : this.rotation && (ss.rotation = this.rotation.mbs()), ss.oX = this.oX.mbs(), this._postMultiplyPivotMatrix ? ss.pivotMatrix = this.getPivotMatrix().mbs() : ss.localMatrix = this.getPivotMatrix().mbs(), ss.isEnabled = this.isEnabled(!1), ss.isVisible = this.isVisible, ss.infiniteDistance = this.infiniteDistance, ss.pickable = this.MJ, ss.receiveShadows = this.receiveShadows, ss.billboardMode = this.billboardMode, ss.visibility = this.visibility, ss.NB = this.NB, ss.checkCollisions = this.checkCollisions, ss.ellipsoid = this.ellipsoid.mbs(), ss.ellipsoidOffset = this.ellipsoidOffset.mbs(), ss.wB = this.wB, ss.isBlocker = this.isBlocker, ss.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (ss.oV = !0), this.parent && this.parent._serializeAsParent(ss), ss.isUnIndexed = this.isUnIndexed;
        const Ms = this._geometry;
        if (Ms && this.iH) {
          ss.geometryUniqueId = Ms.uniqueId, ss.geometryId = Ms.id, ss.iH = [];
          for (let Ms = 0; Ms < this.iH.length; Ms++) {
            const qs = this.iH[Ms];
            ss.iH.push({
              materialIndex: qs.materialIndex,
              verticesStart: qs.verticesStart,
              verticesCount: qs.verticesCount,
              indexStart: qs.indexStart,
              indexCount: qs.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (ss.materialUniqueId = this.material.uniqueId, ss.materialId = this.material.id) : (this.material = null, ss.materialUniqueId = this._scene.defaultMaterial.uniqueId, ss.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (ss.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (ss.skeletonId = this.skeleton.id, ss.skeletonUniqueId = this.skeleton.uniqueId, ss.numBoneInfluencers = this.numBoneInfluencers), this.kN()._getComponent(ys.d.NAME_PHYSICSENGINE)) {
          const Ms = this.getPhysicsImpostor?.();
          Ms && (ss.physicsMass = Ms.getParam("Wb"), ss.physicsFriction = Ms.getParam("friction"), ss.physicsRestitution = Ms.getParam("Wb"), ss.physicsImpostor = Ms.type)
        }
        this.metadata && (ss.metadata = this.metadata), 0 !== this.meshBlendingTag && (ss.meshBlendingTag = this.meshBlendingTag), ss.instances = [];
        for (let qs = 0; qs < this.instances.length; qs++) {
          const Ms = this.instances[qs];
          if (Ms.doNotSerialize) continue;
          const Ps = {
            name: Ms.name,
            id: Ms.id,
            isEnabled: Ms.isEnabled(!1),
            isVisible: Ms.isVisible,
            MJ: Ms.MJ,
            checkCollisions: Ms.checkCollisions,
            position: Ms.position.mbs(),
            oX: Ms.oX.mbs()
          };
          if (Ms.parent && Ms.parent._serializeAsParent(Ps), Ms.rotationQuaternion ? Ps.rotationQuaternion = Ms.rotationQuaternion.mbs() : Ms.rotation && (Ps.rotation = Ms.rotation.mbs()), this.kN()._getComponent(ys.d.NAME_PHYSICSENGINE)) {
            const ss = Ms.getPhysicsImpostor?.();
            ss && (Ps.physicsMass = ss.getParam("Wb"), Ps.physicsFriction = ss.getParam("friction"), Ps.physicsRestitution = ss.getParam("Wb"), Ps.physicsImpostor = ss.type)
          }
          Ms.metadata && (Ps.metadata = Ms.metadata), Ms.actionManager && (Ps.actions = Ms.actionManager.serialize(Ms.name)), ss.instances.push(Ps), ls.e.AppendSerializedAnimations(Ms, Ps), Ps.GJ = Ms.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (ss.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.PYs
          }, this._userThinInstanceBuffersStorage)) {
          const Ms = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const ss in this._userThinInstanceBuffersStorage.data) Ms.data[ss] = Array.from(this._userThinInstanceBuffersStorage.data[ss]), Ms.sizes[ss] = this._userThinInstanceBuffersStorage.sizes[ss], Ms.strides[ss] = this._userThinInstanceBuffersStorage.strides[ss];
          ss.thinInstances.userThinInstance = Ms
        }
        return ls.e.AppendSerializedAnimations(this, ss), ss.GJ = this.serializeAnimationRanges(), ss.layerMask = this.layerMask, ss.alphaIndex = this.alphaIndex, ss.hasVertexAlpha = this.hasVertexAlpha, ss.overlayAlpha = this.overlayAlpha, ss.overlayColor = this.overlayColor.mbs(), ss.renderOverlay = this.renderOverlay, ss.applyFog = this.applyFog, this.actionManager && (ss.actions = this.actionManager.serialize(this.name)), ss
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const ss = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (ss && ss.vertexCount) {
          if (ss.vertexCount !== this.getTotalVertices()) return As.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (ss.isUsingTextureForTargets) return;
          for (let Ms = 0; Ms < ss.numInfluencers; Ms++) {
            const qs = ss.getActiveTarget(Ms),
              Ps = qs.getPositions();
            if (!Ps) return void As.e.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(ps.g.PositionKind + Ms, Ps, !1, 3);
            const as = qs.getNormals();
            as && this.geometry.setVerticesData(ps.g.NormalKind + Ms, as, !1, 3);
            const Ys = qs.getTangents();
            Ys && this.geometry.setVerticesData(ps.g.TangentKind + Ms, Ys, !1, 3);
            const bs = qs.getUVs();
            bs && this.geometry.setVerticesData(ps.g.UVKind + "_" + Ms, bs, !1, 2);
            const gs = qs.getUV2s();
            gs && this.geometry.setVerticesData(ps.g.UV2Kind + "_" + Ms, gs, !1, 2);
            const vs = qs.getColors();
            vs && this.geometry.setVerticesData(ps.g.ColorKind + Ms, vs, !1, 4)
          }
        } else {
          let ss = 0;
          for (; this.geometry.isVerticesDataPresent(ps.g.PositionKind + ss);) this.geometry.removeVerticesData(ps.g.PositionKind + ss), this.geometry.isVerticesDataPresent(ps.g.NormalKind + ss) && this.geometry.removeVerticesData(ps.g.NormalKind + ss), this.geometry.isVerticesDataPresent(ps.g.TangentKind + ss) && this.geometry.removeVerticesData(ps.g.TangentKind + ss), this.geometry.isVerticesDataPresent(ps.g.UVKind + "_" + ss) && this.geometry.removeVerticesData(ps.g.UVKind + "_" + ss), this.geometry.isVerticesDataPresent(ps.g.UV2Kind + "_" + ss) && this.geometry.removeVerticesData(ps.g.UV2Kind + "_" + ss), this.geometry.isVerticesDataPresent(ps.g.ColorKind + ss) && this.geometry.removeVerticesData(ps.g.ColorKind + ss), ss++
        }
      }
      static Parse(ss, Ms, qs) {
        let Ps, as = !1;
        if (ss.type && "LinesMesh" === ss.type ? Ps = ms._LinesMeshParser(ss, Ms) : ss.type && "GroundMesh" === ss.type ? Ps = ms._GroundMeshParser(ss, Ms) : ss.type && "GoldbergMesh" === ss.type ? Ps = ms._GoldbergMeshParser(ss, Ms) : ss.type && "GreasedLineMesh" === ss.type ? Ps = ms._GreasedLineMeshParser(ss, Ms) : ss.type && "TrailMesh" === ss.type ? Ps = ms._TrailMeshParser(ss, Ms) : ss.type && "GaussianSplattingMesh" === ss.type ? (Ps = ss._isCompound ? ms._GaussianSplattingCompoundMeshParser(ss, Ms) : ms._GaussianSplattingMeshParser(ss, Ms), as = !0) : ss.type && "GaussianSplattingPartProxyMesh" === ss.type ? (Ps = ms._GaussianSplattingPartProxyMeshParser(ss, Ms), as = !0) : Ps = new ms(ss.name, Ms), Ps.id = ss.id, Ps._waitingParsedUniqueId = ss.uniqueId, Us.d && Us.d.AddTagsTo(Ps, ss.tags), Ps.position = Es.l.FromArray(ss.position), void 0 !== ss.metadata && (Ps.metadata = ss.metadata), void 0 !== ss.meshBlendingTag && (Ps.meshBlendingTag = ss.meshBlendingTag), ss.rotationQuaternion ? Ps.rotationQuaternion = Es.f.FromArray(ss.rotationQuaternion) : ss.rotation && (Ps.rotation = Es.l.FromArray(ss.rotation)), Ps.oX = Es.l.FromArray(ss.oX), ss.localMatrix ? Ps.setPreTransformMatrix(Es.c.FromArray(ss.localMatrix)) : ss.pivotMatrix && Ps.setPivotMatrix(Es.c.FromArray(ss.pivotMatrix)), Ps.WU(ss.isEnabled), Ps.isVisible = ss.isVisible, Ps.infiniteDistance = ss.infiniteDistance, Ps.NB = !!ss.NB, Ps.showBoundingBox = ss.showBoundingBox, Ps.showSubMeshesBoundingBox = ss.showSubMeshesBoundingBox, void 0 !== ss.applyFog && (Ps.applyFog = ss.applyFog), void 0 !== ss.pickable && (Ps.MJ = ss.pickable), void 0 !== ss.alphaIndex && (Ps.alphaIndex = ss.alphaIndex), Ps.receiveShadows = ss.receiveShadows, void 0 !== ss.billboardMode && (Ps.billboardMode = ss.billboardMode), void 0 !== ss.visibility && (Ps.visibility = ss.visibility), Ps.checkCollisions = ss.checkCollisions, Ps.wB = !!ss.wB, ss.ellipsoid && (Ps.ellipsoid = Es.l.FromArray(ss.ellipsoid)), ss.ellipsoidOffset && (Ps.ellipsoidOffset = Es.l.FromArray(ss.ellipsoidOffset)), null != ss.overrideMaterialSideOrientation && (Ps.sideOrientation = ss.overrideMaterialSideOrientation), void 0 !== ss.sideOrientation && (Ps.sideOrientation = ss.sideOrientation), void 0 !== ss.isBlocker && (Ps.isBlocker = ss.isBlocker), Ps._shouldGenerateFlatShading = ss.useFlatShading, ss.oV && (Ps._waitingData.oV = ss.oV), void 0 !== ss.parentId && (Ps._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (Ps._waitingParentInstanceIndex = ss.parentInstanceIndex), void 0 !== ss.actions && (Ps._waitingData.actions = ss.actions), void 0 !== ss.overlayAlpha && (Ps.overlayAlpha = ss.overlayAlpha), void 0 !== ss.overlayColor && (Ps.overlayColor = cs.c.FromArray(ss.overlayColor)), void 0 !== ss.renderOverlay && (Ps.renderOverlay = ss.renderOverlay), Ps.isUnIndexed = !!ss.isUnIndexed, Ps.hasVertexAlpha = ss.hasVertexAlpha, ss.delayLoadingFile ? (Ps.delayLoadState = 4, Ps.delayLoadingFile = qs + ss.delayLoadingFile, Ps.buildBoundingInfo(Es.l.FromArray(ss.boundingBoxMinimum), Es.l.FromArray(ss.boundingBoxMaximum)), ss._binaryInfo && (Ps._binaryInfo = ss._binaryInfo), Ps._delayInfo = [], ss.hasUVs && Ps._delayInfo.push(ps.g.UVKind), ss.hasUVs2 && Ps._delayInfo.push(ps.g.UV2Kind), ss.hasUVs3 && Ps._delayInfo.push(ps.g.UV3Kind), ss.hasUVs4 && Ps._delayInfo.push(ps.g.UV4Kind), ss.hasUVs5 && Ps._delayInfo.push(ps.g.UV5Kind), ss.hasUVs6 && Ps._delayInfo.push(ps.g.UV6Kind), ss.hasColors && Ps._delayInfo.push(ps.g.ColorKind), ss.hasMatricesIndices && Ps._delayInfo.push(ps.g.MatricesIndicesKind), ss.hasMatricesWeights && Ps._delayInfo.push(ps.g.MatricesWeightsKind), Ps._delayLoadingFunction = Ks.e._ImportGeometry, Ts.d.ForceFullSceneLoadingForIncremental && Ps._checkDelayState()) : as || Ks.e._ImportGeometry(ss, Ps), ss.materialUniqueId ? Ps._waitingMaterialId = ss.materialUniqueId : ss.materialId && (Ps._waitingMaterialId = ss.materialId), ss.morphTargetManagerId > -1 && (Ps._waitingMorphTargetManagerId = ss.morphTargetManagerId), void 0 !== ss.skeletonId && null !== ss.skeletonId && (Ps.skeleton = Ms.getLastSkeletonById(ss.skeletonId), Ps._waitingSkeletonId = ss.skeletonId, ss.numBoneInfluencers && (Ps.numBoneInfluencers = ss.numBoneInfluencers)), void 0 !== ss.skeletonUniqueId && null !== ss.skeletonUniqueId && (Ps._waitingSkeletonUniqueId = ss.skeletonUniqueId), ss.animations) {
          for (let Ms = 0; Ms < ss.animations.length; Ms++) {
            const qs = ss.animations[Ms],
              as = (0, fs.b)("BABYLON.Animation");
            as && Ps.animations.push(as.Parse(qs))
          }
          Ss.c.ParseAnimationRanges(Ps, ss, Ms)
        }
        if (ss.autoAnimate && Ms.beginAnimation(Ps, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), ss.layerMask && !isNaN(ss.layerMask) ? Ps.layerMask = Math.abs(parseInt(ss.layerMask)) : Ps.layerMask = 268435455, ss.physicsImpostor && (Ps.physicsImpostor = ms._PhysicsImpostorParser(Ms, Ps, ss)), ss.lodMeshIds && (Ps._waitingData.lods = {
            ids: ss.lodMeshIds,
            distances: ss.lodDistances ? ss.lodDistances : null,
            coverages: ss.lodCoverages ? ss.lodCoverages : null
          }), ss.instances)
          for (let Ys = 0; Ys < ss.instances.length; Ys++) {
            const qs = ss.instances[Ys],
              as = Ps.createInstance(qs.name);
            if (qs.id && (as.id = qs.id), Us.d && (qs.tags ? Us.d.AddTagsTo(as, qs.tags) : Us.d.AddTagsTo(as, ss.tags)), as.position = Es.l.FromArray(qs.position), void 0 !== qs.metadata && (as.metadata = qs.metadata), void 0 !== qs.parentId && (as._waitingParentId = qs.parentId), void 0 !== qs.parentInstanceIndex && (as._waitingParentInstanceIndex = qs.parentInstanceIndex), void 0 !== qs.isEnabled && null !== qs.isEnabled && as.WU(qs.isEnabled), void 0 !== qs.isVisible && null !== qs.isVisible && (as.isVisible = qs.isVisible), void 0 !== qs.MJ && null !== qs.MJ && (as.MJ = qs.MJ), qs.rotationQuaternion ? as.rotationQuaternion = Es.f.FromArray(qs.rotationQuaternion) : qs.rotation && (as.rotation = Es.l.FromArray(qs.rotation)), as.oX = Es.l.FromArray(qs.oX), void 0 != qs.checkCollisions && null != qs.checkCollisions && (as.checkCollisions = qs.checkCollisions), void 0 != qs.pickable && null != qs.pickable && (as.MJ = qs.pickable), void 0 != qs.showBoundingBox && null != qs.showBoundingBox && (as.showBoundingBox = qs.showBoundingBox), void 0 != qs.showSubMeshesBoundingBox && null != qs.showSubMeshesBoundingBox && (as.showSubMeshesBoundingBox = qs.showSubMeshesBoundingBox), void 0 != qs.alphaIndex && null != qs.showSubMeshesBoundingBox && (as.alphaIndex = qs.alphaIndex), qs.physicsImpostor && (as.physicsImpostor = ms._PhysicsImpostorParser(Ms, as, qs)), void 0 !== qs.actions && (as._waitingData.actions = qs.actions), qs.animations) {
              for (let ss = 0; ss < qs.animations.length; ss++) {
                const Ms = qs.animations[ss],
                  Ps = (0, fs.b)("BABYLON.Animation");
                Ps && as.animations.push(Ps.Parse(Ms))
              }
              Ss.c.ParseAnimationRanges(as, qs, Ms), qs.autoAnimate && Ms.beginAnimation(as, qs.autoAnimateFrom, qs.autoAnimateTo, qs.autoAnimateLoop, qs.autoAnimateSpeed || 1)
            }
          }
        if (ss.thinInstances) {
          const Ms = ss.thinInstances;
          if (Ps.PYs = !!Ms.enablePicking, Ms.matrixData ? (Ps.bPs("matrix", new Float32Array(Ms.matrixData), 16, !1), Ps._thinInstanceDataStorage.matrixBufferSize = Ms.matrixBufferSize, Ps._thinInstanceDataStorage.instancesCount = Ms.instancesCount) : Ps._thinInstanceDataStorage.matrixBufferSize = Ms.matrixBufferSize, ss.thinInstances.userThinInstance) {
            const Ms = ss.thinInstances.userThinInstance;
            for (const ss in Ms.data) Ps.bPs(ss, new Float32Array(Ms.data[ss]), Ms.strides[ss], !1), Ps._userThinInstanceBuffersStorage.sizes[ss] = Ms.sizes[ss]
          }
        }
        return Ps
      }
      setPositionsForCPUSkinning() {
        const ss = this._internalMeshDataInfo;
        if (!ss._sourcePositions) {
          const Ms = this.getVerticesData(ps.g.PositionKind);
          if (!Ms) return ss._sourcePositions;
          ss._sourcePositions = new Float32Array(Ms), this.isVertexBufferUpdatable(ps.g.PositionKind) || this.setVerticesData(ps.g.PositionKind, Ms, !0)
        }
        return ss._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const ss = this._internalMeshDataInfo;
        if (!ss._sourceNormals) {
          const Ms = this.getVerticesData(ps.g.NormalKind);
          if (!Ms) return ss._sourceNormals;
          ss._sourceNormals = new Float32Array(Ms), this.isVertexBufferUpdatable(ps.g.NormalKind) || this.setVerticesData(ps.g.NormalKind, Ms, !0)
        }
        return ss._sourceNormals
      }
      applySkeleton(ss) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.kN().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.kN().getFrameId(), !this.isVerticesDataPresent(ps.g.PositionKind)) return this;
        if (!this.isVerticesDataPresent(ps.g.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(ps.g.MatricesWeightsKind)) return this;
        const Ms = this.isVerticesDataPresent(ps.g.NormalKind),
          qs = this._internalMeshDataInfo;
        if (!qs._sourcePositions) {
          const ss = this.iH.slice();
          this.setPositionsForCPUSkinning(), this.iH = ss
        }
        Ms && !qs._sourceNormals && this.setNormalsForCPUSkinning();
        let Ps = this.getVerticesData(ps.g.PositionKind);
        if (!Ps) return this;
        Ps instanceof Float32Array || (Ps = new Float32Array(Ps));
        let as = this.getVerticesData(ps.g.NormalKind);
        if (Ms) {
          if (!as) return this;
          as instanceof Float32Array || (as = new Float32Array(as))
        }
        const Ys = this.getVerticesData(ps.g.MatricesIndicesKind),
          bs = this.getVerticesData(ps.g.MatricesWeightsKind);
        if (!bs || !Ys) return this;
        const gs = this.numBoneInfluencers > 4,
          vs = gs ? this.getVerticesData(ps.g.MatricesIndicesExtraKind) : null,
          Fs = gs ? this.getVerticesData(ps.g.MatricesWeightsExtraKind) : null,
          zs = ss.getTransformMatrices(this),
          Xs = Es.l.Zero(),
          ds = new Es.c,
          os = new Es.c;
        let Bs, Os = 0;
        for (let is = 0; is < Ps.length; is += 3, Os += 4) {
          let ss;
          for (Bs = 0; Bs < 4; Bs++) ss = bs[Os + Bs], ss > 0 && (Es.c.FromFloat32ArrayToRefScaled(zs, Math.floor(16 * Ys[Os + Bs]), ss, os), ds.addToSelf(os));
          if (gs)
            for (Bs = 0; Bs < 4; Bs++) ss = Fs[Os + Bs], ss > 0 && (Es.c.FromFloat32ArrayToRefScaled(zs, Math.floor(16 * vs[Os + Bs]), ss, os), ds.addToSelf(os));
          Es.l.TransformCoordinatesFromFloatsToRef(qs._sourcePositions[is], qs._sourcePositions[is + 1], qs._sourcePositions[is + 2], ds, Xs), Xs.toArray(Ps, is), Ms && (Es.l.TransformNormalFromFloatsToRef(qs._sourceNormals[is], qs._sourceNormals[is + 1], qs._sourceNormals[is + 2], ds, Xs), Xs.toArray(as, is)), ds.reset()
        }
        return this.updateVerticesData(ps.g.PositionKind, Ps), Ms && this.updateVerticesData(ps.g.NormalKind, as), this
      }
      static MinMax(ss) {
        let Ms = null,
          qs = null;
        for (const Ps of ss) {
          const ss = Ps.mw().boundingBox;
          Ms && qs ? (Ms.minimizeInPlace(ss.minimumWorld), qs.maximizeInPlace(ss.maximumWorld)) : (Ms = ss.minimumWorld.clone(), qs = ss.maximumWorld.clone())
        }
        return Ms && qs ? {
          min: Ms,
          max: qs
        } : {
          min: Es.l.Zero(),
          max: Es.l.Zero()
        }
      }
      static Center(ss) {
        const Ms = ss instanceof Array ? ms.MinMax(ss) : ss;
        return Es.l.Center(Ms.min, Ms.max)
      }
      static MergeMeshes(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          as = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 ? arguments[5] : void 0;
        return (0, Qs.h)(ms._MergeMeshesCoroutine(ss, Ms, qs, Ps, as, Ys, !1))
      }
      static async MergeMeshesAsync(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          as = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, Qs.g)(ms._MergeMeshesCoroutine(ss, Ms, qs, Ps, as, Ys, !0), (0, Qs.d)())
      }
      static * _MergeMeshesCoroutine(ss) {
        let Ms, qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ps = arguments.length > 2 ? arguments[2] : void 0,
          as = arguments.length > 3 ? arguments[3] : void 0,
          Ys = arguments.length > 4 ? arguments[4] : void 0,
          bs = arguments.length > 5 ? arguments[5] : void 0,
          gs = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (ss = ss.filter(Boolean)).length) return null;
        if (!Ps) {
          let qs = 0;
          for (Ms = 0; Ms < ss.length; Ms++)
            if (qs += ss[Ms].getTotalVertices(), qs >= 65536) return As.e.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const vs = ss[0];
        bs && (Ys = !1, ss.sort(((ss, Ms) => (ss.material?.uniqueId ?? -1) - (Ms.material?.uniqueId ?? -1))));
        const Fs = new Array,
          zs = new Array,
          Xs = new Array,
          ds = ss[0].sideOrientation;
        for (Ms = 0; Ms < ss.length; Ms++) {
          const qs = ss[Ms];
          if (qs.yN) return As.e.Warn("Cannot merge instance meshes."), null;
          if (ds !== qs.sideOrientation) return As.e.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (Ys || bs) {
            const ss = Xs.reduce(((ss, Ms) => Math.max(ss, Ms.start + Ms.count)), 0);
            if (bs)
              if (qs.material) {
                const Ms = qs.material;
                if (Ms instanceof Ls.b) {
                  for (let ss = 0; ss < Ms.zPs.length; ss++) Fs.indexOf(Ms.zPs[ss]) < 0 && Fs.push(Ms.zPs[ss]);
                  for (let Ps = 0; Ps < qs.iH.length; Ps++) zs.push(Fs.indexOf(Ms.zPs[qs.iH[Ps].materialIndex])), Xs.push({
                    start: ss + qs.iH[Ps].indexStart,
                    count: qs.iH[Ps].indexCount
                  })
                } else {
                  Fs.indexOf(Ms) < 0 && Fs.push(Ms);
                  for (let Ps = 0; Ps < qs.iH.length; Ps++) zs.push(Fs.indexOf(Ms)), Xs.push({
                    start: ss + qs.iH[Ps].indexStart,
                    count: qs.iH[Ps].indexCount
                  })
                }
              } else
                for (let Ms = 0; Ms < qs.iH.length; Ms++) zs.push(0), Xs.push({
                  start: ss + qs.iH[Ms].indexStart,
                  count: qs.iH[Ms].indexCount
                });
            else Xs.push({
              start: ss,
              count: qs.getTotalIndices()
            })
          }
        }
        if (bs && Xs.length > 1) {
          let ss = 0;
          for (let Ms = 1; Ms < Xs.length; Ms++) {
            const qs = Xs[ss],
              Ps = Xs[Ms];
            zs[Ms] === zs[ss] && qs.start + qs.count === Ps.start ? qs.count += Ps.count : (ss++, Xs[ss] = Ps, zs[ss] = zs[Ms])
          }
          Xs.length = ss + 1, zs.length = ss + 1
        }
        const os = ss => {
            const Ms = ss.computeWorldMatrix(!0);
            return {
              vertexData: Hs.e.ExtractFromMesh(ss, !1, !1),
              transform: Ms
            }
          },
          {
            vertexData: Bs,
            transform: Os
          } = os(ss[0]);
        gs && (yield);
        const is = new Array(ss.length - 1);
        for (let Qs = 1; Qs < ss.length; Qs++) is[Qs - 1] = os(ss[Qs]), gs && (yield);
        const Ds = Bs._mergeCoroutine(Os, is, Ps, gs, !qs);
        let ts = Ds.next();
        for (; !ts.done;) gs && (yield), ts = Ds.next();
        const Gs = ts.value;
        as || (as = new ms(vs.name + "_merged", vs.kN()));
        const Zs = Gs._applyToCoroutine(as, void 0, gs);
        let Us = Zs.next();
        for (; !Us.done;) gs && (yield), Us = Zs.next();
        if (as.checkCollisions = vs.checkCollisions, as.sideOrientation = vs.sideOrientation, qs)
          for (Ms = 0; Ms < ss.length; Ms++) ss[Ms].dispose();
        if (Ys || bs) {
          for (as.releaseSubMeshes(), Ms = 0; Ms < Xs.length;) Is.c.CreateFromIndices(0, Xs[Ms].start, Xs[Ms].count, as, void 0, !1), Ms++;
          for (const ss of as.iH) ss.refreshBoundingInfo();
          as.computeWorldMatrix(!0)
        }
        if (bs) {
          const ss = new Ls.b(vs.name + "_merged", vs.kN());
          ss.zPs = Fs;
          for (let Ms = 0; Ms < as.iH.length; Ms++) as.iH[Ms].materialIndex = zs[Ms];
          as.material = ss
        } else as.material = vs.material;
        return as
      }
      Vqs(ss) {
        ss._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(ss)
      }
      rqs(ss) {
        const Ms = ss._indexInSourceMeshInstanceArray;
        if (-1 != Ms) {
          if (Ms !== this.instances.length - 1) {
            const ss = this.instances[this.instances.length - 1];
            this.instances[Ms] = ss, ss._indexInSourceMeshInstanceArray = Ms
          }
          ss._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === ks.b.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(ss) {
        const Ms = this.kN();
        return Ms.forcePointsCloud ? ks.b.PointFillMode : Ms.forceWireframe ? ks.b.WireFrameFillMode : this.overrideRenderingFillMode ?? ss
      }
      setMaterialByID(ss) {
        return this.setMaterialById(ss)
      }
      static CreateRibbon(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(ss, Ms, qs, Ps, as, Ys) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(ss, Ms, qs, Ps, as) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(ss, Ms, qs, Ps, as, Ys) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(ss, Ms, qs, Ps) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(ss, Ms, qs, Ps, as, Ys, bs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(ss, Ms, qs, Ps, as) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(ss, Ms, qs, Ps, as, Ys, bs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(ss, Ms, qs, Ps, as, Ys, bs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(ss, Ms, qs, Ps, as) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(ss, Ms, qs, Ps, as, Ys) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(ss, Ms, qs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(ss, Ms, qs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(ss, Ms, qs, Ps, as, Ys) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(ss, Ms, qs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(ss) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    ms.FRONTSIDE = Hs.e.FRONTSIDE, ms.BACKSIDE = Hs.e.BACKSIDE, ms.DOUBLESIDE = Hs.e.DOUBLESIDE, ms.DEFAULTSIDE = Hs.e.DEFAULTSIDE, ms.NO_CAP = 0, ms.CAP_START = 1, ms.CAP_END = 2, ms.CAP_ALL = 3, ms.NO_FLIP = 0, ms.FLIP_TILE = 1, ms.ROTATE_TILE = 2, ms.FLIP_ROW = 3, ms.ROTATE_ROW = 4, ms.FLIP_N_ROTATE_TILE = 5, ms.FLIP_N_ROTATE_ROW = 6, ms.CENTER = 0, ms.LEFT = 1, ms.RIGHT = 2, ms.TOP = 3, ms.BOTTOM = 4, ms.INSTANCEDMESH_SORT_TRANSPARENT = !1, ms._GroundMeshParser = (ss, Ms) => {
      throw (0, Rs.m)("GroundMesh")
    }, ms._GoldbergMeshParser = (ss, Ms) => {
      throw (0, Rs.m)("GoldbergMesh")
    }, ms._LinesMeshParser = (ss, Ms) => {
      throw (0, Rs.m)("LinesMesh")
    }, ms._GreasedLineMeshParser = (ss, Ms) => {
      throw (0, Rs.m)("GreasedLineMesh")
    }, ms._GreasedLineRibbonMeshParser = (ss, Ms) => {
      throw (0, Rs.m)("GreasedLineRibbonMesh")
    }, ms._TrailMeshParser = (ss, Ms) => {
      throw (0, Rs.m)("TrailMesh")
    }, ms._GaussianSplattingMeshParser = (ss, Ms) => {
      throw (0, Rs.m)("GaussianSplattingMesh")
    }, ms._GaussianSplattingPartProxyMeshParser = (ss, Ms) => {
      throw (0, Rs.m)("GaussianSplattingPartProxyMesh")
    }, ms._GaussianSplattingCompoundMeshParser = (ss, Ms) => {
      throw (0, Rs.m)("GaussianSplattingCompoundMesh")
    };
    let sM = !1;

    function MM() {
      sM || (sM = !0, (0, fs.e)("BABYLON.Mesh", ms))
    }(Ps = ms.prototype).Jw ?? (Ps.Jw = (0, Rs.k)("Mesh", "Jw")), (as = ms.prototype).simplify ?? (as.simplify = (0, Rs.k)("Mesh", "simplify")), (Ys = ms.prototype).thinInstanceAdd ?? (Ys.thinInstanceAdd = (0, Rs.k)("Mesh", "thinInstanceAdd")), (bs = ms.prototype).thinInstanceAddSelf ?? (bs.thinInstanceAddSelf = (0, Rs.k)("Mesh", "thinInstanceAddSelf")), (gs = ms.prototype).thinInstanceRegisterAttribute ?? (gs.thinInstanceRegisterAttribute = (0, Rs.k)("Mesh", "thinInstanceRegisterAttribute")), (vs = ms.prototype).thinInstanceSetMatrixAt ?? (vs.thinInstanceSetMatrixAt = (0, Rs.k)("Mesh", "thinInstanceSetMatrixAt")), (Fs = ms.prototype).thinInstanceSetAttributeAt ?? (Fs.thinInstanceSetAttributeAt = (0, Rs.k)("Mesh", "thinInstanceSetAttributeAt")), (zs = ms.prototype).bPs ?? (zs.bPs = (0, Rs.k)("Mesh", "bPs")), (Xs = ms.prototype).thinInstanceGetWorldMatrices ?? (Xs.thinInstanceGetWorldMatrices = (0, Rs.k)("Mesh", "thinInstanceGetWorldMatrices")), (ds = ms.prototype).MPs ?? (ds.MPs = (0, Rs.k)("Mesh", "MPs")), (os = ms.prototype).thinInstancePartialBufferUpdate ?? (os.thinInstancePartialBufferUpdate = (0, Rs.k)("Mesh", "thinInstancePartialBufferUpdate")), (Bs = ms.prototype).thinInstanceRefreshBoundingInfo ?? (Bs.thinInstanceRefreshBoundingInfo = (0, Rs.k)("Mesh", "thinInstanceRefreshBoundingInfo")), (Os = ms.prototype).getEmittedParticleSystems ?? (Os.getEmittedParticleSystems = (0, Rs.k)("Mesh", "getEmittedParticleSystems")), (is = ms.prototype).getHierarchyEmittedParticleSystems ?? (is.getHierarchyEmittedParticleSystems = (0, Rs.k)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(ms.prototype, "edgesShareWithInstances") || Object.defineProperty(ms.prototype, "edgesShareWithInstances", (0, Rs.g)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(ms.prototype, "PYs") || Object.defineProperty(ms.prototype, "PYs", (0, Rs.g)("Mesh", "PYs")), Object.getOwnPropertyDescriptor(ms.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(ms.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, Rs.g)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(ms.prototype, "eqs") || Object.defineProperty(ms.prototype, "eqs", (0, Rs.g)("Mesh", "eqs"))
  },
  43956: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Bs
    });
    var Ps = qs(43529),
      as = qs(40067),
      Ys = qs(43680),
      bs = qs(43408),
      gs = qs(40196),
      vs = qs(41789),
      Fs = qs(43533),
      zs = qs(43950),
      Xs = qs(43593),
      ds = qs(43834);
    class os {}
    let Bs = (() => {
      var ss;
      let Ms, qs, Bs, Os, is = [];
      return ss = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, zs.e)(this._applyToCoroutine.bind(this)), this.uniqueId = ss._UniqueIdGenerator, ss._UniqueIdGenerator++
        }
        set(ss, Ms) {
          switch (ss.length || vs.e.Warn(`Setting vertex data kind '${Ms}' with an empty array`), Ms) {
            case Ys.g.PositionKind:
              this.positions = ss;
              break;
            case Ys.g.NormalKind:
              this.normals = ss;
              break;
            case Ys.g.TangentKind:
              this.tangents = ss;
              break;
            case Ys.g.UVKind:
              this.uvs = ss;
              break;
            case Ys.g.UV2Kind:
              this.uvs2 = ss;
              break;
            case Ys.g.UV3Kind:
              this.uvs3 = ss;
              break;
            case Ys.g.UV4Kind:
              this.uvs4 = ss;
              break;
            case Ys.g.UV5Kind:
              this.uvs5 = ss;
              break;
            case Ys.g.UV6Kind:
              this.uvs6 = ss;
              break;
            case Ys.g.ColorKind:
              this.colors = ss;
              break;
            case Ys.g.MatricesIndicesKind:
              this.matricesIndices = ss;
              break;
            case Ys.g.MatricesWeightsKind:
              this.matricesWeights = ss;
              break;
            case Ys.g.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = ss;
              break;
            case Ys.g.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = ss
          }
        }
        applyToMesh(ss, Ms) {
          return this._applyTo(ss, Ms, !1), this
        }
        applyToGeometry(ss, Ms) {
          return this._applyTo(ss, Ms, !1), this
        }
        updateMesh(ss) {
          return this._update(ss), this
        }
        updateGeometry(ss) {
          return this._update(ss), this
        }* _applyToCoroutine(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            qs = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (ss.setVerticesData(Ys.g.PositionKind, this.positions, Ms), qs && (yield)), this.normals && (ss.setVerticesData(Ys.g.NormalKind, this.normals, Ms), qs && (yield)), this.tangents && (ss.setVerticesData(Ys.g.TangentKind, this.tangents, Ms), qs && (yield)), this.uvs && (ss.setVerticesData(Ys.g.UVKind, this.uvs, Ms), qs && (yield)), this.uvs2 && (ss.setVerticesData(Ys.g.UV2Kind, this.uvs2, Ms), qs && (yield)), this.uvs3 && (ss.setVerticesData(Ys.g.UV3Kind, this.uvs3, Ms), qs && (yield)), this.uvs4 && (ss.setVerticesData(Ys.g.UV4Kind, this.uvs4, Ms), qs && (yield)), this.uvs5 && (ss.setVerticesData(Ys.g.UV5Kind, this.uvs5, Ms), qs && (yield)), this.uvs6 && (ss.setVerticesData(Ys.g.UV6Kind, this.uvs6, Ms), qs && (yield)), this.colors) {
            const Ps = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            ss.setVerticesData(Ys.g.ColorKind, this.colors, Ms, Ps), this.hasVertexAlpha && void 0 !== ss.hasVertexAlpha && (ss.hasVertexAlpha = !0), qs && (yield)
          }
          if (this.matricesIndices && (ss.setVerticesData(Ys.g.MatricesIndicesKind, this.matricesIndices, Ms), qs && (yield)), this.matricesWeights && (ss.setVerticesData(Ys.g.MatricesWeightsKind, this.matricesWeights, Ms), qs && (yield)), this.matricesIndicesExtra && (ss.setVerticesData(Ys.g.MatricesIndicesExtraKind, this.matricesIndicesExtra, Ms), qs && (yield)), this.matricesWeightsExtra && (ss.setVerticesData(Ys.g.MatricesWeightsExtraKind, this.matricesWeightsExtra, Ms), qs && (yield)), this.indices ? (ss.setIndices(this.indices, null, Ms), qs && (yield)) : ss.setIndices([], null), ss.iH && this.materialInfos && this.materialInfos.length > 1) {
            const Ms = ss;
            Ms.iH = [];
            for (const ss of this.materialInfos) new ds.c(ss.materialIndex, ss.verticesStart, ss.verticesCount, ss.indexStart, ss.indexCount, Ms)
          }
          return this
        }
        _update(ss, Ms, qs) {
          return this.positions && ss.updateVerticesData(Ys.g.PositionKind, this.positions, Ms, qs), this.normals && ss.updateVerticesData(Ys.g.NormalKind, this.normals, Ms, qs), this.tangents && ss.updateVerticesData(Ys.g.TangentKind, this.tangents, Ms, qs), this.uvs && ss.updateVerticesData(Ys.g.UVKind, this.uvs, Ms, qs), this.uvs2 && ss.updateVerticesData(Ys.g.UV2Kind, this.uvs2, Ms, qs), this.uvs3 && ss.updateVerticesData(Ys.g.UV3Kind, this.uvs3, Ms, qs), this.uvs4 && ss.updateVerticesData(Ys.g.UV4Kind, this.uvs4, Ms, qs), this.uvs5 && ss.updateVerticesData(Ys.g.UV5Kind, this.uvs5, Ms, qs), this.uvs6 && ss.updateVerticesData(Ys.g.UV6Kind, this.uvs6, Ms, qs), this.colors && ss.updateVerticesData(Ys.g.ColorKind, this.colors, Ms, qs), this.matricesIndices && ss.updateVerticesData(Ys.g.MatricesIndicesKind, this.matricesIndices, Ms, qs), this.matricesWeights && ss.updateVerticesData(Ys.g.MatricesWeightsKind, this.matricesWeights, Ms, qs), this.matricesIndicesExtra && ss.updateVerticesData(Ys.g.MatricesIndicesExtraKind, this.matricesIndicesExtra, Ms, qs), this.matricesWeightsExtra && ss.updateVerticesData(Ys.g.MatricesWeightsExtraKind, this.matricesWeightsExtra, Ms, qs), this.indices && ss.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Ys = as.i.uB[0],
            bs = as.i.uB[1];
          for (let gs = qs; gs < qs + Ps; gs += 3) as.l.FromArrayToRef(ss, gs, Ys), as.l.TransformCoordinatesToRef(Ys, Ms, bs), ss[gs] = bs.x, ss[gs + 1] = bs.y, ss[gs + 2] = bs.z
        }
        static _TransformVector3Normals(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Ys = as.i.uB[0],
            bs = as.i.uB[1];
          for (let gs = qs; gs < qs + Ps; gs += 3) as.l.FromArrayToRef(ss, gs, Ys), as.l.TransformNormalToRef(Ys, Ms, bs), ss[gs] = bs.x, ss[gs + 1] = bs.y, ss[gs + 2] = bs.z
        }
        static _TransformVector4Normals(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Ys = as.i.Vector4[0],
            bs = as.i.Vector4[1];
          for (let gs = qs; gs < qs + Ps; gs += 4) as.o.FromArrayToRef(ss, gs, Ys), as.o.TransformNormalToRef(Ys, Ms, bs), ss[gs] = bs.x, ss[gs + 1] = bs.y, ss[gs + 2] = bs.z, ss[gs + 3] = bs.w
        }
        static _FlipFaces(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length;
          for (let Ps = Ms; Ps < Ms + qs; Ps += 3) {
            const Ms = ss[Ps + 1];
            ss[Ps + 1] = ss[Ps + 2], ss[Ps + 2] = Ms
          }
        }
        transform(Ms) {
          const qs = Ms.determinant() < 0;
          return this.positions && ss._TransformVector3Coordinates(this.positions, Ms), this.normals && ss._TransformVector3Normals(this.normals, Ms), this.tangents && ss._TransformVector4Normals(this.tangents, Ms), qs && this.indices && ss._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const Ms = [];
          for (const qs of this.materialInfos) {
            const Ps = new ss;
            if (this.positions && (Ps.positions = this.positions.slice(3 * qs.verticesStart, 3 * (qs.verticesCount + qs.verticesStart))), this.normals && (Ps.normals = this.normals.slice(3 * qs.verticesStart, 3 * (qs.verticesCount + qs.verticesStart))), this.tangents && (Ps.tangents = this.tangents.slice(4 * qs.verticesStart, 4 * (qs.verticesCount + qs.verticesStart))), this.colors && (Ps.colors = this.colors.slice(4 * qs.verticesStart, 4 * (qs.verticesCount + qs.verticesStart))), this.uvs && (Ps.uvs = this.uvs.slice(2 * qs.verticesStart, 2 * (qs.verticesCount + qs.verticesStart))), this.uvs2 && (Ps.uvs2 = this.uvs2.slice(2 * qs.verticesStart, 2 * (qs.verticesCount + qs.verticesStart))), this.uvs3 && (Ps.uvs3 = this.uvs3.slice(2 * qs.verticesStart, 2 * (qs.verticesCount + qs.verticesStart))), this.uvs4 && (Ps.uvs4 = this.uvs4.slice(2 * qs.verticesStart, 2 * (qs.verticesCount + qs.verticesStart))), this.uvs5 && (Ps.uvs5 = this.uvs5.slice(2 * qs.verticesStart, 2 * (qs.verticesCount + qs.verticesStart))), this.uvs6 && (Ps.uvs6 = this.uvs6.slice(2 * qs.verticesStart, 2 * (qs.verticesCount + qs.verticesStart))), this.matricesIndices && (Ps.matricesIndices = this.matricesIndices.slice(4 * qs.verticesStart, 4 * (qs.verticesCount + qs.verticesStart))), this.matricesIndicesExtra && (Ps.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * qs.verticesStart, 4 * (qs.verticesCount + qs.verticesStart))), this.matricesWeights && (Ps.matricesWeights = this.matricesWeights.slice(4 * qs.verticesStart, 4 * (qs.verticesCount + qs.verticesStart))), this.matricesWeightsExtra && (Ps.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * qs.verticesStart, 4 * (qs.verticesCount + qs.verticesStart))), this.indices) {
              Ps.indices = [];
              for (let ss = qs.indexStart; ss < qs.indexStart + qs.indexCount; ss++) Ps.indices.push(this.indices[ss] - qs.verticesStart)
            }
            const as = new os;
            as.indexStart = 0, as.indexCount = Ps.indices ? Ps.indices.length : 0, as.materialIndex = qs.materialIndex, as.verticesStart = 0, as.verticesCount = (Ps.positions ? Ps.positions.length : 0) / 3, Ps.materialInfos = [as], Ms.push(Ps)
          }
          return Ms
        }
        merge(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const Ys = Array.isArray(ss) ? ss.map((ss => ({
            vertexData: ss
          }))) : [{
            vertexData: ss
          }];
          return (0, zs.h)(this._mergeCoroutine(void 0, Ys, Ms, !1, qs, Ps, as))
        }* _mergeCoroutine(Ms, qs) {
          let Ps = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            as = arguments.length > 3 ? arguments[3] : void 0,
            bs = arguments.length > 4 ? arguments[4] : void 0,
            gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            vs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let Fs = qs.map((ss => ss.vertexData)),
            zs = this;
          if (vs)
            for (const ss of Fs) ss && (ss._validate(), !this.normals && ss.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && ss.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && ss.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && ss.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && ss.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && ss.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && ss.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && ss.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && ss.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && ss.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && ss.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && ss.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && ss.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const ss of Fs)
            if (ss)
              if (vs) this.normals && !ss.normals && (ss.normals = new Float32Array(ss.positions.length)), this.tangents && !ss.tangents && (ss.tangents = new Float32Array(ss.positions.length / 3 * 4)), this.uvs && !ss.uvs && (ss.uvs = new Float32Array(ss.positions.length / 3 * 2)), this.uvs2 && !ss.uvs2 && (ss.uvs2 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs3 && !ss.uvs3 && (ss.uvs3 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs4 && !ss.uvs4 && (ss.uvs4 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs5 && !ss.uvs5 && (ss.uvs5 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs6 && !ss.uvs6 && (ss.uvs6 = new Float32Array(ss.positions.length / 3 * 2)), this.colors && !ss.colors && (ss.colors = new Float32Array(ss.positions.length / 3 * 4), ss.colors.fill(1)), this.matricesIndices && !ss.matricesIndices && (ss.matricesIndices = new Float32Array(ss.positions.length / 3 * 4)), this.matricesWeights && !ss.matricesWeights && (ss.matricesWeights = new Float32Array(ss.positions.length / 3 * 4)), this.matricesIndicesExtra && !ss.matricesIndicesExtra && (ss.matricesIndicesExtra = new Float32Array(ss.positions.length / 3 * 4)), this.matricesWeightsExtra && !ss.matricesWeightsExtra && (ss.matricesWeightsExtra = new Float32Array(ss.positions.length / 3 * 4));
              else if (ss._validate(), !this.normals !== !ss.normals || !this.tangents !== !ss.tangents || !this.uvs !== !ss.uvs || !this.uvs2 !== !ss.uvs2 || !this.uvs3 !== !ss.uvs3 || !this.uvs4 !== !ss.uvs4 || !this.uvs5 !== !ss.uvs5 || !this.uvs6 !== !ss.uvs6 || !this.colors !== !ss.colors || !this.matricesIndices !== !ss.matricesIndices || !this.matricesWeights !== !ss.matricesWeights || !this.matricesIndicesExtra !== !ss.matricesIndicesExtra || !this.matricesWeightsExtra !== !ss.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (gs) {
            let ss, Ps = 0,
              as = 0;
            const Ys = [];
            let bs = null;
            const gs = [];
            for (const qs of this.splitBasedOnMaterialID()) gs.push({
              vertexData: qs,
              transform: Ms
            });
            for (const Ms of qs)
              if (Ms.vertexData)
                for (const ss of Ms.vertexData.splitBasedOnMaterialID()) gs.push({
                  vertexData: ss,
                  transform: Ms.transform
                });
            gs.sort(((ss, Ms) => {
              const qs = ss.vertexData.materialInfos ? ss.vertexData.materialInfos[0].materialIndex : 0,
                Ps = Ms.vertexData.materialInfos ? Ms.vertexData.materialInfos[0].materialIndex : 0;
              return qs > Ps ? 1 : qs === Ps ? 0 : -1
            }));
            for (const Ms of gs) {
              const qs = Ms.vertexData;
              if (ss = qs.materialInfos ? qs.materialInfos[0].materialIndex : 0, bs && bs.materialIndex === ss) bs.indexCount += qs.indices.length, bs.verticesCount += qs.positions.length / 3;
              else {
                const Ms = new os;
                Ms.materialIndex = ss, Ms.indexStart = Ps, Ms.indexCount = qs.indices.length, Ms.verticesStart = as, Ms.verticesCount = qs.positions.length / 3, Ys.push(Ms), bs = Ms
              }
              Ps += qs.indices.length, as += qs.positions.length / 3
            }
            const vs = gs.splice(0, 1)[0];
            zs = vs.vertexData, Ms = vs.transform, Fs = gs.map((ss => ss.vertexData)), qs = gs, this.materialInfos = Ys
          }
          const Xs = Fs.reduce(((ss, Ms) => ss + (Ms.indices?.length ?? 0)), zs.indices?.length ?? 0);
          let ds = bs || Fs.some((ss => ss.indices === zs.indices)) ? zs.indices?.slice() : zs.indices;
          if (Xs > 0) {
            let Ys = ds?.length ?? 0;
            if (ds || (ds = new Array(Xs)), ds.length !== Xs) {
              if (Array.isArray(ds)) ds.length = Xs;
              else {
                const ss = Ps || ds instanceof Uint32Array ? new Uint32Array(Xs) : new Uint16Array(Xs);
                ss.set(ds), ds = ss
              }
              Ms && Ms.determinant() < 0 && ss._FlipFaces(ds, 0, Ys)
            }
            let bs = zs.positions ? zs.positions.length / 3 : 0;
            for (const {
                vertexData: Ms,
                transform: Ps
              }
              of qs)
              if (Ms.indices) {
                for (let ss = 0; ss < Ms.indices.length; ss++) ds[Ys + ss] = Ms.indices[ss] + bs;
                Ps && Ps.determinant() < 0 && ss._FlipFaces(ds, Ys, Ms.indices.length), bs += Ms.positions.length / 3, Ys += Ms.indices.length, as && (yield)
              }
          }
          return this.indices = ds, this.positions = ss._MergeElement(Ys.g.PositionKind, zs.positions, Ms, qs.map((ss => [ss.vertexData.positions, ss.transform]))), as && (yield), zs.normals && (this.normals = ss._MergeElement(Ys.g.NormalKind, zs.normals, Ms, qs.map((ss => [ss.vertexData.normals, ss.transform]))), as && (yield)), zs.tangents && (this.tangents = ss._MergeElement(Ys.g.TangentKind, zs.tangents, Ms, qs.map((ss => [ss.vertexData.tangents, ss.transform]))), as && (yield)), zs.uvs && (this.uvs = ss._MergeElement(Ys.g.UVKind, zs.uvs, Ms, qs.map((ss => [ss.vertexData.uvs, ss.transform]))), as && (yield)), zs.uvs2 && (this.uvs2 = ss._MergeElement(Ys.g.UV2Kind, zs.uvs2, Ms, qs.map((ss => [ss.vertexData.uvs2, ss.transform]))), as && (yield)), zs.uvs3 && (this.uvs3 = ss._MergeElement(Ys.g.UV3Kind, zs.uvs3, Ms, qs.map((ss => [ss.vertexData.uvs3, ss.transform]))), as && (yield)), zs.uvs4 && (this.uvs4 = ss._MergeElement(Ys.g.UV4Kind, zs.uvs4, Ms, qs.map((ss => [ss.vertexData.uvs4, ss.transform]))), as && (yield)), zs.uvs5 && (this.uvs5 = ss._MergeElement(Ys.g.UV5Kind, zs.uvs5, Ms, qs.map((ss => [ss.vertexData.uvs5, ss.transform]))), as && (yield)), zs.uvs6 && (this.uvs6 = ss._MergeElement(Ys.g.UV6Kind, zs.uvs6, Ms, qs.map((ss => [ss.vertexData.uvs6, ss.transform]))), as && (yield)), zs.colors && (this.colors = ss._MergeElement(Ys.g.ColorKind, zs.colors, Ms, qs.map((ss => [ss.vertexData.colors, ss.transform]))), (void 0 !== zs.hasVertexAlpha || qs.some((ss => void 0 !== ss.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = zs.hasVertexAlpha || qs.some((ss => ss.vertexData.hasVertexAlpha))), as && (yield)), zs.matricesIndices && (this.matricesIndices = ss._MergeElement(Ys.g.MatricesIndicesKind, zs.matricesIndices, Ms, qs.map((ss => [ss.vertexData.matricesIndices, ss.transform]))), as && (yield)), zs.matricesWeights && (this.matricesWeights = ss._MergeElement(Ys.g.MatricesWeightsKind, zs.matricesWeights, Ms, qs.map((ss => [ss.vertexData.matricesWeights, ss.transform]))), as && (yield)), zs.matricesIndicesExtra && (this.matricesIndicesExtra = ss._MergeElement(Ys.g.MatricesIndicesExtraKind, zs.matricesIndicesExtra, Ms, qs.map((ss => [ss.vertexData.matricesIndicesExtra, ss.transform]))), as && (yield)), zs.matricesWeightsExtra && (this.matricesWeightsExtra = ss._MergeElement(Ys.g.MatricesWeightsExtraKind, zs.matricesWeightsExtra, Ms, qs.map((ss => [ss.vertexData.matricesWeightsExtra, ss.transform])))), this
        }
        static _MergeElement(Ms, qs, Ps, as) {
          const bs = as.filter((ss => null !== ss[0] && void 0 !== ss[0]));
          if (!qs && 0 == bs.length) return qs;
          if (!qs) return this._MergeElement(Ms, bs[0][0], bs[0][1], bs.slice(1));
          const gs = bs.reduce(((ss, Ms) => ss + Ms[0].length), qs.length),
            vs = Ms === Ys.g.PositionKind ? ss._TransformVector3Coordinates : Ms === Ys.g.NormalKind ? ss._TransformVector3Normals : Ms === Ys.g.TangentKind ? ss._TransformVector4Normals : () => {};
          if (qs instanceof Float32Array) {
            const ss = new Float32Array(gs);
            ss.set(qs), Ps && vs(ss, Ps, 0, qs.length);
            let Ms = qs.length;
            for (const [qs, Ps] of bs) ss.set(qs, Ms), Ps && vs(ss, Ps, Ms, qs.length), Ms += qs.length;
            return ss
          } {
            const ss = new Array(gs);
            for (let Ps = 0; Ps < qs.length; Ps++) ss[Ps] = qs[Ps];
            Ps && vs(ss, Ps, 0, qs.length);
            let Ms = qs.length;
            for (const [qs, Ps] of bs) {
              for (let Ps = 0; Ps < qs.length; Ps++) ss[Ms + Ps] = qs[Ps];
              Ps && vs(ss, Ps, Ms, qs.length), Ms += qs.length
            }
            return ss
          }
        }
        _validate() {
          if (!this.positions) throw new Xs.h("Positions are required", Xs.f.MeshInvalidPositionsError);
          const ss = (ss, Ms) => {
              const qs = (0, Ys.f)(ss);
              if (Ms.length % qs !== 0) throw new Error("The " + ss + "s array count must be a multiple of " + qs);
              return Ms.length / qs
            },
            Ms = ss(Ys.g.PositionKind, this.positions),
            qs = (qs, Ps) => {
              const as = ss(qs, Ps);
              if (as !== Ms) throw new Error("The " + qs + "s element count (" + as + ") does not match the positions count (" + Ms + ")")
            };
          this.normals && qs(Ys.g.NormalKind, this.normals), this.tangents && qs(Ys.g.TangentKind, this.tangents), this.uvs && qs(Ys.g.UVKind, this.uvs), this.uvs2 && qs(Ys.g.UV2Kind, this.uvs2), this.uvs3 && qs(Ys.g.UV3Kind, this.uvs3), this.uvs4 && qs(Ys.g.UV4Kind, this.uvs4), this.uvs5 && qs(Ys.g.UV5Kind, this.uvs5), this.uvs6 && qs(Ys.g.UV6Kind, this.uvs6), this.colors && qs(Ys.g.ColorKind, this.colors), this.matricesIndices && qs(Ys.g.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && qs(Ys.g.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && qs(Ys.g.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && qs(Ys.g.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const Ms = this.serialize();
          return ss.Parse(Ms)
        }
        serialize() {
          const ss = {};
          if (this.positions && (ss.positions = Array.from(this.positions)), this.normals && (ss.normals = Array.from(this.normals)), this.tangents && (ss.tangents = Array.from(this.tangents)), this.uvs && (ss.uvs = Array.from(this.uvs)), this.uvs2 && (ss.uvs2 = Array.from(this.uvs2)), this.uvs3 && (ss.uvs3 = Array.from(this.uvs3)), this.uvs4 && (ss.uvs4 = Array.from(this.uvs4)), this.uvs5 && (ss.uvs5 = Array.from(this.uvs5)), this.uvs6 && (ss.uvs6 = Array.from(this.uvs6)), this.colors && (ss.colors = Array.from(this.colors), ss.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (ss.matricesIndices = Array.from(this.matricesIndices), ss.matricesIndicesExpanded = !0), this.matricesWeights && (ss.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (ss.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), ss.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (ss.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), ss.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            ss.materialInfos = [];
            for (const Ms of this.materialInfos) {
              const qs = {
                indexStart: Ms.indexStart,
                indexCount: Ms.indexCount,
                materialIndex: Ms.materialIndex,
                verticesStart: Ms.verticesStart,
                verticesCount: Ms.verticesCount
              };
              ss.materialInfos.push(qs)
            }
          }
          return ss
        }
        static ExtractFromMesh(Ms, qs, Ps) {
          return ss._ExtractFrom(Ms, qs, Ps)
        }
        static ExtractFromGeometry(Ms, qs, Ps) {
          return ss._ExtractFrom(Ms, qs, Ps)
        }
        static _ExtractFrom(Ms, qs, Ps) {
          const as = new ss;
          if (Ms.isVerticesDataPresent(Ys.g.PositionKind) && (as.positions = Ms.getVerticesData(Ys.g.PositionKind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.NormalKind) && (as.normals = Ms.getVerticesData(Ys.g.NormalKind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.TangentKind) && (as.tangents = Ms.getVerticesData(Ys.g.TangentKind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.UVKind) && (as.uvs = Ms.getVerticesData(Ys.g.UVKind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.UV2Kind) && (as.uvs2 = Ms.getVerticesData(Ys.g.UV2Kind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.UV3Kind) && (as.uvs3 = Ms.getVerticesData(Ys.g.UV3Kind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.UV4Kind) && (as.uvs4 = Ms.getVerticesData(Ys.g.UV4Kind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.UV5Kind) && (as.uvs5 = Ms.getVerticesData(Ys.g.UV5Kind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.UV6Kind) && (as.uvs6 = Ms.getVerticesData(Ys.g.UV6Kind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.ColorKind)) {
            const ss = Ms.geometry || Ms,
              bs = ss.getVertexBuffer(Ys.g.ColorKind),
              gs = ss.getVerticesData(Ys.g.ColorKind, qs, Ps);
            if (3 === bs.getSize()) {
              const ss = new Float32Array(4 * gs.length / 3);
              for (let Ms = 0, qs = 0; Ms < gs.length; Ms += 3, qs += 4) ss[qs] = gs[Ms], ss[qs + 1] = gs[Ms + 1], ss[qs + 2] = gs[Ms + 2], ss[qs + 3] = 1;
              as.colors = ss
            } else {
              if (4 !== bs.getSize()) throw new Error(`Unexpected number of color components: ${bs.getSize()}`);
              as.colors = gs
            }
          }
          return Ms.isVerticesDataPresent(Ys.g.MatricesIndicesKind) && (as.matricesIndices = Ms.getVerticesData(Ys.g.MatricesIndicesKind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.MatricesWeightsKind) && (as.matricesWeights = Ms.getVerticesData(Ys.g.MatricesWeightsKind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.MatricesIndicesExtraKind) && (as.matricesIndicesExtra = Ms.getVerticesData(Ys.g.MatricesIndicesExtraKind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.MatricesWeightsExtraKind) && (as.matricesWeightsExtra = Ms.getVerticesData(Ys.g.MatricesWeightsExtraKind, qs, Ps)), as.indices = Ms.Mgs(qs, Ps), as
        }
        static CreateRibbon(ss) {
          throw (0, bs.m)("ribbonBuilder")
        }
        static CreateBox(ss) {
          throw (0, bs.m)("boxBuilder")
        }
        static CreateTiledBox(ss) {
          throw (0, bs.m)("tiledBoxBuilder")
        }
        static CreateTiledPlane(ss) {
          throw (0, bs.m)("tiledPlaneBuilder")
        }
        static CreateSphere(ss) {
          throw (0, bs.m)("sphereBuilder")
        }
        static CreateCylinder(ss) {
          throw (0, bs.m)("cylinderBuilder")
        }
        static CreateTorus(ss) {
          throw (0, bs.m)("torusBuilder")
        }
        static CreateLineSystem(ss) {
          throw (0, bs.m)("linesBuilder")
        }
        static CreateDashedLines(ss) {
          throw (0, bs.m)("linesBuilder")
        }
        static CreateGround(ss) {
          throw (0, bs.m)("groundBuilder")
        }
        static CreateTiledGround(ss) {
          throw (0, bs.m)("groundBuilder")
        }
        static CreateGroundFromHeightMap(ss) {
          throw (0, bs.m)("groundBuilder")
        }
        static CreatePlane(ss) {
          throw (0, bs.m)("planeBuilder")
        }
        static CreateDisc(ss) {
          throw (0, bs.m)("discBuilder")
        }
        static CreatePolygon(ss, Ms, qs, Ps, as, Ys, gs) {
          throw (0, bs.m)("polygonBuilder")
        }
        static CreateIcoSphere(ss) {
          throw (0, bs.m)("icoSphereBuilder")
        }
        static CreatePolyhedron(ss) {
          throw (0, bs.m)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || as.l.Up();
          throw (0, bs.m)("capsuleBuilder")
        }
        static CreateTorusKnot(ss) {
          throw (0, bs.m)("torusKnotBuilder")
        }
        static ComputeNormals(ss, Ms, qs, Ps) {
          let Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs = !1,
            Ss = !1,
            ps = !1,
            Hs = !1,
            Ks = 1,
            ns = 0,
            Is = null;
          Ps && (cs = !!Ps.facetNormals, Ss = !!Ps.facetPositions, ps = !!Ps.facetPartitioning, Ks = !0 === Ps.useRightHandedSystem ? -1 : 1, ns = Ps.ratio || 0, Hs = !!Ps.depthSort, Is = Ps.distanceTo, Hs && void 0 === Is && (Is = as.l.Zero()));
          let ks = 0,
            xs = 0,
            Ls = 0,
            Ts = 0;
          for (ps && Ps && Ps.bbSize && (ks = Ps.subDiv.X * ns / Ps.bbSize.x, xs = Ps.subDiv.Y * ns / Ps.bbSize.y, Ls = Ps.subDiv.Z * ns / Ps.bbSize.z, Ts = Ps.subDiv.max * Ps.subDiv.max, Ps.facetPartitioning.length = 0), Ys = 0; Ys < ss.length; Ys++) qs[Ys] = 0;
          const ls = Ms.length / 3 | 0;
          for (Ys = 0; Ys < ls; Ys++) {
            if (is = 3 * Ms[3 * Ys], Ds = is + 1, ts = is + 2, Gs = 3 * Ms[3 * Ys + 1], Zs = Gs + 1, Us = Gs + 2, Qs = 3 * Ms[3 * Ys + 2], Ws = Qs + 1, Es = Qs + 2, bs = ss[is] - ss[Gs], gs = ss[Ds] - ss[Zs], vs = ss[ts] - ss[Us], Fs = ss[Qs] - ss[Gs], zs = ss[Ws] - ss[Zs], Xs = ss[Es] - ss[Us], ds = Ks * (gs * Xs - vs * zs), os = Ks * (vs * Fs - bs * Xs), Bs = Ks * (bs * zs - gs * Fs), Os = Math.sqrt(ds * ds + os * os + Bs * Bs), Os = 0 === Os ? 1 : Os, ds /= Os, os /= Os, Bs /= Os, cs && Ps && (Ps.facetNormals[Ys].x = ds, Ps.facetNormals[Ys].y = os, Ps.facetNormals[Ys].z = Bs), Ss && Ps && (Ps.facetPositions[Ys].x = (ss[is] + ss[Gs] + ss[Qs]) / 3, Ps.facetPositions[Ys].y = (ss[Ds] + ss[Zs] + ss[Ws]) / 3, Ps.facetPositions[Ys].z = (ss[ts] + ss[Us] + ss[Es]) / 3), ps && Ps) {
              const Ms = Math.floor((Ps.facetPositions[Ys].x - Ps.bInfo.minimum.x * ns) * ks),
                qs = Math.floor((Ps.facetPositions[Ys].y - Ps.bInfo.minimum.y * ns) * xs),
                as = Math.floor((Ps.facetPositions[Ys].z - Ps.bInfo.minimum.z * ns) * Ls),
                bs = Math.floor((ss[is] - Ps.bInfo.minimum.x * ns) * ks),
                gs = Math.floor((ss[Ds] - Ps.bInfo.minimum.y * ns) * xs),
                vs = Math.floor((ss[ts] - Ps.bInfo.minimum.z * ns) * Ls),
                Fs = Math.floor((ss[Gs] - Ps.bInfo.minimum.x * ns) * ks),
                zs = Math.floor((ss[Zs] - Ps.bInfo.minimum.y * ns) * xs),
                Xs = Math.floor((ss[Us] - Ps.bInfo.minimum.z * ns) * Ls),
                ds = Math.floor((ss[Qs] - Ps.bInfo.minimum.x * ns) * ks),
                os = Math.floor((ss[Ws] - Ps.bInfo.minimum.y * ns) * xs),
                Bs = Math.floor((ss[Es] - Ps.bInfo.minimum.z * ns) * Ls),
                Os = bs + Ps.subDiv.max * gs + Ts * vs,
                cs = Fs + Ps.subDiv.max * zs + Ts * Xs,
                Ss = ds + Ps.subDiv.max * os + Ts * Bs,
                ps = Ms + Ps.subDiv.max * qs + Ts * as;
              Ps.facetPartitioning[ps] = Ps.facetPartitioning[ps] ? Ps.facetPartitioning[ps] : [], Ps.facetPartitioning[Os] = Ps.facetPartitioning[Os] ? Ps.facetPartitioning[Os] : [], Ps.facetPartitioning[cs] = Ps.facetPartitioning[cs] ? Ps.facetPartitioning[cs] : [], Ps.facetPartitioning[Ss] = Ps.facetPartitioning[Ss] ? Ps.facetPartitioning[Ss] : [], Ps.facetPartitioning[Os].push(Ys), cs != Os && Ps.facetPartitioning[cs].push(Ys), Ss != cs && Ss != Os && Ps.facetPartitioning[Ss].push(Ys), ps != Os && ps != cs && ps != Ss && Ps.facetPartitioning[ps].push(Ys)
            }
            if (Hs && Ps && Ps.facetPositions) {
              const ss = Ps.depthSortedFacets[Ys];
              ss.ind = 3 * Ys, ss.sqDistance = as.l.DistanceSquared(Ps.facetPositions[Ys], Is)
            }
            qs[is] += ds, qs[Ds] += os, qs[ts] += Bs, qs[Gs] += ds, qs[Zs] += os, qs[Us] += Bs, qs[Qs] += ds, qs[Ws] += os, qs[Es] += Bs
          }
          for (Ys = 0; Ys < qs.length / 3; Ys++) ds = qs[3 * Ys], os = qs[3 * Ys + 1], Bs = qs[3 * Ys + 2], Os = Math.sqrt(ds * ds + os * os + Bs * Bs), Os = 0 === Os ? 1 : Os, ds /= Os, os /= Os, Bs /= Os, qs[3 * Ys] = ds, qs[3 * Ys + 1] = os, qs[3 * Ys + 2] = Bs
        }
        static _ComputeSides(Ms, qs, Ps, Ys, bs, gs, vs) {
          const Fs = Ps.length,
            zs = Ys.length;
          let Xs, ds;
          switch (Ms = Ms || ss.DEFAULTSIDE) {
            case ss.FRONTSIDE:
              break;
            case ss.BACKSIDE:
              for (Xs = 0; Xs < Fs; Xs += 3) {
                const ss = Ps[Xs];
                Ps[Xs] = Ps[Xs + 2], Ps[Xs + 2] = ss
              }
              for (ds = 0; ds < zs; ds++) Ys[ds] = -Ys[ds];
              break;
            case ss.DOUBLESIDE: {
              const ss = qs.length,
                Ms = ss / 3;
              for (let Ps = 0; Ps < ss; Ps++) qs[ss + Ps] = qs[Ps];
              for (Xs = 0; Xs < Fs; Xs += 3) Ps[Xs + Fs] = Ps[Xs + 2] + Ms, Ps[Xs + 1 + Fs] = Ps[Xs + 1] + Ms, Ps[Xs + 2 + Fs] = Ps[Xs] + Ms;
              for (ds = 0; ds < zs; ds++) Ys[zs + ds] = -Ys[ds];
              const os = bs.length;
              let Bs;
              for (Bs = 0; Bs < os; Bs++) bs[Bs + os] = bs[Bs];
              for (gs = gs || new as.o(0, 0, 1, 1), vs = vs || new as.o(0, 0, 1, 1), Bs = 0, Xs = 0; Xs < os / 2; Xs++) bs[Bs] = gs.x + (gs.z - gs.x) * bs[Bs], bs[Bs + 1] = gs.y + (gs.w - gs.y) * bs[Bs + 1], bs[Bs + os] = vs.x + (vs.z - vs.x) * bs[Bs + os], bs[Bs + os + 1] = vs.y + (vs.w - vs.y) * bs[Bs + os + 1], Bs += 2;
              break
            }
          }
        }
        static Parse(Ms) {
          const qs = new ss,
            Ps = Ms.positions;
          Ps && qs.set(Ps, Ys.g.PositionKind);
          const as = Ms.normals;
          as && qs.set(as, Ys.g.NormalKind);
          const bs = Ms.tangents;
          bs && qs.set(bs, Ys.g.TangentKind);
          const vs = Ms.uvs;
          vs && qs.set(vs, Ys.g.UVKind);
          const Fs = Ms.uvs2;
          Fs && qs.set(Fs, Ys.g.UV2Kind);
          const zs = Ms.uvs3;
          zs && qs.set(zs, Ys.g.UV3Kind);
          const Xs = Ms.uvs4;
          Xs && qs.set(Xs, Ys.g.UV4Kind);
          const ds = Ms.uvs5;
          ds && qs.set(ds, Ys.g.UV5Kind);
          const Bs = Ms.uvs6;
          Bs && qs.set(Bs, Ys.g.UV6Kind);
          const Os = Ms.colors;
          Os && (qs.set(gs.f.CheckColors4(Os, Ps.length / 3), Ys.g.ColorKind), void 0 !== Ms.hasVertexAlpha && (qs.hasVertexAlpha = Ms.hasVertexAlpha));
          const is = Ms.matricesIndices;
          is && qs.set(is, Ys.g.MatricesIndicesKind);
          const Ds = Ms.matricesWeights;
          Ds && qs.set(Ds, Ys.g.MatricesWeightsKind);
          const ts = Ms.indices;
          ts && (qs.indices = ts);
          const Gs = Ms.materialInfos;
          if (Gs) {
            qs.materialInfos = [];
            for (const ss of Gs) {
              const Ms = new os;
              Ms.indexCount = ss.indexCount, Ms.indexStart = ss.indexStart, Ms.verticesCount = ss.verticesCount, Ms.verticesStart = ss.verticesStart, Ms.materialIndex = ss.materialIndex, qs.materialInfos.push(Ms)
            }
          }
          return qs
        }
        static ImportVertexData(Ms, qs) {
          const Ps = ss.Parse(Ms);
          qs.setAllVerticesData(Ps, Ms.updatable)
        }
      }, (() => {
        const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Ms = [Fs.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], qs = [Fs.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Bs = [Fs.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Os = [Fs.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Ps.i)(ss, null, Ms, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector3Coordinates" in ss,
            get: ss => ss._TransformVector3Coordinates
          },
          metadata: as
        }, null, is), (0, Ps.i)(ss, null, qs, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector3Normals" in ss,
            get: ss => ss._TransformVector3Normals
          },
          metadata: as
        }, null, is), (0, Ps.i)(ss, null, Bs, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector4Normals" in ss,
            get: ss => ss._TransformVector4Normals
          },
          metadata: as
        }, null, is), (0, Ps.i)(ss, null, Os, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: ss => "_FlipFaces" in ss,
            get: ss => ss._FlipFaces
          },
          metadata: as
        }, null, is), as && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: as
        })
      })(), ss.FRONTSIDE = ((0, Ps.m)(ss, is), 0), ss.BACKSIDE = 1, ss.DOUBLESIDE = 2, ss.DEFAULTSIDE = 0, ss._UniqueIdGenerator = 0, ss
    })()
  },
  44018: (ss, Ms, qs) => {
    var Ps = qs(40067),
      as = qs(41789),
      Ys = qs(43846),
      bs = qs(43943),
      gs = qs(43680);
    const vs = "bakedVertexAnimationSettingsInstanced";

    function Fs(ss) {
      const Ms = ss.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return Ms instanceof Float32Array || Ms instanceof Uint16Array
    }

    function zs(ss, Ms, qs, Ps) {
      qs.lqs(Number.POSITIVE_INFINITY), Ps.lqs(Number.NEGATIVE_INFINITY);
      for (let as = 0; as < 3 * Ms; as += 3) {
        const Ms = ss[as],
          Ys = ss[as + 1],
          bs = ss[as + 2];
        Ms < qs.x && (qs.x = Ms), Ys < qs.y && (qs.y = Ys), bs < qs.z && (qs.z = bs), Ms > Ps.x && (Ps.x = Ms), Ys > Ps.y && (Ps.y = Ys), bs > Ps.z && (Ps.z = bs)
      }
    }

    function Xs(ss, Ms, qs) {
      qs && (ss.x -= ss.x * qs.x + qs.y, ss.y -= ss.y * qs.x + qs.y, ss.z -= ss.z * qs.x + qs.y, Ms.x += Ms.x * qs.x + qs.y, Ms.y += Ms.y * qs.x + qs.y, Ms.z += Ms.z * qs.x + qs.y)
    }

    function ds(ss, Ms, qs, as, Ys) {
      const bs = Ps.i.uB[7],
        gs = Ps.i.uB[8];
      for (let vs = 0; vs < 2; ++vs)
        for (let Fs = 0; Fs < 2; ++Fs)
          for (let zs = 0; zs < 2; ++zs) bs.set(vs ? Ms.x : ss.x, Fs ? Ms.y : ss.y, zs ? Ms.z : ss.z), Ps.l.TransformCoordinatesToRef(bs, qs, gs), as.minimizeInPlace(gs), Ys.maximizeInPlace(gs)
    }

    function os(ss, Ms, qs, as, Ys) {
      const bs = Ps.i.uB[7];
      for (let gs = 0; gs < 3 * Ms; gs += 3) Ps.l.TransformCoordinatesFromFloatsToRef(ss[gs], ss[gs + 1], ss[gs + 2], qs, bs), as.minimizeInPlace(bs), Ys.maximizeInPlace(bs)
    }
    let Bs = !1;
    Bs || (Bs = !0, bs.b.prototype.thinInstanceAdd = function(ss) {
      let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.kN().hB().getCaps().instancedArrays) return as.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(ss) ? ss.length : 1);
      const qs = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(ss))
        for (let Ps = 0; Ps < ss.length; ++Ps) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss[Ps], Ps === ss.length - 1 && Ms);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss, Ms);
      return qs
    }, bs.b.prototype.thinInstanceAddSelf = function() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(Ps.c.IdentityReadOnly, ss)
    }, bs.b.prototype.thinInstanceRegisterAttribute = function(ss, Ms) {
      ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind), this.removeVerticesData(ss), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ss] = Ms, this._userThinInstanceBuffersStorage.sizes[ss] = Ms * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[ss] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[ss]), this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new gs.g(this.hB(), this._userThinInstanceBuffersStorage.data[ss], ss, !0, !1, Ms, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss])
    }, bs.b.prototype.thinInstanceSetMatrixAt = function(ss, Ms) {
      let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || ss >= this._thinInstanceDataStorage.instancesCount) return !1;
      const Ps = this._thinInstanceDataStorage.matrixData;
      return Ms.copyToArray(Ps, 16 * ss), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[ss] = Ms), qs && (this.MPs("matrix"), this.wB || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, bs.b.prototype.thinInstanceSetAttributeAt = function(ss, Ms, qs) {
      let Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[ss] || Ms >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(ss, 0), this._userThinInstanceBuffersStorage.data[ss].set(qs, Ms * this._userThinInstanceBuffersStorage.strides[ss]), Ps && this.MPs(ss), !0)
    }, Object.defineProperty(bs.b.prototype, "eqs", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(ss) {
        const Ms = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        ss <= (Ms ? Ms.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = ss)
      },
      enumerable: !0,
      configurable: !0
    }), bs.b.prototype._thinInstanceCreateMatrixBuffer = function(ss, Ms) {
      let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Ps = new gs.d(this.hB(), Ms, !qs, 16, !1, !0);
      for (let as = 0; as < 4; as++) this.setVerticesBuffer(Ps.createVertexBuffer(ss + as, 4 * as, 4));
      return Ps
    }, bs.b.prototype.bPs = function(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (qs = qs || 16, "matrix" === ss) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Ms ? Ms.length : 32 * qs, this._thinInstanceDataStorage.matrixData = Ms, this._thinInstanceDataStorage.worldMatrices = null, null !== Ms ? (this._thinInstanceDataStorage.instancesCount = Ms.length / qs, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Ms, Ps), this.wB || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.wB || this.refreshBoundingInfo());
      else if ("previousMatrix" === ss) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = Ms, null !== Ms && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Ms, Ps));
      else if ("splatIndex" === ss && Ms) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = Ms.length / qs, this._userThinInstanceBuffersStorage.data[ss] = Ms, this._userThinInstanceBuffersStorage.strides[ss] = qs, this._userThinInstanceBuffersStorage.sizes[ss] = Ms.length;
        const Ps = new gs.d(this.hB(), Ms, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = Ps;
        for (let Ms = 0; Ms < 4; Ms++) this.setVerticesBuffer(Ps.createVertexBuffer(ss + Ms, 4 * Ms, 4))
      } else ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind), null === Ms ? this._userThinInstanceBuffersStorage?.data[ss] && (this.removeVerticesData(ss), delete this._userThinInstanceBuffersStorage.data[ss], delete this._userThinInstanceBuffersStorage.strides[ss], delete this._userThinInstanceBuffersStorage.sizes[ss], delete this._userThinInstanceBuffersStorage.vertexBuffers[ss]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[ss] = Ms, this._userThinInstanceBuffersStorage.strides[ss] = qs, this._userThinInstanceBuffersStorage.sizes[ss] = Ms.length, this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new gs.g(this.hB(), Ms, ss, !Ps, !1, qs, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
    }, bs.b.prototype.MPs = function(ss) {
      "matrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === ss ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[ss], 0, this._thinInstanceDataStorage.instancesCount) : (ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[ss].isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._userThinInstanceBuffersStorage.vertexBuffers[ss].updateDirectly(this._userThinInstanceBuffersStorage.data[ss], 0)))
    }, bs.b.prototype.thinInstancePartialBufferUpdate = function(ss, Ms, qs) {
      if ("matrix" === ss) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof Ms ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * qs * Float32Array.BYTES_PER_ELEMENT, 16 * Ms), 16 * qs) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(Ms, qs));
      else if (ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss]) {
        const Ps = this._userThinInstanceBuffersStorage.vertexBuffers[ss];
        if ("number" === typeof Ms) {
          const Ps = new Float32Array(this._userThinInstanceBuffersStorage.data[ss].buffer, this._userThinInstanceBuffersStorage.data[ss].byteOffset + qs * this._userThinInstanceBuffersStorage.strides[ss] * Float32Array.BYTES_PER_ELEMENT, Ms * this._userThinInstanceBuffersStorage.strides[ss]);
          this._userThinInstanceBuffersStorage.vertexBuffers[ss].updateDirectly(Ps, qs * this._userThinInstanceBuffersStorage.strides[ss])
        } else Ps.updateDirectly(Ms, qs)
      }
    }, bs.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const ss = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let Ms = 0; Ms < this._thinInstanceDataStorage.instancesCount; ++Ms) this._thinInstanceDataStorage.worldMatrices[Ms] = Ps.c.FromArray(ss, 16 * Ms)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, bs.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const bs = this._thinInstanceDataStorage.boundingVectors;
      if (ss || !this.rawBoundingInfo) {
        if (bs.length = 0, as && function(ss, Ms, qs) {
            const as = ss._userThinInstanceBuffersStorage,
              bs = as?.data[vs],
              Bs = as?.strides[vs];
            if (!bs || !Bs || Bs < 4 || !Fs(ss)) return !1;
            const Os = ss._thinInstanceDataStorage.matrixData;
            if (!Os) return !1;
            const is = {},
              Ds = Ps.i.Vector4[0],
              ts = Ps.i.uB[1],
              Gs = Ps.i.uB[2],
              Zs = Ps.i.uB[3],
              Us = Ps.i.uB[4],
              Qs = Ps.i.uB[5],
              Ws = Ps.i.uB[6],
              Es = Ps.i.Matrix[2],
              cs = ss.geometry ? ss.geometry.boundingBias : null,
              Ss = ss.getTotalVertices();
            ts.lqs(Number.POSITIVE_INFINITY), Gs.lqs(Number.NEGATIVE_INFINITY), Zs.lqs(Number.POSITIVE_INFINITY), Us.lqs(Number.NEGATIVE_INFINITY);
            for (let Ys = 0; Ys < ss._thinInstanceDataStorage.instancesCount; ++Ys) {
              const Ms = Ys * Bs;
              Ds.set(bs[Ms], bs[Ms + 1], bs[Ms + 2], bs[Ms + 3]);
              const as = ss._getData({
                applyMorph: qs,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: Ds,
                updatePositionsArray: !1,
                cache: is
              }, null, gs.g.PositionKind);
              if (!as) return !1;
              zs(as, Ss, Qs, Ws), Xs(Qs, Ws, cs), ts.minimizeInPlace(Qs), Gs.maximizeInPlace(Ws), Ps.c.FromArrayToRef(Os, 16 * Ys, Es), cs ? ds(Qs, Ws, Es, Zs, Us) : os(as, Ss, Es, Zs, Us)
            }
            return !(!isFinite(ts.x) || !isFinite(Zs.x)) && (ss.mw().reConstruct(Zs, Us), ss.rawBoundingInfo = new Ys.d(ts, Gs), function(ss, Ms) {
              ss.length = 0;
              for (let qs = 0; qs < Ms.boundingBox.vectors.length; ++qs) ss.push(Ms.boundingBox.vectors[qs].clone())
            }(Ms, ss.rawBoundingInfo), ss._updateBoundingInfo(), !0)
          }(this, bs, qs)) return;
        as && this.bakedVertexAnimationManager?.isEnabled && Fs(this) ? this.refreshBoundingInfo({
          applySkeleton: Ms,
          applyMorph: qs,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(Ms, qs);
        const ss = this.mw();
        this.rawBoundingInfo = new Ys.d(ss.minimum, ss.maximum)
      }
      const Bs = this.mw(),
        Os = this._thinInstanceDataStorage.matrixData;
      if (0 === bs.length)
        for (let Ps = 0; Ps < Bs.boundingBox.vectors.length; ++Ps) bs.push(Bs.boundingBox.vectors[Ps].clone());
      Ps.i.uB[0].lqs(Number.POSITIVE_INFINITY), Ps.i.uB[1].lqs(Number.NEGATIVE_INFINITY);
      for (let Ys = 0; Ys < this._thinInstanceDataStorage.instancesCount; ++Ys) {
        Ps.c.FromArrayToRef(Os, 16 * Ys, Ps.i.Matrix[0]);
        for (let ss = 0; ss < bs.length; ++ss) Ps.l.TransformCoordinatesToRef(bs[ss], Ps.i.Matrix[0], Ps.i.uB[2]), Ps.i.uB[0].minimizeInPlace(Ps.i.uB[2]), Ps.i.uB[1].maximizeInPlace(Ps.i.uB[2])
      }
      Bs.reConstruct(Ps.i.uB[0], Ps.i.uB[1]), this._updateBoundingInfo()
    }, bs.b.prototype._thinInstanceRecreateBuffer = function(ss) {
      let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === ss ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Ms)) : "previousMatrix" === ss ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, Ms)) : (ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[ss]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new gs.g(this.hB(), this._userThinInstanceBuffersStorage.data[ss], ss, !Ms, !1, this._userThinInstanceBuffersStorage.strides[ss], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
    }, bs.b.prototype._thinInstanceUpdateBufferSize = function(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind);
      const qs = "matrix" === ss;
      if (!qs && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[ss])) return;
      const Ps = qs ? 16 : this._userThinInstanceBuffersStorage.strides[ss],
        as = qs ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[ss];
      let Ys = qs ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[ss];
      const bs = (this._thinInstanceDataStorage.instancesCount + Ms) * Ps;
      let vs = as;
      for (; vs < bs;) vs *= 2;
      if (!Ys || as != vs) {
        if (Ys) {
          const ss = new Float32Array(vs);
          ss.set(Ys, 0), Ys = ss
        } else Ys = new Float32Array(vs);
        qs ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Ys, !1), this._thinInstanceDataStorage.matrixData = Ys, this._thinInstanceDataStorage.matrixBufferSize = vs, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Ys, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[ss]?.dispose(), this._userThinInstanceBuffersStorage.data[ss] = Ys, this._userThinInstanceBuffersStorage.sizes[ss] = vs, this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new gs.g(this.hB(), Ys, ss, !0, !1, Ps, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
      }
    }, bs.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, bs.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  43974: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ts,
      c: () => Os
    });
    var Ps, as, Ys, bs, gs = qs(43529),
      vs = qs(43533),
      Fs = qs(43552),
      zs = qs(40093),
      Xs = qs(40067),
      ds = qs(43753),
      os = qs(40115),
      Bs = qs(43408);
    let Os = (() => {
      var ss;
      let Ms, qs, Ps, as, Ys, bs, os, Bs, Os, is = ds.c,
        Ds = [],
        ts = [],
        Gs = [],
        Zs = [],
        Us = [],
        Qs = [],
        Ws = [],
        Es = [],
        cs = [],
        Ss = [],
        ps = [],
        Hs = [],
        Ks = [],
        ns = [],
        Is = [],
        ks = [],
        xs = [],
        Ls = [];
      return ss = class extends is {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(Ms) {
          this._billboardMode !== Ms && (this._billboardMode = Ms, this._cache.useBillboardPosition = 0 !== (this._billboardMode & ss.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(ss) {
          this._infiniteDistance !== ss && (this._infiniteDistance = ss)
        }
        constructor(Ms) {
          let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(Ms, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Xs.l(0, 0, 1), this._up = new Xs.l(0, 1, 0), this._right = new Xs.l(1, 0, 0), this._position = (0, gs.m)(this, Ds, Xs.l.Zero()), this._rotation = ((0, gs.m)(this, ts), (0, gs.m)(this, Gs, Xs.l.Zero())), this._rotationQuaternion = ((0, gs.m)(this, Zs), (0, gs.m)(this, Us, null)), this._scaling = ((0, gs.m)(this, Qs), (0, gs.m)(this, Ws, Xs.l.One())), this._transformToBoneReferal = ((0, gs.m)(this, Es), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, gs.m)(this, cs, ss.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, gs.m)(this, Ss), (0, gs.m)(this, ps, 1)), this._infiniteDistance = ((0, gs.m)(this, Hs), (0, gs.m)(this, Ks, !1)), this.ignoreNonUniformScaling = ((0, gs.m)(this, ns), (0, gs.m)(this, Is, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, gs.m)(this, ks), (0, gs.m)(this, xs, !1)), this._poseMatrix = ((0, gs.m)(this, Ls), null), this._localMatrix = Xs.c.Zero(), this._usePivotMatrix = !1, this._absolutePosition = Xs.l.Zero(), this._absoluteScaling = Xs.l.Zero(), this._absoluteRotationQuaternion = Xs.f.Identity(), this._pivotMatrix = Xs.c.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new zs.d, this._nonUniformScaling = !1, qs && this.kN().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(ss) {
          this._position = ss, this._markAsDirtyInternal()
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
        set rotation(ss) {
          this._rotation = ss, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get oX() {
          return this._scaling
        }
        set oX(ss) {
          this._scaling = ss, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(ss) {
          this._rotationQuaternion = ss, ss && this._rotation.lqs(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return Xs.l.TransformNormalFromFloatsToRef(0, 0, this.kN().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return Xs.l.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return Xs.l.TransformNormalFromFloatsToRef(this.kN().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(ss) {
          return this._poseMatrix ? (this._poseMatrix.uL(ss), this) : (this._poseMatrix = ss.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = Xs.c.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const Ms = this._cache;
          return this._billboardMode === Ms.billboardMode && this._billboardMode === ss.BILLBOARDMODE_NONE && (!Ms.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const ss = this._cache;
          ss.localMatrixUpdated = !1, ss.billboardMode = -1, ss.infiniteDistance = !1, ss.useBillboardPosition = !1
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
        setPreTransformMatrix(ss) {
          return this.setPivotMatrix(ss, !1)
        }
        setPivotMatrix(ss) {
          let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.uL(ss), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = Ms, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = Xs.c.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            Ms = arguments.length > 1 ? arguments[1] : void 0,
            qs = arguments.length > 2 ? arguments[2] : void 0;
          const Ps = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0);
          Ps && qs && qs(this, Ps);
          for (const as of this.getChildTransformNodes(!0)) as.instantiateHierarchy(Ps, Ms, qs);
          return Ps
        }
        oV() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.lqs(0), this._rotationQuaternion = this._rotationQuaternion || Xs.f.Identity(), ss.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = ss, this._absolutePosition.BPs(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get Tzs() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(ss) {
          if (!ss) return this;
          let Ms, qs, Ps;
          if (void 0 === ss.x) {
            if (arguments.length < 3) return this;
            Ms = arguments[0], qs = arguments[1], Ps = arguments[2]
          } else Ms = ss.x, qs = ss.y, Ps = ss.z;
          if (this.parent) {
            const ss = Xs.i.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(ss), Xs.l.TransformCoordinatesFromFloatsToRef(Ms, qs, Ps, ss, this.position)
          } else this.position.x = Ms, this.position.y = qs, this.position.z = Ps;
          return this._absolutePosition.uL(ss), this
        }
        setPositionWithLocalVector(ss) {
          return this.computeWorldMatrix(), this.position = Xs.l.TransformNormal(ss, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const ss = Xs.i.Matrix[0];
          return this._localMatrix.invertToRef(ss), Xs.l.TransformNormal(this.position, ss)
        }
        locallyTranslate(ss) {
          return this.computeWorldMatrix(!0), this.position = Xs.l.TransformCoordinates(ss, this._localMatrix), this
        }
        lookAt(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const bs = ss._LookAtVectorCache,
            gs = 0 === Ys ? this.position : this.getAbsolutePosition();
          if (Ms.subtractToRef(gs, bs), this.setDirection(bs, qs, Ps, as), 1 === Ys && this.parent)
            if (this.rotationQuaternion) {
              const ss = Xs.i.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(ss);
              const Ms = Xs.i.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Ms), Ms.invert(), ss.multiplyToRef(Ms, ss), this.rotationQuaternion.fromRotationMatrix(ss)
            } else {
              const ss = Xs.i.Quaternion[0];
              Xs.f.FromEulerVectorToRef(this.rotation, ss);
              const Ms = Xs.i.Matrix[0];
              ss.toRotationMatrix(Ms);
              const qs = Xs.i.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(qs), qs.invert(), Ms.multiplyToRef(qs, Ms), ss.fromRotationMatrix(Ms), ss.toEulerAnglesToRef(this.rotation)
            } return this
        }
        oMs(ss) {
          const Ms = Xs.l.Zero();
          return this.getDirectionToRef(ss, Ms), Ms
        }
        getDirectionToRef(ss, Ms) {
          return Xs.l.TransformNormalToRef(ss, this.getWorldMatrix(), Ms), this
        }
        setDirection(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const as = -Math.atan2(ss.z, ss.x) + Math.PI / 2,
            Ys = Math.sqrt(ss.x * ss.x + ss.z * ss.z),
            bs = -Math.atan2(ss.y, Ys);
          return this.rotationQuaternion ? Xs.f.RotationYawPitchRollToRef(as + Ms, bs + qs, Ps, this.rotationQuaternion) : (this.rotation.x = bs + qs, this.rotation.y = as + Ms, this.rotation.z = Ps), this
        }
        setPivotPoint(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.kN().getRenderId() && this.computeWorldMatrix(!0);
          const qs = this.getWorldMatrix();
          if (1 == Ms) {
            const Ms = Xs.i.Matrix[0];
            qs.invertToRef(Ms), ss = Xs.l.TransformCoordinates(ss, Ms)
          }
          return this.setPivotMatrix(Xs.c.Translation(-ss.x, -ss.y, -ss.z), !0)
        }
        getPivotPoint() {
          const ss = Xs.l.Zero();
          return this.getPivotPointToRef(ss), ss
        }
        getPivotPointToRef(ss) {
          return ss.x = -this._pivotMatrix.m[12], ss.y = -this._pivotMatrix.m[13], ss.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const ss = Xs.l.Zero();
          return this.getAbsolutePivotPointToRef(ss), ss
        }
        getAbsolutePivotPointToRef(ss) {
          return this.getPivotPointToRef(ss), Xs.l.TransformCoordinatesToRef(ss, this.getWorldMatrix(), ss), this
        }
        dYs(ss) {
          if (this._isDirty) return this;
          if (this._children)
            for (const Ms of this._children) Ms.dYs(ss);
          return super.dYs(ss)
        }
        setParent(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ps = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!Ms && !this.parent) return this;
          const as = Xs.i.Quaternion[0],
            Ys = Xs.i.uB[0],
            bs = Xs.i.uB[1],
            gs = Xs.i.Matrix[1];
          Xs.c.IdentityToRef(gs);
          const vs = Xs.i.Matrix[0];
          this.computeWorldMatrix(!0);
          let Fs = this.rotationQuaternion;
          return Fs || (Fs = ss._TmpRotation, Xs.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Fs)), Xs.c.ComposeToRef(this.oX, Fs, this.position, vs), this.parent && vs.multiplyToRef(this.parent.computeWorldMatrix(!0), vs), Ms && (Ms.computeWorldMatrix(!0).invertToRef(gs), vs.multiplyToRef(gs, vs)), vs.decompose(bs, as, Ys, qs ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.uL(as) : as.toEulerAnglesToRef(this.rotation), this.oX.uL(bs), this.position.uL(Ys), this.parent = Ms, Ps && this.setPivotMatrix(Xs.c.Identity()), this
        }
        addChild(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ss.setParent(this, Ms), this
        }
        removeChild(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ss.parent !== this || ss.setParent(null, Ms), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(ss) {
          return this._nonUniformScaling !== ss && (this._nonUniformScaling = ss, !0)
        }
        attachToBone(ss, Ms) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = Ms, this.parent = ss, ss.getSkeleton().prepare(!0), ss.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = ss ? this._currentParentWhenAttachingToBone : null, this) : (ss && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(Ms, qs, Ps) {
          let as;
          if (Ms.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.lqs(0)), Ps && 0 !== Ps) {
            if (this.parent) {
              const ss = this.parent.getWorldMatrix(),
                Ps = Xs.i.Matrix[0];
              ss.invertToRef(Ps), Ms = Xs.l.TransformNormal(Ms, Ps), ss.determinant() < 0 && (qs *= -1)
            }
            as = Xs.f.RotationAxisToRef(Ms, qs, ss._RotationAxisCache), as.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else as = Xs.f.RotationAxisToRef(Ms, qs, ss._RotationAxisCache), this.rotationQuaternion.multiplyToRef(as, this.rotationQuaternion);
          return this
        }
        rotateAround(ss, Ms, qs) {
          Ms.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Xs.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.lqs(0));
          const Ps = Xs.i.uB[0],
            as = Xs.i.uB[1],
            Ys = Xs.i.uB[2],
            bs = Xs.i.Quaternion[0],
            gs = Xs.i.Matrix[0],
            vs = Xs.i.Matrix[1],
            Fs = Xs.i.Matrix[2],
            zs = Xs.i.Matrix[3];
          return ss.subtractToRef(this.position, Ps), Xs.c.TranslationToRef(Ps.x, Ps.y, Ps.z, gs), Xs.c.TranslationToRef(-Ps.x, -Ps.y, -Ps.z, vs), Xs.c.RotationAxisToRef(Ms, qs, Fs), vs.multiplyToRef(Fs, zs), zs.multiplyToRef(gs, zs), zs.decompose(as, bs, Ys), this.position.addInPlace(Ys), bs.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(ss, Ms, qs) {
          const Ps = ss.scale(Ms);
          if (qs && 0 !== qs) this.setAbsolutePosition(this.getAbsolutePosition().add(Ps));
          else {
            const ss = this.getPositionExpressedInLocalSpace().add(Ps);
            this.setPositionWithLocalVector(ss)
          }
          return this
        }
        addRotation(ss, Ms, qs) {
          let Ps;
          this.rotationQuaternion ? Ps = this.rotationQuaternion : (Ps = Xs.i.Quaternion[1], Xs.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Ps));
          const as = Xs.i.Quaternion[0];
          return Xs.f.RotationYawPitchRollToRef(Ms, ss, qs, as), Ps.multiplyInPlace(as), this.rotationQuaternion || Ps.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== ss.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let Ms = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const Ps = this.kN().getRenderId();
          if (!this._isDirty && !Ms && (this._currentRenderId === Ps || this.isSynchronized())) return this._currentRenderId = Ps, this._worldMatrix;
          qs = qs || this.kN().activeCamera, this._updateCache();
          const as = this._cache;
          as.pivotMatrixUpdated = !1, as.billboardMode = this.billboardMode, as.infiniteDistance = this.infiniteDistance, as.parent = this._parentNode, this._currentRenderId = Ps, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const Ys = this._getEffectiveParent(),
            bs = ss._TmpScaling;
          let gs, vs = this._position;
          if (this._infiniteDistance && !this.parent && qs) {
            const Ms = qs.getWorldMatrix().m;
            vs = ss._TmpTranslation, vs.BPs(this._position.x + Ms[12], this._position.y + Ms[13], this._position.z + Ms[14])
          }
          if (bs.BPs(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, gs = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Xs.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.BPs(0, 0, 0))
            }
          } else gs = ss._TmpRotation, Xs.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, gs);
          if (this._usePivotMatrix) {
            const ss = Xs.i.Matrix[1];
            Xs.c.ScalingToRef(bs.x, bs.y, bs.z, ss);
            const Ms = Xs.i.Matrix[0];
            gs.toRotationMatrix(Ms), this._pivotMatrix.multiplyToRef(ss, Xs.i.Matrix[4]), Xs.i.Matrix[4].multiplyToRef(Ms, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(vs.x, vs.y, vs.z)
          } else Xs.c.ComposeToRef(bs, gs, vs, this._localMatrix);
          if (Ys && Ys.getWorldMatrix) {
            if (Ms && Ys.computeWorldMatrix(Ms), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const ss = this.parent;
                ss.getSkeleton().prepare(), ss.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Xs.i.Matrix[7])
              } else Xs.i.Matrix[7].uL(Ys.getWorldMatrix());
              const Ms = Xs.i.uB[5],
                qs = Xs.i.uB[6],
                Ps = Xs.i.Quaternion[0];
              Xs.i.Matrix[7].decompose(qs, Ps, Ms), Xs.c.ScalingToRef(qs.x, qs.y, qs.z, Xs.i.Matrix[7]), Xs.i.Matrix[7].setTranslation(Ms), ss.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(Ps, Ms), this._localMatrix.setTranslation(Ms)), this._localMatrix.multiplyToRef(Xs.i.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const ss = this.parent;
              ss.getSkeleton().prepare(), this._localMatrix.multiplyToRef(ss.getFinalMatrix(), Xs.i.Matrix[6]), Xs.i.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(Ys.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.uL(this._localMatrix);
          if (qs && this.billboardMode)
            if (as.useBillboardPosition) {
              const Ms = Xs.i.uB[0];
              this._worldMatrix.getTranslationToRef(Ms);
              const Ps = qs.globalPosition;
              this._worldMatrix.invertToRef(Xs.i.Matrix[1]);
              const as = Xs.i.uB[1];
              Xs.l.TransformCoordinatesToRef(Ps, Xs.i.Matrix[1], as), as.normalize();
              const Ys = -Math.atan2(as.z, as.x) + Math.PI / 2,
                bs = Math.sqrt(as.x * as.x + as.z * as.z),
                gs = -Math.atan2(as.y, bs);
              if (Xs.f.RotationYawPitchRollToRef(Ys, gs, 0, Xs.i.Quaternion[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
                const Ms = Xs.i.uB[1];
                Xs.i.Quaternion[0].toEulerAnglesToRef(Ms), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (Ms.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (Ms.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMODE_Z && (Ms.z = 0), Xs.c.RotationYawPitchRollToRef(Ms.y, Ms.x, Ms.z, Xs.i.Matrix[0])
              } else Xs.c.FromQuaternionToRef(Xs.i.Quaternion[0], Xs.i.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Xs.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Xs.i.uB[0])
            } else {
              const Ms = Xs.i.uB[0];
              this._worldMatrix.getTranslationToRef(Ms), Xs.i.Matrix[1].uL(qs.getViewMatrix());
              const Ps = this.kN().useRightHandedSystem;
              if (Ps && Xs.i.Matrix[1].multiplyToRef(ss._TmpRHRestore, Xs.i.Matrix[1]), Xs.i.Matrix[1].setTranslationFromFloats(0, 0, 0), Xs.i.Matrix[1].invertToRef(Xs.i.Matrix[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
                Xs.i.Matrix[0].decompose(void 0, Xs.i.Quaternion[0], void 0);
                const Ms = Xs.i.uB[1];
                Xs.i.Quaternion[0].toEulerAnglesToRef(Ms), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (Ms.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (Ms.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMODE_Z && (Ms.z = 0), Ps && (Ms.y += Math.PI), Xs.c.RotationYawPitchRollToRef(Ms.y, Ms.x, Ms.z, Xs.i.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Xs.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Xs.i.uB[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Ys && Ys._nonUniformScaling ? this._updateNonUniformScalingState(Ys._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.BPs(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = Xs.c.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), ss) {
            const ss = this.getChildren();
            for (let Ms = 0; Ms < ss.length; ++Ms) {
              const qs = ss[Ms];
              if (qs) {
                qs.computeWorldMatrix();
                const ss = Xs.i.Matrix[0];
                qs._localMatrix.multiplyToRef(this._localMatrix, ss);
                const Ms = Xs.i.Quaternion[0];
                ss.decompose(qs.oX, Ms, qs.position), qs.rotationQuaternion ? qs.rotationQuaternion.uL(Ms) : Ms.toEulerAnglesToRef(qs.rotation)
              }
            }
          }
          this.oX.BPs(1, 1, 1), this.position.BPs(0, 0, 0), this.rotation.BPs(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Xs.f.Identity()), this._worldMatrix = Xs.c.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(ss) {
          return this.onAfterWorldMatrixUpdateObservable.add(ss), this
        }
        unregisterAfterWorldMatrixUpdate(ss) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(ss), this
        }
        getPositionInCameraSpace() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss || (ss = this.kN().activeCamera), Xs.l.TransformCoordinates(this.getAbsolutePosition(), ss.getViewMatrix())
        }
        getDistanceToCamera() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss || (ss = this.kN().activeCamera), this.getAbsolutePosition().subtract(ss.globalPosition).length()
        }
        clone(Ms, qs, Ps) {
          const as = Fs.e.Clone((() => new ss(Ms, this.kN())), this);
          if (as.name = Ms, as.id = Ms, qs && (as.parent = qs), !Ps) {
            const ss = this.getDescendants(!0);
            for (let qs = 0; qs < ss.length; qs++) {
              const Ps = ss[qs];
              Ps.clone && Ps.clone(Ms + "." + Ps.name, as)
            }
          }
          return as
        }
        serialize(ss) {
          const Ms = Fs.e.Serialize(this, ss);
          return Ms.type = this.getClassName(), Ms.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Ms), Ms.localMatrix = this.getPivotMatrix().mbs(), Ms.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Ms.oV = !0), Fs.e.AppendSerializedAnimations(this, Ms), Ms.GJ = this.serializeAnimationRanges(), Ms
        }
        getChildTransformNodes(Ms, qs) {
          const Ps = [];
          return this._getDescendants(Ps, Ms, (Ms => (!qs || qs(Ms)) && Ms instanceof ss)), Ps
        }
        dispose(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.kN().stopAnimation(this), this.kN().removeTransformNode(this), this._parentContainer) {
            const ss = this._parentContainer.transformNodes.indexOf(this);
            ss > -1 && this._parentContainer.transformNodes.splice(ss, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), ss) {
            const ss = this.getChildTransformNodes(!0);
            for (const Ms of ss) Ms.parent = null, Ms.computeWorldMatrix(!0)
          }
          super.dispose(ss, Ms)
        }
        normalizeToUnitCube() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            qs = arguments.length > 2 ? arguments[2] : void 0,
            Ps = null,
            as = null;
          Ms && (this.rotationQuaternion ? (as = this.rotationQuaternion.clone(), this.rotationQuaternion.BPs(0, 0, 0, 1)) : this.rotation && (Ps = this.rotation.clone(), this.rotation.BPs(0, 0, 0)));
          const Ys = this.getHierarchyBoundingVectors(ss, qs),
            bs = Ys.max.subtract(Ys.min),
            gs = Math.max(bs.x, bs.y, bs.z);
          if (0 === gs) return this;
          const vs = 1 / gs;
          return this.oX.scaleInPlace(vs), Ms && (this.rotationQuaternion && as ? this.rotationQuaternion.uL(as) : this.rotation && Ps && this.rotation.uL(Ps)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const Fs = "function" === typeof Symbol && Symbol.metadata ? Object.create(is[Symbol.metadata] ?? null) : void 0;
        Ms = [(0, vs.L)("position")], qs = [(0, vs.L)("rotation")], Ps = [(0, vs.E)("rotationQuaternion")], as = [(0, vs.L)("oX")], Ys = [(0, vs.M)("billboardMode")], bs = [(0, vs.M)()], os = [(0, vs.M)("infiniteDistance")], Bs = [(0, vs.M)()], Os = [(0, vs.M)()], (0, gs.i)(null, null, Ms, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ss => "_position" in ss,
            get: ss => ss._position,
            set: (ss, Ms) => {
              ss._position = Ms
            }
          },
          metadata: Fs
        }, Ds, ts), (0, gs.i)(null, null, qs, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_rotation" in ss,
            get: ss => ss._rotation,
            set: (ss, Ms) => {
              ss._rotation = Ms
            }
          },
          metadata: Fs
        }, Gs, Zs), (0, gs.i)(null, null, Ps, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ss => "_rotationQuaternion" in ss,
            get: ss => ss._rotationQuaternion,
            set: (ss, Ms) => {
              ss._rotationQuaternion = Ms
            }
          },
          metadata: Fs
        }, Us, Qs), (0, gs.i)(null, null, as, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "_scaling" in ss,
            get: ss => ss._scaling,
            set: (ss, Ms) => {
              ss._scaling = Ms
            }
          },
          metadata: Fs
        }, Ws, Es), (0, gs.i)(null, null, Ys, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_billboardMode" in ss,
            get: ss => ss._billboardMode,
            set: (ss, Ms) => {
              ss._billboardMode = Ms
            }
          },
          metadata: Fs
        }, cs, Ss), (0, gs.i)(null, null, bs, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: ss => "scalingDeterminant" in ss,
            get: ss => ss.scalingDeterminant,
            set: (ss, Ms) => {
              ss.scalingDeterminant = Ms
            }
          },
          metadata: Fs
        }, ps, Hs), (0, gs.i)(null, null, os, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "_infiniteDistance" in ss,
            get: ss => ss._infiniteDistance,
            set: (ss, Ms) => {
              ss._infiniteDistance = Ms
            }
          },
          metadata: Fs
        }, Ks, ns), (0, gs.i)(null, null, Bs, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "ignoreNonUniformScaling" in ss,
            get: ss => ss.ignoreNonUniformScaling,
            set: (ss, Ms) => {
              ss.ignoreNonUniformScaling = Ms
            }
          },
          metadata: Fs
        }, Is, ks), (0, gs.i)(null, null, Os, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ss => "reIntegrateRotationIntoRotationQuaternion" in ss,
            get: ss => ss.reIntegrateRotationIntoRotationQuaternion,
            set: (ss, Ms) => {
              ss.reIntegrateRotationIntoRotationQuaternion = Ms
            }
          },
          metadata: Fs
        }, xs, Ls), Fs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Fs
        })
      })(), ss.BILLBOARDMODE_NONE = 0, ss.BILLBOARDMODE_X = 1, ss.BILLBOARDMODE_Y = 2, ss.BILLBOARDMODE_Z = 4, ss.BILLBOARDMODE_ALL = 7, ss.BILLBOARDMODE_USE_POSITION = 128, ss.BillboardUseParentOrientation = !1, ss._TmpRotation = Xs.f.Zero(), ss._TmpScaling = Xs.l.Zero(), ss._TmpTranslation = Xs.l.Zero(), ss._TmpRHRestore = Xs.c.Scaling(1, 1, -1), ss._LookAtVectorCache = new Xs.l(0, 0, 0), ss._RotationAxisCache = new Xs.f, ss
    })();

    function is(ss, Ms, qs) {
      const Ps = Fs.e.Parse((() => new Os(ss.name, Ms)), ss, Ms, qs);
      if (ss.localMatrix ? Ps.setPreTransformMatrix(Xs.c.FromArray(ss.localMatrix)) : ss.pivotMatrix && Ps.setPivotMatrix(Xs.c.FromArray(ss.pivotMatrix)), Ps.WU(ss.isEnabled), Ps._waitingParsedUniqueId = ss.uniqueId, void 0 !== ss.parentId && (Ps._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (Ps._waitingParentInstanceIndex = ss.parentInstanceIndex), ss.oV && (Ps._waitingFreezeWorldMatrix = ss.oV), ss.animations) {
        for (let Ms = 0; Ms < ss.animations.length; Ms++) {
          const qs = ss.animations[Ms],
            as = (0, os.b)("BABYLON.Animation");
          as && Ps.animations.push(as.Parse(qs))
        }
        ds.c.ParseAnimationRanges(Ps, ss, Ms)
      }
      return ss.autoAnimate && Ms.beginAnimation(Ps, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), Ps
    }
    let Ds = !1;

    function ts() {
      Ds || (Ds = !0, Os.Parse = is)
    }(Ps = Os.prototype).j_ ?? (Ps.j_ = (0, Bs.k)("TransformNode", "j_")), (as = Os.prototype).applyImpulse ?? (as.applyImpulse = (0, Bs.k)("TransformNode", "applyImpulse")), (Ys = Os.prototype).applyAngularImpulse ?? (Ys.applyAngularImpulse = (0, Bs.k)("TransformNode", "applyAngularImpulse")), (bs = Os.prototype).applyTorque ?? (bs.applyTorque = (0, Bs.k)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(Os.prototype, "physicsBody") || Object.defineProperty(Os.prototype, "physicsBody", (0, Bs.g)("TransformNode", "physicsBody"))
  },
  43950: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      try {
        const Ps = ss.next();
        Ps.done ? Ms(Ps) : Ps.value ? Ps.value.then((() => {
          Ps.value = void 0, Ms(Ps)
        }), qs) : Ms(Ps)
      } catch (Ps) {
        qs(Ps)
      }
    }

    function as() {
      let ss, Ms = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (qs, as, Ys) => {
        const bs = performance.now();
        void 0 === ss || bs - ss > Ms ? (ss = bs, setTimeout((() => {
          Ps(qs, as, Ys)
        }), 0)) : Ps(qs, as, Ys)
      }
    }

    function Ys(ss, Ms, qs, Ps, as) {
      const Ys = () => {
        let bs;
        const gs = ss => {
          ss.done ? qs(ss.value) : void 0 === bs ? bs = !0 : Ys()
        };
        do {
          bs = void 0, as && as.aborted ? Ps(new Error("Aborted")) : Ms(ss, gs, Ps), void 0 === bs && (bs = !1)
        } while (bs)
      };
      Ys()
    }

    function bs(ss, Ms) {
      let qs;
      return Ys(ss, Ps, (ss => qs = ss), (ss => {
        throw ss
      }), Ms), qs
    }
    async function gs(ss, Ms, qs) {
      return await new Promise(((Ps, as) => {
        Ys(ss, Ms, Ps, as, qs)
      }))
    }

    function vs(ss, Ms) {
      return function() {
        return bs(ss(...arguments), Ms)
      }
    }
    qs.d(Ms, {
      d: () => as,
      e: () => vs,
      g: () => gs,
      h: () => bs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);