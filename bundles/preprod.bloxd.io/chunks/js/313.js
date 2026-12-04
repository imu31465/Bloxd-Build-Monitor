export const id = 313;
export const ids = [313];
export const modules = {
  43928: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Fs,
      f: () => ps
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(43834),
      Ys = xs(40298),
      Xs = xs(40273),
      rs = xs(43930),
      Es = xs(42004),
      qs = xs(40317),
      Ns = xs(43610),
      Ks = xs(41336),
      ws = xs(40990),
      Ls = xs(43683),
      Vs = xs(43740);
    let Fs = (() => {
      var ss;
      let ds, xs, qs, Fs, is, Os, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, Ts = rs.e,
        ys = [],
        Zs = [],
        Cs = [],
        As = [],
        zs = [],
        as = [],
        ls = [],
        os = [],
        ms = [],
        Is = [],
        Qs = [],
        ks = [],
        Ps = [],
        ns = [],
        Ms = [],
        ts = [],
        hs = [],
        Ds = [],
        sj = [],
        jj = [],
        dj = [],
        xj = [],
        fj = [],
        Jj = [],
        Bj = [];
      return ss = class extends Ts {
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
          let ds, xs;
          if (this.mode === ss.PERSPECTIVE_CAMERA) this.fovMode === ss.FOVMODE_VERTICAL_FIXED ? (xs = 2 * this.minZ * Math.tan(this.fov / 2), ds = this.IK().getAspectRatio(this) * xs) : (ds = 2 * this.minZ * Math.tan(this.fov / 2), xs = ds / this.IK().getAspectRatio(this));
          else {
            const ss = this.IK().getRenderWidth() / 2,
              fs = this.IK().getRenderHeight() / 2;
            ds = (this.orthoRight ?? ss) - (this.orthoLeft ?? -ss), xs = (this.orthoTop ?? fs) - (this.orthoBottom ?? -fs)
          }
          return ds * xs
        }
        set orthoLeft(ss) {
          this._orthoLeft = ss;
          for (const ds of this._rigCameras) ds.orthoLeft = ss
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(ss) {
          this._orthoRight = ss;
          for (const ds of this._rigCameras) ds.orthoRight = ss
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(ss) {
          this._orthoBottom = ss;
          for (const ds of this._rigCameras) ds.orthoBottom = ss
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(ss) {
          this._orthoTop = ss;
          for (const ds of this._rigCameras) ds.orthoTop = ss
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(ds / (2 * ss))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(ss) {
          this._baseInertia = ss
        }
        set mode(ss) {
          this._mode = ss;
          for (const ds of this._rigCameras) ds.mode = ss
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(ds, xs, Bs) {
          let rs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, Ls.c)(), super(ds, Bs, !1), this.inputs = (0, fs.l)(this, ys), this._position = (0, fs.l)(this, Zs, Xs.o.Zero()), this._upVector = ((0, fs.l)(this, Cs), (0, fs.l)(this, As, Xs.o.Up())), this.oblique = ((0, fs.l)(this, zs), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, fs.l)(this, as, .8), this.projectionPlaneTilt = ((0, fs.l)(this, ls), (0, fs.l)(this, os, 0)), this.minZ = ((0, fs.l)(this, ms), (0, fs.l)(this, Is, 1)), this.maxZ = ((0, fs.l)(this, Qs), (0, fs.l)(this, ks, 1e4)), this._baseInertia = ((0, fs.l)(this, Ps), .9), this._mode = ss.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new Ks.c(0, 0, 1, 1), this.layerMask = (0, fs.l)(this, ns, 268435455), this.fovMode = ((0, fs.l)(this, Ms), (0, fs.l)(this, ts, ss.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, fs.l)(this, hs), (0, fs.l)(this, Ds, ss.RIG_MODE_NONE)), this.interaxialDistance = ((0, fs.l)(this, sj), (0, fs.l)(this, jj, void 0)), this.isStereoscopicSideBySide = ((0, fs.l)(this, dj), (0, fs.l)(this, xj, void 0)), this.ignoreCameraMaxZ = ((0, fs.l)(this, fj), (0, fs.l)(this, Jj, !1)), this.customRenderTargets = ((0, fs.l)(this, Bj), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new Ys.c, this.onProjectionMatrixChangedObservable = new Ys.c, this.onAfterCheckInputsObservable = new Ys.c, this.onRestoreStateObservable = new Ys.c, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new Xs.d, this._postProcesses = new Array, this._activeMeshes = new Gs.c(256), this._globalPosition = Xs.o.Zero(), this._computedViewMatrix = Xs.d.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = Xs.d.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = Xs.f.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.x_().defaultCameraLayerMask, this.x_().addCamera(this), rs && !this.x_().activeCamera && (this.x_().activeCamera = this), this.position = xs, this.renderPassId = this.x_().IK().createRenderPassId(`Camera ${ds}`)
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
          return "VV"
        }
        toString(ss) {
          let ds = "Name: " + this.name;
          if (ds += ", type: " + this.getClassName(), this.animations)
            for (let xs = 0; xs < this.animations.length; xs++) ds += ", animation[0]: " + this.animations[xs].toString(ss);
          return ds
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
            for (const ds of this._postProcesses)
              if (ds && !ds.isReady()) return !1;
          return super.isReady(ss)
        }
        _initCache() {
          super._initCache(), this._cache.position = new Xs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Xs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(ss) {
          ss || super._updateCache(), this._cache.position.Xk(this.position), this._cache.upVector.Xk(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const ds = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let xs = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === ds;
          if (!xs) return !1;
          const fs = this.IK();
          return this.mode === ss.PERSPECTIVE_CAMERA ? xs = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === fs.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (xs = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === fs.getRenderWidth() && this._cache.renderHeight === fs.getRenderHeight(), this.oblique && (xs = xs && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), xs
        }
        attachControl(ss, ds) {}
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
          for (let ds = 0, xs = this._rigCameras.length; ds < xs; ds++) {
            const ss = this._rigCameras[ds],
              xs = ss._rigPostProcess;
            if (xs) {
              "pass" === xs.getEffectName() && (ss.isIntermediate = 0 === this._postProcesses.length), ss._postProcesses = this._postProcesses.slice(0).concat(xs), xs.markTextureDirty()
            } else ss._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !ss.isReusable() && this._postProcesses.indexOf(ss) > -1 ? (Es.d.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == ds || ds < 0 ? this._postProcesses.push(ss) : null === this._postProcesses[ds] ? this._postProcesses[ds] = ss : this._postProcesses.splice(ds, 0, ss), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.MJs(), this._postProcesses.indexOf(ss))
        }
        detachPostProcess(ss) {
          const ds = this._postProcesses.indexOf(ss); - 1 !== ds && (this._postProcesses[ds] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.MJs(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return Xs.d.Identity()
        }
        getViewMatrix(ss) {
          return !ss && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.x_().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(ss) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== ss && (this._projectionMatrix = ss)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(ds) {
          if (this._doNotComputeProjectionMatrix || !ds && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const xs = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = xs, this._refreshFrustumPlanes = !0;
          const fs = this.IK(),
            Bs = this.x_(),
            Gs = fs.bGs;
          if (this.mode === ss.PERSPECTIVE_CAMERA) {
            let ds;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = fs.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), ds = Bs.useRightHandedSystem ? Xs.d.PerspectiveFovRHToRef : Xs.d.PerspectiveFovLHToRef, ds(this.fov, fs.getAspectRatio(this), Gs ? xs : this.minZ, Gs ? this.minZ : xs, this._projectionMatrix, this.fovMode === ss.FOVMODE_VERTICAL_FIXED, fs.isNDCHalfZRange, this.projectionPlaneTilt, Gs)
          } else {
            const ss = fs.getRenderWidth() / 2,
              ds = fs.getRenderHeight() / 2;
            Bs.useRightHandedSystem ? this.oblique ? Xs.d.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -ds, this.orthoTop ?? ds, Gs ? xs : this.minZ, Gs ? this.minZ : xs, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, fs.isNDCHalfZRange) : Xs.d.OrthoOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -ds, this.orthoTop ?? ds, Gs ? xs : this.minZ, Gs ? this.minZ : xs, this._projectionMatrix, fs.isNDCHalfZRange) : this.oblique ? Xs.d.ObliqueOffCenterLHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -ds, this.orthoTop ?? ds, Gs ? xs : this.minZ, Gs ? this.minZ : xs, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, fs.isNDCHalfZRange) : Xs.d.OrthoOffCenterLHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -ds, this.orthoTop ?? ds, Gs ? xs : this.minZ, Gs ? this.minZ : xs, this._projectionMatrix, fs.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = fs.getRenderWidth(), this._cache.renderHeight = fs.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(ss) {
          return (this.radius || (this.target ? Xs.o.Distance(this.position, this.target) : this.position.length())) + ss
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? ws.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = ws.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), ds && this.rigCameras.length > 0) {
            let ds = !1;
            for (const xs of this.rigCameras) xs._updateFrustumPlanes(), ds = ds || ss.isInFrustum(xs._frustumPlanes);
            return ds
          }
          return ss.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(ss) {
          return this._updateFrustumPlanes(), ss.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, Ns.h)("Ray")
        }
        getForwardRayToRef(ss) {
          throw (0, Ns.h)("Ray")
        }
        dispose(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.x_().stopAnimation(this), this.x_().removeCamera(this); this._rigCameras.length > 0;) {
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
              const ds = this._postProcesses[ss];
              ds && ds.dispose(this)
            }
          }
          let fs = this.customRenderTargets.length;
          for (; --fs >= 0;) this.customRenderTargets[fs].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.x_().IK().releaseRenderPassId(this.renderPassId), super.dispose(ds, xs)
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
        setCameraRigMode(ds, xs) {
          if (this.cameraRigMode !== ds) {
            for (; this._rigCameras.length > 0;) {
              const ss = this._rigCameras.pop();
              ss && ss.dispose()
            }
            if (this.cameraRigMode = ds, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = xs.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== ss.RIG_MODE_NONE) {
              const ss = this.createRigCamera(this.name + "_L", 0);
              ss && (ss._isLeftCamera = !0);
              const ds = this.createRigCamera(this.name + "_R", 1);
              ds && (ds._isRightCamera = !0), ss && ds && (this._rigCameras.push(ss), this._rigCameras.push(ds))
            }
            this._setRigMode(xs), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(ss) {}
        _getVRProjectionMatrix() {
          return Xs.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.IK().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(ss, ds) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[ss] = ds, "interaxialDistance" === ss && (this._cameraRigParams.stereoHalfAngle = ds / .0637 * (Math.PI / 180))
        }
        createRigCamera(ss, ds) {
          return null
        }
        _updateRigCameras() {
          for (let ss = 0; ss < this._rigCameras.length; ss++) this._rigCameras[ss].minZ = this.minZ, this._rigCameras[ss].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ss].fov = this.fov, this._rigCameras[ss].upVector.Xk(this.upVector);
          this.cameraRigMode === ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const ss = Vs.b.Serialize(this);
          return ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ss), this.inputs && this.inputs.serialize(ss), Vs.b.AppendSerializedAnimations(this, ss), ss.pL = this.serializeAnimationRanges(), ss.isEnabled = this.isEnabled(), ss
        }
        clone(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const fs = Vs.b.Clone(ss.GetConstructorFromName(this.getClassName(), ds, this.x_(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return fs.name = ds, fs.parent = xs, this.onClonedObservable.notifyObservers(fs), fs
        }
        Gds(ss) {
          const ds = Xs.o.Zero();
          return this.getDirectionToRef(ss, ds), ds
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(ss, ds) {
          Xs.o.TransformNormalToRef(ss, this.getWorldMatrix(), ds)
        }
        static GetConstructorFromName(ds, xs, fs) {
          let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Gs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Ys = rs.e.Construct(ds, xs, fs, {
            interaxial_distance: Bs,
            isStereoscopicSideBySide: Gs
          });
          return Ys || (() => ss._CreateDefaultParsedCamera(xs, fs))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let ss = this.x_().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (ss *= -1), ss
        }
      }, (() => {
        const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ts[Symbol.metadata] ?? null) : void 0;
        ds = [(0, Bs.H)("position")], xs = [(0, Bs.H)("upVector")], qs = [(0, Bs.I)()], Fs = [(0, Bs.I)()], is = [(0, Bs.I)()], Os = [(0, Bs.I)()], ps = [(0, Bs.I)()], us = [(0, Bs.I)()], gs = [(0, Bs.I)()], es = [(0, Bs.I)()], Rs = [(0, Bs.I)()], Ss = [(0, Bs.I)()], bs = [(0, Bs.I)()], Ws = [(0, Bs.I)()], cs = [(0, Bs.I)()], Hs = [(0, Bs.I)()], vs = [(0, Bs.I)()], Us = [(0, Bs.I)()], (0, fs.h)(ss, null, qs, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoLeft" in ss,
            get: ss => ss.orthoLeft
          },
          metadata: Gs
        }, null, ys), (0, fs.h)(ss, null, Fs, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoRight" in ss,
            get: ss => ss.orthoRight
          },
          metadata: Gs
        }, null, ys), (0, fs.h)(ss, null, is, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoBottom" in ss,
            get: ss => ss.orthoBottom
          },
          metadata: Gs
        }, null, ys), (0, fs.h)(ss, null, Os, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoTop" in ss,
            get: ss => ss.orthoTop
          },
          metadata: Gs
        }, null, ys), (0, fs.h)(ss, null, Rs, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: ss => "inertia" in ss,
            get: ss => ss.inertia
          },
          metadata: Gs
        }, null, ys), (0, fs.h)(ss, null, Ss, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: ss => "mode" in ss,
            get: ss => ss.mode
          },
          metadata: Gs
        }, null, ys), (0, fs.h)(null, null, ds, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ss => "_position" in ss,
            get: ss => ss._position,
            set: (ss, ds) => {
              ss._position = ds
            }
          },
          metadata: Gs
        }, Zs, Cs), (0, fs.h)(null, null, xs, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: ss => "_upVector" in ss,
            get: ss => ss._upVector,
            set: (ss, ds) => {
              ss._upVector = ds
            }
          },
          metadata: Gs
        }, As, zs), (0, fs.h)(null, null, ps, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: ss => "fov" in ss,
            get: ss => ss.fov,
            set: (ss, ds) => {
              ss.fov = ds
            }
          },
          metadata: Gs
        }, as, ls), (0, fs.h)(null, null, us, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: ss => "projectionPlaneTilt" in ss,
            get: ss => ss.projectionPlaneTilt,
            set: (ss, ds) => {
              ss.projectionPlaneTilt = ds
            }
          },
          metadata: Gs
        }, os, ms), (0, fs.h)(null, null, gs, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "minZ" in ss,
            get: ss => ss.minZ,
            set: (ss, ds) => {
              ss.minZ = ds
            }
          },
          metadata: Gs
        }, Is, Qs), (0, fs.h)(null, null, es, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "maxZ" in ss,
            get: ss => ss.maxZ,
            set: (ss, ds) => {
              ss.maxZ = ds
            }
          },
          metadata: Gs
        }, ks, Ps), (0, fs.h)(null, null, bs, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "layerMask" in ss,
            get: ss => ss.layerMask,
            set: (ss, ds) => {
              ss.layerMask = ds
            }
          },
          metadata: Gs
        }, ns, Ms), (0, fs.h)(null, null, Ws, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "fovMode" in ss,
            get: ss => ss.fovMode,
            set: (ss, ds) => {
              ss.fovMode = ds
            }
          },
          metadata: Gs
        }, ts, hs), (0, fs.h)(null, null, cs, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "cameraRigMode" in ss,
            get: ss => ss.cameraRigMode,
            set: (ss, ds) => {
              ss.cameraRigMode = ds
            }
          },
          metadata: Gs
        }, Ds, sj), (0, fs.h)(null, null, Hs, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "interaxialDistance" in ss,
            get: ss => ss.interaxialDistance,
            set: (ss, ds) => {
              ss.interaxialDistance = ds
            }
          },
          metadata: Gs
        }, jj, dj), (0, fs.h)(null, null, vs, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: ss => "isStereoscopicSideBySide" in ss,
            get: ss => ss.isStereoscopicSideBySide,
            set: (ss, ds) => {
              ss.isStereoscopicSideBySide = ds
            }
          },
          metadata: Gs
        }, xj, fj), (0, fs.h)(null, null, Us, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "ignoreCameraMaxZ" in ss,
            get: ss => ss.ignoreCameraMaxZ,
            set: (ss, ds) => {
              ss.ignoreCameraMaxZ = ds
            }
          },
          metadata: Gs
        }, Jj, Bj), Gs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Gs
        })
      })(), ss._CreateDefaultParsedCamera = (ss, ds) => {
        throw (0, Ns.h)("UniversalCamera")
      }, ss.PERSPECTIVE_CAMERA = 0, ss.ORTHOGRAPHIC_CAMERA = 1, ss.FOVMODE_VERTICAL_FIXED = 0, ss.FOVMODE_HORIZONTAL_FIXED = 1, ss.RIG_MODE_NONE = 0, ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, ss.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, ss.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, ss.RIG_MODE_VR = 20, ss.RIG_MODE_CUSTOM = 22, ss.ForceAttachControlToAlwaysPreventDefault = !1, ss
    })();

    function is(ss, ds) {
      const xs = ss.type,
        fs = Fs.GetConstructorFromName(xs, ss.name, ds, ss.interaxial_distance, ss.isStereoscopicSideBySide),
        Bs = Vs.b.Parse(fs, ss, ds);
      if (void 0 !== ss.parentId && (Bs._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (Bs._waitingParentInstanceIndex = ss.parentInstanceIndex), Bs.inputs && (Bs.inputs.parse(ss), Bs._setupInputs()), ss.upVector && (Bs.upVector = Xs.o.FromArray(ss.upVector)), Bs.setPosition && (Bs.position.Bfs(0, 0, 0), Bs.setPosition(Xs.o.FromArray(ss.position))), ss.target && Bs.setTarget && Bs.setTarget(Xs.o.FromArray(ss.target)), ss.cameraRigMode) {
        const ds = ss.interaxial_distance ? {
          interaxialDistance: ss.interaxial_distance
        } : {};
        Bs.setCameraRigMode(ss.cameraRigMode, ds)
      }
      if (ss.animations) {
        for (let ds = 0; ds < ss.animations.length; ds++) {
          const xs = ss.animations[ds],
            fs = (0, qs.c)("BABYLON.Animation");
          fs && Bs.animations.push(fs.Parse(xs))
        }
        rs.e.ParseAnimationRanges(Bs, ss, ds)
      }
      return ss.autoAnimate && ds.beginAnimation(Bs, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), void 0 !== ss.isEnabled && Bs.dW(ss.isEnabled), Bs
    }
    let Os = !1;

    function ps() {
      Os || (Os = !0, Fs.Parse = is)
    }
  },
  43944: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(40273);
    class Bs {
      constructor(ss, ds, xs) {
        this._cameraPosition = ds, this._behavior = xs, this.activeInput = !1, this.speed = 1, this.Ojs = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new fs.o, this.rotationAccumulatedPixels = new fs.o, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = fs.o.Zero(), this.rotationDeltaCurrentFrame = fs.o.Zero(), this._zoomVelocity = 0, this._panVelocity = new fs.o, this.referenceFrameRate = 60, this._rotationVelocity = new fs.o, this._prevFrameTimeMs = 0, this._scene = ss
      }
      computeCurrentFrameDeltas() {
        const ss = this._scene.IK().getDeltaTime(),
          ds = this._getEffectiveDeltaMs(ss);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.vxs(0), this.rotationDeltaCurrentFrame.vxs(0), this.zoomDeltaCurrentFrame = 0, void(ss > 0 && (this._prevFrameTimeMs = ss));
        this.panDeltaCurrentFrame.vxs(0), this.rotationDeltaCurrentFrame.vxs(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.Bfs(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * ds, this.panDeltaCurrentFrame), this._rotationVelocity.Bfs(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.Bfs(this._rotationVelocity.x * this.speed * this.rotationXSpeed * ds, this._rotationVelocity.y * this.speed * this.rotationYSpeed * ds, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.Ojs * this._zoomSpeedMultiplier) * ds, ss > 0 && (this._prevFrameTimeMs = ss), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.vxs(0), this.rotationAccumulatedPixels.vxs(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.vxs(0), this.rotationAccumulatedPixels.vxs(0)
      }
      resetPanVelocity() {
        this._panVelocity.vxs(0), this.panAccumulatedPixels.vxs(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(ss) {
        const ds = this._scene.IK().getDeltaTime(),
          xs = this._getEffectiveDeltaMs(ds),
          fs = 1e3 / this.referenceFrameRate;
        return Math.pow(ss, xs / fs)
      }
      getFrameIndependentInputScale(ss) {
        const ds = 1 - ss;
        if (ds <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(ss)) / ds
      }
      _getEffectiveDeltaMs(ss) {
        return ss > 0 ? ss : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(ss, ds, xs) {
        let fs = ss;
        const Bs = this._scene.IK().getDeltaTime(),
          Gs = this._getEffectiveDeltaMs(Bs);
        if (0 === Gs) return fs;
        const Ys = this.getFrameIndependentDecay(xs);
        if (fs *= Ys, 0 !== ds || this.activeInput) {
          const ss = 1 - xs;
          fs += ds / Gs * (ss > 0 ? (1 - Ys) / ss : 1)
        } else Math.abs(fs) < 1e-6 && (fs = 0);
        return fs
      }
    }
  },
  43949: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    class fs {
      constructor(ss, ds) {
        this.inputMap = [], this.handlers = ss, this._createDefaultEntries = ds, this.resetInputMap()
      }
      resolveInteraction(ss, ds) {
        for (const xs of this.inputMap)
          if (xs.source === ss && this._entryMatches(xs, ds)) return xs;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(ss, ds, xs) {
        const fs = this.inputMap;
        for (let Bs = 0; Bs < fs.length; Bs++) {
          const Gs = fs[Bs];
          if (Gs.source === ss && Gs.interaction === ds && this._entryConditionsMatch(Gs, xs)) return Gs
        }
      }
      getEntries(ss, ds, xs) {
        const fs = [],
          Bs = this.inputMap;
        for (let Gs = 0; Gs < Bs.length; Gs++) {
          const Ys = Bs[Gs];
          Ys.source === ss && Ys.interaction === ds && this._entryConditionsMatch(Ys, xs) && fs.push(Ys)
        }
        return fs
      }
      addEntry(ss) {
        const ds = this._entrySpecificity(ss);
        let xs = this.inputMap.length;
        for (let fs = 0; fs < this.inputMap.length; fs++)
          if (this._entrySpecificity(this.inputMap[fs]) < ds) {
            xs = fs;
            break
          } this.inputMap.splice(xs, 0, ss)
      }
      setInteraction(ss, ds, xs) {
        const fs = this.resolveInteraction(ss, ds);
        return fs && this._entryCoversAllConditionsOf(fs, ds) ? (fs.interaction = xs, !0) : (this.addEntry({
          source: ss,
          ...ds ?? {},
          interaction: xs
        }), !0)
      }
      _entryCoversAllConditionsOf(ss, ds) {
        if (!ds) return !0;
        const xs = ss;
        for (const fs of Object.keys(ds)) {
          const ss = ds[fs];
          if (void 0 !== ss)
            if ("modifiers" === fs) {
              const ds = xs.modifiers ?? {};
              for (const xs of Object.keys(ss))
                if (void 0 !== ss[xs] && void 0 === ds[xs]) return !1
            } else if (void 0 === xs[fs]) return !1
        }
        return !0
      }
      setInteractions(ss, ds, xs) {
        let fs = 0;
        const Bs = this.inputMap;
        for (let Gs = 0; Gs < Bs.length; Gs++) {
          const Ys = Bs[Gs];
          Ys.source === ss && this._entryMatches(Ys, ds) && (Ys.interaction = xs, fs++)
        }
        return fs
      }
      _entryMatches(ss, ds) {
        switch (ss.source) {
          case "pointer":
            return (void 0 === ss.button || ss.button === ds?.button) && this._matchModifiers(ss.modifiers, ds?.modifiers);
          case "wheel":
            return this._matchModifiers(ss.modifiers, ds?.modifiers);
          case "touch":
            return void 0 === ss.touchCount || ss.touchCount === ds?.touchCount;
          case "keyboard":
            return (void 0 === ss.key || (Array.isArray(ss.key) ? -1 !== ss.key.indexOf(ds?.key ?? -1) : ss.key === ds?.key)) && this._matchModifiers(ss.modifiers, ds?.modifiers)
        }
      }
      _entryConditionsMatch(ss, ds) {
        if (!ds) return !0;
        switch (ss.source) {
          case "pointer":
            return (!("button" in ds) || ss.button === ds.button) && (!("modifiers" in ds) || this._entryModifiersMatch(ss.modifiers, ds.modifiers));
          case "wheel":
            return !("modifiers" in ds) || this._entryModifiersMatch(ss.modifiers, ds.modifiers);
          case "touch":
            return !("touchCount" in ds) || ss.touchCount === ds.touchCount;
          case "keyboard":
            if ("key" in ds) {
              if (void 0 === ss.key) return void 0 === ds.key;
              if (void 0 === ds.key || (Array.isArray(ss.key) ? -1 === ss.key.indexOf(ds.key) : ss.key !== ds.key)) return !1
            }
            return !("modifiers" in ds) || this._entryModifiersMatch(ss.modifiers, ds.modifiers)
        }
      }
      _entrySpecificity(ss) {
        let ds = 0;
        return "button" in ss && void 0 !== ss.button && ds++, "key" in ss && void 0 !== ss.key && ds++, "touchCount" in ss && void 0 !== ss.touchCount && ds++, "modifiers" in ss && ss.modifiers && ds++, ds
      }
      _matchModifiers(ss, ds) {
        return !ss || (void 0 === ss.ctrl || ss.ctrl === (ds?.ctrl ?? !1)) && ((void 0 === ss.shift || ss.shift === (ds?.shift ?? !1)) && (void 0 === ss.alt || ss.alt === (ds?.alt ?? !1)))
      }
      _entryModifiersMatch(ss, ds) {
        if (!ds) return !ss;
        return void 0 !== ds.ctrl || void 0 !== ds.shift || void 0 !== ds.alt ? (void 0 === ds.ctrl || ss?.ctrl === ds.ctrl) && ((void 0 === ds.shift || ss?.shift === ds.shift) && (void 0 === ds.alt || ss?.alt === ds.alt)) : !ss || void 0 === ss.ctrl && void 0 === ss.shift && void 0 === ss.alt
      }
    }
  },
  43923: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => is,
      h: () => Vs
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(43928),
      Ys = xs(40273),
      Xs = xs(40277),
      rs = xs(43935),
      Es = xs(43930),
      qs = xs(43944),
      Ns = xs(43949);
    class Ks extends qs.b {
      constructor(ss, ds, xs) {
        super(ss, ds, xs), this.input = new Ns.e({
          translate: (ss, ds, xs) => {
            this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += ds, this.panAccumulatedPixels.z += xs
          },
          rotate: (ss, ds) => {
            this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += ds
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
    const ws = Ys.d.Zero(),
      Ls = Ys.f.Identity();
    let Vs = (() => {
        var ss;
        let ds, xs, Es, qs, Ns = Gs.b,
          Vs = [],
          Fs = [],
          is = [],
          Os = [],
          ps = [],
          us = [],
          gs = [],
          es = [];
        return ss = class extends Ns {
          get inertia() {
            return this._targetInertia
          }
          set inertia(ss) {
            this._targetInertia = ss, this.movement && (this.movement.panInertia = ss, this.movement.rotationInertia = ss)
          }
          constructor(ss, ds, xs) {
            super(ss, ds, xs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Ys.o(0, 0, 0), this.cameraRotation = new Ys.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, fs.l)(this, Vs, !1), this.rotation = ((0, fs.l)(this, Fs), (0, fs.l)(this, is, void 0)), this.rotationQuaternion = (0, fs.l)(this, Os), this.speed = (0, fs.l)(this, ps, 2), this.noRotationConstraint = ((0, fs.l)(this, us), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = Xs.b, this._rotationEpsilon = Xs.b, this.lockedTarget = (0, fs.l)(this, gs, null), this._currentTarget = ((0, fs.l)(this, es), Ys.o.Zero()), this._initialFocalDistance = 1, this._viewMatrix = Ys.d.Zero(), this._cameraTransformMatrix = Ys.d.Zero(), this._cameraRotationMatrix = Ys.d.Zero(), this._transformedReferencePoint = Ys.o.Zero(), this._deferredPositionUpdate = new Ys.o, this._deferredRotationQuaternionUpdate = new Ys.f, this._deferredRotationUpdate = new Ys.o, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = Ys.o.Forward(this.x_().useRightHandedSystem), this.rotation = new Ys.o(0, this.x_().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new Ks(this.x_(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(ss) {
            this.getWorldMatrix();
            const ds = Ys.k.kK[0],
              xs = Ys.k.kK[1];
            return xs.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(xs, ds), ds.scaleInPlace(ss), this.globalPosition.add(ds)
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
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.Bfs(0, 0, 0), this.cameraRotation.Bfs(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new Ys.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Ys.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Ys.f(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(ss) {
            ss || super._updateCache();
            const ds = this._getLockedTargetPosition();
            ds ? this._cache.lockedTarget ? this._cache.lockedTarget.Xk(ds) : this._cache.lockedTarget = ds.clone() : this._cache.lockedTarget = null, this._cache.rotation.Xk(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.Xk(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const ss = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(ss) : !ss) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const ss = this.IK();
            return this.speed * Math.sqrt(ss.getDeltaTime() / (100 * ss.getFps()))
          }
          setTarget(ss) {
            this.upVector.normalize(), this._initialFocalDistance = ss.subtract(this.position).length(), this.position.z === ss.z && (this.position.z += Xs.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.x_().useRightHandedSystem ? Ys.d.LookAtRHToRef(this.position, ss, Ys.o.UpReadOnly, ws) : Ys.d.LookAtLHToRef(this.position, ss, Ys.o.UpReadOnly, ws), ws.invert();
            const ds = this.rotationQuaternion || Ls;
            Ys.f.FromRotationMatrixToRef(ws, ds), ds.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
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
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(Ys.k.Matrix[0]), Ys.o.TransformNormalToRef(this.cameraDirection, Ys.k.Matrix[0], Ys.k.kK[0]), this._deferredPositionUpdate.addInPlace(Ys.k.kK[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.Xk(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.Xk(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const ss = this.movement,
              ds = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            ss.panAccumulatedPixels.addInPlace(this.cameraDirection), ss.rotationAccumulatedPixels.x += this.cameraRotation.x, ss.rotationAccumulatedPixels.y += this.cameraRotation.y, ss.computeCurrentFrameDeltas(), this.cameraDirection.Xk(ss.panDeltaCurrentFrame), this.cameraRotation.set(ss.rotationDeltaCurrentFrame.x, ss.rotationDeltaCurrentFrame.y);
            const xs = this.speed * this._panningEpsilon;
            !ds && Math.abs(this.cameraDirection.x) < xs && Math.abs(this.cameraDirection.y) < xs && Math.abs(this.cameraDirection.z) < xs && (this.cameraDirection.vxs(0), ss.resetPanVelocity());
            const fs = this.invertRotation ? -this.inverseRotationSpeed : 1,
              Bs = this._decideIfNeedsToMove(),
              Gs = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.Xk(this.rotation), this._deferredPositionUpdate.Xk(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.Xk(this.rotationQuaternion), Bs && this._updatePosition(), Gs) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * fs, this._deferredRotationUpdate.y += this.cameraRotation.y * fs, !this.noRotationConstraint) {
                const ss = 1.570796;
                this._deferredRotationUpdate.x > ss && (this._deferredRotationUpdate.x = ss), this._deferredRotationUpdate.x < -ss && (this._deferredRotationUpdate.x = -ss)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.Xk(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (Ys.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.Xk(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.vxs(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Ys.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return Ys.o.TransformNormalToRef(Ys.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), Ys.o.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? rs.d.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (Ys.f.FromEulerVectorToRef(this.rotation, Ls), rs.d.Y.rotateByQuaternionToRef(Ls, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(ss, ds, xs) {
            if (this.x_().useRightHandedSystem ? Ys.d.LookAtRHToRef(ss, ds, xs, this._viewMatrix) : Ys.d.LookAtLHToRef(ss, ds, xs, this._viewMatrix), this.parent) {
              const ss = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ss, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(ds, xs) {
            if (this.cameraRigMode !== Gs.b.RIG_MODE_NONE) {
              const xs = new ss(ds, this.position.clone(), this.x_());
              return xs.isRigCamera = !0, xs.rigParent = this, this.cameraRigMode === Gs.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Ys.f), xs._cameraRigParams = {}, xs.rotationQuaternion = new Ys.f), xs.mode = this.mode, xs.orthoLeft = this.orthoLeft, xs.orthoRight = this.orthoRight, xs.orthoTop = this.orthoTop, xs.orthoBottom = this.orthoBottom, xs
            }
            return null
          }
          _updateRigCameras() {
            const ss = this._rigCameras[0],
              ds = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case Gs.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Gs.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Gs.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case Gs.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Gs.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const xs = this.cameraRigMode === Gs.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  fs = this.cameraRigMode === Gs.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * xs, ss), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * fs, ds);
                break
              }
              case Gs.b.RIG_MODE_VR:
                ss.rotationQuaternion && ds.rotationQuaternion && this.rotationQuaternion ? (ss.rotationQuaternion.Xk(this.rotationQuaternion), ds.rotationQuaternion.Xk(this.rotationQuaternion)) : (ss.rotation.Xk(this.rotation), ds.rotation.Xk(this.rotation)), ss.position.Xk(this.position), ds.position.Xk(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(ds, xs) {
            this.getTarget().subtractToRef(this.position, ss._TargetFocalPoint), ss._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const fs = ss._TargetFocalPoint.addInPlace(this.position);
            Ys.d.TranslationToRef(-fs.x, -fs.y, -fs.z, ss._TargetTransformMatrix), ss._TargetTransformMatrix.multiplyToRef(Ys.d.RotationAxis(xs.upVector, ds), ss._RigCamTransformMatrix), Ys.d.TranslationToRef(fs.x, fs.y, fs.z, ss._TargetTransformMatrix), ss._RigCamTransformMatrix.multiplyToRef(ss._TargetTransformMatrix, ss._RigCamTransformMatrix), Ys.o.TransformCoordinatesToRef(this.position, ss._RigCamTransformMatrix, xs.position), xs.setTarget(fs)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ns[Symbol.metadata] ?? null) : void 0;
          ds = [(0, Bs.I)()], xs = [(0, Bs.H)()], Es = [(0, Bs.I)()], qs = [(0, Bs.u)("lockedTargetId")], (0, fs.h)(null, null, ds, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: ss => "updateUpVectorFromRotation" in ss,
              get: ss => ss.updateUpVectorFromRotation,
              set: (ss, ds) => {
                ss.updateUpVectorFromRotation = ds
              }
            },
            metadata: Gs
          }, Vs, Fs), (0, fs.h)(null, null, xs, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: ss => "rotation" in ss,
              get: ss => ss.rotation,
              set: (ss, ds) => {
                ss.rotation = ds
              }
            },
            metadata: Gs
          }, is, Os), (0, fs.h)(null, null, Es, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: ss => "speed" in ss,
              get: ss => ss.speed,
              set: (ss, ds) => {
                ss.speed = ds
              }
            },
            metadata: Gs
          }, ps, us), (0, fs.h)(null, null, qs, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: ss => "lockedTarget" in ss,
              get: ss => ss.lockedTarget,
              set: (ss, ds) => {
                ss.lockedTarget = ds
              }
            },
            metadata: Gs
          }, gs, es), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss._RigCamTransformMatrix = new Ys.d, ss._TargetTransformMatrix = new Ys.d, ss._TargetFocalPoint = new Ys.o, ss
      })(),
      Fs = !1;

    function is() {
      Fs || (Fs = !0, Es.e.AddNodeConstructor("TargetCamera", ((ss, ds) => () => new Vs(ss, Ys.o.Zero(), ds))))
    }
  },
  43674: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(43623);
    let Bs = !1;

    function Gs() {
      Bs || (Bs = !0, fs.e.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, fs.e.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, fs.e.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, fs.e.prototype.getAspectRatio = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = ss.viewport;
        return this.getRenderWidth(ds) * xs.width / (this.getRenderHeight(ds) * xs.height)
      }, fs.e.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, fs.e.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  43761: (ss, ds, xs) => {
    var fs = xs(43623),
      Bs = xs(43763);
    let Gs = !1;
    Gs || (Gs = !0, (0, Bs.s)(), fs.e.prototype._loadFileAsync = async function(ss, ds, xs) {
      return await new Promise(((fs, Bs) => {
        this._loadFile(ss, (ss => {
          fs(ss)
        }), void 0, ds, xs, ((ss, ds) => {
          Bs(ds)
        }))
      }))
    })
  },
  43757: (ss, ds, xs) => {
    (0, xs(43683).c)()
  },
  43683: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs
    });
    var fs = xs(43623);
    let Bs = !1;

    function Gs() {
      Bs || (Bs = !0, fs.e.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, fs.e.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, fs.e.prototype.createRenderPassId = function(ss) {
        const ds = ++fs.e._RenderPassIdCounter;
        return this._renderPassNames[ds] = ss ?? "NONAME", ds
      }, fs.e.prototype.releaseRenderPassId = function(ss) {
        this._renderPassNames[ss] = void 0;
        for (let ds = 0; ds < this.scenes.length; ++ds) {
          const xs = this.scenes[ds];
          for (let ds = 0; ds < xs.meshes.length; ++ds) {
            const fs = xs.meshes[ds];
            if (fs._releaseRenderPassId(ss), fs.KU)
              for (let ds = 0; ds < fs.KU.length; ++ds) {
                fs.KU[ds]._removeDrawWrapper(ss)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(ss)
      })
    }
  },
  43795: (ss, ds, xs) => {
    var fs = xs(43804),
      Bs = xs(43623);
    let Gs = !1;
    Gs || (Gs = !0, Bs.e.GetCompatibleTextureLoader = fs.b)
  },
  43686: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(43569);
    let Bs = !1;

    function Gs() {
      Bs || (Bs = !0, fs.ThinEngine.prototype.setAlphaMode = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[xs] === ss) {
          if (!ds) {
            const ds = 0 === ss;
            this.depthCullingState.depthMask !== ds && (this.depthCullingState.depthMask = ds)
          }
          return
        }
        const fs = 0 === ss;
        this._alphaState.setAlphaBlend(!fs, xs), this._alphaState.setAlphaMode(ss, xs), ds || (this.depthCullingState.depthMask = fs), this._alphaMode[xs] = ss
      })
    }
  },
  43695: (ss, ds, xs) => {
    var fs = xs(43560),
      Bs = xs(42004),
      Gs = xs(43569),
      Ys = xs(43701),
      Xs = xs(43665);
    class rs extends Ys.c {
      setDepthStencilTexture(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(ss, ds), !ss) return;
        const xs = this._engine,
          fs = this._context,
          Bs = ss._hardwareTexture;
        if (Bs && ss._autoMSAAManagement && this._MSAAFramebuffer) {
          const ds = xs._currentFramebuffer;
          xs._bindUnboundFramebuffer(this._MSAAFramebuffer), fs.framebufferRenderbuffer(fs.FRAMEBUFFER, (0, Xs.c)(ss.format) ? fs.DEPTH_STENCIL_ATTACHMENT : fs.DEPTH_ATTACHMENT, fs.RENDERBUFFER, Bs.getMSAARenderBuffer()), xs._bindUnboundFramebuffer(ds)
        }
      }
      constructor(ss, ds, xs, fs, Bs) {
        super(ss, ds, xs, fs), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Bs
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
          ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Gs = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const ss = this._engine,
            ds = ss._currentFramebuffer,
            xs = this._context;
          ss._bindUnboundFramebuffer(this._framebuffer), xs.framebufferRenderbuffer(xs.FRAMEBUFFER, xs.DEPTH_STENCIL_ATTACHMENT, xs.RENDERBUFFER, null), xs.framebufferRenderbuffer(xs.FRAMEBUFFER, xs.DEPTH_ATTACHMENT, xs.RENDERBUFFER, null), xs.framebufferRenderbuffer(xs.FRAMEBUFFER, xs.STENCIL_ATTACHMENT, xs.RENDERBUFFER, null), ss._bindUnboundFramebuffer(ds), xs.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(ss, ds, xs, fs, Bs, Gs)
      }
      shareDepth(ss) {
        super.shareDepth(ss);
        const ds = this._context,
          xs = this._depthStencilBuffer,
          fs = ss._MSAAFramebuffer || ss._framebuffer,
          Bs = this._engine;
        ss._depthStencilBuffer && ss._depthStencilBuffer !== xs && ds.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = xs;
        const Gs = ss._generateStencilBuffer ? ds.DEPTH_STENCIL_ATTACHMENT : ds.DEPTH_ATTACHMENT;
        Bs._bindUnboundFramebuffer(fs), ds.framebufferRenderbuffer(ds.FRAMEBUFFER, Gs, ds.RENDERBUFFER, xs), Bs._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Bs = ss._hardwareTexture;
        if (!Bs) return;
        const Gs = this._framebuffer,
          Ys = this._engine,
          Xs = Ys._currentFramebuffer;
        let rs;
        if (Ys._bindUnboundFramebuffer(Gs), Ys.Fw > 1) {
          const Gs = this._context;
          rs = Gs["COLOR_ATTACHMENT" + ds], ss.is2DArray || ss.is3D ? (xs = xs ?? this.layerIndices?.[ds] ?? 0, Gs.framebufferTextureLayer(Gs.FRAMEBUFFER, rs, Bs.underlyingResource, fs, xs)) : ss.isCube ? (xs = xs ?? this.faceIndices?.[ds] ?? 0, Gs.framebufferTexture2D(Gs.FRAMEBUFFER, rs, Gs.TEXTURE_CUBE_MAP_POSITIVE_X + xs, Bs.underlyingResource, fs)) : Gs.framebufferTexture2D(Gs.FRAMEBUFFER, rs, Gs.TEXTURE_2D, Bs.underlyingResource, fs)
        } else {
          const ss = this._context;
          rs = ss["COLOR_ATTACHMENT" + ds + "_WEBGL"];
          const Gs = void 0 !== xs ? ss.TEXTURE_CUBE_MAP_POSITIVE_X + xs : ss.TEXTURE_2D;
          ss.framebufferTexture2D(ss.FRAMEBUFFER, rs, Gs, Bs.underlyingResource, fs)
        }
        if (ss._autoMSAAManagement && this._MSAAFramebuffer) {
          const ss = this._context;
          Ys._bindUnboundFramebuffer(this._MSAAFramebuffer), ss.framebufferRenderbuffer(ss.FRAMEBUFFER, rs, ss.RENDERBUFFER, Bs.getMSAARenderBuffer())
        }
        Ys._bindUnboundFramebuffer(Xs)
      }
      setTexture(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(ss, ds, xs), this._bindTextureRenderTarget(ss, ds)
      }
      setLayerAndFaceIndices(ss, ds) {
        if (super.setLayerAndFaceIndices(ss, ds), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const xs = this._attachments?.length ?? this.textures.length;
        for (let fs = 0; fs < xs; fs++) {
          const ss = this.textures[fs];
          ss && (ss.is2DArray || ss.is3D ? this._bindTextureRenderTarget(ss, fs, this.layerIndices[fs]) : ss.isCube ? this._bindTextureRenderTarget(ss, fs, this.faceIndices[fs]) : this._bindTextureRenderTarget(ss, fs))
        }
      }
      setLayerAndFaceIndex() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(ss, ds, xs), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const fs = this.textures[ss];
        fs.is2DArray || fs.is3D ? this._bindTextureRenderTarget(this.textures[ss], ss, this.layerIndices[ss]) : fs.isCube && this._bindTextureRenderTarget(this.textures[ss], ss, this.faceIndices[ss])
      }
      resolveMSAATextures() {
        const ss = this._engine,
          ds = ss._currentFramebuffer;
        ss._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), ss._bindUnboundFramebuffer(ds)
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const ds = this._context;
        ss || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (ds.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (ds.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (ds.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(ss)
      }
    }
    let Es = !1;
    Es || (Es = !0, Gs.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(ss, ds, xs) {
      const fs = new rs(ss, ds, xs, this, this._gl);
      return this._renderTargetWrapperCache.push(fs), fs
    }, Gs.ThinEngine.prototype.createRenderTargetTexture = function(ss, ds) {
      const xs = this._createHardwareRenderTargetWrapper(!1, !1, ss);
      let fs, Bs, Gs = !0,
        Ys = !1,
        Xs = !1,
        rs = 1;
      void 0 !== ds && "object" === typeof ds && (Gs = ds.generateDepthBuffer ?? !0, Ys = !!ds.generateStencilBuffer, Xs = !!ds.noColorAttachment, fs = ds.colorAttachment, rs = ds.samples ?? 1, Bs = ds.label);
      const Es = fs || (Xs ? null : this._createInternalTexture(ss, ds, !0, 5)),
        qs = ss.width || ss,
        Ns = ss.height || ss,
        Ks = this._currentFramebuffer,
        ws = this._gl,
        Ls = ws.createFramebuffer();
      if (this._bindUnboundFramebuffer(Ls), xs._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ys, Gs, qs, Ns), !Es || Es.is2DArray || Es.is3D || ws.framebufferTexture2D(ws.FRAMEBUFFER, ws.COLOR_ATTACHMENT0, ws.TEXTURE_2D, Es._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(Ks), xs.label = Bs ?? "RenderTargetWrapper", xs._framebuffer = Ls, xs._generateDepthBuffer = Gs, xs._generateStencilBuffer = Ys, xs.setTextures(Es), fs) {
        if (xs._samples = fs.samples, fs.samples > 1) {
          const ss = fs._hardwareTexture.getMSAARenderBuffer(0);
          xs._MSAAFramebuffer = ws.createFramebuffer(), this._bindUnboundFramebuffer(xs._MSAAFramebuffer), ws.framebufferRenderbuffer(ws.FRAMEBUFFER, ws.COLOR_ATTACHMENT0, ws.RENDERBUFFER, ss), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(xs, rs);
      return xs
    }, Gs.ThinEngine.prototype._createDepthStencilTexture = function(ss, ds, xs) {
      const Gs = this._gl,
        Ys = ss.layers || 0,
        rs = ss.depth || 0;
      let Es = Gs.TEXTURE_2D;
      0 !== Ys ? Es = Gs.TEXTURE_2D_ARRAY : 0 !== rs && (Es = Gs.TEXTURE_3D);
      const qs = new fs.b(this, 12);
      if (qs.label = ds.label, !this._caps.depthTextureExtension) return Bs.d.Error("Depth texture is not supported by your browser or hardware."), qs;
      const Ns = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...ds
      };
      if (this._bindTextureDirectly(Es, qs, !0), this._setupDepthStencilTexture(qs, ss, 0 !== Ns.comparisonFunction && Ns.bilinearFiltering, Ns.comparisonFunction, Ns.samples), void 0 !== Ns.depthTextureFormat) {
        if (15 !== Ns.depthTextureFormat && 16 !== Ns.depthTextureFormat && 17 !== Ns.depthTextureFormat && 13 !== Ns.depthTextureFormat && 14 !== Ns.depthTextureFormat && 18 !== Ns.depthTextureFormat) return Bs.d.Error(`Depth texture ${Ns.depthTextureFormat} format is not supported.`), qs;
        qs.format = Ns.depthTextureFormat
      } else qs.format = Ns.generateStencil ? 13 : 16;
      const Ks = (0, Xs.c)(qs.format),
        ws = this._getWebGLTextureTypeFromDepthTextureFormat(qs.format),
        Ls = Ks ? Gs.DEPTH_STENCIL : Gs.DEPTH_COMPONENT,
        Vs = this._getInternalFormatFromDepthTextureFormat(qs.format, !0, Ks);
      return qs.is2DArray ? Gs.texImage3D(Es, 0, Vs, qs.width, qs.height, Ys, 0, Ls, ws, null) : qs.is3D ? Gs.texImage3D(Es, 0, Vs, qs.width, qs.height, rs, 0, Ls, ws, null) : Gs.texImage2D(Es, 0, Vs, qs.width, qs.height, 0, Ls, ws, null), this._bindTextureDirectly(Es, null), this._internalTexturesCache.push(qs), xs._depthStencilBuffer && (Gs.deleteRenderbuffer(xs._depthStencilBuffer), xs._depthStencilBuffer = null), this._bindUnboundFramebuffer(xs._MSAAFramebuffer ?? xs._framebuffer), xs._generateStencilBuffer = Ks, xs._depthStencilTextureWithStencil = Ks, xs._depthStencilBuffer = this._setupFramebufferDepthAttachments(xs._generateStencilBuffer, xs._generateDepthBuffer, xs.width, xs.height, xs.samples, qs.format), this._bindUnboundFramebuffer(null), qs
    }, Gs.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(ss, ds) {
      if (this.Fw < 2 || !ss) return 1;
      if (ss.samples === ds) return ds;
      const xs = this._gl;
      ds = Math.min(ds, this.getCaps().maxMSAASamples), ss._depthStencilBuffer && (xs.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = null), ss._MSAAFramebuffer && (xs.deleteFramebuffer(ss._MSAAFramebuffer), ss._MSAAFramebuffer = null);
      const fs = ss.texture?._hardwareTexture;
      if (fs?.releaseMSAARenderBuffers(), ss.texture && ds > 1 && "function" === typeof xs.renderbufferStorageMultisample) {
        const Bs = xs.createFramebuffer();
        if (!Bs) throw new Error("Unable to create multi sampled framebuffer");
        ss._MSAAFramebuffer = Bs, this._bindUnboundFramebuffer(ss._MSAAFramebuffer);
        const Gs = this._createRenderBuffer(ss.texture.width, ss.texture.height, ds, -1, this._getRGBABufferInternalSizedFormat(ss.texture.type, ss.texture.format, ss.texture._useSRGBBuffer), xs.COLOR_ATTACHMENT0, !1);
        if (!Gs) throw new Error("Unable to create multi sampled framebuffer");
        fs?.addMSAARenderBuffer(Gs)
      }
      this._bindUnboundFramebuffer(ss._MSAAFramebuffer ?? ss._framebuffer), ss.texture && (ss.texture.samples = ds), ss._samples = ds;
      const Bs = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
      return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, ds, Bs), this._bindUnboundFramebuffer(null), ds
    }, Gs.ThinEngine.prototype._setupDepthStencilTexture = function(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const Gs = ds.width ?? ds,
        Ys = ds.height ?? ds,
        Xs = ds.layers || 0,
        rs = ds.depth || 0;
      ss.baseWidth = Gs, ss.baseHeight = Ys, ss.width = Gs, ss.height = Ys, ss.is2DArray = Xs > 0, ss.depth = Xs || rs, ss.isReady = !0, ss.samples = Bs, ss.generateMipMaps = !1, ss.samplingMode = xs ? 2 : 1, ss.type = 0, ss._comparisonFunction = fs;
      const Es = this._gl,
        qs = this._getTextureTarget(ss),
        Ns = this._getSamplingParameters(ss.samplingMode, !1);
      Es.texParameteri(qs, Es.TEXTURE_MAG_FILTER, Ns.mag), Es.texParameteri(qs, Es.TEXTURE_MIN_FILTER, Ns.min), Es.texParameteri(qs, Es.TEXTURE_WRAP_S, Es.CLAMP_TO_EDGE), Es.texParameteri(qs, Es.TEXTURE_WRAP_T, Es.CLAMP_TO_EDGE), this.Fw > 1 && (0 === fs ? (Es.texParameteri(qs, Es.TEXTURE_COMPARE_FUNC, 515), Es.texParameteri(qs, Es.TEXTURE_COMPARE_MODE, Es.NONE)) : (Es.texParameteri(qs, Es.TEXTURE_COMPARE_FUNC, fs), Es.texParameteri(qs, Es.TEXTURE_COMPARE_MODE, Es.COMPARE_REF_TO_TEXTURE)))
    })
  },
  43550: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs.c
    });
    var fs = xs(43553);
    (0, xs(43686).d)();
    var Bs = xs(43569);
    let Gs = !1;
    ! function() {
      if (Gs) return;
      Gs = !0;
      const ss = new WeakMap,
        ds = new WeakMap,
        xs = new WeakMap,
        fs = new WeakMap;
      Bs.ThinEngine.prototype.getAlphaToCoverage = function() {
        return ss.get(this) ?? !1
      }, Bs.ThinEngine.prototype.setAlphaToCoverage = function(xs) {
        (ss.get(this) !== xs || this._gl && ds.get(this) !== this._gl) && (ss.set(this, xs), this._gl && (xs ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), ds.set(this, this._gl)))
      }, Object.defineProperty(Bs.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (fs.get(this) !== this._gl && (xs.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), fs.set(this, this._gl)), xs.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var Ys = xs(43560),
      Xs = xs(42004),
      rs = xs(43652);
    let Es = !1;
    ! function() {
      function ss(ss, ds, xs, fs) {
        let Bs, Gs = 1;
        1 === fs ? Bs = new Float32Array(ds * xs * 4) : 2 === fs ? (Bs = new Uint16Array(ds * xs * 4), Gs = 15360) : Bs = 7 === fs ? new Uint32Array(ds * xs * 4) : new Uint8Array(ds * xs * 4);
        for (let Ys = 0; Ys < ds; Ys++)
          for (let fs = 0; fs < xs; fs++) {
            const xs = 3 * (fs * ds + Ys),
              Xs = 4 * (fs * ds + Ys);
            Bs[Xs + 0] = ss[xs + 0], Bs[Xs + 1] = ss[xs + 1], Bs[Xs + 2] = ss[xs + 2], Bs[Xs + 3] = Gs
          }
        return Bs
      }

      function ds(ss) {
        return function(ds, xs, fs, Bs, Gs, Xs, rs, Es) {
          let qs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Ns = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const Ks = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            ws = ss ? 10 : 11,
            Ls = new Ys.b(this, ws);
          Ls.baseWidth = xs, Ls.baseHeight = fs, Ls.baseDepth = Bs, Ls.width = xs, Ls.height = fs, Ls.depth = Bs, Ls.format = Gs, Ls.type = Ns, Ls.generateMipMaps = Xs, Ls.samplingMode = Es, ss ? Ls.is3D = !0 : Ls.is2DArray = !0, this._doNotHandleContextLost || (Ls._bufferView = ds), ss ? this.updateRawTexture3D(Ls, ds, Gs, rs, qs, Ns) : this.updateRawTexture2DArray(Ls, ds, Gs, rs, qs, Ns), this._bindTextureDirectly(Ks, Ls, !0);
          const Vs = this._getSamplingParameters(Es, Xs);
          return this._gl.texParameteri(Ks, this._gl.TEXTURE_MAG_FILTER, Vs.mag), this._gl.texParameteri(Ks, this._gl.TEXTURE_MIN_FILTER, Vs.min), Xs && this._gl.generateMipmap(Ks), this._bindTextureDirectly(Ks, null), this._internalTexturesCache.push(Ls), Ls
        }
      }

      function xs(ss) {
        return function(ds, xs, fs, Bs) {
          let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Xs = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            rs = this._getWebGLTextureType(Ys),
            Es = this._getInternalFormat(fs),
            qs = this._getRGBABufferInternalSizedFormat(Ys, fs);
          this._bindTextureDirectly(Xs, ds, !0), this._unpackFlipY(void 0 === Bs || !!Bs), this._doNotHandleContextLost || (ds._bufferView = xs, ds.format = fs, ds.invertY = Bs, ds._compression = Gs), ds.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Gs && xs ? this._gl.compressedTexImage3D(Xs, 0, this.getCaps().s3tc[Gs], ds.width, ds.height, ds.depth, 0, xs) : this._gl.texImage3D(Xs, 0, qs, ds.width, ds.height, ds.depth, 0, Es, rs, xs), ds.generateMipMaps && this._gl.generateMipmap(Xs), this._bindTextureDirectly(Xs, null), ds.isReady = !0
        }
      }
      Es || (Es = !0, Bs.ThinEngine.prototype.updateRawTexture = function(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!ss) return;
        const Xs = this._getRGBABufferInternalSizedFormat(Gs, xs, Ys),
          rs = this._getInternalFormat(xs),
          Es = this._getWebGLTextureType(Gs);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === fs || !!fs), this._doNotHandleContextLost || (ss._bufferView = ds, ss.format = xs, ss.type = Gs, ss.invertY = fs, ss._compression = Bs), ss.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Bs && ds ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[Bs], ss.width, ss.height, 0, ds) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, Xs, ss.width, ss.height, 0, rs, Es, ds), ss.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), ss.isReady = !0
      }, Bs.ThinEngine.prototype.createRawTexture = function(ss, ds, xs, fs, Bs, Gs, Xs) {
        let rs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Es = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          qs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Ns = new Ys.b(this, 3);
        Ns.baseWidth = ds, Ns.baseHeight = xs, Ns.width = ds, Ns.height = xs, Ns.format = fs, Ns.generateMipMaps = Bs, Ns.samplingMode = Xs, Ns.invertY = Gs, Ns._compression = rs, Ns.type = Es, Ns._useSRGBBuffer = this._getUseSRGBBuffer(qs, !Bs), this._doNotHandleContextLost || (Ns._bufferView = ss), this.updateRawTexture(Ns, ss, fs, Gs, rs, Es, Ns._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, Ns, !0);
        const Ks = this._getSamplingParameters(Xs, Bs);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, Ks.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, Ks.min), Bs && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(Ns), Ns
      }, Bs.ThinEngine.prototype.createRawCubeTexture = function(ss, ds, xs, fs, Bs, Gs, Es) {
        let qs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const Ns = this._gl,
          Ks = new Ys.b(this, 8);
        Ks.isCube = !0, Ks.format = xs, Ks.type = fs, this._doNotHandleContextLost || (Ks._bufferViewArray = ss);
        const ws = this._getWebGLTextureType(fs);
        let Ls = this._getInternalFormat(xs);
        Ls === Ns.RGB && (Ls = Ns.RGBA), ws !== Ns.FLOAT || this._caps.textureFloatLinearFiltering ? ws !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? ws !== Ns.FLOAT || this._caps.textureFloatRender ? ws !== Ns.HALF_FLOAT || this._caps.colorBufferFloat || (Bs = !1, Xs.d.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (Bs = !1, Xs.d.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (Bs = !1, Es = 1, Xs.d.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (Bs = !1, Es = 1, Xs.d.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const Vs = ds,
          Fs = Vs;
        Ks.width = Vs, Ks.height = Fs, Ks.invertY = Gs, Ks._compression = qs;
        if (!this.needPOTTextures || (0, rs.m)(Ks.width) && (0, rs.m)(Ks.height) || (Bs = !1), ss) this.updateRawCubeTexture(Ks, ss, xs, fs, Gs, qs);
        else {
          const ss = this._getRGBABufferInternalSizedFormat(fs),
            ds = 0;
          this._bindTextureDirectly(Ns.TEXTURE_CUBE_MAP, Ks, !0);
          for (let xs = 0; xs < 6; xs++) qs ? Ns.compressedTexImage2D(Ns.TEXTURE_CUBE_MAP_POSITIVE_X + xs, ds, this.getCaps().s3tc[qs], Ks.width, Ks.height, 0, void 0) : Ns.texImage2D(Ns.TEXTURE_CUBE_MAP_POSITIVE_X + xs, ds, ss, Ks.width, Ks.height, 0, Ls, ws, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, Ks, !0), ss && Bs && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const is = this._getSamplingParameters(Es, Bs);
        return Ns.texParameteri(Ns.TEXTURE_CUBE_MAP, Ns.TEXTURE_MAG_FILTER, is.mag), Ns.texParameteri(Ns.TEXTURE_CUBE_MAP, Ns.TEXTURE_MIN_FILTER, is.min), Ns.texParameteri(Ns.TEXTURE_CUBE_MAP, Ns.TEXTURE_WRAP_S, Ns.CLAMP_TO_EDGE), Ns.texParameteri(Ns.TEXTURE_CUBE_MAP, Ns.TEXTURE_WRAP_T, Ns.CLAMP_TO_EDGE), this._bindTextureDirectly(Ns.TEXTURE_CUBE_MAP, null), Ks.generateMipMaps = Bs, Ks.samplingMode = Es, Ks.isReady = !0, Ks
      }, Bs.ThinEngine.prototype.updateRawCubeTexture = function(ds, xs, fs, Bs, Gs) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Xs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        ds._bufferViewArray = xs, ds.format = fs, ds.type = Bs, ds.invertY = Gs, ds._compression = Ys;
        const Es = this._gl,
          qs = this._getWebGLTextureType(Bs);
        let Ns = this._getInternalFormat(fs);
        const Ks = this._getRGBABufferInternalSizedFormat(Bs);
        let ws = !1;
        Ns === Es.RGB && (Ns = Es.RGBA, ws = !0), this._bindTextureDirectly(Es.TEXTURE_CUBE_MAP, ds, !0), this._unpackFlipY(void 0 === Gs || !!Gs), ds.width % 4 !== 0 && Es.pixelStorei(Es.UNPACK_ALIGNMENT, 1);
        for (let rs = 0; rs < 6; rs++) {
          let fs = xs[rs];
          Ys ? Es.compressedTexImage2D(Es.TEXTURE_CUBE_MAP_POSITIVE_X + rs, Xs, this.getCaps().s3tc[Ys], ds.width, ds.height, 0, fs) : (ws && (fs = ss(fs, ds.width, ds.height, Bs)), Es.texImage2D(Es.TEXTURE_CUBE_MAP_POSITIVE_X + rs, Xs, Ks, ds.width, ds.height, 0, Ns, qs, fs))
        }(!this.needPOTTextures || (0, rs.m)(ds.width) && (0, rs.m)(ds.height)) && ds.generateMipMaps && 0 === Xs && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), ds.isReady = !0
      }, Bs.ThinEngine.prototype.createRawCubeTextureFromUrl = function(ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        let Es = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          qs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Ns = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          Ks = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const ws = this._gl,
          Ls = this.createRawCubeTexture(null, fs, Bs, Gs, !Ys, Ks, Ns, null);
        xs?.addPendingData(Ls), Ls.url = ds, Ls.isReady = !1, this._internalTexturesCache.push(Ls);
        const Vs = (ss, ds) => {
            xs?.removePendingData(Ls), qs && qs(ss ? ss.status + " " + ss.statusText : "Failed to parse texture data", ds)
          },
          Fs = async ds => {
            if (!Ls._hardwareTexture) return;
            const fs = Xs(ds);
            if (!fs) return;
            const Ys = fs instanceof Promise ? await fs : fs,
              qs = Ls.width;
            if (rs) {
              const ds = this._getWebGLTextureType(Gs);
              let xs = this._getInternalFormat(Bs);
              const fs = this._getRGBABufferInternalSizedFormat(Gs);
              let Xs = !1;
              xs === ws.RGB && (xs = ws.RGBA, Xs = !0), this._bindTextureDirectly(ws.TEXTURE_CUBE_MAP, Ls, !0), this._unpackFlipY(!1);
              const Es = rs(Ys);
              for (let Bs = 0; Bs < Es.length; Bs++) {
                const Ys = qs >> Bs;
                for (let rs = 0; rs < 6; rs++) {
                  let qs = Es[Bs][rs];
                  Xs && (qs = ss(qs, Ys, Ys, Gs)), ws.texImage2D(rs, Bs, fs, Ys, Ys, 0, xs, ds, qs)
                }
              }
              this._bindTextureDirectly(ws.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(Ls, Ys, Bs, Gs, Ks);
            Ls.isReady = !0, xs?.removePendingData(Ls), Ls.onLoadedObservable.notifyObservers(Ls), Ls.onLoadedObservable.clear(), Es && Es()
          };
        return this._loadFile(ds, (ss => {
          Fs(ss).catch((ss => {
            Vs(void 0, ss)
          }))
        }), void 0, xs?.offlineProvider, !0, Vs), Ls
      }, Bs.ThinEngine.prototype.createRawTexture2DArray = ds(!1), Bs.ThinEngine.prototype.createRawTexture3D = ds(!0), Bs.ThinEngine.prototype.updateRawTexture2DArray = xs(!1), Bs.ThinEngine.prototype.updateRawTexture3D = xs(!0))
    }();
    var qs = xs(43603);
    let Ns = !1;
    Ns || (Ns = !0, Bs.ThinEngine.prototype._readTexturePixelsSync = function(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ys = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Xs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        rs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        Es = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const Ns = this._gl;
      if (!Ns) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const ss = Ns.createFramebuffer();
        if (!ss) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = ss
      }
      Ns.bindFramebuffer(Ns.FRAMEBUFFER, this._dummyFramebuffer), fs > -1 && (ss.is2DArray || ss.is3D) ? Ns.framebufferTextureLayer(Ns.FRAMEBUFFER, Ns.COLOR_ATTACHMENT0, ss._hardwareTexture?.underlyingResource, Bs, fs) : fs > -1 ? Ns.framebufferTexture2D(Ns.FRAMEBUFFER, Ns.COLOR_ATTACHMENT0, Ns.TEXTURE_CUBE_MAP_POSITIVE_X + fs, ss._hardwareTexture?.underlyingResource, Bs) : Ns.framebufferTexture2D(Ns.FRAMEBUFFER, Ns.COLOR_ATTACHMENT0, Ns.TEXTURE_2D, ss._hardwareTexture?.underlyingResource, Bs);
      let Ks = void 0 !== ss.type ? this._getWebGLTextureType(ss.type) : Ns.UNSIGNED_BYTE;
      return Xs ? Gs || (Gs = (0, qs.o)(ss.type, 4 * ds * xs)) : Ks === Ns.UNSIGNED_BYTE ? (Gs || (Gs = new Uint8Array(4 * ds * xs)), Ks = Ns.UNSIGNED_BYTE) : (Gs || (Gs = new Float32Array(4 * ds * xs)), Ks = Ns.FLOAT), Ys && this.flushFramebuffer(), Ns.readPixels(rs, Es, ds, xs, Ns.RGBA, Ks, Gs), Ns.bindFramebuffer(Ns.FRAMEBUFFER, this._currentFramebuffer), Gs
    }, Bs.ThinEngine.prototype._readTexturePixels = function(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ys = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Xs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        rs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        Es = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es))
    }), (0, xs(43690).b)();
    let Ks = !1;
    Ks || (Ks = !0, Bs.ThinEngine.prototype._createDepthStencilCubeTexture = function(ss, ds) {
      const xs = new Ys.b(this, 12);
      if (xs.isCube = !0, 1 === this.Fw) return Xs.d.Error("Depth cube texture is not supported by WebGL 1."), xs;
      const fs = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...ds
        },
        Bs = this._gl;
      this._bindTextureDirectly(Bs.TEXTURE_CUBE_MAP, xs, !0), this._setupDepthStencilTexture(xs, ss, fs.bilinearFiltering, fs.comparisonFunction);
      for (let Gs = 0; Gs < 6; Gs++) fs.generateStencil ? Bs.texImage2D(Bs.TEXTURE_CUBE_MAP_POSITIVE_X + Gs, 0, Bs.DEPTH24_STENCIL8, ss, ss, 0, Bs.DEPTH_STENCIL, Bs.UNSIGNED_INT_24_8, null) : Bs.texImage2D(Bs.TEXTURE_CUBE_MAP_POSITIVE_X + Gs, 0, Bs.DEPTH_COMPONENT24, ss, ss, 0, Bs.DEPTH_COMPONENT, Bs.UNSIGNED_INT, null);
      return this._bindTextureDirectly(Bs.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(xs), xs
    }, Bs.ThinEngine.prototype._setCubeMapTextureParams = function(ss, ds, xs) {
      const fs = this._gl;
      fs.texParameteri(fs.TEXTURE_CUBE_MAP, fs.TEXTURE_MAG_FILTER, fs.LINEAR), fs.texParameteri(fs.TEXTURE_CUBE_MAP, fs.TEXTURE_MIN_FILTER, ds ? fs.LINEAR_MIPMAP_LINEAR : fs.LINEAR), fs.texParameteri(fs.TEXTURE_CUBE_MAP, fs.TEXTURE_WRAP_S, fs.CLAMP_TO_EDGE), fs.texParameteri(fs.TEXTURE_CUBE_MAP, fs.TEXTURE_WRAP_T, fs.CLAMP_TO_EDGE), ss.samplingMode = ds ? 3 : 2, ds && this.getCaps().textureMaxLevel && void 0 !== xs && xs > 0 && (fs.texParameteri(fs.TEXTURE_CUBE_MAP, fs.TEXTURE_MAX_LEVEL, xs), ss._maxLodLevel = xs), this._bindTextureDirectly(fs.TEXTURE_CUBE_MAP, null)
    }, Bs.ThinEngine.prototype.createCubeTexture = function(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ys = arguments.length > 6 ? arguments[6] : void 0,
        Es = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        qs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ns = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        Ks = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        ws = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        Ls = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        Vs = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const Fs = this._gl;
      return this.createCubeTextureBase(ss, ds, xs, !!fs, Bs, Gs, Ys, Es, qs, Ns, Ks, ws, (ss => this._bindTextureDirectly(Fs.TEXTURE_CUBE_MAP, ss, !0)), ((ss, ds) => {
        const xs = this.needPOTTextures ? (0, rs.i)(ds[0].width, this._caps.maxCubemapTextureSize) : ds[0].width,
          Gs = xs,
          Es = [Fs.TEXTURE_CUBE_MAP_POSITIVE_X, Fs.TEXTURE_CUBE_MAP_POSITIVE_Y, Fs.TEXTURE_CUBE_MAP_POSITIVE_Z, Fs.TEXTURE_CUBE_MAP_NEGATIVE_X, Fs.TEXTURE_CUBE_MAP_NEGATIVE_Y, Fs.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(Fs.TEXTURE_CUBE_MAP, ss, !0), this._unpackFlipY(!1);
        const qs = Ys ? this._getInternalFormat(Ys, ss._useSRGBBuffer) : ss._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : Fs.RGBA;
        let Ns = Ys ? this._getInternalFormat(Ys) : Fs.RGBA;
        ss._useSRGBBuffer && 1 === this.Fw && (Ns = qs);
        for (let fs = 0; fs < Es.length; fs++)
          if (ds[fs].width !== xs || ds[fs].height !== Gs) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Xs.d.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = xs, this._workingCanvas.height = Gs, this._workingContext.drawImage(ds[fs], 0, 0, ds[fs].width, ds[fs].height, 0, 0, xs, Gs), Fs.texImage2D(Es[fs], 0, qs, Ns, Fs.UNSIGNED_BYTE, this._workingCanvas)
          } else Fs.texImage2D(Es[fs], 0, qs, Ns, Fs.UNSIGNED_BYTE, ds[fs]);
        fs || Fs.generateMipmap(Fs.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(ss, !fs), ss.width = xs, ss.height = Gs, ss.isReady = !0, Ys && (ss.format = Ys), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear(), Bs && Bs()
      }), !!Ls, Vs)
    }, Bs.ThinEngine.prototype.generateMipMapsForCubemap = function(ss) {
      let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss.generateMipMaps) {
        const xs = this._gl;
        this._bindTextureDirectly(xs.TEXTURE_CUBE_MAP, ss, !0), xs.generateMipmap(xs.TEXTURE_CUBE_MAP), ds && this._bindTextureDirectly(xs.TEXTURE_CUBE_MAP, null)
      }
    });
    xs(43695);
    let ws = !1;
    ws || (ws = !0, Bs.ThinEngine.prototype.setDepthStencilTexture = function(ss, ds, xs, fs) {
      void 0 !== ss && (ds && (this._boundUniforms[ss] = ds), xs && xs.depthStencilTexture ? this._setTexture(ss, xs, !1, !0, fs) : this._setTexture(ss, null, void 0, void 0, fs))
    });
    let Ls = !1;
    Ls || (Ls = !0, Bs.ThinEngine.prototype.createRenderTargetCubeTexture = function(ss, ds) {
      const xs = this._createHardwareRenderTargetWrapper(!1, !0, ss),
        fs = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...ds
        };
      fs.generateStencilBuffer = fs.generateDepthBuffer && fs.generateStencilBuffer, (1 !== fs.type || this._caps.textureFloatLinearFiltering) && (2 !== fs.type || this._caps.textureHalfFloatLinearFiltering) || (fs.samplingMode = 1);
      const Bs = this._gl,
        Gs = new Ys.b(this, 5);
      this._bindTextureDirectly(Bs.TEXTURE_CUBE_MAP, Gs, !0);
      const rs = this._getSamplingParameters(fs.samplingMode, fs.generateMipMaps);
      1 !== fs.type || this._caps.textureFloat || (fs.type = 0, Xs.d.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), Bs.texParameteri(Bs.TEXTURE_CUBE_MAP, Bs.TEXTURE_MAG_FILTER, rs.mag), Bs.texParameteri(Bs.TEXTURE_CUBE_MAP, Bs.TEXTURE_MIN_FILTER, rs.min), Bs.texParameteri(Bs.TEXTURE_CUBE_MAP, Bs.TEXTURE_WRAP_S, Bs.CLAMP_TO_EDGE), Bs.texParameteri(Bs.TEXTURE_CUBE_MAP, Bs.TEXTURE_WRAP_T, Bs.CLAMP_TO_EDGE);
      for (let Ys = 0; Ys < 6; Ys++) Bs.texImage2D(Bs.TEXTURE_CUBE_MAP_POSITIVE_X + Ys, 0, this._getRGBABufferInternalSizedFormat(fs.type, fs.format), ss, ss, 0, this._getInternalFormat(fs.format), this._getWebGLTextureType(fs.type), null);
      const Es = Bs.createFramebuffer();
      return this._bindUnboundFramebuffer(Es), xs._depthStencilBuffer = this._setupFramebufferDepthAttachments(fs.generateStencilBuffer, fs.generateDepthBuffer, ss, ss), fs.generateMipMaps && Bs.generateMipmap(Bs.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Bs.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), xs._framebuffer = Es, xs._generateDepthBuffer = fs.generateDepthBuffer, xs._generateStencilBuffer = fs.generateStencilBuffer, Gs.width = ss, Gs.height = ss, Gs.isReady = !0, Gs.isCube = !0, Gs.samples = 1, Gs.generateMipMaps = fs.generateMipMaps, Gs.samplingMode = fs.samplingMode, Gs.type = fs.type, Gs.format = fs.format, this._internalTexturesCache.push(Gs), xs.setTextures(Gs), xs
    });
    var Vs = xs(43709),
      Fs = xs(43715);
    let is = !1;
    is || (is = !0, Bs.ThinEngine.prototype.createPrefilteredCubeTexture = function(ss, ds, fs, Bs) {
      let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        rs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Es = arguments.length > 6 ? arguments[6] : void 0,
        qs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Ns = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        Ks = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(ss, ds, null, !1, (async ss => {
        if (!ss) return void(Gs && Gs(null));
        const rs = ss.texture;
        if (Ns ? ss.info.sphericalPolynomial && (rs._sphericalPolynomial = ss.info.sphericalPolynomial) : rs._sphericalPolynomial = rs._sphericalPolynomial ?? new Vs.d, rs._source = 9, this.getCaps().textureLOD) return void(Gs && Gs(rs));
        const Es = this._gl,
          qs = ss.width;
        if (!qs) return;
        const {
          DDSTools: Ks
        } = await xs.e(659).then((() => xs(56674))), ws = [];
        for (let xs = 0; xs < 3; xs++) {
          const Gs = 1 - xs / 2,
            Ns = Bs,
            Ls = Math.log2(qs) * fs + Bs,
            Vs = Ns + (Ls - Ns) * Gs,
            is = Math.round(Math.min(Math.max(Vs, 0), Ls)),
            Os = new Ys.b(this, 2);
          if (Os.type = rs.type, Os.format = rs.format, Os.width = Math.pow(2, Math.max(Math.log2(qs) - is, 0)), Os.height = Os.width, Os.isCube = !0, Os._cachedWrapU = 0, Os._cachedWrapV = 0, this._bindTextureDirectly(Es.TEXTURE_CUBE_MAP, Os, !0), Os.samplingMode = 2, Es.texParameteri(Es.TEXTURE_CUBE_MAP, Es.TEXTURE_MAG_FILTER, Es.LINEAR), Es.texParameteri(Es.TEXTURE_CUBE_MAP, Es.TEXTURE_MIN_FILTER, Es.LINEAR), Es.texParameteri(Es.TEXTURE_CUBE_MAP, Es.TEXTURE_WRAP_S, Es.CLAMP_TO_EDGE), Es.texParameteri(Es.TEXTURE_CUBE_MAP, Es.TEXTURE_WRAP_T, Es.CLAMP_TO_EDGE), ss.isDDS) {
            const ds = ss.info,
              xs = ss.data;
            this._unpackFlipY(ds.isCompressed), Ks.UploadDDSLevels(this, Os, xs, ds, !0, 6, is)
          } else Xs.d.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(Es.TEXTURE_CUBE_MAP, null);
          const ps = new Fs.e(ds);
          ps._isCube = !0, ps._texture = Os, Os.isReady = !0, ws.push(ps)
        }
        rs._lodTextureHigh = ws[2], rs._lodTextureMid = ws[1], rs._lodTextureLow = ws[0], Gs && Gs(rs)
      }), rs, Es, qs, Ns, fs, Bs, null, void 0, !1, Ks)
    });
    var Os = xs(43645);
    let ps = !1;
    ps || (ps = !0, Bs.ThinEngine.prototype.createUniformBuffer = function(ss, ds) {
      const xs = this._gl.createBuffer();
      if (!xs) throw new Error("Unable to create uniform buffer");
      const fs = new Os.e(xs);
      return this.bindUniformBuffer(fs), ss instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ss, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ss), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), fs.references = 1, fs
    }, Bs.ThinEngine.prototype.createDynamicUniformBuffer = function(ss, ds) {
      const xs = this._gl.createBuffer();
      if (!xs) throw new Error("Unable to create dynamic uniform buffer");
      const fs = new Os.e(xs);
      return this.bindUniformBuffer(fs), ss instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ss, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ss), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), fs.references = 1, fs
    }, Bs.ThinEngine.prototype.updateUniformBuffer = function(ss, ds, xs, fs) {
      this.bindUniformBuffer(ss), void 0 === xs && (xs = 0), void 0 === fs ? ds instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, xs, ds) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, xs, new Float32Array(ds)) : ds instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, ds.subarray(xs, xs + fs)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(ds).subarray(xs, xs + fs)), this.bindUniformBuffer(null)
    }, Bs.ThinEngine.prototype.bindUniformBuffer = function(ss) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, ss ? ss.underlyingResource : null)
    }, Bs.ThinEngine.prototype.bindUniformBufferBase = function(ss, ds, xs) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, ds, ss ? ss.underlyingResource : null)
    }, Bs.ThinEngine.prototype.bindUniformBlock = function(ss, ds, xs) {
      const fs = ss.program,
        Bs = this._gl.getUniformBlockIndex(fs, ds);
      4294967295 !== Bs && this._gl.uniformBlockBinding(fs, Bs, xs)
    });
    var us = xs(43592),
      gs = xs(43623);
    let es = !1;
    es || (es = !0, gs.e.prototype.displayLoadingUI = function() {
      if (!(0, us.i)()) return;
      const ss = this.loadingScreen;
      ss && ss.displayLoadingUI()
    }, gs.e.prototype.hideLoadingUI = function() {
      if (!(0, us.i)()) return;
      const ss = this._loadingScreen;
      ss && ss.hideLoadingUI()
    }, Object.defineProperty(gs.e.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = gs.e.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(ss) {
        this._loadingScreen = ss
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(gs.e.prototype, "loadingUIText", {
      set: function(ss) {
        this.loadingScreen.loadingUIText = ss
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(gs.e.prototype, "loadingUIBackgroundColor", {
      set: function(ss) {
        this.loadingScreen.loadingUIBackgroundColor = ss
      },
      enumerable: !0,
      configurable: !0
    })), (0, xs(43674).e)();
    let Rs = !1;
    Rs || (Rs = !0, gs.e.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, gs.e.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, gs.e.prototype.setDepthFunction = function(ss) {
      this._depthCullingState.depthFunc = ss
    }, gs.e.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, gs.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, gs.e.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, gs.e.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, gs.e.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, gs.e.prototype.setDepthWrite = function(ss) {
      this._depthCullingState.depthMask = ss
    }, gs.e.prototype.setAlphaConstants = function(ss, ds, xs, fs) {
      this._alphaState.setAlphaBlendConstants(ss, ds, xs, fs)
    }, gs.e.prototype.getAlphaMode = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[ss]
    }, gs.e.prototype.getAlphaEquation = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[ss]
    });
    let Ss = !1;
    Ss || (Ss = !0, gs.e.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, gs.e.prototype.setStencilBuffer = function(ss) {
      this._stencilState.stencilTest = ss
    }, gs.e.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, gs.e.prototype.setStencilMask = function(ss) {
      this._stencilState.stencilMask = ss
    }, gs.e.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, gs.e.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, gs.e.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, gs.e.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, gs.e.prototype.setStencilFunction = function(ss) {
      this._stencilState.stencilFunc = ss
    }, gs.e.prototype.setStencilBackFunction = function(ss) {
      this._stencilState.stencilBackFunc = ss
    }, gs.e.prototype.setStencilFunctionReference = function(ss) {
      this._stencilState.stencilFuncRef = ss
    }, gs.e.prototype.setStencilFunctionMask = function(ss) {
      this._stencilState.stencilFuncMask = ss
    }, gs.e.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, gs.e.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, gs.e.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, gs.e.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, gs.e.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, gs.e.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, gs.e.prototype.setStencilOperationFail = function(ss) {
      this._stencilState.stencilOpStencilFail = ss
    }, gs.e.prototype.setStencilBackOperationFail = function(ss) {
      this._stencilState.stencilBackOpStencilFail = ss
    }, gs.e.prototype.setStencilOperationDepthFail = function(ss) {
      this._stencilState.stencilOpDepthFail = ss
    }, gs.e.prototype.setStencilBackOperationDepthFail = function(ss) {
      this._stencilState.stencilBackOpDepthFail = ss
    }, gs.e.prototype.setStencilOperationPass = function(ss) {
      this._stencilState.stencilOpStencilDepthPass = ss
    }, gs.e.prototype.setStencilBackOperationPass = function(ss) {
      this._stencilState.stencilBackOpStencilDepthPass = ss
    }, gs.e.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, gs.e.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    xs(43757);
    let bs = !1;
    bs || (bs = !0, gs.e.prototype.createDepthStencilTexture = function(ss, ds, xs) {
      if (ds.isCube) {
        const xs = ss.width || ss;
        return this._createDepthStencilCubeTexture(xs, ds)
      }
      return this._createDepthStencilTexture(ss, ds, xs)
    });
    xs(43761), xs(43795);
    let Ws = !1;
    Ws || (Ws = !0, Bs.ThinEngine.prototype.enableScissor = function(ss, ds, xs, fs) {
      const Bs = this._gl;
      Bs.enable(Bs.SCISSOR_TEST), Bs.scissor(ss, ds, xs, fs)
    }, Bs.ThinEngine.prototype.disableScissor = function() {
      const ss = this._gl;
      ss.disable(ss.SCISSOR_TEST)
    })
  },
  43553: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => gs
    });
    var fs = xs(43560),
      Bs = xs(40293),
      Gs = xs(43569),
      Ys = xs(43625);
    class Xs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new rs(ss)
      }
      sampleFrame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.c.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const ds = ss - this._lastFrameTimeMs;
            this._rollingFrameTime.add(ds)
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
    class rs {
      constructor(ss) {
        this._samples = new Array(ss), this.reset()
      }
      add(ss) {
        let ds;
        if (this.isSaturated()) {
          const ss = this._samples[this._pos];
          ds = ss - this.average, this.average -= ds / (this._sampleCount - 1), this._m2 -= ds * (ss - this.average)
        } else this._sampleCount++;
        ds = ss - this.average, this.average += ds / this._sampleCount, this._m2 += ds * (ss - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ss, this._pos++, this._pos %= this._samples.length
      }
      history(ss) {
        if (ss >= this._sampleCount || ss >= this._samples.length) return 0;
        const ds = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(ds - ss)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(ss) {
        const ds = this._samples.length;
        return (ss % ds + ds) % ds
      }
    }
    var Es = xs(43645),
      qs = xs(42004),
      Ns = xs(43659),
      Ks = xs(43623),
      ws = xs(43592);

    function Ls(ss) {
      const ds = function(ss) {
        if (!(0, ws.f)() || !document.body) return null;
        const ds = document.createElement("span");
        ds.textContent = "Hg", ds.style.font = ss;
        const xs = document.createElement("div");
        xs.style.display = "inline-block", xs.style.width = "1px", xs.style.height = "0px", xs.style.verticalAlign = "bottom";
        const fs = document.createElement("div");
        let Bs, Gs;
        fs.style.whiteSpace = "nowrap", fs.appendChild(ds), fs.appendChild(xs), document.body.appendChild(fs);
        try {
          Gs = xs.getBoundingClientRect().top - ds.getBoundingClientRect().top, xs.style.verticalAlign = "baseline", Bs = xs.getBoundingClientRect().top - ds.getBoundingClientRect().top
        } finally {
          document.body.removeChild(fs)
        }
        const Ys = {
          ascent: Bs,
          height: Gs,
          descent: Gs - Bs
        };
        return Vs(Ys) ? Ys : null
      }(ss);
      if (ds) return ds;
      const xs = function(ss) {
        let ds = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? ds = new OffscreenCanvas(64, 64) : (0, ws.f)() && "function" === typeof document.createElement && (ds = document.createElement("canvas"), ds.width = 64, ds.height = 64);
          const xs = ds?.getContext("2d");
          if (!xs) return null;
          xs.font = ss;
          const fs = xs.measureText("Hg"),
            Bs = Number(fs.actualBoundingBoxAscent ?? fs.fontBoundingBoxAscent),
            Gs = Number(fs.actualBoundingBoxDescent ?? fs.fontBoundingBoxDescent),
            Ys = {
              ascent: Bs,
              height: Bs + Gs,
              descent: Gs
            };
          return Vs(Ys) ? Ys : null
        } catch {
          return null
        } finally {
          const ss = ds;
          "function" === typeof ss?.dispose && ss.dispose()
        }
      }(ss);
      return xs || function(ss) {
        const ds = Math.max(1, function(ss) {
            const ds = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(ss || ""));
            return ds ? Number(ds[1]) : 16
          }(ss)),
          xs = .8 * ds,
          fs = .2 * ds;
        return {
          ascent: xs,
          height: xs + fs,
          descent: fs
        }
      }(ss)
    }

    function Vs(ss) {
      return Number.isFinite(ss.ascent) && Number.isFinite(ss.height) && Number.isFinite(ss.descent) && ss.height > 0
    }

    function Fs(ss) {
      if (ss.requestPointerLock) {
        const ds = ss.requestPointerLock();
        ds instanceof Promise ? ds.then((() => {
          ss.focus()
        })).catch((() => {})) : ss.focus()
      }
    }
    var is = xs(43671),
      Os = xs(43621),
      ps = xs(43674),
      us = xs(43683);
    class gs extends Gs.ThinEngine {
      static get NpmPackage() {
        return Ks.e.NpmPackage
      }
      static get Version() {
        return Ks.e.Version
      }
      static get Instances() {
        return Bs.c.Instances
      }
      static get LastCreatedEngine() {
        return Bs.c.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return Bs.c.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(ss) {
        return Ks.e.DefaultLoadingScreenFactory(ss)
      }
      get _supportsHardwareTextureRescaling() {
        return !!gs._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, ps.e)(), (0, us.c)(), super(ss, ds, xs, fs), this._performanceMonitor = new Xs, this._drawCalls = new is.e, ss && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(ss) {
        super._sharedInit(ss),
          function(ss, ds, xs) {
            ss._onCanvasFocus = () => {
              ss.onCanvasFocusObservable.notifyObservers(ss)
            }, ss._onCanvasBlur = () => {
              ss.onCanvasBlurObservable.notifyObservers(ss)
            }, ss._onCanvasContextMenu = ds => {
              ss.disableContextMenu && ds.preventDefault()
            }, ds.addEventListener("focus", ss._onCanvasFocus), ds.addEventListener("blur", ss._onCanvasBlur), ds.addEventListener("contextmenu", ss._onCanvasContextMenu), ss._onBlur = () => {
              ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.disable(), ss._windowIsBackground = !0
            }, ss._onFocus = () => {
              ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.enable(), ss._windowIsBackground = !1
            }, ss._onCanvasPointerOut = xs => {
              document.elementFromPoint(xs.clientX, xs.clientY) !== ds && ss.onCanvasPointerOutObservable.notifyObservers(xs)
            };
            const fs = ss.getHostWindow();
            fs && "function" === typeof fs.addEventListener && (fs.addEventListener("blur", ss._onBlur), fs.addEventListener("focus", ss._onFocus)), ds.addEventListener("pointerout", ss._onCanvasPointerOut), xs.doNotHandleTouchAction || function(ss) {
              ss && ss.setAttribute && (ss.setAttribute("touch-action", "none"), ss.style.touchAction = "none", ss.style.webkitTapHighlightColor = "transparent")
            }(ds), !Ks.e.audioEngine && xs.audioEngine && Ks.e.AudioEngineFactory && (Ks.e.audioEngine = Ks.e.AudioEngineFactory(ss.getRenderingCanvas(), ss.getAudioContext(), ss.getAudioDestination())), (0, ws.f)() && (ss._onFullscreenChange = () => {
              ss.isFullscreen = !!document.fullscreenElement, ss.isFullscreen && ss._pointerLockRequested && ds && Fs(ds)
            }, document.addEventListener("fullscreenchange", ss._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", ss._onFullscreenChange, !1), ss._onPointerLockChange = () => {
              ss.isPointerLock = document.pointerLockElement === ds
            }, document.addEventListener("pointerlockchange", ss._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ss._onPointerLockChange, !1)), ss.enableOfflineSupport = void 0 !== Ks.e.OfflineProviderFactory, ss._deterministicLockstep = !!xs.deterministicLockstep, ss._lockstepMaxSteps = xs.lockstepMaxSteps || 0, ss._timeStep = xs.timeStep || 1 / 60
          }(this, ss, this._creationOptions)
      }
      resizeImageBitmap(ss, ds, xs) {
        return function(ss, ds, xs, fs) {
          const Bs = ss.createCanvas(xs, fs).getContext("2d");
          if (!Bs) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return Bs.drawImage(ds, 0, 0), Bs.getImageData(0, 0, xs, fs).data
        }(this, ss, ds, xs)
      }
      async _createImageBitmapFromSource(ss, ds) {
        return await async function(ss, ds, xs) {
          return await new Promise(((fs, Bs) => {
            const Gs = new Image;
            Gs.onload = () => {
              Gs.decode().then((() => {
                ss.createImageBitmap(Gs, xs).then((ss => {
                  fs(ss)
                }))
              }))
            }, Gs.onerror = () => {
              Bs(`Error loading image ${Gs.src}`)
            }, Gs.src = ds
          }))
        }(this, ss, ds)
      }
      switchFullscreen(ss) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(ss)
      }
      enterFullscreen(ss) {
        this.isFullscreen || (this._pointerLockRequested = ss, this._renderingCanvas && function(ss) {
          const ds = ss.requestFullscreen || ss.webkitRequestFullscreen;
          ds && ds.call(ss)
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
      setDirectViewport(ss, ds, xs, fs) {
        const Bs = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(ss, ds, xs, fs), Bs
      }
      scissorClear(ss, ds, xs, fs, Bs) {
        this.enableScissor(ss, ds, xs, fs), this.clear(Bs, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(ss) {
        const ds = this._gl.getAttachedShaders(ss);
        return ds ? this._gl.getShaderSource(ds[0]) : null
      }
      getFragmentShaderSource(ss) {
        const ds = this._gl.getAttachedShaders(ss);
        return ds ? this._gl.getShaderSource(ds[1]) : null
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
        return Ls(ss)
      }
      enterPointerlock() {
        this._renderingCanvas && Fs(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      lH() {
        this._measureFps(), super.lH()
      }
      _deletePipelineContext(ss) {
        const ds = ss;
        ds && ds.program && ds.transformFeedback && (this.deleteTransformFeedback(ds.transformFeedback), ds.transformFeedback = null), super._deletePipelineContext(ss)
      }
      createShaderProgram(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        Bs = Bs || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const Ys = super.createShaderProgram(ss, ds, xs, fs, Bs, Gs);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), Ys
      }
      _createShaderProgram(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Gs = fs.createProgram();
        if (ss.program = Gs, !Gs) throw new Error("Unable to create program");
        if (fs.attachShader(Gs, ds), fs.attachShader(Gs, xs), this.Fw > 1 && Bs) {
          const ds = this.createTransformFeedback();
          this.bindTransformFeedback(ds), this.setTranformFeedbackVaryings(Gs, Bs), ss.transformFeedback = ds
        }
        return fs.linkProgram(Gs), this.Fw > 1 && Bs && this.bindTransformFeedback(null), ss.context = fs, ss.vertexShader = ds, ss.fragmentShader = xs, ss.isParallelCompiled || this._finalizePipelineContext(ss), Gs
      }
      _releaseTexture(ss) {
        super._releaseTexture(ss)
      }
      _releaseRenderTargetWrapper(ss) {
        super._releaseRenderTargetWrapper(ss);
        for (const ds of this.scenes) {
          for (const xs of ds.postProcesses) xs._outputTexture === ss && (xs._outputTexture = null);
          for (const xs of ds.cameras)
            for (const ds of xs._postProcesses) ds && ds._outputTexture === ss && (ds._outputTexture = null)
        }
      }
      _rescaleTexture(ss, ds, xs, fs, Bs) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const Gs = this.createRenderTargetTexture({
          width: ds.width,
          height: ds.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && gs._RescalePostProcessFactory && (this._rescalePostProcess = gs._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const Ys = () => {
              this._rescalePostProcess.onApply = function(ds) {
                ds._bindTexture("textureSampler", ss)
              };
              let Ys = xs;
              Ys || (Ys = this.scenes[this.scenes.length - 1]), Ys.postProcessManager.directRender([this._rescalePostProcess], Gs, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, ds, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, fs, 0, 0, ds.width, ds.height, 0), this.unBindFramebuffer(Gs), Gs.dispose(), Bs && Bs()
            },
            Xs = this._rescalePostProcess.getEffect();
          Xs ? Xs.executeWhenCompiled(Ys) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((ss => {
            ss.executeWhenCompiled(Ys)
          }))
        }
      }
      wrapWebGLTexture(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Ys = new Ns.b(ss, this._gl),
          Xs = new fs.b(this, 15, !0);
        return Xs._hardwareTexture = Ys, Xs.baseWidth = Bs, Xs.baseHeight = Gs, Xs.width = Bs, Xs.height = Gs, Xs.isReady = !0, Xs.useMipMaps = ds, this.updateTextureSamplingMode(xs, Xs), Xs
      }
      updateWrappedWebGLTexture(ss, ds) {
        if (15 !== ss.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const fs of this._renderTargetWrapperCache)
          if (fs.textures?.includes(ss)) {
            if (fs.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (fs._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } ss._hardwareTexture = new Ns.b(ds, this._gl), ss.isReady = !0, ss._cachedCoordinatesMode = null, ss._cachedWrapU = null, ss._cachedWrapV = null, ss._cachedWrapR = null, ss._cachedAnisotropicFilteringLevel = null;
        for (const fs in this._boundTexturesCache) this._boundTexturesCache[fs] === ss && (this._boundTexturesCache[fs] = null);
        this.updateTextureSamplingMode(ss.samplingMode, ss);
        const xs = this._gl;
        for (const fs of this._renderTargetWrapperCache) {
          if (fs.texture !== ss) continue;
          const Bs = fs,
            Gs = fs.samples,
            Ys = Gs > 1;
          Bs._framebuffer && xs.deleteFramebuffer(Bs._framebuffer), !Ys && Bs._depthStencilBuffer && (xs.deleteRenderbuffer(Bs._depthStencilBuffer), Bs._depthStencilBuffer = null);
          const Xs = this._currentFramebuffer,
            rs = xs.createFramebuffer();
          this._bindUnboundFramebuffer(rs), xs.framebufferTexture2D(xs.FRAMEBUFFER, xs.COLOR_ATTACHMENT0, xs.TEXTURE_2D, ds, 0), Ys || (Bs._depthStencilBuffer = this._setupFramebufferDepthAttachments(fs._generateStencilBuffer, fs._generateDepthBuffer, fs.width, fs.height)), this._bindUnboundFramebuffer(Xs), Bs._framebuffer = rs, Ys && (fs._samples = 1, this.updateRenderTargetTextureSampleCount(Bs, Gs))
        }
      }
      _uploadImageToTexture(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Bs = this._gl,
          Gs = this._getWebGLTextureType(ss.type),
          Ys = this._getInternalFormat(ss.format),
          Xs = this._getRGBABufferInternalSizedFormat(ss.type, Ys),
          rs = ss.isCube ? Bs.TEXTURE_CUBE_MAP : Bs.TEXTURE_2D;
        this._bindTextureDirectly(rs, ss, !0), this._unpackFlipY(ss.invertY);
        let Es = Bs.TEXTURE_2D;
        ss.isCube && (Es = Bs.TEXTURE_CUBE_MAP_POSITIVE_X + xs), Bs.texImage2D(Es, fs, Xs, Ys, Gs, ds), this._bindTextureDirectly(rs, null, !0)
      }
      updateTextureComparisonFunction(ss, ds) {
        if (1 === this.Fw) return void qs.d.Error("WebGL 1 does not support texture comparison.");
        const xs = this._gl;
        ss.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ss, !0), 0 === ds ? (xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_COMPARE_FUNC, 515), xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_COMPARE_MODE, xs.NONE)) : (xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_COMPARE_FUNC, ds), xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_COMPARE_MODE, xs.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), 0 === ds ? (xs.texParameteri(xs.TEXTURE_2D, xs.TEXTURE_COMPARE_FUNC, 515), xs.texParameteri(xs.TEXTURE_2D, xs.TEXTURE_COMPARE_MODE, xs.NONE)) : (xs.texParameteri(xs.TEXTURE_2D, xs.TEXTURE_COMPARE_FUNC, ds), xs.texParameteri(xs.TEXTURE_2D, xs.TEXTURE_COMPARE_MODE, xs.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), ss._comparisonFunction = ds
      }
      createInstancesBuffer(ss) {
        const ds = this._gl.createBuffer();
        if (!ds) throw new Error("Unable to create instance buffer");
        const xs = new Es.e(ds);
        return xs.capacity = ss, this.bindArrayBuffer(xs), this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, this._gl.DYNAMIC_DRAW), xs.references = 1, xs
      }
      deleteInstancesBuffer(ss) {
        this._gl.deleteBuffer(ss)
      }
      async _clientWaitAsync(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const fs = this._gl;
        return await new Promise(((Bs, Gs) => {
          (0, Os.e)((() => {
            const xs = fs.clientWaitSync(ss, ds, 0);
            if (xs == fs.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return xs != fs.TIMEOUT_EXPIRED
          }), Bs, Gs, xs)
        }))
      }
      _readPixelsAsync(ss, ds, xs, fs, Bs, Gs, Ys) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const Xs = this._gl,
          rs = Xs.createBuffer();
        Xs.bindBuffer(Xs.PIXEL_PACK_BUFFER, rs), Xs.bufferData(Xs.PIXEL_PACK_BUFFER, Ys.byteLength, Xs.STREAM_READ), Xs.readPixels(ss, ds, xs, fs, Bs, Gs, 0), Xs.bindBuffer(Xs.PIXEL_PACK_BUFFER, null);
        const Es = Xs.fenceSync(Xs.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return Es ? (Xs.flush(), this._clientWaitAsync(Es, 0, 10).then((() => (Xs.deleteSync(Es), Xs.bindBuffer(Xs.PIXEL_PACK_BUFFER, rs), Xs.getBufferSubData(Xs.PIXEL_PACK_BUFFER, 0, Ys), Xs.bindBuffer(Xs.PIXEL_PACK_BUFFER, null), Xs.deleteBuffer(rs), Ys)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(ss, ds) {
            1 === Bs.c.Instances.length && Ks.e.audioEngine && (Ks.e.audioEngine.dispose(), Ks.e.audioEngine = null);
            const xs = ss.getHostWindow();
            xs && "function" === typeof xs.removeEventListener && (xs.removeEventListener("blur", ss._onBlur), xs.removeEventListener("focus", ss._onFocus)), ds && (ds.removeEventListener("focus", ss._onCanvasFocus), ds.removeEventListener("blur", ss._onCanvasBlur), ds.removeEventListener("pointerout", ss._onCanvasPointerOut), ds.removeEventListener("contextmenu", ss._onCanvasContextMenu)), (0, ws.f)() && (document.removeEventListener("fullscreenchange", ss._onFullscreenChange), document.removeEventListener("mozfullscreenchange", ss._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", ss._onFullscreenChange), document.removeEventListener("msfullscreenchange", ss._onFullscreenChange), document.removeEventListener("pointerlockchange", ss._onPointerLockChange), document.removeEventListener("mspointerlockchange", ss._onPointerLockChange), document.removeEventListener("mozpointerlockchange", ss._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", ss._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    gs.ALPHA_DISABLE = 0, gs.ALPHA_ADD = 1, gs.ALPHA_COMBINE = 2, gs.ALPHA_SUBTRACT = 3, gs.ALPHA_MULTIPLY = 4, gs.ALPHA_MAXIMIZED = 5, gs.ALPHA_ONEONE = 6, gs.ALPHA_PREMULTIPLIED = 7, gs.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, gs.ALPHA_INTERPOLATE = 9, gs.ALPHA_SCREENMODE = 10, gs.DELAYLOADSTATE_NONE = 0, gs.DELAYLOADSTATE_LOADED = 1, gs.DELAYLOADSTATE_LOADING = 2, gs.DELAYLOADSTATE_NOTLOADED = 4, gs.NEVER = 512, gs.ALWAYS = 519, gs.LESS = 513, gs.EQUAL = 514, gs.LEQUAL = 515, gs.GREATER = 516, gs.GEQUAL = 518, gs.NOTEQUAL = 517, gs.KEEP = 7680, gs.REPLACE = 7681, gs.INCR = 7682, gs.DECR = 7683, gs.INVERT = 5386, gs.INCR_WRAP = 34055, gs.DECR_WRAP = 34056, gs.TEXTURE_CLAMP_ADDRESSMODE = 0, gs.TEXTURE_WRAP_ADDRESSMODE = 1, gs.TEXTURE_MIRROR_ADDRESSMODE = 2, gs.TEXTUREFORMAT_ALPHA = 0, gs.TEXTUREFORMAT_LUMINANCE = 1, gs.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, gs.TEXTUREFORMAT_RGB = 4, gs.TEXTUREFORMAT_RGBA = 5, gs.TEXTUREFORMAT_RED = 6, gs.TEXTUREFORMAT_R = 6, gs.TEXTUREFORMAT_R16_UNORM = 33322, gs.TEXTUREFORMAT_RG16_UNORM = 33324, gs.TEXTUREFORMAT_RGB16_UNORM = 32852, gs.TEXTUREFORMAT_RGBA16_UNORM = 32859, gs.TEXTUREFORMAT_R16_SNORM = 36760, gs.TEXTUREFORMAT_RG16_SNORM = 36761, gs.TEXTUREFORMAT_RGB16_SNORM = 36762, gs.TEXTUREFORMAT_RGBA16_SNORM = 36763, gs.TEXTUREFORMAT_RG = 7, gs.TEXTUREFORMAT_RED_INTEGER = 8, gs.TEXTUREFORMAT_R_INTEGER = 8, gs.TEXTUREFORMAT_RG_INTEGER = 9, gs.TEXTUREFORMAT_RGB_INTEGER = 10, gs.TEXTUREFORMAT_RGBA_INTEGER = 11, gs.TEXTURETYPE_UNSIGNED_BYTE = 0, gs.TEXTURETYPE_UNSIGNED_INT = 0, gs.TEXTURETYPE_FLOAT = 1, gs.TEXTURETYPE_HALF_FLOAT = 2, gs.TEXTURETYPE_BYTE = 3, gs.TEXTURETYPE_SHORT = 4, gs.TEXTURETYPE_UNSIGNED_SHORT = 5, gs.TEXTURETYPE_INT = 6, gs.TEXTURETYPE_UNSIGNED_INTEGER = 7, gs.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, gs.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, gs.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, gs.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, gs.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, gs.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, gs.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, gs.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, gs.TEXTURE_NEAREST_SAMPLINGMODE = 1, gs.TEXTURE_BILINEAR_SAMPLINGMODE = 2, gs.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, gs.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, gs.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, gs.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, gs.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, gs.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, gs.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, gs.TEXTURE_NEAREST_LINEAR = 7, gs.TEXTURE_NEAREST_NEAREST = 1, gs.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, gs.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, gs.TEXTURE_LINEAR_LINEAR = 2, gs.TEXTURE_LINEAR_NEAREST = 12, gs.TEXTURE_EXPLICIT_MODE = 0, gs.TEXTURE_SPHERICAL_MODE = 1, gs.TEXTURE_PLANAR_MODE = 2, gs.TEXTURE_CUBIC_MODE = 3, gs.TEXTURE_PROJECTION_MODE = 4, gs.TEXTURE_SKYBOX_MODE = 5, gs.TEXTURE_INVCUBIC_MODE = 6, gs.TEXTURE_EQUIRECTANGULAR_MODE = 7, gs.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, gs.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, gs.SCALEMODE_FLOOR = 1, gs.SCALEMODE_NEAREST = 2, gs.SCALEMODE_CEILING = 3
  },
  43701: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    var fs = xs(43665);
    class Bs {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(ss) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ss, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, ss && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, fs.c)(ss.format))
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
        const ds = this._textures[ss],
          xs = this._layerIndices?.[ss] ?? 0,
          fs = this._faceIndices?.[ss] ?? 0;
        return ds.isCube ? 6 * xs + fs : ds.is3D ? 0 : xs
      }
      get samples() {
        return this._samples
      }
      setSamples(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === ss && !xs) return ss;
        const fs = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, ss, ds) : this._engine.updateRenderTargetTextureSampleCount(this, ss);
        return this._samples = ss, fs
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(ss, ds, xs, fs, Bs) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = ss, this._isCube = ds, this._size = xs, this._engine = fs, this._depthStencilTexture = null, this.label = Bs
      }
      setTextures(ss) {
        Array.isArray(ss) ? this._textures = ss : this._textures = ss ? [ss] : null
      }
      setTexture(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[ds] !== ss && (this._textures[ds] && xs && this._textures[ds].dispose(), this._textures[ds] = ss)
      }
      setLayerAndFaceIndices(ss, ds) {
        this._layerIndices = ss, this._faceIndices = ds
      }
      setLayerAndFaceIndex() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== ds && ds >= 0 && (this._layerIndices[ss] = ds), void 0 !== xs && xs >= 0 && (this._faceIndices[ss] = xs)
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Gs = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = xs, this._depthStencilTextureLabel = Gs, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: ds,
          comparisonFunction: ss,
          generateStencil: xs,
          isCube: this._isCube,
          samples: fs,
          depthTextureFormat: Bs,
          label: Gs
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
          const ds = this.textures;
          if (ds && ds.length > 0) {
            let xs = !1,
              fs = ds.length,
              Bs = -1;
            const Gs = ds[ds.length - 1]._source;
            14 !== Gs && 12 !== Gs || (xs = !0, Bs = ds[ds.length - 1].format, fs--);
            const Ys = [],
              Xs = [],
              rs = [],
              Es = [],
              qs = [],
              Ns = [],
              Ks = [],
              ws = {};
            for (let ss = 0; ss < fs; ++ss) {
              const xs = ds[ss];
              Ys.push(xs.samplingMode), Xs.push(xs.type), rs.push(xs.format);
              void 0 !== ws[xs.uniqueId] ? (Es.push(-1), Ks.push(0)) : (ws[xs.uniqueId] = ss, xs.is2DArray ? (Es.push(35866), Ks.push(xs.depth)) : xs.isCube ? (Es.push(34067), Ks.push(0)) : xs.is3D ? (Es.push(32879), Ks.push(xs.depth)) : (Es.push(3553), Ks.push(0))), this._faceIndices && qs.push(this._faceIndices[ss] ?? 0), this._layerIndices && Ns.push(this._layerIndices[ss] ?? 0)
            }
            const Ls = {
                samplingModes: Ys,
                generateMipMaps: ds[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: xs,
                depthTextureFormat: Bs,
                types: Xs,
                formats: rs,
                OEs: fs,
                targetTypes: Es,
                faceIndex: qs,
                layerIndex: Ns,
                layerCounts: Ks,
                label: this.label
              },
              Vs = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            ss = this._engine.createMultipleRenderTarget(Vs, Ls);
            for (let Fs = 0; Fs < fs; ++Fs) {
              if (-1 !== Es[Fs]) continue;
              const xs = ws[ds[Fs].uniqueId];
              ss.setTexture(ss.textures[xs], Fs)
            }
          }
        } else {
          const ds = {};
          if (ds.generateDepthBuffer = this._generateDepthBuffer, ds.generateMipMaps = this.texture?.generateMipMaps ?? !1, ds.generateStencilBuffer = this._generateStencilBuffer, ds.samplingMode = this.texture?.samplingMode, ds.type = this.texture?.type, ds.format = this.texture?.format, ds.noColorAttachment = !this._textures, ds.label = this.label, this.isCube) ss = this._engine.createRenderTargetCubeTexture(this.width, ds);
          else {
            const xs = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            ss = this._engine.createRenderTargetTexture(xs, ds)
          }
          ss.texture && (ss.texture.isReady = !0)
        }
        return ss
      }
      _swapRenderTargetWrapper(ss) {
        if (this._textures && ss._textures)
          for (let ds = 0; ds < this._textures.length; ++ds) this._textures[ds]._swapAndDie(ss._textures[ds], !1), ss._textures[ds].isReady = !0;
        this._depthStencilTexture && ss._depthStencilTexture && (this._depthStencilTexture._swapAndDie(ss._depthStencilTexture), ss._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const ss = this._cloneRenderTargetWrapper();
        if (ss) {
          if (this._depthStencilTexture) {
            const ds = this._depthStencilTexture.samplingMode,
              xs = this._depthStencilTexture.format,
              fs = 2 === ds || 3 === ds || 11 === ds;
            ss.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, fs, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, xs, this._depthStencilTextureLabel)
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
  44167: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static get ForceFullSceneLoadingForIncremental() {
        return fs._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(ss) {
        fs._ForceFullSceneLoadingForIncremental = ss
      }
      static get ShowLoadingScreen() {
        return fs._ShowLoadingScreen
      }
      static set ShowLoadingScreen(ss) {
        fs._ShowLoadingScreen = ss
      }
      static get loggingLevel() {
        return fs._LoggingLevel
      }
      static set loggingLevel(ss) {
        fs._LoggingLevel = ss
      }
      static get CleanBoneMatrixWeights() {
        return fs._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(ss) {
        fs._CleanBoneMatrixWeights = ss
      }
    }
    fs._ForceFullSceneLoadingForIncremental = !1, fs._ShowLoadingScreen = !0, fs._CleanBoneMatrixWeights = !1, fs._LoggingLevel = 0
  },
  43804: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(42004);
    const Bs = new Map;

    function Gs(ss, ds) {
      (function(ss) {
        return Bs.delete(ss)
      })(ss) && fs.d.Warn(`Extension with the name '${ss}' already exists`), Bs.set(ss, ds)
    }

    function Ys(ss, ds) {
      "image/ktx" !== ds && "image/ktx2" !== ds || (ss = ".ktx"), Bs.has(ss) || (ss.endsWith(".ies") && Gs(".ies", (async () => await xs.e(662).then((() => xs(56686))).then((ss => new ss._IESTextureLoader)))), ss.endsWith(".dds") && Gs(".dds", (async () => await xs.e(660).then((() => xs(56690))).then((ss => new ss._DDSTextureLoader)))), ss.endsWith(".basis") && Gs(".basis", (async () => await xs.e(663).then((() => xs(56692))).then((ss => new ss._BasisTextureLoader)))), ss.endsWith(".env") && Gs(".env", (async () => await Promise.all([xs.e(664), xs.e(661)]).then((() => xs(56695))).then((ss => new ss._ENVTextureLoader)))), ss.endsWith(".hdr") && Gs(".hdr", (async () => await xs.e(665).then((() => xs(56729))).then((ss => new ss._HDRTextureLoader)))), (ss.endsWith(".ktx") || ss.endsWith(".ktx2")) && (Gs(".ktx", (async () => await xs.e(666).then((() => xs(56738))).then((ss => new ss._KTXTextureLoader)))), Gs(".ktx2", (async () => await xs.e(666).then((() => xs(56738))).then((ss => new ss._KTXTextureLoader))))), ss.endsWith(".tga") && Gs(".tga", (async () => await xs.e(667).then((() => xs(56751))).then((ss => new ss._TGATextureLoader)))), ss.endsWith(".exr") && Gs(".exr", (async () => await xs.e(668).then((() => xs(56757))).then((ss => new ss._ExrTextureLoader)))));
      const fs = Bs.get(ss);
      return fs ? Promise.resolve(fs(ds)) : null
    }
  },
  44190: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      h: () => Es
    });
    var fs = xs(44014),
      Bs = xs(43748),
      Gs = xs(40317);
    class Ys extends fs.d {
      get dfs() {
        return this._subMaterials
      }
      set dfs(ss) {
        this._subMaterials = ss, this._hookArray(ss)
      }
      getChildren() {
        return this.dfs
      }
      constructor(ss, ds) {
        super(ss, ds, !0), this._waitingSubMaterialsUniqueIds = [], this.x_().addMultiMaterial(this), this.dfs = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(ss) {
        var ds = this;
        const xs = ss.push;
        ss.push = function() {
          for (var fs = arguments.length, Bs = new Array(fs), Gs = 0; Gs < fs; Gs++) Bs[Gs] = arguments[Gs];
          const Ys = xs.apply(ss, Bs);
          return ds._markAllSubMeshesAsTexturesDirty(), Ys
        };
        const fs = ss.splice;
        ss.splice = (ds, xs) => {
          const Bs = fs.call(ss, ds, xs ?? ss.length);
          return this._markAllSubMeshesAsTexturesDirty(), Bs
        }
      }
      getSubMaterial(ss) {
        return ss < 0 || ss >= this.dfs.length ? this.x_().defaultMaterial : this.dfs[ss]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.dfs.map((ss => ss ? ss.getActiveTextures() : [])))
      }
      hasTexture(ss) {
        if (super.hasTexture(ss)) return !0;
        for (let ds = 0; ds < this.dfs.length; ds++)
          if (this.dfs[ds]?.hasTexture(ss)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(ss, ds, xs) {
        for (let fs = 0; fs < this.dfs.length; fs++) {
          const Bs = this.dfs[fs];
          if (Bs) {
            if (Bs._storeEffectOnSubMeshes) {
              if (!Bs.isReadyForSubMesh(ss, ds, xs)) return !1;
              continue
            }
            if (!Bs.isReady(ss)) return !1
          }
        }
        return !0
      }
      clone(ss, ds) {
        const xs = new Ys(ss, this.x_());
        for (let fs = 0; fs < this.dfs.length; fs++) {
          let Bs;
          const Gs = this.dfs[fs];
          Bs = ds && Gs ? Gs.clone(ss + "-" + Gs.name) : this.dfs[fs], xs.dfs.push(Bs)
        }
        return xs
      }
      serialize() {
        const ss = {};
        ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, Bs.c && (ss.tags = Bs.c.GetTags(this)), ss.materialsUniqueIds = [], ss.materials = [];
        for (let ds = 0; ds < this.dfs.length; ds++) {
          const xs = this.dfs[ds];
          xs ? (ss.materialsUniqueIds.push(xs.uniqueId), ss.materials.push(xs.id)) : (ss.materialsUniqueIds.push(null), ss.materials.push(null))
        }
        return ss
      }
      dispose(ss, ds, xs) {
        const fs = this.x_();
        if (!fs) return;
        if (xs)
          for (let Gs = 0; Gs < this.dfs.length; Gs++) {
            const xs = this.dfs[Gs];
            xs && xs.dispose(ss, ds)
          }
        const Bs = fs.multiMaterials.indexOf(this);
        Bs >= 0 && fs.multiMaterials.splice(Bs, 1), super.dispose(ss, ds)
      }
    }
    let Xs = !1;

    function rs(ss, ds) {
      const xs = new Ys(ss.name, ds);
      if (xs.id = ss.id, xs._loadedUniqueId = ss.uniqueId, Bs.c && Bs.c.AddTagsTo(xs, ss.tags), ss.materialsUniqueIds) xs._waitingSubMaterialsUniqueIds = ss.materialsUniqueIds;
      else
        for (const fs of ss.materials) xs.dfs.push(ds.getLastMaterialById(fs));
      return xs
    }

    function Es() {
      Xs || (Xs = !0, Ys.ParseMultiMaterial = rs, (0, Gs.e)("BABYLON.MultiMaterial", Ys))
    }
  },
  43935: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs, Bs, Gs = xs(40273);
    ! function(ss) {
      ss[ss.LOCAL = 0] = "LOCAL", ss[ss.WORLD = 1] = "WORLD", ss[ss.BONE = 2] = "BONE"
    }(fs || (fs = {}));
    class Ys {}
    Ys.X = new Gs.o(1, 0, 0), Ys.Y = new Gs.o(0, 1, 0), Ys.Z = new Gs.o(0, 0, 1),
      function(ss) {
        ss[ss.X = 0] = "X", ss[ss.Y = 1] = "Y", ss[ss.Z = 2] = "Z"
      }(Bs || (Bs = {}))
  },
  43709: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      d: () => Es
    });
    var fs = xs(40273);
    const Bs = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      Gs = [() => 1, ss => ss.y, ss => ss.z, ss => ss.x, ss => ss.x * ss.y, ss => ss.y * ss.z, ss => 3 * ss.z * ss.z - 1, ss => ss.x * ss.z, ss => ss.x * ss.x - ss.y * ss.y],
      Ys = (ss, ds) => Bs[ss] * Gs[ss](ds),
      Xs = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class rs {
      constructor() {
        this.preScaled = !1, this.l00 = fs.o.Zero(), this.l1_1 = fs.o.Zero(), this.l10 = fs.o.Zero(), this.l11 = fs.o.Zero(), this.l2_2 = fs.o.Zero(), this.l2_1 = fs.o.Zero(), this.l20 = fs.o.Zero(), this.l21 = fs.o.Zero(), this.l22 = fs.o.Zero()
      }
      addLight(ss, ds, xs) {
        fs.k.kK[0].set(ds.r, ds.g, ds.b);
        const Bs = fs.k.kK[0],
          Gs = fs.k.kK[1];
        Bs.scaleToRef(xs, Gs), Gs.scaleToRef(Ys(0, ss), fs.k.kK[2]), this.l00.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(1, ss), fs.k.kK[2]), this.l1_1.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(2, ss), fs.k.kK[2]), this.l10.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(3, ss), fs.k.kK[2]), this.l11.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(4, ss), fs.k.kK[2]), this.l2_2.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(5, ss), fs.k.kK[2]), this.l2_1.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(6, ss), fs.k.kK[2]), this.l20.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(7, ss), fs.k.kK[2]), this.l21.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(8, ss), fs.k.kK[2]), this.l22.addInPlace(fs.k.kK[2])
      }
      scaleInPlace(ss) {
        this.l00.scaleInPlace(ss), this.l1_1.scaleInPlace(ss), this.l10.scaleInPlace(ss), this.l11.scaleInPlace(ss), this.l2_2.scaleInPlace(ss), this.l2_1.scaleInPlace(ss), this.l20.scaleInPlace(ss), this.l21.scaleInPlace(ss), this.l22.scaleInPlace(ss)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(Xs[0]), this.l1_1.scaleInPlace(Xs[1]), this.l10.scaleInPlace(Xs[2]), this.l11.scaleInPlace(Xs[3]), this.l2_2.scaleInPlace(Xs[4]), this.l2_1.scaleInPlace(Xs[5]), this.l20.scaleInPlace(Xs[6]), this.l21.scaleInPlace(Xs[7]), this.l22.scaleInPlace(Xs[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(Bs[0]), this.l1_1.scaleInPlace(Bs[1]), this.l10.scaleInPlace(Bs[2]), this.l11.scaleInPlace(Bs[3]), this.l2_2.scaleInPlace(Bs[4]), this.l2_1.scaleInPlace(Bs[5]), this.l20.scaleInPlace(Bs[6]), this.l21.scaleInPlace(Bs[7]), this.l22.scaleInPlace(Bs[8])
      }
      updateFromArray(ss) {
        return fs.o.FromArrayToRef(ss[0], 0, this.l00), fs.o.FromArrayToRef(ss[1], 0, this.l1_1), fs.o.FromArrayToRef(ss[2], 0, this.l10), fs.o.FromArrayToRef(ss[3], 0, this.l11), fs.o.FromArrayToRef(ss[4], 0, this.l2_2), fs.o.FromArrayToRef(ss[5], 0, this.l2_1), fs.o.FromArrayToRef(ss[6], 0, this.l20), fs.o.FromArrayToRef(ss[7], 0, this.l21), fs.o.FromArrayToRef(ss[8], 0, this.l22), this
      }
      updateFromFloatsArray(ss) {
        return fs.o.FromFloatsToRef(ss[0], ss[1], ss[2], this.l00), fs.o.FromFloatsToRef(ss[3], ss[4], ss[5], this.l1_1), fs.o.FromFloatsToRef(ss[6], ss[7], ss[8], this.l10), fs.o.FromFloatsToRef(ss[9], ss[10], ss[11], this.l11), fs.o.FromFloatsToRef(ss[12], ss[13], ss[14], this.l2_2), fs.o.FromFloatsToRef(ss[15], ss[16], ss[17], this.l2_1), fs.o.FromFloatsToRef(ss[18], ss[19], ss[20], this.l20), fs.o.FromFloatsToRef(ss[21], ss[22], ss[23], this.l21), fs.o.FromFloatsToRef(ss[24], ss[25], ss[26], this.l22), this
      }
      static FromArray(ss) {
        return (new rs).updateFromArray(ss)
      }
      static FromPolynomial(ss) {
        const ds = new rs;
        return ds.l00 = ss.xx.scale(.376127).add(ss.yy.scale(.376127)).add(ss.zz.scale(.376126)), ds.l1_1 = ss.y.scale(.977204), ds.l10 = ss.z.scale(.977204), ds.l11 = ss.x.scale(.977204), ds.l2_2 = ss.xy.scale(1.16538), ds.l2_1 = ss.yz.scale(1.16538), ds.l20 = ss.zz.scale(1.34567).subtract(ss.xx.scale(.672834)).subtract(ss.yy.scale(.672834)), ds.l21 = ss.zx.scale(1.16538), ds.l22 = ss.xx.scale(1.16538).subtract(ss.yy.scale(1.16538)), ds.l1_1.scaleInPlace(-1), ds.l11.scaleInPlace(-1), ds.l2_1.scaleInPlace(-1), ds.l21.scaleInPlace(-1), ds.scaleInPlace(Math.PI), ds
      }
    }
    class Es {
      constructor() {
        this.x = fs.o.Zero(), this.y = fs.o.Zero(), this.z = fs.o.Zero(), this.xx = fs.o.Zero(), this.yy = fs.o.Zero(), this.zz = fs.o.Zero(), this.xy = fs.o.Zero(), this.yz = fs.o.Zero(), this.zx = fs.o.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = rs.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(ss) {
        fs.k.kK[0].Bfs(ss.r, ss.g, ss.b);
        const ds = fs.k.kK[0];
        this.xx.addInPlace(ds), this.yy.addInPlace(ds), this.zz.addInPlace(ds)
      }
      scaleInPlace(ss) {
        this.x.scaleInPlace(ss), this.y.scaleInPlace(ss), this.z.scaleInPlace(ss), this.xx.scaleInPlace(ss), this.yy.scaleInPlace(ss), this.zz.scaleInPlace(ss), this.yz.scaleInPlace(ss), this.zx.scaleInPlace(ss), this.xy.scaleInPlace(ss)
      }
      updateFromHarmonics(ss) {
        return this._harmonics = ss, this.x.Xk(ss.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.Xk(ss.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.Xk(ss.l10), this.z.scaleInPlace(1.02333), this.xx.Xk(ss.l00), fs.k.kK[0].Xk(ss.l20).scaleInPlace(.247708), fs.k.kK[1].Xk(ss.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).yrs(fs.k.kK[0]).addInPlace(fs.k.kK[1]), this.yy.Xk(ss.l00), this.yy.scaleInPlace(.886277).yrs(fs.k.kK[0]).yrs(fs.k.kK[1]), this.zz.Xk(ss.l00), fs.k.kK[0].Xk(ss.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(fs.k.kK[0]), this.yz.Xk(ss.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.Xk(ss.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.Xk(ss.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(ss) {
        return (new Es).updateFromHarmonics(ss)
      }
      static FromArray(ss) {
        const ds = new Es;
        return fs.o.FromArrayToRef(ss[0], 0, ds.x), fs.o.FromArrayToRef(ss[1], 0, ds.y), fs.o.FromArrayToRef(ss[2], 0, ds.z), fs.o.FromArrayToRef(ss[3], 0, ds.xx), fs.o.FromArrayToRef(ss[4], 0, ds.yy), fs.o.FromArrayToRef(ss[5], 0, ds.zz), fs.o.FromArrayToRef(ss[6], 0, ds.yz), fs.o.FromArrayToRef(ss[7], 0, ds.zx), fs.o.FromArrayToRef(ss[8], 0, ds.xy), ds
      }
    }
  },
  44178: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ts,
      g: () => Zs
    });
    var fs = xs(43720),
      Bs = xs(40298),
      Gs = xs(40273),
      Ys = xs(43867),
      Xs = xs(44152),
      rs = xs(44183),
      Es = xs(43862),
      qs = xs(44038),
      Ns = xs(43853);
    class Ks {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Gs.o(0, 0, 0), this._diffPositionForCollisions = new Gs.o(0, 0, 0), this._collisionResponse = !0
      }
    }
    var ws, Ls, Vs, Fs = xs(43610),
      is = xs(43787),
      Os = xs(44049),
      ps = xs(40390),
      us = xs(40277),
      gs = xs(43935),
      es = xs(42004),
      Rs = xs(43723),
      Ss = xs(43623),
      bs = xs(40317);

    function Ws(ss, ds) {
      return ss - Math.floor(ss / ds) * ds
    }

    function cs(ss, ds, xs) {
      ss instanceof Float32Array ? Gs.d.FromArrayToRef(ss, ds, xs) : xs.Bfs((0, is.e)(ss[ds]), (0, is.e)(ss[ds + 1]), (0, is.e)(ss[ds + 2]), (0, is.e)(ss[ds + 3]), (0, is.e)(ss[ds + 4]), (0, is.e)(ss[ds + 5]), (0, is.e)(ss[ds + 6]), (0, is.e)(ss[ds + 7]), (0, is.e)(ss[ds + 8]), (0, is.e)(ss[ds + 9]), (0, is.e)(ss[ds + 10]), (0, is.e)(ss[ds + 11]), (0, is.e)(ss[ds + 12]), (0, is.e)(ss[ds + 13]), (0, is.e)(ss[ds + 14]), (0, is.e)(ss[ds + 15]))
    }

    function Hs(ss, ds, xs, fs, Bs, Xs, rs, Es, qs) {
      const Ns = xs.texture,
        Ks = Ns?.getInternalTexture(),
        ws = Ks?._bufferView;
      if (!(ws instanceof Float32Array) && !(ws instanceof Uint16Array)) return es.d.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const Ls = Ns.getSize(),
        Vs = function(ss, ds) {
          const xs = ss.y - ss.x + 1,
            fs = ds * ss.w / xs,
            Bs = fs < 1 ? 0 : 1,
            Gs = xs - Bs;
          let Ys = Ws(fs - Math.floor(fs), 1) * Gs;
          return Ys = Ws(Ys + ss.z, Gs), Math.floor(Ys) + ss.x + Bs
        }(fs, xs.time);
      if (!isFinite(Vs) || Vs < 0 || Vs >= Ls.height) return es.d.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const Fs = Gs.k.kK[0],
        is = Gs.k.Matrix[0],
        Os = Gs.k.Matrix[1],
        ps = Vs * Ls.width * 4,
        us = ds === Ys.l.NormalKind ? Gs.o.TransformNormalFromFloatsToRef : Gs.o.TransformCoordinatesFromFloatsToRef;
      for (let Gs = 0, Ys = 0; Gs < ss.length; Gs += 3, Ys += 4) {
        let ds, xs;
        for (is.reset(), ds = 0; ds < 4 && ds < qs; ds++) xs = Xs[Ys + ds], xs > 0 && (cs(ws, ps + 16 * Math.floor(Bs[Ys + ds]), Os), Os.scaleAndAddToRef(xs, is));
        if (rs && Es)
          for (ds = 0; ds < 4 && ds + 4 < qs; ds++) xs = Es[Ys + ds], xs > 0 && (cs(ws, ps + 16 * Math.floor(rs[Ys + ds]), Os), Os.scaleAndAddToRef(xs, is));
        us(ss[Gs], ss[Gs + 1], ss[Gs + 2], is, Fs), Fs.toArray(ss, Gs)
      }
      return !0
    }
    class vs {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Gs.o.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class Us {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new vs, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new Ks, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let Ts = (() => {
        var ss;
        let ds, Ks = rs.d,
          ws = [];
        return ss = class extends Ks {
          static get BILLBOARDMODE_NONE() {
            return rs.d.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return rs.d.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return rs.d.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return rs.d.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return rs.d.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return rs.d.BILLBOARDMODE_USE_POSITION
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
          set kq(ss) {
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
            const ds = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = ss, (1 === ds && 1 !== ss || 1 !== ds && 1 === ss) && this._markSubMeshesAsDirty((ss => {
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
            this._internalAbstractMeshDataInfo._material !== ss && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = ss, ss && ss.meshMap && (ss.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.KU && (this.resetDrawCache(void 0, null == ss), this._unBindEffect()))
          }
          getMaterialForRenderPass(ss) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[ss]
          }
          setMaterialForRenderPass(ss, ds) {
            this.resetDrawCache(ss), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const xs = this._internalAbstractMeshDataInfo._materialForRenderPass[ss];
            xs?.meshMap?.[this.uniqueId] && (xs.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[ss] = ds, ds && ds.meshMap && (ds.meshMap[this.uniqueId] = this)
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
            const ds = this._internalAbstractMeshDataInfo._skeleton;
            ds && ds.needInitialSkinMatrix && ds._unregisterMeshWithPoseMatrix(this), ss && ss.needInitialSkinMatrix && ss._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = ss, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(ds) {
            var xs;
            let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(ds, fs, !1), xs = this, this._internalAbstractMeshDataInfo = new Us, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = ss.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new Bs.c, this.onCollisionPositionChangeObservable = new Bs.c, this.onMaterialChangedObservable = new Bs.c, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.jL = ss.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = ps.c.Red(), this.outlineWidth = .02, this.overlayColor = ps.c.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.QK = !1, this.nK = !1, this.actionManager = null, this.ellipsoid = new Gs.o(.5, 1, .5), this.ellipsoidOffset = new Gs.o(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new ps.d(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                r_: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new Bs.c, this._onCollisionPositionChange = function(ss, ds) {
                let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                ds.subtractToRef(xs._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, xs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), xs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > Ss.e.CollisionsEpsilon && xs.position.addInPlace(xs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), fs && xs.onCollideObservable.notifyObservers(fs), xs.onCollisionPositionChangeObservable.notifyObservers(xs.position)
              }, fs = this.x_(), this.layerMask = fs.defaultRenderableLayerMask, fs.SGs(this), this._resyncLightSources(), this._uniformBuffer = new Ns.c(this.x_().IK(), void 0, void 0, ds, !this.x_().IK().isWebGPU), this._buildUniformLayout(), fs.performancePriority) {
              case 2:
                this.nK = !0;
              case 1:
                this.QK = !0, this.jL = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(ss) {
            const ds = this._uniformBuffer;
            ds.Qxs("world", ss), ds.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), ds.update()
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
            let ds = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            ds += ", # of submeshes: " + (this.KU ? this.KU.length : 0);
            const xs = this._internalAbstractMeshDataInfo._skeleton;
            return xs && (ds += ", skeleton: " + xs.name), ss && (ds += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], ds += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.r_ ? "YES" : "NO")), ds
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== rs.d.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(ss) {
            let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (ds || this.actionManager.isRecursive)) {
              if (!ss) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(ss)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(ss, !1) : null
          }
          _releaseRenderPassId(ss) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.KU) {
              for (const ss of this.KU) ss._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const ss of this.x_().lights) ss.isEnabled() && ss.canAffectMesh(this) && this._lightSources.push(ss);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(ss) {
            const ds = ss.isEnabled() && ss.canAffectMesh(this),
              xs = this._lightSources.indexOf(ss);
            let fs = !1;
            if (-1 === xs) {
              if (!ds) return;
              this._lightSources.push(ss)
            } else {
              if (ds) return;
              fs = !0, this._lightSources.splice(xs, 1)
            }
            this._markSubMeshesAsLightDirty(fs)
          }
          _unBindEffect() {
            for (const ss of this.KU) ss.setEffect(null)
          }
          _removeLightSource(ss, ds) {
            const xs = this._lightSources.indexOf(ss); - 1 !== xs && (this._lightSources.splice(xs, 1), this._markSubMeshesAsLightDirty(ds))
          }
          _markSubMeshesAsDirty(ss) {
            if (this.KU)
              for (const ds of this.KU)
                for (let xs = 0; xs < ds._drawWrappers.length; ++xs) {
                  const fs = ds._drawWrappers[xs];
                  fs && fs.defines && fs.defines.markAllAsDirty && ss(fs.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((ds => ds.markAsLightDirty(ss)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((ss => ss.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((ss => ss.markAsMiscDirty()))
          }
          MJs(ss) {
            return this._currentRenderId = Number.MAX_VALUE, super.MJs(ss), this._isDirty = !0, this
          }
          resetDrawCache(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.KU)
              for (const xs of this.KU) xs.resetDrawCache(ss, ds)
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
          HGs() {
            return null
          }
          getVerticesData(ss) {
            return null
          }
          setVerticesData(ss, ds, xs, fs) {
            return this
          }
          updateVerticesData(ss, ds, xs, fs) {
            return this
          }
          setIndices(ss, ds) {
            return this
          }
          isVerticesDataPresent(ss) {
            return !1
          }
          A_() {
            return this._masterMesh ? this._masterMesh.A_() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.A_()
          }
          setBoundingInfo(ss) {
            return this._boundingInfo = ss, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(ss, ds, xs) {
            return this._boundingInfo = new qs.e(ss, ds, xs), this._boundingInfo
          }
          normalizeToUnitCube() {
            let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              xs = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(ss, ds, xs)
          }
          get useBones() {
            return this.skeleton && this.x_().skeletonsEnabled && this.isVerticesDataPresent(Ys.l.MatricesIndicesKind) && this.isVerticesDataPresent(Ys.l.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(ss) {}
          _activate(ss, ds) {
            return this._renderId = ss, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === rs.d.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get J_() {
            return !1
          }
          get LEs() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(ss, ds, xs) {
            return this.position.addInPlace(this.calcMovePOV(ss, ds, xs)), this
          }
          calcMovePOV(ss, ds, xs) {
            const fs = new Gs.d;
            (this.rotationQuaternion ? this.rotationQuaternion : Gs.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(fs);
            const Bs = Gs.o.Zero(),
              Ys = this.definedFacingForward ? -1 : 1;
            return Gs.o.TransformCoordinatesFromFloatsToRef(ss * Ys, ds, xs * Ys, fs, Bs), Bs
          }
          rotatePOV(ss, ds, xs) {
            return this.rotation.addInPlace(this.calcRotatePOV(ss, ds, xs)), this
          }
          calcRotatePOV(ss, ds, xs) {
            const fs = this.definedFacingForward ? 1 : -1;
            return new Gs.o(ss * fs, ds, xs * fs)
          }
          _refreshBoundingInfo(ss, ds) {
            if (ss) {
              const xs = (0, Os.f)(ss, 0, this.getTotalVertices(), ds);
              this._boundingInfo ? this._boundingInfo.reConstruct(xs.minimum, xs.maximum) : this._boundingInfo = new qs.e(xs.minimum, xs.maximum)
            }
            if (this.KU)
              for (let xs = 0; xs < this.KU.length; xs++) this.KU[xs].refreshBoundingInfo(ss);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(ss) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(ss.minimum, ss.maximum) : this._boundingInfo = new qs.e(ss.minimum, ss.maximum), this.KU)
              for (let ds = 0; ds < this.KU.length; ds++) this.KU[ds].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(ss, ds, xs, fs, Bs, Xs, rs) {
            ! function(ss, ds, xs, fs, Bs, Xs, rs) {
              const Es = Gs.k.kK[0],
                qs = Gs.k.Matrix[0],
                Ns = Gs.k.Matrix[1],
                Ks = ds === Ys.l.NormalKind ? Gs.o.TransformNormalFromFloatsToRef : Gs.o.TransformCoordinatesFromFloatsToRef;
              for (let Ys = 0, ws = 0; Ys < ss.length; Ys += 3, ws += 4) {
                let ds, Ls;
                for (qs.reset(), ds = 0; ds < 4; ds++) Ls = Bs[ws + ds], Ls > 0 && (Gs.d.FromFloat32ArrayToRefScaled(xs, Math.floor(16 * fs[ws + ds]), Ls, Ns), qs.addToSelf(Ns));
                if (Xs && rs)
                  for (ds = 0; ds < 4; ds++) Ls = rs[ws + ds], Ls > 0 && (Gs.d.FromFloat32ArrayToRefScaled(xs, Math.floor(16 * Xs[ws + ds]), Ls, Ns), qs.addToSelf(Ns));
                Ks(ss[Ys], ss[Ys + 1], ss[Ys + 2], qs, Es), Es.toArray(ss, Ys)
              }
            }(ss, ds, xs, fs, Bs, Xs, rs)
          }
          _getData(ds, xs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ys.l.PositionKind;
            const Bs = ds.cache,
              Xs = ss => {
                if (Bs) {
                  const ds = Bs._vertexData || (Bs._vertexData = {});
                  return ds[ss] || this.copyVerticesData(ss, ds), ds[ss]
                }
                return this.getVerticesData(ss)
              };
            if (xs || (xs = Xs(fs)), !xs) return null;
            Bs ? (Bs._outputData ? Bs._outputData.set(xs) : Bs._outputData = new Float32Array(xs), xs = Bs._outputData) : (ds.applyMorph && this.morphTargetManager || ds.applySkeleton && this.skeleton || ds.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (xs = xs.slice()), ds.applyMorph && this.morphTargetManager && function(ss, ds, xs) {
              let fs;
              switch (ds) {
                case Ys.l.PositionKind:
                  fs = ss => ss.getPositions();
                  break;
                case Ys.l.NormalKind:
                  fs = ss => ss.getNormals();
                  break;
                case Ys.l.TangentKind:
                  fs = ss => ss.getTangents();
                  break;
                case Ys.l.UVKind:
                  fs = ss => ss.getUVs();
                  break;
                case Ys.l.UV2Kind:
                  fs = ss => ss.getUV2s();
                  break;
                case Ys.l.ColorKind:
                  fs = ss => ss.getColors();
                  break;
                default:
                  return
              }
              for (let Bs = 0; Bs < ss.length; Bs++) {
                let ds = ss[Bs];
                for (let Gs = 0; Gs < xs.numTargets; Gs++) {
                  const Ys = xs.getTarget(Gs),
                    Xs = Ys.influence;
                  if (0 !== Xs) {
                    const xs = fs(Ys);
                    xs && (ds += (xs[Bs] - ss[Bs]) * Xs)
                  }
                }
                ss[Bs] = ds
              }
            }(xs, fs, this.morphTargetManager);
            const rs = this.bakedVertexAnimationManager;
            let Es = !1;
            if (ds.applyBakedVertexAnimation && rs?.isEnabled) {
              const ss = Xs(Ys.l.MatricesIndicesKind),
                Bs = Xs(Ys.l.MatricesWeightsKind);
              if (Bs && ss) {
                const Gs = this.numBoneInfluencers > 4,
                  qs = Gs ? Xs(Ys.l.MatricesIndicesExtraKind) : null,
                  Ns = Gs ? Xs(Ys.l.MatricesWeightsExtraKind) : null;
                Es = Hs(xs, fs, rs, ds.bakedVertexAnimationSettings ?? rs.animationParameters, ss, Bs, qs, Ns, this.numBoneInfluencers)
              }
            }
            if (!Es && ds.applySkeleton && this.skeleton) {
              const ds = Xs(Ys.l.MatricesIndicesKind),
                Bs = Xs(Ys.l.MatricesWeightsKind);
              if (Bs && ds) {
                const Gs = this.numBoneInfluencers > 4,
                  rs = Gs ? Xs(Ys.l.MatricesIndicesExtraKind) : null,
                  Es = Gs ? Xs(Ys.l.MatricesWeightsExtraKind) : null,
                  qs = this.skeleton.getTransformMatrices(this);
                ss._ApplySkeleton(xs, fs, qs, ds, Bs, rs, Es)
              }
            }
            if (!1 !== ds.updatePositionsArray && fs === Ys.l.PositionKind) {
              const ss = this._internalAbstractMeshDataInfo._positions || [],
                ds = ss.length;
              if (ss.length = xs.length / 3, ds < ss.length)
                for (let xs = ds; xs < ss.length; xs++) ss[xs] = new Gs.o;
              for (let fs = 0, Bs = 0; fs < ss.length; fs++, Bs += 3) ss[fs].Bfs(xs[Bs], xs[Bs + 1], xs[Bs + 2]);
              this._internalAbstractMeshDataInfo._positions = ss
            }
            return xs
          }
          getNormalsData() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: ss,
              applyMorph: ds,
              updatePositionsArray: !1
            }, null, Ys.l.NormalKind)
          }
          gjs() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: ss,
              applyMorph: ds,
              updatePositionsArray: !1
            }, xs, Ys.l.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new qs.e(Gs.o.Zero(), Gs.o.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(ss) {
            if (!this.KU) return this;
            const ds = this.KU.length;
            for (let xs = 0; xs < ds; xs++) {
              const fs = this.KU[xs];
              (ds > 1 || !fs.IsGlobal) && fs.updateBoundingInfo(ss)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.nK || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(ss) {
            return this.A_().isInFrustum(ss, this.cullingStrategy)
          }
          isCompletelyInFrustum(ss) {
            return this.A_().isCompletelyInFrustum(ss)
          }
          qEs(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              xs = arguments.length > 2 ? arguments[2] : void 0;
            const fs = this.A_(),
              Bs = ss.A_();
            if (fs.intersects(Bs, ds)) return !0;
            if (xs)
              for (const Gs of this.getChildMeshes())
                if (Gs.qEs(ss, ds, !0)) return !0;
            return !1
          }
          intersectsPoint(ss) {
            return this.A_().intersectsPoint(ss)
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
            let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const xs = this.x_().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = xs.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, xs.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, ss, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, ds), this
          }
          _collideForSubMesh(ss, ds, xs) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!ss._lastColliderWorldVertices || !ss._lastColliderTransformMatrix.equals(ds)) {
              ss._lastColliderTransformMatrix = ds.clone(), ss._lastColliderWorldVertices = [], ss._trianglePlanes = [];
              const xs = ss.verticesStart,
                fs = ss.verticesStart + ss.verticesCount;
              for (let Bs = xs; Bs < fs; Bs++) ss._lastColliderWorldVertices.push(Gs.o.TransformCoordinates(this._positions[Bs], ds))
            }
            return xs._collide(ss._trianglePlanes, ss._lastColliderWorldVertices, this.HGs(), ss.indexStart, ss.indexStart + ss.indexCount, ss.verticesStart, !!ss.MK(), this, this._shouldConvertRHS(), 7 === ss.MK()?.fillMode), this
          }
          _processCollisionsForSubMeshes(ss, ds) {
            const xs = this._scene.getCollidingSubMeshCandidates(this, ss),
              fs = xs.length;
            for (let Bs = 0; Bs < fs; Bs++) {
              const Gs = xs.data[Bs];
              fs > 1 && !Gs._checkCollision(ss) || this._collideForSubMesh(Gs, ds, ss)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(ss) {
            if (!this.A_()._checkCollision(ss)) return this;
            const ds = Gs.k.Matrix[0],
              xs = Gs.k.Matrix[1];
            return Gs.d.ScalingToRef(1 / ss._radius.x, 1 / ss._radius.y, 1 / ss._radius.z, ds), this.worldMatrixFromCache.multiplyToRef(ds, xs), this._processCollisionsForSubMeshes(ss, xs), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(ss, ds, xs) {
            let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Bs = arguments.length > 4 ? arguments[4] : void 0,
              Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const Xs = new Es.c,
              rs = this.getClassName(),
              qs = "InstancedLinesMesh" === rs || "LinesMesh" === rs || "GreasedLineMesh" === rs ? this.intersectionThreshold : 0,
              Ns = this.A_();
            if (!this.KU) return Xs;
            if (!Ys && (!ss.intersectsSphere(Ns.Irs, qs) || !ss.intersectsBox(Ns.boundingBox, qs))) return Xs;
            if (fs) return Xs.hit = !Ys, Xs.pickedMesh = Ys ? null : this, Xs.distance = Ys ? 0 : Gs.o.Distance(ss.origin, Ns.Irs.center), Xs.subMeshId = 0, Xs;
            if (!this._generatePointsArray()) return Xs;
            let Ks = null;
            const ws = this._scene.getIntersectingSubMeshCandidates(this, ss),
              Ls = ws.length;
            let Vs = !1;
            for (let Gs = 0; Gs < Ls; Gs++) {
              const ss = ws.data[Gs].MK();
              if (ss && (7 == ss.fillMode || 0 == ss.fillMode || 1 == ss.fillMode || 2 == ss.fillMode || 4 == ss.fillMode)) {
                Vs = !0;
                break
              }
            }
            if (!Vs) return Xs.hit = !0, Xs.pickedMesh = this, Xs.distance = Gs.o.Distance(ss.origin, Ns.Irs.center), Xs.subMeshId = -1, Xs;
            for (let Gs = 0; Gs < Ls; Gs++) {
              const fs = ws.data[Gs];
              if (Ls > 1 && !Ys && !fs.canIntersects(ss)) continue;
              const Bs = fs.intersects(ss, this._positions, this.HGs(), ds, xs);
              if (Bs && (ds || !Ks || Bs.distance < Ks.distance) && (Ks = Bs, Ks.subMeshId = fs._id, Ks._internalSubMeshId = Gs, ds)) break
            }
            if (Ks) {
              const ds = Bs ?? this.getWorldMatrix(),
                xs = Gs.k.kK[0],
                fs = Gs.k.kK[1];
              Gs.o.TransformCoordinatesToRef(ss.origin, ds, xs), ss.direction.scaleToRef(Ks.distance, fs);
              const Ys = Gs.o.TransformNormal(fs, ds).addInPlace(xs);
              return Xs.hit = !0, Xs.distance = Gs.o.Distance(xs, Ys), Xs.pickedPoint = Ys, Xs.pickedMesh = this, Xs.bu = Ks.bu || 0, Xs.bv = Ks.bv || 0, Xs.subMeshFaceId = Ks.faceId, Xs.faceId = Ks.faceId + ws.data[Ks._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), Xs.subMeshId = Ks.subMeshId, Xs
            }
            return Xs
          }
          clone(ss, ds, xs) {
            return null
          }
          releaseSubMeshes() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.KU)
              for (; this.KU.length;) this.KU[0].dispose(ss);
            else this.KU = [];
            return this
          }
          dispose(ss) {
            let ds, xs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const fs = this.x_();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), fs.freeActiveMeshes(), fs.freeRenderingGroups(), fs.renderingManager.maintainStateBetweenFrames && fs.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((ss => ss !== this && ss.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), ds = 0; ds < this._intersectionsInProgress.length; ds++) {
              const ss = this._intersectionsInProgress[ds],
                xs = ss._intersectionsInProgress.indexOf(this);
              ss._intersectionsInProgress.splice(xs, 1)
            }
            this._intersectionsInProgress.length = 0;
            const Bs = fs.lights;
            for (const Ys of Bs) {
              let ss = Ys.includedOnlyMeshes.indexOf(this); - 1 !== ss && Ys.includedOnlyMeshes.splice(ss, 1), ss = Ys.excludedMeshes.indexOf(this), -1 !== ss && Ys.excludedMeshes.splice(ss, 1);
              const ds = Ys.getShadowGenerators();
              if (ds) {
                const xs = ds.values();
                for (let ds = xs.next(); !0 !== ds.done; ds = xs.next()) {
                  const xs = ds.value.getShadowMap();
                  xs && xs.renderList && (ss = xs.renderList.indexOf(this), -1 !== ss && xs.renderList.splice(ss, 1))
                }
              }
            }
            this.releaseSubMeshes(fs._isDisposing);
            const Gs = fs.IK();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Gs.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Gs.wipeCaches(), fs.N_(this), this._parentContainer) {
              const ss = this._parentContainer.meshes.indexOf(this);
              ss > -1 && this._parentContainer.meshes.splice(ss, 1), this._parentContainer = null
            }
            if (xs && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !ss)
              for (ds = 0; ds < fs.pU.length; ds++) fs.pU[ds].emitter === this && (fs.pU[ds].dispose(), ds--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(ss, xs)
          }
          _initFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            ss.facetNormals || (ss.facetNormals = []), ss.facetPositions || (ss.facetPositions = []), ss.facetPartitioning || (ss.facetPartitioning = new Array), ss.facetNb = this.HGs().length / 3 | 0, ss.partitioningSubdivisions = ss.partitioningSubdivisions ? ss.partitioningSubdivisions : 10, ss.partitioningBBoxRatio = ss.partitioningBBoxRatio ? ss.partitioningBBoxRatio : 1.01;
            for (let ds = 0; ds < ss.facetNb; ds++) ss.facetNormals[ds] = Gs.o.Zero(), ss.facetPositions[ds] = Gs.o.Zero();
            return ss.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            ss.facetDataEnabled || this._initFacetData();
            const ds = this.getVerticesData(Ys.l.PositionKind),
              xs = this.HGs(),
              fs = this.getVerticesData(Ys.l.NormalKind)?.slice(),
              Bs = this.A_();
            if (ss.facetDepthSort && !ss.facetDepthSortEnabled) {
              if (ss.facetDepthSortEnabled = !0, xs instanceof Uint16Array) ss.depthSortedIndices = new Uint16Array(xs);
              else if (xs instanceof Uint32Array) ss.depthSortedIndices = new Uint32Array(xs);
              else {
                let ds = !1;
                for (let ss = 0; ss < xs.length; ss++)
                  if (xs[ss] > 65535) {
                    ds = !0;
                    break
                  } ss.depthSortedIndices = ds ? new Uint32Array(xs) : new Uint16Array(xs)
              }
              if (ss.facetDepthSortFunction = function(ss, ds) {
                  return ds.sqDistance - ss.sqDistance
                }, !ss.facetDepthSortFrom) {
                const ds = this.x_().activeCamera;
                ss.facetDepthSortFrom = ds ? ds.position : Gs.o.Zero()
              }
              ss.depthSortedFacets = [];
              for (let ds = 0; ds < ss.facetNb; ds++) {
                const xs = {
                  ind: 3 * ds,
                  sqDistance: 0
                };
                ss.depthSortedFacets.push(xs)
              }
              ss.invertedMatrix = Gs.d.Identity(), ss.facetDepthSortOrigin = Gs.o.Zero()
            }
            ss.bbSize.x = Bs.maximum.x - Bs.minimum.x > us.b ? Bs.maximum.x - Bs.minimum.x : us.b, ss.bbSize.y = Bs.maximum.y - Bs.minimum.y > us.b ? Bs.maximum.y - Bs.minimum.y : us.b, ss.bbSize.z = Bs.maximum.z - Bs.minimum.z > us.b ? Bs.maximum.z - Bs.minimum.z : us.b;
            let rs = ss.bbSize.x > ss.bbSize.y ? ss.bbSize.x : ss.bbSize.y;
            if (rs = rs > ss.bbSize.z ? rs : ss.bbSize.z, ss.subDiv.max = ss.partitioningSubdivisions, ss.subDiv.X = Math.floor(ss.subDiv.max * ss.bbSize.x / rs), ss.subDiv.Y = Math.floor(ss.subDiv.max * ss.bbSize.y / rs), ss.subDiv.Z = Math.floor(ss.subDiv.max * ss.bbSize.z / rs), ss.subDiv.X = ss.subDiv.X < 1 ? 1 : ss.subDiv.X, ss.subDiv.Y = ss.subDiv.Y < 1 ? 1 : ss.subDiv.Y, ss.subDiv.Z = ss.subDiv.Z < 1 ? 1 : ss.subDiv.Z, ss.facetParameters.facetNormals = this.getFacetLocalNormals(), ss.facetParameters.facetPositions = this.getFacetLocalPositions(), ss.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), ss.facetParameters.bInfo = Bs, ss.facetParameters.bbSize = ss.bbSize, ss.facetParameters.subDiv = ss.subDiv, ss.facetParameters.ratio = this.partitioningBBoxRatio, ss.facetParameters.depthSort = ss.facetDepthSort, ss.facetDepthSort && ss.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(ss.invertedMatrix), Gs.o.TransformCoordinatesToRef(ss.facetDepthSortFrom, ss.invertedMatrix, ss.facetDepthSortOrigin), ss.facetParameters.distanceTo = ss.facetDepthSortOrigin), ss.facetParameters.depthSortedFacets = ss.depthSortedFacets, fs && Xs.d.ComputeNormals(ds, xs, fs, ss.facetParameters), ss.facetDepthSort && ss.facetDepthSortEnabled) {
              ss.depthSortedFacets.sort(ss.facetDepthSortFunction);
              const ds = ss.depthSortedIndices.length / 3 | 0;
              for (let fs = 0; fs < ds; fs++) {
                const ds = ss.depthSortedFacets[fs].ind;
                ss.depthSortedIndices[3 * fs] = xs[ds], ss.depthSortedIndices[3 * fs + 1] = xs[ds + 1], ss.depthSortedIndices[3 * fs + 2] = xs[ds + 2]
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
            const ds = Gs.o.Zero();
            return this.getFacetPositionToRef(ss, ds), ds
          }
          getFacetPositionToRef(ss, ds) {
            const xs = this.getFacetLocalPositions()[ss],
              fs = this.getWorldMatrix();
            return Gs.o.TransformCoordinatesToRef(xs, fs, ds), this
          }
          getFacetNormal(ss) {
            const ds = Gs.o.Zero();
            return this.getFacetNormalToRef(ss, ds), ds
          }
          getFacetNormalToRef(ss, ds) {
            const xs = this.getFacetLocalNormals()[ss];
            return Gs.o.TransformNormalToRef(xs, this.getWorldMatrix(), ds), this
          }
          getFacetsAtLocalCoordinates(ss, ds, xs) {
            const fs = this.A_(),
              Bs = this._internalAbstractMeshDataInfo._facetData,
              Gs = Math.floor((ss - fs.minimum.x * Bs.partitioningBBoxRatio) * Bs.subDiv.X * Bs.partitioningBBoxRatio / Bs.bbSize.x),
              Ys = Math.floor((ds - fs.minimum.y * Bs.partitioningBBoxRatio) * Bs.subDiv.Y * Bs.partitioningBBoxRatio / Bs.bbSize.y),
              Xs = Math.floor((xs - fs.minimum.z * Bs.partitioningBBoxRatio) * Bs.subDiv.Z * Bs.partitioningBBoxRatio / Bs.bbSize.z);
            return Gs < 0 || Gs > Bs.subDiv.max || Ys < 0 || Ys > Bs.subDiv.max || Xs < 0 || Xs > Bs.subDiv.max ? null : Bs.facetPartitioning[Gs + Bs.subDiv.max * Ys + Bs.subDiv.max * Bs.subDiv.max * Xs]
          }
          getClosestFacetAtCoordinates(ss, ds, xs, fs) {
            let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Xs = this.getWorldMatrix(),
              rs = Gs.k.Matrix[5];
            Xs.invertToRef(rs);
            const Es = Gs.k.kK[8];
            Gs.o.TransformCoordinatesFromFloatsToRef(ss, ds, xs, rs, Es);
            const qs = this.getClosestFacetAtLocalCoordinates(Es.x, Es.y, Es.z, fs, Bs, Ys);
            return fs && Gs.o.TransformCoordinatesFromFloatsToRef(fs.x, fs.y, fs.z, Xs, fs), qs
          }
          getClosestFacetAtLocalCoordinates(ss, ds, xs, fs) {
            let Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              ws = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Ls = null;
            const Vs = this.getFacetLocalPositions(),
              Fs = this.getFacetLocalNormals(),
              is = this.getFacetsAtLocalCoordinates(ss, ds, xs);
            if (!is) return null;
            let Os, ps, us, gs, es = Number.MAX_VALUE;
            for (let Rs = 0; Rs < is.length; Rs++) ps = is[Rs], us = Fs[ps], gs = Vs[ps], Xs = (ss - gs.x) * us.x + (ds - gs.y) * us.y + (xs - gs.z) * us.z, (!Ks || Ks && ws && Xs >= 0 || Ks && !ws && Xs <= 0) && (Xs = us.x * gs.x + us.y * gs.y + us.z * gs.z, rs = -(us.x * ss + us.y * ds + us.z * xs - Xs) / (us.x * us.x + us.y * us.y + us.z * us.z), Es = ss + us.x * rs, qs = ds + us.y * rs, Ns = xs + us.z * rs, Bs = Es - ss, Gs = qs - ds, Ys = Ns - xs, Os = Bs * Bs + Gs * Gs + Ys * Ys, Os < es && (es = Os, Ls = ps, fs && (fs.x = Es, fs.y = qs, fs.z = Ns)));
            return Ls
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            return ss.facetDataEnabled && (ss.facetDataEnabled = !1, ss.facetPositions = [], ss.facetNormals = [], ss.facetPartitioning = new Array, ss.facetParameters = {}, ss.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(ss, ds) {
            return this
          }
          createNormals(ss) {
            const ds = this.getVerticesData(Ys.l.PositionKind),
              xs = this.HGs();
            let fs;
            return fs = this.isVerticesDataPresent(Ys.l.NormalKind) ? this.getVerticesData(Ys.l.NormalKind) : [], Xs.d.ComputeNormals(ds, xs, fs, {
              useRightHandedSystem: this.x_().useRightHandedSystem
            }), this.setVerticesData(Ys.l.NormalKind, fs, ss), this
          }
          async optimizeIndicesAsync() {
            const ss = this.HGs();
            if (!ss) return this;
            const {
              OptimizeIndices: ds
            } = await xs.e(704).then((() => xs(57443)));
            return ds(ss), this.setIndices(ss, this.getTotalVertices()), this
          }
          alignWithNormal(ss, ds) {
            ds || (ds = gs.d.Y);
            const xs = Gs.k.kK[0],
              fs = Gs.k.kK[1];
            return Gs.o.CrossToRef(ds, ss, fs), Gs.o.CrossToRef(ss, fs, xs), this.rotationQuaternion ? Gs.f.RotationQuaternionFromAxisToRef(xs, ss, fs, this.rotationQuaternion) : Gs.o.RotationFromAxisToRef(xs, ss, fs, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, Fs.h)("EdgesRenderer")
          }
          enableEdgesRendering(ss, ds, xs) {
            throw (0, Fs.h)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.pU.filter((ss => ss.emitter === this))
          }
        }, (() => {
          const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ks[Symbol.metadata] ?? null) : void 0;
          ds = [Rs.h.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, fs.h)(ss, null, ds, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: ss => "_ApplySkeleton" in ss,
              get: ss => ss._ApplySkeleton
            },
            metadata: xs
          }, null, ws), xs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: xs
          })
        })(), ss.OCCLUSION_TYPE_NONE = ((0, fs.l)(ss, ws), 0), ss.OCCLUSION_TYPE_OPTIMISTIC = 1, ss.OCCLUSION_TYPE_STRICT = 2, ss.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, ss.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, ss.CULLINGSTRATEGY_STANDARD = 0, ss.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, ss.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, ss.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, ss.DefaultIsPickable = !0, ss
      })(),
      ys = !1;

    function Zs() {
      ys || (ys = !0, (0, bs.e)("BABYLON.AbstractMesh", Ts))
    }(ws = Ts.prototype).createOrUpdateSubmeshesOctree ?? (ws.createOrUpdateSubmeshesOctree = (0, Fs.g)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Ls = Ts.prototype).getPhysicsImpostor ?? (Ls.getPhysicsImpostor = (0, Fs.g)("AbstractMesh", "getPhysicsImpostor")), (Vs = Ts.prototype).setPhysicsLinkWith ?? (Vs.setPhysicsLinkWith = (0, Fs.g)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(Ts.prototype, "occlusionRetryCount") || Object.defineProperty(Ts.prototype, "occlusionRetryCount", (0, Fs.f)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(Ts.prototype, "occlusionType") || Object.defineProperty(Ts.prototype, "occlusionType", (0, Fs.f)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(Ts.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(Ts.prototype, "occlusionQueryAlgorithmType", (0, Fs.f)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(Ts.prototype, "isOccluded") || Object.defineProperty(Ts.prototype, "isOccluded", (0, Fs.f)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(Ts.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(Ts.prototype, "isOcclusionQueryInProgress", (0, Fs.f)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(Ts.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(Ts.prototype, "forceRenderingWhenOccluded", (0, Fs.f)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(Ts.prototype, "occlusionForRenderPassId") || Object.defineProperty(Ts.prototype, "occlusionForRenderPassId", (0, Fs.f)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(Ts.prototype, "decalMap") || Object.defineProperty(Ts.prototype, "decalMap", (0, Fs.f)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(Ts.prototype, "y_") || Object.defineProperty(Ts.prototype, "y_", (0, Fs.f)("AbstractMesh", "y_")), Object.getOwnPropertyDescriptor(Ts.prototype, "physicsImpostor") || Object.defineProperty(Ts.prototype, "physicsImpostor", (0, Fs.f)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(Ts.prototype, "showBoundingBox") || Object.defineProperty(Ts.prototype, "showBoundingBox", (0, Fs.f)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(Ts.prototype, "edgesRenderer") || Object.defineProperty(Ts.prototype, "edgesRenderer", (0, Fs.f)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(Ts.prototype, "renderOutline") || Object.defineProperty(Ts.prototype, "renderOutline", (0, Fs.f)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(Ts.prototype, "renderOverlay") || Object.defineProperty(Ts.prototype, "renderOverlay", (0, Fs.f)("AbstractMesh", "renderOverlay"))
  },
  44161: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => is
    });
    var fs = xs(40273),
      Bs = xs(40390),
      Gs = xs(44152),
      Ys = xs(43867),
      Xs = xs(44023),
      rs = xs(44167),
      Es = xs(44038),
      qs = xs(43823),
      Ns = xs(42004),
      Ks = xs(43748),
      ws = xs(44049),
      Ls = xs(40293),
      Vs = xs(44170),
      Fs = xs(43784);
    class is {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(ss) {
        this._boundingBias ? this._boundingBias.Xk(ss) : this._boundingBias = ss.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(ss) {
        const ds = new is(is.RandomId(), ss.x_());
        return ds.applyToMesh(ss), ds
      }
      get meshes() {
        return this._meshes
      }
      constructor(ss, ds, xs) {
        let Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new fs.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new fs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = ds || Ls.c.LastCreatedScene, this._scene && (this.id = ss, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.IK(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = Bs, null !== Ys && (this._totalVertices = Ys), xs ? this.setAllVerticesData(xs, Bs) : null === Ys && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), Gs && (this.applyToMesh(Gs), Gs.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      x_() {
        return this._scene
      }
      IK() {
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
        for (const ds in this._vertexBuffers) ss.add(this._vertexBuffers[ds].getWrapperBuffer());
        ss.forEach((ss => {
          ss._rebuild()
        }))
      }
      setAllVerticesData(ss, ds) {
        ss.applyToGeometry(this, ds), this._notifyUpdate()
      }
      setVerticesData(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 ? arguments[3] : void 0;
        xs && Array.isArray(ds) && (ds = new Float32Array(ds));
        const Bs = new Ys.l(this._engine, ds, ss, {
          updatable: xs,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: fs,
          label: "Geometry_" + this.id + "_" + ss
        });
        this.setVerticesBuffer(Bs)
      }
      removeVerticesData(ss) {
        this._vertexBuffers[ss] && (this._vertexBuffers[ss].dispose(), delete this._vertexBuffers[ss]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const Bs = ss.getKind();
        this._vertexBuffers[Bs] && xs && this._vertexBuffers[Bs].dispose(), ss._buffer && ss._ownsBuffer && ss._buffer._increaseReferences(), this._vertexBuffers[Bs] = ss;
        const Gs = this._meshes,
          Xs = Gs.length;
        if (Bs === Ys.l.PositionKind) {
          this._totalVertices = ds ?? ss._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : ss.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const xs = this._extend && this._extend.minimum || new fs.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            Bs = this._extend && this._extend.maximum || new fs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let ss = 0; ss < Xs; ss++) {
            const ds = Gs[ss];
            ds.buildBoundingInfo(xs, Bs), ds._createGlobalSubMesh(ds.isUnIndexed), ds.computeWorldMatrix(!0), ds.synchronizeInstances()
          }
        }
        this._notifyUpdate(Bs)
      }
      updateVerticesDataDirectly(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Bs = this.getVertexBuffer(ss);
        Bs && (Bs.updateDirectly(ds, xs, fs), this._notifyUpdate(ss))
      }
      updateVerticesData(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = this.getVertexBuffer(ss);
        fs && (fs.update(ds), ss === Ys.l.PositionKind && this._updateBoundingInfo(xs, ds), this._notifyUpdate(ss))
      }
      _updateBoundingInfo(ss, ds) {
        if (ss && this._updateExtend(ds), this._resetPointsArrayCache(), ss) {
          const ss = this._meshes;
          for (const ds of ss) {
            ds.hasBoundingInfo ? ds.A_().reConstruct(this._extend.minimum, this._extend.maximum) : ds.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const ss = ds.KU;
            for (const ds of ss) ds.refreshBoundingInfo()
          }
        }
      }
      _bind(ss, ds, xs, fs) {
        if (!ss) return;
        void 0 === ds && (ds = this._indexBuffer);
        const Bs = this.getVertexBuffers();
        if (!Bs) return;
        if (ds != this._indexBuffer || !this._vertexArrayObjects && !fs) return void this._engine.bindBuffers(Bs, ds, ss, xs);
        const Gs = fs || this._vertexArrayObjects,
          Ys = this._engine;
        Gs[ss.key] || (Gs[ss.key] = Ys.recordVertexArrayObject(Bs, ds, ss, xs)), Ys.bindVertexArrayObject(Gs[ss.key], ds)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(ss, ds, xs) {
        const fs = this.getVertexBuffer(ss);
        return fs ? fs.getFloatData(this._totalVertices, xs || ds && 1 !== this._meshes.length) : null
      }
      copyVerticesData(ss, ds) {
        const xs = this.getVertexBuffer(ss);
        if (!xs) return;
        ds[ss] || (ds[ss] = new Float32Array(this._totalVertices * xs.getSize()));
        const fs = xs.getData();
        fs && (0, Fs.h)(fs, xs.getSize(), xs.type, xs.byteOffset, xs.byteStride, xs.normalized, this._totalVertices, ds[ss])
      }
      isVertexBufferUpdatable(ss) {
        const ds = this._vertexBuffers[ss];
        return !!ds && ds.isUpdatable()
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
        let ds;
        if (!this._vertexBuffers && this._delayInfo)
          for (ds in this._delayInfo) ss.push(ds);
        else
          for (ds in this._vertexBuffers) ss.push(ds);
        return ss
      }
      updateIndices(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const fs = ss.length !== this._indices.length;
            if (xs || (this._indices = ss.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, ss, ds), fs)
              for (const ss of this._meshes) ss._createGlobalSubMesh(!0)
          } else this.setIndices(ss, null, !0)
      }
      setIndexBuffer(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = ss, this._totalVertices = ds, this._totalIndices = xs, ss.is32Bits = null === fs ? ds > 65535 : fs;
        for (const Bs of this._meshes) Bs._createGlobalSubMesh(!0), Bs.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = ss, this._indexBufferIsUpdatable = xs, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, xs, "Geometry_" + this.id + "_IndexBuffer")), void 0 != ds && (this._totalVertices = ds);
        for (const Bs of this._meshes) Bs._createGlobalSubMesh(!fs), Bs.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      HGs(ss, ds) {
        if (!this.isReady()) return null;
        const xs = this._indices;
        return ds || ss && 1 !== this._meshes.length ? xs.slice() : xs
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        ss && this._vertexArrayObjects && this._vertexArrayObjects[ss.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[ss.key]), delete this._vertexArrayObjects[ss.key])
      }
      releaseForMesh(ss, ds) {
        const xs = this._meshes,
          fs = xs.indexOf(ss); - 1 !== fs && (xs.splice(fs, 1), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject(), ss._geometry = null, 0 === xs.length && ds && this.dispose())
      }
      applyToMesh(ss) {
        if (ss._geometry === this) return;
        const ds = ss._geometry;
        ds && ds.releaseForMesh(ss), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject();
        const xs = this._meshes;
        ss._geometry = this, ss._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), xs.push(ss), this.isReady() ? this._applyToMesh(ss) : this._boundingInfo && ss.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!ss && (ss = this.getVerticesData(Ys.l.PositionKind), !ss)) return;
          this._extend = (0, ws.f)(ss, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(ss) {
        for (const ds in this._vertexBuffers) {
          const xs = this._vertexBuffers[ds];
          xs._buffer.getBuffer() || xs.create(), ds === Ys.l.PositionKind && (this._extend || this._updateExtend(), ss.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ss._createGlobalSubMesh(ss.isUnIndexed), ss._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), ss._syncGeometryWithMorphTargetManager(), ss.synchronizeInstances()
      }
      _notifyUpdate(ss) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, ss), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const ds of this._meshes) ds._markSubMeshesAsAttributesDirty()
      }
      load(ss, ds) {
        2 !== this.delayLoadState && (this.isReady() ? ds && ds() : (this.delayLoadState = 2, this._queueLoad(ss, ds)))
      }
      _queueLoad(ss, ds) {
        this.delayLoadingFile && (ss.addPendingData(this), (async () => {
          try {
            const xs = await ss._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void ss.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(xs), this), this.delayLoadState = 1, this._delayInfo = [], ss.removePendingData(this);
            const fs = this._meshes,
              Bs = fs.length;
            for (let ss = 0; ss < Bs; ss++) this._applyToMesh(fs[ss]);
            ds && ds()
          } catch (xs) {
            ss.removePendingData(this), ss.vy || Ns.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${xs}`)
          }
        })())
      }
      toLeftHanded() {
        const ss = this.HGs(!1);
        if (null != ss && ss.length > 0) {
          for (let ds = 0; ds < ss.length; ds += 3) {
            const xs = ss[ds + 0];
            ss[ds + 0] = ss[ds + 2], ss[ds + 2] = xs
          }
          this.setIndices(ss)
        }
        const ds = this.getVerticesData(Ys.l.PositionKind, !1);
        if (null != ds && ds.length > 0) {
          for (let ss = 0; ss < ds.length; ss += 3) ds[ss + 2] = -ds[ss + 2];
          this.setVerticesData(Ys.l.PositionKind, ds, !1)
        }
        const xs = this.getVerticesData(Ys.l.NormalKind, !1);
        if (null != xs && xs.length > 0) {
          for (let ss = 0; ss < xs.length; ss += 3) xs[ss + 2] = -xs[ss + 2];
          this.setVerticesData(Ys.l.NormalKind, xs, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const ss = this.getVerticesData(Ys.l.PositionKind);
        if (!ss || 0 === ss.length) return !1;
        for (let ds = 3 * this._positionsCache.length, xs = this._positionsCache.length; ds < ss.length; ds += 3, ++xs) this._positionsCache[xs] = fs.o.FromArray(ss, ds);
        for (let ds = 0, xs = 0; ds < ss.length; ds += 3, ++xs) this._positionsCache[xs].set(ss[0 + ds], ss[1 + ds], ss[2 + ds]);
        return this._positionsCache.length = ss.length / 3, this._positions = this._positionsCache, !0
      }
      vy() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const xs in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[xs]);
          this._vertexArrayObjects = {};
          const ss = this._meshes,
            ds = ss.length;
          for (let xs = 0; xs < ds; xs++) ss[xs]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const ss = this._meshes,
          ds = ss.length;
        let xs;
        for (xs = 0; xs < ds; xs++) this.releaseForMesh(ss[xs]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const fs in this._vertexBuffers) this._vertexBuffers[fs].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const ss = this._parentContainer.geometries.indexOf(this);
          ss > -1 && this._parentContainer.geometries.splice(ss, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(ss) {
        const ds = new is(ss, this._scene),
          xs = this.HGs(void 0, !0);
        xs && ds.setIndices(xs);
        let fs, Bs = !1;
        for (fs in this._vertexBuffers) {
          const ss = this.getVertexBuffer(fs),
            xs = ss.getData();
          if (!xs) continue;
          const Gs = ss.isUpdatable(),
            Xs = ss.getSize(),
            {
              type: rs,
              byteOffset: Es,
              byteStride: qs,
              normalized: Ns
            } = ss;
          Bs = Bs || Gs;
          let Ks = this._totalVertices;
          if (ss.getIsInstanced()) {
            let ss;
            ss = xs instanceof Array ? 4 * xs.length : xs.byteLength, Ks = ss / qs
          }
          const ws = (0, Fs.u)(xs, Xs, rs, Es, qs, Ks, !0),
            Ls = new Ys.l(this._engine, ws, fs, {
              updatable: Gs,
              useBytes: !1,
              stride: Xs,
              size: Xs,
              offset: 0,
              type: rs,
              normalized: Ns,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            });
          ds.setVerticesBuffer(Ls, Ks)
        }
        for (fs in ds._updatable = Bs, ds.delayLoadState = this.delayLoadState, ds.delayLoadingFile = this.delayLoadingFile, ds._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) ds._delayInfo = ds._delayInfo || [], ds._delayInfo.push(fs);
        return ds._boundingInfo = new Es.e(this._extend.minimum, this._extend.maximum), ds
      }
      serialize() {
        const ss = {};
        return ss.id = this.id, ss.uniqueId = this.uniqueId, ss.updatable = this._updatable, Ks.c && Ks.c.HasTags(this) && (ss.tags = Ks.c.GetTags(this)), ss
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
        return this.isVerticesDataPresent(Ys.l.PositionKind) && (ss.positions = this._toNumberArray(this.getVerticesData(Ys.l.PositionKind)), this.isVertexBufferUpdatable(Ys.l.PositionKind) && (ss.positionsUpdatable = !0)), this.isVerticesDataPresent(Ys.l.NormalKind) && (ss.normals = this._toNumberArray(this.getVerticesData(Ys.l.NormalKind)), this.isVertexBufferUpdatable(Ys.l.NormalKind) && (ss.normalsUpdatable = !0)), this.isVerticesDataPresent(Ys.l.TangentKind) && (ss.tangents = this._toNumberArray(this.getVerticesData(Ys.l.TangentKind)), this.isVertexBufferUpdatable(Ys.l.TangentKind) && (ss.tangentsUpdatable = !0)), this.isVerticesDataPresent(Ys.l.UVKind) && (ss.uvs = this._toNumberArray(this.getVerticesData(Ys.l.UVKind)), this.isVertexBufferUpdatable(Ys.l.UVKind) && (ss.uvsUpdatable = !0)), this.isVerticesDataPresent(Ys.l.UV2Kind) && (ss.uvs2 = this._toNumberArray(this.getVerticesData(Ys.l.UV2Kind)), this.isVertexBufferUpdatable(Ys.l.UV2Kind) && (ss.uvs2Updatable = !0)), this.isVerticesDataPresent(Ys.l.UV3Kind) && (ss.uvs3 = this._toNumberArray(this.getVerticesData(Ys.l.UV3Kind)), this.isVertexBufferUpdatable(Ys.l.UV3Kind) && (ss.uvs3Updatable = !0)), this.isVerticesDataPresent(Ys.l.UV4Kind) && (ss.uvs4 = this._toNumberArray(this.getVerticesData(Ys.l.UV4Kind)), this.isVertexBufferUpdatable(Ys.l.UV4Kind) && (ss.uvs4Updatable = !0)), this.isVerticesDataPresent(Ys.l.UV5Kind) && (ss.uvs5 = this._toNumberArray(this.getVerticesData(Ys.l.UV5Kind)), this.isVertexBufferUpdatable(Ys.l.UV5Kind) && (ss.uvs5Updatable = !0)), this.isVerticesDataPresent(Ys.l.UV6Kind) && (ss.uvs6 = this._toNumberArray(this.getVerticesData(Ys.l.UV6Kind)), this.isVertexBufferUpdatable(Ys.l.UV6Kind) && (ss.uvs6Updatable = !0)), this.isVerticesDataPresent(Ys.l.ColorKind) && (ss.colors = this._toNumberArray(this.getVerticesData(Ys.l.ColorKind)), this.isVertexBufferUpdatable(Ys.l.ColorKind) && (ss.colorsUpdatable = !0)), this.isVerticesDataPresent(Ys.l.MatricesIndicesKind) && (ss.matricesIndices = this._toNumberArray(this.getVerticesData(Ys.l.MatricesIndicesKind)), ss.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(Ys.l.MatricesIndicesKind) && (ss.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(Ys.l.MatricesWeightsKind) && (ss.matricesWeights = this._toNumberArray(this.getVerticesData(Ys.l.MatricesWeightsKind)), this.isVertexBufferUpdatable(Ys.l.MatricesWeightsKind) && (ss.matricesWeightsUpdatable = !0)), ss.indices = this._toNumberArray(this.HGs()), ss
      }
      static ExtractFromMesh(ss, ds) {
        const xs = ss._geometry;
        return xs ? xs.copy(ds) : null
      }
      static RandomId() {
        return qs.f.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(ss, ds) {
        for (let xs = 0; xs < ds.geometries.length; xs++)
          if (ds.geometries[xs]._loadedUniqueId === ss) return ds.geometries[xs];
        return null
      }
      static _ImportGeometry(ss, ds) {
        const xs = ds.x_(),
          fs = ss.geometryUniqueId,
          Gs = ss.geometryId;
        if (fs || Gs) {
          const ss = fs ? this._GetGeometryByLoadedUniqueId(fs, xs) : xs.getGeometryById(Gs);
          ss && ss.applyToMesh(ds)
        } else if (ss instanceof ArrayBuffer) {
          const xs = ds._binaryInfo;
          if (xs.positionsAttrDesc && xs.positionsAttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.positionsAttrDesc.offset, xs.positionsAttrDesc.count);
            ds.setVerticesData(Ys.l.PositionKind, fs, !1)
          }
          if (xs.normalsAttrDesc && xs.normalsAttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.normalsAttrDesc.offset, xs.normalsAttrDesc.count);
            ds.setVerticesData(Ys.l.NormalKind, fs, !1)
          }
          if (xs.tangetsAttrDesc && xs.tangetsAttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.tangetsAttrDesc.offset, xs.tangetsAttrDesc.count);
            ds.setVerticesData(Ys.l.TangentKind, fs, !1)
          }
          if (xs.uvsAttrDesc && xs.uvsAttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.uvsAttrDesc.offset, xs.uvsAttrDesc.count);
            if (Vs.b)
              for (let ss = 1; ss < fs.length; ss += 2) fs[ss] = 1 - fs[ss];
            ds.setVerticesData(Ys.l.UVKind, fs, !1)
          }
          if (xs.uvs2AttrDesc && xs.uvs2AttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.uvs2AttrDesc.offset, xs.uvs2AttrDesc.count);
            if (Vs.b)
              for (let ss = 1; ss < fs.length; ss += 2) fs[ss] = 1 - fs[ss];
            ds.setVerticesData(Ys.l.UV2Kind, fs, !1)
          }
          if (xs.uvs3AttrDesc && xs.uvs3AttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.uvs3AttrDesc.offset, xs.uvs3AttrDesc.count);
            if (Vs.b)
              for (let ss = 1; ss < fs.length; ss += 2) fs[ss] = 1 - fs[ss];
            ds.setVerticesData(Ys.l.UV3Kind, fs, !1)
          }
          if (xs.uvs4AttrDesc && xs.uvs4AttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.uvs4AttrDesc.offset, xs.uvs4AttrDesc.count);
            if (Vs.b)
              for (let ss = 1; ss < fs.length; ss += 2) fs[ss] = 1 - fs[ss];
            ds.setVerticesData(Ys.l.UV4Kind, fs, !1)
          }
          if (xs.uvs5AttrDesc && xs.uvs5AttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.uvs5AttrDesc.offset, xs.uvs5AttrDesc.count);
            if (Vs.b)
              for (let ss = 1; ss < fs.length; ss += 2) fs[ss] = 1 - fs[ss];
            ds.setVerticesData(Ys.l.UV5Kind, fs, !1)
          }
          if (xs.uvs6AttrDesc && xs.uvs6AttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.uvs6AttrDesc.offset, xs.uvs6AttrDesc.count);
            if (Vs.b)
              for (let ss = 1; ss < fs.length; ss += 2) fs[ss] = 1 - fs[ss];
            ds.setVerticesData(Ys.l.UV6Kind, fs, !1)
          }
          if (xs.colorsAttrDesc && xs.colorsAttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.colorsAttrDesc.offset, xs.colorsAttrDesc.count);
            ds.setVerticesData(Ys.l.ColorKind, fs, !1, xs.colorsAttrDesc.stride)
          }
          if (xs.matricesIndicesAttrDesc && xs.matricesIndicesAttrDesc.count > 0) {
            const fs = new Int32Array(ss, xs.matricesIndicesAttrDesc.offset, xs.matricesIndicesAttrDesc.count),
              Bs = [];
            for (let ss = 0; ss < fs.length; ss++) {
              const ds = fs[ss];
              Bs.push(255 & ds), Bs.push((65280 & ds) >> 8), Bs.push((16711680 & ds) >> 16), Bs.push(ds >> 24 & 255)
            }
            ds.setVerticesData(Ys.l.MatricesIndicesKind, Bs, !1)
          }
          if (xs.matricesIndicesExtraAttrDesc && xs.matricesIndicesExtraAttrDesc.count > 0) {
            const fs = new Int32Array(ss, xs.matricesIndicesExtraAttrDesc.offset, xs.matricesIndicesExtraAttrDesc.count),
              Bs = [];
            for (let ss = 0; ss < fs.length; ss++) {
              const ds = fs[ss];
              Bs.push(255 & ds), Bs.push((65280 & ds) >> 8), Bs.push((16711680 & ds) >> 16), Bs.push(ds >> 24 & 255)
            }
            ds.setVerticesData(Ys.l.MatricesIndicesExtraKind, Bs, !1)
          }
          if (xs.matricesWeightsAttrDesc && xs.matricesWeightsAttrDesc.count > 0) {
            const fs = new Float32Array(ss, xs.matricesWeightsAttrDesc.offset, xs.matricesWeightsAttrDesc.count);
            ds.setVerticesData(Ys.l.MatricesWeightsKind, fs, !1)
          }
          if (xs.indicesAttrDesc && xs.indicesAttrDesc.count > 0) {
            const fs = new Int32Array(ss, xs.indicesAttrDesc.offset, xs.indicesAttrDesc.count);
            ds.setIndices(fs, null)
          }
          if (xs.subMeshesAttrDesc && xs.subMeshesAttrDesc.count > 0) {
            const fs = new Int32Array(ss, xs.subMeshesAttrDesc.offset, 5 * xs.subMeshesAttrDesc.count);
            ds.KU = [];
            for (let ss = 0; ss < xs.subMeshesAttrDesc.count; ss++) {
              const xs = fs[5 * ss + 0],
                Bs = fs[5 * ss + 1],
                Gs = fs[5 * ss + 2],
                Ys = fs[5 * ss + 3],
                rs = fs[5 * ss + 4];
              Xs.c.AddToMesh(xs, Bs, Gs, Ys, rs, ds)
            }
          }
        } else if (ss.positions && ss.normals && ss.indices) {
          if (ds.setVerticesData(Ys.l.PositionKind, ss.positions, ss.positions._updatable || ss.positionsUpdatable), ds.setVerticesData(Ys.l.NormalKind, ss.normals, ss.normals._updatable || ss.normalsUpdatable), ss.tangents && ds.setVerticesData(Ys.l.TangentKind, ss.tangents, ss.tangents._updatable || ss.tangentsUpdatable), ss.uvs && ds.setVerticesData(Ys.l.UVKind, ss.uvs, ss.uvs._updatable || ss.uvsUpdatable), ss.uvs2 && ds.setVerticesData(Ys.l.UV2Kind, ss.uvs2, ss.uvs2._updatable || ss.uvs2Updatable), ss.uvs3 && ds.setVerticesData(Ys.l.UV3Kind, ss.uvs3, ss.uvs3._updatable || ss.uvs3Updatable), ss.uvs4 && ds.setVerticesData(Ys.l.UV4Kind, ss.uvs4, ss.uvs4._updatable || ss.uvs4Updatable), ss.uvs5 && ds.setVerticesData(Ys.l.UV5Kind, ss.uvs5, ss.uvs5._updatable || ss.uvs5Updatable), ss.uvs6 && ds.setVerticesData(Ys.l.UV6Kind, ss.uvs6, ss.uvs6._updatable || ss.uvs6Updatable), ss.colors && ds.setVerticesData(Ys.l.ColorKind, Bs.d.CheckColors4(ss.colors, ss.positions.length / 3), ss.colors._updatable), ss.matricesIndices)
            if (ss.matricesIndices._isExpanded || ss.matricesIndicesExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExpanded, ds.setVerticesData(Ys.l.MatricesIndicesKind, ss.matricesIndices, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable);
            else {
              const xs = [];
              for (let ds = 0; ds < ss.matricesIndices.length; ds++) {
                const fs = ss.matricesIndices[ds];
                xs.push(255 & fs), xs.push((65280 & fs) >> 8), xs.push((16711680 & fs) >> 16), xs.push(fs >> 24 & 255)
              }
              ds.setVerticesData(Ys.l.MatricesIndicesKind, xs, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable)
            } if (ss.matricesIndicesExtra)
            if (ss.matricesIndicesExtraExpanded || ss.matricesIndicesExtra._isExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExtraExpanded, ds.setVerticesData(Ys.l.MatricesIndicesExtraKind, ss.matricesIndicesExtra, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable);
            else {
              const xs = [];
              for (let ds = 0; ds < ss.matricesIndicesExtra.length; ds++) {
                const fs = ss.matricesIndicesExtra[ds];
                xs.push(255 & fs), xs.push((65280 & fs) >> 8), xs.push((16711680 & fs) >> 16), xs.push(fs >> 24 & 255)
              }
              ds.setVerticesData(Ys.l.MatricesIndicesExtraKind, xs, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable)
            } ss.matricesWeights && (is._CleanMatricesWeights(ss, ds), ds.setVerticesData(Ys.l.MatricesWeightsKind, ss.matricesWeights, ss.matricesWeights._updatable)), ss.matricesWeightsExtra && ds.setVerticesData(Ys.l.MatricesWeightsExtraKind, ss.matricesWeightsExtra, ss.matricesWeights._updatable), ds.setIndices(ss.indices, null)
        }
        if (ss.KU) {
          ds.KU = [];
          for (let xs = 0; xs < ss.KU.length; xs++) {
            const fs = ss.KU[xs];
            Xs.c.AddToMesh(fs.materialIndex, fs.verticesStart, fs.verticesCount, fs.indexStart, fs.indexCount, ds)
          }
        }
        ds._shouldGenerateFlatShading && (ds.convertToFlatShadedMesh(), ds._shouldGenerateFlatShading = !1), ds.computeWorldMatrix(!0), xs.onMeshImportedObservable.notifyObservers(ds)
      }
      static _CleanMatricesWeights(ss, ds) {
        const xs = .001;
        if (!rs.d.CleanBoneMatrixWeights) return;
        let fs;
        if (!(ss.skeletonId > -1)) return;
        {
          const xs = ds.x_().getLastSkeletonById(ss.skeletonId);
          if (!xs) return;
          fs = xs.bones.length
        }
        const Bs = ds.getVerticesData(Ys.l.MatricesIndicesKind),
          Gs = ds.getVerticesData(Ys.l.MatricesIndicesExtraKind),
          Xs = ss.matricesWeights,
          Es = ss.matricesWeightsExtra,
          qs = ss.numBoneInfluencer,
          Ns = Xs.length;
        for (let Ys = 0; Ys < Ns; Ys += 4) {
          let ss = 0,
            ds = -1;
          for (let fs = 0; fs < 4; fs++) {
            const Bs = Xs[Ys + fs];
            ss += Bs, Bs < xs && ds < 0 && (ds = fs)
          }
          if (Es)
            for (let fs = 0; fs < 4; fs++) {
              const Bs = Es[Ys + fs];
              ss += Bs, Bs < xs && ds < 0 && (ds = fs + 4)
            }
          if ((ds < 0 || ds > qs - 1) && (ds = qs - 1), ss > xs) {
            const ds = 1 / ss;
            for (let ss = 0; ss < 4; ss++) Xs[Ys + ss] *= ds;
            if (Es)
              for (let ss = 0; ss < 4; ss++) Es[Ys + ss] *= ds
          } else ds >= 4 ? (Es[Ys + ds - 4] = 1 - ss, Gs[Ys + ds - 4] = fs) : (Xs[Ys + ds] = 1 - ss, Bs[Ys + ds] = fs)
        }
        ds.setVerticesData(Ys.l.MatricesIndicesKind, Bs), ss.matricesWeightsExtra && ds.setVerticesData(Ys.l.MatricesIndicesExtraKind, Gs)
      }
      static Parse(ss, ds, xs) {
        const Bs = new is(ss.id, ds, void 0, ss.updatable);
        return Bs._loadedUniqueId = ss.uniqueId, Ks.c && Ks.c.AddTagsTo(Bs, ss.tags), ss.delayLoadingFile ? (Bs.delayLoadState = 4, Bs.delayLoadingFile = xs + ss.delayLoadingFile, Bs._boundingInfo = new Es.e(fs.o.FromArray(ss.boundingBoxMinimum), fs.o.FromArray(ss.boundingBoxMaximum)), Bs._delayInfo = [], ss.hasUVs && Bs._delayInfo.push(Ys.l.UVKind), ss.hasUVs2 && Bs._delayInfo.push(Ys.l.UV2Kind), ss.hasUVs3 && Bs._delayInfo.push(Ys.l.UV3Kind), ss.hasUVs4 && Bs._delayInfo.push(Ys.l.UV4Kind), ss.hasUVs5 && Bs._delayInfo.push(Ys.l.UV5Kind), ss.hasUVs6 && Bs._delayInfo.push(Ys.l.UV6Kind), ss.hasColors && Bs._delayInfo.push(Ys.l.ColorKind), ss.hasMatricesIndices && Bs._delayInfo.push(Ys.l.MatricesIndicesKind), ss.hasMatricesWeights && Bs._delayInfo.push(Ys.l.MatricesWeightsKind), Bs._delayLoadingFunction = Gs.d.ImportVertexData) : Gs.d.ImportVertexData(ss, Bs), ds.pushGeometry(Bs, !0), Bs
      }
    }
  },
  44213: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ns,
      e: () => Ls
    });
    var fs = xs(40273),
      Bs = xs(42004),
      Gs = xs(44178),
      Ys = xs(44140),
      Xs = xs(42002),
      rs = xs(44183),
      Es = xs(43867),
      qs = xs(40317);
    class Ns extends Gs.c {
      constructor(ss, ds) {
        super(ss, ds.x_()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, ds.oxs(this), this._sourceMesh = ds, this._unIndexed = ds._unIndexed, this.position.Xk(ds.position), this.rotation.Xk(ds.rotation), this.yE.Xk(ds.yE), ds.rotationQuaternion && (this.rotationQuaternion = ds.rotationQuaternion.clone()), this.animations = ds.animations.slice();
        for (const xs of ds.getAnimationRanges()) null != xs && this.createAnimationRange(xs.name, xs.from, xs.to);
        if (this.infiniteDistance = ds.infiniteDistance, this.setPivotMatrix(ds.getPivotMatrix()), ds.skeleton || ds.morphTargetManager || !ds.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const ss = ds.A_();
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
        this._sourceMesh?.receiveShadows !== ss && Bs.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(ss) {
        this._sourceMesh?.material !== ss && Bs.d.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(ss) {
        this._sourceMesh?.visibility !== ss && Bs.d.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(ss) {
        this._sourceMesh?.skeleton !== ss && Bs.d.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(ss) {
        this._sourceMesh && ss !== this._sourceMesh.renderingGroupId && Bs.d.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(ss) {
        this._sourceMesh && ss !== this._sourceMesh.meshBlendingTag && Bs.d.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get VEs() {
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
      getVerticesData(ss, ds, xs) {
        return this._sourceMesh.getVerticesData(ss, ds, xs)
      }
      copyVerticesData(ss, ds) {
        this._sourceMesh.copyVerticesData(ss, ds)
      }
      getVertexBuffer(ss, ds) {
        return this._sourceMesh.getVertexBuffer(ss, ds)
      }
      setVerticesData(ss, ds, xs, fs) {
        return this.VEs && this.VEs.setVerticesData(ss, ds, xs, fs), this.VEs
      }
      updateVerticesData(ss, ds, xs, fs) {
        return this.VEs && this.VEs.updateVerticesData(ss, ds, xs, fs), this.VEs
      }
      setIndices(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.VEs && this.VEs.setIndices(ss, ds), this.VEs
      }
      isVerticesDataPresent(ss) {
        return this._sourceMesh.isVerticesDataPresent(ss)
      }
      HGs() {
        return this._sourceMesh.HGs()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let ss, ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          xs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.A_().isLocked) return this;
        ss = "object" === typeof ds ? ds : {
          applySkeleton: ds,
          applyMorph: xs
        };
        const fs = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(ss, null, Es.l.PositionKind), fs), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(ss, ds) {
        if (super._activate(ss, ds), this._sourceMesh.KU || Bs.d.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, ss), ds) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== rs.d.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new fs.d);
          const ss = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, fs.k.kK[7].Xk(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.Xk(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.Xk(fs.k.kK[7]), this._currentLOD._masterMesh = ss, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get J_() {
        return !0
      }
      getLOD(ss) {
        if (!ss) return this;
        const ds = this.VEs.getLODLevels();
        if (ds && 0 !== ds.length) {
          const ds = this.A_();
          this._currentLOD = this.VEs.getLOD(ss, ds.Irs)
        } else this._currentLOD = this.VEs;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(ss) {
        return this.VEs._preActivateForIntermediateRendering(ss)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.KU)
          for (let ss = 0; ss < this._sourceMesh.KU.length; ss++) this._sourceMesh.KU[ss].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.A_().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(ss);
        if (Xs.b.DeepCopy(this, fs, ["name", "KU", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "VEs", "J_", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "LEs", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "SEs", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), ds && (fs.parent = ds), !xs)
          for (let Bs = 0; Bs < this.x_().meshes.length; Bs++) {
            const ss = this.x_().meshes[Bs];
            ss.parent === this && ss.clone(ss.name, fs)
          }
        return fs.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(fs), fs
      }
      dispose(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.Ixs(this), super.dispose(ss, ds)
      }
      _serializeAsParent(ss) {
        super._serializeAsParent(ss), ss.parentId = this._sourceMesh.uniqueId, ss.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0, ds && ds.newSourcedMesh);
        fs && xs && xs(this, fs);
        for (const Bs of this.getChildTransformNodes(!0)) Bs.instantiateHierarchy(fs, ds, xs);
        return fs
      }
    }
    let Ks = !1;

    function ws(ss, ds, xs, fs, Bs) {
      for (let Gs = 0; Gs < ds.length; Gs++) {
        const Ys = ss[ds[Gs]] ?? 0,
          Xs = Bs + xs[Gs];
        Ys.toArray ? Ys.toArray(fs, Xs) : Ys.copyToArray ? Ys.copyToArray(fs, Xs) : fs[Xs] = Ys
      }
    }

    function Ls() {
      Ks || (Ks = !0, Ys.b._instancedMeshFactory = (ss, ds) => {
        const xs = new Ns(ss, ds);
        if (ds.y_) {
          xs.y_ = {};
          for (const ss in ds.y_) xs.y_[ss] = ds.y_[ss]
        }
        return xs
      }, Ys.b.prototype.T_ = function(ss, ds) {
        if (!this.y_) {
          this.y_ = {};
          for (const ss of this.instances) ss.y_ = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.IK().getCaps().vertexArrayObject ? {} : void 0
        }), this.y_[ss] = null, this._userInstancedBuffersStorage.strides[ss] = ds;
        const xs = this._userInstancedBuffersStorage;
        xs.interleavedKinds = [], xs.interleavedOffsets = [], xs.interleavedRowStride = 0;
        for (const fs in xs.strides) xs.interleavedKinds.push(fs), xs.interleavedOffsets.push(xs.interleavedRowStride), xs.interleavedRowStride += xs.strides[fs];
        xs.interleavedData = new Float32Array(32 * xs.interleavedRowStride);
        for (const fs in xs.interleavedBuffers) xs.interleavedBuffers[fs].buffer.dispose();
        xs.interleavedBuffers = {}, xs.vertexBuffers[ss] = null;
        for (const fs of this.instances) fs.y_[ss] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, Ys.b.prototype._processInstancedBuffers = function(ss, ds) {
        const xs = this._userInstancedBuffersStorage,
          fs = xs.interleavedRowStride;
        if (!fs) return;
        const Bs = ss ? ss.length : 0,
          Gs = (Bs + 1) * fs;
        let Ys = xs.interleavedData;
        if (Ys.length < Gs) {
          let ss = Ys.length;
          for (; ss < Gs;) ss *= 2;
          Ys = xs.interleavedData = new Float32Array(ss)
        }
        const Xs = xs.interleavedKinds,
          rs = xs.interleavedOffsets;
        let qs = 0;
        ds && (ws(this.y_, Xs, rs, Ys, qs), qs += fs);
        for (let Es = 0; Es < Bs; Es++) ws(ss[Es].y_, Xs, rs, Ys, qs), qs += fs;
        let Ns = "shared",
          Ks = xs.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (Ns = this._instanceDataStorage.engine.currentRenderPassId, xs.renderPasses || (xs.renderPasses = {}), xs.renderPasses[Ns] || (xs.renderPasses[Ns] = {}), Ks = xs.renderPasses[Ns]);
        const Ls = xs.interleavedBuffers[Ns];
        let Vs = !Ls || Ls.data !== Ys;
        for (let Es = 0; !Vs && Es < Xs.length; Es++) Vs = !Ks[Xs[Es]];
        if (!Vs) return void Ls.buffer.updateDirectly(Ys, 0);
        Ls?.buffer.dispose();
        const Fs = new Es.c(this.IK(), Ys, !0, fs, !1, !0);
        for (let Es = 0; Es < Xs.length; Es++) {
          const ss = Xs[Es],
            ds = Fs.createVertexBuffer(ss, rs[Es], xs.strides[ss]);
          ds.hashCode += ds.byteOffset * 2 ** 24, Ks[ss] = ds
        }
        xs.interleavedBuffers[Ns] = {
          buffer: Fs,
          data: Ys
        }, this._invalidateInstanceVertexArrayObject()
      }, Ys.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const ss in this._userInstancedBuffersStorage.vertexArrayObjects) this.IK().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[ss]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, Ys.b.prototype._disposeInstanceSpecificData = function() {
        for (const ds in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[ds].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const ds in this.y_) this._userInstancedBuffersStorage.vertexBuffers[ds] && this._userInstancedBuffersStorage.vertexBuffers[ds].dispose();
        const ss = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (ss) {
          for (const ds in ss) ss[ds].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.y_ = {}
      }, (0, qs.e)("BABYLON.InstancedMesh", Ns))
    }
  },
  44140: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ds,
      d: () => jj,
      g: () => Qs
    });
    var fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is = xs(40298),
      Os = xs(43823),
      ps = xs(43763),
      us = xs(42002),
      gs = xs(43748),
      es = xs(44143),
      Rs = xs(43928),
      Ss = xs(40273),
      bs = xs(40390),
      Ws = xs(43930),
      cs = xs(43867),
      Hs = xs(44152),
      vs = xs(44161),
      Us = xs(44178),
      Ts = xs(44023),
      ys = xs(44014),
      Zs = xs(44114),
      Cs = xs(44190),
      As = xs(44167),
      zs = xs(43740),
      as = xs(42004),
      ls = xs(40317),
      os = xs(43610),
      ms = xs(43892);
    class Is {
      constructor(ss, ds) {
        this.distanceOrScreenCoverage = ss, this.mesh = ds
      }
    }
    class Qs {}
    class ks {
      constructor() {
        this.batchCache = new ns(this), this.batchCacheReplacementModeInFrozenMode = new ns(this), this.instancesBufferSize = 2048
      }
    }
    class Ps {
      constructor() {
        this.renderPasses = {}
      }
    }
    class ns {
      constructor(ss) {
        this.parent = ss, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class Ms {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class ts {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const hs = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class Ds extends Us.c {
      static _GetDefaultSideOrientation(ss) {
        return ss || Ds.FRONTSIDE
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
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ss && (ss && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(cs.l.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(cs.l.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = ss, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new is.c), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new is.c), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new is.c), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new is.c), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new is.c), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(ss) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(ss)
      }
      get LEs() {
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
      _copySource(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Bs = this.x_();
        if (ss._geometry && ss._geometry.applyToMesh(this), us.b.DeepCopy(ss, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "LEs", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "J_", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "SEs", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = ss, Bs.useClonedMeshMap && (ss._internalMeshDataInfo.meshMap || (ss._internalMeshDataInfo.meshMap = {}), ss._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = ss._originalBuilderSideOrientation, this._creationDataStorage = ss._creationDataStorage, ss._ranges) {
          const ds = ss._ranges;
          for (const ss in ds) Object.prototype.hasOwnProperty.call(ds, ss) && ds[ss] && this.createAnimationRange(ss, ds[ss].from, ds[ss].to)
        }
        if (ss.metadata && ss.metadata.clone ? this.metadata = ss.metadata.clone() : this.metadata = ss.metadata, this._internalMetadata = ss._internalMetadata, this.meshBlendingTag = ss.meshBlendingTag, gs.c && gs.c.HasTags(ss) && gs.c.AddTagsTo(this, gs.c.GetTags(ss, !0)), this.dW(ss.isEnabled(!1)), this.parent = ss.parent, this.setPivotMatrix(ss.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + ss.id, this.material = ss.material, !ds) {
          const Bs = ss.getDescendants(!0);
          for (let ss = 0; ss < Bs.length; ss++) {
            const Gs = Bs[ss];
            Gs._isMesh ? (hs.parent = this, hs.doNotCloneChildren = ds, hs.clonePhysicsImpostor = xs, hs.cloneThinInstances = fs, Gs.clone(this.name + "." + Gs.name, hs)) : Gs.clone && Gs.clone(this.name + "." + Gs.name, this)
          }
        }
        if (ss.morphTargetManager && (this.morphTargetManager = ss.morphTargetManager), (0, os.b)(Bs.getPhysicsEngine)) {
          const ds = Bs.getPhysicsEngine();
          if (xs && ds)
            if (1 === ds.getPluginVersion()) {
              const xs = ds.getImpostorForPhysicsObject(ss);
              xs && (this.physicsImpostor = xs.clone(this))
            } else 2 === ds.getPluginVersion() && ss.physicsBody && ss.physicsBody.clone(this)
        }
        for (let Gs = 0; Gs < Bs.pU.length; Gs++) {
          const ds = Bs.pU[Gs];
          ds.emitter === ss && ds.clone(ds.name, this)
        }
        if (this.skeleton = ss.skeleton, fs && (ss._thinInstanceDataStorage.matrixData ? (this.sfs("matrix", new Float32Array(ss._thinInstanceDataStorage.matrixData), 16, !ss._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = ss._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = ss._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = ss._thinInstanceDataStorage.matrixBufferSize, ss._userThinInstanceBuffersStorage)) {
          const ds = ss._userThinInstanceBuffersStorage;
          for (const ss in ds.data) this.sfs(ss, new Float32Array(ds.data[ss]), ds.strides[ss], !ds.vertexBuffers?.[ss]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[ss] = ds.sizes[ss]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(ss) {
        let ds, xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Gs = arguments.length > 4 ? arguments[4] : void 0,
          Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(ss, xs), this._internalMeshDataInfo = new ts, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Ms, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = Ds.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, xs = this.x_(), this._instanceDataStorage = new Ps, this._instanceDataStorage.engine = xs.IK(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new ks), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (ss, ds, xs) => {
          ss && xs && (this._uniformBuffer ? this.transferToEffect(ds) : xs.bindOnlyWorldMatrix(ds))
        };
        let Xs = !1;
        if (fs && void 0 === fs._addToSceneRootNodes) {
          const ss = fs;
          ds = ss.parent ?? null, Bs = ss.source ?? null, Gs = ss.doNotCloneChildren ?? !1, Ys = ss.clonePhysicsImpostor ?? !0, Xs = ss.cloneThinInstances ?? !1
        } else ds = fs;
        Bs && this._copySource(Bs, Gs, Ys, Xs), null !== ds && (this.parent = ds), this._instanceDataStorage.hardwareInstancedRendering = this.IK().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ss => {
          ss.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new is.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), Bs && Bs.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const fs = 0 === this.getTotalVertices() || ds && ds.doNotInstantiate && (!0 === ds.doNotInstantiate || ds.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        fs.parent = ss || this.parent, fs.position = this.position.clone(), fs.yE = this.yE.clone(), this.rotationQuaternion ? fs.rotationQuaternion = this.rotationQuaternion.clone() : fs.rotation = this.rotation.clone(), xs && xs(this, fs);
        for (const Bs of this.getChildTransformNodes(!0)) "InstancedMesh" === Bs.getClassName() && "Mesh" === fs.getClassName() && Bs.VEs === this ? Bs.instantiateHierarchy(fs, {
          doNotInstantiate: ds && ds.doNotInstantiate || !1,
          newSourcedMesh: fs
        }, xs) : Bs.instantiateHierarchy(fs, ds, xs);
        return fs
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(ss) {
        let ds = super.toString(ss);
        if (ds += ", n vertices: " + this.getTotalVertices(), ds += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let xs = 0; xs < this.animations.length; xs++) ds += ", animation[0]: " + this.animations[xs].toString(ss);
        if (ss)
          if (this._geometry) {
            const ss = this.HGs(),
              xs = this.getVerticesData(cs.l.PositionKind);
            xs && ss && (ds += ", flat shading: " + (xs.length / 3 === ss.length ? "YES" : "NO"))
          } else ds += ", flat shading: UNKNOWN";
        return ds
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
        this._internalMeshDataInfo._LODLevels.sort(((ds, xs) => ds.distanceOrScreenCoverage < xs.distanceOrScreenCoverage ? ss : ds.distanceOrScreenCoverage > xs.distanceOrScreenCoverage ? -ss : 0))
      }
      addLODLevel(ss, ds) {
        if (ds && ds._masterMesh) return as.d.Warn("You cannot use a mesh as LOD level twice"), this;
        const xs = new Is(ss, ds);
        return this._internalMeshDataInfo._LODLevels.push(xs), ds && (ds._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(ss) {
        const ds = this._internalMeshDataInfo;
        for (let xs = 0; xs < ds._LODLevels.length; xs++) {
          const fs = ds._LODLevels[xs];
          if (fs.distanceOrScreenCoverage === ss) return fs.mesh
        }
        return null
      }
      removeLODLevel(ss) {
        const ds = this._internalMeshDataInfo;
        for (let xs = 0; xs < ds._LODLevels.length; xs++) ds._LODLevels[xs].mesh === ss && (ds._LODLevels.splice(xs, 1), ss && (ss._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(ss, ds) {
        const xs = this._internalMeshDataInfo;
        if (!xs._LODLevels || 0 === xs._LODLevels.length) return this;
        const fs = ds || this.A_().Irs,
          Bs = ss.mode === Rs.b.ORTHOGRAPHIC_CAMERA ? ss.minZ : fs.centerWorld.subtract(ss.globalPosition).length();
        let Gs = Bs,
          Ys = 1;
        if (xs._useLODScreenCoverage) {
          const ds = ss.screenArea;
          let xs = fs.radiusWorld * ss.minZ / Bs;
          xs = xs * xs * Math.PI, Gs = xs / ds, Ys = -1
        }
        if (Ys * xs._LODLevels[xs._LODLevels.length - 1].distanceOrScreenCoverage > Ys * Gs) return this.onLODLevelSelection && this.onLODLevelSelection(Gs, this, this), this;
        for (let Xs = 0; Xs < xs._LODLevels.length; Xs++) {
          const ss = xs._LODLevels[Xs];
          if (Ys * ss.distanceOrScreenCoverage < Ys * Gs) {
            if (ss.mesh) {
              if (4 === ss.mesh.delayLoadState) return ss.mesh._checkDelayState(), this;
              if (2 === ss.mesh.delayLoadState) return this;
              ss.mesh._preActivate(), ss.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(Gs, this, ss.mesh), ss.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(Gs, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(ss, ds, xs, fs) {
        if (!this._geometry) return null;
        let Bs = fs ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]?.getFloatData(this.instances.length + 1, xs || ds && 1 !== this._geometry.meshes.length);
        return Bs || (Bs = this._geometry.getVerticesData(ss, ds, xs)), Bs
      }
      copyVerticesData(ss, ds) {
        this._geometry && this._geometry.copyVerticesData(ss, ds)
      }
      getVertexBuffer(ss, ds) {
        return this._geometry ? (ds ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]) ?? this._geometry.getVertexBuffer(ss) : null
      }
      isVerticesDataPresent(ss, ds) {
        return this._geometry ? !ds && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[ss] || this._geometry.isVerticesDataPresent(ss) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss)
      }
      isVertexBufferUpdatable(ss, ds) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss);
        if (!ds) {
          const ds = this._userInstancedBuffersStorage?.vertexBuffers[ss];
          if (ds) return ds.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(ss)
      }
      getVerticesDataKinds(ss) {
        if (!this._geometry) {
          const ss = [];
          if (this._delayInfo)
            for (const ds of this._delayInfo) ss.push(ds);
          return ss
        }
        const ds = this._geometry.getVerticesDataKinds();
        if (!ss && this._userInstancedBuffersStorage)
          for (const xs in this._userInstancedBuffersStorage.vertexBuffers) - 1 === ds.indexOf(xs) && ds.push(xs);
        return ds
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      HGs(ss, ds) {
        return this._geometry ? this._geometry.HGs(ss, ds) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(ss)) return !1;
        if (!this.KU || 0 === this.KU.length) return !0;
        if (!ss) return !0;
        const xs = this.IK(),
          fs = this.x_(),
          Bs = ds || xs.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const Gs = this.material || fs.defaultMaterial;
        if (Gs)
          if (Gs._storeEffectOnSubMeshes)
            for (const Xs of this.KU) {
              const ss = Xs.MK();
              if (ss)
                if (ss._storeEffectOnSubMeshes) {
                  if (!ss.isReadyForSubMesh(this, Xs, Bs)) return !1
                } else if (!ss.isReady(this, Bs)) return !1
            } else if (!Gs.isReady(this, Bs)) return !1;
        const Ys = xs.currentRenderPassId;
        for (const Xs of this.lightSources) {
          const ss = Xs.getShadowGenerators();
          if (!ss) continue;
          const ds = ss.values();
          for (let fs = ds.next(); !0 !== fs.done; fs = ds.next()) {
            const ss = fs.value;
            if (ss && (!ss.getShadowMap()?.renderList || ss.getShadowMap()?.renderList && -1 !== ss.getShadowMap()?.renderList?.indexOf(this))) {
              const ds = ss.getShadowMap().renderPassIds ?? [xs.currentRenderPassId];
              for (let fs = 0; fs < ds.length; ++fs) {
                xs.currentRenderPassId = ds[fs];
                for (const ds of this.KU)
                  if (!ss.isReady(ds, Bs, ds.MK()?.needAlphaBlendingForMesh(this) ?? !1)) return xs.currentRenderPassId = Ys, !1
              }
              xs.currentRenderPassId = Ys
            }
          }
        }
        for (const Xs of this._internalMeshDataInfo._LODLevels)
          if (Xs.mesh && !Xs.mesh.isReady(Bs)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      tK() {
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
        let ds = this._instanceDataStorage.renderPasses[ss];
        return ds || (ds = new ks, this._instanceDataStorage.renderPasses[ss] = ds), ds
      }
      _preActivate() {
        const ss = this._internalMeshDataInfo,
          ds = this.x_().getRenderId();
        return ss._preActivateId === ds || (ss._preActivateId = ds, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(ss) {
        const ds = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return ds.visibleInstances && (ds.visibleInstances.intermediateDefaultRenderId = ss), this
      }
      _registerInstanceForRenderId(ss, ds) {
        const xs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return xs.visibleInstances || (xs.visibleInstances = {
          defaultRenderId: ds,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), xs.visibleInstances[ds] || (void 0 === xs.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete xs.visibleInstances[xs.previousRenderId], xs.previousRenderId = ds, xs.visibleInstances[ds] = new Array), xs.visibleInstances[ds].push(ss), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.nK || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let ss, ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          xs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.A_().isLocked) return this;
        ss = "object" === typeof ds ? ds : {
          applySkeleton: ds,
          applyMorph: xs
        };
        const fs = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(ss, null, cs.l.PositionKind), fs), this
      }
      _createGlobalSubMesh(ss) {
        const ds = this.getTotalVertices();
        if (!ds || !this.HGs()) return null;
        if (this.KU && this.KU.length > 0) {
          const xs = this.HGs();
          if (!xs) return null;
          const fs = xs.length;
          let Bs = !1;
          if (ss) Bs = !0;
          else
            for (const ss of this.KU) {
              if (ss.indexStart + ss.indexCount > fs) {
                Bs = !0;
                break
              }
              if (ss.verticesStart + ss.verticesCount > ds) {
                Bs = !0;
                break
              }
            }
          if (!Bs) return this.KU[0]
        }
        return this.releaseSubMeshes(), new Ts.c(0, 0, ds, 0, this.getTotalIndices() || (this.isUnIndexed ? ds : 0), this)
      }
      subdivide(ss) {
        if (ss < 1) return;
        const ds = this.getTotalIndices();
        let xs = ds / ss | 0,
          fs = 0;
        for (; xs % 3 !== 0;) xs++;
        this.releaseSubMeshes();
        for (let Bs = 0; Bs < ss && !(fs >= ds); Bs++) Ts.c.CreateFromIndices(0, fs, fs + xs >= ds ? ds - fs : xs, this, void 0, !1), fs += xs;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(ss, ds, xs, fs);
        else {
          const fs = new Hs.d;
          fs.set(ds, ss);
          const Bs = this.x_();
          new vs.e(vs.e.RandomId(), Bs, fs, xs, this)
        }
        return this
      }
      removeVerticesData(ss) {
        this._geometry && this._geometry.removeVerticesData(ss)
      }
      markVerticesDataAsUpdatable(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xs = this.getVertexBuffer(ss);
        xs && xs.isUpdatable() !== ds && this.setVerticesData(ss, this.getVerticesData(ss), ds)
      }
      setVerticesBuffer(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = vs.e.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ss, xs, ds), this
      }
      updateVerticesData(ss, ds, xs, fs) {
        return this._geometry ? (fs ? (this.makeGeometryUnique(), this.updateVerticesData(ss, ds, xs, !1)) : this._geometry.updateVerticesData(ss, ds, xs), this) : this
      }
      updateMeshPositions(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xs = this.getVerticesData(cs.l.PositionKind);
        if (!xs) return this;
        if (ss(xs), this.updateVerticesData(cs.l.PositionKind, xs, !1, !1), ds) {
          const ss = this.HGs(),
            ds = this.getVerticesData(cs.l.NormalKind);
          if (!ds) return this;
          Hs.d.ComputeNormals(xs, ss, ds), this.updateVerticesData(cs.l.NormalKind, ds, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const ss = this._geometry,
          ds = this._geometry.copy(vs.e.RandomId());
        return ss.releaseForMesh(this, !0), ds.applyToMesh(this), this
      }
      setIndexBuffer(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Bs = this._geometry;
        Bs || (Bs = new vs.e(vs.e.RandomId(), this.x_(), void 0, void 0, this)), Bs.setIndexBuffer(ss, ds, xs, fs)
      }
      setIndices(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(ss, ds, xs, fs);
        else {
          const fs = new Hs.d;
          fs.indices = ss;
          const Bs = this.x_();
          new vs.e(vs.e.RandomId(), Bs, fs, xs, this, ds)
        }
        return this
      }
      updateIndices(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(ss, ds, xs), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(ss, ds, xs) {
        let fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const Bs = this.x_().IK();
        let Gs;
        if (this._unIndexed)
          if (this._getRenderingFillMode(xs) === ys.d.WireFrameFillMode) Gs = ss._getLinesIndexBuffer(this.HGs(), Bs);
          else Gs = null;
        else switch (this._getRenderingFillMode(xs)) {
          case ys.d.PointFillMode:
            Gs = null;
            break;
          case ys.d.WireFrameFillMode:
            Gs = ss._getLinesIndexBuffer(this.HGs(), Bs);
            break;
          default:
          case ys.d.TriangleFillMode:
            Gs = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(ds, Gs, fs)
      }
      _bindDirect(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(ss), xs && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const ss = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const ds in ss) this._userInstancedBuffersStorage.vertexBuffers[ds] = ss[ds]
          }
          this._geometry._bind(ss, ds, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(ss, ds);
        return this
      }
      _draw(ss, ds, xs) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const fs = this.x_().IK(),
          Bs = fs._currentMaterialContext,
          Gs = Bs && Bs.useVertexPulling;
        return this._unIndexed && ds !== ys.d.WireFrameFillMode || ds == ys.d.PointFillMode ? fs.drawArraysType(ds, ss.verticesStart, ss.verticesCount, this.forcedInstanceCount || xs) : ds == ys.d.WireFrameFillMode ? fs.drawElementsType(ds, 0, ss._linesIndexCount, this.forcedInstanceCount || xs) : Gs ? fs.drawArraysType(ds, ss.indexStart, ss.indexCount, this.forcedInstanceCount || xs) : fs.drawElementsType(ds, ss.indexStart, ss.indexCount, this.forcedInstanceCount || xs), this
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (ds) return xs.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[ss] = !1, xs.batchCacheReplacementModeInFrozenMode.renderSelf[ss] = !0, xs.batchCacheReplacementModeInFrozenMode;
          if (xs.previousBatch) return xs.previousBatch
        }
        const fs = this.x_(),
          Bs = fs._isInIntermediateRendering(),
          Gs = Bs ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          Ys = xs.batchCache;
        if (Ys.mustReturn = !1, Ys.renderSelf[ss] = ds || !Gs && this.isEnabled() && this.isVisible, Ys.visibleInstances[ss] = null, xs.visibleInstances && !ds) {
          const ds = xs.visibleInstances,
            Gs = fs.getRenderId(),
            Xs = Bs ? ds.intermediateDefaultRenderId : ds.defaultRenderId;
          Ys.visibleInstances[ss] = ds[Gs], !Ys.visibleInstances[ss] && Xs && (Ys.visibleInstances[ss] = ds[Xs])
        }
        return Ys.hardwareInstancedRendering[ss] = !ds && this._instanceDataStorage.hardwareInstancedRendering && null !== Ys.visibleInstances[ss] && void 0 !== Ys.visibleInstances[ss], xs.previousBatch = Ys, Ys
      }
      _updateInstancedBuffers(ss, ds, xs, fs, Bs, Gs) {
        const Ys = ds.visibleInstances[ss._id],
          Xs = Ys ? Ys.length : 0,
          rs = ds.parent,
          Es = this._instanceDataStorage;
        let qs = rs.instancesBuffer,
          Ns = rs.instancesPreviousBuffer,
          Ks = 0,
          ws = 0;
        const Ls = ds.renderSelf[ss._id],
          Vs = this._scene.floatingOriginOffset,
          Fs = !qs || xs !== rs.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !rs.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || Es.isFrozen && !Fs) ws = (Ls ? 1 : 0) + Xs;
        else {
          const ds = this.getWorldMatrix();
          if (Ls) {
            this._scene.needsPreviousWorldMatrices && (Es.masterMeshPreviousWorldMatrix ? (Es.masterMeshPreviousWorldMatrix.copyToArray(rs.instancesPreviousData, Ks), Es.masterMeshPreviousWorldMatrix.Xk(ds)) : (Es.masterMeshPreviousWorldMatrix = ds.clone(), Es.masterMeshPreviousWorldMatrix.copyToArray(rs.instancesPreviousData, Ks))), ds.copyToArray(rs.instancesData, Ks);
            const ss = ds.cGs();
            rs.instancesData[Ks + 12] = ss[12] - Vs.x, rs.instancesData[Ks + 13] = ss[13] - Vs.y, rs.instancesData[Ks + 14] = ss[14] - Vs.z, Ks += 16, ws++
          }
          if (Ys) {
            if (Ds.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ss.MK()?.needAlphaBlendingForMesh(ss.getRenderingMesh())) {
              const ss = this._scene.activeCamera.globalPosition;
              for (let ds = 0; ds < Ys.length; ds++) {
                const xs = Ys[ds];
                xs._distanceToCamera = Ss.o.Distance(xs.A_().Irs.centerWorld, ss)
              }
              Ys.sort(((ss, ds) => ss._distanceToCamera > ds._distanceToCamera ? -1 : ss._distanceToCamera < ds._distanceToCamera ? 1 : 0))
            }
            for (let ss = 0; ss < Ys.length; ss++) {
              const ds = Ys[ss],
                xs = ds.getWorldMatrix();
              xs.copyToArray(rs.instancesData, Ks), this._scene.needsPreviousWorldMatrices && (ds._previousWorldMatrix ? (ds._previousWorldMatrix.copyToArray(rs.instancesPreviousData, Ks), ds._previousWorldMatrix.Xk(xs)) : (ds._previousWorldMatrix = xs.clone(), ds._previousWorldMatrix.copyToArray(rs.instancesPreviousData, Ks)));
              const fs = xs.cGs();
              rs.instancesData[Ks + 12] = fs[12] - Vs.x, rs.instancesData[Ks + 13] = fs[13] - Vs.y, rs.instancesData[Ks + 14] = fs[14] - Vs.z, Ks += 16, ws++
            }
          }
        }
        if (Fs) {
          let ss;
          if (qs && qs.dispose(), Ns && Ns.dispose(), qs = new cs.c(fs, rs.instancesData, !0, 16, !1, !0), rs.instancesBuffer = qs, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.IK().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) ss = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const ds = this._instanceDataStorage.engine.currentRenderPassId;
            ss = this._userInstancedBuffersStorage.renderPasses[ds], ss || (this._userInstancedBuffersStorage.renderPasses[ds] = ss = {})
          }
          ss.world0 = qs.createVertexBuffer("world0", 0, 4), ss.world1 = qs.createVertexBuffer("world1", 4, 4), ss.world2 = qs.createVertexBuffer("world2", 8, 4), ss.world3 = qs.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Ns = new cs.c(fs, rs.instancesPreviousData, !0, 16, !1, !0), rs.instancesPreviousBuffer = Ns, ss.previousWorld0 = Ns.createVertexBuffer("previousWorld0", 0, 4), ss.previousWorld1 = Ns.createVertexBuffer("previousWorld1", 4, 4), ss.previousWorld2 = Ns.createVertexBuffer("previousWorld2", 8, 4), ss.previousWorld3 = Ns.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (qs.updateDirectly(rs.instancesData, 0, ws), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || Ns.updateDirectly(rs.instancesPreviousData, 0, ws));
        this._processInstancedBuffers(Ys, Ls), Gs && void 0 !== Bs && (this.x_()._activeIndices.addCount(ss.indexCount * ws, !1), fs._currentDrawContext && (fs._currentDrawContext.useInstancing = !0), this._bind(ss, Gs, Bs), this._draw(ss, Bs, ws)), !this._scene.needsPreviousWorldMatrices || Fs || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || Ns.updateDirectly(rs.instancesData, 0, ws)
      }
      _renderWithInstances(ss, ds, xs, fs, Bs) {
        const Gs = xs.visibleInstances[ss._id],
          Ys = Gs ? Gs.length : 0,
          Xs = xs.parent,
          rs = Xs.instancesBufferSize,
          Es = 16 * (Ys + 1) * 4;
        for (; Xs.instancesBufferSize < Es;) Xs.instancesBufferSize *= 2;
        return Xs.instancesData && rs == Xs.instancesBufferSize || (Xs.instancesData = new Float32Array(Xs.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !Xs.instancesPreviousData || rs != Xs.instancesBufferSize) && (Xs.instancesPreviousData = new Float32Array(Xs.instancesBufferSize / 4)), this._updateInstancedBuffers(ss, xs, rs, Bs, ds, fs), Bs.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(ss, ds, xs, fs) {
        const Bs = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.x_()._activeIndices.addCount(ss.indexCount * Bs, !1), fs._currentDrawContext && (fs._currentDrawContext.useInstancing = !0), this._bind(ss, xs, ds), this._draw(ss, ds, Bs), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, Bs) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), fs.unbindInstanceAttributes()
      }
      _processInstancedBuffers(ss, ds) {}
      _processRendering(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        const rs = this.x_(),
          Es = rs.IK();
        if (fs = this._getRenderingFillMode(fs), Gs && ds.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(ds, fs, xs, Es), this;
        if (Gs) this._renderWithInstances(ds, fs, Bs, xs, Es);
        else {
          Es._currentDrawContext && (Es._currentDrawContext.useInstancing = !1);
          let xs = 0;
          Bs.renderSelf[ds._id] && (Ys && Ys(!1, ss.getWorldMatrix(), Xs), xs++, this._draw(ds, fs, this._instanceDataStorage.overridenInstanceCount));
          const Gs = Bs.visibleInstances[ds._id];
          if (Gs) {
            const ss = Gs.length;
            xs += ss;
            for (let xs = 0; xs < ss; xs++) {
              const ss = Gs[xs].getWorldMatrix();
              Ys && Ys(!0, ss, Xs), this._draw(ds, fs)
            }
          }
          rs._activeIndices.addCount(ds.indexCount * xs, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss?.instancesBuffer && (ds && ss.instancesBuffer.dispose(), ss.instancesBuffer = null), ss?.instancesPreviousBuffer && (ds && ss.instancesPreviousBuffer.dispose(), ss.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const ds in this._instanceDataStorage.renderPasses) {
          const xs = this._instanceDataStorage.renderPasses[ds];
          this._disposeInstanceDataStorageRenderPass(xs, ss)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, ss), this._userInstancedBuffersStorage) {
          for (const ds in this._userInstancedBuffersStorage.vertexBuffers) {
            const xs = this._userInstancedBuffersStorage.vertexBuffers[ds];
            xs && (ss && xs.dispose(), this._userInstancedBuffersStorage.vertexBuffers[ds] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(ss)
      }
      _releaseRenderPassId(ss) {
        const ds = this._instanceDataStorage.renderPasses[ss];
        if (ds && (this._disposeInstanceDataStorageRenderPass(ds, !0), delete this._instanceDataStorage.renderPasses[ss]), this._userInstancedBuffersStorage?.renderPasses) {
          const ds = this._userInstancedBuffersStorage.renderPasses[ss];
          if (ds)
            for (const ss in ds) ds[ss]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[ss]
        }
        const xs = this._userInstancedBuffersStorage?.interleavedBuffers;
        xs?.[ss] && (xs[ss].buffer.dispose(), delete xs[ss])
      }
      _freeze() {
        if (this.KU) {
          for (let ss = 0; ss < this.KU.length; ss++) this._getInstancesRenderList(ss);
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
      renderWithRenderPassId(ss, ds, xs, fs) {
        let Bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Gs = this._scene.IK(),
          Ys = Gs.currentRenderPassId;
        if (void 0 !== ss && (Gs.currentRenderPassId = ss), fs)(!Bs || Bs && fs.isInFrustum(this._scene._frustumPlanes)) && this.render(fs, !!ds, xs);
        else
          for (let Xs = 0; Xs < this.KU.length; Xs++) {
            const ss = this.KU[Xs];
            (!Bs || Bs && ss.isInFrustum(this._scene._frustumPlanes)) && this.render(ss, !!ds, xs)
          }
        return void 0 !== ss && (Gs.currentRenderPassId = Ys), this
      }
      directRender() {
        if (!this.KU) return this;
        for (const ss of this.KU) this.render(ss, !1);
        return this
      }
      render(ss, ds, xs) {
        const fs = this.x_(),
          Bs = fs.IK();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const Gs = fs.activeCameras?.length ?? 0,
          Ys = Gs > 1 && fs.activeCamera === fs.activeCameras[0] || Gs <= 1,
          Xs = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== Bs.currentRenderPassId;
        if (Ys && this._checkOcclusionQuery(Xs) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const rs = this._getInstancesRenderList(ss._id, !!xs);
        if (rs.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let Es = 0,
          qs = null;
        this.ignoreCameraMaxZ && fs.activeCamera && !fs._isInIntermediateRendering() && (Es = fs.activeCamera.maxZ, qs = fs.activeCamera, fs.activeCamera.maxZ = 0, fs.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const Ns = ss.getRenderingMesh(),
          Ks = rs.hardwareInstancedRendering[ss._id] || Ns.hasThinInstances || !!this._userInstancedBuffersStorage && !ss.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          ws = this._instanceDataStorage,
          Ls = ss.MK();
        if (!Ls) return qs && (qs.maxZ = Es, fs.updateTransformMatrix(!0)), this;
        if (ws.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === Ls) {
          if (Ls._storeEffectOnSubMeshes && !ss._drawWrapper?._wasPreviouslyReady || !Ls._storeEffectOnSubMeshes && !Ls._getDrawWrapper()._wasPreviouslyReady) return qs && (qs.maxZ = Es, fs.updateTransformMatrix(!0)), this
        } else {
          if (Ls._storeEffectOnSubMeshes) {
            if (!Ls.isReadyForSubMesh(this, ss, Ks)) return qs && (qs.maxZ = Es, fs.updateTransformMatrix(!0)), this
          } else if (!Ls.isReady(this, Ks)) return qs && (qs.maxZ = Es, fs.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = Ls
        }
        if (ds) {
          const ss = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === ss.alphaModes.length) Bs.setAlphaMode(ss.alphaMode);
          else
            for (let ds = 0; ds < ss.alphaModes.length; ds++) {
              const xs = ss.alphaModes[ds];
              Bs.setAlphaMode(void 0 !== xs ? xs : 2, !1, ds)
            }
        }
        let Vs;
        Vs = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? ss._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const Fs = Vs?.effect ?? null;
        for (let Rs = 0, Ss = fs._beforeRenderingMeshStage; Rs < Ss.length; Rs++) {
          Ss[Rs].action(this, ss, rs, Fs)
        }
        if (!Vs || !Fs) return qs && (qs.maxZ = Es, fs.updateTransformMatrix(!0)), this;
        const is = xs || this;
        let Os;
        if (!ws.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const ss = is._getWorldMatrixDeterminant();
          Os = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ss < 0 && (Os = Os === ys.d.ClockWiseSideOrientation ? ys.d.CounterClockWiseSideOrientation : ys.d.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = Os
        }
        const ps = this._internalMeshDataInfo._effectiveMaterial._preBind(Vs, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && Bs.setDepthWrite(!0);
        const us = this._internalMeshDataInfo._effectiveMaterial,
          gs = us.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), Ks || this._bind(ss, Fs, gs, !1);
        const es = is.getWorldMatrix();
        us._storeEffectOnSubMeshes ? us.bindForSubMesh(es, this, ss) : us.bind(es, this);
        try {
          Zs.b._BindAttachmentsForEffect(Bs, Fs) && (!us.backFaceCulling && us.separateCullingPass && (Bs.setState(!0, us.zOffset, !1, !ps, us.cullBackFaces, us.stencil, us.zOffsetUnits), this._processRendering(this, ss, Fs, gs, rs, Ks, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), Bs.setState(!0, us.zOffset, !1, ps, us.cullBackFaces, us.stencil, us.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(ss)), this._processRendering(this, ss, Fs, gs, rs, Ks, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          Zs.b._RestoreAttachments(Bs)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let Rs = 0, Ss = fs._afterRenderingMeshStage; Rs < Ss.length; Rs++) {
          Ss[Rs].action(this, ss, rs, Fs)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), qs && (qs.maxZ = Es, fs.updateTransformMatrix(!0)), 2 !== fs.performancePriority || ws.isFrozen || this._freeze(), this
      }
      _renderRunFollower(ss, ds) {
        const xs = this._scene,
          fs = xs._engine;
        if (fs.isWebGPU || ss._mesh !== this || 0 !== this.instances.length || this.render !== Ds.prototype.render) return !1;
        const Bs = ss.MK();
        if (!Bs || Bs !== xs._cachedMaterial || void 0 === Bs._canBindRunFollower) return !1;
        const Gs = ss._drawWrapper,
          Ys = Gs?.effect;
        if (!Ys || Ys !== xs._cachedEffect || this.visibility !== xs._cachedVisibility || Gs._forceRebindOnNextCall) return !1;
        const Xs = this.hasThinInstances;
        if (!Xs && this._userInstancedBuffersStorage) return !1;
        if (!Gs._wasPreviouslyReady || Gs._wasPreviouslyUsingInstances !== Xs) return !1;
        const rs = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || xs._isInIntermediateRendering() || 0 !== xs._beforeRenderingMeshStage.length || 0 !== xs._afterRenderingMeshStage.length || rs._onBeforeRenderObservable?.hasObservers() || rs._onBeforeBindObservable?.hasObservers() || rs._onAfterRenderObservable?.hasObservers()) return !1;
        const Es = this.occlusionType;
        if (void 0 !== Es && Es !== Us.c.OCCLUSION_TYPE_NONE || !Bs._canBindRunFollower(xs, fs, this, ss, Ys)) return !1;
        const qs = this._internalAbstractMeshDataInfo,
          Ns = qs._isActiveIntermediate;
        Ns ? qs._isActiveIntermediate = !1 : qs._isActive = !1;
        const Ks = xs.activeCameras?.length ?? 0;
        (Ks > 1 && xs.activeCamera === xs.activeCameras[0] || Ks <= 1) && this._checkOcclusionQuery(!1);
        const ws = this._getInstancesRenderList(ss._id);
        if (ws.mustReturn) return !0;
        if (!Xs && !ws.renderSelf[ss._id]) return Ns ? qs._isActiveIntermediate = !0 : qs._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (rs._effectiveMaterial = Bs, ds)
          if (1 === Bs.alphaModes.length) fs.setAlphaMode(Bs.alphaMode);
          else
            for (let Vs = 0; Vs < Bs.alphaModes.length; Vs++) {
              const ss = Bs.alphaModes[Vs];
              fs.setAlphaMode(void 0 !== ss ? ss : 2, !1, Vs)
            }
        if (Bs.backFaceCulling || null !== Bs.sideOrientation || Bs._twoSidedLighting) {
          const ss = this._getWorldMatrixDeterminant();
          let ds = Bs._getEffectiveOrientation(this);
          ss < 0 && (ds = ds === ys.d.ClockWiseSideOrientation ? ys.d.CounterClockWiseSideOrientation : ys.d.ClockWiseSideOrientation), rs._effectiveSideOrientation = ds
        }
        Bs._preBind(Gs, rs._effectiveSideOrientation), Bs.forceDepthWrite && fs.setDepthWrite(!0);
        const Ls = Bs.fillMode;
        return Xs || this._bind(ss, Ys, Ls, !1), Bs._bindRunFollower(this.getWorldMatrix(), this, ss, Ys), this._processRendering(this, ss, Ys, Ls, ws, Xs, this._onBeforeDraw, Bs), Bs.unbind(), 2 === xs.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(cs.l.MatricesWeightsKind) && (this.isVerticesDataPresent(cs.l.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const ss = this.getVerticesData(cs.l.MatricesWeightsKind),
          ds = ss.length;
        for (let xs = 0; xs < ds; xs += 4) {
          const ds = ss[xs] + ss[xs + 1] + ss[xs + 2] + ss[xs + 3];
          if (0 === ds) ss[xs] = 1;
          else {
            const fs = 1 / ds;
            ss[xs] *= fs, ss[xs + 1] *= fs, ss[xs + 2] *= fs, ss[xs + 3] *= fs
          }
        }
        this.setVerticesData(cs.l.MatricesWeightsKind, ss)
      }
      _normalizeSkinWeightsAndExtra() {
        const ss = this.getVerticesData(cs.l.MatricesWeightsExtraKind),
          ds = this.getVerticesData(cs.l.MatricesWeightsKind),
          xs = ds.length;
        for (let fs = 0; fs < xs; fs += 4) {
          let xs = ds[fs] + ds[fs + 1] + ds[fs + 2] + ds[fs + 3];
          if (xs += ss[fs] + ss[fs + 1] + ss[fs + 2] + ss[fs + 3], 0 === xs) ds[fs] = 1;
          else {
            const Bs = 1 / xs;
            ds[fs] *= Bs, ds[fs + 1] *= Bs, ds[fs + 2] *= Bs, ds[fs + 3] *= Bs, ss[fs] *= Bs, ss[fs + 1] *= Bs, ss[fs + 2] *= Bs, ss[fs + 3] *= Bs
          }
        }
        this.setVerticesData(cs.l.MatricesWeightsKind, ds), this.setVerticesData(cs.l.MatricesWeightsKind, ss)
      }
      validateSkinning() {
        const ss = this.getVerticesData(cs.l.MatricesWeightsExtraKind),
          ds = this.getVerticesData(cs.l.MatricesWeightsKind);
        if (null === ds || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          iE: "not skinned"
        };
        const xs = ds.length;
        let fs = 0,
          Bs = 0,
          Gs = 0,
          Ys = 0;
        const Xs = null === ss ? 4 : 8,
          rs = [];
        for (let ws = 0; ws <= Xs; ws++) rs[ws] = 0;
        for (let ws = 0; ws < xs; ws += 4) {
          let xs = ds[ws],
            Es = xs,
            qs = 0 === Es ? 0 : 1;
          for (let Bs = 1; Bs < Xs; Bs++) {
            const Gs = Bs < 4 ? ds[ws + Bs] : ss[ws + Bs - 4];
            Gs > xs && fs++, 0 !== Gs && qs++, Es += Gs, xs = Gs
          }
          if (rs[qs]++, qs > Gs && (Gs = qs), 0 === Es) Bs++;
          else {
            const xs = 1 / Es;
            let fs = 0;
            for (let Bs = 0; Bs < Xs; Bs++) fs += Bs < 4 ? Math.abs(ds[ws + Bs] - ds[ws + Bs] * xs) : Math.abs(ss[ws + Bs - 4] - ss[ws + Bs - 4] * xs);
            fs > .001 && Ys++
          }
        }
        const Es = this.skeleton.bones.length,
          qs = this.getVerticesData(cs.l.MatricesIndicesKind),
          Ns = this.getVerticesData(cs.l.MatricesIndicesExtraKind);
        let Ks = 0;
        for (let ws = 0; ws < xs; ws += 4)
          for (let ss = 0; ss < Xs; ss++) {
            const ds = ss < 4 ? qs[ws + ss] : Ns[ws + ss - 4];
            (ds >= Es || ds < 0) && Ks++
          }
        return {
          skinned: !0,
          valid: 0 === Bs && 0 === Ys && 0 === Ks,
          iE: "Number of Weights = " + xs / 4 + "\nMaximum influences = " + Gs + "\nMissing Weights = " + Bs + "\nNot Sorted = " + fs + "\nNot Normalized = " + Ys + "\nWeightCounts = [" + rs + "]\nNumber of bones = " + Es + "\nBad Bone Indices = " + Ks
        }
      }
      _checkDelayState() {
        const ss = this.x_();
        return this._geometry ? this._geometry.load(ss) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(ss)), this
      }
      _queueLoad(ss) {
        ss.addPendingData(this);
        const ds = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const xs = await ss._loadDelayedFileAsync(this.delayLoadingFile, ds, !0);
            xs instanceof ArrayBuffer ? this._delayLoadingFunction(xs, this) : this._delayLoadingFunction(JSON.parse(xs), this);
            for (const ss of this.instances) ss.refreshBoundingInfo(), ss._syncSubMeshes();
            this.delayLoadState = 1, ss.removePendingData(this)
          } catch (xs) {
            ss.removePendingData(this), ss.vy || as.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${xs}`)
          }
        })(), this
      }
      isInFrustum(ss) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(ss) && (this._checkDelayState(), !0))
      }
      setMaterialById(ss) {
        const ds = this.x_().materials;
        let xs;
        for (xs = ds.length - 1; xs > -1; xs--)
          if (ds[xs].id === ss) return this.material = ds[xs], this;
        const fs = this.x_().multiMaterials;
        for (xs = fs.length - 1; xs > -1; xs--)
          if (fs[xs].id === ss) return this.material = fs[xs], this;
        return this
      }
      getAnimatables() {
        const ss = [];
        return this.material && ss.push(this.material), this.skeleton && ss.push(this.skeleton), ss
      }
      bakeTransformIntoVertices(ss) {
        if (!this.isVerticesDataPresent(cs.l.PositionKind)) return this;
        const ds = this.KU.splice(0);
        this._resetPointsArrayCache();
        let xs = this.getVerticesData(cs.l.PositionKind);
        const fs = Ss.o.Zero();
        let Bs;
        for (Bs = 0; Bs < xs.length; Bs += 3) Ss.o.TransformCoordinatesFromFloatsToRef(xs[Bs], xs[Bs + 1], xs[Bs + 2], ss, fs).toArray(xs, Bs);
        if (this.setVerticesData(cs.l.PositionKind, xs, this.getVertexBuffer(cs.l.PositionKind).isUpdatable()), this.isVerticesDataPresent(cs.l.NormalKind)) {
          for (xs = this.getVerticesData(cs.l.NormalKind), Bs = 0; Bs < xs.length; Bs += 3) Ss.o.TransformNormalFromFloatsToRef(xs[Bs], xs[Bs + 1], xs[Bs + 2], ss, fs).normalize().toArray(xs, Bs);
          this.setVerticesData(cs.l.NormalKind, xs, this.getVertexBuffer(cs.l.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(cs.l.TangentKind)) {
          for (xs = this.getVerticesData(cs.l.TangentKind), Bs = 0; Bs < xs.length; Bs += 4) Ss.o.TransformNormalFromFloatsToRef(xs[Bs], xs[Bs + 1], xs[Bs + 2], ss, fs).normalize().toArray(xs, Bs);
          this.setVerticesData(cs.l.TangentKind, xs, this.getVertexBuffer(cs.l.TangentKind).isUpdatable())
        }
        return ss.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.KU = ds, this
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
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (ds && void 0 === ds._addToSceneRootNodes) {
          const xs = ds;
          return hs.source = this, hs.doNotCloneChildren = xs.doNotCloneChildren, hs.clonePhysicsImpostor = xs.clonePhysicsImpostor, hs.cloneThinInstances = xs.cloneThinInstances, new Ds(ss, this.x_(), hs)
        }
        return new Ds(ss, this.x_(), ds, this, xs, fs)
      }
      dispose(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const xs = this._internalMeshDataInfo;
        if (xs._onBeforeDrawObservable && xs._onBeforeDrawObservable.clear(), xs._onBeforeBindObservable && xs._onBeforeBindObservable.clear(), xs._onBeforeRenderObservable && xs._onBeforeRenderObservable.clear(), xs._onAfterRenderObservable && xs._onAfterRenderObservable.clear(), xs._onBetweenPassObservable && xs._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (xs.meshMap)
            for (const ss in xs.meshMap) {
              const ds = xs.meshMap[ss];
              ds && (ds._internalMeshDataInfo._source = null, xs.meshMap[ss] = void 0)
            }
          xs._source && xs._source._internalMeshDataInfo.meshMap && (xs._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const ss = this.x_().meshes;
          for (const ds of ss) {
            const ss = ds;
            ss._internalMeshDataInfo && ss._internalMeshDataInfo._source && ss._internalMeshDataInfo._source === this && (ss._internalMeshDataInfo._source = null)
          }
        }
        xs._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(ss, ds)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(ss, ds, xs, fs, Bs, Gs) {
        let Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Xs = arguments.length > 7 ? arguments[7] : void 0;
        const rs = this.x_();
        return (0, ps.n)(ss, (ss => {
          const Xs = ss.width,
            rs = ss.height,
            Es = this.IK().createCanvas(Xs, rs).getContext("2d");
          Es.drawImage(ss, 0, 0);
          const qs = Es.getImageData(0, 0, Xs, rs).data;
          this.applyDisplacementMapFromBuffer(qs, Xs, rs, ds, xs, Bs, Gs, Ys), fs && fs(this)
        }), Xs || (() => {}), rs.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(ss, ds, xs, fs, Bs, Gs, Ys) {
        let Xs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(cs.l.PositionKind) || !this.isVerticesDataPresent(cs.l.NormalKind) || !this.isVerticesDataPresent(cs.l.UVKind)) return as.d.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const rs = this.getVerticesData(cs.l.PositionKind, !0, !0),
          Es = this.getVerticesData(cs.l.NormalKind),
          qs = this.getVerticesData(cs.l.UVKind);
        let Ns = Ss.o.Zero();
        const Ks = Ss.o.Zero(),
          ws = Ss.m.Zero();
        Gs = Gs || Ss.m.Zero(), Ys = Ys || new Ss.m(1, 1);
        for (let Ls = 0; Ls < rs.length; Ls += 3) {
          Ss.o.FromArrayToRef(rs, Ls, Ns), Ss.o.FromArrayToRef(Es, Ls, Ks), Ss.m.FromArrayToRef(qs, Ls / 3 * 2, ws);
          const Xs = 4 * ((Math.abs(ws.x * Ys.x + Gs.x % 1) * (ds - 1) % ds | 0) + (Math.abs(ws.y * Ys.y + Gs.y % 1) * (xs - 1) % xs | 0) * ds),
            Vs = .3 * (ss[Xs] / 255) + .59 * (ss[Xs + 1] / 255) + .11 * (ss[Xs + 2] / 255);
          Ks.normalize(), Ks.scaleInPlace(fs + (Bs - fs) * Vs), Ns = Ns.add(Ks), Ns.toArray(rs, Ls)
        }
        return Hs.d.ComputeNormals(rs, this.HGs(), Es), Xs ? (this.setVerticesData(cs.l.PositionKind, rs), this.setVerticesData(cs.l.NormalKind, Es), this.setVerticesData(cs.l.UVKind, qs)) : (this.updateVerticesData(cs.l.PositionKind, rs), this.updateVerticesData(cs.l.NormalKind, Es)), this
      }
      _getFlattenedNormals(ss, ds) {
        const xs = new Float32Array(3 * ss.length);
        let fs = 0;
        const Bs = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let Gs = 0; Gs < ss.length; Gs += 3) {
          const Ys = Ss.o.FromArray(ds, 3 * ss[Gs]),
            Xs = Ss.o.FromArray(ds, 3 * ss[Gs + 1]),
            rs = Ss.o.FromArray(ds, 3 * ss[Gs + 2]),
            Es = Ys.subtract(Xs),
            qs = rs.subtract(Xs),
            Ns = Ss.o.Normalize(Ss.o.Cross(Es, qs));
          Bs && Ns.scaleInPlace(-1);
          for (let ss = 0; ss < 3; ss++) xs[fs++] = Ns.x, xs[fs++] = Ns.y, xs[fs++] = Ns.z
        }
        return xs
      }
      _convertToUnIndexedMesh() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = this.getVerticesDataKinds().filter((ss => !this.getVertexBuffer(ss)?.getIsInstanced())),
          xs = this.HGs(!1, !0),
          fs = {},
          Bs = (ss, ds) => {
            const fs = new Float32Array(xs.length * ds);
            let Bs = 0;
            for (let Gs = 0; Gs < xs.length; Gs++)
              for (let Ys = 0; Ys < ds; Ys++) fs[Bs++] = ss[xs[Gs] * ds + Ys];
            return fs
          },
          Gs = this.A_(),
          Ys = this.geometry ? this.KU.slice(0) : [];
        for (const Xs of ds) fs[Xs] = this.getVerticesData(Xs);
        for (const Xs of ds) {
          const ds = this.getVertexBuffer(Xs),
            Gs = ds.getSize();
          if (ss && Xs === cs.l.NormalKind) {
            const ss = this._getFlattenedNormals(xs, fs[cs.l.PositionKind]);
            this.setVerticesData(cs.l.NormalKind, ss, ds.isUpdatable(), Gs)
          } else this.setVerticesData(Xs, Bs(fs[Xs], Gs), ds.isUpdatable(), Gs)
        }
        if (this.morphTargetManager) {
          for (let ds = 0; ds < this.morphTargetManager.numTargets; ds++) {
            const fs = this.morphTargetManager.getTarget(ds),
              Gs = fs.getPositions();
            fs.pEs(Bs(Gs, 3));
            const Ys = fs.getNormals();
            Ys && fs.setNormals(ss ? this._getFlattenedNormals(xs, Gs) : Bs(Ys, 3));
            const Xs = fs.getTangents();
            Xs && fs.setTangents(Bs(Xs, 3));
            const rs = fs.getUVs();
            rs && fs.setUVs(Bs(rs, 2));
            const Es = fs.getColors();
            Es && fs.setColors(Bs(Es, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let Xs = 0; Xs < xs.length; Xs++) xs[Xs] = Xs;
        this.setIndices(xs), this._unIndexed = !0, this.releaseSubMeshes();
        for (const Xs of Ys) {
          const ss = Xs.A_();
          Ts.c.AddToMesh(Xs.materialIndex, Xs.indexStart, Xs.indexCount, Xs.indexStart, Xs.indexCount, this).setBoundingInfo(ss)
        }
        return this.setBoundingInfo(Gs), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = Hs.d.ExtractFromMesh(this);
        let xs;
        if (ss && this.isVerticesDataPresent(cs.l.NormalKind) && ds.normals) {
          for (xs = 0; xs < ds.normals.length; xs++) ds.normals[xs] *= -1;
          this.setVerticesData(cs.l.NormalKind, ds.normals, this.isVertexBufferUpdatable(cs.l.NormalKind))
        }
        if (ds.indices) {
          let ss;
          for (xs = 0; xs < ds.indices.length; xs += 3) ss = ds.indices[xs + 1], ds.indices[xs + 1] = ds.indices[xs + 2], ds.indices[xs + 2] = ss;
          this.setIndices(ds.indices, null, this.isVertexBufferUpdatable(cs.l.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const ds = Hs.d.ExtractFromMesh(this),
          xs = ds.indices && !Array.isArray(ds.indices) && Array.from ? Array.from(ds.indices) : ds.indices,
          fs = ds.positions && !Array.isArray(ds.positions) && Array.from ? Array.from(ds.positions) : ds.positions,
          Bs = ds.uvs && !Array.isArray(ds.uvs) && Array.from ? Array.from(ds.uvs) : ds.uvs,
          Gs = ds.normals && !Array.isArray(ds.normals) && Array.from ? Array.from(ds.normals) : ds.normals;
        if (xs && fs) {
          ds.indices = xs, ds.positions = fs, Bs && (ds.uvs = Bs), Gs && (ds.normals = Gs);
          const Ys = ss + 1,
            Xs = [];
          for (let ss = 0; ss < Ys + 1; ss++) Xs[ss] = [];
          let rs, Es;
          const qs = new Ss.o(0, 0, 0),
            Ns = new Ss.o(0, 0, 0),
            Ks = new Ss.m(0, 0),
            ws = [],
            Ls = [],
            Vs = [];
          let Fs, is, Os, ps = fs.length;
          Bs && (is = Bs.length), Gs && (Os = Gs.length);
          for (let ss = 0; ss < xs.length; ss += 3) {
            Ls[0] = xs[ss], Ls[1] = xs[ss + 1], Ls[2] = xs[ss + 2];
            for (let ss = 0; ss < 3; ss++)
              if (rs = Ls[ss], Es = Ls[(ss + 1) % 3], void 0 === Vs[rs] && void 0 === Vs[Es] ? (Vs[rs] = [], Vs[Es] = []) : (void 0 === Vs[rs] && (Vs[rs] = []), void 0 === Vs[Es] && (Vs[Es] = [])), void 0 === Vs[rs][Es] && void 0 === Vs[Es][rs]) {
                Vs[rs][Es] = [], qs.x = (fs[3 * Es] - fs[3 * rs]) / Ys, qs.y = (fs[3 * Es + 1] - fs[3 * rs + 1]) / Ys, qs.z = (fs[3 * Es + 2] - fs[3 * rs + 2]) / Ys, Gs && (Ns.x = (Gs[3 * Es] - Gs[3 * rs]) / Ys, Ns.y = (Gs[3 * Es + 1] - Gs[3 * rs + 1]) / Ys, Ns.z = (Gs[3 * Es + 2] - Gs[3 * rs + 2]) / Ys), Bs && (Ks.x = (Bs[2 * Es] - Bs[2 * rs]) / Ys, Ks.y = (Bs[2 * Es + 1] - Bs[2 * rs + 1]) / Ys), Vs[rs][Es].push(rs);
                for (let ss = 1; ss < Ys; ss++) Vs[rs][Es].push(fs.length / 3), fs[ps++] = fs[3 * rs] + ss * qs.x, fs[ps++] = fs[3 * rs + 1] + ss * qs.y, fs[ps++] = fs[3 * rs + 2] + ss * qs.z, Gs && (Gs[Os++] = Gs[3 * rs] + ss * Ns.x, Gs[Os++] = Gs[3 * rs + 1] + ss * Ns.y, Gs[Os++] = Gs[3 * rs + 2] + ss * Ns.z), Bs && (Bs[is++] = Bs[2 * rs] + ss * Ks.x, Bs[is++] = Bs[2 * rs + 1] + ss * Ks.y);
                Vs[rs][Es].push(Es), Vs[Es][rs] = [], Fs = Vs[rs][Es].length;
                for (let ss = 0; ss < Fs; ss++) Vs[Es][rs][ss] = Vs[rs][Es][Fs - 1 - ss]
              } Xs[0][0] = xs[ss], Xs[1][0] = Vs[xs[ss]][xs[ss + 1]][1], Xs[1][1] = Vs[xs[ss]][xs[ss + 2]][1];
            for (let ds = 2; ds < Ys; ds++) {
              Xs[ds][0] = Vs[xs[ss]][xs[ss + 1]][ds], Xs[ds][ds] = Vs[xs[ss]][xs[ss + 2]][ds], qs.x = (fs[3 * Xs[ds][ds]] - fs[3 * Xs[ds][0]]) / ds, qs.y = (fs[3 * Xs[ds][ds] + 1] - fs[3 * Xs[ds][0] + 1]) / ds, qs.z = (fs[3 * Xs[ds][ds] + 2] - fs[3 * Xs[ds][0] + 2]) / ds, Gs && (Ns.x = (Gs[3 * Xs[ds][ds]] - Gs[3 * Xs[ds][0]]) / ds, Ns.y = (Gs[3 * Xs[ds][ds] + 1] - Gs[3 * Xs[ds][0] + 1]) / ds, Ns.z = (Gs[3 * Xs[ds][ds] + 2] - Gs[3 * Xs[ds][0] + 2]) / ds), Bs && (Ks.x = (Bs[2 * Xs[ds][ds]] - Bs[2 * Xs[ds][0]]) / ds, Ks.y = (Bs[2 * Xs[ds][ds] + 1] - Bs[2 * Xs[ds][0] + 1]) / ds);
              for (let ss = 1; ss < ds; ss++) Xs[ds][ss] = fs.length / 3, fs[ps++] = fs[3 * Xs[ds][0]] + ss * qs.x, fs[ps++] = fs[3 * Xs[ds][0] + 1] + ss * qs.y, fs[ps++] = fs[3 * Xs[ds][0] + 2] + ss * qs.z, Gs && (Gs[Os++] = Gs[3 * Xs[ds][0]] + ss * Ns.x, Gs[Os++] = Gs[3 * Xs[ds][0] + 1] + ss * Ns.y, Gs[Os++] = Gs[3 * Xs[ds][0] + 2] + ss * Ns.z), Bs && (Bs[is++] = Bs[2 * Xs[ds][0]] + ss * Ks.x, Bs[is++] = Bs[2 * Xs[ds][0] + 1] + ss * Ks.y)
            }
            Xs[Ys] = Vs[xs[ss + 1]][xs[ss + 2]], ws.push(Xs[0][0], Xs[1][0], Xs[1][1]);
            for (let ss = 1; ss < Ys; ss++) {
              let ds;
              for (ds = 0; ds < ss; ds++) ws.push(Xs[ss][ds], Xs[ss + 1][ds], Xs[ss + 1][ds + 1]), ws.push(Xs[ss][ds], Xs[ss + 1][ds + 1], Xs[ss][ds + 1]);
              ws.push(Xs[ss][ds], Xs[ss + 1][ds], Xs[ss + 1][ds + 1])
            }
          }
          ds.indices = ws, ds.applyToMesh(this, this.isVertexBufferUpdatable(cs.l.PositionKind))
        } else as.d.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const ss = Hs.d.ExtractFromMesh(this),
          ds = ss.uvs,
          xs = ss.indices,
          fs = ss.positions,
          Bs = ss.colors,
          Gs = ss.matricesIndices,
          Ys = ss.matricesWeights,
          Xs = ss.matricesIndicesExtra,
          rs = ss.matricesWeightsExtra;
        if (void 0 === xs || void 0 === fs || null === xs || null === fs) as.d.Warn("VertexData contains empty entries");
        else {
          const Es = [],
            qs = [],
            Ns = [],
            Ks = [],
            ws = [],
            Ls = [],
            Vs = [],
            Fs = [];
          let is, Os = 0;
          const ps = {};
          let us, gs;
          for (let ss = 0; ss < xs.length; ss += 3) {
            gs = [xs[ss], xs[ss + 1], xs[ss + 2]], is = [];
            for (let ss = 0; ss < 3; ss++) {
              is[ss] = "";
              for (let ds = 0; ds < 3; ds++) Math.abs(fs[3 * gs[ss] + ds]) < 1e-8 && (fs[3 * gs[ss] + ds] = 0), is[ss] += fs[3 * gs[ss] + ds] + "|"
            }
            if (is[0] != is[1] && is[0] != is[2] && is[1] != is[2])
              for (let ss = 0; ss < 3; ss++) {
                if (us = ps[is[ss]], void 0 === us) {
                  ps[is[ss]] = Os, us = Os++;
                  for (let ds = 0; ds < 3; ds++) Es.push(fs[3 * gs[ss] + ds]);
                  if (null !== Bs && void 0 !== Bs)
                    for (let ds = 0; ds < 4; ds++) Ks.push(Bs[4 * gs[ss] + ds]);
                  if (null !== ds && void 0 !== ds)
                    for (let xs = 0; xs < 2; xs++) Ns.push(ds[2 * gs[ss] + xs]);
                  if (null !== Gs && void 0 !== Gs)
                    for (let ds = 0; ds < 4; ds++) ws.push(Gs[4 * gs[ss] + ds]);
                  if (null !== Ys && void 0 !== Ys)
                    for (let ds = 0; ds < 4; ds++) Ls.push(Ys[4 * gs[ss] + ds]);
                  if (null !== Xs && void 0 !== Xs)
                    for (let ds = 0; ds < 4; ds++) Vs.push(Xs[4 * gs[ss] + ds]);
                  if (null !== rs && void 0 !== rs)
                    for (let ds = 0; ds < 4; ds++) Fs.push(rs[4 * gs[ss] + ds])
                }
                qs.push(us)
              }
          }
          const es = [];
          Hs.d.ComputeNormals(Es, qs, es), ss.positions = Es, ss.indices = qs, ss.normals = es, null !== ds && void 0 !== ds && (ss.uvs = Ns), null !== Bs && void 0 !== Bs && (ss.colors = Ks), null !== Gs && void 0 !== Gs && (ss.matricesIndices = ws), null !== Ys && void 0 !== Ys && (ss.matricesWeights = Ls), null !== Xs && void 0 !== Xs && (ss.matricesIndicesExtra = Vs), null !== Ys && void 0 !== Ys && (ss.matricesWeightsExtra = Fs), ss.applyToMesh(this, this.isVertexBufferUpdatable(cs.l.PositionKind))
        }
      }
      static _instancedMeshFactory(ss, ds) {
        throw (0, os.h)("InstancedMesh")
      }
      static _PhysicsImpostorParser(ss, ds, xs) {
        throw (0, os.h)("PhysicsImpostor")
      }
      createInstance(ss) {
        const ds = Ds._instancedMeshFactory(ss, this);
        return ds.parent = this.parent, ds
      }
      synchronizeInstances() {
        for (let ss = 0; ss < this.instances.length; ss++) {
          this.instances[ss]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(ss) {
        const ds = this.HGs(),
          xs = this.getVerticesData(cs.l.PositionKind);
        if (!xs || !ds) return this;
        const fs = [];
        for (let Gs = 0; Gs < xs.length; Gs += 3) fs.push(Ss.o.FromArray(xs, Gs));
        const Bs = [];
        return Os.b.SyncAsyncForLoop(fs.length, 40, (ss => {
          const ds = fs.length - 1 - ss,
            xs = fs[ds];
          for (let Gs = 0; Gs < ds; ++Gs) {
            const ss = fs[Gs];
            if (xs.equals(ss)) {
              Bs[ds] = Gs;
              break
            }
          }
        }), (() => {
          for (let ss = 0; ss < ds.length; ++ss) ds[ss] = Bs[ds[ss]] || ds[ss];
          const xs = this.KU.slice(0);
          this.setIndices(ds), this.KU = xs, ss && ss(this)
        })), this
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), gs.c && gs.c.HasTags(this) && (ss.tags = gs.c.GetTags(this)), ss.position = this.position.cGs(), this.rotationQuaternion ? ss.rotationQuaternion = this.rotationQuaternion.cGs() : this.rotation && (ss.rotation = this.rotation.cGs()), ss.yE = this.yE.cGs(), this._postMultiplyPivotMatrix ? ss.pivotMatrix = this.getPivotMatrix().cGs() : ss.localMatrix = this.getPivotMatrix().cGs(), ss.isEnabled = this.isEnabled(!1), ss.isVisible = this.isVisible, ss.infiniteDistance = this.infiniteDistance, ss.pickable = this.jL, ss.receiveShadows = this.receiveShadows, ss.billboardMode = this.billboardMode, ss.visibility = this.visibility, ss.QK = this.QK, ss.checkCollisions = this.checkCollisions, ss.ellipsoid = this.ellipsoid.cGs(), ss.ellipsoidOffset = this.ellipsoidOffset.cGs(), ss.nK = this.nK, ss.isBlocker = this.isBlocker, ss.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (ss.r_ = !0), this.parent && this.parent._serializeAsParent(ss), ss.isUnIndexed = this.isUnIndexed;
        const ds = this._geometry;
        if (ds && this.KU) {
          ss.geometryUniqueId = ds.uniqueId, ss.geometryId = ds.id, ss.KU = [];
          for (let ds = 0; ds < this.KU.length; ds++) {
            const xs = this.KU[ds];
            ss.KU.push({
              materialIndex: xs.materialIndex,
              verticesStart: xs.verticesStart,
              verticesCount: xs.verticesCount,
              indexStart: xs.indexStart,
              indexCount: xs.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (ss.materialUniqueId = this.material.uniqueId, ss.materialId = this.material.id) : (this.material = null, ss.materialUniqueId = this._scene.defaultMaterial.uniqueId, ss.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (ss.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (ss.skeletonId = this.skeleton.id, ss.skeletonUniqueId = this.skeleton.uniqueId, ss.numBoneInfluencers = this.numBoneInfluencers), this.x_()._getComponent(ms.e.NAME_PHYSICSENGINE)) {
          const ds = this.getPhysicsImpostor?.();
          ds && (ss.physicsMass = ds.getParam("BX"), ss.physicsFriction = ds.getParam("friction"), ss.physicsRestitution = ds.getParam("BX"), ss.physicsImpostor = ds.type)
        }
        this.metadata && (ss.metadata = this.metadata), 0 !== this.meshBlendingTag && (ss.meshBlendingTag = this.meshBlendingTag), ss.instances = [];
        for (let xs = 0; xs < this.instances.length; xs++) {
          const ds = this.instances[xs];
          if (ds.doNotSerialize) continue;
          const fs = {
            name: ds.name,
            id: ds.id,
            isEnabled: ds.isEnabled(!1),
            isVisible: ds.isVisible,
            jL: ds.jL,
            checkCollisions: ds.checkCollisions,
            position: ds.position.cGs(),
            yE: ds.yE.cGs()
          };
          if (ds.parent && ds.parent._serializeAsParent(fs), ds.rotationQuaternion ? fs.rotationQuaternion = ds.rotationQuaternion.cGs() : ds.rotation && (fs.rotation = ds.rotation.cGs()), this.x_()._getComponent(ms.e.NAME_PHYSICSENGINE)) {
            const ss = ds.getPhysicsImpostor?.();
            ss && (fs.physicsMass = ss.getParam("BX"), fs.physicsFriction = ss.getParam("friction"), fs.physicsRestitution = ss.getParam("BX"), fs.physicsImpostor = ss.type)
          }
          ds.metadata && (fs.metadata = ds.metadata), ds.actionManager && (fs.actions = ds.actionManager.serialize(ds.name)), ss.instances.push(fs), zs.b.AppendSerializedAnimations(ds, fs), fs.pL = ds.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (ss.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.zJs
          }, this._userThinInstanceBuffersStorage)) {
          const ds = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const ss in this._userThinInstanceBuffersStorage.data) ds.data[ss] = Array.from(this._userThinInstanceBuffersStorage.data[ss]), ds.sizes[ss] = this._userThinInstanceBuffersStorage.sizes[ss], ds.strides[ss] = this._userThinInstanceBuffersStorage.strides[ss];
          ss.thinInstances.userThinInstance = ds
        }
        return zs.b.AppendSerializedAnimations(this, ss), ss.pL = this.serializeAnimationRanges(), ss.layerMask = this.layerMask, ss.alphaIndex = this.alphaIndex, ss.hasVertexAlpha = this.hasVertexAlpha, ss.overlayAlpha = this.overlayAlpha, ss.overlayColor = this.overlayColor.cGs(), ss.renderOverlay = this.renderOverlay, ss.applyFog = this.applyFog, this.actionManager && (ss.actions = this.actionManager.serialize(this.name)), ss
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const ss = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (ss && ss.vertexCount) {
          if (ss.vertexCount !== this.getTotalVertices()) return as.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (ss.isUsingTextureForTargets) return;
          for (let ds = 0; ds < ss.numInfluencers; ds++) {
            const xs = ss.getActiveTarget(ds),
              fs = xs.getPositions();
            if (!fs) return void as.d.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(cs.l.PositionKind + ds, fs, !1, 3);
            const Bs = xs.getNormals();
            Bs && this.geometry.setVerticesData(cs.l.NormalKind + ds, Bs, !1, 3);
            const Gs = xs.getTangents();
            Gs && this.geometry.setVerticesData(cs.l.TangentKind + ds, Gs, !1, 3);
            const Ys = xs.getUVs();
            Ys && this.geometry.setVerticesData(cs.l.UVKind + "_" + ds, Ys, !1, 2);
            const Xs = xs.getUV2s();
            Xs && this.geometry.setVerticesData(cs.l.UV2Kind + "_" + ds, Xs, !1, 2);
            const rs = xs.getColors();
            rs && this.geometry.setVerticesData(cs.l.ColorKind + ds, rs, !1, 4)
          }
        } else {
          let ss = 0;
          for (; this.geometry.isVerticesDataPresent(cs.l.PositionKind + ss);) this.geometry.removeVerticesData(cs.l.PositionKind + ss), this.geometry.isVerticesDataPresent(cs.l.NormalKind + ss) && this.geometry.removeVerticesData(cs.l.NormalKind + ss), this.geometry.isVerticesDataPresent(cs.l.TangentKind + ss) && this.geometry.removeVerticesData(cs.l.TangentKind + ss), this.geometry.isVerticesDataPresent(cs.l.UVKind + "_" + ss) && this.geometry.removeVerticesData(cs.l.UVKind + "_" + ss), this.geometry.isVerticesDataPresent(cs.l.UV2Kind + "_" + ss) && this.geometry.removeVerticesData(cs.l.UV2Kind + "_" + ss), this.geometry.isVerticesDataPresent(cs.l.ColorKind + ss) && this.geometry.removeVerticesData(cs.l.ColorKind + ss), ss++
        }
      }
      static Parse(ss, ds, xs) {
        let fs, Bs = !1;
        if (ss.type && "LinesMesh" === ss.type ? fs = Ds._LinesMeshParser(ss, ds) : ss.type && "GroundMesh" === ss.type ? fs = Ds._GroundMeshParser(ss, ds) : ss.type && "GoldbergMesh" === ss.type ? fs = Ds._GoldbergMeshParser(ss, ds) : ss.type && "GreasedLineMesh" === ss.type ? fs = Ds._GreasedLineMeshParser(ss, ds) : ss.type && "TrailMesh" === ss.type ? fs = Ds._TrailMeshParser(ss, ds) : ss.type && "GaussianSplattingMesh" === ss.type ? (fs = ss._isCompound ? Ds._GaussianSplattingCompoundMeshParser(ss, ds) : Ds._GaussianSplattingMeshParser(ss, ds), Bs = !0) : ss.type && "GaussianSplattingPartProxyMesh" === ss.type ? (fs = Ds._GaussianSplattingPartProxyMeshParser(ss, ds), Bs = !0) : fs = new Ds(ss.name, ds), fs.id = ss.id, fs._waitingParsedUniqueId = ss.uniqueId, gs.c && gs.c.AddTagsTo(fs, ss.tags), fs.position = Ss.o.FromArray(ss.position), void 0 !== ss.metadata && (fs.metadata = ss.metadata), void 0 !== ss.meshBlendingTag && (fs.meshBlendingTag = ss.meshBlendingTag), ss.rotationQuaternion ? fs.rotationQuaternion = Ss.f.FromArray(ss.rotationQuaternion) : ss.rotation && (fs.rotation = Ss.o.FromArray(ss.rotation)), fs.yE = Ss.o.FromArray(ss.yE), ss.localMatrix ? fs.setPreTransformMatrix(Ss.d.FromArray(ss.localMatrix)) : ss.pivotMatrix && fs.setPivotMatrix(Ss.d.FromArray(ss.pivotMatrix)), fs.dW(ss.isEnabled), fs.isVisible = ss.isVisible, fs.infiniteDistance = ss.infiniteDistance, fs.QK = !!ss.QK, fs.showBoundingBox = ss.showBoundingBox, fs.showSubMeshesBoundingBox = ss.showSubMeshesBoundingBox, void 0 !== ss.applyFog && (fs.applyFog = ss.applyFog), void 0 !== ss.pickable && (fs.jL = ss.pickable), void 0 !== ss.alphaIndex && (fs.alphaIndex = ss.alphaIndex), fs.receiveShadows = ss.receiveShadows, void 0 !== ss.billboardMode && (fs.billboardMode = ss.billboardMode), void 0 !== ss.visibility && (fs.visibility = ss.visibility), fs.checkCollisions = ss.checkCollisions, fs.nK = !!ss.nK, ss.ellipsoid && (fs.ellipsoid = Ss.o.FromArray(ss.ellipsoid)), ss.ellipsoidOffset && (fs.ellipsoidOffset = Ss.o.FromArray(ss.ellipsoidOffset)), null != ss.overrideMaterialSideOrientation && (fs.sideOrientation = ss.overrideMaterialSideOrientation), void 0 !== ss.sideOrientation && (fs.sideOrientation = ss.sideOrientation), void 0 !== ss.isBlocker && (fs.isBlocker = ss.isBlocker), fs._shouldGenerateFlatShading = ss.useFlatShading, ss.r_ && (fs._waitingData.r_ = ss.r_), void 0 !== ss.parentId && (fs._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (fs._waitingParentInstanceIndex = ss.parentInstanceIndex), void 0 !== ss.actions && (fs._waitingData.actions = ss.actions), void 0 !== ss.overlayAlpha && (fs.overlayAlpha = ss.overlayAlpha), void 0 !== ss.overlayColor && (fs.overlayColor = bs.c.FromArray(ss.overlayColor)), void 0 !== ss.renderOverlay && (fs.renderOverlay = ss.renderOverlay), fs.isUnIndexed = !!ss.isUnIndexed, fs.hasVertexAlpha = ss.hasVertexAlpha, ss.delayLoadingFile ? (fs.delayLoadState = 4, fs.delayLoadingFile = xs + ss.delayLoadingFile, fs.buildBoundingInfo(Ss.o.FromArray(ss.boundingBoxMinimum), Ss.o.FromArray(ss.boundingBoxMaximum)), ss._binaryInfo && (fs._binaryInfo = ss._binaryInfo), fs._delayInfo = [], ss.hasUVs && fs._delayInfo.push(cs.l.UVKind), ss.hasUVs2 && fs._delayInfo.push(cs.l.UV2Kind), ss.hasUVs3 && fs._delayInfo.push(cs.l.UV3Kind), ss.hasUVs4 && fs._delayInfo.push(cs.l.UV4Kind), ss.hasUVs5 && fs._delayInfo.push(cs.l.UV5Kind), ss.hasUVs6 && fs._delayInfo.push(cs.l.UV6Kind), ss.hasColors && fs._delayInfo.push(cs.l.ColorKind), ss.hasMatricesIndices && fs._delayInfo.push(cs.l.MatricesIndicesKind), ss.hasMatricesWeights && fs._delayInfo.push(cs.l.MatricesWeightsKind), fs._delayLoadingFunction = vs.e._ImportGeometry, As.d.ForceFullSceneLoadingForIncremental && fs._checkDelayState()) : Bs || vs.e._ImportGeometry(ss, fs), ss.materialUniqueId ? fs._waitingMaterialId = ss.materialUniqueId : ss.materialId && (fs._waitingMaterialId = ss.materialId), ss.morphTargetManagerId > -1 && (fs._waitingMorphTargetManagerId = ss.morphTargetManagerId), void 0 !== ss.skeletonId && null !== ss.skeletonId && (fs.skeleton = ds.getLastSkeletonById(ss.skeletonId), fs._waitingSkeletonId = ss.skeletonId, ss.numBoneInfluencers && (fs.numBoneInfluencers = ss.numBoneInfluencers)), void 0 !== ss.skeletonUniqueId && null !== ss.skeletonUniqueId && (fs._waitingSkeletonUniqueId = ss.skeletonUniqueId), ss.animations) {
          for (let ds = 0; ds < ss.animations.length; ds++) {
            const xs = ss.animations[ds],
              Bs = (0, ls.c)("BABYLON.Animation");
            Bs && fs.animations.push(Bs.Parse(xs))
          }
          Ws.e.ParseAnimationRanges(fs, ss, ds)
        }
        if (ss.autoAnimate && ds.beginAnimation(fs, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), ss.layerMask && !isNaN(ss.layerMask) ? fs.layerMask = Math.abs(parseInt(ss.layerMask)) : fs.layerMask = 268435455, ss.physicsImpostor && (fs.physicsImpostor = Ds._PhysicsImpostorParser(ds, fs, ss)), ss.lodMeshIds && (fs._waitingData.lods = {
            ids: ss.lodMeshIds,
            distances: ss.lodDistances ? ss.lodDistances : null,
            coverages: ss.lodCoverages ? ss.lodCoverages : null
          }), ss.instances)
          for (let Gs = 0; Gs < ss.instances.length; Gs++) {
            const xs = ss.instances[Gs],
              Bs = fs.createInstance(xs.name);
            if (xs.id && (Bs.id = xs.id), gs.c && (xs.tags ? gs.c.AddTagsTo(Bs, xs.tags) : gs.c.AddTagsTo(Bs, ss.tags)), Bs.position = Ss.o.FromArray(xs.position), void 0 !== xs.metadata && (Bs.metadata = xs.metadata), void 0 !== xs.parentId && (Bs._waitingParentId = xs.parentId), void 0 !== xs.parentInstanceIndex && (Bs._waitingParentInstanceIndex = xs.parentInstanceIndex), void 0 !== xs.isEnabled && null !== xs.isEnabled && Bs.dW(xs.isEnabled), void 0 !== xs.isVisible && null !== xs.isVisible && (Bs.isVisible = xs.isVisible), void 0 !== xs.jL && null !== xs.jL && (Bs.jL = xs.jL), xs.rotationQuaternion ? Bs.rotationQuaternion = Ss.f.FromArray(xs.rotationQuaternion) : xs.rotation && (Bs.rotation = Ss.o.FromArray(xs.rotation)), Bs.yE = Ss.o.FromArray(xs.yE), void 0 != xs.checkCollisions && null != xs.checkCollisions && (Bs.checkCollisions = xs.checkCollisions), void 0 != xs.pickable && null != xs.pickable && (Bs.jL = xs.pickable), void 0 != xs.showBoundingBox && null != xs.showBoundingBox && (Bs.showBoundingBox = xs.showBoundingBox), void 0 != xs.showSubMeshesBoundingBox && null != xs.showSubMeshesBoundingBox && (Bs.showSubMeshesBoundingBox = xs.showSubMeshesBoundingBox), void 0 != xs.alphaIndex && null != xs.showSubMeshesBoundingBox && (Bs.alphaIndex = xs.alphaIndex), xs.physicsImpostor && (Bs.physicsImpostor = Ds._PhysicsImpostorParser(ds, Bs, xs)), void 0 !== xs.actions && (Bs._waitingData.actions = xs.actions), xs.animations) {
              for (let ss = 0; ss < xs.animations.length; ss++) {
                const ds = xs.animations[ss],
                  fs = (0, ls.c)("BABYLON.Animation");
                fs && Bs.animations.push(fs.Parse(ds))
              }
              Ws.e.ParseAnimationRanges(Bs, xs, ds), xs.autoAnimate && ds.beginAnimation(Bs, xs.autoAnimateFrom, xs.autoAnimateTo, xs.autoAnimateLoop, xs.autoAnimateSpeed || 1)
            }
          }
        if (ss.thinInstances) {
          const ds = ss.thinInstances;
          if (fs.zJs = !!ds.enablePicking, ds.matrixData ? (fs.sfs("matrix", new Float32Array(ds.matrixData), 16, !1), fs._thinInstanceDataStorage.matrixBufferSize = ds.matrixBufferSize, fs._thinInstanceDataStorage.instancesCount = ds.instancesCount) : fs._thinInstanceDataStorage.matrixBufferSize = ds.matrixBufferSize, ss.thinInstances.userThinInstance) {
            const ds = ss.thinInstances.userThinInstance;
            for (const ss in ds.data) fs.sfs(ss, new Float32Array(ds.data[ss]), ds.strides[ss], !1), fs._userThinInstanceBuffersStorage.sizes[ss] = ds.sizes[ss]
          }
        }
        return fs
      }
      setPositionsForCPUSkinning() {
        const ss = this._internalMeshDataInfo;
        if (!ss._sourcePositions) {
          const ds = this.getVerticesData(cs.l.PositionKind);
          if (!ds) return ss._sourcePositions;
          ss._sourcePositions = new Float32Array(ds), this.isVertexBufferUpdatable(cs.l.PositionKind) || this.setVerticesData(cs.l.PositionKind, ds, !0)
        }
        return ss._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const ss = this._internalMeshDataInfo;
        if (!ss._sourceNormals) {
          const ds = this.getVerticesData(cs.l.NormalKind);
          if (!ds) return ss._sourceNormals;
          ss._sourceNormals = new Float32Array(ds), this.isVertexBufferUpdatable(cs.l.NormalKind) || this.setVerticesData(cs.l.NormalKind, ds, !0)
        }
        return ss._sourceNormals
      }
      applySkeleton(ss) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.x_().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.x_().getFrameId(), !this.isVerticesDataPresent(cs.l.PositionKind)) return this;
        if (!this.isVerticesDataPresent(cs.l.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(cs.l.MatricesWeightsKind)) return this;
        const ds = this.isVerticesDataPresent(cs.l.NormalKind),
          xs = this._internalMeshDataInfo;
        if (!xs._sourcePositions) {
          const ss = this.KU.slice();
          this.setPositionsForCPUSkinning(), this.KU = ss
        }
        ds && !xs._sourceNormals && this.setNormalsForCPUSkinning();
        let fs = this.getVerticesData(cs.l.PositionKind);
        if (!fs) return this;
        fs instanceof Float32Array || (fs = new Float32Array(fs));
        let Bs = this.getVerticesData(cs.l.NormalKind);
        if (ds) {
          if (!Bs) return this;
          Bs instanceof Float32Array || (Bs = new Float32Array(Bs))
        }
        const Gs = this.getVerticesData(cs.l.MatricesIndicesKind),
          Ys = this.getVerticesData(cs.l.MatricesWeightsKind);
        if (!Ys || !Gs) return this;
        const Xs = this.numBoneInfluencers > 4,
          rs = Xs ? this.getVerticesData(cs.l.MatricesIndicesExtraKind) : null,
          Es = Xs ? this.getVerticesData(cs.l.MatricesWeightsExtraKind) : null,
          qs = ss.getTransformMatrices(this),
          Ns = Ss.o.Zero(),
          Ks = new Ss.d,
          ws = new Ss.d;
        let Ls, Vs = 0;
        for (let Fs = 0; Fs < fs.length; Fs += 3, Vs += 4) {
          let ss;
          for (Ls = 0; Ls < 4; Ls++) ss = Ys[Vs + Ls], ss > 0 && (Ss.d.FromFloat32ArrayToRefScaled(qs, Math.floor(16 * Gs[Vs + Ls]), ss, ws), Ks.addToSelf(ws));
          if (Xs)
            for (Ls = 0; Ls < 4; Ls++) ss = Es[Vs + Ls], ss > 0 && (Ss.d.FromFloat32ArrayToRefScaled(qs, Math.floor(16 * rs[Vs + Ls]), ss, ws), Ks.addToSelf(ws));
          Ss.o.TransformCoordinatesFromFloatsToRef(xs._sourcePositions[Fs], xs._sourcePositions[Fs + 1], xs._sourcePositions[Fs + 2], Ks, Ns), Ns.toArray(fs, Fs), ds && (Ss.o.TransformNormalFromFloatsToRef(xs._sourceNormals[Fs], xs._sourceNormals[Fs + 1], xs._sourceNormals[Fs + 2], Ks, Ns), Ns.toArray(Bs, Fs)), Ks.reset()
        }
        return this.updateVerticesData(cs.l.PositionKind, fs), ds && this.updateVerticesData(cs.l.NormalKind, Bs), this
      }
      static MinMax(ss) {
        let ds = null,
          xs = null;
        for (const fs of ss) {
          const ss = fs.A_().boundingBox;
          ds && xs ? (ds.minimizeInPlace(ss.minimumWorld), xs.maximizeInPlace(ss.maximumWorld)) : (ds = ss.minimumWorld.clone(), xs = ss.maximumWorld.clone())
        }
        return ds && xs ? {
          min: ds,
          max: xs
        } : {
          min: Ss.o.Zero(),
          max: Ss.o.Zero()
        }
      }
      static Center(ss) {
        const ds = ss instanceof Array ? Ds.MinMax(ss) : ss;
        return Ss.o.Center(ds.min, ds.max)
      }
      static MergeMeshes(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0,
          Bs = arguments.length > 4 ? arguments[4] : void 0,
          Gs = arguments.length > 5 ? arguments[5] : void 0;
        return (0, es.l)(Ds._MergeMeshesCoroutine(ss, ds, xs, fs, Bs, Gs, !1))
      }
      static async MergeMeshesAsync(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0,
          Bs = arguments.length > 4 ? arguments[4] : void 0,
          Gs = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, es.h)(Ds._MergeMeshesCoroutine(ss, ds, xs, fs, Bs, Gs, !0), (0, es.b)())
      }
      static * _MergeMeshesCoroutine(ss) {
        let ds, xs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Bs = arguments.length > 3 ? arguments[3] : void 0,
          Gs = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 ? arguments[5] : void 0,
          Xs = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (ss = ss.filter(Boolean)).length) return null;
        if (!fs) {
          let xs = 0;
          for (ds = 0; ds < ss.length; ds++)
            if (xs += ss[ds].getTotalVertices(), xs >= 65536) return as.d.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const rs = ss[0];
        Ys && (Gs = !1, ss.sort(((ss, ds) => (ss.material?.uniqueId ?? -1) - (ds.material?.uniqueId ?? -1))));
        const Es = new Array,
          qs = new Array,
          Ns = new Array,
          Ks = ss[0].sideOrientation;
        for (ds = 0; ds < ss.length; ds++) {
          const xs = ss[ds];
          if (xs.J_) return as.d.Warn("Cannot merge instance meshes."), null;
          if (Ks !== xs.sideOrientation) return as.d.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (Gs || Ys) {
            const ss = Ns.reduce(((ss, ds) => Math.max(ss, ds.start + ds.count)), 0);
            if (Ys)
              if (xs.material) {
                const ds = xs.material;
                if (ds instanceof Cs.e) {
                  for (let ss = 0; ss < ds.dfs.length; ss++) Es.indexOf(ds.dfs[ss]) < 0 && Es.push(ds.dfs[ss]);
                  for (let fs = 0; fs < xs.KU.length; fs++) qs.push(Es.indexOf(ds.dfs[xs.KU[fs].materialIndex])), Ns.push({
                    start: ss + xs.KU[fs].indexStart,
                    count: xs.KU[fs].indexCount
                  })
                } else {
                  Es.indexOf(ds) < 0 && Es.push(ds);
                  for (let fs = 0; fs < xs.KU.length; fs++) qs.push(Es.indexOf(ds)), Ns.push({
                    start: ss + xs.KU[fs].indexStart,
                    count: xs.KU[fs].indexCount
                  })
                }
              } else
                for (let ds = 0; ds < xs.KU.length; ds++) qs.push(0), Ns.push({
                  start: ss + xs.KU[ds].indexStart,
                  count: xs.KU[ds].indexCount
                });
            else Ns.push({
              start: ss,
              count: xs.getTotalIndices()
            })
          }
        }
        if (Ys && Ns.length > 1) {
          let ss = 0;
          for (let ds = 1; ds < Ns.length; ds++) {
            const xs = Ns[ss],
              fs = Ns[ds];
            qs[ds] === qs[ss] && xs.start + xs.count === fs.start ? xs.count += fs.count : (ss++, Ns[ss] = fs, qs[ss] = qs[ds])
          }
          Ns.length = ss + 1, qs.length = ss + 1
        }
        const ws = ss => {
            const ds = ss.computeWorldMatrix(!0);
            return {
              vertexData: Hs.d.ExtractFromMesh(ss, !1, !1),
              transform: ds
            }
          },
          {
            vertexData: Ls,
            transform: Vs
          } = ws(ss[0]);
        Xs && (yield);
        const Fs = new Array(ss.length - 1);
        for (let es = 1; es < ss.length; es++) Fs[es - 1] = ws(ss[es]), Xs && (yield);
        const is = Ls._mergeCoroutine(Vs, Fs, fs, Xs, !xs);
        let Os = is.next();
        for (; !Os.done;) Xs && (yield), Os = is.next();
        const ps = Os.value;
        Bs || (Bs = new Ds(rs.name + "_merged", rs.x_()));
        const us = ps._applyToCoroutine(Bs, void 0, Xs);
        let gs = us.next();
        for (; !gs.done;) Xs && (yield), gs = us.next();
        if (Bs.checkCollisions = rs.checkCollisions, Bs.sideOrientation = rs.sideOrientation, xs)
          for (ds = 0; ds < ss.length; ds++) ss[ds].dispose();
        if (Gs || Ys) {
          for (Bs.releaseSubMeshes(), ds = 0; ds < Ns.length;) Ts.c.CreateFromIndices(0, Ns[ds].start, Ns[ds].count, Bs, void 0, !1), ds++;
          for (const ss of Bs.KU) ss.refreshBoundingInfo();
          Bs.computeWorldMatrix(!0)
        }
        if (Ys) {
          const ss = new Cs.e(rs.name + "_merged", rs.x_());
          ss.dfs = Es;
          for (let ds = 0; ds < Bs.KU.length; ds++) Bs.KU[ds].materialIndex = qs[ds];
          Bs.material = ss
        } else Bs.material = rs.material;
        return Bs
      }
      oxs(ss) {
        ss._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(ss)
      }
      Ixs(ss) {
        const ds = ss._indexInSourceMeshInstanceArray;
        if (-1 != ds) {
          if (ds !== this.instances.length - 1) {
            const ss = this.instances[this.instances.length - 1];
            this.instances[ds] = ss, ss._indexInSourceMeshInstanceArray = ds
          }
          ss._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === ys.d.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(ss) {
        const ds = this.x_();
        return ds.forcePointsCloud ? ys.d.PointFillMode : ds.forceWireframe ? ys.d.WireFrameFillMode : this.overrideRenderingFillMode ?? ss
      }
      setMaterialByID(ss) {
        return this.setMaterialById(ss)
      }
      static CreateRibbon(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(ss, ds, xs, fs, Bs, Gs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(ss, ds, xs, fs, Bs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(ss, ds, xs, fs, Bs, Gs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(ss, ds, xs, fs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(ss, ds, xs, fs, Bs, Gs, Ys) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(ss, ds, xs, fs, Bs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(ss, ds, xs, fs, Bs, Gs, Ys) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(ss, ds, xs, fs, Bs, Gs, Ys) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(ss, ds, xs, fs, Bs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(ss, ds, xs, fs, Bs, Gs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(ss, ds, xs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(ss, ds, xs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(ss, ds, xs, fs, Bs, Gs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(ss, ds, xs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(ss) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    Ds.FRONTSIDE = Hs.d.FRONTSIDE, Ds.BACKSIDE = Hs.d.BACKSIDE, Ds.DOUBLESIDE = Hs.d.DOUBLESIDE, Ds.DEFAULTSIDE = Hs.d.DEFAULTSIDE, Ds.NO_CAP = 0, Ds.CAP_START = 1, Ds.CAP_END = 2, Ds.CAP_ALL = 3, Ds.NO_FLIP = 0, Ds.FLIP_TILE = 1, Ds.ROTATE_TILE = 2, Ds.FLIP_ROW = 3, Ds.ROTATE_ROW = 4, Ds.FLIP_N_ROTATE_TILE = 5, Ds.FLIP_N_ROTATE_ROW = 6, Ds.CENTER = 0, Ds.LEFT = 1, Ds.RIGHT = 2, Ds.TOP = 3, Ds.BOTTOM = 4, Ds.INSTANCEDMESH_SORT_TRANSPARENT = !1, Ds._GroundMeshParser = (ss, ds) => {
      throw (0, os.h)("GroundMesh")
    }, Ds._GoldbergMeshParser = (ss, ds) => {
      throw (0, os.h)("GoldbergMesh")
    }, Ds._LinesMeshParser = (ss, ds) => {
      throw (0, os.h)("LinesMesh")
    }, Ds._GreasedLineMeshParser = (ss, ds) => {
      throw (0, os.h)("GreasedLineMesh")
    }, Ds._GreasedLineRibbonMeshParser = (ss, ds) => {
      throw (0, os.h)("GreasedLineRibbonMesh")
    }, Ds._TrailMeshParser = (ss, ds) => {
      throw (0, os.h)("TrailMesh")
    }, Ds._GaussianSplattingMeshParser = (ss, ds) => {
      throw (0, os.h)("GaussianSplattingMesh")
    }, Ds._GaussianSplattingPartProxyMeshParser = (ss, ds) => {
      throw (0, os.h)("GaussianSplattingPartProxyMesh")
    }, Ds._GaussianSplattingCompoundMeshParser = (ss, ds) => {
      throw (0, os.h)("GaussianSplattingCompoundMesh")
    };
    let sj = !1;

    function jj() {
      sj || (sj = !0, (0, ls.e)("BABYLON.Mesh", Ds))
    }(fs = Ds.prototype).T_ ?? (fs.T_ = (0, os.g)("Mesh", "T_")), (Bs = Ds.prototype).simplify ?? (Bs.simplify = (0, os.g)("Mesh", "simplify")), (Gs = Ds.prototype).thinInstanceAdd ?? (Gs.thinInstanceAdd = (0, os.g)("Mesh", "thinInstanceAdd")), (Ys = Ds.prototype).thinInstanceAddSelf ?? (Ys.thinInstanceAddSelf = (0, os.g)("Mesh", "thinInstanceAddSelf")), (Xs = Ds.prototype).thinInstanceRegisterAttribute ?? (Xs.thinInstanceRegisterAttribute = (0, os.g)("Mesh", "thinInstanceRegisterAttribute")), (rs = Ds.prototype).thinInstanceSetMatrixAt ?? (rs.thinInstanceSetMatrixAt = (0, os.g)("Mesh", "thinInstanceSetMatrixAt")), (Es = Ds.prototype).thinInstanceSetAttributeAt ?? (Es.thinInstanceSetAttributeAt = (0, os.g)("Mesh", "thinInstanceSetAttributeAt")), (qs = Ds.prototype).sfs ?? (qs.sfs = (0, os.g)("Mesh", "sfs")), (Ns = Ds.prototype).thinInstanceGetWorldMatrices ?? (Ns.thinInstanceGetWorldMatrices = (0, os.g)("Mesh", "thinInstanceGetWorldMatrices")), (Ks = Ds.prototype).nxs ?? (Ks.nxs = (0, os.g)("Mesh", "nxs")), (ws = Ds.prototype).thinInstancePartialBufferUpdate ?? (ws.thinInstancePartialBufferUpdate = (0, os.g)("Mesh", "thinInstancePartialBufferUpdate")), (Ls = Ds.prototype).thinInstanceRefreshBoundingInfo ?? (Ls.thinInstanceRefreshBoundingInfo = (0, os.g)("Mesh", "thinInstanceRefreshBoundingInfo")), (Vs = Ds.prototype).getEmittedParticleSystems ?? (Vs.getEmittedParticleSystems = (0, os.g)("Mesh", "getEmittedParticleSystems")), (Fs = Ds.prototype).getHierarchyEmittedParticleSystems ?? (Fs.getHierarchyEmittedParticleSystems = (0, os.g)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(Ds.prototype, "edgesShareWithInstances") || Object.defineProperty(Ds.prototype, "edgesShareWithInstances", (0, os.f)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(Ds.prototype, "zJs") || Object.defineProperty(Ds.prototype, "zJs", (0, os.f)("Mesh", "zJs")), Object.getOwnPropertyDescriptor(Ds.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(Ds.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, os.f)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(Ds.prototype, "Axs") || Object.defineProperty(Ds.prototype, "Axs", (0, os.f)("Mesh", "Axs"))
  },
  44152: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ls
    });
    var fs = xs(43720),
      Bs = xs(40273),
      Gs = xs(43867),
      Ys = xs(43610),
      Xs = xs(40390),
      rs = xs(42004),
      Es = xs(43723),
      qs = xs(44143),
      Ns = xs(43775),
      Ks = xs(44023);
    class ws {}
    let Ls = (() => {
      var ss;
      let ds, xs, Ls, Vs, Fs = [];
      return ss = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, qs.f)(this._applyToCoroutine.bind(this)), this.uniqueId = ss._UniqueIdGenerator, ss._UniqueIdGenerator++
        }
        set(ss, ds) {
          switch (ss.length || rs.d.Warn(`Setting vertex data kind '${ds}' with an empty array`), ds) {
            case Gs.l.PositionKind:
              this.positions = ss;
              break;
            case Gs.l.NormalKind:
              this.normals = ss;
              break;
            case Gs.l.TangentKind:
              this.tangents = ss;
              break;
            case Gs.l.UVKind:
              this.uvs = ss;
              break;
            case Gs.l.UV2Kind:
              this.uvs2 = ss;
              break;
            case Gs.l.UV3Kind:
              this.uvs3 = ss;
              break;
            case Gs.l.UV4Kind:
              this.uvs4 = ss;
              break;
            case Gs.l.UV5Kind:
              this.uvs5 = ss;
              break;
            case Gs.l.UV6Kind:
              this.uvs6 = ss;
              break;
            case Gs.l.ColorKind:
              this.colors = ss;
              break;
            case Gs.l.MatricesIndicesKind:
              this.matricesIndices = ss;
              break;
            case Gs.l.MatricesWeightsKind:
              this.matricesWeights = ss;
              break;
            case Gs.l.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = ss;
              break;
            case Gs.l.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = ss
          }
        }
        applyToMesh(ss, ds) {
          return this._applyTo(ss, ds, !1), this
        }
        applyToGeometry(ss, ds) {
          return this._applyTo(ss, ds, !1), this
        }
        updateMesh(ss) {
          return this._update(ss), this
        }
        updateGeometry(ss) {
          return this._update(ss), this
        }* _applyToCoroutine(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            xs = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (ss.setVerticesData(Gs.l.PositionKind, this.positions, ds), xs && (yield)), this.normals && (ss.setVerticesData(Gs.l.NormalKind, this.normals, ds), xs && (yield)), this.tangents && (ss.setVerticesData(Gs.l.TangentKind, this.tangents, ds), xs && (yield)), this.uvs && (ss.setVerticesData(Gs.l.UVKind, this.uvs, ds), xs && (yield)), this.uvs2 && (ss.setVerticesData(Gs.l.UV2Kind, this.uvs2, ds), xs && (yield)), this.uvs3 && (ss.setVerticesData(Gs.l.UV3Kind, this.uvs3, ds), xs && (yield)), this.uvs4 && (ss.setVerticesData(Gs.l.UV4Kind, this.uvs4, ds), xs && (yield)), this.uvs5 && (ss.setVerticesData(Gs.l.UV5Kind, this.uvs5, ds), xs && (yield)), this.uvs6 && (ss.setVerticesData(Gs.l.UV6Kind, this.uvs6, ds), xs && (yield)), this.colors) {
            const fs = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            ss.setVerticesData(Gs.l.ColorKind, this.colors, ds, fs), this.hasVertexAlpha && void 0 !== ss.hasVertexAlpha && (ss.hasVertexAlpha = !0), xs && (yield)
          }
          if (this.matricesIndices && (ss.setVerticesData(Gs.l.MatricesIndicesKind, this.matricesIndices, ds), xs && (yield)), this.matricesWeights && (ss.setVerticesData(Gs.l.MatricesWeightsKind, this.matricesWeights, ds), xs && (yield)), this.matricesIndicesExtra && (ss.setVerticesData(Gs.l.MatricesIndicesExtraKind, this.matricesIndicesExtra, ds), xs && (yield)), this.matricesWeightsExtra && (ss.setVerticesData(Gs.l.MatricesWeightsExtraKind, this.matricesWeightsExtra, ds), xs && (yield)), this.indices ? (ss.setIndices(this.indices, null, ds), xs && (yield)) : ss.setIndices([], null), ss.KU && this.materialInfos && this.materialInfos.length > 1) {
            const ds = ss;
            ds.KU = [];
            for (const ss of this.materialInfos) new Ks.c(ss.materialIndex, ss.verticesStart, ss.verticesCount, ss.indexStart, ss.indexCount, ds)
          }
          return this
        }
        _update(ss, ds, xs) {
          return this.positions && ss.updateVerticesData(Gs.l.PositionKind, this.positions, ds, xs), this.normals && ss.updateVerticesData(Gs.l.NormalKind, this.normals, ds, xs), this.tangents && ss.updateVerticesData(Gs.l.TangentKind, this.tangents, ds, xs), this.uvs && ss.updateVerticesData(Gs.l.UVKind, this.uvs, ds, xs), this.uvs2 && ss.updateVerticesData(Gs.l.UV2Kind, this.uvs2, ds, xs), this.uvs3 && ss.updateVerticesData(Gs.l.UV3Kind, this.uvs3, ds, xs), this.uvs4 && ss.updateVerticesData(Gs.l.UV4Kind, this.uvs4, ds, xs), this.uvs5 && ss.updateVerticesData(Gs.l.UV5Kind, this.uvs5, ds, xs), this.uvs6 && ss.updateVerticesData(Gs.l.UV6Kind, this.uvs6, ds, xs), this.colors && ss.updateVerticesData(Gs.l.ColorKind, this.colors, ds, xs), this.matricesIndices && ss.updateVerticesData(Gs.l.MatricesIndicesKind, this.matricesIndices, ds, xs), this.matricesWeights && ss.updateVerticesData(Gs.l.MatricesWeightsKind, this.matricesWeights, ds, xs), this.matricesIndicesExtra && ss.updateVerticesData(Gs.l.MatricesIndicesExtraKind, this.matricesIndicesExtra, ds, xs), this.matricesWeightsExtra && ss.updateVerticesData(Gs.l.MatricesWeightsExtraKind, this.matricesWeightsExtra, ds, xs), this.indices && ss.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Gs = Bs.k.kK[0],
            Ys = Bs.k.kK[1];
          for (let Xs = xs; Xs < xs + fs; Xs += 3) Bs.o.FromArrayToRef(ss, Xs, Gs), Bs.o.TransformCoordinatesToRef(Gs, ds, Ys), ss[Xs] = Ys.x, ss[Xs + 1] = Ys.y, ss[Xs + 2] = Ys.z
        }
        static _TransformVector3Normals(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Gs = Bs.k.kK[0],
            Ys = Bs.k.kK[1];
          for (let Xs = xs; Xs < xs + fs; Xs += 3) Bs.o.FromArrayToRef(ss, Xs, Gs), Bs.o.TransformNormalToRef(Gs, ds, Ys), ss[Xs] = Ys.x, ss[Xs + 1] = Ys.y, ss[Xs + 2] = Ys.z
        }
        static _TransformVector4Normals(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Gs = Bs.k.Vector4[0],
            Ys = Bs.k.Vector4[1];
          for (let Xs = xs; Xs < xs + fs; Xs += 4) Bs.p.FromArrayToRef(ss, Xs, Gs), Bs.p.TransformNormalToRef(Gs, ds, Ys), ss[Xs] = Ys.x, ss[Xs + 1] = Ys.y, ss[Xs + 2] = Ys.z, ss[Xs + 3] = Ys.w
        }
        static _FlipFaces(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length;
          for (let fs = ds; fs < ds + xs; fs += 3) {
            const ds = ss[fs + 1];
            ss[fs + 1] = ss[fs + 2], ss[fs + 2] = ds
          }
        }
        transform(ds) {
          const xs = ds.determinant() < 0;
          return this.positions && ss._TransformVector3Coordinates(this.positions, ds), this.normals && ss._TransformVector3Normals(this.normals, ds), this.tangents && ss._TransformVector4Normals(this.tangents, ds), xs && this.indices && ss._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const ds = [];
          for (const xs of this.materialInfos) {
            const fs = new ss;
            if (this.positions && (fs.positions = this.positions.slice(3 * xs.verticesStart, 3 * (xs.verticesCount + xs.verticesStart))), this.normals && (fs.normals = this.normals.slice(3 * xs.verticesStart, 3 * (xs.verticesCount + xs.verticesStart))), this.tangents && (fs.tangents = this.tangents.slice(4 * xs.verticesStart, 4 * (xs.verticesCount + xs.verticesStart))), this.colors && (fs.colors = this.colors.slice(4 * xs.verticesStart, 4 * (xs.verticesCount + xs.verticesStart))), this.uvs && (fs.uvs = this.uvs.slice(2 * xs.verticesStart, 2 * (xs.verticesCount + xs.verticesStart))), this.uvs2 && (fs.uvs2 = this.uvs2.slice(2 * xs.verticesStart, 2 * (xs.verticesCount + xs.verticesStart))), this.uvs3 && (fs.uvs3 = this.uvs3.slice(2 * xs.verticesStart, 2 * (xs.verticesCount + xs.verticesStart))), this.uvs4 && (fs.uvs4 = this.uvs4.slice(2 * xs.verticesStart, 2 * (xs.verticesCount + xs.verticesStart))), this.uvs5 && (fs.uvs5 = this.uvs5.slice(2 * xs.verticesStart, 2 * (xs.verticesCount + xs.verticesStart))), this.uvs6 && (fs.uvs6 = this.uvs6.slice(2 * xs.verticesStart, 2 * (xs.verticesCount + xs.verticesStart))), this.matricesIndices && (fs.matricesIndices = this.matricesIndices.slice(4 * xs.verticesStart, 4 * (xs.verticesCount + xs.verticesStart))), this.matricesIndicesExtra && (fs.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * xs.verticesStart, 4 * (xs.verticesCount + xs.verticesStart))), this.matricesWeights && (fs.matricesWeights = this.matricesWeights.slice(4 * xs.verticesStart, 4 * (xs.verticesCount + xs.verticesStart))), this.matricesWeightsExtra && (fs.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * xs.verticesStart, 4 * (xs.verticesCount + xs.verticesStart))), this.indices) {
              fs.indices = [];
              for (let ss = xs.indexStart; ss < xs.indexStart + xs.indexCount; ss++) fs.indices.push(this.indices[ss] - xs.verticesStart)
            }
            const Bs = new ws;
            Bs.indexStart = 0, Bs.indexCount = fs.indices ? fs.indices.length : 0, Bs.materialIndex = xs.materialIndex, Bs.verticesStart = 0, Bs.verticesCount = (fs.positions ? fs.positions.length : 0) / 3, fs.materialInfos = [Bs], ds.push(fs)
          }
          return ds
        }
        merge(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const Gs = Array.isArray(ss) ? ss.map((ss => ({
            vertexData: ss
          }))) : [{
            vertexData: ss
          }];
          return (0, qs.l)(this._mergeCoroutine(void 0, Gs, ds, !1, xs, fs, Bs))
        }* _mergeCoroutine(ds, xs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Bs = arguments.length > 3 ? arguments[3] : void 0,
            Ys = arguments.length > 4 ? arguments[4] : void 0,
            Xs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            rs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let Es = xs.map((ss => ss.vertexData)),
            qs = this;
          if (rs)
            for (const ss of Es) ss && (ss._validate(), !this.normals && ss.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && ss.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && ss.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && ss.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && ss.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && ss.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && ss.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && ss.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && ss.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && ss.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && ss.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && ss.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && ss.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const ss of Es)
            if (ss)
              if (rs) this.normals && !ss.normals && (ss.normals = new Float32Array(ss.positions.length)), this.tangents && !ss.tangents && (ss.tangents = new Float32Array(ss.positions.length / 3 * 4)), this.uvs && !ss.uvs && (ss.uvs = new Float32Array(ss.positions.length / 3 * 2)), this.uvs2 && !ss.uvs2 && (ss.uvs2 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs3 && !ss.uvs3 && (ss.uvs3 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs4 && !ss.uvs4 && (ss.uvs4 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs5 && !ss.uvs5 && (ss.uvs5 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs6 && !ss.uvs6 && (ss.uvs6 = new Float32Array(ss.positions.length / 3 * 2)), this.colors && !ss.colors && (ss.colors = new Float32Array(ss.positions.length / 3 * 4), ss.colors.fill(1)), this.matricesIndices && !ss.matricesIndices && (ss.matricesIndices = new Float32Array(ss.positions.length / 3 * 4)), this.matricesWeights && !ss.matricesWeights && (ss.matricesWeights = new Float32Array(ss.positions.length / 3 * 4)), this.matricesIndicesExtra && !ss.matricesIndicesExtra && (ss.matricesIndicesExtra = new Float32Array(ss.positions.length / 3 * 4)), this.matricesWeightsExtra && !ss.matricesWeightsExtra && (ss.matricesWeightsExtra = new Float32Array(ss.positions.length / 3 * 4));
              else if (ss._validate(), !this.normals !== !ss.normals || !this.tangents !== !ss.tangents || !this.uvs !== !ss.uvs || !this.uvs2 !== !ss.uvs2 || !this.uvs3 !== !ss.uvs3 || !this.uvs4 !== !ss.uvs4 || !this.uvs5 !== !ss.uvs5 || !this.uvs6 !== !ss.uvs6 || !this.colors !== !ss.colors || !this.matricesIndices !== !ss.matricesIndices || !this.matricesWeights !== !ss.matricesWeights || !this.matricesIndicesExtra !== !ss.matricesIndicesExtra || !this.matricesWeightsExtra !== !ss.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (Xs) {
            let ss, fs = 0,
              Bs = 0;
            const Gs = [];
            let Ys = null;
            const Xs = [];
            for (const xs of this.splitBasedOnMaterialID()) Xs.push({
              vertexData: xs,
              transform: ds
            });
            for (const ds of xs)
              if (ds.vertexData)
                for (const ss of ds.vertexData.splitBasedOnMaterialID()) Xs.push({
                  vertexData: ss,
                  transform: ds.transform
                });
            Xs.sort(((ss, ds) => {
              const xs = ss.vertexData.materialInfos ? ss.vertexData.materialInfos[0].materialIndex : 0,
                fs = ds.vertexData.materialInfos ? ds.vertexData.materialInfos[0].materialIndex : 0;
              return xs > fs ? 1 : xs === fs ? 0 : -1
            }));
            for (const ds of Xs) {
              const xs = ds.vertexData;
              if (ss = xs.materialInfos ? xs.materialInfos[0].materialIndex : 0, Ys && Ys.materialIndex === ss) Ys.indexCount += xs.indices.length, Ys.verticesCount += xs.positions.length / 3;
              else {
                const ds = new ws;
                ds.materialIndex = ss, ds.indexStart = fs, ds.indexCount = xs.indices.length, ds.verticesStart = Bs, ds.verticesCount = xs.positions.length / 3, Gs.push(ds), Ys = ds
              }
              fs += xs.indices.length, Bs += xs.positions.length / 3
            }
            const rs = Xs.splice(0, 1)[0];
            qs = rs.vertexData, ds = rs.transform, Es = Xs.map((ss => ss.vertexData)), xs = Xs, this.materialInfos = Gs
          }
          const Ns = Es.reduce(((ss, ds) => ss + (ds.indices?.length ?? 0)), qs.indices?.length ?? 0);
          let Ks = Ys || Es.some((ss => ss.indices === qs.indices)) ? qs.indices?.slice() : qs.indices;
          if (Ns > 0) {
            let Gs = Ks?.length ?? 0;
            if (Ks || (Ks = new Array(Ns)), Ks.length !== Ns) {
              if (Array.isArray(Ks)) Ks.length = Ns;
              else {
                const ss = fs || Ks instanceof Uint32Array ? new Uint32Array(Ns) : new Uint16Array(Ns);
                ss.set(Ks), Ks = ss
              }
              ds && ds.determinant() < 0 && ss._FlipFaces(Ks, 0, Gs)
            }
            let Ys = qs.positions ? qs.positions.length / 3 : 0;
            for (const {
                vertexData: ds,
                transform: fs
              }
              of xs)
              if (ds.indices) {
                for (let ss = 0; ss < ds.indices.length; ss++) Ks[Gs + ss] = ds.indices[ss] + Ys;
                fs && fs.determinant() < 0 && ss._FlipFaces(Ks, Gs, ds.indices.length), Ys += ds.positions.length / 3, Gs += ds.indices.length, Bs && (yield)
              }
          }
          return this.indices = Ks, this.positions = ss._MergeElement(Gs.l.PositionKind, qs.positions, ds, xs.map((ss => [ss.vertexData.positions, ss.transform]))), Bs && (yield), qs.normals && (this.normals = ss._MergeElement(Gs.l.NormalKind, qs.normals, ds, xs.map((ss => [ss.vertexData.normals, ss.transform]))), Bs && (yield)), qs.tangents && (this.tangents = ss._MergeElement(Gs.l.TangentKind, qs.tangents, ds, xs.map((ss => [ss.vertexData.tangents, ss.transform]))), Bs && (yield)), qs.uvs && (this.uvs = ss._MergeElement(Gs.l.UVKind, qs.uvs, ds, xs.map((ss => [ss.vertexData.uvs, ss.transform]))), Bs && (yield)), qs.uvs2 && (this.uvs2 = ss._MergeElement(Gs.l.UV2Kind, qs.uvs2, ds, xs.map((ss => [ss.vertexData.uvs2, ss.transform]))), Bs && (yield)), qs.uvs3 && (this.uvs3 = ss._MergeElement(Gs.l.UV3Kind, qs.uvs3, ds, xs.map((ss => [ss.vertexData.uvs3, ss.transform]))), Bs && (yield)), qs.uvs4 && (this.uvs4 = ss._MergeElement(Gs.l.UV4Kind, qs.uvs4, ds, xs.map((ss => [ss.vertexData.uvs4, ss.transform]))), Bs && (yield)), qs.uvs5 && (this.uvs5 = ss._MergeElement(Gs.l.UV5Kind, qs.uvs5, ds, xs.map((ss => [ss.vertexData.uvs5, ss.transform]))), Bs && (yield)), qs.uvs6 && (this.uvs6 = ss._MergeElement(Gs.l.UV6Kind, qs.uvs6, ds, xs.map((ss => [ss.vertexData.uvs6, ss.transform]))), Bs && (yield)), qs.colors && (this.colors = ss._MergeElement(Gs.l.ColorKind, qs.colors, ds, xs.map((ss => [ss.vertexData.colors, ss.transform]))), (void 0 !== qs.hasVertexAlpha || xs.some((ss => void 0 !== ss.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = qs.hasVertexAlpha || xs.some((ss => ss.vertexData.hasVertexAlpha))), Bs && (yield)), qs.matricesIndices && (this.matricesIndices = ss._MergeElement(Gs.l.MatricesIndicesKind, qs.matricesIndices, ds, xs.map((ss => [ss.vertexData.matricesIndices, ss.transform]))), Bs && (yield)), qs.matricesWeights && (this.matricesWeights = ss._MergeElement(Gs.l.MatricesWeightsKind, qs.matricesWeights, ds, xs.map((ss => [ss.vertexData.matricesWeights, ss.transform]))), Bs && (yield)), qs.matricesIndicesExtra && (this.matricesIndicesExtra = ss._MergeElement(Gs.l.MatricesIndicesExtraKind, qs.matricesIndicesExtra, ds, xs.map((ss => [ss.vertexData.matricesIndicesExtra, ss.transform]))), Bs && (yield)), qs.matricesWeightsExtra && (this.matricesWeightsExtra = ss._MergeElement(Gs.l.MatricesWeightsExtraKind, qs.matricesWeightsExtra, ds, xs.map((ss => [ss.vertexData.matricesWeightsExtra, ss.transform])))), this
        }
        static _MergeElement(ds, xs, fs, Bs) {
          const Ys = Bs.filter((ss => null !== ss[0] && void 0 !== ss[0]));
          if (!xs && 0 == Ys.length) return xs;
          if (!xs) return this._MergeElement(ds, Ys[0][0], Ys[0][1], Ys.slice(1));
          const Xs = Ys.reduce(((ss, ds) => ss + ds[0].length), xs.length),
            rs = ds === Gs.l.PositionKind ? ss._TransformVector3Coordinates : ds === Gs.l.NormalKind ? ss._TransformVector3Normals : ds === Gs.l.TangentKind ? ss._TransformVector4Normals : () => {};
          if (xs instanceof Float32Array) {
            const ss = new Float32Array(Xs);
            ss.set(xs), fs && rs(ss, fs, 0, xs.length);
            let ds = xs.length;
            for (const [xs, fs] of Ys) ss.set(xs, ds), fs && rs(ss, fs, ds, xs.length), ds += xs.length;
            return ss
          } {
            const ss = new Array(Xs);
            for (let fs = 0; fs < xs.length; fs++) ss[fs] = xs[fs];
            fs && rs(ss, fs, 0, xs.length);
            let ds = xs.length;
            for (const [xs, fs] of Ys) {
              for (let fs = 0; fs < xs.length; fs++) ss[ds + fs] = xs[fs];
              fs && rs(ss, fs, ds, xs.length), ds += xs.length
            }
            return ss
          }
        }
        _validate() {
          if (!this.positions) throw new Ns.i("Positions are required", Ns.e.MeshInvalidPositionsError);
          const ss = (ss, ds) => {
              const xs = (0, Gs.h)(ss);
              if (ds.length % xs !== 0) throw new Error("The " + ss + "s array count must be a multiple of " + xs);
              return ds.length / xs
            },
            ds = ss(Gs.l.PositionKind, this.positions),
            xs = (xs, fs) => {
              const Bs = ss(xs, fs);
              if (Bs !== ds) throw new Error("The " + xs + "s element count (" + Bs + ") does not match the positions count (" + ds + ")")
            };
          this.normals && xs(Gs.l.NormalKind, this.normals), this.tangents && xs(Gs.l.TangentKind, this.tangents), this.uvs && xs(Gs.l.UVKind, this.uvs), this.uvs2 && xs(Gs.l.UV2Kind, this.uvs2), this.uvs3 && xs(Gs.l.UV3Kind, this.uvs3), this.uvs4 && xs(Gs.l.UV4Kind, this.uvs4), this.uvs5 && xs(Gs.l.UV5Kind, this.uvs5), this.uvs6 && xs(Gs.l.UV6Kind, this.uvs6), this.colors && xs(Gs.l.ColorKind, this.colors), this.matricesIndices && xs(Gs.l.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && xs(Gs.l.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && xs(Gs.l.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && xs(Gs.l.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const ds = this.serialize();
          return ss.Parse(ds)
        }
        serialize() {
          const ss = {};
          if (this.positions && (ss.positions = Array.from(this.positions)), this.normals && (ss.normals = Array.from(this.normals)), this.tangents && (ss.tangents = Array.from(this.tangents)), this.uvs && (ss.uvs = Array.from(this.uvs)), this.uvs2 && (ss.uvs2 = Array.from(this.uvs2)), this.uvs3 && (ss.uvs3 = Array.from(this.uvs3)), this.uvs4 && (ss.uvs4 = Array.from(this.uvs4)), this.uvs5 && (ss.uvs5 = Array.from(this.uvs5)), this.uvs6 && (ss.uvs6 = Array.from(this.uvs6)), this.colors && (ss.colors = Array.from(this.colors), ss.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (ss.matricesIndices = Array.from(this.matricesIndices), ss.matricesIndicesExpanded = !0), this.matricesWeights && (ss.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (ss.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), ss.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (ss.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), ss.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            ss.materialInfos = [];
            for (const ds of this.materialInfos) {
              const xs = {
                indexStart: ds.indexStart,
                indexCount: ds.indexCount,
                materialIndex: ds.materialIndex,
                verticesStart: ds.verticesStart,
                verticesCount: ds.verticesCount
              };
              ss.materialInfos.push(xs)
            }
          }
          return ss
        }
        static ExtractFromMesh(ds, xs, fs) {
          return ss._ExtractFrom(ds, xs, fs)
        }
        static ExtractFromGeometry(ds, xs, fs) {
          return ss._ExtractFrom(ds, xs, fs)
        }
        static _ExtractFrom(ds, xs, fs) {
          const Bs = new ss;
          if (ds.isVerticesDataPresent(Gs.l.PositionKind) && (Bs.positions = ds.getVerticesData(Gs.l.PositionKind, xs, fs)), ds.isVerticesDataPresent(Gs.l.NormalKind) && (Bs.normals = ds.getVerticesData(Gs.l.NormalKind, xs, fs)), ds.isVerticesDataPresent(Gs.l.TangentKind) && (Bs.tangents = ds.getVerticesData(Gs.l.TangentKind, xs, fs)), ds.isVerticesDataPresent(Gs.l.UVKind) && (Bs.uvs = ds.getVerticesData(Gs.l.UVKind, xs, fs)), ds.isVerticesDataPresent(Gs.l.UV2Kind) && (Bs.uvs2 = ds.getVerticesData(Gs.l.UV2Kind, xs, fs)), ds.isVerticesDataPresent(Gs.l.UV3Kind) && (Bs.uvs3 = ds.getVerticesData(Gs.l.UV3Kind, xs, fs)), ds.isVerticesDataPresent(Gs.l.UV4Kind) && (Bs.uvs4 = ds.getVerticesData(Gs.l.UV4Kind, xs, fs)), ds.isVerticesDataPresent(Gs.l.UV5Kind) && (Bs.uvs5 = ds.getVerticesData(Gs.l.UV5Kind, xs, fs)), ds.isVerticesDataPresent(Gs.l.UV6Kind) && (Bs.uvs6 = ds.getVerticesData(Gs.l.UV6Kind, xs, fs)), ds.isVerticesDataPresent(Gs.l.ColorKind)) {
            const ss = ds.geometry || ds,
              Ys = ss.getVertexBuffer(Gs.l.ColorKind),
              Xs = ss.getVerticesData(Gs.l.ColorKind, xs, fs);
            if (3 === Ys.getSize()) {
              const ss = new Float32Array(4 * Xs.length / 3);
              for (let ds = 0, xs = 0; ds < Xs.length; ds += 3, xs += 4) ss[xs] = Xs[ds], ss[xs + 1] = Xs[ds + 1], ss[xs + 2] = Xs[ds + 2], ss[xs + 3] = 1;
              Bs.colors = ss
            } else {
              if (4 !== Ys.getSize()) throw new Error(`Unexpected number of color components: ${Ys.getSize()}`);
              Bs.colors = Xs
            }
          }
          return ds.isVerticesDataPresent(Gs.l.MatricesIndicesKind) && (Bs.matricesIndices = ds.getVerticesData(Gs.l.MatricesIndicesKind, xs, fs)), ds.isVerticesDataPresent(Gs.l.MatricesWeightsKind) && (Bs.matricesWeights = ds.getVerticesData(Gs.l.MatricesWeightsKind, xs, fs)), ds.isVerticesDataPresent(Gs.l.MatricesIndicesExtraKind) && (Bs.matricesIndicesExtra = ds.getVerticesData(Gs.l.MatricesIndicesExtraKind, xs, fs)), ds.isVerticesDataPresent(Gs.l.MatricesWeightsExtraKind) && (Bs.matricesWeightsExtra = ds.getVerticesData(Gs.l.MatricesWeightsExtraKind, xs, fs)), Bs.indices = ds.HGs(xs, fs), Bs
        }
        static CreateRibbon(ss) {
          throw (0, Ys.h)("ribbonBuilder")
        }
        static CreateBox(ss) {
          throw (0, Ys.h)("boxBuilder")
        }
        static CreateTiledBox(ss) {
          throw (0, Ys.h)("tiledBoxBuilder")
        }
        static CreateTiledPlane(ss) {
          throw (0, Ys.h)("tiledPlaneBuilder")
        }
        static CreateSphere(ss) {
          throw (0, Ys.h)("sphereBuilder")
        }
        static CreateCylinder(ss) {
          throw (0, Ys.h)("cylinderBuilder")
        }
        static CreateTorus(ss) {
          throw (0, Ys.h)("torusBuilder")
        }
        static CreateLineSystem(ss) {
          throw (0, Ys.h)("linesBuilder")
        }
        static CreateDashedLines(ss) {
          throw (0, Ys.h)("linesBuilder")
        }
        static CreateGround(ss) {
          throw (0, Ys.h)("groundBuilder")
        }
        static CreateTiledGround(ss) {
          throw (0, Ys.h)("groundBuilder")
        }
        static CreateGroundFromHeightMap(ss) {
          throw (0, Ys.h)("groundBuilder")
        }
        static CreatePlane(ss) {
          throw (0, Ys.h)("planeBuilder")
        }
        static CreateDisc(ss) {
          throw (0, Ys.h)("discBuilder")
        }
        static CreatePolygon(ss, ds, xs, fs, Bs, Gs, Xs) {
          throw (0, Ys.h)("polygonBuilder")
        }
        static CreateIcoSphere(ss) {
          throw (0, Ys.h)("icoSphereBuilder")
        }
        static CreatePolyhedron(ss) {
          throw (0, Ys.h)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || Bs.o.Up();
          throw (0, Ys.h)("capsuleBuilder")
        }
        static CreateTorusKnot(ss) {
          throw (0, Ys.h)("torusKnotBuilder")
        }
        static ComputeNormals(ss, ds, xs, fs) {
          let Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, bs = !1,
            Ws = !1,
            cs = !1,
            Hs = !1,
            vs = 1,
            Us = 0,
            Ts = null;
          fs && (bs = !!fs.facetNormals, Ws = !!fs.facetPositions, cs = !!fs.facetPartitioning, vs = !0 === fs.useRightHandedSystem ? -1 : 1, Us = fs.ratio || 0, Hs = !!fs.depthSort, Ts = fs.distanceTo, Hs && void 0 === Ts && (Ts = Bs.o.Zero()));
          let ys = 0,
            Zs = 0,
            Cs = 0,
            As = 0;
          for (cs && fs && fs.bbSize && (ys = fs.subDiv.X * Us / fs.bbSize.x, Zs = fs.subDiv.Y * Us / fs.bbSize.y, Cs = fs.subDiv.Z * Us / fs.bbSize.z, As = fs.subDiv.max * fs.subDiv.max, fs.facetPartitioning.length = 0), Gs = 0; Gs < ss.length; Gs++) xs[Gs] = 0;
          const zs = ds.length / 3 | 0;
          for (Gs = 0; Gs < zs; Gs++) {
            if (Fs = 3 * ds[3 * Gs], is = Fs + 1, Os = Fs + 2, ps = 3 * ds[3 * Gs + 1], us = ps + 1, gs = ps + 2, es = 3 * ds[3 * Gs + 2], Rs = es + 1, Ss = es + 2, Ys = ss[Fs] - ss[ps], Xs = ss[is] - ss[us], rs = ss[Os] - ss[gs], Es = ss[es] - ss[ps], qs = ss[Rs] - ss[us], Ns = ss[Ss] - ss[gs], Ks = vs * (Xs * Ns - rs * qs), ws = vs * (rs * Es - Ys * Ns), Ls = vs * (Ys * qs - Xs * Es), Vs = Math.sqrt(Ks * Ks + ws * ws + Ls * Ls), Vs = 0 === Vs ? 1 : Vs, Ks /= Vs, ws /= Vs, Ls /= Vs, bs && fs && (fs.facetNormals[Gs].x = Ks, fs.facetNormals[Gs].y = ws, fs.facetNormals[Gs].z = Ls), Ws && fs && (fs.facetPositions[Gs].x = (ss[Fs] + ss[ps] + ss[es]) / 3, fs.facetPositions[Gs].y = (ss[is] + ss[us] + ss[Rs]) / 3, fs.facetPositions[Gs].z = (ss[Os] + ss[gs] + ss[Ss]) / 3), cs && fs) {
              const ds = Math.floor((fs.facetPositions[Gs].x - fs.bInfo.minimum.x * Us) * ys),
                xs = Math.floor((fs.facetPositions[Gs].y - fs.bInfo.minimum.y * Us) * Zs),
                Bs = Math.floor((fs.facetPositions[Gs].z - fs.bInfo.minimum.z * Us) * Cs),
                Ys = Math.floor((ss[Fs] - fs.bInfo.minimum.x * Us) * ys),
                Xs = Math.floor((ss[is] - fs.bInfo.minimum.y * Us) * Zs),
                rs = Math.floor((ss[Os] - fs.bInfo.minimum.z * Us) * Cs),
                Es = Math.floor((ss[ps] - fs.bInfo.minimum.x * Us) * ys),
                qs = Math.floor((ss[us] - fs.bInfo.minimum.y * Us) * Zs),
                Ns = Math.floor((ss[gs] - fs.bInfo.minimum.z * Us) * Cs),
                Ks = Math.floor((ss[es] - fs.bInfo.minimum.x * Us) * ys),
                ws = Math.floor((ss[Rs] - fs.bInfo.minimum.y * Us) * Zs),
                Ls = Math.floor((ss[Ss] - fs.bInfo.minimum.z * Us) * Cs),
                Vs = Ys + fs.subDiv.max * Xs + As * rs,
                bs = Es + fs.subDiv.max * qs + As * Ns,
                Ws = Ks + fs.subDiv.max * ws + As * Ls,
                cs = ds + fs.subDiv.max * xs + As * Bs;
              fs.facetPartitioning[cs] = fs.facetPartitioning[cs] ? fs.facetPartitioning[cs] : [], fs.facetPartitioning[Vs] = fs.facetPartitioning[Vs] ? fs.facetPartitioning[Vs] : [], fs.facetPartitioning[bs] = fs.facetPartitioning[bs] ? fs.facetPartitioning[bs] : [], fs.facetPartitioning[Ws] = fs.facetPartitioning[Ws] ? fs.facetPartitioning[Ws] : [], fs.facetPartitioning[Vs].push(Gs), bs != Vs && fs.facetPartitioning[bs].push(Gs), Ws != bs && Ws != Vs && fs.facetPartitioning[Ws].push(Gs), cs != Vs && cs != bs && cs != Ws && fs.facetPartitioning[cs].push(Gs)
            }
            if (Hs && fs && fs.facetPositions) {
              const ss = fs.depthSortedFacets[Gs];
              ss.ind = 3 * Gs, ss.sqDistance = Bs.o.DistanceSquared(fs.facetPositions[Gs], Ts)
            }
            xs[Fs] += Ks, xs[is] += ws, xs[Os] += Ls, xs[ps] += Ks, xs[us] += ws, xs[gs] += Ls, xs[es] += Ks, xs[Rs] += ws, xs[Ss] += Ls
          }
          for (Gs = 0; Gs < xs.length / 3; Gs++) Ks = xs[3 * Gs], ws = xs[3 * Gs + 1], Ls = xs[3 * Gs + 2], Vs = Math.sqrt(Ks * Ks + ws * ws + Ls * Ls), Vs = 0 === Vs ? 1 : Vs, Ks /= Vs, ws /= Vs, Ls /= Vs, xs[3 * Gs] = Ks, xs[3 * Gs + 1] = ws, xs[3 * Gs + 2] = Ls
        }
        static _ComputeSides(ds, xs, fs, Gs, Ys, Xs, rs) {
          const Es = fs.length,
            qs = Gs.length;
          let Ns, Ks;
          switch (ds = ds || ss.DEFAULTSIDE) {
            case ss.FRONTSIDE:
              break;
            case ss.BACKSIDE:
              for (Ns = 0; Ns < Es; Ns += 3) {
                const ss = fs[Ns];
                fs[Ns] = fs[Ns + 2], fs[Ns + 2] = ss
              }
              for (Ks = 0; Ks < qs; Ks++) Gs[Ks] = -Gs[Ks];
              break;
            case ss.DOUBLESIDE: {
              const ss = xs.length,
                ds = ss / 3;
              for (let fs = 0; fs < ss; fs++) xs[ss + fs] = xs[fs];
              for (Ns = 0; Ns < Es; Ns += 3) fs[Ns + Es] = fs[Ns + 2] + ds, fs[Ns + 1 + Es] = fs[Ns + 1] + ds, fs[Ns + 2 + Es] = fs[Ns] + ds;
              for (Ks = 0; Ks < qs; Ks++) Gs[qs + Ks] = -Gs[Ks];
              const ws = Ys.length;
              let Ls;
              for (Ls = 0; Ls < ws; Ls++) Ys[Ls + ws] = Ys[Ls];
              for (Xs = Xs || new Bs.p(0, 0, 1, 1), rs = rs || new Bs.p(0, 0, 1, 1), Ls = 0, Ns = 0; Ns < ws / 2; Ns++) Ys[Ls] = Xs.x + (Xs.z - Xs.x) * Ys[Ls], Ys[Ls + 1] = Xs.y + (Xs.w - Xs.y) * Ys[Ls + 1], Ys[Ls + ws] = rs.x + (rs.z - rs.x) * Ys[Ls + ws], Ys[Ls + ws + 1] = rs.y + (rs.w - rs.y) * Ys[Ls + ws + 1], Ls += 2;
              break
            }
          }
        }
        static Parse(ds) {
          const xs = new ss,
            fs = ds.positions;
          fs && xs.set(fs, Gs.l.PositionKind);
          const Bs = ds.normals;
          Bs && xs.set(Bs, Gs.l.NormalKind);
          const Ys = ds.tangents;
          Ys && xs.set(Ys, Gs.l.TangentKind);
          const rs = ds.uvs;
          rs && xs.set(rs, Gs.l.UVKind);
          const Es = ds.uvs2;
          Es && xs.set(Es, Gs.l.UV2Kind);
          const qs = ds.uvs3;
          qs && xs.set(qs, Gs.l.UV3Kind);
          const Ns = ds.uvs4;
          Ns && xs.set(Ns, Gs.l.UV4Kind);
          const Ks = ds.uvs5;
          Ks && xs.set(Ks, Gs.l.UV5Kind);
          const Ls = ds.uvs6;
          Ls && xs.set(Ls, Gs.l.UV6Kind);
          const Vs = ds.colors;
          Vs && (xs.set(Xs.d.CheckColors4(Vs, fs.length / 3), Gs.l.ColorKind), void 0 !== ds.hasVertexAlpha && (xs.hasVertexAlpha = ds.hasVertexAlpha));
          const Fs = ds.matricesIndices;
          Fs && xs.set(Fs, Gs.l.MatricesIndicesKind);
          const is = ds.matricesWeights;
          is && xs.set(is, Gs.l.MatricesWeightsKind);
          const Os = ds.indices;
          Os && (xs.indices = Os);
          const ps = ds.materialInfos;
          if (ps) {
            xs.materialInfos = [];
            for (const ss of ps) {
              const ds = new ws;
              ds.indexCount = ss.indexCount, ds.indexStart = ss.indexStart, ds.verticesCount = ss.verticesCount, ds.verticesStart = ss.verticesStart, ds.materialIndex = ss.materialIndex, xs.materialInfos.push(ds)
            }
          }
          return xs
        }
        static ImportVertexData(ds, xs) {
          const fs = ss.Parse(ds);
          xs.setAllVerticesData(fs, ds.updatable)
        }
      }, (() => {
        const Bs = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ds = [Es.h.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], xs = [Es.h.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Ls = [Es.h.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Vs = [Es.h.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, fs.h)(ss, null, ds, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector3Coordinates" in ss,
            get: ss => ss._TransformVector3Coordinates
          },
          metadata: Bs
        }, null, Fs), (0, fs.h)(ss, null, xs, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector3Normals" in ss,
            get: ss => ss._TransformVector3Normals
          },
          metadata: Bs
        }, null, Fs), (0, fs.h)(ss, null, Ls, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector4Normals" in ss,
            get: ss => ss._TransformVector4Normals
          },
          metadata: Bs
        }, null, Fs), (0, fs.h)(ss, null, Vs, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: ss => "_FlipFaces" in ss,
            get: ss => ss._FlipFaces
          },
          metadata: Bs
        }, null, Fs), Bs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Bs
        })
      })(), ss.FRONTSIDE = ((0, fs.l)(ss, Fs), 0), ss.BACKSIDE = 1, ss.DOUBLESIDE = 2, ss.DEFAULTSIDE = 0, ss._UniqueIdGenerator = 0, ss
    })()
  },
  44231: (ss, ds, xs) => {
    var fs = xs(40273),
      Bs = xs(42004),
      Gs = xs(44038),
      Ys = xs(44140),
      Xs = xs(43867);
    const rs = "bakedVertexAnimationSettingsInstanced";

    function Es(ss) {
      const ds = ss.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return ds instanceof Float32Array || ds instanceof Uint16Array
    }

    function qs(ss, ds, xs, fs) {
      xs.vxs(Number.POSITIVE_INFINITY), fs.vxs(Number.NEGATIVE_INFINITY);
      for (let Bs = 0; Bs < 3 * ds; Bs += 3) {
        const ds = ss[Bs],
          Gs = ss[Bs + 1],
          Ys = ss[Bs + 2];
        ds < xs.x && (xs.x = ds), Gs < xs.y && (xs.y = Gs), Ys < xs.z && (xs.z = Ys), ds > fs.x && (fs.x = ds), Gs > fs.y && (fs.y = Gs), Ys > fs.z && (fs.z = Ys)
      }
    }

    function Ns(ss, ds, xs) {
      xs && (ss.x -= ss.x * xs.x + xs.y, ss.y -= ss.y * xs.x + xs.y, ss.z -= ss.z * xs.x + xs.y, ds.x += ds.x * xs.x + xs.y, ds.y += ds.y * xs.x + xs.y, ds.z += ds.z * xs.x + xs.y)
    }

    function Ks(ss, ds, xs, Bs, Gs) {
      const Ys = fs.k.kK[7],
        Xs = fs.k.kK[8];
      for (let rs = 0; rs < 2; ++rs)
        for (let Es = 0; Es < 2; ++Es)
          for (let qs = 0; qs < 2; ++qs) Ys.set(rs ? ds.x : ss.x, Es ? ds.y : ss.y, qs ? ds.z : ss.z), fs.o.TransformCoordinatesToRef(Ys, xs, Xs), Bs.minimizeInPlace(Xs), Gs.maximizeInPlace(Xs)
    }

    function ws(ss, ds, xs, Bs, Gs) {
      const Ys = fs.k.kK[7];
      for (let Xs = 0; Xs < 3 * ds; Xs += 3) fs.o.TransformCoordinatesFromFloatsToRef(ss[Xs], ss[Xs + 1], ss[Xs + 2], xs, Ys), Bs.minimizeInPlace(Ys), Gs.maximizeInPlace(Ys)
    }
    let Ls = !1;
    Ls || (Ls = !0, Ys.b.prototype.thinInstanceAdd = function(ss) {
      let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.x_().IK().getCaps().instancedArrays) return Bs.d.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(ss) ? ss.length : 1);
      const xs = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(ss))
        for (let fs = 0; fs < ss.length; ++fs) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss[fs], fs === ss.length - 1 && ds);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss, ds);
      return xs
    }, Ys.b.prototype.thinInstanceAddSelf = function() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(fs.d.IdentityReadOnly, ss)
    }, Ys.b.prototype.thinInstanceRegisterAttribute = function(ss, ds) {
      ss === Xs.l.ColorKind && (ss = Xs.l.ColorInstanceKind), this.removeVerticesData(ss), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ss] = ds, this._userThinInstanceBuffersStorage.sizes[ss] = ds * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[ss] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[ss]), this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Xs.l(this.IK(), this._userThinInstanceBuffersStorage.data[ss], ss, !0, !1, ds, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss])
    }, Ys.b.prototype.thinInstanceSetMatrixAt = function(ss, ds) {
      let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || ss >= this._thinInstanceDataStorage.instancesCount) return !1;
      const fs = this._thinInstanceDataStorage.matrixData;
      return ds.copyToArray(fs, 16 * ss), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[ss] = ds), xs && (this.nxs("matrix"), this.nK || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, Ys.b.prototype.thinInstanceSetAttributeAt = function(ss, ds, xs) {
      let fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return ss === Xs.l.ColorKind && (ss = Xs.l.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[ss] || ds >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(ss, 0), this._userThinInstanceBuffersStorage.data[ss].set(xs, ds * this._userThinInstanceBuffersStorage.strides[ss]), fs && this.nxs(ss), !0)
    }, Object.defineProperty(Ys.b.prototype, "Axs", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(ss) {
        const ds = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        ss <= (ds ? ds.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = ss)
      },
      enumerable: !0,
      configurable: !0
    }), Ys.b.prototype._thinInstanceCreateMatrixBuffer = function(ss, ds) {
      let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const fs = new Xs.c(this.IK(), ds, !xs, 16, !1, !0);
      for (let Bs = 0; Bs < 4; Bs++) this.setVerticesBuffer(fs.createVertexBuffer(ss + Bs, 4 * Bs, 4));
      return fs
    }, Ys.b.prototype.sfs = function(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (xs = xs || 16, "matrix" === ss) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = ds ? ds.length : 32 * xs, this._thinInstanceDataStorage.matrixData = ds, this._thinInstanceDataStorage.worldMatrices = null, null !== ds ? (this._thinInstanceDataStorage.instancesCount = ds.length / xs, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", ds, fs), this.nK || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.nK || this.refreshBoundingInfo());
      else if ("previousMatrix" === ss) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = ds, null !== ds && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", ds, fs));
      else if ("splatIndex" === ss && ds) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = ds.length / xs, this._userThinInstanceBuffersStorage.data[ss] = ds, this._userThinInstanceBuffersStorage.strides[ss] = xs, this._userThinInstanceBuffersStorage.sizes[ss] = ds.length;
        const fs = new Xs.c(this.IK(), ds, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = fs;
        for (let ds = 0; ds < 4; ds++) this.setVerticesBuffer(fs.createVertexBuffer(ss + ds, 4 * ds, 4))
      } else ss === Xs.l.ColorKind && (ss = Xs.l.ColorInstanceKind), null === ds ? this._userThinInstanceBuffersStorage?.data[ss] && (this.removeVerticesData(ss), delete this._userThinInstanceBuffersStorage.data[ss], delete this._userThinInstanceBuffersStorage.strides[ss], delete this._userThinInstanceBuffersStorage.sizes[ss], delete this._userThinInstanceBuffersStorage.vertexBuffers[ss]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[ss] = ds, this._userThinInstanceBuffersStorage.strides[ss] = xs, this._userThinInstanceBuffersStorage.sizes[ss] = ds.length, this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Xs.l(this.IK(), ds, ss, !fs, !1, xs, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
    }, Ys.b.prototype.nxs = function(ss) {
      "matrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === ss ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[ss], 0, this._thinInstanceDataStorage.instancesCount) : (ss === Xs.l.ColorKind && (ss = Xs.l.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[ss].isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._userThinInstanceBuffersStorage.vertexBuffers[ss].updateDirectly(this._userThinInstanceBuffersStorage.data[ss], 0)))
    }, Ys.b.prototype.thinInstancePartialBufferUpdate = function(ss, ds, xs) {
      if ("matrix" === ss) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof ds ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * xs * Float32Array.BYTES_PER_ELEMENT, 16 * ds), 16 * xs) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(ds, xs));
      else if (ss === Xs.l.ColorKind && (ss = Xs.l.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss]) {
        const fs = this._userThinInstanceBuffersStorage.vertexBuffers[ss];
        if ("number" === typeof ds) {
          const fs = new Float32Array(this._userThinInstanceBuffersStorage.data[ss].buffer, this._userThinInstanceBuffersStorage.data[ss].byteOffset + xs * this._userThinInstanceBuffersStorage.strides[ss] * Float32Array.BYTES_PER_ELEMENT, ds * this._userThinInstanceBuffersStorage.strides[ss]);
          this._userThinInstanceBuffersStorage.vertexBuffers[ss].updateDirectly(fs, xs * this._userThinInstanceBuffersStorage.strides[ss])
        } else fs.updateDirectly(ds, xs)
      }
    }, Ys.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const ss = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let ds = 0; ds < this._thinInstanceDataStorage.instancesCount; ++ds) this._thinInstanceDataStorage.worldMatrices[ds] = fs.d.FromArray(ss, 16 * ds)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, Ys.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const Ys = this._thinInstanceDataStorage.boundingVectors;
      if (ss || !this.rawBoundingInfo) {
        if (Ys.length = 0, Bs && function(ss, ds, xs) {
            const Bs = ss._userThinInstanceBuffersStorage,
              Ys = Bs?.data[rs],
              Ls = Bs?.strides[rs];
            if (!Ys || !Ls || Ls < 4 || !Es(ss)) return !1;
            const Vs = ss._thinInstanceDataStorage.matrixData;
            if (!Vs) return !1;
            const Fs = {},
              is = fs.k.Vector4[0],
              Os = fs.k.kK[1],
              ps = fs.k.kK[2],
              us = fs.k.kK[3],
              gs = fs.k.kK[4],
              es = fs.k.kK[5],
              Rs = fs.k.kK[6],
              Ss = fs.k.Matrix[2],
              bs = ss.geometry ? ss.geometry.boundingBias : null,
              Ws = ss.getTotalVertices();
            Os.vxs(Number.POSITIVE_INFINITY), ps.vxs(Number.NEGATIVE_INFINITY), us.vxs(Number.POSITIVE_INFINITY), gs.vxs(Number.NEGATIVE_INFINITY);
            for (let Gs = 0; Gs < ss._thinInstanceDataStorage.instancesCount; ++Gs) {
              const ds = Gs * Ls;
              is.set(Ys[ds], Ys[ds + 1], Ys[ds + 2], Ys[ds + 3]);
              const Bs = ss._getData({
                applyMorph: xs,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: is,
                updatePositionsArray: !1,
                cache: Fs
              }, null, Xs.l.PositionKind);
              if (!Bs) return !1;
              qs(Bs, Ws, es, Rs), Ns(es, Rs, bs), Os.minimizeInPlace(es), ps.maximizeInPlace(Rs), fs.d.FromArrayToRef(Vs, 16 * Gs, Ss), bs ? Ks(es, Rs, Ss, us, gs) : ws(Bs, Ws, Ss, us, gs)
            }
            return !(!isFinite(Os.x) || !isFinite(us.x)) && (ss.A_().reConstruct(us, gs), ss.rawBoundingInfo = new Gs.e(Os, ps), function(ss, ds) {
              ss.length = 0;
              for (let xs = 0; xs < ds.boundingBox.vectors.length; ++xs) ss.push(ds.boundingBox.vectors[xs].clone())
            }(ds, ss.rawBoundingInfo), ss._updateBoundingInfo(), !0)
          }(this, Ys, xs)) return;
        Bs && this.bakedVertexAnimationManager?.isEnabled && Es(this) ? this.refreshBoundingInfo({
          applySkeleton: ds,
          applyMorph: xs,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(ds, xs);
        const ss = this.A_();
        this.rawBoundingInfo = new Gs.e(ss.minimum, ss.maximum)
      }
      const Ls = this.A_(),
        Vs = this._thinInstanceDataStorage.matrixData;
      if (0 === Ys.length)
        for (let fs = 0; fs < Ls.boundingBox.vectors.length; ++fs) Ys.push(Ls.boundingBox.vectors[fs].clone());
      fs.k.kK[0].vxs(Number.POSITIVE_INFINITY), fs.k.kK[1].vxs(Number.NEGATIVE_INFINITY);
      for (let Gs = 0; Gs < this._thinInstanceDataStorage.instancesCount; ++Gs) {
        fs.d.FromArrayToRef(Vs, 16 * Gs, fs.k.Matrix[0]);
        for (let ss = 0; ss < Ys.length; ++ss) fs.o.TransformCoordinatesToRef(Ys[ss], fs.k.Matrix[0], fs.k.kK[2]), fs.k.kK[0].minimizeInPlace(fs.k.kK[2]), fs.k.kK[1].maximizeInPlace(fs.k.kK[2])
      }
      Ls.reConstruct(fs.k.kK[0], fs.k.kK[1]), this._updateBoundingInfo()
    }, Ys.b.prototype._thinInstanceRecreateBuffer = function(ss) {
      let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === ss ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, ds)) : "previousMatrix" === ss ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, ds)) : (ss === Xs.l.ColorKind && (ss = Xs.l.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[ss]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Xs.l(this.IK(), this._userThinInstanceBuffersStorage.data[ss], ss, !ds, !1, this._userThinInstanceBuffersStorage.strides[ss], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
    }, Ys.b.prototype._thinInstanceUpdateBufferSize = function(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      ss === Xs.l.ColorKind && (ss = Xs.l.ColorInstanceKind);
      const xs = "matrix" === ss;
      if (!xs && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[ss])) return;
      const fs = xs ? 16 : this._userThinInstanceBuffersStorage.strides[ss],
        Bs = xs ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[ss];
      let Gs = xs ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[ss];
      const Ys = (this._thinInstanceDataStorage.instancesCount + ds) * fs;
      let rs = Bs;
      for (; rs < Ys;) rs *= 2;
      if (!Gs || Bs != rs) {
        if (Gs) {
          const ss = new Float32Array(rs);
          ss.set(Gs, 0), Gs = ss
        } else Gs = new Float32Array(rs);
        xs ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Gs, !1), this._thinInstanceDataStorage.matrixData = Gs, this._thinInstanceDataStorage.matrixBufferSize = rs, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Gs, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[ss]?.dispose(), this._userThinInstanceBuffersStorage.data[ss] = Gs, this._userThinInstanceBuffersStorage.sizes[ss] = rs, this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Xs.l(this.IK(), Gs, ss, !0, !1, fs, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
      }
    }, Ys.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, Ys.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  44183: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Os,
      d: () => Vs
    });
    var fs, Bs, Gs, Ys, Xs = xs(43720),
      rs = xs(43723),
      Es = xs(43740),
      qs = xs(40298),
      Ns = xs(40273),
      Ks = xs(43930),
      ws = xs(40317),
      Ls = xs(43610);
    let Vs = (() => {
      var ss;
      let ds, xs, fs, Bs, Gs, Ys, ws, Ls, Vs, Fs = Ks.e,
        is = [],
        Os = [],
        ps = [],
        us = [],
        gs = [],
        es = [],
        Rs = [],
        Ss = [],
        bs = [],
        Ws = [],
        cs = [],
        Hs = [],
        vs = [],
        Us = [],
        Ts = [],
        ys = [],
        Zs = [],
        Cs = [];
      return ss = class extends Fs {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(ds) {
          this._billboardMode !== ds && (this._billboardMode = ds, this._cache.useBillboardPosition = 0 !== (this._billboardMode & ss.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(ss) {
          this._infiniteDistance !== ss && (this._infiniteDistance = ss)
        }
        constructor(ds) {
          let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(ds, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Ns.o(0, 0, 1), this._up = new Ns.o(0, 1, 0), this._right = new Ns.o(1, 0, 0), this._position = (0, Xs.l)(this, is, Ns.o.Zero()), this._rotation = ((0, Xs.l)(this, Os), (0, Xs.l)(this, ps, Ns.o.Zero())), this._rotationQuaternion = ((0, Xs.l)(this, us), (0, Xs.l)(this, gs, null)), this._scaling = ((0, Xs.l)(this, es), (0, Xs.l)(this, Rs, Ns.o.One())), this._transformToBoneReferal = ((0, Xs.l)(this, Ss), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, Xs.l)(this, bs, ss.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, Xs.l)(this, Ws), (0, Xs.l)(this, cs, 1)), this._infiniteDistance = ((0, Xs.l)(this, Hs), (0, Xs.l)(this, vs, !1)), this.ignoreNonUniformScaling = ((0, Xs.l)(this, Us), (0, Xs.l)(this, Ts, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, Xs.l)(this, ys), (0, Xs.l)(this, Zs, !1)), this._poseMatrix = ((0, Xs.l)(this, Cs), null), this._localMatrix = Ns.d.Zero(), this._usePivotMatrix = !1, this._absolutePosition = Ns.o.Zero(), this._absoluteScaling = Ns.o.Zero(), this._absoluteRotationQuaternion = Ns.f.Identity(), this._pivotMatrix = Ns.d.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new qs.c, this._nonUniformScaling = !1, xs && this.x_().addTransformNode(this)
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
        get yE() {
          return this._scaling
        }
        set yE(ss) {
          this._scaling = ss, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(ss) {
          this._rotationQuaternion = ss, ss && this._rotation.vxs(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return Ns.o.TransformNormalFromFloatsToRef(0, 0, this.x_().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return Ns.o.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return Ns.o.TransformNormalFromFloatsToRef(this.x_().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(ss) {
          return this._poseMatrix ? (this._poseMatrix.Xk(ss), this) : (this._poseMatrix = ss.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = Ns.d.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const ds = this._cache;
          return this._billboardMode === ds.billboardMode && this._billboardMode === ss.BILLBOARDMODE_NONE && (!ds.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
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
          let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.Xk(ss), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = ds, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = Ns.d.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            ds = arguments.length > 1 ? arguments[1] : void 0,
            xs = arguments.length > 2 ? arguments[2] : void 0;
          const fs = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0);
          fs && xs && xs(this, fs);
          for (const Bs of this.getChildTransformNodes(!0)) Bs.instantiateHierarchy(fs, ds, xs);
          return fs
        }
        r_() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.vxs(0), this._rotationQuaternion = this._rotationQuaternion || Ns.f.Identity(), ss.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = ss, this._absolutePosition.Bfs(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get SEs() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(ss) {
          if (!ss) return this;
          let ds, xs, fs;
          if (void 0 === ss.x) {
            if (arguments.length < 3) return this;
            ds = arguments[0], xs = arguments[1], fs = arguments[2]
          } else ds = ss.x, xs = ss.y, fs = ss.z;
          if (this.parent) {
            const ss = Ns.k.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(ss), Ns.o.TransformCoordinatesFromFloatsToRef(ds, xs, fs, ss, this.position)
          } else this.position.x = ds, this.position.y = xs, this.position.z = fs;
          return this._absolutePosition.Xk(ss), this
        }
        setPositionWithLocalVector(ss) {
          return this.computeWorldMatrix(), this.position = Ns.o.TransformNormal(ss, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const ss = Ns.k.Matrix[0];
          return this._localMatrix.invertToRef(ss), Ns.o.TransformNormal(this.position, ss)
        }
        locallyTranslate(ss) {
          return this.computeWorldMatrix(!0), this.position = Ns.o.TransformCoordinates(ss, this._localMatrix), this
        }
        lookAt(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const Ys = ss._LookAtVectorCache,
            Xs = 0 === Gs ? this.position : this.getAbsolutePosition();
          if (ds.subtractToRef(Xs, Ys), this.setDirection(Ys, xs, fs, Bs), 1 === Gs && this.parent)
            if (this.rotationQuaternion) {
              const ss = Ns.k.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(ss);
              const ds = Ns.k.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(ds), ds.invert(), ss.multiplyToRef(ds, ss), this.rotationQuaternion.fromRotationMatrix(ss)
            } else {
              const ss = Ns.k.Quaternion[0];
              Ns.f.FromEulerVectorToRef(this.rotation, ss);
              const ds = Ns.k.Matrix[0];
              ss.toRotationMatrix(ds);
              const xs = Ns.k.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(xs), xs.invert(), ds.multiplyToRef(xs, ds), ss.fromRotationMatrix(ds), ss.toEulerAnglesToRef(this.rotation)
            } return this
        }
        Gds(ss) {
          const ds = Ns.o.Zero();
          return this.getDirectionToRef(ss, ds), ds
        }
        getDirectionToRef(ss, ds) {
          return Ns.o.TransformNormalToRef(ss, this.getWorldMatrix(), ds), this
        }
        setDirection(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const Bs = -Math.atan2(ss.z, ss.x) + Math.PI / 2,
            Gs = Math.sqrt(ss.x * ss.x + ss.z * ss.z),
            Ys = -Math.atan2(ss.y, Gs);
          return this.rotationQuaternion ? Ns.f.RotationYawPitchRollToRef(Bs + ds, Ys + xs, fs, this.rotationQuaternion) : (this.rotation.x = Ys + xs, this.rotation.y = Bs + ds, this.rotation.z = fs), this
        }
        setPivotPoint(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.x_().getRenderId() && this.computeWorldMatrix(!0);
          const xs = this.getWorldMatrix();
          if (1 == ds) {
            const ds = Ns.k.Matrix[0];
            xs.invertToRef(ds), ss = Ns.o.TransformCoordinates(ss, ds)
          }
          return this.setPivotMatrix(Ns.d.Translation(-ss.x, -ss.y, -ss.z), !0)
        }
        getPivotPoint() {
          const ss = Ns.o.Zero();
          return this.getPivotPointToRef(ss), ss
        }
        getPivotPointToRef(ss) {
          return ss.x = -this._pivotMatrix.m[12], ss.y = -this._pivotMatrix.m[13], ss.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const ss = Ns.o.Zero();
          return this.getAbsolutePivotPointToRef(ss), ss
        }
        getAbsolutePivotPointToRef(ss) {
          return this.getPivotPointToRef(ss), Ns.o.TransformCoordinatesToRef(ss, this.getWorldMatrix(), ss), this
        }
        MJs(ss) {
          if (this._isDirty) return this;
          if (this._children)
            for (const ds of this._children) ds.MJs(ss);
          return super.MJs(ss)
        }
        setParent(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!ds && !this.parent) return this;
          const Bs = Ns.k.Quaternion[0],
            Gs = Ns.k.kK[0],
            Ys = Ns.k.kK[1],
            Xs = Ns.k.Matrix[1];
          Ns.d.IdentityToRef(Xs);
          const rs = Ns.k.Matrix[0];
          this.computeWorldMatrix(!0);
          let Es = this.rotationQuaternion;
          return Es || (Es = ss._TmpRotation, Ns.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Es)), Ns.d.ComposeToRef(this.yE, Es, this.position, rs), this.parent && rs.multiplyToRef(this.parent.computeWorldMatrix(!0), rs), ds && (ds.computeWorldMatrix(!0).invertToRef(Xs), rs.multiplyToRef(Xs, rs)), rs.decompose(Ys, Bs, Gs, xs ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.Xk(Bs) : Bs.toEulerAnglesToRef(this.rotation), this.yE.Xk(Ys), this.position.Xk(Gs), this.parent = ds, fs && this.setPivotMatrix(Ns.d.Identity()), this
        }
        addChild(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ss.setParent(this, ds), this
        }
        removeChild(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ss.parent !== this || ss.setParent(null, ds), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(ss) {
          return this._nonUniformScaling !== ss && (this._nonUniformScaling = ss, !0)
        }
        attachToBone(ss, ds) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = ds, this.parent = ss, ss.getSkeleton().prepare(!0), ss.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = ss ? this._currentParentWhenAttachingToBone : null, this) : (ss && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(ds, xs, fs) {
          let Bs;
          if (ds.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.vxs(0)), fs && 0 !== fs) {
            if (this.parent) {
              const ss = this.parent.getWorldMatrix(),
                fs = Ns.k.Matrix[0];
              ss.invertToRef(fs), ds = Ns.o.TransformNormal(ds, fs), ss.determinant() < 0 && (xs *= -1)
            }
            Bs = Ns.f.RotationAxisToRef(ds, xs, ss._RotationAxisCache), Bs.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else Bs = Ns.f.RotationAxisToRef(ds, xs, ss._RotationAxisCache), this.rotationQuaternion.multiplyToRef(Bs, this.rotationQuaternion);
          return this
        }
        rotateAround(ss, ds, xs) {
          ds.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Ns.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.vxs(0));
          const fs = Ns.k.kK[0],
            Bs = Ns.k.kK[1],
            Gs = Ns.k.kK[2],
            Ys = Ns.k.Quaternion[0],
            Xs = Ns.k.Matrix[0],
            rs = Ns.k.Matrix[1],
            Es = Ns.k.Matrix[2],
            qs = Ns.k.Matrix[3];
          return ss.subtractToRef(this.position, fs), Ns.d.TranslationToRef(fs.x, fs.y, fs.z, Xs), Ns.d.TranslationToRef(-fs.x, -fs.y, -fs.z, rs), Ns.d.RotationAxisToRef(ds, xs, Es), rs.multiplyToRef(Es, qs), qs.multiplyToRef(Xs, qs), qs.decompose(Bs, Ys, Gs), this.position.addInPlace(Gs), Ys.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(ss, ds, xs) {
          const fs = ss.scale(ds);
          if (xs && 0 !== xs) this.setAbsolutePosition(this.getAbsolutePosition().add(fs));
          else {
            const ss = this.getPositionExpressedInLocalSpace().add(fs);
            this.setPositionWithLocalVector(ss)
          }
          return this
        }
        addRotation(ss, ds, xs) {
          let fs;
          this.rotationQuaternion ? fs = this.rotationQuaternion : (fs = Ns.k.Quaternion[1], Ns.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, fs));
          const Bs = Ns.k.Quaternion[0];
          return Ns.f.RotationYawPitchRollToRef(ds, ss, xs, Bs), fs.multiplyInPlace(Bs), this.rotationQuaternion || fs.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== ss.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const fs = this.x_().getRenderId();
          if (!this._isDirty && !ds && (this._currentRenderId === fs || this.isSynchronized())) return this._currentRenderId = fs, this._worldMatrix;
          xs = xs || this.x_().activeCamera, this._updateCache();
          const Bs = this._cache;
          Bs.pivotMatrixUpdated = !1, Bs.billboardMode = this.billboardMode, Bs.infiniteDistance = this.infiniteDistance, Bs.parent = this._parentNode, this._currentRenderId = fs, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const Gs = this._getEffectiveParent(),
            Ys = ss._TmpScaling;
          let Xs, rs = this._position;
          if (this._infiniteDistance && !this.parent && xs) {
            const ds = xs.getWorldMatrix().m;
            rs = ss._TmpTranslation, rs.Bfs(this._position.x + ds[12], this._position.y + ds[13], this._position.z + ds[14])
          }
          if (Ys.Bfs(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, Xs = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Ns.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.Bfs(0, 0, 0))
            }
          } else Xs = ss._TmpRotation, Ns.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Xs);
          if (this._usePivotMatrix) {
            const ss = Ns.k.Matrix[1];
            Ns.d.ScalingToRef(Ys.x, Ys.y, Ys.z, ss);
            const ds = Ns.k.Matrix[0];
            Xs.toRotationMatrix(ds), this._pivotMatrix.multiplyToRef(ss, Ns.k.Matrix[4]), Ns.k.Matrix[4].multiplyToRef(ds, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(rs.x, rs.y, rs.z)
          } else Ns.d.ComposeToRef(Ys, Xs, rs, this._localMatrix);
          if (Gs && Gs.getWorldMatrix) {
            if (ds && Gs.computeWorldMatrix(ds), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const ss = this.parent;
                ss.getSkeleton().prepare(), ss.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Ns.k.Matrix[7])
              } else Ns.k.Matrix[7].Xk(Gs.getWorldMatrix());
              const ds = Ns.k.kK[5],
                xs = Ns.k.kK[6],
                fs = Ns.k.Quaternion[0];
              Ns.k.Matrix[7].decompose(xs, fs, ds), Ns.d.ScalingToRef(xs.x, xs.y, xs.z, Ns.k.Matrix[7]), Ns.k.Matrix[7].setTranslation(ds), ss.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(fs, ds), this._localMatrix.setTranslation(ds)), this._localMatrix.multiplyToRef(Ns.k.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const ss = this.parent;
              ss.getSkeleton().prepare(), this._localMatrix.multiplyToRef(ss.getFinalMatrix(), Ns.k.Matrix[6]), Ns.k.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(Gs.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.Xk(this._localMatrix);
          if (xs && this.billboardMode)
            if (Bs.useBillboardPosition) {
              const ds = Ns.k.kK[0];
              this._worldMatrix.getTranslationToRef(ds);
              const fs = xs.globalPosition;
              this._worldMatrix.invertToRef(Ns.k.Matrix[1]);
              const Bs = Ns.k.kK[1];
              Ns.o.TransformCoordinatesToRef(fs, Ns.k.Matrix[1], Bs), Bs.normalize();
              const Gs = -Math.atan2(Bs.z, Bs.x) + Math.PI / 2,
                Ys = Math.sqrt(Bs.x * Bs.x + Bs.z * Bs.z),
                Xs = -Math.atan2(Bs.y, Ys);
              if (Ns.f.RotationYawPitchRollToRef(Gs, Xs, 0, Ns.k.Quaternion[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
                const ds = Ns.k.kK[1];
                Ns.k.Quaternion[0].toEulerAnglesToRef(ds), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (ds.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (ds.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMODE_Z && (ds.z = 0), Ns.d.RotationYawPitchRollToRef(ds.y, ds.x, ds.z, Ns.k.Matrix[0])
              } else Ns.d.FromQuaternionToRef(Ns.k.Quaternion[0], Ns.k.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Ns.k.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Ns.k.kK[0])
            } else {
              const ds = Ns.k.kK[0];
              this._worldMatrix.getTranslationToRef(ds), Ns.k.Matrix[1].Xk(xs.getViewMatrix());
              const fs = this.x_().useRightHandedSystem;
              if (fs && Ns.k.Matrix[1].multiplyToRef(ss._TmpRHRestore, Ns.k.Matrix[1]), Ns.k.Matrix[1].setTranslationFromFloats(0, 0, 0), Ns.k.Matrix[1].invertToRef(Ns.k.Matrix[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
                Ns.k.Matrix[0].decompose(void 0, Ns.k.Quaternion[0], void 0);
                const ds = Ns.k.kK[1];
                Ns.k.Quaternion[0].toEulerAnglesToRef(ds), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (ds.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (ds.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMODE_Z && (ds.z = 0), fs && (ds.y += Math.PI), Ns.d.RotationYawPitchRollToRef(ds.y, ds.x, ds.z, Ns.k.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Ns.k.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Ns.k.kK[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Gs && Gs._nonUniformScaling ? this._updateNonUniformScalingState(Gs._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.Bfs(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = Ns.d.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), ss) {
            const ss = this.getChildren();
            for (let ds = 0; ds < ss.length; ++ds) {
              const xs = ss[ds];
              if (xs) {
                xs.computeWorldMatrix();
                const ss = Ns.k.Matrix[0];
                xs._localMatrix.multiplyToRef(this._localMatrix, ss);
                const ds = Ns.k.Quaternion[0];
                ss.decompose(xs.yE, ds, xs.position), xs.rotationQuaternion ? xs.rotationQuaternion.Xk(ds) : ds.toEulerAnglesToRef(xs.rotation)
              }
            }
          }
          this.yE.Bfs(1, 1, 1), this.position.Bfs(0, 0, 0), this.rotation.Bfs(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Ns.f.Identity()), this._worldMatrix = Ns.d.Identity()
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
          return ss || (ss = this.x_().activeCamera), Ns.o.TransformCoordinates(this.getAbsolutePosition(), ss.getViewMatrix())
        }
        getDistanceToCamera() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss || (ss = this.x_().activeCamera), this.getAbsolutePosition().subtract(ss.globalPosition).length()
        }
        clone(ds, xs, fs) {
          const Bs = Es.b.Clone((() => new ss(ds, this.x_())), this);
          if (Bs.name = ds, Bs.id = ds, xs && (Bs.parent = xs), !fs) {
            const ss = this.getDescendants(!0);
            for (let xs = 0; xs < ss.length; xs++) {
              const fs = ss[xs];
              fs.clone && fs.clone(ds + "." + fs.name, Bs)
            }
          }
          return Bs
        }
        serialize(ss) {
          const ds = Es.b.Serialize(this, ss);
          return ds.type = this.getClassName(), ds.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(ds), ds.localMatrix = this.getPivotMatrix().cGs(), ds.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (ds.r_ = !0), Es.b.AppendSerializedAnimations(this, ds), ds.pL = this.serializeAnimationRanges(), ds
        }
        getChildTransformNodes(ds, xs) {
          const fs = [];
          return this._getDescendants(fs, ds, (ds => (!xs || xs(ds)) && ds instanceof ss)), fs
        }
        dispose(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.x_().stopAnimation(this), this.x_().removeTransformNode(this), this._parentContainer) {
            const ss = this._parentContainer.transformNodes.indexOf(this);
            ss > -1 && this._parentContainer.transformNodes.splice(ss, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), ss) {
            const ss = this.getChildTransformNodes(!0);
            for (const ds of ss) ds.parent = null, ds.computeWorldMatrix(!0)
          }
          super.dispose(ss, ds)
        }
        normalizeToUnitCube() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            xs = arguments.length > 2 ? arguments[2] : void 0,
            fs = null,
            Bs = null;
          ds && (this.rotationQuaternion ? (Bs = this.rotationQuaternion.clone(), this.rotationQuaternion.Bfs(0, 0, 0, 1)) : this.rotation && (fs = this.rotation.clone(), this.rotation.Bfs(0, 0, 0)));
          const Gs = this.getHierarchyBoundingVectors(ss, xs),
            Ys = Gs.max.subtract(Gs.min),
            Xs = Math.max(Ys.x, Ys.y, Ys.z);
          if (0 === Xs) return this;
          const rs = 1 / Xs;
          return this.yE.scaleInPlace(rs), ds && (this.rotationQuaternion && Bs ? this.rotationQuaternion.Xk(Bs) : this.rotation && fs && this.rotation.Xk(fs)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fs[Symbol.metadata] ?? null) : void 0;
        ds = [(0, rs.H)("position")], xs = [(0, rs.H)("rotation")], fs = [(0, rs.y)("rotationQuaternion")], Bs = [(0, rs.H)("yE")], Gs = [(0, rs.I)("billboardMode")], Ys = [(0, rs.I)()], ws = [(0, rs.I)("infiniteDistance")], Ls = [(0, rs.I)()], Vs = [(0, rs.I)()], (0, Xs.h)(null, null, ds, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ss => "_position" in ss,
            get: ss => ss._position,
            set: (ss, ds) => {
              ss._position = ds
            }
          },
          metadata: Es
        }, is, Os), (0, Xs.h)(null, null, xs, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_rotation" in ss,
            get: ss => ss._rotation,
            set: (ss, ds) => {
              ss._rotation = ds
            }
          },
          metadata: Es
        }, ps, us), (0, Xs.h)(null, null, fs, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ss => "_rotationQuaternion" in ss,
            get: ss => ss._rotationQuaternion,
            set: (ss, ds) => {
              ss._rotationQuaternion = ds
            }
          },
          metadata: Es
        }, gs, es), (0, Xs.h)(null, null, Bs, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "_scaling" in ss,
            get: ss => ss._scaling,
            set: (ss, ds) => {
              ss._scaling = ds
            }
          },
          metadata: Es
        }, Rs, Ss), (0, Xs.h)(null, null, Gs, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_billboardMode" in ss,
            get: ss => ss._billboardMode,
            set: (ss, ds) => {
              ss._billboardMode = ds
            }
          },
          metadata: Es
        }, bs, Ws), (0, Xs.h)(null, null, Ys, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: ss => "scalingDeterminant" in ss,
            get: ss => ss.scalingDeterminant,
            set: (ss, ds) => {
              ss.scalingDeterminant = ds
            }
          },
          metadata: Es
        }, cs, Hs), (0, Xs.h)(null, null, ws, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "_infiniteDistance" in ss,
            get: ss => ss._infiniteDistance,
            set: (ss, ds) => {
              ss._infiniteDistance = ds
            }
          },
          metadata: Es
        }, vs, Us), (0, Xs.h)(null, null, Ls, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "ignoreNonUniformScaling" in ss,
            get: ss => ss.ignoreNonUniformScaling,
            set: (ss, ds) => {
              ss.ignoreNonUniformScaling = ds
            }
          },
          metadata: Es
        }, Ts, ys), (0, Xs.h)(null, null, Vs, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ss => "reIntegrateRotationIntoRotationQuaternion" in ss,
            get: ss => ss.reIntegrateRotationIntoRotationQuaternion,
            set: (ss, ds) => {
              ss.reIntegrateRotationIntoRotationQuaternion = ds
            }
          },
          metadata: Es
        }, Zs, Cs), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss.BILLBOARDMODE_NONE = 0, ss.BILLBOARDMODE_X = 1, ss.BILLBOARDMODE_Y = 2, ss.BILLBOARDMODE_Z = 4, ss.BILLBOARDMODE_ALL = 7, ss.BILLBOARDMODE_USE_POSITION = 128, ss.BillboardUseParentOrientation = !1, ss._TmpRotation = Ns.f.Zero(), ss._TmpScaling = Ns.o.Zero(), ss._TmpTranslation = Ns.o.Zero(), ss._TmpRHRestore = Ns.d.Scaling(1, 1, -1), ss._LookAtVectorCache = new Ns.o(0, 0, 0), ss._RotationAxisCache = new Ns.f, ss
    })();

    function Fs(ss, ds, xs) {
      const fs = Es.b.Parse((() => new Vs(ss.name, ds)), ss, ds, xs);
      if (ss.localMatrix ? fs.setPreTransformMatrix(Ns.d.FromArray(ss.localMatrix)) : ss.pivotMatrix && fs.setPivotMatrix(Ns.d.FromArray(ss.pivotMatrix)), fs.dW(ss.isEnabled), fs._waitingParsedUniqueId = ss.uniqueId, void 0 !== ss.parentId && (fs._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (fs._waitingParentInstanceIndex = ss.parentInstanceIndex), ss.r_ && (fs._waitingFreezeWorldMatrix = ss.r_), ss.animations) {
        for (let ds = 0; ds < ss.animations.length; ds++) {
          const xs = ss.animations[ds],
            Bs = (0, ws.c)("BABYLON.Animation");
          Bs && fs.animations.push(Bs.Parse(xs))
        }
        Ks.e.ParseAnimationRanges(fs, ss, ds)
      }
      return ss.autoAnimate && ds.beginAnimation(fs, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), fs
    }
    let is = !1;

    function Os() {
      is || (is = !0, Vs.Parse = Fs)
    }(fs = Vs.prototype).Uss ?? (fs.Uss = (0, Ls.g)("TransformNode", "Uss")), (Bs = Vs.prototype).applyImpulse ?? (Bs.applyImpulse = (0, Ls.g)("TransformNode", "applyImpulse")), (Gs = Vs.prototype).applyAngularImpulse ?? (Gs.applyAngularImpulse = (0, Ls.g)("TransformNode", "applyAngularImpulse")), (Ys = Vs.prototype).applyTorque ?? (Ys.applyTorque = (0, Ls.g)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(Vs.prototype, "physicsBody") || Object.defineProperty(Vs.prototype, "physicsBody", (0, Ls.f)("TransformNode", "physicsBody"))
  },
  44143: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      try {
        const fs = ss.next();
        fs.done ? ds(fs) : fs.value ? fs.value.then((() => {
          fs.value = void 0, ds(fs)
        }), xs) : ds(fs)
      } catch (fs) {
        xs(fs)
      }
    }

    function Bs() {
      let ss, ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (xs, Bs, Gs) => {
        const Ys = performance.now();
        void 0 === ss || Ys - ss > ds ? (ss = Ys, setTimeout((() => {
          fs(xs, Bs, Gs)
        }), 0)) : fs(xs, Bs, Gs)
      }
    }

    function Gs(ss, ds, xs, fs, Bs) {
      const Gs = () => {
        let Ys;
        const Xs = ss => {
          ss.done ? xs(ss.value) : void 0 === Ys ? Ys = !0 : Gs()
        };
        do {
          Ys = void 0, Bs && Bs.aborted ? fs(new Error("Aborted")) : ds(ss, Xs, fs), void 0 === Ys && (Ys = !1)
        } while (Ys)
      };
      Gs()
    }

    function Ys(ss, ds) {
      let xs;
      return Gs(ss, fs, (ss => xs = ss), (ss => {
        throw ss
      }), ds), xs
    }
    async function Xs(ss, ds, xs) {
      return await new Promise(((fs, Bs) => {
        Gs(ss, ds, fs, Bs, xs)
      }))
    }

    function rs(ss, ds) {
      return function() {
        return Ys(ss(...arguments), ds)
      }
    }
    xs.d(ds, {
      b: () => Bs,
      f: () => rs,
      h: () => Xs,
      l: () => Ys
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);