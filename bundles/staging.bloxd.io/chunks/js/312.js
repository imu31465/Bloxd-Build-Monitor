export const id = 312;
export const ids = [312];
export const modules = {
  43782: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ts,
      f: () => Xs
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(43692),
      Ps = ts(40199),
      Os = ts(40170),
      zs = ts(43787),
      hs = ts(41872),
      ps = ts(40220),
      xs = ts(43468),
      Ds = ts(41185),
      qs = ts(40833),
      fs = ts(43543),
      Hs = ts(43608);
    let Ts = (() => {
      var ss;
      let Cs, ts, ps, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs, Bs, bs = zs.e,
        cs = [],
        Ks = [],
        Rs = [],
        Ls = [],
        gs = [],
        Us = [],
        ys = [],
        Ws = [],
        is = [],
        rs = [],
        Zs = [],
        Qs = [],
        Is = [],
        Ys = [],
        ds = [],
        es = [],
        Ns = [],
        ms = [],
        sC = [],
        CC = [],
        tC = [],
        kC = [],
        oC = [],
        EC = [],
        PC = [];
      return ss = class extends bs {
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
          let Cs, ts;
          if (this.mode === ss.PERSPECTIVE_CAMERA) this.fovMode === ss.FOVMODE_VERTICAL_FIXED ? (ts = 2 * this.minZ * Math.tan(this.fov / 2), Cs = this.zH().getAspectRatio(this) * ts) : (Cs = 2 * this.minZ * Math.tan(this.fov / 2), ts = Cs / this.zH().getAspectRatio(this));
          else {
            const ss = this.zH().getRenderWidth() / 2,
              ks = this.zH().getRenderHeight() / 2;
            Cs = (this.orthoRight ?? ss) - (this.orthoLeft ?? -ss), ts = (this.orthoTop ?? ks) - (this.orthoBottom ?? -ks)
          }
          return Cs * ts
        }
        set orthoLeft(ss) {
          this._orthoLeft = ss;
          for (const Cs of this._rigCameras) Cs.orthoLeft = ss
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(ss) {
          this._orthoRight = ss;
          for (const Cs of this._rigCameras) Cs.orthoRight = ss
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(ss) {
          this._orthoBottom = ss;
          for (const Cs of this._rigCameras) Cs.orthoBottom = ss
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(ss) {
          this._orthoTop = ss;
          for (const Cs of this._rigCameras) Cs.orthoTop = ss
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(Cs / (2 * ss))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(ss) {
          this._baseInertia = ss
        }
        set mode(ss) {
          this._mode = ss;
          for (const Cs of this._rigCameras) Cs.mode = ss
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(Cs, ts, os) {
          let zs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, fs.b)(), super(Cs, os, !1), this.inputs = (0, ks.k)(this, cs), this._position = (0, ks.k)(this, Ks, Os.r.Zero()), this._upVector = ((0, ks.k)(this, Rs), (0, ks.k)(this, Ls, Os.r.Up())), this.oblique = ((0, ks.k)(this, gs), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, ks.k)(this, Us, .8), this.projectionPlaneTilt = ((0, ks.k)(this, ys), (0, ks.k)(this, Ws, 0)), this.minZ = ((0, ks.k)(this, is), (0, ks.k)(this, rs, 1)), this.maxZ = ((0, ks.k)(this, Zs), (0, ks.k)(this, Qs, 1e4)), this._baseInertia = ((0, ks.k)(this, Is), .9), this._mode = ss.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new Ds.c(0, 0, 1, 1), this.layerMask = (0, ks.k)(this, Ys, 268435455), this.fovMode = ((0, ks.k)(this, ds), (0, ks.k)(this, es, ss.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, ks.k)(this, Ns), (0, ks.k)(this, ms, ss.RIG_MODE_NONE)), this.interaxialDistance = ((0, ks.k)(this, sC), (0, ks.k)(this, CC, void 0)), this.isStereoscopicSideBySide = ((0, ks.k)(this, tC), (0, ks.k)(this, kC, void 0)), this.ignoreCameraMaxZ = ((0, ks.k)(this, oC), (0, ks.k)(this, EC, !1)), this.customRenderTargets = ((0, ks.k)(this, PC), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new Ps.e, this.onProjectionMatrixChangedObservable = new Ps.e, this.onAfterCheckInputsObservable = new Ps.e, this.onRestoreStateObservable = new Ps.e, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new Os.b, this._postProcesses = new Array, this._activeMeshes = new Es.d(256), this._globalPosition = Os.r.Zero(), this._computedViewMatrix = Os.b.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = Os.b.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = Os.d.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.JY().defaultCameraLayerMask, this.JY().addCamera(this), zs && !this.JY().activeCamera && (this.JY().activeCamera = this), this.position = ts, this.renderPassId = this.JY().zH().createRenderPassId(`Camera ${Cs}`)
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
          return "aM"
        }
        toString(ss) {
          let Cs = "Name: " + this.name;
          if (Cs += ", type: " + this.getClassName(), this.animations)
            for (let ts = 0; ts < this.animations.length; ts++) Cs += ", animation[0]: " + this.animations[ts].toString(ss);
          return Cs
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
            for (const Cs of this._postProcesses)
              if (Cs && !Cs.isReady()) return !1;
          return super.isReady(ss)
        }
        _initCache() {
          super._initCache(), this._cache.position = new Os.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Os.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(ss) {
          ss || super._updateCache(), this._cache.position.UW(this.position), this._cache.upVector.UW(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const Cs = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let ts = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === Cs;
          if (!ts) return !1;
          const ks = this.zH();
          return this.mode === ss.PERSPECTIVE_CAMERA ? ts = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === ks.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (ts = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === ks.getRenderWidth() && this._cache.renderHeight === ks.getRenderHeight(), this.oblique && (ts = ts && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), ts
        }
        attachControl(ss, Cs) {}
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
          for (let Cs = 0, ts = this._rigCameras.length; Cs < ts; Cs++) {
            const ss = this._rigCameras[Cs],
              ts = ss._rigPostProcess;
            if (ts) {
              "pass" === ts.getEffectName() && (ss.isIntermediate = 0 === this._postProcesses.length), ss._postProcesses = this._postProcesses.slice(0).concat(ts), ts.markTextureDirty()
            } else ss._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !ss.isReusable() && this._postProcesses.indexOf(ss) > -1 ? (hs.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Cs || Cs < 0 ? this._postProcesses.push(ss) : null === this._postProcesses[Cs] ? this._postProcesses[Cs] = ss : this._postProcesses.splice(Cs, 0, ss), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.FEs(), this._postProcesses.indexOf(ss))
        }
        detachPostProcess(ss) {
          const Cs = this._postProcesses.indexOf(ss); - 1 !== Cs && (this._postProcesses[Cs] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.FEs(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return Os.b.Identity()
        }
        getViewMatrix(ss) {
          return !ss && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.JY().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(ss) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== ss && (this._projectionMatrix = ss)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(Cs) {
          if (this._doNotComputeProjectionMatrix || !Cs && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const ts = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = ts, this._refreshFrustumPlanes = !0;
          const ks = this.zH(),
            os = this.JY(),
            Es = ks.hOs;
          if (this.mode === ss.PERSPECTIVE_CAMERA) {
            let Cs;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = ks.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Cs = os.useRightHandedSystem ? Os.b.PerspectiveFovRHToRef : Os.b.PerspectiveFovLHToRef, Cs(this.fov, ks.getAspectRatio(this), Es ? ts : this.minZ, Es ? this.minZ : ts, this._projectionMatrix, this.fovMode === ss.FOVMODE_VERTICAL_FIXED, ks.isNDCHalfZRange, this.projectionPlaneTilt, Es)
          } else {
            const ss = ks.getRenderWidth() / 2,
              Cs = ks.getRenderHeight() / 2;
            os.useRightHandedSystem ? this.oblique ? Os.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Cs, this.orthoTop ?? Cs, Es ? ts : this.minZ, Es ? this.minZ : ts, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, ks.isNDCHalfZRange) : Os.b.OrthoOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Cs, this.orthoTop ?? Cs, Es ? ts : this.minZ, Es ? this.minZ : ts, this._projectionMatrix, ks.isNDCHalfZRange) : this.oblique ? Os.b.ObliqueOffCenterLHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Cs, this.orthoTop ?? Cs, Es ? ts : this.minZ, Es ? this.minZ : ts, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, ks.isNDCHalfZRange) : Os.b.OrthoOffCenterLHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Cs, this.orthoTop ?? Cs, Es ? ts : this.minZ, Es ? this.minZ : ts, this._projectionMatrix, ks.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = ks.getRenderWidth(), this._cache.renderHeight = ks.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(ss) {
          return (this.radius || (this.target ? Os.r.Distance(this.position, this.target) : this.position.length())) + ss
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? qs.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = qs.e.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), Cs && this.rigCameras.length > 0) {
            let Cs = !1;
            for (const ts of this.rigCameras) ts._updateFrustumPlanes(), Cs = Cs || ss.isInFrustum(ts._frustumPlanes);
            return Cs
          }
          return ss.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(ss) {
          return this._updateFrustumPlanes(), ss.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, xs.j)("Ray")
        }
        getForwardRayToRef(ss) {
          throw (0, xs.j)("Ray")
        }
        dispose(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.JY().stopAnimation(this), this.JY().removeCamera(this); this._rigCameras.length > 0;) {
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
              const Cs = this._postProcesses[ss];
              Cs && Cs.dispose(this)
            }
          }
          let ks = this.customRenderTargets.length;
          for (; --ks >= 0;) this.customRenderTargets[ks].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.JY().zH().releaseRenderPassId(this.renderPassId), super.dispose(Cs, ts)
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
        setCameraRigMode(Cs, ts) {
          if (this.cameraRigMode !== Cs) {
            for (; this._rigCameras.length > 0;) {
              const ss = this._rigCameras.pop();
              ss && ss.dispose()
            }
            if (this.cameraRigMode = Cs, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = ts.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== ss.RIG_MODE_NONE) {
              const ss = this.createRigCamera(this.name + "_L", 0);
              ss && (ss._isLeftCamera = !0);
              const Cs = this.createRigCamera(this.name + "_R", 1);
              Cs && (Cs._isRightCamera = !0), ss && Cs && (this._rigCameras.push(ss), this._rigCameras.push(Cs))
            }
            this._setRigMode(ts), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(ss) {}
        _getVRProjectionMatrix() {
          return Os.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.zH().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(ss, Cs) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[ss] = Cs, "interaxialDistance" === ss && (this._cameraRigParams.stereoHalfAngle = Cs / .0637 * (Math.PI / 180))
        }
        createRigCamera(ss, Cs) {
          return null
        }
        _updateRigCameras() {
          for (let ss = 0; ss < this._rigCameras.length; ss++) this._rigCameras[ss].minZ = this.minZ, this._rigCameras[ss].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ss].fov = this.fov, this._rigCameras[ss].upVector.UW(this.upVector);
          this.cameraRigMode === ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const ss = Hs.c.Serialize(this);
          return ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ss), this.inputs && this.inputs.serialize(ss), Hs.c.AppendSerializedAnimations(this, ss), ss.LT = this.serializeAnimationRanges(), ss.isEnabled = this.isEnabled(), ss
        }
        clone(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const ks = Hs.c.Clone(ss.GetConstructorFromName(this.getClassName(), Cs, this.JY(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return ks.name = Cs, ks.parent = ts, this.onClonedObservable.notifyObservers(ks), ks
        }
        ACs(ss) {
          const Cs = Os.r.Zero();
          return this.getDirectionToRef(ss, Cs), Cs
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(ss, Cs) {
          Os.r.TransformNormalToRef(ss, this.getWorldMatrix(), Cs)
        }
        static GetConstructorFromName(Cs, ts, ks) {
          let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Es = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Ps = zs.e.Construct(Cs, ts, ks, {
            interaxial_distance: os,
            isStereoscopicSideBySide: Es
          });
          return Ps || (() => ss._CreateDefaultParsedCamera(ts, ks))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let ss = this.JY().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (ss *= -1), ss
        }
      }, (() => {
        const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(bs[Symbol.metadata] ?? null) : void 0;
        Cs = [(0, os.A)("position")], ts = [(0, os.A)("upVector")], ps = [(0, os.C)()], Ts = [(0, os.C)()], Ms = [(0, os.C)()], ws = [(0, os.C)()], Xs = [(0, os.C)()], As = [(0, os.C)()], Ss = [(0, os.C)()], us = [(0, os.C)()], ns = [(0, os.C)()], vs = [(0, os.C)()], ls = [(0, os.C)()], Vs = [(0, os.C)()], Gs = [(0, os.C)()], as = [(0, os.C)()], Fs = [(0, os.C)()], Bs = [(0, os.C)()], (0, ks.h)(ss, null, ps, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoLeft" in ss,
            get: ss => ss.orthoLeft
          },
          metadata: Es
        }, null, cs), (0, ks.h)(ss, null, Ts, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoRight" in ss,
            get: ss => ss.orthoRight
          },
          metadata: Es
        }, null, cs), (0, ks.h)(ss, null, Ms, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoBottom" in ss,
            get: ss => ss.orthoBottom
          },
          metadata: Es
        }, null, cs), (0, ks.h)(ss, null, ws, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoTop" in ss,
            get: ss => ss.orthoTop
          },
          metadata: Es
        }, null, cs), (0, ks.h)(ss, null, ns, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: ss => "inertia" in ss,
            get: ss => ss.inertia
          },
          metadata: Es
        }, null, cs), (0, ks.h)(ss, null, vs, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: ss => "mode" in ss,
            get: ss => ss.mode
          },
          metadata: Es
        }, null, cs), (0, ks.h)(null, null, Cs, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ss => "_position" in ss,
            get: ss => ss._position,
            set: (ss, Cs) => {
              ss._position = Cs
            }
          },
          metadata: Es
        }, Ks, Rs), (0, ks.h)(null, null, ts, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: ss => "_upVector" in ss,
            get: ss => ss._upVector,
            set: (ss, Cs) => {
              ss._upVector = Cs
            }
          },
          metadata: Es
        }, Ls, gs), (0, ks.h)(null, null, Xs, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: ss => "fov" in ss,
            get: ss => ss.fov,
            set: (ss, Cs) => {
              ss.fov = Cs
            }
          },
          metadata: Es
        }, Us, ys), (0, ks.h)(null, null, As, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: ss => "projectionPlaneTilt" in ss,
            get: ss => ss.projectionPlaneTilt,
            set: (ss, Cs) => {
              ss.projectionPlaneTilt = Cs
            }
          },
          metadata: Es
        }, Ws, is), (0, ks.h)(null, null, Ss, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "minZ" in ss,
            get: ss => ss.minZ,
            set: (ss, Cs) => {
              ss.minZ = Cs
            }
          },
          metadata: Es
        }, rs, Zs), (0, ks.h)(null, null, us, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "maxZ" in ss,
            get: ss => ss.maxZ,
            set: (ss, Cs) => {
              ss.maxZ = Cs
            }
          },
          metadata: Es
        }, Qs, Is), (0, ks.h)(null, null, ls, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "layerMask" in ss,
            get: ss => ss.layerMask,
            set: (ss, Cs) => {
              ss.layerMask = Cs
            }
          },
          metadata: Es
        }, Ys, ds), (0, ks.h)(null, null, Vs, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "fovMode" in ss,
            get: ss => ss.fovMode,
            set: (ss, Cs) => {
              ss.fovMode = Cs
            }
          },
          metadata: Es
        }, es, Ns), (0, ks.h)(null, null, Gs, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "cameraRigMode" in ss,
            get: ss => ss.cameraRigMode,
            set: (ss, Cs) => {
              ss.cameraRigMode = Cs
            }
          },
          metadata: Es
        }, ms, sC), (0, ks.h)(null, null, as, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "interaxialDistance" in ss,
            get: ss => ss.interaxialDistance,
            set: (ss, Cs) => {
              ss.interaxialDistance = Cs
            }
          },
          metadata: Es
        }, CC, tC), (0, ks.h)(null, null, Fs, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: ss => "isStereoscopicSideBySide" in ss,
            get: ss => ss.isStereoscopicSideBySide,
            set: (ss, Cs) => {
              ss.isStereoscopicSideBySide = Cs
            }
          },
          metadata: Es
        }, kC, oC), (0, ks.h)(null, null, Bs, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "ignoreCameraMaxZ" in ss,
            get: ss => ss.ignoreCameraMaxZ,
            set: (ss, Cs) => {
              ss.ignoreCameraMaxZ = Cs
            }
          },
          metadata: Es
        }, EC, PC), Es && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Es
        })
      })(), ss._CreateDefaultParsedCamera = (ss, Cs) => {
        throw (0, xs.j)("UniversalCamera")
      }, ss.PERSPECTIVE_CAMERA = 0, ss.ORTHOGRAPHIC_CAMERA = 1, ss.FOVMODE_VERTICAL_FIXED = 0, ss.FOVMODE_HORIZONTAL_FIXED = 1, ss.RIG_MODE_NONE = 0, ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, ss.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, ss.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, ss.RIG_MODE_VR = 20, ss.RIG_MODE_CUSTOM = 22, ss.ForceAttachControlToAlwaysPreventDefault = !1, ss
    })();

    function Ms(ss, Cs) {
      const ts = ss.type,
        ks = Ts.GetConstructorFromName(ts, ss.name, Cs, ss.interaxial_distance, ss.isStereoscopicSideBySide),
        os = Hs.c.Parse(ks, ss, Cs);
      if (void 0 !== ss.parentId && (os._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (os._waitingParentInstanceIndex = ss.parentInstanceIndex), os.inputs && (os.inputs.parse(ss), os._setupInputs()), ss.upVector && (os.upVector = Os.r.FromArray(ss.upVector)), os.setPosition && (os.position.Bks(0, 0, 0), os.setPosition(Os.r.FromArray(ss.position))), ss.target && os.setTarget && os.setTarget(Os.r.FromArray(ss.target)), ss.cameraRigMode) {
        const Cs = ss.interaxial_distance ? {
          interaxialDistance: ss.interaxial_distance
        } : {};
        os.setCameraRigMode(ss.cameraRigMode, Cs)
      }
      if (ss.animations) {
        for (let Cs = 0; Cs < ss.animations.length; Cs++) {
          const ts = ss.animations[Cs],
            ks = (0, ps.e)("BABYLON.Animation");
          ks && os.animations.push(ks.Parse(ts))
        }
        zs.e.ParseAnimationRanges(os, ss, Cs)
      }
      return ss.autoAnimate && Cs.beginAnimation(os, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), void 0 !== ss.isEnabled && os.wG(ss.isEnabled), os
    }
    let ws = !1;

    function Xs() {
      ws || (ws = !0, Ts.Parse = Ms)
    }
  },
  43792: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    var ks = ts(40170);
    class os {
      constructor(ss, Cs, ts) {
        this._cameraPosition = Cs, this._behavior = ts, this.activeInput = !1, this.speed = 1, this.Wss = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new ks.r, this.rotationAccumulatedPixels = new ks.r, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = ks.r.Zero(), this.rotationDeltaCurrentFrame = ks.r.Zero(), this._zoomVelocity = 0, this._panVelocity = new ks.r, this.referenceFrameRate = 60, this._rotationVelocity = new ks.r, this._prevFrameTimeMs = 0, this._scene = ss
      }
      computeCurrentFrameDeltas() {
        const ss = this._scene.zH().getDeltaTime(),
          Cs = this._getEffectiveDeltaMs(ss);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.tks(0), this.rotationDeltaCurrentFrame.tks(0), this.zoomDeltaCurrentFrame = 0, void(ss > 0 && (this._prevFrameTimeMs = ss));
        this.panDeltaCurrentFrame.tks(0), this.rotationDeltaCurrentFrame.tks(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.Bks(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * Cs, this.panDeltaCurrentFrame), this._rotationVelocity.Bks(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.Bks(this._rotationVelocity.x * this.speed * this.rotationXSpeed * Cs, this._rotationVelocity.y * this.speed * this.rotationYSpeed * Cs, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.Wss * this._zoomSpeedMultiplier) * Cs, ss > 0 && (this._prevFrameTimeMs = ss), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.tks(0), this.rotationAccumulatedPixels.tks(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.tks(0), this.rotationAccumulatedPixels.tks(0)
      }
      resetPanVelocity() {
        this._panVelocity.tks(0), this.panAccumulatedPixels.tks(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(ss) {
        const Cs = this._scene.zH().getDeltaTime(),
          ts = this._getEffectiveDeltaMs(Cs),
          ks = 1e3 / this.referenceFrameRate;
        return Math.pow(ss, ts / ks)
      }
      getFrameIndependentInputScale(ss) {
        const Cs = 1 - ss;
        if (Cs <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(ss)) / Cs
      }
      _getEffectiveDeltaMs(ss) {
        return ss > 0 ? ss : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(ss, Cs, ts) {
        let ks = ss;
        const os = this._scene.zH().getDeltaTime(),
          Es = this._getEffectiveDeltaMs(os);
        if (0 === Es) return ks;
        const Ps = this.getFrameIndependentDecay(ts);
        if (ks *= Ps, 0 !== Cs || this.activeInput) {
          const ss = 1 - ts;
          ks += Cs / Es * (ss > 0 ? (1 - Ps) / ss : 1)
        } else Math.abs(ks) < 1e-6 && (ks = 0);
        return ks
      }
    }
  },
  43797: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      constructor(ss, Cs) {
        this.inputMap = [], this.handlers = ss, this._createDefaultEntries = Cs, this.resetInputMap()
      }
      resolveInteraction(ss, Cs) {
        for (const ts of this.inputMap)
          if (ts.source === ss && this._entryMatches(ts, Cs)) return ts;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(ss, Cs, ts) {
        const ks = this.inputMap;
        for (let os = 0; os < ks.length; os++) {
          const Es = ks[os];
          if (Es.source === ss && Es.interaction === Cs && this._entryConditionsMatch(Es, ts)) return Es
        }
      }
      getEntries(ss, Cs, ts) {
        const ks = [],
          os = this.inputMap;
        for (let Es = 0; Es < os.length; Es++) {
          const Ps = os[Es];
          Ps.source === ss && Ps.interaction === Cs && this._entryConditionsMatch(Ps, ts) && ks.push(Ps)
        }
        return ks
      }
      addEntry(ss) {
        const Cs = this._entrySpecificity(ss);
        let ts = this.inputMap.length;
        for (let ks = 0; ks < this.inputMap.length; ks++)
          if (this._entrySpecificity(this.inputMap[ks]) < Cs) {
            ts = ks;
            break
          } this.inputMap.splice(ts, 0, ss)
      }
      setInteraction(ss, Cs, ts) {
        const ks = this.resolveInteraction(ss, Cs);
        return ks && this._entryCoversAllConditionsOf(ks, Cs) ? (ks.interaction = ts, !0) : (this.addEntry({
          source: ss,
          ...Cs ?? {},
          interaction: ts
        }), !0)
      }
      _entryCoversAllConditionsOf(ss, Cs) {
        if (!Cs) return !0;
        const ts = ss;
        for (const ks of Object.keys(Cs)) {
          const ss = Cs[ks];
          if (void 0 !== ss)
            if ("modifiers" === ks) {
              const Cs = ts.modifiers ?? {};
              for (const ts of Object.keys(ss))
                if (void 0 !== ss[ts] && void 0 === Cs[ts]) return !1
            } else if (void 0 === ts[ks]) return !1
        }
        return !0
      }
      setInteractions(ss, Cs, ts) {
        let ks = 0;
        const os = this.inputMap;
        for (let Es = 0; Es < os.length; Es++) {
          const Ps = os[Es];
          Ps.source === ss && this._entryMatches(Ps, Cs) && (Ps.interaction = ts, ks++)
        }
        return ks
      }
      _entryMatches(ss, Cs) {
        switch (ss.source) {
          case "pointer":
            return (void 0 === ss.button || ss.button === Cs?.button) && this._matchModifiers(ss.modifiers, Cs?.modifiers);
          case "wheel":
            return this._matchModifiers(ss.modifiers, Cs?.modifiers);
          case "touch":
            return void 0 === ss.touchCount || ss.touchCount === Cs?.touchCount;
          case "keyboard":
            return (void 0 === ss.key || (Array.isArray(ss.key) ? -1 !== ss.key.indexOf(Cs?.key ?? -1) : ss.key === Cs?.key)) && this._matchModifiers(ss.modifiers, Cs?.modifiers)
        }
      }
      _entryConditionsMatch(ss, Cs) {
        if (!Cs) return !0;
        switch (ss.source) {
          case "pointer":
            return (!("button" in Cs) || ss.button === Cs.button) && (!("modifiers" in Cs) || this._entryModifiersMatch(ss.modifiers, Cs.modifiers));
          case "wheel":
            return !("modifiers" in Cs) || this._entryModifiersMatch(ss.modifiers, Cs.modifiers);
          case "touch":
            return !("touchCount" in Cs) || ss.touchCount === Cs.touchCount;
          case "keyboard":
            if ("key" in Cs) {
              if (void 0 === ss.key) return void 0 === Cs.key;
              if (void 0 === Cs.key || (Array.isArray(ss.key) ? -1 === ss.key.indexOf(Cs.key) : ss.key !== Cs.key)) return !1
            }
            return !("modifiers" in Cs) || this._entryModifiersMatch(ss.modifiers, Cs.modifiers)
        }
      }
      _entrySpecificity(ss) {
        let Cs = 0;
        return "button" in ss && void 0 !== ss.button && Cs++, "key" in ss && void 0 !== ss.key && Cs++, "touchCount" in ss && void 0 !== ss.touchCount && Cs++, "modifiers" in ss && ss.modifiers && Cs++, Cs
      }
      _matchModifiers(ss, Cs) {
        return !ss || (void 0 === ss.ctrl || ss.ctrl === (Cs?.ctrl ?? !1)) && ((void 0 === ss.shift || ss.shift === (Cs?.shift ?? !1)) && (void 0 === ss.alt || ss.alt === (Cs?.alt ?? !1)))
      }
      _entryModifiersMatch(ss, Cs) {
        if (!Cs) return !ss;
        return void 0 !== Cs.ctrl || void 0 !== Cs.shift || void 0 !== Cs.alt ? (void 0 === Cs.ctrl || ss?.ctrl === Cs.ctrl) && ((void 0 === Cs.shift || ss?.shift === Cs.shift) && (void 0 === Cs.alt || ss?.alt === Cs.alt)) : !ss || void 0 === ss.ctrl && void 0 === ss.shift && void 0 === ss.alt
      }
    }
  },
  43779: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ms,
      h: () => Hs
    });
    var ks = ts(43585),
      os = ts(43588),
      Es = ts(43782),
      Ps = ts(40170),
      Os = ts(40179),
      zs = ts(43789),
      hs = ts(43787),
      ps = ts(43792),
      xs = ts(43797);
    class Ds extends ps.b {
      constructor(ss, Cs, ts) {
        super(ss, Cs, ts), this.input = new xs.e({
          translate: (ss, Cs, ts) => {
            this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += Cs, this.panAccumulatedPixels.z += ts
          },
          rotate: (ss, Cs) => {
            this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += Cs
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
    const qs = Ps.b.Zero(),
      fs = Ps.d.Identity();
    let Hs = (() => {
        var ss;
        let Cs, ts, hs, ps, xs = Es.e,
          Hs = [],
          Ts = [],
          Ms = [],
          ws = [],
          Xs = [],
          As = [],
          Ss = [],
          us = [];
        return ss = class extends xs {
          get inertia() {
            return this._targetInertia
          }
          set inertia(ss) {
            this._targetInertia = ss, this.movement && (this.movement.panInertia = ss, this.movement.rotationInertia = ss)
          }
          constructor(ss, Cs, ts) {
            super(ss, Cs, ts, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Ps.r(0, 0, 0), this.cameraRotation = new Ps.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, ks.k)(this, Hs, !1), this.rotation = ((0, ks.k)(this, Ts), (0, ks.k)(this, Ms, void 0)), this.rotationQuaternion = (0, ks.k)(this, ws), this.speed = (0, ks.k)(this, Xs, 2), this.noRotationConstraint = ((0, ks.k)(this, As), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = Os.d, this._rotationEpsilon = Os.d, this.lockedTarget = (0, ks.k)(this, Ss, null), this._currentTarget = ((0, ks.k)(this, us), Ps.r.Zero()), this._initialFocalDistance = 1, this._viewMatrix = Ps.b.Zero(), this._cameraTransformMatrix = Ps.b.Zero(), this._cameraRotationMatrix = Ps.b.Zero(), this._transformedReferencePoint = Ps.r.Zero(), this._deferredPositionUpdate = new Ps.r, this._deferredRotationQuaternionUpdate = new Ps.d, this._deferredRotationUpdate = new Ps.r, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = Ps.r.Forward(this.JY().useRightHandedSystem), this.rotation = new Ps.r(0, this.JY().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new Ds(this.JY(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(ss) {
            this.getWorldMatrix();
            const Cs = Ps.j.pH[0],
              ts = Ps.j.pH[1];
            return ts.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(ts, Cs), Cs.scaleInPlace(ss), this.globalPosition.add(Cs)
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
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.Bks(0, 0, 0), this.cameraRotation.Bks(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new Ps.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Ps.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Ps.d(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(ss) {
            ss || super._updateCache();
            const Cs = this._getLockedTargetPosition();
            Cs ? this._cache.lockedTarget ? this._cache.lockedTarget.UW(Cs) : this._cache.lockedTarget = Cs.clone() : this._cache.lockedTarget = null, this._cache.rotation.UW(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.UW(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const ss = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(ss) : !ss) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const ss = this.zH();
            return this.speed * Math.sqrt(ss.getDeltaTime() / (100 * ss.getFps()))
          }
          setTarget(ss) {
            this.upVector.normalize(), this._initialFocalDistance = ss.subtract(this.position).length(), this.position.z === ss.z && (this.position.z += Os.d), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.JY().useRightHandedSystem ? Ps.b.LookAtRHToRef(this.position, ss, Ps.r.UpReadOnly, qs) : Ps.b.LookAtLHToRef(this.position, ss, Ps.r.UpReadOnly, qs), qs.invert();
            const Cs = this.rotationQuaternion || fs;
            Ps.d.FromRotationMatrixToRef(qs, Cs), Cs.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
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
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(Ps.j.Matrix[0]), Ps.r.TransformNormalToRef(this.cameraDirection, Ps.j.Matrix[0], Ps.j.pH[0]), this._deferredPositionUpdate.addInPlace(Ps.j.pH[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.UW(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.UW(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const ss = this.movement,
              Cs = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            ss.panAccumulatedPixels.addInPlace(this.cameraDirection), ss.rotationAccumulatedPixels.x += this.cameraRotation.x, ss.rotationAccumulatedPixels.y += this.cameraRotation.y, ss.computeCurrentFrameDeltas(), this.cameraDirection.UW(ss.panDeltaCurrentFrame), this.cameraRotation.set(ss.rotationDeltaCurrentFrame.x, ss.rotationDeltaCurrentFrame.y);
            const ts = this.speed * this._panningEpsilon;
            !Cs && Math.abs(this.cameraDirection.x) < ts && Math.abs(this.cameraDirection.y) < ts && Math.abs(this.cameraDirection.z) < ts && (this.cameraDirection.tks(0), ss.resetPanVelocity());
            const ks = this.invertRotation ? -this.inverseRotationSpeed : 1,
              os = this._decideIfNeedsToMove(),
              Es = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.UW(this.rotation), this._deferredPositionUpdate.UW(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.UW(this.rotationQuaternion), os && this._updatePosition(), Es) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * ks, this._deferredRotationUpdate.y += this.cameraRotation.y * ks, !this.noRotationConstraint) {
                const ss = 1.570796;
                this._deferredRotationUpdate.x > ss && (this._deferredRotationUpdate.x = ss), this._deferredRotationUpdate.x < -ss && (this._deferredRotationUpdate.x = -ss)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.UW(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (Ps.d.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.UW(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.tks(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Ps.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return Ps.r.TransformNormalToRef(Ps.r.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), Ps.r.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? zs.b.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (Ps.d.FromEulerVectorToRef(this.rotation, fs), zs.b.Y.rotateByQuaternionToRef(fs, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(ss, Cs, ts) {
            if (this.JY().useRightHandedSystem ? Ps.b.LookAtRHToRef(ss, Cs, ts, this._viewMatrix) : Ps.b.LookAtLHToRef(ss, Cs, ts, this._viewMatrix), this.parent) {
              const ss = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ss, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(Cs, ts) {
            if (this.cameraRigMode !== Es.e.RIG_MODE_NONE) {
              const ts = new ss(Cs, this.position.clone(), this.JY());
              return ts.isRigCamera = !0, ts.rigParent = this, this.cameraRigMode === Es.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Ps.d), ts._cameraRigParams = {}, ts.rotationQuaternion = new Ps.d), ts.mode = this.mode, ts.orthoLeft = this.orthoLeft, ts.orthoRight = this.orthoRight, ts.orthoTop = this.orthoTop, ts.orthoBottom = this.orthoBottom, ts
            }
            return null
          }
          _updateRigCameras() {
            const ss = this._rigCameras[0],
              Cs = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case Es.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Es.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Es.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case Es.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Es.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const ts = this.cameraRigMode === Es.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  ks = this.cameraRigMode === Es.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * ts, ss), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * ks, Cs);
                break
              }
              case Es.e.RIG_MODE_VR:
                ss.rotationQuaternion && Cs.rotationQuaternion && this.rotationQuaternion ? (ss.rotationQuaternion.UW(this.rotationQuaternion), Cs.rotationQuaternion.UW(this.rotationQuaternion)) : (ss.rotation.UW(this.rotation), Cs.rotation.UW(this.rotation)), ss.position.UW(this.position), Cs.position.UW(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(Cs, ts) {
            this.getTarget().subtractToRef(this.position, ss._TargetFocalPoint), ss._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const ks = ss._TargetFocalPoint.addInPlace(this.position);
            Ps.b.TranslationToRef(-ks.x, -ks.y, -ks.z, ss._TargetTransformMatrix), ss._TargetTransformMatrix.multiplyToRef(Ps.b.RotationAxis(ts.upVector, Cs), ss._RigCamTransformMatrix), Ps.b.TranslationToRef(ks.x, ks.y, ks.z, ss._TargetTransformMatrix), ss._RigCamTransformMatrix.multiplyToRef(ss._TargetTransformMatrix, ss._RigCamTransformMatrix), Ps.r.TransformCoordinatesToRef(this.position, ss._RigCamTransformMatrix, ts.position), ts.setTarget(ks)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(xs[Symbol.metadata] ?? null) : void 0;
          Cs = [(0, os.C)()], ts = [(0, os.A)()], hs = [(0, os.C)()], ps = [(0, os.o)("lockedTargetId")], (0, ks.h)(null, null, Cs, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: ss => "updateUpVectorFromRotation" in ss,
              get: ss => ss.updateUpVectorFromRotation,
              set: (ss, Cs) => {
                ss.updateUpVectorFromRotation = Cs
              }
            },
            metadata: Es
          }, Hs, Ts), (0, ks.h)(null, null, ts, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: ss => "rotation" in ss,
              get: ss => ss.rotation,
              set: (ss, Cs) => {
                ss.rotation = Cs
              }
            },
            metadata: Es
          }, Ms, ws), (0, ks.h)(null, null, hs, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: ss => "speed" in ss,
              get: ss => ss.speed,
              set: (ss, Cs) => {
                ss.speed = Cs
              }
            },
            metadata: Es
          }, Xs, As), (0, ks.h)(null, null, ps, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: ss => "lockedTarget" in ss,
              get: ss => ss.lockedTarget,
              set: (ss, Cs) => {
                ss.lockedTarget = Cs
              }
            },
            metadata: Es
          }, Ss, us), Es && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Es
          })
        })(), ss._RigCamTransformMatrix = new Ps.b, ss._TargetTransformMatrix = new Ps.b, ss._TargetFocalPoint = new Ps.r, ss
      })(),
      Ts = !1;

    function Ms() {
      Ts || (Ts = !0, hs.e.AddNodeConstructor("TargetCamera", ((ss, Cs) => () => new Hs(ss, Ps.r.Zero(), Cs))))
    }
  },
  43541: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(43484);
    let os = !1;

    function Es() {
      os || (os = !0, ks.d.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, ks.d.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, ks.d.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, ks.d.prototype.getAspectRatio = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = ss.viewport;
        return this.getRenderWidth(Cs) * ts.width / (this.getRenderHeight(Cs) * ts.height)
      }, ks.d.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, ks.d.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  43626: (ss, Cs, ts) => {
    var ks = ts(43484),
      os = ts(43632);
    let Es = !1;
    Es || (Es = !0, (0, os.u)(), ks.d.prototype._loadFileAsync = async function(ss, Cs, ts) {
      return await new Promise(((ks, os) => {
        this._loadFile(ss, (ss => {
          ks(ss)
        }), void 0, Cs, ts, ((ss, Cs) => {
          os(Cs)
        }))
      }))
    })
  },
  43619: (ss, Cs, ts) => {
    (0, ts(43543).b)()
  },
  43543: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(43484);
    let os = !1;

    function Es() {
      os || (os = !0, ks.d.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, ks.d.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, ks.d.prototype.createRenderPassId = function(ss) {
        const Cs = ++ks.d._RenderPassIdCounter;
        return this._renderPassNames[Cs] = ss ?? "NONAME", Cs
      }, ks.d.prototype.releaseRenderPassId = function(ss) {
        this._renderPassNames[ss] = void 0;
        for (let Cs = 0; Cs < this.scenes.length; ++Cs) {
          const ts = this.scenes[Cs];
          for (let Cs = 0; Cs < ts.meshes.length; ++Cs) {
            const ks = ts.meshes[Cs];
            if (ks._releaseRenderPassId(ss), ks.sK)
              for (let Cs = 0; Cs < ks.sK.length; ++Cs) {
                ks.sK[Cs]._removeDrawWrapper(ss)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(ss)
      })
    }
  },
  43666: (ss, Cs, ts) => {
    var ks = ts(43671),
      os = ts(43484);
    let Es = !1;
    Es || (Es = !0, os.d.GetCompatibleTextureLoader = ks.c)
  },
  43546: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(43433);
    let os = !1;

    function Es() {
      os || (os = !0, ks.ThinEngine.prototype.setAlphaMode = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[ts] === ss) {
          if (!Cs) {
            const Cs = 0 === ss;
            this.depthCullingState.depthMask !== Cs && (this.depthCullingState.depthMask = Cs)
          }
          return
        }
        const ks = 0 === ss;
        this._alphaState.setAlphaBlend(!ks, ts), this._alphaState.setAlphaMode(ss, ts), Cs || (this.depthCullingState.depthMask = ks), this._alphaMode[ts] = ss
      })
    }
  },
  43558: (ss, Cs, ts) => {
    var ks = ts(43417),
      os = ts(41872),
      Es = ts(43433),
      Ps = ts(43566),
      Os = ts(43531);
    class zs extends Ps.c {
      setDepthStencilTexture(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(ss, Cs), !ss) return;
        const ts = this._engine,
          ks = this._context,
          os = ss._hardwareTexture;
        if (os && ss._autoMSAAManagement && this._MSAAFramebuffer) {
          const Cs = ts._currentFramebuffer;
          ts._bindUnboundFramebuffer(this._MSAAFramebuffer), ks.framebufferRenderbuffer(ks.FRAMEBUFFER, (0, Os.e)(ss.format) ? ks.DEPTH_STENCIL_ATTACHMENT : ks.DEPTH_ATTACHMENT, ks.RENDERBUFFER, os.getMSAARenderBuffer()), ts._bindUnboundFramebuffer(Cs)
        }
      }
      constructor(ss, Cs, ts, ks, os) {
        super(ss, Cs, ts, ks), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = os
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
          Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Es = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const ss = this._engine,
            Cs = ss._currentFramebuffer,
            ts = this._context;
          ss._bindUnboundFramebuffer(this._framebuffer), ts.framebufferRenderbuffer(ts.FRAMEBUFFER, ts.DEPTH_STENCIL_ATTACHMENT, ts.RENDERBUFFER, null), ts.framebufferRenderbuffer(ts.FRAMEBUFFER, ts.DEPTH_ATTACHMENT, ts.RENDERBUFFER, null), ts.framebufferRenderbuffer(ts.FRAMEBUFFER, ts.STENCIL_ATTACHMENT, ts.RENDERBUFFER, null), ss._bindUnboundFramebuffer(Cs), ts.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(ss, Cs, ts, ks, os, Es)
      }
      shareDepth(ss) {
        super.shareDepth(ss);
        const Cs = this._context,
          ts = this._depthStencilBuffer,
          ks = ss._MSAAFramebuffer || ss._framebuffer,
          os = this._engine;
        ss._depthStencilBuffer && ss._depthStencilBuffer !== ts && Cs.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = ts;
        const Es = ss._generateStencilBuffer ? Cs.DEPTH_STENCIL_ATTACHMENT : Cs.DEPTH_ATTACHMENT;
        os._bindUnboundFramebuffer(ks), Cs.framebufferRenderbuffer(Cs.FRAMEBUFFER, Es, Cs.RENDERBUFFER, ts), os._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const os = ss._hardwareTexture;
        if (!os) return;
        const Es = this._framebuffer,
          Ps = this._engine,
          Os = Ps._currentFramebuffer;
        let zs;
        if (Ps._bindUnboundFramebuffer(Es), Ps.LH > 1) {
          const Es = this._context;
          zs = Es["COLOR_ATTACHMENT" + Cs], ss.is2DArray || ss.is3D ? (ts = ts ?? this.layerIndices?.[Cs] ?? 0, Es.framebufferTextureLayer(Es.FRAMEBUFFER, zs, os.underlyingResource, ks, ts)) : ss.isCube ? (ts = ts ?? this.faceIndices?.[Cs] ?? 0, Es.framebufferTexture2D(Es.FRAMEBUFFER, zs, Es.TEXTURE_CUBE_MAP_POSITIVE_X + ts, os.underlyingResource, ks)) : Es.framebufferTexture2D(Es.FRAMEBUFFER, zs, Es.TEXTURE_2D, os.underlyingResource, ks)
        } else {
          const ss = this._context;
          zs = ss["COLOR_ATTACHMENT" + Cs + "_WEBGL"];
          const Es = void 0 !== ts ? ss.TEXTURE_CUBE_MAP_POSITIVE_X + ts : ss.TEXTURE_2D;
          ss.framebufferTexture2D(ss.FRAMEBUFFER, zs, Es, os.underlyingResource, ks)
        }
        if (ss._autoMSAAManagement && this._MSAAFramebuffer) {
          const ss = this._context;
          Ps._bindUnboundFramebuffer(this._MSAAFramebuffer), ss.framebufferRenderbuffer(ss.FRAMEBUFFER, zs, ss.RENDERBUFFER, os.getMSAARenderBuffer())
        }
        Ps._bindUnboundFramebuffer(Os)
      }
      setTexture(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(ss, Cs, ts), this._bindTextureRenderTarget(ss, Cs)
      }
      setLayerAndFaceIndices(ss, Cs) {
        if (super.setLayerAndFaceIndices(ss, Cs), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const ts = this._attachments?.length ?? this.textures.length;
        for (let ks = 0; ks < ts; ks++) {
          const ss = this.textures[ks];
          ss && (ss.is2DArray || ss.is3D ? this._bindTextureRenderTarget(ss, ks, this.layerIndices[ks]) : ss.isCube ? this._bindTextureRenderTarget(ss, ks, this.faceIndices[ks]) : this._bindTextureRenderTarget(ss, ks))
        }
      }
      setLayerAndFaceIndex() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(ss, Cs, ts), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const ks = this.textures[ss];
        ks.is2DArray || ks.is3D ? this._bindTextureRenderTarget(this.textures[ss], ss, this.layerIndices[ss]) : ks.isCube && this._bindTextureRenderTarget(this.textures[ss], ss, this.faceIndices[ss])
      }
      resolveMSAATextures() {
        const ss = this._engine,
          Cs = ss._currentFramebuffer;
        ss._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), ss._bindUnboundFramebuffer(Cs)
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const Cs = this._context;
        ss || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (Cs.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (Cs.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (Cs.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(ss)
      }
    }
    let hs = !1;
    hs || (hs = !0, Es.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(ss, Cs, ts) {
      const ks = new zs(ss, Cs, ts, this, this._gl);
      return this._renderTargetWrapperCache.push(ks), ks
    }, Es.ThinEngine.prototype.createRenderTargetTexture = function(ss, Cs) {
      const ts = this._createHardwareRenderTargetWrapper(!1, !1, ss);
      let ks, os, Es = !0,
        Ps = !1,
        Os = !1,
        zs = 1;
      void 0 !== Cs && "object" === typeof Cs && (Es = Cs.generateDepthBuffer ?? !0, Ps = !!Cs.generateStencilBuffer, Os = !!Cs.noColorAttachment, ks = Cs.colorAttachment, zs = Cs.samples ?? 1, os = Cs.label);
      const hs = ks || (Os ? null : this._createInternalTexture(ss, Cs, !0, 5)),
        ps = ss.width || ss,
        xs = ss.height || ss,
        Ds = this._currentFramebuffer,
        qs = this._gl,
        fs = qs.createFramebuffer();
      if (this._bindUnboundFramebuffer(fs), ts._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ps, Es, ps, xs), !hs || hs.is2DArray || hs.is3D || qs.framebufferTexture2D(qs.FRAMEBUFFER, qs.COLOR_ATTACHMENT0, qs.TEXTURE_2D, hs._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(Ds), ts.label = os ?? "RenderTargetWrapper", ts._framebuffer = fs, ts._generateDepthBuffer = Es, ts._generateStencilBuffer = Ps, ts.setTextures(hs), ks) {
        if (ts._samples = ks.samples, ks.samples > 1) {
          const ss = ks._hardwareTexture.getMSAARenderBuffer(0);
          ts._MSAAFramebuffer = qs.createFramebuffer(), this._bindUnboundFramebuffer(ts._MSAAFramebuffer), qs.framebufferRenderbuffer(qs.FRAMEBUFFER, qs.COLOR_ATTACHMENT0, qs.RENDERBUFFER, ss), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(ts, zs);
      return ts
    }, Es.ThinEngine.prototype._createDepthStencilTexture = function(ss, Cs, ts) {
      const Es = this._gl,
        Ps = ss.layers || 0,
        zs = ss.depth || 0;
      let hs = Es.TEXTURE_2D;
      0 !== Ps ? hs = Es.TEXTURE_2D_ARRAY : 0 !== zs && (hs = Es.TEXTURE_3D);
      const ps = new ks.e(this, 12);
      if (ps.label = Cs.label, !this._caps.depthTextureExtension) return os.e.Error("Depth texture is not supported by your browser or hardware."), ps;
      const xs = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...Cs
      };
      if (this._bindTextureDirectly(hs, ps, !0), this._setupDepthStencilTexture(ps, ss, 0 !== xs.comparisonFunction && xs.bilinearFiltering, xs.comparisonFunction, xs.samples), void 0 !== xs.depthTextureFormat) {
        if (15 !== xs.depthTextureFormat && 16 !== xs.depthTextureFormat && 17 !== xs.depthTextureFormat && 13 !== xs.depthTextureFormat && 14 !== xs.depthTextureFormat && 18 !== xs.depthTextureFormat) return os.e.Error(`Depth texture ${xs.depthTextureFormat} format is not supported.`), ps;
        ps.format = xs.depthTextureFormat
      } else ps.format = xs.generateStencil ? 13 : 16;
      const Ds = (0, Os.e)(ps.format),
        qs = this._getWebGLTextureTypeFromDepthTextureFormat(ps.format),
        fs = Ds ? Es.DEPTH_STENCIL : Es.DEPTH_COMPONENT,
        Hs = this._getInternalFormatFromDepthTextureFormat(ps.format, !0, Ds);
      return ps.is2DArray ? Es.texImage3D(hs, 0, Hs, ps.width, ps.height, Ps, 0, fs, qs, null) : ps.is3D ? Es.texImage3D(hs, 0, Hs, ps.width, ps.height, zs, 0, fs, qs, null) : Es.texImage2D(hs, 0, Hs, ps.width, ps.height, 0, fs, qs, null), this._bindTextureDirectly(hs, null), this._internalTexturesCache.push(ps), ts._depthStencilBuffer && (Es.deleteRenderbuffer(ts._depthStencilBuffer), ts._depthStencilBuffer = null), this._bindUnboundFramebuffer(ts._MSAAFramebuffer ?? ts._framebuffer), ts._generateStencilBuffer = Ds, ts._depthStencilTextureWithStencil = Ds, ts._depthStencilBuffer = this._setupFramebufferDepthAttachments(ts._generateStencilBuffer, ts._generateDepthBuffer, ts.width, ts.height, ts.samples, ps.format), this._bindUnboundFramebuffer(null), ps
    }, Es.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(ss, Cs) {
      if (this.LH < 2 || !ss) return 1;
      if (ss.samples === Cs) return Cs;
      const ts = this._gl;
      Cs = Math.min(Cs, this.getCaps().maxMSAASamples), ss._depthStencilBuffer && (ts.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = null), ss._MSAAFramebuffer && (ts.deleteFramebuffer(ss._MSAAFramebuffer), ss._MSAAFramebuffer = null);
      const ks = ss.texture?._hardwareTexture;
      if (ks?.releaseMSAARenderBuffers(), ss.texture && Cs > 1 && "function" === typeof ts.renderbufferStorageMultisample) {
        const os = ts.createFramebuffer();
        if (!os) throw new Error("Unable to create multi sampled framebuffer");
        ss._MSAAFramebuffer = os, this._bindUnboundFramebuffer(ss._MSAAFramebuffer);
        const Es = this._createRenderBuffer(ss.texture.width, ss.texture.height, Cs, -1, this._getRGBABufferInternalSizedFormat(ss.texture.type, ss.texture.format, ss.texture._useSRGBBuffer), ts.COLOR_ATTACHMENT0, !1);
        if (!Es) throw new Error("Unable to create multi sampled framebuffer");
        ks?.addMSAARenderBuffer(Es)
      }
      this._bindUnboundFramebuffer(ss._MSAAFramebuffer ?? ss._framebuffer), ss.texture && (ss.texture.samples = Cs), ss._samples = Cs;
      const os = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
      return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, Cs, os), this._bindUnboundFramebuffer(null), Cs
    }, Es.ThinEngine.prototype._setupDepthStencilTexture = function(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const Es = Cs.width ?? Cs,
        Ps = Cs.height ?? Cs,
        Os = Cs.layers || 0,
        zs = Cs.depth || 0;
      ss.baseWidth = Es, ss.baseHeight = Ps, ss.width = Es, ss.height = Ps, ss.is2DArray = Os > 0, ss.depth = Os || zs, ss.isReady = !0, ss.samples = os, ss.generateMipMaps = !1, ss.samplingMode = ts ? 2 : 1, ss.type = 0, ss._comparisonFunction = ks;
      const hs = this._gl,
        ps = this._getTextureTarget(ss),
        xs = this._getSamplingParameters(ss.samplingMode, !1);
      hs.texParameteri(ps, hs.TEXTURE_MAG_FILTER, xs.mag), hs.texParameteri(ps, hs.TEXTURE_MIN_FILTER, xs.min), hs.texParameteri(ps, hs.TEXTURE_WRAP_S, hs.CLAMP_TO_EDGE), hs.texParameteri(ps, hs.TEXTURE_WRAP_T, hs.CLAMP_TO_EDGE), this.LH > 1 && (0 === ks ? (hs.texParameteri(ps, hs.TEXTURE_COMPARE_FUNC, 515), hs.texParameteri(ps, hs.TEXTURE_COMPARE_MODE, hs.NONE)) : (hs.texParameteri(ps, hs.TEXTURE_COMPARE_FUNC, ks), hs.texParameteri(ps, hs.TEXTURE_COMPARE_MODE, hs.COMPARE_REF_TO_TEXTURE)))
    })
  },
  43406: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks.d
    });
    var ks = ts(43408);
    (0, ts(43546).b)();
    var os = ts(43433);
    let Es = !1;
    ! function() {
      if (Es) return;
      Es = !0;
      const ss = new WeakMap,
        Cs = new WeakMap,
        ts = new WeakMap,
        ks = new WeakMap;
      os.ThinEngine.prototype.getAlphaToCoverage = function() {
        return ss.get(this) ?? !1
      }, os.ThinEngine.prototype.setAlphaToCoverage = function(ts) {
        (ss.get(this) !== ts || this._gl && Cs.get(this) !== this._gl) && (ss.set(this, ts), this._gl && (ts ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), Cs.set(this, this._gl)))
      }, Object.defineProperty(os.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (ks.get(this) !== this._gl && (ts.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), ks.set(this, this._gl)), ts.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var Ps = ts(43417),
      Os = ts(41872),
      zs = ts(43524);
    let hs = !1;
    ! function() {
      function ss(ss, Cs, ts, ks) {
        let os, Es = 1;
        1 === ks ? os = new Float32Array(Cs * ts * 4) : 2 === ks ? (os = new Uint16Array(Cs * ts * 4), Es = 15360) : os = 7 === ks ? new Uint32Array(Cs * ts * 4) : new Uint8Array(Cs * ts * 4);
        for (let Ps = 0; Ps < Cs; Ps++)
          for (let ks = 0; ks < ts; ks++) {
            const ts = 3 * (ks * Cs + Ps),
              Os = 4 * (ks * Cs + Ps);
            os[Os + 0] = ss[ts + 0], os[Os + 1] = ss[ts + 1], os[Os + 2] = ss[ts + 2], os[Os + 3] = Es
          }
        return os
      }

      function Cs(ss) {
        return function(Cs, ts, ks, os, Es, Os, zs, hs) {
          let ps = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            xs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const Ds = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            qs = ss ? 10 : 11,
            fs = new Ps.e(this, qs);
          fs.baseWidth = ts, fs.baseHeight = ks, fs.baseDepth = os, fs.width = ts, fs.height = ks, fs.depth = os, fs.format = Es, fs.type = xs, fs.generateMipMaps = Os, fs.samplingMode = hs, ss ? fs.is3D = !0 : fs.is2DArray = !0, this._doNotHandleContextLost || (fs._bufferView = Cs), ss ? this.updateRawTexture3D(fs, Cs, Es, zs, ps, xs) : this.updateRawTexture2DArray(fs, Cs, Es, zs, ps, xs), this._bindTextureDirectly(Ds, fs, !0);
          const Hs = this._getSamplingParameters(hs, Os);
          return this._gl.texParameteri(Ds, this._gl.TEXTURE_MAG_FILTER, Hs.mag), this._gl.texParameteri(Ds, this._gl.TEXTURE_MIN_FILTER, Hs.min), Os && this._gl.generateMipmap(Ds), this._bindTextureDirectly(Ds, null), this._internalTexturesCache.push(fs), fs
        }
      }

      function ts(ss) {
        return function(Cs, ts, ks, os) {
          let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Os = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            zs = this._getWebGLTextureType(Ps),
            hs = this._getInternalFormat(ks),
            ps = this._getRGBABufferInternalSizedFormat(Ps, ks);
          this._bindTextureDirectly(Os, Cs, !0), this._unpackFlipY(void 0 === os || !!os), this._doNotHandleContextLost || (Cs._bufferView = ts, Cs.format = ks, Cs.invertY = os, Cs._compression = Es), Cs.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Es && ts ? this._gl.compressedTexImage3D(Os, 0, this.getCaps().s3tc[Es], Cs.width, Cs.height, Cs.depth, 0, ts) : this._gl.texImage3D(Os, 0, ps, Cs.width, Cs.height, Cs.depth, 0, hs, zs, ts), Cs.generateMipMaps && this._gl.generateMipmap(Os), this._bindTextureDirectly(Os, null), Cs.isReady = !0
        }
      }
      hs || (hs = !0, os.ThinEngine.prototype.updateRawTexture = function(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!ss) return;
        const Os = this._getRGBABufferInternalSizedFormat(Es, ts, Ps),
          zs = this._getInternalFormat(ts),
          hs = this._getWebGLTextureType(Es);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === ks || !!ks), this._doNotHandleContextLost || (ss._bufferView = Cs, ss.format = ts, ss.type = Es, ss.invertY = ks, ss._compression = os), ss.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), os && Cs ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[os], ss.width, ss.height, 0, Cs) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, Os, ss.width, ss.height, 0, zs, hs, Cs), ss.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), ss.isReady = !0
      }, os.ThinEngine.prototype.createRawTexture = function(ss, Cs, ts, ks, os, Es, Os) {
        let zs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          hs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          ps = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const xs = new Ps.e(this, 3);
        xs.baseWidth = Cs, xs.baseHeight = ts, xs.width = Cs, xs.height = ts, xs.format = ks, xs.generateMipMaps = os, xs.samplingMode = Os, xs.invertY = Es, xs._compression = zs, xs.type = hs, xs._useSRGBBuffer = this._getUseSRGBBuffer(ps, !os), this._doNotHandleContextLost || (xs._bufferView = ss), this.updateRawTexture(xs, ss, ks, Es, zs, hs, xs._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, xs, !0);
        const Ds = this._getSamplingParameters(Os, os);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, Ds.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, Ds.min), os && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(xs), xs
      }, os.ThinEngine.prototype.createRawCubeTexture = function(ss, Cs, ts, ks, os, Es, hs) {
        let ps = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const xs = this._gl,
          Ds = new Ps.e(this, 8);
        Ds.isCube = !0, Ds.format = ts, Ds.type = ks, this._doNotHandleContextLost || (Ds._bufferViewArray = ss);
        const qs = this._getWebGLTextureType(ks);
        let fs = this._getInternalFormat(ts);
        fs === xs.RGB && (fs = xs.RGBA), qs !== xs.FLOAT || this._caps.textureFloatLinearFiltering ? qs !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? qs !== xs.FLOAT || this._caps.textureFloatRender ? qs !== xs.HALF_FLOAT || this._caps.colorBufferFloat || (os = !1, Os.e.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (os = !1, Os.e.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (os = !1, hs = 1, Os.e.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (os = !1, hs = 1, Os.e.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const Hs = Cs,
          Ts = Hs;
        Ds.width = Hs, Ds.height = Ts, Ds.invertY = Es, Ds._compression = ps;
        if (!this.needPOTTextures || (0, zs.h)(Ds.width) && (0, zs.h)(Ds.height) || (os = !1), ss) this.updateRawCubeTexture(Ds, ss, ts, ks, Es, ps);
        else {
          const ss = this._getRGBABufferInternalSizedFormat(ks),
            Cs = 0;
          this._bindTextureDirectly(xs.TEXTURE_CUBE_MAP, Ds, !0);
          for (let ts = 0; ts < 6; ts++) ps ? xs.compressedTexImage2D(xs.TEXTURE_CUBE_MAP_POSITIVE_X + ts, Cs, this.getCaps().s3tc[ps], Ds.width, Ds.height, 0, void 0) : xs.texImage2D(xs.TEXTURE_CUBE_MAP_POSITIVE_X + ts, Cs, ss, Ds.width, Ds.height, 0, fs, qs, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, Ds, !0), ss && os && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const Ms = this._getSamplingParameters(hs, os);
        return xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_MAG_FILTER, Ms.mag), xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_MIN_FILTER, Ms.min), xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_WRAP_S, xs.CLAMP_TO_EDGE), xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_WRAP_T, xs.CLAMP_TO_EDGE), this._bindTextureDirectly(xs.TEXTURE_CUBE_MAP, null), Ds.generateMipMaps = os, Ds.samplingMode = hs, Ds.isReady = !0, Ds
      }, os.ThinEngine.prototype.updateRawCubeTexture = function(Cs, ts, ks, os, Es) {
        let Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        Cs._bufferViewArray = ts, Cs.format = ks, Cs.type = os, Cs.invertY = Es, Cs._compression = Ps;
        const hs = this._gl,
          ps = this._getWebGLTextureType(os);
        let xs = this._getInternalFormat(ks);
        const Ds = this._getRGBABufferInternalSizedFormat(os);
        let qs = !1;
        xs === hs.RGB && (xs = hs.RGBA, qs = !0), this._bindTextureDirectly(hs.TEXTURE_CUBE_MAP, Cs, !0), this._unpackFlipY(void 0 === Es || !!Es), Cs.width % 4 !== 0 && hs.pixelStorei(hs.UNPACK_ALIGNMENT, 1);
        for (let zs = 0; zs < 6; zs++) {
          let ks = ts[zs];
          Ps ? hs.compressedTexImage2D(hs.TEXTURE_CUBE_MAP_POSITIVE_X + zs, Os, this.getCaps().s3tc[Ps], Cs.width, Cs.height, 0, ks) : (qs && (ks = ss(ks, Cs.width, Cs.height, os)), hs.texImage2D(hs.TEXTURE_CUBE_MAP_POSITIVE_X + zs, Os, Ds, Cs.width, Cs.height, 0, xs, ps, ks))
        }(!this.needPOTTextures || (0, zs.h)(Cs.width) && (0, zs.h)(Cs.height)) && Cs.generateMipMaps && 0 === Os && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Cs.isReady = !0
      }, os.ThinEngine.prototype.createRawCubeTextureFromUrl = function(Cs, ts, ks, os, Es, Ps, Os, zs) {
        let hs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          ps = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          xs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          Ds = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const qs = this._gl,
          fs = this.createRawCubeTexture(null, ks, os, Es, !Ps, Ds, xs, null);
        ts?.addPendingData(fs), fs.url = Cs, fs.isReady = !1, this._internalTexturesCache.push(fs);
        const Hs = (ss, Cs) => {
            ts?.removePendingData(fs), ps && ps(ss ? ss.status + " " + ss.statusText : "Failed to parse texture data", Cs)
          },
          Ts = async Cs => {
            if (!fs._hardwareTexture) return;
            const ks = Os(Cs);
            if (!ks) return;
            const Ps = ks instanceof Promise ? await ks : ks,
              ps = fs.width;
            if (zs) {
              const Cs = this._getWebGLTextureType(Es);
              let ts = this._getInternalFormat(os);
              const ks = this._getRGBABufferInternalSizedFormat(Es);
              let Os = !1;
              ts === qs.RGB && (ts = qs.RGBA, Os = !0), this._bindTextureDirectly(qs.TEXTURE_CUBE_MAP, fs, !0), this._unpackFlipY(!1);
              const hs = zs(Ps);
              for (let os = 0; os < hs.length; os++) {
                const Ps = ps >> os;
                for (let zs = 0; zs < 6; zs++) {
                  let ps = hs[os][zs];
                  Os && (ps = ss(ps, Ps, Ps, Es)), qs.texImage2D(zs, os, ks, Ps, Ps, 0, ts, Cs, ps)
                }
              }
              this._bindTextureDirectly(qs.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(fs, Ps, os, Es, Ds);
            fs.isReady = !0, ts?.removePendingData(fs), fs.onLoadedObservable.notifyObservers(fs), fs.onLoadedObservable.clear(), hs && hs()
          };
        return this._loadFile(Cs, (ss => {
          Ts(ss).catch((ss => {
            Hs(void 0, ss)
          }))
        }), void 0, ts?.offlineProvider, !0, Hs), fs
      }, os.ThinEngine.prototype.createRawTexture2DArray = Cs(!1), os.ThinEngine.prototype.createRawTexture3D = Cs(!0), os.ThinEngine.prototype.updateRawTexture2DArray = ts(!1), os.ThinEngine.prototype.updateRawTexture3D = ts(!0))
    }();
    var ps = ts(43463);
    let xs = !1;
    xs || (xs = !0, os.ThinEngine.prototype._readTexturePixelsSync = function(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ps = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Os = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        zs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        hs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const xs = this._gl;
      if (!xs) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const ss = xs.createFramebuffer();
        if (!ss) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = ss
      }
      xs.bindFramebuffer(xs.FRAMEBUFFER, this._dummyFramebuffer), ks > -1 && (ss.is2DArray || ss.is3D) ? xs.framebufferTextureLayer(xs.FRAMEBUFFER, xs.COLOR_ATTACHMENT0, ss._hardwareTexture?.underlyingResource, os, ks) : ks > -1 ? xs.framebufferTexture2D(xs.FRAMEBUFFER, xs.COLOR_ATTACHMENT0, xs.TEXTURE_CUBE_MAP_POSITIVE_X + ks, ss._hardwareTexture?.underlyingResource, os) : xs.framebufferTexture2D(xs.FRAMEBUFFER, xs.COLOR_ATTACHMENT0, xs.TEXTURE_2D, ss._hardwareTexture?.underlyingResource, os);
      let Ds = void 0 !== ss.type ? this._getWebGLTextureType(ss.type) : xs.UNSIGNED_BYTE;
      return Os ? Es || (Es = (0, ps.m)(ss.type, 4 * Cs * ts)) : Ds === xs.UNSIGNED_BYTE ? (Es || (Es = new Uint8Array(4 * Cs * ts)), Ds = xs.UNSIGNED_BYTE) : (Es || (Es = new Float32Array(4 * Cs * ts)), Ds = xs.FLOAT), Ps && this.flushFramebuffer(), xs.readPixels(zs, hs, Cs, ts, xs.RGBA, Ds, Es), xs.bindFramebuffer(xs.FRAMEBUFFER, this._currentFramebuffer), Es
    }, os.ThinEngine.prototype._readTexturePixels = function(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ps = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Os = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        zs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        hs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs))
    }), (0, ts(43550).e)();
    let Ds = !1;
    Ds || (Ds = !0, os.ThinEngine.prototype._createDepthStencilCubeTexture = function(ss, Cs) {
      const ts = new Ps.e(this, 12);
      if (ts.isCube = !0, 1 === this.LH) return Os.e.Error("Depth cube texture is not supported by WebGL 1."), ts;
      const ks = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...Cs
        },
        os = this._gl;
      this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, ts, !0), this._setupDepthStencilTexture(ts, ss, ks.bilinearFiltering, ks.comparisonFunction);
      for (let Es = 0; Es < 6; Es++) ks.generateStencil ? os.texImage2D(os.TEXTURE_CUBE_MAP_POSITIVE_X + Es, 0, os.DEPTH24_STENCIL8, ss, ss, 0, os.DEPTH_STENCIL, os.UNSIGNED_INT_24_8, null) : os.texImage2D(os.TEXTURE_CUBE_MAP_POSITIVE_X + Es, 0, os.DEPTH_COMPONENT24, ss, ss, 0, os.DEPTH_COMPONENT, os.UNSIGNED_INT, null);
      return this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(ts), ts
    }, os.ThinEngine.prototype._setCubeMapTextureParams = function(ss, Cs, ts) {
      const ks = this._gl;
      ks.texParameteri(ks.TEXTURE_CUBE_MAP, ks.TEXTURE_MAG_FILTER, ks.LINEAR), ks.texParameteri(ks.TEXTURE_CUBE_MAP, ks.TEXTURE_MIN_FILTER, Cs ? ks.LINEAR_MIPMAP_LINEAR : ks.LINEAR), ks.texParameteri(ks.TEXTURE_CUBE_MAP, ks.TEXTURE_WRAP_S, ks.CLAMP_TO_EDGE), ks.texParameteri(ks.TEXTURE_CUBE_MAP, ks.TEXTURE_WRAP_T, ks.CLAMP_TO_EDGE), ss.samplingMode = Cs ? 3 : 2, Cs && this.getCaps().textureMaxLevel && void 0 !== ts && ts > 0 && (ks.texParameteri(ks.TEXTURE_CUBE_MAP, ks.TEXTURE_MAX_LEVEL, ts), ss._maxLodLevel = ts), this._bindTextureDirectly(ks.TEXTURE_CUBE_MAP, null)
    }, os.ThinEngine.prototype.createCubeTexture = function(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ps = arguments.length > 6 ? arguments[6] : void 0,
        hs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        ps = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        xs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        Ds = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        qs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        fs = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        Hs = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const Ts = this._gl;
      return this.createCubeTextureBase(ss, Cs, ts, !!ks, os, Es, Ps, hs, ps, xs, Ds, qs, (ss => this._bindTextureDirectly(Ts.TEXTURE_CUBE_MAP, ss, !0)), ((ss, Cs) => {
        const ts = this.needPOTTextures ? (0, zs.e)(Cs[0].width, this._caps.maxCubemapTextureSize) : Cs[0].width,
          Es = ts,
          hs = [Ts.TEXTURE_CUBE_MAP_POSITIVE_X, Ts.TEXTURE_CUBE_MAP_POSITIVE_Y, Ts.TEXTURE_CUBE_MAP_POSITIVE_Z, Ts.TEXTURE_CUBE_MAP_NEGATIVE_X, Ts.TEXTURE_CUBE_MAP_NEGATIVE_Y, Ts.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(Ts.TEXTURE_CUBE_MAP, ss, !0), this._unpackFlipY(!1);
        const ps = Ps ? this._getInternalFormat(Ps, ss._useSRGBBuffer) : ss._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : Ts.RGBA;
        let xs = Ps ? this._getInternalFormat(Ps) : Ts.RGBA;
        ss._useSRGBBuffer && 1 === this.LH && (xs = ps);
        for (let ks = 0; ks < hs.length; ks++)
          if (Cs[ks].width !== ts || Cs[ks].height !== Es) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Os.e.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = ts, this._workingCanvas.height = Es, this._workingContext.drawImage(Cs[ks], 0, 0, Cs[ks].width, Cs[ks].height, 0, 0, ts, Es), Ts.texImage2D(hs[ks], 0, ps, xs, Ts.UNSIGNED_BYTE, this._workingCanvas)
          } else Ts.texImage2D(hs[ks], 0, ps, xs, Ts.UNSIGNED_BYTE, Cs[ks]);
        ks || Ts.generateMipmap(Ts.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(ss, !ks), ss.width = ts, ss.height = Es, ss.isReady = !0, Ps && (ss.format = Ps), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear(), os && os()
      }), !!fs, Hs)
    }, os.ThinEngine.prototype.generateMipMapsForCubemap = function(ss) {
      let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss.generateMipMaps) {
        const ts = this._gl;
        this._bindTextureDirectly(ts.TEXTURE_CUBE_MAP, ss, !0), ts.generateMipmap(ts.TEXTURE_CUBE_MAP), Cs && this._bindTextureDirectly(ts.TEXTURE_CUBE_MAP, null)
      }
    });
    ts(43558);
    let qs = !1;
    qs || (qs = !0, os.ThinEngine.prototype.setDepthStencilTexture = function(ss, Cs, ts, ks) {
      void 0 !== ss && (Cs && (this._boundUniforms[ss] = Cs), ts && ts.depthStencilTexture ? this._setTexture(ss, ts, !1, !0, ks) : this._setTexture(ss, null, void 0, void 0, ks))
    });
    let fs = !1;
    fs || (fs = !0, os.ThinEngine.prototype.createRenderTargetCubeTexture = function(ss, Cs) {
      const ts = this._createHardwareRenderTargetWrapper(!1, !0, ss),
        ks = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...Cs
        };
      ks.generateStencilBuffer = ks.generateDepthBuffer && ks.generateStencilBuffer, (1 !== ks.type || this._caps.textureFloatLinearFiltering) && (2 !== ks.type || this._caps.textureHalfFloatLinearFiltering) || (ks.samplingMode = 1);
      const os = this._gl,
        Es = new Ps.e(this, 5);
      this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, Es, !0);
      const zs = this._getSamplingParameters(ks.samplingMode, ks.generateMipMaps);
      1 !== ks.type || this._caps.textureFloat || (ks.type = 0, Os.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), os.texParameteri(os.TEXTURE_CUBE_MAP, os.TEXTURE_MAG_FILTER, zs.mag), os.texParameteri(os.TEXTURE_CUBE_MAP, os.TEXTURE_MIN_FILTER, zs.min), os.texParameteri(os.TEXTURE_CUBE_MAP, os.TEXTURE_WRAP_S, os.CLAMP_TO_EDGE), os.texParameteri(os.TEXTURE_CUBE_MAP, os.TEXTURE_WRAP_T, os.CLAMP_TO_EDGE);
      for (let Ps = 0; Ps < 6; Ps++) os.texImage2D(os.TEXTURE_CUBE_MAP_POSITIVE_X + Ps, 0, this._getRGBABufferInternalSizedFormat(ks.type, ks.format), ss, ss, 0, this._getInternalFormat(ks.format), this._getWebGLTextureType(ks.type), null);
      const hs = os.createFramebuffer();
      return this._bindUnboundFramebuffer(hs), ts._depthStencilBuffer = this._setupFramebufferDepthAttachments(ks.generateStencilBuffer, ks.generateDepthBuffer, ss, ss), ks.generateMipMaps && os.generateMipmap(os.TEXTURE_CUBE_MAP), this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), ts._framebuffer = hs, ts._generateDepthBuffer = ks.generateDepthBuffer, ts._generateStencilBuffer = ks.generateStencilBuffer, Es.width = ss, Es.height = ss, Es.isReady = !0, Es.isCube = !0, Es.samples = 1, Es.generateMipMaps = ks.generateMipMaps, Es.samplingMode = ks.samplingMode, Es.type = ks.type, Es.format = ks.format, this._internalTexturesCache.push(Es), ts.setTextures(Es), ts
    });
    var Hs = ts(43572),
      Ts = ts(43579);
    let Ms = !1;
    Ms || (Ms = !0, os.ThinEngine.prototype.createPrefilteredCubeTexture = function(ss, Cs, ks, os) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        zs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        hs = arguments.length > 6 ? arguments[6] : void 0,
        ps = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        xs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        Ds = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(ss, Cs, null, !1, (async ss => {
        if (!ss) return void(Es && Es(null));
        const zs = ss.texture;
        if (xs ? ss.info.sphericalPolynomial && (zs._sphericalPolynomial = ss.info.sphericalPolynomial) : zs._sphericalPolynomial = zs._sphericalPolynomial ?? new Hs.e, zs._source = 9, this.getCaps().textureLOD) return void(Es && Es(zs));
        const hs = this._gl,
          ps = ss.width;
        if (!ps) return;
        const {
          DDSTools: Ds
        } = await ts.e(658).then((() => ts(56649))), qs = [];
        for (let ts = 0; ts < 3; ts++) {
          const Es = 1 - ts / 2,
            xs = os,
            fs = Math.log2(ps) * ks + os,
            Hs = xs + (fs - xs) * Es,
            Ms = Math.round(Math.min(Math.max(Hs, 0), fs)),
            ws = new Ps.e(this, 2);
          if (ws.type = zs.type, ws.format = zs.format, ws.width = Math.pow(2, Math.max(Math.log2(ps) - Ms, 0)), ws.height = ws.width, ws.isCube = !0, ws._cachedWrapU = 0, ws._cachedWrapV = 0, this._bindTextureDirectly(hs.TEXTURE_CUBE_MAP, ws, !0), ws.samplingMode = 2, hs.texParameteri(hs.TEXTURE_CUBE_MAP, hs.TEXTURE_MAG_FILTER, hs.LINEAR), hs.texParameteri(hs.TEXTURE_CUBE_MAP, hs.TEXTURE_MIN_FILTER, hs.LINEAR), hs.texParameteri(hs.TEXTURE_CUBE_MAP, hs.TEXTURE_WRAP_S, hs.CLAMP_TO_EDGE), hs.texParameteri(hs.TEXTURE_CUBE_MAP, hs.TEXTURE_WRAP_T, hs.CLAMP_TO_EDGE), ss.isDDS) {
            const Cs = ss.info,
              ts = ss.data;
            this._unpackFlipY(Cs.isCompressed), Ds.UploadDDSLevels(this, ws, ts, Cs, !0, 6, Ms)
          } else Os.e.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(hs.TEXTURE_CUBE_MAP, null);
          const Xs = new Ts.c(Cs);
          Xs._isCube = !0, Xs._texture = ws, ws.isReady = !0, qs.push(Xs)
        }
        zs._lodTextureHigh = qs[2], zs._lodTextureMid = qs[1], zs._lodTextureLow = qs[0], Es && Es(zs)
      }), zs, hs, ps, xs, ks, os, null, void 0, !1, Ds)
    });
    var ws = ts(43511);
    let Xs = !1;
    Xs || (Xs = !0, os.ThinEngine.prototype.createUniformBuffer = function(ss, Cs) {
      const ts = this._gl.createBuffer();
      if (!ts) throw new Error("Unable to create uniform buffer");
      const ks = new ws.b(ts);
      return this.bindUniformBuffer(ks), ss instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ss, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ss), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), ks.references = 1, ks
    }, os.ThinEngine.prototype.createDynamicUniformBuffer = function(ss, Cs) {
      const ts = this._gl.createBuffer();
      if (!ts) throw new Error("Unable to create dynamic uniform buffer");
      const ks = new ws.b(ts);
      return this.bindUniformBuffer(ks), ss instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ss, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ss), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), ks.references = 1, ks
    }, os.ThinEngine.prototype.updateUniformBuffer = function(ss, Cs, ts, ks) {
      this.bindUniformBuffer(ss), void 0 === ts && (ts = 0), void 0 === ks ? Cs instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, ts, Cs) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, ts, new Float32Array(Cs)) : Cs instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, Cs.subarray(ts, ts + ks)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(Cs).subarray(ts, ts + ks)), this.bindUniformBuffer(null)
    }, os.ThinEngine.prototype.bindUniformBuffer = function(ss) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, ss ? ss.underlyingResource : null)
    }, os.ThinEngine.prototype.bindUniformBufferBase = function(ss, Cs, ts) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, Cs, ss ? ss.underlyingResource : null)
    }, os.ThinEngine.prototype.bindUniformBlock = function(ss, Cs, ts) {
      const ks = ss.program,
        os = this._gl.getUniformBlockIndex(ks, Cs);
      4294967295 !== os && this._gl.uniformBlockBinding(ks, os, ts)
    });
    var As = ts(43456),
      Ss = ts(43484);
    let us = !1;
    us || (us = !0, Ss.d.prototype.displayLoadingUI = function() {
      if (!(0, As.h)()) return;
      const ss = this.loadingScreen;
      ss && ss.displayLoadingUI()
    }, Ss.d.prototype.hideLoadingUI = function() {
      if (!(0, As.h)()) return;
      const ss = this._loadingScreen;
      ss && ss.hideLoadingUI()
    }, Object.defineProperty(Ss.d.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = Ss.d.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(ss) {
        this._loadingScreen = ss
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(Ss.d.prototype, "loadingUIText", {
      set: function(ss) {
        this.loadingScreen.loadingUIText = ss
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(Ss.d.prototype, "loadingUIBackgroundColor", {
      set: function(ss) {
        this.loadingScreen.loadingUIBackgroundColor = ss
      },
      enumerable: !0,
      configurable: !0
    })), (0, ts(43541).b)();
    let ns = !1;
    ns || (ns = !0, Ss.d.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, Ss.d.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, Ss.d.prototype.setDepthFunction = function(ss) {
      this._depthCullingState.depthFunc = ss
    }, Ss.d.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, Ss.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, Ss.d.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, Ss.d.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, Ss.d.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, Ss.d.prototype.setDepthWrite = function(ss) {
      this._depthCullingState.depthMask = ss
    }, Ss.d.prototype.setAlphaConstants = function(ss, Cs, ts, ks) {
      this._alphaState.setAlphaBlendConstants(ss, Cs, ts, ks)
    }, Ss.d.prototype.getAlphaMode = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[ss]
    }, Ss.d.prototype.getAlphaEquation = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[ss]
    });
    let vs = !1;
    vs || (vs = !0, Ss.d.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, Ss.d.prototype.setStencilBuffer = function(ss) {
      this._stencilState.stencilTest = ss
    }, Ss.d.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, Ss.d.prototype.setStencilMask = function(ss) {
      this._stencilState.stencilMask = ss
    }, Ss.d.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, Ss.d.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, Ss.d.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, Ss.d.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, Ss.d.prototype.setStencilFunction = function(ss) {
      this._stencilState.stencilFunc = ss
    }, Ss.d.prototype.setStencilBackFunction = function(ss) {
      this._stencilState.stencilBackFunc = ss
    }, Ss.d.prototype.setStencilFunctionReference = function(ss) {
      this._stencilState.stencilFuncRef = ss
    }, Ss.d.prototype.setStencilFunctionMask = function(ss) {
      this._stencilState.stencilFuncMask = ss
    }, Ss.d.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, Ss.d.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, Ss.d.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, Ss.d.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, Ss.d.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, Ss.d.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, Ss.d.prototype.setStencilOperationFail = function(ss) {
      this._stencilState.stencilOpStencilFail = ss
    }, Ss.d.prototype.setStencilBackOperationFail = function(ss) {
      this._stencilState.stencilBackOpStencilFail = ss
    }, Ss.d.prototype.setStencilOperationDepthFail = function(ss) {
      this._stencilState.stencilOpDepthFail = ss
    }, Ss.d.prototype.setStencilBackOperationDepthFail = function(ss) {
      this._stencilState.stencilBackOpDepthFail = ss
    }, Ss.d.prototype.setStencilOperationPass = function(ss) {
      this._stencilState.stencilOpStencilDepthPass = ss
    }, Ss.d.prototype.setStencilBackOperationPass = function(ss) {
      this._stencilState.stencilBackOpStencilDepthPass = ss
    }, Ss.d.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, Ss.d.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    ts(43619);
    let ls = !1;
    ls || (ls = !0, Ss.d.prototype.createDepthStencilTexture = function(ss, Cs, ts) {
      if (Cs.isCube) {
        const ts = ss.width || ss;
        return this._createDepthStencilCubeTexture(ts, Cs)
      }
      return this._createDepthStencilTexture(ss, Cs, ts)
    });
    ts(43626), ts(43666);
    let Vs = !1;
    Vs || (Vs = !0, os.ThinEngine.prototype.enableScissor = function(ss, Cs, ts, ks) {
      const os = this._gl;
      os.enable(os.SCISSOR_TEST), os.scissor(ss, Cs, ts, ks)
    }, os.ThinEngine.prototype.disableScissor = function() {
      const ss = this._gl;
      ss.disable(ss.SCISSOR_TEST)
    })
  },
  43408: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ss
    });
    var ks = ts(43417),
      os = ts(40194),
      Es = ts(43433),
      Ps = ts(43492);
    class Os {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new zs(ss)
      }
      sampleFrame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.b.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const Cs = ss - this._lastFrameTimeMs;
            this._rollingFrameTime.add(Cs)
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
    class zs {
      constructor(ss) {
        this._samples = new Array(ss), this.reset()
      }
      add(ss) {
        let Cs;
        if (this.isSaturated()) {
          const ss = this._samples[this._pos];
          Cs = ss - this.average, this.average -= Cs / (this._sampleCount - 1), this._m2 -= Cs * (ss - this.average)
        } else this._sampleCount++;
        Cs = ss - this.average, this.average += Cs / this._sampleCount, this._m2 += Cs * (ss - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ss, this._pos++, this._pos %= this._samples.length
      }
      history(ss) {
        if (ss >= this._sampleCount || ss >= this._samples.length) return 0;
        const Cs = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(Cs - ss)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(ss) {
        const Cs = this._samples.length;
        return (ss % Cs + Cs) % Cs
      }
    }
    var hs = ts(43511),
      ps = ts(41872),
      xs = ts(43529),
      Ds = ts(43484),
      qs = ts(43456);

    function fs(ss) {
      const Cs = function(ss) {
        if (!(0, qs.d)() || !document.body) return null;
        const Cs = document.createElement("span");
        Cs.textContent = "Hg", Cs.style.font = ss;
        const ts = document.createElement("div");
        ts.style.display = "inline-block", ts.style.width = "1px", ts.style.height = "0px", ts.style.verticalAlign = "bottom";
        const ks = document.createElement("div");
        let os, Es;
        ks.style.whiteSpace = "nowrap", ks.appendChild(Cs), ks.appendChild(ts), document.body.appendChild(ks);
        try {
          Es = ts.getBoundingClientRect().top - Cs.getBoundingClientRect().top, ts.style.verticalAlign = "baseline", os = ts.getBoundingClientRect().top - Cs.getBoundingClientRect().top
        } finally {
          document.body.removeChild(ks)
        }
        const Ps = {
          ascent: os,
          height: Es,
          descent: Es - os
        };
        return Hs(Ps) ? Ps : null
      }(ss);
      if (Cs) return Cs;
      const ts = function(ss) {
        let Cs = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? Cs = new OffscreenCanvas(64, 64) : (0, qs.d)() && "function" === typeof document.createElement && (Cs = document.createElement("canvas"), Cs.width = 64, Cs.height = 64);
          const ts = Cs?.getContext("2d");
          if (!ts) return null;
          ts.font = ss;
          const ks = ts.measureText("Hg"),
            os = Number(ks.actualBoundingBoxAscent ?? ks.fontBoundingBoxAscent),
            Es = Number(ks.actualBoundingBoxDescent ?? ks.fontBoundingBoxDescent),
            Ps = {
              ascent: os,
              height: os + Es,
              descent: Es
            };
          return Hs(Ps) ? Ps : null
        } catch {
          return null
        } finally {
          const ss = Cs;
          "function" === typeof ss?.dispose && ss.dispose()
        }
      }(ss);
      return ts || function(ss) {
        const Cs = Math.max(1, function(ss) {
            const Cs = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(ss || ""));
            return Cs ? Number(Cs[1]) : 16
          }(ss)),
          ts = .8 * Cs,
          ks = .2 * Cs;
        return {
          ascent: ts,
          height: ts + ks,
          descent: ks
        }
      }(ss)
    }

    function Hs(ss) {
      return Number.isFinite(ss.ascent) && Number.isFinite(ss.height) && Number.isFinite(ss.descent) && ss.height > 0
    }

    function Ts(ss) {
      if (ss.requestPointerLock) {
        const Cs = ss.requestPointerLock();
        Cs instanceof Promise ? Cs.then((() => {
          ss.focus()
        })).catch((() => {})) : ss.focus()
      }
    }
    var Ms = ts(43538),
      ws = ts(43478),
      Xs = ts(43541),
      As = ts(43543);
    class Ss extends Es.ThinEngine {
      static get NpmPackage() {
        return Ds.d.NpmPackage
      }
      static get Version() {
        return Ds.d.Version
      }
      static get Instances() {
        return os.e.Instances
      }
      static get LastCreatedEngine() {
        return os.e.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return os.e.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(ss) {
        return Ds.d.DefaultLoadingScreenFactory(ss)
      }
      get _supportsHardwareTextureRescaling() {
        return !!Ss._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, Xs.b)(), (0, As.b)(), super(ss, Cs, ts, ks), this._performanceMonitor = new Os, this._drawCalls = new Ms.b, ss && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(ss) {
        super._sharedInit(ss),
          function(ss, Cs, ts) {
            ss._onCanvasFocus = () => {
              ss.onCanvasFocusObservable.notifyObservers(ss)
            }, ss._onCanvasBlur = () => {
              ss.onCanvasBlurObservable.notifyObservers(ss)
            }, ss._onCanvasContextMenu = Cs => {
              ss.disableContextMenu && Cs.preventDefault()
            }, Cs.addEventListener("focus", ss._onCanvasFocus), Cs.addEventListener("blur", ss._onCanvasBlur), Cs.addEventListener("contextmenu", ss._onCanvasContextMenu), ss._onBlur = () => {
              ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.disable(), ss._windowIsBackground = !0
            }, ss._onFocus = () => {
              ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.enable(), ss._windowIsBackground = !1
            }, ss._onCanvasPointerOut = ts => {
              document.elementFromPoint(ts.clientX, ts.clientY) !== Cs && ss.onCanvasPointerOutObservable.notifyObservers(ts)
            };
            const ks = ss.getHostWindow();
            ks && "function" === typeof ks.addEventListener && (ks.addEventListener("blur", ss._onBlur), ks.addEventListener("focus", ss._onFocus)), Cs.addEventListener("pointerout", ss._onCanvasPointerOut), ts.doNotHandleTouchAction || function(ss) {
              ss && ss.setAttribute && (ss.setAttribute("touch-action", "none"), ss.style.touchAction = "none", ss.style.webkitTapHighlightColor = "transparent")
            }(Cs), !Ds.d.audioEngine && ts.audioEngine && Ds.d.AudioEngineFactory && (Ds.d.audioEngine = Ds.d.AudioEngineFactory(ss.getRenderingCanvas(), ss.getAudioContext(), ss.getAudioDestination())), (0, qs.d)() && (ss._onFullscreenChange = () => {
              ss.isFullscreen = !!document.fullscreenElement, ss.isFullscreen && ss._pointerLockRequested && Cs && Ts(Cs)
            }, document.addEventListener("fullscreenchange", ss._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", ss._onFullscreenChange, !1), ss._onPointerLockChange = () => {
              ss.isPointerLock = document.pointerLockElement === Cs
            }, document.addEventListener("pointerlockchange", ss._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ss._onPointerLockChange, !1)), ss.enableOfflineSupport = void 0 !== Ds.d.OfflineProviderFactory, ss._deterministicLockstep = !!ts.deterministicLockstep, ss._lockstepMaxSteps = ts.lockstepMaxSteps || 0, ss._timeStep = ts.timeStep || 1 / 60
          }(this, ss, this._creationOptions)
      }
      resizeImageBitmap(ss, Cs, ts) {
        return function(ss, Cs, ts, ks) {
          const os = ss.createCanvas(ts, ks).getContext("2d");
          if (!os) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return os.drawImage(Cs, 0, 0), os.getImageData(0, 0, ts, ks).data
        }(this, ss, Cs, ts)
      }
      async _createImageBitmapFromSource(ss, Cs) {
        return await async function(ss, Cs, ts) {
          return await new Promise(((ks, os) => {
            const Es = new Image;
            Es.onload = () => {
              Es.decode().then((() => {
                ss.createImageBitmap(Es, ts).then((ss => {
                  ks(ss)
                }))
              }))
            }, Es.onerror = () => {
              os(`Error loading image ${Es.src}`)
            }, Es.src = Cs
          }))
        }(this, ss, Cs)
      }
      switchFullscreen(ss) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(ss)
      }
      enterFullscreen(ss) {
        this.isFullscreen || (this._pointerLockRequested = ss, this._renderingCanvas && function(ss) {
          const Cs = ss.requestFullscreen || ss.webkitRequestFullscreen;
          Cs && Cs.call(ss)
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
      setDirectViewport(ss, Cs, ts, ks) {
        const os = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(ss, Cs, ts, ks), os
      }
      scissorClear(ss, Cs, ts, ks, os) {
        this.enableScissor(ss, Cs, ts, ks), this.clear(os, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(ss) {
        const Cs = this._gl.getAttachedShaders(ss);
        return Cs ? this._gl.getShaderSource(Cs[0]) : null
      }
      getFragmentShaderSource(ss) {
        const Cs = this._gl.getAttachedShaders(ss);
        return Cs ? this._gl.getShaderSource(Cs[1]) : null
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
        return fs(ss)
      }
      enterPointerlock() {
        this._renderingCanvas && Ts(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      qB() {
        this._measureFps(), super.qB()
      }
      _deletePipelineContext(ss) {
        const Cs = ss;
        Cs && Cs.program && Cs.transformFeedback && (this.deleteTransformFeedback(Cs.transformFeedback), Cs.transformFeedback = null), super._deletePipelineContext(ss)
      }
      createShaderProgram(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        os = os || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const Ps = super.createShaderProgram(ss, Cs, ts, ks, os, Es);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), Ps
      }
      _createShaderProgram(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Es = ks.createProgram();
        if (ss.program = Es, !Es) throw new Error("Unable to create program");
        if (ks.attachShader(Es, Cs), ks.attachShader(Es, ts), this.LH > 1 && os) {
          const Cs = this.createTransformFeedback();
          this.bindTransformFeedback(Cs), this.setTranformFeedbackVaryings(Es, os), ss.transformFeedback = Cs
        }
        return ks.linkProgram(Es), this.LH > 1 && os && this.bindTransformFeedback(null), ss.context = ks, ss.vertexShader = Cs, ss.fragmentShader = ts, ss.isParallelCompiled || this._finalizePipelineContext(ss), Es
      }
      _releaseTexture(ss) {
        super._releaseTexture(ss)
      }
      _releaseRenderTargetWrapper(ss) {
        super._releaseRenderTargetWrapper(ss);
        for (const Cs of this.scenes) {
          for (const ts of Cs.postProcesses) ts._outputTexture === ss && (ts._outputTexture = null);
          for (const ts of Cs.cameras)
            for (const Cs of ts._postProcesses) Cs && Cs._outputTexture === ss && (Cs._outputTexture = null)
        }
      }
      _rescaleTexture(ss, Cs, ts, ks, os) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const Es = this.createRenderTargetTexture({
          width: Cs.width,
          height: Cs.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && Ss._RescalePostProcessFactory && (this._rescalePostProcess = Ss._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const Ps = () => {
              this._rescalePostProcess.onApply = function(Cs) {
                Cs._bindTexture("textureSampler", ss)
              };
              let Ps = ts;
              Ps || (Ps = this.scenes[this.scenes.length - 1]), Ps.postProcessManager.directRender([this._rescalePostProcess], Es, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, Cs, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, ks, 0, 0, Cs.width, Cs.height, 0), this.unBindFramebuffer(Es), Es.dispose(), os && os()
            },
            Os = this._rescalePostProcess.getEffect();
          Os ? Os.executeWhenCompiled(Ps) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((ss => {
            ss.executeWhenCompiled(Ps)
          }))
        }
      }
      wrapWebGLTexture(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Ps = new xs.d(ss, this._gl),
          Os = new ks.e(this, 15, !0);
        return Os._hardwareTexture = Ps, Os.baseWidth = os, Os.baseHeight = Es, Os.width = os, Os.height = Es, Os.isReady = !0, Os.useMipMaps = Cs, this.updateTextureSamplingMode(ts, Os), Os
      }
      updateWrappedWebGLTexture(ss, Cs) {
        if (15 !== ss.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const ks of this._renderTargetWrapperCache)
          if (ks.textures?.includes(ss)) {
            if (ks.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (ks._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } ss._hardwareTexture = new xs.d(Cs, this._gl), ss.isReady = !0, ss._cachedCoordinatesMode = null, ss._cachedWrapU = null, ss._cachedWrapV = null, ss._cachedWrapR = null, ss._cachedAnisotropicFilteringLevel = null;
        for (const ks in this._boundTexturesCache) this._boundTexturesCache[ks] === ss && (this._boundTexturesCache[ks] = null);
        this.updateTextureSamplingMode(ss.samplingMode, ss);
        const ts = this._gl;
        for (const ks of this._renderTargetWrapperCache) {
          if (ks.texture !== ss) continue;
          const os = ks,
            Es = ks.samples,
            Ps = Es > 1;
          os._framebuffer && ts.deleteFramebuffer(os._framebuffer), !Ps && os._depthStencilBuffer && (ts.deleteRenderbuffer(os._depthStencilBuffer), os._depthStencilBuffer = null);
          const Os = this._currentFramebuffer,
            zs = ts.createFramebuffer();
          this._bindUnboundFramebuffer(zs), ts.framebufferTexture2D(ts.FRAMEBUFFER, ts.COLOR_ATTACHMENT0, ts.TEXTURE_2D, Cs, 0), Ps || (os._depthStencilBuffer = this._setupFramebufferDepthAttachments(ks._generateStencilBuffer, ks._generateDepthBuffer, ks.width, ks.height)), this._bindUnboundFramebuffer(Os), os._framebuffer = zs, Ps && (ks._samples = 1, this.updateRenderTargetTextureSampleCount(os, Es))
        }
      }
      _uploadImageToTexture(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const os = this._gl,
          Es = this._getWebGLTextureType(ss.type),
          Ps = this._getInternalFormat(ss.format),
          Os = this._getRGBABufferInternalSizedFormat(ss.type, Ps),
          zs = ss.isCube ? os.TEXTURE_CUBE_MAP : os.TEXTURE_2D;
        this._bindTextureDirectly(zs, ss, !0), this._unpackFlipY(ss.invertY);
        let hs = os.TEXTURE_2D;
        ss.isCube && (hs = os.TEXTURE_CUBE_MAP_POSITIVE_X + ts), os.texImage2D(hs, ks, Os, Ps, Es, Cs), this._bindTextureDirectly(zs, null, !0)
      }
      updateTextureComparisonFunction(ss, Cs) {
        if (1 === this.LH) return void ps.e.Error("WebGL 1 does not support texture comparison.");
        const ts = this._gl;
        ss.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ss, !0), 0 === Cs ? (ts.texParameteri(ts.TEXTURE_CUBE_MAP, ts.TEXTURE_COMPARE_FUNC, 515), ts.texParameteri(ts.TEXTURE_CUBE_MAP, ts.TEXTURE_COMPARE_MODE, ts.NONE)) : (ts.texParameteri(ts.TEXTURE_CUBE_MAP, ts.TEXTURE_COMPARE_FUNC, Cs), ts.texParameteri(ts.TEXTURE_CUBE_MAP, ts.TEXTURE_COMPARE_MODE, ts.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), 0 === Cs ? (ts.texParameteri(ts.TEXTURE_2D, ts.TEXTURE_COMPARE_FUNC, 515), ts.texParameteri(ts.TEXTURE_2D, ts.TEXTURE_COMPARE_MODE, ts.NONE)) : (ts.texParameteri(ts.TEXTURE_2D, ts.TEXTURE_COMPARE_FUNC, Cs), ts.texParameteri(ts.TEXTURE_2D, ts.TEXTURE_COMPARE_MODE, ts.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), ss._comparisonFunction = Cs
      }
      createInstancesBuffer(ss) {
        const Cs = this._gl.createBuffer();
        if (!Cs) throw new Error("Unable to create instance buffer");
        const ts = new hs.b(Cs);
        return ts.capacity = ss, this.bindArrayBuffer(ts), this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, this._gl.DYNAMIC_DRAW), ts.references = 1, ts
      }
      deleteInstancesBuffer(ss) {
        this._gl.deleteBuffer(ss)
      }
      async _clientWaitAsync(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const ks = this._gl;
        return await new Promise(((os, Es) => {
          (0, ws.e)((() => {
            const ts = ks.clientWaitSync(ss, Cs, 0);
            if (ts == ks.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return ts != ks.TIMEOUT_EXPIRED
          }), os, Es, ts)
        }))
      }
      _readPixelsAsync(ss, Cs, ts, ks, os, Es, Ps) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const Os = this._gl,
          zs = Os.createBuffer();
        Os.bindBuffer(Os.PIXEL_PACK_BUFFER, zs), Os.bufferData(Os.PIXEL_PACK_BUFFER, Ps.byteLength, Os.STREAM_READ), Os.readPixels(ss, Cs, ts, ks, os, Es, 0), Os.bindBuffer(Os.PIXEL_PACK_BUFFER, null);
        const hs = Os.fenceSync(Os.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return hs ? (Os.flush(), this._clientWaitAsync(hs, 0, 10).then((() => (Os.deleteSync(hs), Os.bindBuffer(Os.PIXEL_PACK_BUFFER, zs), Os.getBufferSubData(Os.PIXEL_PACK_BUFFER, 0, Ps), Os.bindBuffer(Os.PIXEL_PACK_BUFFER, null), Os.deleteBuffer(zs), Ps)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(ss, Cs) {
            1 === os.e.Instances.length && Ds.d.audioEngine && (Ds.d.audioEngine.dispose(), Ds.d.audioEngine = null);
            const ts = ss.getHostWindow();
            ts && "function" === typeof ts.removeEventListener && (ts.removeEventListener("blur", ss._onBlur), ts.removeEventListener("focus", ss._onFocus)), Cs && (Cs.removeEventListener("focus", ss._onCanvasFocus), Cs.removeEventListener("blur", ss._onCanvasBlur), Cs.removeEventListener("pointerout", ss._onCanvasPointerOut), Cs.removeEventListener("contextmenu", ss._onCanvasContextMenu)), (0, qs.d)() && (document.removeEventListener("fullscreenchange", ss._onFullscreenChange), document.removeEventListener("mozfullscreenchange", ss._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", ss._onFullscreenChange), document.removeEventListener("msfullscreenchange", ss._onFullscreenChange), document.removeEventListener("pointerlockchange", ss._onPointerLockChange), document.removeEventListener("mspointerlockchange", ss._onPointerLockChange), document.removeEventListener("mozpointerlockchange", ss._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", ss._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    Ss.ALPHA_DISABLE = 0, Ss.ALPHA_ADD = 1, Ss.ALPHA_COMBINE = 2, Ss.ALPHA_SUBTRACT = 3, Ss.ALPHA_MULTIPLY = 4, Ss.ALPHA_MAXIMIZED = 5, Ss.ALPHA_ONEONE = 6, Ss.ALPHA_PREMULTIPLIED = 7, Ss.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Ss.ALPHA_INTERPOLATE = 9, Ss.ALPHA_SCREENMODE = 10, Ss.DELAYLOADSTATE_NONE = 0, Ss.DELAYLOADSTATE_LOADED = 1, Ss.DELAYLOADSTATE_LOADING = 2, Ss.DELAYLOADSTATE_NOTLOADED = 4, Ss.NEVER = 512, Ss.ALWAYS = 519, Ss.LESS = 513, Ss.EQUAL = 514, Ss.LEQUAL = 515, Ss.GREATER = 516, Ss.GEQUAL = 518, Ss.NOTEQUAL = 517, Ss.KEEP = 7680, Ss.REPLACE = 7681, Ss.INCR = 7682, Ss.DECR = 7683, Ss.INVERT = 5386, Ss.INCR_WRAP = 34055, Ss.DECR_WRAP = 34056, Ss.TEXTURE_CLAMP_ADDRESSMODE = 0, Ss.TEXTURE_WRAP_ADDRESSMODE = 1, Ss.TEXTURE_MIRROR_ADDRESSMODE = 2, Ss.TEXTUREFORMAT_ALPHA = 0, Ss.TEXTUREFORMAT_LUMINANCE = 1, Ss.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Ss.TEXTUREFORMAT_RGB = 4, Ss.TEXTUREFORMAT_RGBA = 5, Ss.TEXTUREFORMAT_RED = 6, Ss.TEXTUREFORMAT_R = 6, Ss.TEXTUREFORMAT_R16_UNORM = 33322, Ss.TEXTUREFORMAT_RG16_UNORM = 33324, Ss.TEXTUREFORMAT_RGB16_UNORM = 32852, Ss.TEXTUREFORMAT_RGBA16_UNORM = 32859, Ss.TEXTUREFORMAT_R16_SNORM = 36760, Ss.TEXTUREFORMAT_RG16_SNORM = 36761, Ss.TEXTUREFORMAT_RGB16_SNORM = 36762, Ss.TEXTUREFORMAT_RGBA16_SNORM = 36763, Ss.TEXTUREFORMAT_RG = 7, Ss.TEXTUREFORMAT_RED_INTEGER = 8, Ss.TEXTUREFORMAT_R_INTEGER = 8, Ss.TEXTUREFORMAT_RG_INTEGER = 9, Ss.TEXTUREFORMAT_RGB_INTEGER = 10, Ss.TEXTUREFORMAT_RGBA_INTEGER = 11, Ss.TEXTURETYPE_UNSIGNED_BYTE = 0, Ss.TEXTURETYPE_UNSIGNED_INT = 0, Ss.TEXTURETYPE_FLOAT = 1, Ss.TEXTURETYPE_HALF_FLOAT = 2, Ss.TEXTURETYPE_BYTE = 3, Ss.TEXTURETYPE_SHORT = 4, Ss.TEXTURETYPE_UNSIGNED_SHORT = 5, Ss.TEXTURETYPE_INT = 6, Ss.TEXTURETYPE_UNSIGNED_INTEGER = 7, Ss.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Ss.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Ss.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Ss.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Ss.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Ss.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Ss.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Ss.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Ss.TEXTURE_NEAREST_SAMPLINGMODE = 1, Ss.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Ss.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Ss.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Ss.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Ss.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Ss.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Ss.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Ss.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Ss.TEXTURE_NEAREST_LINEAR = 7, Ss.TEXTURE_NEAREST_NEAREST = 1, Ss.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Ss.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Ss.TEXTURE_LINEAR_LINEAR = 2, Ss.TEXTURE_LINEAR_NEAREST = 12, Ss.TEXTURE_EXPLICIT_MODE = 0, Ss.TEXTURE_SPHERICAL_MODE = 1, Ss.TEXTURE_PLANAR_MODE = 2, Ss.TEXTURE_CUBIC_MODE = 3, Ss.TEXTURE_PROJECTION_MODE = 4, Ss.TEXTURE_SKYBOX_MODE = 5, Ss.TEXTURE_INVCUBIC_MODE = 6, Ss.TEXTURE_EQUIRECTANGULAR_MODE = 7, Ss.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Ss.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Ss.SCALEMODE_FLOOR = 1, Ss.SCALEMODE_NEAREST = 2, Ss.SCALEMODE_CEILING = 3
  },
  43566: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(43531);
    class os {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(ss) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ss, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, ss && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, ks.e)(ss.format))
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
        const Cs = this._textures[ss],
          ts = this._layerIndices?.[ss] ?? 0,
          ks = this._faceIndices?.[ss] ?? 0;
        return Cs.isCube ? 6 * ts + ks : Cs.is3D ? 0 : ts
      }
      get samples() {
        return this._samples
      }
      setSamples(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === ss && !ts) return ss;
        const ks = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, ss, Cs) : this._engine.updateRenderTargetTextureSampleCount(this, ss);
        return this._samples = ss, ks
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(ss, Cs, ts, ks, os) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = ss, this._isCube = Cs, this._size = ts, this._engine = ks, this._depthStencilTexture = null, this.label = os
      }
      setTextures(ss) {
        Array.isArray(ss) ? this._textures = ss : this._textures = ss ? [ss] : null
      }
      setTexture(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[Cs] !== ss && (this._textures[Cs] && ts && this._textures[Cs].dispose(), this._textures[Cs] = ss)
      }
      setLayerAndFaceIndices(ss, Cs) {
        this._layerIndices = ss, this._faceIndices = Cs
      }
      setLayerAndFaceIndex() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Cs && Cs >= 0 && (this._layerIndices[ss] = Cs), void 0 !== ts && ts >= 0 && (this._faceIndices[ss] = ts)
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Es = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = ts, this._depthStencilTextureLabel = Es, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: Cs,
          comparisonFunction: ss,
          generateStencil: ts,
          isCube: this._isCube,
          samples: ks,
          depthTextureFormat: os,
          label: Es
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
          const Cs = this.textures;
          if (Cs && Cs.length > 0) {
            let ts = !1,
              ks = Cs.length,
              os = -1;
            const Es = Cs[Cs.length - 1]._source;
            14 !== Es && 12 !== Es || (ts = !0, os = Cs[Cs.length - 1].format, ks--);
            const Ps = [],
              Os = [],
              zs = [],
              hs = [],
              ps = [],
              xs = [],
              Ds = [],
              qs = {};
            for (let ss = 0; ss < ks; ++ss) {
              const ts = Cs[ss];
              Ps.push(ts.samplingMode), Os.push(ts.type), zs.push(ts.format);
              void 0 !== qs[ts.uniqueId] ? (hs.push(-1), Ds.push(0)) : (qs[ts.uniqueId] = ss, ts.is2DArray ? (hs.push(35866), Ds.push(ts.depth)) : ts.isCube ? (hs.push(34067), Ds.push(0)) : ts.is3D ? (hs.push(32879), Ds.push(ts.depth)) : (hs.push(3553), Ds.push(0))), this._faceIndices && ps.push(this._faceIndices[ss] ?? 0), this._layerIndices && xs.push(this._layerIndices[ss] ?? 0)
            }
            const fs = {
                samplingModes: Ps,
                generateMipMaps: Cs[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: ts,
                depthTextureFormat: os,
                types: Os,
                formats: zs,
                txs: ks,
                targetTypes: hs,
                faceIndex: ps,
                layerIndex: xs,
                layerCounts: Ds,
                label: this.label
              },
              Hs = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            ss = this._engine.createMultipleRenderTarget(Hs, fs);
            for (let Ts = 0; Ts < ks; ++Ts) {
              if (-1 !== hs[Ts]) continue;
              const ts = qs[Cs[Ts].uniqueId];
              ss.setTexture(ss.textures[ts], Ts)
            }
          }
        } else {
          const Cs = {};
          if (Cs.generateDepthBuffer = this._generateDepthBuffer, Cs.generateMipMaps = this.texture?.generateMipMaps ?? !1, Cs.generateStencilBuffer = this._generateStencilBuffer, Cs.samplingMode = this.texture?.samplingMode, Cs.type = this.texture?.type, Cs.format = this.texture?.format, Cs.noColorAttachment = !this._textures, Cs.label = this.label, this.isCube) ss = this._engine.createRenderTargetCubeTexture(this.width, Cs);
          else {
            const ts = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            ss = this._engine.createRenderTargetTexture(ts, Cs)
          }
          ss.texture && (ss.texture.isReady = !0)
        }
        return ss
      }
      _swapRenderTargetWrapper(ss) {
        if (this._textures && ss._textures)
          for (let Cs = 0; Cs < this._textures.length; ++Cs) this._textures[Cs]._swapAndDie(ss._textures[Cs], !1), ss._textures[Cs].isReady = !0;
        this._depthStencilTexture && ss._depthStencilTexture && (this._depthStencilTexture._swapAndDie(ss._depthStencilTexture), ss._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const ss = this._cloneRenderTargetWrapper();
        if (ss) {
          if (this._depthStencilTexture) {
            const Cs = this._depthStencilTexture.samplingMode,
              ts = this._depthStencilTexture.format,
              ks = 2 === Cs || 3 === Cs || 11 === Cs;
            ss.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, ks, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, ts, this._depthStencilTextureLabel)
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
  43984: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {
      static get ForceFullSceneLoadingForIncremental() {
        return ks._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(ss) {
        ks._ForceFullSceneLoadingForIncremental = ss
      }
      static get ShowLoadingScreen() {
        return ks._ShowLoadingScreen
      }
      static set ShowLoadingScreen(ss) {
        ks._ShowLoadingScreen = ss
      }
      static get loggingLevel() {
        return ks._LoggingLevel
      }
      static set loggingLevel(ss) {
        ks._LoggingLevel = ss
      }
      static get CleanBoneMatrixWeights() {
        return ks._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(ss) {
        ks._CleanBoneMatrixWeights = ss
      }
    }
    ks._ForceFullSceneLoadingForIncremental = !1, ks._ShowLoadingScreen = !0, ks._CleanBoneMatrixWeights = !1, ks._LoggingLevel = 0
  },
  43671: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps
    });
    var ks = ts(41872);
    const os = new Map;

    function Es(ss, Cs) {
      (function(ss) {
        return os.delete(ss)
      })(ss) && ks.e.Warn(`Extension with the name '${ss}' already exists`), os.set(ss, Cs)
    }

    function Ps(ss, Cs) {
      "image/ktx" !== Cs && "image/ktx2" !== Cs || (ss = ".ktx"), os.has(ss) || (ss.endsWith(".ies") && Es(".ies", (async () => await ts.e(661).then((() => ts(56657))).then((ss => new ss._IESTextureLoader)))), ss.endsWith(".dds") && Es(".dds", (async () => await ts.e(659).then((() => ts(56662))).then((ss => new ss._DDSTextureLoader)))), ss.endsWith(".basis") && Es(".basis", (async () => await ts.e(662).then((() => ts(56669))).then((ss => new ss._BasisTextureLoader)))), ss.endsWith(".env") && Es(".env", (async () => await Promise.all([ts.e(663), ts.e(660)]).then((() => ts(56674))).then((ss => new ss._ENVTextureLoader)))), ss.endsWith(".hdr") && Es(".hdr", (async () => await ts.e(664).then((() => ts(56728))).then((ss => new ss._HDRTextureLoader)))), (ss.endsWith(".ktx") || ss.endsWith(".ktx2")) && (Es(".ktx", (async () => await ts.e(665).then((() => ts(56732))).then((ss => new ss._KTXTextureLoader)))), Es(".ktx2", (async () => await ts.e(665).then((() => ts(56732))).then((ss => new ss._KTXTextureLoader))))), ss.endsWith(".tga") && Es(".tga", (async () => await ts.e(666).then((() => ts(56746))).then((ss => new ss._TGATextureLoader)))), ss.endsWith(".exr") && Es(".exr", (async () => await ts.e(667).then((() => ts(56754))).then((ss => new ss._ExrTextureLoader)))));
      const ks = os.get(ss);
      return ks ? Promise.resolve(ks(Cs)) : null
    }
  },
  44e3: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      g: () => hs
    });
    var ks = ts(43845),
      os = ts(43616),
      Es = ts(40220);
    class Ps extends ks.e {
      get Vks() {
        return this._subMaterials
      }
      set Vks(ss) {
        this._subMaterials = ss, this._hookArray(ss)
      }
      getChildren() {
        return this.Vks
      }
      constructor(ss, Cs) {
        super(ss, Cs, !0), this._waitingSubMaterialsUniqueIds = [], this.JY().addMultiMaterial(this), this.Vks = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(ss) {
        var Cs = this;
        const ts = ss.push;
        ss.push = function() {
          for (var ks = arguments.length, os = new Array(ks), Es = 0; Es < ks; Es++) os[Es] = arguments[Es];
          const Ps = ts.apply(ss, os);
          return Cs._markAllSubMeshesAsTexturesDirty(), Ps
        };
        const ks = ss.splice;
        ss.splice = (Cs, ts) => {
          const os = ks.call(ss, Cs, ts ?? ss.length);
          return this._markAllSubMeshesAsTexturesDirty(), os
        }
      }
      getSubMaterial(ss) {
        return ss < 0 || ss >= this.Vks.length ? this.JY().defaultMaterial : this.Vks[ss]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.Vks.map((ss => ss ? ss.getActiveTextures() : [])))
      }
      hasTexture(ss) {
        if (super.hasTexture(ss)) return !0;
        for (let Cs = 0; Cs < this.Vks.length; Cs++)
          if (this.Vks[Cs]?.hasTexture(ss)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(ss, Cs, ts) {
        for (let ks = 0; ks < this.Vks.length; ks++) {
          const os = this.Vks[ks];
          if (os) {
            if (os._storeEffectOnSubMeshes) {
              if (!os.isReadyForSubMesh(ss, Cs, ts)) return !1;
              continue
            }
            if (!os.isReady(ss)) return !1
          }
        }
        return !0
      }
      clone(ss, Cs) {
        const ts = new Ps(ss, this.JY());
        for (let ks = 0; ks < this.Vks.length; ks++) {
          let os;
          const Es = this.Vks[ks];
          os = Cs && Es ? Es.clone(ss + "-" + Es.name) : this.Vks[ks], ts.Vks.push(os)
        }
        return ts
      }
      serialize() {
        const ss = {};
        ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, os.b && (ss.tags = os.b.GetTags(this)), ss.materialsUniqueIds = [], ss.materials = [];
        for (let Cs = 0; Cs < this.Vks.length; Cs++) {
          const ts = this.Vks[Cs];
          ts ? (ss.materialsUniqueIds.push(ts.uniqueId), ss.materials.push(ts.id)) : (ss.materialsUniqueIds.push(null), ss.materials.push(null))
        }
        return ss
      }
      dispose(ss, Cs, ts) {
        const ks = this.JY();
        if (!ks) return;
        if (ts)
          for (let Es = 0; Es < this.Vks.length; Es++) {
            const ts = this.Vks[Es];
            ts && ts.dispose(ss, Cs)
          }
        const os = ks.multiMaterials.indexOf(this);
        os >= 0 && ks.multiMaterials.splice(os, 1), super.dispose(ss, Cs)
      }
    }
    let Os = !1;

    function zs(ss, Cs) {
      const ts = new Ps(ss.name, Cs);
      if (ts.id = ss.id, ts._loadedUniqueId = ss.uniqueId, os.b && os.b.AddTagsTo(ts, ss.tags), ss.materialsUniqueIds) ts._waitingSubMaterialsUniqueIds = ss.materialsUniqueIds;
      else
        for (const ks of ss.materials) ts.Vks.push(Cs.getLastMaterialById(ks));
      return ts
    }

    function hs() {
      Os || (Os = !0, Ps.ParseMultiMaterial = zs, (0, Es.g)("BABYLON.MultiMaterial", Ps))
    }
  },
  43789: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps
    });
    var ks, os, Es = ts(40170);
    ! function(ss) {
      ss[ss.LOCAL = 0] = "LOCAL", ss[ss.WORLD = 1] = "WORLD", ss[ss.BONE = 2] = "BONE"
    }(ks || (ks = {}));
    class Ps {}
    Ps.X = new Es.r(1, 0, 0), Ps.Y = new Es.r(0, 1, 0), Ps.Z = new Es.r(0, 0, 1),
      function(ss) {
        ss[ss.X = 0] = "X", ss[ss.Y = 1] = "Y", ss[ss.Z = 2] = "Z"
      }(os || (os = {}))
  },
  43572: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => zs,
      e: () => hs
    });
    var ks = ts(40170);
    const os = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      Es = [() => 1, ss => ss.y, ss => ss.z, ss => ss.x, ss => ss.x * ss.y, ss => ss.y * ss.z, ss => 3 * ss.z * ss.z - 1, ss => ss.x * ss.z, ss => ss.x * ss.x - ss.y * ss.y],
      Ps = (ss, Cs) => os[ss] * Es[ss](Cs),
      Os = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class zs {
      constructor() {
        this.preScaled = !1, this.l00 = ks.r.Zero(), this.l1_1 = ks.r.Zero(), this.l10 = ks.r.Zero(), this.l11 = ks.r.Zero(), this.l2_2 = ks.r.Zero(), this.l2_1 = ks.r.Zero(), this.l20 = ks.r.Zero(), this.l21 = ks.r.Zero(), this.l22 = ks.r.Zero()
      }
      addLight(ss, Cs, ts) {
        ks.j.pH[0].set(Cs.r, Cs.g, Cs.b);
        const os = ks.j.pH[0],
          Es = ks.j.pH[1];
        os.scaleToRef(ts, Es), Es.scaleToRef(Ps(0, ss), ks.j.pH[2]), this.l00.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(1, ss), ks.j.pH[2]), this.l1_1.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(2, ss), ks.j.pH[2]), this.l10.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(3, ss), ks.j.pH[2]), this.l11.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(4, ss), ks.j.pH[2]), this.l2_2.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(5, ss), ks.j.pH[2]), this.l2_1.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(6, ss), ks.j.pH[2]), this.l20.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(7, ss), ks.j.pH[2]), this.l21.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(8, ss), ks.j.pH[2]), this.l22.addInPlace(ks.j.pH[2])
      }
      scaleInPlace(ss) {
        this.l00.scaleInPlace(ss), this.l1_1.scaleInPlace(ss), this.l10.scaleInPlace(ss), this.l11.scaleInPlace(ss), this.l2_2.scaleInPlace(ss), this.l2_1.scaleInPlace(ss), this.l20.scaleInPlace(ss), this.l21.scaleInPlace(ss), this.l22.scaleInPlace(ss)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(Os[0]), this.l1_1.scaleInPlace(Os[1]), this.l10.scaleInPlace(Os[2]), this.l11.scaleInPlace(Os[3]), this.l2_2.scaleInPlace(Os[4]), this.l2_1.scaleInPlace(Os[5]), this.l20.scaleInPlace(Os[6]), this.l21.scaleInPlace(Os[7]), this.l22.scaleInPlace(Os[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(os[0]), this.l1_1.scaleInPlace(os[1]), this.l10.scaleInPlace(os[2]), this.l11.scaleInPlace(os[3]), this.l2_2.scaleInPlace(os[4]), this.l2_1.scaleInPlace(os[5]), this.l20.scaleInPlace(os[6]), this.l21.scaleInPlace(os[7]), this.l22.scaleInPlace(os[8])
      }
      updateFromArray(ss) {
        return ks.r.FromArrayToRef(ss[0], 0, this.l00), ks.r.FromArrayToRef(ss[1], 0, this.l1_1), ks.r.FromArrayToRef(ss[2], 0, this.l10), ks.r.FromArrayToRef(ss[3], 0, this.l11), ks.r.FromArrayToRef(ss[4], 0, this.l2_2), ks.r.FromArrayToRef(ss[5], 0, this.l2_1), ks.r.FromArrayToRef(ss[6], 0, this.l20), ks.r.FromArrayToRef(ss[7], 0, this.l21), ks.r.FromArrayToRef(ss[8], 0, this.l22), this
      }
      updateFromFloatsArray(ss) {
        return ks.r.FromFloatsToRef(ss[0], ss[1], ss[2], this.l00), ks.r.FromFloatsToRef(ss[3], ss[4], ss[5], this.l1_1), ks.r.FromFloatsToRef(ss[6], ss[7], ss[8], this.l10), ks.r.FromFloatsToRef(ss[9], ss[10], ss[11], this.l11), ks.r.FromFloatsToRef(ss[12], ss[13], ss[14], this.l2_2), ks.r.FromFloatsToRef(ss[15], ss[16], ss[17], this.l2_1), ks.r.FromFloatsToRef(ss[18], ss[19], ss[20], this.l20), ks.r.FromFloatsToRef(ss[21], ss[22], ss[23], this.l21), ks.r.FromFloatsToRef(ss[24], ss[25], ss[26], this.l22), this
      }
      static FromArray(ss) {
        return (new zs).updateFromArray(ss)
      }
      static FromPolynomial(ss) {
        const Cs = new zs;
        return Cs.l00 = ss.xx.scale(.376127).add(ss.yy.scale(.376127)).add(ss.zz.scale(.376126)), Cs.l1_1 = ss.y.scale(.977204), Cs.l10 = ss.z.scale(.977204), Cs.l11 = ss.x.scale(.977204), Cs.l2_2 = ss.xy.scale(1.16538), Cs.l2_1 = ss.yz.scale(1.16538), Cs.l20 = ss.zz.scale(1.34567).subtract(ss.xx.scale(.672834)).subtract(ss.yy.scale(.672834)), Cs.l21 = ss.zx.scale(1.16538), Cs.l22 = ss.xx.scale(1.16538).subtract(ss.yy.scale(1.16538)), Cs.l1_1.scaleInPlace(-1), Cs.l11.scaleInPlace(-1), Cs.l2_1.scaleInPlace(-1), Cs.l21.scaleInPlace(-1), Cs.scaleInPlace(Math.PI), Cs
      }
    }
    class hs {
      constructor() {
        this.x = ks.r.Zero(), this.y = ks.r.Zero(), this.z = ks.r.Zero(), this.xx = ks.r.Zero(), this.yy = ks.r.Zero(), this.zz = ks.r.Zero(), this.xy = ks.r.Zero(), this.yz = ks.r.Zero(), this.zx = ks.r.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = zs.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(ss) {
        ks.j.pH[0].Bks(ss.r, ss.g, ss.b);
        const Cs = ks.j.pH[0];
        this.xx.addInPlace(Cs), this.yy.addInPlace(Cs), this.zz.addInPlace(Cs)
      }
      scaleInPlace(ss) {
        this.x.scaleInPlace(ss), this.y.scaleInPlace(ss), this.z.scaleInPlace(ss), this.xx.scaleInPlace(ss), this.yy.scaleInPlace(ss), this.zz.scaleInPlace(ss), this.yz.scaleInPlace(ss), this.zx.scaleInPlace(ss), this.xy.scaleInPlace(ss)
      }
      updateFromHarmonics(ss) {
        return this._harmonics = ss, this.x.UW(ss.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.UW(ss.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.UW(ss.l10), this.z.scaleInPlace(1.02333), this.xx.UW(ss.l00), ks.j.pH[0].UW(ss.l20).scaleInPlace(.247708), ks.j.pH[1].UW(ss.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).Sps(ks.j.pH[0]).addInPlace(ks.j.pH[1]), this.yy.UW(ss.l00), this.yy.scaleInPlace(.886277).Sps(ks.j.pH[0]).Sps(ks.j.pH[1]), this.zz.UW(ss.l00), ks.j.pH[0].UW(ss.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(ks.j.pH[0]), this.yz.UW(ss.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.UW(ss.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.UW(ss.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(ss) {
        return (new hs).updateFromHarmonics(ss)
      }
      static FromArray(ss) {
        const Cs = new hs;
        return ks.r.FromArrayToRef(ss[0], 0, Cs.x), ks.r.FromArrayToRef(ss[1], 0, Cs.y), ks.r.FromArrayToRef(ss[2], 0, Cs.z), ks.r.FromArrayToRef(ss[3], 0, Cs.xx), ks.r.FromArrayToRef(ss[4], 0, Cs.yy), ks.r.FromArrayToRef(ss[5], 0, Cs.zz), ks.r.FromArrayToRef(ss[6], 0, Cs.yz), ks.r.FromArrayToRef(ss[7], 0, Cs.zx), ks.r.FromArrayToRef(ss[8], 0, Cs.xy), Cs
      }
    }
  },
  43995: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => bs,
      e: () => Ks
    });
    var ks = ts(43585),
      os = ts(40199),
      Es = ts(40170),
      Ps = ts(43716),
      Os = ts(43967),
      zs = ts(43997),
      hs = ts(43714),
      ps = ts(43860),
      xs = ts(43710);
    class Ds {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Es.r(0, 0, 0), this._diffPositionForCollisions = new Es.r(0, 0, 0), this._collisionResponse = !0
      }
    }
    var qs, fs, Hs, Ts = ts(43468),
      Ms = ts(43664),
      ws = ts(43872),
      Xs = ts(40282),
      As = ts(40179),
      Ss = ts(43789),
      us = ts(41872),
      ns = ts(43588),
      vs = ts(43484),
      ls = ts(40220);

    function Vs(ss, Cs) {
      return ss - Math.floor(ss / Cs) * Cs
    }

    function Gs(ss, Cs, ts) {
      ss instanceof Float32Array ? Es.b.FromArrayToRef(ss, Cs, ts) : ts.Bks((0, Ms.d)(ss[Cs]), (0, Ms.d)(ss[Cs + 1]), (0, Ms.d)(ss[Cs + 2]), (0, Ms.d)(ss[Cs + 3]), (0, Ms.d)(ss[Cs + 4]), (0, Ms.d)(ss[Cs + 5]), (0, Ms.d)(ss[Cs + 6]), (0, Ms.d)(ss[Cs + 7]), (0, Ms.d)(ss[Cs + 8]), (0, Ms.d)(ss[Cs + 9]), (0, Ms.d)(ss[Cs + 10]), (0, Ms.d)(ss[Cs + 11]), (0, Ms.d)(ss[Cs + 12]), (0, Ms.d)(ss[Cs + 13]), (0, Ms.d)(ss[Cs + 14]), (0, Ms.d)(ss[Cs + 15]))
    }

    function as(ss, Cs, ts, ks, os, Os, zs, hs, ps) {
      const xs = ts.texture,
        Ds = xs?.getInternalTexture(),
        qs = Ds?._bufferView;
      if (!(qs instanceof Float32Array) && !(qs instanceof Uint16Array)) return us.e.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const fs = xs.getSize(),
        Hs = function(ss, Cs) {
          const ts = ss.y - ss.x + 1,
            ks = Cs * ss.w / ts,
            os = ks < 1 ? 0 : 1,
            Es = ts - os;
          let Ps = Vs(ks - Math.floor(ks), 1) * Es;
          return Ps = Vs(Ps + ss.z, Es), Math.floor(Ps) + ss.x + os
        }(ks, ts.time);
      if (!isFinite(Hs) || Hs < 0 || Hs >= fs.height) return us.e.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const Ts = Es.j.pH[0],
        Ms = Es.j.Matrix[0],
        ws = Es.j.Matrix[1],
        Xs = Hs * fs.width * 4,
        As = Cs === Ps.m.NormalKind ? Es.r.TransformNormalFromFloatsToRef : Es.r.TransformCoordinatesFromFloatsToRef;
      for (let Es = 0, Ps = 0; Es < ss.length; Es += 3, Ps += 4) {
        let Cs, ts;
        for (Ms.reset(), Cs = 0; Cs < 4 && Cs < ps; Cs++) ts = Os[Ps + Cs], ts > 0 && (Gs(qs, Xs + 16 * Math.floor(os[Ps + Cs]), ws), ws.scaleAndAddToRef(ts, Ms));
        if (zs && hs)
          for (Cs = 0; Cs < 4 && Cs + 4 < ps; Cs++) ts = hs[Ps + Cs], ts > 0 && (Gs(qs, Xs + 16 * Math.floor(zs[Ps + Cs]), ws), ws.scaleAndAddToRef(ts, Ms));
        As(ss[Es], ss[Es + 1], ss[Es + 2], Ms, Ts), Ts.toArray(ss, Es)
      }
      return !0
    }
    class Fs {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Es.r.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class Bs {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new Fs, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new Ds, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let bs = (() => {
        var ss;
        let Cs, Ds = zs.f,
          qs = [];
        return ss = class extends Ds {
          static get BILLBOARDMODE_NONE() {
            return zs.f.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return zs.f.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return zs.f.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return zs.f.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return zs.f.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return zs.f.BILLBOARDMODE_USE_POSITION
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
          set oq(ss) {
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
            const Cs = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = ss, (1 === Cs && 1 !== ss || 1 !== Cs && 1 === ss) && this._markSubMeshesAsDirty((ss => {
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
            this._internalAbstractMeshDataInfo._material !== ss && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = ss, ss && ss.meshMap && (ss.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.sK && (this.resetDrawCache(void 0, null == ss), this._unBindEffect()))
          }
          getMaterialForRenderPass(ss) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[ss]
          }
          setMaterialForRenderPass(ss, Cs) {
            this.resetDrawCache(ss), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const ts = this._internalAbstractMeshDataInfo._materialForRenderPass[ss];
            ts?.meshMap?.[this.uniqueId] && (ts.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[ss] = Cs, Cs && Cs.meshMap && (Cs.meshMap[this.uniqueId] = this)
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
            const Cs = this._internalAbstractMeshDataInfo._skeleton;
            Cs && Cs.needInitialSkinMatrix && Cs._unregisterMeshWithPoseMatrix(this), ss && ss.needInitialSkinMatrix && ss._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = ss, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(Cs) {
            var ts;
            let ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(Cs, ks, !1), ts = this, this._internalAbstractMeshDataInfo = new Bs, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = ss.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new os.e, this.onCollisionPositionChangeObservable = new os.e, this.onMaterialChangedObservable = new os.e, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.TT = ss.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = Xs.c.Red(), this.outlineWidth = .02, this.overlayColor = Xs.c.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.hH = !1, this.DH = !1, this.actionManager = null, this.ellipsoid = new Es.r(.5, 1, .5), this.ellipsoidOffset = new Es.r(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new Xs.f(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                hN: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new os.e, this._onCollisionPositionChange = function(ss, Cs) {
                let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                Cs.subtractToRef(ts._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, ts._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), ts._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > vs.d.CollisionsEpsilon && ts.position.addInPlace(ts._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), ks && ts.onCollideObservable.notifyObservers(ks), ts.onCollisionPositionChangeObservable.notifyObservers(ts.position)
              }, ks = this.JY(), this.layerMask = ks.defaultRenderableLayerMask, ks.zOs(this), this._resyncLightSources(), this._uniformBuffer = new xs.e(this.JY().zH(), void 0, void 0, Cs, !this.JY().zH().isWebGPU), this._buildUniformLayout(), ks.performancePriority) {
              case 2:
                this.DH = !0;
              case 1:
                this.hH = !0, this.TT = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(ss) {
            const Cs = this._uniformBuffer;
            Cs.Hks("world", ss), Cs.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Cs.update()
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
            let Cs = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            Cs += ", # of submeshes: " + (this.sK ? this.sK.length : 0);
            const ts = this._internalAbstractMeshDataInfo._skeleton;
            return ts && (Cs += ", skeleton: " + ts.name), ss && (Cs += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Cs += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.hN ? "YES" : "NO")), Cs
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== zs.f.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(ss) {
            let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (Cs || this.actionManager.isRecursive)) {
              if (!ss) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(ss)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(ss, !1) : null
          }
          _releaseRenderPassId(ss) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.sK) {
              for (const ss of this.sK) ss._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const ss of this.JY().lights) ss.isEnabled() && ss.canAffectMesh(this) && this._lightSources.push(ss);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(ss) {
            const Cs = ss.isEnabled() && ss.canAffectMesh(this),
              ts = this._lightSources.indexOf(ss);
            let ks = !1;
            if (-1 === ts) {
              if (!Cs) return;
              this._lightSources.push(ss)
            } else {
              if (Cs) return;
              ks = !0, this._lightSources.splice(ts, 1)
            }
            this._markSubMeshesAsLightDirty(ks)
          }
          _unBindEffect() {
            for (const ss of this.sK) ss.setEffect(null)
          }
          _removeLightSource(ss, Cs) {
            const ts = this._lightSources.indexOf(ss); - 1 !== ts && (this._lightSources.splice(ts, 1), this._markSubMeshesAsLightDirty(Cs))
          }
          _markSubMeshesAsDirty(ss) {
            if (this.sK)
              for (const Cs of this.sK)
                for (let ts = 0; ts < Cs._drawWrappers.length; ++ts) {
                  const ks = Cs._drawWrappers[ts];
                  ks && ks.defines && ks.defines.markAllAsDirty && ss(ks.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((Cs => Cs.markAsLightDirty(ss)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((ss => ss.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((ss => ss.markAsMiscDirty()))
          }
          FEs(ss) {
            return this._currentRenderId = Number.MAX_VALUE, super.FEs(ss), this._isDirty = !0, this
          }
          resetDrawCache(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.sK)
              for (const ts of this.sK) ts.resetDrawCache(ss, Cs)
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
          DOs() {
            return null
          }
          getVerticesData(ss) {
            return null
          }
          setVerticesData(ss, Cs, ts, ks) {
            return this
          }
          updateVerticesData(ss, Cs, ts, ks) {
            return this
          }
          setIndices(ss, Cs) {
            return this
          }
          isVerticesDataPresent(ss) {
            return !1
          }
          P_() {
            return this._masterMesh ? this._masterMesh.P_() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.P_()
          }
          setBoundingInfo(ss) {
            return this._boundingInfo = ss, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(ss, Cs, ts) {
            return this._boundingInfo = new ps.b(ss, Cs, ts), this._boundingInfo
          }
          normalizeToUnitCube() {
            let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ts = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(ss, Cs, ts)
          }
          get useBones() {
            return this.skeleton && this.JY().skeletonsEnabled && this.isVerticesDataPresent(Ps.m.MatricesIndicesKind) && this.isVerticesDataPresent(Ps.m.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(ss) {}
          _activate(ss, Cs) {
            return this._renderId = ss, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === zs.f.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get kN() {
            return !1
          }
          get mps() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(ss, Cs, ts) {
            return this.position.addInPlace(this.calcMovePOV(ss, Cs, ts)), this
          }
          calcMovePOV(ss, Cs, ts) {
            const ks = new Es.b;
            (this.rotationQuaternion ? this.rotationQuaternion : Es.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(ks);
            const os = Es.r.Zero(),
              Ps = this.definedFacingForward ? -1 : 1;
            return Es.r.TransformCoordinatesFromFloatsToRef(ss * Ps, Cs, ts * Ps, ks, os), os
          }
          rotatePOV(ss, Cs, ts) {
            return this.rotation.addInPlace(this.calcRotatePOV(ss, Cs, ts)), this
          }
          calcRotatePOV(ss, Cs, ts) {
            const ks = this.definedFacingForward ? 1 : -1;
            return new Es.r(ss * ks, Cs, ts * ks)
          }
          _refreshBoundingInfo(ss, Cs) {
            if (ss) {
              const ts = (0, ws.f)(ss, 0, this.getTotalVertices(), Cs);
              this._boundingInfo ? this._boundingInfo.reConstruct(ts.minimum, ts.maximum) : this._boundingInfo = new ps.b(ts.minimum, ts.maximum)
            }
            if (this.sK)
              for (let ts = 0; ts < this.sK.length; ts++) this.sK[ts].refreshBoundingInfo(ss);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(ss) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(ss.minimum, ss.maximum) : this._boundingInfo = new ps.b(ss.minimum, ss.maximum), this.sK)
              for (let Cs = 0; Cs < this.sK.length; Cs++) this.sK[Cs].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(ss, Cs, ts, ks, os, Os, zs) {
            ! function(ss, Cs, ts, ks, os, Os, zs) {
              const hs = Es.j.pH[0],
                ps = Es.j.Matrix[0],
                xs = Es.j.Matrix[1],
                Ds = Cs === Ps.m.NormalKind ? Es.r.TransformNormalFromFloatsToRef : Es.r.TransformCoordinatesFromFloatsToRef;
              for (let Ps = 0, qs = 0; Ps < ss.length; Ps += 3, qs += 4) {
                let Cs, fs;
                for (ps.reset(), Cs = 0; Cs < 4; Cs++) fs = os[qs + Cs], fs > 0 && (Es.b.FromFloat32ArrayToRefScaled(ts, Math.floor(16 * ks[qs + Cs]), fs, xs), ps.addToSelf(xs));
                if (Os && zs)
                  for (Cs = 0; Cs < 4; Cs++) fs = zs[qs + Cs], fs > 0 && (Es.b.FromFloat32ArrayToRefScaled(ts, Math.floor(16 * Os[qs + Cs]), fs, xs), ps.addToSelf(xs));
                Ds(ss[Ps], ss[Ps + 1], ss[Ps + 2], ps, hs), hs.toArray(ss, Ps)
              }
            }(ss, Cs, ts, ks, os, Os, zs)
          }
          _getData(Cs, ts) {
            let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps.m.PositionKind;
            const os = Cs.cache,
              Os = ss => {
                if (os) {
                  const Cs = os._vertexData || (os._vertexData = {});
                  return Cs[ss] || this.copyVerticesData(ss, Cs), Cs[ss]
                }
                return this.getVerticesData(ss)
              };
            if (ts || (ts = Os(ks)), !ts) return null;
            os ? (os._outputData ? os._outputData.set(ts) : os._outputData = new Float32Array(ts), ts = os._outputData) : (Cs.applyMorph && this.morphTargetManager || Cs.applySkeleton && this.skeleton || Cs.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (ts = ts.slice()), Cs.applyMorph && this.morphTargetManager && function(ss, Cs, ts) {
              let ks;
              switch (Cs) {
                case Ps.m.PositionKind:
                  ks = ss => ss.getPositions();
                  break;
                case Ps.m.NormalKind:
                  ks = ss => ss.getNormals();
                  break;
                case Ps.m.TangentKind:
                  ks = ss => ss.getTangents();
                  break;
                case Ps.m.UVKind:
                  ks = ss => ss.getUVs();
                  break;
                case Ps.m.UV2Kind:
                  ks = ss => ss.getUV2s();
                  break;
                case Ps.m.ColorKind:
                  ks = ss => ss.getColors();
                  break;
                default:
                  return
              }
              for (let os = 0; os < ss.length; os++) {
                let Cs = ss[os];
                for (let Es = 0; Es < ts.numTargets; Es++) {
                  const Ps = ts.getTarget(Es),
                    Os = Ps.influence;
                  if (0 !== Os) {
                    const ts = ks(Ps);
                    ts && (Cs += (ts[os] - ss[os]) * Os)
                  }
                }
                ss[os] = Cs
              }
            }(ts, ks, this.morphTargetManager);
            const zs = this.bakedVertexAnimationManager;
            let hs = !1;
            if (Cs.applyBakedVertexAnimation && zs?.isEnabled) {
              const ss = Os(Ps.m.MatricesIndicesKind),
                os = Os(Ps.m.MatricesWeightsKind);
              if (os && ss) {
                const Es = this.numBoneInfluencers > 4,
                  ps = Es ? Os(Ps.m.MatricesIndicesExtraKind) : null,
                  xs = Es ? Os(Ps.m.MatricesWeightsExtraKind) : null;
                hs = as(ts, ks, zs, Cs.bakedVertexAnimationSettings ?? zs.animationParameters, ss, os, ps, xs, this.numBoneInfluencers)
              }
            }
            if (!hs && Cs.applySkeleton && this.skeleton) {
              const Cs = Os(Ps.m.MatricesIndicesKind),
                os = Os(Ps.m.MatricesWeightsKind);
              if (os && Cs) {
                const Es = this.numBoneInfluencers > 4,
                  zs = Es ? Os(Ps.m.MatricesIndicesExtraKind) : null,
                  hs = Es ? Os(Ps.m.MatricesWeightsExtraKind) : null,
                  ps = this.skeleton.getTransformMatrices(this);
                ss._ApplySkeleton(ts, ks, ps, Cs, os, zs, hs)
              }
            }
            if (!1 !== Cs.updatePositionsArray && ks === Ps.m.PositionKind) {
              const ss = this._internalAbstractMeshDataInfo._positions || [],
                Cs = ss.length;
              if (ss.length = ts.length / 3, Cs < ss.length)
                for (let ts = Cs; ts < ss.length; ts++) ss[ts] = new Es.r;
              for (let ks = 0, os = 0; ks < ss.length; ks++, os += 3) ss[ks].Bks(ts[os], ts[os + 1], ts[os + 2]);
              this._internalAbstractMeshDataInfo._positions = ss
            }
            return ts
          }
          getNormalsData() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: ss,
              applyMorph: Cs,
              updatePositionsArray: !1
            }, null, Ps.m.NormalKind)
          }
          Jss() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: ss,
              applyMorph: Cs,
              updatePositionsArray: !1
            }, ts, Ps.m.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new ps.b(Es.r.Zero(), Es.r.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(ss) {
            if (!this.sK) return this;
            const Cs = this.sK.length;
            for (let ts = 0; ts < Cs; ts++) {
              const ks = this.sK[ts];
              (Cs > 1 || !ks.IsGlobal) && ks.updateBoundingInfo(ss)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.DH || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(ss) {
            return this.P_().isInFrustum(ss, this.cullingStrategy)
          }
          isCompletelyInFrustum(ss) {
            return this.P_().isCompletelyInFrustum(ss)
          }
          Jps(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ts = arguments.length > 2 ? arguments[2] : void 0;
            const ks = this.P_(),
              os = ss.P_();
            if (ks.intersects(os, Cs)) return !0;
            if (ts)
              for (const Es of this.getChildMeshes())
                if (Es.Jps(ss, Cs, !0)) return !0;
            return !1
          }
          intersectsPoint(ss) {
            return this.P_().intersectsPoint(ss)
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
            let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const ts = this.JY().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = ts.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, ts.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, ss, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, Cs), this
          }
          _collideForSubMesh(ss, Cs, ts) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!ss._lastColliderWorldVertices || !ss._lastColliderTransformMatrix.equals(Cs)) {
              ss._lastColliderTransformMatrix = Cs.clone(), ss._lastColliderWorldVertices = [], ss._trianglePlanes = [];
              const ts = ss.verticesStart,
                ks = ss.verticesStart + ss.verticesCount;
              for (let os = ts; os < ks; os++) ss._lastColliderWorldVertices.push(Es.r.TransformCoordinates(this._positions[os], Cs))
            }
            return ts._collide(ss._trianglePlanes, ss._lastColliderWorldVertices, this.DOs(), ss.indexStart, ss.indexStart + ss.indexCount, ss.verticesStart, !!ss.qH(), this, this._shouldConvertRHS(), 7 === ss.qH()?.fillMode), this
          }
          _processCollisionsForSubMeshes(ss, Cs) {
            const ts = this._scene.getCollidingSubMeshCandidates(this, ss),
              ks = ts.length;
            for (let os = 0; os < ks; os++) {
              const Es = ts.data[os];
              ks > 1 && !Es._checkCollision(ss) || this._collideForSubMesh(Es, Cs, ss)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(ss) {
            if (!this.P_()._checkCollision(ss)) return this;
            const Cs = Es.j.Matrix[0],
              ts = Es.j.Matrix[1];
            return Es.b.ScalingToRef(1 / ss._radius.x, 1 / ss._radius.y, 1 / ss._radius.z, Cs), this.worldMatrixFromCache.multiplyToRef(Cs, ts), this._processCollisionsForSubMeshes(ss, ts), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(ss, Cs, ts) {
            let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              os = arguments.length > 4 ? arguments[4] : void 0,
              Ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const Os = new hs.c,
              zs = this.getClassName(),
              ps = "InstancedLinesMesh" === zs || "LinesMesh" === zs || "GreasedLineMesh" === zs ? this.intersectionThreshold : 0,
              xs = this.P_();
            if (!this.sK) return Os;
            if (!Ps && (!ss.intersectsSphere(xs.Vps, ps) || !ss.intersectsBox(xs.boundingBox, ps))) return Os;
            if (ks) return Os.hit = !Ps, Os.pickedMesh = Ps ? null : this, Os.distance = Ps ? 0 : Es.r.Distance(ss.origin, xs.Vps.center), Os.subMeshId = 0, Os;
            if (!this._generatePointsArray()) return Os;
            let Ds = null;
            const qs = this._scene.getIntersectingSubMeshCandidates(this, ss),
              fs = qs.length;
            let Hs = !1;
            for (let Es = 0; Es < fs; Es++) {
              const ss = qs.data[Es].qH();
              if (ss && (7 == ss.fillMode || 0 == ss.fillMode || 1 == ss.fillMode || 2 == ss.fillMode || 4 == ss.fillMode)) {
                Hs = !0;
                break
              }
            }
            if (!Hs) return Os.hit = !0, Os.pickedMesh = this, Os.distance = Es.r.Distance(ss.origin, xs.Vps.center), Os.subMeshId = -1, Os;
            for (let Es = 0; Es < fs; Es++) {
              const ks = qs.data[Es];
              if (fs > 1 && !Ps && !ks.canIntersects(ss)) continue;
              const os = ks.intersects(ss, this._positions, this.DOs(), Cs, ts);
              if (os && (Cs || !Ds || os.distance < Ds.distance) && (Ds = os, Ds.subMeshId = ks._id, Ds._internalSubMeshId = Es, Cs)) break
            }
            if (Ds) {
              const Cs = os ?? this.getWorldMatrix(),
                ts = Es.j.pH[0],
                ks = Es.j.pH[1];
              Es.r.TransformCoordinatesToRef(ss.origin, Cs, ts), ss.direction.scaleToRef(Ds.distance, ks);
              const Ps = Es.r.TransformNormal(ks, Cs).addInPlace(ts);
              return Os.hit = !0, Os.distance = Es.r.Distance(ts, Ps), Os.pickedPoint = Ps, Os.pickedMesh = this, Os.bu = Ds.bu || 0, Os.bv = Ds.bv || 0, Os.subMeshFaceId = Ds.faceId, Os.faceId = Ds.faceId + qs.data[Ds._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), Os.subMeshId = Ds.subMeshId, Os
            }
            return Os
          }
          clone(ss, Cs, ts) {
            return null
          }
          releaseSubMeshes() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.sK)
              for (; this.sK.length;) this.sK[0].dispose(ss);
            else this.sK = [];
            return this
          }
          dispose(ss) {
            let Cs, ts = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const ks = this.JY();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), ks.freeActiveMeshes(), ks.freeRenderingGroups(), ks.renderingManager.maintainStateBetweenFrames && ks.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((ss => ss !== this && ss.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), Cs = 0; Cs < this._intersectionsInProgress.length; Cs++) {
              const ss = this._intersectionsInProgress[Cs],
                ts = ss._intersectionsInProgress.indexOf(this);
              ss._intersectionsInProgress.splice(ts, 1)
            }
            this._intersectionsInProgress.length = 0;
            const os = ks.lights;
            for (const Ps of os) {
              let ss = Ps.includedOnlyMeshes.indexOf(this); - 1 !== ss && Ps.includedOnlyMeshes.splice(ss, 1), ss = Ps.excludedMeshes.indexOf(this), -1 !== ss && Ps.excludedMeshes.splice(ss, 1);
              const Cs = Ps.getShadowGenerators();
              if (Cs) {
                const ts = Cs.values();
                for (let Cs = ts.next(); !0 !== Cs.done; Cs = ts.next()) {
                  const ts = Cs.value.getShadowMap();
                  ts && ts.renderList && (ss = ts.renderList.indexOf(this), -1 !== ss && ts.renderList.splice(ss, 1))
                }
              }
            }
            this.releaseSubMeshes(ks._isDisposing);
            const Es = ks.zH();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Es.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Es.wipeCaches(), ks.lN(this), this._parentContainer) {
              const ss = this._parentContainer.meshes.indexOf(this);
              ss > -1 && this._parentContainer.meshes.splice(ss, 1), this._parentContainer = null
            }
            if (ts && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !ss)
              for (Cs = 0; Cs < ks.zK.length; Cs++) ks.zK[Cs].emitter === this && (ks.zK[Cs].dispose(), Cs--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(ss, ts)
          }
          _initFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            ss.facetNormals || (ss.facetNormals = []), ss.facetPositions || (ss.facetPositions = []), ss.facetPartitioning || (ss.facetPartitioning = new Array), ss.facetNb = this.DOs().length / 3 | 0, ss.partitioningSubdivisions = ss.partitioningSubdivisions ? ss.partitioningSubdivisions : 10, ss.partitioningBBoxRatio = ss.partitioningBBoxRatio ? ss.partitioningBBoxRatio : 1.01;
            for (let Cs = 0; Cs < ss.facetNb; Cs++) ss.facetNormals[Cs] = Es.r.Zero(), ss.facetPositions[Cs] = Es.r.Zero();
            return ss.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            ss.facetDataEnabled || this._initFacetData();
            const Cs = this.getVerticesData(Ps.m.PositionKind),
              ts = this.DOs(),
              ks = this.getVerticesData(Ps.m.NormalKind)?.slice(),
              os = this.P_();
            if (ss.facetDepthSort && !ss.facetDepthSortEnabled) {
              if (ss.facetDepthSortEnabled = !0, ts instanceof Uint16Array) ss.depthSortedIndices = new Uint16Array(ts);
              else if (ts instanceof Uint32Array) ss.depthSortedIndices = new Uint32Array(ts);
              else {
                let Cs = !1;
                for (let ss = 0; ss < ts.length; ss++)
                  if (ts[ss] > 65535) {
                    Cs = !0;
                    break
                  } ss.depthSortedIndices = Cs ? new Uint32Array(ts) : new Uint16Array(ts)
              }
              if (ss.facetDepthSortFunction = function(ss, Cs) {
                  return Cs.sqDistance - ss.sqDistance
                }, !ss.facetDepthSortFrom) {
                const Cs = this.JY().activeCamera;
                ss.facetDepthSortFrom = Cs ? Cs.position : Es.r.Zero()
              }
              ss.depthSortedFacets = [];
              for (let Cs = 0; Cs < ss.facetNb; Cs++) {
                const ts = {
                  ind: 3 * Cs,
                  sqDistance: 0
                };
                ss.depthSortedFacets.push(ts)
              }
              ss.invertedMatrix = Es.b.Identity(), ss.facetDepthSortOrigin = Es.r.Zero()
            }
            ss.bbSize.x = os.maximum.x - os.minimum.x > As.d ? os.maximum.x - os.minimum.x : As.d, ss.bbSize.y = os.maximum.y - os.minimum.y > As.d ? os.maximum.y - os.minimum.y : As.d, ss.bbSize.z = os.maximum.z - os.minimum.z > As.d ? os.maximum.z - os.minimum.z : As.d;
            let zs = ss.bbSize.x > ss.bbSize.y ? ss.bbSize.x : ss.bbSize.y;
            if (zs = zs > ss.bbSize.z ? zs : ss.bbSize.z, ss.subDiv.max = ss.partitioningSubdivisions, ss.subDiv.X = Math.floor(ss.subDiv.max * ss.bbSize.x / zs), ss.subDiv.Y = Math.floor(ss.subDiv.max * ss.bbSize.y / zs), ss.subDiv.Z = Math.floor(ss.subDiv.max * ss.bbSize.z / zs), ss.subDiv.X = ss.subDiv.X < 1 ? 1 : ss.subDiv.X, ss.subDiv.Y = ss.subDiv.Y < 1 ? 1 : ss.subDiv.Y, ss.subDiv.Z = ss.subDiv.Z < 1 ? 1 : ss.subDiv.Z, ss.facetParameters.facetNormals = this.getFacetLocalNormals(), ss.facetParameters.facetPositions = this.getFacetLocalPositions(), ss.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), ss.facetParameters.bInfo = os, ss.facetParameters.bbSize = ss.bbSize, ss.facetParameters.subDiv = ss.subDiv, ss.facetParameters.ratio = this.partitioningBBoxRatio, ss.facetParameters.depthSort = ss.facetDepthSort, ss.facetDepthSort && ss.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(ss.invertedMatrix), Es.r.TransformCoordinatesToRef(ss.facetDepthSortFrom, ss.invertedMatrix, ss.facetDepthSortOrigin), ss.facetParameters.distanceTo = ss.facetDepthSortOrigin), ss.facetParameters.depthSortedFacets = ss.depthSortedFacets, ks && Os.e.ComputeNormals(Cs, ts, ks, ss.facetParameters), ss.facetDepthSort && ss.facetDepthSortEnabled) {
              ss.depthSortedFacets.sort(ss.facetDepthSortFunction);
              const Cs = ss.depthSortedIndices.length / 3 | 0;
              for (let ks = 0; ks < Cs; ks++) {
                const Cs = ss.depthSortedFacets[ks].ind;
                ss.depthSortedIndices[3 * ks] = ts[Cs], ss.depthSortedIndices[3 * ks + 1] = ts[Cs + 1], ss.depthSortedIndices[3 * ks + 2] = ts[Cs + 2]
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
            const Cs = Es.r.Zero();
            return this.getFacetPositionToRef(ss, Cs), Cs
          }
          getFacetPositionToRef(ss, Cs) {
            const ts = this.getFacetLocalPositions()[ss],
              ks = this.getWorldMatrix();
            return Es.r.TransformCoordinatesToRef(ts, ks, Cs), this
          }
          getFacetNormal(ss) {
            const Cs = Es.r.Zero();
            return this.getFacetNormalToRef(ss, Cs), Cs
          }
          getFacetNormalToRef(ss, Cs) {
            const ts = this.getFacetLocalNormals()[ss];
            return Es.r.TransformNormalToRef(ts, this.getWorldMatrix(), Cs), this
          }
          getFacetsAtLocalCoordinates(ss, Cs, ts) {
            const ks = this.P_(),
              os = this._internalAbstractMeshDataInfo._facetData,
              Es = Math.floor((ss - ks.minimum.x * os.partitioningBBoxRatio) * os.subDiv.X * os.partitioningBBoxRatio / os.bbSize.x),
              Ps = Math.floor((Cs - ks.minimum.y * os.partitioningBBoxRatio) * os.subDiv.Y * os.partitioningBBoxRatio / os.bbSize.y),
              Os = Math.floor((ts - ks.minimum.z * os.partitioningBBoxRatio) * os.subDiv.Z * os.partitioningBBoxRatio / os.bbSize.z);
            return Es < 0 || Es > os.subDiv.max || Ps < 0 || Ps > os.subDiv.max || Os < 0 || Os > os.subDiv.max ? null : os.facetPartitioning[Es + os.subDiv.max * Ps + os.subDiv.max * os.subDiv.max * Os]
          }
          getClosestFacetAtCoordinates(ss, Cs, ts, ks) {
            let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Ps = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Os = this.getWorldMatrix(),
              zs = Es.j.Matrix[5];
            Os.invertToRef(zs);
            const hs = Es.j.pH[8];
            Es.r.TransformCoordinatesFromFloatsToRef(ss, Cs, ts, zs, hs);
            const ps = this.getClosestFacetAtLocalCoordinates(hs.x, hs.y, hs.z, ks, os, Ps);
            return ks && Es.r.TransformCoordinatesFromFloatsToRef(ks.x, ks.y, ks.z, Os, ks), ps
          }
          getClosestFacetAtLocalCoordinates(ss, Cs, ts, ks) {
            let os, Es, Ps, Os, zs, hs, ps, xs, Ds = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              qs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              fs = null;
            const Hs = this.getFacetLocalPositions(),
              Ts = this.getFacetLocalNormals(),
              Ms = this.getFacetsAtLocalCoordinates(ss, Cs, ts);
            if (!Ms) return null;
            let ws, Xs, As, Ss, us = Number.MAX_VALUE;
            for (let ns = 0; ns < Ms.length; ns++) Xs = Ms[ns], As = Ts[Xs], Ss = Hs[Xs], Os = (ss - Ss.x) * As.x + (Cs - Ss.y) * As.y + (ts - Ss.z) * As.z, (!Ds || Ds && qs && Os >= 0 || Ds && !qs && Os <= 0) && (Os = As.x * Ss.x + As.y * Ss.y + As.z * Ss.z, zs = -(As.x * ss + As.y * Cs + As.z * ts - Os) / (As.x * As.x + As.y * As.y + As.z * As.z), hs = ss + As.x * zs, ps = Cs + As.y * zs, xs = ts + As.z * zs, os = hs - ss, Es = ps - Cs, Ps = xs - ts, ws = os * os + Es * Es + Ps * Ps, ws < us && (us = ws, fs = Xs, ks && (ks.x = hs, ks.y = ps, ks.z = xs)));
            return fs
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            return ss.facetDataEnabled && (ss.facetDataEnabled = !1, ss.facetPositions = [], ss.facetNormals = [], ss.facetPartitioning = new Array, ss.facetParameters = {}, ss.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(ss, Cs) {
            return this
          }
          createNormals(ss) {
            const Cs = this.getVerticesData(Ps.m.PositionKind),
              ts = this.DOs();
            let ks;
            return ks = this.isVerticesDataPresent(Ps.m.NormalKind) ? this.getVerticesData(Ps.m.NormalKind) : [], Os.e.ComputeNormals(Cs, ts, ks, {
              useRightHandedSystem: this.JY().useRightHandedSystem
            }), this.setVerticesData(Ps.m.NormalKind, ks, ss), this
          }
          async optimizeIndicesAsync() {
            const ss = this.DOs();
            if (!ss) return this;
            const {
              OptimizeIndices: Cs
            } = await ts.e(703).then((() => ts(57418)));
            return Cs(ss), this.setIndices(ss, this.getTotalVertices()), this
          }
          alignWithNormal(ss, Cs) {
            Cs || (Cs = Ss.b.Y);
            const ts = Es.j.pH[0],
              ks = Es.j.pH[1];
            return Es.r.CrossToRef(Cs, ss, ks), Es.r.CrossToRef(ss, ks, ts), this.rotationQuaternion ? Es.d.RotationQuaternionFromAxisToRef(ts, ss, ks, this.rotationQuaternion) : Es.r.RotationFromAxisToRef(ts, ss, ks, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, Ts.j)("EdgesRenderer")
          }
          enableEdgesRendering(ss, Cs, ts) {
            throw (0, Ts.j)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.zK.filter((ss => ss.emitter === this))
          }
        }, (() => {
          const ts = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ds[Symbol.metadata] ?? null) : void 0;
          Cs = [ns.d.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, ks.h)(ss, null, Cs, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: ss => "_ApplySkeleton" in ss,
              get: ss => ss._ApplySkeleton
            },
            metadata: ts
          }, null, qs), ts && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ts
          })
        })(), ss.OCCLUSION_TYPE_NONE = ((0, ks.k)(ss, qs), 0), ss.OCCLUSION_TYPE_OPTIMISTIC = 1, ss.OCCLUSION_TYPE_STRICT = 2, ss.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, ss.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, ss.CULLINGSTRATEGY_STANDARD = 0, ss.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, ss.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, ss.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, ss.DefaultIsPickable = !0, ss
      })(),
      cs = !1;

    function Ks() {
      cs || (cs = !0, (0, ls.g)("BABYLON.AbstractMesh", bs))
    }(qs = bs.prototype).createOrUpdateSubmeshesOctree ?? (qs.createOrUpdateSubmeshesOctree = (0, Ts.i)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (fs = bs.prototype).getPhysicsImpostor ?? (fs.getPhysicsImpostor = (0, Ts.i)("AbstractMesh", "getPhysicsImpostor")), (Hs = bs.prototype).setPhysicsLinkWith ?? (Hs.setPhysicsLinkWith = (0, Ts.i)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(bs.prototype, "occlusionRetryCount") || Object.defineProperty(bs.prototype, "occlusionRetryCount", (0, Ts.g)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(bs.prototype, "occlusionType") || Object.defineProperty(bs.prototype, "occlusionType", (0, Ts.g)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(bs.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(bs.prototype, "occlusionQueryAlgorithmType", (0, Ts.g)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(bs.prototype, "isOccluded") || Object.defineProperty(bs.prototype, "isOccluded", (0, Ts.g)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(bs.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(bs.prototype, "isOcclusionQueryInProgress", (0, Ts.g)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(bs.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(bs.prototype, "forceRenderingWhenOccluded", (0, Ts.g)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(bs.prototype, "occlusionForRenderPassId") || Object.defineProperty(bs.prototype, "occlusionForRenderPassId", (0, Ts.g)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(bs.prototype, "decalMap") || Object.defineProperty(bs.prototype, "decalMap", (0, Ts.g)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(bs.prototype, "E_") || Object.defineProperty(bs.prototype, "E_", (0, Ts.g)("AbstractMesh", "E_")), Object.getOwnPropertyDescriptor(bs.prototype, "physicsImpostor") || Object.defineProperty(bs.prototype, "physicsImpostor", (0, Ts.g)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(bs.prototype, "showBoundingBox") || Object.defineProperty(bs.prototype, "showBoundingBox", (0, Ts.g)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(bs.prototype, "edgesRenderer") || Object.defineProperty(bs.prototype, "edgesRenderer", (0, Ts.g)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(bs.prototype, "renderOutline") || Object.defineProperty(bs.prototype, "renderOutline", (0, Ts.g)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(bs.prototype, "renderOverlay") || Object.defineProperty(bs.prototype, "renderOverlay", (0, Ts.g)("AbstractMesh", "renderOverlay"))
  },
  43975: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ms
    });
    var ks = ts(40170),
      os = ts(40282),
      Es = ts(43967),
      Ps = ts(43716),
      Os = ts(43852),
      zs = ts(43984),
      hs = ts(43860),
      ps = ts(43686),
      xs = ts(41872),
      Ds = ts(43616),
      qs = ts(43872),
      fs = ts(40194),
      Hs = ts(43986),
      Ts = ts(43659);
    class Ms {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(ss) {
        this._boundingBias ? this._boundingBias.UW(ss) : this._boundingBias = ss.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(ss) {
        const Cs = new Ms(Ms.RandomId(), ss.JY());
        return Cs.applyToMesh(ss), Cs
      }
      get meshes() {
        return this._meshes
      }
      constructor(ss, Cs, ts) {
        let os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new ks.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new ks.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Cs || fs.e.LastCreatedScene, this._scene && (this.id = ss, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.zH(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = os, null !== Ps && (this._totalVertices = Ps), ts ? this.setAllVerticesData(ts, os) : null === Ps && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), Es && (this.applyToMesh(Es), Es.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      JY() {
        return this._scene
      }
      zH() {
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
        for (const Cs in this._vertexBuffers) ss.add(this._vertexBuffers[Cs].getWrapperBuffer());
        ss.forEach((ss => {
          ss._rebuild()
        }))
      }
      setAllVerticesData(ss, Cs) {
        ss.applyToGeometry(this, Cs), this._notifyUpdate()
      }
      setVerticesData(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 ? arguments[3] : void 0;
        ts && Array.isArray(Cs) && (Cs = new Float32Array(Cs));
        const os = new Ps.m(this._engine, Cs, ss, {
          updatable: ts,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: ks,
          label: "Geometry_" + this.id + "_" + ss
        });
        this.setVerticesBuffer(os)
      }
      removeVerticesData(ss) {
        this._vertexBuffers[ss] && (this._vertexBuffers[ss].dispose(), delete this._vertexBuffers[ss]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const os = ss.getKind();
        this._vertexBuffers[os] && ts && this._vertexBuffers[os].dispose(), ss._buffer && ss._ownsBuffer && ss._buffer._increaseReferences(), this._vertexBuffers[os] = ss;
        const Es = this._meshes,
          Os = Es.length;
        if (os === Ps.m.PositionKind) {
          this._totalVertices = Cs ?? ss._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : ss.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const ts = this._extend && this._extend.minimum || new ks.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            os = this._extend && this._extend.maximum || new ks.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let ss = 0; ss < Os; ss++) {
            const Cs = Es[ss];
            Cs.buildBoundingInfo(ts, os), Cs._createGlobalSubMesh(Cs.isUnIndexed), Cs.computeWorldMatrix(!0), Cs.synchronizeInstances()
          }
        }
        this._notifyUpdate(os)
      }
      updateVerticesDataDirectly(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const os = this.getVertexBuffer(ss);
        os && (os.updateDirectly(Cs, ts, ks), this._notifyUpdate(ss))
      }
      updateVerticesData(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = this.getVertexBuffer(ss);
        ks && (ks.update(Cs), ss === Ps.m.PositionKind && this._updateBoundingInfo(ts, Cs), this._notifyUpdate(ss))
      }
      _updateBoundingInfo(ss, Cs) {
        if (ss && this._updateExtend(Cs), this._resetPointsArrayCache(), ss) {
          const ss = this._meshes;
          for (const Cs of ss) {
            Cs.hasBoundingInfo ? Cs.P_().reConstruct(this._extend.minimum, this._extend.maximum) : Cs.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const ss = Cs.sK;
            for (const Cs of ss) Cs.refreshBoundingInfo()
          }
        }
      }
      _bind(ss, Cs, ts, ks) {
        if (!ss) return;
        void 0 === Cs && (Cs = this._indexBuffer);
        const os = this.getVertexBuffers();
        if (!os) return;
        if (Cs != this._indexBuffer || !this._vertexArrayObjects && !ks) return void this._engine.bindBuffers(os, Cs, ss, ts);
        const Es = ks || this._vertexArrayObjects,
          Ps = this._engine;
        Es[ss.key] || (Es[ss.key] = Ps.recordVertexArrayObject(os, Cs, ss, ts)), Ps.bindVertexArrayObject(Es[ss.key], Cs)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(ss, Cs, ts) {
        const ks = this.getVertexBuffer(ss);
        return ks ? ks.getFloatData(this._totalVertices, ts || Cs && 1 !== this._meshes.length) : null
      }
      copyVerticesData(ss, Cs) {
        const ts = this.getVertexBuffer(ss);
        if (!ts) return;
        Cs[ss] || (Cs[ss] = new Float32Array(this._totalVertices * ts.getSize()));
        const ks = ts.getData();
        ks && (0, Ts.f)(ks, ts.getSize(), ts.type, ts.byteOffset, ts.byteStride, ts.normalized, this._totalVertices, Cs[ss])
      }
      isVertexBufferUpdatable(ss) {
        const Cs = this._vertexBuffers[ss];
        return !!Cs && Cs.isUpdatable()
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
        let Cs;
        if (!this._vertexBuffers && this._delayInfo)
          for (Cs in this._delayInfo) ss.push(Cs);
        else
          for (Cs in this._vertexBuffers) ss.push(Cs);
        return ss
      }
      updateIndices(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const ks = ss.length !== this._indices.length;
            if (ts || (this._indices = ss.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, ss, Cs), ks)
              for (const ss of this._meshes) ss._createGlobalSubMesh(!0)
          } else this.setIndices(ss, null, !0)
      }
      setIndexBuffer(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = ss, this._totalVertices = Cs, this._totalIndices = ts, ss.is32Bits = null === ks ? Cs > 65535 : ks;
        for (const os of this._meshes) os._createGlobalSubMesh(!0), os.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = ss, this._indexBufferIsUpdatable = ts, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, ts, "Geometry_" + this.id + "_IndexBuffer")), void 0 != Cs && (this._totalVertices = Cs);
        for (const os of this._meshes) os._createGlobalSubMesh(!ks), os.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      DOs(ss, Cs) {
        if (!this.isReady()) return null;
        const ts = this._indices;
        return Cs || ss && 1 !== this._meshes.length ? ts.slice() : ts
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        ss && this._vertexArrayObjects && this._vertexArrayObjects[ss.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[ss.key]), delete this._vertexArrayObjects[ss.key])
      }
      releaseForMesh(ss, Cs) {
        const ts = this._meshes,
          ks = ts.indexOf(ss); - 1 !== ks && (ts.splice(ks, 1), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject(), ss._geometry = null, 0 === ts.length && Cs && this.dispose())
      }
      applyToMesh(ss) {
        if (ss._geometry === this) return;
        const Cs = ss._geometry;
        Cs && Cs.releaseForMesh(ss), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject();
        const ts = this._meshes;
        ss._geometry = this, ss._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), ts.push(ss), this.isReady() ? this._applyToMesh(ss) : this._boundingInfo && ss.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!ss && (ss = this.getVerticesData(Ps.m.PositionKind), !ss)) return;
          this._extend = (0, qs.f)(ss, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(ss) {
        for (const Cs in this._vertexBuffers) {
          const ts = this._vertexBuffers[Cs];
          ts._buffer.getBuffer() || ts.create(), Cs === Ps.m.PositionKind && (this._extend || this._updateExtend(), ss.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ss._createGlobalSubMesh(ss.isUnIndexed), ss._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), ss._syncGeometryWithMorphTargetManager(), ss.synchronizeInstances()
      }
      _notifyUpdate(ss) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, ss), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const Cs of this._meshes) Cs._markSubMeshesAsAttributesDirty()
      }
      load(ss, Cs) {
        2 !== this.delayLoadState && (this.isReady() ? Cs && Cs() : (this.delayLoadState = 2, this._queueLoad(ss, Cs)))
      }
      _queueLoad(ss, Cs) {
        this.delayLoadingFile && (ss.addPendingData(this), (async () => {
          try {
            const ts = await ss._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void ss.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(ts), this), this.delayLoadState = 1, this._delayInfo = [], ss.removePendingData(this);
            const ks = this._meshes,
              os = ks.length;
            for (let ss = 0; ss < os; ss++) this._applyToMesh(ks[ss]);
            Cs && Cs()
          } catch (ts) {
            ss.removePendingData(this), ss.gR || xs.e.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${ts}`)
          }
        })())
      }
      toLeftHanded() {
        const ss = this.DOs(!1);
        if (null != ss && ss.length > 0) {
          for (let Cs = 0; Cs < ss.length; Cs += 3) {
            const ts = ss[Cs + 0];
            ss[Cs + 0] = ss[Cs + 2], ss[Cs + 2] = ts
          }
          this.setIndices(ss)
        }
        const Cs = this.getVerticesData(Ps.m.PositionKind, !1);
        if (null != Cs && Cs.length > 0) {
          for (let ss = 0; ss < Cs.length; ss += 3) Cs[ss + 2] = -Cs[ss + 2];
          this.setVerticesData(Ps.m.PositionKind, Cs, !1)
        }
        const ts = this.getVerticesData(Ps.m.NormalKind, !1);
        if (null != ts && ts.length > 0) {
          for (let ss = 0; ss < ts.length; ss += 3) ts[ss + 2] = -ts[ss + 2];
          this.setVerticesData(Ps.m.NormalKind, ts, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const ss = this.getVerticesData(Ps.m.PositionKind);
        if (!ss || 0 === ss.length) return !1;
        for (let Cs = 3 * this._positionsCache.length, ts = this._positionsCache.length; Cs < ss.length; Cs += 3, ++ts) this._positionsCache[ts] = ks.r.FromArray(ss, Cs);
        for (let Cs = 0, ts = 0; Cs < ss.length; Cs += 3, ++ts) this._positionsCache[ts].set(ss[0 + Cs], ss[1 + Cs], ss[2 + Cs]);
        return this._positionsCache.length = ss.length / 3, this._positions = this._positionsCache, !0
      }
      gR() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const ts in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[ts]);
          this._vertexArrayObjects = {};
          const ss = this._meshes,
            Cs = ss.length;
          for (let ts = 0; ts < Cs; ts++) ss[ts]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const ss = this._meshes,
          Cs = ss.length;
        let ts;
        for (ts = 0; ts < Cs; ts++) this.releaseForMesh(ss[ts]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const ks in this._vertexBuffers) this._vertexBuffers[ks].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const ss = this._parentContainer.geometries.indexOf(this);
          ss > -1 && this._parentContainer.geometries.splice(ss, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(ss) {
        const Cs = new Ms(ss, this._scene),
          ts = this.DOs(void 0, !0);
        ts && Cs.setIndices(ts);
        let ks, os = !1;
        for (ks in this._vertexBuffers) {
          const ss = this.getVertexBuffer(ks),
            ts = ss.getData();
          if (!ts) continue;
          const Es = ss.isUpdatable(),
            Os = ss.getSize(),
            {
              type: zs,
              byteOffset: hs,
              byteStride: ps,
              normalized: xs
            } = ss;
          os = os || Es;
          let Ds = this._totalVertices;
          if (ss.getIsInstanced()) {
            let ss;
            ss = ts instanceof Array ? 4 * ts.length : ts.byteLength, Ds = ss / ps
          }
          const qs = (0, Ts.r)(ts, Os, zs, hs, ps, Ds, !0),
            fs = new Ps.m(this._engine, qs, ks, {
              updatable: Es,
              useBytes: !1,
              stride: Os,
              size: Os,
              offset: 0,
              type: zs,
              normalized: xs,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            });
          Cs.setVerticesBuffer(fs, Ds)
        }
        for (ks in Cs._updatable = os, Cs.delayLoadState = this.delayLoadState, Cs.delayLoadingFile = this.delayLoadingFile, Cs._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) Cs._delayInfo = Cs._delayInfo || [], Cs._delayInfo.push(ks);
        return Cs._boundingInfo = new hs.b(this._extend.minimum, this._extend.maximum), Cs
      }
      serialize() {
        const ss = {};
        return ss.id = this.id, ss.uniqueId = this.uniqueId, ss.updatable = this._updatable, Ds.b && Ds.b.HasTags(this) && (ss.tags = Ds.b.GetTags(this)), ss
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
        return this.isVerticesDataPresent(Ps.m.PositionKind) && (ss.positions = this._toNumberArray(this.getVerticesData(Ps.m.PositionKind)), this.isVertexBufferUpdatable(Ps.m.PositionKind) && (ss.positionsUpdatable = !0)), this.isVerticesDataPresent(Ps.m.NormalKind) && (ss.normals = this._toNumberArray(this.getVerticesData(Ps.m.NormalKind)), this.isVertexBufferUpdatable(Ps.m.NormalKind) && (ss.normalsUpdatable = !0)), this.isVerticesDataPresent(Ps.m.TangentKind) && (ss.tangents = this._toNumberArray(this.getVerticesData(Ps.m.TangentKind)), this.isVertexBufferUpdatable(Ps.m.TangentKind) && (ss.tangentsUpdatable = !0)), this.isVerticesDataPresent(Ps.m.UVKind) && (ss.uvs = this._toNumberArray(this.getVerticesData(Ps.m.UVKind)), this.isVertexBufferUpdatable(Ps.m.UVKind) && (ss.uvsUpdatable = !0)), this.isVerticesDataPresent(Ps.m.UV2Kind) && (ss.uvs2 = this._toNumberArray(this.getVerticesData(Ps.m.UV2Kind)), this.isVertexBufferUpdatable(Ps.m.UV2Kind) && (ss.uvs2Updatable = !0)), this.isVerticesDataPresent(Ps.m.UV3Kind) && (ss.uvs3 = this._toNumberArray(this.getVerticesData(Ps.m.UV3Kind)), this.isVertexBufferUpdatable(Ps.m.UV3Kind) && (ss.uvs3Updatable = !0)), this.isVerticesDataPresent(Ps.m.UV4Kind) && (ss.uvs4 = this._toNumberArray(this.getVerticesData(Ps.m.UV4Kind)), this.isVertexBufferUpdatable(Ps.m.UV4Kind) && (ss.uvs4Updatable = !0)), this.isVerticesDataPresent(Ps.m.UV5Kind) && (ss.uvs5 = this._toNumberArray(this.getVerticesData(Ps.m.UV5Kind)), this.isVertexBufferUpdatable(Ps.m.UV5Kind) && (ss.uvs5Updatable = !0)), this.isVerticesDataPresent(Ps.m.UV6Kind) && (ss.uvs6 = this._toNumberArray(this.getVerticesData(Ps.m.UV6Kind)), this.isVertexBufferUpdatable(Ps.m.UV6Kind) && (ss.uvs6Updatable = !0)), this.isVerticesDataPresent(Ps.m.ColorKind) && (ss.colors = this._toNumberArray(this.getVerticesData(Ps.m.ColorKind)), this.isVertexBufferUpdatable(Ps.m.ColorKind) && (ss.colorsUpdatable = !0)), this.isVerticesDataPresent(Ps.m.MatricesIndicesKind) && (ss.matricesIndices = this._toNumberArray(this.getVerticesData(Ps.m.MatricesIndicesKind)), ss.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(Ps.m.MatricesIndicesKind) && (ss.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(Ps.m.MatricesWeightsKind) && (ss.matricesWeights = this._toNumberArray(this.getVerticesData(Ps.m.MatricesWeightsKind)), this.isVertexBufferUpdatable(Ps.m.MatricesWeightsKind) && (ss.matricesWeightsUpdatable = !0)), ss.indices = this._toNumberArray(this.DOs()), ss
      }
      static ExtractFromMesh(ss, Cs) {
        const ts = ss._geometry;
        return ts ? ts.copy(Cs) : null
      }
      static RandomId() {
        return ps.h.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(ss, Cs) {
        for (let ts = 0; ts < Cs.geometries.length; ts++)
          if (Cs.geometries[ts]._loadedUniqueId === ss) return Cs.geometries[ts];
        return null
      }
      static _ImportGeometry(ss, Cs) {
        const ts = Cs.JY(),
          ks = ss.geometryUniqueId,
          Es = ss.geometryId;
        if (ks || Es) {
          const ss = ks ? this._GetGeometryByLoadedUniqueId(ks, ts) : ts.getGeometryById(Es);
          ss && ss.applyToMesh(Cs)
        } else if (ss instanceof ArrayBuffer) {
          const ts = Cs._binaryInfo;
          if (ts.positionsAttrDesc && ts.positionsAttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.positionsAttrDesc.offset, ts.positionsAttrDesc.count);
            Cs.setVerticesData(Ps.m.PositionKind, ks, !1)
          }
          if (ts.normalsAttrDesc && ts.normalsAttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.normalsAttrDesc.offset, ts.normalsAttrDesc.count);
            Cs.setVerticesData(Ps.m.NormalKind, ks, !1)
          }
          if (ts.tangetsAttrDesc && ts.tangetsAttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.tangetsAttrDesc.offset, ts.tangetsAttrDesc.count);
            Cs.setVerticesData(Ps.m.TangentKind, ks, !1)
          }
          if (ts.uvsAttrDesc && ts.uvsAttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.uvsAttrDesc.offset, ts.uvsAttrDesc.count);
            if (Hs.b)
              for (let ss = 1; ss < ks.length; ss += 2) ks[ss] = 1 - ks[ss];
            Cs.setVerticesData(Ps.m.UVKind, ks, !1)
          }
          if (ts.uvs2AttrDesc && ts.uvs2AttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.uvs2AttrDesc.offset, ts.uvs2AttrDesc.count);
            if (Hs.b)
              for (let ss = 1; ss < ks.length; ss += 2) ks[ss] = 1 - ks[ss];
            Cs.setVerticesData(Ps.m.UV2Kind, ks, !1)
          }
          if (ts.uvs3AttrDesc && ts.uvs3AttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.uvs3AttrDesc.offset, ts.uvs3AttrDesc.count);
            if (Hs.b)
              for (let ss = 1; ss < ks.length; ss += 2) ks[ss] = 1 - ks[ss];
            Cs.setVerticesData(Ps.m.UV3Kind, ks, !1)
          }
          if (ts.uvs4AttrDesc && ts.uvs4AttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.uvs4AttrDesc.offset, ts.uvs4AttrDesc.count);
            if (Hs.b)
              for (let ss = 1; ss < ks.length; ss += 2) ks[ss] = 1 - ks[ss];
            Cs.setVerticesData(Ps.m.UV4Kind, ks, !1)
          }
          if (ts.uvs5AttrDesc && ts.uvs5AttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.uvs5AttrDesc.offset, ts.uvs5AttrDesc.count);
            if (Hs.b)
              for (let ss = 1; ss < ks.length; ss += 2) ks[ss] = 1 - ks[ss];
            Cs.setVerticesData(Ps.m.UV5Kind, ks, !1)
          }
          if (ts.uvs6AttrDesc && ts.uvs6AttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.uvs6AttrDesc.offset, ts.uvs6AttrDesc.count);
            if (Hs.b)
              for (let ss = 1; ss < ks.length; ss += 2) ks[ss] = 1 - ks[ss];
            Cs.setVerticesData(Ps.m.UV6Kind, ks, !1)
          }
          if (ts.colorsAttrDesc && ts.colorsAttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.colorsAttrDesc.offset, ts.colorsAttrDesc.count);
            Cs.setVerticesData(Ps.m.ColorKind, ks, !1, ts.colorsAttrDesc.stride)
          }
          if (ts.matricesIndicesAttrDesc && ts.matricesIndicesAttrDesc.count > 0) {
            const ks = new Int32Array(ss, ts.matricesIndicesAttrDesc.offset, ts.matricesIndicesAttrDesc.count),
              os = [];
            for (let ss = 0; ss < ks.length; ss++) {
              const Cs = ks[ss];
              os.push(255 & Cs), os.push((65280 & Cs) >> 8), os.push((16711680 & Cs) >> 16), os.push(Cs >> 24 & 255)
            }
            Cs.setVerticesData(Ps.m.MatricesIndicesKind, os, !1)
          }
          if (ts.matricesIndicesExtraAttrDesc && ts.matricesIndicesExtraAttrDesc.count > 0) {
            const ks = new Int32Array(ss, ts.matricesIndicesExtraAttrDesc.offset, ts.matricesIndicesExtraAttrDesc.count),
              os = [];
            for (let ss = 0; ss < ks.length; ss++) {
              const Cs = ks[ss];
              os.push(255 & Cs), os.push((65280 & Cs) >> 8), os.push((16711680 & Cs) >> 16), os.push(Cs >> 24 & 255)
            }
            Cs.setVerticesData(Ps.m.MatricesIndicesExtraKind, os, !1)
          }
          if (ts.matricesWeightsAttrDesc && ts.matricesWeightsAttrDesc.count > 0) {
            const ks = new Float32Array(ss, ts.matricesWeightsAttrDesc.offset, ts.matricesWeightsAttrDesc.count);
            Cs.setVerticesData(Ps.m.MatricesWeightsKind, ks, !1)
          }
          if (ts.indicesAttrDesc && ts.indicesAttrDesc.count > 0) {
            const ks = new Int32Array(ss, ts.indicesAttrDesc.offset, ts.indicesAttrDesc.count);
            Cs.setIndices(ks, null)
          }
          if (ts.subMeshesAttrDesc && ts.subMeshesAttrDesc.count > 0) {
            const ks = new Int32Array(ss, ts.subMeshesAttrDesc.offset, 5 * ts.subMeshesAttrDesc.count);
            Cs.sK = [];
            for (let ss = 0; ss < ts.subMeshesAttrDesc.count; ss++) {
              const ts = ks[5 * ss + 0],
                os = ks[5 * ss + 1],
                Es = ks[5 * ss + 2],
                Ps = ks[5 * ss + 3],
                zs = ks[5 * ss + 4];
              Os.d.AddToMesh(ts, os, Es, Ps, zs, Cs)
            }
          }
        } else if (ss.positions && ss.normals && ss.indices) {
          if (Cs.setVerticesData(Ps.m.PositionKind, ss.positions, ss.positions._updatable || ss.positionsUpdatable), Cs.setVerticesData(Ps.m.NormalKind, ss.normals, ss.normals._updatable || ss.normalsUpdatable), ss.tangents && Cs.setVerticesData(Ps.m.TangentKind, ss.tangents, ss.tangents._updatable || ss.tangentsUpdatable), ss.uvs && Cs.setVerticesData(Ps.m.UVKind, ss.uvs, ss.uvs._updatable || ss.uvsUpdatable), ss.uvs2 && Cs.setVerticesData(Ps.m.UV2Kind, ss.uvs2, ss.uvs2._updatable || ss.uvs2Updatable), ss.uvs3 && Cs.setVerticesData(Ps.m.UV3Kind, ss.uvs3, ss.uvs3._updatable || ss.uvs3Updatable), ss.uvs4 && Cs.setVerticesData(Ps.m.UV4Kind, ss.uvs4, ss.uvs4._updatable || ss.uvs4Updatable), ss.uvs5 && Cs.setVerticesData(Ps.m.UV5Kind, ss.uvs5, ss.uvs5._updatable || ss.uvs5Updatable), ss.uvs6 && Cs.setVerticesData(Ps.m.UV6Kind, ss.uvs6, ss.uvs6._updatable || ss.uvs6Updatable), ss.colors && Cs.setVerticesData(Ps.m.ColorKind, os.f.CheckColors4(ss.colors, ss.positions.length / 3), ss.colors._updatable), ss.matricesIndices)
            if (ss.matricesIndices._isExpanded || ss.matricesIndicesExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExpanded, Cs.setVerticesData(Ps.m.MatricesIndicesKind, ss.matricesIndices, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable);
            else {
              const ts = [];
              for (let Cs = 0; Cs < ss.matricesIndices.length; Cs++) {
                const ks = ss.matricesIndices[Cs];
                ts.push(255 & ks), ts.push((65280 & ks) >> 8), ts.push((16711680 & ks) >> 16), ts.push(ks >> 24 & 255)
              }
              Cs.setVerticesData(Ps.m.MatricesIndicesKind, ts, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable)
            } if (ss.matricesIndicesExtra)
            if (ss.matricesIndicesExtraExpanded || ss.matricesIndicesExtra._isExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExtraExpanded, Cs.setVerticesData(Ps.m.MatricesIndicesExtraKind, ss.matricesIndicesExtra, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable);
            else {
              const ts = [];
              for (let Cs = 0; Cs < ss.matricesIndicesExtra.length; Cs++) {
                const ks = ss.matricesIndicesExtra[Cs];
                ts.push(255 & ks), ts.push((65280 & ks) >> 8), ts.push((16711680 & ks) >> 16), ts.push(ks >> 24 & 255)
              }
              Cs.setVerticesData(Ps.m.MatricesIndicesExtraKind, ts, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable)
            } ss.matricesWeights && (Ms._CleanMatricesWeights(ss, Cs), Cs.setVerticesData(Ps.m.MatricesWeightsKind, ss.matricesWeights, ss.matricesWeights._updatable)), ss.matricesWeightsExtra && Cs.setVerticesData(Ps.m.MatricesWeightsExtraKind, ss.matricesWeightsExtra, ss.matricesWeights._updatable), Cs.setIndices(ss.indices, null)
        }
        if (ss.sK) {
          Cs.sK = [];
          for (let ts = 0; ts < ss.sK.length; ts++) {
            const ks = ss.sK[ts];
            Os.d.AddToMesh(ks.materialIndex, ks.verticesStart, ks.verticesCount, ks.indexStart, ks.indexCount, Cs)
          }
        }
        Cs._shouldGenerateFlatShading && (Cs.convertToFlatShadedMesh(), Cs._shouldGenerateFlatShading = !1), Cs.computeWorldMatrix(!0), ts.onMeshImportedObservable.notifyObservers(Cs)
      }
      static _CleanMatricesWeights(ss, Cs) {
        const ts = .001;
        if (!zs.d.CleanBoneMatrixWeights) return;
        let ks;
        if (!(ss.skeletonId > -1)) return;
        {
          const ts = Cs.JY().getLastSkeletonById(ss.skeletonId);
          if (!ts) return;
          ks = ts.bones.length
        }
        const os = Cs.getVerticesData(Ps.m.MatricesIndicesKind),
          Es = Cs.getVerticesData(Ps.m.MatricesIndicesExtraKind),
          Os = ss.matricesWeights,
          hs = ss.matricesWeightsExtra,
          ps = ss.numBoneInfluencer,
          xs = Os.length;
        for (let Ps = 0; Ps < xs; Ps += 4) {
          let ss = 0,
            Cs = -1;
          for (let ks = 0; ks < 4; ks++) {
            const os = Os[Ps + ks];
            ss += os, os < ts && Cs < 0 && (Cs = ks)
          }
          if (hs)
            for (let ks = 0; ks < 4; ks++) {
              const os = hs[Ps + ks];
              ss += os, os < ts && Cs < 0 && (Cs = ks + 4)
            }
          if ((Cs < 0 || Cs > ps - 1) && (Cs = ps - 1), ss > ts) {
            const Cs = 1 / ss;
            for (let ss = 0; ss < 4; ss++) Os[Ps + ss] *= Cs;
            if (hs)
              for (let ss = 0; ss < 4; ss++) hs[Ps + ss] *= Cs
          } else Cs >= 4 ? (hs[Ps + Cs - 4] = 1 - ss, Es[Ps + Cs - 4] = ks) : (Os[Ps + Cs] = 1 - ss, os[Ps + Cs] = ks)
        }
        Cs.setVerticesData(Ps.m.MatricesIndicesKind, os), ss.matricesWeightsExtra && Cs.setVerticesData(Ps.m.MatricesIndicesExtraKind, Es)
      }
      static Parse(ss, Cs, ts) {
        const os = new Ms(ss.id, Cs, void 0, ss.updatable);
        return os._loadedUniqueId = ss.uniqueId, Ds.b && Ds.b.AddTagsTo(os, ss.tags), ss.delayLoadingFile ? (os.delayLoadState = 4, os.delayLoadingFile = ts + ss.delayLoadingFile, os._boundingInfo = new hs.b(ks.r.FromArray(ss.boundingBoxMinimum), ks.r.FromArray(ss.boundingBoxMaximum)), os._delayInfo = [], ss.hasUVs && os._delayInfo.push(Ps.m.UVKind), ss.hasUVs2 && os._delayInfo.push(Ps.m.UV2Kind), ss.hasUVs3 && os._delayInfo.push(Ps.m.UV3Kind), ss.hasUVs4 && os._delayInfo.push(Ps.m.UV4Kind), ss.hasUVs5 && os._delayInfo.push(Ps.m.UV5Kind), ss.hasUVs6 && os._delayInfo.push(Ps.m.UV6Kind), ss.hasColors && os._delayInfo.push(Ps.m.ColorKind), ss.hasMatricesIndices && os._delayInfo.push(Ps.m.MatricesIndicesKind), ss.hasMatricesWeights && os._delayInfo.push(Ps.m.MatricesWeightsKind), os._delayLoadingFunction = Es.e.ImportVertexData) : Es.e.ImportVertexData(ss, os), Cs.pushGeometry(os, !0), os
      }
    }
  },
  44024: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => xs,
      f: () => fs
    });
    var ks = ts(40170),
      os = ts(41872),
      Es = ts(43995),
      Ps = ts(43954),
      Os = ts(41868),
      zs = ts(43997),
      hs = ts(43716),
      ps = ts(40220);
    class xs extends Es.d {
      constructor(ss, Cs) {
        super(ss, Cs.JY()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Cs.Dks(this), this._sourceMesh = Cs, this._unIndexed = Cs._unIndexed, this.position.UW(Cs.position), this.rotation.UW(Cs.rotation), this.jx.UW(Cs.jx), Cs.rotationQuaternion && (this.rotationQuaternion = Cs.rotationQuaternion.clone()), this.animations = Cs.animations.slice();
        for (const ts of Cs.getAnimationRanges()) null != ts && this.createAnimationRange(ts.name, ts.from, ts.to);
        if (this.infiniteDistance = Cs.infiniteDistance, this.setPivotMatrix(Cs.getPivotMatrix()), Cs.skeleton || Cs.morphTargetManager || !Cs.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const ss = Cs.P_();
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
        this._sourceMesh?.receiveShadows !== ss && os.e.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(ss) {
        this._sourceMesh?.material !== ss && os.e.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(ss) {
        this._sourceMesh?.visibility !== ss && os.e.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(ss) {
        this._sourceMesh?.skeleton !== ss && os.e.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(ss) {
        this._sourceMesh && ss !== this._sourceMesh.renderingGroupId && os.e.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(ss) {
        this._sourceMesh && ss !== this._sourceMesh.meshBlendingTag && os.e.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get jps() {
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
      getVerticesData(ss, Cs, ts) {
        return this._sourceMesh.getVerticesData(ss, Cs, ts)
      }
      copyVerticesData(ss, Cs) {
        this._sourceMesh.copyVerticesData(ss, Cs)
      }
      getVertexBuffer(ss, Cs) {
        return this._sourceMesh.getVertexBuffer(ss, Cs)
      }
      setVerticesData(ss, Cs, ts, ks) {
        return this.jps && this.jps.setVerticesData(ss, Cs, ts, ks), this.jps
      }
      updateVerticesData(ss, Cs, ts, ks) {
        return this.jps && this.jps.updateVerticesData(ss, Cs, ts, ks), this.jps
      }
      setIndices(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.jps && this.jps.setIndices(ss, Cs), this.jps
      }
      isVerticesDataPresent(ss) {
        return this._sourceMesh.isVerticesDataPresent(ss)
      }
      DOs() {
        return this._sourceMesh.DOs()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let ss, Cs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ts = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.P_().isLocked) return this;
        ss = "object" === typeof Cs ? Cs : {
          applySkeleton: Cs,
          applyMorph: ts
        };
        const ks = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(ss, null, hs.m.PositionKind), ks), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(ss, Cs) {
        if (super._activate(ss, Cs), this._sourceMesh.sK || os.e.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, ss), Cs) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== zs.f.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new ks.b);
          const ss = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, ks.j.pH[7].UW(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.UW(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.UW(ks.j.pH[7]), this._currentLOD._masterMesh = ss, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get kN() {
        return !0
      }
      getLOD(ss) {
        if (!ss) return this;
        const Cs = this.jps.getLODLevels();
        if (Cs && 0 !== Cs.length) {
          const Cs = this.P_();
          this._currentLOD = this.jps.getLOD(ss, Cs.Vps)
        } else this._currentLOD = this.jps;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(ss) {
        return this.jps._preActivateForIntermediateRendering(ss)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.sK)
          for (let ss = 0; ss < this._sourceMesh.sK.length; ss++) this._sourceMesh.sK[ss].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.P_().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const ks = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(ss);
        if (Os.c.DeepCopy(this, ks, ["name", "sK", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "jps", "kN", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "mps", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "zxs", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), Cs && (ks.parent = Cs), !ts)
          for (let os = 0; os < this.JY().meshes.length; os++) {
            const ss = this.JY().meshes[os];
            ss.parent === this && ss.clone(ss.name, ks)
          }
        return ks.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(ks), ks
      }
      dispose(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.fks(this), super.dispose(ss, Cs)
      }
      _serializeAsParent(ss) {
        super._serializeAsParent(ss), ss.parentId = this._sourceMesh.uniqueId, ss.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const ks = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0, Cs && Cs.newSourcedMesh);
        ks && ts && ts(this, ks);
        for (const os of this.getChildTransformNodes(!0)) os.instantiateHierarchy(ks, Cs, ts);
        return ks
      }
    }
    let Ds = !1;

    function qs(ss, Cs, ts, ks, os) {
      for (let Es = 0; Es < Cs.length; Es++) {
        const Ps = ss[Cs[Es]] ?? 0,
          Os = os + ts[Es];
        Ps.toArray ? Ps.toArray(ks, Os) : Ps.copyToArray ? Ps.copyToArray(ks, Os) : ks[Os] = Ps
      }
    }

    function fs() {
      Ds || (Ds = !0, Ps.b._instancedMeshFactory = (ss, Cs) => {
        const ts = new xs(ss, Cs);
        if (Cs.E_) {
          ts.E_ = {};
          for (const ss in Cs.E_) ts.E_[ss] = Cs.E_[ss]
        }
        return ts
      }, Ps.b.prototype.o_ = function(ss, Cs) {
        if (!this.E_) {
          this.E_ = {};
          for (const ss of this.instances) ss.E_ = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.zH().getCaps().vertexArrayObject ? {} : void 0
        }), this.E_[ss] = null, this._userInstancedBuffersStorage.strides[ss] = Cs;
        const ts = this._userInstancedBuffersStorage;
        ts.interleavedKinds = [], ts.interleavedOffsets = [], ts.interleavedRowStride = 0;
        for (const ks in ts.strides) ts.interleavedKinds.push(ks), ts.interleavedOffsets.push(ts.interleavedRowStride), ts.interleavedRowStride += ts.strides[ks];
        ts.interleavedData = new Float32Array(32 * ts.interleavedRowStride);
        for (const ks in ts.interleavedBuffers) ts.interleavedBuffers[ks].buffer.dispose();
        ts.interleavedBuffers = {}, ts.vertexBuffers[ss] = null;
        for (const ks of this.instances) ks.E_[ss] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, Ps.b.prototype._processInstancedBuffers = function(ss, Cs) {
        const ts = this._userInstancedBuffersStorage,
          ks = ts.interleavedRowStride;
        if (!ks) return;
        const os = ss ? ss.length : 0,
          Es = (os + 1) * ks;
        let Ps = ts.interleavedData;
        if (Ps.length < Es) {
          let ss = Ps.length;
          for (; ss < Es;) ss *= 2;
          Ps = ts.interleavedData = new Float32Array(ss)
        }
        const Os = ts.interleavedKinds,
          zs = ts.interleavedOffsets;
        let ps = 0;
        Cs && (qs(this.E_, Os, zs, Ps, ps), ps += ks);
        for (let hs = 0; hs < os; hs++) qs(ss[hs].E_, Os, zs, Ps, ps), ps += ks;
        let xs = "shared",
          Ds = ts.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (xs = this._instanceDataStorage.engine.currentRenderPassId, ts.renderPasses || (ts.renderPasses = {}), ts.renderPasses[xs] || (ts.renderPasses[xs] = {}), Ds = ts.renderPasses[xs]);
        const fs = ts.interleavedBuffers[xs];
        let Hs = !fs || fs.data !== Ps;
        for (let hs = 0; !Hs && hs < Os.length; hs++) Hs = !Ds[Os[hs]];
        if (!Hs) return void fs.buffer.updateDirectly(Ps, 0);
        fs?.buffer.dispose();
        const Ts = new hs.e(this.zH(), Ps, !0, ks, !1, !0);
        for (let hs = 0; hs < Os.length; hs++) {
          const ss = Os[hs],
            Cs = Ts.createVertexBuffer(ss, zs[hs], ts.strides[ss]);
          Cs.hashCode += Cs.byteOffset * 2 ** 24, Ds[ss] = Cs
        }
        ts.interleavedBuffers[xs] = {
          buffer: Ts,
          data: Ps
        }, this._invalidateInstanceVertexArrayObject()
      }, Ps.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const ss in this._userInstancedBuffersStorage.vertexArrayObjects) this.zH().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[ss]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, Ps.b.prototype._disposeInstanceSpecificData = function() {
        for (const Cs in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[Cs].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const Cs in this.E_) this._userInstancedBuffersStorage.vertexBuffers[Cs] && this._userInstancedBuffersStorage.vertexBuffers[Cs].dispose();
        const ss = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (ss) {
          for (const Cs in ss) ss[Cs].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.E_ = {}
      }, (0, ps.g)("BABYLON.InstancedMesh", xs))
    }
  },
  43954: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ms,
      e: () => CC,
      g: () => Zs
    });
    var ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms = ts(40199),
      ws = ts(43686),
      Xs = ts(43632),
      As = ts(41868),
      Ss = ts(43616),
      us = ts(43960),
      ns = ts(43782),
      vs = ts(40170),
      ls = ts(40282),
      Vs = ts(43787),
      Gs = ts(43716),
      as = ts(43967),
      Fs = ts(43975),
      Bs = ts(43995),
      bs = ts(43852),
      cs = ts(43845),
      Ks = ts(43929),
      Rs = ts(44e3),
      Ls = ts(43984),
      gs = ts(43608),
      Us = ts(41872),
      ys = ts(40220),
      Ws = ts(43468),
      is = ts(43738);
    class rs {
      constructor(ss, Cs) {
        this.distanceOrScreenCoverage = ss, this.mesh = Cs
      }
    }
    class Zs {}
    class Qs {
      constructor() {
        this.batchCache = new Ys(this), this.batchCacheReplacementModeInFrozenMode = new Ys(this), this.instancesBufferSize = 2048
      }
    }
    class Is {
      constructor() {
        this.renderPasses = {}
      }
    }
    class Ys {
      constructor(ss) {
        this.parent = ss, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class ds {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class es {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const Ns = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class ms extends Bs.d {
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
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ss && (ss && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(Gs.m.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(Gs.m.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = ss, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new Ms.e), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new Ms.e), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new Ms.e), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new Ms.e), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new Ms.e), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(ss) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(ss)
      }
      get mps() {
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
      _copySource(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const os = this.JY();
        if (ss._geometry && ss._geometry.applyToMesh(this), As.c.DeepCopy(ss, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "mps", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "kN", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "zxs", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = ss, os.useClonedMeshMap && (ss._internalMeshDataInfo.meshMap || (ss._internalMeshDataInfo.meshMap = {}), ss._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = ss._originalBuilderSideOrientation, this._creationDataStorage = ss._creationDataStorage, ss._ranges) {
          const Cs = ss._ranges;
          for (const ss in Cs) Object.prototype.hasOwnProperty.call(Cs, ss) && Cs[ss] && this.createAnimationRange(ss, Cs[ss].from, Cs[ss].to)
        }
        if (ss.metadata && ss.metadata.clone ? this.metadata = ss.metadata.clone() : this.metadata = ss.metadata, this._internalMetadata = ss._internalMetadata, this.meshBlendingTag = ss.meshBlendingTag, Ss.b && Ss.b.HasTags(ss) && Ss.b.AddTagsTo(this, Ss.b.GetTags(ss, !0)), this.wG(ss.isEnabled(!1)), this.parent = ss.parent, this.setPivotMatrix(ss.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + ss.id, this.material = ss.material, !Cs) {
          const os = ss.getDescendants(!0);
          for (let ss = 0; ss < os.length; ss++) {
            const Es = os[ss];
            Es._isMesh ? (Ns.parent = this, Ns.doNotCloneChildren = Cs, Ns.clonePhysicsImpostor = ts, Ns.cloneThinInstances = ks, Es.clone(this.name + "." + Es.name, Ns)) : Es.clone && Es.clone(this.name + "." + Es.name, this)
          }
        }
        if (ss.morphTargetManager && (this.morphTargetManager = ss.morphTargetManager), (0, Ws.c)(os.getPhysicsEngine)) {
          const Cs = os.getPhysicsEngine();
          if (ts && Cs)
            if (1 === Cs.getPluginVersion()) {
              const ts = Cs.getImpostorForPhysicsObject(ss);
              ts && (this.physicsImpostor = ts.clone(this))
            } else 2 === Cs.getPluginVersion() && ss.physicsBody && ss.physicsBody.clone(this)
        }
        for (let Es = 0; Es < os.zK.length; Es++) {
          const Cs = os.zK[Es];
          Cs.emitter === ss && Cs.clone(Cs.name, this)
        }
        if (this.skeleton = ss.skeleton, ks && (ss._thinInstanceDataStorage.matrixData ? (this.vks("matrix", new Float32Array(ss._thinInstanceDataStorage.matrixData), 16, !ss._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = ss._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = ss._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = ss._thinInstanceDataStorage.matrixBufferSize, ss._userThinInstanceBuffersStorage)) {
          const Cs = ss._userThinInstanceBuffersStorage;
          for (const ss in Cs.data) this.vks(ss, new Float32Array(Cs.data[ss]), Cs.strides[ss], !Cs.vertexBuffers?.[ss]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[ss] = Cs.sizes[ss]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(ss) {
        let Cs, ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Es = arguments.length > 4 ? arguments[4] : void 0,
          Ps = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(ss, ts), this._internalMeshDataInfo = new es, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new ds, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = ms.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, ts = this.JY(), this._instanceDataStorage = new Is, this._instanceDataStorage.engine = ts.zH(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new Qs), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (ss, Cs, ts) => {
          ss && ts && (this._uniformBuffer ? this.transferToEffect(Cs) : ts.bindOnlyWorldMatrix(Cs))
        };
        let Os = !1;
        if (ks && void 0 === ks._addToSceneRootNodes) {
          const ss = ks;
          Cs = ss.parent ?? null, os = ss.source ?? null, Es = ss.doNotCloneChildren ?? !1, Ps = ss.clonePhysicsImpostor ?? !0, Os = ss.cloneThinInstances ?? !1
        } else Cs = ks;
        os && this._copySource(os, Es, Ps, Os), null !== Cs && (this.parent = Cs), this._instanceDataStorage.hardwareInstancedRendering = this.zH().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ss => {
          ss.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new Ms.e(this._internalMeshDataInfo._onMeshReadyObserverAdded), os && os.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const ks = 0 === this.getTotalVertices() || Cs && Cs.doNotInstantiate && (!0 === Cs.doNotInstantiate || Cs.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        ks.parent = ss || this.parent, ks.position = this.position.clone(), ks.jx = this.jx.clone(), this.rotationQuaternion ? ks.rotationQuaternion = this.rotationQuaternion.clone() : ks.rotation = this.rotation.clone(), ts && ts(this, ks);
        for (const os of this.getChildTransformNodes(!0)) "InstancedMesh" === os.getClassName() && "Mesh" === ks.getClassName() && os.jps === this ? os.instantiateHierarchy(ks, {
          doNotInstantiate: Cs && Cs.doNotInstantiate || !1,
          newSourcedMesh: ks
        }, ts) : os.instantiateHierarchy(ks, Cs, ts);
        return ks
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(ss) {
        let Cs = super.toString(ss);
        if (Cs += ", n vertices: " + this.getTotalVertices(), Cs += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let ts = 0; ts < this.animations.length; ts++) Cs += ", animation[0]: " + this.animations[ts].toString(ss);
        if (ss)
          if (this._geometry) {
            const ss = this.DOs(),
              ts = this.getVerticesData(Gs.m.PositionKind);
            ts && ss && (Cs += ", flat shading: " + (ts.length / 3 === ss.length ? "YES" : "NO"))
          } else Cs += ", flat shading: UNKNOWN";
        return Cs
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
        this._internalMeshDataInfo._LODLevels.sort(((Cs, ts) => Cs.distanceOrScreenCoverage < ts.distanceOrScreenCoverage ? ss : Cs.distanceOrScreenCoverage > ts.distanceOrScreenCoverage ? -ss : 0))
      }
      addLODLevel(ss, Cs) {
        if (Cs && Cs._masterMesh) return Us.e.Warn("You cannot use a mesh as LOD level twice"), this;
        const ts = new rs(ss, Cs);
        return this._internalMeshDataInfo._LODLevels.push(ts), Cs && (Cs._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(ss) {
        const Cs = this._internalMeshDataInfo;
        for (let ts = 0; ts < Cs._LODLevels.length; ts++) {
          const ks = Cs._LODLevels[ts];
          if (ks.distanceOrScreenCoverage === ss) return ks.mesh
        }
        return null
      }
      removeLODLevel(ss) {
        const Cs = this._internalMeshDataInfo;
        for (let ts = 0; ts < Cs._LODLevels.length; ts++) Cs._LODLevels[ts].mesh === ss && (Cs._LODLevels.splice(ts, 1), ss && (ss._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(ss, Cs) {
        const ts = this._internalMeshDataInfo;
        if (!ts._LODLevels || 0 === ts._LODLevels.length) return this;
        const ks = Cs || this.P_().Vps,
          os = ss.mode === ns.e.ORTHOGRAPHIC_CAMERA ? ss.minZ : ks.centerWorld.subtract(ss.globalPosition).length();
        let Es = os,
          Ps = 1;
        if (ts._useLODScreenCoverage) {
          const Cs = ss.screenArea;
          let ts = ks.radiusWorld * ss.minZ / os;
          ts = ts * ts * Math.PI, Es = ts / Cs, Ps = -1
        }
        if (Ps * ts._LODLevels[ts._LODLevels.length - 1].distanceOrScreenCoverage > Ps * Es) return this.onLODLevelSelection && this.onLODLevelSelection(Es, this, this), this;
        for (let Os = 0; Os < ts._LODLevels.length; Os++) {
          const ss = ts._LODLevels[Os];
          if (Ps * ss.distanceOrScreenCoverage < Ps * Es) {
            if (ss.mesh) {
              if (4 === ss.mesh.delayLoadState) return ss.mesh._checkDelayState(), this;
              if (2 === ss.mesh.delayLoadState) return this;
              ss.mesh._preActivate(), ss.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(Es, this, ss.mesh), ss.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(Es, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(ss, Cs, ts, ks) {
        if (!this._geometry) return null;
        let os = ks ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]?.getFloatData(this.instances.length + 1, ts || Cs && 1 !== this._geometry.meshes.length);
        return os || (os = this._geometry.getVerticesData(ss, Cs, ts)), os
      }
      copyVerticesData(ss, Cs) {
        this._geometry && this._geometry.copyVerticesData(ss, Cs)
      }
      getVertexBuffer(ss, Cs) {
        return this._geometry ? (Cs ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]) ?? this._geometry.getVertexBuffer(ss) : null
      }
      isVerticesDataPresent(ss, Cs) {
        return this._geometry ? !Cs && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[ss] || this._geometry.isVerticesDataPresent(ss) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss)
      }
      isVertexBufferUpdatable(ss, Cs) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss);
        if (!Cs) {
          const Cs = this._userInstancedBuffersStorage?.vertexBuffers[ss];
          if (Cs) return Cs.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(ss)
      }
      getVerticesDataKinds(ss) {
        if (!this._geometry) {
          const ss = [];
          if (this._delayInfo)
            for (const Cs of this._delayInfo) ss.push(Cs);
          return ss
        }
        const Cs = this._geometry.getVerticesDataKinds();
        if (!ss && this._userInstancedBuffersStorage)
          for (const ts in this._userInstancedBuffersStorage.vertexBuffers) - 1 === Cs.indexOf(ts) && Cs.push(ts);
        return Cs
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      DOs(ss, Cs) {
        return this._geometry ? this._geometry.DOs(ss, Cs) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(ss)) return !1;
        if (!this.sK || 0 === this.sK.length) return !0;
        if (!ss) return !0;
        const ts = this.zH(),
          ks = this.JY(),
          os = Cs || ts.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const Es = this.material || ks.defaultMaterial;
        if (Es)
          if (Es._storeEffectOnSubMeshes)
            for (const Os of this.sK) {
              const ss = Os.qH();
              if (ss)
                if (ss._storeEffectOnSubMeshes) {
                  if (!ss.isReadyForSubMesh(this, Os, os)) return !1
                } else if (!ss.isReady(this, os)) return !1
            } else if (!Es.isReady(this, os)) return !1;
        const Ps = ts.currentRenderPassId;
        for (const Os of this.lightSources) {
          const ss = Os.getShadowGenerators();
          if (!ss) continue;
          const Cs = ss.values();
          for (let ks = Cs.next(); !0 !== ks.done; ks = Cs.next()) {
            const ss = ks.value;
            if (ss && (!ss.getShadowMap()?.renderList || ss.getShadowMap()?.renderList && -1 !== ss.getShadowMap()?.renderList?.indexOf(this))) {
              const Cs = ss.getShadowMap().renderPassIds ?? [ts.currentRenderPassId];
              for (let ks = 0; ks < Cs.length; ++ks) {
                ts.currentRenderPassId = Cs[ks];
                for (const Cs of this.sK)
                  if (!ss.isReady(Cs, os, Cs.qH()?.needAlphaBlendingForMesh(this) ?? !1)) return ts.currentRenderPassId = Ps, !1
              }
              ts.currentRenderPassId = Ps
            }
          }
        }
        for (const Os of this._internalMeshDataInfo._LODLevels)
          if (Os.mesh && !Os.mesh.isReady(os)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      fH() {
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
        let Cs = this._instanceDataStorage.renderPasses[ss];
        return Cs || (Cs = new Qs, this._instanceDataStorage.renderPasses[ss] = Cs), Cs
      }
      _preActivate() {
        const ss = this._internalMeshDataInfo,
          Cs = this.JY().getRenderId();
        return ss._preActivateId === Cs || (ss._preActivateId = Cs, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(ss) {
        const Cs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Cs.visibleInstances && (Cs.visibleInstances.intermediateDefaultRenderId = ss), this
      }
      _registerInstanceForRenderId(ss, Cs) {
        const ts = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return ts.visibleInstances || (ts.visibleInstances = {
          defaultRenderId: Cs,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), ts.visibleInstances[Cs] || (void 0 === ts.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete ts.visibleInstances[ts.previousRenderId], ts.previousRenderId = Cs, ts.visibleInstances[Cs] = new Array), ts.visibleInstances[Cs].push(ss), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.DH || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let ss, Cs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ts = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.P_().isLocked) return this;
        ss = "object" === typeof Cs ? Cs : {
          applySkeleton: Cs,
          applyMorph: ts
        };
        const ks = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(ss, null, Gs.m.PositionKind), ks), this
      }
      _createGlobalSubMesh(ss) {
        const Cs = this.getTotalVertices();
        if (!Cs || !this.DOs()) return null;
        if (this.sK && this.sK.length > 0) {
          const ts = this.DOs();
          if (!ts) return null;
          const ks = ts.length;
          let os = !1;
          if (ss) os = !0;
          else
            for (const ss of this.sK) {
              if (ss.indexStart + ss.indexCount > ks) {
                os = !0;
                break
              }
              if (ss.verticesStart + ss.verticesCount > Cs) {
                os = !0;
                break
              }
            }
          if (!os) return this.sK[0]
        }
        return this.releaseSubMeshes(), new bs.d(0, 0, Cs, 0, this.getTotalIndices() || (this.isUnIndexed ? Cs : 0), this)
      }
      subdivide(ss) {
        if (ss < 1) return;
        const Cs = this.getTotalIndices();
        let ts = Cs / ss | 0,
          ks = 0;
        for (; ts % 3 !== 0;) ts++;
        this.releaseSubMeshes();
        for (let os = 0; os < ss && !(ks >= Cs); os++) bs.d.CreateFromIndices(0, ks, ks + ts >= Cs ? Cs - ks : ts, this, void 0, !1), ks += ts;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(ss, Cs, ts, ks);
        else {
          const ks = new as.e;
          ks.set(Cs, ss);
          const os = this.JY();
          new Fs.b(Fs.b.RandomId(), os, ks, ts, this)
        }
        return this
      }
      removeVerticesData(ss) {
        this._geometry && this._geometry.removeVerticesData(ss)
      }
      markVerticesDataAsUpdatable(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ts = this.getVertexBuffer(ss);
        ts && ts.isUpdatable() !== Cs && this.setVerticesData(ss, this.getVerticesData(ss), Cs)
      }
      setVerticesBuffer(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = Fs.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ss, ts, Cs), this
      }
      updateVerticesData(ss, Cs, ts, ks) {
        return this._geometry ? (ks ? (this.makeGeometryUnique(), this.updateVerticesData(ss, Cs, ts, !1)) : this._geometry.updateVerticesData(ss, Cs, ts), this) : this
      }
      updateMeshPositions(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ts = this.getVerticesData(Gs.m.PositionKind);
        if (!ts) return this;
        if (ss(ts), this.updateVerticesData(Gs.m.PositionKind, ts, !1, !1), Cs) {
          const ss = this.DOs(),
            Cs = this.getVerticesData(Gs.m.NormalKind);
          if (!Cs) return this;
          as.e.ComputeNormals(ts, ss, Cs), this.updateVerticesData(Gs.m.NormalKind, Cs, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const ss = this._geometry,
          Cs = this._geometry.copy(Fs.b.RandomId());
        return ss.releaseForMesh(this, !0), Cs.applyToMesh(this), this
      }
      setIndexBuffer(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          os = this._geometry;
        os || (os = new Fs.b(Fs.b.RandomId(), this.JY(), void 0, void 0, this)), os.setIndexBuffer(ss, Cs, ts, ks)
      }
      setIndices(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(ss, Cs, ts, ks);
        else {
          const ks = new as.e;
          ks.indices = ss;
          const os = this.JY();
          new Fs.b(Fs.b.RandomId(), os, ks, ts, this, Cs)
        }
        return this
      }
      updateIndices(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(ss, Cs, ts), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(ss, Cs, ts) {
        let ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const os = this.JY().zH();
        let Es;
        if (this._unIndexed)
          if (this._getRenderingFillMode(ts) === cs.e.WireFrameFillMode) Es = ss._getLinesIndexBuffer(this.DOs(), os);
          else Es = null;
        else switch (this._getRenderingFillMode(ts)) {
          case cs.e.PointFillMode:
            Es = null;
            break;
          case cs.e.WireFrameFillMode:
            Es = ss._getLinesIndexBuffer(this.DOs(), os);
            break;
          default:
          case cs.e.TriangleFillMode:
            Es = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(Cs, Es, ks)
      }
      _bindDirect(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(ss), ts && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const ss = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const Cs in ss) this._userInstancedBuffersStorage.vertexBuffers[Cs] = ss[Cs]
          }
          this._geometry._bind(ss, Cs, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(ss, Cs);
        return this
      }
      _draw(ss, Cs, ts) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const ks = this.JY().zH(),
          os = ks._currentMaterialContext,
          Es = os && os.useVertexPulling;
        return this._unIndexed && Cs !== cs.e.WireFrameFillMode || Cs == cs.e.PointFillMode ? ks.drawArraysType(Cs, ss.verticesStart, ss.verticesCount, this.forcedInstanceCount || ts) : Cs == cs.e.WireFrameFillMode ? ks.drawElementsType(Cs, 0, ss._linesIndexCount, this.forcedInstanceCount || ts) : Es ? ks.drawArraysType(Cs, ss.indexStart, ss.indexCount, this.forcedInstanceCount || ts) : ks.drawElementsType(Cs, ss.indexStart, ss.indexCount, this.forcedInstanceCount || ts), this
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (Cs) return ts.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[ss] = !1, ts.batchCacheReplacementModeInFrozenMode.renderSelf[ss] = !0, ts.batchCacheReplacementModeInFrozenMode;
          if (ts.previousBatch) return ts.previousBatch
        }
        const ks = this.JY(),
          os = ks._isInIntermediateRendering(),
          Es = os ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          Ps = ts.batchCache;
        if (Ps.mustReturn = !1, Ps.renderSelf[ss] = Cs || !Es && this.isEnabled() && this.isVisible, Ps.visibleInstances[ss] = null, ts.visibleInstances && !Cs) {
          const Cs = ts.visibleInstances,
            Es = ks.getRenderId(),
            Os = os ? Cs.intermediateDefaultRenderId : Cs.defaultRenderId;
          Ps.visibleInstances[ss] = Cs[Es], !Ps.visibleInstances[ss] && Os && (Ps.visibleInstances[ss] = Cs[Os])
        }
        return Ps.hardwareInstancedRendering[ss] = !Cs && this._instanceDataStorage.hardwareInstancedRendering && null !== Ps.visibleInstances[ss] && void 0 !== Ps.visibleInstances[ss], ts.previousBatch = Ps, Ps
      }
      _updateInstancedBuffers(ss, Cs, ts, ks, os, Es) {
        const Ps = Cs.visibleInstances[ss._id],
          Os = Ps ? Ps.length : 0,
          zs = Cs.parent,
          hs = this._instanceDataStorage;
        let ps = zs.instancesBuffer,
          xs = zs.instancesPreviousBuffer,
          Ds = 0,
          qs = 0;
        const fs = Cs.renderSelf[ss._id],
          Hs = this._scene.floatingOriginOffset,
          Ts = !ps || ts !== zs.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !zs.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || hs.isFrozen && !Ts) qs = (fs ? 1 : 0) + Os;
        else {
          const Cs = this.getWorldMatrix();
          if (fs) {
            this._scene.needsPreviousWorldMatrices && (hs.masterMeshPreviousWorldMatrix ? (hs.masterMeshPreviousWorldMatrix.copyToArray(zs.instancesPreviousData, Ds), hs.masterMeshPreviousWorldMatrix.UW(Cs)) : (hs.masterMeshPreviousWorldMatrix = Cs.clone(), hs.masterMeshPreviousWorldMatrix.copyToArray(zs.instancesPreviousData, Ds))), Cs.copyToArray(zs.instancesData, Ds);
            const ss = Cs.xOs();
            zs.instancesData[Ds + 12] = ss[12] - Hs.x, zs.instancesData[Ds + 13] = ss[13] - Hs.y, zs.instancesData[Ds + 14] = ss[14] - Hs.z, Ds += 16, qs++
          }
          if (Ps) {
            if (ms.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ss.qH()?.needAlphaBlendingForMesh(ss.getRenderingMesh())) {
              const ss = this._scene.activeCamera.globalPosition;
              for (let Cs = 0; Cs < Ps.length; Cs++) {
                const ts = Ps[Cs];
                ts._distanceToCamera = vs.r.Distance(ts.P_().Vps.centerWorld, ss)
              }
              Ps.sort(((ss, Cs) => ss._distanceToCamera > Cs._distanceToCamera ? -1 : ss._distanceToCamera < Cs._distanceToCamera ? 1 : 0))
            }
            for (let ss = 0; ss < Ps.length; ss++) {
              const Cs = Ps[ss],
                ts = Cs.getWorldMatrix();
              ts.copyToArray(zs.instancesData, Ds), this._scene.needsPreviousWorldMatrices && (Cs._previousWorldMatrix ? (Cs._previousWorldMatrix.copyToArray(zs.instancesPreviousData, Ds), Cs._previousWorldMatrix.UW(ts)) : (Cs._previousWorldMatrix = ts.clone(), Cs._previousWorldMatrix.copyToArray(zs.instancesPreviousData, Ds)));
              const ks = ts.xOs();
              zs.instancesData[Ds + 12] = ks[12] - Hs.x, zs.instancesData[Ds + 13] = ks[13] - Hs.y, zs.instancesData[Ds + 14] = ks[14] - Hs.z, Ds += 16, qs++
            }
          }
        }
        if (Ts) {
          let ss;
          if (ps && ps.dispose(), xs && xs.dispose(), ps = new Gs.e(ks, zs.instancesData, !0, 16, !1, !0), zs.instancesBuffer = ps, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.zH().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) ss = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const Cs = this._instanceDataStorage.engine.currentRenderPassId;
            ss = this._userInstancedBuffersStorage.renderPasses[Cs], ss || (this._userInstancedBuffersStorage.renderPasses[Cs] = ss = {})
          }
          ss.world0 = ps.createVertexBuffer("world0", 0, 4), ss.world1 = ps.createVertexBuffer("world1", 4, 4), ss.world2 = ps.createVertexBuffer("world2", 8, 4), ss.world3 = ps.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (xs = new Gs.e(ks, zs.instancesPreviousData, !0, 16, !1, !0), zs.instancesPreviousBuffer = xs, ss.previousWorld0 = xs.createVertexBuffer("previousWorld0", 0, 4), ss.previousWorld1 = xs.createVertexBuffer("previousWorld1", 4, 4), ss.previousWorld2 = xs.createVertexBuffer("previousWorld2", 8, 4), ss.previousWorld3 = xs.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (ps.updateDirectly(zs.instancesData, 0, qs), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || xs.updateDirectly(zs.instancesPreviousData, 0, qs));
        this._processInstancedBuffers(Ps, fs), Es && void 0 !== os && (this.JY()._activeIndices.addCount(ss.indexCount * qs, !1), ks._currentDrawContext && (ks._currentDrawContext.useInstancing = !0), this._bind(ss, Es, os), this._draw(ss, os, qs)), !this._scene.needsPreviousWorldMatrices || Ts || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || xs.updateDirectly(zs.instancesData, 0, qs)
      }
      _renderWithInstances(ss, Cs, ts, ks, os) {
        const Es = ts.visibleInstances[ss._id],
          Ps = Es ? Es.length : 0,
          Os = ts.parent,
          zs = Os.instancesBufferSize,
          hs = 16 * (Ps + 1) * 4;
        for (; Os.instancesBufferSize < hs;) Os.instancesBufferSize *= 2;
        return Os.instancesData && zs == Os.instancesBufferSize || (Os.instancesData = new Float32Array(Os.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !Os.instancesPreviousData || zs != Os.instancesBufferSize) && (Os.instancesPreviousData = new Float32Array(Os.instancesBufferSize / 4)), this._updateInstancedBuffers(ss, ts, zs, os, Cs, ks), os.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(ss, Cs, ts, ks) {
        const os = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.JY()._activeIndices.addCount(ss.indexCount * os, !1), ks._currentDrawContext && (ks._currentDrawContext.useInstancing = !0), this._bind(ss, ts, Cs), this._draw(ss, Cs, os), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, os) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), ks.unbindInstanceAttributes()
      }
      _processInstancedBuffers(ss, Cs) {}
      _processRendering(ss, Cs, ts, ks, os, Es, Ps, Os) {
        const zs = this.JY(),
          hs = zs.zH();
        if (ks = this._getRenderingFillMode(ks), Es && Cs.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(Cs, ks, ts, hs), this;
        if (Es) this._renderWithInstances(Cs, ks, os, ts, hs);
        else {
          hs._currentDrawContext && (hs._currentDrawContext.useInstancing = !1);
          let ts = 0;
          os.renderSelf[Cs._id] && (Ps && Ps(!1, ss.getWorldMatrix(), Os), ts++, this._draw(Cs, ks, this._instanceDataStorage.overridenInstanceCount));
          const Es = os.visibleInstances[Cs._id];
          if (Es) {
            const ss = Es.length;
            ts += ss;
            for (let ts = 0; ts < ss; ts++) {
              const ss = Es[ts].getWorldMatrix();
              Ps && Ps(!0, ss, Os), this._draw(Cs, ks)
            }
          }
          zs._activeIndices.addCount(Cs.indexCount * ts, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss?.instancesBuffer && (Cs && ss.instancesBuffer.dispose(), ss.instancesBuffer = null), ss?.instancesPreviousBuffer && (Cs && ss.instancesPreviousBuffer.dispose(), ss.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Cs in this._instanceDataStorage.renderPasses) {
          const ts = this._instanceDataStorage.renderPasses[Cs];
          this._disposeInstanceDataStorageRenderPass(ts, ss)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, ss), this._userInstancedBuffersStorage) {
          for (const Cs in this._userInstancedBuffersStorage.vertexBuffers) {
            const ts = this._userInstancedBuffersStorage.vertexBuffers[Cs];
            ts && (ss && ts.dispose(), this._userInstancedBuffersStorage.vertexBuffers[Cs] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(ss)
      }
      _releaseRenderPassId(ss) {
        const Cs = this._instanceDataStorage.renderPasses[ss];
        if (Cs && (this._disposeInstanceDataStorageRenderPass(Cs, !0), delete this._instanceDataStorage.renderPasses[ss]), this._userInstancedBuffersStorage?.renderPasses) {
          const Cs = this._userInstancedBuffersStorage.renderPasses[ss];
          if (Cs)
            for (const ss in Cs) Cs[ss]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[ss]
        }
        const ts = this._userInstancedBuffersStorage?.interleavedBuffers;
        ts?.[ss] && (ts[ss].buffer.dispose(), delete ts[ss])
      }
      _freeze() {
        if (this.sK) {
          for (let ss = 0; ss < this.sK.length; ss++) this._getInstancesRenderList(ss);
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
      renderWithRenderPassId(ss, Cs, ts, ks) {
        let os = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Es = this._scene.zH(),
          Ps = Es.currentRenderPassId;
        if (void 0 !== ss && (Es.currentRenderPassId = ss), ks)(!os || os && ks.isInFrustum(this._scene._frustumPlanes)) && this.render(ks, !!Cs, ts);
        else
          for (let Os = 0; Os < this.sK.length; Os++) {
            const ss = this.sK[Os];
            (!os || os && ss.isInFrustum(this._scene._frustumPlanes)) && this.render(ss, !!Cs, ts)
          }
        return void 0 !== ss && (Es.currentRenderPassId = Ps), this
      }
      directRender() {
        if (!this.sK) return this;
        for (const ss of this.sK) this.render(ss, !1);
        return this
      }
      render(ss, Cs, ts) {
        const ks = this.JY(),
          os = ks.zH();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const Es = ks.activeCameras?.length ?? 0,
          Ps = Es > 1 && ks.activeCamera === ks.activeCameras[0] || Es <= 1,
          Os = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== os.currentRenderPassId;
        if (Ps && this._checkOcclusionQuery(Os) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const zs = this._getInstancesRenderList(ss._id, !!ts);
        if (zs.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let hs = 0,
          ps = null;
        this.ignoreCameraMaxZ && ks.activeCamera && !ks._isInIntermediateRendering() && (hs = ks.activeCamera.maxZ, ps = ks.activeCamera, ks.activeCamera.maxZ = 0, ks.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const xs = ss.getRenderingMesh(),
          Ds = zs.hardwareInstancedRendering[ss._id] || xs.hasThinInstances || !!this._userInstancedBuffersStorage && !ss.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          qs = this._instanceDataStorage,
          fs = ss.qH();
        if (!fs) return ps && (ps.maxZ = hs, ks.updateTransformMatrix(!0)), this;
        if (qs.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === fs) {
          if (fs._storeEffectOnSubMeshes && !ss._drawWrapper?._wasPreviouslyReady || !fs._storeEffectOnSubMeshes && !fs._getDrawWrapper()._wasPreviouslyReady) return ps && (ps.maxZ = hs, ks.updateTransformMatrix(!0)), this
        } else {
          if (fs._storeEffectOnSubMeshes) {
            if (!fs.isReadyForSubMesh(this, ss, Ds)) return ps && (ps.maxZ = hs, ks.updateTransformMatrix(!0)), this
          } else if (!fs.isReady(this, Ds)) return ps && (ps.maxZ = hs, ks.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = fs
        }
        if (Cs) {
          const ss = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === ss.alphaModes.length) os.setAlphaMode(ss.alphaMode);
          else
            for (let Cs = 0; Cs < ss.alphaModes.length; Cs++) {
              const ts = ss.alphaModes[Cs];
              os.setAlphaMode(void 0 !== ts ? ts : 2, !1, Cs)
            }
        }
        let Hs;
        Hs = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? ss._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const Ts = Hs?.effect ?? null;
        for (let ns = 0, vs = ks._beforeRenderingMeshStage; ns < vs.length; ns++) {
          vs[ns].action(this, ss, zs, Ts)
        }
        if (!Hs || !Ts) return ps && (ps.maxZ = hs, ks.updateTransformMatrix(!0)), this;
        const Ms = ts || this;
        let ws;
        if (!qs.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const ss = Ms._getWorldMatrixDeterminant();
          ws = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ss < 0 && (ws = ws === cs.e.ClockWiseSideOrientation ? cs.e.CounterClockWiseSideOrientation : cs.e.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = ws
        }
        const Xs = this._internalMeshDataInfo._effectiveMaterial._preBind(Hs, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && os.setDepthWrite(!0);
        const As = this._internalMeshDataInfo._effectiveMaterial,
          Ss = As.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), Ds || this._bind(ss, Ts, Ss, !1);
        const us = Ms.getWorldMatrix();
        As._storeEffectOnSubMeshes ? As.bindForSubMesh(us, this, ss) : As.bind(us, this);
        try {
          Ks.e._BindAttachmentsForEffect(os, Ts) && (!As.backFaceCulling && As.separateCullingPass && (os.setState(!0, As.zOffset, !1, !Xs, As.cullBackFaces, As.stencil, As.zOffsetUnits), this._processRendering(this, ss, Ts, Ss, zs, Ds, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), os.setState(!0, As.zOffset, !1, Xs, As.cullBackFaces, As.stencil, As.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(ss)), this._processRendering(this, ss, Ts, Ss, zs, Ds, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          Ks.e._RestoreAttachments(os)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let ns = 0, vs = ks._afterRenderingMeshStage; ns < vs.length; ns++) {
          vs[ns].action(this, ss, zs, Ts)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), ps && (ps.maxZ = hs, ks.updateTransformMatrix(!0)), 2 !== ks.performancePriority || qs.isFrozen || this._freeze(), this
      }
      _renderRunFollower(ss, Cs) {
        const ts = this._scene,
          ks = ts._engine;
        if (ks.isWebGPU || ss._mesh !== this || 0 !== this.instances.length || this.render !== ms.prototype.render) return !1;
        const os = ss.qH();
        if (!os || os !== ts._cachedMaterial || void 0 === os._canBindRunFollower) return !1;
        const Es = ss._drawWrapper,
          Ps = Es?.effect;
        if (!Ps || Ps !== ts._cachedEffect || this.visibility !== ts._cachedVisibility || Es._forceRebindOnNextCall) return !1;
        const Os = this.hasThinInstances;
        if (!Os && this._userInstancedBuffersStorage) return !1;
        if (!Es._wasPreviouslyReady || Es._wasPreviouslyUsingInstances !== Os) return !1;
        const zs = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || ts._isInIntermediateRendering() || 0 !== ts._beforeRenderingMeshStage.length || 0 !== ts._afterRenderingMeshStage.length || zs._onBeforeRenderObservable?.hasObservers() || zs._onBeforeBindObservable?.hasObservers() || zs._onAfterRenderObservable?.hasObservers()) return !1;
        const hs = this.occlusionType;
        if (void 0 !== hs && hs !== Bs.d.OCCLUSION_TYPE_NONE || !os._canBindRunFollower(ts, ks, this, ss, Ps)) return !1;
        const ps = this._internalAbstractMeshDataInfo,
          xs = ps._isActiveIntermediate;
        xs ? ps._isActiveIntermediate = !1 : ps._isActive = !1;
        const Ds = ts.activeCameras?.length ?? 0;
        (Ds > 1 && ts.activeCamera === ts.activeCameras[0] || Ds <= 1) && this._checkOcclusionQuery(!1);
        const qs = this._getInstancesRenderList(ss._id);
        if (qs.mustReturn) return !0;
        if (!Os && !qs.renderSelf[ss._id]) return xs ? ps._isActiveIntermediate = !0 : ps._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (zs._effectiveMaterial = os, Cs)
          if (1 === os.alphaModes.length) ks.setAlphaMode(os.alphaMode);
          else
            for (let Hs = 0; Hs < os.alphaModes.length; Hs++) {
              const ss = os.alphaModes[Hs];
              ks.setAlphaMode(void 0 !== ss ? ss : 2, !1, Hs)
            }
        if (os.backFaceCulling || null !== os.sideOrientation || os._twoSidedLighting) {
          const ss = this._getWorldMatrixDeterminant();
          let Cs = os._getEffectiveOrientation(this);
          ss < 0 && (Cs = Cs === cs.e.ClockWiseSideOrientation ? cs.e.CounterClockWiseSideOrientation : cs.e.ClockWiseSideOrientation), zs._effectiveSideOrientation = Cs
        }
        os._preBind(Es, zs._effectiveSideOrientation), os.forceDepthWrite && ks.setDepthWrite(!0);
        const fs = os.fillMode;
        return Os || this._bind(ss, Ps, fs, !1), os._bindRunFollower(this.getWorldMatrix(), this, ss, Ps), this._processRendering(this, ss, Ps, fs, qs, Os, this._onBeforeDraw, os), os.unbind(), 2 === ts.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(Gs.m.MatricesWeightsKind) && (this.isVerticesDataPresent(Gs.m.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const ss = this.getVerticesData(Gs.m.MatricesWeightsKind),
          Cs = ss.length;
        for (let ts = 0; ts < Cs; ts += 4) {
          const Cs = ss[ts] + ss[ts + 1] + ss[ts + 2] + ss[ts + 3];
          if (0 === Cs) ss[ts] = 1;
          else {
            const ks = 1 / Cs;
            ss[ts] *= ks, ss[ts + 1] *= ks, ss[ts + 2] *= ks, ss[ts + 3] *= ks
          }
        }
        this.setVerticesData(Gs.m.MatricesWeightsKind, ss)
      }
      _normalizeSkinWeightsAndExtra() {
        const ss = this.getVerticesData(Gs.m.MatricesWeightsExtraKind),
          Cs = this.getVerticesData(Gs.m.MatricesWeightsKind),
          ts = Cs.length;
        for (let ks = 0; ks < ts; ks += 4) {
          let ts = Cs[ks] + Cs[ks + 1] + Cs[ks + 2] + Cs[ks + 3];
          if (ts += ss[ks] + ss[ks + 1] + ss[ks + 2] + ss[ks + 3], 0 === ts) Cs[ks] = 1;
          else {
            const os = 1 / ts;
            Cs[ks] *= os, Cs[ks + 1] *= os, Cs[ks + 2] *= os, Cs[ks + 3] *= os, ss[ks] *= os, ss[ks + 1] *= os, ss[ks + 2] *= os, ss[ks + 3] *= os
          }
        }
        this.setVerticesData(Gs.m.MatricesWeightsKind, Cs), this.setVerticesData(Gs.m.MatricesWeightsKind, ss)
      }
      validateSkinning() {
        const ss = this.getVerticesData(Gs.m.MatricesWeightsExtraKind),
          Cs = this.getVerticesData(Gs.m.MatricesWeightsKind);
        if (null === Cs || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          Rx: "not skinned"
        };
        const ts = Cs.length;
        let ks = 0,
          os = 0,
          Es = 0,
          Ps = 0;
        const Os = null === ss ? 4 : 8,
          zs = [];
        for (let qs = 0; qs <= Os; qs++) zs[qs] = 0;
        for (let qs = 0; qs < ts; qs += 4) {
          let ts = Cs[qs],
            hs = ts,
            ps = 0 === hs ? 0 : 1;
          for (let os = 1; os < Os; os++) {
            const Es = os < 4 ? Cs[qs + os] : ss[qs + os - 4];
            Es > ts && ks++, 0 !== Es && ps++, hs += Es, ts = Es
          }
          if (zs[ps]++, ps > Es && (Es = ps), 0 === hs) os++;
          else {
            const ts = 1 / hs;
            let ks = 0;
            for (let os = 0; os < Os; os++) ks += os < 4 ? Math.abs(Cs[qs + os] - Cs[qs + os] * ts) : Math.abs(ss[qs + os - 4] - ss[qs + os - 4] * ts);
            ks > .001 && Ps++
          }
        }
        const hs = this.skeleton.bones.length,
          ps = this.getVerticesData(Gs.m.MatricesIndicesKind),
          xs = this.getVerticesData(Gs.m.MatricesIndicesExtraKind);
        let Ds = 0;
        for (let qs = 0; qs < ts; qs += 4)
          for (let ss = 0; ss < Os; ss++) {
            const Cs = ss < 4 ? ps[qs + ss] : xs[qs + ss - 4];
            (Cs >= hs || Cs < 0) && Ds++
          }
        return {
          skinned: !0,
          valid: 0 === os && 0 === Ps && 0 === Ds,
          Rx: "Number of Weights = " + ts / 4 + "\nMaximum influences = " + Es + "\nMissing Weights = " + os + "\nNot Sorted = " + ks + "\nNot Normalized = " + Ps + "\nWeightCounts = [" + zs + "]\nNumber of bones = " + hs + "\nBad Bone Indices = " + Ds
        }
      }
      _checkDelayState() {
        const ss = this.JY();
        return this._geometry ? this._geometry.load(ss) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(ss)), this
      }
      _queueLoad(ss) {
        ss.addPendingData(this);
        const Cs = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const ts = await ss._loadDelayedFileAsync(this.delayLoadingFile, Cs, !0);
            ts instanceof ArrayBuffer ? this._delayLoadingFunction(ts, this) : this._delayLoadingFunction(JSON.parse(ts), this);
            for (const ss of this.instances) ss.refreshBoundingInfo(), ss._syncSubMeshes();
            this.delayLoadState = 1, ss.removePendingData(this)
          } catch (ts) {
            ss.removePendingData(this), ss.gR || Us.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${ts}`)
          }
        })(), this
      }
      isInFrustum(ss) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(ss) && (this._checkDelayState(), !0))
      }
      setMaterialById(ss) {
        const Cs = this.JY().materials;
        let ts;
        for (ts = Cs.length - 1; ts > -1; ts--)
          if (Cs[ts].id === ss) return this.material = Cs[ts], this;
        const ks = this.JY().multiMaterials;
        for (ts = ks.length - 1; ts > -1; ts--)
          if (ks[ts].id === ss) return this.material = ks[ts], this;
        return this
      }
      getAnimatables() {
        const ss = [];
        return this.material && ss.push(this.material), this.skeleton && ss.push(this.skeleton), ss
      }
      bakeTransformIntoVertices(ss) {
        if (!this.isVerticesDataPresent(Gs.m.PositionKind)) return this;
        const Cs = this.sK.splice(0);
        this._resetPointsArrayCache();
        let ts = this.getVerticesData(Gs.m.PositionKind);
        const ks = vs.r.Zero();
        let os;
        for (os = 0; os < ts.length; os += 3) vs.r.TransformCoordinatesFromFloatsToRef(ts[os], ts[os + 1], ts[os + 2], ss, ks).toArray(ts, os);
        if (this.setVerticesData(Gs.m.PositionKind, ts, this.getVertexBuffer(Gs.m.PositionKind).isUpdatable()), this.isVerticesDataPresent(Gs.m.NormalKind)) {
          for (ts = this.getVerticesData(Gs.m.NormalKind), os = 0; os < ts.length; os += 3) vs.r.TransformNormalFromFloatsToRef(ts[os], ts[os + 1], ts[os + 2], ss, ks).normalize().toArray(ts, os);
          this.setVerticesData(Gs.m.NormalKind, ts, this.getVertexBuffer(Gs.m.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(Gs.m.TangentKind)) {
          for (ts = this.getVerticesData(Gs.m.TangentKind), os = 0; os < ts.length; os += 4) vs.r.TransformNormalFromFloatsToRef(ts[os], ts[os + 1], ts[os + 2], ss, ks).normalize().toArray(ts, os);
          this.setVerticesData(Gs.m.TangentKind, ts, this.getVertexBuffer(Gs.m.TangentKind).isUpdatable())
        }
        return ss.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.sK = Cs, this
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
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (Cs && void 0 === Cs._addToSceneRootNodes) {
          const ts = Cs;
          return Ns.source = this, Ns.doNotCloneChildren = ts.doNotCloneChildren, Ns.clonePhysicsImpostor = ts.clonePhysicsImpostor, Ns.cloneThinInstances = ts.cloneThinInstances, new ms(ss, this.JY(), Ns)
        }
        return new ms(ss, this.JY(), Cs, this, ts, ks)
      }
      dispose(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const ts = this._internalMeshDataInfo;
        if (ts._onBeforeDrawObservable && ts._onBeforeDrawObservable.clear(), ts._onBeforeBindObservable && ts._onBeforeBindObservable.clear(), ts._onBeforeRenderObservable && ts._onBeforeRenderObservable.clear(), ts._onAfterRenderObservable && ts._onAfterRenderObservable.clear(), ts._onBetweenPassObservable && ts._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (ts.meshMap)
            for (const ss in ts.meshMap) {
              const Cs = ts.meshMap[ss];
              Cs && (Cs._internalMeshDataInfo._source = null, ts.meshMap[ss] = void 0)
            }
          ts._source && ts._source._internalMeshDataInfo.meshMap && (ts._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const ss = this.JY().meshes;
          for (const Cs of ss) {
            const ss = Cs;
            ss._internalMeshDataInfo && ss._internalMeshDataInfo._source && ss._internalMeshDataInfo._source === this && (ss._internalMeshDataInfo._source = null)
          }
        }
        ts._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(ss, Cs)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(ss, Cs, ts, ks, os, Es) {
        let Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Os = arguments.length > 7 ? arguments[7] : void 0;
        const zs = this.JY();
        return (0, Xs.q)(ss, (ss => {
          const Os = ss.width,
            zs = ss.height,
            hs = this.zH().createCanvas(Os, zs).getContext("2d");
          hs.drawImage(ss, 0, 0);
          const ps = hs.getImageData(0, 0, Os, zs).data;
          this.applyDisplacementMapFromBuffer(ps, Os, zs, Cs, ts, os, Es, Ps), ks && ks(this)
        }), Os || (() => {}), zs.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(ss, Cs, ts, ks, os, Es, Ps) {
        let Os = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(Gs.m.PositionKind) || !this.isVerticesDataPresent(Gs.m.NormalKind) || !this.isVerticesDataPresent(Gs.m.UVKind)) return Us.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const zs = this.getVerticesData(Gs.m.PositionKind, !0, !0),
          hs = this.getVerticesData(Gs.m.NormalKind),
          ps = this.getVerticesData(Gs.m.UVKind);
        let xs = vs.r.Zero();
        const Ds = vs.r.Zero(),
          qs = vs.n.Zero();
        Es = Es || vs.n.Zero(), Ps = Ps || new vs.n(1, 1);
        for (let fs = 0; fs < zs.length; fs += 3) {
          vs.r.FromArrayToRef(zs, fs, xs), vs.r.FromArrayToRef(hs, fs, Ds), vs.n.FromArrayToRef(ps, fs / 3 * 2, qs);
          const Os = 4 * ((Math.abs(qs.x * Ps.x + Es.x % 1) * (Cs - 1) % Cs | 0) + (Math.abs(qs.y * Ps.y + Es.y % 1) * (ts - 1) % ts | 0) * Cs),
            Hs = .3 * (ss[Os] / 255) + .59 * (ss[Os + 1] / 255) + .11 * (ss[Os + 2] / 255);
          Ds.normalize(), Ds.scaleInPlace(ks + (os - ks) * Hs), xs = xs.add(Ds), xs.toArray(zs, fs)
        }
        return as.e.ComputeNormals(zs, this.DOs(), hs), Os ? (this.setVerticesData(Gs.m.PositionKind, zs), this.setVerticesData(Gs.m.NormalKind, hs), this.setVerticesData(Gs.m.UVKind, ps)) : (this.updateVerticesData(Gs.m.PositionKind, zs), this.updateVerticesData(Gs.m.NormalKind, hs)), this
      }
      _getFlattenedNormals(ss, Cs) {
        const ts = new Float32Array(3 * ss.length);
        let ks = 0;
        const os = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let Es = 0; Es < ss.length; Es += 3) {
          const Ps = vs.r.FromArray(Cs, 3 * ss[Es]),
            Os = vs.r.FromArray(Cs, 3 * ss[Es + 1]),
            zs = vs.r.FromArray(Cs, 3 * ss[Es + 2]),
            hs = Ps.subtract(Os),
            ps = zs.subtract(Os),
            xs = vs.r.Normalize(vs.r.Cross(hs, ps));
          os && xs.scaleInPlace(-1);
          for (let ss = 0; ss < 3; ss++) ts[ks++] = xs.x, ts[ks++] = xs.y, ts[ks++] = xs.z
        }
        return ts
      }
      _convertToUnIndexedMesh() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = this.getVerticesDataKinds().filter((ss => !this.getVertexBuffer(ss)?.getIsInstanced())),
          ts = this.DOs(!1, !0),
          ks = {},
          os = (ss, Cs) => {
            const ks = new Float32Array(ts.length * Cs);
            let os = 0;
            for (let Es = 0; Es < ts.length; Es++)
              for (let Ps = 0; Ps < Cs; Ps++) ks[os++] = ss[ts[Es] * Cs + Ps];
            return ks
          },
          Es = this.P_(),
          Ps = this.geometry ? this.sK.slice(0) : [];
        for (const Os of Cs) ks[Os] = this.getVerticesData(Os);
        for (const Os of Cs) {
          const Cs = this.getVertexBuffer(Os),
            Es = Cs.getSize();
          if (ss && Os === Gs.m.NormalKind) {
            const ss = this._getFlattenedNormals(ts, ks[Gs.m.PositionKind]);
            this.setVerticesData(Gs.m.NormalKind, ss, Cs.isUpdatable(), Es)
          } else this.setVerticesData(Os, os(ks[Os], Es), Cs.isUpdatable(), Es)
        }
        if (this.morphTargetManager) {
          for (let Cs = 0; Cs < this.morphTargetManager.numTargets; Cs++) {
            const ks = this.morphTargetManager.getTarget(Cs),
              Es = ks.getPositions();
            ks.kxs(os(Es, 3));
            const Ps = ks.getNormals();
            Ps && ks.setNormals(ss ? this._getFlattenedNormals(ts, Es) : os(Ps, 3));
            const Os = ks.getTangents();
            Os && ks.setTangents(os(Os, 3));
            const zs = ks.getUVs();
            zs && ks.setUVs(os(zs, 2));
            const hs = ks.getColors();
            hs && ks.setColors(os(hs, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let Os = 0; Os < ts.length; Os++) ts[Os] = Os;
        this.setIndices(ts), this._unIndexed = !0, this.releaseSubMeshes();
        for (const Os of Ps) {
          const ss = Os.P_();
          bs.d.AddToMesh(Os.materialIndex, Os.indexStart, Os.indexCount, Os.indexStart, Os.indexCount, this).setBoundingInfo(ss)
        }
        return this.setBoundingInfo(Es), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = as.e.ExtractFromMesh(this);
        let ts;
        if (ss && this.isVerticesDataPresent(Gs.m.NormalKind) && Cs.normals) {
          for (ts = 0; ts < Cs.normals.length; ts++) Cs.normals[ts] *= -1;
          this.setVerticesData(Gs.m.NormalKind, Cs.normals, this.isVertexBufferUpdatable(Gs.m.NormalKind))
        }
        if (Cs.indices) {
          let ss;
          for (ts = 0; ts < Cs.indices.length; ts += 3) ss = Cs.indices[ts + 1], Cs.indices[ts + 1] = Cs.indices[ts + 2], Cs.indices[ts + 2] = ss;
          this.setIndices(Cs.indices, null, this.isVertexBufferUpdatable(Gs.m.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const Cs = as.e.ExtractFromMesh(this),
          ts = Cs.indices && !Array.isArray(Cs.indices) && Array.from ? Array.from(Cs.indices) : Cs.indices,
          ks = Cs.positions && !Array.isArray(Cs.positions) && Array.from ? Array.from(Cs.positions) : Cs.positions,
          os = Cs.uvs && !Array.isArray(Cs.uvs) && Array.from ? Array.from(Cs.uvs) : Cs.uvs,
          Es = Cs.normals && !Array.isArray(Cs.normals) && Array.from ? Array.from(Cs.normals) : Cs.normals;
        if (ts && ks) {
          Cs.indices = ts, Cs.positions = ks, os && (Cs.uvs = os), Es && (Cs.normals = Es);
          const Ps = ss + 1,
            Os = [];
          for (let ss = 0; ss < Ps + 1; ss++) Os[ss] = [];
          let zs, hs;
          const ps = new vs.r(0, 0, 0),
            xs = new vs.r(0, 0, 0),
            Ds = new vs.n(0, 0),
            qs = [],
            fs = [],
            Hs = [];
          let Ts, Ms, ws, Xs = ks.length;
          os && (Ms = os.length), Es && (ws = Es.length);
          for (let ss = 0; ss < ts.length; ss += 3) {
            fs[0] = ts[ss], fs[1] = ts[ss + 1], fs[2] = ts[ss + 2];
            for (let ss = 0; ss < 3; ss++)
              if (zs = fs[ss], hs = fs[(ss + 1) % 3], void 0 === Hs[zs] && void 0 === Hs[hs] ? (Hs[zs] = [], Hs[hs] = []) : (void 0 === Hs[zs] && (Hs[zs] = []), void 0 === Hs[hs] && (Hs[hs] = [])), void 0 === Hs[zs][hs] && void 0 === Hs[hs][zs]) {
                Hs[zs][hs] = [], ps.x = (ks[3 * hs] - ks[3 * zs]) / Ps, ps.y = (ks[3 * hs + 1] - ks[3 * zs + 1]) / Ps, ps.z = (ks[3 * hs + 2] - ks[3 * zs + 2]) / Ps, Es && (xs.x = (Es[3 * hs] - Es[3 * zs]) / Ps, xs.y = (Es[3 * hs + 1] - Es[3 * zs + 1]) / Ps, xs.z = (Es[3 * hs + 2] - Es[3 * zs + 2]) / Ps), os && (Ds.x = (os[2 * hs] - os[2 * zs]) / Ps, Ds.y = (os[2 * hs + 1] - os[2 * zs + 1]) / Ps), Hs[zs][hs].push(zs);
                for (let ss = 1; ss < Ps; ss++) Hs[zs][hs].push(ks.length / 3), ks[Xs++] = ks[3 * zs] + ss * ps.x, ks[Xs++] = ks[3 * zs + 1] + ss * ps.y, ks[Xs++] = ks[3 * zs + 2] + ss * ps.z, Es && (Es[ws++] = Es[3 * zs] + ss * xs.x, Es[ws++] = Es[3 * zs + 1] + ss * xs.y, Es[ws++] = Es[3 * zs + 2] + ss * xs.z), os && (os[Ms++] = os[2 * zs] + ss * Ds.x, os[Ms++] = os[2 * zs + 1] + ss * Ds.y);
                Hs[zs][hs].push(hs), Hs[hs][zs] = [], Ts = Hs[zs][hs].length;
                for (let ss = 0; ss < Ts; ss++) Hs[hs][zs][ss] = Hs[zs][hs][Ts - 1 - ss]
              } Os[0][0] = ts[ss], Os[1][0] = Hs[ts[ss]][ts[ss + 1]][1], Os[1][1] = Hs[ts[ss]][ts[ss + 2]][1];
            for (let Cs = 2; Cs < Ps; Cs++) {
              Os[Cs][0] = Hs[ts[ss]][ts[ss + 1]][Cs], Os[Cs][Cs] = Hs[ts[ss]][ts[ss + 2]][Cs], ps.x = (ks[3 * Os[Cs][Cs]] - ks[3 * Os[Cs][0]]) / Cs, ps.y = (ks[3 * Os[Cs][Cs] + 1] - ks[3 * Os[Cs][0] + 1]) / Cs, ps.z = (ks[3 * Os[Cs][Cs] + 2] - ks[3 * Os[Cs][0] + 2]) / Cs, Es && (xs.x = (Es[3 * Os[Cs][Cs]] - Es[3 * Os[Cs][0]]) / Cs, xs.y = (Es[3 * Os[Cs][Cs] + 1] - Es[3 * Os[Cs][0] + 1]) / Cs, xs.z = (Es[3 * Os[Cs][Cs] + 2] - Es[3 * Os[Cs][0] + 2]) / Cs), os && (Ds.x = (os[2 * Os[Cs][Cs]] - os[2 * Os[Cs][0]]) / Cs, Ds.y = (os[2 * Os[Cs][Cs] + 1] - os[2 * Os[Cs][0] + 1]) / Cs);
              for (let ss = 1; ss < Cs; ss++) Os[Cs][ss] = ks.length / 3, ks[Xs++] = ks[3 * Os[Cs][0]] + ss * ps.x, ks[Xs++] = ks[3 * Os[Cs][0] + 1] + ss * ps.y, ks[Xs++] = ks[3 * Os[Cs][0] + 2] + ss * ps.z, Es && (Es[ws++] = Es[3 * Os[Cs][0]] + ss * xs.x, Es[ws++] = Es[3 * Os[Cs][0] + 1] + ss * xs.y, Es[ws++] = Es[3 * Os[Cs][0] + 2] + ss * xs.z), os && (os[Ms++] = os[2 * Os[Cs][0]] + ss * Ds.x, os[Ms++] = os[2 * Os[Cs][0] + 1] + ss * Ds.y)
            }
            Os[Ps] = Hs[ts[ss + 1]][ts[ss + 2]], qs.push(Os[0][0], Os[1][0], Os[1][1]);
            for (let ss = 1; ss < Ps; ss++) {
              let Cs;
              for (Cs = 0; Cs < ss; Cs++) qs.push(Os[ss][Cs], Os[ss + 1][Cs], Os[ss + 1][Cs + 1]), qs.push(Os[ss][Cs], Os[ss + 1][Cs + 1], Os[ss][Cs + 1]);
              qs.push(Os[ss][Cs], Os[ss + 1][Cs], Os[ss + 1][Cs + 1])
            }
          }
          Cs.indices = qs, Cs.applyToMesh(this, this.isVertexBufferUpdatable(Gs.m.PositionKind))
        } else Us.e.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const ss = as.e.ExtractFromMesh(this),
          Cs = ss.uvs,
          ts = ss.indices,
          ks = ss.positions,
          os = ss.colors,
          Es = ss.matricesIndices,
          Ps = ss.matricesWeights,
          Os = ss.matricesIndicesExtra,
          zs = ss.matricesWeightsExtra;
        if (void 0 === ts || void 0 === ks || null === ts || null === ks) Us.e.Warn("VertexData contains empty entries");
        else {
          const hs = [],
            ps = [],
            xs = [],
            Ds = [],
            qs = [],
            fs = [],
            Hs = [],
            Ts = [];
          let Ms, ws = 0;
          const Xs = {};
          let As, Ss;
          for (let ss = 0; ss < ts.length; ss += 3) {
            Ss = [ts[ss], ts[ss + 1], ts[ss + 2]], Ms = [];
            for (let ss = 0; ss < 3; ss++) {
              Ms[ss] = "";
              for (let Cs = 0; Cs < 3; Cs++) Math.abs(ks[3 * Ss[ss] + Cs]) < 1e-8 && (ks[3 * Ss[ss] + Cs] = 0), Ms[ss] += ks[3 * Ss[ss] + Cs] + "|"
            }
            if (Ms[0] != Ms[1] && Ms[0] != Ms[2] && Ms[1] != Ms[2])
              for (let ss = 0; ss < 3; ss++) {
                if (As = Xs[Ms[ss]], void 0 === As) {
                  Xs[Ms[ss]] = ws, As = ws++;
                  for (let Cs = 0; Cs < 3; Cs++) hs.push(ks[3 * Ss[ss] + Cs]);
                  if (null !== os && void 0 !== os)
                    for (let Cs = 0; Cs < 4; Cs++) Ds.push(os[4 * Ss[ss] + Cs]);
                  if (null !== Cs && void 0 !== Cs)
                    for (let ts = 0; ts < 2; ts++) xs.push(Cs[2 * Ss[ss] + ts]);
                  if (null !== Es && void 0 !== Es)
                    for (let Cs = 0; Cs < 4; Cs++) qs.push(Es[4 * Ss[ss] + Cs]);
                  if (null !== Ps && void 0 !== Ps)
                    for (let Cs = 0; Cs < 4; Cs++) fs.push(Ps[4 * Ss[ss] + Cs]);
                  if (null !== Os && void 0 !== Os)
                    for (let Cs = 0; Cs < 4; Cs++) Hs.push(Os[4 * Ss[ss] + Cs]);
                  if (null !== zs && void 0 !== zs)
                    for (let Cs = 0; Cs < 4; Cs++) Ts.push(zs[4 * Ss[ss] + Cs])
                }
                ps.push(As)
              }
          }
          const us = [];
          as.e.ComputeNormals(hs, ps, us), ss.positions = hs, ss.indices = ps, ss.normals = us, null !== Cs && void 0 !== Cs && (ss.uvs = xs), null !== os && void 0 !== os && (ss.colors = Ds), null !== Es && void 0 !== Es && (ss.matricesIndices = qs), null !== Ps && void 0 !== Ps && (ss.matricesWeights = fs), null !== Os && void 0 !== Os && (ss.matricesIndicesExtra = Hs), null !== Ps && void 0 !== Ps && (ss.matricesWeightsExtra = Ts), ss.applyToMesh(this, this.isVertexBufferUpdatable(Gs.m.PositionKind))
        }
      }
      static _instancedMeshFactory(ss, Cs) {
        throw (0, Ws.j)("InstancedMesh")
      }
      static _PhysicsImpostorParser(ss, Cs, ts) {
        throw (0, Ws.j)("PhysicsImpostor")
      }
      createInstance(ss) {
        const Cs = ms._instancedMeshFactory(ss, this);
        return Cs.parent = this.parent, Cs
      }
      synchronizeInstances() {
        for (let ss = 0; ss < this.instances.length; ss++) {
          this.instances[ss]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(ss) {
        const Cs = this.DOs(),
          ts = this.getVerticesData(Gs.m.PositionKind);
        if (!ts || !Cs) return this;
        const ks = [];
        for (let Es = 0; Es < ts.length; Es += 3) ks.push(vs.r.FromArray(ts, Es));
        const os = [];
        return ws.e.SyncAsyncForLoop(ks.length, 40, (ss => {
          const Cs = ks.length - 1 - ss,
            ts = ks[Cs];
          for (let Es = 0; Es < Cs; ++Es) {
            const ss = ks[Es];
            if (ts.equals(ss)) {
              os[Cs] = Es;
              break
            }
          }
        }), (() => {
          for (let ss = 0; ss < Cs.length; ++ss) Cs[ss] = os[Cs[ss]] || Cs[ss];
          const ts = this.sK.slice(0);
          this.setIndices(Cs), this.sK = ts, ss && ss(this)
        })), this
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), Ss.b && Ss.b.HasTags(this) && (ss.tags = Ss.b.GetTags(this)), ss.position = this.position.xOs(), this.rotationQuaternion ? ss.rotationQuaternion = this.rotationQuaternion.xOs() : this.rotation && (ss.rotation = this.rotation.xOs()), ss.jx = this.jx.xOs(), this._postMultiplyPivotMatrix ? ss.pivotMatrix = this.getPivotMatrix().xOs() : ss.localMatrix = this.getPivotMatrix().xOs(), ss.isEnabled = this.isEnabled(!1), ss.isVisible = this.isVisible, ss.infiniteDistance = this.infiniteDistance, ss.pickable = this.TT, ss.receiveShadows = this.receiveShadows, ss.billboardMode = this.billboardMode, ss.visibility = this.visibility, ss.hH = this.hH, ss.checkCollisions = this.checkCollisions, ss.ellipsoid = this.ellipsoid.xOs(), ss.ellipsoidOffset = this.ellipsoidOffset.xOs(), ss.DH = this.DH, ss.isBlocker = this.isBlocker, ss.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (ss.hN = !0), this.parent && this.parent._serializeAsParent(ss), ss.isUnIndexed = this.isUnIndexed;
        const Cs = this._geometry;
        if (Cs && this.sK) {
          ss.geometryUniqueId = Cs.uniqueId, ss.geometryId = Cs.id, ss.sK = [];
          for (let Cs = 0; Cs < this.sK.length; Cs++) {
            const ts = this.sK[Cs];
            ss.sK.push({
              materialIndex: ts.materialIndex,
              verticesStart: ts.verticesStart,
              verticesCount: ts.verticesCount,
              indexStart: ts.indexStart,
              indexCount: ts.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (ss.materialUniqueId = this.material.uniqueId, ss.materialId = this.material.id) : (this.material = null, ss.materialUniqueId = this._scene.defaultMaterial.uniqueId, ss.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (ss.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (ss.skeletonId = this.skeleton.id, ss.skeletonUniqueId = this.skeleton.uniqueId, ss.numBoneInfluencers = this.numBoneInfluencers), this.JY()._getComponent(is.c.NAME_PHYSICSENGINE)) {
          const Cs = this.getPhysicsImpostor?.();
          Cs && (ss.physicsMass = Cs.getParam("YP"), ss.physicsFriction = Cs.getParam("friction"), ss.physicsRestitution = Cs.getParam("YP"), ss.physicsImpostor = Cs.type)
        }
        this.metadata && (ss.metadata = this.metadata), 0 !== this.meshBlendingTag && (ss.meshBlendingTag = this.meshBlendingTag), ss.instances = [];
        for (let ts = 0; ts < this.instances.length; ts++) {
          const Cs = this.instances[ts];
          if (Cs.doNotSerialize) continue;
          const ks = {
            name: Cs.name,
            id: Cs.id,
            isEnabled: Cs.isEnabled(!1),
            isVisible: Cs.isVisible,
            TT: Cs.TT,
            checkCollisions: Cs.checkCollisions,
            position: Cs.position.xOs(),
            jx: Cs.jx.xOs()
          };
          if (Cs.parent && Cs.parent._serializeAsParent(ks), Cs.rotationQuaternion ? ks.rotationQuaternion = Cs.rotationQuaternion.xOs() : Cs.rotation && (ks.rotation = Cs.rotation.xOs()), this.JY()._getComponent(is.c.NAME_PHYSICSENGINE)) {
            const ss = Cs.getPhysicsImpostor?.();
            ss && (ks.physicsMass = ss.getParam("YP"), ks.physicsFriction = ss.getParam("friction"), ks.physicsRestitution = ss.getParam("YP"), ks.physicsImpostor = ss.type)
          }
          Cs.metadata && (ks.metadata = Cs.metadata), Cs.actionManager && (ks.actions = Cs.actionManager.serialize(Cs.name)), ss.instances.push(ks), gs.c.AppendSerializedAnimations(Cs, ks), ks.LT = Cs.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (ss.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.AEs
          }, this._userThinInstanceBuffersStorage)) {
          const Cs = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const ss in this._userThinInstanceBuffersStorage.data) Cs.data[ss] = Array.from(this._userThinInstanceBuffersStorage.data[ss]), Cs.sizes[ss] = this._userThinInstanceBuffersStorage.sizes[ss], Cs.strides[ss] = this._userThinInstanceBuffersStorage.strides[ss];
          ss.thinInstances.userThinInstance = Cs
        }
        return gs.c.AppendSerializedAnimations(this, ss), ss.LT = this.serializeAnimationRanges(), ss.layerMask = this.layerMask, ss.alphaIndex = this.alphaIndex, ss.hasVertexAlpha = this.hasVertexAlpha, ss.overlayAlpha = this.overlayAlpha, ss.overlayColor = this.overlayColor.xOs(), ss.renderOverlay = this.renderOverlay, ss.applyFog = this.applyFog, this.actionManager && (ss.actions = this.actionManager.serialize(this.name)), ss
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const ss = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (ss && ss.vertexCount) {
          if (ss.vertexCount !== this.getTotalVertices()) return Us.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (ss.isUsingTextureForTargets) return;
          for (let Cs = 0; Cs < ss.numInfluencers; Cs++) {
            const ts = ss.getActiveTarget(Cs),
              ks = ts.getPositions();
            if (!ks) return void Us.e.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(Gs.m.PositionKind + Cs, ks, !1, 3);
            const os = ts.getNormals();
            os && this.geometry.setVerticesData(Gs.m.NormalKind + Cs, os, !1, 3);
            const Es = ts.getTangents();
            Es && this.geometry.setVerticesData(Gs.m.TangentKind + Cs, Es, !1, 3);
            const Ps = ts.getUVs();
            Ps && this.geometry.setVerticesData(Gs.m.UVKind + "_" + Cs, Ps, !1, 2);
            const Os = ts.getUV2s();
            Os && this.geometry.setVerticesData(Gs.m.UV2Kind + "_" + Cs, Os, !1, 2);
            const zs = ts.getColors();
            zs && this.geometry.setVerticesData(Gs.m.ColorKind + Cs, zs, !1, 4)
          }
        } else {
          let ss = 0;
          for (; this.geometry.isVerticesDataPresent(Gs.m.PositionKind + ss);) this.geometry.removeVerticesData(Gs.m.PositionKind + ss), this.geometry.isVerticesDataPresent(Gs.m.NormalKind + ss) && this.geometry.removeVerticesData(Gs.m.NormalKind + ss), this.geometry.isVerticesDataPresent(Gs.m.TangentKind + ss) && this.geometry.removeVerticesData(Gs.m.TangentKind + ss), this.geometry.isVerticesDataPresent(Gs.m.UVKind + "_" + ss) && this.geometry.removeVerticesData(Gs.m.UVKind + "_" + ss), this.geometry.isVerticesDataPresent(Gs.m.UV2Kind + "_" + ss) && this.geometry.removeVerticesData(Gs.m.UV2Kind + "_" + ss), this.geometry.isVerticesDataPresent(Gs.m.ColorKind + ss) && this.geometry.removeVerticesData(Gs.m.ColorKind + ss), ss++
        }
      }
      static Parse(ss, Cs, ts) {
        let ks, os = !1;
        if (ss.type && "LinesMesh" === ss.type ? ks = ms._LinesMeshParser(ss, Cs) : ss.type && "GroundMesh" === ss.type ? ks = ms._GroundMeshParser(ss, Cs) : ss.type && "GoldbergMesh" === ss.type ? ks = ms._GoldbergMeshParser(ss, Cs) : ss.type && "GreasedLineMesh" === ss.type ? ks = ms._GreasedLineMeshParser(ss, Cs) : ss.type && "TrailMesh" === ss.type ? ks = ms._TrailMeshParser(ss, Cs) : ss.type && "GaussianSplattingMesh" === ss.type ? (ks = ss._isCompound ? ms._GaussianSplattingCompoundMeshParser(ss, Cs) : ms._GaussianSplattingMeshParser(ss, Cs), os = !0) : ss.type && "GaussianSplattingPartProxyMesh" === ss.type ? (ks = ms._GaussianSplattingPartProxyMeshParser(ss, Cs), os = !0) : ks = new ms(ss.name, Cs), ks.id = ss.id, ks._waitingParsedUniqueId = ss.uniqueId, Ss.b && Ss.b.AddTagsTo(ks, ss.tags), ks.position = vs.r.FromArray(ss.position), void 0 !== ss.metadata && (ks.metadata = ss.metadata), void 0 !== ss.meshBlendingTag && (ks.meshBlendingTag = ss.meshBlendingTag), ss.rotationQuaternion ? ks.rotationQuaternion = vs.d.FromArray(ss.rotationQuaternion) : ss.rotation && (ks.rotation = vs.r.FromArray(ss.rotation)), ks.jx = vs.r.FromArray(ss.jx), ss.localMatrix ? ks.setPreTransformMatrix(vs.b.FromArray(ss.localMatrix)) : ss.pivotMatrix && ks.setPivotMatrix(vs.b.FromArray(ss.pivotMatrix)), ks.wG(ss.isEnabled), ks.isVisible = ss.isVisible, ks.infiniteDistance = ss.infiniteDistance, ks.hH = !!ss.hH, ks.showBoundingBox = ss.showBoundingBox, ks.showSubMeshesBoundingBox = ss.showSubMeshesBoundingBox, void 0 !== ss.applyFog && (ks.applyFog = ss.applyFog), void 0 !== ss.pickable && (ks.TT = ss.pickable), void 0 !== ss.alphaIndex && (ks.alphaIndex = ss.alphaIndex), ks.receiveShadows = ss.receiveShadows, void 0 !== ss.billboardMode && (ks.billboardMode = ss.billboardMode), void 0 !== ss.visibility && (ks.visibility = ss.visibility), ks.checkCollisions = ss.checkCollisions, ks.DH = !!ss.DH, ss.ellipsoid && (ks.ellipsoid = vs.r.FromArray(ss.ellipsoid)), ss.ellipsoidOffset && (ks.ellipsoidOffset = vs.r.FromArray(ss.ellipsoidOffset)), null != ss.overrideMaterialSideOrientation && (ks.sideOrientation = ss.overrideMaterialSideOrientation), void 0 !== ss.sideOrientation && (ks.sideOrientation = ss.sideOrientation), void 0 !== ss.isBlocker && (ks.isBlocker = ss.isBlocker), ks._shouldGenerateFlatShading = ss.useFlatShading, ss.hN && (ks._waitingData.hN = ss.hN), void 0 !== ss.parentId && (ks._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (ks._waitingParentInstanceIndex = ss.parentInstanceIndex), void 0 !== ss.actions && (ks._waitingData.actions = ss.actions), void 0 !== ss.overlayAlpha && (ks.overlayAlpha = ss.overlayAlpha), void 0 !== ss.overlayColor && (ks.overlayColor = ls.c.FromArray(ss.overlayColor)), void 0 !== ss.renderOverlay && (ks.renderOverlay = ss.renderOverlay), ks.isUnIndexed = !!ss.isUnIndexed, ks.hasVertexAlpha = ss.hasVertexAlpha, ss.delayLoadingFile ? (ks.delayLoadState = 4, ks.delayLoadingFile = ts + ss.delayLoadingFile, ks.buildBoundingInfo(vs.r.FromArray(ss.boundingBoxMinimum), vs.r.FromArray(ss.boundingBoxMaximum)), ss._binaryInfo && (ks._binaryInfo = ss._binaryInfo), ks._delayInfo = [], ss.hasUVs && ks._delayInfo.push(Gs.m.UVKind), ss.hasUVs2 && ks._delayInfo.push(Gs.m.UV2Kind), ss.hasUVs3 && ks._delayInfo.push(Gs.m.UV3Kind), ss.hasUVs4 && ks._delayInfo.push(Gs.m.UV4Kind), ss.hasUVs5 && ks._delayInfo.push(Gs.m.UV5Kind), ss.hasUVs6 && ks._delayInfo.push(Gs.m.UV6Kind), ss.hasColors && ks._delayInfo.push(Gs.m.ColorKind), ss.hasMatricesIndices && ks._delayInfo.push(Gs.m.MatricesIndicesKind), ss.hasMatricesWeights && ks._delayInfo.push(Gs.m.MatricesWeightsKind), ks._delayLoadingFunction = Fs.b._ImportGeometry, Ls.d.ForceFullSceneLoadingForIncremental && ks._checkDelayState()) : os || Fs.b._ImportGeometry(ss, ks), ss.materialUniqueId ? ks._waitingMaterialId = ss.materialUniqueId : ss.materialId && (ks._waitingMaterialId = ss.materialId), ss.morphTargetManagerId > -1 && (ks._waitingMorphTargetManagerId = ss.morphTargetManagerId), void 0 !== ss.skeletonId && null !== ss.skeletonId && (ks.skeleton = Cs.getLastSkeletonById(ss.skeletonId), ks._waitingSkeletonId = ss.skeletonId, ss.numBoneInfluencers && (ks.numBoneInfluencers = ss.numBoneInfluencers)), void 0 !== ss.skeletonUniqueId && null !== ss.skeletonUniqueId && (ks._waitingSkeletonUniqueId = ss.skeletonUniqueId), ss.animations) {
          for (let Cs = 0; Cs < ss.animations.length; Cs++) {
            const ts = ss.animations[Cs],
              os = (0, ys.e)("BABYLON.Animation");
            os && ks.animations.push(os.Parse(ts))
          }
          Vs.e.ParseAnimationRanges(ks, ss, Cs)
        }
        if (ss.autoAnimate && Cs.beginAnimation(ks, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), ss.layerMask && !isNaN(ss.layerMask) ? ks.layerMask = Math.abs(parseInt(ss.layerMask)) : ks.layerMask = 268435455, ss.physicsImpostor && (ks.physicsImpostor = ms._PhysicsImpostorParser(Cs, ks, ss)), ss.lodMeshIds && (ks._waitingData.lods = {
            ids: ss.lodMeshIds,
            distances: ss.lodDistances ? ss.lodDistances : null,
            coverages: ss.lodCoverages ? ss.lodCoverages : null
          }), ss.instances)
          for (let Es = 0; Es < ss.instances.length; Es++) {
            const ts = ss.instances[Es],
              os = ks.createInstance(ts.name);
            if (ts.id && (os.id = ts.id), Ss.b && (ts.tags ? Ss.b.AddTagsTo(os, ts.tags) : Ss.b.AddTagsTo(os, ss.tags)), os.position = vs.r.FromArray(ts.position), void 0 !== ts.metadata && (os.metadata = ts.metadata), void 0 !== ts.parentId && (os._waitingParentId = ts.parentId), void 0 !== ts.parentInstanceIndex && (os._waitingParentInstanceIndex = ts.parentInstanceIndex), void 0 !== ts.isEnabled && null !== ts.isEnabled && os.wG(ts.isEnabled), void 0 !== ts.isVisible && null !== ts.isVisible && (os.isVisible = ts.isVisible), void 0 !== ts.TT && null !== ts.TT && (os.TT = ts.TT), ts.rotationQuaternion ? os.rotationQuaternion = vs.d.FromArray(ts.rotationQuaternion) : ts.rotation && (os.rotation = vs.r.FromArray(ts.rotation)), os.jx = vs.r.FromArray(ts.jx), void 0 != ts.checkCollisions && null != ts.checkCollisions && (os.checkCollisions = ts.checkCollisions), void 0 != ts.pickable && null != ts.pickable && (os.TT = ts.pickable), void 0 != ts.showBoundingBox && null != ts.showBoundingBox && (os.showBoundingBox = ts.showBoundingBox), void 0 != ts.showSubMeshesBoundingBox && null != ts.showSubMeshesBoundingBox && (os.showSubMeshesBoundingBox = ts.showSubMeshesBoundingBox), void 0 != ts.alphaIndex && null != ts.showSubMeshesBoundingBox && (os.alphaIndex = ts.alphaIndex), ts.physicsImpostor && (os.physicsImpostor = ms._PhysicsImpostorParser(Cs, os, ts)), void 0 !== ts.actions && (os._waitingData.actions = ts.actions), ts.animations) {
              for (let ss = 0; ss < ts.animations.length; ss++) {
                const Cs = ts.animations[ss],
                  ks = (0, ys.e)("BABYLON.Animation");
                ks && os.animations.push(ks.Parse(Cs))
              }
              Vs.e.ParseAnimationRanges(os, ts, Cs), ts.autoAnimate && Cs.beginAnimation(os, ts.autoAnimateFrom, ts.autoAnimateTo, ts.autoAnimateLoop, ts.autoAnimateSpeed || 1)
            }
          }
        if (ss.thinInstances) {
          const Cs = ss.thinInstances;
          if (ks.AEs = !!Cs.enablePicking, Cs.matrixData ? (ks.vks("matrix", new Float32Array(Cs.matrixData), 16, !1), ks._thinInstanceDataStorage.matrixBufferSize = Cs.matrixBufferSize, ks._thinInstanceDataStorage.instancesCount = Cs.instancesCount) : ks._thinInstanceDataStorage.matrixBufferSize = Cs.matrixBufferSize, ss.thinInstances.userThinInstance) {
            const Cs = ss.thinInstances.userThinInstance;
            for (const ss in Cs.data) ks.vks(ss, new Float32Array(Cs.data[ss]), Cs.strides[ss], !1), ks._userThinInstanceBuffersStorage.sizes[ss] = Cs.sizes[ss]
          }
        }
        return ks
      }
      setPositionsForCPUSkinning() {
        const ss = this._internalMeshDataInfo;
        if (!ss._sourcePositions) {
          const Cs = this.getVerticesData(Gs.m.PositionKind);
          if (!Cs) return ss._sourcePositions;
          ss._sourcePositions = new Float32Array(Cs), this.isVertexBufferUpdatable(Gs.m.PositionKind) || this.setVerticesData(Gs.m.PositionKind, Cs, !0)
        }
        return ss._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const ss = this._internalMeshDataInfo;
        if (!ss._sourceNormals) {
          const Cs = this.getVerticesData(Gs.m.NormalKind);
          if (!Cs) return ss._sourceNormals;
          ss._sourceNormals = new Float32Array(Cs), this.isVertexBufferUpdatable(Gs.m.NormalKind) || this.setVerticesData(Gs.m.NormalKind, Cs, !0)
        }
        return ss._sourceNormals
      }
      applySkeleton(ss) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.JY().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.JY().getFrameId(), !this.isVerticesDataPresent(Gs.m.PositionKind)) return this;
        if (!this.isVerticesDataPresent(Gs.m.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(Gs.m.MatricesWeightsKind)) return this;
        const Cs = this.isVerticesDataPresent(Gs.m.NormalKind),
          ts = this._internalMeshDataInfo;
        if (!ts._sourcePositions) {
          const ss = this.sK.slice();
          this.setPositionsForCPUSkinning(), this.sK = ss
        }
        Cs && !ts._sourceNormals && this.setNormalsForCPUSkinning();
        let ks = this.getVerticesData(Gs.m.PositionKind);
        if (!ks) return this;
        ks instanceof Float32Array || (ks = new Float32Array(ks));
        let os = this.getVerticesData(Gs.m.NormalKind);
        if (Cs) {
          if (!os) return this;
          os instanceof Float32Array || (os = new Float32Array(os))
        }
        const Es = this.getVerticesData(Gs.m.MatricesIndicesKind),
          Ps = this.getVerticesData(Gs.m.MatricesWeightsKind);
        if (!Ps || !Es) return this;
        const Os = this.numBoneInfluencers > 4,
          zs = Os ? this.getVerticesData(Gs.m.MatricesIndicesExtraKind) : null,
          hs = Os ? this.getVerticesData(Gs.m.MatricesWeightsExtraKind) : null,
          ps = ss.getTransformMatrices(this),
          xs = vs.r.Zero(),
          Ds = new vs.b,
          qs = new vs.b;
        let fs, Hs = 0;
        for (let Ts = 0; Ts < ks.length; Ts += 3, Hs += 4) {
          let ss;
          for (fs = 0; fs < 4; fs++) ss = Ps[Hs + fs], ss > 0 && (vs.b.FromFloat32ArrayToRefScaled(ps, Math.floor(16 * Es[Hs + fs]), ss, qs), Ds.addToSelf(qs));
          if (Os)
            for (fs = 0; fs < 4; fs++) ss = hs[Hs + fs], ss > 0 && (vs.b.FromFloat32ArrayToRefScaled(ps, Math.floor(16 * zs[Hs + fs]), ss, qs), Ds.addToSelf(qs));
          vs.r.TransformCoordinatesFromFloatsToRef(ts._sourcePositions[Ts], ts._sourcePositions[Ts + 1], ts._sourcePositions[Ts + 2], Ds, xs), xs.toArray(ks, Ts), Cs && (vs.r.TransformNormalFromFloatsToRef(ts._sourceNormals[Ts], ts._sourceNormals[Ts + 1], ts._sourceNormals[Ts + 2], Ds, xs), xs.toArray(os, Ts)), Ds.reset()
        }
        return this.updateVerticesData(Gs.m.PositionKind, ks), Cs && this.updateVerticesData(Gs.m.NormalKind, os), this
      }
      static MinMax(ss) {
        let Cs = null,
          ts = null;
        for (const ks of ss) {
          const ss = ks.P_().boundingBox;
          Cs && ts ? (Cs.minimizeInPlace(ss.minimumWorld), ts.maximizeInPlace(ss.maximumWorld)) : (Cs = ss.minimumWorld.clone(), ts = ss.maximumWorld.clone())
        }
        return Cs && ts ? {
          min: Cs,
          max: ts
        } : {
          min: vs.r.Zero(),
          max: vs.r.Zero()
        }
      }
      static Center(ss) {
        const Cs = ss instanceof Array ? ms.MinMax(ss) : ss;
        return vs.r.Center(Cs.min, Cs.max)
      }
      static MergeMeshes(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0,
          os = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 ? arguments[5] : void 0;
        return (0, us.l)(ms._MergeMeshesCoroutine(ss, Cs, ts, ks, os, Es, !1))
      }
      static async MergeMeshesAsync(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0,
          os = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, us.i)(ms._MergeMeshesCoroutine(ss, Cs, ts, ks, os, Es, !0), (0, us.d)())
      }
      static * _MergeMeshesCoroutine(ss) {
        let Cs, ts = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ks = arguments.length > 2 ? arguments[2] : void 0,
          os = arguments.length > 3 ? arguments[3] : void 0,
          Es = arguments.length > 4 ? arguments[4] : void 0,
          Ps = arguments.length > 5 ? arguments[5] : void 0,
          Os = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (ss = ss.filter(Boolean)).length) return null;
        if (!ks) {
          let ts = 0;
          for (Cs = 0; Cs < ss.length; Cs++)
            if (ts += ss[Cs].getTotalVertices(), ts >= 65536) return Us.e.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const zs = ss[0];
        Ps && (Es = !1, ss.sort(((ss, Cs) => (ss.material?.uniqueId ?? -1) - (Cs.material?.uniqueId ?? -1))));
        const hs = new Array,
          ps = new Array,
          xs = new Array,
          Ds = ss[0].sideOrientation;
        for (Cs = 0; Cs < ss.length; Cs++) {
          const ts = ss[Cs];
          if (ts.kN) return Us.e.Warn("Cannot merge instance meshes."), null;
          if (Ds !== ts.sideOrientation) return Us.e.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (Es || Ps) {
            const ss = xs.reduce(((ss, Cs) => Math.max(ss, Cs.start + Cs.count)), 0);
            if (Ps)
              if (ts.material) {
                const Cs = ts.material;
                if (Cs instanceof Rs.e) {
                  for (let ss = 0; ss < Cs.Vks.length; ss++) hs.indexOf(Cs.Vks[ss]) < 0 && hs.push(Cs.Vks[ss]);
                  for (let ks = 0; ks < ts.sK.length; ks++) ps.push(hs.indexOf(Cs.Vks[ts.sK[ks].materialIndex])), xs.push({
                    start: ss + ts.sK[ks].indexStart,
                    count: ts.sK[ks].indexCount
                  })
                } else {
                  hs.indexOf(Cs) < 0 && hs.push(Cs);
                  for (let ks = 0; ks < ts.sK.length; ks++) ps.push(hs.indexOf(Cs)), xs.push({
                    start: ss + ts.sK[ks].indexStart,
                    count: ts.sK[ks].indexCount
                  })
                }
              } else
                for (let Cs = 0; Cs < ts.sK.length; Cs++) ps.push(0), xs.push({
                  start: ss + ts.sK[Cs].indexStart,
                  count: ts.sK[Cs].indexCount
                });
            else xs.push({
              start: ss,
              count: ts.getTotalIndices()
            })
          }
        }
        if (Ps && xs.length > 1) {
          let ss = 0;
          for (let Cs = 1; Cs < xs.length; Cs++) {
            const ts = xs[ss],
              ks = xs[Cs];
            ps[Cs] === ps[ss] && ts.start + ts.count === ks.start ? ts.count += ks.count : (ss++, xs[ss] = ks, ps[ss] = ps[Cs])
          }
          xs.length = ss + 1, ps.length = ss + 1
        }
        const qs = ss => {
            const Cs = ss.computeWorldMatrix(!0);
            return {
              vertexData: as.e.ExtractFromMesh(ss, !1, !1),
              transform: Cs
            }
          },
          {
            vertexData: fs,
            transform: Hs
          } = qs(ss[0]);
        Os && (yield);
        const Ts = new Array(ss.length - 1);
        for (let us = 1; us < ss.length; us++) Ts[us - 1] = qs(ss[us]), Os && (yield);
        const Ms = fs._mergeCoroutine(Hs, Ts, ks, Os, !ts);
        let ws = Ms.next();
        for (; !ws.done;) Os && (yield), ws = Ms.next();
        const Xs = ws.value;
        os || (os = new ms(zs.name + "_merged", zs.JY()));
        const As = Xs._applyToCoroutine(os, void 0, Os);
        let Ss = As.next();
        for (; !Ss.done;) Os && (yield), Ss = As.next();
        if (os.checkCollisions = zs.checkCollisions, os.sideOrientation = zs.sideOrientation, ts)
          for (Cs = 0; Cs < ss.length; Cs++) ss[Cs].dispose();
        if (Es || Ps) {
          for (os.releaseSubMeshes(), Cs = 0; Cs < xs.length;) bs.d.CreateFromIndices(0, xs[Cs].start, xs[Cs].count, os, void 0, !1), Cs++;
          for (const ss of os.sK) ss.refreshBoundingInfo();
          os.computeWorldMatrix(!0)
        }
        if (Ps) {
          const ss = new Rs.e(zs.name + "_merged", zs.JY());
          ss.Vks = hs;
          for (let Cs = 0; Cs < os.sK.length; Cs++) os.sK[Cs].materialIndex = ps[Cs];
          os.material = ss
        } else os.material = zs.material;
        return os
      }
      Dks(ss) {
        ss._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(ss)
      }
      fks(ss) {
        const Cs = ss._indexInSourceMeshInstanceArray;
        if (-1 != Cs) {
          if (Cs !== this.instances.length - 1) {
            const ss = this.instances[this.instances.length - 1];
            this.instances[Cs] = ss, ss._indexInSourceMeshInstanceArray = Cs
          }
          ss._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === cs.e.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(ss) {
        const Cs = this.JY();
        return Cs.forcePointsCloud ? cs.e.PointFillMode : Cs.forceWireframe ? cs.e.WireFrameFillMode : this.overrideRenderingFillMode ?? ss
      }
      setMaterialByID(ss) {
        return this.setMaterialById(ss)
      }
      static CreateRibbon(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(ss, Cs, ts, ks, os, Es) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(ss, Cs, ts, ks, os) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(ss, Cs, ts, ks, os, Es) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(ss, Cs, ts, ks) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(ss, Cs, ts, ks, os, Es, Ps) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(ss, Cs, ts, ks, os) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(ss, Cs, ts, ks, os, Es, Ps, Os) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(ss, Cs, ts, ks, os, Es, Ps) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(ss, Cs, ts, ks, os, Es, Ps, Os) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(ss, Cs, ts, ks, os, Es, Ps) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(ss, Cs, ts, ks, os) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(ss, Cs, ts, ks, os, Es) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(ss, Cs, ts) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(ss, Cs, ts) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(ss, Cs, ts, ks, os, Es) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(ss, Cs, ts) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(ss) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    ms.FRONTSIDE = as.e.FRONTSIDE, ms.BACKSIDE = as.e.BACKSIDE, ms.DOUBLESIDE = as.e.DOUBLESIDE, ms.DEFAULTSIDE = as.e.DEFAULTSIDE, ms.NO_CAP = 0, ms.CAP_START = 1, ms.CAP_END = 2, ms.CAP_ALL = 3, ms.NO_FLIP = 0, ms.FLIP_TILE = 1, ms.ROTATE_TILE = 2, ms.FLIP_ROW = 3, ms.ROTATE_ROW = 4, ms.FLIP_N_ROTATE_TILE = 5, ms.FLIP_N_ROTATE_ROW = 6, ms.CENTER = 0, ms.LEFT = 1, ms.RIGHT = 2, ms.TOP = 3, ms.BOTTOM = 4, ms.INSTANCEDMESH_SORT_TRANSPARENT = !1, ms._GroundMeshParser = (ss, Cs) => {
      throw (0, Ws.j)("GroundMesh")
    }, ms._GoldbergMeshParser = (ss, Cs) => {
      throw (0, Ws.j)("GoldbergMesh")
    }, ms._LinesMeshParser = (ss, Cs) => {
      throw (0, Ws.j)("LinesMesh")
    }, ms._GreasedLineMeshParser = (ss, Cs) => {
      throw (0, Ws.j)("GreasedLineMesh")
    }, ms._GreasedLineRibbonMeshParser = (ss, Cs) => {
      throw (0, Ws.j)("GreasedLineRibbonMesh")
    }, ms._TrailMeshParser = (ss, Cs) => {
      throw (0, Ws.j)("TrailMesh")
    }, ms._GaussianSplattingMeshParser = (ss, Cs) => {
      throw (0, Ws.j)("GaussianSplattingMesh")
    }, ms._GaussianSplattingPartProxyMeshParser = (ss, Cs) => {
      throw (0, Ws.j)("GaussianSplattingPartProxyMesh")
    }, ms._GaussianSplattingCompoundMeshParser = (ss, Cs) => {
      throw (0, Ws.j)("GaussianSplattingCompoundMesh")
    };
    let sC = !1;

    function CC() {
      sC || (sC = !0, (0, ys.g)("BABYLON.Mesh", ms))
    }(ks = ms.prototype).o_ ?? (ks.o_ = (0, Ws.i)("Mesh", "o_")), (os = ms.prototype).simplify ?? (os.simplify = (0, Ws.i)("Mesh", "simplify")), (Es = ms.prototype).thinInstanceAdd ?? (Es.thinInstanceAdd = (0, Ws.i)("Mesh", "thinInstanceAdd")), (Ps = ms.prototype).thinInstanceAddSelf ?? (Ps.thinInstanceAddSelf = (0, Ws.i)("Mesh", "thinInstanceAddSelf")), (Os = ms.prototype).thinInstanceRegisterAttribute ?? (Os.thinInstanceRegisterAttribute = (0, Ws.i)("Mesh", "thinInstanceRegisterAttribute")), (zs = ms.prototype).thinInstanceSetMatrixAt ?? (zs.thinInstanceSetMatrixAt = (0, Ws.i)("Mesh", "thinInstanceSetMatrixAt")), (hs = ms.prototype).thinInstanceSetAttributeAt ?? (hs.thinInstanceSetAttributeAt = (0, Ws.i)("Mesh", "thinInstanceSetAttributeAt")), (ps = ms.prototype).vks ?? (ps.vks = (0, Ws.i)("Mesh", "vks")), (xs = ms.prototype).thinInstanceGetWorldMatrices ?? (xs.thinInstanceGetWorldMatrices = (0, Ws.i)("Mesh", "thinInstanceGetWorldMatrices")), (Ds = ms.prototype).Xks ?? (Ds.Xks = (0, Ws.i)("Mesh", "Xks")), (qs = ms.prototype).thinInstancePartialBufferUpdate ?? (qs.thinInstancePartialBufferUpdate = (0, Ws.i)("Mesh", "thinInstancePartialBufferUpdate")), (fs = ms.prototype).thinInstanceRefreshBoundingInfo ?? (fs.thinInstanceRefreshBoundingInfo = (0, Ws.i)("Mesh", "thinInstanceRefreshBoundingInfo")), (Hs = ms.prototype).getEmittedParticleSystems ?? (Hs.getEmittedParticleSystems = (0, Ws.i)("Mesh", "getEmittedParticleSystems")), (Ts = ms.prototype).getHierarchyEmittedParticleSystems ?? (Ts.getHierarchyEmittedParticleSystems = (0, Ws.i)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(ms.prototype, "edgesShareWithInstances") || Object.defineProperty(ms.prototype, "edgesShareWithInstances", (0, Ws.g)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(ms.prototype, "AEs") || Object.defineProperty(ms.prototype, "AEs", (0, Ws.g)("Mesh", "AEs")), Object.getOwnPropertyDescriptor(ms.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(ms.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, Ws.g)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(ms.prototype, "zks") || Object.defineProperty(ms.prototype, "zks", (0, Ws.g)("Mesh", "zks"))
  },
  43967: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => fs
    });
    var ks = ts(43585),
      os = ts(40170),
      Es = ts(43716),
      Ps = ts(43468),
      Os = ts(40282),
      zs = ts(41872),
      hs = ts(43588),
      ps = ts(43960),
      xs = ts(43643),
      Ds = ts(43852);
    class qs {}
    let fs = (() => {
      var ss;
      let Cs, ts, fs, Hs, Ts = [];
      return ss = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, ps.g)(this._applyToCoroutine.bind(this)), this.uniqueId = ss._UniqueIdGenerator, ss._UniqueIdGenerator++
        }
        set(ss, Cs) {
          switch (ss.length || zs.e.Warn(`Setting vertex data kind '${Cs}' with an empty array`), Cs) {
            case Es.m.PositionKind:
              this.positions = ss;
              break;
            case Es.m.NormalKind:
              this.normals = ss;
              break;
            case Es.m.TangentKind:
              this.tangents = ss;
              break;
            case Es.m.UVKind:
              this.uvs = ss;
              break;
            case Es.m.UV2Kind:
              this.uvs2 = ss;
              break;
            case Es.m.UV3Kind:
              this.uvs3 = ss;
              break;
            case Es.m.UV4Kind:
              this.uvs4 = ss;
              break;
            case Es.m.UV5Kind:
              this.uvs5 = ss;
              break;
            case Es.m.UV6Kind:
              this.uvs6 = ss;
              break;
            case Es.m.ColorKind:
              this.colors = ss;
              break;
            case Es.m.MatricesIndicesKind:
              this.matricesIndices = ss;
              break;
            case Es.m.MatricesWeightsKind:
              this.matricesWeights = ss;
              break;
            case Es.m.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = ss;
              break;
            case Es.m.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = ss
          }
        }
        applyToMesh(ss, Cs) {
          return this._applyTo(ss, Cs, !1), this
        }
        applyToGeometry(ss, Cs) {
          return this._applyTo(ss, Cs, !1), this
        }
        updateMesh(ss) {
          return this._update(ss), this
        }
        updateGeometry(ss) {
          return this._update(ss), this
        }* _applyToCoroutine(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ts = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (ss.setVerticesData(Es.m.PositionKind, this.positions, Cs), ts && (yield)), this.normals && (ss.setVerticesData(Es.m.NormalKind, this.normals, Cs), ts && (yield)), this.tangents && (ss.setVerticesData(Es.m.TangentKind, this.tangents, Cs), ts && (yield)), this.uvs && (ss.setVerticesData(Es.m.UVKind, this.uvs, Cs), ts && (yield)), this.uvs2 && (ss.setVerticesData(Es.m.UV2Kind, this.uvs2, Cs), ts && (yield)), this.uvs3 && (ss.setVerticesData(Es.m.UV3Kind, this.uvs3, Cs), ts && (yield)), this.uvs4 && (ss.setVerticesData(Es.m.UV4Kind, this.uvs4, Cs), ts && (yield)), this.uvs5 && (ss.setVerticesData(Es.m.UV5Kind, this.uvs5, Cs), ts && (yield)), this.uvs6 && (ss.setVerticesData(Es.m.UV6Kind, this.uvs6, Cs), ts && (yield)), this.colors) {
            const ks = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            ss.setVerticesData(Es.m.ColorKind, this.colors, Cs, ks), this.hasVertexAlpha && void 0 !== ss.hasVertexAlpha && (ss.hasVertexAlpha = !0), ts && (yield)
          }
          if (this.matricesIndices && (ss.setVerticesData(Es.m.MatricesIndicesKind, this.matricesIndices, Cs), ts && (yield)), this.matricesWeights && (ss.setVerticesData(Es.m.MatricesWeightsKind, this.matricesWeights, Cs), ts && (yield)), this.matricesIndicesExtra && (ss.setVerticesData(Es.m.MatricesIndicesExtraKind, this.matricesIndicesExtra, Cs), ts && (yield)), this.matricesWeightsExtra && (ss.setVerticesData(Es.m.MatricesWeightsExtraKind, this.matricesWeightsExtra, Cs), ts && (yield)), this.indices ? (ss.setIndices(this.indices, null, Cs), ts && (yield)) : ss.setIndices([], null), ss.sK && this.materialInfos && this.materialInfos.length > 1) {
            const Cs = ss;
            Cs.sK = [];
            for (const ss of this.materialInfos) new Ds.d(ss.materialIndex, ss.verticesStart, ss.verticesCount, ss.indexStart, ss.indexCount, Cs)
          }
          return this
        }
        _update(ss, Cs, ts) {
          return this.positions && ss.updateVerticesData(Es.m.PositionKind, this.positions, Cs, ts), this.normals && ss.updateVerticesData(Es.m.NormalKind, this.normals, Cs, ts), this.tangents && ss.updateVerticesData(Es.m.TangentKind, this.tangents, Cs, ts), this.uvs && ss.updateVerticesData(Es.m.UVKind, this.uvs, Cs, ts), this.uvs2 && ss.updateVerticesData(Es.m.UV2Kind, this.uvs2, Cs, ts), this.uvs3 && ss.updateVerticesData(Es.m.UV3Kind, this.uvs3, Cs, ts), this.uvs4 && ss.updateVerticesData(Es.m.UV4Kind, this.uvs4, Cs, ts), this.uvs5 && ss.updateVerticesData(Es.m.UV5Kind, this.uvs5, Cs, ts), this.uvs6 && ss.updateVerticesData(Es.m.UV6Kind, this.uvs6, Cs, ts), this.colors && ss.updateVerticesData(Es.m.ColorKind, this.colors, Cs, ts), this.matricesIndices && ss.updateVerticesData(Es.m.MatricesIndicesKind, this.matricesIndices, Cs, ts), this.matricesWeights && ss.updateVerticesData(Es.m.MatricesWeightsKind, this.matricesWeights, Cs, ts), this.matricesIndicesExtra && ss.updateVerticesData(Es.m.MatricesIndicesExtraKind, this.matricesIndicesExtra, Cs, ts), this.matricesWeightsExtra && ss.updateVerticesData(Es.m.MatricesWeightsExtraKind, this.matricesWeightsExtra, Cs, ts), this.indices && ss.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Es = os.j.pH[0],
            Ps = os.j.pH[1];
          for (let Os = ts; Os < ts + ks; Os += 3) os.r.FromArrayToRef(ss, Os, Es), os.r.TransformCoordinatesToRef(Es, Cs, Ps), ss[Os] = Ps.x, ss[Os + 1] = Ps.y, ss[Os + 2] = Ps.z
        }
        static _TransformVector3Normals(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Es = os.j.pH[0],
            Ps = os.j.pH[1];
          for (let Os = ts; Os < ts + ks; Os += 3) os.r.FromArrayToRef(ss, Os, Es), os.r.TransformNormalToRef(Es, Cs, Ps), ss[Os] = Ps.x, ss[Os + 1] = Ps.y, ss[Os + 2] = Ps.z
        }
        static _TransformVector4Normals(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Es = os.j.Vector4[0],
            Ps = os.j.Vector4[1];
          for (let Os = ts; Os < ts + ks; Os += 4) os.u.FromArrayToRef(ss, Os, Es), os.u.TransformNormalToRef(Es, Cs, Ps), ss[Os] = Ps.x, ss[Os + 1] = Ps.y, ss[Os + 2] = Ps.z, ss[Os + 3] = Ps.w
        }
        static _FlipFaces(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length;
          for (let ks = Cs; ks < Cs + ts; ks += 3) {
            const Cs = ss[ks + 1];
            ss[ks + 1] = ss[ks + 2], ss[ks + 2] = Cs
          }
        }
        transform(Cs) {
          const ts = Cs.determinant() < 0;
          return this.positions && ss._TransformVector3Coordinates(this.positions, Cs), this.normals && ss._TransformVector3Normals(this.normals, Cs), this.tangents && ss._TransformVector4Normals(this.tangents, Cs), ts && this.indices && ss._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const Cs = [];
          for (const ts of this.materialInfos) {
            const ks = new ss;
            if (this.positions && (ks.positions = this.positions.slice(3 * ts.verticesStart, 3 * (ts.verticesCount + ts.verticesStart))), this.normals && (ks.normals = this.normals.slice(3 * ts.verticesStart, 3 * (ts.verticesCount + ts.verticesStart))), this.tangents && (ks.tangents = this.tangents.slice(4 * ts.verticesStart, 4 * (ts.verticesCount + ts.verticesStart))), this.colors && (ks.colors = this.colors.slice(4 * ts.verticesStart, 4 * (ts.verticesCount + ts.verticesStart))), this.uvs && (ks.uvs = this.uvs.slice(2 * ts.verticesStart, 2 * (ts.verticesCount + ts.verticesStart))), this.uvs2 && (ks.uvs2 = this.uvs2.slice(2 * ts.verticesStart, 2 * (ts.verticesCount + ts.verticesStart))), this.uvs3 && (ks.uvs3 = this.uvs3.slice(2 * ts.verticesStart, 2 * (ts.verticesCount + ts.verticesStart))), this.uvs4 && (ks.uvs4 = this.uvs4.slice(2 * ts.verticesStart, 2 * (ts.verticesCount + ts.verticesStart))), this.uvs5 && (ks.uvs5 = this.uvs5.slice(2 * ts.verticesStart, 2 * (ts.verticesCount + ts.verticesStart))), this.uvs6 && (ks.uvs6 = this.uvs6.slice(2 * ts.verticesStart, 2 * (ts.verticesCount + ts.verticesStart))), this.matricesIndices && (ks.matricesIndices = this.matricesIndices.slice(4 * ts.verticesStart, 4 * (ts.verticesCount + ts.verticesStart))), this.matricesIndicesExtra && (ks.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * ts.verticesStart, 4 * (ts.verticesCount + ts.verticesStart))), this.matricesWeights && (ks.matricesWeights = this.matricesWeights.slice(4 * ts.verticesStart, 4 * (ts.verticesCount + ts.verticesStart))), this.matricesWeightsExtra && (ks.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * ts.verticesStart, 4 * (ts.verticesCount + ts.verticesStart))), this.indices) {
              ks.indices = [];
              for (let ss = ts.indexStart; ss < ts.indexStart + ts.indexCount; ss++) ks.indices.push(this.indices[ss] - ts.verticesStart)
            }
            const os = new qs;
            os.indexStart = 0, os.indexCount = ks.indices ? ks.indices.length : 0, os.materialIndex = ts.materialIndex, os.verticesStart = 0, os.verticesCount = (ks.positions ? ks.positions.length : 0) / 3, ks.materialInfos = [os], Cs.push(ks)
          }
          return Cs
        }
        merge(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const Es = Array.isArray(ss) ? ss.map((ss => ({
            vertexData: ss
          }))) : [{
            vertexData: ss
          }];
          return (0, ps.l)(this._mergeCoroutine(void 0, Es, Cs, !1, ts, ks, os))
        }* _mergeCoroutine(Cs, ts) {
          let ks = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            os = arguments.length > 3 ? arguments[3] : void 0,
            Ps = arguments.length > 4 ? arguments[4] : void 0,
            Os = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            zs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let hs = ts.map((ss => ss.vertexData)),
            ps = this;
          if (zs)
            for (const ss of hs) ss && (ss._validate(), !this.normals && ss.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && ss.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && ss.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && ss.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && ss.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && ss.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && ss.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && ss.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && ss.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && ss.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && ss.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && ss.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && ss.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const ss of hs)
            if (ss)
              if (zs) this.normals && !ss.normals && (ss.normals = new Float32Array(ss.positions.length)), this.tangents && !ss.tangents && (ss.tangents = new Float32Array(ss.positions.length / 3 * 4)), this.uvs && !ss.uvs && (ss.uvs = new Float32Array(ss.positions.length / 3 * 2)), this.uvs2 && !ss.uvs2 && (ss.uvs2 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs3 && !ss.uvs3 && (ss.uvs3 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs4 && !ss.uvs4 && (ss.uvs4 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs5 && !ss.uvs5 && (ss.uvs5 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs6 && !ss.uvs6 && (ss.uvs6 = new Float32Array(ss.positions.length / 3 * 2)), this.colors && !ss.colors && (ss.colors = new Float32Array(ss.positions.length / 3 * 4), ss.colors.fill(1)), this.matricesIndices && !ss.matricesIndices && (ss.matricesIndices = new Float32Array(ss.positions.length / 3 * 4)), this.matricesWeights && !ss.matricesWeights && (ss.matricesWeights = new Float32Array(ss.positions.length / 3 * 4)), this.matricesIndicesExtra && !ss.matricesIndicesExtra && (ss.matricesIndicesExtra = new Float32Array(ss.positions.length / 3 * 4)), this.matricesWeightsExtra && !ss.matricesWeightsExtra && (ss.matricesWeightsExtra = new Float32Array(ss.positions.length / 3 * 4));
              else if (ss._validate(), !this.normals !== !ss.normals || !this.tangents !== !ss.tangents || !this.uvs !== !ss.uvs || !this.uvs2 !== !ss.uvs2 || !this.uvs3 !== !ss.uvs3 || !this.uvs4 !== !ss.uvs4 || !this.uvs5 !== !ss.uvs5 || !this.uvs6 !== !ss.uvs6 || !this.colors !== !ss.colors || !this.matricesIndices !== !ss.matricesIndices || !this.matricesWeights !== !ss.matricesWeights || !this.matricesIndicesExtra !== !ss.matricesIndicesExtra || !this.matricesWeightsExtra !== !ss.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (Os) {
            let ss, ks = 0,
              os = 0;
            const Es = [];
            let Ps = null;
            const Os = [];
            for (const ts of this.splitBasedOnMaterialID()) Os.push({
              vertexData: ts,
              transform: Cs
            });
            for (const Cs of ts)
              if (Cs.vertexData)
                for (const ss of Cs.vertexData.splitBasedOnMaterialID()) Os.push({
                  vertexData: ss,
                  transform: Cs.transform
                });
            Os.sort(((ss, Cs) => {
              const ts = ss.vertexData.materialInfos ? ss.vertexData.materialInfos[0].materialIndex : 0,
                ks = Cs.vertexData.materialInfos ? Cs.vertexData.materialInfos[0].materialIndex : 0;
              return ts > ks ? 1 : ts === ks ? 0 : -1
            }));
            for (const Cs of Os) {
              const ts = Cs.vertexData;
              if (ss = ts.materialInfos ? ts.materialInfos[0].materialIndex : 0, Ps && Ps.materialIndex === ss) Ps.indexCount += ts.indices.length, Ps.verticesCount += ts.positions.length / 3;
              else {
                const Cs = new qs;
                Cs.materialIndex = ss, Cs.indexStart = ks, Cs.indexCount = ts.indices.length, Cs.verticesStart = os, Cs.verticesCount = ts.positions.length / 3, Es.push(Cs), Ps = Cs
              }
              ks += ts.indices.length, os += ts.positions.length / 3
            }
            const zs = Os.splice(0, 1)[0];
            ps = zs.vertexData, Cs = zs.transform, hs = Os.map((ss => ss.vertexData)), ts = Os, this.materialInfos = Es
          }
          const xs = hs.reduce(((ss, Cs) => ss + (Cs.indices?.length ?? 0)), ps.indices?.length ?? 0);
          let Ds = Ps || hs.some((ss => ss.indices === ps.indices)) ? ps.indices?.slice() : ps.indices;
          if (xs > 0) {
            let Es = Ds?.length ?? 0;
            if (Ds || (Ds = new Array(xs)), Ds.length !== xs) {
              if (Array.isArray(Ds)) Ds.length = xs;
              else {
                const ss = ks || Ds instanceof Uint32Array ? new Uint32Array(xs) : new Uint16Array(xs);
                ss.set(Ds), Ds = ss
              }
              Cs && Cs.determinant() < 0 && ss._FlipFaces(Ds, 0, Es)
            }
            let Ps = ps.positions ? ps.positions.length / 3 : 0;
            for (const {
                vertexData: Cs,
                transform: ks
              }
              of ts)
              if (Cs.indices) {
                for (let ss = 0; ss < Cs.indices.length; ss++) Ds[Es + ss] = Cs.indices[ss] + Ps;
                ks && ks.determinant() < 0 && ss._FlipFaces(Ds, Es, Cs.indices.length), Ps += Cs.positions.length / 3, Es += Cs.indices.length, os && (yield)
              }
          }
          return this.indices = Ds, this.positions = ss._MergeElement(Es.m.PositionKind, ps.positions, Cs, ts.map((ss => [ss.vertexData.positions, ss.transform]))), os && (yield), ps.normals && (this.normals = ss._MergeElement(Es.m.NormalKind, ps.normals, Cs, ts.map((ss => [ss.vertexData.normals, ss.transform]))), os && (yield)), ps.tangents && (this.tangents = ss._MergeElement(Es.m.TangentKind, ps.tangents, Cs, ts.map((ss => [ss.vertexData.tangents, ss.transform]))), os && (yield)), ps.uvs && (this.uvs = ss._MergeElement(Es.m.UVKind, ps.uvs, Cs, ts.map((ss => [ss.vertexData.uvs, ss.transform]))), os && (yield)), ps.uvs2 && (this.uvs2 = ss._MergeElement(Es.m.UV2Kind, ps.uvs2, Cs, ts.map((ss => [ss.vertexData.uvs2, ss.transform]))), os && (yield)), ps.uvs3 && (this.uvs3 = ss._MergeElement(Es.m.UV3Kind, ps.uvs3, Cs, ts.map((ss => [ss.vertexData.uvs3, ss.transform]))), os && (yield)), ps.uvs4 && (this.uvs4 = ss._MergeElement(Es.m.UV4Kind, ps.uvs4, Cs, ts.map((ss => [ss.vertexData.uvs4, ss.transform]))), os && (yield)), ps.uvs5 && (this.uvs5 = ss._MergeElement(Es.m.UV5Kind, ps.uvs5, Cs, ts.map((ss => [ss.vertexData.uvs5, ss.transform]))), os && (yield)), ps.uvs6 && (this.uvs6 = ss._MergeElement(Es.m.UV6Kind, ps.uvs6, Cs, ts.map((ss => [ss.vertexData.uvs6, ss.transform]))), os && (yield)), ps.colors && (this.colors = ss._MergeElement(Es.m.ColorKind, ps.colors, Cs, ts.map((ss => [ss.vertexData.colors, ss.transform]))), (void 0 !== ps.hasVertexAlpha || ts.some((ss => void 0 !== ss.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = ps.hasVertexAlpha || ts.some((ss => ss.vertexData.hasVertexAlpha))), os && (yield)), ps.matricesIndices && (this.matricesIndices = ss._MergeElement(Es.m.MatricesIndicesKind, ps.matricesIndices, Cs, ts.map((ss => [ss.vertexData.matricesIndices, ss.transform]))), os && (yield)), ps.matricesWeights && (this.matricesWeights = ss._MergeElement(Es.m.MatricesWeightsKind, ps.matricesWeights, Cs, ts.map((ss => [ss.vertexData.matricesWeights, ss.transform]))), os && (yield)), ps.matricesIndicesExtra && (this.matricesIndicesExtra = ss._MergeElement(Es.m.MatricesIndicesExtraKind, ps.matricesIndicesExtra, Cs, ts.map((ss => [ss.vertexData.matricesIndicesExtra, ss.transform]))), os && (yield)), ps.matricesWeightsExtra && (this.matricesWeightsExtra = ss._MergeElement(Es.m.MatricesWeightsExtraKind, ps.matricesWeightsExtra, Cs, ts.map((ss => [ss.vertexData.matricesWeightsExtra, ss.transform])))), this
        }
        static _MergeElement(Cs, ts, ks, os) {
          const Ps = os.filter((ss => null !== ss[0] && void 0 !== ss[0]));
          if (!ts && 0 == Ps.length) return ts;
          if (!ts) return this._MergeElement(Cs, Ps[0][0], Ps[0][1], Ps.slice(1));
          const Os = Ps.reduce(((ss, Cs) => ss + Cs[0].length), ts.length),
            zs = Cs === Es.m.PositionKind ? ss._TransformVector3Coordinates : Cs === Es.m.NormalKind ? ss._TransformVector3Normals : Cs === Es.m.TangentKind ? ss._TransformVector4Normals : () => {};
          if (ts instanceof Float32Array) {
            const ss = new Float32Array(Os);
            ss.set(ts), ks && zs(ss, ks, 0, ts.length);
            let Cs = ts.length;
            for (const [ts, ks] of Ps) ss.set(ts, Cs), ks && zs(ss, ks, Cs, ts.length), Cs += ts.length;
            return ss
          } {
            const ss = new Array(Os);
            for (let ks = 0; ks < ts.length; ks++) ss[ks] = ts[ks];
            ks && zs(ss, ks, 0, ts.length);
            let Cs = ts.length;
            for (const [ts, ks] of Ps) {
              for (let ks = 0; ks < ts.length; ks++) ss[Cs + ks] = ts[ks];
              ks && zs(ss, ks, Cs, ts.length), Cs += ts.length
            }
            return ss
          }
        }
        _validate() {
          if (!this.positions) throw new xs.k("Positions are required", xs.g.MeshInvalidPositionsError);
          const ss = (ss, Cs) => {
              const ts = (0, Es.k)(ss);
              if (Cs.length % ts !== 0) throw new Error("The " + ss + "s array count must be a multiple of " + ts);
              return Cs.length / ts
            },
            Cs = ss(Es.m.PositionKind, this.positions),
            ts = (ts, ks) => {
              const os = ss(ts, ks);
              if (os !== Cs) throw new Error("The " + ts + "s element count (" + os + ") does not match the positions count (" + Cs + ")")
            };
          this.normals && ts(Es.m.NormalKind, this.normals), this.tangents && ts(Es.m.TangentKind, this.tangents), this.uvs && ts(Es.m.UVKind, this.uvs), this.uvs2 && ts(Es.m.UV2Kind, this.uvs2), this.uvs3 && ts(Es.m.UV3Kind, this.uvs3), this.uvs4 && ts(Es.m.UV4Kind, this.uvs4), this.uvs5 && ts(Es.m.UV5Kind, this.uvs5), this.uvs6 && ts(Es.m.UV6Kind, this.uvs6), this.colors && ts(Es.m.ColorKind, this.colors), this.matricesIndices && ts(Es.m.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && ts(Es.m.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && ts(Es.m.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && ts(Es.m.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const Cs = this.serialize();
          return ss.Parse(Cs)
        }
        serialize() {
          const ss = {};
          if (this.positions && (ss.positions = Array.from(this.positions)), this.normals && (ss.normals = Array.from(this.normals)), this.tangents && (ss.tangents = Array.from(this.tangents)), this.uvs && (ss.uvs = Array.from(this.uvs)), this.uvs2 && (ss.uvs2 = Array.from(this.uvs2)), this.uvs3 && (ss.uvs3 = Array.from(this.uvs3)), this.uvs4 && (ss.uvs4 = Array.from(this.uvs4)), this.uvs5 && (ss.uvs5 = Array.from(this.uvs5)), this.uvs6 && (ss.uvs6 = Array.from(this.uvs6)), this.colors && (ss.colors = Array.from(this.colors), ss.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (ss.matricesIndices = Array.from(this.matricesIndices), ss.matricesIndicesExpanded = !0), this.matricesWeights && (ss.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (ss.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), ss.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (ss.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), ss.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            ss.materialInfos = [];
            for (const Cs of this.materialInfos) {
              const ts = {
                indexStart: Cs.indexStart,
                indexCount: Cs.indexCount,
                materialIndex: Cs.materialIndex,
                verticesStart: Cs.verticesStart,
                verticesCount: Cs.verticesCount
              };
              ss.materialInfos.push(ts)
            }
          }
          return ss
        }
        static ExtractFromMesh(Cs, ts, ks) {
          return ss._ExtractFrom(Cs, ts, ks)
        }
        static ExtractFromGeometry(Cs, ts, ks) {
          return ss._ExtractFrom(Cs, ts, ks)
        }
        static _ExtractFrom(Cs, ts, ks) {
          const os = new ss;
          if (Cs.isVerticesDataPresent(Es.m.PositionKind) && (os.positions = Cs.getVerticesData(Es.m.PositionKind, ts, ks)), Cs.isVerticesDataPresent(Es.m.NormalKind) && (os.normals = Cs.getVerticesData(Es.m.NormalKind, ts, ks)), Cs.isVerticesDataPresent(Es.m.TangentKind) && (os.tangents = Cs.getVerticesData(Es.m.TangentKind, ts, ks)), Cs.isVerticesDataPresent(Es.m.UVKind) && (os.uvs = Cs.getVerticesData(Es.m.UVKind, ts, ks)), Cs.isVerticesDataPresent(Es.m.UV2Kind) && (os.uvs2 = Cs.getVerticesData(Es.m.UV2Kind, ts, ks)), Cs.isVerticesDataPresent(Es.m.UV3Kind) && (os.uvs3 = Cs.getVerticesData(Es.m.UV3Kind, ts, ks)), Cs.isVerticesDataPresent(Es.m.UV4Kind) && (os.uvs4 = Cs.getVerticesData(Es.m.UV4Kind, ts, ks)), Cs.isVerticesDataPresent(Es.m.UV5Kind) && (os.uvs5 = Cs.getVerticesData(Es.m.UV5Kind, ts, ks)), Cs.isVerticesDataPresent(Es.m.UV6Kind) && (os.uvs6 = Cs.getVerticesData(Es.m.UV6Kind, ts, ks)), Cs.isVerticesDataPresent(Es.m.ColorKind)) {
            const ss = Cs.geometry || Cs,
              Ps = ss.getVertexBuffer(Es.m.ColorKind),
              Os = ss.getVerticesData(Es.m.ColorKind, ts, ks);
            if (3 === Ps.getSize()) {
              const ss = new Float32Array(4 * Os.length / 3);
              for (let Cs = 0, ts = 0; Cs < Os.length; Cs += 3, ts += 4) ss[ts] = Os[Cs], ss[ts + 1] = Os[Cs + 1], ss[ts + 2] = Os[Cs + 2], ss[ts + 3] = 1;
              os.colors = ss
            } else {
              if (4 !== Ps.getSize()) throw new Error(`Unexpected number of color components: ${Ps.getSize()}`);
              os.colors = Os
            }
          }
          return Cs.isVerticesDataPresent(Es.m.MatricesIndicesKind) && (os.matricesIndices = Cs.getVerticesData(Es.m.MatricesIndicesKind, ts, ks)), Cs.isVerticesDataPresent(Es.m.MatricesWeightsKind) && (os.matricesWeights = Cs.getVerticesData(Es.m.MatricesWeightsKind, ts, ks)), Cs.isVerticesDataPresent(Es.m.MatricesIndicesExtraKind) && (os.matricesIndicesExtra = Cs.getVerticesData(Es.m.MatricesIndicesExtraKind, ts, ks)), Cs.isVerticesDataPresent(Es.m.MatricesWeightsExtraKind) && (os.matricesWeightsExtra = Cs.getVerticesData(Es.m.MatricesWeightsExtraKind, ts, ks)), os.indices = Cs.DOs(ts, ks), os
        }
        static CreateRibbon(ss) {
          throw (0, Ps.j)("ribbonBuilder")
        }
        static CreateBox(ss) {
          throw (0, Ps.j)("boxBuilder")
        }
        static CreateTiledBox(ss) {
          throw (0, Ps.j)("tiledBoxBuilder")
        }
        static CreateTiledPlane(ss) {
          throw (0, Ps.j)("tiledPlaneBuilder")
        }
        static CreateSphere(ss) {
          throw (0, Ps.j)("sphereBuilder")
        }
        static CreateCylinder(ss) {
          throw (0, Ps.j)("cylinderBuilder")
        }
        static CreateTorus(ss) {
          throw (0, Ps.j)("torusBuilder")
        }
        static CreateLineSystem(ss) {
          throw (0, Ps.j)("linesBuilder")
        }
        static CreateDashedLines(ss) {
          throw (0, Ps.j)("linesBuilder")
        }
        static CreateGround(ss) {
          throw (0, Ps.j)("groundBuilder")
        }
        static CreateTiledGround(ss) {
          throw (0, Ps.j)("groundBuilder")
        }
        static CreateGroundFromHeightMap(ss) {
          throw (0, Ps.j)("groundBuilder")
        }
        static CreatePlane(ss) {
          throw (0, Ps.j)("planeBuilder")
        }
        static CreateDisc(ss) {
          throw (0, Ps.j)("discBuilder")
        }
        static CreatePolygon(ss, Cs, ts, ks, os, Es, Os) {
          throw (0, Ps.j)("polygonBuilder")
        }
        static CreateIcoSphere(ss) {
          throw (0, Ps.j)("icoSphereBuilder")
        }
        static CreatePolyhedron(ss) {
          throw (0, Ps.j)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || os.r.Up();
          throw (0, Ps.j)("capsuleBuilder")
        }
        static CreateTorusKnot(ss) {
          throw (0, Ps.j)("torusKnotBuilder")
        }
        static ComputeNormals(ss, Cs, ts, ks) {
          let Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls = !1,
            Vs = !1,
            Gs = !1,
            as = !1,
            Fs = 1,
            Bs = 0,
            bs = null;
          ks && (ls = !!ks.facetNormals, Vs = !!ks.facetPositions, Gs = !!ks.facetPartitioning, Fs = !0 === ks.useRightHandedSystem ? -1 : 1, Bs = ks.ratio || 0, as = !!ks.depthSort, bs = ks.distanceTo, as && void 0 === bs && (bs = os.r.Zero()));
          let cs = 0,
            Ks = 0,
            Rs = 0,
            Ls = 0;
          for (Gs && ks && ks.bbSize && (cs = ks.subDiv.X * Bs / ks.bbSize.x, Ks = ks.subDiv.Y * Bs / ks.bbSize.y, Rs = ks.subDiv.Z * Bs / ks.bbSize.z, Ls = ks.subDiv.max * ks.subDiv.max, ks.facetPartitioning.length = 0), Es = 0; Es < ss.length; Es++) ts[Es] = 0;
          const gs = Cs.length / 3 | 0;
          for (Es = 0; Es < gs; Es++) {
            if (Ts = 3 * Cs[3 * Es], Ms = Ts + 1, ws = Ts + 2, Xs = 3 * Cs[3 * Es + 1], As = Xs + 1, Ss = Xs + 2, us = 3 * Cs[3 * Es + 2], ns = us + 1, vs = us + 2, Ps = ss[Ts] - ss[Xs], Os = ss[Ms] - ss[As], zs = ss[ws] - ss[Ss], hs = ss[us] - ss[Xs], ps = ss[ns] - ss[As], xs = ss[vs] - ss[Ss], Ds = Fs * (Os * xs - zs * ps), qs = Fs * (zs * hs - Ps * xs), fs = Fs * (Ps * ps - Os * hs), Hs = Math.sqrt(Ds * Ds + qs * qs + fs * fs), Hs = 0 === Hs ? 1 : Hs, Ds /= Hs, qs /= Hs, fs /= Hs, ls && ks && (ks.facetNormals[Es].x = Ds, ks.facetNormals[Es].y = qs, ks.facetNormals[Es].z = fs), Vs && ks && (ks.facetPositions[Es].x = (ss[Ts] + ss[Xs] + ss[us]) / 3, ks.facetPositions[Es].y = (ss[Ms] + ss[As] + ss[ns]) / 3, ks.facetPositions[Es].z = (ss[ws] + ss[Ss] + ss[vs]) / 3), Gs && ks) {
              const Cs = Math.floor((ks.facetPositions[Es].x - ks.bInfo.minimum.x * Bs) * cs),
                ts = Math.floor((ks.facetPositions[Es].y - ks.bInfo.minimum.y * Bs) * Ks),
                os = Math.floor((ks.facetPositions[Es].z - ks.bInfo.minimum.z * Bs) * Rs),
                Ps = Math.floor((ss[Ts] - ks.bInfo.minimum.x * Bs) * cs),
                Os = Math.floor((ss[Ms] - ks.bInfo.minimum.y * Bs) * Ks),
                zs = Math.floor((ss[ws] - ks.bInfo.minimum.z * Bs) * Rs),
                hs = Math.floor((ss[Xs] - ks.bInfo.minimum.x * Bs) * cs),
                ps = Math.floor((ss[As] - ks.bInfo.minimum.y * Bs) * Ks),
                xs = Math.floor((ss[Ss] - ks.bInfo.minimum.z * Bs) * Rs),
                Ds = Math.floor((ss[us] - ks.bInfo.minimum.x * Bs) * cs),
                qs = Math.floor((ss[ns] - ks.bInfo.minimum.y * Bs) * Ks),
                fs = Math.floor((ss[vs] - ks.bInfo.minimum.z * Bs) * Rs),
                Hs = Ps + ks.subDiv.max * Os + Ls * zs,
                ls = hs + ks.subDiv.max * ps + Ls * xs,
                Vs = Ds + ks.subDiv.max * qs + Ls * fs,
                Gs = Cs + ks.subDiv.max * ts + Ls * os;
              ks.facetPartitioning[Gs] = ks.facetPartitioning[Gs] ? ks.facetPartitioning[Gs] : [], ks.facetPartitioning[Hs] = ks.facetPartitioning[Hs] ? ks.facetPartitioning[Hs] : [], ks.facetPartitioning[ls] = ks.facetPartitioning[ls] ? ks.facetPartitioning[ls] : [], ks.facetPartitioning[Vs] = ks.facetPartitioning[Vs] ? ks.facetPartitioning[Vs] : [], ks.facetPartitioning[Hs].push(Es), ls != Hs && ks.facetPartitioning[ls].push(Es), Vs != ls && Vs != Hs && ks.facetPartitioning[Vs].push(Es), Gs != Hs && Gs != ls && Gs != Vs && ks.facetPartitioning[Gs].push(Es)
            }
            if (as && ks && ks.facetPositions) {
              const ss = ks.depthSortedFacets[Es];
              ss.ind = 3 * Es, ss.sqDistance = os.r.DistanceSquared(ks.facetPositions[Es], bs)
            }
            ts[Ts] += Ds, ts[Ms] += qs, ts[ws] += fs, ts[Xs] += Ds, ts[As] += qs, ts[Ss] += fs, ts[us] += Ds, ts[ns] += qs, ts[vs] += fs
          }
          for (Es = 0; Es < ts.length / 3; Es++) Ds = ts[3 * Es], qs = ts[3 * Es + 1], fs = ts[3 * Es + 2], Hs = Math.sqrt(Ds * Ds + qs * qs + fs * fs), Hs = 0 === Hs ? 1 : Hs, Ds /= Hs, qs /= Hs, fs /= Hs, ts[3 * Es] = Ds, ts[3 * Es + 1] = qs, ts[3 * Es + 2] = fs
        }
        static _ComputeSides(Cs, ts, ks, Es, Ps, Os, zs) {
          const hs = ks.length,
            ps = Es.length;
          let xs, Ds;
          switch (Cs = Cs || ss.DEFAULTSIDE) {
            case ss.FRONTSIDE:
              break;
            case ss.BACKSIDE:
              for (xs = 0; xs < hs; xs += 3) {
                const ss = ks[xs];
                ks[xs] = ks[xs + 2], ks[xs + 2] = ss
              }
              for (Ds = 0; Ds < ps; Ds++) Es[Ds] = -Es[Ds];
              break;
            case ss.DOUBLESIDE: {
              const ss = ts.length,
                Cs = ss / 3;
              for (let ks = 0; ks < ss; ks++) ts[ss + ks] = ts[ks];
              for (xs = 0; xs < hs; xs += 3) ks[xs + hs] = ks[xs + 2] + Cs, ks[xs + 1 + hs] = ks[xs + 1] + Cs, ks[xs + 2 + hs] = ks[xs] + Cs;
              for (Ds = 0; Ds < ps; Ds++) Es[ps + Ds] = -Es[Ds];
              const qs = Ps.length;
              let fs;
              for (fs = 0; fs < qs; fs++) Ps[fs + qs] = Ps[fs];
              for (Os = Os || new os.u(0, 0, 1, 1), zs = zs || new os.u(0, 0, 1, 1), fs = 0, xs = 0; xs < qs / 2; xs++) Ps[fs] = Os.x + (Os.z - Os.x) * Ps[fs], Ps[fs + 1] = Os.y + (Os.w - Os.y) * Ps[fs + 1], Ps[fs + qs] = zs.x + (zs.z - zs.x) * Ps[fs + qs], Ps[fs + qs + 1] = zs.y + (zs.w - zs.y) * Ps[fs + qs + 1], fs += 2;
              break
            }
          }
        }
        static Parse(Cs) {
          const ts = new ss,
            ks = Cs.positions;
          ks && ts.set(ks, Es.m.PositionKind);
          const os = Cs.normals;
          os && ts.set(os, Es.m.NormalKind);
          const Ps = Cs.tangents;
          Ps && ts.set(Ps, Es.m.TangentKind);
          const zs = Cs.uvs;
          zs && ts.set(zs, Es.m.UVKind);
          const hs = Cs.uvs2;
          hs && ts.set(hs, Es.m.UV2Kind);
          const ps = Cs.uvs3;
          ps && ts.set(ps, Es.m.UV3Kind);
          const xs = Cs.uvs4;
          xs && ts.set(xs, Es.m.UV4Kind);
          const Ds = Cs.uvs5;
          Ds && ts.set(Ds, Es.m.UV5Kind);
          const fs = Cs.uvs6;
          fs && ts.set(fs, Es.m.UV6Kind);
          const Hs = Cs.colors;
          Hs && (ts.set(Os.f.CheckColors4(Hs, ks.length / 3), Es.m.ColorKind), void 0 !== Cs.hasVertexAlpha && (ts.hasVertexAlpha = Cs.hasVertexAlpha));
          const Ts = Cs.matricesIndices;
          Ts && ts.set(Ts, Es.m.MatricesIndicesKind);
          const Ms = Cs.matricesWeights;
          Ms && ts.set(Ms, Es.m.MatricesWeightsKind);
          const ws = Cs.indices;
          ws && (ts.indices = ws);
          const Xs = Cs.materialInfos;
          if (Xs) {
            ts.materialInfos = [];
            for (const ss of Xs) {
              const Cs = new qs;
              Cs.indexCount = ss.indexCount, Cs.indexStart = ss.indexStart, Cs.verticesCount = ss.verticesCount, Cs.verticesStart = ss.verticesStart, Cs.materialIndex = ss.materialIndex, ts.materialInfos.push(Cs)
            }
          }
          return ts
        }
        static ImportVertexData(Cs, ts) {
          const ks = ss.Parse(Cs);
          ts.setAllVerticesData(ks, Cs.updatable)
        }
      }, (() => {
        const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Cs = [hs.d.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], ts = [hs.d.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], fs = [hs.d.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Hs = [hs.d.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, ks.h)(ss, null, Cs, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector3Coordinates" in ss,
            get: ss => ss._TransformVector3Coordinates
          },
          metadata: os
        }, null, Ts), (0, ks.h)(ss, null, ts, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector3Normals" in ss,
            get: ss => ss._TransformVector3Normals
          },
          metadata: os
        }, null, Ts), (0, ks.h)(ss, null, fs, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector4Normals" in ss,
            get: ss => ss._TransformVector4Normals
          },
          metadata: os
        }, null, Ts), (0, ks.h)(ss, null, Hs, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: ss => "_FlipFaces" in ss,
            get: ss => ss._FlipFaces
          },
          metadata: os
        }, null, Ts), os && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: os
        })
      })(), ss.FRONTSIDE = ((0, ks.k)(ss, Ts), 0), ss.BACKSIDE = 1, ss.DOUBLESIDE = 2, ss.DEFAULTSIDE = 0, ss._UniqueIdGenerator = 0, ss
    })()
  },
  44041: (ss, Cs, ts) => {
    var ks = ts(40170),
      os = ts(41872),
      Es = ts(43860),
      Ps = ts(43954),
      Os = ts(43716);
    const zs = "bakedVertexAnimationSettingsInstanced";

    function hs(ss) {
      const Cs = ss.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return Cs instanceof Float32Array || Cs instanceof Uint16Array
    }

    function ps(ss, Cs, ts, ks) {
      ts.tks(Number.POSITIVE_INFINITY), ks.tks(Number.NEGATIVE_INFINITY);
      for (let os = 0; os < 3 * Cs; os += 3) {
        const Cs = ss[os],
          Es = ss[os + 1],
          Ps = ss[os + 2];
        Cs < ts.x && (ts.x = Cs), Es < ts.y && (ts.y = Es), Ps < ts.z && (ts.z = Ps), Cs > ks.x && (ks.x = Cs), Es > ks.y && (ks.y = Es), Ps > ks.z && (ks.z = Ps)
      }
    }

    function xs(ss, Cs, ts) {
      ts && (ss.x -= ss.x * ts.x + ts.y, ss.y -= ss.y * ts.x + ts.y, ss.z -= ss.z * ts.x + ts.y, Cs.x += Cs.x * ts.x + ts.y, Cs.y += Cs.y * ts.x + ts.y, Cs.z += Cs.z * ts.x + ts.y)
    }

    function Ds(ss, Cs, ts, os, Es) {
      const Ps = ks.j.pH[7],
        Os = ks.j.pH[8];
      for (let zs = 0; zs < 2; ++zs)
        for (let hs = 0; hs < 2; ++hs)
          for (let ps = 0; ps < 2; ++ps) Ps.set(zs ? Cs.x : ss.x, hs ? Cs.y : ss.y, ps ? Cs.z : ss.z), ks.r.TransformCoordinatesToRef(Ps, ts, Os), os.minimizeInPlace(Os), Es.maximizeInPlace(Os)
    }

    function qs(ss, Cs, ts, os, Es) {
      const Ps = ks.j.pH[7];
      for (let Os = 0; Os < 3 * Cs; Os += 3) ks.r.TransformCoordinatesFromFloatsToRef(ss[Os], ss[Os + 1], ss[Os + 2], ts, Ps), os.minimizeInPlace(Ps), Es.maximizeInPlace(Ps)
    }
    let fs = !1;
    fs || (fs = !0, Ps.b.prototype.thinInstanceAdd = function(ss) {
      let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.JY().zH().getCaps().instancedArrays) return os.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(ss) ? ss.length : 1);
      const ts = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(ss))
        for (let ks = 0; ks < ss.length; ++ks) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss[ks], ks === ss.length - 1 && Cs);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss, Cs);
      return ts
    }, Ps.b.prototype.thinInstanceAddSelf = function() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(ks.b.IdentityReadOnly, ss)
    }, Ps.b.prototype.thinInstanceRegisterAttribute = function(ss, Cs) {
      ss === Os.m.ColorKind && (ss = Os.m.ColorInstanceKind), this.removeVerticesData(ss), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ss] = Cs, this._userThinInstanceBuffersStorage.sizes[ss] = Cs * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[ss] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[ss]), this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Os.m(this.zH(), this._userThinInstanceBuffersStorage.data[ss], ss, !0, !1, Cs, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss])
    }, Ps.b.prototype.thinInstanceSetMatrixAt = function(ss, Cs) {
      let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || ss >= this._thinInstanceDataStorage.instancesCount) return !1;
      const ks = this._thinInstanceDataStorage.matrixData;
      return Cs.copyToArray(ks, 16 * ss), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[ss] = Cs), ts && (this.Xks("matrix"), this.DH || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, Ps.b.prototype.thinInstanceSetAttributeAt = function(ss, Cs, ts) {
      let ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return ss === Os.m.ColorKind && (ss = Os.m.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[ss] || Cs >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(ss, 0), this._userThinInstanceBuffersStorage.data[ss].set(ts, Cs * this._userThinInstanceBuffersStorage.strides[ss]), ks && this.Xks(ss), !0)
    }, Object.defineProperty(Ps.b.prototype, "zks", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(ss) {
        const Cs = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        ss <= (Cs ? Cs.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = ss)
      },
      enumerable: !0,
      configurable: !0
    }), Ps.b.prototype._thinInstanceCreateMatrixBuffer = function(ss, Cs) {
      let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const ks = new Os.e(this.zH(), Cs, !ts, 16, !1, !0);
      for (let os = 0; os < 4; os++) this.setVerticesBuffer(ks.createVertexBuffer(ss + os, 4 * os, 4));
      return ks
    }, Ps.b.prototype.vks = function(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (ts = ts || 16, "matrix" === ss) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Cs ? Cs.length : 32 * ts, this._thinInstanceDataStorage.matrixData = Cs, this._thinInstanceDataStorage.worldMatrices = null, null !== Cs ? (this._thinInstanceDataStorage.instancesCount = Cs.length / ts, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Cs, ks), this.DH || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.DH || this.refreshBoundingInfo());
      else if ("previousMatrix" === ss) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = Cs, null !== Cs && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Cs, ks));
      else if ("splatIndex" === ss && Cs) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = Cs.length / ts, this._userThinInstanceBuffersStorage.data[ss] = Cs, this._userThinInstanceBuffersStorage.strides[ss] = ts, this._userThinInstanceBuffersStorage.sizes[ss] = Cs.length;
        const ks = new Os.e(this.zH(), Cs, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = ks;
        for (let Cs = 0; Cs < 4; Cs++) this.setVerticesBuffer(ks.createVertexBuffer(ss + Cs, 4 * Cs, 4))
      } else ss === Os.m.ColorKind && (ss = Os.m.ColorInstanceKind), null === Cs ? this._userThinInstanceBuffersStorage?.data[ss] && (this.removeVerticesData(ss), delete this._userThinInstanceBuffersStorage.data[ss], delete this._userThinInstanceBuffersStorage.strides[ss], delete this._userThinInstanceBuffersStorage.sizes[ss], delete this._userThinInstanceBuffersStorage.vertexBuffers[ss]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[ss] = Cs, this._userThinInstanceBuffersStorage.strides[ss] = ts, this._userThinInstanceBuffersStorage.sizes[ss] = Cs.length, this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Os.m(this.zH(), Cs, ss, !ks, !1, ts, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
    }, Ps.b.prototype.Xks = function(ss) {
      "matrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === ss ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[ss], 0, this._thinInstanceDataStorage.instancesCount) : (ss === Os.m.ColorKind && (ss = Os.m.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[ss].isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._userThinInstanceBuffersStorage.vertexBuffers[ss].updateDirectly(this._userThinInstanceBuffersStorage.data[ss], 0)))
    }, Ps.b.prototype.thinInstancePartialBufferUpdate = function(ss, Cs, ts) {
      if ("matrix" === ss) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof Cs ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * ts * Float32Array.BYTES_PER_ELEMENT, 16 * Cs), 16 * ts) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(Cs, ts));
      else if (ss === Os.m.ColorKind && (ss = Os.m.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss]) {
        const ks = this._userThinInstanceBuffersStorage.vertexBuffers[ss];
        if ("number" === typeof Cs) {
          const ks = new Float32Array(this._userThinInstanceBuffersStorage.data[ss].buffer, this._userThinInstanceBuffersStorage.data[ss].byteOffset + ts * this._userThinInstanceBuffersStorage.strides[ss] * Float32Array.BYTES_PER_ELEMENT, Cs * this._userThinInstanceBuffersStorage.strides[ss]);
          this._userThinInstanceBuffersStorage.vertexBuffers[ss].updateDirectly(ks, ts * this._userThinInstanceBuffersStorage.strides[ss])
        } else ks.updateDirectly(Cs, ts)
      }
    }, Ps.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const ss = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let Cs = 0; Cs < this._thinInstanceDataStorage.instancesCount; ++Cs) this._thinInstanceDataStorage.worldMatrices[Cs] = ks.b.FromArray(ss, 16 * Cs)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, Ps.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const Ps = this._thinInstanceDataStorage.boundingVectors;
      if (ss || !this.rawBoundingInfo) {
        if (Ps.length = 0, os && function(ss, Cs, ts) {
            const os = ss._userThinInstanceBuffersStorage,
              Ps = os?.data[zs],
              fs = os?.strides[zs];
            if (!Ps || !fs || fs < 4 || !hs(ss)) return !1;
            const Hs = ss._thinInstanceDataStorage.matrixData;
            if (!Hs) return !1;
            const Ts = {},
              Ms = ks.j.Vector4[0],
              ws = ks.j.pH[1],
              Xs = ks.j.pH[2],
              As = ks.j.pH[3],
              Ss = ks.j.pH[4],
              us = ks.j.pH[5],
              ns = ks.j.pH[6],
              vs = ks.j.Matrix[2],
              ls = ss.geometry ? ss.geometry.boundingBias : null,
              Vs = ss.getTotalVertices();
            ws.tks(Number.POSITIVE_INFINITY), Xs.tks(Number.NEGATIVE_INFINITY), As.tks(Number.POSITIVE_INFINITY), Ss.tks(Number.NEGATIVE_INFINITY);
            for (let Es = 0; Es < ss._thinInstanceDataStorage.instancesCount; ++Es) {
              const Cs = Es * fs;
              Ms.set(Ps[Cs], Ps[Cs + 1], Ps[Cs + 2], Ps[Cs + 3]);
              const os = ss._getData({
                applyMorph: ts,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: Ms,
                updatePositionsArray: !1,
                cache: Ts
              }, null, Os.m.PositionKind);
              if (!os) return !1;
              ps(os, Vs, us, ns), xs(us, ns, ls), ws.minimizeInPlace(us), Xs.maximizeInPlace(ns), ks.b.FromArrayToRef(Hs, 16 * Es, vs), ls ? Ds(us, ns, vs, As, Ss) : qs(os, Vs, vs, As, Ss)
            }
            return !(!isFinite(ws.x) || !isFinite(As.x)) && (ss.P_().reConstruct(As, Ss), ss.rawBoundingInfo = new Es.b(ws, Xs), function(ss, Cs) {
              ss.length = 0;
              for (let ts = 0; ts < Cs.boundingBox.vectors.length; ++ts) ss.push(Cs.boundingBox.vectors[ts].clone())
            }(Cs, ss.rawBoundingInfo), ss._updateBoundingInfo(), !0)
          }(this, Ps, ts)) return;
        os && this.bakedVertexAnimationManager?.isEnabled && hs(this) ? this.refreshBoundingInfo({
          applySkeleton: Cs,
          applyMorph: ts,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(Cs, ts);
        const ss = this.P_();
        this.rawBoundingInfo = new Es.b(ss.minimum, ss.maximum)
      }
      const fs = this.P_(),
        Hs = this._thinInstanceDataStorage.matrixData;
      if (0 === Ps.length)
        for (let ks = 0; ks < fs.boundingBox.vectors.length; ++ks) Ps.push(fs.boundingBox.vectors[ks].clone());
      ks.j.pH[0].tks(Number.POSITIVE_INFINITY), ks.j.pH[1].tks(Number.NEGATIVE_INFINITY);
      for (let Es = 0; Es < this._thinInstanceDataStorage.instancesCount; ++Es) {
        ks.b.FromArrayToRef(Hs, 16 * Es, ks.j.Matrix[0]);
        for (let ss = 0; ss < Ps.length; ++ss) ks.r.TransformCoordinatesToRef(Ps[ss], ks.j.Matrix[0], ks.j.pH[2]), ks.j.pH[0].minimizeInPlace(ks.j.pH[2]), ks.j.pH[1].maximizeInPlace(ks.j.pH[2])
      }
      fs.reConstruct(ks.j.pH[0], ks.j.pH[1]), this._updateBoundingInfo()
    }, Ps.b.prototype._thinInstanceRecreateBuffer = function(ss) {
      let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === ss ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Cs)) : "previousMatrix" === ss ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, Cs)) : (ss === Os.m.ColorKind && (ss = Os.m.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[ss]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Os.m(this.zH(), this._userThinInstanceBuffersStorage.data[ss], ss, !Cs, !1, this._userThinInstanceBuffersStorage.strides[ss], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
    }, Ps.b.prototype._thinInstanceUpdateBufferSize = function(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      ss === Os.m.ColorKind && (ss = Os.m.ColorInstanceKind);
      const ts = "matrix" === ss;
      if (!ts && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[ss])) return;
      const ks = ts ? 16 : this._userThinInstanceBuffersStorage.strides[ss],
        os = ts ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[ss];
      let Es = ts ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[ss];
      const Ps = (this._thinInstanceDataStorage.instancesCount + Cs) * ks;
      let zs = os;
      for (; zs < Ps;) zs *= 2;
      if (!Es || os != zs) {
        if (Es) {
          const ss = new Float32Array(zs);
          ss.set(Es, 0), Es = ss
        } else Es = new Float32Array(zs);
        ts ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Es, !1), this._thinInstanceDataStorage.matrixData = Es, this._thinInstanceDataStorage.matrixBufferSize = zs, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Es, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[ss]?.dispose(), this._userThinInstanceBuffersStorage.data[ss] = Es, this._userThinInstanceBuffersStorage.sizes[ss] = zs, this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Os.m(this.zH(), Es, ss, !0, !1, ks, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
      }
    }, Ps.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, Ps.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  43997: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ws,
      f: () => Hs
    });
    var ks, os, Es, Ps, Os = ts(43585),
      zs = ts(43588),
      hs = ts(43608),
      ps = ts(40199),
      xs = ts(40170),
      Ds = ts(43787),
      qs = ts(40220),
      fs = ts(43468);
    let Hs = (() => {
      var ss;
      let Cs, ts, ks, os, Es, Ps, qs, fs, Hs, Ts = Ds.e,
        Ms = [],
        ws = [],
        Xs = [],
        As = [],
        Ss = [],
        us = [],
        ns = [],
        vs = [],
        ls = [],
        Vs = [],
        Gs = [],
        as = [],
        Fs = [],
        Bs = [],
        bs = [],
        cs = [],
        Ks = [],
        Rs = [];
      return ss = class extends Ts {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(Cs) {
          this._billboardMode !== Cs && (this._billboardMode = Cs, this._cache.useBillboardPosition = 0 !== (this._billboardMode & ss.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(ss) {
          this._infiniteDistance !== ss && (this._infiniteDistance = ss)
        }
        constructor(Cs) {
          let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(Cs, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new xs.r(0, 0, 1), this._up = new xs.r(0, 1, 0), this._right = new xs.r(1, 0, 0), this._position = (0, Os.k)(this, Ms, xs.r.Zero()), this._rotation = ((0, Os.k)(this, ws), (0, Os.k)(this, Xs, xs.r.Zero())), this._rotationQuaternion = ((0, Os.k)(this, As), (0, Os.k)(this, Ss, null)), this._scaling = ((0, Os.k)(this, us), (0, Os.k)(this, ns, xs.r.One())), this._transformToBoneReferal = ((0, Os.k)(this, vs), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, Os.k)(this, ls, ss.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, Os.k)(this, Vs), (0, Os.k)(this, Gs, 1)), this._infiniteDistance = ((0, Os.k)(this, as), (0, Os.k)(this, Fs, !1)), this.ignoreNonUniformScaling = ((0, Os.k)(this, Bs), (0, Os.k)(this, bs, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, Os.k)(this, cs), (0, Os.k)(this, Ks, !1)), this._poseMatrix = ((0, Os.k)(this, Rs), null), this._localMatrix = xs.b.Zero(), this._usePivotMatrix = !1, this._absolutePosition = xs.r.Zero(), this._absoluteScaling = xs.r.Zero(), this._absoluteRotationQuaternion = xs.d.Identity(), this._pivotMatrix = xs.b.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new ps.e, this._nonUniformScaling = !1, ts && this.JY().addTransformNode(this)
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
        get jx() {
          return this._scaling
        }
        set jx(ss) {
          this._scaling = ss, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(ss) {
          this._rotationQuaternion = ss, ss && this._rotation.tks(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return xs.r.TransformNormalFromFloatsToRef(0, 0, this.JY().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return xs.r.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return xs.r.TransformNormalFromFloatsToRef(this.JY().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(ss) {
          return this._poseMatrix ? (this._poseMatrix.UW(ss), this) : (this._poseMatrix = ss.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = xs.b.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const Cs = this._cache;
          return this._billboardMode === Cs.billboardMode && this._billboardMode === ss.BILLBOARDMODE_NONE && (!Cs.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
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
          let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.UW(ss), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = Cs, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = xs.b.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            Cs = arguments.length > 1 ? arguments[1] : void 0,
            ts = arguments.length > 2 ? arguments[2] : void 0;
          const ks = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0);
          ks && ts && ts(this, ks);
          for (const os of this.getChildTransformNodes(!0)) os.instantiateHierarchy(ks, Cs, ts);
          return ks
        }
        hN() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.tks(0), this._rotationQuaternion = this._rotationQuaternion || xs.d.Identity(), ss.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = ss, this._absolutePosition.Bks(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get zxs() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(ss) {
          if (!ss) return this;
          let Cs, ts, ks;
          if (void 0 === ss.x) {
            if (arguments.length < 3) return this;
            Cs = arguments[0], ts = arguments[1], ks = arguments[2]
          } else Cs = ss.x, ts = ss.y, ks = ss.z;
          if (this.parent) {
            const ss = xs.j.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(ss), xs.r.TransformCoordinatesFromFloatsToRef(Cs, ts, ks, ss, this.position)
          } else this.position.x = Cs, this.position.y = ts, this.position.z = ks;
          return this._absolutePosition.UW(ss), this
        }
        setPositionWithLocalVector(ss) {
          return this.computeWorldMatrix(), this.position = xs.r.TransformNormal(ss, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const ss = xs.j.Matrix[0];
          return this._localMatrix.invertToRef(ss), xs.r.TransformNormal(this.position, ss)
        }
        locallyTranslate(ss) {
          return this.computeWorldMatrix(!0), this.position = xs.r.TransformCoordinates(ss, this._localMatrix), this
        }
        lookAt(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const Ps = ss._LookAtVectorCache,
            Os = 0 === Es ? this.position : this.getAbsolutePosition();
          if (Cs.subtractToRef(Os, Ps), this.setDirection(Ps, ts, ks, os), 1 === Es && this.parent)
            if (this.rotationQuaternion) {
              const ss = xs.j.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(ss);
              const Cs = xs.j.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Cs), Cs.invert(), ss.multiplyToRef(Cs, ss), this.rotationQuaternion.fromRotationMatrix(ss)
            } else {
              const ss = xs.j.Quaternion[0];
              xs.d.FromEulerVectorToRef(this.rotation, ss);
              const Cs = xs.j.Matrix[0];
              ss.toRotationMatrix(Cs);
              const ts = xs.j.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(ts), ts.invert(), Cs.multiplyToRef(ts, Cs), ss.fromRotationMatrix(Cs), ss.toEulerAnglesToRef(this.rotation)
            } return this
        }
        ACs(ss) {
          const Cs = xs.r.Zero();
          return this.getDirectionToRef(ss, Cs), Cs
        }
        getDirectionToRef(ss, Cs) {
          return xs.r.TransformNormalToRef(ss, this.getWorldMatrix(), Cs), this
        }
        setDirection(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const os = -Math.atan2(ss.z, ss.x) + Math.PI / 2,
            Es = Math.sqrt(ss.x * ss.x + ss.z * ss.z),
            Ps = -Math.atan2(ss.y, Es);
          return this.rotationQuaternion ? xs.d.RotationYawPitchRollToRef(os + Cs, Ps + ts, ks, this.rotationQuaternion) : (this.rotation.x = Ps + ts, this.rotation.y = os + Cs, this.rotation.z = ks), this
        }
        setPivotPoint(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.JY().getRenderId() && this.computeWorldMatrix(!0);
          const ts = this.getWorldMatrix();
          if (1 == Cs) {
            const Cs = xs.j.Matrix[0];
            ts.invertToRef(Cs), ss = xs.r.TransformCoordinates(ss, Cs)
          }
          return this.setPivotMatrix(xs.b.Translation(-ss.x, -ss.y, -ss.z), !0)
        }
        getPivotPoint() {
          const ss = xs.r.Zero();
          return this.getPivotPointToRef(ss), ss
        }
        getPivotPointToRef(ss) {
          return ss.x = -this._pivotMatrix.m[12], ss.y = -this._pivotMatrix.m[13], ss.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const ss = xs.r.Zero();
          return this.getAbsolutePivotPointToRef(ss), ss
        }
        getAbsolutePivotPointToRef(ss) {
          return this.getPivotPointToRef(ss), xs.r.TransformCoordinatesToRef(ss, this.getWorldMatrix(), ss), this
        }
        FEs(ss) {
          if (this._isDirty) return this;
          if (this._children)
            for (const Cs of this._children) Cs.FEs(ss);
          return super.FEs(ss)
        }
        setParent(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ks = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!Cs && !this.parent) return this;
          const os = xs.j.Quaternion[0],
            Es = xs.j.pH[0],
            Ps = xs.j.pH[1],
            Os = xs.j.Matrix[1];
          xs.b.IdentityToRef(Os);
          const zs = xs.j.Matrix[0];
          this.computeWorldMatrix(!0);
          let hs = this.rotationQuaternion;
          return hs || (hs = ss._TmpRotation, xs.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, hs)), xs.b.ComposeToRef(this.jx, hs, this.position, zs), this.parent && zs.multiplyToRef(this.parent.computeWorldMatrix(!0), zs), Cs && (Cs.computeWorldMatrix(!0).invertToRef(Os), zs.multiplyToRef(Os, zs)), zs.decompose(Ps, os, Es, ts ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.UW(os) : os.toEulerAnglesToRef(this.rotation), this.jx.UW(Ps), this.position.UW(Es), this.parent = Cs, ks && this.setPivotMatrix(xs.b.Identity()), this
        }
        addChild(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ss.setParent(this, Cs), this
        }
        removeChild(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ss.parent !== this || ss.setParent(null, Cs), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(ss) {
          return this._nonUniformScaling !== ss && (this._nonUniformScaling = ss, !0)
        }
        attachToBone(ss, Cs) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = Cs, this.parent = ss, ss.getSkeleton().prepare(!0), ss.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = ss ? this._currentParentWhenAttachingToBone : null, this) : (ss && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(Cs, ts, ks) {
          let os;
          if (Cs.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.tks(0)), ks && 0 !== ks) {
            if (this.parent) {
              const ss = this.parent.getWorldMatrix(),
                ks = xs.j.Matrix[0];
              ss.invertToRef(ks), Cs = xs.r.TransformNormal(Cs, ks), ss.determinant() < 0 && (ts *= -1)
            }
            os = xs.d.RotationAxisToRef(Cs, ts, ss._RotationAxisCache), os.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else os = xs.d.RotationAxisToRef(Cs, ts, ss._RotationAxisCache), this.rotationQuaternion.multiplyToRef(os, this.rotationQuaternion);
          return this
        }
        rotateAround(ss, Cs, ts) {
          Cs.normalize(), this.rotationQuaternion || (this.rotationQuaternion = xs.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.tks(0));
          const ks = xs.j.pH[0],
            os = xs.j.pH[1],
            Es = xs.j.pH[2],
            Ps = xs.j.Quaternion[0],
            Os = xs.j.Matrix[0],
            zs = xs.j.Matrix[1],
            hs = xs.j.Matrix[2],
            ps = xs.j.Matrix[3];
          return ss.subtractToRef(this.position, ks), xs.b.TranslationToRef(ks.x, ks.y, ks.z, Os), xs.b.TranslationToRef(-ks.x, -ks.y, -ks.z, zs), xs.b.RotationAxisToRef(Cs, ts, hs), zs.multiplyToRef(hs, ps), ps.multiplyToRef(Os, ps), ps.decompose(os, Ps, Es), this.position.addInPlace(Es), Ps.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(ss, Cs, ts) {
          const ks = ss.scale(Cs);
          if (ts && 0 !== ts) this.setAbsolutePosition(this.getAbsolutePosition().add(ks));
          else {
            const ss = this.getPositionExpressedInLocalSpace().add(ks);
            this.setPositionWithLocalVector(ss)
          }
          return this
        }
        addRotation(ss, Cs, ts) {
          let ks;
          this.rotationQuaternion ? ks = this.rotationQuaternion : (ks = xs.j.Quaternion[1], xs.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, ks));
          const os = xs.j.Quaternion[0];
          return xs.d.RotationYawPitchRollToRef(Cs, ss, ts, os), ks.multiplyInPlace(os), this.rotationQuaternion || ks.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== ss.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let Cs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const ks = this.JY().getRenderId();
          if (!this._isDirty && !Cs && (this._currentRenderId === ks || this.isSynchronized())) return this._currentRenderId = ks, this._worldMatrix;
          ts = ts || this.JY().activeCamera, this._updateCache();
          const os = this._cache;
          os.pivotMatrixUpdated = !1, os.billboardMode = this.billboardMode, os.infiniteDistance = this.infiniteDistance, os.parent = this._parentNode, this._currentRenderId = ks, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const Es = this._getEffectiveParent(),
            Ps = ss._TmpScaling;
          let Os, zs = this._position;
          if (this._infiniteDistance && !this.parent && ts) {
            const Cs = ts.getWorldMatrix().m;
            zs = ss._TmpTranslation, zs.Bks(this._position.x + Cs[12], this._position.y + Cs[13], this._position.z + Cs[14])
          }
          if (Ps.Bks(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, Os = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(xs.d.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.Bks(0, 0, 0))
            }
          } else Os = ss._TmpRotation, xs.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Os);
          if (this._usePivotMatrix) {
            const ss = xs.j.Matrix[1];
            xs.b.ScalingToRef(Ps.x, Ps.y, Ps.z, ss);
            const Cs = xs.j.Matrix[0];
            Os.toRotationMatrix(Cs), this._pivotMatrix.multiplyToRef(ss, xs.j.Matrix[4]), xs.j.Matrix[4].multiplyToRef(Cs, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(zs.x, zs.y, zs.z)
          } else xs.b.ComposeToRef(Ps, Os, zs, this._localMatrix);
          if (Es && Es.getWorldMatrix) {
            if (Cs && Es.computeWorldMatrix(Cs), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const ss = this.parent;
                ss.getSkeleton().prepare(), ss.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), xs.j.Matrix[7])
              } else xs.j.Matrix[7].UW(Es.getWorldMatrix());
              const Cs = xs.j.pH[5],
                ts = xs.j.pH[6],
                ks = xs.j.Quaternion[0];
              xs.j.Matrix[7].decompose(ts, ks, Cs), xs.b.ScalingToRef(ts.x, ts.y, ts.z, xs.j.Matrix[7]), xs.j.Matrix[7].setTranslation(Cs), ss.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(ks, Cs), this._localMatrix.setTranslation(Cs)), this._localMatrix.multiplyToRef(xs.j.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const ss = this.parent;
              ss.getSkeleton().prepare(), this._localMatrix.multiplyToRef(ss.getFinalMatrix(), xs.j.Matrix[6]), xs.j.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(Es.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.UW(this._localMatrix);
          if (ts && this.billboardMode)
            if (os.useBillboardPosition) {
              const Cs = xs.j.pH[0];
              this._worldMatrix.getTranslationToRef(Cs);
              const ks = ts.globalPosition;
              this._worldMatrix.invertToRef(xs.j.Matrix[1]);
              const os = xs.j.pH[1];
              xs.r.TransformCoordinatesToRef(ks, xs.j.Matrix[1], os), os.normalize();
              const Es = -Math.atan2(os.z, os.x) + Math.PI / 2,
                Ps = Math.sqrt(os.x * os.x + os.z * os.z),
                Os = -Math.atan2(os.y, Ps);
              if (xs.d.RotationYawPitchRollToRef(Es, Os, 0, xs.j.Quaternion[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
                const Cs = xs.j.pH[1];
                xs.j.Quaternion[0].toEulerAnglesToRef(Cs), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (Cs.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (Cs.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMODE_Z && (Cs.z = 0), xs.b.RotationYawPitchRollToRef(Cs.y, Cs.x, Cs.z, xs.j.Matrix[0])
              } else xs.b.FromQuaternionToRef(xs.j.Quaternion[0], xs.j.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(xs.j.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(xs.j.pH[0])
            } else {
              const Cs = xs.j.pH[0];
              this._worldMatrix.getTranslationToRef(Cs), xs.j.Matrix[1].UW(ts.getViewMatrix());
              const ks = this.JY().useRightHandedSystem;
              if (ks && xs.j.Matrix[1].multiplyToRef(ss._TmpRHRestore, xs.j.Matrix[1]), xs.j.Matrix[1].setTranslationFromFloats(0, 0, 0), xs.j.Matrix[1].invertToRef(xs.j.Matrix[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
                xs.j.Matrix[0].decompose(void 0, xs.j.Quaternion[0], void 0);
                const Cs = xs.j.pH[1];
                xs.j.Quaternion[0].toEulerAnglesToRef(Cs), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (Cs.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (Cs.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMODE_Z && (Cs.z = 0), ks && (Cs.y += Math.PI), xs.b.RotationYawPitchRollToRef(Cs.y, Cs.x, Cs.z, xs.j.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(xs.j.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(xs.j.pH[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Es && Es._nonUniformScaling ? this._updateNonUniformScalingState(Es._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.Bks(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = xs.b.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), ss) {
            const ss = this.getChildren();
            for (let Cs = 0; Cs < ss.length; ++Cs) {
              const ts = ss[Cs];
              if (ts) {
                ts.computeWorldMatrix();
                const ss = xs.j.Matrix[0];
                ts._localMatrix.multiplyToRef(this._localMatrix, ss);
                const Cs = xs.j.Quaternion[0];
                ss.decompose(ts.jx, Cs, ts.position), ts.rotationQuaternion ? ts.rotationQuaternion.UW(Cs) : Cs.toEulerAnglesToRef(ts.rotation)
              }
            }
          }
          this.jx.Bks(1, 1, 1), this.position.Bks(0, 0, 0), this.rotation.Bks(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = xs.d.Identity()), this._worldMatrix = xs.b.Identity()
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
          return ss || (ss = this.JY().activeCamera), xs.r.TransformCoordinates(this.getAbsolutePosition(), ss.getViewMatrix())
        }
        getDistanceToCamera() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss || (ss = this.JY().activeCamera), this.getAbsolutePosition().subtract(ss.globalPosition).length()
        }
        clone(Cs, ts, ks) {
          const os = hs.c.Clone((() => new ss(Cs, this.JY())), this);
          if (os.name = Cs, os.id = Cs, ts && (os.parent = ts), !ks) {
            const ss = this.getDescendants(!0);
            for (let ts = 0; ts < ss.length; ts++) {
              const ks = ss[ts];
              ks.clone && ks.clone(Cs + "." + ks.name, os)
            }
          }
          return os
        }
        serialize(ss) {
          const Cs = hs.c.Serialize(this, ss);
          return Cs.type = this.getClassName(), Cs.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Cs), Cs.localMatrix = this.getPivotMatrix().xOs(), Cs.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Cs.hN = !0), hs.c.AppendSerializedAnimations(this, Cs), Cs.LT = this.serializeAnimationRanges(), Cs
        }
        getChildTransformNodes(Cs, ts) {
          const ks = [];
          return this._getDescendants(ks, Cs, (Cs => (!ts || ts(Cs)) && Cs instanceof ss)), ks
        }
        dispose(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.JY().stopAnimation(this), this.JY().removeTransformNode(this), this._parentContainer) {
            const ss = this._parentContainer.transformNodes.indexOf(this);
            ss > -1 && this._parentContainer.transformNodes.splice(ss, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), ss) {
            const ss = this.getChildTransformNodes(!0);
            for (const Cs of ss) Cs.parent = null, Cs.computeWorldMatrix(!0)
          }
          super.dispose(ss, Cs)
        }
        normalizeToUnitCube() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ts = arguments.length > 2 ? arguments[2] : void 0,
            ks = null,
            os = null;
          Cs && (this.rotationQuaternion ? (os = this.rotationQuaternion.clone(), this.rotationQuaternion.Bks(0, 0, 0, 1)) : this.rotation && (ks = this.rotation.clone(), this.rotation.Bks(0, 0, 0)));
          const Es = this.getHierarchyBoundingVectors(ss, ts),
            Ps = Es.max.subtract(Es.min),
            Os = Math.max(Ps.x, Ps.y, Ps.z);
          if (0 === Os) return this;
          const zs = 1 / Os;
          return this.jx.scaleInPlace(zs), Cs && (this.rotationQuaternion && os ? this.rotationQuaternion.UW(os) : this.rotation && ks && this.rotation.UW(ks)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const hs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ts[Symbol.metadata] ?? null) : void 0;
        Cs = [(0, zs.A)("position")], ts = [(0, zs.A)("rotation")], ks = [(0, zs.p)("rotationQuaternion")], os = [(0, zs.A)("jx")], Es = [(0, zs.C)("billboardMode")], Ps = [(0, zs.C)()], qs = [(0, zs.C)("infiniteDistance")], fs = [(0, zs.C)()], Hs = [(0, zs.C)()], (0, Os.h)(null, null, Cs, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ss => "_position" in ss,
            get: ss => ss._position,
            set: (ss, Cs) => {
              ss._position = Cs
            }
          },
          metadata: hs
        }, Ms, ws), (0, Os.h)(null, null, ts, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_rotation" in ss,
            get: ss => ss._rotation,
            set: (ss, Cs) => {
              ss._rotation = Cs
            }
          },
          metadata: hs
        }, Xs, As), (0, Os.h)(null, null, ks, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ss => "_rotationQuaternion" in ss,
            get: ss => ss._rotationQuaternion,
            set: (ss, Cs) => {
              ss._rotationQuaternion = Cs
            }
          },
          metadata: hs
        }, Ss, us), (0, Os.h)(null, null, os, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "_scaling" in ss,
            get: ss => ss._scaling,
            set: (ss, Cs) => {
              ss._scaling = Cs
            }
          },
          metadata: hs
        }, ns, vs), (0, Os.h)(null, null, Es, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_billboardMode" in ss,
            get: ss => ss._billboardMode,
            set: (ss, Cs) => {
              ss._billboardMode = Cs
            }
          },
          metadata: hs
        }, ls, Vs), (0, Os.h)(null, null, Ps, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: ss => "scalingDeterminant" in ss,
            get: ss => ss.scalingDeterminant,
            set: (ss, Cs) => {
              ss.scalingDeterminant = Cs
            }
          },
          metadata: hs
        }, Gs, as), (0, Os.h)(null, null, qs, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "_infiniteDistance" in ss,
            get: ss => ss._infiniteDistance,
            set: (ss, Cs) => {
              ss._infiniteDistance = Cs
            }
          },
          metadata: hs
        }, Fs, Bs), (0, Os.h)(null, null, fs, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "ignoreNonUniformScaling" in ss,
            get: ss => ss.ignoreNonUniformScaling,
            set: (ss, Cs) => {
              ss.ignoreNonUniformScaling = Cs
            }
          },
          metadata: hs
        }, bs, cs), (0, Os.h)(null, null, Hs, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ss => "reIntegrateRotationIntoRotationQuaternion" in ss,
            get: ss => ss.reIntegrateRotationIntoRotationQuaternion,
            set: (ss, Cs) => {
              ss.reIntegrateRotationIntoRotationQuaternion = Cs
            }
          },
          metadata: hs
        }, Ks, Rs), hs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: hs
        })
      })(), ss.BILLBOARDMODE_NONE = 0, ss.BILLBOARDMODE_X = 1, ss.BILLBOARDMODE_Y = 2, ss.BILLBOARDMODE_Z = 4, ss.BILLBOARDMODE_ALL = 7, ss.BILLBOARDMODE_USE_POSITION = 128, ss.BillboardUseParentOrientation = !1, ss._TmpRotation = xs.d.Zero(), ss._TmpScaling = xs.r.Zero(), ss._TmpTranslation = xs.r.Zero(), ss._TmpRHRestore = xs.b.Scaling(1, 1, -1), ss._LookAtVectorCache = new xs.r(0, 0, 0), ss._RotationAxisCache = new xs.d, ss
    })();

    function Ts(ss, Cs, ts) {
      const ks = hs.c.Parse((() => new Hs(ss.name, Cs)), ss, Cs, ts);
      if (ss.localMatrix ? ks.setPreTransformMatrix(xs.b.FromArray(ss.localMatrix)) : ss.pivotMatrix && ks.setPivotMatrix(xs.b.FromArray(ss.pivotMatrix)), ks.wG(ss.isEnabled), ks._waitingParsedUniqueId = ss.uniqueId, void 0 !== ss.parentId && (ks._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (ks._waitingParentInstanceIndex = ss.parentInstanceIndex), ss.hN && (ks._waitingFreezeWorldMatrix = ss.hN), ss.animations) {
        for (let Cs = 0; Cs < ss.animations.length; Cs++) {
          const ts = ss.animations[Cs],
            os = (0, qs.e)("BABYLON.Animation");
          os && ks.animations.push(os.Parse(ts))
        }
        Ds.e.ParseAnimationRanges(ks, ss, Cs)
      }
      return ss.autoAnimate && Cs.beginAnimation(ks, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), ks
    }
    let Ms = !1;

    function ws() {
      Ms || (Ms = !0, Hs.Parse = Ts)
    }(ks = Hs.prototype).i4 ?? (ks.i4 = (0, fs.i)("TransformNode", "i4")), (os = Hs.prototype).applyImpulse ?? (os.applyImpulse = (0, fs.i)("TransformNode", "applyImpulse")), (Es = Hs.prototype).applyAngularImpulse ?? (Es.applyAngularImpulse = (0, fs.i)("TransformNode", "applyAngularImpulse")), (Ps = Hs.prototype).applyTorque ?? (Ps.applyTorque = (0, fs.i)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(Hs.prototype, "physicsBody") || Object.defineProperty(Hs.prototype, "physicsBody", (0, fs.g)("TransformNode", "physicsBody"))
  },
  43960: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      try {
        const ks = ss.next();
        ks.done ? Cs(ks) : ks.value ? ks.value.then((() => {
          ks.value = void 0, Cs(ks)
        }), ts) : Cs(ks)
      } catch (ks) {
        ts(ks)
      }
    }

    function os() {
      let ss, Cs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (ts, os, Es) => {
        const Ps = performance.now();
        void 0 === ss || Ps - ss > Cs ? (ss = Ps, setTimeout((() => {
          ks(ts, os, Es)
        }), 0)) : ks(ts, os, Es)
      }
    }

    function Es(ss, Cs, ts, ks, os) {
      const Es = () => {
        let Ps;
        const Os = ss => {
          ss.done ? ts(ss.value) : void 0 === Ps ? Ps = !0 : Es()
        };
        do {
          Ps = void 0, os && os.aborted ? ks(new Error("Aborted")) : Cs(ss, Os, ks), void 0 === Ps && (Ps = !1)
        } while (Ps)
      };
      Es()
    }

    function Ps(ss, Cs) {
      let ts;
      return Es(ss, ks, (ss => ts = ss), (ss => {
        throw ss
      }), Cs), ts
    }
    async function Os(ss, Cs, ts) {
      return await new Promise(((ks, os) => {
        Es(ss, Cs, ks, os, ts)
      }))
    }

    function zs(ss, Cs) {
      return function() {
        return Ps(ss(...arguments), Cs)
      }
    }
    ts.d(Cs, {
      d: () => os,
      g: () => zs,
      i: () => Os,
      l: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);