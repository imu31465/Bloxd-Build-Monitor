export const id = 293;
export const ids = [293];
export const modules = {
  42593: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ms,
      c: () => ns
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(42498),
      Ks = fs(39081),
      ls = fs(39049),
      Fs = fs(42601),
      vs = fs(40759),
      Us = fs(39095),
      Hs = fs(42282),
      as = fs(40111),
      Bs = fs(39764),
      Os = fs(42360),
      As = fs(42422);
    let Ms = (() => {
      var ss;
      let Qs, fs, Us, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, hs, Zs, Ls, ds, ts, rs, us = Fs.b,
        Is = [],
        ps = [],
        xs = [],
        qs = [],
        ms = [],
        is = [],
        Vs = [],
        Es = [],
        zs = [],
        Ys = [],
        gs = [],
        bs = [],
        Ws = [],
        Xs = [],
        Rs = [],
        Ps = [],
        os = [],
        Ss = [],
        sQ = [],
        QQ = [],
        fQ = [],
        TQ = [],
        wQ = [],
        DQ = [],
        KQ = [];
      return ss = class extends us {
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
          let Qs, fs;
          if (this.mode === ss.PERSPECTIVE_CAMERA) this.fovMode === ss.FOVMODE_VERTICAL_FIXED ? (fs = 2 * this.minZ * Math.tan(this.fov / 2), Qs = this.tO().getAspectRatio(this) * fs) : (Qs = 2 * this.minZ * Math.tan(this.fov / 2), fs = Qs / this.tO().getAspectRatio(this));
          else {
            const ss = this.tO().getRenderWidth() / 2,
              Ts = this.tO().getRenderHeight() / 2;
            Qs = (this.orthoRight ?? ss) - (this.orthoLeft ?? -ss), fs = (this.orthoTop ?? Ts) - (this.orthoBottom ?? -Ts)
          }
          return Qs * fs
        }
        set orthoLeft(ss) {
          this._orthoLeft = ss;
          for (const Qs of this._rigCameras) Qs.orthoLeft = ss
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(ss) {
          this._orthoRight = ss;
          for (const Qs of this._rigCameras) Qs.orthoRight = ss
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(ss) {
          this._orthoBottom = ss;
          for (const Qs of this._rigCameras) Qs.orthoBottom = ss
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(ss) {
          this._orthoTop = ss;
          for (const Qs of this._rigCameras) Qs.orthoTop = ss
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(Qs / (2 * ss))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(ss) {
          this._baseInertia = ss
        }
        set mode(ss) {
          this._mode = ss;
          for (const Qs of this._rigCameras) Qs.mode = ss
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(Qs, fs, ws) {
          let Fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, Os.b)(), super(Qs, ws, !1), this.inputs = (0, Ts.l)(this, Is), this._position = (0, Ts.l)(this, ps, ls.m.Zero()), this._upVector = ((0, Ts.l)(this, xs), (0, Ts.l)(this, qs, ls.m.Up())), this.oblique = ((0, Ts.l)(this, ms), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, Ts.l)(this, is, .8), this.projectionPlaneTilt = ((0, Ts.l)(this, Vs), (0, Ts.l)(this, Es, 0)), this.minZ = ((0, Ts.l)(this, zs), (0, Ts.l)(this, Ys, 1)), this.maxZ = ((0, Ts.l)(this, gs), (0, Ts.l)(this, bs, 1e4)), this._baseInertia = ((0, Ts.l)(this, Ws), .9), this._mode = ss.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new as.d(0, 0, 1, 1), this.layerMask = (0, Ts.l)(this, Xs, 268435455), this.fovMode = ((0, Ts.l)(this, Rs), (0, Ts.l)(this, Ps, ss.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, Ts.l)(this, os), (0, Ts.l)(this, Ss, ss.RIG_MODE_NONE)), this.interaxialDistance = ((0, Ts.l)(this, sQ), (0, Ts.l)(this, QQ, void 0)), this.isStereoscopicSideBySide = ((0, Ts.l)(this, fQ), (0, Ts.l)(this, TQ, void 0)), this.ignoreCameraMaxZ = ((0, Ts.l)(this, wQ), (0, Ts.l)(this, DQ, !1)), this.customRenderTargets = ((0, Ts.l)(this, KQ), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new Ks.e, this.onProjectionMatrixChangedObservable = new Ks.e, this.onAfterCheckInputsObservable = new Ks.e, this.onRestoreStateObservable = new Ks.e, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new ls.c, this._postProcesses = new Array, this._activeMeshes = new Ds.g(256), this._globalPosition = ls.m.Zero(), this._computedViewMatrix = ls.c.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = ls.c.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = ls.d.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.Rm().defaultCameraLayerMask, this.Rm().addCamera(this), Fs && !this.Rm().activeCamera && (this.Rm().activeCamera = this), this.position = fs, this.renderPassId = this.Rm().tO().createRenderPassId(`Camera ${Qs}`)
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
          return "oM"
        }
        toString(ss) {
          let Qs = "Name: " + this.name;
          if (Qs += ", type: " + this.getClassName(), this.animations)
            for (let fs = 0; fs < this.animations.length; fs++) Qs += ", animation[0]: " + this.animations[fs].toString(ss);
          return Qs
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
            for (const Qs of this._postProcesses)
              if (Qs && !Qs.isReady()) return !1;
          return super.isReady(ss)
        }
        _initCache() {
          super._initCache(), this._cache.position = new ls.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new ls.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(ss) {
          ss || super._updateCache(), this._cache.position.RJ(this.position), this._cache.upVector.RJ(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const Qs = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let fs = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === Qs;
          if (!fs) return !1;
          const Ts = this.tO();
          return this.mode === ss.PERSPECTIVE_CAMERA ? fs = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === Ts.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (fs = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === Ts.getRenderWidth() && this._cache.renderHeight === Ts.getRenderHeight(), this.oblique && (fs = fs && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), fs
        }
        attachControl(ss, Qs) {}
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
          for (let Qs = 0, fs = this._rigCameras.length; Qs < fs; Qs++) {
            const ss = this._rigCameras[Qs],
              fs = ss._rigPostProcess;
            if (fs) {
              "pass" === fs.getEffectName() && (ss.isIntermediate = 0 === this._postProcesses.length), ss._postProcesses = this._postProcesses.slice(0).concat(fs), fs.markTextureDirty()
            } else ss._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !ss.isReusable() && this._postProcesses.indexOf(ss) > -1 ? (vs.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Qs || Qs < 0 ? this._postProcesses.push(ss) : null === this._postProcesses[Qs] ? this._postProcesses[Qs] = ss : this._postProcesses.splice(Qs, 0, ss), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.VTs(), this._postProcesses.indexOf(ss))
        }
        detachPostProcess(ss) {
          const Qs = this._postProcesses.indexOf(ss); - 1 !== Qs && (this._postProcesses[Qs] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.VTs(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return ls.c.Identity()
        }
        getViewMatrix(ss) {
          return !ss && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.Rm().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(ss) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== ss && (this._projectionMatrix = ss)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(Qs) {
          if (this._doNotComputeProjectionMatrix || !Qs && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const fs = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = fs, this._refreshFrustumPlanes = !0;
          const Ts = this.tO(),
            ws = this.Rm(),
            Ds = Ts.UDs;
          if (this.mode === ss.PERSPECTIVE_CAMERA) {
            let Qs;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Ts.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Qs = ws.useRightHandedSystem ? ls.c.PerspectiveFovRHToRef : ls.c.PerspectiveFovLHToRef, Qs(this.fov, Ts.getAspectRatio(this), Ds ? fs : this.minZ, Ds ? this.minZ : fs, this._projectionMatrix, this.fovMode === ss.FOVMODE_VERTICAL_FIXED, Ts.isNDCHalfZRange, this.projectionPlaneTilt, Ds)
          } else {
            const ss = Ts.getRenderWidth() / 2,
              Qs = Ts.getRenderHeight() / 2;
            ws.useRightHandedSystem ? this.oblique ? ls.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Qs, this.orthoTop ?? Qs, Ds ? fs : this.minZ, Ds ? this.minZ : fs, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Ts.isNDCHalfZRange) : ls.c.OrthoOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Qs, this.orthoTop ?? Qs, Ds ? fs : this.minZ, Ds ? this.minZ : fs, this._projectionMatrix, Ts.isNDCHalfZRange) : this.oblique ? ls.c.ObliqueOffCenterLHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Qs, this.orthoTop ?? Qs, Ds ? fs : this.minZ, Ds ? this.minZ : fs, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Ts.isNDCHalfZRange) : ls.c.OrthoOffCenterLHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Qs, this.orthoTop ?? Qs, Ds ? fs : this.minZ, Ds ? this.minZ : fs, this._projectionMatrix, Ts.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = Ts.getRenderWidth(), this._cache.renderHeight = Ts.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(ss) {
          return (this.radius || (this.target ? ls.m.Distance(this.position, this.target) : this.position.length())) + ss
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? Bs.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Bs.c.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), Qs && this.rigCameras.length > 0) {
            let Qs = !1;
            for (const fs of this.rigCameras) fs._updateFrustumPlanes(), Qs = Qs || ss.isInFrustum(fs._frustumPlanes);
            return Qs
          }
          return ss.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(ss) {
          return this._updateFrustumPlanes(), ss.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, Hs.i)("Ray")
        }
        getForwardRayToRef(ss) {
          throw (0, Hs.i)("Ray")
        }
        dispose(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.Rm().stopAnimation(this), this.Rm().removeCamera(this); this._rigCameras.length > 0;) {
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
              const Qs = this._postProcesses[ss];
              Qs && Qs.dispose(this)
            }
          }
          let Ts = this.customRenderTargets.length;
          for (; --Ts >= 0;) this.customRenderTargets[Ts].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.Rm().tO().releaseRenderPassId(this.renderPassId), super.dispose(Qs, fs)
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
        setCameraRigMode(Qs, fs) {
          if (this.cameraRigMode !== Qs) {
            for (; this._rigCameras.length > 0;) {
              const ss = this._rigCameras.pop();
              ss && ss.dispose()
            }
            if (this.cameraRigMode = Qs, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = fs.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== ss.RIG_MODE_NONE) {
              const ss = this.createRigCamera(this.name + "_L", 0);
              ss && (ss._isLeftCamera = !0);
              const Qs = this.createRigCamera(this.name + "_R", 1);
              Qs && (Qs._isRightCamera = !0), ss && Qs && (this._rigCameras.push(ss), this._rigCameras.push(Qs))
            }
            this._setRigMode(fs), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(ss) {}
        _getVRProjectionMatrix() {
          return ls.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.tO().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(ss, Qs) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[ss] = Qs, "interaxialDistance" === ss && (this._cameraRigParams.stereoHalfAngle = Qs / .0637 * (Math.PI / 180))
        }
        createRigCamera(ss, Qs) {
          return null
        }
        _updateRigCameras() {
          for (let ss = 0; ss < this._rigCameras.length; ss++) this._rigCameras[ss].minZ = this.minZ, this._rigCameras[ss].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ss].fov = this.fov, this._rigCameras[ss].upVector.RJ(this.upVector);
          this.cameraRigMode === ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const ss = As.e.Serialize(this);
          return ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ss), this.inputs && this.inputs.serialize(ss), As.e.AppendSerializedAnimations(this, ss), ss.DM = this.serializeAnimationRanges(), ss.isEnabled = this.isEnabled(), ss
        }
        clone(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Ts = As.e.Clone(ss.GetConstructorFromName(this.getClassName(), Qs, this.Rm(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return Ts.name = Qs, Ts.parent = fs, this.onClonedObservable.notifyObservers(Ts), Ts
        }
        W8(ss) {
          const Qs = ls.m.Zero();
          return this.getDirectionToRef(ss, Qs), Qs
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(ss, Qs) {
          ls.m.TransformNormalToRef(ss, this.getWorldMatrix(), Qs)
        }
        static GetConstructorFromName(Qs, fs, Ts) {
          let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Ds = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Ks = Fs.b.Construct(Qs, fs, Ts, {
            interaxial_distance: ws,
            isStereoscopicSideBySide: Ds
          });
          return Ks || (() => ss._CreateDefaultParsedCamera(fs, Ts))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let ss = this.Rm().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (ss *= -1), ss
        }
      }, (() => {
        const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(us[Symbol.metadata] ?? null) : void 0;
        Qs = [(0, ws.F)("position")], fs = [(0, ws.F)("upVector")], Us = [(0, ws.J)()], Ms = [(0, ws.J)()], ys = [(0, ws.J)()], es = [(0, ws.J)()], ns = [(0, ws.J)()], Ns = [(0, ws.J)()], cs = [(0, ws.J)()], Gs = [(0, ws.J)()], Cs = [(0, ws.J)()], ks = [(0, ws.J)()], hs = [(0, ws.J)()], Zs = [(0, ws.J)()], Ls = [(0, ws.J)()], ds = [(0, ws.J)()], ts = [(0, ws.J)()], rs = [(0, ws.J)()], (0, Ts.i)(ss, null, Us, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoLeft" in ss,
            get: ss => ss.orthoLeft
          },
          metadata: Ds
        }, null, Is), (0, Ts.i)(ss, null, Ms, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoRight" in ss,
            get: ss => ss.orthoRight
          },
          metadata: Ds
        }, null, Is), (0, Ts.i)(ss, null, ys, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoBottom" in ss,
            get: ss => ss.orthoBottom
          },
          metadata: Ds
        }, null, Is), (0, Ts.i)(ss, null, es, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: ss => "orthoTop" in ss,
            get: ss => ss.orthoTop
          },
          metadata: Ds
        }, null, Is), (0, Ts.i)(ss, null, Cs, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: ss => "inertia" in ss,
            get: ss => ss.inertia
          },
          metadata: Ds
        }, null, Is), (0, Ts.i)(ss, null, ks, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: ss => "mode" in ss,
            get: ss => ss.mode
          },
          metadata: Ds
        }, null, Is), (0, Ts.i)(null, null, Qs, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ss => "_position" in ss,
            get: ss => ss._position,
            set: (ss, Qs) => {
              ss._position = Qs
            }
          },
          metadata: Ds
        }, ps, xs), (0, Ts.i)(null, null, fs, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: ss => "_upVector" in ss,
            get: ss => ss._upVector,
            set: (ss, Qs) => {
              ss._upVector = Qs
            }
          },
          metadata: Ds
        }, qs, ms), (0, Ts.i)(null, null, ns, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: ss => "fov" in ss,
            get: ss => ss.fov,
            set: (ss, Qs) => {
              ss.fov = Qs
            }
          },
          metadata: Ds
        }, is, Vs), (0, Ts.i)(null, null, Ns, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: ss => "projectionPlaneTilt" in ss,
            get: ss => ss.projectionPlaneTilt,
            set: (ss, Qs) => {
              ss.projectionPlaneTilt = Qs
            }
          },
          metadata: Ds
        }, Es, zs), (0, Ts.i)(null, null, cs, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "minZ" in ss,
            get: ss => ss.minZ,
            set: (ss, Qs) => {
              ss.minZ = Qs
            }
          },
          metadata: Ds
        }, Ys, gs), (0, Ts.i)(null, null, Gs, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "maxZ" in ss,
            get: ss => ss.maxZ,
            set: (ss, Qs) => {
              ss.maxZ = Qs
            }
          },
          metadata: Ds
        }, bs, Ws), (0, Ts.i)(null, null, hs, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: ss => "layerMask" in ss,
            get: ss => ss.layerMask,
            set: (ss, Qs) => {
              ss.layerMask = Qs
            }
          },
          metadata: Ds
        }, Xs, Rs), (0, Ts.i)(null, null, Zs, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "fovMode" in ss,
            get: ss => ss.fovMode,
            set: (ss, Qs) => {
              ss.fovMode = Qs
            }
          },
          metadata: Ds
        }, Ps, os), (0, Ts.i)(null, null, Ls, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "cameraRigMode" in ss,
            get: ss => ss.cameraRigMode,
            set: (ss, Qs) => {
              ss.cameraRigMode = Qs
            }
          },
          metadata: Ds
        }, Ss, sQ), (0, Ts.i)(null, null, ds, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "interaxialDistance" in ss,
            get: ss => ss.interaxialDistance,
            set: (ss, Qs) => {
              ss.interaxialDistance = Qs
            }
          },
          metadata: Ds
        }, QQ, fQ), (0, Ts.i)(null, null, ts, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: ss => "isStereoscopicSideBySide" in ss,
            get: ss => ss.isStereoscopicSideBySide,
            set: (ss, Qs) => {
              ss.isStereoscopicSideBySide = Qs
            }
          },
          metadata: Ds
        }, TQ, wQ), (0, Ts.i)(null, null, rs, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "ignoreCameraMaxZ" in ss,
            get: ss => ss.ignoreCameraMaxZ,
            set: (ss, Qs) => {
              ss.ignoreCameraMaxZ = Qs
            }
          },
          metadata: Ds
        }, DQ, KQ), Ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ds
        })
      })(), ss._CreateDefaultParsedCamera = (ss, Qs) => {
        throw (0, Hs.i)("UniversalCamera")
      }, ss.PERSPECTIVE_CAMERA = 0, ss.ORTHOGRAPHIC_CAMERA = 1, ss.FOVMODE_VERTICAL_FIXED = 0, ss.FOVMODE_HORIZONTAL_FIXED = 1, ss.RIG_MODE_NONE = 0, ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, ss.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, ss.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, ss.RIG_MODE_VR = 20, ss.RIG_MODE_CUSTOM = 22, ss.ForceAttachControlToAlwaysPreventDefault = !1, ss
    })();

    function ys(ss, Qs) {
      const fs = ss.type,
        Ts = Ms.GetConstructorFromName(fs, ss.name, Qs, ss.interaxial_distance, ss.isStereoscopicSideBySide),
        ws = As.e.Parse(Ts, ss, Qs);
      if (void 0 !== ss.parentId && (ws._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (ws._waitingParentInstanceIndex = ss.parentInstanceIndex), ws.inputs && (ws.inputs.parse(ss), ws._setupInputs()), ss.upVector && (ws.upVector = ls.m.FromArray(ss.upVector)), ws.setPosition && (ws.position.WQs(0, 0, 0), ws.setPosition(ls.m.FromArray(ss.position))), ss.target && ws.setTarget && ws.setTarget(ls.m.FromArray(ss.target)), ss.cameraRigMode) {
        const Qs = ss.interaxial_distance ? {
          interaxialDistance: ss.interaxial_distance
        } : {};
        ws.setCameraRigMode(ss.cameraRigMode, Qs)
      }
      if (ss.animations) {
        for (let Qs = 0; Qs < ss.animations.length; Qs++) {
          const fs = ss.animations[Qs],
            Ts = (0, Us.d)("BABYLON.Animation");
          Ts && ws.animations.push(Ts.Parse(fs))
        }
        Fs.b.ParseAnimationRanges(ws, ss, Qs)
      }
      return ss.autoAnimate && Qs.beginAnimation(ws, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), void 0 !== ss.isEnabled && ws.JG(ss.isEnabled), ws
    }
    let es = !1;

    function ns() {
      es || (es = !0, Ms.Parse = ys)
    }
  },
  42615: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    var Ts = fs(39049);
    class ws {
      constructor(ss, Qs, fs) {
        this._cameraPosition = Qs, this._behavior = fs, this.activeInput = !1, this.speed = 1, this.x_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new Ts.m, this.rotationAccumulatedPixels = new Ts.m, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = Ts.m.Zero(), this.rotationDeltaCurrentFrame = Ts.m.Zero(), this._zoomVelocity = 0, this._panVelocity = new Ts.m, this.referenceFrameRate = 60, this._rotationVelocity = new Ts.m, this._prevFrameTimeMs = 0, this._scene = ss
      }
      computeCurrentFrameDeltas() {
        const ss = this._scene.tO().getDeltaTime(),
          Qs = this._getEffectiveDeltaMs(ss);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.yQs(0), this.rotationDeltaCurrentFrame.yQs(0), this.zoomDeltaCurrentFrame = 0, void(ss > 0 && (this._prevFrameTimeMs = ss));
        this.panDeltaCurrentFrame.yQs(0), this.rotationDeltaCurrentFrame.yQs(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.WQs(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * Qs, this.panDeltaCurrentFrame), this._rotationVelocity.WQs(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.WQs(this._rotationVelocity.x * this.speed * this.rotationXSpeed * Qs, this._rotationVelocity.y * this.speed * this.rotationYSpeed * Qs, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.x_ * this._zoomSpeedMultiplier) * Qs, ss > 0 && (this._prevFrameTimeMs = ss), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.yQs(0), this.rotationAccumulatedPixels.yQs(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.yQs(0), this.rotationAccumulatedPixels.yQs(0)
      }
      resetPanVelocity() {
        this._panVelocity.yQs(0), this.panAccumulatedPixels.yQs(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(ss) {
        const Qs = this._scene.tO().getDeltaTime(),
          fs = this._getEffectiveDeltaMs(Qs),
          Ts = 1e3 / this.referenceFrameRate;
        return Math.pow(ss, fs / Ts)
      }
      getFrameIndependentInputScale(ss) {
        const Qs = 1 - ss;
        if (Qs <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(ss)) / Qs
      }
      _getEffectiveDeltaMs(ss) {
        return ss > 0 ? ss : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(ss, Qs, fs) {
        let Ts = ss;
        const ws = this._scene.tO().getDeltaTime(),
          Ds = this._getEffectiveDeltaMs(ws);
        if (0 === Ds) return Ts;
        const Ks = this.getFrameIndependentDecay(fs);
        if (Ts *= Ks, 0 !== Qs || this.activeInput) {
          const ss = 1 - fs;
          Ts += Qs / Ds * (ss > 0 ? (1 - Ks) / ss : 1)
        } else Math.abs(Ts) < 1e-6 && (Ts = 0);
        return Ts
      }
    }
  },
  42619: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    class Ts {
      constructor(ss, Qs) {
        this.inputMap = [], this.handlers = ss, this._createDefaultEntries = Qs, this.resetInputMap()
      }
      resolveInteraction(ss, Qs) {
        for (const fs of this.inputMap)
          if (fs.source === ss && this._entryMatches(fs, Qs)) return fs;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(ss, Qs, fs) {
        const Ts = this.inputMap;
        for (let ws = 0; ws < Ts.length; ws++) {
          const Ds = Ts[ws];
          if (Ds.source === ss && Ds.interaction === Qs && this._entryConditionsMatch(Ds, fs)) return Ds
        }
      }
      getEntries(ss, Qs, fs) {
        const Ts = [],
          ws = this.inputMap;
        for (let Ds = 0; Ds < ws.length; Ds++) {
          const Ks = ws[Ds];
          Ks.source === ss && Ks.interaction === Qs && this._entryConditionsMatch(Ks, fs) && Ts.push(Ks)
        }
        return Ts
      }
      addEntry(ss) {
        const Qs = this._entrySpecificity(ss);
        let fs = this.inputMap.length;
        for (let Ts = 0; Ts < this.inputMap.length; Ts++)
          if (this._entrySpecificity(this.inputMap[Ts]) < Qs) {
            fs = Ts;
            break
          } this.inputMap.splice(fs, 0, ss)
      }
      setInteraction(ss, Qs, fs) {
        const Ts = this.resolveInteraction(ss, Qs);
        return Ts && this._entryCoversAllConditionsOf(Ts, Qs) ? (Ts.interaction = fs, !0) : (this.addEntry({
          source: ss,
          ...Qs ?? {},
          interaction: fs
        }), !0)
      }
      _entryCoversAllConditionsOf(ss, Qs) {
        if (!Qs) return !0;
        const fs = ss;
        for (const Ts of Object.keys(Qs)) {
          const ss = Qs[Ts];
          if (void 0 !== ss)
            if ("modifiers" === Ts) {
              const Qs = fs.modifiers ?? {};
              for (const fs of Object.keys(ss))
                if (void 0 !== ss[fs] && void 0 === Qs[fs]) return !1
            } else if (void 0 === fs[Ts]) return !1
        }
        return !0
      }
      setInteractions(ss, Qs, fs) {
        let Ts = 0;
        const ws = this.inputMap;
        for (let Ds = 0; Ds < ws.length; Ds++) {
          const Ks = ws[Ds];
          Ks.source === ss && this._entryMatches(Ks, Qs) && (Ks.interaction = fs, Ts++)
        }
        return Ts
      }
      _entryMatches(ss, Qs) {
        switch (ss.source) {
          case "pointer":
            return (void 0 === ss.button || ss.button === Qs?.button) && this._matchModifiers(ss.modifiers, Qs?.modifiers);
          case "wheel":
            return this._matchModifiers(ss.modifiers, Qs?.modifiers);
          case "touch":
            return void 0 === ss.touchCount || ss.touchCount === Qs?.touchCount;
          case "keyboard":
            return (void 0 === ss.key || (Array.isArray(ss.key) ? -1 !== ss.key.indexOf(Qs?.key ?? -1) : ss.key === Qs?.key)) && this._matchModifiers(ss.modifiers, Qs?.modifiers)
        }
      }
      _entryConditionsMatch(ss, Qs) {
        if (!Qs) return !0;
        switch (ss.source) {
          case "pointer":
            return (!("button" in Qs) || ss.button === Qs.button) && (!("modifiers" in Qs) || this._entryModifiersMatch(ss.modifiers, Qs.modifiers));
          case "wheel":
            return !("modifiers" in Qs) || this._entryModifiersMatch(ss.modifiers, Qs.modifiers);
          case "touch":
            return !("touchCount" in Qs) || ss.touchCount === Qs.touchCount;
          case "keyboard":
            if ("key" in Qs) {
              if (void 0 === ss.key) return void 0 === Qs.key;
              if (void 0 === Qs.key || (Array.isArray(ss.key) ? -1 === ss.key.indexOf(Qs.key) : ss.key !== Qs.key)) return !1
            }
            return !("modifiers" in Qs) || this._entryModifiersMatch(ss.modifiers, Qs.modifiers)
        }
      }
      _entrySpecificity(ss) {
        let Qs = 0;
        return "button" in ss && void 0 !== ss.button && Qs++, "key" in ss && void 0 !== ss.key && Qs++, "touchCount" in ss && void 0 !== ss.touchCount && Qs++, "modifiers" in ss && ss.modifiers && Qs++, Qs
      }
      _matchModifiers(ss, Qs) {
        return !ss || (void 0 === ss.ctrl || ss.ctrl === (Qs?.ctrl ?? !1)) && ((void 0 === ss.shift || ss.shift === (Qs?.shift ?? !1)) && (void 0 === ss.alt || ss.alt === (Qs?.alt ?? !1)))
      }
      _entryModifiersMatch(ss, Qs) {
        if (!Qs) return !ss;
        return void 0 !== Qs.ctrl || void 0 !== Qs.shift || void 0 !== Qs.alt ? (void 0 === Qs.ctrl || ss?.ctrl === Qs.ctrl) && ((void 0 === Qs.shift || ss?.shift === Qs.shift) && (void 0 === Qs.alt || ss?.alt === Qs.alt)) : !ss || void 0 === ss.ctrl && void 0 === ss.shift && void 0 === ss.alt
      }
    }
  },
  42587: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ys,
      f: () => As
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(42593),
      Ks = fs(39049),
      ls = fs(39054),
      Fs = fs(42607),
      vs = fs(42601),
      Us = fs(42615),
      Hs = fs(42619);
    class as extends Us.b {
      constructor(ss, Qs, fs) {
        super(ss, Qs, fs), this.input = new Hs.c({
          translate: (ss, Qs, fs) => {
            this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += Qs, this.panAccumulatedPixels.z += fs
          },
          rotate: (ss, Qs) => {
            this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += Qs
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
    const Bs = Ks.c.Zero(),
      Os = Ks.d.Identity();
    let As = (() => {
        var ss;
        let Qs, fs, vs, Us, Hs = Ds.b,
          As = [],
          Ms = [],
          ys = [],
          es = [],
          ns = [],
          Ns = [],
          cs = [],
          Gs = [];
        return ss = class extends Hs {
          get inertia() {
            return this._targetInertia
          }
          set inertia(ss) {
            this._targetInertia = ss, this.movement && (this.movement.panInertia = ss, this.movement.rotationInertia = ss)
          }
          constructor(ss, Qs, fs) {
            super(ss, Qs, fs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Ks.m(0, 0, 0), this.cameraRotation = new Ks.k(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Ts.l)(this, As, !1), this.rotation = ((0, Ts.l)(this, Ms), (0, Ts.l)(this, ys, void 0)), this.rotationQuaternion = (0, Ts.l)(this, es), this.speed = (0, Ts.l)(this, ns, 2), this.noRotationConstraint = ((0, Ts.l)(this, Ns), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = ls.e, this._rotationEpsilon = ls.e, this.lockedTarget = (0, Ts.l)(this, cs, null), this._currentTarget = ((0, Ts.l)(this, Gs), Ks.m.Zero()), this._initialFocalDistance = 1, this._viewMatrix = Ks.c.Zero(), this._cameraTransformMatrix = Ks.c.Zero(), this._cameraRotationMatrix = Ks.c.Zero(), this._transformedReferencePoint = Ks.m.Zero(), this._deferredPositionUpdate = new Ks.m, this._deferredRotationQuaternionUpdate = new Ks.d, this._deferredRotationUpdate = new Ks.m, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = Ks.m.Forward(this.Rm().useRightHandedSystem), this.rotation = new Ks.m(0, this.Rm().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new as(this.Rm(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(ss) {
            this.getWorldMatrix();
            const Qs = Ks.i.rO[0],
              fs = Ks.i.rO[1];
            return fs.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(fs, Qs), Qs.scaleInPlace(ss), this.globalPosition.add(Qs)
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
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.WQs(0, 0, 0), this.cameraRotation.WQs(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new Ks.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Ks.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Ks.d(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(ss) {
            ss || super._updateCache();
            const Qs = this._getLockedTargetPosition();
            Qs ? this._cache.lockedTarget ? this._cache.lockedTarget.RJ(Qs) : this._cache.lockedTarget = Qs.clone() : this._cache.lockedTarget = null, this._cache.rotation.RJ(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.RJ(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const ss = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(ss) : !ss) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const ss = this.tO();
            return this.speed * Math.sqrt(ss.getDeltaTime() / (100 * ss.getFps()))
          }
          setTarget(ss) {
            this.upVector.normalize(), this._initialFocalDistance = ss.subtract(this.position).length(), this.position.z === ss.z && (this.position.z += ls.e), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.Rm().useRightHandedSystem ? Ks.c.LookAtRHToRef(this.position, ss, Ks.m.UpReadOnly, Bs) : Ks.c.LookAtLHToRef(this.position, ss, Ks.m.UpReadOnly, Bs), Bs.invert();
            const Qs = this.rotationQuaternion || Os;
            Ks.d.FromRotationMatrixToRef(Bs, Qs), Qs.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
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
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(Ks.i.Matrix[0]), Ks.m.TransformNormalToRef(this.cameraDirection, Ks.i.Matrix[0], Ks.i.rO[0]), this._deferredPositionUpdate.addInPlace(Ks.i.rO[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.RJ(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.RJ(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const ss = this.movement,
              Qs = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            ss.panAccumulatedPixels.addInPlace(this.cameraDirection), ss.rotationAccumulatedPixels.x += this.cameraRotation.x, ss.rotationAccumulatedPixels.y += this.cameraRotation.y, ss.computeCurrentFrameDeltas(), this.cameraDirection.RJ(ss.panDeltaCurrentFrame), this.cameraRotation.set(ss.rotationDeltaCurrentFrame.x, ss.rotationDeltaCurrentFrame.y);
            const fs = this.speed * this._panningEpsilon;
            !Qs && Math.abs(this.cameraDirection.x) < fs && Math.abs(this.cameraDirection.y) < fs && Math.abs(this.cameraDirection.z) < fs && (this.cameraDirection.yQs(0), ss.resetPanVelocity());
            const Ts = this.invertRotation ? -this.inverseRotationSpeed : 1,
              ws = this._decideIfNeedsToMove(),
              Ds = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.RJ(this.rotation), this._deferredPositionUpdate.RJ(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.RJ(this.rotationQuaternion), ws && this._updatePosition(), Ds) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * Ts, this._deferredRotationUpdate.y += this.cameraRotation.y * Ts, !this.noRotationConstraint) {
                const ss = 1.570796;
                this._deferredRotationUpdate.x > ss && (this._deferredRotationUpdate.x = ss), this._deferredRotationUpdate.x < -ss && (this._deferredRotationUpdate.x = -ss)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.RJ(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (Ks.d.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.RJ(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.yQs(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Ks.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return Ks.m.TransformNormalToRef(Ks.m.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), Ks.m.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? Fs.d.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (Ks.d.FromEulerVectorToRef(this.rotation, Os), Fs.d.Y.rotateByQuaternionToRef(Os, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(ss, Qs, fs) {
            if (this.Rm().useRightHandedSystem ? Ks.c.LookAtRHToRef(ss, Qs, fs, this._viewMatrix) : Ks.c.LookAtLHToRef(ss, Qs, fs, this._viewMatrix), this.parent) {
              const ss = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ss, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(Qs, fs) {
            if (this.cameraRigMode !== Ds.b.RIG_MODE_NONE) {
              const fs = new ss(Qs, this.position.clone(), this.Rm());
              return fs.isRigCamera = !0, fs.rigParent = this, this.cameraRigMode === Ds.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Ks.d), fs._cameraRigParams = {}, fs.rotationQuaternion = new Ks.d), fs.mode = this.mode, fs.orthoLeft = this.orthoLeft, fs.orthoRight = this.orthoRight, fs.orthoTop = this.orthoTop, fs.orthoBottom = this.orthoBottom, fs
            }
            return null
          }
          _updateRigCameras() {
            const ss = this._rigCameras[0],
              Qs = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case Ds.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Ds.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Ds.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case Ds.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Ds.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const fs = this.cameraRigMode === Ds.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  Ts = this.cameraRigMode === Ds.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * fs, ss), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Ts, Qs);
                break
              }
              case Ds.b.RIG_MODE_VR:
                ss.rotationQuaternion && Qs.rotationQuaternion && this.rotationQuaternion ? (ss.rotationQuaternion.RJ(this.rotationQuaternion), Qs.rotationQuaternion.RJ(this.rotationQuaternion)) : (ss.rotation.RJ(this.rotation), Qs.rotation.RJ(this.rotation)), ss.position.RJ(this.position), Qs.position.RJ(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(Qs, fs) {
            this.getTarget().subtractToRef(this.position, ss._TargetFocalPoint), ss._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const Ts = ss._TargetFocalPoint.addInPlace(this.position);
            Ks.c.TranslationToRef(-Ts.x, -Ts.y, -Ts.z, ss._TargetTransformMatrix), ss._TargetTransformMatrix.multiplyToRef(Ks.c.RotationAxis(fs.upVector, Qs), ss._RigCamTransformMatrix), Ks.c.TranslationToRef(Ts.x, Ts.y, Ts.z, ss._TargetTransformMatrix), ss._RigCamTransformMatrix.multiplyToRef(ss._TargetTransformMatrix, ss._RigCamTransformMatrix), Ks.m.TransformCoordinatesToRef(this.position, ss._RigCamTransformMatrix, fs.position), fs.setTarget(Ts)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Hs[Symbol.metadata] ?? null) : void 0;
          Qs = [(0, ws.J)()], fs = [(0, ws.F)()], vs = [(0, ws.J)()], Us = [(0, ws.y)("lockedTargetId")], (0, Ts.i)(null, null, Qs, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: ss => "updateUpVectorFromRotation" in ss,
              get: ss => ss.updateUpVectorFromRotation,
              set: (ss, Qs) => {
                ss.updateUpVectorFromRotation = Qs
              }
            },
            metadata: Ds
          }, As, Ms), (0, Ts.i)(null, null, fs, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: ss => "rotation" in ss,
              get: ss => ss.rotation,
              set: (ss, Qs) => {
                ss.rotation = Qs
              }
            },
            metadata: Ds
          }, ys, es), (0, Ts.i)(null, null, vs, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: ss => "speed" in ss,
              get: ss => ss.speed,
              set: (ss, Qs) => {
                ss.speed = Qs
              }
            },
            metadata: Ds
          }, ns, Ns), (0, Ts.i)(null, null, Us, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: ss => "lockedTarget" in ss,
              get: ss => ss.lockedTarget,
              set: (ss, Qs) => {
                ss.lockedTarget = Qs
              }
            },
            metadata: Ds
          }, cs, Gs), Ds && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ds
          })
        })(), ss._RigCamTransformMatrix = new Ks.c, ss._TargetTransformMatrix = new Ks.c, ss._TargetFocalPoint = new Ks.m, ss
      })(),
      Ms = !1;

    function ys() {
      Ms || (Ms = !0, vs.b.AddNodeConstructor("TargetCamera", ((ss, Qs) => () => new As(ss, Ks.m.Zero(), Qs))))
    }
  },
  42358: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(42294);
    let ws = !1;

    function Ds() {
      ws || (ws = !0, Ts.c.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, Ts.c.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, Ts.c.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, Ts.c.prototype.getAspectRatio = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = ss.viewport;
        return this.getRenderWidth(Qs) * fs.width / (this.getRenderHeight(Qs) * fs.height)
      }, Ts.c.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, Ts.c.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  42434: (ss, Qs, fs) => {
    var Ts = fs(42294),
      ws = fs(42441);
    let Ds = !1;
    Ds || (Ds = !0, (0, ws.o)(), Ts.c.prototype._loadFileAsync = async function(ss, Qs, fs) {
      return await new Promise(((Ts, ws) => {
        this._loadFile(ss, (ss => {
          Ts(ss)
        }), void 0, Qs, fs, ((ss, Qs) => {
          ws(Qs)
        }))
      }))
    })
  },
  42428: (ss, Qs, fs) => {
    (0, fs(42360).b)()
  },
  42360: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds
    });
    var Ts = fs(42294);
    let ws = !1;

    function Ds() {
      ws || (ws = !0, Ts.c.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, Ts.c.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, Ts.c.prototype.createRenderPassId = function(ss) {
        const Qs = ++Ts.c._RenderPassIdCounter;
        return this._renderPassNames[Qs] = ss ?? "NONAME", Qs
      }, Ts.c.prototype.releaseRenderPassId = function(ss) {
        this._renderPassNames[ss] = void 0;
        for (let Qs = 0; Qs < this.scenes.length; ++Qs) {
          const fs = this.scenes[Qs];
          for (let Qs = 0; Qs < fs.meshes.length; ++Qs) {
            const Ts = fs.meshes[Qs];
            if (Ts._releaseRenderPassId(ss), Ts.Zk)
              for (let Qs = 0; Qs < Ts.Zk.length; ++Qs) {
                Ts.Zk[Qs]._removeDrawWrapper(ss)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(ss)
      })
    }
  },
  42478: (ss, Qs, fs) => {
    var Ts = fs(42481),
      ws = fs(42294);
    let Ds = !1;
    Ds || (Ds = !0, ws.c.GetCompatibleTextureLoader = Ts.b)
  },
  42364: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(42244);
    let ws = !1;

    function Ds() {
      ws || (ws = !0, Ts.ThinEngine.prototype.setAlphaMode = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[fs] === ss) {
          if (!Qs) {
            const Qs = 0 === ss;
            this.depthCullingState.depthMask !== Qs && (this.depthCullingState.depthMask = Qs)
          }
          return
        }
        const Ts = 0 === ss;
        this._alphaState.setAlphaBlend(!Ts, fs), this._alphaState.setAlphaMode(ss, fs), Qs || (this.depthCullingState.depthMask = Ts), this._alphaMode[fs] = ss
      })
    }
  },
  42375: (ss, Qs, fs) => {
    var Ts = fs(42234),
      ws = fs(40759),
      Ds = fs(42244),
      Ks = fs(42377),
      ls = fs(42341);
    class Fs extends Ks.d {
      setDepthStencilTexture(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(ss, Qs), !ss) return;
        const fs = this._engine,
          Ts = this._context,
          ws = ss._hardwareTexture;
        if (ws && ss._autoMSAAManagement && this._MSAAFramebuffer) {
          const Qs = fs._currentFramebuffer;
          fs._bindUnboundFramebuffer(this._MSAAFramebuffer), Ts.framebufferRenderbuffer(Ts.FRAMEBUFFER, (0, ls.c)(ss.format) ? Ts.DEPTH_STENCIL_ATTACHMENT : Ts.DEPTH_ATTACHMENT, Ts.RENDERBUFFER, ws.getMSAARenderBuffer()), fs._bindUnboundFramebuffer(Qs)
        }
      }
      constructor(ss, Qs, fs, Ts, ws) {
        super(ss, Qs, fs, Ts), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = ws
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
          Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ds = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const ss = this._engine,
            Qs = ss._currentFramebuffer,
            fs = this._context;
          ss._bindUnboundFramebuffer(this._framebuffer), fs.framebufferRenderbuffer(fs.FRAMEBUFFER, fs.DEPTH_STENCIL_ATTACHMENT, fs.RENDERBUFFER, null), fs.framebufferRenderbuffer(fs.FRAMEBUFFER, fs.DEPTH_ATTACHMENT, fs.RENDERBUFFER, null), fs.framebufferRenderbuffer(fs.FRAMEBUFFER, fs.STENCIL_ATTACHMENT, fs.RENDERBUFFER, null), ss._bindUnboundFramebuffer(Qs), fs.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(ss, Qs, fs, Ts, ws, Ds)
      }
      shareDepth(ss) {
        super.shareDepth(ss);
        const Qs = this._context,
          fs = this._depthStencilBuffer,
          Ts = ss._MSAAFramebuffer || ss._framebuffer,
          ws = this._engine;
        ss._depthStencilBuffer && ss._depthStencilBuffer !== fs && Qs.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = fs;
        const Ds = ss._generateStencilBuffer ? Qs.DEPTH_STENCIL_ATTACHMENT : Qs.DEPTH_ATTACHMENT;
        ws._bindUnboundFramebuffer(Ts), Qs.framebufferRenderbuffer(Qs.FRAMEBUFFER, Ds, Qs.RENDERBUFFER, fs), ws._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ws = ss._hardwareTexture;
        if (!ws) return;
        const Ds = this._framebuffer,
          Ks = this._engine,
          ls = Ks._currentFramebuffer;
        let Fs;
        if (Ks._bindUnboundFramebuffer(Ds), Ks.DA > 1) {
          const Ds = this._context;
          Fs = Ds["COLOR_ATTACHMENT" + Qs], ss.is2DArray || ss.is3D ? (fs = fs ?? this.layerIndices?.[Qs] ?? 0, Ds.framebufferTextureLayer(Ds.FRAMEBUFFER, Fs, ws.underlyingResource, Ts, fs)) : ss.isCube ? (fs = fs ?? this.faceIndices?.[Qs] ?? 0, Ds.framebufferTexture2D(Ds.FRAMEBUFFER, Fs, Ds.TEXTURE_CUBE_MAP_POSITIVE_X + fs, ws.underlyingResource, Ts)) : Ds.framebufferTexture2D(Ds.FRAMEBUFFER, Fs, Ds.TEXTURE_2D, ws.underlyingResource, Ts)
        } else {
          const ss = this._context;
          Fs = ss["COLOR_ATTACHMENT" + Qs + "_WEBGL"];
          const Ds = void 0 !== fs ? ss.TEXTURE_CUBE_MAP_POSITIVE_X + fs : ss.TEXTURE_2D;
          ss.framebufferTexture2D(ss.FRAMEBUFFER, Fs, Ds, ws.underlyingResource, Ts)
        }
        if (ss._autoMSAAManagement && this._MSAAFramebuffer) {
          const ss = this._context;
          Ks._bindUnboundFramebuffer(this._MSAAFramebuffer), ss.framebufferRenderbuffer(ss.FRAMEBUFFER, Fs, ss.RENDERBUFFER, ws.getMSAARenderBuffer())
        }
        Ks._bindUnboundFramebuffer(ls)
      }
      setTexture(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(ss, Qs, fs), this._bindTextureRenderTarget(ss, Qs)
      }
      setLayerAndFaceIndices(ss, Qs) {
        if (super.setLayerAndFaceIndices(ss, Qs), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const fs = this._attachments?.length ?? this.textures.length;
        for (let Ts = 0; Ts < fs; Ts++) {
          const ss = this.textures[Ts];
          ss && (ss.is2DArray || ss.is3D ? this._bindTextureRenderTarget(ss, Ts, this.layerIndices[Ts]) : ss.isCube ? this._bindTextureRenderTarget(ss, Ts, this.faceIndices[Ts]) : this._bindTextureRenderTarget(ss, Ts))
        }
      }
      setLayerAndFaceIndex() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(ss, Qs, fs), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const Ts = this.textures[ss];
        Ts.is2DArray || Ts.is3D ? this._bindTextureRenderTarget(this.textures[ss], ss, this.layerIndices[ss]) : Ts.isCube && this._bindTextureRenderTarget(this.textures[ss], ss, this.faceIndices[ss])
      }
      resolveMSAATextures() {
        const ss = this._engine,
          Qs = ss._currentFramebuffer;
        ss._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), ss._bindUnboundFramebuffer(Qs)
      }
      dispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const Qs = this._context;
        ss || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (Qs.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (Qs.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (Qs.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(ss)
      }
    }
    let vs = !1;
    vs || (vs = !0, Ds.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(ss, Qs, fs) {
      const Ts = new Fs(ss, Qs, fs, this, this._gl);
      return this._renderTargetWrapperCache.push(Ts), Ts
    }, Ds.ThinEngine.prototype.createRenderTargetTexture = function(ss, Qs) {
      const fs = this._createHardwareRenderTargetWrapper(!1, !1, ss);
      let Ts, ws, Ds = !0,
        Ks = !1,
        ls = !1,
        Fs = 1;
      void 0 !== Qs && "object" === typeof Qs && (Ds = Qs.generateDepthBuffer ?? !0, Ks = !!Qs.generateStencilBuffer, ls = !!Qs.noColorAttachment, Ts = Qs.colorAttachment, Fs = Qs.samples ?? 1, ws = Qs.label);
      const vs = Ts || (ls ? null : this._createInternalTexture(ss, Qs, !0, 5)),
        Us = ss.width || ss,
        Hs = ss.height || ss,
        as = this._currentFramebuffer,
        Bs = this._gl,
        Os = Bs.createFramebuffer();
      if (this._bindUnboundFramebuffer(Os), fs._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ks, Ds, Us, Hs), !vs || vs.is2DArray || vs.is3D || Bs.framebufferTexture2D(Bs.FRAMEBUFFER, Bs.COLOR_ATTACHMENT0, Bs.TEXTURE_2D, vs._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(as), fs.label = ws ?? "RenderTargetWrapper", fs._framebuffer = Os, fs._generateDepthBuffer = Ds, fs._generateStencilBuffer = Ks, fs.setTextures(vs), Ts) {
        if (fs._samples = Ts.samples, Ts.samples > 1) {
          const ss = Ts._hardwareTexture.getMSAARenderBuffer(0);
          fs._MSAAFramebuffer = Bs.createFramebuffer(), this._bindUnboundFramebuffer(fs._MSAAFramebuffer), Bs.framebufferRenderbuffer(Bs.FRAMEBUFFER, Bs.COLOR_ATTACHMENT0, Bs.RENDERBUFFER, ss), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(fs, Fs);
      return fs
    }, Ds.ThinEngine.prototype._createDepthStencilTexture = function(ss, Qs, fs) {
      const Ds = this._gl,
        Ks = ss.layers || 0,
        Fs = ss.depth || 0;
      let vs = Ds.TEXTURE_2D;
      0 !== Ks ? vs = Ds.TEXTURE_2D_ARRAY : 0 !== Fs && (vs = Ds.TEXTURE_3D);
      const Us = new Ts.c(this, 12);
      if (Us.label = Qs.label, !this._caps.depthTextureExtension) return ws.e.Error("Depth texture is not supported by your browser or hardware."), Us;
      const Hs = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...Qs
      };
      if (this._bindTextureDirectly(vs, Us, !0), this._setupDepthStencilTexture(Us, ss, 0 !== Hs.comparisonFunction && Hs.bilinearFiltering, Hs.comparisonFunction, Hs.samples), void 0 !== Hs.depthTextureFormat) {
        if (15 !== Hs.depthTextureFormat && 16 !== Hs.depthTextureFormat && 17 !== Hs.depthTextureFormat && 13 !== Hs.depthTextureFormat && 14 !== Hs.depthTextureFormat && 18 !== Hs.depthTextureFormat) return ws.e.Error(`Depth texture ${Hs.depthTextureFormat} format is not supported.`), Us;
        Us.format = Hs.depthTextureFormat
      } else Us.format = Hs.generateStencil ? 13 : 16;
      const as = (0, ls.c)(Us.format),
        Bs = this._getWebGLTextureTypeFromDepthTextureFormat(Us.format),
        Os = as ? Ds.DEPTH_STENCIL : Ds.DEPTH_COMPONENT,
        As = this._getInternalFormatFromDepthTextureFormat(Us.format, !0, as);
      return Us.is2DArray ? Ds.texImage3D(vs, 0, As, Us.width, Us.height, Ks, 0, Os, Bs, null) : Us.is3D ? Ds.texImage3D(vs, 0, As, Us.width, Us.height, Fs, 0, Os, Bs, null) : Ds.texImage2D(vs, 0, As, Us.width, Us.height, 0, Os, Bs, null), this._bindTextureDirectly(vs, null), this._internalTexturesCache.push(Us), fs._depthStencilBuffer && (Ds.deleteRenderbuffer(fs._depthStencilBuffer), fs._depthStencilBuffer = null), this._bindUnboundFramebuffer(fs._MSAAFramebuffer ?? fs._framebuffer), fs._generateStencilBuffer = as, fs._depthStencilTextureWithStencil = as, fs._depthStencilBuffer = this._setupFramebufferDepthAttachments(fs._generateStencilBuffer, fs._generateDepthBuffer, fs.width, fs.height, fs.samples, Us.format), this._bindUnboundFramebuffer(null), Us
    }, Ds.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(ss, Qs) {
      if (this.DA < 2 || !ss) return 1;
      if (ss.samples === Qs) return Qs;
      const fs = this._gl;
      Qs = Math.min(Qs, this.getCaps().maxMSAASamples), ss._depthStencilBuffer && (fs.deleteRenderbuffer(ss._depthStencilBuffer), ss._depthStencilBuffer = null), ss._MSAAFramebuffer && (fs.deleteFramebuffer(ss._MSAAFramebuffer), ss._MSAAFramebuffer = null);
      const Ts = ss.texture?._hardwareTexture;
      if (Ts?.releaseMSAARenderBuffers(), ss.texture && Qs > 1 && "function" === typeof fs.renderbufferStorageMultisample) {
        const ws = fs.createFramebuffer();
        if (!ws) throw new Error("Unable to create multi sampled framebuffer");
        ss._MSAAFramebuffer = ws, this._bindUnboundFramebuffer(ss._MSAAFramebuffer);
        const Ds = this._createRenderBuffer(ss.texture.width, ss.texture.height, Qs, -1, this._getRGBABufferInternalSizedFormat(ss.texture.type, ss.texture.format, ss.texture._useSRGBBuffer), fs.COLOR_ATTACHMENT0, !1);
        if (!Ds) throw new Error("Unable to create multi sampled framebuffer");
        Ts?.addMSAARenderBuffer(Ds)
      }
      this._bindUnboundFramebuffer(ss._MSAAFramebuffer ?? ss._framebuffer), ss.texture && (ss.texture.samples = Qs), ss._samples = Qs;
      const ws = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
      return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, Qs, ws), this._bindUnboundFramebuffer(null), Qs
    }, Ds.ThinEngine.prototype._setupDepthStencilTexture = function(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const Ds = Qs.width ?? Qs,
        Ks = Qs.height ?? Qs,
        ls = Qs.layers || 0,
        Fs = Qs.depth || 0;
      ss.baseWidth = Ds, ss.baseHeight = Ks, ss.width = Ds, ss.height = Ks, ss.is2DArray = ls > 0, ss.depth = ls || Fs, ss.isReady = !0, ss.samples = ws, ss.generateMipMaps = !1, ss.samplingMode = fs ? 2 : 1, ss.type = 0, ss._comparisonFunction = Ts;
      const vs = this._gl,
        Us = this._getTextureTarget(ss),
        Hs = this._getSamplingParameters(ss.samplingMode, !1);
      vs.texParameteri(Us, vs.TEXTURE_MAG_FILTER, Hs.mag), vs.texParameteri(Us, vs.TEXTURE_MIN_FILTER, Hs.min), vs.texParameteri(Us, vs.TEXTURE_WRAP_S, vs.CLAMP_TO_EDGE), vs.texParameteri(Us, vs.TEXTURE_WRAP_T, vs.CLAMP_TO_EDGE), this.DA > 1 && (0 === Ts ? (vs.texParameteri(Us, vs.TEXTURE_COMPARE_FUNC, 515), vs.texParameteri(Us, vs.TEXTURE_COMPARE_MODE, vs.NONE)) : (vs.texParameteri(Us, vs.TEXTURE_COMPARE_FUNC, Ts), vs.texParameteri(Us, vs.TEXTURE_COMPARE_MODE, vs.COMPARE_REF_TO_TEXTURE)))
    })
  },
  42227: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts.b
    });
    var Ts = fs(42229);
    (0, fs(42364).d)();
    var ws = fs(42244);
    let Ds = !1;
    ! function() {
      if (Ds) return;
      Ds = !0;
      const ss = new WeakMap,
        Qs = new WeakMap,
        fs = new WeakMap,
        Ts = new WeakMap;
      ws.ThinEngine.prototype.getAlphaToCoverage = function() {
        return ss.get(this) ?? !1
      }, ws.ThinEngine.prototype.setAlphaToCoverage = function(fs) {
        (ss.get(this) !== fs || this._gl && Qs.get(this) !== this._gl) && (ss.set(this, fs), this._gl && (fs ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), Qs.set(this, this._gl)))
      }, Object.defineProperty(ws.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (Ts.get(this) !== this._gl && (fs.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), Ts.set(this, this._gl)), fs.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var Ks = fs(42234),
      ls = fs(40759),
      Fs = fs(42326);
    let vs = !1;
    ! function() {
      function ss(ss, Qs, fs, Ts) {
        let ws, Ds = 1;
        1 === Ts ? ws = new Float32Array(Qs * fs * 4) : 2 === Ts ? (ws = new Uint16Array(Qs * fs * 4), Ds = 15360) : ws = 7 === Ts ? new Uint32Array(Qs * fs * 4) : new Uint8Array(Qs * fs * 4);
        for (let Ks = 0; Ks < Qs; Ks++)
          for (let Ts = 0; Ts < fs; Ts++) {
            const fs = 3 * (Ts * Qs + Ks),
              ls = 4 * (Ts * Qs + Ks);
            ws[ls + 0] = ss[fs + 0], ws[ls + 1] = ss[fs + 1], ws[ls + 2] = ss[fs + 2], ws[ls + 3] = Ds
          }
        return ws
      }

      function Qs(ss) {
        return function(Qs, fs, Ts, ws, Ds, ls, Fs, vs) {
          let Us = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Hs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const as = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            Bs = ss ? 10 : 11,
            Os = new Ks.c(this, Bs);
          Os.baseWidth = fs, Os.baseHeight = Ts, Os.baseDepth = ws, Os.width = fs, Os.height = Ts, Os.depth = ws, Os.format = Ds, Os.type = Hs, Os.generateMipMaps = ls, Os.samplingMode = vs, ss ? Os.is3D = !0 : Os.is2DArray = !0, this._doNotHandleContextLost || (Os._bufferView = Qs), ss ? this.updateRawTexture3D(Os, Qs, Ds, Fs, Us, Hs) : this.updateRawTexture2DArray(Os, Qs, Ds, Fs, Us, Hs), this._bindTextureDirectly(as, Os, !0);
          const As = this._getSamplingParameters(vs, ls);
          return this._gl.texParameteri(as, this._gl.TEXTURE_MAG_FILTER, As.mag), this._gl.texParameteri(as, this._gl.TEXTURE_MIN_FILTER, As.min), ls && this._gl.generateMipmap(as), this._bindTextureDirectly(as, null), this._internalTexturesCache.push(Os), Os
        }
      }

      function fs(ss) {
        return function(Qs, fs, Ts, ws) {
          let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const ls = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            Fs = this._getWebGLTextureType(Ks),
            vs = this._getInternalFormat(Ts),
            Us = this._getRGBABufferInternalSizedFormat(Ks, Ts);
          this._bindTextureDirectly(ls, Qs, !0), this._unpackFlipY(void 0 === ws || !!ws), this._doNotHandleContextLost || (Qs._bufferView = fs, Qs.format = Ts, Qs.invertY = ws, Qs._compression = Ds), Qs.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Ds && fs ? this._gl.compressedTexImage3D(ls, 0, this.getCaps().s3tc[Ds], Qs.width, Qs.height, Qs.depth, 0, fs) : this._gl.texImage3D(ls, 0, Us, Qs.width, Qs.height, Qs.depth, 0, vs, Fs, fs), Qs.generateMipMaps && this._gl.generateMipmap(ls), this._bindTextureDirectly(ls, null), Qs.isReady = !0
        }
      }
      vs || (vs = !0, ws.ThinEngine.prototype.updateRawTexture = function(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!ss) return;
        const ls = this._getRGBABufferInternalSizedFormat(Ds, fs, Ks),
          Fs = this._getInternalFormat(fs),
          vs = this._getWebGLTextureType(Ds);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === Ts || !!Ts), this._doNotHandleContextLost || (ss._bufferView = Qs, ss.format = fs, ss.type = Ds, ss.invertY = Ts, ss._compression = ws), ss.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), ws && Qs ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[ws], ss.width, ss.height, 0, Qs) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, ls, ss.width, ss.height, 0, Fs, vs, Qs), ss.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), ss.isReady = !0
      }, ws.ThinEngine.prototype.createRawTexture = function(ss, Qs, fs, Ts, ws, Ds, ls) {
        let Fs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Us = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Hs = new Ks.c(this, 3);
        Hs.baseWidth = Qs, Hs.baseHeight = fs, Hs.width = Qs, Hs.height = fs, Hs.format = Ts, Hs.generateMipMaps = ws, Hs.samplingMode = ls, Hs.invertY = Ds, Hs._compression = Fs, Hs.type = vs, Hs._useSRGBBuffer = this._getUseSRGBBuffer(Us, !ws), this._doNotHandleContextLost || (Hs._bufferView = ss), this.updateRawTexture(Hs, ss, Ts, Ds, Fs, vs, Hs._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, Hs, !0);
        const as = this._getSamplingParameters(ls, ws);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, as.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, as.min), ws && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(Hs), Hs
      }, ws.ThinEngine.prototype.createRawCubeTexture = function(ss, Qs, fs, Ts, ws, Ds, vs) {
        let Us = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const Hs = this._gl,
          as = new Ks.c(this, 8);
        as.isCube = !0, as.format = fs, as.type = Ts, this._doNotHandleContextLost || (as._bufferViewArray = ss);
        const Bs = this._getWebGLTextureType(Ts);
        let Os = this._getInternalFormat(fs);
        Os === Hs.RGB && (Os = Hs.RGBA), Bs !== Hs.FLOAT || this._caps.textureFloatLinearFiltering ? Bs !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? Bs !== Hs.FLOAT || this._caps.textureFloatRender ? Bs !== Hs.HALF_FLOAT || this._caps.colorBufferFloat || (ws = !1, ls.e.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (ws = !1, ls.e.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (ws = !1, vs = 1, ls.e.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (ws = !1, vs = 1, ls.e.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const As = Qs,
          Ms = As;
        as.width = As, as.height = Ms, as.invertY = Ds, as._compression = Us;
        if (!this.needPOTTextures || (0, Fs.f)(as.width) && (0, Fs.f)(as.height) || (ws = !1), ss) this.updateRawCubeTexture(as, ss, fs, Ts, Ds, Us);
        else {
          const ss = this._getRGBABufferInternalSizedFormat(Ts),
            Qs = 0;
          this._bindTextureDirectly(Hs.TEXTURE_CUBE_MAP, as, !0);
          for (let fs = 0; fs < 6; fs++) Us ? Hs.compressedTexImage2D(Hs.TEXTURE_CUBE_MAP_POSITIVE_X + fs, Qs, this.getCaps().s3tc[Us], as.width, as.height, 0, void 0) : Hs.texImage2D(Hs.TEXTURE_CUBE_MAP_POSITIVE_X + fs, Qs, ss, as.width, as.height, 0, Os, Bs, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, as, !0), ss && ws && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const ys = this._getSamplingParameters(vs, ws);
        return Hs.texParameteri(Hs.TEXTURE_CUBE_MAP, Hs.TEXTURE_MAG_FILTER, ys.mag), Hs.texParameteri(Hs.TEXTURE_CUBE_MAP, Hs.TEXTURE_MIN_FILTER, ys.min), Hs.texParameteri(Hs.TEXTURE_CUBE_MAP, Hs.TEXTURE_WRAP_S, Hs.CLAMP_TO_EDGE), Hs.texParameteri(Hs.TEXTURE_CUBE_MAP, Hs.TEXTURE_WRAP_T, Hs.CLAMP_TO_EDGE), this._bindTextureDirectly(Hs.TEXTURE_CUBE_MAP, null), as.generateMipMaps = ws, as.samplingMode = vs, as.isReady = !0, as
      }, ws.ThinEngine.prototype.updateRawCubeTexture = function(Qs, fs, Ts, ws, Ds) {
        let Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          ls = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        Qs._bufferViewArray = fs, Qs.format = Ts, Qs.type = ws, Qs.invertY = Ds, Qs._compression = Ks;
        const vs = this._gl,
          Us = this._getWebGLTextureType(ws);
        let Hs = this._getInternalFormat(Ts);
        const as = this._getRGBABufferInternalSizedFormat(ws);
        let Bs = !1;
        Hs === vs.RGB && (Hs = vs.RGBA, Bs = !0), this._bindTextureDirectly(vs.TEXTURE_CUBE_MAP, Qs, !0), this._unpackFlipY(void 0 === Ds || !!Ds), Qs.width % 4 !== 0 && vs.pixelStorei(vs.UNPACK_ALIGNMENT, 1);
        for (let Fs = 0; Fs < 6; Fs++) {
          let Ts = fs[Fs];
          Ks ? vs.compressedTexImage2D(vs.TEXTURE_CUBE_MAP_POSITIVE_X + Fs, ls, this.getCaps().s3tc[Ks], Qs.width, Qs.height, 0, Ts) : (Bs && (Ts = ss(Ts, Qs.width, Qs.height, ws)), vs.texImage2D(vs.TEXTURE_CUBE_MAP_POSITIVE_X + Fs, ls, as, Qs.width, Qs.height, 0, Hs, Us, Ts))
        }(!this.needPOTTextures || (0, Fs.f)(Qs.width) && (0, Fs.f)(Qs.height)) && Qs.generateMipMaps && 0 === ls && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Qs.isReady = !0
      }, ws.ThinEngine.prototype.createRawCubeTextureFromUrl = function(Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        let vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Us = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Hs = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          as = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Bs = this._gl,
          Os = this.createRawCubeTexture(null, Ts, ws, Ds, !Ks, as, Hs, null);
        fs?.addPendingData(Os), Os.url = Qs, Os.isReady = !1, this._internalTexturesCache.push(Os);
        const As = (ss, Qs) => {
            fs?.removePendingData(Os), Us && Us(ss ? ss.status + " " + ss.statusText : "Failed to parse texture data", Qs)
          },
          Ms = async Qs => {
            if (!Os._hardwareTexture) return;
            const Ts = ls(Qs);
            if (!Ts) return;
            const Ks = Ts instanceof Promise ? await Ts : Ts,
              Us = Os.width;
            if (Fs) {
              const Qs = this._getWebGLTextureType(Ds);
              let fs = this._getInternalFormat(ws);
              const Ts = this._getRGBABufferInternalSizedFormat(Ds);
              let ls = !1;
              fs === Bs.RGB && (fs = Bs.RGBA, ls = !0), this._bindTextureDirectly(Bs.TEXTURE_CUBE_MAP, Os, !0), this._unpackFlipY(!1);
              const vs = Fs(Ks);
              for (let ws = 0; ws < vs.length; ws++) {
                const Ks = Us >> ws;
                for (let Fs = 0; Fs < 6; Fs++) {
                  let Us = vs[ws][Fs];
                  ls && (Us = ss(Us, Ks, Ks, Ds)), Bs.texImage2D(Fs, ws, Ts, Ks, Ks, 0, fs, Qs, Us)
                }
              }
              this._bindTextureDirectly(Bs.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(Os, Ks, ws, Ds, as);
            Os.isReady = !0, fs?.removePendingData(Os), Os.onLoadedObservable.notifyObservers(Os), Os.onLoadedObservable.clear(), vs && vs()
          };
        return this._loadFile(Qs, (ss => {
          Ms(ss).catch((ss => {
            As(void 0, ss)
          }))
        }), void 0, fs?.offlineProvider, !0, As), Os
      }, ws.ThinEngine.prototype.createRawTexture2DArray = Qs(!1), ws.ThinEngine.prototype.createRawTexture3D = Qs(!0), ws.ThinEngine.prototype.updateRawTexture2DArray = fs(!1), ws.ThinEngine.prototype.updateRawTexture3D = fs(!0))
    }();
    var Us = fs(42277);
    let Hs = !1;
    Hs || (Hs = !0, ws.ThinEngine.prototype._readTexturePixelsSync = function(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ks = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        ls = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        vs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const Hs = this._gl;
      if (!Hs) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const ss = Hs.createFramebuffer();
        if (!ss) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = ss
      }
      Hs.bindFramebuffer(Hs.FRAMEBUFFER, this._dummyFramebuffer), Ts > -1 && (ss.is2DArray || ss.is3D) ? Hs.framebufferTextureLayer(Hs.FRAMEBUFFER, Hs.COLOR_ATTACHMENT0, ss._hardwareTexture?.underlyingResource, ws, Ts) : Ts > -1 ? Hs.framebufferTexture2D(Hs.FRAMEBUFFER, Hs.COLOR_ATTACHMENT0, Hs.TEXTURE_CUBE_MAP_POSITIVE_X + Ts, ss._hardwareTexture?.underlyingResource, ws) : Hs.framebufferTexture2D(Hs.FRAMEBUFFER, Hs.COLOR_ATTACHMENT0, Hs.TEXTURE_2D, ss._hardwareTexture?.underlyingResource, ws);
      let as = void 0 !== ss.type ? this._getWebGLTextureType(ss.type) : Hs.UNSIGNED_BYTE;
      return ls ? Ds || (Ds = (0, Us.l)(ss.type, 4 * Qs * fs)) : as === Hs.UNSIGNED_BYTE ? (Ds || (Ds = new Uint8Array(4 * Qs * fs)), as = Hs.UNSIGNED_BYTE) : (Ds || (Ds = new Float32Array(4 * Qs * fs)), as = Hs.FLOAT), Ks && this.flushFramebuffer(), Hs.readPixels(Fs, vs, Qs, fs, Hs.RGBA, as, Ds), Hs.bindFramebuffer(Hs.FRAMEBUFFER, this._currentFramebuffer), Ds
    }, ws.ThinEngine.prototype._readTexturePixels = function(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ks = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        ls = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        vs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs))
    }), (0, fs(42373).e)();
    let as = !1;
    as || (as = !0, ws.ThinEngine.prototype._createDepthStencilCubeTexture = function(ss, Qs) {
      const fs = new Ks.c(this, 12);
      if (fs.isCube = !0, 1 === this.DA) return ls.e.Error("Depth cube texture is not supported by WebGL 1."), fs;
      const Ts = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...Qs
        },
        ws = this._gl;
      this._bindTextureDirectly(ws.TEXTURE_CUBE_MAP, fs, !0), this._setupDepthStencilTexture(fs, ss, Ts.bilinearFiltering, Ts.comparisonFunction);
      for (let Ds = 0; Ds < 6; Ds++) Ts.generateStencil ? ws.texImage2D(ws.TEXTURE_CUBE_MAP_POSITIVE_X + Ds, 0, ws.DEPTH24_STENCIL8, ss, ss, 0, ws.DEPTH_STENCIL, ws.UNSIGNED_INT_24_8, null) : ws.texImage2D(ws.TEXTURE_CUBE_MAP_POSITIVE_X + Ds, 0, ws.DEPTH_COMPONENT24, ss, ss, 0, ws.DEPTH_COMPONENT, ws.UNSIGNED_INT, null);
      return this._bindTextureDirectly(ws.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(fs), fs
    }, ws.ThinEngine.prototype._setCubeMapTextureParams = function(ss, Qs, fs) {
      const Ts = this._gl;
      Ts.texParameteri(Ts.TEXTURE_CUBE_MAP, Ts.TEXTURE_MAG_FILTER, Ts.LINEAR), Ts.texParameteri(Ts.TEXTURE_CUBE_MAP, Ts.TEXTURE_MIN_FILTER, Qs ? Ts.LINEAR_MIPMAP_LINEAR : Ts.LINEAR), Ts.texParameteri(Ts.TEXTURE_CUBE_MAP, Ts.TEXTURE_WRAP_S, Ts.CLAMP_TO_EDGE), Ts.texParameteri(Ts.TEXTURE_CUBE_MAP, Ts.TEXTURE_WRAP_T, Ts.CLAMP_TO_EDGE), ss.samplingMode = Qs ? 3 : 2, Qs && this.getCaps().textureMaxLevel && void 0 !== fs && fs > 0 && (Ts.texParameteri(Ts.TEXTURE_CUBE_MAP, Ts.TEXTURE_MAX_LEVEL, fs), ss._maxLodLevel = fs), this._bindTextureDirectly(Ts.TEXTURE_CUBE_MAP, null)
    }, ws.ThinEngine.prototype.createCubeTexture = function(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ks = arguments.length > 6 ? arguments[6] : void 0,
        vs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Us = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Hs = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        as = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        Bs = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        Os = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        As = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const Ms = this._gl;
      return this.createCubeTextureBase(ss, Qs, fs, !!Ts, ws, Ds, Ks, vs, Us, Hs, as, Bs, (ss => this._bindTextureDirectly(Ms.TEXTURE_CUBE_MAP, ss, !0)), ((ss, Qs) => {
        const fs = this.needPOTTextures ? (0, Fs.e)(Qs[0].width, this._caps.maxCubemapTextureSize) : Qs[0].width,
          Ds = fs,
          vs = [Ms.TEXTURE_CUBE_MAP_POSITIVE_X, Ms.TEXTURE_CUBE_MAP_POSITIVE_Y, Ms.TEXTURE_CUBE_MAP_POSITIVE_Z, Ms.TEXTURE_CUBE_MAP_NEGATIVE_X, Ms.TEXTURE_CUBE_MAP_NEGATIVE_Y, Ms.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(Ms.TEXTURE_CUBE_MAP, ss, !0), this._unpackFlipY(!1);
        const Us = Ks ? this._getInternalFormat(Ks, ss._useSRGBBuffer) : ss._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : Ms.RGBA;
        let Hs = Ks ? this._getInternalFormat(Ks) : Ms.RGBA;
        ss._useSRGBBuffer && 1 === this.DA && (Hs = Us);
        for (let Ts = 0; Ts < vs.length; Ts++)
          if (Qs[Ts].width !== fs || Qs[Ts].height !== Ds) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void ls.e.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = fs, this._workingCanvas.height = Ds, this._workingContext.drawImage(Qs[Ts], 0, 0, Qs[Ts].width, Qs[Ts].height, 0, 0, fs, Ds), Ms.texImage2D(vs[Ts], 0, Us, Hs, Ms.UNSIGNED_BYTE, this._workingCanvas)
          } else Ms.texImage2D(vs[Ts], 0, Us, Hs, Ms.UNSIGNED_BYTE, Qs[Ts]);
        Ts || Ms.generateMipmap(Ms.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(ss, !Ts), ss.width = fs, ss.height = Ds, ss.isReady = !0, Ks && (ss.format = Ks), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear(), ws && ws()
      }), !!Os, As)
    }, ws.ThinEngine.prototype.generateMipMapsForCubemap = function(ss) {
      let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss.generateMipMaps) {
        const fs = this._gl;
        this._bindTextureDirectly(fs.TEXTURE_CUBE_MAP, ss, !0), fs.generateMipmap(fs.TEXTURE_CUBE_MAP), Qs && this._bindTextureDirectly(fs.TEXTURE_CUBE_MAP, null)
      }
    });
    fs(42375);
    let Bs = !1;
    Bs || (Bs = !0, ws.ThinEngine.prototype.setDepthStencilTexture = function(ss, Qs, fs, Ts) {
      void 0 !== ss && (Qs && (this._boundUniforms[ss] = Qs), fs && fs.depthStencilTexture ? this._setTexture(ss, fs, !1, !0, Ts) : this._setTexture(ss, null, void 0, void 0, Ts))
    });
    let Os = !1;
    Os || (Os = !0, ws.ThinEngine.prototype.createRenderTargetCubeTexture = function(ss, Qs) {
      const fs = this._createHardwareRenderTargetWrapper(!1, !0, ss),
        Ts = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...Qs
        };
      Ts.generateStencilBuffer = Ts.generateDepthBuffer && Ts.generateStencilBuffer, (1 !== Ts.type || this._caps.textureFloatLinearFiltering) && (2 !== Ts.type || this._caps.textureHalfFloatLinearFiltering) || (Ts.samplingMode = 1);
      const ws = this._gl,
        Ds = new Ks.c(this, 5);
      this._bindTextureDirectly(ws.TEXTURE_CUBE_MAP, Ds, !0);
      const Fs = this._getSamplingParameters(Ts.samplingMode, Ts.generateMipMaps);
      1 !== Ts.type || this._caps.textureFloat || (Ts.type = 0, ls.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), ws.texParameteri(ws.TEXTURE_CUBE_MAP, ws.TEXTURE_MAG_FILTER, Fs.mag), ws.texParameteri(ws.TEXTURE_CUBE_MAP, ws.TEXTURE_MIN_FILTER, Fs.min), ws.texParameteri(ws.TEXTURE_CUBE_MAP, ws.TEXTURE_WRAP_S, ws.CLAMP_TO_EDGE), ws.texParameteri(ws.TEXTURE_CUBE_MAP, ws.TEXTURE_WRAP_T, ws.CLAMP_TO_EDGE);
      for (let Ks = 0; Ks < 6; Ks++) ws.texImage2D(ws.TEXTURE_CUBE_MAP_POSITIVE_X + Ks, 0, this._getRGBABufferInternalSizedFormat(Ts.type, Ts.format), ss, ss, 0, this._getInternalFormat(Ts.format), this._getWebGLTextureType(Ts.type), null);
      const vs = ws.createFramebuffer();
      return this._bindUnboundFramebuffer(vs), fs._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ts.generateStencilBuffer, Ts.generateDepthBuffer, ss, ss), Ts.generateMipMaps && ws.generateMipmap(ws.TEXTURE_CUBE_MAP), this._bindTextureDirectly(ws.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), fs._framebuffer = vs, fs._generateDepthBuffer = Ts.generateDepthBuffer, fs._generateStencilBuffer = Ts.generateStencilBuffer, Ds.width = ss, Ds.height = ss, Ds.isReady = !0, Ds.isCube = !0, Ds.samples = 1, Ds.generateMipMaps = Ts.generateMipMaps, Ds.samplingMode = Ts.samplingMode, Ds.type = Ts.type, Ds.format = Ts.format, this._internalTexturesCache.push(Ds), fs.setTextures(Ds), fs
    });
    var As = fs(42385),
      Ms = fs(42393);
    let ys = !1;
    ys || (ys = !0, ws.ThinEngine.prototype.createPrefilteredCubeTexture = function(ss, Qs, Ts, ws) {
      let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Fs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        vs = arguments.length > 6 ? arguments[6] : void 0,
        Us = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Hs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        as = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(ss, Qs, null, !1, (async ss => {
        if (!ss) return void(Ds && Ds(null));
        const Fs = ss.texture;
        if (Hs ? ss.info.sphericalPolynomial && (Fs._sphericalPolynomial = ss.info.sphericalPolynomial) : Fs._sphericalPolynomial = Fs._sphericalPolynomial ?? new As.d, Fs._source = 9, this.getCaps().textureLOD) return void(Ds && Ds(Fs));
        const vs = this._gl,
          Us = ss.width;
        if (!Us) return;
        const {
          DDSTools: as
        } = await fs.e(630).then((() => fs(54612))), Bs = [];
        for (let fs = 0; fs < 3; fs++) {
          const Ds = 1 - fs / 2,
            Hs = ws,
            Os = Math.log2(Us) * Ts + ws,
            As = Hs + (Os - Hs) * Ds,
            ys = Math.round(Math.min(Math.max(As, 0), Os)),
            es = new Ks.c(this, 2);
          if (es.type = Fs.type, es.format = Fs.format, es.width = Math.pow(2, Math.max(Math.log2(Us) - ys, 0)), es.height = es.width, es.isCube = !0, es._cachedWrapU = 0, es._cachedWrapV = 0, this._bindTextureDirectly(vs.TEXTURE_CUBE_MAP, es, !0), es.samplingMode = 2, vs.texParameteri(vs.TEXTURE_CUBE_MAP, vs.TEXTURE_MAG_FILTER, vs.LINEAR), vs.texParameteri(vs.TEXTURE_CUBE_MAP, vs.TEXTURE_MIN_FILTER, vs.LINEAR), vs.texParameteri(vs.TEXTURE_CUBE_MAP, vs.TEXTURE_WRAP_S, vs.CLAMP_TO_EDGE), vs.texParameteri(vs.TEXTURE_CUBE_MAP, vs.TEXTURE_WRAP_T, vs.CLAMP_TO_EDGE), ss.isDDS) {
            const Qs = ss.info,
              fs = ss.data;
            this._unpackFlipY(Qs.isCompressed), as.UploadDDSLevels(this, es, fs, Qs, !0, 6, ys)
          } else ls.e.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(vs.TEXTURE_CUBE_MAP, null);
          const ns = new Ms.d(Qs);
          ns._isCube = !0, ns._texture = es, es.isReady = !0, Bs.push(ns)
        }
        Fs._lodTextureHigh = Bs[2], Fs._lodTextureMid = Bs[1], Fs._lodTextureLow = Bs[0], Ds && Ds(Fs)
      }), Fs, vs, Us, Hs, Ts, ws, null, void 0, !1, as)
    });
    var es = fs(42315);
    let ns = !1;
    ns || (ns = !0, ws.ThinEngine.prototype.createUniformBuffer = function(ss, Qs) {
      const fs = this._gl.createBuffer();
      if (!fs) throw new Error("Unable to create uniform buffer");
      const Ts = new es.d(fs);
      return this.bindUniformBuffer(Ts), ss instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ss, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ss), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), Ts.references = 1, Ts
    }, ws.ThinEngine.prototype.createDynamicUniformBuffer = function(ss, Qs) {
      const fs = this._gl.createBuffer();
      if (!fs) throw new Error("Unable to create dynamic uniform buffer");
      const Ts = new es.d(fs);
      return this.bindUniformBuffer(Ts), ss instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ss, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ss), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), Ts.references = 1, Ts
    }, ws.ThinEngine.prototype.updateUniformBuffer = function(ss, Qs, fs, Ts) {
      this.bindUniformBuffer(ss), void 0 === fs && (fs = 0), void 0 === Ts ? Qs instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, fs, Qs) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, fs, new Float32Array(Qs)) : Qs instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, Qs.subarray(fs, fs + Ts)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(Qs).subarray(fs, fs + Ts)), this.bindUniformBuffer(null)
    }, ws.ThinEngine.prototype.bindUniformBuffer = function(ss) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, ss ? ss.underlyingResource : null)
    }, ws.ThinEngine.prototype.bindUniformBufferBase = function(ss, Qs, fs) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, Qs, ss ? ss.underlyingResource : null)
    }, ws.ThinEngine.prototype.bindUniformBlock = function(ss, Qs, fs) {
      const Ts = ss.program,
        ws = this._gl.getUniformBlockIndex(Ts, Qs);
      4294967295 !== ws && this._gl.uniformBlockBinding(Ts, ws, fs)
    });
    var Ns = fs(42271),
      cs = fs(42294);
    let Gs = !1;
    Gs || (Gs = !0, cs.c.prototype.displayLoadingUI = function() {
      if (!(0, Ns.k)()) return;
      const ss = this.loadingScreen;
      ss && ss.displayLoadingUI()
    }, cs.c.prototype.hideLoadingUI = function() {
      if (!(0, Ns.k)()) return;
      const ss = this._loadingScreen;
      ss && ss.hideLoadingUI()
    }, Object.defineProperty(cs.c.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = cs.c.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(ss) {
        this._loadingScreen = ss
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(cs.c.prototype, "loadingUIText", {
      set: function(ss) {
        this.loadingScreen.loadingUIText = ss
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(cs.c.prototype, "loadingUIBackgroundColor", {
      set: function(ss) {
        this.loadingScreen.loadingUIBackgroundColor = ss
      },
      enumerable: !0,
      configurable: !0
    })), (0, fs(42358).e)();
    let Cs = !1;
    Cs || (Cs = !0, cs.c.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, cs.c.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, cs.c.prototype.setDepthFunction = function(ss) {
      this._depthCullingState.depthFunc = ss
    }, cs.c.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, cs.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, cs.c.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, cs.c.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, cs.c.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, cs.c.prototype.setDepthWrite = function(ss) {
      this._depthCullingState.depthMask = ss
    }, cs.c.prototype.setAlphaConstants = function(ss, Qs, fs, Ts) {
      this._alphaState.setAlphaBlendConstants(ss, Qs, fs, Ts)
    }, cs.c.prototype.getAlphaMode = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[ss]
    }, cs.c.prototype.getAlphaEquation = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[ss]
    });
    let ks = !1;
    ks || (ks = !0, cs.c.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, cs.c.prototype.setStencilBuffer = function(ss) {
      this._stencilState.stencilTest = ss
    }, cs.c.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, cs.c.prototype.setStencilMask = function(ss) {
      this._stencilState.stencilMask = ss
    }, cs.c.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, cs.c.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, cs.c.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, cs.c.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, cs.c.prototype.setStencilFunction = function(ss) {
      this._stencilState.stencilFunc = ss
    }, cs.c.prototype.setStencilBackFunction = function(ss) {
      this._stencilState.stencilBackFunc = ss
    }, cs.c.prototype.setStencilFunctionReference = function(ss) {
      this._stencilState.stencilFuncRef = ss
    }, cs.c.prototype.setStencilFunctionMask = function(ss) {
      this._stencilState.stencilFuncMask = ss
    }, cs.c.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, cs.c.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, cs.c.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, cs.c.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, cs.c.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, cs.c.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, cs.c.prototype.setStencilOperationFail = function(ss) {
      this._stencilState.stencilOpStencilFail = ss
    }, cs.c.prototype.setStencilBackOperationFail = function(ss) {
      this._stencilState.stencilBackOpStencilFail = ss
    }, cs.c.prototype.setStencilOperationDepthFail = function(ss) {
      this._stencilState.stencilOpDepthFail = ss
    }, cs.c.prototype.setStencilBackOperationDepthFail = function(ss) {
      this._stencilState.stencilBackOpDepthFail = ss
    }, cs.c.prototype.setStencilOperationPass = function(ss) {
      this._stencilState.stencilOpStencilDepthPass = ss
    }, cs.c.prototype.setStencilBackOperationPass = function(ss) {
      this._stencilState.stencilBackOpStencilDepthPass = ss
    }, cs.c.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, cs.c.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    fs(42428);
    let hs = !1;
    hs || (hs = !0, cs.c.prototype.createDepthStencilTexture = function(ss, Qs, fs) {
      if (Qs.isCube) {
        const fs = ss.width || ss;
        return this._createDepthStencilCubeTexture(fs, Qs)
      }
      return this._createDepthStencilTexture(ss, Qs, fs)
    });
    fs(42434), fs(42478);
    let Zs = !1;
    Zs || (Zs = !0, ws.ThinEngine.prototype.enableScissor = function(ss, Qs, fs, Ts) {
      const ws = this._gl;
      ws.enable(ws.SCISSOR_TEST), ws.scissor(ss, Qs, fs, Ts)
    }, ws.ThinEngine.prototype.disableScissor = function() {
      const ss = this._gl;
      ss.disable(ss.SCISSOR_TEST)
    })
  },
  42229: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => cs
    });
    var Ts = fs(42234),
      ws = fs(39074),
      Ds = fs(42244),
      Ks = fs(42301);
    class ls {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new Fs(ss)
      }
      sampleFrame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks.d.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const Qs = ss - this._lastFrameTimeMs;
            this._rollingFrameTime.add(Qs)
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
    class Fs {
      constructor(ss) {
        this._samples = new Array(ss), this.reset()
      }
      add(ss) {
        let Qs;
        if (this.isSaturated()) {
          const ss = this._samples[this._pos];
          Qs = ss - this.average, this.average -= Qs / (this._sampleCount - 1), this._m2 -= Qs * (ss - this.average)
        } else this._sampleCount++;
        Qs = ss - this.average, this.average += Qs / this._sampleCount, this._m2 += Qs * (ss - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ss, this._pos++, this._pos %= this._samples.length
      }
      history(ss) {
        if (ss >= this._sampleCount || ss >= this._samples.length) return 0;
        const Qs = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(Qs - ss)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(ss) {
        const Qs = this._samples.length;
        return (ss % Qs + Qs) % Qs
      }
    }
    var vs = fs(42315),
      Us = fs(40759),
      Hs = fs(42334),
      as = fs(42294),
      Bs = fs(42271);

    function Os(ss) {
      const Qs = function(ss) {
        if (!(0, Bs.f)() || !document.body) return null;
        const Qs = document.createElement("span");
        Qs.textContent = "Hg", Qs.style.font = ss;
        const fs = document.createElement("div");
        fs.style.display = "inline-block", fs.style.width = "1px", fs.style.height = "0px", fs.style.verticalAlign = "bottom";
        const Ts = document.createElement("div");
        let ws, Ds;
        Ts.style.whiteSpace = "nowrap", Ts.appendChild(Qs), Ts.appendChild(fs), document.body.appendChild(Ts);
        try {
          Ds = fs.getBoundingClientRect().top - Qs.getBoundingClientRect().top, fs.style.verticalAlign = "baseline", ws = fs.getBoundingClientRect().top - Qs.getBoundingClientRect().top
        } finally {
          document.body.removeChild(Ts)
        }
        const Ks = {
          ascent: ws,
          height: Ds,
          descent: Ds - ws
        };
        return As(Ks) ? Ks : null
      }(ss);
      if (Qs) return Qs;
      const fs = function(ss) {
        let Qs = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? Qs = new OffscreenCanvas(64, 64) : (0, Bs.f)() && "function" === typeof document.createElement && (Qs = document.createElement("canvas"), Qs.width = 64, Qs.height = 64);
          const fs = Qs?.getContext("2d");
          if (!fs) return null;
          fs.font = ss;
          const Ts = fs.measureText("Hg"),
            ws = Number(Ts.actualBoundingBoxAscent ?? Ts.fontBoundingBoxAscent),
            Ds = Number(Ts.actualBoundingBoxDescent ?? Ts.fontBoundingBoxDescent),
            Ks = {
              ascent: ws,
              height: ws + Ds,
              descent: Ds
            };
          return As(Ks) ? Ks : null
        } catch {
          return null
        } finally {
          const ss = Qs;
          "function" === typeof ss?.dispose && ss.dispose()
        }
      }(ss);
      return fs || function(ss) {
        const Qs = Math.max(1, function(ss) {
            const Qs = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(ss || ""));
            return Qs ? Number(Qs[1]) : 16
          }(ss)),
          fs = .8 * Qs,
          Ts = .2 * Qs;
        return {
          ascent: fs,
          height: fs + Ts,
          descent: Ts
        }
      }(ss)
    }

    function As(ss) {
      return Number.isFinite(ss.ascent) && Number.isFinite(ss.height) && Number.isFinite(ss.descent) && ss.height > 0
    }

    function Ms(ss) {
      if (ss.requestPointerLock) {
        const Qs = ss.requestPointerLock();
        Qs instanceof Promise ? Qs.then((() => {
          ss.focus()
        })).catch((() => {})) : ss.focus()
      }
    }
    var ys = fs(42350),
      es = fs(42290),
      ns = fs(42358),
      Ns = fs(42360);
    class cs extends Ds.ThinEngine {
      static get NpmPackage() {
        return as.c.NpmPackage
      }
      static get Version() {
        return as.c.Version
      }
      static get Instances() {
        return ws.c.Instances
      }
      static get LastCreatedEngine() {
        return ws.c.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return ws.c.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(ss) {
        return as.c.DefaultLoadingScreenFactory(ss)
      }
      get _supportsHardwareTextureRescaling() {
        return !!cs._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, ns.e)(), (0, Ns.b)(), super(ss, Qs, fs, Ts), this._performanceMonitor = new ls, this._drawCalls = new ys.b, ss && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(ss) {
        super._sharedInit(ss),
          function(ss, Qs, fs) {
            ss._onCanvasFocus = () => {
              ss.onCanvasFocusObservable.notifyObservers(ss)
            }, ss._onCanvasBlur = () => {
              ss.onCanvasBlurObservable.notifyObservers(ss)
            }, ss._onCanvasContextMenu = Qs => {
              ss.disableContextMenu && Qs.preventDefault()
            }, Qs.addEventListener("focus", ss._onCanvasFocus), Qs.addEventListener("blur", ss._onCanvasBlur), Qs.addEventListener("contextmenu", ss._onCanvasContextMenu), ss._onBlur = () => {
              ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.disable(), ss._windowIsBackground = !0
            }, ss._onFocus = () => {
              ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.enable(), ss._windowIsBackground = !1
            }, ss._onCanvasPointerOut = fs => {
              document.elementFromPoint(fs.clientX, fs.clientY) !== Qs && ss.onCanvasPointerOutObservable.notifyObservers(fs)
            };
            const Ts = ss.getHostWindow();
            Ts && "function" === typeof Ts.addEventListener && (Ts.addEventListener("blur", ss._onBlur), Ts.addEventListener("focus", ss._onFocus)), Qs.addEventListener("pointerout", ss._onCanvasPointerOut), fs.doNotHandleTouchAction || function(ss) {
              ss && ss.setAttribute && (ss.setAttribute("touch-action", "none"), ss.style.touchAction = "none", ss.style.webkitTapHighlightColor = "transparent")
            }(Qs), !as.c.audioEngine && fs.audioEngine && as.c.AudioEngineFactory && (as.c.audioEngine = as.c.AudioEngineFactory(ss.getRenderingCanvas(), ss.getAudioContext(), ss.getAudioDestination())), (0, Bs.f)() && (ss._onFullscreenChange = () => {
              ss.isFullscreen = !!document.fullscreenElement, ss.isFullscreen && ss._pointerLockRequested && Qs && Ms(Qs)
            }, document.addEventListener("fullscreenchange", ss._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", ss._onFullscreenChange, !1), ss._onPointerLockChange = () => {
              ss.isPointerLock = document.pointerLockElement === Qs
            }, document.addEventListener("pointerlockchange", ss._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ss._onPointerLockChange, !1)), ss.enableOfflineSupport = void 0 !== as.c.OfflineProviderFactory, ss._deterministicLockstep = !!fs.deterministicLockstep, ss._lockstepMaxSteps = fs.lockstepMaxSteps || 0, ss._timeStep = fs.timeStep || 1 / 60
          }(this, ss, this._creationOptions)
      }
      resizeImageBitmap(ss, Qs, fs) {
        return function(ss, Qs, fs, Ts) {
          const ws = ss.createCanvas(fs, Ts).getContext("2d");
          if (!ws) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return ws.drawImage(Qs, 0, 0), ws.getImageData(0, 0, fs, Ts).data
        }(this, ss, Qs, fs)
      }
      async _createImageBitmapFromSource(ss, Qs) {
        return await async function(ss, Qs, fs) {
          return await new Promise(((Ts, ws) => {
            const Ds = new Image;
            Ds.onload = () => {
              Ds.decode().then((() => {
                ss.createImageBitmap(Ds, fs).then((ss => {
                  Ts(ss)
                }))
              }))
            }, Ds.onerror = () => {
              ws(`Error loading image ${Ds.src}`)
            }, Ds.src = Qs
          }))
        }(this, ss, Qs)
      }
      switchFullscreen(ss) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(ss)
      }
      enterFullscreen(ss) {
        this.isFullscreen || (this._pointerLockRequested = ss, this._renderingCanvas && function(ss) {
          const Qs = ss.requestFullscreen || ss.webkitRequestFullscreen;
          Qs && Qs.call(ss)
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
      setDirectViewport(ss, Qs, fs, Ts) {
        const ws = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(ss, Qs, fs, Ts), ws
      }
      scissorClear(ss, Qs, fs, Ts, ws) {
        this.enableScissor(ss, Qs, fs, Ts), this.clear(ws, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(ss) {
        const Qs = this._gl.getAttachedShaders(ss);
        return Qs ? this._gl.getShaderSource(Qs[0]) : null
      }
      getFragmentShaderSource(ss) {
        const Qs = this._gl.getAttachedShaders(ss);
        return Qs ? this._gl.getShaderSource(Qs[1]) : null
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
        return Os(ss)
      }
      enterPointerlock() {
        this._renderingCanvas && Ms(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      WC() {
        this._measureFps(), super.WC()
      }
      _deletePipelineContext(ss) {
        const Qs = ss;
        Qs && Qs.program && Qs.transformFeedback && (this.deleteTransformFeedback(Qs.transformFeedback), Qs.transformFeedback = null), super._deletePipelineContext(ss)
      }
      createShaderProgram(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        ws = ws || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const Ks = super.createShaderProgram(ss, Qs, fs, Ts, ws, Ds);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), Ks
      }
      _createShaderProgram(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ds = Ts.createProgram();
        if (ss.program = Ds, !Ds) throw new Error("Unable to create program");
        if (Ts.attachShader(Ds, Qs), Ts.attachShader(Ds, fs), this.DA > 1 && ws) {
          const Qs = this.createTransformFeedback();
          this.bindTransformFeedback(Qs), this.setTranformFeedbackVaryings(Ds, ws), ss.transformFeedback = Qs
        }
        return Ts.linkProgram(Ds), this.DA > 1 && ws && this.bindTransformFeedback(null), ss.context = Ts, ss.vertexShader = Qs, ss.fragmentShader = fs, ss.isParallelCompiled || this._finalizePipelineContext(ss), Ds
      }
      _releaseTexture(ss) {
        super._releaseTexture(ss)
      }
      _releaseRenderTargetWrapper(ss) {
        super._releaseRenderTargetWrapper(ss);
        for (const Qs of this.scenes) {
          for (const fs of Qs.postProcesses) fs._outputTexture === ss && (fs._outputTexture = null);
          for (const fs of Qs.cameras)
            for (const Qs of fs._postProcesses) Qs && Qs._outputTexture === ss && (Qs._outputTexture = null)
        }
      }
      _rescaleTexture(ss, Qs, fs, Ts, ws) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const Ds = this.createRenderTargetTexture({
          width: Qs.width,
          height: Qs.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && cs._RescalePostProcessFactory && (this._rescalePostProcess = cs._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const Ks = () => {
              this._rescalePostProcess.onApply = function(Qs) {
                Qs._bindTexture("textureSampler", ss)
              };
              let Ks = fs;
              Ks || (Ks = this.scenes[this.scenes.length - 1]), Ks.postProcessManager.directRender([this._rescalePostProcess], Ds, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, Qs, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, Ts, 0, 0, Qs.width, Qs.height, 0), this.unBindFramebuffer(Ds), Ds.dispose(), ws && ws()
            },
            ls = this._rescalePostProcess.getEffect();
          ls ? ls.executeWhenCompiled(Ks) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((ss => {
            ss.executeWhenCompiled(Ks)
          }))
        }
      }
      wrapWebGLTexture(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Ks = new Hs.b(ss, this._gl),
          ls = new Ts.c(this, 15, !0);
        return ls._hardwareTexture = Ks, ls.baseWidth = ws, ls.baseHeight = Ds, ls.width = ws, ls.height = Ds, ls.isReady = !0, ls.useMipMaps = Qs, this.updateTextureSamplingMode(fs, ls), ls
      }
      updateWrappedWebGLTexture(ss, Qs) {
        if (15 !== ss.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const Ts of this._renderTargetWrapperCache)
          if (Ts.textures?.includes(ss)) {
            if (Ts.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (Ts._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } ss._hardwareTexture = new Hs.b(Qs, this._gl), ss.isReady = !0, ss._cachedCoordinatesMode = null, ss._cachedWrapU = null, ss._cachedWrapV = null, ss._cachedWrapR = null, ss._cachedAnisotropicFilteringLevel = null;
        for (const Ts in this._boundTexturesCache) this._boundTexturesCache[Ts] === ss && (this._boundTexturesCache[Ts] = null);
        this.updateTextureSamplingMode(ss.samplingMode, ss);
        const fs = this._gl;
        for (const Ts of this._renderTargetWrapperCache) {
          if (Ts.texture !== ss) continue;
          const ws = Ts,
            Ds = Ts.samples,
            Ks = Ds > 1;
          ws._framebuffer && fs.deleteFramebuffer(ws._framebuffer), !Ks && ws._depthStencilBuffer && (fs.deleteRenderbuffer(ws._depthStencilBuffer), ws._depthStencilBuffer = null);
          const ls = this._currentFramebuffer,
            Fs = fs.createFramebuffer();
          this._bindUnboundFramebuffer(Fs), fs.framebufferTexture2D(fs.FRAMEBUFFER, fs.COLOR_ATTACHMENT0, fs.TEXTURE_2D, Qs, 0), Ks || (ws._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ts._generateStencilBuffer, Ts._generateDepthBuffer, Ts.width, Ts.height)), this._bindUnboundFramebuffer(ls), ws._framebuffer = Fs, Ks && (Ts._samples = 1, this.updateRenderTargetTextureSampleCount(ws, Ds))
        }
      }
      _uploadImageToTexture(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ws = this._gl,
          Ds = this._getWebGLTextureType(ss.type),
          Ks = this._getInternalFormat(ss.format),
          ls = this._getRGBABufferInternalSizedFormat(ss.type, Ks),
          Fs = ss.isCube ? ws.TEXTURE_CUBE_MAP : ws.TEXTURE_2D;
        this._bindTextureDirectly(Fs, ss, !0), this._unpackFlipY(ss.invertY);
        let vs = ws.TEXTURE_2D;
        ss.isCube && (vs = ws.TEXTURE_CUBE_MAP_POSITIVE_X + fs), ws.texImage2D(vs, Ts, ls, Ks, Ds, Qs), this._bindTextureDirectly(Fs, null, !0)
      }
      updateTextureComparisonFunction(ss, Qs) {
        if (1 === this.DA) return void Us.e.Error("WebGL 1 does not support texture comparison.");
        const fs = this._gl;
        ss.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ss, !0), 0 === Qs ? (fs.texParameteri(fs.TEXTURE_CUBE_MAP, fs.TEXTURE_COMPARE_FUNC, 515), fs.texParameteri(fs.TEXTURE_CUBE_MAP, fs.TEXTURE_COMPARE_MODE, fs.NONE)) : (fs.texParameteri(fs.TEXTURE_CUBE_MAP, fs.TEXTURE_COMPARE_FUNC, Qs), fs.texParameteri(fs.TEXTURE_CUBE_MAP, fs.TEXTURE_COMPARE_MODE, fs.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), 0 === Qs ? (fs.texParameteri(fs.TEXTURE_2D, fs.TEXTURE_COMPARE_FUNC, 515), fs.texParameteri(fs.TEXTURE_2D, fs.TEXTURE_COMPARE_MODE, fs.NONE)) : (fs.texParameteri(fs.TEXTURE_2D, fs.TEXTURE_COMPARE_FUNC, Qs), fs.texParameteri(fs.TEXTURE_2D, fs.TEXTURE_COMPARE_MODE, fs.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), ss._comparisonFunction = Qs
      }
      createInstancesBuffer(ss) {
        const Qs = this._gl.createBuffer();
        if (!Qs) throw new Error("Unable to create instance buffer");
        const fs = new vs.d(Qs);
        return fs.gH = ss, this.bindArrayBuffer(fs), this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, this._gl.DYNAMIC_DRAW), fs.references = 1, fs
      }
      deleteInstancesBuffer(ss) {
        this._gl.deleteBuffer(ss)
      }
      async _clientWaitAsync(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const Ts = this._gl;
        return await new Promise(((ws, Ds) => {
          (0, es.g)((() => {
            const fs = Ts.clientWaitSync(ss, Qs, 0);
            if (fs == Ts.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return fs != Ts.TIMEOUT_EXPIRED
          }), ws, Ds, fs)
        }))
      }
      _readPixelsAsync(ss, Qs, fs, Ts, ws, Ds, Ks) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const ls = this._gl,
          Fs = ls.createBuffer();
        ls.bindBuffer(ls.PIXEL_PACK_BUFFER, Fs), ls.bufferData(ls.PIXEL_PACK_BUFFER, Ks.byteLength, ls.STREAM_READ), ls.readPixels(ss, Qs, fs, Ts, ws, Ds, 0), ls.bindBuffer(ls.PIXEL_PACK_BUFFER, null);
        const vs = ls.fenceSync(ls.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return vs ? (ls.flush(), this._clientWaitAsync(vs, 0, 10).then((() => (ls.deleteSync(vs), ls.bindBuffer(ls.PIXEL_PACK_BUFFER, Fs), ls.getBufferSubData(ls.PIXEL_PACK_BUFFER, 0, Ks), ls.bindBuffer(ls.PIXEL_PACK_BUFFER, null), ls.deleteBuffer(Fs), Ks)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(ss, Qs) {
            1 === ws.c.Instances.length && as.c.audioEngine && (as.c.audioEngine.dispose(), as.c.audioEngine = null);
            const fs = ss.getHostWindow();
            fs && "function" === typeof fs.removeEventListener && (fs.removeEventListener("blur", ss._onBlur), fs.removeEventListener("focus", ss._onFocus)), Qs && (Qs.removeEventListener("focus", ss._onCanvasFocus), Qs.removeEventListener("blur", ss._onCanvasBlur), Qs.removeEventListener("pointerout", ss._onCanvasPointerOut), Qs.removeEventListener("contextmenu", ss._onCanvasContextMenu)), (0, Bs.f)() && (document.removeEventListener("fullscreenchange", ss._onFullscreenChange), document.removeEventListener("mozfullscreenchange", ss._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", ss._onFullscreenChange), document.removeEventListener("msfullscreenchange", ss._onFullscreenChange), document.removeEventListener("pointerlockchange", ss._onPointerLockChange), document.removeEventListener("mspointerlockchange", ss._onPointerLockChange), document.removeEventListener("mozpointerlockchange", ss._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", ss._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    cs.ALPHA_DISABLE = 0, cs.ALPHA_ADD = 1, cs.ALPHA_COMBINE = 2, cs.ALPHA_SUBTRACT = 3, cs.ALPHA_MULTIPLY = 4, cs.ALPHA_MAXIMIZED = 5, cs.ALPHA_ONEONE = 6, cs.ALPHA_PREMULTIPLIED = 7, cs.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, cs.ALPHA_INTERPOLATE = 9, cs.ALPHA_SCREENMODE = 10, cs.DELAYLOADSTATE_NONE = 0, cs.DELAYLOADSTATE_LOADED = 1, cs.DELAYLOADSTATE_LOADING = 2, cs.DELAYLOADSTATE_NOTLOADED = 4, cs.NEVER = 512, cs.ALWAYS = 519, cs.LESS = 513, cs.EQUAL = 514, cs.LEQUAL = 515, cs.GREATER = 516, cs.GEQUAL = 518, cs.NOTEQUAL = 517, cs.KEEP = 7680, cs.REPLACE = 7681, cs.INCR = 7682, cs.DECR = 7683, cs.INVERT = 5386, cs.INCR_WRAP = 34055, cs.DECR_WRAP = 34056, cs.TEXTURE_CLAMP_ADDRESSMODE = 0, cs.TEXTURE_WRAP_ADDRESSMODE = 1, cs.TEXTURE_MIRROR_ADDRESSMODE = 2, cs.TEXTUREFORMAT_ALPHA = 0, cs.TEXTUREFORMAT_LUMINANCE = 1, cs.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, cs.TEXTUREFORMAT_RGB = 4, cs.TEXTUREFORMAT_RGBA = 5, cs.TEXTUREFORMAT_RED = 6, cs.TEXTUREFORMAT_R = 6, cs.TEXTUREFORMAT_R16_UNORM = 33322, cs.TEXTUREFORMAT_RG16_UNORM = 33324, cs.TEXTUREFORMAT_RGB16_UNORM = 32852, cs.TEXTUREFORMAT_RGBA16_UNORM = 32859, cs.TEXTUREFORMAT_R16_SNORM = 36760, cs.TEXTUREFORMAT_RG16_SNORM = 36761, cs.TEXTUREFORMAT_RGB16_SNORM = 36762, cs.TEXTUREFORMAT_RGBA16_SNORM = 36763, cs.TEXTUREFORMAT_RG = 7, cs.TEXTUREFORMAT_RED_INTEGER = 8, cs.TEXTUREFORMAT_R_INTEGER = 8, cs.TEXTUREFORMAT_RG_INTEGER = 9, cs.TEXTUREFORMAT_RGB_INTEGER = 10, cs.TEXTUREFORMAT_RGBA_INTEGER = 11, cs.TEXTURETYPE_UNSIGNED_BYTE = 0, cs.TEXTURETYPE_UNSIGNED_INT = 0, cs.TEXTURETYPE_FLOAT = 1, cs.TEXTURETYPE_HALF_FLOAT = 2, cs.TEXTURETYPE_BYTE = 3, cs.TEXTURETYPE_SHORT = 4, cs.TEXTURETYPE_UNSIGNED_SHORT = 5, cs.TEXTURETYPE_INT = 6, cs.TEXTURETYPE_UNSIGNED_INTEGER = 7, cs.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, cs.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, cs.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, cs.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, cs.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, cs.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, cs.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, cs.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, cs.TEXTURE_NEAREST_SAMPLINGMODE = 1, cs.TEXTURE_BILINEAR_SAMPLINGMODE = 2, cs.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, cs.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, cs.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, cs.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, cs.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, cs.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, cs.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, cs.TEXTURE_NEAREST_LINEAR = 7, cs.TEXTURE_NEAREST_NEAREST = 1, cs.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, cs.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, cs.TEXTURE_LINEAR_LINEAR = 2, cs.TEXTURE_LINEAR_NEAREST = 12, cs.TEXTURE_EXPLICIT_MODE = 0, cs.TEXTURE_SPHERICAL_MODE = 1, cs.TEXTURE_PLANAR_MODE = 2, cs.TEXTURE_CUBIC_MODE = 3, cs.TEXTURE_PROJECTION_MODE = 4, cs.TEXTURE_SKYBOX_MODE = 5, cs.TEXTURE_INVCUBIC_MODE = 6, cs.TEXTURE_EQUIRECTANGULAR_MODE = 7, cs.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, cs.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, cs.SCALEMODE_FLOOR = 1, cs.SCALEMODE_NEAREST = 2, cs.SCALEMODE_CEILING = 3
  },
  42377: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(42341);
    class ws {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(ss) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ss, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, ss && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, Ts.c)(ss.format))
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
        const Qs = this._textures[ss],
          fs = this._layerIndices?.[ss] ?? 0,
          Ts = this._faceIndices?.[ss] ?? 0;
        return Qs.isCube ? 6 * fs + Ts : Qs.is3D ? 0 : fs
      }
      get samples() {
        return this._samples
      }
      setSamples(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === ss && !fs) return ss;
        const Ts = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, ss, Qs) : this._engine.updateRenderTargetTextureSampleCount(this, ss);
        return this._samples = ss, Ts
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(ss, Qs, fs, Ts, ws) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = ss, this._isCube = Qs, this._size = fs, this._engine = Ts, this._depthStencilTexture = null, this.label = ws
      }
      setTextures(ss) {
        Array.isArray(ss) ? this._textures = ss : this._textures = ss ? [ss] : null
      }
      setTexture(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[Qs] !== ss && (this._textures[Qs] && fs && this._textures[Qs].dispose(), this._textures[Qs] = ss)
      }
      setLayerAndFaceIndices(ss, Qs) {
        this._layerIndices = ss, this._faceIndices = Qs
      }
      setLayerAndFaceIndex() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Qs && Qs >= 0 && (this._layerIndices[ss] = Qs), void 0 !== fs && fs >= 0 && (this._faceIndices[ss] = fs)
      }
      createDepthStencilTexture() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ds = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = fs, this._depthStencilTextureLabel = Ds, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: Qs,
          comparisonFunction: ss,
          generateStencil: fs,
          isCube: this._isCube,
          samples: Ts,
          depthTextureFormat: ws,
          label: Ds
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
          const Qs = this.textures;
          if (Qs && Qs.length > 0) {
            let fs = !1,
              Ts = Qs.length,
              ws = -1;
            const Ds = Qs[Qs.length - 1]._source;
            14 !== Ds && 12 !== Ds || (fs = !0, ws = Qs[Qs.length - 1].format, Ts--);
            const Ks = [],
              ls = [],
              Fs = [],
              vs = [],
              Us = [],
              Hs = [],
              as = [],
              Bs = {};
            for (let ss = 0; ss < Ts; ++ss) {
              const fs = Qs[ss];
              Ks.push(fs.samplingMode), ls.push(fs.type), Fs.push(fs.format);
              void 0 !== Bs[fs.uniqueId] ? (vs.push(-1), as.push(0)) : (Bs[fs.uniqueId] = ss, fs.is2DArray ? (vs.push(35866), as.push(fs.depth)) : fs.isCube ? (vs.push(34067), as.push(0)) : fs.is3D ? (vs.push(32879), as.push(fs.depth)) : (vs.push(3553), as.push(0))), this._faceIndices && Us.push(this._faceIndices[ss] ?? 0), this._layerIndices && Hs.push(this._layerIndices[ss] ?? 0)
            }
            const Os = {
                samplingModes: Ks,
                generateMipMaps: Qs[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: fs,
                depthTextureFormat: ws,
                types: ls,
                formats: Fs,
                Tvs: Ts,
                targetTypes: vs,
                faceIndex: Us,
                layerIndex: Hs,
                layerCounts: as,
                label: this.label
              },
              As = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            ss = this._engine.createMultipleRenderTarget(As, Os);
            for (let Ms = 0; Ms < Ts; ++Ms) {
              if (-1 !== vs[Ms]) continue;
              const fs = Bs[Qs[Ms].uniqueId];
              ss.setTexture(ss.textures[fs], Ms)
            }
          }
        } else {
          const Qs = {};
          if (Qs.generateDepthBuffer = this._generateDepthBuffer, Qs.generateMipMaps = this.texture?.generateMipMaps ?? !1, Qs.generateStencilBuffer = this._generateStencilBuffer, Qs.samplingMode = this.texture?.samplingMode, Qs.type = this.texture?.type, Qs.format = this.texture?.format, Qs.noColorAttachment = !this._textures, Qs.label = this.label, this.isCube) ss = this._engine.createRenderTargetCubeTexture(this.width, Qs);
          else {
            const fs = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            ss = this._engine.createRenderTargetTexture(fs, Qs)
          }
          ss.texture && (ss.texture.isReady = !0)
        }
        return ss
      }
      _swapRenderTargetWrapper(ss) {
        if (this._textures && ss._textures)
          for (let Qs = 0; Qs < this._textures.length; ++Qs) this._textures[Qs]._swapAndDie(ss._textures[Qs], !1), ss._textures[Qs].isReady = !0;
        this._depthStencilTexture && ss._depthStencilTexture && (this._depthStencilTexture._swapAndDie(ss._depthStencilTexture), ss._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const ss = this._cloneRenderTargetWrapper();
        if (ss) {
          if (this._depthStencilTexture) {
            const Qs = this._depthStencilTexture.samplingMode,
              fs = this._depthStencilTexture.format,
              Ts = 2 === Qs || 3 === Qs || 11 === Qs;
            ss.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, Ts, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, fs, this._depthStencilTextureLabel)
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
  42814: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts
    });
    class Ts {
      static get ForceFullSceneLoadingForIncremental() {
        return Ts._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(ss) {
        Ts._ForceFullSceneLoadingForIncremental = ss
      }
      static get ShowLoadingScreen() {
        return Ts._ShowLoadingScreen
      }
      static set ShowLoadingScreen(ss) {
        Ts._ShowLoadingScreen = ss
      }
      static get loggingLevel() {
        return Ts._LoggingLevel
      }
      static set loggingLevel(ss) {
        Ts._LoggingLevel = ss
      }
      static get CleanBoneMatrixWeights() {
        return Ts._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(ss) {
        Ts._CleanBoneMatrixWeights = ss
      }
    }
    Ts._ForceFullSceneLoadingForIncremental = !1, Ts._ShowLoadingScreen = !0, Ts._CleanBoneMatrixWeights = !1, Ts._LoggingLevel = 0
  },
  42481: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(40759);
    const ws = new Map;

    function Ds(ss, Qs) {
      (function(ss) {
        return ws.delete(ss)
      })(ss) && Ts.e.Warn(`Extension with the name '${ss}' already exists`), ws.set(ss, Qs)
    }

    function Ks(ss, Qs) {
      "image/ktx" !== Qs && "image/ktx2" !== Qs || (ss = ".ktx"), ws.has(ss) || (ss.endsWith(".ies") && Ds(".ies", (async () => await fs.e(633).then((() => fs(54629))).then((ss => new ss._IESTextureLoader)))), ss.endsWith(".dds") && Ds(".dds", (async () => await fs.e(631).then((() => fs(54631))).then((ss => new ss._DDSTextureLoader)))), ss.endsWith(".basis") && Ds(".basis", (async () => await fs.e(634).then((() => fs(54640))).then((ss => new ss._BasisTextureLoader)))), ss.endsWith(".env") && Ds(".env", (async () => await Promise.all([fs.e(635), fs.e(632)]).then((() => fs(54643))).then((ss => new ss._ENVTextureLoader)))), ss.endsWith(".hdr") && Ds(".hdr", (async () => await fs.e(636).then((() => fs(54698))).then((ss => new ss._HDRTextureLoader)))), (ss.endsWith(".ktx") || ss.endsWith(".ktx2")) && (Ds(".ktx", (async () => await fs.e(637).then((() => fs(54707))).then((ss => new ss._KTXTextureLoader)))), Ds(".ktx2", (async () => await fs.e(637).then((() => fs(54707))).then((ss => new ss._KTXTextureLoader))))), ss.endsWith(".tga") && Ds(".tga", (async () => await fs.e(638).then((() => fs(54720))).then((ss => new ss._TGATextureLoader)))), ss.endsWith(".exr") && Ds(".exr", (async () => await fs.e(639).then((() => fs(54727))).then((ss => new ss._ExrTextureLoader)))));
      const Ts = ws.get(ss);
      return Ts ? Promise.resolve(Ts(Qs)) : null
    }
  },
  42842: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      f: () => vs
    });
    var Ts = fs(42676),
      ws = fs(42425),
      Ds = fs(39095);
    class Ks extends Ts.c {
      get zQs() {
        return this._subMaterials
      }
      set zQs(ss) {
        this._subMaterials = ss, this._hookArray(ss)
      }
      getChildren() {
        return this.zQs
      }
      constructor(ss, Qs) {
        super(ss, Qs, !0), this._waitingSubMaterialsUniqueIds = [], this.Rm().addMultiMaterial(this), this.zQs = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(ss) {
        var Qs = this;
        const fs = ss.push;
        ss.push = function() {
          for (var Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
          const Ks = fs.apply(ss, ws);
          return Qs._markAllSubMeshesAsTexturesDirty(), Ks
        };
        const Ts = ss.splice;
        ss.splice = (Qs, fs) => {
          const ws = Ts.call(ss, Qs, fs ?? ss.length);
          return this._markAllSubMeshesAsTexturesDirty(), ws
        }
      }
      getSubMaterial(ss) {
        return ss < 0 || ss >= this.zQs.length ? this.Rm().defaultMaterial : this.zQs[ss]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.zQs.map((ss => ss ? ss.getActiveTextures() : [])))
      }
      hasTexture(ss) {
        if (super.hasTexture(ss)) return !0;
        for (let Qs = 0; Qs < this.zQs.length; Qs++)
          if (this.zQs[Qs]?.hasTexture(ss)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(ss, Qs, fs) {
        for (let Ts = 0; Ts < this.zQs.length; Ts++) {
          const ws = this.zQs[Ts];
          if (ws) {
            if (ws._storeEffectOnSubMeshes) {
              if (!ws.isReadyForSubMesh(ss, Qs, fs)) return !1;
              continue
            }
            if (!ws.isReady(ss)) return !1
          }
        }
        return !0
      }
      clone(ss, Qs) {
        const fs = new Ks(ss, this.Rm());
        for (let Ts = 0; Ts < this.zQs.length; Ts++) {
          let ws;
          const Ds = this.zQs[Ts];
          ws = Qs && Ds ? Ds.clone(ss + "-" + Ds.name) : this.zQs[Ts], fs.zQs.push(ws)
        }
        return fs
      }
      serialize() {
        const ss = {};
        ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ws.d && (ss.tags = ws.d.GetTags(this)), ss.materialsUniqueIds = [], ss.materials = [];
        for (let Qs = 0; Qs < this.zQs.length; Qs++) {
          const fs = this.zQs[Qs];
          fs ? (ss.materialsUniqueIds.push(fs.uniqueId), ss.materials.push(fs.id)) : (ss.materialsUniqueIds.push(null), ss.materials.push(null))
        }
        return ss
      }
      dispose(ss, Qs, fs) {
        const Ts = this.Rm();
        if (!Ts) return;
        if (fs)
          for (let Ds = 0; Ds < this.zQs.length; Ds++) {
            const fs = this.zQs[Ds];
            fs && fs.dispose(ss, Qs)
          }
        const ws = Ts.multiMaterials.indexOf(this);
        ws >= 0 && Ts.multiMaterials.splice(ws, 1), super.dispose(ss, Qs)
      }
    }
    let ls = !1;

    function Fs(ss, Qs) {
      const fs = new Ks(ss.name, Qs);
      if (fs.id = ss.id, fs._loadedUniqueId = ss.uniqueId, ws.d && ws.d.AddTagsTo(fs, ss.tags), ss.materialsUniqueIds) fs._waitingSubMaterialsUniqueIds = ss.materialsUniqueIds;
      else
        for (const Ts of ss.materials) fs.zQs.push(Qs.getLastMaterialById(Ts));
      return fs
    }

    function vs() {
      ls || (ls = !0, Ks.ParseMultiMaterial = Fs, (0, Ds.h)("BABYLON.MultiMaterial", Ks))
    }
  },
  42607: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks
    });
    var Ts, ws, Ds = fs(39049);
    ! function(ss) {
      ss[ss.LOCAL = 0] = "LOCAL", ss[ss.WORLD = 1] = "WORLD", ss[ss.BONE = 2] = "BONE"
    }(Ts || (Ts = {}));
    class Ks {}
    Ks.X = new Ds.m(1, 0, 0), Ks.Y = new Ds.m(0, 1, 0), Ks.Z = new Ds.m(0, 0, 1),
      function(ss) {
        ss[ss.X = 0] = "X", ss[ss.Y = 1] = "Y", ss[ss.Z = 2] = "Z"
      }(ws || (ws = {}))
  },
  42385: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs,
      d: () => vs
    });
    var Ts = fs(39049);
    const ws = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      Ds = [() => 1, ss => ss.y, ss => ss.z, ss => ss.x, ss => ss.x * ss.y, ss => ss.y * ss.z, ss => 3 * ss.z * ss.z - 1, ss => ss.x * ss.z, ss => ss.x * ss.x - ss.y * ss.y],
      Ks = (ss, Qs) => ws[ss] * Ds[ss](Qs),
      ls = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class Fs {
      constructor() {
        this.preScaled = !1, this.l00 = Ts.m.Zero(), this.l1_1 = Ts.m.Zero(), this.l10 = Ts.m.Zero(), this.l11 = Ts.m.Zero(), this.l2_2 = Ts.m.Zero(), this.l2_1 = Ts.m.Zero(), this.l20 = Ts.m.Zero(), this.l21 = Ts.m.Zero(), this.l22 = Ts.m.Zero()
      }
      addLight(ss, Qs, fs) {
        Ts.i.rO[0].set(Qs.r, Qs.g, Qs.b);
        const ws = Ts.i.rO[0],
          Ds = Ts.i.rO[1];
        ws.scaleToRef(fs, Ds), Ds.scaleToRef(Ks(0, ss), Ts.i.rO[2]), this.l00.addInPlace(Ts.i.rO[2]), Ds.scaleToRef(Ks(1, ss), Ts.i.rO[2]), this.l1_1.addInPlace(Ts.i.rO[2]), Ds.scaleToRef(Ks(2, ss), Ts.i.rO[2]), this.l10.addInPlace(Ts.i.rO[2]), Ds.scaleToRef(Ks(3, ss), Ts.i.rO[2]), this.l11.addInPlace(Ts.i.rO[2]), Ds.scaleToRef(Ks(4, ss), Ts.i.rO[2]), this.l2_2.addInPlace(Ts.i.rO[2]), Ds.scaleToRef(Ks(5, ss), Ts.i.rO[2]), this.l2_1.addInPlace(Ts.i.rO[2]), Ds.scaleToRef(Ks(6, ss), Ts.i.rO[2]), this.l20.addInPlace(Ts.i.rO[2]), Ds.scaleToRef(Ks(7, ss), Ts.i.rO[2]), this.l21.addInPlace(Ts.i.rO[2]), Ds.scaleToRef(Ks(8, ss), Ts.i.rO[2]), this.l22.addInPlace(Ts.i.rO[2])
      }
      scaleInPlace(ss) {
        this.l00.scaleInPlace(ss), this.l1_1.scaleInPlace(ss), this.l10.scaleInPlace(ss), this.l11.scaleInPlace(ss), this.l2_2.scaleInPlace(ss), this.l2_1.scaleInPlace(ss), this.l20.scaleInPlace(ss), this.l21.scaleInPlace(ss), this.l22.scaleInPlace(ss)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(ls[0]), this.l1_1.scaleInPlace(ls[1]), this.l10.scaleInPlace(ls[2]), this.l11.scaleInPlace(ls[3]), this.l2_2.scaleInPlace(ls[4]), this.l2_1.scaleInPlace(ls[5]), this.l20.scaleInPlace(ls[6]), this.l21.scaleInPlace(ls[7]), this.l22.scaleInPlace(ls[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(ws[0]), this.l1_1.scaleInPlace(ws[1]), this.l10.scaleInPlace(ws[2]), this.l11.scaleInPlace(ws[3]), this.l2_2.scaleInPlace(ws[4]), this.l2_1.scaleInPlace(ws[5]), this.l20.scaleInPlace(ws[6]), this.l21.scaleInPlace(ws[7]), this.l22.scaleInPlace(ws[8])
      }
      updateFromArray(ss) {
        return Ts.m.FromArrayToRef(ss[0], 0, this.l00), Ts.m.FromArrayToRef(ss[1], 0, this.l1_1), Ts.m.FromArrayToRef(ss[2], 0, this.l10), Ts.m.FromArrayToRef(ss[3], 0, this.l11), Ts.m.FromArrayToRef(ss[4], 0, this.l2_2), Ts.m.FromArrayToRef(ss[5], 0, this.l2_1), Ts.m.FromArrayToRef(ss[6], 0, this.l20), Ts.m.FromArrayToRef(ss[7], 0, this.l21), Ts.m.FromArrayToRef(ss[8], 0, this.l22), this
      }
      updateFromFloatsArray(ss) {
        return Ts.m.FromFloatsToRef(ss[0], ss[1], ss[2], this.l00), Ts.m.FromFloatsToRef(ss[3], ss[4], ss[5], this.l1_1), Ts.m.FromFloatsToRef(ss[6], ss[7], ss[8], this.l10), Ts.m.FromFloatsToRef(ss[9], ss[10], ss[11], this.l11), Ts.m.FromFloatsToRef(ss[12], ss[13], ss[14], this.l2_2), Ts.m.FromFloatsToRef(ss[15], ss[16], ss[17], this.l2_1), Ts.m.FromFloatsToRef(ss[18], ss[19], ss[20], this.l20), Ts.m.FromFloatsToRef(ss[21], ss[22], ss[23], this.l21), Ts.m.FromFloatsToRef(ss[24], ss[25], ss[26], this.l22), this
      }
      static FromArray(ss) {
        return (new Fs).updateFromArray(ss)
      }
      static FromPolynomial(ss) {
        const Qs = new Fs;
        return Qs.l00 = ss.xx.scale(.376127).add(ss.yy.scale(.376127)).add(ss.zz.scale(.376126)), Qs.l1_1 = ss.y.scale(.977204), Qs.l10 = ss.z.scale(.977204), Qs.l11 = ss.x.scale(.977204), Qs.l2_2 = ss.xy.scale(1.16538), Qs.l2_1 = ss.yz.scale(1.16538), Qs.l20 = ss.zz.scale(1.34567).subtract(ss.xx.scale(.672834)).subtract(ss.yy.scale(.672834)), Qs.l21 = ss.zx.scale(1.16538), Qs.l22 = ss.xx.scale(1.16538).subtract(ss.yy.scale(1.16538)), Qs.l1_1.scaleInPlace(-1), Qs.l11.scaleInPlace(-1), Qs.l2_1.scaleInPlace(-1), Qs.l21.scaleInPlace(-1), Qs.scaleInPlace(Math.PI), Qs
      }
    }
    class vs {
      constructor() {
        this.x = Ts.m.Zero(), this.y = Ts.m.Zero(), this.z = Ts.m.Zero(), this.xx = Ts.m.Zero(), this.yy = Ts.m.Zero(), this.zz = Ts.m.Zero(), this.xy = Ts.m.Zero(), this.yz = Ts.m.Zero(), this.zx = Ts.m.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = Fs.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(ss) {
        Ts.i.rO[0].WQs(ss.r, ss.g, ss.b);
        const Qs = Ts.i.rO[0];
        this.xx.addInPlace(Qs), this.yy.addInPlace(Qs), this.zz.addInPlace(Qs)
      }
      scaleInPlace(ss) {
        this.x.scaleInPlace(ss), this.y.scaleInPlace(ss), this.z.scaleInPlace(ss), this.xx.scaleInPlace(ss), this.yy.scaleInPlace(ss), this.zz.scaleInPlace(ss), this.yz.scaleInPlace(ss), this.zx.scaleInPlace(ss), this.xy.scaleInPlace(ss)
      }
      updateFromHarmonics(ss) {
        return this._harmonics = ss, this.x.RJ(ss.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.RJ(ss.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.RJ(ss.l10), this.z.scaleInPlace(1.02333), this.xx.RJ(ss.l00), Ts.i.rO[0].RJ(ss.l20).scaleInPlace(.247708), Ts.i.rO[1].RJ(ss.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).MFs(Ts.i.rO[0]).addInPlace(Ts.i.rO[1]), this.yy.RJ(ss.l00), this.yy.scaleInPlace(.886277).MFs(Ts.i.rO[0]).MFs(Ts.i.rO[1]), this.zz.RJ(ss.l00), Ts.i.rO[0].RJ(ss.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(Ts.i.rO[0]), this.yz.RJ(ss.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.RJ(ss.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.RJ(ss.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(ss) {
        return (new vs).updateFromHarmonics(ss)
      }
      static FromArray(ss) {
        const Qs = new vs;
        return Ts.m.FromArrayToRef(ss[0], 0, Qs.x), Ts.m.FromArrayToRef(ss[1], 0, Qs.y), Ts.m.FromArrayToRef(ss[2], 0, Qs.z), Ts.m.FromArrayToRef(ss[3], 0, Qs.xx), Ts.m.FromArrayToRef(ss[4], 0, Qs.yy), Ts.m.FromArrayToRef(ss[5], 0, Qs.zz), Ts.m.FromArrayToRef(ss[6], 0, Qs.yz), Ts.m.FromArrayToRef(ss[7], 0, Qs.zx), Ts.m.FromArrayToRef(ss[8], 0, Qs.xy), Qs
      }
    }
  },
  42825: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => us,
      e: () => ps
    });
    var Ts = fs(42400),
      ws = fs(39081),
      Ds = fs(39049),
      Ks = fs(42534),
      ls = fs(42802),
      Fs = fs(42834),
      vs = fs(42529),
      Us = fs(42691),
      Hs = fs(42523);
    class as {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Ds.m(0, 0, 0), this._diffPositionForCollisions = new Ds.m(0, 0, 0), this._collisionResponse = !0
      }
    }
    var Bs, Os, As, Ms = fs(42282),
      ys = fs(42472),
      es = fs(42707),
      ns = fs(39168),
      Ns = fs(39054),
      cs = fs(42607),
      Gs = fs(40759),
      Cs = fs(42406),
      ks = fs(42294),
      hs = fs(39095);

    function Zs(ss, Qs) {
      return ss - Math.floor(ss / Qs) * Qs
    }

    function Ls(ss, Qs, fs) {
      ss instanceof Float32Array ? Ds.c.FromArrayToRef(ss, Qs, fs) : fs.WQs((0, ys.c)(ss[Qs]), (0, ys.c)(ss[Qs + 1]), (0, ys.c)(ss[Qs + 2]), (0, ys.c)(ss[Qs + 3]), (0, ys.c)(ss[Qs + 4]), (0, ys.c)(ss[Qs + 5]), (0, ys.c)(ss[Qs + 6]), (0, ys.c)(ss[Qs + 7]), (0, ys.c)(ss[Qs + 8]), (0, ys.c)(ss[Qs + 9]), (0, ys.c)(ss[Qs + 10]), (0, ys.c)(ss[Qs + 11]), (0, ys.c)(ss[Qs + 12]), (0, ys.c)(ss[Qs + 13]), (0, ys.c)(ss[Qs + 14]), (0, ys.c)(ss[Qs + 15]))
    }

    function ds(ss, Qs, fs, Ts, ws, ls, Fs, vs, Us) {
      const Hs = fs.texture,
        as = Hs?.getInternalTexture(),
        Bs = as?._bufferView;
      if (!(Bs instanceof Float32Array) && !(Bs instanceof Uint16Array)) return Gs.e.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const Os = Hs.getSize(),
        As = function(ss, Qs) {
          const fs = ss.y - ss.x + 1,
            Ts = Qs * ss.w / fs,
            ws = Ts < 1 ? 0 : 1,
            Ds = fs - ws;
          let Ks = Zs(Ts - Math.floor(Ts), 1) * Ds;
          return Ks = Zs(Ks + ss.z, Ds), Math.floor(Ks) + ss.x + ws
        }(Ts, fs.time);
      if (!isFinite(As) || As < 0 || As >= Os.height) return Gs.e.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const Ms = Ds.i.rO[0],
        ys = Ds.i.Matrix[0],
        es = Ds.i.Matrix[1],
        ns = As * Os.width * 4,
        Ns = Qs === Ks.n.NormalKind ? Ds.m.TransformNormalFromFloatsToRef : Ds.m.TransformCoordinatesFromFloatsToRef;
      for (let Ds = 0, Ks = 0; Ds < ss.length; Ds += 3, Ks += 4) {
        let Qs, fs;
        for (ys.reset(), Qs = 0; Qs < 4 && Qs < Us; Qs++) fs = ls[Ks + Qs], fs > 0 && (Ls(Bs, ns + 16 * Math.floor(ws[Ks + Qs]), es), es.scaleAndAddToRef(fs, ys));
        if (Fs && vs)
          for (Qs = 0; Qs < 4 && Qs + 4 < Us; Qs++) fs = vs[Ks + Qs], fs > 0 && (Ls(Bs, ns + 16 * Math.floor(Fs[Ks + Qs]), es), es.scaleAndAddToRef(fs, ys));
        Ns(ss[Ds], ss[Ds + 1], ss[Ds + 2], ys, Ms), Ms.toArray(ss, Ds)
      }
      return !0
    }
    class ts {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Ds.m.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class rs {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new ts, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new as, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let us = (() => {
        var ss;
        let Qs, as = Fs.f,
          Bs = [];
        return ss = class extends as {
          static get BILLBOARDMODE_NONE() {
            return Fs.f.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return Fs.f.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return Fs.f.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return Fs.f.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return Fs.f.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return Fs.f.BILLBOARDMODE_USE_POSITION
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
          set da(ss) {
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
            const Qs = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = ss, (1 === Qs && 1 !== ss || 1 !== Qs && 1 === ss) && this._markSubMeshesAsDirty((ss => {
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
            this._internalAbstractMeshDataInfo._material !== ss && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = ss, ss && ss.meshMap && (ss.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.Zk && (this.resetDrawCache(void 0, null == ss), this._unBindEffect()))
          }
          getMaterialForRenderPass(ss) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[ss]
          }
          setMaterialForRenderPass(ss, Qs) {
            this.resetDrawCache(ss), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const fs = this._internalAbstractMeshDataInfo._materialForRenderPass[ss];
            fs?.meshMap?.[this.uniqueId] && (fs.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[ss] = Qs, Qs && Qs.meshMap && (Qs.meshMap[this.uniqueId] = this)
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
            const Qs = this._internalAbstractMeshDataInfo._skeleton;
            Qs && Qs.needInitialSkinMatrix && Qs._unregisterMeshWithPoseMatrix(this), ss && ss.needInitialSkinMatrix && ss._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = ss, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(Qs) {
            var fs;
            let Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(Qs, Ts, !1), fs = this, this._internalAbstractMeshDataInfo = new rs, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = ss.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new ws.e, this.onCollisionPositionChangeObservable = new ws.e, this.onMaterialChangedObservable = new ws.e, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.iA = ss.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = ns.d.Red(), this.outlineWidth = .02, this.overlayColor = ns.d.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.JO = !1, this.IO = !1, this.actionManager = null, this.ellipsoid = new Ds.m(.5, 1, .5), this.ellipsoidOffset = new Ds.m(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new ns.e(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                HV: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new ws.e, this._onCollisionPositionChange = function(ss, Qs) {
                let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                Qs.subtractToRef(fs._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, fs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), fs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > ks.c.CollisionsEpsilon && fs.position.addInPlace(fs._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Ts && fs.onCollideObservable.notifyObservers(Ts), fs.onCollisionPositionChangeObservable.notifyObservers(fs.position)
              }, Ts = this.Rm(), this.layerMask = Ts.defaultRenderableLayerMask, Ts.vDs(this), this._resyncLightSources(), this._uniformBuffer = new Hs.c(this.Rm().tO(), void 0, void 0, Qs, !this.Rm().tO().isWebGPU), this._buildUniformLayout(), Ts.performancePriority) {
              case 2:
                this.IO = !0;
              case 1:
                this.JO = !0, this.iA = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(ss) {
            const Qs = this._uniformBuffer;
            Qs.JQs("world", ss), Qs.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Qs.update()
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
            let Qs = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            Qs += ", # of submeshes: " + (this.Zk ? this.Zk.length : 0);
            const fs = this._internalAbstractMeshDataInfo._skeleton;
            return fs && (Qs += ", skeleton: " + fs.name), ss && (Qs += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Qs += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.HV ? "YES" : "NO")), Qs
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== Fs.f.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(ss) {
            let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (Qs || this.actionManager.isRecursive)) {
              if (!ss) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(ss)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(ss, !1) : null
          }
          _releaseRenderPassId(ss) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.Zk) {
              for (const ss of this.Zk) ss._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const ss of this.Rm().lights) ss.isEnabled() && ss.canAffectMesh(this) && this._lightSources.push(ss);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(ss) {
            const Qs = ss.isEnabled() && ss.canAffectMesh(this),
              fs = this._lightSources.indexOf(ss);
            let Ts = !1;
            if (-1 === fs) {
              if (!Qs) return;
              this._lightSources.push(ss)
            } else {
              if (Qs) return;
              Ts = !0, this._lightSources.splice(fs, 1)
            }
            this._markSubMeshesAsLightDirty(Ts)
          }
          _unBindEffect() {
            for (const ss of this.Zk) ss.setEffect(null)
          }
          _removeLightSource(ss, Qs) {
            const fs = this._lightSources.indexOf(ss); - 1 !== fs && (this._lightSources.splice(fs, 1), this._markSubMeshesAsLightDirty(Qs))
          }
          _markSubMeshesAsDirty(ss) {
            if (this.Zk)
              for (const Qs of this.Zk)
                for (let fs = 0; fs < Qs._drawWrappers.length; ++fs) {
                  const Ts = Qs._drawWrappers[fs];
                  Ts && Ts.defines && Ts.defines.markAllAsDirty && ss(Ts.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((Qs => Qs.markAsLightDirty(ss)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((ss => ss.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((ss => ss.markAsMiscDirty()))
          }
          VTs(ss) {
            return this._currentRenderId = Number.MAX_VALUE, super.VTs(ss), this._isDirty = !0, this
          }
          resetDrawCache(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.Zk)
              for (const fs of this.Zk) fs.resetDrawCache(ss, Qs)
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
          BDs() {
            return null
          }
          getVerticesData(ss) {
            return null
          }
          setVerticesData(ss, Qs, fs, Ts) {
            return this
          }
          updateVerticesData(ss, Qs, fs, Ts) {
            return this
          }
          setIndices(ss, Qs) {
            return this
          }
          isVerticesDataPresent(ss) {
            return !1
          }
          XV() {
            return this._masterMesh ? this._masterMesh.XV() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.XV()
          }
          setBoundingInfo(ss) {
            return this._boundingInfo = ss, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(ss, Qs, fs) {
            return this._boundingInfo = new Us.b(ss, Qs, fs), this._boundingInfo
          }
          normalizeToUnitCube() {
            let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              fs = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(ss, Qs, fs)
          }
          get useBones() {
            return this.skeleton && this.Rm().skeletonsEnabled && this.isVerticesDataPresent(Ks.n.MatricesIndicesKind) && this.isVerticesDataPresent(Ks.n.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(ss) {}
          _activate(ss, Qs) {
            return this._renderId = ss, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === Fs.f.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get wV() {
            return !1
          }
          get EFs() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(ss, Qs, fs) {
            return this.position.addInPlace(this.calcMovePOV(ss, Qs, fs)), this
          }
          calcMovePOV(ss, Qs, fs) {
            const Ts = new Ds.c;
            (this.rotationQuaternion ? this.rotationQuaternion : Ds.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(Ts);
            const ws = Ds.m.Zero(),
              Ks = this.definedFacingForward ? -1 : 1;
            return Ds.m.TransformCoordinatesFromFloatsToRef(ss * Ks, Qs, fs * Ks, Ts, ws), ws
          }
          rotatePOV(ss, Qs, fs) {
            return this.rotation.addInPlace(this.calcRotatePOV(ss, Qs, fs)), this
          }
          calcRotatePOV(ss, Qs, fs) {
            const Ts = this.definedFacingForward ? 1 : -1;
            return new Ds.m(ss * Ts, Qs, fs * Ts)
          }
          _refreshBoundingInfo(ss, Qs) {
            if (ss) {
              const fs = (0, es.g)(ss, 0, this.getTotalVertices(), Qs);
              this._boundingInfo ? this._boundingInfo.reConstruct(fs.minimum, fs.maximum) : this._boundingInfo = new Us.b(fs.minimum, fs.maximum)
            }
            if (this.Zk)
              for (let fs = 0; fs < this.Zk.length; fs++) this.Zk[fs].refreshBoundingInfo(ss);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(ss) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(ss.minimum, ss.maximum) : this._boundingInfo = new Us.b(ss.minimum, ss.maximum), this.Zk)
              for (let Qs = 0; Qs < this.Zk.length; Qs++) this.Zk[Qs].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(ss, Qs, fs, Ts, ws, ls, Fs) {
            ! function(ss, Qs, fs, Ts, ws, ls, Fs) {
              const vs = Ds.i.rO[0],
                Us = Ds.i.Matrix[0],
                Hs = Ds.i.Matrix[1],
                as = Qs === Ks.n.NormalKind ? Ds.m.TransformNormalFromFloatsToRef : Ds.m.TransformCoordinatesFromFloatsToRef;
              for (let Ks = 0, Bs = 0; Ks < ss.length; Ks += 3, Bs += 4) {
                let Qs, Os;
                for (Us.reset(), Qs = 0; Qs < 4; Qs++) Os = ws[Bs + Qs], Os > 0 && (Ds.c.FromFloat32ArrayToRefScaled(fs, Math.floor(16 * Ts[Bs + Qs]), Os, Hs), Us.addToSelf(Hs));
                if (ls && Fs)
                  for (Qs = 0; Qs < 4; Qs++) Os = Fs[Bs + Qs], Os > 0 && (Ds.c.FromFloat32ArrayToRefScaled(fs, Math.floor(16 * ls[Bs + Qs]), Os, Hs), Us.addToSelf(Hs));
                as(ss[Ks], ss[Ks + 1], ss[Ks + 2], Us, vs), vs.toArray(ss, Ks)
              }
            }(ss, Qs, fs, Ts, ws, ls, Fs)
          }
          _getData(Qs, fs) {
            let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ks.n.PositionKind;
            const ws = Qs.cache,
              ls = ss => {
                if (ws) {
                  const Qs = ws._vertexData || (ws._vertexData = {});
                  return Qs[ss] || this.copyVerticesData(ss, Qs), Qs[ss]
                }
                return this.getVerticesData(ss)
              };
            if (fs || (fs = ls(Ts)), !fs) return null;
            ws ? (ws._outputData ? ws._outputData.set(fs) : ws._outputData = new Float32Array(fs), fs = ws._outputData) : (Qs.applyMorph && this.morphTargetManager || Qs.applySkeleton && this.skeleton || Qs.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (fs = fs.slice()), Qs.applyMorph && this.morphTargetManager && function(ss, Qs, fs) {
              let Ts;
              switch (Qs) {
                case Ks.n.PositionKind:
                  Ts = ss => ss.getPositions();
                  break;
                case Ks.n.NormalKind:
                  Ts = ss => ss.getNormals();
                  break;
                case Ks.n.TangentKind:
                  Ts = ss => ss.getTangents();
                  break;
                case Ks.n.UVKind:
                  Ts = ss => ss.getUVs();
                  break;
                case Ks.n.UV2Kind:
                  Ts = ss => ss.getUV2s();
                  break;
                case Ks.n.ColorKind:
                  Ts = ss => ss.getColors();
                  break;
                default:
                  return
              }
              for (let ws = 0; ws < ss.length; ws++) {
                let Qs = ss[ws];
                for (let Ds = 0; Ds < fs.numTargets; Ds++) {
                  const Ks = fs.getTarget(Ds),
                    ls = Ks.influence;
                  if (0 !== ls) {
                    const fs = Ts(Ks);
                    fs && (Qs += (fs[ws] - ss[ws]) * ls)
                  }
                }
                ss[ws] = Qs
              }
            }(fs, Ts, this.morphTargetManager);
            const Fs = this.bakedVertexAnimationManager;
            let vs = !1;
            if (Qs.applyBakedVertexAnimation && Fs?.isEnabled) {
              const ss = ls(Ks.n.MatricesIndicesKind),
                ws = ls(Ks.n.MatricesWeightsKind);
              if (ws && ss) {
                const Ds = this.numBoneInfluencers > 4,
                  Us = Ds ? ls(Ks.n.MatricesIndicesExtraKind) : null,
                  Hs = Ds ? ls(Ks.n.MatricesWeightsExtraKind) : null;
                vs = ds(fs, Ts, Fs, Qs.bakedVertexAnimationSettings ?? Fs.animationParameters, ss, ws, Us, Hs, this.numBoneInfluencers)
              }
            }
            if (!vs && Qs.applySkeleton && this.skeleton) {
              const Qs = ls(Ks.n.MatricesIndicesKind),
                ws = ls(Ks.n.MatricesWeightsKind);
              if (ws && Qs) {
                const Ds = this.numBoneInfluencers > 4,
                  Fs = Ds ? ls(Ks.n.MatricesIndicesExtraKind) : null,
                  vs = Ds ? ls(Ks.n.MatricesWeightsExtraKind) : null,
                  Us = this.skeleton.getTransformMatrices(this);
                ss._ApplySkeleton(fs, Ts, Us, Qs, ws, Fs, vs)
              }
            }
            if (!1 !== Qs.updatePositionsArray && Ts === Ks.n.PositionKind) {
              const ss = this._internalAbstractMeshDataInfo._positions || [],
                Qs = ss.length;
              if (ss.length = fs.length / 3, Qs < ss.length)
                for (let fs = Qs; fs < ss.length; fs++) ss[fs] = new Ds.m;
              for (let Ts = 0, ws = 0; Ts < ss.length; Ts++, ws += 3) ss[Ts].WQs(fs[ws], fs[ws + 1], fs[ws + 2]);
              this._internalAbstractMeshDataInfo._positions = ss
            }
            return fs
          }
          getNormalsData() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: ss,
              applyMorph: Qs,
              updatePositionsArray: !1
            }, null, Ks.n.NormalKind)
          }
          E_() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: ss,
              applyMorph: Qs,
              updatePositionsArray: !1
            }, fs, Ks.n.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Us.b(Ds.m.Zero(), Ds.m.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(ss) {
            if (!this.Zk) return this;
            const Qs = this.Zk.length;
            for (let fs = 0; fs < Qs; fs++) {
              const Ts = this.Zk[fs];
              (Qs > 1 || !Ts.IsGlobal) && Ts.updateBoundingInfo(ss)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.IO || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(ss) {
            return this.XV().isInFrustum(ss, this.cullingStrategy)
          }
          isCompletelyInFrustum(ss) {
            return this.XV().isCompletelyInFrustum(ss)
          }
          pFs(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              fs = arguments.length > 2 ? arguments[2] : void 0;
            const Ts = this.XV(),
              ws = ss.XV();
            if (Ts.intersects(ws, Qs)) return !0;
            if (fs)
              for (const Ds of this.getChildMeshes())
                if (Ds.pFs(ss, Qs, !0)) return !0;
            return !1
          }
          intersectsPoint(ss) {
            return this.XV().intersectsPoint(ss)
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
            let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const fs = this.Rm().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = fs.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, fs.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, ss, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, Qs), this
          }
          _collideForSubMesh(ss, Qs, fs) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!ss._lastColliderWorldVertices || !ss._lastColliderTransformMatrix.equals(Qs)) {
              ss._lastColliderTransformMatrix = Qs.clone(), ss._lastColliderWorldVertices = [], ss._trianglePlanes = [];
              const fs = ss.verticesStart,
                Ts = ss.verticesStart + ss.verticesCount;
              for (let ws = fs; ws < Ts; ws++) ss._lastColliderWorldVertices.push(Ds.m.TransformCoordinates(this._positions[ws], Qs))
            }
            return fs._collide(ss._trianglePlanes, ss._lastColliderWorldVertices, this.BDs(), ss.indexStart, ss.indexStart + ss.indexCount, ss.verticesStart, !!ss.pO(), this, this._shouldConvertRHS(), 7 === ss.pO()?.fillMode), this
          }
          _processCollisionsForSubMeshes(ss, Qs) {
            const fs = this._scene.getCollidingSubMeshCandidates(this, ss),
              Ts = fs.length;
            for (let ws = 0; ws < Ts; ws++) {
              const Ds = fs.data[ws];
              Ts > 1 && !Ds._checkCollision(ss) || this._collideForSubMesh(Ds, Qs, ss)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(ss) {
            if (!this.XV()._checkCollision(ss)) return this;
            const Qs = Ds.i.Matrix[0],
              fs = Ds.i.Matrix[1];
            return Ds.c.ScalingToRef(1 / ss._radius.x, 1 / ss._radius.y, 1 / ss._radius.z, Qs), this.worldMatrixFromCache.multiplyToRef(Qs, fs), this._processCollisionsForSubMeshes(ss, fs), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(ss, Qs, fs) {
            let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ws = arguments.length > 4 ? arguments[4] : void 0,
              Ks = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const ls = new vs.c,
              Fs = this.getClassName(),
              Us = "InstancedLinesMesh" === Fs || "LinesMesh" === Fs || "GreasedLineMesh" === Fs ? this.intersectionThreshold : 0,
              Hs = this.XV();
            if (!this.Zk) return ls;
            if (!Ks && (!ss.intersectsSphere(Hs.NFs, Us) || !ss.intersectsBox(Hs.boundingBox, Us))) return ls;
            if (Ts) return ls.hit = !Ks, ls.pickedMesh = Ks ? null : this, ls.distance = Ks ? 0 : Ds.m.Distance(ss.origin, Hs.NFs.center), ls.subMeshId = 0, ls;
            if (!this._generatePointsArray()) return ls;
            let as = null;
            const Bs = this._scene.getIntersectingSubMeshCandidates(this, ss),
              Os = Bs.length;
            let As = !1;
            for (let Ds = 0; Ds < Os; Ds++) {
              const ss = Bs.data[Ds].pO();
              if (ss && (7 == ss.fillMode || 0 == ss.fillMode || 1 == ss.fillMode || 2 == ss.fillMode || 4 == ss.fillMode)) {
                As = !0;
                break
              }
            }
            if (!As) return ls.hit = !0, ls.pickedMesh = this, ls.distance = Ds.m.Distance(ss.origin, Hs.NFs.center), ls.subMeshId = -1, ls;
            for (let Ds = 0; Ds < Os; Ds++) {
              const Ts = Bs.data[Ds];
              if (Os > 1 && !Ks && !Ts.canIntersects(ss)) continue;
              const ws = Ts.intersects(ss, this._positions, this.BDs(), Qs, fs);
              if (ws && (Qs || !as || ws.distance < as.distance) && (as = ws, as.subMeshId = Ts._id, as._internalSubMeshId = Ds, Qs)) break
            }
            if (as) {
              const Qs = ws ?? this.getWorldMatrix(),
                fs = Ds.i.rO[0],
                Ts = Ds.i.rO[1];
              Ds.m.TransformCoordinatesToRef(ss.origin, Qs, fs), ss.direction.scaleToRef(as.distance, Ts);
              const Ks = Ds.m.TransformNormal(Ts, Qs).addInPlace(fs);
              return ls.hit = !0, ls.distance = Ds.m.Distance(fs, Ks), ls.pickedPoint = Ks, ls.pickedMesh = this, ls.bu = as.bu || 0, ls.bv = as.bv || 0, ls.subMeshFaceId = as.faceId, ls.faceId = as.faceId + Bs.data[as._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), ls.subMeshId = as.subMeshId, ls
            }
            return ls
          }
          clone(ss, Qs, fs) {
            return null
          }
          releaseSubMeshes() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.Zk)
              for (; this.Zk.length;) this.Zk[0].dispose(ss);
            else this.Zk = [];
            return this
          }
          dispose(ss) {
            let Qs, fs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const Ts = this.Rm();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), Ts.freeActiveMeshes(), Ts.freeRenderingGroups(), Ts.renderingManager.maintainStateBetweenFrames && Ts.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((ss => ss !== this && ss.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), Qs = 0; Qs < this._intersectionsInProgress.length; Qs++) {
              const ss = this._intersectionsInProgress[Qs],
                fs = ss._intersectionsInProgress.indexOf(this);
              ss._intersectionsInProgress.splice(fs, 1)
            }
            this._intersectionsInProgress.length = 0;
            const ws = Ts.lights;
            for (const Ks of ws) {
              let ss = Ks.includedOnlyMeshes.indexOf(this); - 1 !== ss && Ks.includedOnlyMeshes.splice(ss, 1), ss = Ks.excludedMeshes.indexOf(this), -1 !== ss && Ks.excludedMeshes.splice(ss, 1);
              const Qs = Ks.getShadowGenerators();
              if (Qs) {
                const fs = Qs.values();
                for (let Qs = fs.next(); !0 !== Qs.done; Qs = fs.next()) {
                  const fs = Qs.value.getShadowMap();
                  fs && fs.renderList && (ss = fs.renderList.indexOf(this), -1 !== ss && fs.renderList.splice(ss, 1))
                }
              }
            }
            this.releaseSubMeshes(Ts._isDisposing);
            const Ds = Ts.tO();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Ds.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Ds.wipeCaches(), Ts.cV(this), this._parentContainer) {
              const ss = this._parentContainer.meshes.indexOf(this);
              ss > -1 && this._parentContainer.meshes.splice(ss, 1), this._parentContainer = null
            }
            if (fs && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !ss)
              for (Qs = 0; Qs < Ts.Lk.length; Qs++) Ts.Lk[Qs].emitter === this && (Ts.Lk[Qs].dispose(), Qs--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(ss, fs)
          }
          _initFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            ss.facetNormals || (ss.facetNormals = []), ss.facetPositions || (ss.facetPositions = []), ss.facetPartitioning || (ss.facetPartitioning = new Array), ss.facetNb = this.BDs().length / 3 | 0, ss.partitioningSubdivisions = ss.partitioningSubdivisions ? ss.partitioningSubdivisions : 10, ss.partitioningBBoxRatio = ss.partitioningBBoxRatio ? ss.partitioningBBoxRatio : 1.01;
            for (let Qs = 0; Qs < ss.facetNb; Qs++) ss.facetNormals[Qs] = Ds.m.Zero(), ss.facetPositions[Qs] = Ds.m.Zero();
            return ss.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            ss.facetDataEnabled || this._initFacetData();
            const Qs = this.getVerticesData(Ks.n.PositionKind),
              fs = this.BDs(),
              Ts = this.getVerticesData(Ks.n.NormalKind)?.slice(),
              ws = this.XV();
            if (ss.facetDepthSort && !ss.facetDepthSortEnabled) {
              if (ss.facetDepthSortEnabled = !0, fs instanceof Uint16Array) ss.depthSortedIndices = new Uint16Array(fs);
              else if (fs instanceof Uint32Array) ss.depthSortedIndices = new Uint32Array(fs);
              else {
                let Qs = !1;
                for (let ss = 0; ss < fs.length; ss++)
                  if (fs[ss] > 65535) {
                    Qs = !0;
                    break
                  } ss.depthSortedIndices = Qs ? new Uint32Array(fs) : new Uint16Array(fs)
              }
              if (ss.facetDepthSortFunction = function(ss, Qs) {
                  return Qs.sqDistance - ss.sqDistance
                }, !ss.facetDepthSortFrom) {
                const Qs = this.Rm().activeCamera;
                ss.facetDepthSortFrom = Qs ? Qs.position : Ds.m.Zero()
              }
              ss.depthSortedFacets = [];
              for (let Qs = 0; Qs < ss.facetNb; Qs++) {
                const fs = {
                  ind: 3 * Qs,
                  sqDistance: 0
                };
                ss.depthSortedFacets.push(fs)
              }
              ss.invertedMatrix = Ds.c.Identity(), ss.facetDepthSortOrigin = Ds.m.Zero()
            }
            ss.bbSize.x = ws.maximum.x - ws.minimum.x > Ns.e ? ws.maximum.x - ws.minimum.x : Ns.e, ss.bbSize.y = ws.maximum.y - ws.minimum.y > Ns.e ? ws.maximum.y - ws.minimum.y : Ns.e, ss.bbSize.z = ws.maximum.z - ws.minimum.z > Ns.e ? ws.maximum.z - ws.minimum.z : Ns.e;
            let Fs = ss.bbSize.x > ss.bbSize.y ? ss.bbSize.x : ss.bbSize.y;
            if (Fs = Fs > ss.bbSize.z ? Fs : ss.bbSize.z, ss.subDiv.max = ss.partitioningSubdivisions, ss.subDiv.X = Math.floor(ss.subDiv.max * ss.bbSize.x / Fs), ss.subDiv.Y = Math.floor(ss.subDiv.max * ss.bbSize.y / Fs), ss.subDiv.Z = Math.floor(ss.subDiv.max * ss.bbSize.z / Fs), ss.subDiv.X = ss.subDiv.X < 1 ? 1 : ss.subDiv.X, ss.subDiv.Y = ss.subDiv.Y < 1 ? 1 : ss.subDiv.Y, ss.subDiv.Z = ss.subDiv.Z < 1 ? 1 : ss.subDiv.Z, ss.facetParameters.facetNormals = this.getFacetLocalNormals(), ss.facetParameters.facetPositions = this.getFacetLocalPositions(), ss.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), ss.facetParameters.bInfo = ws, ss.facetParameters.bbSize = ss.bbSize, ss.facetParameters.subDiv = ss.subDiv, ss.facetParameters.ratio = this.partitioningBBoxRatio, ss.facetParameters.depthSort = ss.facetDepthSort, ss.facetDepthSort && ss.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(ss.invertedMatrix), Ds.m.TransformCoordinatesToRef(ss.facetDepthSortFrom, ss.invertedMatrix, ss.facetDepthSortOrigin), ss.facetParameters.distanceTo = ss.facetDepthSortOrigin), ss.facetParameters.depthSortedFacets = ss.depthSortedFacets, Ts && ls.d.ComputeNormals(Qs, fs, Ts, ss.facetParameters), ss.facetDepthSort && ss.facetDepthSortEnabled) {
              ss.depthSortedFacets.sort(ss.facetDepthSortFunction);
              const Qs = ss.depthSortedIndices.length / 3 | 0;
              for (let Ts = 0; Ts < Qs; Ts++) {
                const Qs = ss.depthSortedFacets[Ts].ind;
                ss.depthSortedIndices[3 * Ts] = fs[Qs], ss.depthSortedIndices[3 * Ts + 1] = fs[Qs + 1], ss.depthSortedIndices[3 * Ts + 2] = fs[Qs + 2]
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
            const Qs = Ds.m.Zero();
            return this.getFacetPositionToRef(ss, Qs), Qs
          }
          getFacetPositionToRef(ss, Qs) {
            const fs = this.getFacetLocalPositions()[ss],
              Ts = this.getWorldMatrix();
            return Ds.m.TransformCoordinatesToRef(fs, Ts, Qs), this
          }
          getFacetNormal(ss) {
            const Qs = Ds.m.Zero();
            return this.getFacetNormalToRef(ss, Qs), Qs
          }
          getFacetNormalToRef(ss, Qs) {
            const fs = this.getFacetLocalNormals()[ss];
            return Ds.m.TransformNormalToRef(fs, this.getWorldMatrix(), Qs), this
          }
          getFacetsAtLocalCoordinates(ss, Qs, fs) {
            const Ts = this.XV(),
              ws = this._internalAbstractMeshDataInfo._facetData,
              Ds = Math.floor((ss - Ts.minimum.x * ws.partitioningBBoxRatio) * ws.subDiv.X * ws.partitioningBBoxRatio / ws.bbSize.x),
              Ks = Math.floor((Qs - Ts.minimum.y * ws.partitioningBBoxRatio) * ws.subDiv.Y * ws.partitioningBBoxRatio / ws.bbSize.y),
              ls = Math.floor((fs - Ts.minimum.z * ws.partitioningBBoxRatio) * ws.subDiv.Z * ws.partitioningBBoxRatio / ws.bbSize.z);
            return Ds < 0 || Ds > ws.subDiv.max || Ks < 0 || Ks > ws.subDiv.max || ls < 0 || ls > ws.subDiv.max ? null : ws.facetPartitioning[Ds + ws.subDiv.max * Ks + ws.subDiv.max * ws.subDiv.max * ls]
          }
          getClosestFacetAtCoordinates(ss, Qs, fs, Ts) {
            let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Ks = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const ls = this.getWorldMatrix(),
              Fs = Ds.i.Matrix[5];
            ls.invertToRef(Fs);
            const vs = Ds.i.rO[8];
            Ds.m.TransformCoordinatesFromFloatsToRef(ss, Qs, fs, Fs, vs);
            const Us = this.getClosestFacetAtLocalCoordinates(vs.x, vs.y, vs.z, Ts, ws, Ks);
            return Ts && Ds.m.TransformCoordinatesFromFloatsToRef(Ts.x, Ts.y, Ts.z, ls, Ts), Us
          }
          getClosestFacetAtLocalCoordinates(ss, Qs, fs, Ts) {
            let ws, Ds, Ks, ls, Fs, vs, Us, Hs, as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Bs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Os = null;
            const As = this.getFacetLocalPositions(),
              Ms = this.getFacetLocalNormals(),
              ys = this.getFacetsAtLocalCoordinates(ss, Qs, fs);
            if (!ys) return null;
            let es, ns, Ns, cs, Gs = Number.MAX_VALUE;
            for (let Cs = 0; Cs < ys.length; Cs++) ns = ys[Cs], Ns = Ms[ns], cs = As[ns], ls = (ss - cs.x) * Ns.x + (Qs - cs.y) * Ns.y + (fs - cs.z) * Ns.z, (!as || as && Bs && ls >= 0 || as && !Bs && ls <= 0) && (ls = Ns.x * cs.x + Ns.y * cs.y + Ns.z * cs.z, Fs = -(Ns.x * ss + Ns.y * Qs + Ns.z * fs - ls) / (Ns.x * Ns.x + Ns.y * Ns.y + Ns.z * Ns.z), vs = ss + Ns.x * Fs, Us = Qs + Ns.y * Fs, Hs = fs + Ns.z * Fs, ws = vs - ss, Ds = Us - Qs, Ks = Hs - fs, es = ws * ws + Ds * Ds + Ks * Ks, es < Gs && (Gs = es, Os = ns, Ts && (Ts.x = vs, Ts.y = Us, Ts.z = Hs)));
            return Os
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const ss = this._internalAbstractMeshDataInfo._facetData;
            return ss.facetDataEnabled && (ss.facetDataEnabled = !1, ss.facetPositions = [], ss.facetNormals = [], ss.facetPartitioning = new Array, ss.facetParameters = {}, ss.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(ss, Qs) {
            return this
          }
          createNormals(ss) {
            const Qs = this.getVerticesData(Ks.n.PositionKind),
              fs = this.BDs();
            let Ts;
            return Ts = this.isVerticesDataPresent(Ks.n.NormalKind) ? this.getVerticesData(Ks.n.NormalKind) : [], ls.d.ComputeNormals(Qs, fs, Ts, {
              useRightHandedSystem: this.Rm().useRightHandedSystem
            }), this.setVerticesData(Ks.n.NormalKind, Ts, ss), this
          }
          async optimizeIndicesAsync() {
            const ss = this.BDs();
            if (!ss) return this;
            const {
              OptimizeIndices: Qs
            } = await fs.e(675).then((() => fs(55383)));
            return Qs(ss), this.setIndices(ss, this.getTotalVertices()), this
          }
          alignWithNormal(ss, Qs) {
            Qs || (Qs = cs.d.Y);
            const fs = Ds.i.rO[0],
              Ts = Ds.i.rO[1];
            return Ds.m.CrossToRef(Qs, ss, Ts), Ds.m.CrossToRef(ss, Ts, fs), this.rotationQuaternion ? Ds.d.RotationQuaternionFromAxisToRef(fs, ss, Ts, this.rotationQuaternion) : Ds.m.RotationFromAxisToRef(fs, ss, Ts, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, Ms.i)("EdgesRenderer")
          }
          enableEdgesRendering(ss, Qs, fs) {
            throw (0, Ms.i)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.Lk.filter((ss => ss.emitter === this))
          }
        }, (() => {
          const fs = "function" === typeof Symbol && Symbol.metadata ? Object.create(as[Symbol.metadata] ?? null) : void 0;
          Qs = [Cs.i.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, Ts.i)(ss, null, Qs, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: ss => "_ApplySkeleton" in ss,
              get: ss => ss._ApplySkeleton
            },
            metadata: fs
          }, null, Bs), fs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fs
          })
        })(), ss.OCCLUSION_TYPE_NONE = ((0, Ts.l)(ss, Bs), 0), ss.OCCLUSION_TYPE_OPTIMISTIC = 1, ss.OCCLUSION_TYPE_STRICT = 2, ss.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, ss.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, ss.CULLINGSTRATEGY_STANDARD = 0, ss.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, ss.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, ss.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, ss.DefaultIsPickable = !0, ss
      })(),
      Is = !1;

    function ps() {
      Is || (Is = !0, (0, hs.h)("BABYLON.AbstractMesh", us))
    }(Bs = us.prototype).createOrUpdateSubmeshesOctree ?? (Bs.createOrUpdateSubmeshesOctree = (0, Ms.h)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Os = us.prototype).getPhysicsImpostor ?? (Os.getPhysicsImpostor = (0, Ms.h)("AbstractMesh", "getPhysicsImpostor")), (As = us.prototype).setPhysicsLinkWith ?? (As.setPhysicsLinkWith = (0, Ms.h)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(us.prototype, "occlusionRetryCount") || Object.defineProperty(us.prototype, "occlusionRetryCount", (0, Ms.f)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(us.prototype, "occlusionType") || Object.defineProperty(us.prototype, "occlusionType", (0, Ms.f)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(us.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(us.prototype, "occlusionQueryAlgorithmType", (0, Ms.f)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(us.prototype, "isOccluded") || Object.defineProperty(us.prototype, "isOccluded", (0, Ms.f)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(us.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(us.prototype, "isOcclusionQueryInProgress", (0, Ms.f)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(us.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(us.prototype, "forceRenderingWhenOccluded", (0, Ms.f)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(us.prototype, "occlusionForRenderPassId") || Object.defineProperty(us.prototype, "occlusionForRenderPassId", (0, Ms.f)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(us.prototype, "decalMap") || Object.defineProperty(us.prototype, "decalMap", (0, Ms.f)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(us.prototype, "YV") || Object.defineProperty(us.prototype, "YV", (0, Ms.f)("AbstractMesh", "YV")), Object.getOwnPropertyDescriptor(us.prototype, "physicsImpostor") || Object.defineProperty(us.prototype, "physicsImpostor", (0, Ms.f)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(us.prototype, "showBoundingBox") || Object.defineProperty(us.prototype, "showBoundingBox", (0, Ms.f)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(us.prototype, "edgesRenderer") || Object.defineProperty(us.prototype, "edgesRenderer", (0, Ms.f)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(us.prototype, "renderOutline") || Object.defineProperty(us.prototype, "renderOutline", (0, Ms.f)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(us.prototype, "renderOverlay") || Object.defineProperty(us.prototype, "renderOverlay", (0, Ms.f)("AbstractMesh", "renderOverlay"))
  },
  42808: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ys
    });
    var Ts = fs(39049),
      ws = fs(39168),
      Ds = fs(42802),
      Ks = fs(42534),
      ls = fs(42679),
      Fs = fs(42814),
      vs = fs(42691),
      Us = fs(42490),
      Hs = fs(40759),
      as = fs(42425),
      Bs = fs(42707),
      Os = fs(39074),
      As = fs(42819),
      Ms = fs(42466);
    class ys {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(ss) {
        this._boundingBias ? this._boundingBias.RJ(ss) : this._boundingBias = ss.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(ss) {
        const Qs = new ys(ys.RandomId(), ss.Rm());
        return Qs.applyToMesh(ss), Qs
      }
      get meshes() {
        return this._meshes
      }
      constructor(ss, Qs, fs) {
        let ws = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new Ts.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new Ts.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Qs || Os.c.LastCreatedScene, this._scene && (this.id = ss, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.tO(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = ws, null !== Ks && (this._totalVertices = Ks), fs ? this.setAllVerticesData(fs, ws) : null === Ks && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), Ds && (this.applyToMesh(Ds), Ds.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      Rm() {
        return this._scene
      }
      tO() {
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
        for (const Qs in this._vertexBuffers) ss.add(this._vertexBuffers[Qs].getWrapperBuffer());
        ss.forEach((ss => {
          ss._rebuild()
        }))
      }
      setAllVerticesData(ss, Qs) {
        ss.applyToGeometry(this, Qs), this._notifyUpdate()
      }
      setVerticesData(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        fs && Array.isArray(Qs) && (Qs = new Float32Array(Qs));
        const ws = new Ks.n(this._engine, Qs, ss, {
          updatable: fs,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: Ts,
          label: "Geometry_" + this.id + "_" + ss
        });
        this.setVerticesBuffer(ws)
      }
      removeVerticesData(ss) {
        this._vertexBuffers[ss] && (this._vertexBuffers[ss].dispose(), delete this._vertexBuffers[ss]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const ws = ss.getKind();
        this._vertexBuffers[ws] && fs && this._vertexBuffers[ws].dispose(), ss._buffer && ss._ownsBuffer && ss._buffer._increaseReferences(), this._vertexBuffers[ws] = ss;
        const Ds = this._meshes,
          ls = Ds.length;
        if (ws === Ks.n.PositionKind) {
          this._totalVertices = Qs ?? ss._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : ss.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const fs = this._extend && this._extend.minimum || new Ts.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            ws = this._extend && this._extend.maximum || new Ts.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let ss = 0; ss < ls; ss++) {
            const Qs = Ds[ss];
            Qs.buildBoundingInfo(fs, ws), Qs._createGlobalSubMesh(Qs.isUnIndexed), Qs.computeWorldMatrix(!0), Qs.synchronizeInstances()
          }
        }
        this._notifyUpdate(ws)
      }
      updateVerticesDataDirectly(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ws = this.getVertexBuffer(ss);
        ws && (ws.updateDirectly(Qs, fs, Ts), this._notifyUpdate(ss))
      }
      updateVerticesData(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = this.getVertexBuffer(ss);
        Ts && (Ts.update(Qs), ss === Ks.n.PositionKind && this._updateBoundingInfo(fs, Qs), this._notifyUpdate(ss))
      }
      _updateBoundingInfo(ss, Qs) {
        if (ss && this._updateExtend(Qs), this._resetPointsArrayCache(), ss) {
          const ss = this._meshes;
          for (const Qs of ss) {
            Qs.hasBoundingInfo ? Qs.XV().reConstruct(this._extend.minimum, this._extend.maximum) : Qs.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const ss = Qs.Zk;
            for (const Qs of ss) Qs.refreshBoundingInfo()
          }
        }
      }
      _bind(ss, Qs, fs, Ts) {
        if (!ss) return;
        void 0 === Qs && (Qs = this._indexBuffer);
        const ws = this.getVertexBuffers();
        if (!ws) return;
        if (Qs != this._indexBuffer || !this._vertexArrayObjects && !Ts) return void this._engine.bindBuffers(ws, Qs, ss, fs);
        const Ds = Ts || this._vertexArrayObjects,
          Ks = this._engine;
        Ds[ss.key] || (Ds[ss.key] = Ks.recordVertexArrayObject(ws, Qs, ss, fs)), Ks.bindVertexArrayObject(Ds[ss.key], Qs)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(ss, Qs, fs) {
        const Ts = this.getVertexBuffer(ss);
        return Ts ? Ts.getFloatData(this._totalVertices, fs || Qs && 1 !== this._meshes.length) : null
      }
      copyVerticesData(ss, Qs) {
        const fs = this.getVertexBuffer(ss);
        if (!fs) return;
        Qs[ss] || (Qs[ss] = new Float32Array(this._totalVertices * fs.getSize()));
        const Ts = fs.getData();
        Ts && (0, Ms.g)(Ts, fs.getSize(), fs.type, fs.byteOffset, fs.byteStride, fs.normalized, this._totalVertices, Qs[ss])
      }
      isVertexBufferUpdatable(ss) {
        const Qs = this._vertexBuffers[ss];
        return !!Qs && Qs.isUpdatable()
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
        let Qs;
        if (!this._vertexBuffers && this._delayInfo)
          for (Qs in this._delayInfo) ss.push(Qs);
        else
          for (Qs in this._vertexBuffers) ss.push(Qs);
        return ss
      }
      updateIndices(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const Ts = ss.length !== this._indices.length;
            if (fs || (this._indices = ss.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, ss, Qs), Ts)
              for (const ss of this._meshes) ss._createGlobalSubMesh(!0)
          } else this.setIndices(ss, null, !0)
      }
      setIndexBuffer(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = ss, this._totalVertices = Qs, this._totalIndices = fs, ss.is32Bits = null === Ts ? Qs > 65535 : Ts;
        for (const ws of this._meshes) ws._createGlobalSubMesh(!0), ws.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = ss, this._indexBufferIsUpdatable = fs, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, fs, "Geometry_" + this.id + "_IndexBuffer")), void 0 != Qs && (this._totalVertices = Qs);
        for (const ws of this._meshes) ws._createGlobalSubMesh(!Ts), ws.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      BDs(ss, Qs) {
        if (!this.isReady()) return null;
        const fs = this._indices;
        return Qs || ss && 1 !== this._meshes.length ? fs.slice() : fs
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        ss && this._vertexArrayObjects && this._vertexArrayObjects[ss.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[ss.key]), delete this._vertexArrayObjects[ss.key])
      }
      releaseForMesh(ss, Qs) {
        const fs = this._meshes,
          Ts = fs.indexOf(ss); - 1 !== Ts && (fs.splice(Ts, 1), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject(), ss._geometry = null, 0 === fs.length && Qs && this.dispose())
      }
      applyToMesh(ss) {
        if (ss._geometry === this) return;
        const Qs = ss._geometry;
        Qs && Qs.releaseForMesh(ss), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject();
        const fs = this._meshes;
        ss._geometry = this, ss._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), fs.push(ss), this.isReady() ? this._applyToMesh(ss) : this._boundingInfo && ss.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!ss && (ss = this.getVerticesData(Ks.n.PositionKind), !ss)) return;
          this._extend = (0, Bs.g)(ss, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(ss) {
        for (const Qs in this._vertexBuffers) {
          const fs = this._vertexBuffers[Qs];
          fs._buffer.getBuffer() || fs.create(), Qs === Ks.n.PositionKind && (this._extend || this._updateExtend(), ss.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ss._createGlobalSubMesh(ss.isUnIndexed), ss._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), ss._syncGeometryWithMorphTargetManager(), ss.synchronizeInstances()
      }
      _notifyUpdate(ss) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, ss), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const Qs of this._meshes) Qs._markSubMeshesAsAttributesDirty()
      }
      load(ss, Qs) {
        2 !== this.delayLoadState && (this.isReady() ? Qs && Qs() : (this.delayLoadState = 2, this._queueLoad(ss, Qs)))
      }
      _queueLoad(ss, Qs) {
        this.delayLoadingFile && (ss.addPendingData(this), (async () => {
          try {
            const fs = await ss._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void ss.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(fs), this), this.delayLoadState = 1, this._delayInfo = [], ss.removePendingData(this);
            const Ts = this._meshes,
              ws = Ts.length;
            for (let ss = 0; ss < ws; ss++) this._applyToMesh(Ts[ss]);
            Qs && Qs()
          } catch (fs) {
            ss.removePendingData(this), ss.bZ || Hs.e.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${fs}`)
          }
        })())
      }
      toLeftHanded() {
        const ss = this.BDs(!1);
        if (null != ss && ss.length > 0) {
          for (let Qs = 0; Qs < ss.length; Qs += 3) {
            const fs = ss[Qs + 0];
            ss[Qs + 0] = ss[Qs + 2], ss[Qs + 2] = fs
          }
          this.setIndices(ss)
        }
        const Qs = this.getVerticesData(Ks.n.PositionKind, !1);
        if (null != Qs && Qs.length > 0) {
          for (let ss = 0; ss < Qs.length; ss += 3) Qs[ss + 2] = -Qs[ss + 2];
          this.setVerticesData(Ks.n.PositionKind, Qs, !1)
        }
        const fs = this.getVerticesData(Ks.n.NormalKind, !1);
        if (null != fs && fs.length > 0) {
          for (let ss = 0; ss < fs.length; ss += 3) fs[ss + 2] = -fs[ss + 2];
          this.setVerticesData(Ks.n.NormalKind, fs, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const ss = this.getVerticesData(Ks.n.PositionKind);
        if (!ss || 0 === ss.length) return !1;
        for (let Qs = 3 * this._positionsCache.length, fs = this._positionsCache.length; Qs < ss.length; Qs += 3, ++fs) this._positionsCache[fs] = Ts.m.FromArray(ss, Qs);
        for (let Qs = 0, fs = 0; Qs < ss.length; Qs += 3, ++fs) this._positionsCache[fs].set(ss[0 + Qs], ss[1 + Qs], ss[2 + Qs]);
        return this._positionsCache.length = ss.length / 3, this._positions = this._positionsCache, !0
      }
      bZ() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const fs in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[fs]);
          this._vertexArrayObjects = {};
          const ss = this._meshes,
            Qs = ss.length;
          for (let fs = 0; fs < Qs; fs++) ss[fs]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const ss = this._meshes,
          Qs = ss.length;
        let fs;
        for (fs = 0; fs < Qs; fs++) this.releaseForMesh(ss[fs]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const Ts in this._vertexBuffers) this._vertexBuffers[Ts].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const ss = this._parentContainer.geometries.indexOf(this);
          ss > -1 && this._parentContainer.geometries.splice(ss, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(ss) {
        const Qs = new ys(ss, this._scene),
          fs = this.BDs(void 0, !0);
        fs && Qs.setIndices(fs);
        let Ts, ws = !1;
        for (Ts in this._vertexBuffers) {
          const ss = this.getVertexBuffer(Ts),
            fs = ss.getData();
          if (!fs) continue;
          const Ds = ss.isUpdatable(),
            ls = ss.getSize(),
            {
              type: Fs,
              byteOffset: vs,
              byteStride: Us,
              normalized: Hs
            } = ss;
          ws = ws || Ds;
          let as = this._totalVertices;
          if (ss.getIsInstanced()) {
            let ss;
            ss = fs instanceof Array ? 4 * fs.length : fs.byteLength, as = ss / Us
          }
          const Bs = (0, Ms.r)(fs, ls, Fs, vs, Us, as, !0),
            Os = new Ks.n(this._engine, Bs, Ts, {
              updatable: Ds,
              useBytes: !1,
              stride: ls,
              size: ls,
              offset: 0,
              type: Fs,
              normalized: Hs,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            });
          Qs.setVerticesBuffer(Os, as)
        }
        for (Ts in Qs._updatable = ws, Qs.delayLoadState = this.delayLoadState, Qs.delayLoadingFile = this.delayLoadingFile, Qs._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) Qs._delayInfo = Qs._delayInfo || [], Qs._delayInfo.push(Ts);
        return Qs._boundingInfo = new vs.b(this._extend.minimum, this._extend.maximum), Qs
      }
      serialize() {
        const ss = {};
        return ss.id = this.id, ss.uniqueId = this.uniqueId, ss.updatable = this._updatable, as.d && as.d.HasTags(this) && (ss.tags = as.d.GetTags(this)), ss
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
        return this.isVerticesDataPresent(Ks.n.PositionKind) && (ss.positions = this._toNumberArray(this.getVerticesData(Ks.n.PositionKind)), this.isVertexBufferUpdatable(Ks.n.PositionKind) && (ss.positionsUpdatable = !0)), this.isVerticesDataPresent(Ks.n.NormalKind) && (ss.normals = this._toNumberArray(this.getVerticesData(Ks.n.NormalKind)), this.isVertexBufferUpdatable(Ks.n.NormalKind) && (ss.normalsUpdatable = !0)), this.isVerticesDataPresent(Ks.n.TangentKind) && (ss.tangents = this._toNumberArray(this.getVerticesData(Ks.n.TangentKind)), this.isVertexBufferUpdatable(Ks.n.TangentKind) && (ss.tangentsUpdatable = !0)), this.isVerticesDataPresent(Ks.n.UVKind) && (ss.uvs = this._toNumberArray(this.getVerticesData(Ks.n.UVKind)), this.isVertexBufferUpdatable(Ks.n.UVKind) && (ss.uvsUpdatable = !0)), this.isVerticesDataPresent(Ks.n.UV2Kind) && (ss.uvs2 = this._toNumberArray(this.getVerticesData(Ks.n.UV2Kind)), this.isVertexBufferUpdatable(Ks.n.UV2Kind) && (ss.uvs2Updatable = !0)), this.isVerticesDataPresent(Ks.n.UV3Kind) && (ss.uvs3 = this._toNumberArray(this.getVerticesData(Ks.n.UV3Kind)), this.isVertexBufferUpdatable(Ks.n.UV3Kind) && (ss.uvs3Updatable = !0)), this.isVerticesDataPresent(Ks.n.UV4Kind) && (ss.uvs4 = this._toNumberArray(this.getVerticesData(Ks.n.UV4Kind)), this.isVertexBufferUpdatable(Ks.n.UV4Kind) && (ss.uvs4Updatable = !0)), this.isVerticesDataPresent(Ks.n.UV5Kind) && (ss.uvs5 = this._toNumberArray(this.getVerticesData(Ks.n.UV5Kind)), this.isVertexBufferUpdatable(Ks.n.UV5Kind) && (ss.uvs5Updatable = !0)), this.isVerticesDataPresent(Ks.n.UV6Kind) && (ss.uvs6 = this._toNumberArray(this.getVerticesData(Ks.n.UV6Kind)), this.isVertexBufferUpdatable(Ks.n.UV6Kind) && (ss.uvs6Updatable = !0)), this.isVerticesDataPresent(Ks.n.ColorKind) && (ss.colors = this._toNumberArray(this.getVerticesData(Ks.n.ColorKind)), this.isVertexBufferUpdatable(Ks.n.ColorKind) && (ss.colorsUpdatable = !0)), this.isVerticesDataPresent(Ks.n.MatricesIndicesKind) && (ss.matricesIndices = this._toNumberArray(this.getVerticesData(Ks.n.MatricesIndicesKind)), ss.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(Ks.n.MatricesIndicesKind) && (ss.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(Ks.n.MatricesWeightsKind) && (ss.matricesWeights = this._toNumberArray(this.getVerticesData(Ks.n.MatricesWeightsKind)), this.isVertexBufferUpdatable(Ks.n.MatricesWeightsKind) && (ss.matricesWeightsUpdatable = !0)), ss.indices = this._toNumberArray(this.BDs()), ss
      }
      static ExtractFromMesh(ss, Qs) {
        const fs = ss._geometry;
        return fs ? fs.copy(Qs) : null
      }
      static RandomId() {
        return Us.k.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(ss, Qs) {
        for (let fs = 0; fs < Qs.geometries.length; fs++)
          if (Qs.geometries[fs]._loadedUniqueId === ss) return Qs.geometries[fs];
        return null
      }
      static _ImportGeometry(ss, Qs) {
        const fs = Qs.Rm(),
          Ts = ss.geometryUniqueId,
          Ds = ss.geometryId;
        if (Ts || Ds) {
          const ss = Ts ? this._GetGeometryByLoadedUniqueId(Ts, fs) : fs.getGeometryById(Ds);
          ss && ss.applyToMesh(Qs)
        } else if (ss instanceof ArrayBuffer) {
          const fs = Qs._binaryInfo;
          if (fs.positionsAttrDesc && fs.positionsAttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.positionsAttrDesc.offset, fs.positionsAttrDesc.count);
            Qs.setVerticesData(Ks.n.PositionKind, Ts, !1)
          }
          if (fs.normalsAttrDesc && fs.normalsAttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.normalsAttrDesc.offset, fs.normalsAttrDesc.count);
            Qs.setVerticesData(Ks.n.NormalKind, Ts, !1)
          }
          if (fs.tangetsAttrDesc && fs.tangetsAttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.tangetsAttrDesc.offset, fs.tangetsAttrDesc.count);
            Qs.setVerticesData(Ks.n.TangentKind, Ts, !1)
          }
          if (fs.uvsAttrDesc && fs.uvsAttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.uvsAttrDesc.offset, fs.uvsAttrDesc.count);
            if (As.b)
              for (let ss = 1; ss < Ts.length; ss += 2) Ts[ss] = 1 - Ts[ss];
            Qs.setVerticesData(Ks.n.UVKind, Ts, !1)
          }
          if (fs.uvs2AttrDesc && fs.uvs2AttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.uvs2AttrDesc.offset, fs.uvs2AttrDesc.count);
            if (As.b)
              for (let ss = 1; ss < Ts.length; ss += 2) Ts[ss] = 1 - Ts[ss];
            Qs.setVerticesData(Ks.n.UV2Kind, Ts, !1)
          }
          if (fs.uvs3AttrDesc && fs.uvs3AttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.uvs3AttrDesc.offset, fs.uvs3AttrDesc.count);
            if (As.b)
              for (let ss = 1; ss < Ts.length; ss += 2) Ts[ss] = 1 - Ts[ss];
            Qs.setVerticesData(Ks.n.UV3Kind, Ts, !1)
          }
          if (fs.uvs4AttrDesc && fs.uvs4AttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.uvs4AttrDesc.offset, fs.uvs4AttrDesc.count);
            if (As.b)
              for (let ss = 1; ss < Ts.length; ss += 2) Ts[ss] = 1 - Ts[ss];
            Qs.setVerticesData(Ks.n.UV4Kind, Ts, !1)
          }
          if (fs.uvs5AttrDesc && fs.uvs5AttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.uvs5AttrDesc.offset, fs.uvs5AttrDesc.count);
            if (As.b)
              for (let ss = 1; ss < Ts.length; ss += 2) Ts[ss] = 1 - Ts[ss];
            Qs.setVerticesData(Ks.n.UV5Kind, Ts, !1)
          }
          if (fs.uvs6AttrDesc && fs.uvs6AttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.uvs6AttrDesc.offset, fs.uvs6AttrDesc.count);
            if (As.b)
              for (let ss = 1; ss < Ts.length; ss += 2) Ts[ss] = 1 - Ts[ss];
            Qs.setVerticesData(Ks.n.UV6Kind, Ts, !1)
          }
          if (fs.colorsAttrDesc && fs.colorsAttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.colorsAttrDesc.offset, fs.colorsAttrDesc.count);
            Qs.setVerticesData(Ks.n.ColorKind, Ts, !1, fs.colorsAttrDesc.stride)
          }
          if (fs.matricesIndicesAttrDesc && fs.matricesIndicesAttrDesc.count > 0) {
            const Ts = new Int32Array(ss, fs.matricesIndicesAttrDesc.offset, fs.matricesIndicesAttrDesc.count),
              ws = [];
            for (let ss = 0; ss < Ts.length; ss++) {
              const Qs = Ts[ss];
              ws.push(255 & Qs), ws.push((65280 & Qs) >> 8), ws.push((16711680 & Qs) >> 16), ws.push(Qs >> 24 & 255)
            }
            Qs.setVerticesData(Ks.n.MatricesIndicesKind, ws, !1)
          }
          if (fs.matricesIndicesExtraAttrDesc && fs.matricesIndicesExtraAttrDesc.count > 0) {
            const Ts = new Int32Array(ss, fs.matricesIndicesExtraAttrDesc.offset, fs.matricesIndicesExtraAttrDesc.count),
              ws = [];
            for (let ss = 0; ss < Ts.length; ss++) {
              const Qs = Ts[ss];
              ws.push(255 & Qs), ws.push((65280 & Qs) >> 8), ws.push((16711680 & Qs) >> 16), ws.push(Qs >> 24 & 255)
            }
            Qs.setVerticesData(Ks.n.MatricesIndicesExtraKind, ws, !1)
          }
          if (fs.matricesWeightsAttrDesc && fs.matricesWeightsAttrDesc.count > 0) {
            const Ts = new Float32Array(ss, fs.matricesWeightsAttrDesc.offset, fs.matricesWeightsAttrDesc.count);
            Qs.setVerticesData(Ks.n.MatricesWeightsKind, Ts, !1)
          }
          if (fs.indicesAttrDesc && fs.indicesAttrDesc.count > 0) {
            const Ts = new Int32Array(ss, fs.indicesAttrDesc.offset, fs.indicesAttrDesc.count);
            Qs.setIndices(Ts, null)
          }
          if (fs.subMeshesAttrDesc && fs.subMeshesAttrDesc.count > 0) {
            const Ts = new Int32Array(ss, fs.subMeshesAttrDesc.offset, 5 * fs.subMeshesAttrDesc.count);
            Qs.Zk = [];
            for (let ss = 0; ss < fs.subMeshesAttrDesc.count; ss++) {
              const fs = Ts[5 * ss + 0],
                ws = Ts[5 * ss + 1],
                Ds = Ts[5 * ss + 2],
                Ks = Ts[5 * ss + 3],
                Fs = Ts[5 * ss + 4];
              ls.c.AddToMesh(fs, ws, Ds, Ks, Fs, Qs)
            }
          }
        } else if (ss.positions && ss.normals && ss.indices) {
          if (Qs.setVerticesData(Ks.n.PositionKind, ss.positions, ss.positions._updatable || ss.positionsUpdatable), Qs.setVerticesData(Ks.n.NormalKind, ss.normals, ss.normals._updatable || ss.normalsUpdatable), ss.tangents && Qs.setVerticesData(Ks.n.TangentKind, ss.tangents, ss.tangents._updatable || ss.tangentsUpdatable), ss.uvs && Qs.setVerticesData(Ks.n.UVKind, ss.uvs, ss.uvs._updatable || ss.uvsUpdatable), ss.uvs2 && Qs.setVerticesData(Ks.n.UV2Kind, ss.uvs2, ss.uvs2._updatable || ss.uvs2Updatable), ss.uvs3 && Qs.setVerticesData(Ks.n.UV3Kind, ss.uvs3, ss.uvs3._updatable || ss.uvs3Updatable), ss.uvs4 && Qs.setVerticesData(Ks.n.UV4Kind, ss.uvs4, ss.uvs4._updatable || ss.uvs4Updatable), ss.uvs5 && Qs.setVerticesData(Ks.n.UV5Kind, ss.uvs5, ss.uvs5._updatable || ss.uvs5Updatable), ss.uvs6 && Qs.setVerticesData(Ks.n.UV6Kind, ss.uvs6, ss.uvs6._updatable || ss.uvs6Updatable), ss.colors && Qs.setVerticesData(Ks.n.ColorKind, ws.e.CheckColors4(ss.colors, ss.positions.length / 3), ss.colors._updatable), ss.matricesIndices)
            if (ss.matricesIndices._isExpanded || ss.matricesIndicesExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExpanded, Qs.setVerticesData(Ks.n.MatricesIndicesKind, ss.matricesIndices, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable);
            else {
              const fs = [];
              for (let Qs = 0; Qs < ss.matricesIndices.length; Qs++) {
                const Ts = ss.matricesIndices[Qs];
                fs.push(255 & Ts), fs.push((65280 & Ts) >> 8), fs.push((16711680 & Ts) >> 16), fs.push(Ts >> 24 & 255)
              }
              Qs.setVerticesData(Ks.n.MatricesIndicesKind, fs, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable)
            } if (ss.matricesIndicesExtra)
            if (ss.matricesIndicesExtraExpanded || ss.matricesIndicesExtra._isExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExtraExpanded, Qs.setVerticesData(Ks.n.MatricesIndicesExtraKind, ss.matricesIndicesExtra, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable);
            else {
              const fs = [];
              for (let Qs = 0; Qs < ss.matricesIndicesExtra.length; Qs++) {
                const Ts = ss.matricesIndicesExtra[Qs];
                fs.push(255 & Ts), fs.push((65280 & Ts) >> 8), fs.push((16711680 & Ts) >> 16), fs.push(Ts >> 24 & 255)
              }
              Qs.setVerticesData(Ks.n.MatricesIndicesExtraKind, fs, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable)
            } ss.matricesWeights && (ys._CleanMatricesWeights(ss, Qs), Qs.setVerticesData(Ks.n.MatricesWeightsKind, ss.matricesWeights, ss.matricesWeights._updatable)), ss.matricesWeightsExtra && Qs.setVerticesData(Ks.n.MatricesWeightsExtraKind, ss.matricesWeightsExtra, ss.matricesWeights._updatable), Qs.setIndices(ss.indices, null)
        }
        if (ss.Zk) {
          Qs.Zk = [];
          for (let fs = 0; fs < ss.Zk.length; fs++) {
            const Ts = ss.Zk[fs];
            ls.c.AddToMesh(Ts.materialIndex, Ts.verticesStart, Ts.verticesCount, Ts.indexStart, Ts.indexCount, Qs)
          }
        }
        Qs._shouldGenerateFlatShading && (Qs.convertToFlatShadedMesh(), Qs._shouldGenerateFlatShading = !1), Qs.computeWorldMatrix(!0), fs.onMeshImportedObservable.notifyObservers(Qs)
      }
      static _CleanMatricesWeights(ss, Qs) {
        const fs = .001;
        if (!Fs.b.CleanBoneMatrixWeights) return;
        let Ts;
        if (!(ss.skeletonId > -1)) return;
        {
          const fs = Qs.Rm().getLastSkeletonById(ss.skeletonId);
          if (!fs) return;
          Ts = fs.bones.length
        }
        const ws = Qs.getVerticesData(Ks.n.MatricesIndicesKind),
          Ds = Qs.getVerticesData(Ks.n.MatricesIndicesExtraKind),
          ls = ss.matricesWeights,
          vs = ss.matricesWeightsExtra,
          Us = ss.numBoneInfluencer,
          Hs = ls.length;
        for (let Ks = 0; Ks < Hs; Ks += 4) {
          let ss = 0,
            Qs = -1;
          for (let Ts = 0; Ts < 4; Ts++) {
            const ws = ls[Ks + Ts];
            ss += ws, ws < fs && Qs < 0 && (Qs = Ts)
          }
          if (vs)
            for (let Ts = 0; Ts < 4; Ts++) {
              const ws = vs[Ks + Ts];
              ss += ws, ws < fs && Qs < 0 && (Qs = Ts + 4)
            }
          if ((Qs < 0 || Qs > Us - 1) && (Qs = Us - 1), ss > fs) {
            const Qs = 1 / ss;
            for (let ss = 0; ss < 4; ss++) ls[Ks + ss] *= Qs;
            if (vs)
              for (let ss = 0; ss < 4; ss++) vs[Ks + ss] *= Qs
          } else Qs >= 4 ? (vs[Ks + Qs - 4] = 1 - ss, Ds[Ks + Qs - 4] = Ts) : (ls[Ks + Qs] = 1 - ss, ws[Ks + Qs] = Ts)
        }
        Qs.setVerticesData(Ks.n.MatricesIndicesKind, ws), ss.matricesWeightsExtra && Qs.setVerticesData(Ks.n.MatricesIndicesExtraKind, Ds)
      }
      static Parse(ss, Qs, fs) {
        const ws = new ys(ss.id, Qs, void 0, ss.updatable);
        return ws._loadedUniqueId = ss.uniqueId, as.d && as.d.AddTagsTo(ws, ss.tags), ss.delayLoadingFile ? (ws.delayLoadState = 4, ws.delayLoadingFile = fs + ss.delayLoadingFile, ws._boundingInfo = new vs.b(Ts.m.FromArray(ss.boundingBoxMinimum), Ts.m.FromArray(ss.boundingBoxMaximum)), ws._delayInfo = [], ss.hasUVs && ws._delayInfo.push(Ks.n.UVKind), ss.hasUVs2 && ws._delayInfo.push(Ks.n.UV2Kind), ss.hasUVs3 && ws._delayInfo.push(Ks.n.UV3Kind), ss.hasUVs4 && ws._delayInfo.push(Ks.n.UV4Kind), ss.hasUVs5 && ws._delayInfo.push(Ks.n.UV5Kind), ss.hasUVs6 && ws._delayInfo.push(Ks.n.UV6Kind), ss.hasColors && ws._delayInfo.push(Ks.n.ColorKind), ss.hasMatricesIndices && ws._delayInfo.push(Ks.n.MatricesIndicesKind), ss.hasMatricesWeights && ws._delayInfo.push(Ks.n.MatricesWeightsKind), ws._delayLoadingFunction = Ds.d.ImportVertexData) : Ds.d.ImportVertexData(ss, ws), Qs.pushGeometry(ws, !0), ws
      }
    }
  },
  42851: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Hs,
      d: () => Os
    });
    var Ts = fs(39049),
      ws = fs(40759),
      Ds = fs(42825),
      Ks = fs(42789),
      ls = fs(40750),
      Fs = fs(42834),
      vs = fs(42534),
      Us = fs(39095);
    class Hs extends Ds.d {
      constructor(ss, Qs) {
        super(ss, Qs.Rm()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Qs.LQs(this), this._sourceMesh = Qs, this._unIndexed = Qs._unIndexed, this.position.RJ(Qs.position), this.rotation.RJ(Qs.rotation), this.cH.RJ(Qs.cH), Qs.rotationQuaternion && (this.rotationQuaternion = Qs.rotationQuaternion.clone()), this.animations = Qs.animations.slice();
        for (const fs of Qs.getAnimationRanges()) null != fs && this.createAnimationRange(fs.name, fs.from, fs.to);
        if (this.infiniteDistance = Qs.infiniteDistance, this.setPivotMatrix(Qs.getPivotMatrix()), Qs.skeleton || Qs.morphTargetManager || !Qs.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const ss = Qs.XV();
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
        this._sourceMesh?.receiveShadows !== ss && ws.e.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(ss) {
        this._sourceMesh?.material !== ss && ws.e.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(ss) {
        this._sourceMesh?.visibility !== ss && ws.e.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(ss) {
        this._sourceMesh?.skeleton !== ss && ws.e.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(ss) {
        this._sourceMesh && ss !== this._sourceMesh.renderingGroupId && ws.e.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(ss) {
        this._sourceMesh && ss !== this._sourceMesh.meshBlendingTag && ws.e.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get zFs() {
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
      getVerticesData(ss, Qs, fs) {
        return this._sourceMesh.getVerticesData(ss, Qs, fs)
      }
      copyVerticesData(ss, Qs) {
        this._sourceMesh.copyVerticesData(ss, Qs)
      }
      getVertexBuffer(ss, Qs) {
        return this._sourceMesh.getVertexBuffer(ss, Qs)
      }
      setVerticesData(ss, Qs, fs, Ts) {
        return this.zFs && this.zFs.setVerticesData(ss, Qs, fs, Ts), this.zFs
      }
      updateVerticesData(ss, Qs, fs, Ts) {
        return this.zFs && this.zFs.updateVerticesData(ss, Qs, fs, Ts), this.zFs
      }
      setIndices(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.zFs && this.zFs.setIndices(ss, Qs), this.zFs
      }
      isVerticesDataPresent(ss) {
        return this._sourceMesh.isVerticesDataPresent(ss)
      }
      BDs() {
        return this._sourceMesh.BDs()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let ss, Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          fs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.XV().isLocked) return this;
        ss = "object" === typeof Qs ? Qs : {
          applySkeleton: Qs,
          applyMorph: fs
        };
        const Ts = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(ss, null, vs.n.PositionKind), Ts), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(ss, Qs) {
        if (super._activate(ss, Qs), this._sourceMesh.Zk || ws.e.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, ss), Qs) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== Fs.f.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new Ts.c);
          const ss = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, Ts.i.rO[7].RJ(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.RJ(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.RJ(Ts.i.rO[7]), this._currentLOD._masterMesh = ss, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get wV() {
        return !0
      }
      getLOD(ss) {
        if (!ss) return this;
        const Qs = this.zFs.getLODLevels();
        if (Qs && 0 !== Qs.length) {
          const Qs = this.XV();
          this._currentLOD = this.zFs.getLOD(ss, Qs.NFs)
        } else this._currentLOD = this.zFs;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(ss) {
        return this.zFs._preActivateForIntermediateRendering(ss)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.Zk)
          for (let ss = 0; ss < this._sourceMesh.Zk.length; ss++) this._sourceMesh.Zk[ss].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.XV().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const Ts = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(ss);
        if (ls.e.DeepCopy(this, Ts, ["name", "Zk", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "zFs", "wV", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "EFs", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "Fvs", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), Qs && (Ts.parent = Qs), !fs)
          for (let ws = 0; ws < this.Rm().meshes.length; ws++) {
            const ss = this.Rm().meshes[ws];
            ss.parent === this && ss.clone(ss.name, Ts)
          }
        return Ts.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(Ts), Ts
      }
      dispose(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.tQs(this), super.dispose(ss, Qs)
      }
      _serializeAsParent(ss) {
        super._serializeAsParent(ss), ss.parentId = this._sourceMesh.uniqueId, ss.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const Ts = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0, Qs && Qs.newSourcedMesh);
        Ts && fs && fs(this, Ts);
        for (const ws of this.getChildTransformNodes(!0)) ws.instantiateHierarchy(Ts, Qs, fs);
        return Ts
      }
    }
    let as = !1;

    function Bs(ss, Qs, fs, Ts, ws) {
      for (let Ds = 0; Ds < Qs.length; Ds++) {
        const Ks = ss[Qs[Ds]] ?? 0,
          ls = ws + fs[Ds];
        Ks.toArray ? Ks.toArray(Ts, ls) : Ks.copyToArray ? Ks.copyToArray(Ts, ls) : Ts[ls] = Ks
      }
    }

    function Os() {
      as || (as = !0, Ks.d._instancedMeshFactory = (ss, Qs) => {
        const fs = new Hs(ss, Qs);
        if (Qs.YV) {
          fs.YV = {};
          for (const ss in Qs.YV) fs.YV[ss] = Qs.YV[ss]
        }
        return fs
      }, Ks.d.prototype.zV = function(ss, Qs) {
        if (!this.YV) {
          this.YV = {};
          for (const ss of this.instances) ss.YV = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.tO().getCaps().vertexArrayObject ? {} : void 0
        }), this.YV[ss] = null, this._userInstancedBuffersStorage.strides[ss] = Qs;
        const fs = this._userInstancedBuffersStorage;
        fs.interleavedKinds = [], fs.interleavedOffsets = [], fs.interleavedRowStride = 0;
        for (const Ts in fs.strides) fs.interleavedKinds.push(Ts), fs.interleavedOffsets.push(fs.interleavedRowStride), fs.interleavedRowStride += fs.strides[Ts];
        fs.interleavedData = new Float32Array(32 * fs.interleavedRowStride);
        for (const Ts in fs.interleavedBuffers) fs.interleavedBuffers[Ts].buffer.dispose();
        fs.interleavedBuffers = {}, fs.vertexBuffers[ss] = null;
        for (const Ts of this.instances) Ts.YV[ss] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, Ks.d.prototype._processInstancedBuffers = function(ss, Qs) {
        const fs = this._userInstancedBuffersStorage,
          Ts = fs.interleavedRowStride;
        if (!Ts) return;
        const ws = ss ? ss.length : 0,
          Ds = (ws + 1) * Ts;
        let Ks = fs.interleavedData;
        if (Ks.length < Ds) {
          let ss = Ks.length;
          for (; ss < Ds;) ss *= 2;
          Ks = fs.interleavedData = new Float32Array(ss)
        }
        const ls = fs.interleavedKinds,
          Fs = fs.interleavedOffsets;
        let Us = 0;
        Qs && (Bs(this.YV, ls, Fs, Ks, Us), Us += Ts);
        for (let vs = 0; vs < ws; vs++) Bs(ss[vs].YV, ls, Fs, Ks, Us), Us += Ts;
        let Hs = "shared",
          as = fs.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (Hs = this._instanceDataStorage.engine.currentRenderPassId, fs.renderPasses || (fs.renderPasses = {}), fs.renderPasses[Hs] || (fs.renderPasses[Hs] = {}), as = fs.renderPasses[Hs]);
        const Os = fs.interleavedBuffers[Hs];
        let As = !Os || Os.data !== Ks;
        for (let vs = 0; !As && vs < ls.length; vs++) As = !as[ls[vs]];
        if (!As) return void Os.buffer.updateDirectly(Ks, 0);
        Os?.buffer.dispose();
        const Ms = new vs.c(this.tO(), Ks, !0, Ts, !1, !0);
        for (let vs = 0; vs < ls.length; vs++) {
          const ss = ls[vs],
            Qs = Ms.createVertexBuffer(ss, Fs[vs], fs.strides[ss]);
          Qs.hashCode += Qs.byteOffset * 2 ** 24, as[ss] = Qs
        }
        fs.interleavedBuffers[Hs] = {
          buffer: Ms,
          data: Ks
        }, this._invalidateInstanceVertexArrayObject()
      }, Ks.d.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const ss in this._userInstancedBuffersStorage.vertexArrayObjects) this.tO().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[ss]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, Ks.d.prototype._disposeInstanceSpecificData = function() {
        for (const Qs in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[Qs].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const Qs in this.YV) this._userInstancedBuffersStorage.vertexBuffers[Qs] && this._userInstancedBuffersStorage.vertexBuffers[Qs].dispose();
        const ss = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (ss) {
          for (const Qs in ss) ss[Qs].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.YV = {}
      }, (0, Us.h)("BABYLON.InstancedMesh", Hs))
    }
  },
  42789: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ss,
      f: () => QQ,
      g: () => gs
    });
    var Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys = fs(39081),
      es = fs(42490),
      ns = fs(42441),
      Ns = fs(40750),
      cs = fs(42425),
      Gs = fs(42794),
      Cs = fs(42593),
      ks = fs(39049),
      hs = fs(39168),
      Zs = fs(42601),
      Ls = fs(42534),
      ds = fs(42802),
      ts = fs(42808),
      rs = fs(42825),
      us = fs(42679),
      Is = fs(42676),
      ps = fs(42767),
      xs = fs(42842),
      qs = fs(42814),
      ms = fs(42422),
      is = fs(40759),
      Vs = fs(39095),
      Es = fs(42282),
      zs = fs(42559);
    class Ys {
      constructor(ss, Qs) {
        this.distanceOrScreenCoverage = ss, this.mesh = Qs
      }
    }
    class gs {}
    class bs {
      constructor() {
        this.batchCache = new Xs(this), this.batchCacheReplacementModeInFrozenMode = new Xs(this), this.instancesBufferSize = 2048
      }
    }
    class Ws {
      constructor() {
        this.renderPasses = {}
      }
    }
    class Xs {
      constructor(ss) {
        this.parent = ss, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class Rs {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class Ps {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const os = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class Ss extends rs.d {
      static _GetDefaultSideOrientation(ss) {
        return ss || Ss.FRONTSIDE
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
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ss && (ss && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(Ls.n.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(Ls.n.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = ss, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new ys.e), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new ys.e), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new ys.e), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new ys.e), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new ys.e), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(ss) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(ss)
      }
      get EFs() {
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
      _copySource(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ws = this.Rm();
        if (ss._geometry && ss._geometry.applyToMesh(this), Ns.e.DeepCopy(ss, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "EFs", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "wV", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "Fvs", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = ss, ws.useClonedMeshMap && (ss._internalMeshDataInfo.meshMap || (ss._internalMeshDataInfo.meshMap = {}), ss._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = ss._originalBuilderSideOrientation, this._creationDataStorage = ss._creationDataStorage, ss._ranges) {
          const Qs = ss._ranges;
          for (const ss in Qs) Object.prototype.hasOwnProperty.call(Qs, ss) && Qs[ss] && this.createAnimationRange(ss, Qs[ss].from, Qs[ss].to)
        }
        if (ss.metadata && ss.metadata.clone ? this.metadata = ss.metadata.clone() : this.metadata = ss.metadata, this._internalMetadata = ss._internalMetadata, this.meshBlendingTag = ss.meshBlendingTag, cs.d && cs.d.HasTags(ss) && cs.d.AddTagsTo(this, cs.d.GetTags(ss, !0)), this.JG(ss.isEnabled(!1)), this.parent = ss.parent, this.setPivotMatrix(ss.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + ss.id, this.material = ss.material, !Qs) {
          const ws = ss.getDescendants(!0);
          for (let ss = 0; ss < ws.length; ss++) {
            const Ds = ws[ss];
            Ds._isMesh ? (os.parent = this, os.doNotCloneChildren = Qs, os.clonePhysicsImpostor = fs, os.cloneThinInstances = Ts, Ds.clone(this.name + "." + Ds.name, os)) : Ds.clone && Ds.clone(this.name + "." + Ds.name, this)
          }
        }
        if (ss.morphTargetManager && (this.morphTargetManager = ss.morphTargetManager), (0, Es.d)(ws.getPhysicsEngine)) {
          const Qs = ws.getPhysicsEngine();
          if (fs && Qs)
            if (1 === Qs.getPluginVersion()) {
              const fs = Qs.getImpostorForPhysicsObject(ss);
              fs && (this.physicsImpostor = fs.clone(this))
            } else 2 === Qs.getPluginVersion() && ss.physicsBody && ss.physicsBody.clone(this)
        }
        for (let Ds = 0; Ds < ws.Lk.length; Ds++) {
          const Qs = ws.Lk[Ds];
          Qs.emitter === ss && Qs.clone(Qs.name, this)
        }
        if (this.skeleton = ss.skeleton, Ts && (ss._thinInstanceDataStorage.matrixData ? (this.VQs("matrix", new Float32Array(ss._thinInstanceDataStorage.matrixData), 16, !ss._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = ss._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = ss._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = ss._thinInstanceDataStorage.matrixBufferSize, ss._userThinInstanceBuffersStorage)) {
          const Qs = ss._userThinInstanceBuffersStorage;
          for (const ss in Qs.data) this.VQs(ss, new Float32Array(Qs.data[ss]), Qs.strides[ss], !Qs.vertexBuffers?.[ss]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[ss] = Qs.sizes[ss]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(ss) {
        let Qs, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ds = arguments.length > 4 ? arguments[4] : void 0,
          Ks = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(ss, fs), this._internalMeshDataInfo = new Ps, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Rs, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = Ss.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, fs = this.Rm(), this._instanceDataStorage = new Ws, this._instanceDataStorage.engine = fs.tO(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new bs), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (ss, Qs, fs) => {
          ss && fs && (this._uniformBuffer ? this.transferToEffect(Qs) : fs.bindOnlyWorldMatrix(Qs))
        };
        let ls = !1;
        if (Ts && void 0 === Ts._addToSceneRootNodes) {
          const ss = Ts;
          Qs = ss.parent ?? null, ws = ss.source ?? null, Ds = ss.doNotCloneChildren ?? !1, Ks = ss.clonePhysicsImpostor ?? !0, ls = ss.cloneThinInstances ?? !1
        } else Qs = Ts;
        ws && this._copySource(ws, Ds, Ks, ls), null !== Qs && (this.parent = Qs), this._instanceDataStorage.hardwareInstancedRendering = this.tO().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ss => {
          ss.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new ys.e(this._internalMeshDataInfo._onMeshReadyObserverAdded), ws && ws.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const Ts = 0 === this.getTotalVertices() || Qs && Qs.doNotInstantiate && (!0 === Qs.doNotInstantiate || Qs.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        Ts.parent = ss || this.parent, Ts.position = this.position.clone(), Ts.cH = this.cH.clone(), this.rotationQuaternion ? Ts.rotationQuaternion = this.rotationQuaternion.clone() : Ts.rotation = this.rotation.clone(), fs && fs(this, Ts);
        for (const ws of this.getChildTransformNodes(!0)) "InstancedMesh" === ws.getClassName() && "Mesh" === Ts.getClassName() && ws.zFs === this ? ws.instantiateHierarchy(Ts, {
          doNotInstantiate: Qs && Qs.doNotInstantiate || !1,
          newSourcedMesh: Ts
        }, fs) : ws.instantiateHierarchy(Ts, Qs, fs);
        return Ts
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(ss) {
        let Qs = super.toString(ss);
        if (Qs += ", n vertices: " + this.getTotalVertices(), Qs += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let fs = 0; fs < this.animations.length; fs++) Qs += ", animation[0]: " + this.animations[fs].toString(ss);
        if (ss)
          if (this._geometry) {
            const ss = this.BDs(),
              fs = this.getVerticesData(Ls.n.PositionKind);
            fs && ss && (Qs += ", flat shading: " + (fs.length / 3 === ss.length ? "YES" : "NO"))
          } else Qs += ", flat shading: UNKNOWN";
        return Qs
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
        this._internalMeshDataInfo._LODLevels.sort(((Qs, fs) => Qs.distanceOrScreenCoverage < fs.distanceOrScreenCoverage ? ss : Qs.distanceOrScreenCoverage > fs.distanceOrScreenCoverage ? -ss : 0))
      }
      addLODLevel(ss, Qs) {
        if (Qs && Qs._masterMesh) return is.e.Warn("You cannot use a mesh as LOD level twice"), this;
        const fs = new Ys(ss, Qs);
        return this._internalMeshDataInfo._LODLevels.push(fs), Qs && (Qs._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(ss) {
        const Qs = this._internalMeshDataInfo;
        for (let fs = 0; fs < Qs._LODLevels.length; fs++) {
          const Ts = Qs._LODLevels[fs];
          if (Ts.distanceOrScreenCoverage === ss) return Ts.mesh
        }
        return null
      }
      removeLODLevel(ss) {
        const Qs = this._internalMeshDataInfo;
        for (let fs = 0; fs < Qs._LODLevels.length; fs++) Qs._LODLevels[fs].mesh === ss && (Qs._LODLevels.splice(fs, 1), ss && (ss._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(ss, Qs) {
        const fs = this._internalMeshDataInfo;
        if (!fs._LODLevels || 0 === fs._LODLevels.length) return this;
        const Ts = Qs || this.XV().NFs,
          ws = ss.mode === Cs.b.ORTHOGRAPHIC_CAMERA ? ss.minZ : Ts.centerWorld.subtract(ss.globalPosition).length();
        let Ds = ws,
          Ks = 1;
        if (fs._useLODScreenCoverage) {
          const Qs = ss.screenArea;
          let fs = Ts.radiusWorld * ss.minZ / ws;
          fs = fs * fs * Math.PI, Ds = fs / Qs, Ks = -1
        }
        if (Ks * fs._LODLevels[fs._LODLevels.length - 1].distanceOrScreenCoverage > Ks * Ds) return this.onLODLevelSelection && this.onLODLevelSelection(Ds, this, this), this;
        for (let ls = 0; ls < fs._LODLevels.length; ls++) {
          const ss = fs._LODLevels[ls];
          if (Ks * ss.distanceOrScreenCoverage < Ks * Ds) {
            if (ss.mesh) {
              if (4 === ss.mesh.delayLoadState) return ss.mesh._checkDelayState(), this;
              if (2 === ss.mesh.delayLoadState) return this;
              ss.mesh._preActivate(), ss.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(Ds, this, ss.mesh), ss.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(Ds, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(ss, Qs, fs, Ts) {
        if (!this._geometry) return null;
        let ws = Ts ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]?.getFloatData(this.instances.length + 1, fs || Qs && 1 !== this._geometry.meshes.length);
        return ws || (ws = this._geometry.getVerticesData(ss, Qs, fs)), ws
      }
      copyVerticesData(ss, Qs) {
        this._geometry && this._geometry.copyVerticesData(ss, Qs)
      }
      getVertexBuffer(ss, Qs) {
        return this._geometry ? (Qs ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]) ?? this._geometry.getVertexBuffer(ss) : null
      }
      isVerticesDataPresent(ss, Qs) {
        return this._geometry ? !Qs && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[ss] || this._geometry.isVerticesDataPresent(ss) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss)
      }
      isVertexBufferUpdatable(ss, Qs) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss);
        if (!Qs) {
          const Qs = this._userInstancedBuffersStorage?.vertexBuffers[ss];
          if (Qs) return Qs.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(ss)
      }
      getVerticesDataKinds(ss) {
        if (!this._geometry) {
          const ss = [];
          if (this._delayInfo)
            for (const Qs of this._delayInfo) ss.push(Qs);
          return ss
        }
        const Qs = this._geometry.getVerticesDataKinds();
        if (!ss && this._userInstancedBuffersStorage)
          for (const fs in this._userInstancedBuffersStorage.vertexBuffers) - 1 === Qs.indexOf(fs) && Qs.push(fs);
        return Qs
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      BDs(ss, Qs) {
        return this._geometry ? this._geometry.BDs(ss, Qs) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(ss)) return !1;
        if (!this.Zk || 0 === this.Zk.length) return !0;
        if (!ss) return !0;
        const fs = this.tO(),
          Ts = this.Rm(),
          ws = Qs || fs.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const Ds = this.material || Ts.defaultMaterial;
        if (Ds)
          if (Ds._storeEffectOnSubMeshes)
            for (const ls of this.Zk) {
              const ss = ls.pO();
              if (ss)
                if (ss._storeEffectOnSubMeshes) {
                  if (!ss.isReadyForSubMesh(this, ls, ws)) return !1
                } else if (!ss.isReady(this, ws)) return !1
            } else if (!Ds.isReady(this, ws)) return !1;
        const Ks = fs.currentRenderPassId;
        for (const ls of this.lightSources) {
          const ss = ls.getShadowGenerators();
          if (!ss) continue;
          const Qs = ss.values();
          for (let Ts = Qs.next(); !0 !== Ts.done; Ts = Qs.next()) {
            const ss = Ts.value;
            if (ss && (!ss.getShadowMap()?.renderList || ss.getShadowMap()?.renderList && -1 !== ss.getShadowMap()?.renderList?.indexOf(this))) {
              const Qs = ss.getShadowMap().renderPassIds ?? [fs.currentRenderPassId];
              for (let Ts = 0; Ts < Qs.length; ++Ts) {
                fs.currentRenderPassId = Qs[Ts];
                for (const Qs of this.Zk)
                  if (!ss.isReady(Qs, ws, Qs.pO()?.needAlphaBlendingForMesh(this) ?? !1)) return fs.currentRenderPassId = Ks, !1
              }
              fs.currentRenderPassId = Ks
            }
          }
        }
        for (const ls of this._internalMeshDataInfo._LODLevels)
          if (ls.mesh && !ls.mesh.isReady(ws)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      xO() {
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
        let Qs = this._instanceDataStorage.renderPasses[ss];
        return Qs || (Qs = new bs, this._instanceDataStorage.renderPasses[ss] = Qs), Qs
      }
      _preActivate() {
        const ss = this._internalMeshDataInfo,
          Qs = this.Rm().getRenderId();
        return ss._preActivateId === Qs || (ss._preActivateId = Qs, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(ss) {
        const Qs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Qs.visibleInstances && (Qs.visibleInstances.intermediateDefaultRenderId = ss), this
      }
      _registerInstanceForRenderId(ss, Qs) {
        const fs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return fs.visibleInstances || (fs.visibleInstances = {
          defaultRenderId: Qs,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), fs.visibleInstances[Qs] || (void 0 === fs.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete fs.visibleInstances[fs.previousRenderId], fs.previousRenderId = Qs, fs.visibleInstances[Qs] = new Array), fs.visibleInstances[Qs].push(ss), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.IO || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let ss, Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          fs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.XV().isLocked) return this;
        ss = "object" === typeof Qs ? Qs : {
          applySkeleton: Qs,
          applyMorph: fs
        };
        const Ts = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(ss, null, Ls.n.PositionKind), Ts), this
      }
      _createGlobalSubMesh(ss) {
        const Qs = this.getTotalVertices();
        if (!Qs || !this.BDs()) return null;
        if (this.Zk && this.Zk.length > 0) {
          const fs = this.BDs();
          if (!fs) return null;
          const Ts = fs.length;
          let ws = !1;
          if (ss) ws = !0;
          else
            for (const ss of this.Zk) {
              if (ss.indexStart + ss.indexCount > Ts) {
                ws = !0;
                break
              }
              if (ss.verticesStart + ss.verticesCount > Qs) {
                ws = !0;
                break
              }
            }
          if (!ws) return this.Zk[0]
        }
        return this.releaseSubMeshes(), new us.c(0, 0, Qs, 0, this.getTotalIndices() || (this.isUnIndexed ? Qs : 0), this)
      }
      subdivide(ss) {
        if (ss < 1) return;
        const Qs = this.getTotalIndices();
        let fs = Qs / ss | 0,
          Ts = 0;
        for (; fs % 3 !== 0;) fs++;
        this.releaseSubMeshes();
        for (let ws = 0; ws < ss && !(Ts >= Qs); ws++) us.c.CreateFromIndices(0, Ts, Ts + fs >= Qs ? Qs - Ts : fs, this, void 0, !1), Ts += fs;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(ss, Qs, fs, Ts);
        else {
          const Ts = new ds.d;
          Ts.set(Qs, ss);
          const ws = this.Rm();
          new ts.d(ts.d.RandomId(), ws, Ts, fs, this)
        }
        return this
      }
      removeVerticesData(ss) {
        this._geometry && this._geometry.removeVerticesData(ss)
      }
      markVerticesDataAsUpdatable(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const fs = this.getVertexBuffer(ss);
        fs && fs.isUpdatable() !== Qs && this.setVerticesData(ss, this.getVerticesData(ss), Qs)
      }
      setVerticesBuffer(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = ts.d.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ss, fs, Qs), this
      }
      updateVerticesData(ss, Qs, fs, Ts) {
        return this._geometry ? (Ts ? (this.makeGeometryUnique(), this.updateVerticesData(ss, Qs, fs, !1)) : this._geometry.updateVerticesData(ss, Qs, fs), this) : this
      }
      updateMeshPositions(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const fs = this.getVerticesData(Ls.n.PositionKind);
        if (!fs) return this;
        if (ss(fs), this.updateVerticesData(Ls.n.PositionKind, fs, !1, !1), Qs) {
          const ss = this.BDs(),
            Qs = this.getVerticesData(Ls.n.NormalKind);
          if (!Qs) return this;
          ds.d.ComputeNormals(fs, ss, Qs), this.updateVerticesData(Ls.n.NormalKind, Qs, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const ss = this._geometry,
          Qs = this._geometry.copy(ts.d.RandomId());
        return ss.releaseForMesh(this, !0), Qs.applyToMesh(this), this
      }
      setIndexBuffer(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ws = this._geometry;
        ws || (ws = new ts.d(ts.d.RandomId(), this.Rm(), void 0, void 0, this)), ws.setIndexBuffer(ss, Qs, fs, Ts)
      }
      setIndices(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(ss, Qs, fs, Ts);
        else {
          const Ts = new ds.d;
          Ts.indices = ss;
          const ws = this.Rm();
          new ts.d(ts.d.RandomId(), ws, Ts, fs, this, Qs)
        }
        return this
      }
      updateIndices(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(ss, Qs, fs), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(ss, Qs, fs) {
        let Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const ws = this.Rm().tO();
        let Ds;
        if (this._unIndexed)
          if (this._getRenderingFillMode(fs) === Is.c.WireFrameFillMode) Ds = ss._getLinesIndexBuffer(this.BDs(), ws);
          else Ds = null;
        else switch (this._getRenderingFillMode(fs)) {
          case Is.c.PointFillMode:
            Ds = null;
            break;
          case Is.c.WireFrameFillMode:
            Ds = ss._getLinesIndexBuffer(this.BDs(), ws);
            break;
          default:
          case Is.c.TriangleFillMode:
            Ds = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(Qs, Ds, Ts)
      }
      _bindDirect(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(ss), fs && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const ss = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const Qs in ss) this._userInstancedBuffersStorage.vertexBuffers[Qs] = ss[Qs]
          }
          this._geometry._bind(ss, Qs, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(ss, Qs);
        return this
      }
      _draw(ss, Qs, fs) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const Ts = this.Rm().tO(),
          ws = Ts._currentMaterialContext,
          Ds = ws && ws.useVertexPulling;
        return this._unIndexed && Qs !== Is.c.WireFrameFillMode || Qs == Is.c.PointFillMode ? Ts.drawArraysType(Qs, ss.verticesStart, ss.verticesCount, this.forcedInstanceCount || fs) : Qs == Is.c.WireFrameFillMode ? Ts.drawElementsType(Qs, 0, ss._linesIndexCount, this.forcedInstanceCount || fs) : Ds ? Ts.drawArraysType(Qs, ss.indexStart, ss.indexCount, this.forcedInstanceCount || fs) : Ts.drawElementsType(Qs, ss.indexStart, ss.indexCount, this.forcedInstanceCount || fs), this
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (Qs) return fs.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[ss] = !1, fs.batchCacheReplacementModeInFrozenMode.renderSelf[ss] = !0, fs.batchCacheReplacementModeInFrozenMode;
          if (fs.previousBatch) return fs.previousBatch
        }
        const Ts = this.Rm(),
          ws = Ts._isInIntermediateRendering(),
          Ds = ws ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          Ks = fs.batchCache;
        if (Ks.mustReturn = !1, Ks.renderSelf[ss] = Qs || !Ds && this.isEnabled() && this.isVisible, Ks.visibleInstances[ss] = null, fs.visibleInstances && !Qs) {
          const Qs = fs.visibleInstances,
            Ds = Ts.getRenderId(),
            ls = ws ? Qs.intermediateDefaultRenderId : Qs.defaultRenderId;
          Ks.visibleInstances[ss] = Qs[Ds], !Ks.visibleInstances[ss] && ls && (Ks.visibleInstances[ss] = Qs[ls])
        }
        return Ks.hardwareInstancedRendering[ss] = !Qs && this._instanceDataStorage.hardwareInstancedRendering && null !== Ks.visibleInstances[ss] && void 0 !== Ks.visibleInstances[ss], fs.previousBatch = Ks, Ks
      }
      _updateInstancedBuffers(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = Qs.visibleInstances[ss._id],
          ls = Ks ? Ks.length : 0,
          Fs = Qs.parent,
          vs = this._instanceDataStorage;
        let Us = Fs.instancesBuffer,
          Hs = Fs.instancesPreviousBuffer,
          as = 0,
          Bs = 0;
        const Os = Qs.renderSelf[ss._id],
          As = this._scene.floatingOriginOffset,
          Ms = !Us || fs !== Fs.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !Fs.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || vs.isFrozen && !Ms) Bs = (Os ? 1 : 0) + ls;
        else {
          const Qs = this.getWorldMatrix();
          if (Os) {
            this._scene.needsPreviousWorldMatrices && (vs.masterMeshPreviousWorldMatrix ? (vs.masterMeshPreviousWorldMatrix.copyToArray(Fs.instancesPreviousData, as), vs.masterMeshPreviousWorldMatrix.RJ(Qs)) : (vs.masterMeshPreviousWorldMatrix = Qs.clone(), vs.masterMeshPreviousWorldMatrix.copyToArray(Fs.instancesPreviousData, as))), Qs.copyToArray(Fs.instancesData, as);
            const ss = Qs.aDs();
            Fs.instancesData[as + 12] = ss[12] - As.x, Fs.instancesData[as + 13] = ss[13] - As.y, Fs.instancesData[as + 14] = ss[14] - As.z, as += 16, Bs++
          }
          if (Ks) {
            if (Ss.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ss.pO()?.needAlphaBlendingForMesh(ss.getRenderingMesh())) {
              const ss = this._scene.activeCamera.globalPosition;
              for (let Qs = 0; Qs < Ks.length; Qs++) {
                const fs = Ks[Qs];
                fs._distanceToCamera = ks.m.Distance(fs.XV().NFs.centerWorld, ss)
              }
              Ks.sort(((ss, Qs) => ss._distanceToCamera > Qs._distanceToCamera ? -1 : ss._distanceToCamera < Qs._distanceToCamera ? 1 : 0))
            }
            for (let ss = 0; ss < Ks.length; ss++) {
              const Qs = Ks[ss],
                fs = Qs.getWorldMatrix();
              fs.copyToArray(Fs.instancesData, as), this._scene.needsPreviousWorldMatrices && (Qs._previousWorldMatrix ? (Qs._previousWorldMatrix.copyToArray(Fs.instancesPreviousData, as), Qs._previousWorldMatrix.RJ(fs)) : (Qs._previousWorldMatrix = fs.clone(), Qs._previousWorldMatrix.copyToArray(Fs.instancesPreviousData, as)));
              const Ts = fs.aDs();
              Fs.instancesData[as + 12] = Ts[12] - As.x, Fs.instancesData[as + 13] = Ts[13] - As.y, Fs.instancesData[as + 14] = Ts[14] - As.z, as += 16, Bs++
            }
          }
        }
        if (Ms) {
          let ss;
          if (Us && Us.dispose(), Hs && Hs.dispose(), Us = new Ls.c(Ts, Fs.instancesData, !0, 16, !1, !0), Fs.instancesBuffer = Us, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.tO().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) ss = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const Qs = this._instanceDataStorage.engine.currentRenderPassId;
            ss = this._userInstancedBuffersStorage.renderPasses[Qs], ss || (this._userInstancedBuffersStorage.renderPasses[Qs] = ss = {})
          }
          ss.world0 = Us.createVertexBuffer("world0", 0, 4), ss.world1 = Us.createVertexBuffer("world1", 4, 4), ss.world2 = Us.createVertexBuffer("world2", 8, 4), ss.world3 = Us.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Hs = new Ls.c(Ts, Fs.instancesPreviousData, !0, 16, !1, !0), Fs.instancesPreviousBuffer = Hs, ss.previousWorld0 = Hs.createVertexBuffer("previousWorld0", 0, 4), ss.previousWorld1 = Hs.createVertexBuffer("previousWorld1", 4, 4), ss.previousWorld2 = Hs.createVertexBuffer("previousWorld2", 8, 4), ss.previousWorld3 = Hs.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (Us.updateDirectly(Fs.instancesData, 0, Bs), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || Hs.updateDirectly(Fs.instancesPreviousData, 0, Bs));
        this._processInstancedBuffers(Ks, Os), Ds && void 0 !== ws && (this.Rm()._activeIndices.addCount(ss.indexCount * Bs, !1), Ts._currentDrawContext && (Ts._currentDrawContext.useInstancing = !0), this._bind(ss, Ds, ws), this._draw(ss, ws, Bs)), !this._scene.needsPreviousWorldMatrices || Ms || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || Hs.updateDirectly(Fs.instancesData, 0, Bs)
      }
      _renderWithInstances(ss, Qs, fs, Ts, ws) {
        const Ds = fs.visibleInstances[ss._id],
          Ks = Ds ? Ds.length : 0,
          ls = fs.parent,
          Fs = ls.instancesBufferSize,
          vs = 16 * (Ks + 1) * 4;
        for (; ls.instancesBufferSize < vs;) ls.instancesBufferSize *= 2;
        return ls.instancesData && Fs == ls.instancesBufferSize || (ls.instancesData = new Float32Array(ls.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !ls.instancesPreviousData || Fs != ls.instancesBufferSize) && (ls.instancesPreviousData = new Float32Array(ls.instancesBufferSize / 4)), this._updateInstancedBuffers(ss, fs, Fs, ws, Qs, Ts), ws.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(ss, Qs, fs, Ts) {
        const ws = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.Rm()._activeIndices.addCount(ss.indexCount * ws, !1), Ts._currentDrawContext && (Ts._currentDrawContext.useInstancing = !0), this._bind(ss, fs, Qs), this._draw(ss, Qs, ws), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, ws) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), Ts.unbindInstanceAttributes()
      }
      _processInstancedBuffers(ss, Qs) {}
      _processRendering(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        const Fs = this.Rm(),
          vs = Fs.tO();
        if (Ts = this._getRenderingFillMode(Ts), Ds && Qs.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(Qs, Ts, fs, vs), this;
        if (Ds) this._renderWithInstances(Qs, Ts, ws, fs, vs);
        else {
          vs._currentDrawContext && (vs._currentDrawContext.useInstancing = !1);
          let fs = 0;
          ws.renderSelf[Qs._id] && (Ks && Ks(!1, ss.getWorldMatrix(), ls), fs++, this._draw(Qs, Ts, this._instanceDataStorage.overridenInstanceCount));
          const Ds = ws.visibleInstances[Qs._id];
          if (Ds) {
            const ss = Ds.length;
            fs += ss;
            for (let fs = 0; fs < ss; fs++) {
              const ss = Ds[fs].getWorldMatrix();
              Ks && Ks(!0, ss, ls), this._draw(Qs, Ts)
            }
          }
          Fs._activeIndices.addCount(Qs.indexCount * fs, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ss?.instancesBuffer && (Qs && ss.instancesBuffer.dispose(), ss.instancesBuffer = null), ss?.instancesPreviousBuffer && (Qs && ss.instancesPreviousBuffer.dispose(), ss.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Qs in this._instanceDataStorage.renderPasses) {
          const fs = this._instanceDataStorage.renderPasses[Qs];
          this._disposeInstanceDataStorageRenderPass(fs, ss)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, ss), this._userInstancedBuffersStorage) {
          for (const Qs in this._userInstancedBuffersStorage.vertexBuffers) {
            const fs = this._userInstancedBuffersStorage.vertexBuffers[Qs];
            fs && (ss && fs.dispose(), this._userInstancedBuffersStorage.vertexBuffers[Qs] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(ss)
      }
      _releaseRenderPassId(ss) {
        const Qs = this._instanceDataStorage.renderPasses[ss];
        if (Qs && (this._disposeInstanceDataStorageRenderPass(Qs, !0), delete this._instanceDataStorage.renderPasses[ss]), this._userInstancedBuffersStorage?.renderPasses) {
          const Qs = this._userInstancedBuffersStorage.renderPasses[ss];
          if (Qs)
            for (const ss in Qs) Qs[ss]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[ss]
        }
        const fs = this._userInstancedBuffersStorage?.interleavedBuffers;
        fs?.[ss] && (fs[ss].buffer.dispose(), delete fs[ss])
      }
      _freeze() {
        if (this.Zk) {
          for (let ss = 0; ss < this.Zk.length; ss++) this._getInstancesRenderList(ss);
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
      renderWithRenderPassId(ss, Qs, fs, Ts) {
        let ws = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Ds = this._scene.tO(),
          Ks = Ds.currentRenderPassId;
        if (void 0 !== ss && (Ds.currentRenderPassId = ss), Ts)(!ws || ws && Ts.isInFrustum(this._scene._frustumPlanes)) && this.render(Ts, !!Qs, fs);
        else
          for (let ls = 0; ls < this.Zk.length; ls++) {
            const ss = this.Zk[ls];
            (!ws || ws && ss.isInFrustum(this._scene._frustumPlanes)) && this.render(ss, !!Qs, fs)
          }
        return void 0 !== ss && (Ds.currentRenderPassId = Ks), this
      }
      directRender() {
        if (!this.Zk) return this;
        for (const ss of this.Zk) this.render(ss, !1);
        return this
      }
      render(ss, Qs, fs) {
        const Ts = this.Rm(),
          ws = Ts.tO();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const Ds = Ts.activeCameras?.length ?? 0,
          Ks = Ds > 1 && Ts.activeCamera === Ts.activeCameras[0] || Ds <= 1,
          ls = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== ws.currentRenderPassId;
        if (Ks && this._checkOcclusionQuery(ls) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const Fs = this._getInstancesRenderList(ss._id, !!fs);
        if (Fs.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let vs = 0,
          Us = null;
        this.ignoreCameraMaxZ && Ts.activeCamera && !Ts._isInIntermediateRendering() && (vs = Ts.activeCamera.maxZ, Us = Ts.activeCamera, Ts.activeCamera.maxZ = 0, Ts.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const Hs = ss.getRenderingMesh(),
          as = Fs.hardwareInstancedRendering[ss._id] || Hs.hasThinInstances || !!this._userInstancedBuffersStorage && !ss.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          Bs = this._instanceDataStorage,
          Os = ss.pO();
        if (!Os) return Us && (Us.maxZ = vs, Ts.updateTransformMatrix(!0)), this;
        if (Bs.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === Os) {
          if (Os._storeEffectOnSubMeshes && !ss._drawWrapper?._wasPreviouslyReady || !Os._storeEffectOnSubMeshes && !Os._getDrawWrapper()._wasPreviouslyReady) return Us && (Us.maxZ = vs, Ts.updateTransformMatrix(!0)), this
        } else {
          if (Os._storeEffectOnSubMeshes) {
            if (!Os.isReadyForSubMesh(this, ss, as)) return Us && (Us.maxZ = vs, Ts.updateTransformMatrix(!0)), this
          } else if (!Os.isReady(this, as)) return Us && (Us.maxZ = vs, Ts.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = Os
        }
        if (Qs) {
          const ss = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === ss.alphaModes.length) ws.setAlphaMode(ss.alphaMode);
          else
            for (let Qs = 0; Qs < ss.alphaModes.length; Qs++) {
              const fs = ss.alphaModes[Qs];
              ws.setAlphaMode(void 0 !== fs ? fs : 2, !1, Qs)
            }
        }
        let As;
        As = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? ss._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const Ms = As?.effect ?? null;
        for (let Cs = 0, ks = Ts._beforeRenderingMeshStage; Cs < ks.length; Cs++) {
          ks[Cs].action(this, ss, Fs, Ms)
        }
        if (!As || !Ms) return Us && (Us.maxZ = vs, Ts.updateTransformMatrix(!0)), this;
        const ys = fs || this;
        let es;
        if (!Bs.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const ss = ys._getWorldMatrixDeterminant();
          es = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ss < 0 && (es = es === Is.c.ClockWiseSideOrientation ? Is.c.CounterClockWiseSideOrientation : Is.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = es
        }
        const ns = this._internalMeshDataInfo._effectiveMaterial._preBind(As, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && ws.setDepthWrite(!0);
        const Ns = this._internalMeshDataInfo._effectiveMaterial,
          cs = Ns.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), as || this._bind(ss, Ms, cs, !1);
        const Gs = ys.getWorldMatrix();
        Ns._storeEffectOnSubMeshes ? Ns.bindForSubMesh(Gs, this, ss) : Ns.bind(Gs, this);
        try {
          ps.e._BindAttachmentsForEffect(ws, Ms) && (!Ns.backFaceCulling && Ns.separateCullingPass && (ws.setState(!0, Ns.zOffset, !1, !ns, Ns.cullBackFaces, Ns.stencil, Ns.zOffsetUnits), this._processRendering(this, ss, Ms, cs, Fs, as, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), ws.setState(!0, Ns.zOffset, !1, ns, Ns.cullBackFaces, Ns.stencil, Ns.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(ss)), this._processRendering(this, ss, Ms, cs, Fs, as, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          ps.e._RestoreAttachments(ws)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let Cs = 0, ks = Ts._afterRenderingMeshStage; Cs < ks.length; Cs++) {
          ks[Cs].action(this, ss, Fs, Ms)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), Us && (Us.maxZ = vs, Ts.updateTransformMatrix(!0)), 2 !== Ts.performancePriority || Bs.isFrozen || this._freeze(), this
      }
      _renderRunFollower(ss, Qs) {
        const fs = this._scene,
          Ts = fs._engine;
        if (Ts.isWebGPU || ss._mesh !== this || 0 !== this.instances.length || this.render !== Ss.prototype.render) return !1;
        const ws = ss.pO();
        if (!ws || ws !== fs._cachedMaterial || void 0 === ws._canBindRunFollower) return !1;
        const Ds = ss._drawWrapper,
          Ks = Ds?.effect;
        if (!Ks || Ks !== fs._cachedEffect || this.visibility !== fs._cachedVisibility || Ds._forceRebindOnNextCall) return !1;
        const ls = this.hasThinInstances;
        if (!ls && this._userInstancedBuffersStorage) return !1;
        if (!Ds._wasPreviouslyReady || Ds._wasPreviouslyUsingInstances !== ls) return !1;
        const Fs = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || fs._isInIntermediateRendering() || 0 !== fs._beforeRenderingMeshStage.length || 0 !== fs._afterRenderingMeshStage.length || Fs._onBeforeRenderObservable?.hasObservers() || Fs._onBeforeBindObservable?.hasObservers() || Fs._onAfterRenderObservable?.hasObservers()) return !1;
        const vs = this.occlusionType;
        if (void 0 !== vs && vs !== rs.d.OCCLUSION_TYPE_NONE || !ws._canBindRunFollower(fs, Ts, this, ss, Ks)) return !1;
        const Us = this._internalAbstractMeshDataInfo,
          Hs = Us._isActiveIntermediate;
        Hs ? Us._isActiveIntermediate = !1 : Us._isActive = !1;
        const as = fs.activeCameras?.length ?? 0;
        (as > 1 && fs.activeCamera === fs.activeCameras[0] || as <= 1) && this._checkOcclusionQuery(!1);
        const Bs = this._getInstancesRenderList(ss._id);
        if (Bs.mustReturn) return !0;
        if (!ls && !Bs.renderSelf[ss._id]) return Hs ? Us._isActiveIntermediate = !0 : Us._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (Fs._effectiveMaterial = ws, Qs)
          if (1 === ws.alphaModes.length) Ts.setAlphaMode(ws.alphaMode);
          else
            for (let As = 0; As < ws.alphaModes.length; As++) {
              const ss = ws.alphaModes[As];
              Ts.setAlphaMode(void 0 !== ss ? ss : 2, !1, As)
            }
        if (ws.backFaceCulling || null !== ws.sideOrientation || ws._twoSidedLighting) {
          const ss = this._getWorldMatrixDeterminant();
          let Qs = ws._getEffectiveOrientation(this);
          ss < 0 && (Qs = Qs === Is.c.ClockWiseSideOrientation ? Is.c.CounterClockWiseSideOrientation : Is.c.ClockWiseSideOrientation), Fs._effectiveSideOrientation = Qs
        }
        ws._preBind(Ds, Fs._effectiveSideOrientation), ws.forceDepthWrite && Ts.setDepthWrite(!0);
        const Os = ws.fillMode;
        return ls || this._bind(ss, Ks, Os, !1), ws._bindRunFollower(this.getWorldMatrix(), this, ss, Ks), this._processRendering(this, ss, Ks, Os, Bs, ls, this._onBeforeDraw, ws), ws.unbind(), 2 === fs.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(Ls.n.MatricesWeightsKind) && (this.isVerticesDataPresent(Ls.n.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const ss = this.getVerticesData(Ls.n.MatricesWeightsKind),
          Qs = ss.length;
        for (let fs = 0; fs < Qs; fs += 4) {
          const Qs = ss[fs] + ss[fs + 1] + ss[fs + 2] + ss[fs + 3];
          if (0 === Qs) ss[fs] = 1;
          else {
            const Ts = 1 / Qs;
            ss[fs] *= Ts, ss[fs + 1] *= Ts, ss[fs + 2] *= Ts, ss[fs + 3] *= Ts
          }
        }
        this.setVerticesData(Ls.n.MatricesWeightsKind, ss)
      }
      _normalizeSkinWeightsAndExtra() {
        const ss = this.getVerticesData(Ls.n.MatricesWeightsExtraKind),
          Qs = this.getVerticesData(Ls.n.MatricesWeightsKind),
          fs = Qs.length;
        for (let Ts = 0; Ts < fs; Ts += 4) {
          let fs = Qs[Ts] + Qs[Ts + 1] + Qs[Ts + 2] + Qs[Ts + 3];
          if (fs += ss[Ts] + ss[Ts + 1] + ss[Ts + 2] + ss[Ts + 3], 0 === fs) Qs[Ts] = 1;
          else {
            const ws = 1 / fs;
            Qs[Ts] *= ws, Qs[Ts + 1] *= ws, Qs[Ts + 2] *= ws, Qs[Ts + 3] *= ws, ss[Ts] *= ws, ss[Ts + 1] *= ws, ss[Ts + 2] *= ws, ss[Ts + 3] *= ws
          }
        }
        this.setVerticesData(Ls.n.MatricesWeightsKind, Qs), this.setVerticesData(Ls.n.MatricesWeightsKind, ss)
      }
      validateSkinning() {
        const ss = this.getVerticesData(Ls.n.MatricesWeightsExtraKind),
          Qs = this.getVerticesData(Ls.n.MatricesWeightsKind);
        if (null === Qs || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          KH: "not skinned"
        };
        const fs = Qs.length;
        let Ts = 0,
          ws = 0,
          Ds = 0,
          Ks = 0;
        const ls = null === ss ? 4 : 8,
          Fs = [];
        for (let Bs = 0; Bs <= ls; Bs++) Fs[Bs] = 0;
        for (let Bs = 0; Bs < fs; Bs += 4) {
          let fs = Qs[Bs],
            vs = fs,
            Us = 0 === vs ? 0 : 1;
          for (let ws = 1; ws < ls; ws++) {
            const Ds = ws < 4 ? Qs[Bs + ws] : ss[Bs + ws - 4];
            Ds > fs && Ts++, 0 !== Ds && Us++, vs += Ds, fs = Ds
          }
          if (Fs[Us]++, Us > Ds && (Ds = Us), 0 === vs) ws++;
          else {
            const fs = 1 / vs;
            let Ts = 0;
            for (let ws = 0; ws < ls; ws++) Ts += ws < 4 ? Math.abs(Qs[Bs + ws] - Qs[Bs + ws] * fs) : Math.abs(ss[Bs + ws - 4] - ss[Bs + ws - 4] * fs);
            Ts > .001 && Ks++
          }
        }
        const vs = this.skeleton.bones.length,
          Us = this.getVerticesData(Ls.n.MatricesIndicesKind),
          Hs = this.getVerticesData(Ls.n.MatricesIndicesExtraKind);
        let as = 0;
        for (let Bs = 0; Bs < fs; Bs += 4)
          for (let ss = 0; ss < ls; ss++) {
            const Qs = ss < 4 ? Us[Bs + ss] : Hs[Bs + ss - 4];
            (Qs >= vs || Qs < 0) && as++
          }
        return {
          skinned: !0,
          valid: 0 === ws && 0 === Ks && 0 === as,
          KH: "Number of Weights = " + fs / 4 + "\nMaximum influences = " + Ds + "\nMissing Weights = " + ws + "\nNot Sorted = " + Ts + "\nNot Normalized = " + Ks + "\nWeightCounts = [" + Fs + "]\nNumber of bones = " + vs + "\nBad Bone Indices = " + as
        }
      }
      _checkDelayState() {
        const ss = this.Rm();
        return this._geometry ? this._geometry.load(ss) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(ss)), this
      }
      _queueLoad(ss) {
        ss.addPendingData(this);
        const Qs = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const fs = await ss._loadDelayedFileAsync(this.delayLoadingFile, Qs, !0);
            fs instanceof ArrayBuffer ? this._delayLoadingFunction(fs, this) : this._delayLoadingFunction(JSON.parse(fs), this);
            for (const ss of this.instances) ss.refreshBoundingInfo(), ss._syncSubMeshes();
            this.delayLoadState = 1, ss.removePendingData(this)
          } catch (fs) {
            ss.removePendingData(this), ss.bZ || is.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${fs}`)
          }
        })(), this
      }
      isInFrustum(ss) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(ss) && (this._checkDelayState(), !0))
      }
      setMaterialById(ss) {
        const Qs = this.Rm().materials;
        let fs;
        for (fs = Qs.length - 1; fs > -1; fs--)
          if (Qs[fs].id === ss) return this.material = Qs[fs], this;
        const Ts = this.Rm().multiMaterials;
        for (fs = Ts.length - 1; fs > -1; fs--)
          if (Ts[fs].id === ss) return this.material = Ts[fs], this;
        return this
      }
      getAnimatables() {
        const ss = [];
        return this.material && ss.push(this.material), this.skeleton && ss.push(this.skeleton), ss
      }
      bakeTransformIntoVertices(ss) {
        if (!this.isVerticesDataPresent(Ls.n.PositionKind)) return this;
        const Qs = this.Zk.splice(0);
        this._resetPointsArrayCache();
        let fs = this.getVerticesData(Ls.n.PositionKind);
        const Ts = ks.m.Zero();
        let ws;
        for (ws = 0; ws < fs.length; ws += 3) ks.m.TransformCoordinatesFromFloatsToRef(fs[ws], fs[ws + 1], fs[ws + 2], ss, Ts).toArray(fs, ws);
        if (this.setVerticesData(Ls.n.PositionKind, fs, this.getVertexBuffer(Ls.n.PositionKind).isUpdatable()), this.isVerticesDataPresent(Ls.n.NormalKind)) {
          for (fs = this.getVerticesData(Ls.n.NormalKind), ws = 0; ws < fs.length; ws += 3) ks.m.TransformNormalFromFloatsToRef(fs[ws], fs[ws + 1], fs[ws + 2], ss, Ts).normalize().toArray(fs, ws);
          this.setVerticesData(Ls.n.NormalKind, fs, this.getVertexBuffer(Ls.n.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(Ls.n.TangentKind)) {
          for (fs = this.getVerticesData(Ls.n.TangentKind), ws = 0; ws < fs.length; ws += 4) ks.m.TransformNormalFromFloatsToRef(fs[ws], fs[ws + 1], fs[ws + 2], ss, Ts).normalize().toArray(fs, ws);
          this.setVerticesData(Ls.n.TangentKind, fs, this.getVertexBuffer(Ls.n.TangentKind).isUpdatable())
        }
        return ss.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.Zk = Qs, this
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
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (Qs && void 0 === Qs._addToSceneRootNodes) {
          const fs = Qs;
          return os.source = this, os.doNotCloneChildren = fs.doNotCloneChildren, os.clonePhysicsImpostor = fs.clonePhysicsImpostor, os.cloneThinInstances = fs.cloneThinInstances, new Ss(ss, this.Rm(), os)
        }
        return new Ss(ss, this.Rm(), Qs, this, fs, Ts)
      }
      dispose(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const fs = this._internalMeshDataInfo;
        if (fs._onBeforeDrawObservable && fs._onBeforeDrawObservable.clear(), fs._onBeforeBindObservable && fs._onBeforeBindObservable.clear(), fs._onBeforeRenderObservable && fs._onBeforeRenderObservable.clear(), fs._onAfterRenderObservable && fs._onAfterRenderObservable.clear(), fs._onBetweenPassObservable && fs._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (fs.meshMap)
            for (const ss in fs.meshMap) {
              const Qs = fs.meshMap[ss];
              Qs && (Qs._internalMeshDataInfo._source = null, fs.meshMap[ss] = void 0)
            }
          fs._source && fs._source._internalMeshDataInfo.meshMap && (fs._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const ss = this.Rm().meshes;
          for (const Qs of ss) {
            const ss = Qs;
            ss._internalMeshDataInfo && ss._internalMeshDataInfo._source && ss._internalMeshDataInfo._source === this && (ss._internalMeshDataInfo._source = null)
          }
        }
        fs._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(ss, Qs)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(ss, Qs, fs, Ts, ws, Ds) {
        let Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          ls = arguments.length > 7 ? arguments[7] : void 0;
        const Fs = this.Rm();
        return (0, ns.i)(ss, (ss => {
          const ls = ss.width,
            Fs = ss.height,
            vs = this.tO().createCanvas(ls, Fs).getContext("2d");
          vs.drawImage(ss, 0, 0);
          const Us = vs.getImageData(0, 0, ls, Fs).data;
          this.applyDisplacementMapFromBuffer(Us, ls, Fs, Qs, fs, ws, Ds, Ks), Ts && Ts(this)
        }), ls || (() => {}), Fs.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(ss, Qs, fs, Ts, ws, Ds, Ks) {
        let ls = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(Ls.n.PositionKind) || !this.isVerticesDataPresent(Ls.n.NormalKind) || !this.isVerticesDataPresent(Ls.n.UVKind)) return is.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const Fs = this.getVerticesData(Ls.n.PositionKind, !0, !0),
          vs = this.getVerticesData(Ls.n.NormalKind),
          Us = this.getVerticesData(Ls.n.UVKind);
        let Hs = ks.m.Zero();
        const as = ks.m.Zero(),
          Bs = ks.k.Zero();
        Ds = Ds || ks.k.Zero(), Ks = Ks || new ks.k(1, 1);
        for (let Os = 0; Os < Fs.length; Os += 3) {
          ks.m.FromArrayToRef(Fs, Os, Hs), ks.m.FromArrayToRef(vs, Os, as), ks.k.FromArrayToRef(Us, Os / 3 * 2, Bs);
          const ls = 4 * ((Math.abs(Bs.x * Ks.x + Ds.x % 1) * (Qs - 1) % Qs | 0) + (Math.abs(Bs.y * Ks.y + Ds.y % 1) * (fs - 1) % fs | 0) * Qs),
            As = .3 * (ss[ls] / 255) + .59 * (ss[ls + 1] / 255) + .11 * (ss[ls + 2] / 255);
          as.normalize(), as.scaleInPlace(Ts + (ws - Ts) * As), Hs = Hs.add(as), Hs.toArray(Fs, Os)
        }
        return ds.d.ComputeNormals(Fs, this.BDs(), vs), ls ? (this.setVerticesData(Ls.n.PositionKind, Fs), this.setVerticesData(Ls.n.NormalKind, vs), this.setVerticesData(Ls.n.UVKind, Us)) : (this.updateVerticesData(Ls.n.PositionKind, Fs), this.updateVerticesData(Ls.n.NormalKind, vs)), this
      }
      _getFlattenedNormals(ss, Qs) {
        const fs = new Float32Array(3 * ss.length);
        let Ts = 0;
        const ws = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let Ds = 0; Ds < ss.length; Ds += 3) {
          const Ks = ks.m.FromArray(Qs, 3 * ss[Ds]),
            ls = ks.m.FromArray(Qs, 3 * ss[Ds + 1]),
            Fs = ks.m.FromArray(Qs, 3 * ss[Ds + 2]),
            vs = Ks.subtract(ls),
            Us = Fs.subtract(ls),
            Hs = ks.m.Normalize(ks.m.Cross(vs, Us));
          ws && Hs.scaleInPlace(-1);
          for (let ss = 0; ss < 3; ss++) fs[Ts++] = Hs.x, fs[Ts++] = Hs.y, fs[Ts++] = Hs.z
        }
        return fs
      }
      _convertToUnIndexedMesh() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = this.getVerticesDataKinds().filter((ss => !this.getVertexBuffer(ss)?.getIsInstanced())),
          fs = this.BDs(!1, !0),
          Ts = {},
          ws = (ss, Qs) => {
            const Ts = new Float32Array(fs.length * Qs);
            let ws = 0;
            for (let Ds = 0; Ds < fs.length; Ds++)
              for (let Ks = 0; Ks < Qs; Ks++) Ts[ws++] = ss[fs[Ds] * Qs + Ks];
            return Ts
          },
          Ds = this.XV(),
          Ks = this.geometry ? this.Zk.slice(0) : [];
        for (const ls of Qs) Ts[ls] = this.getVerticesData(ls);
        for (const ls of Qs) {
          const Qs = this.getVertexBuffer(ls),
            Ds = Qs.getSize();
          if (ss && ls === Ls.n.NormalKind) {
            const ss = this._getFlattenedNormals(fs, Ts[Ls.n.PositionKind]);
            this.setVerticesData(Ls.n.NormalKind, ss, Qs.isUpdatable(), Ds)
          } else this.setVerticesData(ls, ws(Ts[ls], Ds), Qs.isUpdatable(), Ds)
        }
        if (this.morphTargetManager) {
          for (let Qs = 0; Qs < this.morphTargetManager.numTargets; Qs++) {
            const Ts = this.morphTargetManager.getTarget(Qs),
              Ds = Ts.getPositions();
            Ts.wvs(ws(Ds, 3));
            const Ks = Ts.getNormals();
            Ks && Ts.setNormals(ss ? this._getFlattenedNormals(fs, Ds) : ws(Ks, 3));
            const ls = Ts.getTangents();
            ls && Ts.setTangents(ws(ls, 3));
            const Fs = Ts.getUVs();
            Fs && Ts.setUVs(ws(Fs, 2));
            const vs = Ts.getColors();
            vs && Ts.setColors(ws(vs, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let ls = 0; ls < fs.length; ls++) fs[ls] = ls;
        this.setIndices(fs), this._unIndexed = !0, this.releaseSubMeshes();
        for (const ls of Ks) {
          const ss = ls.XV();
          us.c.AddToMesh(ls.materialIndex, ls.indexStart, ls.indexCount, ls.indexStart, ls.indexCount, this).setBoundingInfo(ss)
        }
        return this.setBoundingInfo(Ds), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = ds.d.ExtractFromMesh(this);
        let fs;
        if (ss && this.isVerticesDataPresent(Ls.n.NormalKind) && Qs.normals) {
          for (fs = 0; fs < Qs.normals.length; fs++) Qs.normals[fs] *= -1;
          this.setVerticesData(Ls.n.NormalKind, Qs.normals, this.isVertexBufferUpdatable(Ls.n.NormalKind))
        }
        if (Qs.indices) {
          let ss;
          for (fs = 0; fs < Qs.indices.length; fs += 3) ss = Qs.indices[fs + 1], Qs.indices[fs + 1] = Qs.indices[fs + 2], Qs.indices[fs + 2] = ss;
          this.setIndices(Qs.indices, null, this.isVertexBufferUpdatable(Ls.n.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const Qs = ds.d.ExtractFromMesh(this),
          fs = Qs.indices && !Array.isArray(Qs.indices) && Array.from ? Array.from(Qs.indices) : Qs.indices,
          Ts = Qs.positions && !Array.isArray(Qs.positions) && Array.from ? Array.from(Qs.positions) : Qs.positions,
          ws = Qs.uvs && !Array.isArray(Qs.uvs) && Array.from ? Array.from(Qs.uvs) : Qs.uvs,
          Ds = Qs.normals && !Array.isArray(Qs.normals) && Array.from ? Array.from(Qs.normals) : Qs.normals;
        if (fs && Ts) {
          Qs.indices = fs, Qs.positions = Ts, ws && (Qs.uvs = ws), Ds && (Qs.normals = Ds);
          const Ks = ss + 1,
            ls = [];
          for (let ss = 0; ss < Ks + 1; ss++) ls[ss] = [];
          let Fs, vs;
          const Us = new ks.m(0, 0, 0),
            Hs = new ks.m(0, 0, 0),
            as = new ks.k(0, 0),
            Bs = [],
            Os = [],
            As = [];
          let Ms, ys, es, ns = Ts.length;
          ws && (ys = ws.length), Ds && (es = Ds.length);
          for (let ss = 0; ss < fs.length; ss += 3) {
            Os[0] = fs[ss], Os[1] = fs[ss + 1], Os[2] = fs[ss + 2];
            for (let ss = 0; ss < 3; ss++)
              if (Fs = Os[ss], vs = Os[(ss + 1) % 3], void 0 === As[Fs] && void 0 === As[vs] ? (As[Fs] = [], As[vs] = []) : (void 0 === As[Fs] && (As[Fs] = []), void 0 === As[vs] && (As[vs] = [])), void 0 === As[Fs][vs] && void 0 === As[vs][Fs]) {
                As[Fs][vs] = [], Us.x = (Ts[3 * vs] - Ts[3 * Fs]) / Ks, Us.y = (Ts[3 * vs + 1] - Ts[3 * Fs + 1]) / Ks, Us.z = (Ts[3 * vs + 2] - Ts[3 * Fs + 2]) / Ks, Ds && (Hs.x = (Ds[3 * vs] - Ds[3 * Fs]) / Ks, Hs.y = (Ds[3 * vs + 1] - Ds[3 * Fs + 1]) / Ks, Hs.z = (Ds[3 * vs + 2] - Ds[3 * Fs + 2]) / Ks), ws && (as.x = (ws[2 * vs] - ws[2 * Fs]) / Ks, as.y = (ws[2 * vs + 1] - ws[2 * Fs + 1]) / Ks), As[Fs][vs].push(Fs);
                for (let ss = 1; ss < Ks; ss++) As[Fs][vs].push(Ts.length / 3), Ts[ns++] = Ts[3 * Fs] + ss * Us.x, Ts[ns++] = Ts[3 * Fs + 1] + ss * Us.y, Ts[ns++] = Ts[3 * Fs + 2] + ss * Us.z, Ds && (Ds[es++] = Ds[3 * Fs] + ss * Hs.x, Ds[es++] = Ds[3 * Fs + 1] + ss * Hs.y, Ds[es++] = Ds[3 * Fs + 2] + ss * Hs.z), ws && (ws[ys++] = ws[2 * Fs] + ss * as.x, ws[ys++] = ws[2 * Fs + 1] + ss * as.y);
                As[Fs][vs].push(vs), As[vs][Fs] = [], Ms = As[Fs][vs].length;
                for (let ss = 0; ss < Ms; ss++) As[vs][Fs][ss] = As[Fs][vs][Ms - 1 - ss]
              } ls[0][0] = fs[ss], ls[1][0] = As[fs[ss]][fs[ss + 1]][1], ls[1][1] = As[fs[ss]][fs[ss + 2]][1];
            for (let Qs = 2; Qs < Ks; Qs++) {
              ls[Qs][0] = As[fs[ss]][fs[ss + 1]][Qs], ls[Qs][Qs] = As[fs[ss]][fs[ss + 2]][Qs], Us.x = (Ts[3 * ls[Qs][Qs]] - Ts[3 * ls[Qs][0]]) / Qs, Us.y = (Ts[3 * ls[Qs][Qs] + 1] - Ts[3 * ls[Qs][0] + 1]) / Qs, Us.z = (Ts[3 * ls[Qs][Qs] + 2] - Ts[3 * ls[Qs][0] + 2]) / Qs, Ds && (Hs.x = (Ds[3 * ls[Qs][Qs]] - Ds[3 * ls[Qs][0]]) / Qs, Hs.y = (Ds[3 * ls[Qs][Qs] + 1] - Ds[3 * ls[Qs][0] + 1]) / Qs, Hs.z = (Ds[3 * ls[Qs][Qs] + 2] - Ds[3 * ls[Qs][0] + 2]) / Qs), ws && (as.x = (ws[2 * ls[Qs][Qs]] - ws[2 * ls[Qs][0]]) / Qs, as.y = (ws[2 * ls[Qs][Qs] + 1] - ws[2 * ls[Qs][0] + 1]) / Qs);
              for (let ss = 1; ss < Qs; ss++) ls[Qs][ss] = Ts.length / 3, Ts[ns++] = Ts[3 * ls[Qs][0]] + ss * Us.x, Ts[ns++] = Ts[3 * ls[Qs][0] + 1] + ss * Us.y, Ts[ns++] = Ts[3 * ls[Qs][0] + 2] + ss * Us.z, Ds && (Ds[es++] = Ds[3 * ls[Qs][0]] + ss * Hs.x, Ds[es++] = Ds[3 * ls[Qs][0] + 1] + ss * Hs.y, Ds[es++] = Ds[3 * ls[Qs][0] + 2] + ss * Hs.z), ws && (ws[ys++] = ws[2 * ls[Qs][0]] + ss * as.x, ws[ys++] = ws[2 * ls[Qs][0] + 1] + ss * as.y)
            }
            ls[Ks] = As[fs[ss + 1]][fs[ss + 2]], Bs.push(ls[0][0], ls[1][0], ls[1][1]);
            for (let ss = 1; ss < Ks; ss++) {
              let Qs;
              for (Qs = 0; Qs < ss; Qs++) Bs.push(ls[ss][Qs], ls[ss + 1][Qs], ls[ss + 1][Qs + 1]), Bs.push(ls[ss][Qs], ls[ss + 1][Qs + 1], ls[ss][Qs + 1]);
              Bs.push(ls[ss][Qs], ls[ss + 1][Qs], ls[ss + 1][Qs + 1])
            }
          }
          Qs.indices = Bs, Qs.applyToMesh(this, this.isVertexBufferUpdatable(Ls.n.PositionKind))
        } else is.e.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const ss = ds.d.ExtractFromMesh(this),
          Qs = ss.uvs,
          fs = ss.indices,
          Ts = ss.positions,
          ws = ss.colors,
          Ds = ss.matricesIndices,
          Ks = ss.matricesWeights,
          ls = ss.matricesIndicesExtra,
          Fs = ss.matricesWeightsExtra;
        if (void 0 === fs || void 0 === Ts || null === fs || null === Ts) is.e.Warn("VertexData contains empty entries");
        else {
          const vs = [],
            Us = [],
            Hs = [],
            as = [],
            Bs = [],
            Os = [],
            As = [],
            Ms = [];
          let ys, es = 0;
          const ns = {};
          let Ns, cs;
          for (let ss = 0; ss < fs.length; ss += 3) {
            cs = [fs[ss], fs[ss + 1], fs[ss + 2]], ys = [];
            for (let ss = 0; ss < 3; ss++) {
              ys[ss] = "";
              for (let Qs = 0; Qs < 3; Qs++) Math.abs(Ts[3 * cs[ss] + Qs]) < 1e-8 && (Ts[3 * cs[ss] + Qs] = 0), ys[ss] += Ts[3 * cs[ss] + Qs] + "|"
            }
            if (ys[0] != ys[1] && ys[0] != ys[2] && ys[1] != ys[2])
              for (let ss = 0; ss < 3; ss++) {
                if (Ns = ns[ys[ss]], void 0 === Ns) {
                  ns[ys[ss]] = es, Ns = es++;
                  for (let Qs = 0; Qs < 3; Qs++) vs.push(Ts[3 * cs[ss] + Qs]);
                  if (null !== ws && void 0 !== ws)
                    for (let Qs = 0; Qs < 4; Qs++) as.push(ws[4 * cs[ss] + Qs]);
                  if (null !== Qs && void 0 !== Qs)
                    for (let fs = 0; fs < 2; fs++) Hs.push(Qs[2 * cs[ss] + fs]);
                  if (null !== Ds && void 0 !== Ds)
                    for (let Qs = 0; Qs < 4; Qs++) Bs.push(Ds[4 * cs[ss] + Qs]);
                  if (null !== Ks && void 0 !== Ks)
                    for (let Qs = 0; Qs < 4; Qs++) Os.push(Ks[4 * cs[ss] + Qs]);
                  if (null !== ls && void 0 !== ls)
                    for (let Qs = 0; Qs < 4; Qs++) As.push(ls[4 * cs[ss] + Qs]);
                  if (null !== Fs && void 0 !== Fs)
                    for (let Qs = 0; Qs < 4; Qs++) Ms.push(Fs[4 * cs[ss] + Qs])
                }
                Us.push(Ns)
              }
          }
          const Gs = [];
          ds.d.ComputeNormals(vs, Us, Gs), ss.positions = vs, ss.indices = Us, ss.normals = Gs, null !== Qs && void 0 !== Qs && (ss.uvs = Hs), null !== ws && void 0 !== ws && (ss.colors = as), null !== Ds && void 0 !== Ds && (ss.matricesIndices = Bs), null !== Ks && void 0 !== Ks && (ss.matricesWeights = Os), null !== ls && void 0 !== ls && (ss.matricesIndicesExtra = As), null !== Ks && void 0 !== Ks && (ss.matricesWeightsExtra = Ms), ss.applyToMesh(this, this.isVertexBufferUpdatable(Ls.n.PositionKind))
        }
      }
      static _instancedMeshFactory(ss, Qs) {
        throw (0, Es.i)("InstancedMesh")
      }
      static _PhysicsImpostorParser(ss, Qs, fs) {
        throw (0, Es.i)("PhysicsImpostor")
      }
      createInstance(ss) {
        const Qs = Ss._instancedMeshFactory(ss, this);
        return Qs.parent = this.parent, Qs
      }
      synchronizeInstances() {
        for (let ss = 0; ss < this.instances.length; ss++) {
          this.instances[ss]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(ss) {
        const Qs = this.BDs(),
          fs = this.getVerticesData(Ls.n.PositionKind);
        if (!fs || !Qs) return this;
        const Ts = [];
        for (let Ds = 0; Ds < fs.length; Ds += 3) Ts.push(ks.m.FromArray(fs, Ds));
        const ws = [];
        return es.e.SyncAsyncForLoop(Ts.length, 40, (ss => {
          const Qs = Ts.length - 1 - ss,
            fs = Ts[Qs];
          for (let Ds = 0; Ds < Qs; ++Ds) {
            const ss = Ts[Ds];
            if (fs.equals(ss)) {
              ws[Qs] = Ds;
              break
            }
          }
        }), (() => {
          for (let ss = 0; ss < Qs.length; ++ss) Qs[ss] = ws[Qs[ss]] || Qs[ss];
          const fs = this.Zk.slice(0);
          this.setIndices(Qs), this.Zk = fs, ss && ss(this)
        })), this
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), cs.d && cs.d.HasTags(this) && (ss.tags = cs.d.GetTags(this)), ss.position = this.position.aDs(), this.rotationQuaternion ? ss.rotationQuaternion = this.rotationQuaternion.aDs() : this.rotation && (ss.rotation = this.rotation.aDs()), ss.cH = this.cH.aDs(), this._postMultiplyPivotMatrix ? ss.pivotMatrix = this.getPivotMatrix().aDs() : ss.localMatrix = this.getPivotMatrix().aDs(), ss.isEnabled = this.isEnabled(!1), ss.isVisible = this.isVisible, ss.infiniteDistance = this.infiniteDistance, ss.pickable = this.iA, ss.receiveShadows = this.receiveShadows, ss.billboardMode = this.billboardMode, ss.visibility = this.visibility, ss.JO = this.JO, ss.checkCollisions = this.checkCollisions, ss.ellipsoid = this.ellipsoid.aDs(), ss.ellipsoidOffset = this.ellipsoidOffset.aDs(), ss.IO = this.IO, ss.isBlocker = this.isBlocker, ss.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (ss.HV = !0), this.parent && this.parent._serializeAsParent(ss), ss.isUnIndexed = this.isUnIndexed;
        const Qs = this._geometry;
        if (Qs && this.Zk) {
          ss.geometryUniqueId = Qs.uniqueId, ss.geometryId = Qs.id, ss.Zk = [];
          for (let Qs = 0; Qs < this.Zk.length; Qs++) {
            const fs = this.Zk[Qs];
            ss.Zk.push({
              materialIndex: fs.materialIndex,
              verticesStart: fs.verticesStart,
              verticesCount: fs.verticesCount,
              indexStart: fs.indexStart,
              indexCount: fs.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (ss.materialUniqueId = this.material.uniqueId, ss.materialId = this.material.id) : (this.material = null, ss.materialUniqueId = this._scene.defaultMaterial.uniqueId, ss.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (ss.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (ss.skeletonId = this.skeleton.id, ss.skeletonUniqueId = this.skeleton.uniqueId, ss.numBoneInfluencers = this.numBoneInfluencers), this.Rm()._getComponent(zs.b.NAME_PHYSICSENGINE)) {
          const Qs = this.getPhysicsImpostor?.();
          Qs && (ss.physicsMass = Qs.getParam("mK"), ss.physicsFriction = Qs.getParam("friction"), ss.physicsRestitution = Qs.getParam("mK"), ss.physicsImpostor = Qs.type)
        }
        this.metadata && (ss.metadata = this.metadata), 0 !== this.meshBlendingTag && (ss.meshBlendingTag = this.meshBlendingTag), ss.instances = [];
        for (let fs = 0; fs < this.instances.length; fs++) {
          const Qs = this.instances[fs];
          if (Qs.doNotSerialize) continue;
          const Ts = {
            name: Qs.name,
            id: Qs.id,
            isEnabled: Qs.isEnabled(!1),
            isVisible: Qs.isVisible,
            iA: Qs.iA,
            checkCollisions: Qs.checkCollisions,
            position: Qs.position.aDs(),
            cH: Qs.cH.aDs()
          };
          if (Qs.parent && Qs.parent._serializeAsParent(Ts), Qs.rotationQuaternion ? Ts.rotationQuaternion = Qs.rotationQuaternion.aDs() : Qs.rotation && (Ts.rotation = Qs.rotation.aDs()), this.Rm()._getComponent(zs.b.NAME_PHYSICSENGINE)) {
            const ss = Qs.getPhysicsImpostor?.();
            ss && (Ts.physicsMass = ss.getParam("mK"), Ts.physicsFriction = ss.getParam("friction"), Ts.physicsRestitution = ss.getParam("mK"), Ts.physicsImpostor = ss.type)
          }
          Qs.metadata && (Ts.metadata = Qs.metadata), Qs.actionManager && (Ts.actions = Qs.actionManager.serialize(Qs.name)), ss.instances.push(Ts), ms.e.AppendSerializedAnimations(Qs, Ts), Ts.DM = Qs.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (ss.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.dTs
          }, this._userThinInstanceBuffersStorage)) {
          const Qs = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const ss in this._userThinInstanceBuffersStorage.data) Qs.data[ss] = Array.from(this._userThinInstanceBuffersStorage.data[ss]), Qs.sizes[ss] = this._userThinInstanceBuffersStorage.sizes[ss], Qs.strides[ss] = this._userThinInstanceBuffersStorage.strides[ss];
          ss.thinInstances.userThinInstance = Qs
        }
        return ms.e.AppendSerializedAnimations(this, ss), ss.DM = this.serializeAnimationRanges(), ss.layerMask = this.layerMask, ss.alphaIndex = this.alphaIndex, ss.hasVertexAlpha = this.hasVertexAlpha, ss.overlayAlpha = this.overlayAlpha, ss.overlayColor = this.overlayColor.aDs(), ss.renderOverlay = this.renderOverlay, ss.applyFog = this.applyFog, this.actionManager && (ss.actions = this.actionManager.serialize(this.name)), ss
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const ss = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (ss && ss.vertexCount) {
          if (ss.vertexCount !== this.getTotalVertices()) return is.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (ss.isUsingTextureForTargets) return;
          for (let Qs = 0; Qs < ss.numInfluencers; Qs++) {
            const fs = ss.getActiveTarget(Qs),
              Ts = fs.getPositions();
            if (!Ts) return void is.e.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(Ls.n.PositionKind + Qs, Ts, !1, 3);
            const ws = fs.getNormals();
            ws && this.geometry.setVerticesData(Ls.n.NormalKind + Qs, ws, !1, 3);
            const Ds = fs.getTangents();
            Ds && this.geometry.setVerticesData(Ls.n.TangentKind + Qs, Ds, !1, 3);
            const Ks = fs.getUVs();
            Ks && this.geometry.setVerticesData(Ls.n.UVKind + "_" + Qs, Ks, !1, 2);
            const ls = fs.getUV2s();
            ls && this.geometry.setVerticesData(Ls.n.UV2Kind + "_" + Qs, ls, !1, 2);
            const Fs = fs.getColors();
            Fs && this.geometry.setVerticesData(Ls.n.ColorKind + Qs, Fs, !1, 4)
          }
        } else {
          let ss = 0;
          for (; this.geometry.isVerticesDataPresent(Ls.n.PositionKind + ss);) this.geometry.removeVerticesData(Ls.n.PositionKind + ss), this.geometry.isVerticesDataPresent(Ls.n.NormalKind + ss) && this.geometry.removeVerticesData(Ls.n.NormalKind + ss), this.geometry.isVerticesDataPresent(Ls.n.TangentKind + ss) && this.geometry.removeVerticesData(Ls.n.TangentKind + ss), this.geometry.isVerticesDataPresent(Ls.n.UVKind + "_" + ss) && this.geometry.removeVerticesData(Ls.n.UVKind + "_" + ss), this.geometry.isVerticesDataPresent(Ls.n.UV2Kind + "_" + ss) && this.geometry.removeVerticesData(Ls.n.UV2Kind + "_" + ss), this.geometry.isVerticesDataPresent(Ls.n.ColorKind + ss) && this.geometry.removeVerticesData(Ls.n.ColorKind + ss), ss++
        }
      }
      static Parse(ss, Qs, fs) {
        let Ts, ws = !1;
        if (ss.type && "LinesMesh" === ss.type ? Ts = Ss._LinesMeshParser(ss, Qs) : ss.type && "GroundMesh" === ss.type ? Ts = Ss._GroundMeshParser(ss, Qs) : ss.type && "GoldbergMesh" === ss.type ? Ts = Ss._GoldbergMeshParser(ss, Qs) : ss.type && "GreasedLineMesh" === ss.type ? Ts = Ss._GreasedLineMeshParser(ss, Qs) : ss.type && "TrailMesh" === ss.type ? Ts = Ss._TrailMeshParser(ss, Qs) : ss.type && "GaussianSplattingMesh" === ss.type ? (Ts = ss._isCompound ? Ss._GaussianSplattingCompoundMeshParser(ss, Qs) : Ss._GaussianSplattingMeshParser(ss, Qs), ws = !0) : ss.type && "GaussianSplattingPartProxyMesh" === ss.type ? (Ts = Ss._GaussianSplattingPartProxyMeshParser(ss, Qs), ws = !0) : Ts = new Ss(ss.name, Qs), Ts.id = ss.id, Ts._waitingParsedUniqueId = ss.uniqueId, cs.d && cs.d.AddTagsTo(Ts, ss.tags), Ts.position = ks.m.FromArray(ss.position), void 0 !== ss.metadata && (Ts.metadata = ss.metadata), void 0 !== ss.meshBlendingTag && (Ts.meshBlendingTag = ss.meshBlendingTag), ss.rotationQuaternion ? Ts.rotationQuaternion = ks.d.FromArray(ss.rotationQuaternion) : ss.rotation && (Ts.rotation = ks.m.FromArray(ss.rotation)), Ts.cH = ks.m.FromArray(ss.cH), ss.localMatrix ? Ts.setPreTransformMatrix(ks.c.FromArray(ss.localMatrix)) : ss.pivotMatrix && Ts.setPivotMatrix(ks.c.FromArray(ss.pivotMatrix)), Ts.JG(ss.isEnabled), Ts.isVisible = ss.isVisible, Ts.infiniteDistance = ss.infiniteDistance, Ts.JO = !!ss.JO, Ts.showBoundingBox = ss.showBoundingBox, Ts.showSubMeshesBoundingBox = ss.showSubMeshesBoundingBox, void 0 !== ss.applyFog && (Ts.applyFog = ss.applyFog), void 0 !== ss.pickable && (Ts.iA = ss.pickable), void 0 !== ss.alphaIndex && (Ts.alphaIndex = ss.alphaIndex), Ts.receiveShadows = ss.receiveShadows, void 0 !== ss.billboardMode && (Ts.billboardMode = ss.billboardMode), void 0 !== ss.visibility && (Ts.visibility = ss.visibility), Ts.checkCollisions = ss.checkCollisions, Ts.IO = !!ss.IO, ss.ellipsoid && (Ts.ellipsoid = ks.m.FromArray(ss.ellipsoid)), ss.ellipsoidOffset && (Ts.ellipsoidOffset = ks.m.FromArray(ss.ellipsoidOffset)), null != ss.overrideMaterialSideOrientation && (Ts.sideOrientation = ss.overrideMaterialSideOrientation), void 0 !== ss.sideOrientation && (Ts.sideOrientation = ss.sideOrientation), void 0 !== ss.isBlocker && (Ts.isBlocker = ss.isBlocker), Ts._shouldGenerateFlatShading = ss.useFlatShading, ss.HV && (Ts._waitingData.HV = ss.HV), void 0 !== ss.parentId && (Ts._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (Ts._waitingParentInstanceIndex = ss.parentInstanceIndex), void 0 !== ss.actions && (Ts._waitingData.actions = ss.actions), void 0 !== ss.overlayAlpha && (Ts.overlayAlpha = ss.overlayAlpha), void 0 !== ss.overlayColor && (Ts.overlayColor = hs.d.FromArray(ss.overlayColor)), void 0 !== ss.renderOverlay && (Ts.renderOverlay = ss.renderOverlay), Ts.isUnIndexed = !!ss.isUnIndexed, Ts.hasVertexAlpha = ss.hasVertexAlpha, ss.delayLoadingFile ? (Ts.delayLoadState = 4, Ts.delayLoadingFile = fs + ss.delayLoadingFile, Ts.buildBoundingInfo(ks.m.FromArray(ss.boundingBoxMinimum), ks.m.FromArray(ss.boundingBoxMaximum)), ss._binaryInfo && (Ts._binaryInfo = ss._binaryInfo), Ts._delayInfo = [], ss.hasUVs && Ts._delayInfo.push(Ls.n.UVKind), ss.hasUVs2 && Ts._delayInfo.push(Ls.n.UV2Kind), ss.hasUVs3 && Ts._delayInfo.push(Ls.n.UV3Kind), ss.hasUVs4 && Ts._delayInfo.push(Ls.n.UV4Kind), ss.hasUVs5 && Ts._delayInfo.push(Ls.n.UV5Kind), ss.hasUVs6 && Ts._delayInfo.push(Ls.n.UV6Kind), ss.hasColors && Ts._delayInfo.push(Ls.n.ColorKind), ss.hasMatricesIndices && Ts._delayInfo.push(Ls.n.MatricesIndicesKind), ss.hasMatricesWeights && Ts._delayInfo.push(Ls.n.MatricesWeightsKind), Ts._delayLoadingFunction = ts.d._ImportGeometry, qs.b.ForceFullSceneLoadingForIncremental && Ts._checkDelayState()) : ws || ts.d._ImportGeometry(ss, Ts), ss.materialUniqueId ? Ts._waitingMaterialId = ss.materialUniqueId : ss.materialId && (Ts._waitingMaterialId = ss.materialId), ss.morphTargetManagerId > -1 && (Ts._waitingMorphTargetManagerId = ss.morphTargetManagerId), void 0 !== ss.skeletonId && null !== ss.skeletonId && (Ts.skeleton = Qs.getLastSkeletonById(ss.skeletonId), Ts._waitingSkeletonId = ss.skeletonId, ss.numBoneInfluencers && (Ts.numBoneInfluencers = ss.numBoneInfluencers)), void 0 !== ss.skeletonUniqueId && null !== ss.skeletonUniqueId && (Ts._waitingSkeletonUniqueId = ss.skeletonUniqueId), ss.animations) {
          for (let Qs = 0; Qs < ss.animations.length; Qs++) {
            const fs = ss.animations[Qs],
              ws = (0, Vs.d)("BABYLON.Animation");
            ws && Ts.animations.push(ws.Parse(fs))
          }
          Zs.b.ParseAnimationRanges(Ts, ss, Qs)
        }
        if (ss.autoAnimate && Qs.beginAnimation(Ts, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), ss.layerMask && !isNaN(ss.layerMask) ? Ts.layerMask = Math.abs(parseInt(ss.layerMask)) : Ts.layerMask = 268435455, ss.physicsImpostor && (Ts.physicsImpostor = Ss._PhysicsImpostorParser(Qs, Ts, ss)), ss.lodMeshIds && (Ts._waitingData.lods = {
            ids: ss.lodMeshIds,
            distances: ss.lodDistances ? ss.lodDistances : null,
            coverages: ss.lodCoverages ? ss.lodCoverages : null
          }), ss.instances)
          for (let Ds = 0; Ds < ss.instances.length; Ds++) {
            const fs = ss.instances[Ds],
              ws = Ts.createInstance(fs.name);
            if (fs.id && (ws.id = fs.id), cs.d && (fs.tags ? cs.d.AddTagsTo(ws, fs.tags) : cs.d.AddTagsTo(ws, ss.tags)), ws.position = ks.m.FromArray(fs.position), void 0 !== fs.metadata && (ws.metadata = fs.metadata), void 0 !== fs.parentId && (ws._waitingParentId = fs.parentId), void 0 !== fs.parentInstanceIndex && (ws._waitingParentInstanceIndex = fs.parentInstanceIndex), void 0 !== fs.isEnabled && null !== fs.isEnabled && ws.JG(fs.isEnabled), void 0 !== fs.isVisible && null !== fs.isVisible && (ws.isVisible = fs.isVisible), void 0 !== fs.iA && null !== fs.iA && (ws.iA = fs.iA), fs.rotationQuaternion ? ws.rotationQuaternion = ks.d.FromArray(fs.rotationQuaternion) : fs.rotation && (ws.rotation = ks.m.FromArray(fs.rotation)), ws.cH = ks.m.FromArray(fs.cH), void 0 != fs.checkCollisions && null != fs.checkCollisions && (ws.checkCollisions = fs.checkCollisions), void 0 != fs.pickable && null != fs.pickable && (ws.iA = fs.pickable), void 0 != fs.showBoundingBox && null != fs.showBoundingBox && (ws.showBoundingBox = fs.showBoundingBox), void 0 != fs.showSubMeshesBoundingBox && null != fs.showSubMeshesBoundingBox && (ws.showSubMeshesBoundingBox = fs.showSubMeshesBoundingBox), void 0 != fs.alphaIndex && null != fs.showSubMeshesBoundingBox && (ws.alphaIndex = fs.alphaIndex), fs.physicsImpostor && (ws.physicsImpostor = Ss._PhysicsImpostorParser(Qs, ws, fs)), void 0 !== fs.actions && (ws._waitingData.actions = fs.actions), fs.animations) {
              for (let ss = 0; ss < fs.animations.length; ss++) {
                const Qs = fs.animations[ss],
                  Ts = (0, Vs.d)("BABYLON.Animation");
                Ts && ws.animations.push(Ts.Parse(Qs))
              }
              Zs.b.ParseAnimationRanges(ws, fs, Qs), fs.autoAnimate && Qs.beginAnimation(ws, fs.autoAnimateFrom, fs.autoAnimateTo, fs.autoAnimateLoop, fs.autoAnimateSpeed || 1)
            }
          }
        if (ss.thinInstances) {
          const Qs = ss.thinInstances;
          if (Ts.dTs = !!Qs.enablePicking, Qs.matrixData ? (Ts.VQs("matrix", new Float32Array(Qs.matrixData), 16, !1), Ts._thinInstanceDataStorage.matrixBufferSize = Qs.matrixBufferSize, Ts._thinInstanceDataStorage.instancesCount = Qs.instancesCount) : Ts._thinInstanceDataStorage.matrixBufferSize = Qs.matrixBufferSize, ss.thinInstances.userThinInstance) {
            const Qs = ss.thinInstances.userThinInstance;
            for (const ss in Qs.data) Ts.VQs(ss, new Float32Array(Qs.data[ss]), Qs.strides[ss], !1), Ts._userThinInstanceBuffersStorage.sizes[ss] = Qs.sizes[ss]
          }
        }
        return Ts
      }
      setPositionsForCPUSkinning() {
        const ss = this._internalMeshDataInfo;
        if (!ss._sourcePositions) {
          const Qs = this.getVerticesData(Ls.n.PositionKind);
          if (!Qs) return ss._sourcePositions;
          ss._sourcePositions = new Float32Array(Qs), this.isVertexBufferUpdatable(Ls.n.PositionKind) || this.setVerticesData(Ls.n.PositionKind, Qs, !0)
        }
        return ss._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const ss = this._internalMeshDataInfo;
        if (!ss._sourceNormals) {
          const Qs = this.getVerticesData(Ls.n.NormalKind);
          if (!Qs) return ss._sourceNormals;
          ss._sourceNormals = new Float32Array(Qs), this.isVertexBufferUpdatable(Ls.n.NormalKind) || this.setVerticesData(Ls.n.NormalKind, Qs, !0)
        }
        return ss._sourceNormals
      }
      applySkeleton(ss) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.Rm().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.Rm().getFrameId(), !this.isVerticesDataPresent(Ls.n.PositionKind)) return this;
        if (!this.isVerticesDataPresent(Ls.n.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(Ls.n.MatricesWeightsKind)) return this;
        const Qs = this.isVerticesDataPresent(Ls.n.NormalKind),
          fs = this._internalMeshDataInfo;
        if (!fs._sourcePositions) {
          const ss = this.Zk.slice();
          this.setPositionsForCPUSkinning(), this.Zk = ss
        }
        Qs && !fs._sourceNormals && this.setNormalsForCPUSkinning();
        let Ts = this.getVerticesData(Ls.n.PositionKind);
        if (!Ts) return this;
        Ts instanceof Float32Array || (Ts = new Float32Array(Ts));
        let ws = this.getVerticesData(Ls.n.NormalKind);
        if (Qs) {
          if (!ws) return this;
          ws instanceof Float32Array || (ws = new Float32Array(ws))
        }
        const Ds = this.getVerticesData(Ls.n.MatricesIndicesKind),
          Ks = this.getVerticesData(Ls.n.MatricesWeightsKind);
        if (!Ks || !Ds) return this;
        const ls = this.numBoneInfluencers > 4,
          Fs = ls ? this.getVerticesData(Ls.n.MatricesIndicesExtraKind) : null,
          vs = ls ? this.getVerticesData(Ls.n.MatricesWeightsExtraKind) : null,
          Us = ss.getTransformMatrices(this),
          Hs = ks.m.Zero(),
          as = new ks.c,
          Bs = new ks.c;
        let Os, As = 0;
        for (let Ms = 0; Ms < Ts.length; Ms += 3, As += 4) {
          let ss;
          for (Os = 0; Os < 4; Os++) ss = Ks[As + Os], ss > 0 && (ks.c.FromFloat32ArrayToRefScaled(Us, Math.floor(16 * Ds[As + Os]), ss, Bs), as.addToSelf(Bs));
          if (ls)
            for (Os = 0; Os < 4; Os++) ss = vs[As + Os], ss > 0 && (ks.c.FromFloat32ArrayToRefScaled(Us, Math.floor(16 * Fs[As + Os]), ss, Bs), as.addToSelf(Bs));
          ks.m.TransformCoordinatesFromFloatsToRef(fs._sourcePositions[Ms], fs._sourcePositions[Ms + 1], fs._sourcePositions[Ms + 2], as, Hs), Hs.toArray(Ts, Ms), Qs && (ks.m.TransformNormalFromFloatsToRef(fs._sourceNormals[Ms], fs._sourceNormals[Ms + 1], fs._sourceNormals[Ms + 2], as, Hs), Hs.toArray(ws, Ms)), as.reset()
        }
        return this.updateVerticesData(Ls.n.PositionKind, Ts), Qs && this.updateVerticesData(Ls.n.NormalKind, ws), this
      }
      static MinMax(ss) {
        let Qs = null,
          fs = null;
        for (const Ts of ss) {
          const ss = Ts.XV().boundingBox;
          Qs && fs ? (Qs.minimizeInPlace(ss.minimumWorld), fs.maximizeInPlace(ss.maximumWorld)) : (Qs = ss.minimumWorld.clone(), fs = ss.maximumWorld.clone())
        }
        return Qs && fs ? {
          min: Qs,
          max: fs
        } : {
          min: ks.m.Zero(),
          max: ks.m.Zero()
        }
      }
      static Center(ss) {
        const Qs = ss instanceof Array ? Ss.MinMax(ss) : ss;
        return ks.m.Center(Qs.min, Qs.max)
      }
      static MergeMeshes(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          ws = arguments.length > 4 ? arguments[4] : void 0,
          Ds = arguments.length > 5 ? arguments[5] : void 0;
        return (0, Gs.m)(Ss._MergeMeshesCoroutine(ss, Qs, fs, Ts, ws, Ds, !1))
      }
      static async MergeMeshesAsync(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          ws = arguments.length > 4 ? arguments[4] : void 0,
          Ds = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, Gs.i)(Ss._MergeMeshesCoroutine(ss, Qs, fs, Ts, ws, Ds, !0), (0, Gs.c)())
      }
      static * _MergeMeshesCoroutine(ss) {
        let Qs, fs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ts = arguments.length > 2 ? arguments[2] : void 0,
          ws = arguments.length > 3 ? arguments[3] : void 0,
          Ds = arguments.length > 4 ? arguments[4] : void 0,
          Ks = arguments.length > 5 ? arguments[5] : void 0,
          ls = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (ss = ss.filter(Boolean)).length) return null;
        if (!Ts) {
          let fs = 0;
          for (Qs = 0; Qs < ss.length; Qs++)
            if (fs += ss[Qs].getTotalVertices(), fs >= 65536) return is.e.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const Fs = ss[0];
        Ks && (Ds = !1, ss.sort(((ss, Qs) => (ss.material?.uniqueId ?? -1) - (Qs.material?.uniqueId ?? -1))));
        const vs = new Array,
          Us = new Array,
          Hs = new Array,
          as = ss[0].sideOrientation;
        for (Qs = 0; Qs < ss.length; Qs++) {
          const fs = ss[Qs];
          if (fs.wV) return is.e.Warn("Cannot merge instance meshes."), null;
          if (as !== fs.sideOrientation) return is.e.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (Ds || Ks) {
            const ss = Hs.reduce(((ss, Qs) => Math.max(ss, Qs.start + Qs.count)), 0);
            if (Ks)
              if (fs.material) {
                const Qs = fs.material;
                if (Qs instanceof xs.c) {
                  for (let ss = 0; ss < Qs.zQs.length; ss++) vs.indexOf(Qs.zQs[ss]) < 0 && vs.push(Qs.zQs[ss]);
                  for (let Ts = 0; Ts < fs.Zk.length; Ts++) Us.push(vs.indexOf(Qs.zQs[fs.Zk[Ts].materialIndex])), Hs.push({
                    start: ss + fs.Zk[Ts].indexStart,
                    count: fs.Zk[Ts].indexCount
                  })
                } else {
                  vs.indexOf(Qs) < 0 && vs.push(Qs);
                  for (let Ts = 0; Ts < fs.Zk.length; Ts++) Us.push(vs.indexOf(Qs)), Hs.push({
                    start: ss + fs.Zk[Ts].indexStart,
                    count: fs.Zk[Ts].indexCount
                  })
                }
              } else
                for (let Qs = 0; Qs < fs.Zk.length; Qs++) Us.push(0), Hs.push({
                  start: ss + fs.Zk[Qs].indexStart,
                  count: fs.Zk[Qs].indexCount
                });
            else Hs.push({
              start: ss,
              count: fs.getTotalIndices()
            })
          }
        }
        if (Ks && Hs.length > 1) {
          let ss = 0;
          for (let Qs = 1; Qs < Hs.length; Qs++) {
            const fs = Hs[ss],
              Ts = Hs[Qs];
            Us[Qs] === Us[ss] && fs.start + fs.count === Ts.start ? fs.count += Ts.count : (ss++, Hs[ss] = Ts, Us[ss] = Us[Qs])
          }
          Hs.length = ss + 1, Us.length = ss + 1
        }
        const Bs = ss => {
            const Qs = ss.computeWorldMatrix(!0);
            return {
              vertexData: ds.d.ExtractFromMesh(ss, !1, !1),
              transform: Qs
            }
          },
          {
            vertexData: Os,
            transform: As
          } = Bs(ss[0]);
        ls && (yield);
        const Ms = new Array(ss.length - 1);
        for (let Gs = 1; Gs < ss.length; Gs++) Ms[Gs - 1] = Bs(ss[Gs]), ls && (yield);
        const ys = Os._mergeCoroutine(As, Ms, Ts, ls, !fs);
        let es = ys.next();
        for (; !es.done;) ls && (yield), es = ys.next();
        const ns = es.value;
        ws || (ws = new Ss(Fs.name + "_merged", Fs.Rm()));
        const Ns = ns._applyToCoroutine(ws, void 0, ls);
        let cs = Ns.next();
        for (; !cs.done;) ls && (yield), cs = Ns.next();
        if (ws.checkCollisions = Fs.checkCollisions, ws.sideOrientation = Fs.sideOrientation, fs)
          for (Qs = 0; Qs < ss.length; Qs++) ss[Qs].dispose();
        if (Ds || Ks) {
          for (ws.releaseSubMeshes(), Qs = 0; Qs < Hs.length;) us.c.CreateFromIndices(0, Hs[Qs].start, Hs[Qs].count, ws, void 0, !1), Qs++;
          for (const ss of ws.Zk) ss.refreshBoundingInfo();
          ws.computeWorldMatrix(!0)
        }
        if (Ks) {
          const ss = new xs.c(Fs.name + "_merged", Fs.Rm());
          ss.zQs = vs;
          for (let Qs = 0; Qs < ws.Zk.length; Qs++) ws.Zk[Qs].materialIndex = Us[Qs];
          ws.material = ss
        } else ws.material = Fs.material;
        return ws
      }
      LQs(ss) {
        ss._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(ss)
      }
      tQs(ss) {
        const Qs = ss._indexInSourceMeshInstanceArray;
        if (-1 != Qs) {
          if (Qs !== this.instances.length - 1) {
            const ss = this.instances[this.instances.length - 1];
            this.instances[Qs] = ss, ss._indexInSourceMeshInstanceArray = Qs
          }
          ss._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === Is.c.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(ss) {
        const Qs = this.Rm();
        return Qs.forcePointsCloud ? Is.c.PointFillMode : Qs.forceWireframe ? Is.c.WireFrameFillMode : this.overrideRenderingFillMode ?? ss
      }
      setMaterialByID(ss) {
        return this.setMaterialById(ss)
      }
      static CreateRibbon(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(ss, Qs, fs, Ts, ws, Ds) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(ss, Qs, fs, Ts, ws) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(ss, Qs, fs, Ts, ws, Ds) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(ss, Qs, fs, Ts) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(ss, Qs, fs, Ts, ws, Ds, Ks) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(ss, Qs, fs, Ts, ws) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(ss, Qs, fs, Ts, ws, Ds, Ks) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(ss, Qs, fs, Ts, ws, Ds, Ks) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(ss, Qs, fs, Ts, ws) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(ss, Qs, fs, Ts, ws, Ds) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(ss, Qs, fs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(ss, Qs, fs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(ss, Qs, fs, Ts, ws, Ds) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(ss, Qs, fs) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(ss) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    Ss.FRONTSIDE = ds.d.FRONTSIDE, Ss.BACKSIDE = ds.d.BACKSIDE, Ss.DOUBLESIDE = ds.d.DOUBLESIDE, Ss.DEFAULTSIDE = ds.d.DEFAULTSIDE, Ss.NO_CAP = 0, Ss.CAP_START = 1, Ss.CAP_END = 2, Ss.CAP_ALL = 3, Ss.NO_FLIP = 0, Ss.FLIP_TILE = 1, Ss.ROTATE_TILE = 2, Ss.FLIP_ROW = 3, Ss.ROTATE_ROW = 4, Ss.FLIP_N_ROTATE_TILE = 5, Ss.FLIP_N_ROTATE_ROW = 6, Ss.CENTER = 0, Ss.LEFT = 1, Ss.RIGHT = 2, Ss.TOP = 3, Ss.BOTTOM = 4, Ss.INSTANCEDMESH_SORT_TRANSPARENT = !1, Ss._GroundMeshParser = (ss, Qs) => {
      throw (0, Es.i)("GroundMesh")
    }, Ss._GoldbergMeshParser = (ss, Qs) => {
      throw (0, Es.i)("GoldbergMesh")
    }, Ss._LinesMeshParser = (ss, Qs) => {
      throw (0, Es.i)("LinesMesh")
    }, Ss._GreasedLineMeshParser = (ss, Qs) => {
      throw (0, Es.i)("GreasedLineMesh")
    }, Ss._GreasedLineRibbonMeshParser = (ss, Qs) => {
      throw (0, Es.i)("GreasedLineRibbonMesh")
    }, Ss._TrailMeshParser = (ss, Qs) => {
      throw (0, Es.i)("TrailMesh")
    }, Ss._GaussianSplattingMeshParser = (ss, Qs) => {
      throw (0, Es.i)("GaussianSplattingMesh")
    }, Ss._GaussianSplattingPartProxyMeshParser = (ss, Qs) => {
      throw (0, Es.i)("GaussianSplattingPartProxyMesh")
    }, Ss._GaussianSplattingCompoundMeshParser = (ss, Qs) => {
      throw (0, Es.i)("GaussianSplattingCompoundMesh")
    };
    let sQ = !1;

    function QQ() {
      sQ || (sQ = !0, (0, Vs.h)("BABYLON.Mesh", Ss))
    }(Ts = Ss.prototype).zV ?? (Ts.zV = (0, Es.h)("Mesh", "zV")), (ws = Ss.prototype).simplify ?? (ws.simplify = (0, Es.h)("Mesh", "simplify")), (Ds = Ss.prototype).thinInstanceAdd ?? (Ds.thinInstanceAdd = (0, Es.h)("Mesh", "thinInstanceAdd")), (Ks = Ss.prototype).thinInstanceAddSelf ?? (Ks.thinInstanceAddSelf = (0, Es.h)("Mesh", "thinInstanceAddSelf")), (ls = Ss.prototype).thinInstanceRegisterAttribute ?? (ls.thinInstanceRegisterAttribute = (0, Es.h)("Mesh", "thinInstanceRegisterAttribute")), (Fs = Ss.prototype).thinInstanceSetMatrixAt ?? (Fs.thinInstanceSetMatrixAt = (0, Es.h)("Mesh", "thinInstanceSetMatrixAt")), (vs = Ss.prototype).thinInstanceSetAttributeAt ?? (vs.thinInstanceSetAttributeAt = (0, Es.h)("Mesh", "thinInstanceSetAttributeAt")), (Us = Ss.prototype).VQs ?? (Us.VQs = (0, Es.h)("Mesh", "VQs")), (Hs = Ss.prototype).thinInstanceGetWorldMatrices ?? (Hs.thinInstanceGetWorldMatrices = (0, Es.h)("Mesh", "thinInstanceGetWorldMatrices")), (as = Ss.prototype).IQs ?? (as.IQs = (0, Es.h)("Mesh", "IQs")), (Bs = Ss.prototype).thinInstancePartialBufferUpdate ?? (Bs.thinInstancePartialBufferUpdate = (0, Es.h)("Mesh", "thinInstancePartialBufferUpdate")), (Os = Ss.prototype).thinInstanceRefreshBoundingInfo ?? (Os.thinInstanceRefreshBoundingInfo = (0, Es.h)("Mesh", "thinInstanceRefreshBoundingInfo")), (As = Ss.prototype).getEmittedParticleSystems ?? (As.getEmittedParticleSystems = (0, Es.h)("Mesh", "getEmittedParticleSystems")), (Ms = Ss.prototype).getHierarchyEmittedParticleSystems ?? (Ms.getHierarchyEmittedParticleSystems = (0, Es.h)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(Ss.prototype, "edgesShareWithInstances") || Object.defineProperty(Ss.prototype, "edgesShareWithInstances", (0, Es.f)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(Ss.prototype, "dTs") || Object.defineProperty(Ss.prototype, "dTs", (0, Es.f)("Mesh", "dTs")), Object.getOwnPropertyDescriptor(Ss.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(Ss.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, Es.f)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(Ss.prototype, "CQs") || Object.defineProperty(Ss.prototype, "CQs", (0, Es.f)("Mesh", "CQs"))
  },
  42802: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Os
    });
    var Ts = fs(42400),
      ws = fs(39049),
      Ds = fs(42534),
      Ks = fs(42282),
      ls = fs(39168),
      Fs = fs(40759),
      vs = fs(42406),
      Us = fs(42794),
      Hs = fs(42457),
      as = fs(42679);
    class Bs {}
    let Os = (() => {
      var ss;
      let Qs, fs, Os, As, Ms = [];
      return ss = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, Us.e)(this._applyToCoroutine.bind(this)), this.uniqueId = ss._UniqueIdGenerator, ss._UniqueIdGenerator++
        }
        set(ss, Qs) {
          switch (ss.length || Fs.e.Warn(`Setting vertex data kind '${Qs}' with an empty array`), Qs) {
            case Ds.n.PositionKind:
              this.positions = ss;
              break;
            case Ds.n.NormalKind:
              this.normals = ss;
              break;
            case Ds.n.TangentKind:
              this.tangents = ss;
              break;
            case Ds.n.UVKind:
              this.uvs = ss;
              break;
            case Ds.n.UV2Kind:
              this.uvs2 = ss;
              break;
            case Ds.n.UV3Kind:
              this.uvs3 = ss;
              break;
            case Ds.n.UV4Kind:
              this.uvs4 = ss;
              break;
            case Ds.n.UV5Kind:
              this.uvs5 = ss;
              break;
            case Ds.n.UV6Kind:
              this.uvs6 = ss;
              break;
            case Ds.n.ColorKind:
              this.colors = ss;
              break;
            case Ds.n.MatricesIndicesKind:
              this.matricesIndices = ss;
              break;
            case Ds.n.MatricesWeightsKind:
              this.matricesWeights = ss;
              break;
            case Ds.n.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = ss;
              break;
            case Ds.n.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = ss
          }
        }
        applyToMesh(ss, Qs) {
          return this._applyTo(ss, Qs, !1), this
        }
        applyToGeometry(ss, Qs) {
          return this._applyTo(ss, Qs, !1), this
        }
        updateMesh(ss) {
          return this._update(ss), this
        }
        updateGeometry(ss) {
          return this._update(ss), this
        }* _applyToCoroutine(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            fs = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (ss.setVerticesData(Ds.n.PositionKind, this.positions, Qs), fs && (yield)), this.normals && (ss.setVerticesData(Ds.n.NormalKind, this.normals, Qs), fs && (yield)), this.tangents && (ss.setVerticesData(Ds.n.TangentKind, this.tangents, Qs), fs && (yield)), this.uvs && (ss.setVerticesData(Ds.n.UVKind, this.uvs, Qs), fs && (yield)), this.uvs2 && (ss.setVerticesData(Ds.n.UV2Kind, this.uvs2, Qs), fs && (yield)), this.uvs3 && (ss.setVerticesData(Ds.n.UV3Kind, this.uvs3, Qs), fs && (yield)), this.uvs4 && (ss.setVerticesData(Ds.n.UV4Kind, this.uvs4, Qs), fs && (yield)), this.uvs5 && (ss.setVerticesData(Ds.n.UV5Kind, this.uvs5, Qs), fs && (yield)), this.uvs6 && (ss.setVerticesData(Ds.n.UV6Kind, this.uvs6, Qs), fs && (yield)), this.colors) {
            const Ts = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            ss.setVerticesData(Ds.n.ColorKind, this.colors, Qs, Ts), this.hasVertexAlpha && void 0 !== ss.hasVertexAlpha && (ss.hasVertexAlpha = !0), fs && (yield)
          }
          if (this.matricesIndices && (ss.setVerticesData(Ds.n.MatricesIndicesKind, this.matricesIndices, Qs), fs && (yield)), this.matricesWeights && (ss.setVerticesData(Ds.n.MatricesWeightsKind, this.matricesWeights, Qs), fs && (yield)), this.matricesIndicesExtra && (ss.setVerticesData(Ds.n.MatricesIndicesExtraKind, this.matricesIndicesExtra, Qs), fs && (yield)), this.matricesWeightsExtra && (ss.setVerticesData(Ds.n.MatricesWeightsExtraKind, this.matricesWeightsExtra, Qs), fs && (yield)), this.indices ? (ss.setIndices(this.indices, null, Qs), fs && (yield)) : ss.setIndices([], null), ss.Zk && this.materialInfos && this.materialInfos.length > 1) {
            const Qs = ss;
            Qs.Zk = [];
            for (const ss of this.materialInfos) new as.c(ss.materialIndex, ss.verticesStart, ss.verticesCount, ss.indexStart, ss.indexCount, Qs)
          }
          return this
        }
        _update(ss, Qs, fs) {
          return this.positions && ss.updateVerticesData(Ds.n.PositionKind, this.positions, Qs, fs), this.normals && ss.updateVerticesData(Ds.n.NormalKind, this.normals, Qs, fs), this.tangents && ss.updateVerticesData(Ds.n.TangentKind, this.tangents, Qs, fs), this.uvs && ss.updateVerticesData(Ds.n.UVKind, this.uvs, Qs, fs), this.uvs2 && ss.updateVerticesData(Ds.n.UV2Kind, this.uvs2, Qs, fs), this.uvs3 && ss.updateVerticesData(Ds.n.UV3Kind, this.uvs3, Qs, fs), this.uvs4 && ss.updateVerticesData(Ds.n.UV4Kind, this.uvs4, Qs, fs), this.uvs5 && ss.updateVerticesData(Ds.n.UV5Kind, this.uvs5, Qs, fs), this.uvs6 && ss.updateVerticesData(Ds.n.UV6Kind, this.uvs6, Qs, fs), this.colors && ss.updateVerticesData(Ds.n.ColorKind, this.colors, Qs, fs), this.matricesIndices && ss.updateVerticesData(Ds.n.MatricesIndicesKind, this.matricesIndices, Qs, fs), this.matricesWeights && ss.updateVerticesData(Ds.n.MatricesWeightsKind, this.matricesWeights, Qs, fs), this.matricesIndicesExtra && ss.updateVerticesData(Ds.n.MatricesIndicesExtraKind, this.matricesIndicesExtra, Qs, fs), this.matricesWeightsExtra && ss.updateVerticesData(Ds.n.MatricesWeightsExtraKind, this.matricesWeightsExtra, Qs, fs), this.indices && ss.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Ds = ws.i.rO[0],
            Ks = ws.i.rO[1];
          for (let ls = fs; ls < fs + Ts; ls += 3) ws.m.FromArrayToRef(ss, ls, Ds), ws.m.TransformCoordinatesToRef(Ds, Qs, Ks), ss[ls] = Ks.x, ss[ls + 1] = Ks.y, ss[ls + 2] = Ks.z
        }
        static _TransformVector3Normals(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Ds = ws.i.rO[0],
            Ks = ws.i.rO[1];
          for (let ls = fs; ls < fs + Ts; ls += 3) ws.m.FromArrayToRef(ss, ls, Ds), ws.m.TransformNormalToRef(Ds, Qs, Ks), ss[ls] = Ks.x, ss[ls + 1] = Ks.y, ss[ls + 2] = Ks.z
        }
        static _TransformVector4Normals(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.length;
          const Ds = ws.i.Vector4[0],
            Ks = ws.i.Vector4[1];
          for (let ls = fs; ls < fs + Ts; ls += 4) ws.n.FromArrayToRef(ss, ls, Ds), ws.n.TransformNormalToRef(Ds, Qs, Ks), ss[ls] = Ks.x, ss[ls + 1] = Ks.y, ss[ls + 2] = Ks.z, ss[ls + 3] = Ks.w
        }
        static _FlipFaces(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length;
          for (let Ts = Qs; Ts < Qs + fs; Ts += 3) {
            const Qs = ss[Ts + 1];
            ss[Ts + 1] = ss[Ts + 2], ss[Ts + 2] = Qs
          }
        }
        transform(Qs) {
          const fs = Qs.determinant() < 0;
          return this.positions && ss._TransformVector3Coordinates(this.positions, Qs), this.normals && ss._TransformVector3Normals(this.normals, Qs), this.tangents && ss._TransformVector4Normals(this.tangents, Qs), fs && this.indices && ss._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const Qs = [];
          for (const fs of this.materialInfos) {
            const Ts = new ss;
            if (this.positions && (Ts.positions = this.positions.slice(3 * fs.verticesStart, 3 * (fs.verticesCount + fs.verticesStart))), this.normals && (Ts.normals = this.normals.slice(3 * fs.verticesStart, 3 * (fs.verticesCount + fs.verticesStart))), this.tangents && (Ts.tangents = this.tangents.slice(4 * fs.verticesStart, 4 * (fs.verticesCount + fs.verticesStart))), this.colors && (Ts.colors = this.colors.slice(4 * fs.verticesStart, 4 * (fs.verticesCount + fs.verticesStart))), this.uvs && (Ts.uvs = this.uvs.slice(2 * fs.verticesStart, 2 * (fs.verticesCount + fs.verticesStart))), this.uvs2 && (Ts.uvs2 = this.uvs2.slice(2 * fs.verticesStart, 2 * (fs.verticesCount + fs.verticesStart))), this.uvs3 && (Ts.uvs3 = this.uvs3.slice(2 * fs.verticesStart, 2 * (fs.verticesCount + fs.verticesStart))), this.uvs4 && (Ts.uvs4 = this.uvs4.slice(2 * fs.verticesStart, 2 * (fs.verticesCount + fs.verticesStart))), this.uvs5 && (Ts.uvs5 = this.uvs5.slice(2 * fs.verticesStart, 2 * (fs.verticesCount + fs.verticesStart))), this.uvs6 && (Ts.uvs6 = this.uvs6.slice(2 * fs.verticesStart, 2 * (fs.verticesCount + fs.verticesStart))), this.matricesIndices && (Ts.matricesIndices = this.matricesIndices.slice(4 * fs.verticesStart, 4 * (fs.verticesCount + fs.verticesStart))), this.matricesIndicesExtra && (Ts.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * fs.verticesStart, 4 * (fs.verticesCount + fs.verticesStart))), this.matricesWeights && (Ts.matricesWeights = this.matricesWeights.slice(4 * fs.verticesStart, 4 * (fs.verticesCount + fs.verticesStart))), this.matricesWeightsExtra && (Ts.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * fs.verticesStart, 4 * (fs.verticesCount + fs.verticesStart))), this.indices) {
              Ts.indices = [];
              for (let ss = fs.indexStart; ss < fs.indexStart + fs.indexCount; ss++) Ts.indices.push(this.indices[ss] - fs.verticesStart)
            }
            const ws = new Bs;
            ws.indexStart = 0, ws.indexCount = Ts.indices ? Ts.indices.length : 0, ws.materialIndex = fs.materialIndex, ws.verticesStart = 0, ws.verticesCount = (Ts.positions ? Ts.positions.length : 0) / 3, Ts.materialInfos = [ws], Qs.push(Ts)
          }
          return Qs
        }
        merge(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const Ds = Array.isArray(ss) ? ss.map((ss => ({
            vertexData: ss
          }))) : [{
            vertexData: ss
          }];
          return (0, Us.m)(this._mergeCoroutine(void 0, Ds, Qs, !1, fs, Ts, ws))
        }* _mergeCoroutine(Qs, fs) {
          let Ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            ws = arguments.length > 3 ? arguments[3] : void 0,
            Ks = arguments.length > 4 ? arguments[4] : void 0,
            ls = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            Fs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let vs = fs.map((ss => ss.vertexData)),
            Us = this;
          if (Fs)
            for (const ss of vs) ss && (ss._validate(), !this.normals && ss.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && ss.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && ss.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && ss.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && ss.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && ss.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && ss.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && ss.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && ss.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && ss.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && ss.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && ss.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && ss.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const ss of vs)
            if (ss)
              if (Fs) this.normals && !ss.normals && (ss.normals = new Float32Array(ss.positions.length)), this.tangents && !ss.tangents && (ss.tangents = new Float32Array(ss.positions.length / 3 * 4)), this.uvs && !ss.uvs && (ss.uvs = new Float32Array(ss.positions.length / 3 * 2)), this.uvs2 && !ss.uvs2 && (ss.uvs2 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs3 && !ss.uvs3 && (ss.uvs3 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs4 && !ss.uvs4 && (ss.uvs4 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs5 && !ss.uvs5 && (ss.uvs5 = new Float32Array(ss.positions.length / 3 * 2)), this.uvs6 && !ss.uvs6 && (ss.uvs6 = new Float32Array(ss.positions.length / 3 * 2)), this.colors && !ss.colors && (ss.colors = new Float32Array(ss.positions.length / 3 * 4), ss.colors.fill(1)), this.matricesIndices && !ss.matricesIndices && (ss.matricesIndices = new Float32Array(ss.positions.length / 3 * 4)), this.matricesWeights && !ss.matricesWeights && (ss.matricesWeights = new Float32Array(ss.positions.length / 3 * 4)), this.matricesIndicesExtra && !ss.matricesIndicesExtra && (ss.matricesIndicesExtra = new Float32Array(ss.positions.length / 3 * 4)), this.matricesWeightsExtra && !ss.matricesWeightsExtra && (ss.matricesWeightsExtra = new Float32Array(ss.positions.length / 3 * 4));
              else if (ss._validate(), !this.normals !== !ss.normals || !this.tangents !== !ss.tangents || !this.uvs !== !ss.uvs || !this.uvs2 !== !ss.uvs2 || !this.uvs3 !== !ss.uvs3 || !this.uvs4 !== !ss.uvs4 || !this.uvs5 !== !ss.uvs5 || !this.uvs6 !== !ss.uvs6 || !this.colors !== !ss.colors || !this.matricesIndices !== !ss.matricesIndices || !this.matricesWeights !== !ss.matricesWeights || !this.matricesIndicesExtra !== !ss.matricesIndicesExtra || !this.matricesWeightsExtra !== !ss.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (ls) {
            let ss, Ts = 0,
              ws = 0;
            const Ds = [];
            let Ks = null;
            const ls = [];
            for (const fs of this.splitBasedOnMaterialID()) ls.push({
              vertexData: fs,
              transform: Qs
            });
            for (const Qs of fs)
              if (Qs.vertexData)
                for (const ss of Qs.vertexData.splitBasedOnMaterialID()) ls.push({
                  vertexData: ss,
                  transform: Qs.transform
                });
            ls.sort(((ss, Qs) => {
              const fs = ss.vertexData.materialInfos ? ss.vertexData.materialInfos[0].materialIndex : 0,
                Ts = Qs.vertexData.materialInfos ? Qs.vertexData.materialInfos[0].materialIndex : 0;
              return fs > Ts ? 1 : fs === Ts ? 0 : -1
            }));
            for (const Qs of ls) {
              const fs = Qs.vertexData;
              if (ss = fs.materialInfos ? fs.materialInfos[0].materialIndex : 0, Ks && Ks.materialIndex === ss) Ks.indexCount += fs.indices.length, Ks.verticesCount += fs.positions.length / 3;
              else {
                const Qs = new Bs;
                Qs.materialIndex = ss, Qs.indexStart = Ts, Qs.indexCount = fs.indices.length, Qs.verticesStart = ws, Qs.verticesCount = fs.positions.length / 3, Ds.push(Qs), Ks = Qs
              }
              Ts += fs.indices.length, ws += fs.positions.length / 3
            }
            const Fs = ls.splice(0, 1)[0];
            Us = Fs.vertexData, Qs = Fs.transform, vs = ls.map((ss => ss.vertexData)), fs = ls, this.materialInfos = Ds
          }
          const Hs = vs.reduce(((ss, Qs) => ss + (Qs.indices?.length ?? 0)), Us.indices?.length ?? 0);
          let as = Ks || vs.some((ss => ss.indices === Us.indices)) ? Us.indices?.slice() : Us.indices;
          if (Hs > 0) {
            let Ds = as?.length ?? 0;
            if (as || (as = new Array(Hs)), as.length !== Hs) {
              if (Array.isArray(as)) as.length = Hs;
              else {
                const ss = Ts || as instanceof Uint32Array ? new Uint32Array(Hs) : new Uint16Array(Hs);
                ss.set(as), as = ss
              }
              Qs && Qs.determinant() < 0 && ss._FlipFaces(as, 0, Ds)
            }
            let Ks = Us.positions ? Us.positions.length / 3 : 0;
            for (const {
                vertexData: Qs,
                transform: Ts
              }
              of fs)
              if (Qs.indices) {
                for (let ss = 0; ss < Qs.indices.length; ss++) as[Ds + ss] = Qs.indices[ss] + Ks;
                Ts && Ts.determinant() < 0 && ss._FlipFaces(as, Ds, Qs.indices.length), Ks += Qs.positions.length / 3, Ds += Qs.indices.length, ws && (yield)
              }
          }
          return this.indices = as, this.positions = ss._MergeElement(Ds.n.PositionKind, Us.positions, Qs, fs.map((ss => [ss.vertexData.positions, ss.transform]))), ws && (yield), Us.normals && (this.normals = ss._MergeElement(Ds.n.NormalKind, Us.normals, Qs, fs.map((ss => [ss.vertexData.normals, ss.transform]))), ws && (yield)), Us.tangents && (this.tangents = ss._MergeElement(Ds.n.TangentKind, Us.tangents, Qs, fs.map((ss => [ss.vertexData.tangents, ss.transform]))), ws && (yield)), Us.uvs && (this.uvs = ss._MergeElement(Ds.n.UVKind, Us.uvs, Qs, fs.map((ss => [ss.vertexData.uvs, ss.transform]))), ws && (yield)), Us.uvs2 && (this.uvs2 = ss._MergeElement(Ds.n.UV2Kind, Us.uvs2, Qs, fs.map((ss => [ss.vertexData.uvs2, ss.transform]))), ws && (yield)), Us.uvs3 && (this.uvs3 = ss._MergeElement(Ds.n.UV3Kind, Us.uvs3, Qs, fs.map((ss => [ss.vertexData.uvs3, ss.transform]))), ws && (yield)), Us.uvs4 && (this.uvs4 = ss._MergeElement(Ds.n.UV4Kind, Us.uvs4, Qs, fs.map((ss => [ss.vertexData.uvs4, ss.transform]))), ws && (yield)), Us.uvs5 && (this.uvs5 = ss._MergeElement(Ds.n.UV5Kind, Us.uvs5, Qs, fs.map((ss => [ss.vertexData.uvs5, ss.transform]))), ws && (yield)), Us.uvs6 && (this.uvs6 = ss._MergeElement(Ds.n.UV6Kind, Us.uvs6, Qs, fs.map((ss => [ss.vertexData.uvs6, ss.transform]))), ws && (yield)), Us.colors && (this.colors = ss._MergeElement(Ds.n.ColorKind, Us.colors, Qs, fs.map((ss => [ss.vertexData.colors, ss.transform]))), (void 0 !== Us.hasVertexAlpha || fs.some((ss => void 0 !== ss.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = Us.hasVertexAlpha || fs.some((ss => ss.vertexData.hasVertexAlpha))), ws && (yield)), Us.matricesIndices && (this.matricesIndices = ss._MergeElement(Ds.n.MatricesIndicesKind, Us.matricesIndices, Qs, fs.map((ss => [ss.vertexData.matricesIndices, ss.transform]))), ws && (yield)), Us.matricesWeights && (this.matricesWeights = ss._MergeElement(Ds.n.MatricesWeightsKind, Us.matricesWeights, Qs, fs.map((ss => [ss.vertexData.matricesWeights, ss.transform]))), ws && (yield)), Us.matricesIndicesExtra && (this.matricesIndicesExtra = ss._MergeElement(Ds.n.MatricesIndicesExtraKind, Us.matricesIndicesExtra, Qs, fs.map((ss => [ss.vertexData.matricesIndicesExtra, ss.transform]))), ws && (yield)), Us.matricesWeightsExtra && (this.matricesWeightsExtra = ss._MergeElement(Ds.n.MatricesWeightsExtraKind, Us.matricesWeightsExtra, Qs, fs.map((ss => [ss.vertexData.matricesWeightsExtra, ss.transform])))), this
        }
        static _MergeElement(Qs, fs, Ts, ws) {
          const Ks = ws.filter((ss => null !== ss[0] && void 0 !== ss[0]));
          if (!fs && 0 == Ks.length) return fs;
          if (!fs) return this._MergeElement(Qs, Ks[0][0], Ks[0][1], Ks.slice(1));
          const ls = Ks.reduce(((ss, Qs) => ss + Qs[0].length), fs.length),
            Fs = Qs === Ds.n.PositionKind ? ss._TransformVector3Coordinates : Qs === Ds.n.NormalKind ? ss._TransformVector3Normals : Qs === Ds.n.TangentKind ? ss._TransformVector4Normals : () => {};
          if (fs instanceof Float32Array) {
            const ss = new Float32Array(ls);
            ss.set(fs), Ts && Fs(ss, Ts, 0, fs.length);
            let Qs = fs.length;
            for (const [fs, Ts] of Ks) ss.set(fs, Qs), Ts && Fs(ss, Ts, Qs, fs.length), Qs += fs.length;
            return ss
          } {
            const ss = new Array(ls);
            for (let Ts = 0; Ts < fs.length; Ts++) ss[Ts] = fs[Ts];
            Ts && Fs(ss, Ts, 0, fs.length);
            let Qs = fs.length;
            for (const [fs, Ts] of Ks) {
              for (let Ts = 0; Ts < fs.length; Ts++) ss[Qs + Ts] = fs[Ts];
              Ts && Fs(ss, Ts, Qs, fs.length), Qs += fs.length
            }
            return ss
          }
        }
        _validate() {
          if (!this.positions) throw new Hs.h("Positions are required", Hs.e.MeshInvalidPositionsError);
          const ss = (ss, Qs) => {
              const fs = (0, Ds.j)(ss);
              if (Qs.length % fs !== 0) throw new Error("The " + ss + "s array count must be a multiple of " + fs);
              return Qs.length / fs
            },
            Qs = ss(Ds.n.PositionKind, this.positions),
            fs = (fs, Ts) => {
              const ws = ss(fs, Ts);
              if (ws !== Qs) throw new Error("The " + fs + "s element count (" + ws + ") does not match the positions count (" + Qs + ")")
            };
          this.normals && fs(Ds.n.NormalKind, this.normals), this.tangents && fs(Ds.n.TangentKind, this.tangents), this.uvs && fs(Ds.n.UVKind, this.uvs), this.uvs2 && fs(Ds.n.UV2Kind, this.uvs2), this.uvs3 && fs(Ds.n.UV3Kind, this.uvs3), this.uvs4 && fs(Ds.n.UV4Kind, this.uvs4), this.uvs5 && fs(Ds.n.UV5Kind, this.uvs5), this.uvs6 && fs(Ds.n.UV6Kind, this.uvs6), this.colors && fs(Ds.n.ColorKind, this.colors), this.matricesIndices && fs(Ds.n.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && fs(Ds.n.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && fs(Ds.n.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && fs(Ds.n.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const Qs = this.serialize();
          return ss.Parse(Qs)
        }
        serialize() {
          const ss = {};
          if (this.positions && (ss.positions = Array.from(this.positions)), this.normals && (ss.normals = Array.from(this.normals)), this.tangents && (ss.tangents = Array.from(this.tangents)), this.uvs && (ss.uvs = Array.from(this.uvs)), this.uvs2 && (ss.uvs2 = Array.from(this.uvs2)), this.uvs3 && (ss.uvs3 = Array.from(this.uvs3)), this.uvs4 && (ss.uvs4 = Array.from(this.uvs4)), this.uvs5 && (ss.uvs5 = Array.from(this.uvs5)), this.uvs6 && (ss.uvs6 = Array.from(this.uvs6)), this.colors && (ss.colors = Array.from(this.colors), ss.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (ss.matricesIndices = Array.from(this.matricesIndices), ss.matricesIndicesExpanded = !0), this.matricesWeights && (ss.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (ss.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), ss.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (ss.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), ss.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            ss.materialInfos = [];
            for (const Qs of this.materialInfos) {
              const fs = {
                indexStart: Qs.indexStart,
                indexCount: Qs.indexCount,
                materialIndex: Qs.materialIndex,
                verticesStart: Qs.verticesStart,
                verticesCount: Qs.verticesCount
              };
              ss.materialInfos.push(fs)
            }
          }
          return ss
        }
        static ExtractFromMesh(Qs, fs, Ts) {
          return ss._ExtractFrom(Qs, fs, Ts)
        }
        static ExtractFromGeometry(Qs, fs, Ts) {
          return ss._ExtractFrom(Qs, fs, Ts)
        }
        static _ExtractFrom(Qs, fs, Ts) {
          const ws = new ss;
          if (Qs.isVerticesDataPresent(Ds.n.PositionKind) && (ws.positions = Qs.getVerticesData(Ds.n.PositionKind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.NormalKind) && (ws.normals = Qs.getVerticesData(Ds.n.NormalKind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.TangentKind) && (ws.tangents = Qs.getVerticesData(Ds.n.TangentKind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.UVKind) && (ws.uvs = Qs.getVerticesData(Ds.n.UVKind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.UV2Kind) && (ws.uvs2 = Qs.getVerticesData(Ds.n.UV2Kind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.UV3Kind) && (ws.uvs3 = Qs.getVerticesData(Ds.n.UV3Kind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.UV4Kind) && (ws.uvs4 = Qs.getVerticesData(Ds.n.UV4Kind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.UV5Kind) && (ws.uvs5 = Qs.getVerticesData(Ds.n.UV5Kind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.UV6Kind) && (ws.uvs6 = Qs.getVerticesData(Ds.n.UV6Kind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.ColorKind)) {
            const ss = Qs.geometry || Qs,
              Ks = ss.getVertexBuffer(Ds.n.ColorKind),
              ls = ss.getVerticesData(Ds.n.ColorKind, fs, Ts);
            if (3 === Ks.getSize()) {
              const ss = new Float32Array(4 * ls.length / 3);
              for (let Qs = 0, fs = 0; Qs < ls.length; Qs += 3, fs += 4) ss[fs] = ls[Qs], ss[fs + 1] = ls[Qs + 1], ss[fs + 2] = ls[Qs + 2], ss[fs + 3] = 1;
              ws.colors = ss
            } else {
              if (4 !== Ks.getSize()) throw new Error(`Unexpected number of color components: ${Ks.getSize()}`);
              ws.colors = ls
            }
          }
          return Qs.isVerticesDataPresent(Ds.n.MatricesIndicesKind) && (ws.matricesIndices = Qs.getVerticesData(Ds.n.MatricesIndicesKind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.MatricesWeightsKind) && (ws.matricesWeights = Qs.getVerticesData(Ds.n.MatricesWeightsKind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.MatricesIndicesExtraKind) && (ws.matricesIndicesExtra = Qs.getVerticesData(Ds.n.MatricesIndicesExtraKind, fs, Ts)), Qs.isVerticesDataPresent(Ds.n.MatricesWeightsExtraKind) && (ws.matricesWeightsExtra = Qs.getVerticesData(Ds.n.MatricesWeightsExtraKind, fs, Ts)), ws.indices = Qs.BDs(fs, Ts), ws
        }
        static CreateRibbon(ss) {
          throw (0, Ks.i)("ribbonBuilder")
        }
        static CreateBox(ss) {
          throw (0, Ks.i)("boxBuilder")
        }
        static CreateTiledBox(ss) {
          throw (0, Ks.i)("tiledBoxBuilder")
        }
        static CreateTiledPlane(ss) {
          throw (0, Ks.i)("tiledPlaneBuilder")
        }
        static CreateSphere(ss) {
          throw (0, Ks.i)("sphereBuilder")
        }
        static CreateCylinder(ss) {
          throw (0, Ks.i)("cylinderBuilder")
        }
        static CreateTorus(ss) {
          throw (0, Ks.i)("torusBuilder")
        }
        static CreateLineSystem(ss) {
          throw (0, Ks.i)("linesBuilder")
        }
        static CreateDashedLines(ss) {
          throw (0, Ks.i)("linesBuilder")
        }
        static CreateGround(ss) {
          throw (0, Ks.i)("groundBuilder")
        }
        static CreateTiledGround(ss) {
          throw (0, Ks.i)("groundBuilder")
        }
        static CreateGroundFromHeightMap(ss) {
          throw (0, Ks.i)("groundBuilder")
        }
        static CreatePlane(ss) {
          throw (0, Ks.i)("planeBuilder")
        }
        static CreateDisc(ss) {
          throw (0, Ks.i)("discBuilder")
        }
        static CreatePolygon(ss, Qs, fs, Ts, ws, Ds, ls) {
          throw (0, Ks.i)("polygonBuilder")
        }
        static CreateIcoSphere(ss) {
          throw (0, Ks.i)("icoSphereBuilder")
        }
        static CreatePolyhedron(ss) {
          throw (0, Ks.i)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || ws.m.Up();
          throw (0, Ks.i)("capsuleBuilder")
        }
        static CreateTorusKnot(ss) {
          throw (0, Ks.i)("torusKnotBuilder")
        }
        static ComputeNormals(ss, Qs, fs, Ts) {
          let Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, hs = !1,
            Zs = !1,
            Ls = !1,
            ds = !1,
            ts = 1,
            rs = 0,
            us = null;
          Ts && (hs = !!Ts.facetNormals, Zs = !!Ts.facetPositions, Ls = !!Ts.facetPartitioning, ts = !0 === Ts.useRightHandedSystem ? -1 : 1, rs = Ts.ratio || 0, ds = !!Ts.depthSort, us = Ts.distanceTo, ds && void 0 === us && (us = ws.m.Zero()));
          let Is = 0,
            ps = 0,
            xs = 0,
            qs = 0;
          for (Ls && Ts && Ts.bbSize && (Is = Ts.subDiv.X * rs / Ts.bbSize.x, ps = Ts.subDiv.Y * rs / Ts.bbSize.y, xs = Ts.subDiv.Z * rs / Ts.bbSize.z, qs = Ts.subDiv.max * Ts.subDiv.max, Ts.facetPartitioning.length = 0), Ds = 0; Ds < ss.length; Ds++) fs[Ds] = 0;
          const ms = Qs.length / 3 | 0;
          for (Ds = 0; Ds < ms; Ds++) {
            if (Ms = 3 * Qs[3 * Ds], ys = Ms + 1, es = Ms + 2, ns = 3 * Qs[3 * Ds + 1], Ns = ns + 1, cs = ns + 2, Gs = 3 * Qs[3 * Ds + 2], Cs = Gs + 1, ks = Gs + 2, Ks = ss[Ms] - ss[ns], ls = ss[ys] - ss[Ns], Fs = ss[es] - ss[cs], vs = ss[Gs] - ss[ns], Us = ss[Cs] - ss[Ns], Hs = ss[ks] - ss[cs], as = ts * (ls * Hs - Fs * Us), Bs = ts * (Fs * vs - Ks * Hs), Os = ts * (Ks * Us - ls * vs), As = Math.sqrt(as * as + Bs * Bs + Os * Os), As = 0 === As ? 1 : As, as /= As, Bs /= As, Os /= As, hs && Ts && (Ts.facetNormals[Ds].x = as, Ts.facetNormals[Ds].y = Bs, Ts.facetNormals[Ds].z = Os), Zs && Ts && (Ts.facetPositions[Ds].x = (ss[Ms] + ss[ns] + ss[Gs]) / 3, Ts.facetPositions[Ds].y = (ss[ys] + ss[Ns] + ss[Cs]) / 3, Ts.facetPositions[Ds].z = (ss[es] + ss[cs] + ss[ks]) / 3), Ls && Ts) {
              const Qs = Math.floor((Ts.facetPositions[Ds].x - Ts.bInfo.minimum.x * rs) * Is),
                fs = Math.floor((Ts.facetPositions[Ds].y - Ts.bInfo.minimum.y * rs) * ps),
                ws = Math.floor((Ts.facetPositions[Ds].z - Ts.bInfo.minimum.z * rs) * xs),
                Ks = Math.floor((ss[Ms] - Ts.bInfo.minimum.x * rs) * Is),
                ls = Math.floor((ss[ys] - Ts.bInfo.minimum.y * rs) * ps),
                Fs = Math.floor((ss[es] - Ts.bInfo.minimum.z * rs) * xs),
                vs = Math.floor((ss[ns] - Ts.bInfo.minimum.x * rs) * Is),
                Us = Math.floor((ss[Ns] - Ts.bInfo.minimum.y * rs) * ps),
                Hs = Math.floor((ss[cs] - Ts.bInfo.minimum.z * rs) * xs),
                as = Math.floor((ss[Gs] - Ts.bInfo.minimum.x * rs) * Is),
                Bs = Math.floor((ss[Cs] - Ts.bInfo.minimum.y * rs) * ps),
                Os = Math.floor((ss[ks] - Ts.bInfo.minimum.z * rs) * xs),
                As = Ks + Ts.subDiv.max * ls + qs * Fs,
                hs = vs + Ts.subDiv.max * Us + qs * Hs,
                Zs = as + Ts.subDiv.max * Bs + qs * Os,
                Ls = Qs + Ts.subDiv.max * fs + qs * ws;
              Ts.facetPartitioning[Ls] = Ts.facetPartitioning[Ls] ? Ts.facetPartitioning[Ls] : [], Ts.facetPartitioning[As] = Ts.facetPartitioning[As] ? Ts.facetPartitioning[As] : [], Ts.facetPartitioning[hs] = Ts.facetPartitioning[hs] ? Ts.facetPartitioning[hs] : [], Ts.facetPartitioning[Zs] = Ts.facetPartitioning[Zs] ? Ts.facetPartitioning[Zs] : [], Ts.facetPartitioning[As].push(Ds), hs != As && Ts.facetPartitioning[hs].push(Ds), Zs != hs && Zs != As && Ts.facetPartitioning[Zs].push(Ds), Ls != As && Ls != hs && Ls != Zs && Ts.facetPartitioning[Ls].push(Ds)
            }
            if (ds && Ts && Ts.facetPositions) {
              const ss = Ts.depthSortedFacets[Ds];
              ss.ind = 3 * Ds, ss.sqDistance = ws.m.DistanceSquared(Ts.facetPositions[Ds], us)
            }
            fs[Ms] += as, fs[ys] += Bs, fs[es] += Os, fs[ns] += as, fs[Ns] += Bs, fs[cs] += Os, fs[Gs] += as, fs[Cs] += Bs, fs[ks] += Os
          }
          for (Ds = 0; Ds < fs.length / 3; Ds++) as = fs[3 * Ds], Bs = fs[3 * Ds + 1], Os = fs[3 * Ds + 2], As = Math.sqrt(as * as + Bs * Bs + Os * Os), As = 0 === As ? 1 : As, as /= As, Bs /= As, Os /= As, fs[3 * Ds] = as, fs[3 * Ds + 1] = Bs, fs[3 * Ds + 2] = Os
        }
        static _ComputeSides(Qs, fs, Ts, Ds, Ks, ls, Fs) {
          const vs = Ts.length,
            Us = Ds.length;
          let Hs, as;
          switch (Qs = Qs || ss.DEFAULTSIDE) {
            case ss.FRONTSIDE:
              break;
            case ss.BACKSIDE:
              for (Hs = 0; Hs < vs; Hs += 3) {
                const ss = Ts[Hs];
                Ts[Hs] = Ts[Hs + 2], Ts[Hs + 2] = ss
              }
              for (as = 0; as < Us; as++) Ds[as] = -Ds[as];
              break;
            case ss.DOUBLESIDE: {
              const ss = fs.length,
                Qs = ss / 3;
              for (let Ts = 0; Ts < ss; Ts++) fs[ss + Ts] = fs[Ts];
              for (Hs = 0; Hs < vs; Hs += 3) Ts[Hs + vs] = Ts[Hs + 2] + Qs, Ts[Hs + 1 + vs] = Ts[Hs + 1] + Qs, Ts[Hs + 2 + vs] = Ts[Hs] + Qs;
              for (as = 0; as < Us; as++) Ds[Us + as] = -Ds[as];
              const Bs = Ks.length;
              let Os;
              for (Os = 0; Os < Bs; Os++) Ks[Os + Bs] = Ks[Os];
              for (ls = ls || new ws.n(0, 0, 1, 1), Fs = Fs || new ws.n(0, 0, 1, 1), Os = 0, Hs = 0; Hs < Bs / 2; Hs++) Ks[Os] = ls.x + (ls.z - ls.x) * Ks[Os], Ks[Os + 1] = ls.y + (ls.w - ls.y) * Ks[Os + 1], Ks[Os + Bs] = Fs.x + (Fs.z - Fs.x) * Ks[Os + Bs], Ks[Os + Bs + 1] = Fs.y + (Fs.w - Fs.y) * Ks[Os + Bs + 1], Os += 2;
              break
            }
          }
        }
        static Parse(Qs) {
          const fs = new ss,
            Ts = Qs.positions;
          Ts && fs.set(Ts, Ds.n.PositionKind);
          const ws = Qs.normals;
          ws && fs.set(ws, Ds.n.NormalKind);
          const Ks = Qs.tangents;
          Ks && fs.set(Ks, Ds.n.TangentKind);
          const Fs = Qs.uvs;
          Fs && fs.set(Fs, Ds.n.UVKind);
          const vs = Qs.uvs2;
          vs && fs.set(vs, Ds.n.UV2Kind);
          const Us = Qs.uvs3;
          Us && fs.set(Us, Ds.n.UV3Kind);
          const Hs = Qs.uvs4;
          Hs && fs.set(Hs, Ds.n.UV4Kind);
          const as = Qs.uvs5;
          as && fs.set(as, Ds.n.UV5Kind);
          const Os = Qs.uvs6;
          Os && fs.set(Os, Ds.n.UV6Kind);
          const As = Qs.colors;
          As && (fs.set(ls.e.CheckColors4(As, Ts.length / 3), Ds.n.ColorKind), void 0 !== Qs.hasVertexAlpha && (fs.hasVertexAlpha = Qs.hasVertexAlpha));
          const Ms = Qs.matricesIndices;
          Ms && fs.set(Ms, Ds.n.MatricesIndicesKind);
          const ys = Qs.matricesWeights;
          ys && fs.set(ys, Ds.n.MatricesWeightsKind);
          const es = Qs.indices;
          es && (fs.indices = es);
          const ns = Qs.materialInfos;
          if (ns) {
            fs.materialInfos = [];
            for (const ss of ns) {
              const Qs = new Bs;
              Qs.indexCount = ss.indexCount, Qs.indexStart = ss.indexStart, Qs.verticesCount = ss.verticesCount, Qs.verticesStart = ss.verticesStart, Qs.materialIndex = ss.materialIndex, fs.materialInfos.push(Qs)
            }
          }
          return fs
        }
        static ImportVertexData(Qs, fs) {
          const Ts = ss.Parse(Qs);
          fs.setAllVerticesData(Ts, Qs.updatable)
        }
      }, (() => {
        const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qs = [vs.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], fs = [vs.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Os = [vs.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], As = [vs.i.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Ts.i)(ss, null, Qs, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector3Coordinates" in ss,
            get: ss => ss._TransformVector3Coordinates
          },
          metadata: ws
        }, null, Ms), (0, Ts.i)(ss, null, fs, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector3Normals" in ss,
            get: ss => ss._TransformVector3Normals
          },
          metadata: ws
        }, null, Ms), (0, Ts.i)(ss, null, Os, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: ss => "_TransformVector4Normals" in ss,
            get: ss => ss._TransformVector4Normals
          },
          metadata: ws
        }, null, Ms), (0, Ts.i)(ss, null, As, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: ss => "_FlipFaces" in ss,
            get: ss => ss._FlipFaces
          },
          metadata: ws
        }, null, Ms), ws && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ws
        })
      })(), ss.FRONTSIDE = ((0, Ts.l)(ss, Ms), 0), ss.BACKSIDE = 1, ss.DOUBLESIDE = 2, ss.DEFAULTSIDE = 0, ss._UniqueIdGenerator = 0, ss
    })()
  },
  42871: (ss, Qs, fs) => {
    var Ts = fs(39049),
      ws = fs(40759),
      Ds = fs(42691),
      Ks = fs(42789),
      ls = fs(42534);
    const Fs = "bakedVertexAnimationSettingsInstanced";

    function vs(ss) {
      const Qs = ss.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return Qs instanceof Float32Array || Qs instanceof Uint16Array
    }

    function Us(ss, Qs, fs, Ts) {
      fs.yQs(Number.POSITIVE_INFINITY), Ts.yQs(Number.NEGATIVE_INFINITY);
      for (let ws = 0; ws < 3 * Qs; ws += 3) {
        const Qs = ss[ws],
          Ds = ss[ws + 1],
          Ks = ss[ws + 2];
        Qs < fs.x && (fs.x = Qs), Ds < fs.y && (fs.y = Ds), Ks < fs.z && (fs.z = Ks), Qs > Ts.x && (Ts.x = Qs), Ds > Ts.y && (Ts.y = Ds), Ks > Ts.z && (Ts.z = Ks)
      }
    }

    function Hs(ss, Qs, fs) {
      fs && (ss.x -= ss.x * fs.x + fs.y, ss.y -= ss.y * fs.x + fs.y, ss.z -= ss.z * fs.x + fs.y, Qs.x += Qs.x * fs.x + fs.y, Qs.y += Qs.y * fs.x + fs.y, Qs.z += Qs.z * fs.x + fs.y)
    }

    function as(ss, Qs, fs, ws, Ds) {
      const Ks = Ts.i.rO[7],
        ls = Ts.i.rO[8];
      for (let Fs = 0; Fs < 2; ++Fs)
        for (let vs = 0; vs < 2; ++vs)
          for (let Us = 0; Us < 2; ++Us) Ks.set(Fs ? Qs.x : ss.x, vs ? Qs.y : ss.y, Us ? Qs.z : ss.z), Ts.m.TransformCoordinatesToRef(Ks, fs, ls), ws.minimizeInPlace(ls), Ds.maximizeInPlace(ls)
    }

    function Bs(ss, Qs, fs, ws, Ds) {
      const Ks = Ts.i.rO[7];
      for (let ls = 0; ls < 3 * Qs; ls += 3) Ts.m.TransformCoordinatesFromFloatsToRef(ss[ls], ss[ls + 1], ss[ls + 2], fs, Ks), ws.minimizeInPlace(Ks), Ds.maximizeInPlace(Ks)
    }
    let Os = !1;
    Os || (Os = !0, Ks.d.prototype.thinInstanceAdd = function(ss) {
      let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.Rm().tO().getCaps().instancedArrays) return ws.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(ss) ? ss.length : 1);
      const fs = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(ss))
        for (let Ts = 0; Ts < ss.length; ++Ts) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss[Ts], Ts === ss.length - 1 && Qs);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss, Qs);
      return fs
    }, Ks.d.prototype.thinInstanceAddSelf = function() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(Ts.c.IdentityReadOnly, ss)
    }, Ks.d.prototype.thinInstanceRegisterAttribute = function(ss, Qs) {
      ss === ls.n.ColorKind && (ss = ls.n.ColorInstanceKind), this.removeVerticesData(ss), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ss] = Qs, this._userThinInstanceBuffersStorage.sizes[ss] = Qs * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[ss] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[ss]), this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new ls.n(this.tO(), this._userThinInstanceBuffersStorage.data[ss], ss, !0, !1, Qs, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss])
    }, Ks.d.prototype.thinInstanceSetMatrixAt = function(ss, Qs) {
      let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || ss >= this._thinInstanceDataStorage.instancesCount) return !1;
      const Ts = this._thinInstanceDataStorage.matrixData;
      return Qs.copyToArray(Ts, 16 * ss), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[ss] = Qs), fs && (this.IQs("matrix"), this.IO || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, Ks.d.prototype.thinInstanceSetAttributeAt = function(ss, Qs, fs) {
      let Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return ss === ls.n.ColorKind && (ss = ls.n.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[ss] || Qs >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(ss, 0), this._userThinInstanceBuffersStorage.data[ss].set(fs, Qs * this._userThinInstanceBuffersStorage.strides[ss]), Ts && this.IQs(ss), !0)
    }, Object.defineProperty(Ks.d.prototype, "CQs", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(ss) {
        const Qs = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        ss <= (Qs ? Qs.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = ss)
      },
      enumerable: !0,
      configurable: !0
    }), Ks.d.prototype._thinInstanceCreateMatrixBuffer = function(ss, Qs) {
      let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Ts = new ls.c(this.tO(), Qs, !fs, 16, !1, !0);
      for (let ws = 0; ws < 4; ws++) this.setVerticesBuffer(Ts.createVertexBuffer(ss + ws, 4 * ws, 4));
      return Ts
    }, Ks.d.prototype.VQs = function(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (fs = fs || 16, "matrix" === ss) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Qs ? Qs.length : 32 * fs, this._thinInstanceDataStorage.matrixData = Qs, this._thinInstanceDataStorage.worldMatrices = null, null !== Qs ? (this._thinInstanceDataStorage.instancesCount = Qs.length / fs, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Qs, Ts), this.IO || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.IO || this.refreshBoundingInfo());
      else if ("previousMatrix" === ss) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = Qs, null !== Qs && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Qs, Ts));
      else if ("splatIndex" === ss && Qs) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = Qs.length / fs, this._userThinInstanceBuffersStorage.data[ss] = Qs, this._userThinInstanceBuffersStorage.strides[ss] = fs, this._userThinInstanceBuffersStorage.sizes[ss] = Qs.length;
        const Ts = new ls.c(this.tO(), Qs, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = Ts;
        for (let Qs = 0; Qs < 4; Qs++) this.setVerticesBuffer(Ts.createVertexBuffer(ss + Qs, 4 * Qs, 4))
      } else ss === ls.n.ColorKind && (ss = ls.n.ColorInstanceKind), null === Qs ? this._userThinInstanceBuffersStorage?.data[ss] && (this.removeVerticesData(ss), delete this._userThinInstanceBuffersStorage.data[ss], delete this._userThinInstanceBuffersStorage.strides[ss], delete this._userThinInstanceBuffersStorage.sizes[ss], delete this._userThinInstanceBuffersStorage.vertexBuffers[ss]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[ss] = Qs, this._userThinInstanceBuffersStorage.strides[ss] = fs, this._userThinInstanceBuffersStorage.sizes[ss] = Qs.length, this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new ls.n(this.tO(), Qs, ss, !Ts, !1, fs, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
    }, Ks.d.prototype.IQs = function(ss) {
      "matrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === ss ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[ss], 0, this._thinInstanceDataStorage.instancesCount) : (ss === ls.n.ColorKind && (ss = ls.n.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[ss].isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._userThinInstanceBuffersStorage.vertexBuffers[ss].updateDirectly(this._userThinInstanceBuffersStorage.data[ss], 0)))
    }, Ks.d.prototype.thinInstancePartialBufferUpdate = function(ss, Qs, fs) {
      if ("matrix" === ss) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof Qs ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * fs * Float32Array.BYTES_PER_ELEMENT, 16 * Qs), 16 * fs) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(Qs, fs));
      else if (ss === ls.n.ColorKind && (ss = ls.n.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss]) {
        const Ts = this._userThinInstanceBuffersStorage.vertexBuffers[ss];
        if ("number" === typeof Qs) {
          const Ts = new Float32Array(this._userThinInstanceBuffersStorage.data[ss].buffer, this._userThinInstanceBuffersStorage.data[ss].byteOffset + fs * this._userThinInstanceBuffersStorage.strides[ss] * Float32Array.BYTES_PER_ELEMENT, Qs * this._userThinInstanceBuffersStorage.strides[ss]);
          this._userThinInstanceBuffersStorage.vertexBuffers[ss].updateDirectly(Ts, fs * this._userThinInstanceBuffersStorage.strides[ss])
        } else Ts.updateDirectly(Qs, fs)
      }
    }, Ks.d.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const ss = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let Qs = 0; Qs < this._thinInstanceDataStorage.instancesCount; ++Qs) this._thinInstanceDataStorage.worldMatrices[Qs] = Ts.c.FromArray(ss, 16 * Qs)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, Ks.d.prototype.thinInstanceRefreshBoundingInfo = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ws = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const Ks = this._thinInstanceDataStorage.boundingVectors;
      if (ss || !this.rawBoundingInfo) {
        if (Ks.length = 0, ws && function(ss, Qs, fs) {
            const ws = ss._userThinInstanceBuffersStorage,
              Ks = ws?.data[Fs],
              Os = ws?.strides[Fs];
            if (!Ks || !Os || Os < 4 || !vs(ss)) return !1;
            const As = ss._thinInstanceDataStorage.matrixData;
            if (!As) return !1;
            const Ms = {},
              ys = Ts.i.Vector4[0],
              es = Ts.i.rO[1],
              ns = Ts.i.rO[2],
              Ns = Ts.i.rO[3],
              cs = Ts.i.rO[4],
              Gs = Ts.i.rO[5],
              Cs = Ts.i.rO[6],
              ks = Ts.i.Matrix[2],
              hs = ss.geometry ? ss.geometry.boundingBias : null,
              Zs = ss.getTotalVertices();
            es.yQs(Number.POSITIVE_INFINITY), ns.yQs(Number.NEGATIVE_INFINITY), Ns.yQs(Number.POSITIVE_INFINITY), cs.yQs(Number.NEGATIVE_INFINITY);
            for (let Ds = 0; Ds < ss._thinInstanceDataStorage.instancesCount; ++Ds) {
              const Qs = Ds * Os;
              ys.set(Ks[Qs], Ks[Qs + 1], Ks[Qs + 2], Ks[Qs + 3]);
              const ws = ss._getData({
                applyMorph: fs,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: ys,
                updatePositionsArray: !1,
                cache: Ms
              }, null, ls.n.PositionKind);
              if (!ws) return !1;
              Us(ws, Zs, Gs, Cs), Hs(Gs, Cs, hs), es.minimizeInPlace(Gs), ns.maximizeInPlace(Cs), Ts.c.FromArrayToRef(As, 16 * Ds, ks), hs ? as(Gs, Cs, ks, Ns, cs) : Bs(ws, Zs, ks, Ns, cs)
            }
            return !(!isFinite(es.x) || !isFinite(Ns.x)) && (ss.XV().reConstruct(Ns, cs), ss.rawBoundingInfo = new Ds.b(es, ns), function(ss, Qs) {
              ss.length = 0;
              for (let fs = 0; fs < Qs.boundingBox.vectors.length; ++fs) ss.push(Qs.boundingBox.vectors[fs].clone())
            }(Qs, ss.rawBoundingInfo), ss._updateBoundingInfo(), !0)
          }(this, Ks, fs)) return;
        ws && this.bakedVertexAnimationManager?.isEnabled && vs(this) ? this.refreshBoundingInfo({
          applySkeleton: Qs,
          applyMorph: fs,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(Qs, fs);
        const ss = this.XV();
        this.rawBoundingInfo = new Ds.b(ss.minimum, ss.maximum)
      }
      const Os = this.XV(),
        As = this._thinInstanceDataStorage.matrixData;
      if (0 === Ks.length)
        for (let Ts = 0; Ts < Os.boundingBox.vectors.length; ++Ts) Ks.push(Os.boundingBox.vectors[Ts].clone());
      Ts.i.rO[0].yQs(Number.POSITIVE_INFINITY), Ts.i.rO[1].yQs(Number.NEGATIVE_INFINITY);
      for (let Ds = 0; Ds < this._thinInstanceDataStorage.instancesCount; ++Ds) {
        Ts.c.FromArrayToRef(As, 16 * Ds, Ts.i.Matrix[0]);
        for (let ss = 0; ss < Ks.length; ++ss) Ts.m.TransformCoordinatesToRef(Ks[ss], Ts.i.Matrix[0], Ts.i.rO[2]), Ts.i.rO[0].minimizeInPlace(Ts.i.rO[2]), Ts.i.rO[1].maximizeInPlace(Ts.i.rO[2])
      }
      Os.reConstruct(Ts.i.rO[0], Ts.i.rO[1]), this._updateBoundingInfo()
    }, Ks.d.prototype._thinInstanceRecreateBuffer = function(ss) {
      let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === ss ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Qs)) : "previousMatrix" === ss ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, Qs)) : (ss === ls.n.ColorKind && (ss = ls.n.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[ss]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new ls.n(this.tO(), this._userThinInstanceBuffersStorage.data[ss], ss, !Qs, !1, this._userThinInstanceBuffersStorage.strides[ss], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
    }, Ks.d.prototype._thinInstanceUpdateBufferSize = function(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      ss === ls.n.ColorKind && (ss = ls.n.ColorInstanceKind);
      const fs = "matrix" === ss;
      if (!fs && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[ss])) return;
      const Ts = fs ? 16 : this._userThinInstanceBuffersStorage.strides[ss],
        ws = fs ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[ss];
      let Ds = fs ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[ss];
      const Ks = (this._thinInstanceDataStorage.instancesCount + Qs) * Ts;
      let Fs = ws;
      for (; Fs < Ks;) Fs *= 2;
      if (!Ds || ws != Fs) {
        if (Ds) {
          const ss = new Float32Array(Fs);
          ss.set(Ds, 0), Ds = ss
        } else Ds = new Float32Array(Fs);
        fs ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Ds, !1), this._thinInstanceDataStorage.matrixData = Ds, this._thinInstanceDataStorage.matrixBufferSize = Fs, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Ds, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[ss]?.dispose(), this._userThinInstanceBuffersStorage.data[ss] = Ds, this._userThinInstanceBuffersStorage.sizes[ss] = Fs, this._userThinInstanceBuffersStorage.vertexBuffers[ss] = new ls.n(this.tO(), Ds, ss, !0, !1, Ts, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ss]))
      }
    }, Ks.d.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, Ks.d.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  42834: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => es,
      f: () => As
    });
    var Ts, ws, Ds, Ks, ls = fs(42400),
      Fs = fs(42406),
      vs = fs(42422),
      Us = fs(39081),
      Hs = fs(39049),
      as = fs(42601),
      Bs = fs(39095),
      Os = fs(42282);
    let As = (() => {
      var ss;
      let Qs, fs, Ts, ws, Ds, Ks, Bs, Os, As, Ms = as.b,
        ys = [],
        es = [],
        ns = [],
        Ns = [],
        cs = [],
        Gs = [],
        Cs = [],
        ks = [],
        hs = [],
        Zs = [],
        Ls = [],
        ds = [],
        ts = [],
        rs = [],
        us = [],
        Is = [],
        ps = [],
        xs = [];
      return ss = class extends Ms {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(Qs) {
          this._billboardMode !== Qs && (this._billboardMode = Qs, this._cache.useBillboardPosition = 0 !== (this._billboardMode & ss.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(ss) {
          this._infiniteDistance !== ss && (this._infiniteDistance = ss)
        }
        constructor(Qs) {
          let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(Qs, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Hs.m(0, 0, 1), this._up = new Hs.m(0, 1, 0), this._right = new Hs.m(1, 0, 0), this._position = (0, ls.l)(this, ys, Hs.m.Zero()), this._rotation = ((0, ls.l)(this, es), (0, ls.l)(this, ns, Hs.m.Zero())), this._rotationQuaternion = ((0, ls.l)(this, Ns), (0, ls.l)(this, cs, null)), this._scaling = ((0, ls.l)(this, Gs), (0, ls.l)(this, Cs, Hs.m.One())), this._transformToBoneReferal = ((0, ls.l)(this, ks), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, ls.l)(this, hs, ss.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, ls.l)(this, Zs), (0, ls.l)(this, Ls, 1)), this._infiniteDistance = ((0, ls.l)(this, ds), (0, ls.l)(this, ts, !1)), this.ignoreNonUniformScaling = ((0, ls.l)(this, rs), (0, ls.l)(this, us, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, ls.l)(this, Is), (0, ls.l)(this, ps, !1)), this._poseMatrix = ((0, ls.l)(this, xs), null), this._localMatrix = Hs.c.Zero(), this._usePivotMatrix = !1, this._absolutePosition = Hs.m.Zero(), this._absoluteScaling = Hs.m.Zero(), this._absoluteRotationQuaternion = Hs.d.Identity(), this._pivotMatrix = Hs.c.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new Us.e, this._nonUniformScaling = !1, fs && this.Rm().addTransformNode(this)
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
        get cH() {
          return this._scaling
        }
        set cH(ss) {
          this._scaling = ss, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(ss) {
          this._rotationQuaternion = ss, ss && this._rotation.yQs(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return Hs.m.TransformNormalFromFloatsToRef(0, 0, this.Rm().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return Hs.m.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return Hs.m.TransformNormalFromFloatsToRef(this.Rm().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(ss) {
          return this._poseMatrix ? (this._poseMatrix.RJ(ss), this) : (this._poseMatrix = ss.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = Hs.c.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const Qs = this._cache;
          return this._billboardMode === Qs.billboardMode && this._billboardMode === ss.BILLBOARDMODE_NONE && (!Qs.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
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
          let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.RJ(ss), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = Qs, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = Hs.c.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            Qs = arguments.length > 1 ? arguments[1] : void 0,
            fs = arguments.length > 2 ? arguments[2] : void 0;
          const Ts = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0);
          Ts && fs && fs(this, Ts);
          for (const ws of this.getChildTransformNodes(!0)) ws.instantiateHierarchy(Ts, Qs, fs);
          return Ts
        }
        HV() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.yQs(0), this._rotationQuaternion = this._rotationQuaternion || Hs.d.Identity(), ss.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = ss, this._absolutePosition.WQs(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get Fvs() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(ss) {
          if (!ss) return this;
          let Qs, fs, Ts;
          if (void 0 === ss.x) {
            if (arguments.length < 3) return this;
            Qs = arguments[0], fs = arguments[1], Ts = arguments[2]
          } else Qs = ss.x, fs = ss.y, Ts = ss.z;
          if (this.parent) {
            const ss = Hs.i.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(ss), Hs.m.TransformCoordinatesFromFloatsToRef(Qs, fs, Ts, ss, this.position)
          } else this.position.x = Qs, this.position.y = fs, this.position.z = Ts;
          return this._absolutePosition.RJ(ss), this
        }
        setPositionWithLocalVector(ss) {
          return this.computeWorldMatrix(), this.position = Hs.m.TransformNormal(ss, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const ss = Hs.i.Matrix[0];
          return this._localMatrix.invertToRef(ss), Hs.m.TransformNormal(this.position, ss)
        }
        locallyTranslate(ss) {
          return this.computeWorldMatrix(!0), this.position = Hs.m.TransformCoordinates(ss, this._localMatrix), this
        }
        lookAt(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const Ks = ss._LookAtVectorCache,
            ls = 0 === Ds ? this.position : this.getAbsolutePosition();
          if (Qs.subtractToRef(ls, Ks), this.setDirection(Ks, fs, Ts, ws), 1 === Ds && this.parent)
            if (this.rotationQuaternion) {
              const ss = Hs.i.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(ss);
              const Qs = Hs.i.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Qs), Qs.invert(), ss.multiplyToRef(Qs, ss), this.rotationQuaternion.fromRotationMatrix(ss)
            } else {
              const ss = Hs.i.Quaternion[0];
              Hs.d.FromEulerVectorToRef(this.rotation, ss);
              const Qs = Hs.i.Matrix[0];
              ss.toRotationMatrix(Qs);
              const fs = Hs.i.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(fs), fs.invert(), Qs.multiplyToRef(fs, Qs), ss.fromRotationMatrix(Qs), ss.toEulerAnglesToRef(this.rotation)
            } return this
        }
        W8(ss) {
          const Qs = Hs.m.Zero();
          return this.getDirectionToRef(ss, Qs), Qs
        }
        getDirectionToRef(ss, Qs) {
          return Hs.m.TransformNormalToRef(ss, this.getWorldMatrix(), Qs), this
        }
        setDirection(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const ws = -Math.atan2(ss.z, ss.x) + Math.PI / 2,
            Ds = Math.sqrt(ss.x * ss.x + ss.z * ss.z),
            Ks = -Math.atan2(ss.y, Ds);
          return this.rotationQuaternion ? Hs.d.RotationYawPitchRollToRef(ws + Qs, Ks + fs, Ts, this.rotationQuaternion) : (this.rotation.x = Ks + fs, this.rotation.y = ws + Qs, this.rotation.z = Ts), this
        }
        setPivotPoint(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.Rm().getRenderId() && this.computeWorldMatrix(!0);
          const fs = this.getWorldMatrix();
          if (1 == Qs) {
            const Qs = Hs.i.Matrix[0];
            fs.invertToRef(Qs), ss = Hs.m.TransformCoordinates(ss, Qs)
          }
          return this.setPivotMatrix(Hs.c.Translation(-ss.x, -ss.y, -ss.z), !0)
        }
        getPivotPoint() {
          const ss = Hs.m.Zero();
          return this.getPivotPointToRef(ss), ss
        }
        getPivotPointToRef(ss) {
          return ss.x = -this._pivotMatrix.m[12], ss.y = -this._pivotMatrix.m[13], ss.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const ss = Hs.m.Zero();
          return this.getAbsolutePivotPointToRef(ss), ss
        }
        getAbsolutePivotPointToRef(ss) {
          return this.getPivotPointToRef(ss), Hs.m.TransformCoordinatesToRef(ss, this.getWorldMatrix(), ss), this
        }
        VTs(ss) {
          if (this._isDirty) return this;
          if (this._children)
            for (const Qs of this._children) Qs.VTs(ss);
          return super.VTs(ss)
        }
        setParent(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!Qs && !this.parent) return this;
          const ws = Hs.i.Quaternion[0],
            Ds = Hs.i.rO[0],
            Ks = Hs.i.rO[1],
            ls = Hs.i.Matrix[1];
          Hs.c.IdentityToRef(ls);
          const Fs = Hs.i.Matrix[0];
          this.computeWorldMatrix(!0);
          let vs = this.rotationQuaternion;
          return vs || (vs = ss._TmpRotation, Hs.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, vs)), Hs.c.ComposeToRef(this.cH, vs, this.position, Fs), this.parent && Fs.multiplyToRef(this.parent.computeWorldMatrix(!0), Fs), Qs && (Qs.computeWorldMatrix(!0).invertToRef(ls), Fs.multiplyToRef(ls, Fs)), Fs.decompose(Ks, ws, Ds, fs ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.RJ(ws) : ws.toEulerAnglesToRef(this.rotation), this.cH.RJ(Ks), this.position.RJ(Ds), this.parent = Qs, Ts && this.setPivotMatrix(Hs.c.Identity()), this
        }
        addChild(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ss.setParent(this, Qs), this
        }
        removeChild(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ss.parent !== this || ss.setParent(null, Qs), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(ss) {
          return this._nonUniformScaling !== ss && (this._nonUniformScaling = ss, !0)
        }
        attachToBone(ss, Qs) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = Qs, this.parent = ss, ss.getSkeleton().prepare(!0), ss.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = ss ? this._currentParentWhenAttachingToBone : null, this) : (ss && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(Qs, fs, Ts) {
          let ws;
          if (Qs.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.yQs(0)), Ts && 0 !== Ts) {
            if (this.parent) {
              const ss = this.parent.getWorldMatrix(),
                Ts = Hs.i.Matrix[0];
              ss.invertToRef(Ts), Qs = Hs.m.TransformNormal(Qs, Ts), ss.determinant() < 0 && (fs *= -1)
            }
            ws = Hs.d.RotationAxisToRef(Qs, fs, ss._RotationAxisCache), ws.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else ws = Hs.d.RotationAxisToRef(Qs, fs, ss._RotationAxisCache), this.rotationQuaternion.multiplyToRef(ws, this.rotationQuaternion);
          return this
        }
        rotateAround(ss, Qs, fs) {
          Qs.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Hs.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.yQs(0));
          const Ts = Hs.i.rO[0],
            ws = Hs.i.rO[1],
            Ds = Hs.i.rO[2],
            Ks = Hs.i.Quaternion[0],
            ls = Hs.i.Matrix[0],
            Fs = Hs.i.Matrix[1],
            vs = Hs.i.Matrix[2],
            Us = Hs.i.Matrix[3];
          return ss.subtractToRef(this.position, Ts), Hs.c.TranslationToRef(Ts.x, Ts.y, Ts.z, ls), Hs.c.TranslationToRef(-Ts.x, -Ts.y, -Ts.z, Fs), Hs.c.RotationAxisToRef(Qs, fs, vs), Fs.multiplyToRef(vs, Us), Us.multiplyToRef(ls, Us), Us.decompose(ws, Ks, Ds), this.position.addInPlace(Ds), Ks.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(ss, Qs, fs) {
          const Ts = ss.scale(Qs);
          if (fs && 0 !== fs) this.setAbsolutePosition(this.getAbsolutePosition().add(Ts));
          else {
            const ss = this.getPositionExpressedInLocalSpace().add(Ts);
            this.setPositionWithLocalVector(ss)
          }
          return this
        }
        addRotation(ss, Qs, fs) {
          let Ts;
          this.rotationQuaternion ? Ts = this.rotationQuaternion : (Ts = Hs.i.Quaternion[1], Hs.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Ts));
          const ws = Hs.i.Quaternion[0];
          return Hs.d.RotationYawPitchRollToRef(Qs, ss, fs, ws), Ts.multiplyInPlace(ws), this.rotationQuaternion || Ts.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== ss.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const Ts = this.Rm().getRenderId();
          if (!this._isDirty && !Qs && (this._currentRenderId === Ts || this.isSynchronized())) return this._currentRenderId = Ts, this._worldMatrix;
          fs = fs || this.Rm().activeCamera, this._updateCache();
          const ws = this._cache;
          ws.pivotMatrixUpdated = !1, ws.billboardMode = this.billboardMode, ws.infiniteDistance = this.infiniteDistance, ws.parent = this._parentNode, this._currentRenderId = Ts, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const Ds = this._getEffectiveParent(),
            Ks = ss._TmpScaling;
          let ls, Fs = this._position;
          if (this._infiniteDistance && !this.parent && fs) {
            const Qs = fs.getWorldMatrix().m;
            Fs = ss._TmpTranslation, Fs.WQs(this._position.x + Qs[12], this._position.y + Qs[13], this._position.z + Qs[14])
          }
          if (Ks.WQs(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, ls = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Hs.d.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.WQs(0, 0, 0))
            }
          } else ls = ss._TmpRotation, Hs.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, ls);
          if (this._usePivotMatrix) {
            const ss = Hs.i.Matrix[1];
            Hs.c.ScalingToRef(Ks.x, Ks.y, Ks.z, ss);
            const Qs = Hs.i.Matrix[0];
            ls.toRotationMatrix(Qs), this._pivotMatrix.multiplyToRef(ss, Hs.i.Matrix[4]), Hs.i.Matrix[4].multiplyToRef(Qs, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(Fs.x, Fs.y, Fs.z)
          } else Hs.c.ComposeToRef(Ks, ls, Fs, this._localMatrix);
          if (Ds && Ds.getWorldMatrix) {
            if (Qs && Ds.computeWorldMatrix(Qs), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const ss = this.parent;
                ss.getSkeleton().prepare(), ss.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Hs.i.Matrix[7])
              } else Hs.i.Matrix[7].RJ(Ds.getWorldMatrix());
              const Qs = Hs.i.rO[5],
                fs = Hs.i.rO[6],
                Ts = Hs.i.Quaternion[0];
              Hs.i.Matrix[7].decompose(fs, Ts, Qs), Hs.c.ScalingToRef(fs.x, fs.y, fs.z, Hs.i.Matrix[7]), Hs.i.Matrix[7].setTranslation(Qs), ss.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(Ts, Qs), this._localMatrix.setTranslation(Qs)), this._localMatrix.multiplyToRef(Hs.i.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const ss = this.parent;
              ss.getSkeleton().prepare(), this._localMatrix.multiplyToRef(ss.getFinalMatrix(), Hs.i.Matrix[6]), Hs.i.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(Ds.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.RJ(this._localMatrix);
          if (fs && this.billboardMode)
            if (ws.useBillboardPosition) {
              const Qs = Hs.i.rO[0];
              this._worldMatrix.getTranslationToRef(Qs);
              const Ts = fs.globalPosition;
              this._worldMatrix.invertToRef(Hs.i.Matrix[1]);
              const ws = Hs.i.rO[1];
              Hs.m.TransformCoordinatesToRef(Ts, Hs.i.Matrix[1], ws), ws.normalize();
              const Ds = -Math.atan2(ws.z, ws.x) + Math.PI / 2,
                Ks = Math.sqrt(ws.x * ws.x + ws.z * ws.z),
                ls = -Math.atan2(ws.y, Ks);
              if (Hs.d.RotationYawPitchRollToRef(Ds, ls, 0, Hs.i.Quaternion[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
                const Qs = Hs.i.rO[1];
                Hs.i.Quaternion[0].toEulerAnglesToRef(Qs), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (Qs.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (Qs.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMODE_Z && (Qs.z = 0), Hs.c.RotationYawPitchRollToRef(Qs.y, Qs.x, Qs.z, Hs.i.Matrix[0])
              } else Hs.c.FromQuaternionToRef(Hs.i.Quaternion[0], Hs.i.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Hs.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Hs.i.rO[0])
            } else {
              const Qs = Hs.i.rO[0];
              this._worldMatrix.getTranslationToRef(Qs), Hs.i.Matrix[1].RJ(fs.getViewMatrix());
              const Ts = this.Rm().useRightHandedSystem;
              if (Ts && Hs.i.Matrix[1].multiplyToRef(ss._TmpRHRestore, Hs.i.Matrix[1]), Hs.i.Matrix[1].setTranslationFromFloats(0, 0, 0), Hs.i.Matrix[1].invertToRef(Hs.i.Matrix[0]), (this.billboardMode & ss.BILLBOARDMODE_ALL) !== ss.BILLBOARDMODE_ALL) {
                Hs.i.Matrix[0].decompose(void 0, Hs.i.Quaternion[0], void 0);
                const Qs = Hs.i.rO[1];
                Hs.i.Quaternion[0].toEulerAnglesToRef(Qs), (this.billboardMode & ss.BILLBOARDMODE_X) !== ss.BILLBOARDMODE_X && (Qs.x = 0), (this.billboardMode & ss.BILLBOARDMODE_Y) !== ss.BILLBOARDMODE_Y && (Qs.y = 0), (this.billboardMode & ss.BILLBOARDMODE_Z) !== ss.BILLBOARDMODE_Z && (Qs.z = 0), Ts && (Qs.y += Math.PI), Hs.c.RotationYawPitchRollToRef(Qs.y, Qs.x, Qs.z, Hs.i.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Hs.i.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Hs.i.rO[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Ds && Ds._nonUniformScaling ? this._updateNonUniformScalingState(Ds._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.WQs(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = Hs.c.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), ss) {
            const ss = this.getChildren();
            for (let Qs = 0; Qs < ss.length; ++Qs) {
              const fs = ss[Qs];
              if (fs) {
                fs.computeWorldMatrix();
                const ss = Hs.i.Matrix[0];
                fs._localMatrix.multiplyToRef(this._localMatrix, ss);
                const Qs = Hs.i.Quaternion[0];
                ss.decompose(fs.cH, Qs, fs.position), fs.rotationQuaternion ? fs.rotationQuaternion.RJ(Qs) : Qs.toEulerAnglesToRef(fs.rotation)
              }
            }
          }
          this.cH.WQs(1, 1, 1), this.position.WQs(0, 0, 0), this.rotation.WQs(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Hs.d.Identity()), this._worldMatrix = Hs.c.Identity()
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
          return ss || (ss = this.Rm().activeCamera), Hs.m.TransformCoordinates(this.getAbsolutePosition(), ss.getViewMatrix())
        }
        getDistanceToCamera() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ss || (ss = this.Rm().activeCamera), this.getAbsolutePosition().subtract(ss.globalPosition).length()
        }
        clone(Qs, fs, Ts) {
          const ws = vs.e.Clone((() => new ss(Qs, this.Rm())), this);
          if (ws.name = Qs, ws.id = Qs, fs && (ws.parent = fs), !Ts) {
            const ss = this.getDescendants(!0);
            for (let fs = 0; fs < ss.length; fs++) {
              const Ts = ss[fs];
              Ts.clone && Ts.clone(Qs + "." + Ts.name, ws)
            }
          }
          return ws
        }
        serialize(ss) {
          const Qs = vs.e.Serialize(this, ss);
          return Qs.type = this.getClassName(), Qs.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Qs), Qs.localMatrix = this.getPivotMatrix().aDs(), Qs.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Qs.HV = !0), vs.e.AppendSerializedAnimations(this, Qs), Qs.DM = this.serializeAnimationRanges(), Qs
        }
        getChildTransformNodes(Qs, fs) {
          const Ts = [];
          return this._getDescendants(Ts, Qs, (Qs => (!fs || fs(Qs)) && Qs instanceof ss)), Ts
        }
        dispose(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.Rm().stopAnimation(this), this.Rm().removeTransformNode(this), this._parentContainer) {
            const ss = this._parentContainer.transformNodes.indexOf(this);
            ss > -1 && this._parentContainer.transformNodes.splice(ss, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), ss) {
            const ss = this.getChildTransformNodes(!0);
            for (const Qs of ss) Qs.parent = null, Qs.computeWorldMatrix(!0)
          }
          super.dispose(ss, Qs)
        }
        normalizeToUnitCube() {
          let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            fs = arguments.length > 2 ? arguments[2] : void 0,
            Ts = null,
            ws = null;
          Qs && (this.rotationQuaternion ? (ws = this.rotationQuaternion.clone(), this.rotationQuaternion.WQs(0, 0, 0, 1)) : this.rotation && (Ts = this.rotation.clone(), this.rotation.WQs(0, 0, 0)));
          const Ds = this.getHierarchyBoundingVectors(ss, fs),
            Ks = Ds.max.subtract(Ds.min),
            ls = Math.max(Ks.x, Ks.y, Ks.z);
          if (0 === ls) return this;
          const Fs = 1 / ls;
          return this.cH.scaleInPlace(Fs), Qs && (this.rotationQuaternion && ws ? this.rotationQuaternion.RJ(ws) : this.rotation && Ts && this.rotation.RJ(Ts)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const vs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ms[Symbol.metadata] ?? null) : void 0;
        Qs = [(0, Fs.F)("position")], fs = [(0, Fs.F)("rotation")], Ts = [(0, Fs.z)("rotationQuaternion")], ws = [(0, Fs.F)("cH")], Ds = [(0, Fs.J)("billboardMode")], Ks = [(0, Fs.J)()], Bs = [(0, Fs.J)("infiniteDistance")], Os = [(0, Fs.J)()], As = [(0, Fs.J)()], (0, ls.i)(null, null, Qs, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ss => "_position" in ss,
            get: ss => ss._position,
            set: (ss, Qs) => {
              ss._position = Qs
            }
          },
          metadata: vs
        }, ys, es), (0, ls.i)(null, null, fs, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: ss => "_rotation" in ss,
            get: ss => ss._rotation,
            set: (ss, Qs) => {
              ss._rotation = Qs
            }
          },
          metadata: vs
        }, ns, Ns), (0, ls.i)(null, null, Ts, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ss => "_rotationQuaternion" in ss,
            get: ss => ss._rotationQuaternion,
            set: (ss, Qs) => {
              ss._rotationQuaternion = Qs
            }
          },
          metadata: vs
        }, cs, Gs), (0, ls.i)(null, null, ws, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "_scaling" in ss,
            get: ss => ss._scaling,
            set: (ss, Qs) => {
              ss._scaling = Qs
            }
          },
          metadata: vs
        }, Cs, ks), (0, ls.i)(null, null, Ds, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: ss => "_billboardMode" in ss,
            get: ss => ss._billboardMode,
            set: (ss, Qs) => {
              ss._billboardMode = Qs
            }
          },
          metadata: vs
        }, hs, Zs), (0, ls.i)(null, null, Ks, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: ss => "scalingDeterminant" in ss,
            get: ss => ss.scalingDeterminant,
            set: (ss, Qs) => {
              ss.scalingDeterminant = Qs
            }
          },
          metadata: vs
        }, Ls, ds), (0, ls.i)(null, null, Bs, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: ss => "_infiniteDistance" in ss,
            get: ss => ss._infiniteDistance,
            set: (ss, Qs) => {
              ss._infiniteDistance = Qs
            }
          },
          metadata: vs
        }, ts, rs), (0, ls.i)(null, null, Os, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: ss => "ignoreNonUniformScaling" in ss,
            get: ss => ss.ignoreNonUniformScaling,
            set: (ss, Qs) => {
              ss.ignoreNonUniformScaling = Qs
            }
          },
          metadata: vs
        }, us, Is), (0, ls.i)(null, null, As, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ss => "reIntegrateRotationIntoRotationQuaternion" in ss,
            get: ss => ss.reIntegrateRotationIntoRotationQuaternion,
            set: (ss, Qs) => {
              ss.reIntegrateRotationIntoRotationQuaternion = Qs
            }
          },
          metadata: vs
        }, ps, xs), vs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: vs
        })
      })(), ss.BILLBOARDMODE_NONE = 0, ss.BILLBOARDMODE_X = 1, ss.BILLBOARDMODE_Y = 2, ss.BILLBOARDMODE_Z = 4, ss.BILLBOARDMODE_ALL = 7, ss.BILLBOARDMODE_USE_POSITION = 128, ss.BillboardUseParentOrientation = !1, ss._TmpRotation = Hs.d.Zero(), ss._TmpScaling = Hs.m.Zero(), ss._TmpTranslation = Hs.m.Zero(), ss._TmpRHRestore = Hs.c.Scaling(1, 1, -1), ss._LookAtVectorCache = new Hs.m(0, 0, 0), ss._RotationAxisCache = new Hs.d, ss
    })();

    function Ms(ss, Qs, fs) {
      const Ts = vs.e.Parse((() => new As(ss.name, Qs)), ss, Qs, fs);
      if (ss.localMatrix ? Ts.setPreTransformMatrix(Hs.c.FromArray(ss.localMatrix)) : ss.pivotMatrix && Ts.setPivotMatrix(Hs.c.FromArray(ss.pivotMatrix)), Ts.JG(ss.isEnabled), Ts._waitingParsedUniqueId = ss.uniqueId, void 0 !== ss.parentId && (Ts._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (Ts._waitingParentInstanceIndex = ss.parentInstanceIndex), ss.HV && (Ts._waitingFreezeWorldMatrix = ss.HV), ss.animations) {
        for (let Qs = 0; Qs < ss.animations.length; Qs++) {
          const fs = ss.animations[Qs],
            ws = (0, Bs.d)("BABYLON.Animation");
          ws && Ts.animations.push(ws.Parse(fs))
        }
        as.b.ParseAnimationRanges(Ts, ss, Qs)
      }
      return ss.autoAnimate && Qs.beginAnimation(Ts, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), Ts
    }
    let ys = !1;

    function es() {
      ys || (ys = !0, As.Parse = Ms)
    }(Ts = As.prototype).yX ?? (Ts.yX = (0, Os.h)("TransformNode", "yX")), (ws = As.prototype).applyImpulse ?? (ws.applyImpulse = (0, Os.h)("TransformNode", "applyImpulse")), (Ds = As.prototype).applyAngularImpulse ?? (Ds.applyAngularImpulse = (0, Os.h)("TransformNode", "applyAngularImpulse")), (Ks = As.prototype).applyTorque ?? (Ks.applyTorque = (0, Os.h)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(As.prototype, "physicsBody") || Object.defineProperty(As.prototype, "physicsBody", (0, Os.f)("TransformNode", "physicsBody"))
  },
  42794: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      try {
        const Ts = ss.next();
        Ts.done ? Qs(Ts) : Ts.value ? Ts.value.then((() => {
          Ts.value = void 0, Qs(Ts)
        }), fs) : Qs(Ts)
      } catch (Ts) {
        fs(Ts)
      }
    }

    function ws() {
      let ss, Qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (fs, ws, Ds) => {
        const Ks = performance.now();
        void 0 === ss || Ks - ss > Qs ? (ss = Ks, setTimeout((() => {
          Ts(fs, ws, Ds)
        }), 0)) : Ts(fs, ws, Ds)
      }
    }

    function Ds(ss, Qs, fs, Ts, ws) {
      const Ds = () => {
        let Ks;
        const ls = ss => {
          ss.done ? fs(ss.value) : void 0 === Ks ? Ks = !0 : Ds()
        };
        do {
          Ks = void 0, ws && ws.aborted ? Ts(new Error("Aborted")) : Qs(ss, ls, Ts), void 0 === Ks && (Ks = !1)
        } while (Ks)
      };
      Ds()
    }

    function Ks(ss, Qs) {
      let fs;
      return Ds(ss, Ts, (ss => fs = ss), (ss => {
        throw ss
      }), Qs), fs
    }
    async function ls(ss, Qs, fs) {
      return await new Promise(((Ts, ws) => {
        Ds(ss, Qs, Ts, ws, fs)
      }))
    }

    function Fs(ss, Qs) {
      return function() {
        return Ks(ss(...arguments), Qs)
      }
    }
    fs.d(Qs, {
      c: () => ws,
      e: () => Fs,
      i: () => ls,
      m: () => Ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);