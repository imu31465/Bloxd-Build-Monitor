export const id = 325;
export const ids = [325];
export const modules = {
  44732: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Qs,
      h: () => Cs
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(44614),
      Es = Gs(41119),
      Ks = Gs(41092),
      bs = Gs(44736),
      os = Gs(42727),
      Zs = Gs(41135),
      Us = Gs(44391),
      Ps = Gs(42067),
      xs = Gs(41738),
      qs = Gs(44466),
      ks = Gs(44535);
    let Qs = (() => {
      var ss;
      let ws, Gs, Zs, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Fs, zs, Os, Is, es, Bs, Hs = bs.b,
        Ts = [],
        hs = [],
        Ss = [],
        ts = [],
        Rs = [],
        Ws = [],
        Vs = [],
        Ls = [],
        ps = [],
        vs = [],
        Ys = [],
        as = [],
        fs = [],
        Ns = [],
        Xs = [],
        As = [],
        ds = [],
        is = [],
        sw = [],
        ww = [],
        Gw = [],
        uw = [],
        nw = [],
        Ew = [],
        Jw = [];
      return ss = class extends Hs {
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
          let ws, Gs;
          if (this.mode === ss.PERSPECTIVE_CAMERA) this.fovMode === ss.FOVMODE_VERTICAL_FIXED ? (Gs = 2 * this.minZ * Math.tan(this.fov / 2), ws = this.NP().getAspectRatio(this) * Gs) : (ws = 2 * this.minZ * Math.tan(this.fov / 2), Gs = ws / this.NP().getAspectRatio(this));
          else {
            const ss = this.NP().getRenderWidth() / 2,
              us = this.NP().getRenderHeight() / 2;
            ws = (this.orthoRight ?? ss) - (this.orthoLeft ?? -ss), Gs = (this.orthoTop ?? us) - (this.orthoBottom ?? -us)
          }
          return ws * Gs
        }
        set orthoLeft(ss) {
          this._orthoLeft = ss;
          for (const ws of this._rigCameras) ws.orthoLeft = ss
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(ss) {
          this._orthoRight = ss;
          for (const ws of this._rigCameras) ws.orthoRight = ss
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(ss) {
          this._orthoBottom = ss;
          for (const ws of this._rigCameras) ws.orthoBottom = ss
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(ss) {
          this._orthoTop = ss;
          for (const ws of this._rigCameras) ws.orthoTop = ss
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(ws / (2 * ss))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(ss) {
          this._baseInertia = ss
        }
        set mode(ss) {
          this._mode = ss;
          for (const ws of this._rigCameras) ws.mode = ss
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(ws, Gs, ns) {
          let bs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, qs.d)(), super(ws, ns, !1), this.inputs = (0, us.g)(this, Ts), this._position = (0, us.g)(this, hs, Ks.o.Zero()), this._upVector = ((0, us.g)(this, Ss), (0, us.g)(this, ts, Ks.o.Up())), this.oblique = ((0, us.g)(this, Rs), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, us.g)(this, Ws, .8), this.projectionPlaneTilt = ((0, us.g)(this, Vs), (0, us.g)(this, Ls, 0)), this.minZ = ((0, us.g)(this, ps), (0, us.g)(this, vs, 1)), this.maxZ = ((0, us.g)(this, Ys), (0, us.g)(this, as, 1e4)), this._baseInertia = ((0, us.g)(this, fs), .9), this._mode = ss.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new Ps.d(0, 0, 1, 1), this.layerMask = (0, us.g)(this, Ns, 268435455), this.fovMode = ((0, us.g)(this, Xs), (0, us.g)(this, As, ss.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, us.g)(this, ds), (0, us.g)(this, is, ss.RIG_MODE_NONE)), this.interaxialDistance = ((0, us.g)(this, sw), (0, us.g)(this, ww, void 0)), this.isStereoscopicSideBySide = ((0, us.g)(this, Gw), (0, us.g)(this, uw, void 0)), this.ignoreCameraMaxZ = ((0, us.g)(this, nw), (0, us.g)(this, Ew, !1)), this.customRenderTargets = ((0, us.g)(this, Jw), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new Es.b, this.onProjectionMatrixChangedObservable = new Es.b, this.onAfterCheckInputsObservable = new Es.b, this.onRestoreStateObservable = new Es.b, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new Ks.d, this._postProcesses = new Array, this._activeMeshes = new cs.e(256), this._globalPosition = Ks.o.Zero(), this._computedViewMatrix = Ks.d.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = Ks.d.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = Ks.g.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.RY().defaultCameraLayerMask, this.RY().addCamera(this), bs && !this.RY().activeCamera && (this.RY().activeCamera = this), this.position = Gs, this.renderPassId = this.RY().NP().createRenderPassId(`Camera ${ws}`)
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
          return "rk"
        }
        toString(ss) {
          let ws = "Name: " + this.name;
          if (ws += ", type: " + this.getClassName(), this.animations)
            for (let Gs = 0; Gs < this.animations.length; Gs++) ws += ", animation[0]: " + this.animations[Gs].toString(ss);
          return ws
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
            for (const ws of this._postProcesses)
              if (ws && !ws.isReady()) return !1;
          return super.isReady(ss)
        }
        _initCache() {
          super._initCache(), this._cache.position = new Ks.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Ks.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(ss) {
          ss || super._updateCache(), this._cache.position.iW(this.position), this._cache.upVector.iW(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const ws = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let Gs = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === ws;
          if (!Gs) return !1;
          const us = this.NP();
          return this.mode === ss.PERSPECTIVE_CAMERA ? Gs = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === us.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Gs = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === us.getRenderWidth() && this._cache.renderHeight === us.getRenderHeight(), this.oblique && (Gs = Gs && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), Gs
        }
        attachControl(ss, ws) {}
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
          for (let ws = 0, Gs = this._rigCameras.length; ws < Gs; ws++) {
            const ss = this._rigCameras[ws],
              Gs = ss._rigPostProcess;
            if (Gs) {
              "pass" === Gs.getEffectName() && (ss.isIntermediate = 0 === this._postProcesses.length), ss._postProcesses = this._postProcesses.slice(0).concat(Gs), Gs.markTextureDirty()
            } else ss._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !ss.isReusable() && this._postProcesses.indexOf(ss) > -1 ? (os.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == ws || ws < 0 ? this._postProcesses.push(ss) : null === this._postProcesses[ws] ? this._postProcesses[ws] = ss : this._postProcesses.splice(ws, 0, ss), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.hcs(), this._postProcesses.indexOf(ss))
        }
        detachPostProcess(ss) {
          const ws = this._postProcesses.indexOf(ss); - 1 !== ws && (this._postProcesses[ws] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.hcs(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return Ks.d.Identity()
        }
        getViewMatrix(ss) {
          return !ss && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.RY().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(ss) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== ss && (this._projectionMatrix = ss)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(ws) {
          if (this._doNotComputeProjectionMatrix || !ws && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const Gs = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Gs, this._refreshFrustumPlanes = !0;
          const us = this.NP(),
            ns = this.RY(),
            cs = us.qJs;
          if (this.mode === ss.PERSPECTIVE_CAMERA) {
            let ws;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = us.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), ws = ns.useRightHandedSystem ? Ks.d.PerspectiveFovRHToRef : Ks.d.PerspectiveFovLHToRef, ws(this.fov, us.getAspectRatio(this), cs ? Gs : this.minZ, cs ? this.minZ : Gs, this._projectionMatrix, this.fovMode === ss.FOVMODE_VERTICAL_FIXED, us.isNDCHalfZRange, this.projectionPlaneTilt, cs)
          } else {
            const ss = us.getRenderWidth() / 2,
              ws = us.getRenderHeight() / 2;
            ns.useRightHandedSystem ? this.oblique ? Ks.d.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -ws, this.orthoTop ?? ws, cs ? Gs : this.minZ, cs ? this.minZ : Gs, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, us.isNDCHalfZRange) : Ks.d.OrthoOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -ws, this.orthoTop ?? ws, cs ? Gs : this.minZ, cs ? this.minZ : Gs, this._projectionMatrix, us.isNDCHalfZRange) : this.oblique ? Ks.d.ObliqueOffCenterLHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -ws, this.orthoTop ?? ws, cs ? Gs : this.minZ, cs ? this.minZ : Gs, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, us.isNDCHalfZRange) : Ks.d.OrthoOffCenterLHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -ws, this.orthoTop ?? ws, cs ? Gs : this.minZ, cs ? this.minZ : Gs, this._projectionMatrix, us.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = us.getRenderWidth(), this._cache.renderHeight = us.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(ss) {
          return (this.radius || (this.target ? Ks.o.Distance(this.position, this.target) : this.position.length())) + ss
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? xs.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = xs.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), ws && this.rigCameras.length > 0) {
            let ws = !1;
            for (const Gs of this.rigCameras) Gs._updateFrustumPlanes(), ws = ws || ss.isInFrustum(Gs._frustumPlanes);
            return ws
          }
          return ss.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(ss) {
          return this._updateFrustumPlanes(), ss.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, Us.n)("Ray")
        }
        getForwardRayToRef(ss) {
          throw (0, Us.n)("Ray")
        }
        dispose(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.RY().stopAnimation(this), this.RY().removeCamera(this); this._rigCameras.length > 0;) {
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
              const ws = this._postProcesses[ss];
              ws && ws.dispose(this)
            }
          }
          let us = this.customRenderTargets.length;
          for (; --us >= 0;) this.customRenderTargets[us].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.RY().NP().releaseRenderPassId(this.renderPassId), super.dispose(ws, Gs)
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
        setCameraRigMode(ws, Gs) {
          if (this.cameraRigMode !== ws) {
            for (; this._rigCameras.length > 0;) {
              const ss = this._rigCameras.pop();
              ss && ss.dispose()
            }
            if (this.cameraRigMode = ws, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Gs.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== ss.RIG_MODE_NONE) {
              const ss = this.createRigCamera(this.name + "_L", 0);
              ss && (ss._isLeftCamera = !0);
              const ws = this.createRigCamera(this.name + "_R", 1);
              ws && (ws._isRightCamera = !0), ss && ws && (this._rigCameras.push(ss), this._rigCameras.push(ws))
            }
            this._setRigMode(Gs), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(ss) {}
        _getVRProjectionMatrix() {
          return Ks.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.NP().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(ss, ws) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[ss] = ws, "interaxialDistance" === ss && (this._cameraRigParams.stereoHalfAngle = ws / .0637 * (Math.PI / 180))
        }
        createRigCamera(ss, ws) {
          return null
        }
        _updateRigCameras() {
          for (let ss = 0; ss < this._rigCameras.length; ss++) this._rigCameras[ss].minZ = this.minZ, this._rigCameras[ss].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ss].fov = this.fov, this._rigCameras[ss].upVector.iW(this.upVector);
          this.cameraRigMode === ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const ss = ks.b.Serialize(this);
          return ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ss), this.inputs && this.inputs.serialize(ss), ks.b.AppendSerializedAnimations(this, ss), ss.Sq = this.serializeAnimationRanges(), ss.isEnabled = this.isEnabled(), ss
        }
        clone(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const us = ks.b.Clone(ss.GetConstructorFromName(this.getClassName(), ws, this.RY(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return us.name = ws, us.parent = Gs, this.onClonedObservable.notifyObservers(us), us
        }
        Iws(ss) {
          const ws = Ks.o.Zero();
          return this.getDirectionToRef(ss, ws), ws
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(ss, ws) {
          Ks.o.TransformNormalToRef(ss, this.getWorldMatrix(), ws)
        }
        static GetConstructorFromName(ws, Gs, us) {
          let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            cs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Es = bs.b.Construct(ws, Gs, us, {
            interaxial_distance: ns,
            isStereoscopicSideBySide: cs
          });
          return Es || (() => ss._CreateDefaultParsedCamera(Gs, us))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let ss = this.RY().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (ss *= -1), ss
        }
      }, (() => {
        const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Hs[Symbol.metadata] ?? null) : void 0;
        ws = [(0, ns.L)("position")], Gs = [(0, ns.L)("upVector")], Zs = [(0, ns.P)()], Qs = [(0, ns.P)()], Ms = [(0, ns.P)()], ls = [(0, ns.P)()], Cs = [(0, ns.P)()], ms = [(0, ns.P)()], gs = [(0, ns.P)()], rs = [(0, ns.P)()], Ds = [(0, ns.P)()], ys = [(0, ns.P)()], Fs = [(0, ns.P)()], zs = [(0, ns.P)()], Os = [(0, ns.P)()], Is = [(0, ns.P)()], es = [(0, ns.P)()], Bs = [(0, ns.P)()], (0, us.f)(ss, null, Zs, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoLeft" in ss,
            get: ss => ss.orthoLeft
          },
          metadata: cs
        }, null, Ts), (0, us.f)(ss, null, Qs, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoRight" in ss,
            get: ss => ss.orthoRight
          },
          metadata: cs
        }, null, Ts), (0, us.f)(ss, null, Ms, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoBottom" in ss,
            get: ss => ss.orthoBottom
          },
          metadata: cs
        }, null, Ts), (0, us.f)(ss, null, ls, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoTop" in ss,
            get: ss => ss.orthoTop
          },
          metadata: cs
        }, null, Ts), (0, us.f)(ss, null, Ds, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: ss => "inertia" in ss,
            get: ss => ss.inertia
          },
          metadata: cs
        }, null, Ts), (0, us.f)(ss, null, ys, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: ss => "mode" in ss,
            get: ss => ss.mode
          },
          metadata: cs
        }, null, Ts), (0, us.f)(null, null, ws, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ss => "_position" in ss,
            get: ss => ss._position,
            set: (ss, ws) => {
              ss._position = ws
            }
          },
          metadata: cs
        }, hs, Ss), (0, us.f)(null, null, Gs, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: ss => "_upVector" in ss,
            get: ss => ss._upVector,
            set: (ss, ws) => {
              ss._upVector = ws
            }
          },
          metadata: cs
        }, ts, Rs), (0, us.f)(null, null, Cs, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: ss => "fov" in ss,
            get: ss => ss.fov,
            set: (ss, ws) => {
              ss.fov = ws
            }
          },
          metadata: cs
        }, Ws, Vs), (0, us.f)(null, null, ms, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: ss => "projectionPlaneTilt" in ss,
            get: ss => ss.projectionPlaneTilt,
            set: (ss, ws) => {
              ss.projectionPlaneTilt = ws
            }
          },
          metadata: cs
        }, Ls, ps), (0, us.f)(null, null, gs, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "minZ" in ss,
            get: ss => ss.minZ,
            set: (ss, ws) => {
              ss.minZ = ws
            }
          },
          metadata: cs
        }, vs, Ys), (0, us.f)(null, null, rs, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "maxZ" in ss,
            get: ss => ss.maxZ,
            set: (ss, ws) => {
              ss.maxZ = ws
            }
          },
          metadata: cs
        }, as, fs), (0, us.f)(null, null, Fs, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "layerMask" in ss,
            get: ss => ss.layerMask,
            set: (ss, ws) => {
              ss.layerMask = ws
            }
          },
          metadata: cs
        }, Ns, Xs), (0, us.f)(null, null, zs, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "fovMode" in ss,
            get: ss => ss.fovMode,
            set: (ss, ws) => {
              ss.fovMode = ws
            }
          },
          metadata: cs
        }, As, ds), (0, us.f)(null, null, Os, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "cameraRigMode" in ss,
            get: ss => ss.cameraRigMode,
            set: (ss, ws) => {
              ss.cameraRigMode = ws
            }
          },
          metadata: cs
        }, is, sw), (0, us.f)(null, null, Is, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "interaxialDistance" in ss,
            get: ss => ss.interaxialDistance,
            set: (ss, ws) => {
              ss.interaxialDistance = ws
            }
          },
          metadata: cs
        }, ww, Gw), (0, us.f)(null, null, es, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: ss => "isStereoscopicSideBySide" in ss,
            get: ss => ss.isStereoscopicSideBySide,
            set: (ss, ws) => {
              ss.isStereoscopicSideBySide = ws
            }
          },
          metadata: cs
        }, uw, nw), (0, us.f)(null, null, Bs, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "ignoreCameraMaxZ" in ss,
            get: ss => ss.ignoreCameraMaxZ,
            set: (ss, ws) => {
              ss.ignoreCameraMaxZ = ws
            }
          },
          metadata: cs
        }, Ew, Jw), cs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: cs
        })
      })(), ss._CreateDefaultParsedCamera = (ss, ws) => {
        throw (0, Us.n)("UniversalCamera")
      }, ss.PERSPECTIVE_CAMERA = 0, ss.ORTHOGRAPHIC_CAMERA = 1, ss.FOVMODE_VERTICAL_FIXED = 0, ss.FOVMODE_HORIZONTAL_FIXED = 1, ss.RIG_MODE_NONE = 0, ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, ss.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, ss.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, ss.RIG_MODE_VR = 20, ss.RIG_MODE_CUSTOM = 22, ss.ForceAttachControlToAlwaysPreventDefault = !1, ss
    })();

    function Ms(ss, ws) {
      const Gs = ss.type,
        us = Qs.GetConstructorFromName(Gs, ss.name, ws, ss.interaxial_distance, ss.isStereoscopicSideBySide),
        ns = ks.b.Parse(us, ss, ws);
      if (void 0 !== ss.parentId && (ns._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (ns._waitingParentInstanceIndex = ss.parentInstanceIndex), ns.inputs && (ns.inputs.parse(ss), ns._setupInputs()), ss.upVector && (ns.upVector = Ks.o.FromArray(ss.upVector)), ns.setPosition && (ns.position.Hus(0, 0, 0), ns.setPosition(Ks.o.FromArray(ss.position))), ss.target && ns.setTarget && ns.setTarget(Ks.o.FromArray(ss.target)), ss.cameraRigMode) {
        const ws = ss.interaxial_distance ? {
          interaxialDistance: ss.interaxial_distance
        } : {};
        ns.setCameraRigMode(ss.cameraRigMode, ws)
      }
      if (ss.animations) {
        for (let ws = 0; ws < ss.animations.length; ws++) {
          const Gs = ss.animations[ws],
            us = (0, Zs.b)("BABYLON.Animation");
          us && ns.animations.push(us.Parse(Gs))
        }
        bs.b.ParseAnimationRanges(ns, ss, ws)
      }
      return ss.autoAnimate && ws.beginAnimation(ns, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), void 0 !== ss.isEnabled && ns.Rm(ss.isEnabled), ns
    }
    let ls = !1;

    function Cs() {
      ls || (ls = !0, Qs.Parse = Ms)
    }
  },
  44745: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns
    });
    var us = Gs(41092);
    class ns {
      constructor(ss, ws, Gs) {
        this._cameraPosition = ws, this._behavior = Gs, this.activeInput = !1, this.speed = 1, this.dss = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new us.o, this.rotationAccumulatedPixels = new us.o, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = us.o.Zero(), this.rotationDeltaCurrentFrame = us.o.Zero(), this._zoomVelocity = 0, this._panVelocity = new us.o, this.referenceFrameRate = 60, this._rotationVelocity = new us.o, this._prevFrameTimeMs = 0, this._scene = ss
      }
      computeCurrentFrameDeltas() {
        const ss = this._scene.NP().getDeltaTime(),
          ws = this._getEffectiveDeltaMs(ss);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.wus(0), this.rotationDeltaCurrentFrame.wus(0), this.zoomDeltaCurrentFrame = 0, void(ss > 0 && (this._prevFrameTimeMs = ss));
        this.panDeltaCurrentFrame.wus(0), this.rotationDeltaCurrentFrame.wus(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.Hus(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * ws, this.panDeltaCurrentFrame), this._rotationVelocity.Hus(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.Hus(this._rotationVelocity.x * this.speed * this.rotationXSpeed * ws, this._rotationVelocity.y * this.speed * this.rotationYSpeed * ws, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.dss * this._zoomSpeedMultiplier) * ws, ss > 0 && (this._prevFrameTimeMs = ss), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.wus(0), this.rotationAccumulatedPixels.wus(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.wus(0), this.rotationAccumulatedPixels.wus(0)
      }
      resetPanVelocity() {
        this._panVelocity.wus(0), this.panAccumulatedPixels.wus(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(ss) {
        const ws = this._scene.NP().getDeltaTime(),
          Gs = this._getEffectiveDeltaMs(ws),
          us = 1e3 / this.referenceFrameRate;
        return Math.pow(ss, Gs / us)
      }
      getFrameIndependentInputScale(ss) {
        const ws = 1 - ss;
        if (ws <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(ss)) / ws
      }
      _getEffectiveDeltaMs(ss) {
        return ss > 0 ? ss : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(ss, ws, Gs) {
        let us = ss;
        const ns = this._scene.NP().getDeltaTime(),
          cs = this._getEffectiveDeltaMs(ns);
        if (0 === cs) return us;
        const Es = this.getFrameIndependentDecay(Gs);
        if (us *= Es, 0 !== ws || this.activeInput) {
          const ss = 1 - Gs;
          us += ws / cs * (ss > 0 ? (1 - Es) / ss : 1)
        } else Math.abs(us) < 1e-6 && (us = 0);
        return us
      }
    }
  },
  44751: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    class us {
      constructor(ss, ws) {
        this.inputMap = [], this.handlers = ss, this._createDefaultEntries = ws, this.resetInputMap()
      }
      resolveInteraction(ss, ws) {
        for (const Gs of this.inputMap)
          if (Gs.source === ss && this._entryMatches(Gs, ws)) return Gs;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(ss, ws, Gs) {
        const us = this.inputMap;
        for (let ns = 0; ns < us.length; ns++) {
          const cs = us[ns];
          if (cs.source === ss && cs.interaction === ws && this._entryConditionsMatch(cs, Gs)) return cs
        }
      }
      getEntries(ss, ws, Gs) {
        const us = [],
          ns = this.inputMap;
        for (let cs = 0; cs < ns.length; cs++) {
          const Es = ns[cs];
          Es.source === ss && Es.interaction === ws && this._entryConditionsMatch(Es, Gs) && us.push(Es)
        }
        return us
      }
      addEntry(ss) {
        const ws = this._entrySpecificity(ss);
        let Gs = this.inputMap.length;
        for (let us = 0; us < this.inputMap.length; us++)
          if (this._entrySpecificity(this.inputMap[us]) < ws) {
            Gs = us;
            break
          } this.inputMap.splice(Gs, 0, ss)
      }
      setInteraction(ss, ws, Gs) {
        const us = this.resolveInteraction(ss, ws);
        return us && this._entryCoversAllConditionsOf(us, ws) ? (us.interaction = Gs, !0) : (this.addEntry({
          source: ss,
          ...ws ?? {},
          interaction: Gs
        }), !0)
      }
      _entryCoversAllConditionsOf(ss, ws) {
        if (!ws) return !0;
        const Gs = ss;
        for (const us of Object.keys(ws)) {
          const ss = ws[us];
          if (void 0 !== ss)
            if ("modifiers" === us) {
              const ws = Gs.modifiers ?? {};
              for (const Gs of Object.keys(ss))
                if (void 0 !== ss[Gs] && void 0 === ws[Gs]) return !1
            } else if (void 0 === Gs[us]) return !1
        }
        return !0
      }
      setInteractions(ss, ws, Gs) {
        let us = 0;
        const ns = this.inputMap;
        for (let cs = 0; cs < ns.length; cs++) {
          const Es = ns[cs];
          Es.source === ss && this._entryMatches(Es, ws) && (Es.interaction = Gs, us++)
        }
        return us
      }
      _entryMatches(ss, ws) {
        switch (ss.source) {
          case "pointer":
            return (void 0 === ss.button || ss.button === ws?.button) && this._matchModifiers(ss.modifiers, ws?.modifiers);
          case "wheel":
            return this._matchModifiers(ss.modifiers, ws?.modifiers);
          case "touch":
            return void 0 === ss.touchCount || ss.touchCount === ws?.touchCount;
          case "keyboard":
            return (void 0 === ss.key || (Array.isArray(ss.key) ? -1 !== ss.key.indexOf(ws?.key ?? -1) : ss.key === ws?.key)) && this._matchModifiers(ss.modifiers, ws?.modifiers)
        }
      }
      _entryConditionsMatch(ss, ws) {
        if (!ws) return !0;
        switch (ss.source) {
          case "pointer":
            return (!("button" in ws) || ss.button === ws.button) && (!("modifiers" in ws) || this._entryModifiersMatch(ss.modifiers, ws.modifiers));
          case "wheel":
            return !("modifiers" in ws) || this._entryModifiersMatch(ss.modifiers, ws.modifiers);
          case "touch":
            return !("touchCount" in ws) || ss.touchCount === ws.touchCount;
          case "keyboard":
            if ("key" in ws) {
              if (void 0 === ss.key) return void 0 === ws.key;
              if (void 0 === ws.key || (Array.isArray(ss.key) ? -1 === ss.key.indexOf(ws.key) : ss.key !== ws.key)) return !1
            }
            return !("modifiers" in ws) || this._entryModifiersMatch(ss.modifiers, ws.modifiers)
        }
      }
      _entrySpecificity(ss) {
        let ws = 0;
        return "button" in ss && void 0 !== ss.button && ws++, "key" in ss && void 0 !== ss.key && ws++, "touchCount" in ss && void 0 !== ss.touchCount && ws++, "modifiers" in ss && ss.modifiers && ws++, ws
      }
      _matchModifiers(ss, ws) {
        return !ss || (void 0 === ss.ctrl || ss.ctrl === (ws?.ctrl ?? !1)) && ((void 0 === ss.shift || ss.shift === (ws?.shift ?? !1)) && (void 0 === ss.alt || ss.alt === (ws?.alt ?? !1)))
      }
      _entryModifiersMatch(ss, ws) {
        if (!ws) return !ss;
        return void 0 !== ws.ctrl || void 0 !== ws.shift || void 0 !== ws.alt ? (void 0 === ws.ctrl || ss?.ctrl === ws.ctrl) && ((void 0 === ws.shift || ss?.shift === ws.shift) && (void 0 === ws.alt || ss?.alt === ws.alt)) : !ss || void 0 === ss.ctrl && void 0 === ss.shift && void 0 === ss.alt
      }
    }
  },
  44724: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ms,
      g: () => ks
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(44732),
      Es = Gs(41092),
      Ks = Gs(41096),
      bs = Gs(44741),
      os = Gs(44736),
      Zs = Gs(44745),
      Us = Gs(44751);
    class Ps extends Zs.b {
      constructor(ss, ws, Gs) {
        super(ss, ws, Gs), this.input = new Us.d({
          translate: (ss, ws, Gs) => {
            this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += ws, this.panAccumulatedPixels.z += Gs
          },
          rotate: (ss, ws) => {
            this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += ws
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
    const xs = Es.d.Zero(),
      qs = Es.g.Identity();
    let ks = (() => {
        var ss;
        let ws, Gs, os, Zs, Us = cs.e,
          ks = [],
          Qs = [],
          Ms = [],
          ls = [],
          Cs = [],
          ms = [],
          gs = [],
          rs = [];
        return ss = class extends Us {
          get inertia() {
            return this._targetInertia
          }
          set inertia(ss) {
            this._targetInertia = ss, this.movement && (this.movement.panInertia = ss, this.movement.rotationInertia = ss)
          }
          constructor(ss, ws, Gs) {
            super(ss, ws, Gs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Es.o(0, 0, 0), this.cameraRotation = new Es.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, us.g)(this, ks, !1), this.rotation = ((0, us.g)(this, Qs), (0, us.g)(this, Ms, void 0)), this.rotationQuaternion = (0, us.g)(this, ls), this.speed = (0, us.g)(this, Cs, 2), this.noRotationConstraint = ((0, us.g)(this, ms), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = Ks.d, this._rotationEpsilon = Ks.d, this.lockedTarget = (0, us.g)(this, gs, null), this._currentTarget = ((0, us.g)(this, rs), Es.o.Zero()), this._initialFocalDistance = 1, this._viewMatrix = Es.d.Zero(), this._cameraTransformMatrix = Es.d.Zero(), this._cameraRotationMatrix = Es.d.Zero(), this._transformedReferencePoint = Es.o.Zero(), this._deferredPositionUpdate = new Es.o, this._deferredRotationQuaternionUpdate = new Es.g, this._deferredRotationUpdate = new Es.o, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = Es.o.Forward(this.RY().useRightHandedSystem), this.rotation = new Es.o(0, this.RY().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new Ps(this.RY(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(ss) {
            this.getWorldMatrix();
            const ws = Es.l.AP[0],
              Gs = Es.l.AP[1];
            return Gs.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(Gs, ws), ws.scaleInPlace(ss), this.globalPosition.add(ws)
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
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.Hus(0, 0, 0), this.cameraRotation.Hus(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new Es.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Es.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Es.g(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(ss) {
            ss || super._updateCache();
            const ws = this._getLockedTargetPosition();
            ws ? this._cache.lockedTarget ? this._cache.lockedTarget.iW(ws) : this._cache.lockedTarget = ws.clone() : this._cache.lockedTarget = null, this._cache.rotation.iW(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.iW(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const ss = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(ss) : !ss) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const ss = this.NP();
            return this.speed * Math.sqrt(ss.getDeltaTime() / (100 * ss.getFps()))
          }
          setTarget(ss) {
            this.upVector.normalize(), this._initialFocalDistance = ss.subtract(this.position).length(), this.position.z === ss.z && (this.position.z += Ks.d), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.RY().useRightHandedSystem ? Es.d.LookAtRHToRef(this.position, ss, Es.o.UpReadOnly, xs) : Es.d.LookAtLHToRef(this.position, ss, Es.o.UpReadOnly, xs), xs.invert();
            const ws = this.rotationQuaternion || qs;
            Es.g.FromRotationMatrixToRef(xs, ws), ws.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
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
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(Es.l.Matrix[0]), Es.o.TransformNormalToRef(this.cameraDirection, Es.l.Matrix[0], Es.l.AP[0]), this._deferredPositionUpdate.addInPlace(Es.l.AP[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.iW(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.iW(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const ss = this.movement,
              ws = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            ss.panAccumulatedPixels.addInPlace(this.cameraDirection), ss.rotationAccumulatedPixels.x += this.cameraRotation.x, ss.rotationAccumulatedPixels.y += this.cameraRotation.y, ss.computeCurrentFrameDeltas(), this.cameraDirection.iW(ss.panDeltaCurrentFrame), this.cameraRotation.set(ss.rotationDeltaCurrentFrame.x, ss.rotationDeltaCurrentFrame.y);
            const Gs = this.speed * this._panningEpsilon;
            !ws && Math.abs(this.cameraDirection.x) < Gs && Math.abs(this.cameraDirection.y) < Gs && Math.abs(this.cameraDirection.z) < Gs && (this.cameraDirection.wus(0), ss.resetPanVelocity());
            const us = this.invertRotation ? -this.inverseRotationSpeed : 1,
              ns = this._decideIfNeedsToMove(),
              cs = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.iW(this.rotation), this._deferredPositionUpdate.iW(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.iW(this.rotationQuaternion), ns && this._updatePosition(), cs) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * us, this._deferredRotationUpdate.y += this.cameraRotation.y * us, !this.noRotationConstraint) {
                const ss = 1.570796;
                this._deferredRotationUpdate.x > ss && (this._deferredRotationUpdate.x = ss), this._deferredRotationUpdate.x < -ss && (this._deferredRotationUpdate.x = -ss)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.iW(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (Es.g.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.iW(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.wus(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Es.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return Es.o.TransformNormalToRef(Es.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), Es.o.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? bs.d.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (Es.g.FromEulerVectorToRef(this.rotation, qs), bs.d.Y.rotateByQuaternionToRef(qs, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(ss, ws, Gs) {
            if (this.RY().useRightHandedSystem ? Es.d.LookAtRHToRef(ss, ws, Gs, this._viewMatrix) : Es.d.LookAtLHToRef(ss, ws, Gs, this._viewMatrix), this.parent) {
              const ss = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ss, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(ws, Gs) {
            if (this.cameraRigMode !== cs.e.RIG_MODE_NONE) {
              const Gs = new ss(ws, this.position.clone(), this.RY());
              return Gs.isRigCamera = !0, Gs.rigParent = this, this.cameraRigMode === cs.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Es.g), Gs._cameraRigParams = {}, Gs.rotationQuaternion = new Es.g), Gs.mode = this.mode, Gs.orthoLeft = this.orthoLeft, Gs.orthoRight = this.orthoRight, Gs.orthoTop = this.orthoTop, Gs.orthoBottom = this.orthoBottom, Gs
            }
            return null
          }
          _updateRigCameras() {
            const ss = this._rigCameras[0],
              ws = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case cs.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case cs.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case cs.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case cs.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case cs.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const Gs = this.cameraRigMode === cs.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  us = this.cameraRigMode === cs.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Gs, ss), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * us, ws);
                break
              }
              case cs.e.RIG_MODE_VR:
                ss.rotationQuaternion && ws.rotationQuaternion && this.rotationQuaternion ? (ss.rotationQuaternion.iW(this.rotationQuaternion), ws.rotationQuaternion.iW(this.rotationQuaternion)) : (ss.rotation.iW(this.rotation), ws.rotation.iW(this.rotation)), ss.position.iW(this.position), ws.position.iW(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(ws, Gs) {
            this.getTarget().subtractToRef(this.position, ss._TargetFocalPoint), ss._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const us = ss._TargetFocalPoint.addInPlace(this.position);
            Es.d.TranslationToRef(-us.x, -us.y, -us.z, ss._TargetTransformMatrix), ss._TargetTransformMatrix.multiplyToRef(Es.d.RotationAxis(Gs.upVector, ws), ss._RigCamTransformMatrix), Es.d.TranslationToRef(us.x, us.y, us.z, ss._TargetTransformMatrix), ss._RigCamTransformMatrix.multiplyToRef(ss._TargetTransformMatrix, ss._RigCamTransformMatrix), Es.o.TransformCoordinatesToRef(this.position, ss._RigCamTransformMatrix, Gs.position), Gs.setTarget(us)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Us[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.P)()], Gs = [(0, ns.L)()], os = [(0, ns.P)()], Zs = [(0, ns.y)("lockedTargetId")], (0, us.f)(null, null, ws, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: ss => "updateUpVectorFromRotation" in ss,
              get: ss => ss.updateUpVectorFromRotation,
              set: (ss, ws) => {
                ss.updateUpVectorFromRotation = ws
              }
            },
            metadata: cs
          }, ks, Qs), (0, us.f)(null, null, Gs, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: ss => "rotation" in ss,
              get: ss => ss.rotation,
              set: (ss, ws) => {
                ss.rotation = ws
              }
            },
            metadata: cs
          }, Ms, ls), (0, us.f)(null, null, os, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: ss => "speed" in ss,
              get: ss => ss.speed,
              set: (ss, ws) => {
                ss.speed = ws
              }
            },
            metadata: cs
          }, Cs, ms), (0, us.f)(null, null, Zs, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: ss => "lockedTarget" in ss,
              get: ss => ss.lockedTarget,
              set: (ss, ws) => {
                ss.lockedTarget = ws
              }
            },
            metadata: cs
          }, gs, rs), cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cs
          })
        })(), ss._RigCamTransformMatrix = new Es.d, ss._TargetTransformMatrix = new Es.d, ss._TargetFocalPoint = new Es.o, ss
      })(),
      Qs = !1;

    function Ms() {
      Qs || (Qs = !0, os.b.AddNodeConstructor("TargetCamera", ((ss, ws) => () => new ks(ss, Es.o.Zero(), ws))))
    }
  },
  44458: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(44402);
    let ns = !1;

    function cs() {
      ns || (ns = !0, us.c.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, us.c.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, us.c.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, us.c.prototype.getAspectRatio = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = ss.viewport;
        return this.getRenderWidth(ws) * Gs.width / (this.getRenderHeight(ws) * Gs.height)
      }, us.c.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, us.c.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  44547: (ss, ws, Gs) => {
    var us = Gs(44402),
      ns = Gs(44550);
    let cs = !1;
    cs || (cs = !0, (0, ns.u)(), us.c.prototype._loadFileAsync = async function(ss, ws, Gs) {
      return await new Promise(((us, ns) => {
        this._loadFile(ss, (ss => {
          us(ss)
        }), void 0, ws, Gs, ((ss, ws) => {
          ns(ws)
        }))
      }))
    })
  },
  44544: (ss, ws, Gs) => {
    (0, Gs(44466).d)()
  },
  44466: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(44402);
    let ns = !1;

    function cs() {
      ns || (ns = !0, us.c.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, us.c.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, us.c.prototype.createRenderPassId = function(ss) {
        const ws = ++us.c._RenderPassIdCounter;
        return this._renderPassNames[ws] = ss ?? "NONAME", ws
      }, us.c.prototype.releaseRenderPassId = function(ss) {
        this._renderPassNames[ss] = void 0;
        for (let ws = 0; ws < this.scenes.length; ++ws) {
          const Gs = this.scenes[ws];
          for (let ws = 0; ws < Gs.meshes.length; ++ws) {
            const us = Gs.meshes[ws];
            if (us._releaseRenderPassId(ss), us.JI)
              for (let ws = 0; ws < us.JI.length; ++ws) {
                us.JI[ws]._removeDrawWrapper(ss)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(ss)
      })
    }
  },
  44580: (ss, ws, Gs) => {
    var us = Gs(44585),
      ns = Gs(44402);
    let cs = !1;
    cs || (cs = !0, ns.c.GetCompatibleTextureLoader = us.c)
  },
  44474: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(44363);
    let ns = !1;

    function cs() {
      ns || (ns = !0, us.ThinEngine.prototype.setAlphaMode = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[Gs] === ss) {
          if (!ws) {
            const ws = 0 === ss;
            this.depthCullingState.depthMask !== ws && (this.depthCullingState.depthMask = ws)
          }
          return
        }
        const us = 0 === ss;
        this._alphaState.setAlphaBlend(!us, Gs), this._alphaState.setAlphaMode(ss, Gs), ws || (this.depthCullingState.depthMask = us), this._alphaMode[Gs] = ss
      })
    }
  },
  44488: (ss, ws, Gs) => {
    var us = Gs(44356),
      ns = Gs(42727),
      cs = Gs(44363),
      Es = Gs(44494),
      Ks = Gs(44446);
    class bs extends Es.e {
      setDepthStencilTexture(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(ss, ws), !ss) return;
        const Gs = this._engine,
          us = this._context,
          ns = ss._hardwareTexture;
        if (ns && ss._autoMSAAManagement && this._MSAAFramebuffer) {
          const ws = Gs._currentFramebuffer;
          Gs._bindUnboundFramebuffer(this._MSAAFramebuffer), us.framebufferRenderbuffer(us.FRAMEBUFFER, (0, Ks.e)(ss.format) ? us.DEPTH_STENCIL_ATTACHMENT : us.DEPTH_ATTACHMENT, us.RENDERBUFFER, ns.getMSAARenderBuffer()), Gs._bindUnboundFramebuffer(ws)
        }
      }
      constructor(ss, ws, Gs, us, ns) {
        super(ss, ws, Gs, us), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = ns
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
          ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          cs = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const ss = this._engine,
            ws = ss._currentFramebuffer,
            Gs = this._context;
          ss._bindUnboundFramebuffer(this._framebuffer), Gs.framebufferRenderbuffer(Gs.FRAMEBUFFER, Gs.DEPTH_STENCIL_ATTACHMENT, Gs.RENDERBUFFER, null), Gs.framebufferRenderbuffer(Gs.FRAMEBUFFER, Gs.DEPTH_ATTACHMENT, Gs.RENDERBUFFER, null), Gs.framebufferRenderbuffer(Gs.FRAMEBUFFER, Gs.STENCIL_ATTACHMENT, Gs.RENDERBUFFER, null), ss._bindUnboundFramebuffer(ws), Gs.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(ss, ws, Gs, us, ns, cs)
      }
      shareDepth(ss) {
        super.shareDepth(ss);
        const ws = this._context,
          Gs = this._depthStencilBuffer,
          us = ss._MSAAFramebuffer || ss._framebuffer,
          ns = this._engine;
        ss._depthStencilBuffer && ss._depthStencilBuffer !== Gs && ws.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = Gs;
        const cs = ss._generateStencilBuffer ? ws.DEPTH_STENCIL_ATTACHMENT : ws.DEPTH_ATTACHMENT;
        ns._bindUnboundFramebuffer(us), ws.framebufferRenderbuffer(ws.FRAMEBUFFER, cs, ws.RENDERBUFFER, Gs), ns._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ns = ss._hardwareTexture;
        if (!ns) return;
        const cs = this._framebuffer,
          Es = this._engine,
          Ks = Es._currentFramebuffer;
        let bs;
        if (Es._bindUnboundFramebuffer(cs), Es.Fx > 1) {
          const cs = this._context;
          bs = cs["COLOR_ATTACHMENT" + ws], ss.is2DArray || ss.is3D ? (Gs = Gs ?? this.layerIndices?.[ws] ?? 0, cs.framebufferTextureLayer(cs.FRAMEBUFFER, bs, ns.underlyingResource, us, Gs)) : ss.isCube ? (Gs = Gs ?? this.faceIndices?.[ws] ?? 0, cs.framebufferTexture2D(cs.FRAMEBUFFER, bs, cs.TEXTURE_CUBE_MAP_POSITIVE_X + Gs, ns.underlyingResource, us)) : cs.framebufferTexture2D(cs.FRAMEBUFFER, bs, cs.TEXTURE_2D, ns.underlyingResource, us)
        } else {
          const ss = this._context;
          bs = ss["COLOR_ATTACHMENT" + ws + "_WEBGL"];
          const cs = void 0 !== Gs ? ss.TEXTURE_CUBE_MAP_POSITIVE_X + Gs : ss.TEXTURE_2D;
          ss.framebufferTexture2D(ss.FRAMEBUFFER, bs, cs, ns.underlyingResource, us)
        }
        if (ss._autoMSAAManagement && this._MSAAFramebuffer) {
          const ss = this._context;
          Es._bindUnboundFramebuffer(this._MSAAFramebuffer), ss.framebufferRenderbuffer(ss.FRAMEBUFFER, bs, ss.RENDERBUFFER, ns.getMSAARenderBuffer())
        }
        Es._bindUnboundFramebuffer(Ks)
      }
      setTexture(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(ss, ws, Gs), this._bindTextureRenderTarget(ss, ws)
      }
      setLayerAndFaceIndices(ss, ws) {
        if (super.setLayerAndFaceIndices(ss, ws), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const Gs = this._attachments?.length ?? this.textures.length;
        for (let us = 0; us < Gs; us++) {
          const ss = this.textures[us];
          ss && (ss.is2DArray || ss.is3D ? this._bindTextureRenderTarget(ss, us, this.layerIndices[us]) : ss.isCube ? this._bindTextureRenderTarget(ss, us, this.faceIndices[us]) : this._bindTextureRenderTarget(ss, us))
        }
      }
      setLayerAndFaceIndex() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(ss, ws, Gs), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const us = this.textures[ss];
        us.is2DArray || us.is3D ? this._bindTextureRenderTarget(this.textures[ss], ss, this.layerIndices[ss]) : us.isCube && this._bindTextureRenderTarget(this.textures[ss], ss, this.faceIndices[ss])
      }
      resolveMSAATextures() {
        const ss = this._engine,
          ws = ss._currentFramebuffer;
        ss._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), ss._bindUnboundFramebuffer(ws)
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const ws = this._context;
        ss || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (ws.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (ws.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (ws.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(ss)
      }
    }
    let os = !1;
    os || (os = !0, cs.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(ss, ws, Gs) {
      const us = new bs(ss, ws, Gs, this, this._gl);
      return this._renderTargetWrapperCache.push(us), us
    }, cs.ThinEngine.prototype.createRenderTargetTexture = function(ss, ws) {
      const Gs = this._createHardwareRenderTargetWrapper(!1, !1, ss);
      let us, ns, cs = !0,
        Es = !1,
        Ks = !1,
        bs = 1;
      void 0 !== ws && "object" === typeof ws && (cs = ws.generateDepthBuffer ?? !0, Es = !!ws.generateStencilBuffer, Ks = !!ws.noColorAttachment, us = ws.colorAttachment, bs = ws.samples ?? 1, ns = ws.label);
      const os = us || (Ks ? null : this._createInternalTexture(ss, ws, !0, 5)),
        Zs = ss.width || ss,
        Us = ss.height || ss,
        Ps = this._currentFramebuffer,
        xs = this._gl,
        qs = xs.createFramebuffer();
      if (this._bindUnboundFramebuffer(qs), Gs._depthStencilBuffer = this._setupFramebufferDepthAttachments(Es, cs, Zs, Us), !os || os.is2DArray || os.is3D || xs.framebufferTexture2D(xs.FRAMEBUFFER, xs.COLOR_ATTACHMENT0, xs.TEXTURE_2D, os._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(Ps), Gs.label = ns ?? "RenderTargetWrapper", Gs._framebuffer = qs, Gs._generateDepthBuffer = cs, Gs._generateStencilBuffer = Es, Gs.setTextures(os), us) {
        if (Gs._samples = us.samples, us.samples > 1) {
          const ss = us._hardwareTexture.getMSAARenderBuffer(0);
          Gs._MSAAFramebuffer = xs.createFramebuffer(), this._bindUnboundFramebuffer(Gs._MSAAFramebuffer), xs.framebufferRenderbuffer(xs.FRAMEBUFFER, xs.COLOR_ATTACHMENT0, xs.RENDERBUFFER, ss), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(Gs, bs);
      return Gs
    }, cs.ThinEngine.prototype._createDepthStencilTexture = function(ss, ws, Gs) {
      const cs = this._gl,
        Es = ss.layers || 0,
        bs = ss.depth || 0;
      let os = cs.TEXTURE_2D;
      0 !== Es ? os = cs.TEXTURE_2D_ARRAY : 0 !== bs && (os = cs.TEXTURE_3D);
      const Zs = new us.d(this, 12);
      if (Zs.label = ws.label, !this._caps.depthTextureExtension) return ns.c.Error("Depth texture is not supported by your browser or hardware."), Zs;
      const Us = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...ws
      };
      if (this._bindTextureDirectly(os, Zs, !0), this._setupDepthStencilTexture(Zs, ss, 0 !== Us.comparisonFunction && Us.bilinearFiltering, Us.comparisonFunction, Us.samples), void 0 !== Us.depthTextureFormat) {
        if (15 !== Us.depthTextureFormat && 16 !== Us.depthTextureFormat && 17 !== Us.depthTextureFormat && 13 !== Us.depthTextureFormat && 14 !== Us.depthTextureFormat && 18 !== Us.depthTextureFormat) return ns.c.Error(`Depth texture ${Us.depthTextureFormat} format is not supported.`), Zs;
        Zs.format = Us.depthTextureFormat
      } else Zs.format = Us.generateStencil ? 13 : 16;
      const Ps = (0, Ks.e)(Zs.format),
        xs = this._getWebGLTextureTypeFromDepthTextureFormat(Zs.format),
        qs = Ps ? cs.DEPTH_STENCIL : cs.DEPTH_COMPONENT,
        ks = this._getInternalFormatFromDepthTextureFormat(Zs.format, !0, Ps);
      return Zs.is2DArray ? cs.texImage3D(os, 0, ks, Zs.width, Zs.height, Es, 0, qs, xs, null) : Zs.is3D ? cs.texImage3D(os, 0, ks, Zs.width, Zs.height, bs, 0, qs, xs, null) : cs.texImage2D(os, 0, ks, Zs.width, Zs.height, 0, qs, xs, null), this._bindTextureDirectly(os, null), this._internalTexturesCache.push(Zs), Gs._depthStencilBuffer && (cs.deleteRenderbuffer(Gs._depthStencilBuffer), Gs._depthStencilBuffer = null), this._bindUnboundFramebuffer(Gs._MSAAFramebuffer ?? Gs._framebuffer), Gs._generateStencilBuffer = Ps, Gs._depthStencilTextureWithStencil = Ps, Gs._depthStencilBuffer = this._setupFramebufferDepthAttachments(Gs._generateStencilBuffer, Gs._generateDepthBuffer, Gs.width, Gs.height, Gs.samples, Zs.format), this._bindUnboundFramebuffer(null), Zs
    }, cs.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(ss, ws) {
      if (this.Fx < 2 || !ss) return 1;
      if (ss.samples === ws) return ws;
      const Gs = this._gl;
      ws = Math.min(ws, this.getCaps().maxMSAASamples), ss._depthStencilBuffer && (Gs.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = null), ss._MSAAFramebuffer && (Gs.deleteFramebuffer(ss._MSAAFramebuffer), ss._MSAAFramebuffer = null);
      const us = ss.texture?._hardwareTexture;
      if (us?.releaseMSAARenderBuffers(), ss.texture && ws > 1 && "function" === typeof Gs.renderbufferStorageMultisample) {
        const ns = Gs.createFramebuffer();
        if (!ns) throw new Error("Unable to create multi sampled framebuffer");
        ss._MSAAFramebuffer = ns, this._bindUnboundFramebuffer(ss._MSAAFramebuffer);
        const cs = this._createRenderBuffer(ss.texture.width, ss.texture.height, ws, -1, this._getRGBABufferInternalSizedFormat(ss.texture.type, ss.texture.format, ss.texture._useSRGBBuffer), Gs.COLOR_ATTACHMENT0, !1);
        if (!cs) throw new Error("Unable to create multi sampled framebuffer");
        us?.addMSAARenderBuffer(cs)
      }
      this._bindUnboundFramebuffer(ss._MSAAFramebuffer ?? ss._framebuffer), ss.texture && (ss.texture.samples = ws), ss._samples = ws;
      const ns = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
      return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, ws, ns), this._bindUnboundFramebuffer(null), ws
    }, cs.ThinEngine.prototype._setupDepthStencilTexture = function(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const cs = ws.width ?? ws,
        Es = ws.height ?? ws,
        Ks = ws.layers || 0,
        bs = ws.depth || 0;
      ss.baseWidth = cs, ss.baseHeight = Es, ss.width = cs, ss.height = Es, ss.is2DArray = Ks > 0, ss.depth = Ks || bs, ss.isReady = !0, ss.samples = ns, ss.generateMipMaps = !1, ss.samplingMode = Gs ? 2 : 1, ss.type = 0, ss._comparisonFunction = us;
      const os = this._gl,
        Zs = this._getTextureTarget(ss),
        Us = this._getSamplingParameters(ss.samplingMode, !1);
      os.texParameteri(Zs, os.TEXTURE_MAG_FILTER, Us.mag), os.texParameteri(Zs, os.TEXTURE_MIN_FILTER, Us.min), os.texParameteri(Zs, os.TEXTURE_WRAP_S, os.CLAMP_TO_EDGE), os.texParameteri(Zs, os.TEXTURE_WRAP_T, os.CLAMP_TO_EDGE), this.Fx > 1 && (0 === us ? (os.texParameteri(Zs, os.TEXTURE_COMPARE_FUNC, 515), os.texParameteri(Zs, os.TEXTURE_COMPARE_MODE, os.NONE)) : (os.texParameteri(Zs, os.TEXTURE_COMPARE_FUNC, us), os.texParameteri(Zs, os.TEXTURE_COMPARE_MODE, os.COMPARE_REF_TO_TEXTURE)))
    })
  },
  44346: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us.d
    });
    var us = Gs(44353);
    (0, Gs(44474).e)();
    var ns = Gs(44363);
    let cs = !1;
    ! function() {
      if (cs) return;
      cs = !0;
      const ss = new WeakMap,
        ws = new WeakMap,
        Gs = new WeakMap,
        us = new WeakMap;
      ns.ThinEngine.prototype.getAlphaToCoverage = function() {
        return ss.get(this) ?? !1
      }, ns.ThinEngine.prototype.setAlphaToCoverage = function(Gs) {
        (ss.get(this) !== Gs || this._gl && ws.get(this) !== this._gl) && (ss.set(this, Gs), this._gl && (Gs ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), ws.set(this, this._gl)))
      }, Object.defineProperty(ns.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (us.get(this) !== this._gl && (Gs.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), us.set(this, this._gl)), Gs.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var Es = Gs(44356),
      Ks = Gs(42727),
      bs = Gs(44436);
    let os = !1;
    ! function() {
      function ss(ss, ws, Gs, us) {
        let ns, cs = 1;
        1 === us ? ns = new Float32Array(ws * Gs * 4) : 2 === us ? (ns = new Uint16Array(ws * Gs * 4), cs = 15360) : ns = 7 === us ? new Uint32Array(ws * Gs * 4) : new Uint8Array(ws * Gs * 4);
        for (let Es = 0; Es < ws; Es++)
          for (let us = 0; us < Gs; us++) {
            const Gs = 3 * (us * ws + Es),
              Ks = 4 * (us * ws + Es);
            ns[Ks + 0] = ss[Gs + 0], ns[Ks + 1] = ss[Gs + 1], ns[Ks + 2] = ss[Gs + 2], ns[Ks + 3] = cs
          }
        return ns
      }

      function ws(ss) {
        return function(ws, Gs, us, ns, cs, Ks, bs, os) {
          let Zs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Us = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const Ps = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            xs = ss ? 10 : 11,
            qs = new Es.d(this, xs);
          qs.baseWidth = Gs, qs.baseHeight = us, qs.baseDepth = ns, qs.width = Gs, qs.height = us, qs.depth = ns, qs.format = cs, qs.type = Us, qs.generateMipMaps = Ks, qs.samplingMode = os, ss ? qs.is3D = !0 : qs.is2DArray = !0, this._doNotHandleContextLost || (qs._bufferView = ws), ss ? this.updateRawTexture3D(qs, ws, cs, bs, Zs, Us) : this.updateRawTexture2DArray(qs, ws, cs, bs, Zs, Us), this._bindTextureDirectly(Ps, qs, !0);
          const ks = this._getSamplingParameters(os, Ks);
          return this._gl.texParameteri(Ps, this._gl.TEXTURE_MAG_FILTER, ks.mag), this._gl.texParameteri(Ps, this._gl.TEXTURE_MIN_FILTER, ks.min), Ks && this._gl.generateMipmap(Ps), this._bindTextureDirectly(Ps, null), this._internalTexturesCache.push(qs), qs
        }
      }

      function Gs(ss) {
        return function(ws, Gs, us, ns) {
          let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Ks = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            bs = this._getWebGLTextureType(Es),
            os = this._getInternalFormat(us),
            Zs = this._getRGBABufferInternalSizedFormat(Es, us);
          this._bindTextureDirectly(Ks, ws, !0), this._unpackFlipY(void 0 === ns || !!ns), this._doNotHandleContextLost || (ws._bufferView = Gs, ws.format = us, ws.invertY = ns, ws._compression = cs), ws.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), cs && Gs ? this._gl.compressedTexImage3D(Ks, 0, this.getCaps().s3tc[cs], ws.width, ws.height, ws.depth, 0, Gs) : this._gl.texImage3D(Ks, 0, Zs, ws.width, ws.height, ws.depth, 0, os, bs, Gs), ws.generateMipMaps && this._gl.generateMipmap(Ks), this._bindTextureDirectly(Ks, null), ws.isReady = !0
        }
      }
      os || (os = !0, ns.ThinEngine.prototype.updateRawTexture = function(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!ss) return;
        const Ks = this._getRGBABufferInternalSizedFormat(cs, Gs, Es),
          bs = this._getInternalFormat(Gs),
          os = this._getWebGLTextureType(cs);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === us || !!us), this._doNotHandleContextLost || (ss._bufferView = ws, ss.format = Gs, ss.type = cs, ss.invertY = us, ss._compression = ns), ss.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), ns && ws ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[ns], ss.width, ss.height, 0, ws) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, Ks, ss.width, ss.height, 0, bs, os, ws), ss.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), ss.isReady = !0
      }, ns.ThinEngine.prototype.createRawTexture = function(ss, ws, Gs, us, ns, cs, Ks) {
        let bs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          os = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Zs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Us = new Es.d(this, 3);
        Us.baseWidth = ws, Us.baseHeight = Gs, Us.width = ws, Us.height = Gs, Us.format = us, Us.generateMipMaps = ns, Us.samplingMode = Ks, Us.invertY = cs, Us._compression = bs, Us.type = os, Us._useSRGBBuffer = this._getUseSRGBBuffer(Zs, !ns), this._doNotHandleContextLost || (Us._bufferView = ss), this.updateRawTexture(Us, ss, us, cs, bs, os, Us._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, Us, !0);
        const Ps = this._getSamplingParameters(Ks, ns);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, Ps.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, Ps.min), ns && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(Us), Us
      }, ns.ThinEngine.prototype.createRawCubeTexture = function(ss, ws, Gs, us, ns, cs, os) {
        let Zs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const Us = this._gl,
          Ps = new Es.d(this, 8);
        Ps.isCube = !0, Ps.format = Gs, Ps.type = us, this._doNotHandleContextLost || (Ps._bufferViewArray = ss);
        const xs = this._getWebGLTextureType(us);
        let qs = this._getInternalFormat(Gs);
        qs === Us.RGB && (qs = Us.RGBA), xs !== Us.FLOAT || this._caps.textureFloatLinearFiltering ? xs !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? xs !== Us.FLOAT || this._caps.textureFloatRender ? xs !== Us.HALF_FLOAT || this._caps.colorBufferFloat || (ns = !1, Ks.c.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (ns = !1, Ks.c.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (ns = !1, os = 1, Ks.c.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (ns = !1, os = 1, Ks.c.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const ks = ws,
          Qs = ks;
        Ps.width = ks, Ps.height = Qs, Ps.invertY = cs, Ps._compression = Zs;
        if (!this.needPOTTextures || (0, bs.h)(Ps.width) && (0, bs.h)(Ps.height) || (ns = !1), ss) this.updateRawCubeTexture(Ps, ss, Gs, us, cs, Zs);
        else {
          const ss = this._getRGBABufferInternalSizedFormat(us),
            ws = 0;
          this._bindTextureDirectly(Us.TEXTURE_CUBE_MAP, Ps, !0);
          for (let Gs = 0; Gs < 6; Gs++) Zs ? Us.compressedTexImage2D(Us.TEXTURE_CUBE_MAP_POSITIVE_X + Gs, ws, this.getCaps().s3tc[Zs], Ps.width, Ps.height, 0, void 0) : Us.texImage2D(Us.TEXTURE_CUBE_MAP_POSITIVE_X + Gs, ws, ss, Ps.width, Ps.height, 0, qs, xs, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, Ps, !0), ss && ns && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const Ms = this._getSamplingParameters(os, ns);
        return Us.texParameteri(Us.TEXTURE_CUBE_MAP, Us.TEXTURE_MAG_FILTER, Ms.mag), Us.texParameteri(Us.TEXTURE_CUBE_MAP, Us.TEXTURE_MIN_FILTER, Ms.min), Us.texParameteri(Us.TEXTURE_CUBE_MAP, Us.TEXTURE_WRAP_S, Us.CLAMP_TO_EDGE), Us.texParameteri(Us.TEXTURE_CUBE_MAP, Us.TEXTURE_WRAP_T, Us.CLAMP_TO_EDGE), this._bindTextureDirectly(Us.TEXTURE_CUBE_MAP, null), Ps.generateMipMaps = ns, Ps.samplingMode = os, Ps.isReady = !0, Ps
      }, ns.ThinEngine.prototype.updateRawCubeTexture = function(ws, Gs, us, ns, cs) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        ws._bufferViewArray = Gs, ws.format = us, ws.type = ns, ws.invertY = cs, ws._compression = Es;
        const os = this._gl,
          Zs = this._getWebGLTextureType(ns);
        let Us = this._getInternalFormat(us);
        const Ps = this._getRGBABufferInternalSizedFormat(ns);
        let xs = !1;
        Us === os.RGB && (Us = os.RGBA, xs = !0), this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, ws, !0), this._unpackFlipY(void 0 === cs || !!cs), ws.width % 4 !== 0 && os.pixelStorei(os.UNPACK_ALIGNMENT, 1);
        for (let bs = 0; bs < 6; bs++) {
          let us = Gs[bs];
          Es ? os.compressedTexImage2D(os.TEXTURE_CUBE_MAP_POSITIVE_X + bs, Ks, this.getCaps().s3tc[Es], ws.width, ws.height, 0, us) : (xs && (us = ss(us, ws.width, ws.height, ns)), os.texImage2D(os.TEXTURE_CUBE_MAP_POSITIVE_X + bs, Ks, Ps, ws.width, ws.height, 0, Us, Zs, us))
        }(!this.needPOTTextures || (0, bs.h)(ws.width) && (0, bs.h)(ws.height)) && ws.generateMipMaps && 0 === Ks && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), ws.isReady = !0
      }, ns.ThinEngine.prototype.createRawCubeTextureFromUrl = function(ws, Gs, us, ns, cs, Es, Ks, bs) {
        let os = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Zs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Us = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          Ps = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const xs = this._gl,
          qs = this.createRawCubeTexture(null, us, ns, cs, !Es, Ps, Us, null);
        Gs?.addPendingData(qs), qs.url = ws, qs.isReady = !1, this._internalTexturesCache.push(qs);
        const ks = (ss, ws) => {
            Gs?.removePendingData(qs), Zs && Zs(ss ? ss.status + " " + ss.statusText : "Failed to parse texture data", ws)
          },
          Qs = async ws => {
            if (!qs._hardwareTexture) return;
            const us = Ks(ws);
            if (!us) return;
            const Es = us instanceof Promise ? await us : us,
              Zs = qs.width;
            if (bs) {
              const ws = this._getWebGLTextureType(cs);
              let Gs = this._getInternalFormat(ns);
              const us = this._getRGBABufferInternalSizedFormat(cs);
              let Ks = !1;
              Gs === xs.RGB && (Gs = xs.RGBA, Ks = !0), this._bindTextureDirectly(xs.TEXTURE_CUBE_MAP, qs, !0), this._unpackFlipY(!1);
              const os = bs(Es);
              for (let ns = 0; ns < os.length; ns++) {
                const Es = Zs >> ns;
                for (let bs = 0; bs < 6; bs++) {
                  let Zs = os[ns][bs];
                  Ks && (Zs = ss(Zs, Es, Es, cs)), xs.texImage2D(bs, ns, us, Es, Es, 0, Gs, ws, Zs)
                }
              }
              this._bindTextureDirectly(xs.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(qs, Es, ns, cs, Ps);
            qs.isReady = !0, Gs?.removePendingData(qs), qs.onLoadedObservable.notifyObservers(qs), qs.onLoadedObservable.clear(), os && os()
          };
        return this._loadFile(ws, (ss => {
          Qs(ss).catch((ss => {
            ks(void 0, ss)
          }))
        }), void 0, Gs?.offlineProvider, !0, ks), qs
      }, ns.ThinEngine.prototype.createRawTexture2DArray = ws(!1), ns.ThinEngine.prototype.createRawTexture3D = ws(!0), ns.ThinEngine.prototype.updateRawTexture2DArray = Gs(!1), ns.ThinEngine.prototype.updateRawTexture3D = Gs(!0))
    }();
    var Zs = Gs(44389);
    let Us = !1;
    Us || (Us = !0, ns.ThinEngine.prototype._readTexturePixelsSync = function(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Es = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Ks = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        os = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const Us = this._gl;
      if (!Us) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const ss = Us.createFramebuffer();
        if (!ss) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = ss
      }
      Us.bindFramebuffer(Us.FRAMEBUFFER, this._dummyFramebuffer), us > -1 && (ss.is2DArray || ss.is3D) ? Us.framebufferTextureLayer(Us.FRAMEBUFFER, Us.COLOR_ATTACHMENT0, ss._hardwareTexture?.underlyingResource, ns, us) : us > -1 ? Us.framebufferTexture2D(Us.FRAMEBUFFER, Us.COLOR_ATTACHMENT0, Us.TEXTURE_CUBE_MAP_POSITIVE_X + us, ss._hardwareTexture?.underlyingResource, ns) : Us.framebufferTexture2D(Us.FRAMEBUFFER, Us.COLOR_ATTACHMENT0, Us.TEXTURE_2D, ss._hardwareTexture?.underlyingResource, ns);
      let Ps = void 0 !== ss.type ? this._getWebGLTextureType(ss.type) : Us.UNSIGNED_BYTE;
      return Ks ? cs || (cs = (0, Zs.m)(ss.type, 4 * ws * Gs)) : Ps === Us.UNSIGNED_BYTE ? (cs || (cs = new Uint8Array(4 * ws * Gs)), Ps = Us.UNSIGNED_BYTE) : (cs || (cs = new Float32Array(4 * ws * Gs)), Ps = Us.FLOAT), Es && this.flushFramebuffer(), Us.readPixels(bs, os, ws, Gs, Us.RGBA, Ps, cs), Us.bindFramebuffer(Us.FRAMEBUFFER, this._currentFramebuffer), cs
    }, ns.ThinEngine.prototype._readTexturePixels = function(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Es = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Ks = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        bs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        os = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os))
    }), (0, Gs(44483).c)();
    let Ps = !1;
    Ps || (Ps = !0, ns.ThinEngine.prototype._createDepthStencilCubeTexture = function(ss, ws) {
      const Gs = new Es.d(this, 12);
      if (Gs.isCube = !0, 1 === this.Fx) return Ks.c.Error("Depth cube texture is not supported by WebGL 1."), Gs;
      const us = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...ws
        },
        ns = this._gl;
      this._bindTextureDirectly(ns.TEXTURE_CUBE_MAP, Gs, !0), this._setupDepthStencilTexture(Gs, ss, us.bilinearFiltering, us.comparisonFunction);
      for (let cs = 0; cs < 6; cs++) us.generateStencil ? ns.texImage2D(ns.TEXTURE_CUBE_MAP_POSITIVE_X + cs, 0, ns.DEPTH24_STENCIL8, ss, ss, 0, ns.DEPTH_STENCIL, ns.UNSIGNED_INT_24_8, null) : ns.texImage2D(ns.TEXTURE_CUBE_MAP_POSITIVE_X + cs, 0, ns.DEPTH_COMPONENT24, ss, ss, 0, ns.DEPTH_COMPONENT, ns.UNSIGNED_INT, null);
      return this._bindTextureDirectly(ns.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(Gs), Gs
    }, ns.ThinEngine.prototype._setCubeMapTextureParams = function(ss, ws, Gs) {
      const us = this._gl;
      us.texParameteri(us.TEXTURE_CUBE_MAP, us.TEXTURE_MAG_FILTER, us.LINEAR), us.texParameteri(us.TEXTURE_CUBE_MAP, us.TEXTURE_MIN_FILTER, ws ? us.LINEAR_MIPMAP_LINEAR : us.LINEAR), us.texParameteri(us.TEXTURE_CUBE_MAP, us.TEXTURE_WRAP_S, us.CLAMP_TO_EDGE), us.texParameteri(us.TEXTURE_CUBE_MAP, us.TEXTURE_WRAP_T, us.CLAMP_TO_EDGE), ss.samplingMode = ws ? 3 : 2, ws && this.getCaps().textureMaxLevel && void 0 !== Gs && Gs > 0 && (us.texParameteri(us.TEXTURE_CUBE_MAP, us.TEXTURE_MAX_LEVEL, Gs), ss._maxLodLevel = Gs), this._bindTextureDirectly(us.TEXTURE_CUBE_MAP, null)
    }, ns.ThinEngine.prototype.createCubeTexture = function(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Es = arguments.length > 6 ? arguments[6] : void 0,
        os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Us = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        Ps = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        xs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        qs = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        ks = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const Qs = this._gl;
      return this.createCubeTextureBase(ss, ws, Gs, !!us, ns, cs, Es, os, Zs, Us, Ps, xs, (ss => this._bindTextureDirectly(Qs.TEXTURE_CUBE_MAP, ss, !0)), ((ss, ws) => {
        const Gs = this.needPOTTextures ? (0, bs.e)(ws[0].width, this._caps.maxCubemapTextureSize) : ws[0].width,
          cs = Gs,
          os = [Qs.TEXTURE_CUBE_MAP_POSITIVE_X, Qs.TEXTURE_CUBE_MAP_POSITIVE_Y, Qs.TEXTURE_CUBE_MAP_POSITIVE_Z, Qs.TEXTURE_CUBE_MAP_NEGATIVE_X, Qs.TEXTURE_CUBE_MAP_NEGATIVE_Y, Qs.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(Qs.TEXTURE_CUBE_MAP, ss, !0), this._unpackFlipY(!1);
        const Zs = Es ? this._getInternalFormat(Es, ss._useSRGBBuffer) : ss._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : Qs.RGBA;
        let Us = Es ? this._getInternalFormat(Es) : Qs.RGBA;
        ss._useSRGBBuffer && 1 === this.Fx && (Us = Zs);
        for (let us = 0; us < os.length; us++)
          if (ws[us].width !== Gs || ws[us].height !== cs) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Ks.c.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = Gs, this._workingCanvas.height = cs, this._workingContext.drawImage(ws[us], 0, 0, ws[us].width, ws[us].height, 0, 0, Gs, cs), Qs.texImage2D(os[us], 0, Zs, Us, Qs.UNSIGNED_BYTE, this._workingCanvas)
          } else Qs.texImage2D(os[us], 0, Zs, Us, Qs.UNSIGNED_BYTE, ws[us]);
        us || Qs.generateMipmap(Qs.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(ss, !us), ss.width = Gs, ss.height = cs, ss.isReady = !0, Es && (ss.format = Es), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear(), ns && ns()
      }), !!qs, ks)
    }, ns.ThinEngine.prototype.generateMipMapsForCubemap = function(ss) {
      let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss.generateMipMaps) {
        const Gs = this._gl;
        this._bindTextureDirectly(Gs.TEXTURE_CUBE_MAP, ss, !0), Gs.generateMipmap(Gs.TEXTURE_CUBE_MAP), ws && this._bindTextureDirectly(Gs.TEXTURE_CUBE_MAP, null)
      }
    });
    Gs(44488);
    let xs = !1;
    xs || (xs = !0, ns.ThinEngine.prototype.setDepthStencilTexture = function(ss, ws, Gs, us) {
      void 0 !== ss && (ws && (this._boundUniforms[ss] = ws), Gs && Gs.depthStencilTexture ? this._setTexture(ss, Gs, !1, !0, us) : this._setTexture(ss, null, void 0, void 0, us))
    });
    let qs = !1;
    qs || (qs = !0, ns.ThinEngine.prototype.createRenderTargetCubeTexture = function(ss, ws) {
      const Gs = this._createHardwareRenderTargetWrapper(!1, !0, ss),
        us = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...ws
        };
      us.generateStencilBuffer = us.generateDepthBuffer && us.generateStencilBuffer, (1 !== us.type || this._caps.textureFloatLinearFiltering) && (2 !== us.type || this._caps.textureHalfFloatLinearFiltering) || (us.samplingMode = 1);
      const ns = this._gl,
        cs = new Es.d(this, 5);
      this._bindTextureDirectly(ns.TEXTURE_CUBE_MAP, cs, !0);
      const bs = this._getSamplingParameters(us.samplingMode, us.generateMipMaps);
      1 !== us.type || this._caps.textureFloat || (us.type = 0, Ks.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), ns.texParameteri(ns.TEXTURE_CUBE_MAP, ns.TEXTURE_MAG_FILTER, bs.mag), ns.texParameteri(ns.TEXTURE_CUBE_MAP, ns.TEXTURE_MIN_FILTER, bs.min), ns.texParameteri(ns.TEXTURE_CUBE_MAP, ns.TEXTURE_WRAP_S, ns.CLAMP_TO_EDGE), ns.texParameteri(ns.TEXTURE_CUBE_MAP, ns.TEXTURE_WRAP_T, ns.CLAMP_TO_EDGE);
      for (let Es = 0; Es < 6; Es++) ns.texImage2D(ns.TEXTURE_CUBE_MAP_POSITIVE_X + Es, 0, this._getRGBABufferInternalSizedFormat(us.type, us.format), ss, ss, 0, this._getInternalFormat(us.format), this._getWebGLTextureType(us.type), null);
      const os = ns.createFramebuffer();
      return this._bindUnboundFramebuffer(os), Gs._depthStencilBuffer = this._setupFramebufferDepthAttachments(us.generateStencilBuffer, us.generateDepthBuffer, ss, ss), us.generateMipMaps && ns.generateMipmap(ns.TEXTURE_CUBE_MAP), this._bindTextureDirectly(ns.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), Gs._framebuffer = os, Gs._generateDepthBuffer = us.generateDepthBuffer, Gs._generateStencilBuffer = us.generateStencilBuffer, cs.width = ss, cs.height = ss, cs.isReady = !0, cs.isCube = !0, cs.samples = 1, cs.generateMipMaps = us.generateMipMaps, cs.samplingMode = us.samplingMode, cs.type = us.type, cs.format = us.format, this._internalTexturesCache.push(cs), Gs.setTextures(cs), Gs
    });
    var ks = Gs(44502),
      Qs = Gs(44504);
    let Ms = !1;
    Ms || (Ms = !0, ns.ThinEngine.prototype.createPrefilteredCubeTexture = function(ss, ws, us, ns) {
      let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        os = arguments.length > 6 ? arguments[6] : void 0,
        Zs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Us = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        Ps = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(ss, ws, null, !1, (async ss => {
        if (!ss) return void(cs && cs(null));
        const bs = ss.texture;
        if (Us ? ss.info.sphericalPolynomial && (bs._sphericalPolynomial = ss.info.sphericalPolynomial) : bs._sphericalPolynomial = bs._sphericalPolynomial ?? new ks.e, bs._source = 9, this.getCaps().textureLOD) return void(cs && cs(bs));
        const os = this._gl,
          Zs = ss.width;
        if (!Zs) return;
        const {
          DDSTools: Ps
        } = await Gs.e(672).then((() => Gs(57649))), xs = [];
        for (let Gs = 0; Gs < 3; Gs++) {
          const cs = 1 - Gs / 2,
            Us = ns,
            qs = Math.log2(Zs) * us + ns,
            ks = Us + (qs - Us) * cs,
            Ms = Math.round(Math.min(Math.max(ks, 0), qs)),
            ls = new Es.d(this, 2);
          if (ls.type = bs.type, ls.format = bs.format, ls.width = Math.pow(2, Math.max(Math.log2(Zs) - Ms, 0)), ls.height = ls.width, ls.isCube = !0, ls._cachedWrapU = 0, ls._cachedWrapV = 0, this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, ls, !0), ls.samplingMode = 2, os.texParameteri(os.TEXTURE_CUBE_MAP, os.TEXTURE_MAG_FILTER, os.LINEAR), os.texParameteri(os.TEXTURE_CUBE_MAP, os.TEXTURE_MIN_FILTER, os.LINEAR), os.texParameteri(os.TEXTURE_CUBE_MAP, os.TEXTURE_WRAP_S, os.CLAMP_TO_EDGE), os.texParameteri(os.TEXTURE_CUBE_MAP, os.TEXTURE_WRAP_T, os.CLAMP_TO_EDGE), ss.isDDS) {
            const ws = ss.info,
              Gs = ss.data;
            this._unpackFlipY(ws.isCompressed), Ps.UploadDDSLevels(this, ls, Gs, ws, !0, 6, Ms)
          } else Ks.c.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, null);
          const Cs = new Qs.d(ws);
          Cs._isCube = !0, Cs._texture = ls, ls.isReady = !0, xs.push(Cs)
        }
        bs._lodTextureHigh = xs[2], bs._lodTextureMid = xs[1], bs._lodTextureLow = xs[0], cs && cs(bs)
      }), bs, os, Zs, Us, us, ns, null, void 0, !1, Ps)
    });
    var ls = Gs(44425);
    let Cs = !1;
    Cs || (Cs = !0, ns.ThinEngine.prototype.createUniformBuffer = function(ss, ws) {
      const Gs = this._gl.createBuffer();
      if (!Gs) throw new Error("Unable to create uniform buffer");
      const us = new ls.c(Gs);
      return this.bindUniformBuffer(us), ss instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ss, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ss), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), us.references = 1, us
    }, ns.ThinEngine.prototype.createDynamicUniformBuffer = function(ss, ws) {
      const Gs = this._gl.createBuffer();
      if (!Gs) throw new Error("Unable to create dynamic uniform buffer");
      const us = new ls.c(Gs);
      return this.bindUniformBuffer(us), ss instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ss, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ss), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), us.references = 1, us
    }, ns.ThinEngine.prototype.updateUniformBuffer = function(ss, ws, Gs, us) {
      this.bindUniformBuffer(ss), void 0 === Gs && (Gs = 0), void 0 === us ? ws instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, Gs, ws) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, Gs, new Float32Array(ws)) : ws instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, ws.subarray(Gs, Gs + us)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(ws).subarray(Gs, Gs + us)), this.bindUniformBuffer(null)
    }, ns.ThinEngine.prototype.bindUniformBuffer = function(ss) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, ss ? ss.underlyingResource : null)
    }, ns.ThinEngine.prototype.bindUniformBufferBase = function(ss, ws, Gs) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, ws, ss ? ss.underlyingResource : null)
    }, ns.ThinEngine.prototype.bindUniformBlock = function(ss, ws, Gs) {
      const us = ss.program,
        ns = this._gl.getUniformBlockIndex(us, ws);
      4294967295 !== ns && this._gl.uniformBlockBinding(us, ns, Gs)
    });
    var ms = Gs(44384),
      gs = Gs(44402);
    let rs = !1;
    rs || (rs = !0, gs.c.prototype.displayLoadingUI = function() {
      if (!(0, ms.i)()) return;
      const ss = this.loadingScreen;
      ss && ss.displayLoadingUI()
    }, gs.c.prototype.hideLoadingUI = function() {
      if (!(0, ms.i)()) return;
      const ss = this._loadingScreen;
      ss && ss.hideLoadingUI()
    }, Object.defineProperty(gs.c.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = gs.c.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(ss) {
        this._loadingScreen = ss
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(gs.c.prototype, "loadingUIText", {
      set: function(ss) {
        this.loadingScreen.loadingUIText = ss
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(gs.c.prototype, "loadingUIBackgroundColor", {
      set: function(ss) {
        this.loadingScreen.loadingUIBackgroundColor = ss
      },
      enumerable: !0,
      configurable: !0
    })), (0, Gs(44458).d)();
    let Ds = !1;
    Ds || (Ds = !0, gs.c.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, gs.c.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, gs.c.prototype.setDepthFunction = function(ss) {
      this._depthCullingState.depthFunc = ss
    }, gs.c.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, gs.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, gs.c.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, gs.c.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, gs.c.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, gs.c.prototype.setDepthWrite = function(ss) {
      this._depthCullingState.depthMask = ss
    }, gs.c.prototype.setAlphaConstants = function(ss, ws, Gs, us) {
      this._alphaState.setAlphaBlendConstants(ss, ws, Gs, us)
    }, gs.c.prototype.getAlphaMode = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[ss]
    }, gs.c.prototype.getAlphaEquation = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[ss]
    });
    let ys = !1;
    ys || (ys = !0, gs.c.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, gs.c.prototype.setStencilBuffer = function(ss) {
      this._stencilState.stencilTest = ss
    }, gs.c.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, gs.c.prototype.setStencilMask = function(ss) {
      this._stencilState.stencilMask = ss
    }, gs.c.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, gs.c.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, gs.c.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, gs.c.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, gs.c.prototype.setStencilFunction = function(ss) {
      this._stencilState.stencilFunc = ss
    }, gs.c.prototype.setStencilBackFunction = function(ss) {
      this._stencilState.stencilBackFunc = ss
    }, gs.c.prototype.setStencilFunctionReference = function(ss) {
      this._stencilState.stencilFuncRef = ss
    }, gs.c.prototype.setStencilFunctionMask = function(ss) {
      this._stencilState.stencilFuncMask = ss
    }, gs.c.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, gs.c.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, gs.c.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, gs.c.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, gs.c.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, gs.c.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, gs.c.prototype.setStencilOperationFail = function(ss) {
      this._stencilState.stencilOpStencilFail = ss
    }, gs.c.prototype.setStencilBackOperationFail = function(ss) {
      this._stencilState.stencilBackOpStencilFail = ss
    }, gs.c.prototype.setStencilOperationDepthFail = function(ss) {
      this._stencilState.stencilOpDepthFail = ss
    }, gs.c.prototype.setStencilBackOperationDepthFail = function(ss) {
      this._stencilState.stencilBackOpDepthFail = ss
    }, gs.c.prototype.setStencilOperationPass = function(ss) {
      this._stencilState.stencilOpStencilDepthPass = ss
    }, gs.c.prototype.setStencilBackOperationPass = function(ss) {
      this._stencilState.stencilBackOpStencilDepthPass = ss
    }, gs.c.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, gs.c.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    Gs(44544);
    let Fs = !1;
    Fs || (Fs = !0, gs.c.prototype.createDepthStencilTexture = function(ss, ws, Gs) {
      if (ws.isCube) {
        const Gs = ss.width || ss;
        return this._createDepthStencilCubeTexture(Gs, ws)
      }
      return this._createDepthStencilTexture(ss, ws, Gs)
    });
    Gs(44547), Gs(44580);
    let zs = !1;
    zs || (zs = !0, ns.ThinEngine.prototype.enableScissor = function(ss, ws, Gs, us) {
      const ns = this._gl;
      ns.enable(ns.SCISSOR_TEST), ns.scissor(ss, ws, Gs, us)
    }, ns.ThinEngine.prototype.disableScissor = function() {
      const ss = this._gl;
      ss.disable(ss.SCISSOR_TEST)
    })
  },
  44353: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => gs
    });
    var us = Gs(44356),
      ns = Gs(41116),
      cs = Gs(44363),
      Es = Gs(44411);
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new bs(ss)
      }
      sampleFrame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.d.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const ws = ss - this._lastFrameTimeMs;
            this._rollingFrameTime.add(ws)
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
    class bs {
      constructor(ss) {
        this._samples = new Array(ss), this.reset()
      }
      add(ss) {
        let ws;
        if (this.isSaturated()) {
          const ss = this._samples[this._pos];
          ws = ss - this.average, this.average -= ws / (this._sampleCount - 1), this._m2 -= ws * (ss - this.average)
        } else this._sampleCount++;
        ws = ss - this.average, this.average += ws / this._sampleCount, this._m2 += ws * (ss - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ss, this._pos++, this._pos %= this._samples.length
      }
      history(ss) {
        if (ss >= this._sampleCount || ss >= this._samples.length) return 0;
        const ws = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(ws - ss)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(ss) {
        const ws = this._samples.length;
        return (ss % ws + ws) % ws
      }
    }
    var os = Gs(44425),
      Zs = Gs(42727),
      Us = Gs(44438),
      Ps = Gs(44402),
      xs = Gs(44384);

    function qs(ss) {
      const ws = function(ss) {
        if (!(0, xs.f)() || !document.body) return null;
        const ws = document.createElement("span");
        ws.textContent = "Hg", ws.style.font = ss;
        const Gs = document.createElement("div");
        Gs.style.display = "inline-block", Gs.style.width = "1px", Gs.style.height = "0px", Gs.style.verticalAlign = "bottom";
        const us = document.createElement("div");
        let ns, cs;
        us.style.whiteSpace = "nowrap", us.appendChild(ws), us.appendChild(Gs), document.body.appendChild(us);
        try {
          cs = Gs.getBoundingClientRect().top - ws.getBoundingClientRect().top, Gs.style.verticalAlign = "baseline", ns = Gs.getBoundingClientRect().top - ws.getBoundingClientRect().top
        } finally {
          document.body.removeChild(us)
        }
        const Es = {
          ascent: ns,
          height: cs,
          descent: cs - ns
        };
        return ks(Es) ? Es : null
      }(ss);
      if (ws) return ws;
      const Gs = function(ss) {
        let ws = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? ws = new OffscreenCanvas(64, 64) : (0, xs.f)() && "function" === typeof document.createElement && (ws = document.createElement("canvas"), ws.width = 64, ws.height = 64);
          const Gs = ws?.getContext("2d");
          if (!Gs) return null;
          Gs.font = ss;
          const us = Gs.measureText("Hg"),
            ns = Number(us.actualBoundingBoxAscent ?? us.fontBoundingBoxAscent),
            cs = Number(us.actualBoundingBoxDescent ?? us.fontBoundingBoxDescent),
            Es = {
              ascent: ns,
              height: ns + cs,
              descent: cs
            };
          return ks(Es) ? Es : null
        } catch {
          return null
        } finally {
          const ss = ws;
          "function" === typeof ss?.dispose && ss.dispose()
        }
      }(ss);
      return Gs || function(ss) {
        const ws = Math.max(1, function(ss) {
            const ws = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(ss || ""));
            return ws ? Number(ws[1]) : 16
          }(ss)),
          Gs = .8 * ws,
          us = .2 * ws;
        return {
          ascent: Gs,
          height: Gs + us,
          descent: us
        }
      }(ss)
    }

    function ks(ss) {
      return Number.isFinite(ss.ascent) && Number.isFinite(ss.height) && Number.isFinite(ss.descent) && ss.height > 0
    }

    function Qs(ss) {
      if (ss.requestPointerLock) {
        const ws = ss.requestPointerLock();
        ws instanceof Promise ? ws.then((() => {
          ss.focus()
        })).catch((() => {})) : ss.focus()
      }
    }
    var Ms = Gs(44454),
      ls = Gs(44398),
      Cs = Gs(44458),
      ms = Gs(44466);
    class gs extends cs.ThinEngine {
      static get NpmPackage() {
        return Ps.c.NpmPackage
      }
      static get Version() {
        return Ps.c.Version
      }
      static get Instances() {
        return ns.c.Instances
      }
      static get LastCreatedEngine() {
        return ns.c.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return ns.c.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(ss) {
        return Ps.c.DefaultLoadingScreenFactory(ss)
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
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, Cs.d)(), (0, ms.d)(), super(ss, ws, Gs, us), this._performanceMonitor = new Ks, this._drawCalls = new Ms.b, ss && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(ss) {
        super._sharedInit(ss),
          function(ss, ws, Gs) {
            ss._onCanvasFocus = () => {
              ss.onCanvasFocusObservable.notifyObservers(ss)
            }, ss._onCanvasBlur = () => {
              ss.onCanvasBlurObservable.notifyObservers(ss)
            }, ss._onCanvasContextMenu = ws => {
              ss.disableContextMenu && ws.preventDefault()
            }, ws.addEventListener("focus", ss._onCanvasFocus), ws.addEventListener("blur", ss._onCanvasBlur), ws.addEventListener("contextmenu", ss._onCanvasContextMenu), ss._onBlur = () => {
              ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.disable(), ss._windowIsBackground = !0
            }, ss._onFocus = () => {
              ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.enable(), ss._windowIsBackground = !1
            }, ss._onCanvasPointerOut = Gs => {
              document.elementFromPoint(Gs.clientX, Gs.clientY) !== ws && ss.onCanvasPointerOutObservable.notifyObservers(Gs)
            };
            const us = ss.getHostWindow();
            us && "function" === typeof us.addEventListener && (us.addEventListener("blur", ss._onBlur), us.addEventListener("focus", ss._onFocus)), ws.addEventListener("pointerout", ss._onCanvasPointerOut), Gs.doNotHandleTouchAction || function(ss) {
              ss && ss.setAttribute && (ss.setAttribute("touch-action", "none"), ss.style.touchAction = "none", ss.style.webkitTapHighlightColor = "transparent")
            }(ws), !Ps.c.audioEngine && Gs.audioEngine && Ps.c.AudioEngineFactory && (Ps.c.audioEngine = Ps.c.AudioEngineFactory(ss.getRenderingCanvas(), ss.getAudioContext(), ss.getAudioDestination())), (0, xs.f)() && (ss._onFullscreenChange = () => {
              ss.isFullscreen = !!document.fullscreenElement, ss.isFullscreen && ss._pointerLockRequested && ws && Qs(ws)
            }, document.addEventListener("fullscreenchange", ss._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", ss._onFullscreenChange, !1), ss._onPointerLockChange = () => {
              ss.isPointerLock = document.pointerLockElement === ws
            }, document.addEventListener("pointerlockchange", ss._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ss._onPointerLockChange, !1)), ss.enableOfflineSupport = void 0 !== Ps.c.OfflineProviderFactory, ss._deterministicLockstep = !!Gs.deterministicLockstep, ss._lockstepMaxSteps = Gs.lockstepMaxSteps || 0, ss._timeStep = Gs.timeStep || 1 / 60
          }(this, ss, this._creationOptions)
      }
      resizeImageBitmap(ss, ws, Gs) {
        return function(ss, ws, Gs, us) {
          const ns = ss.createCanvas(Gs, us).getContext("2d");
          if (!ns) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return ns.drawImage(ws, 0, 0), ns.getImageData(0, 0, Gs, us).data
        }(this, ss, ws, Gs)
      }
      async _createImageBitmapFromSource(ss, ws) {
        return await async function(ss, ws, Gs) {
          return await new Promise(((us, ns) => {
            const cs = new Image;
            cs.onload = () => {
              cs.decode().then((() => {
                ss.createImageBitmap(cs, Gs).then((ss => {
                  us(ss)
                }))
              }))
            }, cs.onerror = () => {
              ns(`Error loading image ${cs.src}`)
            }, cs.src = ws
          }))
        }(this, ss, ws)
      }
      switchFullscreen(ss) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(ss)
      }
      enterFullscreen(ss) {
        this.isFullscreen || (this._pointerLockRequested = ss, this._renderingCanvas && function(ss) {
          const ws = ss.requestFullscreen || ss.webkitRequestFullscreen;
          ws && ws.call(ss)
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
      setDirectViewport(ss, ws, Gs, us) {
        const ns = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(ss, ws, Gs, us), ns
      }
      scissorClear(ss, ws, Gs, us, ns) {
        this.enableScissor(ss, ws, Gs, us), this.clear(ns, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(ss) {
        const ws = this._gl.getAttachedShaders(ss);
        return ws ? this._gl.getShaderSource(ws[0]) : null
      }
      getFragmentShaderSource(ss) {
        const ws = this._gl.getAttachedShaders(ss);
        return ws ? this._gl.getShaderSource(ws[1]) : null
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
        return qs(ss)
      }
      enterPointerlock() {
        this._renderingCanvas && Qs(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      lF() {
        this._measureFps(), super.lF()
      }
      _deletePipelineContext(ss) {
        const ws = ss;
        ws && ws.program && ws.transformFeedback && (this.deleteTransformFeedback(ws.transformFeedback), ws.transformFeedback = null), super._deletePipelineContext(ss)
      }
      createShaderProgram(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        ns = ns || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const Es = super.createShaderProgram(ss, ws, Gs, us, ns, cs);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), Es
      }
      _createShaderProgram(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const cs = us.createProgram();
        if (ss.program = cs, !cs) throw new Error("Unable to create program");
        if (us.attachShader(cs, ws), us.attachShader(cs, Gs), this.Fx > 1 && ns) {
          const ws = this.createTransformFeedback();
          this.bindTransformFeedback(ws), this.setTranformFeedbackVaryings(cs, ns), ss.transformFeedback = ws
        }
        return us.linkProgram(cs), this.Fx > 1 && ns && this.bindTransformFeedback(null), ss.context = us, ss.vertexShader = ws, ss.fragmentShader = Gs, ss.isParallelCompiled || this._finalizePipelineContext(ss), cs
      }
      _releaseTexture(ss) {
        super._releaseTexture(ss)
      }
      _releaseRenderTargetWrapper(ss) {
        super._releaseRenderTargetWrapper(ss);
        for (const ws of this.scenes) {
          for (const Gs of ws.postProcesses) Gs._outputTexture === ss && (Gs._outputTexture = null);
          for (const Gs of ws.cameras)
            for (const ws of Gs._postProcesses) ws && ws._outputTexture === ss && (ws._outputTexture = null)
        }
      }
      _rescaleTexture(ss, ws, Gs, us, ns) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const cs = this.createRenderTargetTexture({
          width: ws.width,
          height: ws.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && gs._RescalePostProcessFactory && (this._rescalePostProcess = gs._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const Es = () => {
              this._rescalePostProcess.onApply = function(ws) {
                ws._bindTexture("textureSampler", ss)
              };
              let Es = Gs;
              Es || (Es = this.scenes[this.scenes.length - 1]), Es.postProcessManager.directRender([this._rescalePostProcess], cs, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, ws, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, us, 0, 0, ws.width, ws.height, 0), this.unBindFramebuffer(cs), cs.dispose(), ns && ns()
            },
            Ks = this._rescalePostProcess.getEffect();
          Ks ? Ks.executeWhenCompiled(Es) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((ss => {
            ss.executeWhenCompiled(Es)
          }))
        }
      }
      wrapWebGLTexture(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Es = new Us.e(ss, this._gl),
          Ks = new us.d(this, 15, !0);
        return Ks._hardwareTexture = Es, Ks.baseWidth = ns, Ks.baseHeight = cs, Ks.width = ns, Ks.height = cs, Ks.isReady = !0, Ks.useMipMaps = ws, this.updateTextureSamplingMode(Gs, Ks), Ks
      }
      updateWrappedWebGLTexture(ss, ws) {
        if (15 !== ss.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const us of this._renderTargetWrapperCache)
          if (us.textures?.includes(ss)) {
            if (us.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (us._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } ss._hardwareTexture = new Us.e(ws, this._gl), ss.isReady = !0, ss._cachedCoordinatesMode = null, ss._cachedWrapU = null, ss._cachedWrapV = null, ss._cachedWrapR = null, ss._cachedAnisotropicFilteringLevel = null;
        for (const us in this._boundTexturesCache) this._boundTexturesCache[us] === ss && (this._boundTexturesCache[us] = null);
        this.updateTextureSamplingMode(ss.samplingMode, ss);
        const Gs = this._gl;
        for (const us of this._renderTargetWrapperCache) {
          if (us.texture !== ss) continue;
          const ns = us,
            cs = us.samples,
            Es = cs > 1;
          ns._framebuffer && Gs.deleteFramebuffer(ns._framebuffer), !Es && ns._depthStencilBuffer && (Gs.deleteRenderbuffer(ns._depthStencilBuffer), ns._depthStencilBuffer = null);
          const Ks = this._currentFramebuffer,
            bs = Gs.createFramebuffer();
          this._bindUnboundFramebuffer(bs), Gs.framebufferTexture2D(Gs.FRAMEBUFFER, Gs.COLOR_ATTACHMENT0, Gs.TEXTURE_2D, ws, 0), Es || (ns._depthStencilBuffer = this._setupFramebufferDepthAttachments(us._generateStencilBuffer, us._generateDepthBuffer, us.width, us.height)), this._bindUnboundFramebuffer(Ks), ns._framebuffer = bs, Es && (us._samples = 1, this.updateRenderTargetTextureSampleCount(ns, cs))
        }
      }
      _uploadImageToTexture(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ns = this._gl,
          cs = this._getWebGLTextureType(ss.type),
          Es = this._getInternalFormat(ss.format),
          Ks = this._getRGBABufferInternalSizedFormat(ss.type, Es),
          bs = ss.isCube ? ns.TEXTURE_CUBE_MAP : ns.TEXTURE_2D;
        this._bindTextureDirectly(bs, ss, !0), this._unpackFlipY(ss.invertY);
        let os = ns.TEXTURE_2D;
        ss.isCube && (os = ns.TEXTURE_CUBE_MAP_POSITIVE_X + Gs), ns.texImage2D(os, us, Ks, Es, cs, ws), this._bindTextureDirectly(bs, null, !0)
      }
      updateTextureComparisonFunction(ss, ws) {
        if (1 === this.Fx) return void Zs.c.Error("WebGL 1 does not support texture comparison.");
        const Gs = this._gl;
        ss.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ss, !0), 0 === ws ? (Gs.texParameteri(Gs.TEXTURE_CUBE_MAP, Gs.TEXTURE_COMPARE_FUNC, 515), Gs.texParameteri(Gs.TEXTURE_CUBE_MAP, Gs.TEXTURE_COMPARE_MODE, Gs.NONE)) : (Gs.texParameteri(Gs.TEXTURE_CUBE_MAP, Gs.TEXTURE_COMPARE_FUNC, ws), Gs.texParameteri(Gs.TEXTURE_CUBE_MAP, Gs.TEXTURE_COMPARE_MODE, Gs.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), 0 === ws ? (Gs.texParameteri(Gs.TEXTURE_2D, Gs.TEXTURE_COMPARE_FUNC, 515), Gs.texParameteri(Gs.TEXTURE_2D, Gs.TEXTURE_COMPARE_MODE, Gs.NONE)) : (Gs.texParameteri(Gs.TEXTURE_2D, Gs.TEXTURE_COMPARE_FUNC, ws), Gs.texParameteri(Gs.TEXTURE_2D, Gs.TEXTURE_COMPARE_MODE, Gs.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), ss._comparisonFunction = ws
      }
      createInstancesBuffer(ss) {
        const ws = this._gl.createBuffer();
        if (!ws) throw new Error("Unable to create instance buffer");
        const Gs = new os.c(ws);
        return Gs.capacity = ss, this.bindArrayBuffer(Gs), this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, this._gl.DYNAMIC_DRAW), Gs.references = 1, Gs
      }
      deleteInstancesBuffer(ss) {
        this._gl.deleteBuffer(ss)
      }
      async _clientWaitAsync(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const us = this._gl;
        return await new Promise(((ns, cs) => {
          (0, ls.d)((() => {
            const Gs = us.clientWaitSync(ss, ws, 0);
            if (Gs == us.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return Gs != us.TIMEOUT_EXPIRED
          }), ns, cs, Gs)
        }))
      }
      _readPixelsAsync(ss, ws, Gs, us, ns, cs, Es) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const Ks = this._gl,
          bs = Ks.createBuffer();
        Ks.bindBuffer(Ks.PIXEL_PACK_BUFFER, bs), Ks.bufferData(Ks.PIXEL_PACK_BUFFER, Es.byteLength, Ks.STREAM_READ), Ks.readPixels(ss, ws, Gs, us, ns, cs, 0), Ks.bindBuffer(Ks.PIXEL_PACK_BUFFER, null);
        const os = Ks.fenceSync(Ks.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return os ? (Ks.flush(), this._clientWaitAsync(os, 0, 10).then((() => (Ks.deleteSync(os), Ks.bindBuffer(Ks.PIXEL_PACK_BUFFER, bs), Ks.getBufferSubData(Ks.PIXEL_PACK_BUFFER, 0, Es), Ks.bindBuffer(Ks.PIXEL_PACK_BUFFER, null), Ks.deleteBuffer(bs), Es)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(ss, ws) {
            1 === ns.c.Instances.length && Ps.c.audioEngine && (Ps.c.audioEngine.dispose(), Ps.c.audioEngine = null);
            const Gs = ss.getHostWindow();
            Gs && "function" === typeof Gs.removeEventListener && (Gs.removeEventListener("blur", ss._onBlur), Gs.removeEventListener("focus", ss._onFocus)), ws && (ws.removeEventListener("focus", ss._onCanvasFocus), ws.removeEventListener("blur", ss._onCanvasBlur), ws.removeEventListener("pointerout", ss._onCanvasPointerOut), ws.removeEventListener("contextmenu", ss._onCanvasContextMenu)), (0, xs.f)() && (document.removeEventListener("fullscreenchange", ss._onFullscreenChange), document.removeEventListener("mozfullscreenchange", ss._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", ss._onFullscreenChange), document.removeEventListener("msfullscreenchange", ss._onFullscreenChange), document.removeEventListener("pointerlockchange", ss._onPointerLockChange), document.removeEventListener("mspointerlockchange", ss._onPointerLockChange), document.removeEventListener("mozpointerlockchange", ss._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", ss._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    gs.ALPHA_DISABLE = 0, gs.ALPHA_ADD = 1, gs.ALPHA_COMBINE = 2, gs.ALPHA_SUBTRACT = 3, gs.ALPHA_MULTIPLY = 4, gs.ALPHA_MAXIMIZED = 5, gs.ALPHA_ONEONE = 6, gs.ALPHA_PREMULTIPLIED = 7, gs.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, gs.ALPHA_INTERPOLATE = 9, gs.ALPHA_SCREENMODE = 10, gs.DELAYLOADSTATE_NONE = 0, gs.DELAYLOADSTATE_LOADED = 1, gs.DELAYLOADSTATE_LOADING = 2, gs.DELAYLOADSTATE_NOTLOADED = 4, gs.NEVER = 512, gs.ALWAYS = 519, gs.LESS = 513, gs.EQUAL = 514, gs.LEQUAL = 515, gs.GREATER = 516, gs.GEQUAL = 518, gs.NOTEQUAL = 517, gs.KEEP = 7680, gs.REPLACE = 7681, gs.INCR = 7682, gs.DECR = 7683, gs.INVERT = 5386, gs.INCR_WRAP = 34055, gs.DECR_WRAP = 34056, gs.TEXTURE_CLAMP_ADDRESSMODE = 0, gs.TEXTURE_WRAP_ADDRESSMODE = 1, gs.TEXTURE_MIRROR_ADDRESSMODE = 2, gs.TEXTUREFORMAT_ALPHA = 0, gs.TEXTUREFORMAT_LUMINANCE = 1, gs.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, gs.TEXTUREFORMAT_RGB = 4, gs.TEXTUREFORMAT_RGBA = 5, gs.TEXTUREFORMAT_RED = 6, gs.TEXTUREFORMAT_R = 6, gs.TEXTUREFORMAT_R16_UNORM = 33322, gs.TEXTUREFORMAT_RG16_UNORM = 33324, gs.TEXTUREFORMAT_RGB16_UNORM = 32852, gs.TEXTUREFORMAT_RGBA16_UNORM = 32859, gs.TEXTUREFORMAT_R16_SNORM = 36760, gs.TEXTUREFORMAT_RG16_SNORM = 36761, gs.TEXTUREFORMAT_RGB16_SNORM = 36762, gs.TEXTUREFORMAT_RGBA16_SNORM = 36763, gs.TEXTUREFORMAT_RG = 7, gs.TEXTUREFORMAT_RED_INTEGER = 8, gs.TEXTUREFORMAT_R_INTEGER = 8, gs.TEXTUREFORMAT_RG_INTEGER = 9, gs.TEXTUREFORMAT_RGB_INTEGER = 10, gs.TEXTUREFORMAT_RGBA_INTEGER = 11, gs.TEXTURETYPE_UNSIGNED_BYTE = 0, gs.TEXTURETYPE_UNSIGNED_INT = 0, gs.TEXTURETYPE_FLOAT = 1, gs.TEXTURETYPE_HALF_FLOAT = 2, gs.TEXTURETYPE_BYTE = 3, gs.TEXTURETYPE_SHORT = 4, gs.TEXTURETYPE_UNSIGNED_SHORT = 5, gs.TEXTURETYPE_INT = 6, gs.TEXTURETYPE_UNSIGNED_INTEGER = 7, gs.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, gs.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, gs.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, gs.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, gs.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, gs.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, gs.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, gs.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, gs.TEXTURE_NEAREST_SAMPLINGMODE = 1, gs.TEXTURE_BILINEAR_SAMPLINGMODE = 2, gs.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, gs.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, gs.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, gs.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, gs.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, gs.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, gs.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, gs.TEXTURE_NEAREST_LINEAR = 7, gs.TEXTURE_NEAREST_NEAREST = 1, gs.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, gs.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, gs.TEXTURE_LINEAR_LINEAR = 2, gs.TEXTURE_LINEAR_NEAREST = 12, gs.TEXTURE_EXPLICIT_MODE = 0, gs.TEXTURE_SPHERICAL_MODE = 1, gs.TEXTURE_PLANAR_MODE = 2, gs.TEXTURE_CUBIC_MODE = 3, gs.TEXTURE_PROJECTION_MODE = 4, gs.TEXTURE_SKYBOX_MODE = 5, gs.TEXTURE_INVCUBIC_MODE = 6, gs.TEXTURE_EQUIRECTANGULAR_MODE = 7, gs.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, gs.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, gs.SCALEMODE_FLOOR = 1, gs.SCALEMODE_NEAREST = 2, gs.SCALEMODE_CEILING = 3
  },
  44494: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(44446);
    class ns {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(ss) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ss, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, ss && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, us.e)(ss.format))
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
        const ws = this._textures[ss],
          Gs = this._layerIndices?.[ss] ?? 0,
          us = this._faceIndices?.[ss] ?? 0;
        return ws.isCube ? 6 * Gs + us : ws.is3D ? 0 : Gs
      }
      get samples() {
        return this._samples
      }
      setSamples(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === ss && !Gs) return ss;
        const us = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, ss, ws) : this._engine.updateRenderTargetTextureSampleCount(this, ss);
        return this._samples = ss, us
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(ss, ws, Gs, us, ns) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = ss, this._isCube = ws, this._size = Gs, this._engine = us, this._depthStencilTexture = null, this.label = ns
      }
      setTextures(ss) {
        Array.isArray(ss) ? this._textures = ss : this._textures = ss ? [ss] : null
      }
      setTexture(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[ws] !== ss && (this._textures[ws] && Gs && this._textures[ws].dispose(), this._textures[ws] = ss)
      }
      setLayerAndFaceIndices(ss, ws) {
        this._layerIndices = ss, this._faceIndices = ws
      }
      setLayerAndFaceIndex() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== ws && ws >= 0 && (this._layerIndices[ss] = ws), void 0 !== Gs && Gs >= 0 && (this._faceIndices[ss] = Gs)
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          cs = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = Gs, this._depthStencilTextureLabel = cs, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: ws,
          comparisonFunction: ss,
          generateStencil: Gs,
          isCube: this._isCube,
          samples: us,
          depthTextureFormat: ns,
          label: cs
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
          const ws = this.textures;
          if (ws && ws.length > 0) {
            let Gs = !1,
              us = ws.length,
              ns = -1;
            const cs = ws[ws.length - 1]._source;
            14 !== cs && 12 !== cs || (Gs = !0, ns = ws[ws.length - 1].format, us--);
            const Es = [],
              Ks = [],
              bs = [],
              os = [],
              Zs = [],
              Us = [],
              Ps = [],
              xs = {};
            for (let ss = 0; ss < us; ++ss) {
              const Gs = ws[ss];
              Es.push(Gs.samplingMode), Ks.push(Gs.type), bs.push(Gs.format);
              void 0 !== xs[Gs.uniqueId] ? (os.push(-1), Ps.push(0)) : (xs[Gs.uniqueId] = ss, Gs.is2DArray ? (os.push(35866), Ps.push(Gs.depth)) : Gs.isCube ? (os.push(34067), Ps.push(0)) : Gs.is3D ? (os.push(32879), Ps.push(Gs.depth)) : (os.push(3553), Ps.push(0))), this._faceIndices && Zs.push(this._faceIndices[ss] ?? 0), this._layerIndices && Us.push(this._layerIndices[ss] ?? 0)
            }
            const qs = {
                samplingModes: Es,
                generateMipMaps: ws[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: Gs,
                depthTextureFormat: ns,
                types: Ks,
                formats: bs,
                uos: us,
                targetTypes: os,
                faceIndex: Zs,
                layerIndex: Us,
                layerCounts: Ps,
                label: this.label
              },
              ks = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            ss = this._engine.createMultipleRenderTarget(ks, qs);
            for (let Qs = 0; Qs < us; ++Qs) {
              if (-1 !== os[Qs]) continue;
              const Gs = xs[ws[Qs].uniqueId];
              ss.setTexture(ss.textures[Gs], Qs)
            }
          }
        } else {
          const ws = {};
          if (ws.generateDepthBuffer = this._generateDepthBuffer, ws.generateMipMaps = this.texture?.generateMipMaps ?? !1, ws.generateStencilBuffer = this._generateStencilBuffer, ws.samplingMode = this.texture?.samplingMode, ws.type = this.texture?.type, ws.format = this.texture?.format, ws.noColorAttachment = !this._textures, ws.label = this.label, this.isCube) ss = this._engine.createRenderTargetCubeTexture(this.width, ws);
          else {
            const Gs = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            ss = this._engine.createRenderTargetTexture(Gs, ws)
          }
          ss.texture && (ss.texture.isReady = !0)
        }
        return ss
      }
      _swapRenderTargetWrapper(ss) {
        if (this._textures && ss._textures)
          for (let ws = 0; ws < this._textures.length; ++ws) this._textures[ws]._swapAndDie(ss._textures[ws], !1), ss._textures[ws].isReady = !0;
        this._depthStencilTexture && ss._depthStencilTexture && (this._depthStencilTexture._swapAndDie(ss._depthStencilTexture), ss._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const ss = this._cloneRenderTargetWrapper();
        if (ss) {
          if (this._depthStencilTexture) {
            const ws = this._depthStencilTexture.samplingMode,
              Gs = this._depthStencilTexture.format,
              us = 2 === ws || 3 === ws || 11 === ws;
            ss.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, us, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Gs, this._depthStencilTextureLabel)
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
  44927: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    class us {
      static get ForceFullSceneLoadingForIncremental() {
        return us._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(ss) {
        us._ForceFullSceneLoadingForIncremental = ss
      }
      static get ShowLoadingScreen() {
        return us._ShowLoadingScreen
      }
      static set ShowLoadingScreen(ss) {
        us._ShowLoadingScreen = ss
      }
      static get loggingLevel() {
        return us._LoggingLevel
      }
      static set loggingLevel(ss) {
        us._LoggingLevel = ss
      }
      static get CleanBoneMatrixWeights() {
        return us._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(ss) {
        us._CleanBoneMatrixWeights = ss
      }
    }
    us._ForceFullSceneLoadingForIncremental = !1, us._ShowLoadingScreen = !0, us._CleanBoneMatrixWeights = !1, us._LoggingLevel = 0
  },
  44585: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(42727);
    const ns = new Map;

    function cs(ss, ws) {
      (function(ss) {
        return ns.delete(ss)
      })(ss) && us.c.Warn(`Extension with the name '${ss}' already exists`), ns.set(ss, ws)
    }

    function Es(ss, ws) {
      "image/ktx" !== ws && "image/ktx2" !== ws || (ss = ".ktx"), ns.has(ss) || (ss.endsWith(".ies") && cs(".ies", (async () => await Gs.e(675).then((() => Gs(57665))).then((ss => new ss._IESTextureLoader)))), ss.endsWith(".dds") && cs(".dds", (async () => await Gs.e(673).then((() => Gs(57670))).then((ss => new ss._DDSTextureLoader)))), ss.endsWith(".basis") && cs(".basis", (async () => await Gs.e(676).then((() => Gs(57676))).then((ss => new ss._BasisTextureLoader)))), ss.endsWith(".env") && cs(".env", (async () => await Promise.all([Gs.e(677), Gs.e(674)]).then((() => Gs(57683))).then((ss => new ss._ENVTextureLoader)))), ss.endsWith(".hdr") && cs(".hdr", (async () => await Gs.e(678).then((() => Gs(57733))).then((ss => new ss._HDRTextureLoader)))), (ss.endsWith(".ktx") || ss.endsWith(".ktx2")) && (cs(".ktx", (async () => await Gs.e(679).then((() => Gs(57736))).then((ss => new ss._KTXTextureLoader)))), cs(".ktx2", (async () => await Gs.e(679).then((() => Gs(57736))).then((ss => new ss._KTXTextureLoader))))), ss.endsWith(".tga") && cs(".tga", (async () => await Gs.e(680).then((() => Gs(57753))).then((ss => new ss._TGATextureLoader)))), ss.endsWith(".exr") && cs(".exr", (async () => await Gs.e(681).then((() => Gs(57755))).then((ss => new ss._ExrTextureLoader)))));
      const us = ns.get(ss);
      return us ? Promise.resolve(us(ws)) : null
    }
  },
  44947: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      f: () => os
    });
    var us = Gs(44796),
      ns = Gs(44539),
      cs = Gs(41135);
    class Es extends us.b {
      get Ous() {
        return this._subMaterials
      }
      set Ous(ss) {
        this._subMaterials = ss, this._hookArray(ss)
      }
      getChildren() {
        return this.Ous
      }
      constructor(ss, ws) {
        super(ss, ws, !0), this._waitingSubMaterialsUniqueIds = [], this.RY().addMultiMaterial(this), this.Ous = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(ss) {
        var ws = this;
        const Gs = ss.push;
        ss.push = function() {
          for (var us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
          const Es = Gs.apply(ss, ns);
          return ws._markAllSubMeshesAsTexturesDirty(), Es
        };
        const us = ss.splice;
        ss.splice = (ws, Gs) => {
          const ns = us.call(ss, ws, Gs ?? ss.length);
          return this._markAllSubMeshesAsTexturesDirty(), ns
        }
      }
      getSubMaterial(ss) {
        return ss < 0 || ss >= this.Ous.length ? this.RY().defaultMaterial : this.Ous[ss]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.Ous.map((ss => ss ? ss.getActiveTextures() : [])))
      }
      hasTexture(ss) {
        if (super.hasTexture(ss)) return !0;
        for (let ws = 0; ws < this.Ous.length; ws++)
          if (this.Ous[ws]?.hasTexture(ss)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(ss, ws, Gs) {
        for (let us = 0; us < this.Ous.length; us++) {
          const ns = this.Ous[us];
          if (ns) {
            if (ns._storeEffectOnSubMeshes) {
              if (!ns.isReadyForSubMesh(ss, ws, Gs)) return !1;
              continue
            }
            if (!ns.isReady(ss)) return !1
          }
        }
        return !0
      }
      clone(ss, ws) {
        const Gs = new Es(ss, this.RY());
        for (let us = 0; us < this.Ous.length; us++) {
          let ns;
          const cs = this.Ous[us];
          ns = ws && cs ? cs.clone(ss + "-" + cs.name) : this.Ous[us], Gs.Ous.push(ns)
        }
        return Gs
      }
      serialize() {
        const ss = {};
        ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ns.c && (ss.tags = ns.c.GetTags(this)), ss.materialsUniqueIds = [], ss.materials = [];
        for (let ws = 0; ws < this.Ous.length; ws++) {
          const Gs = this.Ous[ws];
          Gs ? (ss.materialsUniqueIds.push(Gs.uniqueId), ss.materials.push(Gs.id)) : (ss.materialsUniqueIds.push(null), ss.materials.push(null))
        }
        return ss
      }
      dispose(ss, ws, Gs) {
        const us = this.RY();
        if (!us) return;
        if (Gs)
          for (let cs = 0; cs < this.Ous.length; cs++) {
            const Gs = this.Ous[cs];
            Gs && Gs.dispose(ss, ws)
          }
        const ns = us.multiMaterials.indexOf(this);
        ns >= 0 && us.multiMaterials.splice(ns, 1), super.dispose(ss, ws)
      }
    }
    let Ks = !1;

    function bs(ss, ws) {
      const Gs = new Es(ss.name, ws);
      if (Gs.id = ss.id, Gs._loadedUniqueId = ss.uniqueId, ns.c && ns.c.AddTagsTo(Gs, ss.tags), ss.materialsUniqueIds) Gs._waitingSubMaterialsUniqueIds = ss.materialsUniqueIds;
      else
        for (const us of ss.materials) Gs.Ous.push(ws.getLastMaterialById(us));
      return Gs
    }

    function os() {
      Ks || (Ks = !0, Es.ParseMultiMaterial = bs, (0, cs.c)("BABYLON.MultiMaterial", Es))
    }
  },
  44741: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es
    });
    var us, ns, cs = Gs(41092);
    ! function(ss) {
      ss[ss.LOCAL = 0] = "LOCAL", ss[ss.WORLD = 1] = "WORLD", ss[ss.BONE = 2] = "BONE"
    }(us || (us = {}));
    class Es {}
    Es.X = new cs.o(1, 0, 0), Es.Y = new cs.o(0, 1, 0), Es.Z = new cs.o(0, 0, 1),
      function(ss) {
        ss[ss.X = 0] = "X", ss[ss.Y = 1] = "Y", ss[ss.Z = 2] = "Z"
      }(ns || (ns = {}))
  },
  44502: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      e: () => os
    });
    var us = Gs(41092);
    const ns = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      cs = [() => 1, ss => ss.y, ss => ss.z, ss => ss.x, ss => ss.x * ss.y, ss => ss.y * ss.z, ss => 3 * ss.z * ss.z - 1, ss => ss.x * ss.z, ss => ss.x * ss.x - ss.y * ss.y],
      Es = (ss, ws) => ns[ss] * cs[ss](ws),
      Ks = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class bs {
      constructor() {
        this.preScaled = !1, this.l00 = us.o.Zero(), this.l1_1 = us.o.Zero(), this.l10 = us.o.Zero(), this.l11 = us.o.Zero(), this.l2_2 = us.o.Zero(), this.l2_1 = us.o.Zero(), this.l20 = us.o.Zero(), this.l21 = us.o.Zero(), this.l22 = us.o.Zero()
      }
      addLight(ss, ws, Gs) {
        us.l.AP[0].set(ws.r, ws.g, ws.b);
        const ns = us.l.AP[0],
          cs = us.l.AP[1];
        ns.scaleToRef(Gs, cs), cs.scaleToRef(Es(0, ss), us.l.AP[2]), this.l00.addInPlace(us.l.AP[2]), cs.scaleToRef(Es(1, ss), us.l.AP[2]), this.l1_1.addInPlace(us.l.AP[2]), cs.scaleToRef(Es(2, ss), us.l.AP[2]), this.l10.addInPlace(us.l.AP[2]), cs.scaleToRef(Es(3, ss), us.l.AP[2]), this.l11.addInPlace(us.l.AP[2]), cs.scaleToRef(Es(4, ss), us.l.AP[2]), this.l2_2.addInPlace(us.l.AP[2]), cs.scaleToRef(Es(5, ss), us.l.AP[2]), this.l2_1.addInPlace(us.l.AP[2]), cs.scaleToRef(Es(6, ss), us.l.AP[2]), this.l20.addInPlace(us.l.AP[2]), cs.scaleToRef(Es(7, ss), us.l.AP[2]), this.l21.addInPlace(us.l.AP[2]), cs.scaleToRef(Es(8, ss), us.l.AP[2]), this.l22.addInPlace(us.l.AP[2])
      }
      scaleInPlace(ss) {
        this.l00.scaleInPlace(ss), this.l1_1.scaleInPlace(ss), this.l10.scaleInPlace(ss), this.l11.scaleInPlace(ss), this.l2_2.scaleInPlace(ss), this.l2_1.scaleInPlace(ss), this.l20.scaleInPlace(ss), this.l21.scaleInPlace(ss), this.l22.scaleInPlace(ss)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(Ks[0]), this.l1_1.scaleInPlace(Ks[1]), this.l10.scaleInPlace(Ks[2]), this.l11.scaleInPlace(Ks[3]), this.l2_2.scaleInPlace(Ks[4]), this.l2_1.scaleInPlace(Ks[5]), this.l20.scaleInPlace(Ks[6]), this.l21.scaleInPlace(Ks[7]), this.l22.scaleInPlace(Ks[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(ns[0]), this.l1_1.scaleInPlace(ns[1]), this.l10.scaleInPlace(ns[2]), this.l11.scaleInPlace(ns[3]), this.l2_2.scaleInPlace(ns[4]), this.l2_1.scaleInPlace(ns[5]), this.l20.scaleInPlace(ns[6]), this.l21.scaleInPlace(ns[7]), this.l22.scaleInPlace(ns[8])
      }
      updateFromArray(ss) {
        return us.o.FromArrayToRef(ss[0], 0, this.l00), us.o.FromArrayToRef(ss[1], 0, this.l1_1), us.o.FromArrayToRef(ss[2], 0, this.l10), us.o.FromArrayToRef(ss[3], 0, this.l11), us.o.FromArrayToRef(ss[4], 0, this.l2_2), us.o.FromArrayToRef(ss[5], 0, this.l2_1), us.o.FromArrayToRef(ss[6], 0, this.l20), us.o.FromArrayToRef(ss[7], 0, this.l21), us.o.FromArrayToRef(ss[8], 0, this.l22), this
      }
      updateFromFloatsArray(ss) {
        return us.o.FromFloatsToRef(ss[0], ss[1], ss[2], this.l00), us.o.FromFloatsToRef(ss[3], ss[4], ss[5], this.l1_1), us.o.FromFloatsToRef(ss[6], ss[7], ss[8], this.l10), us.o.FromFloatsToRef(ss[9], ss[10], ss[11], this.l11), us.o.FromFloatsToRef(ss[12], ss[13], ss[14], this.l2_2), us.o.FromFloatsToRef(ss[15], ss[16], ss[17], this.l2_1), us.o.FromFloatsToRef(ss[18], ss[19], ss[20], this.l20), us.o.FromFloatsToRef(ss[21], ss[22], ss[23], this.l21), us.o.FromFloatsToRef(ss[24], ss[25], ss[26], this.l22), this
      }
      static FromArray(ss) {
        return (new bs).updateFromArray(ss)
      }
      static FromPolynomial(ss) {
        const ws = new bs;
        return ws.l00 = ss.xx.scale(.376127).add(ss.yy.scale(.376127)).add(ss.zz.scale(.376126)), ws.l1_1 = ss.y.scale(.977204), ws.l10 = ss.z.scale(.977204), ws.l11 = ss.x.scale(.977204), ws.l2_2 = ss.xy.scale(1.16538), ws.l2_1 = ss.yz.scale(1.16538), ws.l20 = ss.zz.scale(1.34567).subtract(ss.xx.scale(.672834)).subtract(ss.yy.scale(.672834)), ws.l21 = ss.zx.scale(1.16538), ws.l22 = ss.xx.scale(1.16538).subtract(ss.yy.scale(1.16538)), ws.l1_1.scaleInPlace(-1), ws.l11.scaleInPlace(-1), ws.l2_1.scaleInPlace(-1), ws.l21.scaleInPlace(-1), ws.scaleInPlace(Math.PI), ws
      }
    }
    class os {
      constructor() {
        this.x = us.o.Zero(), this.y = us.o.Zero(), this.z = us.o.Zero(), this.xx = us.o.Zero(), this.yy = us.o.Zero(), this.zz = us.o.Zero(), this.xy = us.o.Zero(), this.yz = us.o.Zero(), this.zx = us.o.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = bs.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(ss) {
        us.l.AP[0].Hus(ss.r, ss.g, ss.b);
        const ws = us.l.AP[0];
        this.xx.addInPlace(ws), this.yy.addInPlace(ws), this.zz.addInPlace(ws)
      }
      scaleInPlace(ss) {
        this.x.scaleInPlace(ss), this.y.scaleInPlace(ss), this.z.scaleInPlace(ss), this.xx.scaleInPlace(ss), this.yy.scaleInPlace(ss), this.zz.scaleInPlace(ss), this.yz.scaleInPlace(ss), this.zx.scaleInPlace(ss), this.xy.scaleInPlace(ss)
      }
      updateFromHarmonics(ss) {
        return this._harmonics = ss, this.x.iW(ss.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.iW(ss.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.iW(ss.l10), this.z.scaleInPlace(1.02333), this.xx.iW(ss.l00), us.l.AP[0].iW(ss.l20).scaleInPlace(.247708), us.l.AP[1].iW(ss.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).Cbs(us.l.AP[0]).addInPlace(us.l.AP[1]), this.yy.iW(ss.l00), this.yy.scaleInPlace(.886277).Cbs(us.l.AP[0]).Cbs(us.l.AP[1]), this.zz.iW(ss.l00), us.l.AP[0].iW(ss.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(us.l.AP[0]), this.yz.iW(ss.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.iW(ss.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.iW(ss.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(ss) {
        return (new os).updateFromHarmonics(ss)
      }
      static FromArray(ss) {
        const ws = new os;
        return us.o.FromArrayToRef(ss[0], 0, ws.x), us.o.FromArrayToRef(ss[1], 0, ws.y), us.o.FromArrayToRef(ss[2], 0, ws.z), us.o.FromArrayToRef(ss[3], 0, ws.xx), us.o.FromArrayToRef(ss[4], 0, ws.yy), us.o.FromArrayToRef(ss[5], 0, ws.zz), us.o.FromArrayToRef(ss[6], 0, ws.yz), us.o.FromArrayToRef(ss[7], 0, ws.zx), us.o.FromArrayToRef(ss[8], 0, ws.xy), ws
      }
    }
  },
  44937: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Hs,
      i: () => hs
    });
    var us = Gs(44511),
      ns = Gs(41119),
      cs = Gs(41092),
      Es = Gs(44657),
      Ks = Gs(44917),
      bs = Gs(44945),
      os = Gs(44652),
      Zs = Gs(44813),
      Us = Gs(44646);
    class Ps {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new cs.o(0, 0, 0), this._diffPositionForCollisions = new cs.o(0, 0, 0), this._collisionResponse = !0
      }
    }
    var xs, qs, ks, Qs = Gs(44391),
      Ms = Gs(44575),
      ls = Gs(44818),
      Cs = Gs(41193),
      ms = Gs(41096),
      gs = Gs(44741),
      rs = Gs(42727),
      Ds = Gs(44513),
      ys = Gs(44402),
      Fs = Gs(41135);

    function zs(ss, ws) {
      return ss - Math.floor(ss / ws) * ws
    }

    function Os(ss, ws, Gs) {
      ss instanceof Float32Array ? cs.d.FromArrayToRef(ss, ws, Gs) : Gs.Hus((0, Ms.b)(ss[ws]), (0, Ms.b)(ss[ws + 1]), (0, Ms.b)(ss[ws + 2]), (0, Ms.b)(ss[ws + 3]), (0, Ms.b)(ss[ws + 4]), (0, Ms.b)(ss[ws + 5]), (0, Ms.b)(ss[ws + 6]), (0, Ms.b)(ss[ws + 7]), (0, Ms.b)(ss[ws + 8]), (0, Ms.b)(ss[ws + 9]), (0, Ms.b)(ss[ws + 10]), (0, Ms.b)(ss[ws + 11]), (0, Ms.b)(ss[ws + 12]), (0, Ms.b)(ss[ws + 13]), (0, Ms.b)(ss[ws + 14]), (0, Ms.b)(ss[ws + 15]))
    }

    function Is(ss, ws, Gs, us, ns, Ks, bs, os, Zs) {
      const Us = Gs.texture,
        Ps = Us?.getInternalTexture(),
        xs = Ps?._bufferView;
      if (!(xs instanceof Float32Array) && !(xs instanceof Uint16Array)) return rs.c.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const qs = Us.getSize(),
        ks = function(ss, ws) {
          const Gs = ss.y - ss.x + 1,
            us = ws * ss.w / Gs,
            ns = us < 1 ? 0 : 1,
            cs = Gs - ns;
          let Es = zs(us - Math.floor(us), 1) * cs;
          return Es = zs(Es + ss.z, cs), Math.floor(Es) + ss.x + ns
        }(us, Gs.time);
      if (!isFinite(ks) || ks < 0 || ks >= qs.height) return rs.c.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const Qs = cs.l.AP[0],
        Ms = cs.l.Matrix[0],
        ls = cs.l.Matrix[1],
        Cs = ks * qs.width * 4,
        ms = ws === Es.h.NormalKind ? cs.o.TransformNormalFromFloatsToRef : cs.o.TransformCoordinatesFromFloatsToRef;
      for (let cs = 0, Es = 0; cs < ss.length; cs += 3, Es += 4) {
        let ws, Gs;
        for (Ms.reset(), ws = 0; ws < 4 && ws < Zs; ws++) Gs = Ks[Es + ws], Gs > 0 && (Os(xs, Cs + 16 * Math.floor(ns[Es + ws]), ls), ls.scaleAndAddToRef(Gs, Ms));
        if (bs && os)
          for (ws = 0; ws < 4 && ws + 4 < Zs; ws++) Gs = os[Es + ws], Gs > 0 && (Os(xs, Cs + 16 * Math.floor(bs[Es + ws]), ls), ls.scaleAndAddToRef(Gs, Ms));
        ms(ss[cs], ss[cs + 1], ss[cs + 2], Ms, Qs), Qs.toArray(ss, cs)
      }
      return !0
    }
    class es {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = cs.o.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class Bs {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new es, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new Ps, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let Hs = (() => {
        var ss;
        let ws, Ps = bs.h,
          xs = [];
        return ss = class extends Ps {
          static get BILLBOARDMODE_NONE() {
            return bs.h.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return bs.h.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return bs.h.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return bs.h.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return bs.h.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return bs.h.BILLBOARDMODE_USE_POSITION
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
          set AZ(ss) {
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
            const ws = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = ss, (1 === ws && 1 !== ss || 1 !== ws && 1 === ss) && this._markSubMeshesAsDirty((ss => {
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
            this._internalAbstractMeshDataInfo._material !== ss && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = ss, ss && ss.meshMap && (ss.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.JI && (this.resetDrawCache(void 0, null == ss), this._unBindEffect()))
          }
          getMaterialForRenderPass(ss) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[ss]
          }
          setMaterialForRenderPass(ss, ws) {
            this.resetDrawCache(ss), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const Gs = this._internalAbstractMeshDataInfo._materialForRenderPass[ss];
            Gs?.meshMap?.[this.uniqueId] && (Gs.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[ss] = ws, ws && ws.meshMap && (ws.meshMap[this.uniqueId] = this)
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
            const ws = this._internalAbstractMeshDataInfo._skeleton;
            ws && ws.needInitialSkinMatrix && ws._unregisterMeshWithPoseMatrix(this), ss && ss.needInitialSkinMatrix && ss._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = ss, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(ws) {
            var Gs;
            let us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(ws, us, !1), Gs = this, this._internalAbstractMeshDataInfo = new Bs, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = ss.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new ns.b, this.onCollisionPositionChangeObservable = new ns.b, this.onMaterialChangedObservable = new ns.b, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.Pq = ss.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = Cs.d.Red(), this.outlineWidth = .02, this.overlayColor = Cs.d.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.XP = !1, this.iP = !1, this.actionManager = null, this.ellipsoid = new cs.o(.5, 1, .5), this.ellipsoidOffset = new cs.o(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new Cs.e(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                hN: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new ns.b, this._onCollisionPositionChange = function(ss, ws) {
                let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                ws.subtractToRef(Gs._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, Gs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Gs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > ys.c.CollisionsEpsilon && Gs.position.addInPlace(Gs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), us && Gs.onCollideObservable.notifyObservers(us), Gs.onCollisionPositionChangeObservable.notifyObservers(Gs.position)
              }, us = this.RY(), this.layerMask = us.defaultRenderableLayerMask, us.xJs(this), this._resyncLightSources(), this._uniformBuffer = new Us.c(this.RY().NP(), void 0, void 0, ws, !this.RY().NP().isWebGPU), this._buildUniformLayout(), us.performancePriority) {
              case 2:
                this.iP = !0;
              case 1:
                this.XP = !0, this.Pq = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(ss) {
            const ws = this._uniformBuffer;
            ws.kus("world", ss), ws.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), ws.update()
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
            let ws = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            ws += ", # of submeshes: " + (this.JI ? this.JI.length : 0);
            const Gs = this._internalAbstractMeshDataInfo._skeleton;
            return Gs && (ws += ", skeleton: " + Gs.name), ss && (ws += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], ws += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.hN ? "YES" : "NO")), ws
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== bs.h.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(ss) {
            let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (ws || this.actionManager.isRecursive)) {
              if (!ss) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(ss)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(ss, !1) : null
          }
          _releaseRenderPassId(ss) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.JI) {
              for (const ss of this.JI) ss._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const ss of this.RY().lights) ss.isEnabled() && ss.canAffectMesh(this) && this._lightSources.push(ss);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(ss) {
            const ws = ss.isEnabled() && ss.canAffectMesh(this),
              Gs = this._lightSources.indexOf(ss);
            let us = !1;
            if (-1 === Gs) {
              if (!ws) return;
              this._lightSources.push(ss)
            } else {
              if (ws) return;
              us = !0, this._lightSources.splice(Gs, 1)
            }
            this._markSubMeshesAsLightDirty(us)
          }
          _unBindEffect() {
            for (const ss of this.JI) ss.setEffect(null)
          }
          _removeLightSource(ss, ws) {
            const Gs = this._lightSources.indexOf(ss); - 1 !== Gs && (this._lightSources.splice(Gs, 1), this._markSubMeshesAsLightDirty(ws))
          }
          _markSubMeshesAsDirty(ss) {
            if (this.JI)
              for (const ws of this.JI)
                for (let Gs = 0; Gs < ws._drawWrappers.length; ++Gs) {
                  const us = ws._drawWrappers[Gs];
                  us && us.defines && us.defines.markAllAsDirty && ss(us.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((ws => ws.markAsLightDirty(ss)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((ss => ss.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((ss => ss.markAsMiscDirty()))
          }
          hcs(ss) {
            return this._currentRenderId = Number.MAX_VALUE, super.hcs(ss), this._isDirty = !0, this
          }
          resetDrawCache(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.JI)
              for (const Gs of this.JI) Gs.resetDrawCache(ss, ws)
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
          lJs() {
            return null
          }
          getVerticesData(ss) {
            return null
          }
          setVerticesData(ss, ws, Gs, us) {
            return this
          }
          updateVerticesData(ss, ws, Gs, us) {
            return this
          }
          setIndices(ss, ws) {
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
          buildBoundingInfo(ss, ws, Gs) {
            return this._boundingInfo = new Zs.c(ss, ws, Gs), this._boundingInfo
          }
          normalizeToUnitCube() {
            let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Gs = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(ss, ws, Gs)
          }
          get useBones() {
            return this.skeleton && this.RY().skeletonsEnabled && this.isVerticesDataPresent(Es.h.MatricesIndicesKind) && this.isVerticesDataPresent(Es.h.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(ss) {}
          _activate(ss, ws) {
            return this._renderId = ss, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === bs.h.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get kN() {
            return !1
          }
          get Abs() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(ss, ws, Gs) {
            return this.position.addInPlace(this.calcMovePOV(ss, ws, Gs)), this
          }
          calcMovePOV(ss, ws, Gs) {
            const us = new cs.d;
            (this.rotationQuaternion ? this.rotationQuaternion : cs.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(us);
            const ns = cs.o.Zero(),
              Es = this.definedFacingForward ? -1 : 1;
            return cs.o.TransformCoordinatesFromFloatsToRef(ss * Es, ws, Gs * Es, us, ns), ns
          }
          rotatePOV(ss, ws, Gs) {
            return this.rotation.addInPlace(this.calcRotatePOV(ss, ws, Gs)), this
          }
          calcRotatePOV(ss, ws, Gs) {
            const us = this.definedFacingForward ? 1 : -1;
            return new cs.o(ss * us, ws, Gs * us)
          }
          _refreshBoundingInfo(ss, ws) {
            if (ss) {
              const Gs = (0, ls.f)(ss, 0, this.getTotalVertices(), ws);
              this._boundingInfo ? this._boundingInfo.reConstruct(Gs.minimum, Gs.maximum) : this._boundingInfo = new Zs.c(Gs.minimum, Gs.maximum)
            }
            if (this.JI)
              for (let Gs = 0; Gs < this.JI.length; Gs++) this.JI[Gs].refreshBoundingInfo(ss);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(ss) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(ss.minimum, ss.maximum) : this._boundingInfo = new Zs.c(ss.minimum, ss.maximum), this.JI)
              for (let ws = 0; ws < this.JI.length; ws++) this.JI[ws].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(ss, ws, Gs, us, ns, Ks, bs) {
            ! function(ss, ws, Gs, us, ns, Ks, bs) {
              const os = cs.l.AP[0],
                Zs = cs.l.Matrix[0],
                Us = cs.l.Matrix[1],
                Ps = ws === Es.h.NormalKind ? cs.o.TransformNormalFromFloatsToRef : cs.o.TransformCoordinatesFromFloatsToRef;
              for (let Es = 0, xs = 0; Es < ss.length; Es += 3, xs += 4) {
                let ws, qs;
                for (Zs.reset(), ws = 0; ws < 4; ws++) qs = ns[xs + ws], qs > 0 && (cs.d.FromFloat32ArrayToRefScaled(Gs, Math.floor(16 * us[xs + ws]), qs, Us), Zs.addToSelf(Us));
                if (Ks && bs)
                  for (ws = 0; ws < 4; ws++) qs = bs[xs + ws], qs > 0 && (cs.d.FromFloat32ArrayToRefScaled(Gs, Math.floor(16 * Ks[xs + ws]), qs, Us), Zs.addToSelf(Us));
                Ps(ss[Es], ss[Es + 1], ss[Es + 2], Zs, os), os.toArray(ss, Es)
              }
            }(ss, ws, Gs, us, ns, Ks, bs)
          }
          _getData(ws, Gs) {
            let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Es.h.PositionKind;
            const ns = ws.cache,
              Ks = ss => {
                if (ns) {
                  const ws = ns._vertexData || (ns._vertexData = {});
                  return ws[ss] || this.copyVerticesData(ss, ws), ws[ss]
                }
                return this.getVerticesData(ss)
              };
            if (Gs || (Gs = Ks(us)), !Gs) return null;
            ns ? (ns._outputData ? ns._outputData.set(Gs) : ns._outputData = new Float32Array(Gs), Gs = ns._outputData) : (ws.applyMorph && this.morphTargetManager || ws.applySkeleton && this.skeleton || ws.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (Gs = Gs.slice()), ws.applyMorph && this.morphTargetManager && function(ss, ws, Gs) {
              let us;
              switch (ws) {
                case Es.h.PositionKind:
                  us = ss => ss.getPositions();
                  break;
                case Es.h.NormalKind:
                  us = ss => ss.getNormals();
                  break;
                case Es.h.TangentKind:
                  us = ss => ss.getTangents();
                  break;
                case Es.h.UVKind:
                  us = ss => ss.getUVs();
                  break;
                case Es.h.UV2Kind:
                  us = ss => ss.getUV2s();
                  break;
                case Es.h.ColorKind:
                  us = ss => ss.getColors();
                  break;
                default:
                  return
              }
              for (let ns = 0; ns < ss.length; ns++) {
                let ws = ss[ns];
                for (let cs = 0; cs < Gs.numTargets; cs++) {
                  const Es = Gs.getTarget(cs),
                    Ks = Es.influence;
                  if (0 !== Ks) {
                    const Gs = us(Es);
                    Gs && (ws += (Gs[ns] - ss[ns]) * Ks)
                  }
                }
                ss[ns] = ws
              }
            }(Gs, us, this.morphTargetManager);
            const bs = this.bakedVertexAnimationManager;
            let os = !1;
            if (ws.applyBakedVertexAnimation && bs?.isEnabled) {
              const ss = Ks(Es.h.MatricesIndicesKind),
                ns = Ks(Es.h.MatricesWeightsKind);
              if (ns && ss) {
                const cs = this.numBoneInfluencers > 4,
                  Zs = cs ? Ks(Es.h.MatricesIndicesExtraKind) : null,
                  Us = cs ? Ks(Es.h.MatricesWeightsExtraKind) : null;
                os = Is(Gs, us, bs, ws.bakedVertexAnimationSettings ?? bs.animationParameters, ss, ns, Zs, Us, this.numBoneInfluencers)
              }
            }
            if (!os && ws.applySkeleton && this.skeleton) {
              const ws = Ks(Es.h.MatricesIndicesKind),
                ns = Ks(Es.h.MatricesWeightsKind);
              if (ns && ws) {
                const cs = this.numBoneInfluencers > 4,
                  bs = cs ? Ks(Es.h.MatricesIndicesExtraKind) : null,
                  os = cs ? Ks(Es.h.MatricesWeightsExtraKind) : null,
                  Zs = this.skeleton.getTransformMatrices(this);
                ss._ApplySkeleton(Gs, us, Zs, ws, ns, bs, os)
              }
            }
            if (!1 !== ws.updatePositionsArray && us === Es.h.PositionKind) {
              const ss = this._internalAbstractMeshDataInfo._positions || [],
                ws = ss.length;
              if (ss.length = Gs.length / 3, ws < ss.length)
                for (let Gs = ws; Gs < ss.length; Gs++) ss[Gs] = new cs.o;
              for (let us = 0, ns = 0; us < ss.length; us++, ns += 3) ss[us].Hus(Gs[ns], Gs[ns + 1], Gs[ns + 2]);
              this._internalAbstractMeshDataInfo._positions = ss
            }
            return Gs
          }
          getNormalsData() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: ss,
              applyMorph: ws,
              updatePositionsArray: !1
            }, null, Es.h.NormalKind)
          }
          Gws() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: ss,
              applyMorph: ws,
              updatePositionsArray: !1
            }, Gs, Es.h.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Zs.c(cs.o.Zero(), cs.o.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(ss) {
            if (!this.JI) return this;
            const ws = this.JI.length;
            for (let Gs = 0; Gs < ws; Gs++) {
              const us = this.JI[Gs];
              (ws > 1 || !us.IsGlobal) && us.updateBoundingInfo(ss)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.iP || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(ss) {
            return this.P_().isInFrustum(ss, this.cullingStrategy)
          }
          isCompletelyInFrustum(ss) {
            return this.P_().isCompletelyInFrustum(ss)
          }
          Ybs(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Gs = arguments.length > 2 ? arguments[2] : void 0;
            const us = this.P_(),
              ns = ss.P_();
            if (us.intersects(ns, ws)) return !0;
            if (Gs)
              for (const cs of this.getChildMeshes())
                if (cs.Ybs(ss, ws, !0)) return !0;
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
            let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const Gs = this.RY().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = Gs.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, Gs.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, ss, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, ws), this
          }
          _collideForSubMesh(ss, ws, Gs) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!ss._lastColliderWorldVertices || !ss._lastColliderTransformMatrix.equals(ws)) {
              ss._lastColliderTransformMatrix = ws.clone(), ss._lastColliderWorldVertices = [], ss._trianglePlanes = [];
              const Gs = ss.verticesStart,
                us = ss.verticesStart + ss.verticesCount;
              for (let ns = Gs; ns < us; ns++) ss._lastColliderWorldVertices.push(cs.o.TransformCoordinates(this._positions[ns], ws))
            }
            return Gs._collide(ss._trianglePlanes, ss._lastColliderWorldVertices, this.lJs(), ss.indexStart, ss.indexStart + ss.indexCount, ss.verticesStart, !!ss.sx(), this, this._shouldConvertRHS(), 7 === ss.sx()?.fillMode), this
          }
          _processCollisionsForSubMeshes(ss, ws) {
            const Gs = this._scene.getCollidingSubMeshCandidates(this, ss),
              us = Gs.length;
            for (let ns = 0; ns < us; ns++) {
              const cs = Gs.data[ns];
              us > 1 && !cs._checkCollision(ss) || this._collideForSubMesh(cs, ws, ss)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(ss) {
            if (!this.P_()._checkCollision(ss)) return this;
            const ws = cs.l.Matrix[0],
              Gs = cs.l.Matrix[1];
            return cs.d.ScalingToRef(1 / ss._radius.x, 1 / ss._radius.y, 1 / ss._radius.z, ws), this.worldMatrixFromCache.multiplyToRef(ws, Gs), this._processCollisionsForSubMeshes(ss, Gs), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(ss, ws, Gs) {
            let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ns = arguments.length > 4 ? arguments[4] : void 0,
              Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const Ks = new os.b,
              bs = this.getClassName(),
              Zs = "InstancedLinesMesh" === bs || "LinesMesh" === bs || "GreasedLineMesh" === bs ? this.intersectionThreshold : 0,
              Us = this.P_();
            if (!this.JI) return Ks;
            if (!Es && (!ss.intersectsSphere(Us.ybs, Zs) || !ss.intersectsBox(Us.boundingBox, Zs))) return Ks;
            if (us) return Ks.hit = !Es, Ks.pickedMesh = Es ? null : this, Ks.oU = Es ? 0 : cs.o.Distance(ss.origin, Us.ybs.center), Ks.subMeshId = 0, Ks;
            if (!this._generatePointsArray()) return Ks;
            let Ps = null;
            const xs = this._scene.getIntersectingSubMeshCandidates(this, ss),
              qs = xs.length;
            let ks = !1;
            for (let cs = 0; cs < qs; cs++) {
              const ss = xs.data[cs].sx();
              if (ss && (7 == ss.fillMode || 0 == ss.fillMode || 1 == ss.fillMode || 2 == ss.fillMode || 4 == ss.fillMode)) {
                ks = !0;
                break
              }
            }
            if (!ks) return Ks.hit = !0, Ks.pickedMesh = this, Ks.oU = cs.o.Distance(ss.origin, Us.ybs.center), Ks.subMeshId = -1, Ks;
            for (let cs = 0; cs < qs; cs++) {
              const us = xs.data[cs];
              if (qs > 1 && !Es && !us.canIntersects(ss)) continue;
              const ns = us.intersects(ss, this._positions, this.lJs(), ws, Gs);
              if (ns && (ws || !Ps || ns.oU < Ps.oU) && (Ps = ns, Ps.subMeshId = us._id, Ps._internalSubMeshId = cs, ws)) break
            }
            if (Ps) {
              const ws = ns ?? this.getWorldMatrix(),
                Gs = cs.l.AP[0],
                us = cs.l.AP[1];
              cs.o.TransformCoordinatesToRef(ss.origin, ws, Gs), ss.direction.scaleToRef(Ps.oU, us);
              const Es = cs.o.TransformNormal(us, ws).addInPlace(Gs);
              return Ks.hit = !0, Ks.oU = cs.o.Distance(Gs, Es), Ks.pickedPoint = Es, Ks.pickedMesh = this, Ks.bu = Ps.bu || 0, Ks.bv = Ps.bv || 0, Ks.subMeshFaceId = Ps.faceId, Ks.faceId = Ps.faceId + xs.data[Ps._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), Ks.subMeshId = Ps.subMeshId, Ks
            }
            return Ks
          }
          clone(ss, ws, Gs) {
            return null
          }
          releaseSubMeshes() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.JI)
              for (; this.JI.length;) this.JI[0].dispose(ss);
            else this.JI = [];
            return this
          }
          dispose(ss) {
            let ws, Gs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const us = this.RY();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), us.freeActiveMeshes(), us.freeRenderingGroups(), us.renderingManager.maintainStateBetweenFrames && us.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((ss => ss !== this && ss.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), ws = 0; ws < this._intersectionsInProgress.length; ws++) {
              const ss = this._intersectionsInProgress[ws],
                Gs = ss._intersectionsInProgress.indexOf(this);
              ss._intersectionsInProgress.splice(Gs, 1)
            }
            this._intersectionsInProgress.length = 0;
            const ns = us.lights;
            for (const Es of ns) {
              let ss = Es.includedOnlyMeshes.indexOf(this); - 1 !== ss && Es.includedOnlyMeshes.splice(ss, 1), ss = Es.excludedMeshes.indexOf(this), -1 !== ss && Es.excludedMeshes.splice(ss, 1);
              const ws = Es.getShadowGenerators();
              if (ws) {
                const Gs = ws.values();
                for (let ws = Gs.next(); !0 !== ws.done; ws = Gs.next()) {
                  const Gs = ws.value.getShadowMap();
                  Gs && Gs.renderList && (ss = Gs.renderList.indexOf(this), -1 !== ss && Gs.renderList.splice(ss, 1))
                }
              }
            }
            this.releaseSubMeshes(us._isDisposing);
            const cs = us.NP();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, cs.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), cs.wipeCaches(), us.vN(this), this._parentContainer) {
              const ss = this._parentContainer.meshes.indexOf(this);
              ss > -1 && this._parentContainer.meshes.splice(ss, 1), this._parentContainer = null
            }
            if (Gs && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !ss)
              for (ws = 0; ws < us.xI.length; ws++) us.xI[ws].emitter === this && (us.xI[ws].dispose(), ws--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(ss, Gs)
          }
          _initFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            ss.facetNormals || (ss.facetNormals = []), ss.facetPositions || (ss.facetPositions = []), ss.facetPartitioning || (ss.facetPartitioning = new Array), ss.facetNb = this.lJs().length / 3 | 0, ss.partitioningSubdivisions = ss.partitioningSubdivisions ? ss.partitioningSubdivisions : 10, ss.partitioningBBoxRatio = ss.partitioningBBoxRatio ? ss.partitioningBBoxRatio : 1.01;
            for (let ws = 0; ws < ss.facetNb; ws++) ss.facetNormals[ws] = cs.o.Zero(), ss.facetPositions[ws] = cs.o.Zero();
            return ss.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            ss.facetDataEnabled || this._initFacetData();
            const ws = this.getVerticesData(Es.h.PositionKind),
              Gs = this.lJs(),
              us = this.getVerticesData(Es.h.NormalKind)?.slice(),
              ns = this.P_();
            if (ss.facetDepthSort && !ss.facetDepthSortEnabled) {
              if (ss.facetDepthSortEnabled = !0, Gs instanceof Uint16Array) ss.depthSortedIndices = new Uint16Array(Gs);
              else if (Gs instanceof Uint32Array) ss.depthSortedIndices = new Uint32Array(Gs);
              else {
                let ws = !1;
                for (let ss = 0; ss < Gs.length; ss++)
                  if (Gs[ss] > 65535) {
                    ws = !0;
                    break
                  } ss.depthSortedIndices = ws ? new Uint32Array(Gs) : new Uint16Array(Gs)
              }
              if (ss.facetDepthSortFunction = function(ss, ws) {
                  return ws.sqDistance - ss.sqDistance
                }, !ss.facetDepthSortFrom) {
                const ws = this.RY().activeCamera;
                ss.facetDepthSortFrom = ws ? ws.position : cs.o.Zero()
              }
              ss.depthSortedFacets = [];
              for (let ws = 0; ws < ss.facetNb; ws++) {
                const Gs = {
                  ind: 3 * ws,
                  sqDistance: 0
                };
                ss.depthSortedFacets.push(Gs)
              }
              ss.invertedMatrix = cs.d.Identity(), ss.facetDepthSortOrigin = cs.o.Zero()
            }
            ss.bbSize.x = ns.maximum.x - ns.minimum.x > ms.d ? ns.maximum.x - ns.minimum.x : ms.d, ss.bbSize.y = ns.maximum.y - ns.minimum.y > ms.d ? ns.maximum.y - ns.minimum.y : ms.d, ss.bbSize.z = ns.maximum.z - ns.minimum.z > ms.d ? ns.maximum.z - ns.minimum.z : ms.d;
            let bs = ss.bbSize.x > ss.bbSize.y ? ss.bbSize.x : ss.bbSize.y;
            if (bs = bs > ss.bbSize.z ? bs : ss.bbSize.z, ss.subDiv.max = ss.partitioningSubdivisions, ss.subDiv.X = Math.floor(ss.subDiv.max * ss.bbSize.x / bs), ss.subDiv.Y = Math.floor(ss.subDiv.max * ss.bbSize.y / bs), ss.subDiv.Z = Math.floor(ss.subDiv.max * ss.bbSize.z / bs), ss.subDiv.X = ss.subDiv.X < 1 ? 1 : ss.subDiv.X, ss.subDiv.Y = ss.subDiv.Y < 1 ? 1 : ss.subDiv.Y, ss.subDiv.Z = ss.subDiv.Z < 1 ? 1 : ss.subDiv.Z, ss.facetParameters.facetNormals = this.getFacetLocalNormals(), ss.facetParameters.facetPositions = this.getFacetLocalPositions(), ss.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), ss.facetParameters.bInfo = ns, ss.facetParameters.bbSize = ss.bbSize, ss.facetParameters.subDiv = ss.subDiv, ss.facetParameters.ratio = this.partitioningBBoxRatio, ss.facetParameters.depthSort = ss.facetDepthSort, ss.facetDepthSort && ss.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(ss.invertedMatrix), cs.o.TransformCoordinatesToRef(ss.facetDepthSortFrom, ss.invertedMatrix, ss.facetDepthSortOrigin), ss.facetParameters.distanceTo = ss.facetDepthSortOrigin), ss.facetParameters.depthSortedFacets = ss.depthSortedFacets, us && Ks.e.ComputeNormals(ws, Gs, us, ss.facetParameters), ss.facetDepthSort && ss.facetDepthSortEnabled) {
              ss.depthSortedFacets.sort(ss.facetDepthSortFunction);
              const ws = ss.depthSortedIndices.length / 3 | 0;
              for (let us = 0; us < ws; us++) {
                const ws = ss.depthSortedFacets[us].ind;
                ss.depthSortedIndices[3 * us] = Gs[ws], ss.depthSortedIndices[3 * us + 1] = Gs[ws + 1], ss.depthSortedIndices[3 * us + 2] = Gs[ws + 2]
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
            const ws = cs.o.Zero();
            return this.getFacetPositionToRef(ss, ws), ws
          }
          getFacetPositionToRef(ss, ws) {
            const Gs = this.getFacetLocalPositions()[ss],
              us = this.getWorldMatrix();
            return cs.o.TransformCoordinatesToRef(Gs, us, ws), this
          }
          getFacetNormal(ss) {
            const ws = cs.o.Zero();
            return this.getFacetNormalToRef(ss, ws), ws
          }
          getFacetNormalToRef(ss, ws) {
            const Gs = this.getFacetLocalNormals()[ss];
            return cs.o.TransformNormalToRef(Gs, this.getWorldMatrix(), ws), this
          }
          getFacetsAtLocalCoordinates(ss, ws, Gs) {
            const us = this.P_(),
              ns = this._internalAbstractMeshDataInfo._facetData,
              cs = Math.floor((ss - us.minimum.x * ns.partitioningBBoxRatio) * ns.subDiv.X * ns.partitioningBBoxRatio / ns.bbSize.x),
              Es = Math.floor((ws - us.minimum.y * ns.partitioningBBoxRatio) * ns.subDiv.Y * ns.partitioningBBoxRatio / ns.bbSize.y),
              Ks = Math.floor((Gs - us.minimum.z * ns.partitioningBBoxRatio) * ns.subDiv.Z * ns.partitioningBBoxRatio / ns.bbSize.z);
            return cs < 0 || cs > ns.subDiv.max || Es < 0 || Es > ns.subDiv.max || Ks < 0 || Ks > ns.subDiv.max ? null : ns.facetPartitioning[cs + ns.subDiv.max * Es + ns.subDiv.max * ns.subDiv.max * Ks]
          }
          getClosestFacetAtCoordinates(ss, ws, Gs, us) {
            let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Ks = this.getWorldMatrix(),
              bs = cs.l.Matrix[5];
            Ks.invertToRef(bs);
            const os = cs.l.AP[8];
            cs.o.TransformCoordinatesFromFloatsToRef(ss, ws, Gs, bs, os);
            const Zs = this.getClosestFacetAtLocalCoordinates(os.x, os.y, os.z, us, ns, Es);
            return us && cs.o.TransformCoordinatesFromFloatsToRef(us.x, us.y, us.z, Ks, us), Zs
          }
          getClosestFacetAtLocalCoordinates(ss, ws, Gs, us) {
            let ns, cs, Es, Ks, bs, os, Zs, Us, Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              xs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              qs = null;
            const ks = this.getFacetLocalPositions(),
              Qs = this.getFacetLocalNormals(),
              Ms = this.getFacetsAtLocalCoordinates(ss, ws, Gs);
            if (!Ms) return null;
            let ls, Cs, ms, gs, rs = Number.MAX_VALUE;
            for (let Ds = 0; Ds < Ms.length; Ds++) Cs = Ms[Ds], ms = Qs[Cs], gs = ks[Cs], Ks = (ss - gs.x) * ms.x + (ws - gs.y) * ms.y + (Gs - gs.z) * ms.z, (!Ps || Ps && xs && Ks >= 0 || Ps && !xs && Ks <= 0) && (Ks = ms.x * gs.x + ms.y * gs.y + ms.z * gs.z, bs = -(ms.x * ss + ms.y * ws + ms.z * Gs - Ks) / (ms.x * ms.x + ms.y * ms.y + ms.z * ms.z), os = ss + ms.x * bs, Zs = ws + ms.y * bs, Us = Gs + ms.z * bs, ns = os - ss, cs = Zs - ws, Es = Us - Gs, ls = ns * ns + cs * cs + Es * Es, ls < rs && (rs = ls, qs = Cs, us && (us.x = os, us.y = Zs, us.z = Us)));
            return qs
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            return ss.facetDataEnabled && (ss.facetDataEnabled = !1, ss.facetPositions = [], ss.facetNormals = [], ss.facetPartitioning = new Array, ss.facetParameters = {}, ss.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(ss, ws) {
            return this
          }
          createNormals(ss) {
            const ws = this.getVerticesData(Es.h.PositionKind),
              Gs = this.lJs();
            let us;
            return us = this.isVerticesDataPresent(Es.h.NormalKind) ? this.getVerticesData(Es.h.NormalKind) : [], Ks.e.ComputeNormals(ws, Gs, us, {
              useRightHandedSystem: this.RY().useRightHandedSystem
            }), this.setVerticesData(Es.h.NormalKind, us, ss), this
          }
          async optimizeIndicesAsync() {
            const ss = this.lJs();
            if (!ss) return this;
            const {
              OptimizeIndices: ws
            } = await Gs.e(717).then((() => Gs(58415)));
            return ws(ss), this.setIndices(ss, this.getTotalVertices()), this
          }
          alignWithNormal(ss, ws) {
            ws || (ws = gs.d.Y);
            const Gs = cs.l.AP[0],
              us = cs.l.AP[1];
            return cs.o.CrossToRef(ws, ss, us), cs.o.CrossToRef(ss, us, Gs), this.rotationQuaternion ? cs.g.RotationQuaternionFromAxisToRef(Gs, ss, us, this.rotationQuaternion) : cs.o.RotationFromAxisToRef(Gs, ss, us, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, Qs.n)("EdgesRenderer")
          }
          enableEdgesRendering(ss, ws, Gs) {
            throw (0, Qs.n)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.xI.filter((ss => ss.emitter === this))
          }
        }, (() => {
          const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ps[Symbol.metadata] ?? null) : void 0;
          ws = [Ds.k.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, us.f)(ss, null, ws, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: ss => "_ApplySkeleton" in ss,
              get: ss => ss._ApplySkeleton
            },
            metadata: Gs
          }, null, xs), Gs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Gs
          })
        })(), ss.OCCLUSION_TYPE_NONE = ((0, us.g)(ss, xs), 0), ss.OCCLUSION_TYPE_OPTIMISTIC = 1, ss.OCCLUSION_TYPE_STRICT = 2, ss.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, ss.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, ss.CULLINGSTRATEGY_STANDARD = 0, ss.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, ss.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, ss.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, ss.DefaultIsPickable = !0, ss
      })(),
      Ts = !1;

    function hs() {
      Ts || (Ts = !0, (0, Fs.c)("BABYLON.AbstractMesh", Hs))
    }(xs = Hs.prototype).createOrUpdateSubmeshesOctree ?? (xs.createOrUpdateSubmeshesOctree = (0, Qs.j)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (qs = Hs.prototype).getPhysicsImpostor ?? (qs.getPhysicsImpostor = (0, Qs.j)("AbstractMesh", "getPhysicsImpostor")), (ks = Hs.prototype).setPhysicsLinkWith ?? (ks.setPhysicsLinkWith = (0, Qs.j)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(Hs.prototype, "occlusionRetryCount") || Object.defineProperty(Hs.prototype, "occlusionRetryCount", (0, Qs.f)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(Hs.prototype, "occlusionType") || Object.defineProperty(Hs.prototype, "occlusionType", (0, Qs.f)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(Hs.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(Hs.prototype, "occlusionQueryAlgorithmType", (0, Qs.f)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(Hs.prototype, "isOccluded") || Object.defineProperty(Hs.prototype, "isOccluded", (0, Qs.f)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(Hs.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(Hs.prototype, "isOcclusionQueryInProgress", (0, Qs.f)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(Hs.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(Hs.prototype, "forceRenderingWhenOccluded", (0, Qs.f)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(Hs.prototype, "occlusionForRenderPassId") || Object.defineProperty(Hs.prototype, "occlusionForRenderPassId", (0, Qs.f)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(Hs.prototype, "decalMap") || Object.defineProperty(Hs.prototype, "decalMap", (0, Qs.f)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(Hs.prototype, "U_") || Object.defineProperty(Hs.prototype, "U_", (0, Qs.f)("AbstractMesh", "U_")), Object.getOwnPropertyDescriptor(Hs.prototype, "physicsImpostor") || Object.defineProperty(Hs.prototype, "physicsImpostor", (0, Qs.f)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(Hs.prototype, "showBoundingBox") || Object.defineProperty(Hs.prototype, "showBoundingBox", (0, Qs.f)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(Hs.prototype, "edgesRenderer") || Object.defineProperty(Hs.prototype, "edgesRenderer", (0, Qs.f)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(Hs.prototype, "renderOutline") || Object.defineProperty(Hs.prototype, "renderOutline", (0, Qs.f)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(Hs.prototype, "renderOverlay") || Object.defineProperty(Hs.prototype, "renderOverlay", (0, Qs.f)("AbstractMesh", "renderOverlay"))
  },
  44925: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ms
    });
    var us = Gs(41092),
      ns = Gs(41193),
      cs = Gs(44917),
      Es = Gs(44657),
      Ks = Gs(44803),
      bs = Gs(44927),
      os = Gs(44813),
      Zs = Gs(44603),
      Us = Gs(42727),
      Ps = Gs(44539),
      xs = Gs(44818),
      qs = Gs(41116),
      ks = Gs(44935),
      Qs = Gs(44572);
    class Ms {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(ss) {
        this._boundingBias ? this._boundingBias.iW(ss) : this._boundingBias = ss.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(ss) {
        const ws = new Ms(Ms.RandomId(), ss.RY());
        return ws.applyToMesh(ss), ws
      }
      get meshes() {
        return this._meshes
      }
      constructor(ss, ws, Gs) {
        let ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new us.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new us.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = ws || qs.c.LastCreatedScene, this._scene && (this.id = ss, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.NP(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = ns, null !== Es && (this._totalVertices = Es), Gs ? this.setAllVerticesData(Gs, ns) : null === Es && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), cs && (this.applyToMesh(cs), cs.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      RY() {
        return this._scene
      }
      NP() {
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
        for (const ws in this._vertexBuffers) ss.add(this._vertexBuffers[ws].getWrapperBuffer());
        ss.forEach((ss => {
          ss._rebuild()
        }))
      }
      setAllVerticesData(ss, ws) {
        ss.applyToGeometry(this, ws), this._notifyUpdate()
      }
      setVerticesData(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 ? arguments[3] : void 0;
        Gs && Array.isArray(ws) && (ws = new Float32Array(ws));
        const ns = new Es.h(this._engine, ws, ss, {
          updatable: Gs,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: us,
          label: "Geometry_" + this.id + "_" + ss
        });
        this.setVerticesBuffer(ns)
      }
      removeVerticesData(ss) {
        this._vertexBuffers[ss] && (this._vertexBuffers[ss].dispose(), delete this._vertexBuffers[ss]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const ns = ss.getKind();
        this._vertexBuffers[ns] && Gs && this._vertexBuffers[ns].dispose(), ss._buffer && ss._ownsBuffer && ss._buffer._increaseReferences(), this._vertexBuffers[ns] = ss;
        const cs = this._meshes,
          Ks = cs.length;
        if (ns === Es.h.PositionKind) {
          this._totalVertices = ws ?? ss._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : ss.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const Gs = this._extend && this._extend.minimum || new us.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            ns = this._extend && this._extend.maximum || new us.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let ss = 0; ss < Ks; ss++) {
            const ws = cs[ss];
            ws.buildBoundingInfo(Gs, ns), ws._createGlobalSubMesh(ws.isUnIndexed), ws.computeWorldMatrix(!0), ws.synchronizeInstances()
          }
        }
        this._notifyUpdate(ns)
      }
      updateVerticesDataDirectly(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ns = this.getVertexBuffer(ss);
        ns && (ns.updateDirectly(ws, Gs, us), this._notifyUpdate(ss))
      }
      updateVerticesData(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = this.getVertexBuffer(ss);
        us && (us.update(ws), ss === Es.h.PositionKind && this._updateBoundingInfo(Gs, ws), this._notifyUpdate(ss))
      }
      _updateBoundingInfo(ss, ws) {
        if (ss && this._updateExtend(ws), this._resetPointsArrayCache(), ss) {
          const ss = this._meshes;
          for (const ws of ss) {
            ws.hasBoundingInfo ? ws.P_().reConstruct(this._extend.minimum, this._extend.maximum) : ws.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const ss = ws.JI;
            for (const ws of ss) ws.refreshBoundingInfo()
          }
        }
      }
      _bind(ss, ws, Gs, us) {
        if (!ss) return;
        void 0 === ws && (ws = this._indexBuffer);
        const ns = this.getVertexBuffers();
        if (!ns) return;
        if (ws != this._indexBuffer || !this._vertexArrayObjects && !us) return void this._engine.bindBuffers(ns, ws, ss, Gs);
        const cs = us || this._vertexArrayObjects,
          Es = this._engine;
        cs[ss.key] || (cs[ss.key] = Es.recordVertexArrayObject(ns, ws, ss, Gs)), Es.bindVertexArrayObject(cs[ss.key], ws)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(ss, ws, Gs) {
        const us = this.getVertexBuffer(ss);
        return us ? us.getFloatData(this._totalVertices, Gs || ws && 1 !== this._meshes.length) : null
      }
      copyVerticesData(ss, ws) {
        const Gs = this.getVertexBuffer(ss);
        if (!Gs) return;
        ws[ss] || (ws[ss] = new Float32Array(this._totalVertices * Gs.getSize()));
        const us = Gs.getData();
        us && (0, Qs.e)(us, Gs.getSize(), Gs.type, Gs.byteOffset, Gs.byteStride, Gs.normalized, this._totalVertices, ws[ss])
      }
      isVertexBufferUpdatable(ss) {
        const ws = this._vertexBuffers[ss];
        return !!ws && ws.isUpdatable()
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
        let ws;
        if (!this._vertexBuffers && this._delayInfo)
          for (ws in this._delayInfo) ss.push(ws);
        else
          for (ws in this._vertexBuffers) ss.push(ws);
        return ss
      }
      updateIndices(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const us = ss.length !== this._indices.length;
            if (Gs || (this._indices = ss.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, ss, ws), us)
              for (const ss of this._meshes) ss._createGlobalSubMesh(!0)
          } else this.setIndices(ss, null, !0)
      }
      setIndexBuffer(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = ss, this._totalVertices = ws, this._totalIndices = Gs, ss.is32Bits = null === us ? ws > 65535 : us;
        for (const ns of this._meshes) ns._createGlobalSubMesh(!0), ns.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = ss, this._indexBufferIsUpdatable = Gs, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, Gs, "Geometry_" + this.id + "_IndexBuffer")), void 0 != ws && (this._totalVertices = ws);
        for (const ns of this._meshes) ns._createGlobalSubMesh(!us), ns.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      lJs(ss, ws) {
        if (!this.isReady()) return null;
        const Gs = this._indices;
        return ws || ss && 1 !== this._meshes.length ? Gs.slice() : Gs
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        ss && this._vertexArrayObjects && this._vertexArrayObjects[ss.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[ss.key]), delete this._vertexArrayObjects[ss.key])
      }
      releaseForMesh(ss, ws) {
        const Gs = this._meshes,
          us = Gs.indexOf(ss); - 1 !== us && (Gs.splice(us, 1), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject(), ss._geometry = null, 0 === Gs.length && ws && this.dispose())
      }
      applyToMesh(ss) {
        if (ss._geometry === this) return;
        const ws = ss._geometry;
        ws && ws.releaseForMesh(ss), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject();
        const Gs = this._meshes;
        ss._geometry = this, ss._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), Gs.push(ss), this.isReady() ? this._applyToMesh(ss) : this._boundingInfo && ss.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!ss && (ss = this.getVerticesData(Es.h.PositionKind), !ss)) return;
          this._extend = (0, xs.f)(ss, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(ss) {
        for (const ws in this._vertexBuffers) {
          const Gs = this._vertexBuffers[ws];
          Gs._buffer.getBuffer() || Gs.create(), ws === Es.h.PositionKind && (this._extend || this._updateExtend(), ss.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ss._createGlobalSubMesh(ss.isUnIndexed), ss._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), ss._syncGeometryWithMorphTargetManager(), ss.synchronizeInstances()
      }
      _notifyUpdate(ss) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, ss), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const ws of this._meshes) ws._markSubMeshesAsAttributesDirty()
      }
      load(ss, ws) {
        2 !== this.delayLoadState && (this.isReady() ? ws && ws() : (this.delayLoadState = 2, this._queueLoad(ss, ws)))
      }
      _queueLoad(ss, ws) {
        this.delayLoadingFile && (ss.addPendingData(this), (async () => {
          try {
            const Gs = await ss._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void ss.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(Gs), this), this.delayLoadState = 1, this._delayInfo = [], ss.removePendingData(this);
            const us = this._meshes,
              ns = us.length;
            for (let ss = 0; ss < ns; ss++) this._applyToMesh(us[ss]);
            ws && ws()
          } catch (Gs) {
            ss.removePendingData(this), ss.IH || Us.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${Gs}`)
          }
        })())
      }
      toLeftHanded() {
        const ss = this.lJs(!1);
        if (null != ss && ss.length > 0) {
          for (let ws = 0; ws < ss.length; ws += 3) {
            const Gs = ss[ws + 0];
            ss[ws + 0] = ss[ws + 2], ss[ws + 2] = Gs
          }
          this.setIndices(ss)
        }
        const ws = this.getVerticesData(Es.h.PositionKind, !1);
        if (null != ws && ws.length > 0) {
          for (let ss = 0; ss < ws.length; ss += 3) ws[ss + 2] = -ws[ss + 2];
          this.setVerticesData(Es.h.PositionKind, ws, !1)
        }
        const Gs = this.getVerticesData(Es.h.NormalKind, !1);
        if (null != Gs && Gs.length > 0) {
          for (let ss = 0; ss < Gs.length; ss += 3) Gs[ss + 2] = -Gs[ss + 2];
          this.setVerticesData(Es.h.NormalKind, Gs, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const ss = this.getVerticesData(Es.h.PositionKind);
        if (!ss || 0 === ss.length) return !1;
        for (let ws = 3 * this._positionsCache.length, Gs = this._positionsCache.length; ws < ss.length; ws += 3, ++Gs) this._positionsCache[Gs] = us.o.FromArray(ss, ws);
        for (let ws = 0, Gs = 0; ws < ss.length; ws += 3, ++Gs) this._positionsCache[Gs].set(ss[0 + ws], ss[1 + ws], ss[2 + ws]);
        return this._positionsCache.length = ss.length / 3, this._positions = this._positionsCache, !0
      }
      IH() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const Gs in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[Gs]);
          this._vertexArrayObjects = {};
          const ss = this._meshes,
            ws = ss.length;
          for (let Gs = 0; Gs < ws; Gs++) ss[Gs]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const ss = this._meshes,
          ws = ss.length;
        let Gs;
        for (Gs = 0; Gs < ws; Gs++) this.releaseForMesh(ss[Gs]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const us in this._vertexBuffers) this._vertexBuffers[us].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const ss = this._parentContainer.geometries.indexOf(this);
          ss > -1 && this._parentContainer.geometries.splice(ss, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(ss) {
        const ws = new Ms(ss, this._scene),
          Gs = this.lJs(void 0, !0);
        Gs && ws.setIndices(Gs);
        let us, ns = !1;
        for (us in this._vertexBuffers) {
          const ss = this.getVertexBuffer(us),
            Gs = ss.getData();
          if (!Gs) continue;
          const cs = ss.isUpdatable(),
            Ks = ss.getSize(),
            {
              type: bs,
              byteOffset: os,
              byteStride: Zs,
              normalized: Us
            } = ss;
          ns = ns || cs;
          let Ps = this._totalVertices;
          if (ss.getIsInstanced()) {
            let ss;
            ss = Gs instanceof Array ? 4 * Gs.length : Gs.byteLength, Ps = ss / Zs
          }
          const xs = (0, Qs.q)(Gs, Ks, bs, os, Zs, Ps, !0),
            qs = new Es.h(this._engine, xs, us, {
              updatable: cs,
              useBytes: !1,
              stride: Ks,
              size: Ks,
              offset: 0,
              type: bs,
              normalized: Us,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            });
          ws.setVerticesBuffer(qs, Ps)
        }
        for (us in ws._updatable = ns, ws.delayLoadState = this.delayLoadState, ws.delayLoadingFile = this.delayLoadingFile, ws._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) ws._delayInfo = ws._delayInfo || [], ws._delayInfo.push(us);
        return ws._boundingInfo = new os.c(this._extend.minimum, this._extend.maximum), ws
      }
      serialize() {
        const ss = {};
        return ss.id = this.id, ss.uniqueId = this.uniqueId, ss.updatable = this._updatable, Ps.c && Ps.c.HasTags(this) && (ss.tags = Ps.c.GetTags(this)), ss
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
        return this.isVerticesDataPresent(Es.h.PositionKind) && (ss.positions = this._toNumberArray(this.getVerticesData(Es.h.PositionKind)), this.isVertexBufferUpdatable(Es.h.PositionKind) && (ss.positionsUpdatable = !0)), this.isVerticesDataPresent(Es.h.NormalKind) && (ss.normals = this._toNumberArray(this.getVerticesData(Es.h.NormalKind)), this.isVertexBufferUpdatable(Es.h.NormalKind) && (ss.normalsUpdatable = !0)), this.isVerticesDataPresent(Es.h.TangentKind) && (ss.tangents = this._toNumberArray(this.getVerticesData(Es.h.TangentKind)), this.isVertexBufferUpdatable(Es.h.TangentKind) && (ss.tangentsUpdatable = !0)), this.isVerticesDataPresent(Es.h.UVKind) && (ss.uvs = this._toNumberArray(this.getVerticesData(Es.h.UVKind)), this.isVertexBufferUpdatable(Es.h.UVKind) && (ss.uvsUpdatable = !0)), this.isVerticesDataPresent(Es.h.UV2Kind) && (ss.uvs2 = this._toNumberArray(this.getVerticesData(Es.h.UV2Kind)), this.isVertexBufferUpdatable(Es.h.UV2Kind) && (ss.uvs2Updatable = !0)), this.isVerticesDataPresent(Es.h.UV3Kind) && (ss.uvs3 = this._toNumberArray(this.getVerticesData(Es.h.UV3Kind)), this.isVertexBufferUpdatable(Es.h.UV3Kind) && (ss.uvs3Updatable = !0)), this.isVerticesDataPresent(Es.h.UV4Kind) && (ss.uvs4 = this._toNumberArray(this.getVerticesData(Es.h.UV4Kind)), this.isVertexBufferUpdatable(Es.h.UV4Kind) && (ss.uvs4Updatable = !0)), this.isVerticesDataPresent(Es.h.UV5Kind) && (ss.uvs5 = this._toNumberArray(this.getVerticesData(Es.h.UV5Kind)), this.isVertexBufferUpdatable(Es.h.UV5Kind) && (ss.uvs5Updatable = !0)), this.isVerticesDataPresent(Es.h.UV6Kind) && (ss.uvs6 = this._toNumberArray(this.getVerticesData(Es.h.UV6Kind)), this.isVertexBufferUpdatable(Es.h.UV6Kind) && (ss.uvs6Updatable = !0)), this.isVerticesDataPresent(Es.h.ColorKind) && (ss.colors = this._toNumberArray(this.getVerticesData(Es.h.ColorKind)), this.isVertexBufferUpdatable(Es.h.ColorKind) && (ss.colorsUpdatable = !0)), this.isVerticesDataPresent(Es.h.MatricesIndicesKind) && (ss.matricesIndices = this._toNumberArray(this.getVerticesData(Es.h.MatricesIndicesKind)), ss.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(Es.h.MatricesIndicesKind) && (ss.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(Es.h.MatricesWeightsKind) && (ss.matricesWeights = this._toNumberArray(this.getVerticesData(Es.h.MatricesWeightsKind)), this.isVertexBufferUpdatable(Es.h.MatricesWeightsKind) && (ss.matricesWeightsUpdatable = !0)), ss.indices = this._toNumberArray(this.lJs()), ss
      }
      static ExtractFromMesh(ss, ws) {
        const Gs = ss._geometry;
        return Gs ? Gs.copy(ws) : null
      }
      static RandomId() {
        return Zs.h.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(ss, ws) {
        for (let Gs = 0; Gs < ws.geometries.length; Gs++)
          if (ws.geometries[Gs]._loadedUniqueId === ss) return ws.geometries[Gs];
        return null
      }
      static _ImportGeometry(ss, ws) {
        const Gs = ws.RY(),
          us = ss.geometryUniqueId,
          cs = ss.geometryId;
        if (us || cs) {
          const ss = us ? this._GetGeometryByLoadedUniqueId(us, Gs) : Gs.getGeometryById(cs);
          ss && ss.applyToMesh(ws)
        } else if (ss instanceof ArrayBuffer) {
          const Gs = ws._binaryInfo;
          if (Gs.positionsAttrDesc && Gs.positionsAttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.positionsAttrDesc.offset, Gs.positionsAttrDesc.count);
            ws.setVerticesData(Es.h.PositionKind, us, !1)
          }
          if (Gs.normalsAttrDesc && Gs.normalsAttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.normalsAttrDesc.offset, Gs.normalsAttrDesc.count);
            ws.setVerticesData(Es.h.NormalKind, us, !1)
          }
          if (Gs.tangetsAttrDesc && Gs.tangetsAttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.tangetsAttrDesc.offset, Gs.tangetsAttrDesc.count);
            ws.setVerticesData(Es.h.TangentKind, us, !1)
          }
          if (Gs.uvsAttrDesc && Gs.uvsAttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.uvsAttrDesc.offset, Gs.uvsAttrDesc.count);
            if (ks.d)
              for (let ss = 1; ss < us.length; ss += 2) us[ss] = 1 - us[ss];
            ws.setVerticesData(Es.h.UVKind, us, !1)
          }
          if (Gs.uvs2AttrDesc && Gs.uvs2AttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.uvs2AttrDesc.offset, Gs.uvs2AttrDesc.count);
            if (ks.d)
              for (let ss = 1; ss < us.length; ss += 2) us[ss] = 1 - us[ss];
            ws.setVerticesData(Es.h.UV2Kind, us, !1)
          }
          if (Gs.uvs3AttrDesc && Gs.uvs3AttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.uvs3AttrDesc.offset, Gs.uvs3AttrDesc.count);
            if (ks.d)
              for (let ss = 1; ss < us.length; ss += 2) us[ss] = 1 - us[ss];
            ws.setVerticesData(Es.h.UV3Kind, us, !1)
          }
          if (Gs.uvs4AttrDesc && Gs.uvs4AttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.uvs4AttrDesc.offset, Gs.uvs4AttrDesc.count);
            if (ks.d)
              for (let ss = 1; ss < us.length; ss += 2) us[ss] = 1 - us[ss];
            ws.setVerticesData(Es.h.UV4Kind, us, !1)
          }
          if (Gs.uvs5AttrDesc && Gs.uvs5AttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.uvs5AttrDesc.offset, Gs.uvs5AttrDesc.count);
            if (ks.d)
              for (let ss = 1; ss < us.length; ss += 2) us[ss] = 1 - us[ss];
            ws.setVerticesData(Es.h.UV5Kind, us, !1)
          }
          if (Gs.uvs6AttrDesc && Gs.uvs6AttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.uvs6AttrDesc.offset, Gs.uvs6AttrDesc.count);
            if (ks.d)
              for (let ss = 1; ss < us.length; ss += 2) us[ss] = 1 - us[ss];
            ws.setVerticesData(Es.h.UV6Kind, us, !1)
          }
          if (Gs.colorsAttrDesc && Gs.colorsAttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.colorsAttrDesc.offset, Gs.colorsAttrDesc.count);
            ws.setVerticesData(Es.h.ColorKind, us, !1, Gs.colorsAttrDesc.stride)
          }
          if (Gs.matricesIndicesAttrDesc && Gs.matricesIndicesAttrDesc.count > 0) {
            const us = new Int32Array(ss, Gs.matricesIndicesAttrDesc.offset, Gs.matricesIndicesAttrDesc.count),
              ns = [];
            for (let ss = 0; ss < us.length; ss++) {
              const ws = us[ss];
              ns.push(255 & ws), ns.push((65280 & ws) >> 8), ns.push((16711680 & ws) >> 16), ns.push(ws >> 24 & 255)
            }
            ws.setVerticesData(Es.h.MatricesIndicesKind, ns, !1)
          }
          if (Gs.matricesIndicesExtraAttrDesc && Gs.matricesIndicesExtraAttrDesc.count > 0) {
            const us = new Int32Array(ss, Gs.matricesIndicesExtraAttrDesc.offset, Gs.matricesIndicesExtraAttrDesc.count),
              ns = [];
            for (let ss = 0; ss < us.length; ss++) {
              const ws = us[ss];
              ns.push(255 & ws), ns.push((65280 & ws) >> 8), ns.push((16711680 & ws) >> 16), ns.push(ws >> 24 & 255)
            }
            ws.setVerticesData(Es.h.MatricesIndicesExtraKind, ns, !1)
          }
          if (Gs.matricesWeightsAttrDesc && Gs.matricesWeightsAttrDesc.count > 0) {
            const us = new Float32Array(ss, Gs.matricesWeightsAttrDesc.offset, Gs.matricesWeightsAttrDesc.count);
            ws.setVerticesData(Es.h.MatricesWeightsKind, us, !1)
          }
          if (Gs.indicesAttrDesc && Gs.indicesAttrDesc.count > 0) {
            const us = new Int32Array(ss, Gs.indicesAttrDesc.offset, Gs.indicesAttrDesc.count);
            ws.setIndices(us, null)
          }
          if (Gs.subMeshesAttrDesc && Gs.subMeshesAttrDesc.count > 0) {
            const us = new Int32Array(ss, Gs.subMeshesAttrDesc.offset, 5 * Gs.subMeshesAttrDesc.count);
            ws.JI = [];
            for (let ss = 0; ss < Gs.subMeshesAttrDesc.count; ss++) {
              const Gs = us[5 * ss + 0],
                ns = us[5 * ss + 1],
                cs = us[5 * ss + 2],
                Es = us[5 * ss + 3],
                bs = us[5 * ss + 4];
              Ks.d.AddToMesh(Gs, ns, cs, Es, bs, ws)
            }
          }
        } else if (ss.positions && ss.normals && ss.indices) {
          if (ws.setVerticesData(Es.h.PositionKind, ss.positions, ss.positions._updatable || ss.positionsUpdatable), ws.setVerticesData(Es.h.NormalKind, ss.normals, ss.normals._updatable || ss.normalsUpdatable), ss.tangents && ws.setVerticesData(Es.h.TangentKind, ss.tangents, ss.tangents._updatable || ss.tangentsUpdatable), ss.uvs && ws.setVerticesData(Es.h.UVKind, ss.uvs, ss.uvs._updatable || ss.uvsUpdatable), ss.uvs2 && ws.setVerticesData(Es.h.UV2Kind, ss.uvs2, ss.uvs2._updatable || ss.uvs2Updatable), ss.uvs3 && ws.setVerticesData(Es.h.UV3Kind, ss.uvs3, ss.uvs3._updatable || ss.uvs3Updatable), ss.uvs4 && ws.setVerticesData(Es.h.UV4Kind, ss.uvs4, ss.uvs4._updatable || ss.uvs4Updatable), ss.uvs5 && ws.setVerticesData(Es.h.UV5Kind, ss.uvs5, ss.uvs5._updatable || ss.uvs5Updatable), ss.uvs6 && ws.setVerticesData(Es.h.UV6Kind, ss.uvs6, ss.uvs6._updatable || ss.uvs6Updatable), ss.colors && ws.setVerticesData(Es.h.ColorKind, ns.e.CheckColors4(ss.colors, ss.positions.length / 3), ss.colors._updatable), ss.matricesIndices)
            if (ss.matricesIndices._isExpanded || ss.matricesIndicesExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExpanded, ws.setVerticesData(Es.h.MatricesIndicesKind, ss.matricesIndices, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable);
            else {
              const Gs = [];
              for (let ws = 0; ws < ss.matricesIndices.length; ws++) {
                const us = ss.matricesIndices[ws];
                Gs.push(255 & us), Gs.push((65280 & us) >> 8), Gs.push((16711680 & us) >> 16), Gs.push(us >> 24 & 255)
              }
              ws.setVerticesData(Es.h.MatricesIndicesKind, Gs, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable)
            } if (ss.matricesIndicesExtra)
            if (ss.matricesIndicesExtraExpanded || ss.matricesIndicesExtra._isExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExtraExpanded, ws.setVerticesData(Es.h.MatricesIndicesExtraKind, ss.matricesIndicesExtra, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable);
            else {
              const Gs = [];
              for (let ws = 0; ws < ss.matricesIndicesExtra.length; ws++) {
                const us = ss.matricesIndicesExtra[ws];
                Gs.push(255 & us), Gs.push((65280 & us) >> 8), Gs.push((16711680 & us) >> 16), Gs.push(us >> 24 & 255)
              }
              ws.setVerticesData(Es.h.MatricesIndicesExtraKind, Gs, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable)
            } ss.matricesWeights && (Ms._CleanMatricesWeights(ss, ws), ws.setVerticesData(Es.h.MatricesWeightsKind, ss.matricesWeights, ss.matricesWeights._updatable)), ss.matricesWeightsExtra && ws.setVerticesData(Es.h.MatricesWeightsExtraKind, ss.matricesWeightsExtra, ss.matricesWeights._updatable), ws.setIndices(ss.indices, null)
        }
        if (ss.JI) {
          ws.JI = [];
          for (let Gs = 0; Gs < ss.JI.length; Gs++) {
            const us = ss.JI[Gs];
            Ks.d.AddToMesh(us.materialIndex, us.verticesStart, us.verticesCount, us.indexStart, us.indexCount, ws)
          }
        }
        ws._shouldGenerateFlatShading && (ws.convertToFlatShadedMesh(), ws._shouldGenerateFlatShading = !1), ws.computeWorldMatrix(!0), Gs.onMeshImportedObservable.notifyObservers(ws)
      }
      static _CleanMatricesWeights(ss, ws) {
        const Gs = .001;
        if (!bs.c.CleanBoneMatrixWeights) return;
        let us;
        if (!(ss.skeletonId > -1)) return;
        {
          const Gs = ws.RY().getLastSkeletonById(ss.skeletonId);
          if (!Gs) return;
          us = Gs.bones.length
        }
        const ns = ws.getVerticesData(Es.h.MatricesIndicesKind),
          cs = ws.getVerticesData(Es.h.MatricesIndicesExtraKind),
          Ks = ss.matricesWeights,
          os = ss.matricesWeightsExtra,
          Zs = ss.numBoneInfluencer,
          Us = Ks.length;
        for (let Es = 0; Es < Us; Es += 4) {
          let ss = 0,
            ws = -1;
          for (let us = 0; us < 4; us++) {
            const ns = Ks[Es + us];
            ss += ns, ns < Gs && ws < 0 && (ws = us)
          }
          if (os)
            for (let us = 0; us < 4; us++) {
              const ns = os[Es + us];
              ss += ns, ns < Gs && ws < 0 && (ws = us + 4)
            }
          if ((ws < 0 || ws > Zs - 1) && (ws = Zs - 1), ss > Gs) {
            const ws = 1 / ss;
            for (let ss = 0; ss < 4; ss++) Ks[Es + ss] *= ws;
            if (os)
              for (let ss = 0; ss < 4; ss++) os[Es + ss] *= ws
          } else ws >= 4 ? (os[Es + ws - 4] = 1 - ss, cs[Es + ws - 4] = us) : (Ks[Es + ws] = 1 - ss, ns[Es + ws] = us)
        }
        ws.setVerticesData(Es.h.MatricesIndicesKind, ns), ss.matricesWeightsExtra && ws.setVerticesData(Es.h.MatricesIndicesExtraKind, cs)
      }
      static Parse(ss, ws, Gs) {
        const ns = new Ms(ss.id, ws, void 0, ss.updatable);
        return ns._loadedUniqueId = ss.uniqueId, Ps.c && Ps.c.AddTagsTo(ns, ss.tags), ss.delayLoadingFile ? (ns.delayLoadState = 4, ns.delayLoadingFile = Gs + ss.delayLoadingFile, ns._boundingInfo = new os.c(us.o.FromArray(ss.boundingBoxMinimum), us.o.FromArray(ss.boundingBoxMaximum)), ns._delayInfo = [], ss.hasUVs && ns._delayInfo.push(Es.h.UVKind), ss.hasUVs2 && ns._delayInfo.push(Es.h.UV2Kind), ss.hasUVs3 && ns._delayInfo.push(Es.h.UV3Kind), ss.hasUVs4 && ns._delayInfo.push(Es.h.UV4Kind), ss.hasUVs5 && ns._delayInfo.push(Es.h.UV5Kind), ss.hasUVs6 && ns._delayInfo.push(Es.h.UV6Kind), ss.hasColors && ns._delayInfo.push(Es.h.ColorKind), ss.hasMatricesIndices && ns._delayInfo.push(Es.h.MatricesIndicesKind), ss.hasMatricesWeights && ns._delayInfo.push(Es.h.MatricesWeightsKind), ns._delayLoadingFunction = cs.e.ImportVertexData) : cs.e.ImportVertexData(ss, ns), ws.pushGeometry(ns, !0), ns
      }
    }
  },
  44969: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us,
      h: () => qs
    });
    var us = Gs(41092),
      ns = Gs(42727),
      cs = Gs(44937),
      Es = Gs(44907),
      Ks = Gs(42718),
      bs = Gs(44945),
      os = Gs(44657),
      Zs = Gs(41135);
    class Us extends cs.e {
      constructor(ss, ws) {
        super(ss, ws.RY()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, ws.Pus(this), this._sourceMesh = ws, this._unIndexed = ws._unIndexed, this.position.iW(ws.position), this.rotation.iW(ws.rotation), this.Ro.iW(ws.Ro), ws.rotationQuaternion && (this.rotationQuaternion = ws.rotationQuaternion.clone()), this.animations = ws.animations.slice();
        for (const Gs of ws.getAnimationRanges()) null != Gs && this.createAnimationRange(Gs.name, Gs.from, Gs.to);
        if (this.infiniteDistance = ws.infiniteDistance, this.setPivotMatrix(ws.getPivotMatrix()), ws.skeleton || ws.morphTargetManager || !ws.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const ss = ws.P_();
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
        this._sourceMesh?.receiveShadows !== ss && ns.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(ss) {
        this._sourceMesh?.material !== ss && ns.c.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(ss) {
        this._sourceMesh?.visibility !== ss && ns.c.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(ss) {
        this._sourceMesh?.skeleton !== ss && ns.c.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(ss) {
        this._sourceMesh && ss !== this._sourceMesh.renderingGroupId && ns.c.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(ss) {
        this._sourceMesh && ss !== this._sourceMesh.meshBlendingTag && ns.c.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get dbs() {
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
      getVerticesData(ss, ws, Gs) {
        return this._sourceMesh.getVerticesData(ss, ws, Gs)
      }
      copyVerticesData(ss, ws) {
        this._sourceMesh.copyVerticesData(ss, ws)
      }
      getVertexBuffer(ss, ws) {
        return this._sourceMesh.getVertexBuffer(ss, ws)
      }
      setVerticesData(ss, ws, Gs, us) {
        return this.dbs && this.dbs.setVerticesData(ss, ws, Gs, us), this.dbs
      }
      updateVerticesData(ss, ws, Gs, us) {
        return this.dbs && this.dbs.updateVerticesData(ss, ws, Gs, us), this.dbs
      }
      setIndices(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.dbs && this.dbs.setIndices(ss, ws), this.dbs
      }
      isVerticesDataPresent(ss) {
        return this._sourceMesh.isVerticesDataPresent(ss)
      }
      lJs() {
        return this._sourceMesh.lJs()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let ss, ws = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Gs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.P_().isLocked) return this;
        ss = "object" === typeof ws ? ws : {
          applySkeleton: ws,
          applyMorph: Gs
        };
        const us = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(ss, null, os.h.PositionKind), us), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(ss, ws) {
        if (super._activate(ss, ws), this._sourceMesh.JI || ns.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, ss), ws) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== bs.h.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new us.d);
          const ss = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, us.l.AP[7].iW(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.iW(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.iW(us.l.AP[7]), this._currentLOD._masterMesh = ss, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get kN() {
        return !0
      }
      getLOD(ss) {
        if (!ss) return this;
        const ws = this.dbs.getLODLevels();
        if (ws && 0 !== ws.length) {
          const ws = this.P_();
          this._currentLOD = this.dbs.getLOD(ss, ws.ybs)
        } else this._currentLOD = this.dbs;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(ss) {
        return this.dbs._preActivateForIntermediateRendering(ss)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.JI)
          for (let ss = 0; ss < this._sourceMesh.JI.length; ss++) this._sourceMesh.JI[ss].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.P_().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const us = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(ss);
        if (Ks.b.DeepCopy(this, us, ["name", "JI", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "dbs", "kN", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "Abs", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "bos", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), ws && (us.parent = ws), !Gs)
          for (let ns = 0; ns < this.RY().meshes.length; ns++) {
            const ss = this.RY().meshes[ns];
            ss.parent === this && ss.clone(ss.name, us)
          }
        return us.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(us), us
      }
      dispose(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.qus(this), super.dispose(ss, ws)
      }
      _serializeAsParent(ss) {
        super._serializeAsParent(ss), ss.parentId = this._sourceMesh.uniqueId, ss.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const us = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0, ws && ws.newSourcedMesh);
        us && Gs && Gs(this, us);
        for (const ns of this.getChildTransformNodes(!0)) ns.instantiateHierarchy(us, ws, Gs);
        return us
      }
    }
    let Ps = !1;

    function xs(ss, ws, Gs, us, ns) {
      for (let cs = 0; cs < ws.length; cs++) {
        const Es = ss[ws[cs]] ?? 0,
          Ks = ns + Gs[cs];
        Es.toArray ? Es.toArray(us, Ks) : Es.copyToArray ? Es.copyToArray(us, Ks) : us[Ks] = Es
      }
    }

    function qs() {
      Ps || (Ps = !0, Es.d._instancedMeshFactory = (ss, ws) => {
        const Gs = new Us(ss, ws);
        if (ws.U_) {
          Gs.U_ = {};
          for (const ss in ws.U_) Gs.U_[ss] = ws.U_[ss]
        }
        return Gs
      }, Es.d.prototype.o_ = function(ss, ws) {
        if (!this.U_) {
          this.U_ = {};
          for (const ss of this.instances) ss.U_ = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.NP().getCaps().vertexArrayObject ? {} : void 0
        }), this.U_[ss] = null, this._userInstancedBuffersStorage.strides[ss] = ws;
        const Gs = this._userInstancedBuffersStorage;
        Gs.interleavedKinds = [], Gs.interleavedOffsets = [], Gs.interleavedRowStride = 0;
        for (const us in Gs.strides) Gs.interleavedKinds.push(us), Gs.interleavedOffsets.push(Gs.interleavedRowStride), Gs.interleavedRowStride += Gs.strides[us];
        Gs.interleavedData = new Float32Array(32 * Gs.interleavedRowStride);
        for (const us in Gs.interleavedBuffers) Gs.interleavedBuffers[us].buffer.dispose();
        Gs.interleavedBuffers = {}, Gs.vertexBuffers[ss] = null;
        for (const us of this.instances) us.U_[ss] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, Es.d.prototype._processInstancedBuffers = function(ss, ws) {
        const Gs = this._userInstancedBuffersStorage,
          us = Gs.interleavedRowStride;
        if (!us) return;
        const ns = ss ? ss.length : 0,
          cs = (ns + 1) * us;
        let Es = Gs.interleavedData;
        if (Es.length < cs) {
          let ss = Es.length;
          for (; ss < cs;) ss *= 2;
          Es = Gs.interleavedData = new Float32Array(ss)
        }
        const Ks = Gs.interleavedKinds,
          bs = Gs.interleavedOffsets;
        let Zs = 0;
        ws && (xs(this.U_, Ks, bs, Es, Zs), Zs += us);
        for (let os = 0; os < ns; os++) xs(ss[os].U_, Ks, bs, Es, Zs), Zs += us;
        let Us = "shared",
          Ps = Gs.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (Us = this._instanceDataStorage.engine.currentRenderPassId, Gs.renderPasses || (Gs.renderPasses = {}), Gs.renderPasses[Us] || (Gs.renderPasses[Us] = {}), Ps = Gs.renderPasses[Us]);
        const qs = Gs.interleavedBuffers[Us];
        let ks = !qs || qs.data !== Es;
        for (let os = 0; !ks && os < Ks.length; os++) ks = !Ps[Ks[os]];
        if (!ks) return void qs.buffer.updateDirectly(Es, 0);
        qs?.buffer.dispose();
        const Qs = new os.c(this.NP(), Es, !0, us, !1, !0);
        for (let os = 0; os < Ks.length; os++) {
          const ss = Ks[os],
            ws = Qs.createVertexBuffer(ss, bs[os], Gs.strides[ss]);
          ws.hashCode += ws.byteOffset * 2 ** 24, Ps[ss] = ws
        }
        Gs.interleavedBuffers[Us] = {
          buffer: Qs,
          data: Es
        }, this._invalidateInstanceVertexArrayObject()
      }, Es.d.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const ss in this._userInstancedBuffersStorage.vertexArrayObjects) this.NP().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[ss]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, Es.d.prototype._disposeInstanceSpecificData = function() {
        for (const ws in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[ws].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const ws in this.U_) this._userInstancedBuffersStorage.vertexBuffers[ws] && this._userInstancedBuffersStorage.vertexBuffers[ws].dispose();
        const ss = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (ss) {
          for (const ws in ss) ss[ws].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.U_ = {}
      }, (0, Zs.c)("BABYLON.InstancedMesh", Us))
    }
  },
  44907: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => is,
      e: () => ww,
      h: () => Ys
    });
    var us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms = Gs(41119),
      ls = Gs(44603),
      Cs = Gs(44550),
      ms = Gs(42718),
      gs = Gs(44539),
      rs = Gs(44911),
      Ds = Gs(44732),
      ys = Gs(41092),
      Fs = Gs(41193),
      zs = Gs(44736),
      Os = Gs(44657),
      Is = Gs(44917),
      es = Gs(44925),
      Bs = Gs(44937),
      Hs = Gs(44803),
      Ts = Gs(44796),
      hs = Gs(44882),
      Ss = Gs(44947),
      ts = Gs(44927),
      Rs = Gs(44535),
      Ws = Gs(42727),
      Vs = Gs(41135),
      Ls = Gs(44391),
      ps = Gs(44680);
    class vs {
      constructor(ss, ws) {
        this.distanceOrScreenCoverage = ss, this.mesh = ws
      }
    }
    class Ys {}
    class as {
      constructor() {
        this.batchCache = new Ns(this), this.batchCacheReplacementModeInFrozenMode = new Ns(this), this.instancesBufferSize = 2048
      }
    }
    class fs {
      constructor() {
        this.renderPasses = {}
      }
    }
    class Ns {
      constructor(ss) {
        this.parent = ss, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class Xs {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class As {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const ds = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class is extends Bs.e {
      static _GetDefaultSideOrientation(ss) {
        return ss || is.FRONTSIDE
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
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ss && (ss && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(Os.h.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(Os.h.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = ss, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new Ms.b), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new Ms.b), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new Ms.b), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new Ms.b), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new Ms.b), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(ss) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(ss)
      }
      get Abs() {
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
      _copySource(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ns = this.RY();
        if (ss._geometry && ss._geometry.applyToMesh(this), ms.b.DeepCopy(ss, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Abs", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "kN", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "bos", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = ss, ns.useClonedMeshMap && (ss._internalMeshDataInfo.meshMap || (ss._internalMeshDataInfo.meshMap = {}), ss._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = ss._originalBuilderSideOrientation, this._creationDataStorage = ss._creationDataStorage, ss._ranges) {
          const ws = ss._ranges;
          for (const ss in ws) Object.prototype.hasOwnProperty.call(ws, ss) && ws[ss] && this.createAnimationRange(ss, ws[ss].from, ws[ss].to)
        }
        if (ss.metadata && ss.metadata.clone ? this.metadata = ss.metadata.clone() : this.metadata = ss.metadata, this._internalMetadata = ss._internalMetadata, this.meshBlendingTag = ss.meshBlendingTag, gs.c && gs.c.HasTags(ss) && gs.c.AddTagsTo(this, gs.c.GetTags(ss, !0)), this.Rm(ss.isEnabled(!1)), this.parent = ss.parent, this.setPivotMatrix(ss.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + ss.id, this.material = ss.material, !ws) {
          const ns = ss.getDescendants(!0);
          for (let ss = 0; ss < ns.length; ss++) {
            const cs = ns[ss];
            cs._isMesh ? (ds.parent = this, ds.doNotCloneChildren = ws, ds.clonePhysicsImpostor = Gs, ds.cloneThinInstances = us, cs.clone(this.name + "." + cs.name, ds)) : cs.clone && cs.clone(this.name + "." + cs.name, this)
          }
        }
        if (ss.morphTargetManager && (this.morphTargetManager = ss.morphTargetManager), (0, Ls.c)(ns.getPhysicsEngine)) {
          const ws = ns.getPhysicsEngine();
          if (Gs && ws)
            if (1 === ws.getPluginVersion()) {
              const Gs = ws.getImpostorForPhysicsObject(ss);
              Gs && (this.physicsImpostor = Gs.clone(this))
            } else 2 === ws.getPluginVersion() && ss.physicsBody && ss.physicsBody.clone(this)
        }
        for (let cs = 0; cs < ns.xI.length; cs++) {
          const ws = ns.xI[cs];
          ws.emitter === ss && ws.clone(ws.name, this)
        }
        if (this.skeleton = ss.skeleton, us && (ss._thinInstanceDataStorage.matrixData ? (this.Fus("matrix", new Float32Array(ss._thinInstanceDataStorage.matrixData), 16, !ss._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = ss._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = ss._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = ss._thinInstanceDataStorage.matrixBufferSize, ss._userThinInstanceBuffersStorage)) {
          const ws = ss._userThinInstanceBuffersStorage;
          for (const ss in ws.data) this.Fus(ss, new Float32Array(ws.data[ss]), ws.strides[ss], !ws.vertexBuffers?.[ss]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[ss] = ws.sizes[ss]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(ss) {
        let ws, Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          cs = arguments.length > 4 ? arguments[4] : void 0,
          Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(ss, Gs), this._internalMeshDataInfo = new As, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Xs, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = is.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, Gs = this.RY(), this._instanceDataStorage = new fs, this._instanceDataStorage.engine = Gs.NP(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new as), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (ss, ws, Gs) => {
          ss && Gs && (this._uniformBuffer ? this.transferToEffect(ws) : Gs.bindOnlyWorldMatrix(ws))
        };
        let Ks = !1;
        if (us && void 0 === us._addToSceneRootNodes) {
          const ss = us;
          ws = ss.parent ?? null, ns = ss.source ?? null, cs = ss.doNotCloneChildren ?? !1, Es = ss.clonePhysicsImpostor ?? !0, Ks = ss.cloneThinInstances ?? !1
        } else ws = us;
        ns && this._copySource(ns, cs, Es, Ks), null !== ws && (this.parent = ws), this._instanceDataStorage.hardwareInstancedRendering = this.NP().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ss => {
          ss.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new Ms.b(this._internalMeshDataInfo._onMeshReadyObserverAdded), ns && ns.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const us = 0 === this.getTotalVertices() || ws && ws.doNotInstantiate && (!0 === ws.doNotInstantiate || ws.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        us.parent = ss || this.parent, us.position = this.position.clone(), us.Ro = this.Ro.clone(), this.rotationQuaternion ? us.rotationQuaternion = this.rotationQuaternion.clone() : us.rotation = this.rotation.clone(), Gs && Gs(this, us);
        for (const ns of this.getChildTransformNodes(!0)) "InstancedMesh" === ns.getClassName() && "Mesh" === us.getClassName() && ns.dbs === this ? ns.instantiateHierarchy(us, {
          doNotInstantiate: ws && ws.doNotInstantiate || !1,
          newSourcedMesh: us
        }, Gs) : ns.instantiateHierarchy(us, ws, Gs);
        return us
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(ss) {
        let ws = super.toString(ss);
        if (ws += ", n vertices: " + this.getTotalVertices(), ws += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let Gs = 0; Gs < this.animations.length; Gs++) ws += ", animation[0]: " + this.animations[Gs].toString(ss);
        if (ss)
          if (this._geometry) {
            const ss = this.lJs(),
              Gs = this.getVerticesData(Os.h.PositionKind);
            Gs && ss && (ws += ", flat shading: " + (Gs.length / 3 === ss.length ? "YES" : "NO"))
          } else ws += ", flat shading: UNKNOWN";
        return ws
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
        this._internalMeshDataInfo._LODLevels.sort(((ws, Gs) => ws.distanceOrScreenCoverage < Gs.distanceOrScreenCoverage ? ss : ws.distanceOrScreenCoverage > Gs.distanceOrScreenCoverage ? -ss : 0))
      }
      addLODLevel(ss, ws) {
        if (ws && ws._masterMesh) return Ws.c.Warn("You cannot use a mesh as LOD level twice"), this;
        const Gs = new vs(ss, ws);
        return this._internalMeshDataInfo._LODLevels.push(Gs), ws && (ws._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(ss) {
        const ws = this._internalMeshDataInfo;
        for (let Gs = 0; Gs < ws._LODLevels.length; Gs++) {
          const us = ws._LODLevels[Gs];
          if (us.distanceOrScreenCoverage === ss) return us.mesh
        }
        return null
      }
      removeLODLevel(ss) {
        const ws = this._internalMeshDataInfo;
        for (let Gs = 0; Gs < ws._LODLevels.length; Gs++) ws._LODLevels[Gs].mesh === ss && (ws._LODLevels.splice(Gs, 1), ss && (ss._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(ss, ws) {
        const Gs = this._internalMeshDataInfo;
        if (!Gs._LODLevels || 0 === Gs._LODLevels.length) return this;
        const us = ws || this.P_().ybs,
          ns = ss.mode === Ds.e.ORTHOGRAPHIC_CAMERA ? ss.minZ : us.centerWorld.subtract(ss.globalPosition).length();
        let cs = ns,
          Es = 1;
        if (Gs._useLODScreenCoverage) {
          const ws = ss.screenArea;
          let Gs = us.radiusWorld * ss.minZ / ns;
          Gs = Gs * Gs * Math.PI, cs = Gs / ws, Es = -1
        }
        if (Es * Gs._LODLevels[Gs._LODLevels.length - 1].distanceOrScreenCoverage > Es * cs) return this.onLODLevelSelection && this.onLODLevelSelection(cs, this, this), this;
        for (let Ks = 0; Ks < Gs._LODLevels.length; Ks++) {
          const ss = Gs._LODLevels[Ks];
          if (Es * ss.distanceOrScreenCoverage < Es * cs) {
            if (ss.mesh) {
              if (4 === ss.mesh.delayLoadState) return ss.mesh._checkDelayState(), this;
              if (2 === ss.mesh.delayLoadState) return this;
              ss.mesh._preActivate(), ss.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(cs, this, ss.mesh), ss.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(cs, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(ss, ws, Gs, us) {
        if (!this._geometry) return null;
        let ns = us ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]?.getFloatData(this.instances.length + 1, Gs || ws && 1 !== this._geometry.meshes.length);
        return ns || (ns = this._geometry.getVerticesData(ss, ws, Gs)), ns
      }
      copyVerticesData(ss, ws) {
        this._geometry && this._geometry.copyVerticesData(ss, ws)
      }
      getVertexBuffer(ss, ws) {
        return this._geometry ? (ws ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]) ?? this._geometry.getVertexBuffer(ss) : null
      }
      isVerticesDataPresent(ss, ws) {
        return this._geometry ? !ws && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[ss] || this._geometry.isVerticesDataPresent(ss) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss)
      }
      isVertexBufferUpdatable(ss, ws) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss);
        if (!ws) {
          const ws = this._userInstancedBuffersStorage?.vertexBuffers[ss];
          if (ws) return ws.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(ss)
      }
      getVerticesDataKinds(ss) {
        if (!this._geometry) {
          const ss = [];
          if (this._delayInfo)
            for (const ws of this._delayInfo) ss.push(ws);
          return ss
        }
        const ws = this._geometry.getVerticesDataKinds();
        if (!ss && this._userInstancedBuffersStorage)
          for (const Gs in this._userInstancedBuffersStorage.vertexBuffers) - 1 === ws.indexOf(Gs) && ws.push(Gs);
        return ws
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      lJs(ss, ws) {
        return this._geometry ? this._geometry.lJs(ss, ws) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(ss)) return !1;
        if (!this.JI || 0 === this.JI.length) return !0;
        if (!ss) return !0;
        const Gs = this.NP(),
          us = this.RY(),
          ns = ws || Gs.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const cs = this.material || us.defaultMaterial;
        if (cs)
          if (cs._storeEffectOnSubMeshes)
            for (const Ks of this.JI) {
              const ss = Ks.sx();
              if (ss)
                if (ss._storeEffectOnSubMeshes) {
                  if (!ss.isReadyForSubMesh(this, Ks, ns)) return !1
                } else if (!ss.isReady(this, ns)) return !1
            } else if (!cs.isReady(this, ns)) return !1;
        const Es = Gs.currentRenderPassId;
        for (const Ks of this.lightSources) {
          const ss = Ks.getShadowGenerators();
          if (!ss) continue;
          const ws = ss.values();
          for (let us = ws.next(); !0 !== us.done; us = ws.next()) {
            const ss = us.value;
            if (ss && (!ss.getShadowMap()?.renderList || ss.getShadowMap()?.renderList && -1 !== ss.getShadowMap()?.renderList?.indexOf(this))) {
              const ws = ss.getShadowMap().renderPassIds ?? [Gs.currentRenderPassId];
              for (let us = 0; us < ws.length; ++us) {
                Gs.currentRenderPassId = ws[us];
                for (const ws of this.JI)
                  if (!ss.isReady(ws, ns, ws.sx()?.needAlphaBlendingForMesh(this) ?? !1)) return Gs.currentRenderPassId = Es, !1
              }
              Gs.currentRenderPassId = Es
            }
          }
        }
        for (const Ks of this._internalMeshDataInfo._LODLevels)
          if (Ks.mesh && !Ks.mesh.isReady(ns)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      wx() {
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
        let ws = this._instanceDataStorage.renderPasses[ss];
        return ws || (ws = new as, this._instanceDataStorage.renderPasses[ss] = ws), ws
      }
      _preActivate() {
        const ss = this._internalMeshDataInfo,
          ws = this.RY().getRenderId();
        return ss._preActivateId === ws || (ss._preActivateId = ws, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(ss) {
        const ws = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return ws.visibleInstances && (ws.visibleInstances.intermediateDefaultRenderId = ss), this
      }
      _registerInstanceForRenderId(ss, ws) {
        const Gs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Gs.visibleInstances || (Gs.visibleInstances = {
          defaultRenderId: ws,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), Gs.visibleInstances[ws] || (void 0 === Gs.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete Gs.visibleInstances[Gs.previousRenderId], Gs.previousRenderId = ws, Gs.visibleInstances[ws] = new Array), Gs.visibleInstances[ws].push(ss), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.iP || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let ss, ws = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Gs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.P_().isLocked) return this;
        ss = "object" === typeof ws ? ws : {
          applySkeleton: ws,
          applyMorph: Gs
        };
        const us = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(ss, null, Os.h.PositionKind), us), this
      }
      _createGlobalSubMesh(ss) {
        const ws = this.getTotalVertices();
        if (!ws || !this.lJs()) return null;
        if (this.JI && this.JI.length > 0) {
          const Gs = this.lJs();
          if (!Gs) return null;
          const us = Gs.length;
          let ns = !1;
          if (ss) ns = !0;
          else
            for (const ss of this.JI) {
              if (ss.indexStart + ss.indexCount > us) {
                ns = !0;
                break
              }
              if (ss.verticesStart + ss.verticesCount > ws) {
                ns = !0;
                break
              }
            }
          if (!ns) return this.JI[0]
        }
        return this.releaseSubMeshes(), new Hs.d(0, 0, ws, 0, this.getTotalIndices() || (this.isUnIndexed ? ws : 0), this)
      }
      subdivide(ss) {
        if (ss < 1) return;
        const ws = this.getTotalIndices();
        let Gs = ws / ss | 0,
          us = 0;
        for (; Gs % 3 !== 0;) Gs++;
        this.releaseSubMeshes();
        for (let ns = 0; ns < ss && !(us >= ws); ns++) Hs.d.CreateFromIndices(0, us, us + Gs >= ws ? ws - us : Gs, this, void 0, !1), us += Gs;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(ss, ws, Gs, us);
        else {
          const us = new Is.e;
          us.set(ws, ss);
          const ns = this.RY();
          new es.c(es.c.RandomId(), ns, us, Gs, this)
        }
        return this
      }
      removeVerticesData(ss) {
        this._geometry && this._geometry.removeVerticesData(ss)
      }
      markVerticesDataAsUpdatable(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gs = this.getVertexBuffer(ss);
        Gs && Gs.isUpdatable() !== ws && this.setVerticesData(ss, this.getVerticesData(ss), ws)
      }
      setVerticesBuffer(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = es.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ss, Gs, ws), this
      }
      updateVerticesData(ss, ws, Gs, us) {
        return this._geometry ? (us ? (this.makeGeometryUnique(), this.updateVerticesData(ss, ws, Gs, !1)) : this._geometry.updateVerticesData(ss, ws, Gs), this) : this
      }
      updateMeshPositions(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gs = this.getVerticesData(Os.h.PositionKind);
        if (!Gs) return this;
        if (ss(Gs), this.updateVerticesData(Os.h.PositionKind, Gs, !1, !1), ws) {
          const ss = this.lJs(),
            ws = this.getVerticesData(Os.h.NormalKind);
          if (!ws) return this;
          Is.e.ComputeNormals(Gs, ss, ws), this.updateVerticesData(Os.h.NormalKind, ws, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const ss = this._geometry,
          ws = this._geometry.copy(es.c.RandomId());
        return ss.releaseForMesh(this, !0), ws.applyToMesh(this), this
      }
      setIndexBuffer(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ns = this._geometry;
        ns || (ns = new es.c(es.c.RandomId(), this.RY(), void 0, void 0, this)), ns.setIndexBuffer(ss, ws, Gs, us)
      }
      setIndices(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(ss, ws, Gs, us);
        else {
          const us = new Is.e;
          us.indices = ss;
          const ns = this.RY();
          new es.c(es.c.RandomId(), ns, us, Gs, this, ws)
        }
        return this
      }
      updateIndices(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(ss, ws, Gs), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(ss, ws, Gs) {
        let us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const ns = this.RY().NP();
        let cs;
        if (this._unIndexed)
          if (this._getRenderingFillMode(Gs) === Ts.b.WireFrameFillMode) cs = ss._getLinesIndexBuffer(this.lJs(), ns);
          else cs = null;
        else switch (this._getRenderingFillMode(Gs)) {
          case Ts.b.PointFillMode:
            cs = null;
            break;
          case Ts.b.WireFrameFillMode:
            cs = ss._getLinesIndexBuffer(this.lJs(), ns);
            break;
          default:
          case Ts.b.TriangleFillMode:
            cs = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(ws, cs, us)
      }
      _bindDirect(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(ss), Gs && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const ss = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const ws in ss) this._userInstancedBuffersStorage.vertexBuffers[ws] = ss[ws]
          }
          this._geometry._bind(ss, ws, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(ss, ws);
        return this
      }
      _draw(ss, ws, Gs) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const us = this.RY().NP(),
          ns = us._currentMaterialContext,
          cs = ns && ns.useVertexPulling;
        return this._unIndexed && ws !== Ts.b.WireFrameFillMode || ws == Ts.b.PointFillMode ? us.drawArraysType(ws, ss.verticesStart, ss.verticesCount, this.forcedInstanceCount || Gs) : ws == Ts.b.WireFrameFillMode ? us.drawElementsType(ws, 0, ss._linesIndexCount, this.forcedInstanceCount || Gs) : cs ? us.drawArraysType(ws, ss.indexStart, ss.indexCount, this.forcedInstanceCount || Gs) : us.drawElementsType(ws, ss.indexStart, ss.indexCount, this.forcedInstanceCount || Gs), this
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (ws) return Gs.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[ss] = !1, Gs.batchCacheReplacementModeInFrozenMode.renderSelf[ss] = !0, Gs.batchCacheReplacementModeInFrozenMode;
          if (Gs.previousBatch) return Gs.previousBatch
        }
        const us = this.RY(),
          ns = us._isInIntermediateRendering(),
          cs = ns ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          Es = Gs.batchCache;
        if (Es.mustReturn = !1, Es.renderSelf[ss] = ws || !cs && this.isEnabled() && this.isVisible, Es.visibleInstances[ss] = null, Gs.visibleInstances && !ws) {
          const ws = Gs.visibleInstances,
            cs = us.getRenderId(),
            Ks = ns ? ws.intermediateDefaultRenderId : ws.defaultRenderId;
          Es.visibleInstances[ss] = ws[cs], !Es.visibleInstances[ss] && Ks && (Es.visibleInstances[ss] = ws[Ks])
        }
        return Es.hardwareInstancedRendering[ss] = !ws && this._instanceDataStorage.hardwareInstancedRendering && null !== Es.visibleInstances[ss] && void 0 !== Es.visibleInstances[ss], Gs.previousBatch = Es, Es
      }
      _updateInstancedBuffers(ss, ws, Gs, us, ns, cs) {
        const Es = ws.visibleInstances[ss._id],
          Ks = Es ? Es.length : 0,
          bs = ws.parent,
          os = this._instanceDataStorage;
        let Zs = bs.instancesBuffer,
          Us = bs.instancesPreviousBuffer,
          Ps = 0,
          xs = 0;
        const qs = ws.renderSelf[ss._id],
          ks = this._scene.floatingOriginOffset,
          Qs = !Zs || Gs !== bs.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !bs.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || os.isFrozen && !Qs) xs = (qs ? 1 : 0) + Ks;
        else {
          const ws = this.getWorldMatrix();
          if (qs) {
            this._scene.needsPreviousWorldMatrices && (os.masterMeshPreviousWorldMatrix ? (os.masterMeshPreviousWorldMatrix.copyToArray(bs.instancesPreviousData, Ps), os.masterMeshPreviousWorldMatrix.iW(ws)) : (os.masterMeshPreviousWorldMatrix = ws.clone(), os.masterMeshPreviousWorldMatrix.copyToArray(bs.instancesPreviousData, Ps))), ws.copyToArray(bs.instancesData, Ps);
            const ss = ws.MJs();
            bs.instancesData[Ps + 12] = ss[12] - ks.x, bs.instancesData[Ps + 13] = ss[13] - ks.y, bs.instancesData[Ps + 14] = ss[14] - ks.z, Ps += 16, xs++
          }
          if (Es) {
            if (is.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ss.sx()?.needAlphaBlendingForMesh(ss.getRenderingMesh())) {
              const ss = this._scene.activeCamera.globalPosition;
              for (let ws = 0; ws < Es.length; ws++) {
                const Gs = Es[ws];
                Gs._distanceToCamera = ys.o.Distance(Gs.P_().ybs.centerWorld, ss)
              }
              Es.sort(((ss, ws) => ss._distanceToCamera > ws._distanceToCamera ? -1 : ss._distanceToCamera < ws._distanceToCamera ? 1 : 0))
            }
            for (let ss = 0; ss < Es.length; ss++) {
              const ws = Es[ss],
                Gs = ws.getWorldMatrix();
              Gs.copyToArray(bs.instancesData, Ps), this._scene.needsPreviousWorldMatrices && (ws._previousWorldMatrix ? (ws._previousWorldMatrix.copyToArray(bs.instancesPreviousData, Ps), ws._previousWorldMatrix.iW(Gs)) : (ws._previousWorldMatrix = Gs.clone(), ws._previousWorldMatrix.copyToArray(bs.instancesPreviousData, Ps)));
              const us = Gs.MJs();
              bs.instancesData[Ps + 12] = us[12] - ks.x, bs.instancesData[Ps + 13] = us[13] - ks.y, bs.instancesData[Ps + 14] = us[14] - ks.z, Ps += 16, xs++
            }
          }
        }
        if (Qs) {
          let ss;
          if (Zs && Zs.dispose(), Us && Us.dispose(), Zs = new Os.c(us, bs.instancesData, !0, 16, !1, !0), bs.instancesBuffer = Zs, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.NP().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) ss = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const ws = this._instanceDataStorage.engine.currentRenderPassId;
            ss = this._userInstancedBuffersStorage.renderPasses[ws], ss || (this._userInstancedBuffersStorage.renderPasses[ws] = ss = {})
          }
          ss.world0 = Zs.createVertexBuffer("world0", 0, 4), ss.world1 = Zs.createVertexBuffer("world1", 4, 4), ss.world2 = Zs.createVertexBuffer("world2", 8, 4), ss.world3 = Zs.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Us = new Os.c(us, bs.instancesPreviousData, !0, 16, !1, !0), bs.instancesPreviousBuffer = Us, ss.previousWorld0 = Us.createVertexBuffer("previousWorld0", 0, 4), ss.previousWorld1 = Us.createVertexBuffer("previousWorld1", 4, 4), ss.previousWorld2 = Us.createVertexBuffer("previousWorld2", 8, 4), ss.previousWorld3 = Us.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (Zs.updateDirectly(bs.instancesData, 0, xs), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || Us.updateDirectly(bs.instancesPreviousData, 0, xs));
        this._processInstancedBuffers(Es, qs), cs && void 0 !== ns && (this.RY()._activeIndices.addCount(ss.indexCount * xs, !1), us._currentDrawContext && (us._currentDrawContext.useInstancing = !0), this._bind(ss, cs, ns), this._draw(ss, ns, xs)), !this._scene.needsPreviousWorldMatrices || Qs || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || Us.updateDirectly(bs.instancesData, 0, xs)
      }
      _renderWithInstances(ss, ws, Gs, us, ns) {
        const cs = Gs.visibleInstances[ss._id],
          Es = cs ? cs.length : 0,
          Ks = Gs.parent,
          bs = Ks.instancesBufferSize,
          os = 16 * (Es + 1) * 4;
        for (; Ks.instancesBufferSize < os;) Ks.instancesBufferSize *= 2;
        return Ks.instancesData && bs == Ks.instancesBufferSize || (Ks.instancesData = new Float32Array(Ks.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !Ks.instancesPreviousData || bs != Ks.instancesBufferSize) && (Ks.instancesPreviousData = new Float32Array(Ks.instancesBufferSize / 4)), this._updateInstancedBuffers(ss, Gs, bs, ns, ws, us), ns.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(ss, ws, Gs, us) {
        const ns = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.RY()._activeIndices.addCount(ss.indexCount * ns, !1), us._currentDrawContext && (us._currentDrawContext.useInstancing = !0), this._bind(ss, Gs, ws), this._draw(ss, ws, ns), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, ns) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), us.unbindInstanceAttributes()
      }
      _processInstancedBuffers(ss, ws) {}
      _processRendering(ss, ws, Gs, us, ns, cs, Es, Ks) {
        const bs = this.RY(),
          os = bs.NP();
        if (us = this._getRenderingFillMode(us), cs && ws.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(ws, us, Gs, os), this;
        if (cs) this._renderWithInstances(ws, us, ns, Gs, os);
        else {
          os._currentDrawContext && (os._currentDrawContext.useInstancing = !1);
          let Gs = 0;
          ns.renderSelf[ws._id] && (Es && Es(!1, ss.getWorldMatrix(), Ks), Gs++, this._draw(ws, us, this._instanceDataStorage.overridenInstanceCount));
          const cs = ns.visibleInstances[ws._id];
          if (cs) {
            const ss = cs.length;
            Gs += ss;
            for (let Gs = 0; Gs < ss; Gs++) {
              const ss = cs[Gs].getWorldMatrix();
              Es && Es(!0, ss, Ks), this._draw(ws, us)
            }
          }
          bs._activeIndices.addCount(ws.indexCount * Gs, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss?.instancesBuffer && (ws && ss.instancesBuffer.dispose(), ss.instancesBuffer = null), ss?.instancesPreviousBuffer && (ws && ss.instancesPreviousBuffer.dispose(), ss.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const ws in this._instanceDataStorage.renderPasses) {
          const Gs = this._instanceDataStorage.renderPasses[ws];
          this._disposeInstanceDataStorageRenderPass(Gs, ss)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, ss), this._userInstancedBuffersStorage) {
          for (const ws in this._userInstancedBuffersStorage.vertexBuffers) {
            const Gs = this._userInstancedBuffersStorage.vertexBuffers[ws];
            Gs && (ss && Gs.dispose(), this._userInstancedBuffersStorage.vertexBuffers[ws] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(ss)
      }
      _releaseRenderPassId(ss) {
        const ws = this._instanceDataStorage.renderPasses[ss];
        if (ws && (this._disposeInstanceDataStorageRenderPass(ws, !0), delete this._instanceDataStorage.renderPasses[ss]), this._userInstancedBuffersStorage?.renderPasses) {
          const ws = this._userInstancedBuffersStorage.renderPasses[ss];
          if (ws)
            for (const ss in ws) ws[ss]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[ss]
        }
        const Gs = this._userInstancedBuffersStorage?.interleavedBuffers;
        Gs?.[ss] && (Gs[ss].buffer.dispose(), delete Gs[ss])
      }
      _freeze() {
        if (this.JI) {
          for (let ss = 0; ss < this.JI.length; ss++) this._getInstancesRenderList(ss);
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
      renderWithRenderPassId(ss, ws, Gs, us) {
        let ns = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const cs = this._scene.NP(),
          Es = cs.currentRenderPassId;
        if (void 0 !== ss && (cs.currentRenderPassId = ss), us)(!ns || ns && us.isInFrustum(this._scene._frustumPlanes)) && this.render(us, !!ws, Gs);
        else
          for (let Ks = 0; Ks < this.JI.length; Ks++) {
            const ss = this.JI[Ks];
            (!ns || ns && ss.isInFrustum(this._scene._frustumPlanes)) && this.render(ss, !!ws, Gs)
          }
        return void 0 !== ss && (cs.currentRenderPassId = Es), this
      }
      directRender() {
        if (!this.JI) return this;
        for (const ss of this.JI) this.render(ss, !1);
        return this
      }
      render(ss, ws, Gs) {
        const us = this.RY(),
          ns = us.NP();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const cs = us.activeCameras?.length ?? 0,
          Es = cs > 1 && us.activeCamera === us.activeCameras[0] || cs <= 1,
          Ks = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== ns.currentRenderPassId;
        if (Es && this._checkOcclusionQuery(Ks) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const bs = this._getInstancesRenderList(ss._id, !!Gs);
        if (bs.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let os = 0,
          Zs = null;
        this.ignoreCameraMaxZ && us.activeCamera && !us._isInIntermediateRendering() && (os = us.activeCamera.maxZ, Zs = us.activeCamera, us.activeCamera.maxZ = 0, us.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const Us = ss.getRenderingMesh(),
          Ps = bs.hardwareInstancedRendering[ss._id] || Us.hasThinInstances || !!this._userInstancedBuffersStorage && !ss.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          xs = this._instanceDataStorage,
          qs = ss.sx();
        if (!qs) return Zs && (Zs.maxZ = os, us.updateTransformMatrix(!0)), this;
        if (xs.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === qs) {
          if (qs._storeEffectOnSubMeshes && !ss._drawWrapper?._wasPreviouslyReady || !qs._storeEffectOnSubMeshes && !qs._getDrawWrapper()._wasPreviouslyReady) return Zs && (Zs.maxZ = os, us.updateTransformMatrix(!0)), this
        } else {
          if (qs._storeEffectOnSubMeshes) {
            if (!qs.isReadyForSubMesh(this, ss, Ps)) return Zs && (Zs.maxZ = os, us.updateTransformMatrix(!0)), this
          } else if (!qs.isReady(this, Ps)) return Zs && (Zs.maxZ = os, us.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = qs
        }
        if (ws) {
          const ss = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === ss.alphaModes.length) ns.setAlphaMode(ss.alphaMode);
          else
            for (let ws = 0; ws < ss.alphaModes.length; ws++) {
              const Gs = ss.alphaModes[ws];
              ns.setAlphaMode(void 0 !== Gs ? Gs : 2, !1, ws)
            }
        }
        let ks;
        ks = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? ss._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const Qs = ks?.effect ?? null;
        for (let Ds = 0, ys = us._beforeRenderingMeshStage; Ds < ys.length; Ds++) {
          ys[Ds].action(this, ss, bs, Qs)
        }
        if (!ks || !Qs) return Zs && (Zs.maxZ = os, us.updateTransformMatrix(!0)), this;
        const Ms = Gs || this;
        let ls;
        if (!xs.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const ss = Ms._getWorldMatrixDeterminant();
          ls = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ss < 0 && (ls = ls === Ts.b.ClockWiseSideOrientation ? Ts.b.CounterClockWiseSideOrientation : Ts.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = ls
        }
        const Cs = this._internalMeshDataInfo._effectiveMaterial._preBind(ks, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && ns.setDepthWrite(!0);
        const ms = this._internalMeshDataInfo._effectiveMaterial,
          gs = ms.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), Ps || this._bind(ss, Qs, gs, !1);
        const rs = Ms.getWorldMatrix();
        ms._storeEffectOnSubMeshes ? ms.bindForSubMesh(rs, this, ss) : ms.bind(rs, this);
        try {
          hs.b._BindAttachmentsForEffect(ns, Qs) && (!ms.backFaceCulling && ms.separateCullingPass && (ns.setState(!0, ms.zOffset, !1, !Cs, ms.cullBackFaces, ms.stencil, ms.zOffsetUnits), this._processRendering(this, ss, Qs, gs, bs, Ps, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), ns.setState(!0, ms.zOffset, !1, Cs, ms.cullBackFaces, ms.stencil, ms.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(ss)), this._processRendering(this, ss, Qs, gs, bs, Ps, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          hs.b._RestoreAttachments(ns)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let Ds = 0, ys = us._afterRenderingMeshStage; Ds < ys.length; Ds++) {
          ys[Ds].action(this, ss, bs, Qs)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), Zs && (Zs.maxZ = os, us.updateTransformMatrix(!0)), 2 !== us.performancePriority || xs.isFrozen || this._freeze(), this
      }
      _renderRunFollower(ss, ws) {
        const Gs = this._scene,
          us = Gs._engine;
        if (us.isWebGPU || ss._mesh !== this || 0 !== this.instances.length || this.render !== is.prototype.render) return !1;
        const ns = ss.sx();
        if (!ns || ns !== Gs._cachedMaterial || void 0 === ns._canBindRunFollower) return !1;
        const cs = ss._drawWrapper,
          Es = cs?.effect;
        if (!Es || Es !== Gs._cachedEffect || this.visibility !== Gs._cachedVisibility || cs._forceRebindOnNextCall) return !1;
        const Ks = this.hasThinInstances;
        if (!Ks && this._userInstancedBuffersStorage) return !1;
        if (!cs._wasPreviouslyReady || cs._wasPreviouslyUsingInstances !== Ks) return !1;
        const bs = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || Gs._isInIntermediateRendering() || 0 !== Gs._beforeRenderingMeshStage.length || 0 !== Gs._afterRenderingMeshStage.length || bs._onBeforeRenderObservable?.hasObservers() || bs._onBeforeBindObservable?.hasObservers() || bs._onAfterRenderObservable?.hasObservers()) return !1;
        const os = this.occlusionType;
        if (void 0 !== os && os !== Bs.e.OCCLUSION_TYPE_NONE || !ns._canBindRunFollower(Gs, us, this, ss, Es)) return !1;
        const Zs = this._internalAbstractMeshDataInfo,
          Us = Zs._isActiveIntermediate;
        Us ? Zs._isActiveIntermediate = !1 : Zs._isActive = !1;
        const Ps = Gs.activeCameras?.length ?? 0;
        (Ps > 1 && Gs.activeCamera === Gs.activeCameras[0] || Ps <= 1) && this._checkOcclusionQuery(!1);
        const xs = this._getInstancesRenderList(ss._id);
        if (xs.mustReturn) return !0;
        if (!Ks && !xs.renderSelf[ss._id]) return Us ? Zs._isActiveIntermediate = !0 : Zs._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (bs._effectiveMaterial = ns, ws)
          if (1 === ns.alphaModes.length) us.setAlphaMode(ns.alphaMode);
          else
            for (let ks = 0; ks < ns.alphaModes.length; ks++) {
              const ss = ns.alphaModes[ks];
              us.setAlphaMode(void 0 !== ss ? ss : 2, !1, ks)
            }
        if (ns.backFaceCulling || null !== ns.sideOrientation || ns._twoSidedLighting) {
          const ss = this._getWorldMatrixDeterminant();
          let ws = ns._getEffectiveOrientation(this);
          ss < 0 && (ws = ws === Ts.b.ClockWiseSideOrientation ? Ts.b.CounterClockWiseSideOrientation : Ts.b.ClockWiseSideOrientation), bs._effectiveSideOrientation = ws
        }
        ns._preBind(cs, bs._effectiveSideOrientation), ns.forceDepthWrite && us.setDepthWrite(!0);
        const qs = ns.fillMode;
        return Ks || this._bind(ss, Es, qs, !1), ns._bindRunFollower(this.getWorldMatrix(), this, ss, Es), this._processRendering(this, ss, Es, qs, xs, Ks, this._onBeforeDraw, ns), ns.unbind(), 2 === Gs.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(Os.h.MatricesWeightsKind) && (this.isVerticesDataPresent(Os.h.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const ss = this.getVerticesData(Os.h.MatricesWeightsKind),
          ws = ss.length;
        for (let Gs = 0; Gs < ws; Gs += 4) {
          const ws = ss[Gs] + ss[Gs + 1] + ss[Gs + 2] + ss[Gs + 3];
          if (0 === ws) ss[Gs] = 1;
          else {
            const us = 1 / ws;
            ss[Gs] *= us, ss[Gs + 1] *= us, ss[Gs + 2] *= us, ss[Gs + 3] *= us
          }
        }
        this.setVerticesData(Os.h.MatricesWeightsKind, ss)
      }
      _normalizeSkinWeightsAndExtra() {
        const ss = this.getVerticesData(Os.h.MatricesWeightsExtraKind),
          ws = this.getVerticesData(Os.h.MatricesWeightsKind),
          Gs = ws.length;
        for (let us = 0; us < Gs; us += 4) {
          let Gs = ws[us] + ws[us + 1] + ws[us + 2] + ws[us + 3];
          if (Gs += ss[us] + ss[us + 1] + ss[us + 2] + ss[us + 3], 0 === Gs) ws[us] = 1;
          else {
            const ns = 1 / Gs;
            ws[us] *= ns, ws[us + 1] *= ns, ws[us + 2] *= ns, ws[us + 3] *= ns, ss[us] *= ns, ss[us + 1] *= ns, ss[us + 2] *= ns, ss[us + 3] *= ns
          }
        }
        this.setVerticesData(Os.h.MatricesWeightsKind, ws), this.setVerticesData(Os.h.MatricesWeightsKind, ss)
      }
      validateSkinning() {
        const ss = this.getVerticesData(Os.h.MatricesWeightsExtraKind),
          ws = this.getVerticesData(Os.h.MatricesWeightsKind);
        if (null === ws || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          Qo: "not skinned"
        };
        const Gs = ws.length;
        let us = 0,
          ns = 0,
          cs = 0,
          Es = 0;
        const Ks = null === ss ? 4 : 8,
          bs = [];
        for (let xs = 0; xs <= Ks; xs++) bs[xs] = 0;
        for (let xs = 0; xs < Gs; xs += 4) {
          let Gs = ws[xs],
            os = Gs,
            Zs = 0 === os ? 0 : 1;
          for (let ns = 1; ns < Ks; ns++) {
            const cs = ns < 4 ? ws[xs + ns] : ss[xs + ns - 4];
            cs > Gs && us++, 0 !== cs && Zs++, os += cs, Gs = cs
          }
          if (bs[Zs]++, Zs > cs && (cs = Zs), 0 === os) ns++;
          else {
            const Gs = 1 / os;
            let us = 0;
            for (let ns = 0; ns < Ks; ns++) us += ns < 4 ? Math.abs(ws[xs + ns] - ws[xs + ns] * Gs) : Math.abs(ss[xs + ns - 4] - ss[xs + ns - 4] * Gs);
            us > .001 && Es++
          }
        }
        const os = this.skeleton.bones.length,
          Zs = this.getVerticesData(Os.h.MatricesIndicesKind),
          Us = this.getVerticesData(Os.h.MatricesIndicesExtraKind);
        let Ps = 0;
        for (let xs = 0; xs < Gs; xs += 4)
          for (let ss = 0; ss < Ks; ss++) {
            const ws = ss < 4 ? Zs[xs + ss] : Us[xs + ss - 4];
            (ws >= os || ws < 0) && Ps++
          }
        return {
          skinned: !0,
          valid: 0 === ns && 0 === Es && 0 === Ps,
          Qo: "Number of Weights = " + Gs / 4 + "\nMaximum influences = " + cs + "\nMissing Weights = " + ns + "\nNot Sorted = " + us + "\nNot Normalized = " + Es + "\nWeightCounts = [" + bs + "]\nNumber of bones = " + os + "\nBad Bone Indices = " + Ps
        }
      }
      _checkDelayState() {
        const ss = this.RY();
        return this._geometry ? this._geometry.load(ss) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(ss)), this
      }
      _queueLoad(ss) {
        ss.addPendingData(this);
        const ws = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const Gs = await ss._loadDelayedFileAsync(this.delayLoadingFile, ws, !0);
            Gs instanceof ArrayBuffer ? this._delayLoadingFunction(Gs, this) : this._delayLoadingFunction(JSON.parse(Gs), this);
            for (const ss of this.instances) ss.refreshBoundingInfo(), ss._syncSubMeshes();
            this.delayLoadState = 1, ss.removePendingData(this)
          } catch (Gs) {
            ss.removePendingData(this), ss.IH || Ws.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${Gs}`)
          }
        })(), this
      }
      isInFrustum(ss) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(ss) && (this._checkDelayState(), !0))
      }
      setMaterialById(ss) {
        const ws = this.RY().materials;
        let Gs;
        for (Gs = ws.length - 1; Gs > -1; Gs--)
          if (ws[Gs].id === ss) return this.material = ws[Gs], this;
        const us = this.RY().multiMaterials;
        for (Gs = us.length - 1; Gs > -1; Gs--)
          if (us[Gs].id === ss) return this.material = us[Gs], this;
        return this
      }
      getAnimatables() {
        const ss = [];
        return this.material && ss.push(this.material), this.skeleton && ss.push(this.skeleton), ss
      }
      bakeTransformIntoVertices(ss) {
        if (!this.isVerticesDataPresent(Os.h.PositionKind)) return this;
        const ws = this.JI.splice(0);
        this._resetPointsArrayCache();
        let Gs = this.getVerticesData(Os.h.PositionKind);
        const us = ys.o.Zero();
        let ns;
        for (ns = 0; ns < Gs.length; ns += 3) ys.o.TransformCoordinatesFromFloatsToRef(Gs[ns], Gs[ns + 1], Gs[ns + 2], ss, us).toArray(Gs, ns);
        if (this.setVerticesData(Os.h.PositionKind, Gs, this.getVertexBuffer(Os.h.PositionKind).isUpdatable()), this.isVerticesDataPresent(Os.h.NormalKind)) {
          for (Gs = this.getVerticesData(Os.h.NormalKind), ns = 0; ns < Gs.length; ns += 3) ys.o.TransformNormalFromFloatsToRef(Gs[ns], Gs[ns + 1], Gs[ns + 2], ss, us).normalize().toArray(Gs, ns);
          this.setVerticesData(Os.h.NormalKind, Gs, this.getVertexBuffer(Os.h.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(Os.h.TangentKind)) {
          for (Gs = this.getVerticesData(Os.h.TangentKind), ns = 0; ns < Gs.length; ns += 4) ys.o.TransformNormalFromFloatsToRef(Gs[ns], Gs[ns + 1], Gs[ns + 2], ss, us).normalize().toArray(Gs, ns);
          this.setVerticesData(Os.h.TangentKind, Gs, this.getVertexBuffer(Os.h.TangentKind).isUpdatable())
        }
        return ss.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.JI = ws, this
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
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (ws && void 0 === ws._addToSceneRootNodes) {
          const Gs = ws;
          return ds.source = this, ds.doNotCloneChildren = Gs.doNotCloneChildren, ds.clonePhysicsImpostor = Gs.clonePhysicsImpostor, ds.cloneThinInstances = Gs.cloneThinInstances, new is(ss, this.RY(), ds)
        }
        return new is(ss, this.RY(), ws, this, Gs, us)
      }
      dispose(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const Gs = this._internalMeshDataInfo;
        if (Gs._onBeforeDrawObservable && Gs._onBeforeDrawObservable.clear(), Gs._onBeforeBindObservable && Gs._onBeforeBindObservable.clear(), Gs._onBeforeRenderObservable && Gs._onBeforeRenderObservable.clear(), Gs._onAfterRenderObservable && Gs._onAfterRenderObservable.clear(), Gs._onBetweenPassObservable && Gs._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (Gs.meshMap)
            for (const ss in Gs.meshMap) {
              const ws = Gs.meshMap[ss];
              ws && (ws._internalMeshDataInfo._source = null, Gs.meshMap[ss] = void 0)
            }
          Gs._source && Gs._source._internalMeshDataInfo.meshMap && (Gs._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const ss = this.RY().meshes;
          for (const ws of ss) {
            const ss = ws;
            ss._internalMeshDataInfo && ss._internalMeshDataInfo._source && ss._internalMeshDataInfo._source === this && (ss._internalMeshDataInfo._source = null)
          }
        }
        Gs._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(ss, ws)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(ss, ws, Gs, us, ns, cs) {
        let Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Ks = arguments.length > 7 ? arguments[7] : void 0;
        const bs = this.RY();
        return (0, Cs.q)(ss, (ss => {
          const Ks = ss.width,
            bs = ss.height,
            os = this.NP().createCanvas(Ks, bs).getContext("2d");
          os.drawImage(ss, 0, 0);
          const Zs = os.getImageData(0, 0, Ks, bs).data;
          this.applyDisplacementMapFromBuffer(Zs, Ks, bs, ws, Gs, ns, cs, Es), us && us(this)
        }), Ks || (() => {}), bs.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(ss, ws, Gs, us, ns, cs, Es) {
        let Ks = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(Os.h.PositionKind) || !this.isVerticesDataPresent(Os.h.NormalKind) || !this.isVerticesDataPresent(Os.h.UVKind)) return Ws.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const bs = this.getVerticesData(Os.h.PositionKind, !0, !0),
          os = this.getVerticesData(Os.h.NormalKind),
          Zs = this.getVerticesData(Os.h.UVKind);
        let Us = ys.o.Zero();
        const Ps = ys.o.Zero(),
          xs = ys.m.Zero();
        cs = cs || ys.m.Zero(), Es = Es || new ys.m(1, 1);
        for (let qs = 0; qs < bs.length; qs += 3) {
          ys.o.FromArrayToRef(bs, qs, Us), ys.o.FromArrayToRef(os, qs, Ps), ys.m.FromArrayToRef(Zs, qs / 3 * 2, xs);
          const Ks = 4 * ((Math.abs(xs.x * Es.x + cs.x % 1) * (ws - 1) % ws | 0) + (Math.abs(xs.y * Es.y + cs.y % 1) * (Gs - 1) % Gs | 0) * ws),
            ks = .3 * (ss[Ks] / 255) + .59 * (ss[Ks + 1] / 255) + .11 * (ss[Ks + 2] / 255);
          Ps.normalize(), Ps.scaleInPlace(us + (ns - us) * ks), Us = Us.add(Ps), Us.toArray(bs, qs)
        }
        return Is.e.ComputeNormals(bs, this.lJs(), os), Ks ? (this.setVerticesData(Os.h.PositionKind, bs), this.setVerticesData(Os.h.NormalKind, os), this.setVerticesData(Os.h.UVKind, Zs)) : (this.updateVerticesData(Os.h.PositionKind, bs), this.updateVerticesData(Os.h.NormalKind, os)), this
      }
      _getFlattenedNormals(ss, ws) {
        const Gs = new Float32Array(3 * ss.length);
        let us = 0;
        const ns = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let cs = 0; cs < ss.length; cs += 3) {
          const Es = ys.o.FromArray(ws, 3 * ss[cs]),
            Ks = ys.o.FromArray(ws, 3 * ss[cs + 1]),
            bs = ys.o.FromArray(ws, 3 * ss[cs + 2]),
            os = Es.subtract(Ks),
            Zs = bs.subtract(Ks),
            Us = ys.o.Normalize(ys.o.Cross(os, Zs));
          ns && Us.scaleInPlace(-1);
          for (let ss = 0; ss < 3; ss++) Gs[us++] = Us.x, Gs[us++] = Us.y, Gs[us++] = Us.z
        }
        return Gs
      }
      _convertToUnIndexedMesh() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = this.getVerticesDataKinds().filter((ss => !this.getVertexBuffer(ss)?.getIsInstanced())),
          Gs = this.lJs(!1, !0),
          us = {},
          ns = (ss, ws) => {
            const us = new Float32Array(Gs.length * ws);
            let ns = 0;
            for (let cs = 0; cs < Gs.length; cs++)
              for (let Es = 0; Es < ws; Es++) us[ns++] = ss[Gs[cs] * ws + Es];
            return us
          },
          cs = this.P_(),
          Es = this.geometry ? this.JI.slice(0) : [];
        for (const Ks of ws) us[Ks] = this.getVerticesData(Ks);
        for (const Ks of ws) {
          const ws = this.getVertexBuffer(Ks),
            cs = ws.getSize();
          if (ss && Ks === Os.h.NormalKind) {
            const ss = this._getFlattenedNormals(Gs, us[Os.h.PositionKind]);
            this.setVerticesData(Os.h.NormalKind, ss, ws.isUpdatable(), cs)
          } else this.setVerticesData(Ks, ns(us[Ks], cs), ws.isUpdatable(), cs)
        }
        if (this.morphTargetManager) {
          for (let ws = 0; ws < this.morphTargetManager.numTargets; ws++) {
            const us = this.morphTargetManager.getTarget(ws),
              cs = us.getPositions();
            us.nos(ns(cs, 3));
            const Es = us.getNormals();
            Es && us.setNormals(ss ? this._getFlattenedNormals(Gs, cs) : ns(Es, 3));
            const Ks = us.getTangents();
            Ks && us.setTangents(ns(Ks, 3));
            const bs = us.getUVs();
            bs && us.setUVs(ns(bs, 2));
            const os = us.getColors();
            os && us.setColors(ns(os, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let Ks = 0; Ks < Gs.length; Ks++) Gs[Ks] = Ks;
        this.setIndices(Gs), this._unIndexed = !0, this.releaseSubMeshes();
        for (const Ks of Es) {
          const ss = Ks.P_();
          Hs.d.AddToMesh(Ks.materialIndex, Ks.indexStart, Ks.indexCount, Ks.indexStart, Ks.indexCount, this).setBoundingInfo(ss)
        }
        return this.setBoundingInfo(cs), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = Is.e.ExtractFromMesh(this);
        let Gs;
        if (ss && this.isVerticesDataPresent(Os.h.NormalKind) && ws.normals) {
          for (Gs = 0; Gs < ws.normals.length; Gs++) ws.normals[Gs] *= -1;
          this.setVerticesData(Os.h.NormalKind, ws.normals, this.isVertexBufferUpdatable(Os.h.NormalKind))
        }
        if (ws.indices) {
          let ss;
          for (Gs = 0; Gs < ws.indices.length; Gs += 3) ss = ws.indices[Gs + 1], ws.indices[Gs + 1] = ws.indices[Gs + 2], ws.indices[Gs + 2] = ss;
          this.setIndices(ws.indices, null, this.isVertexBufferUpdatable(Os.h.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const ws = Is.e.ExtractFromMesh(this),
          Gs = ws.indices && !Array.isArray(ws.indices) && Array.from ? Array.from(ws.indices) : ws.indices,
          us = ws.positions && !Array.isArray(ws.positions) && Array.from ? Array.from(ws.positions) : ws.positions,
          ns = ws.uvs && !Array.isArray(ws.uvs) && Array.from ? Array.from(ws.uvs) : ws.uvs,
          cs = ws.normals && !Array.isArray(ws.normals) && Array.from ? Array.from(ws.normals) : ws.normals;
        if (Gs && us) {
          ws.indices = Gs, ws.positions = us, ns && (ws.uvs = ns), cs && (ws.normals = cs);
          const Es = ss + 1,
            Ks = [];
          for (let ss = 0; ss < Es + 1; ss++) Ks[ss] = [];
          let bs, os;
          const Zs = new ys.o(0, 0, 0),
            Us = new ys.o(0, 0, 0),
            Ps = new ys.m(0, 0),
            xs = [],
            qs = [],
            ks = [];
          let Qs, Ms, ls, Cs = us.length;
          ns && (Ms = ns.length), cs && (ls = cs.length);
          for (let ss = 0; ss < Gs.length; ss += 3) {
            qs[0] = Gs[ss], qs[1] = Gs[ss + 1], qs[2] = Gs[ss + 2];
            for (let ss = 0; ss < 3; ss++)
              if (bs = qs[ss], os = qs[(ss + 1) % 3], void 0 === ks[bs] && void 0 === ks[os] ? (ks[bs] = [], ks[os] = []) : (void 0 === ks[bs] && (ks[bs] = []), void 0 === ks[os] && (ks[os] = [])), void 0 === ks[bs][os] && void 0 === ks[os][bs]) {
                ks[bs][os] = [], Zs.x = (us[3 * os] - us[3 * bs]) / Es, Zs.y = (us[3 * os + 1] - us[3 * bs + 1]) / Es, Zs.z = (us[3 * os + 2] - us[3 * bs + 2]) / Es, cs && (Us.x = (cs[3 * os] - cs[3 * bs]) / Es, Us.y = (cs[3 * os + 1] - cs[3 * bs + 1]) / Es, Us.z = (cs[3 * os + 2] - cs[3 * bs + 2]) / Es), ns && (Ps.x = (ns[2 * os] - ns[2 * bs]) / Es, Ps.y = (ns[2 * os + 1] - ns[2 * bs + 1]) / Es), ks[bs][os].push(bs);
                for (let ss = 1; ss < Es; ss++) ks[bs][os].push(us.length / 3), us[Cs++] = us[3 * bs] + ss * Zs.x, us[Cs++] = us[3 * bs + 1] + ss * Zs.y, us[Cs++] = us[3 * bs + 2] + ss * Zs.z, cs && (cs[ls++] = cs[3 * bs] + ss * Us.x, cs[ls++] = cs[3 * bs + 1] + ss * Us.y, cs[ls++] = cs[3 * bs + 2] + ss * Us.z), ns && (ns[Ms++] = ns[2 * bs] + ss * Ps.x, ns[Ms++] = ns[2 * bs + 1] + ss * Ps.y);
                ks[bs][os].push(os), ks[os][bs] = [], Qs = ks[bs][os].length;
                for (let ss = 0; ss < Qs; ss++) ks[os][bs][ss] = ks[bs][os][Qs - 1 - ss]
              } Ks[0][0] = Gs[ss], Ks[1][0] = ks[Gs[ss]][Gs[ss + 1]][1], Ks[1][1] = ks[Gs[ss]][Gs[ss + 2]][1];
            for (let ws = 2; ws < Es; ws++) {
              Ks[ws][0] = ks[Gs[ss]][Gs[ss + 1]][ws], Ks[ws][ws] = ks[Gs[ss]][Gs[ss + 2]][ws], Zs.x = (us[3 * Ks[ws][ws]] - us[3 * Ks[ws][0]]) / ws, Zs.y = (us[3 * Ks[ws][ws] + 1] - us[3 * Ks[ws][0] + 1]) / ws, Zs.z = (us[3 * Ks[ws][ws] + 2] - us[3 * Ks[ws][0] + 2]) / ws, cs && (Us.x = (cs[3 * Ks[ws][ws]] - cs[3 * Ks[ws][0]]) / ws, Us.y = (cs[3 * Ks[ws][ws] + 1] - cs[3 * Ks[ws][0] + 1]) / ws, Us.z = (cs[3 * Ks[ws][ws] + 2] - cs[3 * Ks[ws][0] + 2]) / ws), ns && (Ps.x = (ns[2 * Ks[ws][ws]] - ns[2 * Ks[ws][0]]) / ws, Ps.y = (ns[2 * Ks[ws][ws] + 1] - ns[2 * Ks[ws][0] + 1]) / ws);
              for (let ss = 1; ss < ws; ss++) Ks[ws][ss] = us.length / 3, us[Cs++] = us[3 * Ks[ws][0]] + ss * Zs.x, us[Cs++] = us[3 * Ks[ws][0] + 1] + ss * Zs.y, us[Cs++] = us[3 * Ks[ws][0] + 2] + ss * Zs.z, cs && (cs[ls++] = cs[3 * Ks[ws][0]] + ss * Us.x, cs[ls++] = cs[3 * Ks[ws][0] + 1] + ss * Us.y, cs[ls++] = cs[3 * Ks[ws][0] + 2] + ss * Us.z), ns && (ns[Ms++] = ns[2 * Ks[ws][0]] + ss * Ps.x, ns[Ms++] = ns[2 * Ks[ws][0] + 1] + ss * Ps.y)
            }
            Ks[Es] = ks[Gs[ss + 1]][Gs[ss + 2]], xs.push(Ks[0][0], Ks[1][0], Ks[1][1]);
            for (let ss = 1; ss < Es; ss++) {
              let ws;
              for (ws = 0; ws < ss; ws++) xs.push(Ks[ss][ws], Ks[ss + 1][ws], Ks[ss + 1][ws + 1]), xs.push(Ks[ss][ws], Ks[ss + 1][ws + 1], Ks[ss][ws + 1]);
              xs.push(Ks[ss][ws], Ks[ss + 1][ws], Ks[ss + 1][ws + 1])
            }
          }
          ws.indices = xs, ws.applyToMesh(this, this.isVertexBufferUpdatable(Os.h.PositionKind))
        } else Ws.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const ss = Is.e.ExtractFromMesh(this),
          ws = ss.uvs,
          Gs = ss.indices,
          us = ss.positions,
          ns = ss.colors,
          cs = ss.matricesIndices,
          Es = ss.matricesWeights,
          Ks = ss.matricesIndicesExtra,
          bs = ss.matricesWeightsExtra;
        if (void 0 === Gs || void 0 === us || null === Gs || null === us) Ws.c.Warn("VertexData contains empty entries");
        else {
          const os = [],
            Zs = [],
            Us = [],
            Ps = [],
            xs = [],
            qs = [],
            ks = [],
            Qs = [];
          let Ms, ls = 0;
          const Cs = {};
          let ms, gs;
          for (let ss = 0; ss < Gs.length; ss += 3) {
            gs = [Gs[ss], Gs[ss + 1], Gs[ss + 2]], Ms = [];
            for (let ss = 0; ss < 3; ss++) {
              Ms[ss] = "";
              for (let ws = 0; ws < 3; ws++) Math.abs(us[3 * gs[ss] + ws]) < 1e-8 && (us[3 * gs[ss] + ws] = 0), Ms[ss] += us[3 * gs[ss] + ws] + "|"
            }
            if (Ms[0] != Ms[1] && Ms[0] != Ms[2] && Ms[1] != Ms[2])
              for (let ss = 0; ss < 3; ss++) {
                if (ms = Cs[Ms[ss]], void 0 === ms) {
                  Cs[Ms[ss]] = ls, ms = ls++;
                  for (let ws = 0; ws < 3; ws++) os.push(us[3 * gs[ss] + ws]);
                  if (null !== ns && void 0 !== ns)
                    for (let ws = 0; ws < 4; ws++) Ps.push(ns[4 * gs[ss] + ws]);
                  if (null !== ws && void 0 !== ws)
                    for (let Gs = 0; Gs < 2; Gs++) Us.push(ws[2 * gs[ss] + Gs]);
                  if (null !== cs && void 0 !== cs)
                    for (let ws = 0; ws < 4; ws++) xs.push(cs[4 * gs[ss] + ws]);
                  if (null !== Es && void 0 !== Es)
                    for (let ws = 0; ws < 4; ws++) qs.push(Es[4 * gs[ss] + ws]);
                  if (null !== Ks && void 0 !== Ks)
                    for (let ws = 0; ws < 4; ws++) ks.push(Ks[4 * gs[ss] + ws]);
                  if (null !== bs && void 0 !== bs)
                    for (let ws = 0; ws < 4; ws++) Qs.push(bs[4 * gs[ss] + ws])
                }
                Zs.push(ms)
              }
          }
          const rs = [];
          Is.e.ComputeNormals(os, Zs, rs), ss.positions = os, ss.indices = Zs, ss.normals = rs, null !== ws && void 0 !== ws && (ss.uvs = Us), null !== ns && void 0 !== ns && (ss.colors = Ps), null !== cs && void 0 !== cs && (ss.matricesIndices = xs), null !== Es && void 0 !== Es && (ss.matricesWeights = qs), null !== Ks && void 0 !== Ks && (ss.matricesIndicesExtra = ks), null !== Es && void 0 !== Es && (ss.matricesWeightsExtra = Qs), ss.applyToMesh(this, this.isVertexBufferUpdatable(Os.h.PositionKind))
        }
      }
      static _instancedMeshFactory(ss, ws) {
        throw (0, Ls.n)("InstancedMesh")
      }
      static _PhysicsImpostorParser(ss, ws, Gs) {
        throw (0, Ls.n)("PhysicsImpostor")
      }
      createInstance(ss) {
        const ws = is._instancedMeshFactory(ss, this);
        return ws.parent = this.parent, ws
      }
      synchronizeInstances() {
        for (let ss = 0; ss < this.instances.length; ss++) {
          this.instances[ss]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(ss) {
        const ws = this.lJs(),
          Gs = this.getVerticesData(Os.h.PositionKind);
        if (!Gs || !ws) return this;
        const us = [];
        for (let cs = 0; cs < Gs.length; cs += 3) us.push(ys.o.FromArray(Gs, cs));
        const ns = [];
        return ls.c.SyncAsyncForLoop(us.length, 40, (ss => {
          const ws = us.length - 1 - ss,
            Gs = us[ws];
          for (let cs = 0; cs < ws; ++cs) {
            const ss = us[cs];
            if (Gs.equals(ss)) {
              ns[ws] = cs;
              break
            }
          }
        }), (() => {
          for (let ss = 0; ss < ws.length; ++ss) ws[ss] = ns[ws[ss]] || ws[ss];
          const Gs = this.JI.slice(0);
          this.setIndices(ws), this.JI = Gs, ss && ss(this)
        })), this
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), gs.c && gs.c.HasTags(this) && (ss.tags = gs.c.GetTags(this)), ss.position = this.position.MJs(), this.rotationQuaternion ? ss.rotationQuaternion = this.rotationQuaternion.MJs() : this.rotation && (ss.rotation = this.rotation.MJs()), ss.Ro = this.Ro.MJs(), this._postMultiplyPivotMatrix ? ss.pivotMatrix = this.getPivotMatrix().MJs() : ss.localMatrix = this.getPivotMatrix().MJs(), ss.isEnabled = this.isEnabled(!1), ss.isVisible = this.isVisible, ss.infiniteDistance = this.infiniteDistance, ss.pickable = this.Pq, ss.receiveShadows = this.receiveShadows, ss.billboardMode = this.billboardMode, ss.visibility = this.visibility, ss.XP = this.XP, ss.checkCollisions = this.checkCollisions, ss.ellipsoid = this.ellipsoid.MJs(), ss.ellipsoidOffset = this.ellipsoidOffset.MJs(), ss.iP = this.iP, ss.isBlocker = this.isBlocker, ss.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (ss.hN = !0), this.parent && this.parent._serializeAsParent(ss), ss.isUnIndexed = this.isUnIndexed;
        const ws = this._geometry;
        if (ws && this.JI) {
          ss.geometryUniqueId = ws.uniqueId, ss.geometryId = ws.id, ss.JI = [];
          for (let ws = 0; ws < this.JI.length; ws++) {
            const Gs = this.JI[ws];
            ss.JI.push({
              materialIndex: Gs.materialIndex,
              verticesStart: Gs.verticesStart,
              verticesCount: Gs.verticesCount,
              indexStart: Gs.indexStart,
              indexCount: Gs.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (ss.materialUniqueId = this.material.uniqueId, ss.materialId = this.material.id) : (this.material = null, ss.materialUniqueId = this._scene.defaultMaterial.uniqueId, ss.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (ss.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (ss.skeletonId = this.skeleton.id, ss.skeletonUniqueId = this.skeleton.uniqueId, ss.numBoneInfluencers = this.numBoneInfluencers), this.RY()._getComponent(ps.d.NAME_PHYSICSENGINE)) {
          const ws = this.getPhysicsImpostor?.();
          ws && (ss.physicsMass = ws.getParam("aj"), ss.physicsFriction = ws.getParam("friction"), ss.physicsRestitution = ws.getParam("aj"), ss.physicsImpostor = ws.type)
        }
        this.metadata && (ss.metadata = this.metadata), 0 !== this.meshBlendingTag && (ss.meshBlendingTag = this.meshBlendingTag), ss.instances = [];
        for (let Gs = 0; Gs < this.instances.length; Gs++) {
          const ws = this.instances[Gs];
          if (ws.doNotSerialize) continue;
          const us = {
            name: ws.name,
            id: ws.id,
            isEnabled: ws.isEnabled(!1),
            isVisible: ws.isVisible,
            Pq: ws.Pq,
            checkCollisions: ws.checkCollisions,
            position: ws.position.MJs(),
            Ro: ws.Ro.MJs()
          };
          if (ws.parent && ws.parent._serializeAsParent(us), ws.rotationQuaternion ? us.rotationQuaternion = ws.rotationQuaternion.MJs() : ws.rotation && (us.rotation = ws.rotation.MJs()), this.RY()._getComponent(ps.d.NAME_PHYSICSENGINE)) {
            const ss = ws.getPhysicsImpostor?.();
            ss && (us.physicsMass = ss.getParam("aj"), us.physicsFriction = ss.getParam("friction"), us.physicsRestitution = ss.getParam("aj"), us.physicsImpostor = ss.type)
          }
          ws.metadata && (us.metadata = ws.metadata), ws.actionManager && (us.actions = ws.actionManager.serialize(ws.name)), ss.instances.push(us), Rs.b.AppendSerializedAnimations(ws, us), us.Sq = ws.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (ss.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.mcs
          }, this._userThinInstanceBuffersStorage)) {
          const ws = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const ss in this._userThinInstanceBuffersStorage.data) ws.data[ss] = Array.from(this._userThinInstanceBuffersStorage.data[ss]), ws.sizes[ss] = this._userThinInstanceBuffersStorage.sizes[ss], ws.strides[ss] = this._userThinInstanceBuffersStorage.strides[ss];
          ss.thinInstances.userThinInstance = ws
        }
        return Rs.b.AppendSerializedAnimations(this, ss), ss.Sq = this.serializeAnimationRanges(), ss.layerMask = this.layerMask, ss.alphaIndex = this.alphaIndex, ss.hasVertexAlpha = this.hasVertexAlpha, ss.overlayAlpha = this.overlayAlpha, ss.overlayColor = this.overlayColor.MJs(), ss.renderOverlay = this.renderOverlay, ss.applyFog = this.applyFog, this.actionManager && (ss.actions = this.actionManager.serialize(this.name)), ss
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const ss = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (ss && ss.vertexCount) {
          if (ss.vertexCount !== this.getTotalVertices()) return Ws.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (ss.isUsingTextureForTargets) return;
          for (let ws = 0; ws < ss.numInfluencers; ws++) {
            const Gs = ss.getActiveTarget(ws),
              us = Gs.getPositions();
            if (!us) return void Ws.c.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(Os.h.PositionKind + ws, us, !1, 3);
            const ns = Gs.getNormals();
            ns && this.geometry.setVerticesData(Os.h.NormalKind + ws, ns, !1, 3);
            const cs = Gs.getTangents();
            cs && this.geometry.setVerticesData(Os.h.TangentKind + ws, cs, !1, 3);
            const Es = Gs.getUVs();
            Es && this.geometry.setVerticesData(Os.h.UVKind + "_" + ws, Es, !1, 2);
            const Ks = Gs.getUV2s();
            Ks && this.geometry.setVerticesData(Os.h.UV2Kind + "_" + ws, Ks, !1, 2);
            const bs = Gs.getColors();
            bs && this.geometry.setVerticesData(Os.h.ColorKind + ws, bs, !1, 4)
          }
        } else {
          let ss = 0;
          for (; this.geometry.isVerticesDataPresent(Os.h.PositionKind + ss);) this.geometry.removeVerticesData(Os.h.PositionKind + ss), this.geometry.isVerticesDataPresent(Os.h.NormalKind + ss) && this.geometry.removeVerticesData(Os.h.NormalKind + ss), this.geometry.isVerticesDataPresent(Os.h.TangentKind + ss) && this.geometry.removeVerticesData(Os.h.TangentKind + ss), this.geometry.isVerticesDataPresent(Os.h.UVKind + "_" + ss) && this.geometry.removeVerticesData(Os.h.UVKind + "_" + ss), this.geometry.isVerticesDataPresent(Os.h.UV2Kind + "_" + ss) && this.geometry.removeVerticesData(Os.h.UV2Kind + "_" + ss), this.geometry.isVerticesDataPresent(Os.h.ColorKind + ss) && this.geometry.removeVerticesData(Os.h.ColorKind + ss), ss++
        }
      }
      static Parse(ss, ws, Gs) {
        let us, ns = !1;
        if (ss.type && "LinesMesh" === ss.type ? us = is._LinesMeshParser(ss, ws) : ss.type && "GroundMesh" === ss.type ? us = is._GroundMeshParser(ss, ws) : ss.type && "GoldbergMesh" === ss.type ? us = is._GoldbergMeshParser(ss, ws) : ss.type && "GreasedLineMesh" === ss.type ? us = is._GreasedLineMeshParser(ss, ws) : ss.type && "TrailMesh" === ss.type ? us = is._TrailMeshParser(ss, ws) : ss.type && "GaussianSplattingMesh" === ss.type ? (us = ss._isCompound ? is._GaussianSplattingCompoundMeshParser(ss, ws) : is._GaussianSplattingMeshParser(ss, ws), ns = !0) : ss.type && "GaussianSplattingPartProxyMesh" === ss.type ? (us = is._GaussianSplattingPartProxyMeshParser(ss, ws), ns = !0) : us = new is(ss.name, ws), us.id = ss.id, us._waitingParsedUniqueId = ss.uniqueId, gs.c && gs.c.AddTagsTo(us, ss.tags), us.position = ys.o.FromArray(ss.position), void 0 !== ss.metadata && (us.metadata = ss.metadata), void 0 !== ss.meshBlendingTag && (us.meshBlendingTag = ss.meshBlendingTag), ss.rotationQuaternion ? us.rotationQuaternion = ys.g.FromArray(ss.rotationQuaternion) : ss.rotation && (us.rotation = ys.o.FromArray(ss.rotation)), us.Ro = ys.o.FromArray(ss.Ro), ss.localMatrix ? us.setPreTransformMatrix(ys.d.FromArray(ss.localMatrix)) : ss.pivotMatrix && us.setPivotMatrix(ys.d.FromArray(ss.pivotMatrix)), us.Rm(ss.isEnabled), us.isVisible = ss.isVisible, us.infiniteDistance = ss.infiniteDistance, us.XP = !!ss.XP, us.showBoundingBox = ss.showBoundingBox, us.showSubMeshesBoundingBox = ss.showSubMeshesBoundingBox, void 0 !== ss.applyFog && (us.applyFog = ss.applyFog), void 0 !== ss.pickable && (us.Pq = ss.pickable), void 0 !== ss.alphaIndex && (us.alphaIndex = ss.alphaIndex), us.receiveShadows = ss.receiveShadows, void 0 !== ss.billboardMode && (us.billboardMode = ss.billboardMode), void 0 !== ss.visibility && (us.visibility = ss.visibility), us.checkCollisions = ss.checkCollisions, us.iP = !!ss.iP, ss.ellipsoid && (us.ellipsoid = ys.o.FromArray(ss.ellipsoid)), ss.ellipsoidOffset && (us.ellipsoidOffset = ys.o.FromArray(ss.ellipsoidOffset)), null != ss.overrideMaterialSideOrientation && (us.sideOrientation = ss.overrideMaterialSideOrientation), void 0 !== ss.sideOrientation && (us.sideOrientation = ss.sideOrientation), void 0 !== ss.isBlocker && (us.isBlocker = ss.isBlocker), us._shouldGenerateFlatShading = ss.useFlatShading, ss.hN && (us._waitingData.hN = ss.hN), void 0 !== ss.parentId && (us._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (us._waitingParentInstanceIndex = ss.parentInstanceIndex), void 0 !== ss.actions && (us._waitingData.actions = ss.actions), void 0 !== ss.overlayAlpha && (us.overlayAlpha = ss.overlayAlpha), void 0 !== ss.overlayColor && (us.overlayColor = Fs.d.FromArray(ss.overlayColor)), void 0 !== ss.renderOverlay && (us.renderOverlay = ss.renderOverlay), us.isUnIndexed = !!ss.isUnIndexed, us.hasVertexAlpha = ss.hasVertexAlpha, ss.delayLoadingFile ? (us.delayLoadState = 4, us.delayLoadingFile = Gs + ss.delayLoadingFile, us.buildBoundingInfo(ys.o.FromArray(ss.boundingBoxMinimum), ys.o.FromArray(ss.boundingBoxMaximum)), ss._binaryInfo && (us._binaryInfo = ss._binaryInfo), us._delayInfo = [], ss.hasUVs && us._delayInfo.push(Os.h.UVKind), ss.hasUVs2 && us._delayInfo.push(Os.h.UV2Kind), ss.hasUVs3 && us._delayInfo.push(Os.h.UV3Kind), ss.hasUVs4 && us._delayInfo.push(Os.h.UV4Kind), ss.hasUVs5 && us._delayInfo.push(Os.h.UV5Kind), ss.hasUVs6 && us._delayInfo.push(Os.h.UV6Kind), ss.hasColors && us._delayInfo.push(Os.h.ColorKind), ss.hasMatricesIndices && us._delayInfo.push(Os.h.MatricesIndicesKind), ss.hasMatricesWeights && us._delayInfo.push(Os.h.MatricesWeightsKind), us._delayLoadingFunction = es.c._ImportGeometry, ts.c.ForceFullSceneLoadingForIncremental && us._checkDelayState()) : ns || es.c._ImportGeometry(ss, us), ss.materialUniqueId ? us._waitingMaterialId = ss.materialUniqueId : ss.materialId && (us._waitingMaterialId = ss.materialId), ss.morphTargetManagerId > -1 && (us._waitingMorphTargetManagerId = ss.morphTargetManagerId), void 0 !== ss.skeletonId && null !== ss.skeletonId && (us.skeleton = ws.getLastSkeletonById(ss.skeletonId), us._waitingSkeletonId = ss.skeletonId, ss.numBoneInfluencers && (us.numBoneInfluencers = ss.numBoneInfluencers)), void 0 !== ss.skeletonUniqueId && null !== ss.skeletonUniqueId && (us._waitingSkeletonUniqueId = ss.skeletonUniqueId), ss.animations) {
          for (let ws = 0; ws < ss.animations.length; ws++) {
            const Gs = ss.animations[ws],
              ns = (0, Vs.b)("BABYLON.Animation");
            ns && us.animations.push(ns.Parse(Gs))
          }
          zs.b.ParseAnimationRanges(us, ss, ws)
        }
        if (ss.autoAnimate && ws.beginAnimation(us, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), ss.layerMask && !isNaN(ss.layerMask) ? us.layerMask = Math.abs(parseInt(ss.layerMask)) : us.layerMask = 268435455, ss.physicsImpostor && (us.physicsImpostor = is._PhysicsImpostorParser(ws, us, ss)), ss.lodMeshIds && (us._waitingData.lods = {
            ids: ss.lodMeshIds,
            distances: ss.lodDistances ? ss.lodDistances : null,
            coverages: ss.lodCoverages ? ss.lodCoverages : null
          }), ss.instances)
          for (let cs = 0; cs < ss.instances.length; cs++) {
            const Gs = ss.instances[cs],
              ns = us.createInstance(Gs.name);
            if (Gs.id && (ns.id = Gs.id), gs.c && (Gs.tags ? gs.c.AddTagsTo(ns, Gs.tags) : gs.c.AddTagsTo(ns, ss.tags)), ns.position = ys.o.FromArray(Gs.position), void 0 !== Gs.metadata && (ns.metadata = Gs.metadata), void 0 !== Gs.parentId && (ns._waitingParentId = Gs.parentId), void 0 !== Gs.parentInstanceIndex && (ns._waitingParentInstanceIndex = Gs.parentInstanceIndex), void 0 !== Gs.isEnabled && null !== Gs.isEnabled && ns.Rm(Gs.isEnabled), void 0 !== Gs.isVisible && null !== Gs.isVisible && (ns.isVisible = Gs.isVisible), void 0 !== Gs.Pq && null !== Gs.Pq && (ns.Pq = Gs.Pq), Gs.rotationQuaternion ? ns.rotationQuaternion = ys.g.FromArray(Gs.rotationQuaternion) : Gs.rotation && (ns.rotation = ys.o.FromArray(Gs.rotation)), ns.Ro = ys.o.FromArray(Gs.Ro), void 0 != Gs.checkCollisions && null != Gs.checkCollisions && (ns.checkCollisions = Gs.checkCollisions), void 0 != Gs.pickable && null != Gs.pickable && (ns.Pq = Gs.pickable), void 0 != Gs.showBoundingBox && null != Gs.showBoundingBox && (ns.showBoundingBox = Gs.showBoundingBox), void 0 != Gs.showSubMeshesBoundingBox && null != Gs.showSubMeshesBoundingBox && (ns.showSubMeshesBoundingBox = Gs.showSubMeshesBoundingBox), void 0 != Gs.alphaIndex && null != Gs.showSubMeshesBoundingBox && (ns.alphaIndex = Gs.alphaIndex), Gs.physicsImpostor && (ns.physicsImpostor = is._PhysicsImpostorParser(ws, ns, Gs)), void 0 !== Gs.actions && (ns._waitingData.actions = Gs.actions), Gs.animations) {
              for (let ss = 0; ss < Gs.animations.length; ss++) {
                const ws = Gs.animations[ss],
                  us = (0, Vs.b)("BABYLON.Animation");
                us && ns.animations.push(us.Parse(ws))
              }
              zs.b.ParseAnimationRanges(ns, Gs, ws), Gs.autoAnimate && ws.beginAnimation(ns, Gs.autoAnimateFrom, Gs.autoAnimateTo, Gs.autoAnimateLoop, Gs.autoAnimateSpeed || 1)
            }
          }
        if (ss.thinInstances) {
          const ws = ss.thinInstances;
          if (us.mcs = !!ws.enablePicking, ws.matrixData ? (us.Fus("matrix", new Float32Array(ws.matrixData), 16, !1), us._thinInstanceDataStorage.matrixBufferSize = ws.matrixBufferSize, us._thinInstanceDataStorage.instancesCount = ws.instancesCount) : us._thinInstanceDataStorage.matrixBufferSize = ws.matrixBufferSize, ss.thinInstances.userThinInstance) {
            const ws = ss.thinInstances.userThinInstance;
            for (const ss in ws.data) us.Fus(ss, new Float32Array(ws.data[ss]), ws.strides[ss], !1), us._userThinInstanceBuffersStorage.sizes[ss] = ws.sizes[ss]
          }
        }
        return us
      }
      setPositionsForCPUSkinning() {
        const ss = this._internalMeshDataInfo;
        if (!ss._sourcePositions) {
          const ws = this.getVerticesData(Os.h.PositionKind);
          if (!ws) return ss._sourcePositions;
          ss._sourcePositions = new Float32Array(ws), this.isVertexBufferUpdatable(Os.h.PositionKind) || this.setVerticesData(Os.h.PositionKind, ws, !0)
        }
        return ss._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const ss = this._internalMeshDataInfo;
        if (!ss._sourceNormals) {
          const ws = this.getVerticesData(Os.h.NormalKind);
          if (!ws) return ss._sourceNormals;
          ss._sourceNormals = new Float32Array(ws), this.isVertexBufferUpdatable(Os.h.NormalKind) || this.setVerticesData(Os.h.NormalKind, ws, !0)
        }
        return ss._sourceNormals
      }
      applySkeleton(ss) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.RY().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.RY().getFrameId(), !this.isVerticesDataPresent(Os.h.PositionKind)) return this;
        if (!this.isVerticesDataPresent(Os.h.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(Os.h.MatricesWeightsKind)) return this;
        const ws = this.isVerticesDataPresent(Os.h.NormalKind),
          Gs = this._internalMeshDataInfo;
        if (!Gs._sourcePositions) {
          const ss = this.JI.slice();
          this.setPositionsForCPUSkinning(), this.JI = ss
        }
        ws && !Gs._sourceNormals && this.setNormalsForCPUSkinning();
        let us = this.getVerticesData(Os.h.PositionKind);
        if (!us) return this;
        us instanceof Float32Array || (us = new Float32Array(us));
        let ns = this.getVerticesData(Os.h.NormalKind);
        if (ws) {
          if (!ns) return this;
          ns instanceof Float32Array || (ns = new Float32Array(ns))
        }
        const cs = this.getVerticesData(Os.h.MatricesIndicesKind),
          Es = this.getVerticesData(Os.h.MatricesWeightsKind);
        if (!Es || !cs) return this;
        const Ks = this.numBoneInfluencers > 4,
          bs = Ks ? this.getVerticesData(Os.h.MatricesIndicesExtraKind) : null,
          os = Ks ? this.getVerticesData(Os.h.MatricesWeightsExtraKind) : null,
          Zs = ss.getTransformMatrices(this),
          Us = ys.o.Zero(),
          Ps = new ys.d,
          xs = new ys.d;
        let qs, ks = 0;
        for (let Qs = 0; Qs < us.length; Qs += 3, ks += 4) {
          let ss;
          for (qs = 0; qs < 4; qs++) ss = Es[ks + qs], ss > 0 && (ys.d.FromFloat32ArrayToRefScaled(Zs, Math.floor(16 * cs[ks + qs]), ss, xs), Ps.addToSelf(xs));
          if (Ks)
            for (qs = 0; qs < 4; qs++) ss = os[ks + qs], ss > 0 && (ys.d.FromFloat32ArrayToRefScaled(Zs, Math.floor(16 * bs[ks + qs]), ss, xs), Ps.addToSelf(xs));
          ys.o.TransformCoordinatesFromFloatsToRef(Gs._sourcePositions[Qs], Gs._sourcePositions[Qs + 1], Gs._sourcePositions[Qs + 2], Ps, Us), Us.toArray(us, Qs), ws && (ys.o.TransformNormalFromFloatsToRef(Gs._sourceNormals[Qs], Gs._sourceNormals[Qs + 1], Gs._sourceNormals[Qs + 2], Ps, Us), Us.toArray(ns, Qs)), Ps.reset()
        }
        return this.updateVerticesData(Os.h.PositionKind, us), ws && this.updateVerticesData(Os.h.NormalKind, ns), this
      }
      static MinMax(ss) {
        let ws = null,
          Gs = null;
        for (const us of ss) {
          const ss = us.P_().boundingBox;
          ws && Gs ? (ws.minimizeInPlace(ss.minimumWorld), Gs.maximizeInPlace(ss.maximumWorld)) : (ws = ss.minimumWorld.clone(), Gs = ss.maximumWorld.clone())
        }
        return ws && Gs ? {
          min: ws,
          max: Gs
        } : {
          min: ys.o.Zero(),
          max: ys.o.Zero()
        }
      }
      static Center(ss) {
        const ws = ss instanceof Array ? is.MinMax(ss) : ss;
        return ys.o.Center(ws.min, ws.max)
      }
      static MergeMeshes(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0,
          ns = arguments.length > 4 ? arguments[4] : void 0,
          cs = arguments.length > 5 ? arguments[5] : void 0;
        return (0, rs.n)(is._MergeMeshesCoroutine(ss, ws, Gs, us, ns, cs, !1))
      }
      static async MergeMeshesAsync(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0,
          ns = arguments.length > 4 ? arguments[4] : void 0,
          cs = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, rs.j)(is._MergeMeshesCoroutine(ss, ws, Gs, us, ns, cs, !0), (0, rs.d)())
      }
      static * _MergeMeshesCoroutine(ss) {
        let ws, Gs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          us = arguments.length > 2 ? arguments[2] : void 0,
          ns = arguments.length > 3 ? arguments[3] : void 0,
          cs = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 ? arguments[5] : void 0,
          Ks = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (ss = ss.filter(Boolean)).length) return null;
        if (!us) {
          let Gs = 0;
          for (ws = 0; ws < ss.length; ws++)
            if (Gs += ss[ws].getTotalVertices(), Gs >= 65536) return Ws.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const bs = ss[0];
        Es && (cs = !1, ss.sort(((ss, ws) => (ss.material?.uniqueId ?? -1) - (ws.material?.uniqueId ?? -1))));
        const os = new Array,
          Zs = new Array,
          Us = new Array,
          Ps = ss[0].sideOrientation;
        for (ws = 0; ws < ss.length; ws++) {
          const Gs = ss[ws];
          if (Gs.kN) return Ws.c.Warn("Cannot merge instance meshes."), null;
          if (Ps !== Gs.sideOrientation) return Ws.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (cs || Es) {
            const ss = Us.reduce(((ss, ws) => Math.max(ss, ws.start + ws.count)), 0);
            if (Es)
              if (Gs.material) {
                const ws = Gs.material;
                if (ws instanceof Ss.b) {
                  for (let ss = 0; ss < ws.Ous.length; ss++) os.indexOf(ws.Ous[ss]) < 0 && os.push(ws.Ous[ss]);
                  for (let us = 0; us < Gs.JI.length; us++) Zs.push(os.indexOf(ws.Ous[Gs.JI[us].materialIndex])), Us.push({
                    start: ss + Gs.JI[us].indexStart,
                    count: Gs.JI[us].indexCount
                  })
                } else {
                  os.indexOf(ws) < 0 && os.push(ws);
                  for (let us = 0; us < Gs.JI.length; us++) Zs.push(os.indexOf(ws)), Us.push({
                    start: ss + Gs.JI[us].indexStart,
                    count: Gs.JI[us].indexCount
                  })
                }
              } else
                for (let ws = 0; ws < Gs.JI.length; ws++) Zs.push(0), Us.push({
                  start: ss + Gs.JI[ws].indexStart,
                  count: Gs.JI[ws].indexCount
                });
            else Us.push({
              start: ss,
              count: Gs.getTotalIndices()
            })
          }
        }
        if (Es && Us.length > 1) {
          let ss = 0;
          for (let ws = 1; ws < Us.length; ws++) {
            const Gs = Us[ss],
              us = Us[ws];
            Zs[ws] === Zs[ss] && Gs.start + Gs.count === us.start ? Gs.count += us.count : (ss++, Us[ss] = us, Zs[ss] = Zs[ws])
          }
          Us.length = ss + 1, Zs.length = ss + 1
        }
        const xs = ss => {
            const ws = ss.computeWorldMatrix(!0);
            return {
              vertexData: Is.e.ExtractFromMesh(ss, !1, !1),
              transform: ws
            }
          },
          {
            vertexData: qs,
            transform: ks
          } = xs(ss[0]);
        Ks && (yield);
        const Qs = new Array(ss.length - 1);
        for (let rs = 1; rs < ss.length; rs++) Qs[rs - 1] = xs(ss[rs]), Ks && (yield);
        const Ms = qs._mergeCoroutine(ks, Qs, us, Ks, !Gs);
        let ls = Ms.next();
        for (; !ls.done;) Ks && (yield), ls = Ms.next();
        const Cs = ls.value;
        ns || (ns = new is(bs.name + "_merged", bs.RY()));
        const ms = Cs._applyToCoroutine(ns, void 0, Ks);
        let gs = ms.next();
        for (; !gs.done;) Ks && (yield), gs = ms.next();
        if (ns.checkCollisions = bs.checkCollisions, ns.sideOrientation = bs.sideOrientation, Gs)
          for (ws = 0; ws < ss.length; ws++) ss[ws].dispose();
        if (cs || Es) {
          for (ns.releaseSubMeshes(), ws = 0; ws < Us.length;) Hs.d.CreateFromIndices(0, Us[ws].start, Us[ws].count, ns, void 0, !1), ws++;
          for (const ss of ns.JI) ss.refreshBoundingInfo();
          ns.computeWorldMatrix(!0)
        }
        if (Es) {
          const ss = new Ss.b(bs.name + "_merged", bs.RY());
          ss.Ous = os;
          for (let ws = 0; ws < ns.JI.length; ws++) ns.JI[ws].materialIndex = Zs[ws];
          ns.material = ss
        } else ns.material = bs.material;
        return ns
      }
      Pus(ss) {
        ss._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(ss)
      }
      qus(ss) {
        const ws = ss._indexInSourceMeshInstanceArray;
        if (-1 != ws) {
          if (ws !== this.instances.length - 1) {
            const ss = this.instances[this.instances.length - 1];
            this.instances[ws] = ss, ss._indexInSourceMeshInstanceArray = ws
          }
          ss._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === Ts.b.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(ss) {
        const ws = this.RY();
        return ws.forcePointsCloud ? Ts.b.PointFillMode : ws.forceWireframe ? Ts.b.WireFrameFillMode : this.overrideRenderingFillMode ?? ss
      }
      setMaterialByID(ss) {
        return this.setMaterialById(ss)
      }
      static CreateRibbon(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(ss, ws, Gs, us, ns, cs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(ss, ws, Gs, us, ns) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(ss, ws, Gs, us, ns, cs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(ss, ws, Gs, us) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(ss, ws, Gs, us, ns, cs, Es) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(ss, ws, Gs, us, ns) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(ss, ws, Gs, us, ns, cs, Es, Ks) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(ss, ws, Gs, us, ns, cs, Es) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(ss, ws, Gs, us, ns, cs, Es, Ks) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(ss, ws, Gs, us, ns, cs, Es) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(ss, ws, Gs, us, ns) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(ss, ws, Gs, us, ns, cs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(ss, ws, Gs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(ss, ws, Gs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(ss, ws, Gs, us, ns, cs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(ss, ws, Gs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(ss) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    is.FRONTSIDE = Is.e.FRONTSIDE, is.BACKSIDE = Is.e.BACKSIDE, is.DOUBLESIDE = Is.e.DOUBLESIDE, is.DEFAULTSIDE = Is.e.DEFAULTSIDE, is.NO_CAP = 0, is.CAP_START = 1, is.CAP_END = 2, is.CAP_ALL = 3, is.NO_FLIP = 0, is.FLIP_TILE = 1, is.ROTATE_TILE = 2, is.FLIP_ROW = 3, is.ROTATE_ROW = 4, is.FLIP_N_ROTATE_TILE = 5, is.FLIP_N_ROTATE_ROW = 6, is.CENTER = 0, is.LEFT = 1, is.RIGHT = 2, is.TOP = 3, is.BOTTOM = 4, is.INSTANCEDMESH_SORT_TRANSPARENT = !1, is._GroundMeshParser = (ss, ws) => {
      throw (0, Ls.n)("GroundMesh")
    }, is._GoldbergMeshParser = (ss, ws) => {
      throw (0, Ls.n)("GoldbergMesh")
    }, is._LinesMeshParser = (ss, ws) => {
      throw (0, Ls.n)("LinesMesh")
    }, is._GreasedLineMeshParser = (ss, ws) => {
      throw (0, Ls.n)("GreasedLineMesh")
    }, is._GreasedLineRibbonMeshParser = (ss, ws) => {
      throw (0, Ls.n)("GreasedLineRibbonMesh")
    }, is._TrailMeshParser = (ss, ws) => {
      throw (0, Ls.n)("TrailMesh")
    }, is._GaussianSplattingMeshParser = (ss, ws) => {
      throw (0, Ls.n)("GaussianSplattingMesh")
    }, is._GaussianSplattingPartProxyMeshParser = (ss, ws) => {
      throw (0, Ls.n)("GaussianSplattingPartProxyMesh")
    }, is._GaussianSplattingCompoundMeshParser = (ss, ws) => {
      throw (0, Ls.n)("GaussianSplattingCompoundMesh")
    };
    let sw = !1;

    function ww() {
      sw || (sw = !0, (0, Vs.c)("BABYLON.Mesh", is))
    }(us = is.prototype).o_ ?? (us.o_ = (0, Ls.j)("Mesh", "o_")), (ns = is.prototype).simplify ?? (ns.simplify = (0, Ls.j)("Mesh", "simplify")), (cs = is.prototype).thinInstanceAdd ?? (cs.thinInstanceAdd = (0, Ls.j)("Mesh", "thinInstanceAdd")), (Es = is.prototype).thinInstanceAddSelf ?? (Es.thinInstanceAddSelf = (0, Ls.j)("Mesh", "thinInstanceAddSelf")), (Ks = is.prototype).thinInstanceRegisterAttribute ?? (Ks.thinInstanceRegisterAttribute = (0, Ls.j)("Mesh", "thinInstanceRegisterAttribute")), (bs = is.prototype).thinInstanceSetMatrixAt ?? (bs.thinInstanceSetMatrixAt = (0, Ls.j)("Mesh", "thinInstanceSetMatrixAt")), (os = is.prototype).thinInstanceSetAttributeAt ?? (os.thinInstanceSetAttributeAt = (0, Ls.j)("Mesh", "thinInstanceSetAttributeAt")), (Zs = is.prototype).Fus ?? (Zs.Fus = (0, Ls.j)("Mesh", "Fus")), (Us = is.prototype).thinInstanceGetWorldMatrices ?? (Us.thinInstanceGetWorldMatrices = (0, Ls.j)("Mesh", "thinInstanceGetWorldMatrices")), (Ps = is.prototype).lus ?? (Ps.lus = (0, Ls.j)("Mesh", "lus")), (xs = is.prototype).thinInstancePartialBufferUpdate ?? (xs.thinInstancePartialBufferUpdate = (0, Ls.j)("Mesh", "thinInstancePartialBufferUpdate")), (qs = is.prototype).thinInstanceRefreshBoundingInfo ?? (qs.thinInstanceRefreshBoundingInfo = (0, Ls.j)("Mesh", "thinInstanceRefreshBoundingInfo")), (ks = is.prototype).getEmittedParticleSystems ?? (ks.getEmittedParticleSystems = (0, Ls.j)("Mesh", "getEmittedParticleSystems")), (Qs = is.prototype).getHierarchyEmittedParticleSystems ?? (Qs.getHierarchyEmittedParticleSystems = (0, Ls.j)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(is.prototype, "edgesShareWithInstances") || Object.defineProperty(is.prototype, "edgesShareWithInstances", (0, Ls.f)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(is.prototype, "mcs") || Object.defineProperty(is.prototype, "mcs", (0, Ls.f)("Mesh", "mcs")), Object.getOwnPropertyDescriptor(is.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(is.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, Ls.f)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(is.prototype, "Kus") || Object.defineProperty(is.prototype, "Kus", (0, Ls.f)("Mesh", "Kus"))
  },
  44917: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => qs
    });
    var us = Gs(44511),
      ns = Gs(41092),
      cs = Gs(44657),
      Es = Gs(44391),
      Ks = Gs(41193),
      bs = Gs(42727),
      os = Gs(44513),
      Zs = Gs(44911),
      Us = Gs(44562),
      Ps = Gs(44803);
    class xs {}
    let qs = (() => {
      var ss;
      let ws, Gs, qs, ks, Qs = [];
      return ss = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, Zs.f)(this._applyToCoroutine.bind(this)), this.uniqueId = ss._UniqueIdGenerator, ss._UniqueIdGenerator++
        }
        set(ss, ws) {
          switch (ss.length || bs.c.Warn(`Setting vertex data kind '${ws}' with an empty array`), ws) {
            case cs.h.PositionKind:
              this.positions = ss;
              break;
            case cs.h.NormalKind:
              this.normals = ss;
              break;
            case cs.h.TangentKind:
              this.tangents = ss;
              break;
            case cs.h.UVKind:
              this.uvs = ss;
              break;
            case cs.h.UV2Kind:
              this.uvs2 = ss;
              break;
            case cs.h.UV3Kind:
              this.uvs3 = ss;
              break;
            case cs.h.UV4Kind:
              this.uvs4 = ss;
              break;
            case cs.h.UV5Kind:
              this.uvs5 = ss;
              break;
            case cs.h.UV6Kind:
              this.uvs6 = ss;
              break;
            case cs.h.ColorKind:
              this.colors = ss;
              break;
            case cs.h.MatricesIndicesKind:
              this.matricesIndices = ss;
              break;
            case cs.h.MatricesWeightsKind:
              this.matricesWeights = ss;
              break;
            case cs.h.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = ss;
              break;
            case cs.h.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = ss
          }
        }
        applyToMesh(ss, ws) {
          return this._applyTo(ss, ws, !1), this
        }
        applyToGeometry(ss, ws) {
          return this._applyTo(ss, ws, !1), this
        }
        updateMesh(ss) {
          return this._update(ss), this
        }
        updateGeometry(ss) {
          return this._update(ss), this
        }* _applyToCoroutine(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (ss.setVerticesData(cs.h.PositionKind, this.positions, ws), Gs && (yield)), this.normals && (ss.setVerticesData(cs.h.NormalKind, this.normals, ws), Gs && (yield)), this.tangents && (ss.setVerticesData(cs.h.TangentKind, this.tangents, ws), Gs && (yield)), this.uvs && (ss.setVerticesData(cs.h.UVKind, this.uvs, ws), Gs && (yield)), this.uvs2 && (ss.setVerticesData(cs.h.UV2Kind, this.uvs2, ws), Gs && (yield)), this.uvs3 && (ss.setVerticesData(cs.h.UV3Kind, this.uvs3, ws), Gs && (yield)), this.uvs4 && (ss.setVerticesData(cs.h.UV4Kind, this.uvs4, ws), Gs && (yield)), this.uvs5 && (ss.setVerticesData(cs.h.UV5Kind, this.uvs5, ws), Gs && (yield)), this.uvs6 && (ss.setVerticesData(cs.h.UV6Kind, this.uvs6, ws), Gs && (yield)), this.colors) {
            const us = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            ss.setVerticesData(cs.h.ColorKind, this.colors, ws, us), this.hasVertexAlpha && void 0 !== ss.hasVertexAlpha && (ss.hasVertexAlpha = !0), Gs && (yield)
          }
          if (this.matricesIndices && (ss.setVerticesData(cs.h.MatricesIndicesKind, this.matricesIndices, ws), Gs && (yield)), this.matricesWeights && (ss.setVerticesData(cs.h.MatricesWeightsKind, this.matricesWeights, ws), Gs && (yield)), this.matricesIndicesExtra && (ss.setVerticesData(cs.h.MatricesIndicesExtraKind, this.matricesIndicesExtra, ws), Gs && (yield)), this.matricesWeightsExtra && (ss.setVerticesData(cs.h.MatricesWeightsExtraKind, this.matricesWeightsExtra, ws), Gs && (yield)), this.indices ? (ss.setIndices(this.indices, null, ws), Gs && (yield)) : ss.setIndices([], null), ss.JI && this.materialInfos && this.materialInfos.length > 1) {
            const ws = ss;
            ws.JI = [];
            for (const ss of this.materialInfos) new Ps.d(ss.materialIndex, ss.verticesStart, ss.verticesCount, ss.indexStart, ss.indexCount, ws)
          }
          return this
        }
        _update(ss, ws, Gs) {
          return this.positions && ss.updateVerticesData(cs.h.PositionKind, this.positions, ws, Gs), this.normals && ss.updateVerticesData(cs.h.NormalKind, this.normals, ws, Gs), this.tangents && ss.updateVerticesData(cs.h.TangentKind, this.tangents, ws, Gs), this.uvs && ss.updateVerticesData(cs.h.UVKind, this.uvs, ws, Gs), this.uvs2 && ss.updateVerticesData(cs.h.UV2Kind, this.uvs2, ws, Gs), this.uvs3 && ss.updateVerticesData(cs.h.UV3Kind, this.uvs3, ws, Gs), this.uvs4 && ss.updateVerticesData(cs.h.UV4Kind, this.uvs4, ws, Gs), this.uvs5 && ss.updateVerticesData(cs.h.UV5Kind, this.uvs5, ws, Gs), this.uvs6 && ss.updateVerticesData(cs.h.UV6Kind, this.uvs6, ws, Gs), this.colors && ss.updateVerticesData(cs.h.ColorKind, this.colors, ws, Gs), this.matricesIndices && ss.updateVerticesData(cs.h.MatricesIndicesKind, this.matricesIndices, ws, Gs), this.matricesWeights && ss.updateVerticesData(cs.h.MatricesWeightsKind, this.matricesWeights, ws, Gs), this.matricesIndicesExtra && ss.updateVerticesData(cs.h.MatricesIndicesExtraKind, this.matricesIndicesExtra, ws, Gs), this.matricesWeightsExtra && ss.updateVerticesData(cs.h.MatricesWeightsExtraKind, this.matricesWeightsExtra, ws, Gs), this.indices && ss.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const cs = ns.l.AP[0],
            Es = ns.l.AP[1];
          for (let Ks = Gs; Ks < Gs + us; Ks += 3) ns.o.FromArrayToRef(ss, Ks, cs), ns.o.TransformCoordinatesToRef(cs, ws, Es), ss[Ks] = Es.x, ss[Ks + 1] = Es.y, ss[Ks + 2] = Es.z
        }
        static _TransformVector3Normals(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const cs = ns.l.AP[0],
            Es = ns.l.AP[1];
          for (let Ks = Gs; Ks < Gs + us; Ks += 3) ns.o.FromArrayToRef(ss, Ks, cs), ns.o.TransformNormalToRef(cs, ws, Es), ss[Ks] = Es.x, ss[Ks + 1] = Es.y, ss[Ks + 2] = Es.z
        }
        static _TransformVector4Normals(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const cs = ns.l.Vector4[0],
            Es = ns.l.Vector4[1];
          for (let Ks = Gs; Ks < Gs + us; Ks += 4) ns.s.FromArrayToRef(ss, Ks, cs), ns.s.TransformNormalToRef(cs, ws, Es), ss[Ks] = Es.x, ss[Ks + 1] = Es.y, ss[Ks + 2] = Es.z, ss[Ks + 3] = Es.w
        }
        static _FlipFaces(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length;
          for (let us = ws; us < ws + Gs; us += 3) {
            const ws = ss[us + 1];
            ss[us + 1] = ss[us + 2], ss[us + 2] = ws
          }
        }
        transform(ws) {
          const Gs = ws.determinant() < 0;
          return this.positions && ss._TransformVector3Coordinates(this.positions, ws), this.normals && ss._TransformVector3Normals(this.normals, ws), this.tangents && ss._TransformVector4Normals(this.tangents, ws), Gs && this.indices && ss._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const ws = [];
          for (const Gs of this.materialInfos) {
            const us = new ss;
            if (this.positions && (us.positions = this.positions.slice(3 * Gs.verticesStart, 3 * (Gs.verticesCount + Gs.verticesStart))), this.normals && (us.normals = this.normals.slice(3 * Gs.verticesStart, 3 * (Gs.verticesCount + Gs.verticesStart))), this.tangents && (us.tangents = this.tangents.slice(4 * Gs.verticesStart, 4 * (Gs.verticesCount + Gs.verticesStart))), this.colors && (us.colors = this.colors.slice(4 * Gs.verticesStart, 4 * (Gs.verticesCount + Gs.verticesStart))), this.uvs && (us.uvs = this.uvs.slice(2 * Gs.verticesStart, 2 * (Gs.verticesCount + Gs.verticesStart))), this.uvs2 && (us.uvs2 = this.uvs2.slice(2 * Gs.verticesStart, 2 * (Gs.verticesCount + Gs.verticesStart))), this.uvs3 && (us.uvs3 = this.uvs3.slice(2 * Gs.verticesStart, 2 * (Gs.verticesCount + Gs.verticesStart))), this.uvs4 && (us.uvs4 = this.uvs4.slice(2 * Gs.verticesStart, 2 * (Gs.verticesCount + Gs.verticesStart))), this.uvs5 && (us.uvs5 = this.uvs5.slice(2 * Gs.verticesStart, 2 * (Gs.verticesCount + Gs.verticesStart))), this.uvs6 && (us.uvs6 = this.uvs6.slice(2 * Gs.verticesStart, 2 * (Gs.verticesCount + Gs.verticesStart))), this.matricesIndices && (us.matricesIndices = this.matricesIndices.slice(4 * Gs.verticesStart, 4 * (Gs.verticesCount + Gs.verticesStart))), this.matricesIndicesExtra && (us.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * Gs.verticesStart, 4 * (Gs.verticesCount + Gs.verticesStart))), this.matricesWeights && (us.matricesWeights = this.matricesWeights.slice(4 * Gs.verticesStart, 4 * (Gs.verticesCount + Gs.verticesStart))), this.matricesWeightsExtra && (us.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * Gs.verticesStart, 4 * (Gs.verticesCount + Gs.verticesStart))), this.indices) {
              us.indices = [];
              for (let ss = Gs.indexStart; ss < Gs.indexStart + Gs.indexCount; ss++) us.indices.push(this.indices[ss] - Gs.verticesStart)
            }
            const ns = new xs;
            ns.indexStart = 0, ns.indexCount = us.indices ? us.indices.length : 0, ns.materialIndex = Gs.materialIndex, ns.verticesStart = 0, ns.verticesCount = (us.positions ? us.positions.length : 0) / 3, us.materialInfos = [ns], ws.push(us)
          }
          return ws
        }
        merge(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const cs = Array.isArray(ss) ? ss.map((ss => ({
            vertexData: ss
          }))) : [{
            vertexData: ss
          }];
          return (0, Zs.n)(this._mergeCoroutine(void 0, cs, ws, !1, Gs, us, ns))
        }* _mergeCoroutine(ws, Gs) {
          let us = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            ns = arguments.length > 3 ? arguments[3] : void 0,
            Es = arguments.length > 4 ? arguments[4] : void 0,
            Ks = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let os = Gs.map((ss => ss.vertexData)),
            Zs = this;
          if (bs)
            for (const ss of os) ss && (ss._validate(), !this.normals && ss.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && ss.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && ss.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && ss.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && ss.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && ss.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && ss.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && ss.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && ss.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && ss.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && ss.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && ss.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && ss.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const ss of os)
            if (ss)
              if (bs) this.normals && !ss.normals && (ss.normals = new Float32Array(ss.positions.length)), this.tangents && !ss.tangents && (ss.tangents = new Float32Array(ss.positions.length / 3 * 4)), this.uvs && !ss.uvs && (ss.uvs = new Float32Array(ss.positions.length / 3 * 2)), this.uvs2 && !ss.uvs2 && (ss.uvs2 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs3 && !ss.uvs3 && (ss.uvs3 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs4 && !ss.uvs4 && (ss.uvs4 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs5 && !ss.uvs5 && (ss.uvs5 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs6 && !ss.uvs6 && (ss.uvs6 = new Float32Array(ss.positions.length / 3 * 2)), this.colors && !ss.colors && (ss.colors = new Float32Array(ss.positions.length / 3 * 4), ss.colors.fill(1)), this.matricesIndices && !ss.matricesIndices && (ss.matricesIndices = new Float32Array(ss.positions.length / 3 * 4)), this.matricesWeights && !ss.matricesWeights && (ss.matricesWeights = new Float32Array(ss.positions.length / 3 * 4)), this.matricesIndicesExtra && !ss.matricesIndicesExtra && (ss.matricesIndicesExtra = new Float32Array(ss.positions.length / 3 * 4)), this.matricesWeightsExtra && !ss.matricesWeightsExtra && (ss.matricesWeightsExtra = new Float32Array(ss.positions.length / 3 * 4));
              else if (ss._validate(), !this.normals !== !ss.normals || !this.tangents !== !ss.tangents || !this.uvs !== !ss.uvs || !this.uvs2 !== !ss.uvs2 || !this.uvs3 !== !ss.uvs3 || !this.uvs4 !== !ss.uvs4 || !this.uvs5 !== !ss.uvs5 || !this.uvs6 !== !ss.uvs6 || !this.colors !== !ss.colors || !this.matricesIndices !== !ss.matricesIndices || !this.matricesWeights !== !ss.matricesWeights || !this.matricesIndicesExtra !== !ss.matricesIndicesExtra || !this.matricesWeightsExtra !== !ss.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (Ks) {
            let ss, us = 0,
              ns = 0;
            const cs = [];
            let Es = null;
            const Ks = [];
            for (const Gs of this.splitBasedOnMaterialID()) Ks.push({
              vertexData: Gs,
              transform: ws
            });
            for (const ws of Gs)
              if (ws.vertexData)
                for (const ss of ws.vertexData.splitBasedOnMaterialID()) Ks.push({
                  vertexData: ss,
                  transform: ws.transform
                });
            Ks.sort(((ss, ws) => {
              const Gs = ss.vertexData.materialInfos ? ss.vertexData.materialInfos[0].materialIndex : 0,
                us = ws.vertexData.materialInfos ? ws.vertexData.materialInfos[0].materialIndex : 0;
              return Gs > us ? 1 : Gs === us ? 0 : -1
            }));
            for (const ws of Ks) {
              const Gs = ws.vertexData;
              if (ss = Gs.materialInfos ? Gs.materialInfos[0].materialIndex : 0, Es && Es.materialIndex === ss) Es.indexCount += Gs.indices.length, Es.verticesCount += Gs.positions.length / 3;
              else {
                const ws = new xs;
                ws.materialIndex = ss, ws.indexStart = us, ws.indexCount = Gs.indices.length, ws.verticesStart = ns, ws.verticesCount = Gs.positions.length / 3, cs.push(ws), Es = ws
              }
              us += Gs.indices.length, ns += Gs.positions.length / 3
            }
            const bs = Ks.splice(0, 1)[0];
            Zs = bs.vertexData, ws = bs.transform, os = Ks.map((ss => ss.vertexData)), Gs = Ks, this.materialInfos = cs
          }
          const Us = os.reduce(((ss, ws) => ss + (ws.indices?.length ?? 0)), Zs.indices?.length ?? 0);
          let Ps = Es || os.some((ss => ss.indices === Zs.indices)) ? Zs.indices?.slice() : Zs.indices;
          if (Us > 0) {
            let cs = Ps?.length ?? 0;
            if (Ps || (Ps = new Array(Us)), Ps.length !== Us) {
              if (Array.isArray(Ps)) Ps.length = Us;
              else {
                const ss = us || Ps instanceof Uint32Array ? new Uint32Array(Us) : new Uint16Array(Us);
                ss.set(Ps), Ps = ss
              }
              ws && ws.determinant() < 0 && ss._FlipFaces(Ps, 0, cs)
            }
            let Es = Zs.positions ? Zs.positions.length / 3 : 0;
            for (const {
                vertexData: ws,
                transform: us
              }
              of Gs)
              if (ws.indices) {
                for (let ss = 0; ss < ws.indices.length; ss++) Ps[cs + ss] = ws.indices[ss] + Es;
                us && us.determinant() < 0 && ss._FlipFaces(Ps, cs, ws.indices.length), Es += ws.positions.length / 3, cs += ws.indices.length, ns && (yield)
              }
          }
          return this.indices = Ps, this.positions = ss._MergeElement(cs.h.PositionKind, Zs.positions, ws, Gs.map((ss => [ss.vertexData.positions, ss.transform]))), ns && (yield), Zs.normals && (this.normals = ss._MergeElement(cs.h.NormalKind, Zs.normals, ws, Gs.map((ss => [ss.vertexData.normals, ss.transform]))), ns && (yield)), Zs.tangents && (this.tangents = ss._MergeElement(cs.h.TangentKind, Zs.tangents, ws, Gs.map((ss => [ss.vertexData.tangents, ss.transform]))), ns && (yield)), Zs.uvs && (this.uvs = ss._MergeElement(cs.h.UVKind, Zs.uvs, ws, Gs.map((ss => [ss.vertexData.uvs, ss.transform]))), ns && (yield)), Zs.uvs2 && (this.uvs2 = ss._MergeElement(cs.h.UV2Kind, Zs.uvs2, ws, Gs.map((ss => [ss.vertexData.uvs2, ss.transform]))), ns && (yield)), Zs.uvs3 && (this.uvs3 = ss._MergeElement(cs.h.UV3Kind, Zs.uvs3, ws, Gs.map((ss => [ss.vertexData.uvs3, ss.transform]))), ns && (yield)), Zs.uvs4 && (this.uvs4 = ss._MergeElement(cs.h.UV4Kind, Zs.uvs4, ws, Gs.map((ss => [ss.vertexData.uvs4, ss.transform]))), ns && (yield)), Zs.uvs5 && (this.uvs5 = ss._MergeElement(cs.h.UV5Kind, Zs.uvs5, ws, Gs.map((ss => [ss.vertexData.uvs5, ss.transform]))), ns && (yield)), Zs.uvs6 && (this.uvs6 = ss._MergeElement(cs.h.UV6Kind, Zs.uvs6, ws, Gs.map((ss => [ss.vertexData.uvs6, ss.transform]))), ns && (yield)), Zs.colors && (this.colors = ss._MergeElement(cs.h.ColorKind, Zs.colors, ws, Gs.map((ss => [ss.vertexData.colors, ss.transform]))), (void 0 !== Zs.hasVertexAlpha || Gs.some((ss => void 0 !== ss.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = Zs.hasVertexAlpha || Gs.some((ss => ss.vertexData.hasVertexAlpha))), ns && (yield)), Zs.matricesIndices && (this.matricesIndices = ss._MergeElement(cs.h.MatricesIndicesKind, Zs.matricesIndices, ws, Gs.map((ss => [ss.vertexData.matricesIndices, ss.transform]))), ns && (yield)), Zs.matricesWeights && (this.matricesWeights = ss._MergeElement(cs.h.MatricesWeightsKind, Zs.matricesWeights, ws, Gs.map((ss => [ss.vertexData.matricesWeights, ss.transform]))), ns && (yield)), Zs.matricesIndicesExtra && (this.matricesIndicesExtra = ss._MergeElement(cs.h.MatricesIndicesExtraKind, Zs.matricesIndicesExtra, ws, Gs.map((ss => [ss.vertexData.matricesIndicesExtra, ss.transform]))), ns && (yield)), Zs.matricesWeightsExtra && (this.matricesWeightsExtra = ss._MergeElement(cs.h.MatricesWeightsExtraKind, Zs.matricesWeightsExtra, ws, Gs.map((ss => [ss.vertexData.matricesWeightsExtra, ss.transform])))), this
        }
        static _MergeElement(ws, Gs, us, ns) {
          const Es = ns.filter((ss => null !== ss[0] && void 0 !== ss[0]));
          if (!Gs && 0 == Es.length) return Gs;
          if (!Gs) return this._MergeElement(ws, Es[0][0], Es[0][1], Es.slice(1));
          const Ks = Es.reduce(((ss, ws) => ss + ws[0].length), Gs.length),
            bs = ws === cs.h.PositionKind ? ss._TransformVector3Coordinates : ws === cs.h.NormalKind ? ss._TransformVector3Normals : ws === cs.h.TangentKind ? ss._TransformVector4Normals : () => {};
          if (Gs instanceof Float32Array) {
            const ss = new Float32Array(Ks);
            ss.set(Gs), us && bs(ss, us, 0, Gs.length);
            let ws = Gs.length;
            for (const [Gs, us] of Es) ss.set(Gs, ws), us && bs(ss, us, ws, Gs.length), ws += Gs.length;
            return ss
          } {
            const ss = new Array(Ks);
            for (let us = 0; us < Gs.length; us++) ss[us] = Gs[us];
            us && bs(ss, us, 0, Gs.length);
            let ws = Gs.length;
            for (const [Gs, us] of Es) {
              for (let us = 0; us < Gs.length; us++) ss[ws + us] = Gs[us];
              us && bs(ss, us, ws, Gs.length), ws += Gs.length
            }
            return ss
          }
        }
        _validate() {
          if (!this.positions) throw new Us.j("Positions are required", Us.f.MeshInvalidPositionsError);
          const ss = (ss, ws) => {
              const Gs = (0, cs.f)(ss);
              if (ws.length % Gs !== 0) throw new Error("The " + ss + "s array count must be a multiple of " + Gs);
              return ws.length / Gs
            },
            ws = ss(cs.h.PositionKind, this.positions),
            Gs = (Gs, us) => {
              const ns = ss(Gs, us);
              if (ns !== ws) throw new Error("The " + Gs + "s element count (" + ns + ") does not match the positions count (" + ws + ")")
            };
          this.normals && Gs(cs.h.NormalKind, this.normals), this.tangents && Gs(cs.h.TangentKind, this.tangents), this.uvs && Gs(cs.h.UVKind, this.uvs), this.uvs2 && Gs(cs.h.UV2Kind, this.uvs2), this.uvs3 && Gs(cs.h.UV3Kind, this.uvs3), this.uvs4 && Gs(cs.h.UV4Kind, this.uvs4), this.uvs5 && Gs(cs.h.UV5Kind, this.uvs5), this.uvs6 && Gs(cs.h.UV6Kind, this.uvs6), this.colors && Gs(cs.h.ColorKind, this.colors), this.matricesIndices && Gs(cs.h.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && Gs(cs.h.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && Gs(cs.h.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && Gs(cs.h.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const ws = this.serialize();
          return ss.Parse(ws)
        }
        serialize() {
          const ss = {};
          if (this.positions && (ss.positions = Array.from(this.positions)), this.normals && (ss.normals = Array.from(this.normals)), this.tangents && (ss.tangents = Array.from(this.tangents)), this.uvs && (ss.uvs = Array.from(this.uvs)), this.uvs2 && (ss.uvs2 = Array.from(this.uvs2)), this.uvs3 && (ss.uvs3 = Array.from(this.uvs3)), this.uvs4 && (ss.uvs4 = Array.from(this.uvs4)), this.uvs5 && (ss.uvs5 = Array.from(this.uvs5)), this.uvs6 && (ss.uvs6 = Array.from(this.uvs6)), this.colors && (ss.colors = Array.from(this.colors), ss.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (ss.matricesIndices = Array.from(this.matricesIndices), ss.matricesIndicesExpanded = !0), this.matricesWeights && (ss.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (ss.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), ss.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (ss.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), ss.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            ss.materialInfos = [];
            for (const ws of this.materialInfos) {
              const Gs = {
                indexStart: ws.indexStart,
                indexCount: ws.indexCount,
                materialIndex: ws.materialIndex,
                verticesStart: ws.verticesStart,
                verticesCount: ws.verticesCount
              };
              ss.materialInfos.push(Gs)
            }
          }
          return ss
        }
        static ExtractFromMesh(ws, Gs, us) {
          return ss._ExtractFrom(ws, Gs, us)
        }
        static ExtractFromGeometry(ws, Gs, us) {
          return ss._ExtractFrom(ws, Gs, us)
        }
        static _ExtractFrom(ws, Gs, us) {
          const ns = new ss;
          if (ws.isVerticesDataPresent(cs.h.PositionKind) && (ns.positions = ws.getVerticesData(cs.h.PositionKind, Gs, us)), ws.isVerticesDataPresent(cs.h.NormalKind) && (ns.normals = ws.getVerticesData(cs.h.NormalKind, Gs, us)), ws.isVerticesDataPresent(cs.h.TangentKind) && (ns.tangents = ws.getVerticesData(cs.h.TangentKind, Gs, us)), ws.isVerticesDataPresent(cs.h.UVKind) && (ns.uvs = ws.getVerticesData(cs.h.UVKind, Gs, us)), ws.isVerticesDataPresent(cs.h.UV2Kind) && (ns.uvs2 = ws.getVerticesData(cs.h.UV2Kind, Gs, us)), ws.isVerticesDataPresent(cs.h.UV3Kind) && (ns.uvs3 = ws.getVerticesData(cs.h.UV3Kind, Gs, us)), ws.isVerticesDataPresent(cs.h.UV4Kind) && (ns.uvs4 = ws.getVerticesData(cs.h.UV4Kind, Gs, us)), ws.isVerticesDataPresent(cs.h.UV5Kind) && (ns.uvs5 = ws.getVerticesData(cs.h.UV5Kind, Gs, us)), ws.isVerticesDataPresent(cs.h.UV6Kind) && (ns.uvs6 = ws.getVerticesData(cs.h.UV6Kind, Gs, us)), ws.isVerticesDataPresent(cs.h.ColorKind)) {
            const ss = ws.geometry || ws,
              Es = ss.getVertexBuffer(cs.h.ColorKind),
              Ks = ss.getVerticesData(cs.h.ColorKind, Gs, us);
            if (3 === Es.getSize()) {
              const ss = new Float32Array(4 * Ks.length / 3);
              for (let ws = 0, Gs = 0; ws < Ks.length; ws += 3, Gs += 4) ss[Gs] = Ks[ws], ss[Gs + 1] = Ks[ws + 1], ss[Gs + 2] = Ks[ws + 2], ss[Gs + 3] = 1;
              ns.colors = ss
            } else {
              if (4 !== Es.getSize()) throw new Error(`Unexpected number of color components: ${Es.getSize()}`);
              ns.colors = Ks
            }
          }
          return ws.isVerticesDataPresent(cs.h.MatricesIndicesKind) && (ns.matricesIndices = ws.getVerticesData(cs.h.MatricesIndicesKind, Gs, us)), ws.isVerticesDataPresent(cs.h.MatricesWeightsKind) && (ns.matricesWeights = ws.getVerticesData(cs.h.MatricesWeightsKind, Gs, us)), ws.isVerticesDataPresent(cs.h.MatricesIndicesExtraKind) && (ns.matricesIndicesExtra = ws.getVerticesData(cs.h.MatricesIndicesExtraKind, Gs, us)), ws.isVerticesDataPresent(cs.h.MatricesWeightsExtraKind) && (ns.matricesWeightsExtra = ws.getVerticesData(cs.h.MatricesWeightsExtraKind, Gs, us)), ns.indices = ws.lJs(Gs, us), ns
        }
        static CreateRibbon(ss) {
          throw (0, Es.n)("ribbonBuilder")
        }
        static CreateBox(ss) {
          throw (0, Es.n)("boxBuilder")
        }
        static CreateTiledBox(ss) {
          throw (0, Es.n)("tiledBoxBuilder")
        }
        static CreateTiledPlane(ss) {
          throw (0, Es.n)("tiledPlaneBuilder")
        }
        static CreateSphere(ss) {
          throw (0, Es.n)("sphereBuilder")
        }
        static CreateCylinder(ss) {
          throw (0, Es.n)("cylinderBuilder")
        }
        static CreateTorus(ss) {
          throw (0, Es.n)("torusBuilder")
        }
        static CreateLineSystem(ss) {
          throw (0, Es.n)("linesBuilder")
        }
        static CreateDashedLines(ss) {
          throw (0, Es.n)("linesBuilder")
        }
        static CreateGround(ss) {
          throw (0, Es.n)("groundBuilder")
        }
        static CreateTiledGround(ss) {
          throw (0, Es.n)("groundBuilder")
        }
        static CreateGroundFromHeightMap(ss) {
          throw (0, Es.n)("groundBuilder")
        }
        static CreatePlane(ss) {
          throw (0, Es.n)("planeBuilder")
        }
        static CreateDisc(ss) {
          throw (0, Es.n)("discBuilder")
        }
        static CreatePolygon(ss, ws, Gs, us, ns, cs, Ks) {
          throw (0, Es.n)("polygonBuilder")
        }
        static CreateIcoSphere(ss) {
          throw (0, Es.n)("icoSphereBuilder")
        }
        static CreatePolyhedron(ss) {
          throw (0, Es.n)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || ns.o.Up();
          throw (0, Es.n)("capsuleBuilder")
        }
        static CreateTorusKnot(ss) {
          throw (0, Es.n)("torusKnotBuilder")
        }
        static ComputeNormals(ss, ws, Gs, us) {
          let cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Fs = !1,
            zs = !1,
            Os = !1,
            Is = !1,
            es = 1,
            Bs = 0,
            Hs = null;
          us && (Fs = !!us.facetNormals, zs = !!us.facetPositions, Os = !!us.facetPartitioning, es = !0 === us.useRightHandedSystem ? -1 : 1, Bs = us.ratio || 0, Is = !!us.depthSort, Hs = us.distanceTo, Is && void 0 === Hs && (Hs = ns.o.Zero()));
          let Ts = 0,
            hs = 0,
            Ss = 0,
            ts = 0;
          for (Os && us && us.bbSize && (Ts = us.subDiv.X * Bs / us.bbSize.x, hs = us.subDiv.Y * Bs / us.bbSize.y, Ss = us.subDiv.Z * Bs / us.bbSize.z, ts = us.subDiv.max * us.subDiv.max, us.facetPartitioning.length = 0), cs = 0; cs < ss.length; cs++) Gs[cs] = 0;
          const Rs = ws.length / 3 | 0;
          for (cs = 0; cs < Rs; cs++) {
            if (Qs = 3 * ws[3 * cs], Ms = Qs + 1, ls = Qs + 2, Cs = 3 * ws[3 * cs + 1], ms = Cs + 1, gs = Cs + 2, rs = 3 * ws[3 * cs + 2], Ds = rs + 1, ys = rs + 2, Es = ss[Qs] - ss[Cs], Ks = ss[Ms] - ss[ms], bs = ss[ls] - ss[gs], os = ss[rs] - ss[Cs], Zs = ss[Ds] - ss[ms], Us = ss[ys] - ss[gs], Ps = es * (Ks * Us - bs * Zs), xs = es * (bs * os - Es * Us), qs = es * (Es * Zs - Ks * os), ks = Math.sqrt(Ps * Ps + xs * xs + qs * qs), ks = 0 === ks ? 1 : ks, Ps /= ks, xs /= ks, qs /= ks, Fs && us && (us.facetNormals[cs].x = Ps, us.facetNormals[cs].y = xs, us.facetNormals[cs].z = qs), zs && us && (us.facetPositions[cs].x = (ss[Qs] + ss[Cs] + ss[rs]) / 3, us.facetPositions[cs].y = (ss[Ms] + ss[ms] + ss[Ds]) / 3, us.facetPositions[cs].z = (ss[ls] + ss[gs] + ss[ys]) / 3), Os && us) {
              const ws = Math.floor((us.facetPositions[cs].x - us.bInfo.minimum.x * Bs) * Ts),
                Gs = Math.floor((us.facetPositions[cs].y - us.bInfo.minimum.y * Bs) * hs),
                ns = Math.floor((us.facetPositions[cs].z - us.bInfo.minimum.z * Bs) * Ss),
                Es = Math.floor((ss[Qs] - us.bInfo.minimum.x * Bs) * Ts),
                Ks = Math.floor((ss[Ms] - us.bInfo.minimum.y * Bs) * hs),
                bs = Math.floor((ss[ls] - us.bInfo.minimum.z * Bs) * Ss),
                os = Math.floor((ss[Cs] - us.bInfo.minimum.x * Bs) * Ts),
                Zs = Math.floor((ss[ms] - us.bInfo.minimum.y * Bs) * hs),
                Us = Math.floor((ss[gs] - us.bInfo.minimum.z * Bs) * Ss),
                Ps = Math.floor((ss[rs] - us.bInfo.minimum.x * Bs) * Ts),
                xs = Math.floor((ss[Ds] - us.bInfo.minimum.y * Bs) * hs),
                qs = Math.floor((ss[ys] - us.bInfo.minimum.z * Bs) * Ss),
                ks = Es + us.subDiv.max * Ks + ts * bs,
                Fs = os + us.subDiv.max * Zs + ts * Us,
                zs = Ps + us.subDiv.max * xs + ts * qs,
                Os = ws + us.subDiv.max * Gs + ts * ns;
              us.facetPartitioning[Os] = us.facetPartitioning[Os] ? us.facetPartitioning[Os] : [], us.facetPartitioning[ks] = us.facetPartitioning[ks] ? us.facetPartitioning[ks] : [], us.facetPartitioning[Fs] = us.facetPartitioning[Fs] ? us.facetPartitioning[Fs] : [], us.facetPartitioning[zs] = us.facetPartitioning[zs] ? us.facetPartitioning[zs] : [], us.facetPartitioning[ks].push(cs), Fs != ks && us.facetPartitioning[Fs].push(cs), zs != Fs && zs != ks && us.facetPartitioning[zs].push(cs), Os != ks && Os != Fs && Os != zs && us.facetPartitioning[Os].push(cs)
            }
            if (Is && us && us.facetPositions) {
              const ss = us.depthSortedFacets[cs];
              ss.ind = 3 * cs, ss.sqDistance = ns.o.DistanceSquared(us.facetPositions[cs], Hs)
            }
            Gs[Qs] += Ps, Gs[Ms] += xs, Gs[ls] += qs, Gs[Cs] += Ps, Gs[ms] += xs, Gs[gs] += qs, Gs[rs] += Ps, Gs[Ds] += xs, Gs[ys] += qs
          }
          for (cs = 0; cs < Gs.length / 3; cs++) Ps = Gs[3 * cs], xs = Gs[3 * cs + 1], qs = Gs[3 * cs + 2], ks = Math.sqrt(Ps * Ps + xs * xs + qs * qs), ks = 0 === ks ? 1 : ks, Ps /= ks, xs /= ks, qs /= ks, Gs[3 * cs] = Ps, Gs[3 * cs + 1] = xs, Gs[3 * cs + 2] = qs
        }
        static _ComputeSides(ws, Gs, us, cs, Es, Ks, bs) {
          const os = us.length,
            Zs = cs.length;
          let Us, Ps;
          switch (ws = ws || ss.DEFAULTSIDE) {
            case ss.FRONTSIDE:
              break;
            case ss.BACKSIDE:
              for (Us = 0; Us < os; Us += 3) {
                const ss = us[Us];
                us[Us] = us[Us + 2], us[Us + 2] = ss
              }
              for (Ps = 0; Ps < Zs; Ps++) cs[Ps] = -cs[Ps];
              break;
            case ss.DOUBLESIDE: {
              const ss = Gs.length,
                ws = ss / 3;
              for (let us = 0; us < ss; us++) Gs[ss + us] = Gs[us];
              for (Us = 0; Us < os; Us += 3) us[Us + os] = us[Us + 2] + ws, us[Us + 1 + os] = us[Us + 1] + ws, us[Us + 2 + os] = us[Us] + ws;
              for (Ps = 0; Ps < Zs; Ps++) cs[Zs + Ps] = -cs[Ps];
              const xs = Es.length;
              let qs;
              for (qs = 0; qs < xs; qs++) Es[qs + xs] = Es[qs];
              for (Ks = Ks || new ns.s(0, 0, 1, 1), bs = bs || new ns.s(0, 0, 1, 1), qs = 0, Us = 0; Us < xs / 2; Us++) Es[qs] = Ks.x + (Ks.z - Ks.x) * Es[qs], Es[qs + 1] = Ks.y + (Ks.w - Ks.y) * Es[qs + 1], Es[qs + xs] = bs.x + (bs.z - bs.x) * Es[qs + xs], Es[qs + xs + 1] = bs.y + (bs.w - bs.y) * Es[qs + xs + 1], qs += 2;
              break
            }
          }
        }
        static Parse(ws) {
          const Gs = new ss,
            us = ws.positions;
          us && Gs.set(us, cs.h.PositionKind);
          const ns = ws.normals;
          ns && Gs.set(ns, cs.h.NormalKind);
          const Es = ws.tangents;
          Es && Gs.set(Es, cs.h.TangentKind);
          const bs = ws.uvs;
          bs && Gs.set(bs, cs.h.UVKind);
          const os = ws.uvs2;
          os && Gs.set(os, cs.h.UV2Kind);
          const Zs = ws.uvs3;
          Zs && Gs.set(Zs, cs.h.UV3Kind);
          const Us = ws.uvs4;
          Us && Gs.set(Us, cs.h.UV4Kind);
          const Ps = ws.uvs5;
          Ps && Gs.set(Ps, cs.h.UV5Kind);
          const qs = ws.uvs6;
          qs && Gs.set(qs, cs.h.UV6Kind);
          const ks = ws.colors;
          ks && (Gs.set(Ks.e.CheckColors4(ks, us.length / 3), cs.h.ColorKind), void 0 !== ws.hasVertexAlpha && (Gs.hasVertexAlpha = ws.hasVertexAlpha));
          const Qs = ws.matricesIndices;
          Qs && Gs.set(Qs, cs.h.MatricesIndicesKind);
          const Ms = ws.matricesWeights;
          Ms && Gs.set(Ms, cs.h.MatricesWeightsKind);
          const ls = ws.indices;
          ls && (Gs.indices = ls);
          const Cs = ws.materialInfos;
          if (Cs) {
            Gs.materialInfos = [];
            for (const ss of Cs) {
              const ws = new xs;
              ws.indexCount = ss.indexCount, ws.indexStart = ss.indexStart, ws.verticesCount = ss.verticesCount, ws.verticesStart = ss.verticesStart, ws.materialIndex = ss.materialIndex, Gs.materialInfos.push(ws)
            }
          }
          return Gs
        }
        static ImportVertexData(ws, Gs) {
          const us = ss.Parse(ws);
          Gs.setAllVerticesData(us, ws.updatable)
        }
      }, (() => {
        const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ws = [os.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Gs = [os.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], qs = [os.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], ks = [os.k.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, us.f)(ss, null, ws, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector3Coordinates" in ss,
            get: ss => ss._TransformVector3Coordinates
          },
          metadata: ns
        }, null, Qs), (0, us.f)(ss, null, Gs, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector3Normals" in ss,
            get: ss => ss._TransformVector3Normals
          },
          metadata: ns
        }, null, Qs), (0, us.f)(ss, null, qs, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector4Normals" in ss,
            get: ss => ss._TransformVector4Normals
          },
          metadata: ns
        }, null, Qs), (0, us.f)(ss, null, ks, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: ss => "_FlipFaces" in ss,
            get: ss => ss._FlipFaces
          },
          metadata: ns
        }, null, Qs), ns && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ns
        })
      })(), ss.FRONTSIDE = ((0, us.g)(ss, Qs), 0), ss.BACKSIDE = 1, ss.DOUBLESIDE = 2, ss.DEFAULTSIDE = 0, ss._UniqueIdGenerator = 0, ss
    })()
  },
  44991: (ss, ws, Gs) => {
    var us = Gs(41092),
      ns = Gs(42727),
      cs = Gs(44813),
      Es = Gs(44907),
      Ks = Gs(44657);
    const bs = "bakedVertexAnimationSettingsInstanced";

    function os(ss) {
      const ws = ss.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return ws instanceof Float32Array || ws instanceof Uint16Array
    }

    function Zs(ss, ws, Gs, us) {
      Gs.wus(Number.POSITIVE_INFINITY), us.wus(Number.NEGATIVE_INFINITY);
      for (let ns = 0; ns < 3 * ws; ns += 3) {
        const ws = ss[ns],
          cs = ss[ns + 1],
          Es = ss[ns + 2];
        ws < Gs.x && (Gs.x = ws), cs < Gs.y && (Gs.y = cs), Es < Gs.z && (Gs.z = Es), ws > us.x && (us.x = ws), cs > us.y && (us.y = cs), Es > us.z && (us.z = Es)
      }
    }

    function Us(ss, ws, Gs) {
      Gs && (ss.x -= ss.x * Gs.x + Gs.y, ss.y -= ss.y * Gs.x + Gs.y, ss.z -= ss.z * Gs.x + Gs.y, ws.x += ws.x * Gs.x + Gs.y, ws.y += ws.y * Gs.x + Gs.y, ws.z += ws.z * Gs.x + Gs.y)
    }

    function Ps(ss, ws, Gs, ns, cs) {
      const Es = us.l.AP[7],
        Ks = us.l.AP[8];
      for (let bs = 0; bs < 2; ++bs)
        for (let os = 0; os < 2; ++os)
          for (let Zs = 0; Zs < 2; ++Zs) Es.set(bs ? ws.x : ss.x, os ? ws.y : ss.y, Zs ? ws.z : ss.z), us.o.TransformCoordinatesToRef(Es, Gs, Ks), ns.minimizeInPlace(Ks), cs.maximizeInPlace(Ks)
    }

    function xs(ss, ws, Gs, ns, cs) {
      const Es = us.l.AP[7];
      for (let Ks = 0; Ks < 3 * ws; Ks += 3) us.o.TransformCoordinatesFromFloatsToRef(ss[Ks], ss[Ks + 1], ss[Ks + 2], Gs, Es), ns.minimizeInPlace(Es), cs.maximizeInPlace(Es)
    }
    let qs = !1;
    qs || (qs = !0, Es.d.prototype.thinInstanceAdd = function(ss) {
      let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.RY().NP().getCaps().instancedArrays) return ns.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(ss) ? ss.length : 1);
      const Gs = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(ss))
        for (let us = 0; us < ss.length; ++us) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss[us], us === ss.length - 1 && ws);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss, ws);
      return Gs
    }, Es.d.prototype.thinInstanceAddSelf = function() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(us.d.IdentityReadOnly, ss)
    }, Es.d.prototype.thinInstanceRegisterAttribute = function(ss, ws) {
      ss === Ks.h.ColorKind && (ss = Ks.h.ColorInstanceKind), this.removeVerticesData(ss), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ss] = ws, this._userThinInstanceBuffersStorage.sizes[ss] = ws * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[ss] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[ss]), this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Ks.h(this.NP(), this._userThinInstanceBuffersStorage.data[ss], ss, !0, !1, ws, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss])
    }, Es.d.prototype.thinInstanceSetMatrixAt = function(ss, ws) {
      let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || ss >= this._thinInstanceDataStorage.instancesCount) return !1;
      const us = this._thinInstanceDataStorage.matrixData;
      return ws.copyToArray(us, 16 * ss), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[ss] = ws), Gs && (this.lus("matrix"), this.iP || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, Es.d.prototype.thinInstanceSetAttributeAt = function(ss, ws, Gs) {
      let us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return ss === Ks.h.ColorKind && (ss = Ks.h.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[ss] || ws >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(ss, 0), this._userThinInstanceBuffersStorage.data[ss].set(Gs, ws * this._userThinInstanceBuffersStorage.strides[ss]), us && this.lus(ss), !0)
    }, Object.defineProperty(Es.d.prototype, "Kus", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(ss) {
        const ws = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        ss <= (ws ? ws.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = ss)
      },
      enumerable: !0,
      configurable: !0
    }), Es.d.prototype._thinInstanceCreateMatrixBuffer = function(ss, ws) {
      let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const us = new Ks.c(this.NP(), ws, !Gs, 16, !1, !0);
      for (let ns = 0; ns < 4; ns++) this.setVerticesBuffer(us.createVertexBuffer(ss + ns, 4 * ns, 4));
      return us
    }, Es.d.prototype.Fus = function(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (Gs = Gs || 16, "matrix" === ss) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = ws ? ws.length : 32 * Gs, this._thinInstanceDataStorage.matrixData = ws, this._thinInstanceDataStorage.worldMatrices = null, null !== ws ? (this._thinInstanceDataStorage.instancesCount = ws.length / Gs, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", ws, us), this.iP || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.iP || this.refreshBoundingInfo());
      else if ("previousMatrix" === ss) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = ws, null !== ws && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", ws, us));
      else if ("splatIndex" === ss && ws) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = ws.length / Gs, this._userThinInstanceBuffersStorage.data[ss] = ws, this._userThinInstanceBuffersStorage.strides[ss] = Gs, this._userThinInstanceBuffersStorage.sizes[ss] = ws.length;
        const us = new Ks.c(this.NP(), ws, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = us;
        for (let ws = 0; ws < 4; ws++) this.setVerticesBuffer(us.createVertexBuffer(ss + ws, 4 * ws, 4))
      } else ss === Ks.h.ColorKind && (ss = Ks.h.ColorInstanceKind), null === ws ? this._userThinInstanceBuffersStorage?.data[ss] && (this.removeVerticesData(ss), delete this._userThinInstanceBuffersStorage.data[ss], delete this._userThinInstanceBuffersStorage.strides[ss], delete this._userThinInstanceBuffersStorage.sizes[ss], delete this._userThinInstanceBuffersStorage.vertexBuffers[ss]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[ss] = ws, this._userThinInstanceBuffersStorage.strides[ss] = Gs, this._userThinInstanceBuffersStorage.sizes[ss] = ws.length, this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Ks.h(this.NP(), ws, ss, !us, !1, Gs, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
    }, Es.d.prototype.lus = function(ss) {
      "matrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === ss ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[ss], 0, this._thinInstanceDataStorage.instancesCount) : (ss === Ks.h.ColorKind && (ss = Ks.h.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[ss].isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._userThinInstanceBuffersStorage.vertexBuffers[ss].updateDirectly(this._userThinInstanceBuffersStorage.data[ss], 0)))
    }, Es.d.prototype.thinInstancePartialBufferUpdate = function(ss, ws, Gs) {
      if ("matrix" === ss) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof ws ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * Gs * Float32Array.BYTES_PER_ELEMENT, 16 * ws), 16 * Gs) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(ws, Gs));
      else if (ss === Ks.h.ColorKind && (ss = Ks.h.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss]) {
        const us = this._userThinInstanceBuffersStorage.vertexBuffers[ss];
        if ("number" === typeof ws) {
          const us = new Float32Array(this._userThinInstanceBuffersStorage.data[ss].buffer, this._userThinInstanceBuffersStorage.data[ss].byteOffset + Gs * this._userThinInstanceBuffersStorage.strides[ss] * Float32Array.BYTES_PER_ELEMENT, ws * this._userThinInstanceBuffersStorage.strides[ss]);
          this._userThinInstanceBuffersStorage.vertexBuffers[ss].updateDirectly(us, Gs * this._userThinInstanceBuffersStorage.strides[ss])
        } else us.updateDirectly(ws, Gs)
      }
    }, Es.d.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const ss = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let ws = 0; ws < this._thinInstanceDataStorage.instancesCount; ++ws) this._thinInstanceDataStorage.worldMatrices[ws] = us.d.FromArray(ss, 16 * ws)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, Es.d.prototype.thinInstanceRefreshBoundingInfo = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const Es = this._thinInstanceDataStorage.boundingVectors;
      if (ss || !this.rawBoundingInfo) {
        if (Es.length = 0, ns && function(ss, ws, Gs) {
            const ns = ss._userThinInstanceBuffersStorage,
              Es = ns?.data[bs],
              qs = ns?.strides[bs];
            if (!Es || !qs || qs < 4 || !os(ss)) return !1;
            const ks = ss._thinInstanceDataStorage.matrixData;
            if (!ks) return !1;
            const Qs = {},
              Ms = us.l.Vector4[0],
              ls = us.l.AP[1],
              Cs = us.l.AP[2],
              ms = us.l.AP[3],
              gs = us.l.AP[4],
              rs = us.l.AP[5],
              Ds = us.l.AP[6],
              ys = us.l.Matrix[2],
              Fs = ss.geometry ? ss.geometry.boundingBias : null,
              zs = ss.getTotalVertices();
            ls.wus(Number.POSITIVE_INFINITY), Cs.wus(Number.NEGATIVE_INFINITY), ms.wus(Number.POSITIVE_INFINITY), gs.wus(Number.NEGATIVE_INFINITY);
            for (let cs = 0; cs < ss._thinInstanceDataStorage.instancesCount; ++cs) {
              const ws = cs * qs;
              Ms.set(Es[ws], Es[ws + 1], Es[ws + 2], Es[ws + 3]);
              const ns = ss._getData({
                applyMorph: Gs,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: Ms,
                updatePositionsArray: !1,
                cache: Qs
              }, null, Ks.h.PositionKind);
              if (!ns) return !1;
              Zs(ns, zs, rs, Ds), Us(rs, Ds, Fs), ls.minimizeInPlace(rs), Cs.maximizeInPlace(Ds), us.d.FromArrayToRef(ks, 16 * cs, ys), Fs ? Ps(rs, Ds, ys, ms, gs) : xs(ns, zs, ys, ms, gs)
            }
            return !(!isFinite(ls.x) || !isFinite(ms.x)) && (ss.P_().reConstruct(ms, gs), ss.rawBoundingInfo = new cs.c(ls, Cs), function(ss, ws) {
              ss.length = 0;
              for (let Gs = 0; Gs < ws.boundingBox.vectors.length; ++Gs) ss.push(ws.boundingBox.vectors[Gs].clone())
            }(ws, ss.rawBoundingInfo), ss._updateBoundingInfo(), !0)
          }(this, Es, Gs)) return;
        ns && this.bakedVertexAnimationManager?.isEnabled && os(this) ? this.refreshBoundingInfo({
          applySkeleton: ws,
          applyMorph: Gs,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(ws, Gs);
        const ss = this.P_();
        this.rawBoundingInfo = new cs.c(ss.minimum, ss.maximum)
      }
      const qs = this.P_(),
        ks = this._thinInstanceDataStorage.matrixData;
      if (0 === Es.length)
        for (let us = 0; us < qs.boundingBox.vectors.length; ++us) Es.push(qs.boundingBox.vectors[us].clone());
      us.l.AP[0].wus(Number.POSITIVE_INFINITY), us.l.AP[1].wus(Number.NEGATIVE_INFINITY);
      for (let cs = 0; cs < this._thinInstanceDataStorage.instancesCount; ++cs) {
        us.d.FromArrayToRef(ks, 16 * cs, us.l.Matrix[0]);
        for (let ss = 0; ss < Es.length; ++ss) us.o.TransformCoordinatesToRef(Es[ss], us.l.Matrix[0], us.l.AP[2]), us.l.AP[0].minimizeInPlace(us.l.AP[2]), us.l.AP[1].maximizeInPlace(us.l.AP[2])
      }
      qs.reConstruct(us.l.AP[0], us.l.AP[1]), this._updateBoundingInfo()
    }, Es.d.prototype._thinInstanceRecreateBuffer = function(ss) {
      let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === ss ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, ws)) : "previousMatrix" === ss ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, ws)) : (ss === Ks.h.ColorKind && (ss = Ks.h.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[ss]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Ks.h(this.NP(), this._userThinInstanceBuffersStorage.data[ss], ss, !ws, !1, this._userThinInstanceBuffersStorage.strides[ss], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
    }, Es.d.prototype._thinInstanceUpdateBufferSize = function(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      ss === Ks.h.ColorKind && (ss = Ks.h.ColorInstanceKind);
      const Gs = "matrix" === ss;
      if (!Gs && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[ss])) return;
      const us = Gs ? 16 : this._userThinInstanceBuffersStorage.strides[ss],
        ns = Gs ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[ss];
      let cs = Gs ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[ss];
      const Es = (this._thinInstanceDataStorage.instancesCount + ws) * us;
      let bs = ns;
      for (; bs < Es;) bs *= 2;
      if (!cs || ns != bs) {
        if (cs) {
          const ss = new Float32Array(bs);
          ss.set(cs, 0), cs = ss
        } else cs = new Float32Array(bs);
        Gs ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", cs, !1), this._thinInstanceDataStorage.matrixData = cs, this._thinInstanceDataStorage.matrixBufferSize = bs, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", cs, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[ss]?.dispose(), this._userThinInstanceBuffersStorage.data[ss] = cs, this._userThinInstanceBuffersStorage.sizes[ss] = bs, this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new Ks.h(this.NP(), cs, ss, !0, !1, us, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
      }
    }, Es.d.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, Es.d.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  44945: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ls,
      h: () => ks
    });
    var us, ns, cs, Es, Ks = Gs(44511),
      bs = Gs(44513),
      os = Gs(44535),
      Zs = Gs(41119),
      Us = Gs(41092),
      Ps = Gs(44736),
      xs = Gs(41135),
      qs = Gs(44391);
    let ks = (() => {
      var ss;
      let ws, Gs, us, ns, cs, Es, xs, qs, ks, Qs = Ps.b,
        Ms = [],
        ls = [],
        Cs = [],
        ms = [],
        gs = [],
        rs = [],
        Ds = [],
        ys = [],
        Fs = [],
        zs = [],
        Os = [],
        Is = [],
        es = [],
        Bs = [],
        Hs = [],
        Ts = [],
        hs = [],
        Ss = [];
      return ss = class extends Qs {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(ws) {
          this._billboardMode !== ws && (this._billboardMode = ws, this._cache.useBillboardPosition = 0 !== (this._billboardMode & ss.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(ss) {
          this._infiniteDistance !== ss && (this._infiniteDistance = ss)
        }
        constructor(ws) {
          let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(ws, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Us.o(0, 0, 1), this._up = new Us.o(0, 1, 0), this._right = new Us.o(1, 0, 0), this._position = (0, Ks.g)(this, Ms, Us.o.Zero()), this._rotation = ((0, Ks.g)(this, ls), (0, Ks.g)(this, Cs, Us.o.Zero())), this._rotationQuaternion = ((0, Ks.g)(this, ms), (0, Ks.g)(this, gs, null)), this._scaling = ((0, Ks.g)(this, rs), (0, Ks.g)(this, Ds, Us.o.One())), this._transformToBoneReferal = ((0, Ks.g)(this, ys), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, Ks.g)(this, Fs, ss.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, Ks.g)(this, zs), (0, Ks.g)(this, Os, 1)), this._infiniteDistance = ((0, Ks.g)(this, Is), (0, Ks.g)(this, es, !1)), this.ignoreNonUniformScaling = ((0, Ks.g)(this, Bs), (0, Ks.g)(this, Hs, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, Ks.g)(this, Ts), (0, Ks.g)(this, hs, !1)), this._poseMatrix = ((0, Ks.g)(this, Ss), null), this._localMatrix = Us.d.Zero(), this._usePivotMatrix = !1, this._absolutePosition = Us.o.Zero(), this._absoluteScaling = Us.o.Zero(), this._absoluteRotationQuaternion = Us.g.Identity(), this._pivotMatrix = Us.d.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new Zs.b, this._nonUniformScaling = !1, Gs && this.RY().addTransformNode(this)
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
        get Ro() {
          return this._scaling
        }
        set Ro(ss) {
          this._scaling = ss, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(ss) {
          this._rotationQuaternion = ss, ss && this._rotation.wus(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return Us.o.TransformNormalFromFloatsToRef(0, 0, this.RY().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return Us.o.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return Us.o.TransformNormalFromFloatsToRef(this.RY().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(ss) {
          return this._poseMatrix ? (this._poseMatrix.iW(ss), this) : (this._poseMatrix = ss.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = Us.d.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const ws = this._cache;
          return this._billboardMode === ws.billboardMode && this._billboardMode === ss.BILLBOARDMODE_NONE && (!ws.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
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
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.iW(ss), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = ws, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = Us.d.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            ws = arguments.length > 1 ? arguments[1] : void 0,
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          const us = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0);
          us && Gs && Gs(this, us);
          for (const ns of this.getChildTransformNodes(!0)) ns.instantiateHierarchy(us, ws, Gs);
          return us
        }
        hN() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.wus(0), this._rotationQuaternion = this._rotationQuaternion || Us.g.Identity(), ss.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = ss, this._absolutePosition.Hus(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get bos() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(ss) {
          if (!ss) return this;
          let ws, Gs, us;
          if (void 0 === ss.x) {
            if (arguments.length < 3) return this;
            ws = arguments[0], Gs = arguments[1], us = arguments[2]
          } else ws = ss.x, Gs = ss.y, us = ss.z;
          if (this.parent) {
            const ss = Us.l.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(ss), Us.o.TransformCoordinatesFromFloatsToRef(ws, Gs, us, ss, this.position)
          } else this.position.x = ws, this.position.y = Gs, this.position.z = us;
          return this._absolutePosition.iW(ss), this
        }
        setPositionWithLocalVector(ss) {
          return this.computeWorldMatrix(), this.position = Us.o.TransformNormal(ss, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const ss = Us.l.Matrix[0];
          return this._localMatrix.invertToRef(ss), Us.o.TransformNormal(this.position, ss)
        }
        locallyTranslate(ss) {
          return this.computeWorldMatrix(!0), this.position = Us.o.TransformCoordinates(ss, this._localMatrix), this
        }
        lookAt(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const Es = ss._LookAtVectorCache,
            Ks = 0 === cs ? this.position : this.getAbsolutePosition();
          if (ws.subtractToRef(Ks, Es), this.setDirection(Es, Gs, us, ns), 1 === cs && this.parent)
            if (this.rotationQuaternion) {
              const ss = Us.l.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(ss);
              const ws = Us.l.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(ws), ws.invert(), ss.multiplyToRef(ws, ss), this.rotationQuaternion.fromRotationMatrix(ss)
            } else {
              const ss = Us.l.Quaternion[0];
              Us.g.FromEulerVectorToRef(this.rotation, ss);
              const ws = Us.l.Matrix[0];
              ss.toRotationMatrix(ws);
              const Gs = Us.l.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Gs), Gs.invert(), ws.multiplyToRef(Gs, ws), ss.fromRotationMatrix(ws), ss.toEulerAnglesToRef(this.rotation)
            } return this
        }
        Iws(ss) {
          const ws = Us.o.Zero();
          return this.getDirectionToRef(ss, ws), ws
        }
        getDirectionToRef(ss, ws) {
          return Us.o.TransformNormalToRef(ss, this.getWorldMatrix(), ws), this
        }
        setDirection(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const ns = -Math.atan2(ss.z, ss.x) + Math.PI / 2,
            cs = Math.sqrt(ss.x * ss.x + ss.z * ss.z),
            Es = -Math.atan2(ss.y, cs);
          return this.rotationQuaternion ? Us.g.RotationYawPitchRollToRef(ns + ws, Es + Gs, us, this.rotationQuaternion) : (this.rotation.x = Es + Gs, this.rotation.y = ns + ws, this.rotation.z = us), this
        }
        setPivotPoint(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.RY().getRenderId() && this.computeWorldMatrix(!0);
          const Gs = this.getWorldMatrix();
          if (1 == ws) {
            const ws = Us.l.Matrix[0];
            Gs.invertToRef(ws), ss = Us.o.TransformCoordinates(ss, ws)
          }
          return this.setPivotMatrix(Us.d.Translation(-ss.x, -ss.y, -ss.z), !0)
        }
        getPivotPoint() {
          const ss = Us.o.Zero();
          return this.getPivotPointToRef(ss), ss
        }
        getPivotPointToRef(ss) {
          return ss.x = -this._pivotMatrix.m[12], ss.y = -this._pivotMatrix.m[13], ss.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const ss = Us.o.Zero();
          return this.getAbsolutePivotPointToRef(ss), ss
        }
        getAbsolutePivotPointToRef(ss) {
          return this.getPivotPointToRef(ss), Us.o.TransformCoordinatesToRef(ss, this.getWorldMatrix(), ss), this
        }
        hcs(ss) {
          if (this._isDirty) return this;
          if (this._children)
            for (const ws of this._children) ws.hcs(ss);
          return super.hcs(ss)
        }
        setParent(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            us = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!ws && !this.parent) return this;
          const ns = Us.l.Quaternion[0],
            cs = Us.l.AP[0],
            Es = Us.l.AP[1],
            Ks = Us.l.Matrix[1];
          Us.d.IdentityToRef(Ks);
          const bs = Us.l.Matrix[0];
          this.computeWorldMatrix(!0);
          let os = this.rotationQuaternion;
          return os || (os = ss._TmpRotation, Us.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, os)), Us.d.ComposeToRef(this.Ro, os, this.position, bs), this.parent && bs.multiplyToRef(this.parent.computeWorldMatrix(!0), bs), ws && (ws.computeWorldMatrix(!0).invertToRef(Ks), bs.multiplyToRef(Ks, bs)), bs.decompose(Es, ns, cs, Gs ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.iW(ns) : ns.toEulerAnglesToRef(this.rotation), this.Ro.iW(Es), this.position.iW(cs), this.parent = ws, us && this.setPivotMatrix(Us.d.Identity()), this
        }
        addChild(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ss.setParent(this, ws), this
        }
        removeChild(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ss.parent !== this || ss.setParent(null, ws), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(ss) {
          return this._nonUniformScaling !== ss && (this._nonUniformScaling = ss, !0)
        }
        attachToBone(ss, ws) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = ws, this.parent = ss, ss.getSkeleton().prepare(!0), ss.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = ss ? this._currentParentWhenAttachingToBone : null, this) : (ss && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(ws, Gs, us) {
          let ns;
          if (ws.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.wus(0)), us && 0 !== us) {
            if (this.parent) {
              const ss = this.parent.getWorldMatrix(),
                us = Us.l.Matrix[0];
              ss.invertToRef(us), ws = Us.o.TransformNormal(ws, us), ss.determinant() < 0 && (Gs *= -1)
            }
            ns = Us.g.RotationAxisToRef(ws, Gs, ss._RotationAxisCache), ns.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else ns = Us.g.RotationAxisToRef(ws, Gs, ss._RotationAxisCache), this.rotationQuaternion.multiplyToRef(ns, this.rotationQuaternion);
          return this
        }
        rotateAround(ss, ws, Gs) {
          ws.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Us.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.wus(0));
          const us = Us.l.AP[0],
            ns = Us.l.AP[1],
            cs = Us.l.AP[2],
            Es = Us.l.Quaternion[0],
            Ks = Us.l.Matrix[0],
            bs = Us.l.Matrix[1],
            os = Us.l.Matrix[2],
            Zs = Us.l.Matrix[3];
          return ss.subtractToRef(this.position, us), Us.d.TranslationToRef(us.x, us.y, us.z, Ks), Us.d.TranslationToRef(-us.x, -us.y, -us.z, bs), Us.d.RotationAxisToRef(ws, Gs, os), bs.multiplyToRef(os, Zs), Zs.multiplyToRef(Ks, Zs), Zs.decompose(ns, Es, cs), this.position.addInPlace(cs), Es.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(ss, ws, Gs) {
          const us = ss.scale(ws);
          if (Gs && 0 !== Gs) this.setAbsolutePosition(this.getAbsolutePosition().add(us));
          else {
            const ss = this.getPositionExpressedInLocalSpace().add(us);
            this.setPositionWithLocalVector(ss)
          }
          return this
        }
        addRotation(ss, ws, Gs) {
          let us;
          this.rotationQuaternion ? us = this.rotationQuaternion : (us = Us.l.Quaternion[1], Us.g.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, us));
          const ns = Us.l.Quaternion[0];
          return Us.g.RotationYawPitchRollToRef(ws, ss, Gs, ns), us.multiplyInPlace(ns), this.rotationQuaternion || us.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== ss.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let ws = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const us = this.RY().getRenderId();
          if (!this._isDirty && !ws && (this._currentRenderId === us || this.isSynchronized())) return this._currentRenderId = us, this._worldMatrix;
          Gs = Gs || this.RY().activeCamera, this._updateCache();
          const ns = this._cache;
          ns.pivotMatrixUpdated = !1, ns.billboardMode = this.billboardMode, ns.infiniteDistance = this.infiniteDistance, ns.parent = this._parentNode, this._currentRenderId = us, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const cs = this._getEffectiveParent(),
            Es = ss._TmpScaling;
          let Ks, bs = this._position;
          if (this._infiniteDistance && !this.parent && Gs) {
            const ws = Gs.getWorldMatrix().m;
            bs = ss._TmpTranslation, bs.Hus(this._position.x + ws[12], this._position.y + ws[13], this._position.z + ws[14])
          }
          if (Es.Hus(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, Ks = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Us.g.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.Hus(0, 0, 0))
            }
          } else Ks = ss._TmpRotation, Us.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Ks);
          if (this._usePivotMatrix) {
            const ss = Us.l.Matrix[1];
            Us.d.ScalingToRef(Es.x, Es.y, Es.z, ss);
            const ws = Us.l.Matrix[0];
            Ks.toRotationMatrix(ws), this._pivotMatrix.multiplyToRef(ss, Us.l.Matrix[4]), Us.l.Matrix[4].multiplyToRef(ws, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(bs.x, bs.y, bs.z)
          } else Us.d.ComposeToRef(Es, Ks, bs, this._localMatrix);
          if (cs && cs.getWorldMatrix) {
            if (ws && cs.computeWorldMatrix(ws), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const ss = this.parent;
                ss.getSkeleton().prepare(), ss.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Us.l.Matrix[7])
              } else Us.l.Matrix[7].iW(cs.getWorldMatrix());
              const ws = Us.l.AP[5],
                Gs = Us.l.AP[6],
                us = Us.l.Quaternion[0];
              Us.l.Matrix[7].decompose(Gs, us, ws), Us.d.ScalingToRef(Gs.x, Gs.y, Gs.z, Us.l.Matrix[7]), Us.l.Matrix[7].setTranslation(ws), ss.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(us, ws), this._localMatrix.setTranslation(ws)), this._localMatrix.multiplyToRef(Us.l.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const ss = this.parent;
              ss.getSkeleton().prepare(), this._localMatrix.multiplyToRef(ss.getFinalMatrix(), Us.l.Matrix[6]), Us.l.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(cs.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.iW(this._localMatrix);
          if (Gs && this.billboardMode)
            if (ns.useBillboardPosition) {
              const ws = Us.l.AP[0];
              this._worldMatrix.getTranslationToRef(ws);
              const us = Gs.globalPosition;
              this._worldMatrix.invertToRef(Us.l.Matrix[1]);
              const ns = Us.l.AP[1];
              Us.o.TransformCoordinatesToRef(us, Us.l.Matrix[1], ns), ns.normalize();
              const cs = -Math.atan2(ns.z, ns.x) + Math.PI / 2,
                Es = Math.sqrt(ns.x * ns.x + ns.z * ns.z),
                Ks = -Math.atan2(ns.y, Es);
              if (Us.g.RotationYawPitchRollToRef(cs, Ks, 0, Us.l.Quaternion[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
                const ws = Us.l.AP[1];
                Us.l.Quaternion[0].toEulerAnglesToRef(ws), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (ws.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (ws.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMODE_Z && (ws.z = 0), Us.d.RotationYawPitchRollToRef(ws.y, ws.x, ws.z, Us.l.Matrix[0])
              } else Us.d.FromQuaternionToRef(Us.l.Quaternion[0], Us.l.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Us.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Us.l.AP[0])
            } else {
              const ws = Us.l.AP[0];
              this._worldMatrix.getTranslationToRef(ws), Us.l.Matrix[1].iW(Gs.getViewMatrix());
              const us = this.RY().useRightHandedSystem;
              if (us && Us.l.Matrix[1].multiplyToRef(ss._TmpRHRestore, Us.l.Matrix[1]), Us.l.Matrix[1].setTranslationFromFloats(0, 0, 0), Us.l.Matrix[1].invertToRef(Us.l.Matrix[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
                Us.l.Matrix[0].decompose(void 0, Us.l.Quaternion[0], void 0);
                const ws = Us.l.AP[1];
                Us.l.Quaternion[0].toEulerAnglesToRef(ws), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (ws.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (ws.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMODE_Z && (ws.z = 0), us && (ws.y += Math.PI), Us.d.RotationYawPitchRollToRef(ws.y, ws.x, ws.z, Us.l.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Us.l.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Us.l.AP[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : cs && cs._nonUniformScaling ? this._updateNonUniformScalingState(cs._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.Hus(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = Us.d.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), ss) {
            const ss = this.getChildren();
            for (let ws = 0; ws < ss.length; ++ws) {
              const Gs = ss[ws];
              if (Gs) {
                Gs.computeWorldMatrix();
                const ss = Us.l.Matrix[0];
                Gs._localMatrix.multiplyToRef(this._localMatrix, ss);
                const ws = Us.l.Quaternion[0];
                ss.decompose(Gs.Ro, ws, Gs.position), Gs.rotationQuaternion ? Gs.rotationQuaternion.iW(ws) : ws.toEulerAnglesToRef(Gs.rotation)
              }
            }
          }
          this.Ro.Hus(1, 1, 1), this.position.Hus(0, 0, 0), this.rotation.Hus(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Us.g.Identity()), this._worldMatrix = Us.d.Identity()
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
          return ss || (ss = this.RY().activeCamera), Us.o.TransformCoordinates(this.getAbsolutePosition(), ss.getViewMatrix())
        }
        getDistanceToCamera() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss || (ss = this.RY().activeCamera), this.getAbsolutePosition().subtract(ss.globalPosition).length()
        }
        clone(ws, Gs, us) {
          const ns = os.b.Clone((() => new ss(ws, this.RY())), this);
          if (ns.name = ws, ns.id = ws, Gs && (ns.parent = Gs), !us) {
            const ss = this.getDescendants(!0);
            for (let Gs = 0; Gs < ss.length; Gs++) {
              const us = ss[Gs];
              us.clone && us.clone(ws + "." + us.name, ns)
            }
          }
          return ns
        }
        serialize(ss) {
          const ws = os.b.Serialize(this, ss);
          return ws.type = this.getClassName(), ws.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(ws), ws.localMatrix = this.getPivotMatrix().MJs(), ws.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (ws.hN = !0), os.b.AppendSerializedAnimations(this, ws), ws.Sq = this.serializeAnimationRanges(), ws
        }
        getChildTransformNodes(ws, Gs) {
          const us = [];
          return this._getDescendants(us, ws, (ws => (!Gs || Gs(ws)) && ws instanceof ss)), us
        }
        dispose(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.RY().stopAnimation(this), this.RY().removeTransformNode(this), this._parentContainer) {
            const ss = this._parentContainer.transformNodes.indexOf(this);
            ss > -1 && this._parentContainer.transformNodes.splice(ss, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), ss) {
            const ss = this.getChildTransformNodes(!0);
            for (const ws of ss) ws.parent = null, ws.computeWorldMatrix(!0)
          }
          super.dispose(ss, ws)
        }
        normalizeToUnitCube() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Gs = arguments.length > 2 ? arguments[2] : void 0,
            us = null,
            ns = null;
          ws && (this.rotationQuaternion ? (ns = this.rotationQuaternion.clone(), this.rotationQuaternion.Hus(0, 0, 0, 1)) : this.rotation && (us = this.rotation.clone(), this.rotation.Hus(0, 0, 0)));
          const cs = this.getHierarchyBoundingVectors(ss, Gs),
            Es = cs.max.subtract(cs.min),
            Ks = Math.max(Es.x, Es.y, Es.z);
          if (0 === Ks) return this;
          const bs = 1 / Ks;
          return this.Ro.scaleInPlace(bs), ws && (this.rotationQuaternion && ns ? this.rotationQuaternion.iW(ns) : this.rotation && us && this.rotation.iW(us)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qs[Symbol.metadata] ?? null) : void 0;
        ws = [(0, bs.L)("position")], Gs = [(0, bs.L)("rotation")], us = [(0, bs.C)("rotationQuaternion")], ns = [(0, bs.L)("Ro")], cs = [(0, bs.P)("billboardMode")], Es = [(0, bs.P)()], xs = [(0, bs.P)("infiniteDistance")], qs = [(0, bs.P)()], ks = [(0, bs.P)()], (0, Ks.f)(null, null, ws, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ss => "_position" in ss,
            get: ss => ss._position,
            set: (ss, ws) => {
              ss._position = ws
            }
          },
          metadata: os
        }, Ms, ls), (0, Ks.f)(null, null, Gs, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_rotation" in ss,
            get: ss => ss._rotation,
            set: (ss, ws) => {
              ss._rotation = ws
            }
          },
          metadata: os
        }, Cs, ms), (0, Ks.f)(null, null, us, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ss => "_rotationQuaternion" in ss,
            get: ss => ss._rotationQuaternion,
            set: (ss, ws) => {
              ss._rotationQuaternion = ws
            }
          },
          metadata: os
        }, gs, rs), (0, Ks.f)(null, null, ns, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "_scaling" in ss,
            get: ss => ss._scaling,
            set: (ss, ws) => {
              ss._scaling = ws
            }
          },
          metadata: os
        }, Ds, ys), (0, Ks.f)(null, null, cs, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_billboardMode" in ss,
            get: ss => ss._billboardMode,
            set: (ss, ws) => {
              ss._billboardMode = ws
            }
          },
          metadata: os
        }, Fs, zs), (0, Ks.f)(null, null, Es, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: ss => "scalingDeterminant" in ss,
            get: ss => ss.scalingDeterminant,
            set: (ss, ws) => {
              ss.scalingDeterminant = ws
            }
          },
          metadata: os
        }, Os, Is), (0, Ks.f)(null, null, xs, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "_infiniteDistance" in ss,
            get: ss => ss._infiniteDistance,
            set: (ss, ws) => {
              ss._infiniteDistance = ws
            }
          },
          metadata: os
        }, es, Bs), (0, Ks.f)(null, null, qs, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "ignoreNonUniformScaling" in ss,
            get: ss => ss.ignoreNonUniformScaling,
            set: (ss, ws) => {
              ss.ignoreNonUniformScaling = ws
            }
          },
          metadata: os
        }, Hs, Ts), (0, Ks.f)(null, null, ks, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ss => "reIntegrateRotationIntoRotationQuaternion" in ss,
            get: ss => ss.reIntegrateRotationIntoRotationQuaternion,
            set: (ss, ws) => {
              ss.reIntegrateRotationIntoRotationQuaternion = ws
            }
          },
          metadata: os
        }, hs, Ss), os && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: os
        })
      })(), ss.BILLBOARDMODE_NONE = 0, ss.BILLBOARDMODE_X = 1, ss.BILLBOARDMODE_Y = 2, ss.BILLBOARDMODE_Z = 4, ss.BILLBOARDMODE_ALL = 7, ss.BILLBOARDMODE_USE_POSITION = 128, ss.BillboardUseParentOrientation = !1, ss._TmpRotation = Us.g.Zero(), ss._TmpScaling = Us.o.Zero(), ss._TmpTranslation = Us.o.Zero(), ss._TmpRHRestore = Us.d.Scaling(1, 1, -1), ss._LookAtVectorCache = new Us.o(0, 0, 0), ss._RotationAxisCache = new Us.g, ss
    })();

    function Qs(ss, ws, Gs) {
      const us = os.b.Parse((() => new ks(ss.name, ws)), ss, ws, Gs);
      if (ss.localMatrix ? us.setPreTransformMatrix(Us.d.FromArray(ss.localMatrix)) : ss.pivotMatrix && us.setPivotMatrix(Us.d.FromArray(ss.pivotMatrix)), us.Rm(ss.isEnabled), us._waitingParsedUniqueId = ss.uniqueId, void 0 !== ss.parentId && (us._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (us._waitingParentInstanceIndex = ss.parentInstanceIndex), ss.hN && (us._waitingFreezeWorldMatrix = ss.hN), ss.animations) {
        for (let ws = 0; ws < ss.animations.length; ws++) {
          const Gs = ss.animations[ws],
            ns = (0, xs.b)("BABYLON.Animation");
          ns && us.animations.push(ns.Parse(Gs))
        }
        Ps.b.ParseAnimationRanges(us, ss, ws)
      }
      return ss.autoAnimate && ws.beginAnimation(us, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), us
    }
    let Ms = !1;

    function ls() {
      Ms || (Ms = !0, ks.Parse = Qs)
    }(us = ks.prototype).Kss ?? (us.Kss = (0, qs.j)("TransformNode", "Kss")), (ns = ks.prototype).applyImpulse ?? (ns.applyImpulse = (0, qs.j)("TransformNode", "applyImpulse")), (cs = ks.prototype).applyAngularImpulse ?? (cs.applyAngularImpulse = (0, qs.j)("TransformNode", "applyAngularImpulse")), (Es = ks.prototype).applyTorque ?? (Es.applyTorque = (0, qs.j)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(ks.prototype, "physicsBody") || Object.defineProperty(ks.prototype, "physicsBody", (0, qs.f)("TransformNode", "physicsBody"))
  },
  44911: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      try {
        const us = ss.next();
        us.done ? ws(us) : us.value ? us.value.then((() => {
          us.value = void 0, ws(us)
        }), Gs) : ws(us)
      } catch (us) {
        Gs(us)
      }
    }

    function ns() {
      let ss, ws = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (Gs, ns, cs) => {
        const Es = performance.now();
        void 0 === ss || Es - ss > ws ? (ss = Es, setTimeout((() => {
          us(Gs, ns, cs)
        }), 0)) : us(Gs, ns, cs)
      }
    }

    function cs(ss, ws, Gs, us, ns) {
      const cs = () => {
        let Es;
        const Ks = ss => {
          ss.done ? Gs(ss.value) : void 0 === Es ? Es = !0 : cs()
        };
        do {
          Es = void 0, ns && ns.aborted ? us(new Error("Aborted")) : ws(ss, Ks, us), void 0 === Es && (Es = !1)
        } while (Es)
      };
      cs()
    }

    function Es(ss, ws) {
      let Gs;
      return cs(ss, us, (ss => Gs = ss), (ss => {
        throw ss
      }), ws), Gs
    }
    async function Ks(ss, ws, Gs) {
      return await new Promise(((us, ns) => {
        cs(ss, ws, us, ns, Gs)
      }))
    }

    function bs(ss, ws) {
      return function() {
        return Es(ss(...arguments), ws)
      }
    }
    Gs.d(ws, {
      d: () => ns,
      f: () => bs,
      j: () => Ks,
      n: () => Es
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);