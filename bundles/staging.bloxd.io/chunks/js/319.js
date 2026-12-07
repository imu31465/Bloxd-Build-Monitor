export const id = 319;
export const ids = [319];
export const modules = {
  44413: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => kb,
      f: () => lb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(44306),
      Sb = Qb(40655),
      rb = Qb(40628),
      fb = Qb(44415),
      mb = Qb(42366),
      Ab = Qb(40674),
      Fb = Qb(44066),
      wb = Qb(41678),
      Xb = Qb(41345),
      Gb = Qb(44147),
      Tb = Qb(44202);
    let kb = (() => {
      var bb;
      let Lb, Qb, Ab, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob = fb.d,
        jb = [],
        Ib = [],
        Eb = [],
        Ob = [],
        Bb = [],
        hb = [],
        tb = [],
        Cb = [],
        qb = [],
        ub = [],
        cb = [],
        yb = [],
        Wb = [],
        Db = [],
        Ub = [],
        Zb = [],
        nb = [],
        vb = [],
        Rb = [],
        db = [],
        bL = [],
        LL = [],
        QL = [],
        YL = [],
        VL = [];
      return bb = class extends ob {
        get position() {
          return this._position
        }
        set position(bb) {
          this._position = bb
        }
        set upVector(bb) {
          this._upVector = bb
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let Lb, Qb;
          if (this.mode === bb.PERSPECTIVE_CAMERA) this.fovMode === bb.FOVMODE_VERTICAL_FIXED ? (Qb = 2 * this.minZ * Math.tan(this.fov / 2), Lb = this.MG().getAspectRatio(this) * Qb) : (Lb = 2 * this.minZ * Math.tan(this.fov / 2), Qb = Lb / this.MG().getAspectRatio(this));
          else {
            const bb = this.MG().getRenderWidth() / 2,
              Yb = this.MG().getRenderHeight() / 2;
            Lb = (this.orthoRight ?? bb) - (this.orthoLeft ?? -bb), Qb = (this.orthoTop ?? Yb) - (this.orthoBottom ?? -Yb)
          }
          return Lb * Qb
        }
        set orthoLeft(bb) {
          this._orthoLeft = bb;
          for (const Lb of this._rigCameras) Lb.orthoLeft = bb
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(bb) {
          this._orthoRight = bb;
          for (const Lb of this._rigCameras) Lb.orthoRight = bb
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(bb) {
          this._orthoBottom = bb;
          for (const Lb of this._rigCameras) Lb.orthoBottom = bb
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(bb) {
          this._orthoTop = bb;
          for (const Lb of this._rigCameras) Lb.orthoTop = bb
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(Lb / (2 * bb))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(bb) {
          this._baseInertia = bb
        }
        set mode(bb) {
          this._mode = bb;
          for (const Lb of this._rigCameras) Lb.mode = bb
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(Lb, Qb, Vb) {
          let fb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, Gb.b)(), super(Lb, Vb, !1), this.inputs = (0, Yb.l)(this, jb), this._position = (0, Yb.l)(this, Ib, rb.l.Zero()), this._upVector = ((0, Yb.l)(this, Eb), (0, Yb.l)(this, Ob, rb.l.Up())), this.oblique = ((0, Yb.l)(this, Bb), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, Yb.l)(this, hb, .8), this.projectionPlaneTilt = ((0, Yb.l)(this, tb), (0, Yb.l)(this, Cb, 0)), this.minZ = ((0, Yb.l)(this, qb), (0, Yb.l)(this, ub, 1)), this.maxZ = ((0, Yb.l)(this, cb), (0, Yb.l)(this, yb, 1e4)), this._baseInertia = ((0, Yb.l)(this, Wb), .9), this._mode = bb.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new wb.e(0, 0, 1, 1), this.layerMask = (0, Yb.l)(this, Db, 268435455), this.fovMode = ((0, Yb.l)(this, Ub), (0, Yb.l)(this, Zb, bb.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, Yb.l)(this, nb), (0, Yb.l)(this, vb, bb.RIG_MODE_NONE)), this.interaxialDistance = ((0, Yb.l)(this, Rb), (0, Yb.l)(this, db, void 0)), this.isStereoscopicSideBySide = ((0, Yb.l)(this, bL), (0, Yb.l)(this, LL, void 0)), this.ignoreCameraMaxZ = ((0, Yb.l)(this, QL), (0, Yb.l)(this, YL, !1)), this.customRenderTargets = ((0, Yb.l)(this, VL), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new Sb.c, this.onProjectionMatrixChangedObservable = new Sb.c, this.onAfterCheckInputsObservable = new Sb.c, this.onRestoreStateObservable = new Sb.c, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new rb.c, this._postProcesses = new Array, this._activeMeshes = new Hb.f(256), this._globalPosition = rb.l.Zero(), this._computedViewMatrix = rb.c.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = rb.c.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = rb.d.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.N_().defaultCameraLayerMask, this.N_().addCamera(this), fb && !this.N_().activeCamera && (this.N_().activeCamera = this), this.position = Qb, this.renderPassId = this.N_().MG().createRenderPassId(`Camera ${Lb}`)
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
          return "ri"
        }
        toString(bb) {
          let Lb = "Name: " + this.name;
          if (Lb += ", type: " + this.getClassName(), this.animations)
            for (let Qb = 0; Qb < this.animations.length; Qb++) Lb += ", animation[0]: " + this.animations[Qb].toString(bb);
          return Lb
        }
        applyVerticalCorrection() {
          const bb = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -bb.x : bb.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(bb) {
          return -1 !== this._activeMeshes.indexOf(bb)
        }
        isReady() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (bb)
            for (const Lb of this._postProcesses)
              if (Lb && !Lb.isReady()) return !1;
          return super.isReady(bb)
        }
        _initCache() {
          super._initCache(), this._cache.position = new rb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new rb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(bb) {
          bb || super._updateCache(), this._cache.position.qD(this.position), this._cache.upVector.qD(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const Lb = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let Qb = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === Lb;
          if (!Qb) return !1;
          const Yb = this.MG();
          return this.mode === bb.PERSPECTIVE_CAMERA ? Qb = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === Yb.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Qb = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === Yb.getRenderWidth() && this._cache.renderHeight === Yb.getRenderHeight(), this.oblique && (Qb = Qb && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), Qb
        }
        attachControl(bb, Lb) {}
        detachControl(bb) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== bb.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let bb = 0; bb < this._postProcesses.length; bb++)
            if (null !== this._postProcesses[bb]) return this._postProcesses[bb];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const bb = this._getFirstPostProcess();
          bb && bb.markTextureDirty();
          for (let Lb = 0, Qb = this._rigCameras.length; Lb < Qb; Lb++) {
            const bb = this._rigCameras[Lb],
              Qb = bb._rigPostProcess;
            if (Qb) {
              "pass" === Qb.getEffectName() && (bb.isIntermediate = 0 === this._postProcesses.length), bb._postProcesses = this._postProcesses.slice(0).concat(Qb), Qb.markTextureDirty()
            } else bb._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !bb.isReusable() && this._postProcesses.indexOf(bb) > -1 ? (mb.d.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Lb || Lb < 0 ? this._postProcesses.push(bb) : null === this._postProcesses[Lb] ? this._postProcesses[Lb] = bb : this._postProcesses.splice(Lb, 0, bb), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.qHb(), this._postProcesses.indexOf(bb))
        }
        detachPostProcess(bb) {
          const Lb = this._postProcesses.indexOf(bb); - 1 !== Lb && (this._postProcesses[Lb] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.qHb(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return rb.c.Identity()
        }
        getViewMatrix(bb) {
          return !bb && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.N_().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(bb) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== bb && (this._projectionMatrix = bb)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(Lb) {
          if (this._doNotComputeProjectionMatrix || !Lb && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const Qb = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Qb, this._refreshFrustumPlanes = !0;
          const Yb = this.MG(),
            Vb = this.N_(),
            Hb = Yb.Irb;
          if (this.mode === bb.PERSPECTIVE_CAMERA) {
            let Lb;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Yb.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Lb = Vb.useRightHandedSystem ? rb.c.PerspectiveFovRHToRef : rb.c.PerspectiveFovLHToRef, Lb(this.fov, Yb.getAspectRatio(this), Hb ? Qb : this.minZ, Hb ? this.minZ : Qb, this._projectionMatrix, this.fovMode === bb.FOVMODE_VERTICAL_FIXED, Yb.isNDCHalfZRange, this.projectionPlaneTilt, Hb)
          } else {
            const bb = Yb.getRenderWidth() / 2,
              Lb = Yb.getRenderHeight() / 2;
            Vb.useRightHandedSystem ? this.oblique ? rb.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -bb, this.orthoRight ?? bb, this.orthoBottom ?? -Lb, this.orthoTop ?? Lb, Hb ? Qb : this.minZ, Hb ? this.minZ : Qb, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Yb.isNDCHalfZRange) : rb.c.OrthoOffCenterRHToRef(this.orthoLeft ?? -bb, this.orthoRight ?? bb, this.orthoBottom ?? -Lb, this.orthoTop ?? Lb, Hb ? Qb : this.minZ, Hb ? this.minZ : Qb, this._projectionMatrix, Yb.isNDCHalfZRange) : this.oblique ? rb.c.ObliqueOffCenterLHToRef(this.orthoLeft ?? -bb, this.orthoRight ?? bb, this.orthoBottom ?? -Lb, this.orthoTop ?? Lb, Hb ? Qb : this.minZ, Hb ? this.minZ : Qb, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Yb.isNDCHalfZRange) : rb.c.OrthoOffCenterLHToRef(this.orthoLeft ?? -bb, this.orthoRight ?? bb, this.orthoBottom ?? -Lb, this.orthoTop ?? Lb, Hb ? Qb : this.minZ, Hb ? this.minZ : Qb, this._projectionMatrix, Yb.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = Yb.getRenderWidth(), this._cache.renderHeight = Yb.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(bb) {
          return (this.radius || (this.target ? rb.l.Distance(this.position, this.target) : this.position.length())) + bb
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? Xb.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Xb.c.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), Lb && this.rigCameras.length > 0) {
            let Lb = !1;
            for (const Qb of this.rigCameras) Qb._updateFrustumPlanes(), Lb = Lb || bb.isInFrustum(Qb._frustumPlanes);
            return Lb
          }
          return bb.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(bb) {
          return this._updateFrustumPlanes(), bb.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, Fb.h)("Ray")
        }
        getForwardRayToRef(bb) {
          throw (0, Fb.h)("Ray")
        }
        dispose(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.N_().stopAnimation(this), this.N_().removeCamera(this); this._rigCameras.length > 0;) {
            const bb = this._rigCameras.pop();
            bb && bb.dispose()
          }
          if (this._parentContainer) {
            const bb = this._parentContainer.cameras.indexOf(this);
            bb > -1 && this._parentContainer.cameras.splice(bb, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== bb.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let bb = this._postProcesses.length;
            for (; --bb >= 0;) {
              const Lb = this._postProcesses[bb];
              Lb && Lb.dispose(this)
            }
          }
          let Yb = this.customRenderTargets.length;
          for (; --Yb >= 0;) this.customRenderTargets[Yb].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.N_().MG().releaseRenderPassId(this.renderPassId), super.dispose(Lb, Qb)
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
        setCameraRigMode(Lb, Qb) {
          if (this.cameraRigMode !== Lb) {
            for (; this._rigCameras.length > 0;) {
              const bb = this._rigCameras.pop();
              bb && bb.dispose()
            }
            if (this.cameraRigMode = Lb, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Qb.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== bb.RIG_MODE_NONE) {
              const bb = this.createRigCamera(this.name + "_L", 0);
              bb && (bb._isLeftCamera = !0);
              const Lb = this.createRigCamera(this.name + "_R", 1);
              Lb && (Lb._isRightCamera = !0), bb && Lb && (this._rigCameras.push(bb), this._rigCameras.push(Lb))
            }
            this._setRigMode(Qb), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(bb) {}
        _getVRProjectionMatrix() {
          return rb.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.MG().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(bb, Lb) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[bb] = Lb, "interaxialDistance" === bb && (this._cameraRigParams.stereoHalfAngle = Lb / .0637 * (Math.PI / 180))
        }
        createRigCamera(bb, Lb) {
          return null
        }
        _updateRigCameras() {
          for (let bb = 0; bb < this._rigCameras.length; bb++) this._rigCameras[bb].minZ = this.minZ, this._rigCameras[bb].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[bb].fov = this.fov, this._rigCameras[bb].upVector.qD(this.upVector);
          this.cameraRigMode === bb.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const bb = Tb.b.Serialize(this);
          return bb.uniqueId = this.uniqueId, bb.type = this.getClassName(), this.parent && this.parent._serializeAsParent(bb), this.inputs && this.inputs.serialize(bb), Tb.b.AppendSerializedAnimations(this, bb), bb.mk = this.serializeAnimationRanges(), bb.isEnabled = this.isEnabled(), bb
        }
        clone(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Yb = Tb.b.Clone(bb.GetConstructorFromName(this.getClassName(), Lb, this.N_(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return Yb.name = Lb, Yb.parent = Qb, this.onClonedObservable.notifyObservers(Yb), Yb
        }
        VQb(bb) {
          const Lb = rb.l.Zero();
          return this.getDirectionToRef(bb, Lb), Lb
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(bb, Lb) {
          rb.l.TransformNormalToRef(bb, this.getWorldMatrix(), Lb)
        }
        static GetConstructorFromName(Lb, Qb, Yb) {
          let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Hb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Sb = fb.d.Construct(Lb, Qb, Yb, {
            interaxial_distance: Vb,
            isStereoscopicSideBySide: Hb
          });
          return Sb || (() => bb._CreateDefaultParsedCamera(Qb, Yb))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let bb = this.N_().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (bb *= -1), bb
        }
      }, (() => {
        const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(ob[Symbol.metadata] ?? null) : void 0;
        Lb = [(0, Vb.A)("position")], Qb = [(0, Vb.A)("upVector")], Ab = [(0, Vb.E)()], kb = [(0, Vb.E)()], ib = [(0, Vb.E)()], ab = [(0, Vb.E)()], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)()], zb = [(0, Vb.E)()], Pb = [(0, Vb.E)()], gb = [(0, Vb.E)()], Jb = [(0, Vb.E)()], eb = [(0, Vb.E)()], Kb = [(0, Vb.E)()], pb = [(0, Vb.E)()], Mb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Ab, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: bb => "orthoLeft" in bb,
            get: bb => bb.orthoLeft
          },
          metadata: Hb
        }, null, jb), (0, Yb.i)(bb, null, kb, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: bb => "orthoRight" in bb,
            get: bb => bb.orthoRight
          },
          metadata: Hb
        }, null, jb), (0, Yb.i)(bb, null, ib, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: bb => "orthoBottom" in bb,
            get: bb => bb.orthoBottom
          },
          metadata: Hb
        }, null, jb), (0, Yb.i)(bb, null, ab, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: bb => "orthoTop" in bb,
            get: bb => bb.orthoTop
          },
          metadata: Hb
        }, null, jb), (0, Yb.i)(bb, null, zb, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: bb => "inertia" in bb,
            get: bb => bb.inertia
          },
          metadata: Hb
        }, null, jb), (0, Yb.i)(bb, null, Pb, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: bb => "mode" in bb,
            get: bb => bb.mode
          },
          metadata: Hb
        }, null, jb), (0, Yb.i)(null, null, Lb, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: bb => "_position" in bb,
            get: bb => bb._position,
            set: (bb, Lb) => {
              bb._position = Lb
            }
          },
          metadata: Hb
        }, Ib, Eb), (0, Yb.i)(null, null, Qb, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: bb => "_upVector" in bb,
            get: bb => bb._upVector,
            set: (bb, Lb) => {
              bb._upVector = Lb
            }
          },
          metadata: Hb
        }, Ob, Bb), (0, Yb.i)(null, null, lb, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: bb => "fov" in bb,
            get: bb => bb.fov,
            set: (bb, Lb) => {
              bb.fov = Lb
            }
          },
          metadata: Hb
        }, hb, tb), (0, Yb.i)(null, null, Nb, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: bb => "projectionPlaneTilt" in bb,
            get: bb => bb.projectionPlaneTilt,
            set: (bb, Lb) => {
              bb.projectionPlaneTilt = Lb
            }
          },
          metadata: Hb
        }, Cb, qb), (0, Yb.i)(null, null, sb, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: bb => "minZ" in bb,
            get: bb => bb.minZ,
            set: (bb, Lb) => {
              bb.minZ = Lb
            }
          },
          metadata: Hb
        }, ub, cb), (0, Yb.i)(null, null, xb, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: bb => "maxZ" in bb,
            get: bb => bb.maxZ,
            set: (bb, Lb) => {
              bb.maxZ = Lb
            }
          },
          metadata: Hb
        }, yb, Wb), (0, Yb.i)(null, null, gb, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: bb => "layerMask" in bb,
            get: bb => bb.layerMask,
            set: (bb, Lb) => {
              bb.layerMask = Lb
            }
          },
          metadata: Hb
        }, Db, Ub), (0, Yb.i)(null, null, Jb, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "fovMode" in bb,
            get: bb => bb.fovMode,
            set: (bb, Lb) => {
              bb.fovMode = Lb
            }
          },
          metadata: Hb
        }, Zb, nb), (0, Yb.i)(null, null, eb, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "cameraRigMode" in bb,
            get: bb => bb.cameraRigMode,
            set: (bb, Lb) => {
              bb.cameraRigMode = Lb
            }
          },
          metadata: Hb
        }, vb, Rb), (0, Yb.i)(null, null, Kb, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: bb => "interaxialDistance" in bb,
            get: bb => bb.interaxialDistance,
            set: (bb, Lb) => {
              bb.interaxialDistance = Lb
            }
          },
          metadata: Hb
        }, db, bL), (0, Yb.i)(null, null, pb, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: bb => "isStereoscopicSideBySide" in bb,
            get: bb => bb.isStereoscopicSideBySide,
            set: (bb, Lb) => {
              bb.isStereoscopicSideBySide = Lb
            }
          },
          metadata: Hb
        }, LL, QL), (0, Yb.i)(null, null, Mb, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: bb => "ignoreCameraMaxZ" in bb,
            get: bb => bb.ignoreCameraMaxZ,
            set: (bb, Lb) => {
              bb.ignoreCameraMaxZ = Lb
            }
          },
          metadata: Hb
        }, YL, VL), Hb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Hb
        })
      })(), bb._CreateDefaultParsedCamera = (bb, Lb) => {
        throw (0, Fb.h)("UniversalCamera")
      }, bb.PERSPECTIVE_CAMERA = 0, bb.ORTHOGRAPHIC_CAMERA = 1, bb.FOVMODE_VERTICAL_FIXED = 0, bb.FOVMODE_HORIZONTAL_FIXED = 1, bb.RIG_MODE_NONE = 0, bb.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, bb.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, bb.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, bb.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, bb.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, bb.RIG_MODE_VR = 20, bb.RIG_MODE_CUSTOM = 22, bb.ForceAttachControlToAlwaysPreventDefault = !1, bb
    })();

    function ib(bb, Lb) {
      const Qb = bb.type,
        Yb = kb.GetConstructorFromName(Qb, bb.name, Lb, bb.interaxial_distance, bb.isStereoscopicSideBySide),
        Vb = Tb.b.Parse(Yb, bb, Lb);
      if (void 0 !== bb.parentId && (Vb._waitingParentId = bb.parentId), void 0 !== bb.parentInstanceIndex && (Vb._waitingParentInstanceIndex = bb.parentInstanceIndex), Vb.inputs && (Vb.inputs.parse(bb), Vb._setupInputs()), bb.upVector && (Vb.upVector = rb.l.FromArray(bb.upVector)), Vb.setPosition && (Vb.position.vYb(0, 0, 0), Vb.setPosition(rb.l.FromArray(bb.position))), bb.target && Vb.setTarget && Vb.setTarget(rb.l.FromArray(bb.target)), bb.cameraRigMode) {
        const Lb = bb.interaxial_distance ? {
          interaxialDistance: bb.interaxial_distance
        } : {};
        Vb.setCameraRigMode(bb.cameraRigMode, Lb)
      }
      if (bb.animations) {
        for (let Lb = 0; Lb < bb.animations.length; Lb++) {
          const Qb = bb.animations[Lb],
            Yb = (0, Ab.c)("BABYLON.Animation");
          Yb && Vb.animations.push(Yb.Parse(Qb))
        }
        fb.d.ParseAnimationRanges(Vb, bb, Lb)
      }
      return bb.autoAnimate && Lb.beginAnimation(Vb, bb.autoAnimateFrom, bb.autoAnimateTo, bb.autoAnimateLoop, bb.autoAnimateSpeed || 1), void 0 !== bb.isEnabled && Vb.NK(bb.isEnabled), Vb
    }
    let ab = !1;

    function lb() {
      ab || (ab = !0, kb.Parse = ib)
    }
  },
  44426: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(40628);
    class Vb {
      constructor(bb, Lb, Qb) {
        this._cameraPosition = Lb, this._behavior = Qb, this.activeInput = !1, this.speed = 1, this.JLb = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new Yb.l, this.rotationAccumulatedPixels = new Yb.l, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = Yb.l.Zero(), this.rotationDeltaCurrentFrame = Yb.l.Zero(), this._zoomVelocity = 0, this._panVelocity = new Yb.l, this.referenceFrameRate = 60, this._rotationVelocity = new Yb.l, this._prevFrameTimeMs = 0, this._scene = bb
      }
      computeCurrentFrameDeltas() {
        const bb = this._scene.MG().getDeltaTime(),
          Lb = this._getEffectiveDeltaMs(bb);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.sYb(0), this.rotationDeltaCurrentFrame.sYb(0), this.zoomDeltaCurrentFrame = 0, void(bb > 0 && (this._prevFrameTimeMs = bb));
        this.panDeltaCurrentFrame.sYb(0), this.rotationDeltaCurrentFrame.sYb(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.vYb(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * Lb, this.panDeltaCurrentFrame), this._rotationVelocity.vYb(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.vYb(this._rotationVelocity.x * this.speed * this.rotationXSpeed * Lb, this._rotationVelocity.y * this.speed * this.rotationYSpeed * Lb, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.JLb * this._zoomSpeedMultiplier) * Lb, bb > 0 && (this._prevFrameTimeMs = bb), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.sYb(0), this.rotationAccumulatedPixels.sYb(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.sYb(0), this.rotationAccumulatedPixels.sYb(0)
      }
      resetPanVelocity() {
        this._panVelocity.sYb(0), this.panAccumulatedPixels.sYb(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(bb) {
        const Lb = this._scene.MG().getDeltaTime(),
          Qb = this._getEffectiveDeltaMs(Lb),
          Yb = 1e3 / this.referenceFrameRate;
        return Math.pow(bb, Qb / Yb)
      }
      getFrameIndependentInputScale(bb) {
        const Lb = 1 - bb;
        if (Lb <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(bb)) / Lb
      }
      _getEffectiveDeltaMs(bb) {
        return bb > 0 ? bb : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(bb, Lb, Qb) {
        let Yb = bb;
        const Vb = this._scene.MG().getDeltaTime(),
          Hb = this._getEffectiveDeltaMs(Vb);
        if (0 === Hb) return Yb;
        const Sb = this.getFrameIndependentDecay(Qb);
        if (Yb *= Sb, 0 !== Lb || this.activeInput) {
          const bb = 1 - Qb;
          Yb += Lb / Hb * (bb > 0 ? (1 - Sb) / bb : 1)
        } else Math.abs(Yb) < 1e-6 && (Yb = 0);
        return Yb
      }
    }
  },
  44429: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb
    });
    class Yb {
      constructor(bb, Lb) {
        this.inputMap = [], this.handlers = bb, this._createDefaultEntries = Lb, this.resetInputMap()
      }
      resolveInteraction(bb, Lb) {
        for (const Qb of this.inputMap)
          if (Qb.source === bb && this._entryMatches(Qb, Lb)) return Qb;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(bb, Lb, Qb) {
        const Yb = this.inputMap;
        for (let Vb = 0; Vb < Yb.length; Vb++) {
          const Hb = Yb[Vb];
          if (Hb.source === bb && Hb.interaction === Lb && this._entryConditionsMatch(Hb, Qb)) return Hb
        }
      }
      getEntries(bb, Lb, Qb) {
        const Yb = [],
          Vb = this.inputMap;
        for (let Hb = 0; Hb < Vb.length; Hb++) {
          const Sb = Vb[Hb];
          Sb.source === bb && Sb.interaction === Lb && this._entryConditionsMatch(Sb, Qb) && Yb.push(Sb)
        }
        return Yb
      }
      addEntry(bb) {
        const Lb = this._entrySpecificity(bb);
        let Qb = this.inputMap.length;
        for (let Yb = 0; Yb < this.inputMap.length; Yb++)
          if (this._entrySpecificity(this.inputMap[Yb]) < Lb) {
            Qb = Yb;
            break
          } this.inputMap.splice(Qb, 0, bb)
      }
      setInteraction(bb, Lb, Qb) {
        const Yb = this.resolveInteraction(bb, Lb);
        return Yb && this._entryCoversAllConditionsOf(Yb, Lb) ? (Yb.interaction = Qb, !0) : (this.addEntry({
          source: bb,
          ...Lb ?? {},
          interaction: Qb
        }), !0)
      }
      _entryCoversAllConditionsOf(bb, Lb) {
        if (!Lb) return !0;
        const Qb = bb;
        for (const Yb of Object.keys(Lb)) {
          const bb = Lb[Yb];
          if (void 0 !== bb)
            if ("modifiers" === Yb) {
              const Lb = Qb.modifiers ?? {};
              for (const Qb of Object.keys(bb))
                if (void 0 !== bb[Qb] && void 0 === Lb[Qb]) return !1
            } else if (void 0 === Qb[Yb]) return !1
        }
        return !0
      }
      setInteractions(bb, Lb, Qb) {
        let Yb = 0;
        const Vb = this.inputMap;
        for (let Hb = 0; Hb < Vb.length; Hb++) {
          const Sb = Vb[Hb];
          Sb.source === bb && this._entryMatches(Sb, Lb) && (Sb.interaction = Qb, Yb++)
        }
        return Yb
      }
      _entryMatches(bb, Lb) {
        switch (bb.source) {
          case "pointer":
            return (void 0 === bb.button || bb.button === Lb?.button) && this._matchModifiers(bb.modifiers, Lb?.modifiers);
          case "wheel":
            return this._matchModifiers(bb.modifiers, Lb?.modifiers);
          case "touch":
            return void 0 === bb.touchCount || bb.touchCount === Lb?.touchCount;
          case "keyboard":
            return (void 0 === bb.key || (Array.isArray(bb.key) ? -1 !== bb.key.indexOf(Lb?.key ?? -1) : bb.key === Lb?.key)) && this._matchModifiers(bb.modifiers, Lb?.modifiers)
        }
      }
      _entryConditionsMatch(bb, Lb) {
        if (!Lb) return !0;
        switch (bb.source) {
          case "pointer":
            return (!("button" in Lb) || bb.button === Lb.button) && (!("modifiers" in Lb) || this._entryModifiersMatch(bb.modifiers, Lb.modifiers));
          case "wheel":
            return !("modifiers" in Lb) || this._entryModifiersMatch(bb.modifiers, Lb.modifiers);
          case "touch":
            return !("touchCount" in Lb) || bb.touchCount === Lb.touchCount;
          case "keyboard":
            if ("key" in Lb) {
              if (void 0 === bb.key) return void 0 === Lb.key;
              if (void 0 === Lb.key || (Array.isArray(bb.key) ? -1 === bb.key.indexOf(Lb.key) : bb.key !== Lb.key)) return !1
            }
            return !("modifiers" in Lb) || this._entryModifiersMatch(bb.modifiers, Lb.modifiers)
        }
      }
      _entrySpecificity(bb) {
        let Lb = 0;
        return "button" in bb && void 0 !== bb.button && Lb++, "key" in bb && void 0 !== bb.key && Lb++, "touchCount" in bb && void 0 !== bb.touchCount && Lb++, "modifiers" in bb && bb.modifiers && Lb++, Lb
      }
      _matchModifiers(bb, Lb) {
        return !bb || (void 0 === bb.ctrl || bb.ctrl === (Lb?.ctrl ?? !1)) && ((void 0 === bb.shift || bb.shift === (Lb?.shift ?? !1)) && (void 0 === bb.alt || bb.alt === (Lb?.alt ?? !1)))
      }
      _entryModifiersMatch(bb, Lb) {
        if (!Lb) return !bb;
        return void 0 !== Lb.ctrl || void 0 !== Lb.shift || void 0 !== Lb.alt ? (void 0 === Lb.ctrl || bb?.ctrl === Lb.ctrl) && ((void 0 === Lb.shift || bb?.shift === Lb.shift) && (void 0 === Lb.alt || bb?.alt === Lb.alt)) : !bb || void 0 === bb.ctrl && void 0 === bb.shift && void 0 === bb.alt
      }
    }
  },
  44404: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => ib,
      d: () => Tb
    });
    var Yb = Qb(44185),
      Vb = Qb(44189),
      Hb = Qb(44413),
      Sb = Qb(40628),
      rb = Qb(40630),
      fb = Qb(44421),
      mb = Qb(44415),
      Ab = Qb(44426),
      Fb = Qb(44429);
    class wb extends Ab.c {
      constructor(bb, Lb, Qb) {
        super(bb, Lb, Qb), this.input = new Fb.b({
          translate: (bb, Lb, Qb) => {
            this.panAccumulatedPixels.x += bb, this.panAccumulatedPixels.y += Lb, this.panAccumulatedPixels.z += Qb
          },
          rotate: (bb, Lb) => {
            this.rotationAccumulatedPixels.x += bb, this.rotationAccumulatedPixels.y += Lb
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
    const Xb = Sb.c.Zero(),
      Gb = Sb.d.Identity();
    let Tb = (() => {
        var bb;
        let Lb, Qb, mb, Ab, Fb = Hb.d,
          Tb = [],
          kb = [],
          ib = [],
          ab = [],
          lb = [],
          Nb = [],
          sb = [],
          xb = [];
        return bb = class extends Fb {
          get inertia() {
            return this._targetInertia
          }
          set inertia(bb) {
            this._targetInertia = bb, this.movement && (this.movement.panInertia = bb, this.movement.rotationInertia = bb)
          }
          constructor(bb, Lb, Qb) {
            super(bb, Lb, Qb, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Sb.l(0, 0, 0), this.cameraRotation = new Sb.i(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Yb.l)(this, Tb, !1), this.rotation = ((0, Yb.l)(this, kb), (0, Yb.l)(this, ib, void 0)), this.rotationQuaternion = (0, Yb.l)(this, ab), this.speed = (0, Yb.l)(this, lb, 2), this.noRotationConstraint = ((0, Yb.l)(this, Nb), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = rb.b, this._rotationEpsilon = rb.b, this.lockedTarget = (0, Yb.l)(this, sb, null), this._currentTarget = ((0, Yb.l)(this, xb), Sb.l.Zero()), this._initialFocalDistance = 1, this._viewMatrix = Sb.c.Zero(), this._cameraTransformMatrix = Sb.c.Zero(), this._cameraRotationMatrix = Sb.c.Zero(), this._transformedReferencePoint = Sb.l.Zero(), this._deferredPositionUpdate = new Sb.l, this._deferredRotationQuaternionUpdate = new Sb.d, this._deferredRotationUpdate = new Sb.l, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = Sb.l.Forward(this.N_().useRightHandedSystem), this.rotation = new Sb.l(0, this.N_().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new wb(this.N_(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(bb) {
            this.getWorldMatrix();
            const Lb = Sb.h.jG[0],
              Qb = Sb.h.jG[1];
            return Qb.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(Qb, Lb), Lb.scaleInPlace(bb), this.globalPosition.add(Lb)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const bb = this.lockedTarget;
              bb.computeWorldMatrix().getTranslationToRef(bb.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.vYb(0, 0, 0), this.cameraRotation.vYb(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new Sb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Sb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Sb.d(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(bb) {
            bb || super._updateCache();
            const Lb = this._getLockedTargetPosition();
            Lb ? this._cache.lockedTarget ? this._cache.lockedTarget.qD(Lb) : this._cache.lockedTarget = Lb.clone() : this._cache.lockedTarget = null, this._cache.rotation.qD(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.qD(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const bb = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(bb) : !bb) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const bb = this.MG();
            return this.speed * Math.sqrt(bb.getDeltaTime() / (100 * bb.getFps()))
          }
          setTarget(bb) {
            this.upVector.normalize(), this._initialFocalDistance = bb.subtract(this.position).length(), this.position.z === bb.z && (this.position.z += rb.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.N_().useRightHandedSystem ? Sb.c.LookAtRHToRef(this.position, bb, Sb.l.UpReadOnly, Xb) : Sb.c.LookAtLHToRef(this.position, bb, Sb.l.UpReadOnly, Xb), Xb.invert();
            const Lb = this.rotationQuaternion || Gb;
            Sb.d.FromRotationMatrixToRef(Xb, Lb), Lb.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(bb) {
            this.setTarget(bb)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(Sb.h.Matrix[0]), Sb.l.TransformNormalToRef(this.cameraDirection, Sb.h.Matrix[0], Sb.h.jG[0]), this._deferredPositionUpdate.addInPlace(Sb.h.jG[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.qD(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.qD(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const bb = this.movement,
              Lb = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            bb.panAccumulatedPixels.addInPlace(this.cameraDirection), bb.rotationAccumulatedPixels.x += this.cameraRotation.x, bb.rotationAccumulatedPixels.y += this.cameraRotation.y, bb.computeCurrentFrameDeltas(), this.cameraDirection.qD(bb.panDeltaCurrentFrame), this.cameraRotation.set(bb.rotationDeltaCurrentFrame.x, bb.rotationDeltaCurrentFrame.y);
            const Qb = this.speed * this._panningEpsilon;
            !Lb && Math.abs(this.cameraDirection.x) < Qb && Math.abs(this.cameraDirection.y) < Qb && Math.abs(this.cameraDirection.z) < Qb && (this.cameraDirection.sYb(0), bb.resetPanVelocity());
            const Yb = this.invertRotation ? -this.inverseRotationSpeed : 1,
              Vb = this._decideIfNeedsToMove(),
              Hb = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.qD(this.rotation), this._deferredPositionUpdate.qD(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.qD(this.rotationQuaternion), Vb && this._updatePosition(), Hb) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * Yb, this._deferredRotationUpdate.y += this.cameraRotation.y * Yb, !this.noRotationConstraint) {
                const bb = 1.570796;
                this._deferredRotationUpdate.x > bb && (this._deferredRotationUpdate.x = bb), this._deferredRotationUpdate.x < -bb && (this._deferredRotationUpdate.x = -bb)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.qD(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (Sb.d.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.qD(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.sYb(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Sb.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return Sb.l.TransformNormalToRef(Sb.l.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), Sb.l.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? fb.c.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (Sb.d.FromEulerVectorToRef(this.rotation, Gb), fb.c.Y.rotateByQuaternionToRef(Gb, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(bb, Lb, Qb) {
            if (this.N_().useRightHandedSystem ? Sb.c.LookAtRHToRef(bb, Lb, Qb, this._viewMatrix) : Sb.c.LookAtLHToRef(bb, Lb, Qb, this._viewMatrix), this.parent) {
              const bb = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(bb, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(Lb, Qb) {
            if (this.cameraRigMode !== Hb.d.RIG_MODE_NONE) {
              const Qb = new bb(Lb, this.position.clone(), this.N_());
              return Qb.isRigCamera = !0, Qb.rigParent = this, this.cameraRigMode === Hb.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Sb.d), Qb._cameraRigParams = {}, Qb.rotationQuaternion = new Sb.d), Qb.mode = this.mode, Qb.orthoLeft = this.orthoLeft, Qb.orthoRight = this.orthoRight, Qb.orthoTop = this.orthoTop, Qb.orthoBottom = this.orthoBottom, Qb
            }
            return null
          }
          _updateRigCameras() {
            const bb = this._rigCameras[0],
              Lb = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case Hb.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Hb.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Hb.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case Hb.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Hb.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const Qb = this.cameraRigMode === Hb.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  Yb = this.cameraRigMode === Hb.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Qb, bb), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Yb, Lb);
                break
              }
              case Hb.d.RIG_MODE_VR:
                bb.rotationQuaternion && Lb.rotationQuaternion && this.rotationQuaternion ? (bb.rotationQuaternion.qD(this.rotationQuaternion), Lb.rotationQuaternion.qD(this.rotationQuaternion)) : (bb.rotation.qD(this.rotation), Lb.rotation.qD(this.rotation)), bb.position.qD(this.position), Lb.position.qD(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(Lb, Qb) {
            this.getTarget().subtractToRef(this.position, bb._TargetFocalPoint), bb._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const Yb = bb._TargetFocalPoint.addInPlace(this.position);
            Sb.c.TranslationToRef(-Yb.x, -Yb.y, -Yb.z, bb._TargetTransformMatrix), bb._TargetTransformMatrix.multiplyToRef(Sb.c.RotationAxis(Qb.upVector, Lb), bb._RigCamTransformMatrix), Sb.c.TranslationToRef(Yb.x, Yb.y, Yb.z, bb._TargetTransformMatrix), bb._RigCamTransformMatrix.multiplyToRef(bb._TargetTransformMatrix, bb._RigCamTransformMatrix), Sb.l.TransformCoordinatesToRef(this.position, bb._RigCamTransformMatrix, Qb.position), Qb.setTarget(Yb)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fb[Symbol.metadata] ?? null) : void 0;
          Lb = [(0, Vb.E)()], Qb = [(0, Vb.A)()], mb = [(0, Vb.E)()], Ab = [(0, Vb.s)("lockedTargetId")], (0, Yb.i)(null, null, Lb, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: bb => "updateUpVectorFromRotation" in bb,
              get: bb => bb.updateUpVectorFromRotation,
              set: (bb, Lb) => {
                bb.updateUpVectorFromRotation = Lb
              }
            },
            metadata: Hb
          }, Tb, kb), (0, Yb.i)(null, null, Qb, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: bb => "rotation" in bb,
              get: bb => bb.rotation,
              set: (bb, Lb) => {
                bb.rotation = Lb
              }
            },
            metadata: Hb
          }, ib, ab), (0, Yb.i)(null, null, mb, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: bb => "speed" in bb,
              get: bb => bb.speed,
              set: (bb, Lb) => {
                bb.speed = Lb
              }
            },
            metadata: Hb
          }, lb, Nb), (0, Yb.i)(null, null, Ab, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: bb => "lockedTarget" in bb,
              get: bb => bb.lockedTarget,
              set: (bb, Lb) => {
                bb.lockedTarget = Lb
              }
            },
            metadata: Hb
          }, sb, xb), Hb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Hb
          })
        })(), bb._RigCamTransformMatrix = new Sb.c, bb._TargetTransformMatrix = new Sb.c, bb._TargetFocalPoint = new Sb.l, bb
      })(),
      kb = !1;

    function ib() {
      kb || (kb = !0, mb.d.AddNodeConstructor("TargetCamera", ((bb, Lb) => () => new Tb(bb, Sb.l.Zero(), Lb))))
    }
  },
  44143: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(44085);
    let Vb = !1;

    function Hb() {
      Vb || (Vb = !0, Yb.e.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, Yb.e.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, Yb.e.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, Yb.e.prototype.getAspectRatio = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = bb.viewport;
        return this.getRenderWidth(Lb) * Qb.width / (this.getRenderHeight(Lb) * Qb.height)
      }, Yb.e.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, Yb.e.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  44220: (bb, Lb, Qb) => {
    var Yb = Qb(44085),
      Vb = Qb(44226);
    let Hb = !1;
    Hb || (Hb = !0, (0, Vb.p)(), Yb.e.prototype._loadFileAsync = async function(bb, Lb, Qb) {
      return await new Promise(((Yb, Vb) => {
        this._loadFile(bb, (bb => {
          Yb(bb)
        }), void 0, Lb, Qb, ((bb, Lb) => {
          Vb(Lb)
        }))
      }))
    })
  },
  44217: (bb, Lb, Qb) => {
    (0, Qb(44147).b)()
  },
  44147: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    var Yb = Qb(44085);
    let Vb = !1;

    function Hb() {
      Vb || (Vb = !0, Yb.e.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, Yb.e.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, Yb.e.prototype.createRenderPassId = function(bb) {
        const Lb = ++Yb.e._RenderPassIdCounter;
        return this._renderPassNames[Lb] = bb ?? "NONAME", Lb
      }, Yb.e.prototype.releaseRenderPassId = function(bb) {
        this._renderPassNames[bb] = void 0;
        for (let Lb = 0; Lb < this.scenes.length; ++Lb) {
          const Qb = this.scenes[Lb];
          for (let Lb = 0; Lb < Qb.meshes.length; ++Lb) {
            const Yb = Qb.meshes[Lb];
            if (Yb._releaseRenderPassId(bb), Yb.bC)
              for (let Lb = 0; Lb < Yb.bC.length; ++Lb) {
                Yb.bC[Lb]._removeDrawWrapper(bb)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(bb)
      })
    }
  },
  44262: (bb, Lb, Qb) => {
    var Yb = Qb(44268),
      Vb = Qb(44085);
    let Hb = !1;
    Hb || (Hb = !0, Vb.e.GetCompatibleTextureLoader = Yb.b)
  },
  44155: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(44018);
    let Vb = !1;

    function Hb() {
      Vb || (Vb = !0, Yb.ThinEngine.prototype.setAlphaMode = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[Qb] === bb) {
          if (!Lb) {
            const Lb = 0 === bb;
            this.depthCullingState.depthMask !== Lb && (this.depthCullingState.depthMask = Lb)
          }
          return
        }
        const Yb = 0 === bb;
        this._alphaState.setAlphaBlend(!Yb, Qb), this._alphaState.setAlphaMode(bb, Qb), Lb || (this.depthCullingState.depthMask = Yb), this._alphaMode[Qb] = bb
      })
    }
  },
  44165: (bb, Lb, Qb) => {
    var Yb = Qb(44007),
      Vb = Qb(42366),
      Hb = Qb(44018),
      Sb = Qb(44169),
      rb = Qb(44132);
    class fb extends Sb.c {
      setDepthStencilTexture(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(bb, Lb), !bb) return;
        const Qb = this._engine,
          Yb = this._context,
          Vb = bb._hardwareTexture;
        if (Vb && bb._autoMSAAManagement && this._MSAAFramebuffer) {
          const Lb = Qb._currentFramebuffer;
          Qb._bindUnboundFramebuffer(this._MSAAFramebuffer), Yb.framebufferRenderbuffer(Yb.FRAMEBUFFER, (0, rb.d)(bb.format) ? Yb.DEPTH_STENCIL_ATTACHMENT : Yb.DEPTH_ATTACHMENT, Yb.RENDERBUFFER, Vb.getMSAARenderBuffer()), Qb._bindUnboundFramebuffer(Lb)
        }
      }
      constructor(bb, Lb, Qb, Yb, Vb) {
        super(bb, Lb, Qb, Yb), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Vb
      }
      _cloneRenderTargetWrapper() {
        let bb;
        return this._colorTextureArray && this._depthStencilTextureArray ? (bb = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), bb.texture.isReady = !0) : bb = super._cloneRenderTargetWrapper(), bb
      }
      _swapRenderTargetWrapper(bb) {
        super._swapRenderTargetWrapper(bb), bb._framebuffer = this._framebuffer, bb._depthStencilBuffer = this._depthStencilBuffer, bb._MSAAFramebuffer = this._MSAAFramebuffer, bb._colorTextureArray = this._colorTextureArray, bb._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Hb = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const bb = this._engine,
            Lb = bb._currentFramebuffer,
            Qb = this._context;
          bb._bindUnboundFramebuffer(this._framebuffer), Qb.framebufferRenderbuffer(Qb.FRAMEBUFFER, Qb.DEPTH_STENCIL_ATTACHMENT, Qb.RENDERBUFFER, null), Qb.framebufferRenderbuffer(Qb.FRAMEBUFFER, Qb.DEPTH_ATTACHMENT, Qb.RENDERBUFFER, null), Qb.framebufferRenderbuffer(Qb.FRAMEBUFFER, Qb.STENCIL_ATTACHMENT, Qb.RENDERBUFFER, null), bb._bindUnboundFramebuffer(Lb), Qb.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(bb, Lb, Qb, Yb, Vb, Hb)
      }
      shareDepth(bb) {
        super.shareDepth(bb);
        const Lb = this._context,
          Qb = this._depthStencilBuffer,
          Yb = bb._MSAAFramebuffer || bb._framebuffer,
          Vb = this._engine;
        bb._depthStencilBuffer && bb._depthStencilBuffer !== Qb && Lb.deleteRenderbuffer(bb._depthStencilBuffer), bb._depthStencilBuffer = Qb;
        const Hb = bb._generateStencilBuffer ? Lb.DEPTH_STENCIL_ATTACHMENT : Lb.DEPTH_ATTACHMENT;
        Vb._bindUnboundFramebuffer(Yb), Lb.framebufferRenderbuffer(Lb.FRAMEBUFFER, Hb, Lb.RENDERBUFFER, Qb), Vb._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Vb = bb._hardwareTexture;
        if (!Vb) return;
        const Hb = this._framebuffer,
          Sb = this._engine,
          rb = Sb._currentFramebuffer;
        let fb;
        if (Sb._bindUnboundFramebuffer(Hb), Sb.ST > 1) {
          const Hb = this._context;
          fb = Hb["COLOR_ATTACHMENT" + Lb], bb.is2DArray || bb.is3D ? (Qb = Qb ?? this.layerIndices?.[Lb] ?? 0, Hb.framebufferTextureLayer(Hb.FRAMEBUFFER, fb, Vb.underlyingResource, Yb, Qb)) : bb.isCube ? (Qb = Qb ?? this.faceIndices?.[Lb] ?? 0, Hb.framebufferTexture2D(Hb.FRAMEBUFFER, fb, Hb.TEXTURE_CUBE_MAP_POSITIVE_X + Qb, Vb.underlyingResource, Yb)) : Hb.framebufferTexture2D(Hb.FRAMEBUFFER, fb, Hb.TEXTURE_2D, Vb.underlyingResource, Yb)
        } else {
          const bb = this._context;
          fb = bb["COLOR_ATTACHMENT" + Lb + "_WEBGL"];
          const Hb = void 0 !== Qb ? bb.TEXTURE_CUBE_MAP_POSITIVE_X + Qb : bb.TEXTURE_2D;
          bb.framebufferTexture2D(bb.FRAMEBUFFER, fb, Hb, Vb.underlyingResource, Yb)
        }
        if (bb._autoMSAAManagement && this._MSAAFramebuffer) {
          const bb = this._context;
          Sb._bindUnboundFramebuffer(this._MSAAFramebuffer), bb.framebufferRenderbuffer(bb.FRAMEBUFFER, fb, bb.RENDERBUFFER, Vb.getMSAARenderBuffer())
        }
        Sb._bindUnboundFramebuffer(rb)
      }
      setTexture(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(bb, Lb, Qb), this._bindTextureRenderTarget(bb, Lb)
      }
      setLayerAndFaceIndices(bb, Lb) {
        if (super.setLayerAndFaceIndices(bb, Lb), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const Qb = this._attachments?.length ?? this.textures.length;
        for (let Yb = 0; Yb < Qb; Yb++) {
          const bb = this.textures[Yb];
          bb && (bb.is2DArray || bb.is3D ? this._bindTextureRenderTarget(bb, Yb, this.layerIndices[Yb]) : bb.isCube ? this._bindTextureRenderTarget(bb, Yb, this.faceIndices[Yb]) : this._bindTextureRenderTarget(bb, Yb))
        }
      }
      setLayerAndFaceIndex() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(bb, Lb, Qb), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const Yb = this.textures[bb];
        Yb.is2DArray || Yb.is3D ? this._bindTextureRenderTarget(this.textures[bb], bb, this.layerIndices[bb]) : Yb.isCube && this._bindTextureRenderTarget(this.textures[bb], bb, this.faceIndices[bb])
      }
      resolveMSAATextures() {
        const bb = this._engine,
          Lb = bb._currentFramebuffer;
        bb._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), bb._bindUnboundFramebuffer(Lb)
      }
      dispose() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const Lb = this._context;
        bb || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (Lb.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (Lb.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (Lb.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(bb)
      }
    }
    let mb = !1;
    mb || (mb = !0, Hb.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(bb, Lb, Qb) {
      const Yb = new fb(bb, Lb, Qb, this, this._gl);
      return this._renderTargetWrapperCache.push(Yb), Yb
    }, Hb.ThinEngine.prototype.createRenderTargetTexture = function(bb, Lb) {
      const Qb = this._createHardwareRenderTargetWrapper(!1, !1, bb);
      let Yb, Vb, Hb = !0,
        Sb = !1,
        rb = !1,
        fb = 1;
      void 0 !== Lb && "object" === typeof Lb && (Hb = Lb.generateDepthBuffer ?? !0, Sb = !!Lb.generateStencilBuffer, rb = !!Lb.noColorAttachment, Yb = Lb.colorAttachment, fb = Lb.samples ?? 1, Vb = Lb.label);
      const mb = Yb || (rb ? null : this._createInternalTexture(bb, Lb, !0, 5)),
        Ab = bb.width || bb,
        Fb = bb.height || bb,
        wb = this._currentFramebuffer,
        Xb = this._gl,
        Gb = Xb.createFramebuffer();
      if (this._bindUnboundFramebuffer(Gb), Qb._depthStencilBuffer = this._setupFramebufferDepthAttachments(Sb, Hb, Ab, Fb), !mb || mb.is2DArray || mb.is3D || Xb.framebufferTexture2D(Xb.FRAMEBUFFER, Xb.COLOR_ATTACHMENT0, Xb.TEXTURE_2D, mb._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(wb), Qb.label = Vb ?? "RenderTargetWrapper", Qb._framebuffer = Gb, Qb._generateDepthBuffer = Hb, Qb._generateStencilBuffer = Sb, Qb.setTextures(mb), Yb) {
        if (Qb._samples = Yb.samples, Yb.samples > 1) {
          const bb = Yb._hardwareTexture.getMSAARenderBuffer(0);
          Qb._MSAAFramebuffer = Xb.createFramebuffer(), this._bindUnboundFramebuffer(Qb._MSAAFramebuffer), Xb.framebufferRenderbuffer(Xb.FRAMEBUFFER, Xb.COLOR_ATTACHMENT0, Xb.RENDERBUFFER, bb), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(Qb, fb);
      return Qb
    }, Hb.ThinEngine.prototype._createDepthStencilTexture = function(bb, Lb, Qb) {
      const Hb = this._gl,
        Sb = bb.layers || 0,
        fb = bb.depth || 0;
      let mb = Hb.TEXTURE_2D;
      0 !== Sb ? mb = Hb.TEXTURE_2D_ARRAY : 0 !== fb && (mb = Hb.TEXTURE_3D);
      const Ab = new Yb.e(this, 12);
      if (Ab.label = Lb.label, !this._caps.depthTextureExtension) return Vb.d.Error("Depth texture is not supported by your browser or hardware."), Ab;
      const Fb = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...Lb
      };
      if (this._bindTextureDirectly(mb, Ab, !0), this._setupDepthStencilTexture(Ab, bb, 0 !== Fb.comparisonFunction && Fb.bilinearFiltering, Fb.comparisonFunction, Fb.samples), void 0 !== Fb.depthTextureFormat) {
        if (15 !== Fb.depthTextureFormat && 16 !== Fb.depthTextureFormat && 17 !== Fb.depthTextureFormat && 13 !== Fb.depthTextureFormat && 14 !== Fb.depthTextureFormat && 18 !== Fb.depthTextureFormat) return Vb.d.Error(`Depth texture ${Fb.depthTextureFormat} format is not supported.`), Ab;
        Ab.format = Fb.depthTextureFormat
      } else Ab.format = Fb.generateStencil ? 13 : 16;
      const wb = (0, rb.d)(Ab.format),
        Xb = this._getWebGLTextureTypeFromDepthTextureFormat(Ab.format),
        Gb = wb ? Hb.DEPTH_STENCIL : Hb.DEPTH_COMPONENT,
        Tb = this._getInternalFormatFromDepthTextureFormat(Ab.format, !0, wb);
      return Ab.is2DArray ? Hb.texImage3D(mb, 0, Tb, Ab.width, Ab.height, Sb, 0, Gb, Xb, null) : Ab.is3D ? Hb.texImage3D(mb, 0, Tb, Ab.width, Ab.height, fb, 0, Gb, Xb, null) : Hb.texImage2D(mb, 0, Tb, Ab.width, Ab.height, 0, Gb, Xb, null), this._bindTextureDirectly(mb, null), this._internalTexturesCache.push(Ab), Qb._depthStencilBuffer && (Hb.deleteRenderbuffer(Qb._depthStencilBuffer), Qb._depthStencilBuffer = null), this._bindUnboundFramebuffer(Qb._MSAAFramebuffer ?? Qb._framebuffer), Qb._generateStencilBuffer = wb, Qb._depthStencilTextureWithStencil = wb, Qb._depthStencilBuffer = this._setupFramebufferDepthAttachments(Qb._generateStencilBuffer, Qb._generateDepthBuffer, Qb.width, Qb.height, Qb.samples, Ab.format), this._bindUnboundFramebuffer(null), Ab
    }, Hb.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(bb, Lb) {
      if (this.ST < 2 || !bb) return 1;
      if (bb.samples === Lb) return Lb;
      const Qb = this._gl;
      Lb = Math.min(Lb, this.getCaps().maxMSAASamples), bb._depthStencilBuffer && (Qb.deleteRenderbuffer(bb._depthStencilBuffer), bb._depthStencilBuffer = null), bb._MSAAFramebuffer && (Qb.deleteFramebuffer(bb._MSAAFramebuffer), bb._MSAAFramebuffer = null);
      const Yb = bb.texture?._hardwareTexture;
      if (Yb?.releaseMSAARenderBuffers(), bb.texture && Lb > 1 && "function" === typeof Qb.renderbufferStorageMultisample) {
        const Vb = Qb.createFramebuffer();
        if (!Vb) throw new Error("Unable to create multi sampled framebuffer");
        bb._MSAAFramebuffer = Vb, this._bindUnboundFramebuffer(bb._MSAAFramebuffer);
        const Hb = this._createRenderBuffer(bb.texture.width, bb.texture.height, Lb, -1, this._getRGBABufferInternalSizedFormat(bb.texture.type, bb.texture.format, bb.texture._useSRGBBuffer), Qb.COLOR_ATTACHMENT0, !1);
        if (!Hb) throw new Error("Unable to create multi sampled framebuffer");
        Yb?.addMSAARenderBuffer(Hb)
      }
      this._bindUnboundFramebuffer(bb._MSAAFramebuffer ?? bb._framebuffer), bb.texture && (bb.texture.samples = Lb), bb._samples = Lb;
      const Vb = bb._depthStencilTexture ? bb._depthStencilTexture.format : void 0;
      return bb._depthStencilBuffer = this._setupFramebufferDepthAttachments(bb._generateStencilBuffer, bb._generateDepthBuffer, bb.width, bb.height, Lb, Vb), this._bindUnboundFramebuffer(null), Lb
    }, Hb.ThinEngine.prototype._setupDepthStencilTexture = function(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const Hb = Lb.width ?? Lb,
        Sb = Lb.height ?? Lb,
        rb = Lb.layers || 0,
        fb = Lb.depth || 0;
      bb.baseWidth = Hb, bb.baseHeight = Sb, bb.width = Hb, bb.height = Sb, bb.is2DArray = rb > 0, bb.depth = rb || fb, bb.isReady = !0, bb.samples = Vb, bb.generateMipMaps = !1, bb.samplingMode = Qb ? 2 : 1, bb.type = 0, bb._comparisonFunction = Yb;
      const mb = this._gl,
        Ab = this._getTextureTarget(bb),
        Fb = this._getSamplingParameters(bb.samplingMode, !1);
      mb.texParameteri(Ab, mb.TEXTURE_MAG_FILTER, Fb.mag), mb.texParameteri(Ab, mb.TEXTURE_MIN_FILTER, Fb.min), mb.texParameteri(Ab, mb.TEXTURE_WRAP_S, mb.CLAMP_TO_EDGE), mb.texParameteri(Ab, mb.TEXTURE_WRAP_T, mb.CLAMP_TO_EDGE), this.ST > 1 && (0 === Yb ? (mb.texParameteri(Ab, mb.TEXTURE_COMPARE_FUNC, 515), mb.texParameteri(Ab, mb.TEXTURE_COMPARE_MODE, mb.NONE)) : (mb.texParameteri(Ab, mb.TEXTURE_COMPARE_FUNC, Yb), mb.texParameteri(Ab, mb.TEXTURE_COMPARE_MODE, mb.COMPARE_REF_TO_TEXTURE)))
    })
  },
  43994: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb.e
    });
    var Yb = Qb(44001);
    (0, Qb(44155).c)();
    var Vb = Qb(44018);
    let Hb = !1;
    ! function() {
      if (Hb) return;
      Hb = !0;
      const bb = new WeakMap,
        Lb = new WeakMap,
        Qb = new WeakMap,
        Yb = new WeakMap;
      Vb.ThinEngine.prototype.getAlphaToCoverage = function() {
        return bb.get(this) ?? !1
      }, Vb.ThinEngine.prototype.setAlphaToCoverage = function(Qb) {
        (bb.get(this) !== Qb || this._gl && Lb.get(this) !== this._gl) && (bb.set(this, Qb), this._gl && (Qb ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), Lb.set(this, this._gl)))
      }, Object.defineProperty(Vb.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (Yb.get(this) !== this._gl && (Qb.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), Yb.set(this, this._gl)), Qb.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var Sb = Qb(44007),
      rb = Qb(42366),
      fb = Qb(44115);
    let mb = !1;
    ! function() {
      function bb(bb, Lb, Qb, Yb) {
        let Vb, Hb = 1;
        1 === Yb ? Vb = new Float32Array(Lb * Qb * 4) : 2 === Yb ? (Vb = new Uint16Array(Lb * Qb * 4), Hb = 15360) : Vb = 7 === Yb ? new Uint32Array(Lb * Qb * 4) : new Uint8Array(Lb * Qb * 4);
        for (let Sb = 0; Sb < Lb; Sb++)
          for (let Yb = 0; Yb < Qb; Yb++) {
            const Qb = 3 * (Yb * Lb + Sb),
              rb = 4 * (Yb * Lb + Sb);
            Vb[rb + 0] = bb[Qb + 0], Vb[rb + 1] = bb[Qb + 1], Vb[rb + 2] = bb[Qb + 2], Vb[rb + 3] = Hb
          }
        return Vb
      }

      function Lb(bb) {
        return function(Lb, Qb, Yb, Vb, Hb, rb, fb, mb) {
          let Ab = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Fb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const wb = bb ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            Xb = bb ? 10 : 11,
            Gb = new Sb.e(this, Xb);
          Gb.baseWidth = Qb, Gb.baseHeight = Yb, Gb.baseDepth = Vb, Gb.width = Qb, Gb.height = Yb, Gb.depth = Vb, Gb.format = Hb, Gb.type = Fb, Gb.generateMipMaps = rb, Gb.samplingMode = mb, bb ? Gb.is3D = !0 : Gb.is2DArray = !0, this._doNotHandleContextLost || (Gb._bufferView = Lb), bb ? this.updateRawTexture3D(Gb, Lb, Hb, fb, Ab, Fb) : this.updateRawTexture2DArray(Gb, Lb, Hb, fb, Ab, Fb), this._bindTextureDirectly(wb, Gb, !0);
          const Tb = this._getSamplingParameters(mb, rb);
          return this._gl.texParameteri(wb, this._gl.TEXTURE_MAG_FILTER, Tb.mag), this._gl.texParameteri(wb, this._gl.TEXTURE_MIN_FILTER, Tb.min), rb && this._gl.generateMipmap(wb), this._bindTextureDirectly(wb, null), this._internalTexturesCache.push(Gb), Gb
        }
      }

      function Qb(bb) {
        return function(Lb, Qb, Yb, Vb) {
          let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const rb = bb ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            fb = this._getWebGLTextureType(Sb),
            mb = this._getInternalFormat(Yb),
            Ab = this._getRGBABufferInternalSizedFormat(Sb, Yb);
          this._bindTextureDirectly(rb, Lb, !0), this._unpackFlipY(void 0 === Vb || !!Vb), this._doNotHandleContextLost || (Lb._bufferView = Qb, Lb.format = Yb, Lb.invertY = Vb, Lb._compression = Hb), Lb.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Hb && Qb ? this._gl.compressedTexImage3D(rb, 0, this.getCaps().s3tc[Hb], Lb.width, Lb.height, Lb.depth, 0, Qb) : this._gl.texImage3D(rb, 0, Ab, Lb.width, Lb.height, Lb.depth, 0, mb, fb, Qb), Lb.generateMipMaps && this._gl.generateMipmap(rb), this._bindTextureDirectly(rb, null), Lb.isReady = !0
        }
      }
      mb || (mb = !0, Vb.ThinEngine.prototype.updateRawTexture = function(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!bb) return;
        const rb = this._getRGBABufferInternalSizedFormat(Hb, Qb, Sb),
          fb = this._getInternalFormat(Qb),
          mb = this._getWebGLTextureType(Hb);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, bb, !0), this._unpackFlipY(void 0 === Yb || !!Yb), this._doNotHandleContextLost || (bb._bufferView = Lb, bb.format = Qb, bb.type = Hb, bb.invertY = Yb, bb._compression = Vb), bb.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Vb && Lb ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[Vb], bb.width, bb.height, 0, Lb) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, rb, bb.width, bb.height, 0, fb, mb, Lb), bb.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), bb.isReady = !0
      }, Vb.ThinEngine.prototype.createRawTexture = function(bb, Lb, Qb, Yb, Vb, Hb, rb) {
        let fb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Ab = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Fb = new Sb.e(this, 3);
        Fb.baseWidth = Lb, Fb.baseHeight = Qb, Fb.width = Lb, Fb.height = Qb, Fb.format = Yb, Fb.generateMipMaps = Vb, Fb.samplingMode = rb, Fb.invertY = Hb, Fb._compression = fb, Fb.type = mb, Fb._useSRGBBuffer = this._getUseSRGBBuffer(Ab, !Vb), this._doNotHandleContextLost || (Fb._bufferView = bb), this.updateRawTexture(Fb, bb, Yb, Hb, fb, mb, Fb._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, Fb, !0);
        const wb = this._getSamplingParameters(rb, Vb);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, wb.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, wb.min), Vb && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(Fb), Fb
      }, Vb.ThinEngine.prototype.createRawCubeTexture = function(bb, Lb, Qb, Yb, Vb, Hb, mb) {
        let Ab = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const Fb = this._gl,
          wb = new Sb.e(this, 8);
        wb.isCube = !0, wb.format = Qb, wb.type = Yb, this._doNotHandleContextLost || (wb._bufferViewArray = bb);
        const Xb = this._getWebGLTextureType(Yb);
        let Gb = this._getInternalFormat(Qb);
        Gb === Fb.RGB && (Gb = Fb.RGBA), Xb !== Fb.FLOAT || this._caps.textureFloatLinearFiltering ? Xb !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? Xb !== Fb.FLOAT || this._caps.textureFloatRender ? Xb !== Fb.HALF_FLOAT || this._caps.colorBufferFloat || (Vb = !1, rb.d.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (Vb = !1, rb.d.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (Vb = !1, mb = 1, rb.d.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (Vb = !1, mb = 1, rb.d.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const Tb = Lb,
          kb = Tb;
        wb.width = Tb, wb.height = kb, wb.invertY = Hb, wb._compression = Ab;
        if (!this.needPOTTextures || (0, fb.i)(wb.width) && (0, fb.i)(wb.height) || (Vb = !1), bb) this.updateRawCubeTexture(wb, bb, Qb, Yb, Hb, Ab);
        else {
          const bb = this._getRGBABufferInternalSizedFormat(Yb),
            Lb = 0;
          this._bindTextureDirectly(Fb.TEXTURE_CUBE_MAP, wb, !0);
          for (let Qb = 0; Qb < 6; Qb++) Ab ? Fb.compressedTexImage2D(Fb.TEXTURE_CUBE_MAP_POSITIVE_X + Qb, Lb, this.getCaps().s3tc[Ab], wb.width, wb.height, 0, void 0) : Fb.texImage2D(Fb.TEXTURE_CUBE_MAP_POSITIVE_X + Qb, Lb, bb, wb.width, wb.height, 0, Gb, Xb, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, wb, !0), bb && Vb && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const ib = this._getSamplingParameters(mb, Vb);
        return Fb.texParameteri(Fb.TEXTURE_CUBE_MAP, Fb.TEXTURE_MAG_FILTER, ib.mag), Fb.texParameteri(Fb.TEXTURE_CUBE_MAP, Fb.TEXTURE_MIN_FILTER, ib.min), Fb.texParameteri(Fb.TEXTURE_CUBE_MAP, Fb.TEXTURE_WRAP_S, Fb.CLAMP_TO_EDGE), Fb.texParameteri(Fb.TEXTURE_CUBE_MAP, Fb.TEXTURE_WRAP_T, Fb.CLAMP_TO_EDGE), this._bindTextureDirectly(Fb.TEXTURE_CUBE_MAP, null), wb.generateMipMaps = Vb, wb.samplingMode = mb, wb.isReady = !0, wb
      }, Vb.ThinEngine.prototype.updateRawCubeTexture = function(Lb, Qb, Yb, Vb, Hb) {
        let Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        Lb._bufferViewArray = Qb, Lb.format = Yb, Lb.type = Vb, Lb.invertY = Hb, Lb._compression = Sb;
        const mb = this._gl,
          Ab = this._getWebGLTextureType(Vb);
        let Fb = this._getInternalFormat(Yb);
        const wb = this._getRGBABufferInternalSizedFormat(Vb);
        let Xb = !1;
        Fb === mb.RGB && (Fb = mb.RGBA, Xb = !0), this._bindTextureDirectly(mb.TEXTURE_CUBE_MAP, Lb, !0), this._unpackFlipY(void 0 === Hb || !!Hb), Lb.width % 4 !== 0 && mb.pixelStorei(mb.UNPACK_ALIGNMENT, 1);
        for (let fb = 0; fb < 6; fb++) {
          let Yb = Qb[fb];
          Sb ? mb.compressedTexImage2D(mb.TEXTURE_CUBE_MAP_POSITIVE_X + fb, rb, this.getCaps().s3tc[Sb], Lb.width, Lb.height, 0, Yb) : (Xb && (Yb = bb(Yb, Lb.width, Lb.height, Vb)), mb.texImage2D(mb.TEXTURE_CUBE_MAP_POSITIVE_X + fb, rb, wb, Lb.width, Lb.height, 0, Fb, Ab, Yb))
        }(!this.needPOTTextures || (0, fb.i)(Lb.width) && (0, fb.i)(Lb.height)) && Lb.generateMipMaps && 0 === rb && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Lb.isReady = !0
      }, Vb.ThinEngine.prototype.createRawCubeTextureFromUrl = function(Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        let mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Ab = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Fb = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          wb = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Xb = this._gl,
          Gb = this.createRawCubeTexture(null, Yb, Vb, Hb, !Sb, wb, Fb, null);
        Qb?.addPendingData(Gb), Gb.url = Lb, Gb.isReady = !1, this._internalTexturesCache.push(Gb);
        const Tb = (bb, Lb) => {
            Qb?.removePendingData(Gb), Ab && Ab(bb ? bb.status + " " + bb.statusText : "Failed to parse texture data", Lb)
          },
          kb = async Lb => {
            if (!Gb._hardwareTexture) return;
            const Yb = rb(Lb);
            if (!Yb) return;
            const Sb = Yb instanceof Promise ? await Yb : Yb,
              Ab = Gb.width;
            if (fb) {
              const Lb = this._getWebGLTextureType(Hb);
              let Qb = this._getInternalFormat(Vb);
              const Yb = this._getRGBABufferInternalSizedFormat(Hb);
              let rb = !1;
              Qb === Xb.RGB && (Qb = Xb.RGBA, rb = !0), this._bindTextureDirectly(Xb.TEXTURE_CUBE_MAP, Gb, !0), this._unpackFlipY(!1);
              const mb = fb(Sb);
              for (let Vb = 0; Vb < mb.length; Vb++) {
                const Sb = Ab >> Vb;
                for (let fb = 0; fb < 6; fb++) {
                  let Ab = mb[Vb][fb];
                  rb && (Ab = bb(Ab, Sb, Sb, Hb)), Xb.texImage2D(fb, Vb, Yb, Sb, Sb, 0, Qb, Lb, Ab)
                }
              }
              this._bindTextureDirectly(Xb.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(Gb, Sb, Vb, Hb, wb);
            Gb.isReady = !0, Qb?.removePendingData(Gb), Gb.onLoadedObservable.notifyObservers(Gb), Gb.onLoadedObservable.clear(), mb && mb()
          };
        return this._loadFile(Lb, (bb => {
          kb(bb).catch((bb => {
            Tb(void 0, bb)
          }))
        }), void 0, Qb?.offlineProvider, !0, Tb), Gb
      }, Vb.ThinEngine.prototype.createRawTexture2DArray = Lb(!1), Vb.ThinEngine.prototype.createRawTexture3D = Lb(!0), Vb.ThinEngine.prototype.updateRawTexture2DArray = Qb(!1), Vb.ThinEngine.prototype.updateRawTexture3D = Qb(!0))
    }();
    var Ab = Qb(44060);
    let Fb = !1;
    Fb || (Fb = !0, Vb.ThinEngine.prototype._readTexturePixelsSync = function(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Sb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        mb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const Fb = this._gl;
      if (!Fb) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const bb = Fb.createFramebuffer();
        if (!bb) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = bb
      }
      Fb.bindFramebuffer(Fb.FRAMEBUFFER, this._dummyFramebuffer), Yb > -1 && (bb.is2DArray || bb.is3D) ? Fb.framebufferTextureLayer(Fb.FRAMEBUFFER, Fb.COLOR_ATTACHMENT0, bb._hardwareTexture?.underlyingResource, Vb, Yb) : Yb > -1 ? Fb.framebufferTexture2D(Fb.FRAMEBUFFER, Fb.COLOR_ATTACHMENT0, Fb.TEXTURE_CUBE_MAP_POSITIVE_X + Yb, bb._hardwareTexture?.underlyingResource, Vb) : Fb.framebufferTexture2D(Fb.FRAMEBUFFER, Fb.COLOR_ATTACHMENT0, Fb.TEXTURE_2D, bb._hardwareTexture?.underlyingResource, Vb);
      let wb = void 0 !== bb.type ? this._getWebGLTextureType(bb.type) : Fb.UNSIGNED_BYTE;
      return rb ? Hb || (Hb = (0, Ab.s)(bb.type, 4 * Lb * Qb)) : wb === Fb.UNSIGNED_BYTE ? (Hb || (Hb = new Uint8Array(4 * Lb * Qb)), wb = Fb.UNSIGNED_BYTE) : (Hb || (Hb = new Float32Array(4 * Lb * Qb)), wb = Fb.FLOAT), Sb && this.flushFramebuffer(), Fb.readPixels(fb, mb, Lb, Qb, Fb.RGBA, wb, Hb), Fb.bindFramebuffer(Fb.FRAMEBUFFER, this._currentFramebuffer), Hb
    }, Vb.ThinEngine.prototype._readTexturePixels = function(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Sb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        fb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        mb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb))
    }), (0, Qb(44163).e)();
    let wb = !1;
    wb || (wb = !0, Vb.ThinEngine.prototype._createDepthStencilCubeTexture = function(bb, Lb) {
      const Qb = new Sb.e(this, 12);
      if (Qb.isCube = !0, 1 === this.ST) return rb.d.Error("Depth cube texture is not supported by WebGL 1."), Qb;
      const Yb = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...Lb
        },
        Vb = this._gl;
      this._bindTextureDirectly(Vb.TEXTURE_CUBE_MAP, Qb, !0), this._setupDepthStencilTexture(Qb, bb, Yb.bilinearFiltering, Yb.comparisonFunction);
      for (let Hb = 0; Hb < 6; Hb++) Yb.generateStencil ? Vb.texImage2D(Vb.TEXTURE_CUBE_MAP_POSITIVE_X + Hb, 0, Vb.DEPTH24_STENCIL8, bb, bb, 0, Vb.DEPTH_STENCIL, Vb.UNSIGNED_INT_24_8, null) : Vb.texImage2D(Vb.TEXTURE_CUBE_MAP_POSITIVE_X + Hb, 0, Vb.DEPTH_COMPONENT24, bb, bb, 0, Vb.DEPTH_COMPONENT, Vb.UNSIGNED_INT, null);
      return this._bindTextureDirectly(Vb.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(Qb), Qb
    }, Vb.ThinEngine.prototype._setCubeMapTextureParams = function(bb, Lb, Qb) {
      const Yb = this._gl;
      Yb.texParameteri(Yb.TEXTURE_CUBE_MAP, Yb.TEXTURE_MAG_FILTER, Yb.LINEAR), Yb.texParameteri(Yb.TEXTURE_CUBE_MAP, Yb.TEXTURE_MIN_FILTER, Lb ? Yb.LINEAR_MIPMAP_LINEAR : Yb.LINEAR), Yb.texParameteri(Yb.TEXTURE_CUBE_MAP, Yb.TEXTURE_WRAP_S, Yb.CLAMP_TO_EDGE), Yb.texParameteri(Yb.TEXTURE_CUBE_MAP, Yb.TEXTURE_WRAP_T, Yb.CLAMP_TO_EDGE), bb.samplingMode = Lb ? 3 : 2, Lb && this.getCaps().textureMaxLevel && void 0 !== Qb && Qb > 0 && (Yb.texParameteri(Yb.TEXTURE_CUBE_MAP, Yb.TEXTURE_MAX_LEVEL, Qb), bb._maxLodLevel = Qb), this._bindTextureDirectly(Yb.TEXTURE_CUBE_MAP, null)
    }, Vb.ThinEngine.prototype.createCubeTexture = function(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Sb = arguments.length > 6 ? arguments[6] : void 0,
        mb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Ab = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Fb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        wb = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        Xb = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        Gb = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        Tb = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const kb = this._gl;
      return this.createCubeTextureBase(bb, Lb, Qb, !!Yb, Vb, Hb, Sb, mb, Ab, Fb, wb, Xb, (bb => this._bindTextureDirectly(kb.TEXTURE_CUBE_MAP, bb, !0)), ((bb, Lb) => {
        const Qb = this.needPOTTextures ? (0, fb.g)(Lb[0].width, this._caps.maxCubemapTextureSize) : Lb[0].width,
          Hb = Qb,
          mb = [kb.TEXTURE_CUBE_MAP_POSITIVE_X, kb.TEXTURE_CUBE_MAP_POSITIVE_Y, kb.TEXTURE_CUBE_MAP_POSITIVE_Z, kb.TEXTURE_CUBE_MAP_NEGATIVE_X, kb.TEXTURE_CUBE_MAP_NEGATIVE_Y, kb.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(kb.TEXTURE_CUBE_MAP, bb, !0), this._unpackFlipY(!1);
        const Ab = Sb ? this._getInternalFormat(Sb, bb._useSRGBBuffer) : bb._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : kb.RGBA;
        let Fb = Sb ? this._getInternalFormat(Sb) : kb.RGBA;
        bb._useSRGBBuffer && 1 === this.ST && (Fb = Ab);
        for (let Yb = 0; Yb < mb.length; Yb++)
          if (Lb[Yb].width !== Qb || Lb[Yb].height !== Hb) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void rb.d.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = Qb, this._workingCanvas.height = Hb, this._workingContext.drawImage(Lb[Yb], 0, 0, Lb[Yb].width, Lb[Yb].height, 0, 0, Qb, Hb), kb.texImage2D(mb[Yb], 0, Ab, Fb, kb.UNSIGNED_BYTE, this._workingCanvas)
          } else kb.texImage2D(mb[Yb], 0, Ab, Fb, kb.UNSIGNED_BYTE, Lb[Yb]);
        Yb || kb.generateMipmap(kb.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(bb, !Yb), bb.width = Qb, bb.height = Hb, bb.isReady = !0, Sb && (bb.format = Sb), bb.onLoadedObservable.notifyObservers(bb), bb.onLoadedObservable.clear(), Vb && Vb()
      }), !!Gb, Tb)
    }, Vb.ThinEngine.prototype.generateMipMapsForCubemap = function(bb) {
      let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (bb.generateMipMaps) {
        const Qb = this._gl;
        this._bindTextureDirectly(Qb.TEXTURE_CUBE_MAP, bb, !0), Qb.generateMipmap(Qb.TEXTURE_CUBE_MAP), Lb && this._bindTextureDirectly(Qb.TEXTURE_CUBE_MAP, null)
      }
    });
    Qb(44165);
    let Xb = !1;
    Xb || (Xb = !0, Vb.ThinEngine.prototype.setDepthStencilTexture = function(bb, Lb, Qb, Yb) {
      void 0 !== bb && (Lb && (this._boundUniforms[bb] = Lb), Qb && Qb.depthStencilTexture ? this._setTexture(bb, Qb, !1, !0, Yb) : this._setTexture(bb, null, void 0, void 0, Yb))
    });
    let Gb = !1;
    Gb || (Gb = !0, Vb.ThinEngine.prototype.createRenderTargetCubeTexture = function(bb, Lb) {
      const Qb = this._createHardwareRenderTargetWrapper(!1, !0, bb),
        Yb = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...Lb
        };
      Yb.generateStencilBuffer = Yb.generateDepthBuffer && Yb.generateStencilBuffer, (1 !== Yb.type || this._caps.textureFloatLinearFiltering) && (2 !== Yb.type || this._caps.textureHalfFloatLinearFiltering) || (Yb.samplingMode = 1);
      const Vb = this._gl,
        Hb = new Sb.e(this, 5);
      this._bindTextureDirectly(Vb.TEXTURE_CUBE_MAP, Hb, !0);
      const fb = this._getSamplingParameters(Yb.samplingMode, Yb.generateMipMaps);
      1 !== Yb.type || this._caps.textureFloat || (Yb.type = 0, rb.d.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), Vb.texParameteri(Vb.TEXTURE_CUBE_MAP, Vb.TEXTURE_MAG_FILTER, fb.mag), Vb.texParameteri(Vb.TEXTURE_CUBE_MAP, Vb.TEXTURE_MIN_FILTER, fb.min), Vb.texParameteri(Vb.TEXTURE_CUBE_MAP, Vb.TEXTURE_WRAP_S, Vb.CLAMP_TO_EDGE), Vb.texParameteri(Vb.TEXTURE_CUBE_MAP, Vb.TEXTURE_WRAP_T, Vb.CLAMP_TO_EDGE);
      for (let Sb = 0; Sb < 6; Sb++) Vb.texImage2D(Vb.TEXTURE_CUBE_MAP_POSITIVE_X + Sb, 0, this._getRGBABufferInternalSizedFormat(Yb.type, Yb.format), bb, bb, 0, this._getInternalFormat(Yb.format), this._getWebGLTextureType(Yb.type), null);
      const mb = Vb.createFramebuffer();
      return this._bindUnboundFramebuffer(mb), Qb._depthStencilBuffer = this._setupFramebufferDepthAttachments(Yb.generateStencilBuffer, Yb.generateDepthBuffer, bb, bb), Yb.generateMipMaps && Vb.generateMipmap(Vb.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Vb.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), Qb._framebuffer = mb, Qb._generateDepthBuffer = Yb.generateDepthBuffer, Qb._generateStencilBuffer = Yb.generateStencilBuffer, Hb.width = bb, Hb.height = bb, Hb.isReady = !0, Hb.isCube = !0, Hb.samples = 1, Hb.generateMipMaps = Yb.generateMipMaps, Hb.samplingMode = Yb.samplingMode, Hb.type = Yb.type, Hb.format = Yb.format, this._internalTexturesCache.push(Hb), Qb.setTextures(Hb), Qb
    });
    var Tb = Qb(44178),
      kb = Qb(44180);
    let ib = !1;
    ib || (ib = !0, Vb.ThinEngine.prototype.createPrefilteredCubeTexture = function(bb, Lb, Yb, Vb) {
      let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        fb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        mb = arguments.length > 6 ? arguments[6] : void 0,
        Ab = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Fb = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        wb = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(bb, Lb, null, !1, (async bb => {
        if (!bb) return void(Hb && Hb(null));
        const fb = bb.texture;
        if (Fb ? bb.info.sphericalPolynomial && (fb._sphericalPolynomial = bb.info.sphericalPolynomial) : fb._sphericalPolynomial = fb._sphericalPolynomial ?? new Tb.h, fb._source = 9, this.getCaps().textureLOD) return void(Hb && Hb(fb));
        const mb = this._gl,
          Ab = bb.width;
        if (!Ab) return;
        const {
          DDSTools: wb
        } = await Qb.e(666).then((() => Qb(57390))), Xb = [];
        for (let Qb = 0; Qb < 3; Qb++) {
          const Hb = 1 - Qb / 2,
            Fb = Vb,
            Gb = Math.log2(Ab) * Yb + Vb,
            Tb = Fb + (Gb - Fb) * Hb,
            ib = Math.round(Math.min(Math.max(Tb, 0), Gb)),
            ab = new Sb.e(this, 2);
          if (ab.type = fb.type, ab.format = fb.format, ab.width = Math.pow(2, Math.max(Math.log2(Ab) - ib, 0)), ab.height = ab.width, ab.isCube = !0, ab._cachedWrapU = 0, ab._cachedWrapV = 0, this._bindTextureDirectly(mb.TEXTURE_CUBE_MAP, ab, !0), ab.samplingMode = 2, mb.texParameteri(mb.TEXTURE_CUBE_MAP, mb.TEXTURE_MAG_FILTER, mb.LINEAR), mb.texParameteri(mb.TEXTURE_CUBE_MAP, mb.TEXTURE_MIN_FILTER, mb.LINEAR), mb.texParameteri(mb.TEXTURE_CUBE_MAP, mb.TEXTURE_WRAP_S, mb.CLAMP_TO_EDGE), mb.texParameteri(mb.TEXTURE_CUBE_MAP, mb.TEXTURE_WRAP_T, mb.CLAMP_TO_EDGE), bb.isDDS) {
            const Lb = bb.info,
              Qb = bb.data;
            this._unpackFlipY(Lb.isCompressed), wb.UploadDDSLevels(this, ab, Qb, Lb, !0, 6, ib)
          } else rb.d.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(mb.TEXTURE_CUBE_MAP, null);
          const lb = new kb.e(Lb);
          lb._isCube = !0, lb._texture = ab, ab.isReady = !0, Xb.push(lb)
        }
        fb._lodTextureHigh = Xb[2], fb._lodTextureMid = Xb[1], fb._lodTextureLow = Xb[0], Hb && Hb(fb)
      }), fb, mb, Ab, Fb, Yb, Vb, null, void 0, !1, wb)
    });
    var ab = Qb(44105);
    let lb = !1;
    lb || (lb = !0, Vb.ThinEngine.prototype.createUniformBuffer = function(bb, Lb) {
      const Qb = this._gl.createBuffer();
      if (!Qb) throw new Error("Unable to create uniform buffer");
      const Yb = new ab.e(Qb);
      return this.bindUniformBuffer(Yb), bb instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, bb, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(bb), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), Yb.references = 1, Yb
    }, Vb.ThinEngine.prototype.createDynamicUniformBuffer = function(bb, Lb) {
      const Qb = this._gl.createBuffer();
      if (!Qb) throw new Error("Unable to create dynamic uniform buffer");
      const Yb = new ab.e(Qb);
      return this.bindUniformBuffer(Yb), bb instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, bb, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(bb), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), Yb.references = 1, Yb
    }, Vb.ThinEngine.prototype.updateUniformBuffer = function(bb, Lb, Qb, Yb) {
      this.bindUniformBuffer(bb), void 0 === Qb && (Qb = 0), void 0 === Yb ? Lb instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, Qb, Lb) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, Qb, new Float32Array(Lb)) : Lb instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, Lb.subarray(Qb, Qb + Yb)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(Lb).subarray(Qb, Qb + Yb)), this.bindUniformBuffer(null)
    }, Vb.ThinEngine.prototype.bindUniformBuffer = function(bb) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, bb ? bb.underlyingResource : null)
    }, Vb.ThinEngine.prototype.bindUniformBufferBase = function(bb, Lb, Qb) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, Lb, bb ? bb.underlyingResource : null)
    }, Vb.ThinEngine.prototype.bindUniformBlock = function(bb, Lb, Qb) {
      const Yb = bb.program,
        Vb = this._gl.getUniformBlockIndex(Yb, Lb);
      4294967295 !== Vb && this._gl.uniformBlockBinding(Yb, Vb, Qb)
    });
    var Nb = Qb(44044),
      sb = Qb(44085);
    let xb = !1;
    xb || (xb = !0, sb.e.prototype.displayLoadingUI = function() {
      if (!(0, Nb.g)()) return;
      const bb = this.loadingScreen;
      bb && bb.displayLoadingUI()
    }, sb.e.prototype.hideLoadingUI = function() {
      if (!(0, Nb.g)()) return;
      const bb = this._loadingScreen;
      bb && bb.hideLoadingUI()
    }, Object.defineProperty(sb.e.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = sb.e.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(bb) {
        this._loadingScreen = bb
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(sb.e.prototype, "loadingUIText", {
      set: function(bb) {
        this.loadingScreen.loadingUIText = bb
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(sb.e.prototype, "loadingUIBackgroundColor", {
      set: function(bb) {
        this.loadingScreen.loadingUIBackgroundColor = bb
      },
      enumerable: !0,
      configurable: !0
    })), (0, Qb(44143).d)();
    let zb = !1;
    zb || (zb = !0, sb.e.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, sb.e.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, sb.e.prototype.setDepthFunction = function(bb) {
      this._depthCullingState.depthFunc = bb
    }, sb.e.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, sb.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, sb.e.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, sb.e.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, sb.e.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, sb.e.prototype.setDepthWrite = function(bb) {
      this._depthCullingState.depthMask = bb
    }, sb.e.prototype.setAlphaConstants = function(bb, Lb, Qb, Yb) {
      this._alphaState.setAlphaBlendConstants(bb, Lb, Qb, Yb)
    }, sb.e.prototype.getAlphaMode = function() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[bb]
    }, sb.e.prototype.getAlphaEquation = function() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[bb]
    });
    let Pb = !1;
    Pb || (Pb = !0, sb.e.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, sb.e.prototype.setStencilBuffer = function(bb) {
      this._stencilState.stencilTest = bb
    }, sb.e.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, sb.e.prototype.setStencilMask = function(bb) {
      this._stencilState.stencilMask = bb
    }, sb.e.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, sb.e.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, sb.e.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, sb.e.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, sb.e.prototype.setStencilFunction = function(bb) {
      this._stencilState.stencilFunc = bb
    }, sb.e.prototype.setStencilBackFunction = function(bb) {
      this._stencilState.stencilBackFunc = bb
    }, sb.e.prototype.setStencilFunctionReference = function(bb) {
      this._stencilState.stencilFuncRef = bb
    }, sb.e.prototype.setStencilFunctionMask = function(bb) {
      this._stencilState.stencilFuncMask = bb
    }, sb.e.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, sb.e.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, sb.e.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, sb.e.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, sb.e.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, sb.e.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, sb.e.prototype.setStencilOperationFail = function(bb) {
      this._stencilState.stencilOpStencilFail = bb
    }, sb.e.prototype.setStencilBackOperationFail = function(bb) {
      this._stencilState.stencilBackOpStencilFail = bb
    }, sb.e.prototype.setStencilOperationDepthFail = function(bb) {
      this._stencilState.stencilOpDepthFail = bb
    }, sb.e.prototype.setStencilBackOperationDepthFail = function(bb) {
      this._stencilState.stencilBackOpDepthFail = bb
    }, sb.e.prototype.setStencilOperationPass = function(bb) {
      this._stencilState.stencilOpStencilDepthPass = bb
    }, sb.e.prototype.setStencilBackOperationPass = function(bb) {
      this._stencilState.stencilBackOpStencilDepthPass = bb
    }, sb.e.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, sb.e.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    Qb(44217);
    let gb = !1;
    gb || (gb = !0, sb.e.prototype.createDepthStencilTexture = function(bb, Lb, Qb) {
      if (Lb.isCube) {
        const Qb = bb.width || bb;
        return this._createDepthStencilCubeTexture(Qb, Lb)
      }
      return this._createDepthStencilTexture(bb, Lb, Qb)
    });
    Qb(44220), Qb(44262);
    let Jb = !1;
    Jb || (Jb = !0, Vb.ThinEngine.prototype.enableScissor = function(bb, Lb, Qb, Yb) {
      const Vb = this._gl;
      Vb.enable(Vb.SCISSOR_TEST), Vb.scissor(bb, Lb, Qb, Yb)
    }, Vb.ThinEngine.prototype.disableScissor = function() {
      const bb = this._gl;
      bb.disable(bb.SCISSOR_TEST)
    })
  },
  44001: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => sb
    });
    var Yb = Qb(44007),
      Vb = Qb(40647),
      Hb = Qb(44018),
      Sb = Qb(44091);
    class rb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new fb(bb)
      }
      sampleFrame() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.b.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const Lb = bb - this._lastFrameTimeMs;
            this._rollingFrameTime.add(Lb)
          }
          this._lastFrameTimeMs = bb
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
        const bb = this._rollingFrameTime.history(0);
        return 0 === bb ? 0 : 1e3 / bb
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
    class fb {
      constructor(bb) {
        this._samples = new Array(bb), this.reset()
      }
      add(bb) {
        let Lb;
        if (this.isSaturated()) {
          const bb = this._samples[this._pos];
          Lb = bb - this.average, this.average -= Lb / (this._sampleCount - 1), this._m2 -= Lb * (bb - this.average)
        } else this._sampleCount++;
        Lb = bb - this.average, this.average += Lb / this._sampleCount, this._m2 += Lb * (bb - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = bb, this._pos++, this._pos %= this._samples.length
      }
      history(bb) {
        if (bb >= this._sampleCount || bb >= this._samples.length) return 0;
        const Lb = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(Lb - bb)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(bb) {
        const Lb = this._samples.length;
        return (bb % Lb + Lb) % Lb
      }
    }
    var mb = Qb(44105),
      Ab = Qb(42366),
      Fb = Qb(44123),
      wb = Qb(44085),
      Xb = Qb(44044);

    function Gb(bb) {
      const Lb = function(bb) {
        if (!(0, Xb.e)() || !document.body) return null;
        const Lb = document.createElement("span");
        Lb.textContent = "Hg", Lb.style.font = bb;
        const Qb = document.createElement("div");
        Qb.style.display = "inline-block", Qb.style.width = "1px", Qb.style.height = "0px", Qb.style.verticalAlign = "bottom";
        const Yb = document.createElement("div");
        let Vb, Hb;
        Yb.style.whiteSpace = "nowrap", Yb.appendChild(Lb), Yb.appendChild(Qb), document.body.appendChild(Yb);
        try {
          Hb = Qb.getBoundingClientRect().top - Lb.getBoundingClientRect().top, Qb.style.verticalAlign = "baseline", Vb = Qb.getBoundingClientRect().top - Lb.getBoundingClientRect().top
        } finally {
          document.body.removeChild(Yb)
        }
        const Sb = {
          ascent: Vb,
          height: Hb,
          descent: Hb - Vb
        };
        return Tb(Sb) ? Sb : null
      }(bb);
      if (Lb) return Lb;
      const Qb = function(bb) {
        let Lb = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? Lb = new OffscreenCanvas(64, 64) : (0, Xb.e)() && "function" === typeof document.createElement && (Lb = document.createElement("canvas"), Lb.width = 64, Lb.height = 64);
          const Qb = Lb?.getContext("2d");
          if (!Qb) return null;
          Qb.font = bb;
          const Yb = Qb.measureText("Hg"),
            Vb = Number(Yb.actualBoundingBoxAscent ?? Yb.fontBoundingBoxAscent),
            Hb = Number(Yb.actualBoundingBoxDescent ?? Yb.fontBoundingBoxDescent),
            Sb = {
              ascent: Vb,
              height: Vb + Hb,
              descent: Hb
            };
          return Tb(Sb) ? Sb : null
        } catch {
          return null
        } finally {
          const bb = Lb;
          "function" === typeof bb?.dispose && bb.dispose()
        }
      }(bb);
      return Qb || function(bb) {
        const Lb = Math.max(1, function(bb) {
            const Lb = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(bb || ""));
            return Lb ? Number(Lb[1]) : 16
          }(bb)),
          Qb = .8 * Lb,
          Yb = .2 * Lb;
        return {
          ascent: Qb,
          height: Qb + Yb,
          descent: Yb
        }
      }(bb)
    }

    function Tb(bb) {
      return Number.isFinite(bb.ascent) && Number.isFinite(bb.height) && Number.isFinite(bb.descent) && bb.height > 0
    }

    function kb(bb) {
      if (bb.requestPointerLock) {
        const Lb = bb.requestPointerLock();
        Lb instanceof Promise ? Lb.then((() => {
          bb.focus()
        })).catch((() => {})) : bb.focus()
      }
    }
    var ib = Qb(44137),
      ab = Qb(44076),
      lb = Qb(44143),
      Nb = Qb(44147);
    class sb extends Hb.ThinEngine {
      static get NpmPackage() {
        return wb.e.NpmPackage
      }
      static get Version() {
        return wb.e.Version
      }
      static get Instances() {
        return Vb.e.Instances
      }
      static get LastCreatedEngine() {
        return Vb.e.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return Vb.e.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(bb) {
        return wb.e.DefaultLoadingScreenFactory(bb)
      }
      get _supportsHardwareTextureRescaling() {
        return !!sb._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, lb.d)(), (0, Nb.b)(), super(bb, Lb, Qb, Yb), this._performanceMonitor = new rb, this._drawCalls = new ib.e, bb && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(bb) {
        super._sharedInit(bb),
          function(bb, Lb, Qb) {
            bb._onCanvasFocus = () => {
              bb.onCanvasFocusObservable.notifyObservers(bb)
            }, bb._onCanvasBlur = () => {
              bb.onCanvasBlurObservable.notifyObservers(bb)
            }, bb._onCanvasContextMenu = Lb => {
              bb.disableContextMenu && Lb.preventDefault()
            }, Lb.addEventListener("focus", bb._onCanvasFocus), Lb.addEventListener("blur", bb._onCanvasBlur), Lb.addEventListener("contextmenu", bb._onCanvasContextMenu), bb._onBlur = () => {
              bb.disablePerformanceMonitorInBackground && bb.performanceMonitor.disable(), bb._windowIsBackground = !0
            }, bb._onFocus = () => {
              bb.disablePerformanceMonitorInBackground && bb.performanceMonitor.enable(), bb._windowIsBackground = !1
            }, bb._onCanvasPointerOut = Qb => {
              document.elementFromPoint(Qb.clientX, Qb.clientY) !== Lb && bb.onCanvasPointerOutObservable.notifyObservers(Qb)
            };
            const Yb = bb.getHostWindow();
            Yb && "function" === typeof Yb.addEventListener && (Yb.addEventListener("blur", bb._onBlur), Yb.addEventListener("focus", bb._onFocus)), Lb.addEventListener("pointerout", bb._onCanvasPointerOut), Qb.doNotHandleTouchAction || function(bb) {
              bb && bb.setAttribute && (bb.setAttribute("touch-action", "none"), bb.style.touchAction = "none", bb.style.webkitTapHighlightColor = "transparent")
            }(Lb), !wb.e.audioEngine && Qb.audioEngine && wb.e.AudioEngineFactory && (wb.e.audioEngine = wb.e.AudioEngineFactory(bb.getRenderingCanvas(), bb.getAudioContext(), bb.getAudioDestination())), (0, Xb.e)() && (bb._onFullscreenChange = () => {
              bb.isFullscreen = !!document.fullscreenElement, bb.isFullscreen && bb._pointerLockRequested && Lb && kb(Lb)
            }, document.addEventListener("fullscreenchange", bb._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", bb._onFullscreenChange, !1), bb._onPointerLockChange = () => {
              bb.isPointerLock = document.pointerLockElement === Lb
            }, document.addEventListener("pointerlockchange", bb._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", bb._onPointerLockChange, !1)), bb.enableOfflineSupport = void 0 !== wb.e.OfflineProviderFactory, bb._deterministicLockstep = !!Qb.deterministicLockstep, bb._lockstepMaxSteps = Qb.lockstepMaxSteps || 0, bb._timeStep = Qb.timeStep || 1 / 60
          }(this, bb, this._creationOptions)
      }
      resizeImageBitmap(bb, Lb, Qb) {
        return function(bb, Lb, Qb, Yb) {
          const Vb = bb.createCanvas(Qb, Yb).getContext("2d");
          if (!Vb) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return Vb.drawImage(Lb, 0, 0), Vb.getImageData(0, 0, Qb, Yb).data
        }(this, bb, Lb, Qb)
      }
      async _createImageBitmapFromSource(bb, Lb) {
        return await async function(bb, Lb, Qb) {
          return await new Promise(((Yb, Vb) => {
            const Hb = new Image;
            Hb.onload = () => {
              Hb.decode().then((() => {
                bb.createImageBitmap(Hb, Qb).then((bb => {
                  Yb(bb)
                }))
              }))
            }, Hb.onerror = () => {
              Vb(`Error loading image ${Hb.src}`)
            }, Hb.src = Lb
          }))
        }(this, bb, Lb)
      }
      switchFullscreen(bb) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(bb)
      }
      enterFullscreen(bb) {
        this.isFullscreen || (this._pointerLockRequested = bb, this._renderingCanvas && function(bb) {
          const Lb = bb.requestFullscreen || bb.webkitRequestFullscreen;
          Lb && Lb.call(bb)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const bb = document;
          document.exitFullscreen ? document.exitFullscreen() : bb.webkitCancelFullScreen && bb.webkitCancelFullScreen()
        }()
      }
      setDitheringState(bb) {
        bb ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(bb) {
        bb ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(bb, Lb, Qb, Yb) {
        const Vb = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(bb, Lb, Qb, Yb), Vb
      }
      scissorClear(bb, Lb, Qb, Yb, Vb) {
        this.enableScissor(bb, Lb, Qb, Yb), this.clear(Vb, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(bb) {
        const Lb = this._gl.getAttachedShaders(bb);
        return Lb ? this._gl.getShaderSource(Lb[0]) : null
      }
      getFragmentShaderSource(bb) {
        const Lb = this._gl.getAttachedShaders(bb);
        return Lb ? this._gl.getShaderSource(Lb[1]) : null
      }
      set framebufferDimensionsObject(bb) {
        this._framebufferDimensionsObject = bb, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const bb of this.scenes) bb.resetCachedMaterial(), bb._rebuildGeometries();
        for (const bb of this._virtualScenes) bb.resetCachedMaterial(), bb._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(bb) {
        return Gb(bb)
      }
      enterPointerlock() {
        this._renderingCanvas && kb(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      WE() {
        this._measureFps(), super.WE()
      }
      _deletePipelineContext(bb) {
        const Lb = bb;
        Lb && Lb.program && Lb.transformFeedback && (this.deleteTransformFeedback(Lb.transformFeedback), Lb.transformFeedback = null), super._deletePipelineContext(bb)
      }
      createShaderProgram(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        Vb = Vb || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const Sb = super.createShaderProgram(bb, Lb, Qb, Yb, Vb, Hb);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), Sb
      }
      _createShaderProgram(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Hb = Yb.createProgram();
        if (bb.program = Hb, !Hb) throw new Error("Unable to create program");
        if (Yb.attachShader(Hb, Lb), Yb.attachShader(Hb, Qb), this.ST > 1 && Vb) {
          const Lb = this.createTransformFeedback();
          this.bindTransformFeedback(Lb), this.setTranformFeedbackVaryings(Hb, Vb), bb.transformFeedback = Lb
        }
        return Yb.linkProgram(Hb), this.ST > 1 && Vb && this.bindTransformFeedback(null), bb.context = Yb, bb.vertexShader = Lb, bb.fragmentShader = Qb, bb.isParallelCompiled || this._finalizePipelineContext(bb), Hb
      }
      _releaseTexture(bb) {
        super._releaseTexture(bb)
      }
      _releaseRenderTargetWrapper(bb) {
        super._releaseRenderTargetWrapper(bb);
        for (const Lb of this.scenes) {
          for (const Qb of Lb.postProcesses) Qb._outputTexture === bb && (Qb._outputTexture = null);
          for (const Qb of Lb.cameras)
            for (const Lb of Qb._postProcesses) Lb && Lb._outputTexture === bb && (Lb._outputTexture = null)
        }
      }
      _rescaleTexture(bb, Lb, Qb, Yb, Vb) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const Hb = this.createRenderTargetTexture({
          width: Lb.width,
          height: Lb.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && sb._RescalePostProcessFactory && (this._rescalePostProcess = sb._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const Sb = () => {
              this._rescalePostProcess.onApply = function(Lb) {
                Lb._bindTexture("textureSampler", bb)
              };
              let Sb = Qb;
              Sb || (Sb = this.scenes[this.scenes.length - 1]), Sb.postProcessManager.directRender([this._rescalePostProcess], Hb, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, Lb, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, Yb, 0, 0, Lb.width, Lb.height, 0), this.unBindFramebuffer(Hb), Hb.dispose(), Vb && Vb()
            },
            rb = this._rescalePostProcess.getEffect();
          rb ? rb.executeWhenCompiled(Sb) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((bb => {
            bb.executeWhenCompiled(Sb)
          }))
        }
      }
      wrapWebGLTexture(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Sb = new Fb.b(bb, this._gl),
          rb = new Yb.e(this, 15, !0);
        return rb._hardwareTexture = Sb, rb.baseWidth = Vb, rb.baseHeight = Hb, rb.width = Vb, rb.height = Hb, rb.isReady = !0, rb.useMipMaps = Lb, this.updateTextureSamplingMode(Qb, rb), rb
      }
      updateWrappedWebGLTexture(bb, Lb) {
        if (15 !== bb.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const Yb of this._renderTargetWrapperCache)
          if (Yb.textures?.includes(bb)) {
            if (Yb.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (Yb._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } bb._hardwareTexture = new Fb.b(Lb, this._gl), bb.isReady = !0, bb._cachedCoordinatesMode = null, bb._cachedWrapU = null, bb._cachedWrapV = null, bb._cachedWrapR = null, bb._cachedAnisotropicFilteringLevel = null;
        for (const Yb in this._boundTexturesCache) this._boundTexturesCache[Yb] === bb && (this._boundTexturesCache[Yb] = null);
        this.updateTextureSamplingMode(bb.samplingMode, bb);
        const Qb = this._gl;
        for (const Yb of this._renderTargetWrapperCache) {
          if (Yb.texture !== bb) continue;
          const Vb = Yb,
            Hb = Yb.samples,
            Sb = Hb > 1;
          Vb._framebuffer && Qb.deleteFramebuffer(Vb._framebuffer), !Sb && Vb._depthStencilBuffer && (Qb.deleteRenderbuffer(Vb._depthStencilBuffer), Vb._depthStencilBuffer = null);
          const rb = this._currentFramebuffer,
            fb = Qb.createFramebuffer();
          this._bindUnboundFramebuffer(fb), Qb.framebufferTexture2D(Qb.FRAMEBUFFER, Qb.COLOR_ATTACHMENT0, Qb.TEXTURE_2D, Lb, 0), Sb || (Vb._depthStencilBuffer = this._setupFramebufferDepthAttachments(Yb._generateStencilBuffer, Yb._generateDepthBuffer, Yb.width, Yb.height)), this._bindUnboundFramebuffer(rb), Vb._framebuffer = fb, Sb && (Yb._samples = 1, this.updateRenderTargetTextureSampleCount(Vb, Hb))
        }
      }
      _uploadImageToTexture(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Vb = this._gl,
          Hb = this._getWebGLTextureType(bb.type),
          Sb = this._getInternalFormat(bb.format),
          rb = this._getRGBABufferInternalSizedFormat(bb.type, Sb),
          fb = bb.isCube ? Vb.TEXTURE_CUBE_MAP : Vb.TEXTURE_2D;
        this._bindTextureDirectly(fb, bb, !0), this._unpackFlipY(bb.invertY);
        let mb = Vb.TEXTURE_2D;
        bb.isCube && (mb = Vb.TEXTURE_CUBE_MAP_POSITIVE_X + Qb), Vb.texImage2D(mb, Yb, rb, Sb, Hb, Lb), this._bindTextureDirectly(fb, null, !0)
      }
      updateTextureComparisonFunction(bb, Lb) {
        if (1 === this.ST) return void Ab.d.Error("WebGL 1 does not support texture comparison.");
        const Qb = this._gl;
        bb.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, bb, !0), 0 === Lb ? (Qb.texParameteri(Qb.TEXTURE_CUBE_MAP, Qb.TEXTURE_COMPARE_FUNC, 515), Qb.texParameteri(Qb.TEXTURE_CUBE_MAP, Qb.TEXTURE_COMPARE_MODE, Qb.NONE)) : (Qb.texParameteri(Qb.TEXTURE_CUBE_MAP, Qb.TEXTURE_COMPARE_FUNC, Lb), Qb.texParameteri(Qb.TEXTURE_CUBE_MAP, Qb.TEXTURE_COMPARE_MODE, Qb.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, bb, !0), 0 === Lb ? (Qb.texParameteri(Qb.TEXTURE_2D, Qb.TEXTURE_COMPARE_FUNC, 515), Qb.texParameteri(Qb.TEXTURE_2D, Qb.TEXTURE_COMPARE_MODE, Qb.NONE)) : (Qb.texParameteri(Qb.TEXTURE_2D, Qb.TEXTURE_COMPARE_FUNC, Lb), Qb.texParameteri(Qb.TEXTURE_2D, Qb.TEXTURE_COMPARE_MODE, Qb.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), bb._comparisonFunction = Lb
      }
      createInstancesBuffer(bb) {
        const Lb = this._gl.createBuffer();
        if (!Lb) throw new Error("Unable to create instance buffer");
        const Qb = new mb.e(Lb);
        return Qb.capacity = bb, this.bindArrayBuffer(Qb), this._gl.bufferData(this._gl.ARRAY_BUFFER, bb, this._gl.DYNAMIC_DRAW), Qb.references = 1, Qb
      }
      deleteInstancesBuffer(bb) {
        this._gl.deleteBuffer(bb)
      }
      async _clientWaitAsync(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const Yb = this._gl;
        return await new Promise(((Vb, Hb) => {
          (0, ab.f)((() => {
            const Qb = Yb.clientWaitSync(bb, Lb, 0);
            if (Qb == Yb.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return Qb != Yb.TIMEOUT_EXPIRED
          }), Vb, Hb, Qb)
        }))
      }
      _readPixelsAsync(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const rb = this._gl,
          fb = rb.createBuffer();
        rb.bindBuffer(rb.PIXEL_PACK_BUFFER, fb), rb.bufferData(rb.PIXEL_PACK_BUFFER, Sb.byteLength, rb.STREAM_READ), rb.readPixels(bb, Lb, Qb, Yb, Vb, Hb, 0), rb.bindBuffer(rb.PIXEL_PACK_BUFFER, null);
        const mb = rb.fenceSync(rb.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return mb ? (rb.flush(), this._clientWaitAsync(mb, 0, 10).then((() => (rb.deleteSync(mb), rb.bindBuffer(rb.PIXEL_PACK_BUFFER, fb), rb.getBufferSubData(rb.PIXEL_PACK_BUFFER, 0, Sb), rb.bindBuffer(rb.PIXEL_PACK_BUFFER, null), rb.deleteBuffer(fb), Sb)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(bb, Lb) {
            1 === Vb.e.Instances.length && wb.e.audioEngine && (wb.e.audioEngine.dispose(), wb.e.audioEngine = null);
            const Qb = bb.getHostWindow();
            Qb && "function" === typeof Qb.removeEventListener && (Qb.removeEventListener("blur", bb._onBlur), Qb.removeEventListener("focus", bb._onFocus)), Lb && (Lb.removeEventListener("focus", bb._onCanvasFocus), Lb.removeEventListener("blur", bb._onCanvasBlur), Lb.removeEventListener("pointerout", bb._onCanvasPointerOut), Lb.removeEventListener("contextmenu", bb._onCanvasContextMenu)), (0, Xb.e)() && (document.removeEventListener("fullscreenchange", bb._onFullscreenChange), document.removeEventListener("mozfullscreenchange", bb._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", bb._onFullscreenChange), document.removeEventListener("msfullscreenchange", bb._onFullscreenChange), document.removeEventListener("pointerlockchange", bb._onPointerLockChange), document.removeEventListener("mspointerlockchange", bb._onPointerLockChange), document.removeEventListener("mozpointerlockchange", bb._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", bb._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    sb.ALPHA_DISABLE = 0, sb.ALPHA_ADD = 1, sb.ALPHA_COMBINE = 2, sb.ALPHA_SUBTRACT = 3, sb.ALPHA_MULTIPLY = 4, sb.ALPHA_MAXIMIZED = 5, sb.ALPHA_ONEONE = 6, sb.ALPHA_PREMULTIPLIED = 7, sb.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, sb.ALPHA_INTERPOLATE = 9, sb.ALPHA_SCREENMODE = 10, sb.DELAYLOADSTATE_NONE = 0, sb.DELAYLOADSTATE_LOADED = 1, sb.DELAYLOADSTATE_LOADING = 2, sb.DELAYLOADSTATE_NOTLOADED = 4, sb.NEVER = 512, sb.ALWAYS = 519, sb.LESS = 513, sb.EQUAL = 514, sb.LEQUAL = 515, sb.GREATER = 516, sb.GEQUAL = 518, sb.NOTEQUAL = 517, sb.KEEP = 7680, sb.REPLACE = 7681, sb.INCR = 7682, sb.DECR = 7683, sb.INVERT = 5386, sb.INCR_WRAP = 34055, sb.DECR_WRAP = 34056, sb.TEXTURE_CLAMP_ADDRESSMODE = 0, sb.TEXTURE_WRAP_ADDRESSMODE = 1, sb.TEXTURE_MIRROR_ADDRESSMODE = 2, sb.TEXTUREFORMAT_ALPHA = 0, sb.TEXTUREFORMAT_LUMINANCE = 1, sb.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, sb.TEXTUREFORMAT_RGB = 4, sb.TEXTUREFORMAT_RGBA = 5, sb.TEXTUREFORMAT_RED = 6, sb.TEXTUREFORMAT_R = 6, sb.TEXTUREFORMAT_R16_UNORM = 33322, sb.TEXTUREFORMAT_RG16_UNORM = 33324, sb.TEXTUREFORMAT_RGB16_UNORM = 32852, sb.TEXTUREFORMAT_RGBA16_UNORM = 32859, sb.TEXTUREFORMAT_R16_SNORM = 36760, sb.TEXTUREFORMAT_RG16_SNORM = 36761, sb.TEXTUREFORMAT_RGB16_SNORM = 36762, sb.TEXTUREFORMAT_RGBA16_SNORM = 36763, sb.TEXTUREFORMAT_RG = 7, sb.TEXTUREFORMAT_RED_INTEGER = 8, sb.TEXTUREFORMAT_R_INTEGER = 8, sb.TEXTUREFORMAT_RG_INTEGER = 9, sb.TEXTUREFORMAT_RGB_INTEGER = 10, sb.TEXTUREFORMAT_RGBA_INTEGER = 11, sb.TEXTURETYPE_UNSIGNED_BYTE = 0, sb.TEXTURETYPE_UNSIGNED_INT = 0, sb.TEXTURETYPE_FLOAT = 1, sb.TEXTURETYPE_HALF_FLOAT = 2, sb.TEXTURETYPE_BYTE = 3, sb.TEXTURETYPE_SHORT = 4, sb.TEXTURETYPE_UNSIGNED_SHORT = 5, sb.TEXTURETYPE_INT = 6, sb.TEXTURETYPE_UNSIGNED_INTEGER = 7, sb.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, sb.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, sb.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, sb.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, sb.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, sb.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, sb.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, sb.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, sb.TEXTURE_NEAREST_SAMPLINGMODE = 1, sb.TEXTURE_BILINEAR_SAMPLINGMODE = 2, sb.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, sb.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, sb.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, sb.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, sb.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, sb.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, sb.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, sb.TEXTURE_NEAREST_LINEAR = 7, sb.TEXTURE_NEAREST_NEAREST = 1, sb.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, sb.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, sb.TEXTURE_LINEAR_LINEAR = 2, sb.TEXTURE_LINEAR_NEAREST = 12, sb.TEXTURE_EXPLICIT_MODE = 0, sb.TEXTURE_SPHERICAL_MODE = 1, sb.TEXTURE_PLANAR_MODE = 2, sb.TEXTURE_CUBIC_MODE = 3, sb.TEXTURE_PROJECTION_MODE = 4, sb.TEXTURE_SKYBOX_MODE = 5, sb.TEXTURE_INVCUBIC_MODE = 6, sb.TEXTURE_EQUIRECTANGULAR_MODE = 7, sb.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, sb.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, sb.SCALEMODE_FLOOR = 1, sb.SCALEMODE_NEAREST = 2, sb.SCALEMODE_CEILING = 3
  },
  44169: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(44132);
    class Vb {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(bb) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = bb, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, bb && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, Yb.d)(bb.format))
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
      getBaseArrayLayer(bb) {
        if (!this._textures) return -1;
        const Lb = this._textures[bb],
          Qb = this._layerIndices?.[bb] ?? 0,
          Yb = this._faceIndices?.[bb] ?? 0;
        return Lb.isCube ? 6 * Qb + Yb : Lb.is3D ? 0 : Qb
      }
      get samples() {
        return this._samples
      }
      setSamples(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === bb && !Qb) return bb;
        const Yb = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, bb, Lb) : this._engine.updateRenderTargetTextureSampleCount(this, bb);
        return this._samples = bb, Yb
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(bb, Lb, Qb, Yb, Vb) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = bb, this._isCube = Lb, this._size = Qb, this._engine = Yb, this._depthStencilTexture = null, this.label = Vb
      }
      setTextures(bb) {
        Array.isArray(bb) ? this._textures = bb : this._textures = bb ? [bb] : null
      }
      setTexture(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[Lb] !== bb && (this._textures[Lb] && Qb && this._textures[Lb].dispose(), this._textures[Lb] = bb)
      }
      setLayerAndFaceIndices(bb, Lb) {
        this._layerIndices = bb, this._faceIndices = Lb
      }
      setLayerAndFaceIndex() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Lb && Lb >= 0 && (this._layerIndices[bb] = Lb), void 0 !== Qb && Qb >= 0 && (this._faceIndices[bb] = Qb)
      }
      createDepthStencilTexture() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Hb = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = Qb, this._depthStencilTextureLabel = Hb, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: Lb,
          comparisonFunction: bb,
          generateStencil: Qb,
          isCube: this._isCube,
          samples: Yb,
          depthTextureFormat: Vb,
          label: Hb
        }, this), this._depthStencilTexture
      }
      _shareDepth(bb) {
        this.shareDepth(bb)
      }
      shareDepth(bb) {
        this._depthStencilTexture && (bb._depthStencilTexture && bb._depthStencilTexture.dispose(), bb._depthStencilTexture = this._depthStencilTexture, bb._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(bb) {
        this.texture && this.texture._swapAndDie(bb), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let bb = null;
        if (this._isMulti) {
          const Lb = this.textures;
          if (Lb && Lb.length > 0) {
            let Qb = !1,
              Yb = Lb.length,
              Vb = -1;
            const Hb = Lb[Lb.length - 1]._source;
            14 !== Hb && 12 !== Hb || (Qb = !0, Vb = Lb[Lb.length - 1].format, Yb--);
            const Sb = [],
              rb = [],
              fb = [],
              mb = [],
              Ab = [],
              Fb = [],
              wb = [],
              Xb = {};
            for (let bb = 0; bb < Yb; ++bb) {
              const Qb = Lb[bb];
              Sb.push(Qb.samplingMode), rb.push(Qb.type), fb.push(Qb.format);
              void 0 !== Xb[Qb.uniqueId] ? (mb.push(-1), wb.push(0)) : (Xb[Qb.uniqueId] = bb, Qb.is2DArray ? (mb.push(35866), wb.push(Qb.depth)) : Qb.isCube ? (mb.push(34067), wb.push(0)) : Qb.is3D ? (mb.push(32879), wb.push(Qb.depth)) : (mb.push(3553), wb.push(0))), this._faceIndices && Ab.push(this._faceIndices[bb] ?? 0), this._layerIndices && Fb.push(this._layerIndices[bb] ?? 0)
            }
            const Gb = {
                samplingModes: Sb,
                generateMipMaps: Lb[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: Qb,
                depthTextureFormat: Vb,
                types: rb,
                formats: fb,
                AFb: Yb,
                targetTypes: mb,
                faceIndex: Ab,
                layerIndex: Fb,
                layerCounts: wb,
                label: this.label
              },
              Tb = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            bb = this._engine.createMultipleRenderTarget(Tb, Gb);
            for (let kb = 0; kb < Yb; ++kb) {
              if (-1 !== mb[kb]) continue;
              const Qb = Xb[Lb[kb].uniqueId];
              bb.setTexture(bb.textures[Qb], kb)
            }
          }
        } else {
          const Lb = {};
          if (Lb.generateDepthBuffer = this._generateDepthBuffer, Lb.generateMipMaps = this.texture?.generateMipMaps ?? !1, Lb.generateStencilBuffer = this._generateStencilBuffer, Lb.samplingMode = this.texture?.samplingMode, Lb.type = this.texture?.type, Lb.format = this.texture?.format, Lb.noColorAttachment = !this._textures, Lb.label = this.label, this.isCube) bb = this._engine.createRenderTargetCubeTexture(this.width, Lb);
          else {
            const Qb = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            bb = this._engine.createRenderTargetTexture(Qb, Lb)
          }
          bb.texture && (bb.texture.isReady = !0)
        }
        return bb
      }
      _swapRenderTargetWrapper(bb) {
        if (this._textures && bb._textures)
          for (let Lb = 0; Lb < this._textures.length; ++Lb) this._textures[Lb]._swapAndDie(bb._textures[Lb], !1), bb._textures[Lb].isReady = !0;
        this._depthStencilTexture && bb._depthStencilTexture && (this._depthStencilTexture._swapAndDie(bb._depthStencilTexture), bb._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const bb = this._cloneRenderTargetWrapper();
        if (bb) {
          if (this._depthStencilTexture) {
            const Lb = this._depthStencilTexture.samplingMode,
              Qb = this._depthStencilTexture.format,
              Yb = 2 === Lb || 3 === Lb || 11 === Lb;
            bb.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, Yb, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Qb, this._depthStencilTextureLabel)
          }
          this.samples > 1 && bb.setSamples(this.samples), bb._swapRenderTargetWrapper(this), bb.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let bb = 0; bb < this._textures.length; ++bb) this._textures[bb].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  44619: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb
    });
    class Yb {
      static get ForceFullSceneLoadingForIncremental() {
        return Yb._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(bb) {
        Yb._ForceFullSceneLoadingForIncremental = bb
      }
      static get ShowLoadingScreen() {
        return Yb._ShowLoadingScreen
      }
      static set ShowLoadingScreen(bb) {
        Yb._ShowLoadingScreen = bb
      }
      static get loggingLevel() {
        return Yb._LoggingLevel
      }
      static set loggingLevel(bb) {
        Yb._LoggingLevel = bb
      }
      static get CleanBoneMatrixWeights() {
        return Yb._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(bb) {
        Yb._CleanBoneMatrixWeights = bb
      }
    }
    Yb._ForceFullSceneLoadingForIncremental = !1, Yb._ShowLoadingScreen = !0, Yb._CleanBoneMatrixWeights = !1, Yb._LoggingLevel = 0
  },
  44268: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(42366);
    const Vb = new Map;

    function Hb(bb, Lb) {
      (function(bb) {
        return Vb.delete(bb)
      })(bb) && Yb.d.Warn(`Extension with the name '${bb}' already exists`), Vb.set(bb, Lb)
    }

    function Sb(bb, Lb) {
      "image/ktx" !== Lb && "image/ktx2" !== Lb || (bb = ".ktx"), Vb.has(bb) || (bb.endsWith(".ies") && Hb(".ies", (async () => await Qb.e(669).then((() => Qb(57400))).then((bb => new bb._IESTextureLoader)))), bb.endsWith(".dds") && Hb(".dds", (async () => await Qb.e(667).then((() => Qb(57407))).then((bb => new bb._DDSTextureLoader)))), bb.endsWith(".basis") && Hb(".basis", (async () => await Qb.e(670).then((() => Qb(57411))).then((bb => new bb._BasisTextureLoader)))), bb.endsWith(".env") && Hb(".env", (async () => await Promise.all([Qb.e(671), Qb.e(668)]).then((() => Qb(57415))).then((bb => new bb._ENVTextureLoader)))), bb.endsWith(".hdr") && Hb(".hdr", (async () => await Qb.e(672).then((() => Qb(57455))).then((bb => new bb._HDRTextureLoader)))), (bb.endsWith(".ktx") || bb.endsWith(".ktx2")) && (Hb(".ktx", (async () => await Qb.e(673).then((() => Qb(57463))).then((bb => new bb._KTXTextureLoader)))), Hb(".ktx2", (async () => await Qb.e(673).then((() => Qb(57463))).then((bb => new bb._KTXTextureLoader))))), bb.endsWith(".tga") && Hb(".tga", (async () => await Qb.e(674).then((() => Qb(57472))).then((bb => new bb._TGATextureLoader)))), bb.endsWith(".exr") && Hb(".exr", (async () => await Qb.e(675).then((() => Qb(57480))).then((bb => new bb._ExrTextureLoader)))));
      const Yb = Vb.get(bb);
      return Yb ? Promise.resolve(Yb(Lb)) : null
    }
  },
  44648: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      h: () => mb
    });
    var Yb = Qb(44475),
      Vb = Qb(44211),
      Hb = Qb(40674);
    class Sb extends Yb.c {
      get DYb() {
        return this._subMaterials
      }
      set DYb(bb) {
        this._subMaterials = bb, this._hookArray(bb)
      }
      getChildren() {
        return this.DYb
      }
      constructor(bb, Lb) {
        super(bb, Lb, !0), this._waitingSubMaterialsUniqueIds = [], this.N_().addMultiMaterial(this), this.DYb = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(bb) {
        var Lb = this;
        const Qb = bb.push;
        bb.push = function() {
          for (var Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
          const Sb = Qb.apply(bb, Vb);
          return Lb._markAllSubMeshesAsTexturesDirty(), Sb
        };
        const Yb = bb.splice;
        bb.splice = (Lb, Qb) => {
          const Vb = Yb.call(bb, Lb, Qb ?? bb.length);
          return this._markAllSubMeshesAsTexturesDirty(), Vb
        }
      }
      getSubMaterial(bb) {
        return bb < 0 || bb >= this.DYb.length ? this.N_().defaultMaterial : this.DYb[bb]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.DYb.map((bb => bb ? bb.getActiveTextures() : [])))
      }
      hasTexture(bb) {
        if (super.hasTexture(bb)) return !0;
        for (let Lb = 0; Lb < this.DYb.length; Lb++)
          if (this.DYb[Lb]?.hasTexture(bb)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(bb, Lb, Qb) {
        for (let Yb = 0; Yb < this.DYb.length; Yb++) {
          const Vb = this.DYb[Yb];
          if (Vb) {
            if (Vb._storeEffectOnSubMeshes) {
              if (!Vb.isReadyForSubMesh(bb, Lb, Qb)) return !1;
              continue
            }
            if (!Vb.isReady(bb)) return !1
          }
        }
        return !0
      }
      clone(bb, Lb) {
        const Qb = new Sb(bb, this.N_());
        for (let Yb = 0; Yb < this.DYb.length; Yb++) {
          let Vb;
          const Hb = this.DYb[Yb];
          Vb = Lb && Hb ? Hb.clone(bb + "-" + Hb.name) : this.DYb[Yb], Qb.DYb.push(Vb)
        }
        return Qb
      }
      serialize() {
        const bb = {};
        bb.name = this.name, bb.id = this.id, bb.uniqueId = this.uniqueId, Vb.e && (bb.tags = Vb.e.GetTags(this)), bb.materialsUniqueIds = [], bb.materials = [];
        for (let Lb = 0; Lb < this.DYb.length; Lb++) {
          const Qb = this.DYb[Lb];
          Qb ? (bb.materialsUniqueIds.push(Qb.uniqueId), bb.materials.push(Qb.id)) : (bb.materialsUniqueIds.push(null), bb.materials.push(null))
        }
        return bb
      }
      dispose(bb, Lb, Qb) {
        const Yb = this.N_();
        if (!Yb) return;
        if (Qb)
          for (let Hb = 0; Hb < this.DYb.length; Hb++) {
            const Qb = this.DYb[Hb];
            Qb && Qb.dispose(bb, Lb)
          }
        const Vb = Yb.multiMaterials.indexOf(this);
        Vb >= 0 && Yb.multiMaterials.splice(Vb, 1), super.dispose(bb, Lb)
      }
    }
    let rb = !1;

    function fb(bb, Lb) {
      const Qb = new Sb(bb.name, Lb);
      if (Qb.id = bb.id, Qb._loadedUniqueId = bb.uniqueId, Vb.e && Vb.e.AddTagsTo(Qb, bb.tags), bb.materialsUniqueIds) Qb._waitingSubMaterialsUniqueIds = bb.materialsUniqueIds;
      else
        for (const Yb of bb.materials) Qb.DYb.push(Lb.getLastMaterialById(Yb));
      return Qb
    }

    function mb() {
      rb || (rb = !0, Sb.ParseMultiMaterial = fb, (0, Hb.e)("BABYLON.MultiMaterial", Sb))
    }
  },
  44421: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb, Vb, Hb = Qb(40628);
    ! function(bb) {
      bb[bb.LOCAL = 0] = "LOCAL", bb[bb.WORLD = 1] = "WORLD", bb[bb.BONE = 2] = "BONE"
    }(Yb || (Yb = {}));
    class Sb {}
    Sb.X = new Hb.l(1, 0, 0), Sb.Y = new Hb.l(0, 1, 0), Sb.Z = new Hb.l(0, 0, 1),
      function(bb) {
        bb[bb.X = 0] = "X", bb[bb.Y = 1] = "Y", bb[bb.Z = 2] = "Z"
      }(Vb || (Vb = {}))
  },
  44178: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      h: () => mb
    });
    var Yb = Qb(40628);
    const Vb = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      Hb = [() => 1, bb => bb.y, bb => bb.z, bb => bb.x, bb => bb.x * bb.y, bb => bb.y * bb.z, bb => 3 * bb.z * bb.z - 1, bb => bb.x * bb.z, bb => bb.x * bb.x - bb.y * bb.y],
      Sb = (bb, Lb) => Vb[bb] * Hb[bb](Lb),
      rb = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class fb {
      constructor() {
        this.preScaled = !1, this.l00 = Yb.l.Zero(), this.l1_1 = Yb.l.Zero(), this.l10 = Yb.l.Zero(), this.l11 = Yb.l.Zero(), this.l2_2 = Yb.l.Zero(), this.l2_1 = Yb.l.Zero(), this.l20 = Yb.l.Zero(), this.l21 = Yb.l.Zero(), this.l22 = Yb.l.Zero()
      }
      addLight(bb, Lb, Qb) {
        Yb.h.jG[0].set(Lb.r, Lb.g, Lb.b);
        const Vb = Yb.h.jG[0],
          Hb = Yb.h.jG[1];
        Vb.scaleToRef(Qb, Hb), Hb.scaleToRef(Sb(0, bb), Yb.h.jG[2]), this.l00.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(1, bb), Yb.h.jG[2]), this.l1_1.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(2, bb), Yb.h.jG[2]), this.l10.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(3, bb), Yb.h.jG[2]), this.l11.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(4, bb), Yb.h.jG[2]), this.l2_2.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(5, bb), Yb.h.jG[2]), this.l2_1.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(6, bb), Yb.h.jG[2]), this.l20.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(7, bb), Yb.h.jG[2]), this.l21.addInPlace(Yb.h.jG[2]), Hb.scaleToRef(Sb(8, bb), Yb.h.jG[2]), this.l22.addInPlace(Yb.h.jG[2])
      }
      scaleInPlace(bb) {
        this.l00.scaleInPlace(bb), this.l1_1.scaleInPlace(bb), this.l10.scaleInPlace(bb), this.l11.scaleInPlace(bb), this.l2_2.scaleInPlace(bb), this.l2_1.scaleInPlace(bb), this.l20.scaleInPlace(bb), this.l21.scaleInPlace(bb), this.l22.scaleInPlace(bb)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(rb[0]), this.l1_1.scaleInPlace(rb[1]), this.l10.scaleInPlace(rb[2]), this.l11.scaleInPlace(rb[3]), this.l2_2.scaleInPlace(rb[4]), this.l2_1.scaleInPlace(rb[5]), this.l20.scaleInPlace(rb[6]), this.l21.scaleInPlace(rb[7]), this.l22.scaleInPlace(rb[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(Vb[0]), this.l1_1.scaleInPlace(Vb[1]), this.l10.scaleInPlace(Vb[2]), this.l11.scaleInPlace(Vb[3]), this.l2_2.scaleInPlace(Vb[4]), this.l2_1.scaleInPlace(Vb[5]), this.l20.scaleInPlace(Vb[6]), this.l21.scaleInPlace(Vb[7]), this.l22.scaleInPlace(Vb[8])
      }
      updateFromArray(bb) {
        return Yb.l.FromArrayToRef(bb[0], 0, this.l00), Yb.l.FromArrayToRef(bb[1], 0, this.l1_1), Yb.l.FromArrayToRef(bb[2], 0, this.l10), Yb.l.FromArrayToRef(bb[3], 0, this.l11), Yb.l.FromArrayToRef(bb[4], 0, this.l2_2), Yb.l.FromArrayToRef(bb[5], 0, this.l2_1), Yb.l.FromArrayToRef(bb[6], 0, this.l20), Yb.l.FromArrayToRef(bb[7], 0, this.l21), Yb.l.FromArrayToRef(bb[8], 0, this.l22), this
      }
      updateFromFloatsArray(bb) {
        return Yb.l.FromFloatsToRef(bb[0], bb[1], bb[2], this.l00), Yb.l.FromFloatsToRef(bb[3], bb[4], bb[5], this.l1_1), Yb.l.FromFloatsToRef(bb[6], bb[7], bb[8], this.l10), Yb.l.FromFloatsToRef(bb[9], bb[10], bb[11], this.l11), Yb.l.FromFloatsToRef(bb[12], bb[13], bb[14], this.l2_2), Yb.l.FromFloatsToRef(bb[15], bb[16], bb[17], this.l2_1), Yb.l.FromFloatsToRef(bb[18], bb[19], bb[20], this.l20), Yb.l.FromFloatsToRef(bb[21], bb[22], bb[23], this.l21), Yb.l.FromFloatsToRef(bb[24], bb[25], bb[26], this.l22), this
      }
      static FromArray(bb) {
        return (new fb).updateFromArray(bb)
      }
      static FromPolynomial(bb) {
        const Lb = new fb;
        return Lb.l00 = bb.xx.scale(.376127).add(bb.yy.scale(.376127)).add(bb.zz.scale(.376126)), Lb.l1_1 = bb.y.scale(.977204), Lb.l10 = bb.z.scale(.977204), Lb.l11 = bb.x.scale(.977204), Lb.l2_2 = bb.xy.scale(1.16538), Lb.l2_1 = bb.yz.scale(1.16538), Lb.l20 = bb.zz.scale(1.34567).subtract(bb.xx.scale(.672834)).subtract(bb.yy.scale(.672834)), Lb.l21 = bb.zx.scale(1.16538), Lb.l22 = bb.xx.scale(1.16538).subtract(bb.yy.scale(1.16538)), Lb.l1_1.scaleInPlace(-1), Lb.l11.scaleInPlace(-1), Lb.l2_1.scaleInPlace(-1), Lb.l21.scaleInPlace(-1), Lb.scaleInPlace(Math.PI), Lb
      }
    }
    class mb {
      constructor() {
        this.x = Yb.l.Zero(), this.y = Yb.l.Zero(), this.z = Yb.l.Zero(), this.xx = Yb.l.Zero(), this.yy = Yb.l.Zero(), this.zz = Yb.l.Zero(), this.xy = Yb.l.Zero(), this.yz = Yb.l.Zero(), this.zx = Yb.l.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = fb.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(bb) {
        Yb.h.jG[0].vYb(bb.r, bb.g, bb.b);
        const Lb = Yb.h.jG[0];
        this.xx.addInPlace(Lb), this.yy.addInPlace(Lb), this.zz.addInPlace(Lb)
      }
      scaleInPlace(bb) {
        this.x.scaleInPlace(bb), this.y.scaleInPlace(bb), this.z.scaleInPlace(bb), this.xx.scaleInPlace(bb), this.yy.scaleInPlace(bb), this.zz.scaleInPlace(bb), this.yz.scaleInPlace(bb), this.zx.scaleInPlace(bb), this.xy.scaleInPlace(bb)
      }
      updateFromHarmonics(bb) {
        return this._harmonics = bb, this.x.qD(bb.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.qD(bb.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.qD(bb.l10), this.z.scaleInPlace(1.02333), this.xx.qD(bb.l00), Yb.h.jG[0].qD(bb.l20).scaleInPlace(.247708), Yb.h.jG[1].qD(bb.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).EAb(Yb.h.jG[0]).addInPlace(Yb.h.jG[1]), this.yy.qD(bb.l00), this.yy.scaleInPlace(.886277).EAb(Yb.h.jG[0]).EAb(Yb.h.jG[1]), this.zz.qD(bb.l00), Yb.h.jG[0].qD(bb.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(Yb.h.jG[0]), this.yz.qD(bb.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.qD(bb.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.qD(bb.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(bb) {
        return (new mb).updateFromHarmonics(bb)
      }
      static FromArray(bb) {
        const Lb = new mb;
        return Yb.l.FromArrayToRef(bb[0], 0, Lb.x), Yb.l.FromArrayToRef(bb[1], 0, Lb.y), Yb.l.FromArrayToRef(bb[2], 0, Lb.z), Yb.l.FromArrayToRef(bb[3], 0, Lb.xx), Yb.l.FromArrayToRef(bb[4], 0, Lb.yy), Yb.l.FromArrayToRef(bb[5], 0, Lb.zz), Yb.l.FromArrayToRef(bb[6], 0, Lb.yz), Yb.l.FromArrayToRef(bb[7], 0, Lb.zx), Yb.l.FromArrayToRef(bb[8], 0, Lb.xy), Lb
      }
    }
  },
  44630: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => ob,
      h: () => Ib
    });
    var Yb = Qb(44185),
      Vb = Qb(40655),
      Hb = Qb(40628),
      Sb = Qb(44337),
      rb = Qb(44613),
      fb = Qb(44639),
      mb = Qb(44333),
      Ab = Qb(44495),
      Fb = Qb(44326);
    class wb {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Hb.l(0, 0, 0), this._diffPositionForCollisions = new Hb.l(0, 0, 0), this._collisionResponse = !0
      }
    }
    var Xb, Gb, Tb, kb = Qb(44066),
      ib = Qb(44260),
      ab = Qb(44508),
      lb = Qb(40749),
      Nb = Qb(40630),
      sb = Qb(44421),
      xb = Qb(42366),
      zb = Qb(44189),
      Pb = Qb(44085),
      gb = Qb(40674);

    function Jb(bb, Lb) {
      return bb - Math.floor(bb / Lb) * Lb
    }

    function eb(bb, Lb, Qb) {
      bb instanceof Float32Array ? Hb.c.FromArrayToRef(bb, Lb, Qb) : Qb.vYb((0, ib.c)(bb[Lb]), (0, ib.c)(bb[Lb + 1]), (0, ib.c)(bb[Lb + 2]), (0, ib.c)(bb[Lb + 3]), (0, ib.c)(bb[Lb + 4]), (0, ib.c)(bb[Lb + 5]), (0, ib.c)(bb[Lb + 6]), (0, ib.c)(bb[Lb + 7]), (0, ib.c)(bb[Lb + 8]), (0, ib.c)(bb[Lb + 9]), (0, ib.c)(bb[Lb + 10]), (0, ib.c)(bb[Lb + 11]), (0, ib.c)(bb[Lb + 12]), (0, ib.c)(bb[Lb + 13]), (0, ib.c)(bb[Lb + 14]), (0, ib.c)(bb[Lb + 15]))
    }

    function Kb(bb, Lb, Qb, Yb, Vb, rb, fb, mb, Ab) {
      const Fb = Qb.texture,
        wb = Fb?.getInternalTexture(),
        Xb = wb?._bufferView;
      if (!(Xb instanceof Float32Array) && !(Xb instanceof Uint16Array)) return xb.d.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const Gb = Fb.getSize(),
        Tb = function(bb, Lb) {
          const Qb = bb.y - bb.x + 1,
            Yb = Lb * bb.w / Qb,
            Vb = Yb < 1 ? 0 : 1,
            Hb = Qb - Vb;
          let Sb = Jb(Yb - Math.floor(Yb), 1) * Hb;
          return Sb = Jb(Sb + bb.z, Hb), Math.floor(Sb) + bb.x + Vb
        }(Yb, Qb.time);
      if (!isFinite(Tb) || Tb < 0 || Tb >= Gb.height) return xb.d.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const kb = Hb.h.jG[0],
        ib = Hb.h.Matrix[0],
        ab = Hb.h.Matrix[1],
        lb = Tb * Gb.width * 4,
        Nb = Lb === Sb.j.NormalKind ? Hb.l.TransformNormalFromFloatsToRef : Hb.l.TransformCoordinatesFromFloatsToRef;
      for (let Hb = 0, Sb = 0; Hb < bb.length; Hb += 3, Sb += 4) {
        let Lb, Qb;
        for (ib.reset(), Lb = 0; Lb < 4 && Lb < Ab; Lb++) Qb = rb[Sb + Lb], Qb > 0 && (eb(Xb, lb + 16 * Math.floor(Vb[Sb + Lb]), ab), ab.scaleAndAddToRef(Qb, ib));
        if (fb && mb)
          for (Lb = 0; Lb < 4 && Lb + 4 < Ab; Lb++) Qb = mb[Sb + Lb], Qb > 0 && (eb(Xb, lb + 16 * Math.floor(fb[Sb + Lb]), ab), ab.scaleAndAddToRef(Qb, ib));
        Nb(bb[Hb], bb[Hb + 1], bb[Hb + 2], ib, kb), kb.toArray(bb, Hb)
      }
      return !0
    }
    class pb {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Hb.l.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class Mb {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new pb, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new wb, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let ob = (() => {
        var bb;
        let Lb, wb = fb.i,
          Xb = [];
        return bb = class extends wb {
          static get BILLBOARDMODE_NONE() {
            return fb.i.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return fb.i.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return fb.i.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return fb.i.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return fb.i.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return fb.i.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(bb) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = bb
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(bb) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = bb
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(bb) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = bb
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(bb) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = bb
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(bb) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = bb
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(bb) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== bb && (this._internalAbstractMeshDataInfo._morphTargetManager = bb, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(bb) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== bb && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = bb, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(bb) {
            return !!super._updateNonUniformScalingState(bb) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(bb) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = bb
          }
          set Mw(bb) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(bb)
          }
          set onCollisionPositionChange(bb) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(bb)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(bb) {
            if (this._internalAbstractMeshDataInfo._visibility === bb) return;
            const Lb = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = bb, (1 === Lb && 1 !== bb || 1 !== Lb && 1 === bb) && this._markSubMeshesAsDirty((bb => {
              bb.markAsMiscDirty(), bb.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(bb) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = bb
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(bb) {
            this._internalAbstractMeshDataInfo._renderingGroupId = bb
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(bb) {
            if (!Number.isInteger(bb) || bb < 0 || bb > 255 || 0 !== bb && 0 === (63 & bb)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = bb
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(bb) {
            this._setMaterial(bb)
          }
          _setMaterial(bb) {
            this._internalAbstractMeshDataInfo._material !== bb && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = bb, bb && bb.meshMap && (bb.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.bC && (this.resetDrawCache(void 0, null == bb), this._unBindEffect()))
          }
          getMaterialForRenderPass(bb) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[bb]
          }
          setMaterialForRenderPass(bb, Lb) {
            this.resetDrawCache(bb), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const Qb = this._internalAbstractMeshDataInfo._materialForRenderPass[bb];
            Qb?.meshMap?.[this.uniqueId] && (Qb.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[bb] = Lb, Lb && Lb.meshMap && (Lb.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(bb) {
            this._internalAbstractMeshDataInfo._receiveShadows !== bb && (this._internalAbstractMeshDataInfo._receiveShadows = bb, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(bb) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== bb && (this._internalAbstractMeshDataInfo._hasVertexAlpha = bb, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(bb) {
            this._internalAbstractMeshDataInfo._useVertexColors !== bb && (this._internalAbstractMeshDataInfo._useVertexColors = bb, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(bb) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== bb && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = bb, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(bb) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== bb && (this._internalAbstractMeshDataInfo._numBoneInfluencers = bb, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(bb) {
            this._internalAbstractMeshDataInfo._applyFog !== bb && (this._internalAbstractMeshDataInfo._applyFog = bb, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(bb) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = bb
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(bb) {
            bb !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = bb, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(bb) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(bb) ? -1 : bb
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(bb) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = bb
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(bb) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(bb) ? -1 : bb
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(bb) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = bb
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(bb) {
            const Lb = this._internalAbstractMeshDataInfo._skeleton;
            Lb && Lb.needInitialSkinMatrix && Lb._unregisterMeshWithPoseMatrix(this), bb && bb.needInitialSkinMatrix && bb._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = bb, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(Lb) {
            var Qb;
            let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(Lb, Yb, !1), Qb = this, this._internalAbstractMeshDataInfo = new Mb, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = bb.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new Vb.c, this.onCollisionPositionChangeObservable = new Vb.c, this.onMaterialChangedObservable = new Vb.c, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.CT = bb.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = lb.c.Red(), this.outlineWidth = .02, this.overlayColor = lb.c.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.oG = !1, this.EG = !1, this.actionManager = null, this.ellipsoid = new Hb.l(.5, 1, .5), this.ellipsoidOffset = new Hb.l(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new lb.e(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                o_: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new Vb.c, this._onCollisionPositionChange = function(bb, Lb) {
                let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                Lb.subtractToRef(Qb._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, Qb._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Qb._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > Pb.e.CollisionsEpsilon && Qb.position.addInPlace(Qb._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Yb && Qb.onCollideObservable.notifyObservers(Yb), Qb.onCollisionPositionChangeObservable.notifyObservers(Qb.position)
              }, Yb = this.N_(), this.layerMask = Yb.defaultRenderableLayerMask, Yb.Mrb(this), this._resyncLightSources(), this._uniformBuffer = new Fb.b(this.N_().MG(), void 0, void 0, Lb, !this.N_().MG().isWebGPU), this._buildUniformLayout(), Yb.performancePriority) {
              case 2:
                this.EG = !0;
              case 1:
                this.oG = !0, this.CT = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(bb) {
            const Lb = this._uniformBuffer;
            Lb.OYb("world", bb), Lb.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Lb.update()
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
          toString(bb) {
            let Lb = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            Lb += ", # of submeshes: " + (this.bC ? this.bC.length : 0);
            const Qb = this._internalAbstractMeshDataInfo._skeleton;
            return Qb && (Lb += ", skeleton: " + Qb.name), bb && (Lb += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Lb += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.o_ ? "YES" : "NO")), Lb
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== fb.i.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(bb) {
            let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (Lb || this.actionManager.isRecursive)) {
              if (!bb) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(bb)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(bb, !1) : null
          }
          _releaseRenderPassId(bb) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.bC) {
              for (const bb of this.bC) bb._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const bb of this.N_().lights) bb.isEnabled() && bb.canAffectMesh(this) && this._lightSources.push(bb);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(bb) {
            const Lb = bb.isEnabled() && bb.canAffectMesh(this),
              Qb = this._lightSources.indexOf(bb);
            let Yb = !1;
            if (-1 === Qb) {
              if (!Lb) return;
              this._lightSources.push(bb)
            } else {
              if (Lb) return;
              Yb = !0, this._lightSources.splice(Qb, 1)
            }
            this._markSubMeshesAsLightDirty(Yb)
          }
          _unBindEffect() {
            for (const bb of this.bC) bb.setEffect(null)
          }
          _removeLightSource(bb, Lb) {
            const Qb = this._lightSources.indexOf(bb); - 1 !== Qb && (this._lightSources.splice(Qb, 1), this._markSubMeshesAsLightDirty(Lb))
          }
          _markSubMeshesAsDirty(bb) {
            if (this.bC)
              for (const Lb of this.bC)
                for (let Qb = 0; Qb < Lb._drawWrappers.length; ++Qb) {
                  const Yb = Lb._drawWrappers[Qb];
                  Yb && Yb.defines && Yb.defines.markAllAsDirty && bb(Yb.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((Lb => Lb.markAsLightDirty(bb)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((bb => bb.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((bb => bb.markAsMiscDirty()))
          }
          qHb(bb) {
            return this._currentRenderId = Number.MAX_VALUE, super.qHb(bb), this._isDirty = !0, this
          }
          resetDrawCache(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.bC)
              for (const Qb of this.bC) Qb.resetDrawCache(bb, Lb)
          }
          get isBlocked() {
            return !1
          }
          getLOD(bb) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          trb() {
            return null
          }
          getVerticesData(bb) {
            return null
          }
          setVerticesData(bb, Lb, Qb, Yb) {
            return this
          }
          updateVerticesData(bb, Lb, Qb, Yb) {
            return this
          }
          setIndices(bb, Lb) {
            return this
          }
          isVerticesDataPresent(bb) {
            return !1
          }
          W9() {
            return this._masterMesh ? this._masterMesh.W9() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.W9()
          }
          setBoundingInfo(bb) {
            return this._boundingInfo = bb, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(bb, Lb, Qb) {
            return this._boundingInfo = new Ab.b(bb, Lb, Qb), this._boundingInfo
          }
          normalizeToUnitCube() {
            let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Qb = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(bb, Lb, Qb)
          }
          get useBones() {
            return this.skeleton && this.N_().skeletonsEnabled && this.isVerticesDataPresent(Sb.j.MatricesIndicesKind) && this.isVerticesDataPresent(Sb.j.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(bb) {}
          _activate(bb, Lb) {
            return this._renderId = bb, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === fb.i.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get P_() {
            return !1
          }
          get SFb() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(bb, Lb, Qb) {
            return this.position.addInPlace(this.calcMovePOV(bb, Lb, Qb)), this
          }
          calcMovePOV(bb, Lb, Qb) {
            const Yb = new Hb.c;
            (this.rotationQuaternion ? this.rotationQuaternion : Hb.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(Yb);
            const Vb = Hb.l.Zero(),
              Sb = this.definedFacingForward ? -1 : 1;
            return Hb.l.TransformCoordinatesFromFloatsToRef(bb * Sb, Lb, Qb * Sb, Yb, Vb), Vb
          }
          rotatePOV(bb, Lb, Qb) {
            return this.rotation.addInPlace(this.calcRotatePOV(bb, Lb, Qb)), this
          }
          calcRotatePOV(bb, Lb, Qb) {
            const Yb = this.definedFacingForward ? 1 : -1;
            return new Hb.l(bb * Yb, Lb, Qb * Yb)
          }
          _refreshBoundingInfo(bb, Lb) {
            if (bb) {
              const Qb = (0, ab.g)(bb, 0, this.getTotalVertices(), Lb);
              this._boundingInfo ? this._boundingInfo.reConstruct(Qb.minimum, Qb.maximum) : this._boundingInfo = new Ab.b(Qb.minimum, Qb.maximum)
            }
            if (this.bC)
              for (let Qb = 0; Qb < this.bC.length; Qb++) this.bC[Qb].refreshBoundingInfo(bb);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(bb) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(bb.minimum, bb.maximum) : this._boundingInfo = new Ab.b(bb.minimum, bb.maximum), this.bC)
              for (let Lb = 0; Lb < this.bC.length; Lb++) this.bC[Lb].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(bb, Lb, Qb, Yb, Vb, rb, fb) {
            ! function(bb, Lb, Qb, Yb, Vb, rb, fb) {
              const mb = Hb.h.jG[0],
                Ab = Hb.h.Matrix[0],
                Fb = Hb.h.Matrix[1],
                wb = Lb === Sb.j.NormalKind ? Hb.l.TransformNormalFromFloatsToRef : Hb.l.TransformCoordinatesFromFloatsToRef;
              for (let Sb = 0, Xb = 0; Sb < bb.length; Sb += 3, Xb += 4) {
                let Lb, Gb;
                for (Ab.reset(), Lb = 0; Lb < 4; Lb++) Gb = Vb[Xb + Lb], Gb > 0 && (Hb.c.FromFloat32ArrayToRefScaled(Qb, Math.floor(16 * Yb[Xb + Lb]), Gb, Fb), Ab.addToSelf(Fb));
                if (rb && fb)
                  for (Lb = 0; Lb < 4; Lb++) Gb = fb[Xb + Lb], Gb > 0 && (Hb.c.FromFloat32ArrayToRefScaled(Qb, Math.floor(16 * rb[Xb + Lb]), Gb, Fb), Ab.addToSelf(Fb));
                wb(bb[Sb], bb[Sb + 1], bb[Sb + 2], Ab, mb), mb.toArray(bb, Sb)
              }
            }(bb, Lb, Qb, Yb, Vb, rb, fb)
          }
          _getData(Lb, Qb) {
            let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sb.j.PositionKind;
            const Vb = Lb.cache,
              rb = bb => {
                if (Vb) {
                  const Lb = Vb._vertexData || (Vb._vertexData = {});
                  return Lb[bb] || this.copyVerticesData(bb, Lb), Lb[bb]
                }
                return this.getVerticesData(bb)
              };
            if (Qb || (Qb = rb(Yb)), !Qb) return null;
            Vb ? (Vb._outputData ? Vb._outputData.set(Qb) : Vb._outputData = new Float32Array(Qb), Qb = Vb._outputData) : (Lb.applyMorph && this.morphTargetManager || Lb.applySkeleton && this.skeleton || Lb.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (Qb = Qb.slice()), Lb.applyMorph && this.morphTargetManager && function(bb, Lb, Qb) {
              let Yb;
              switch (Lb) {
                case Sb.j.PositionKind:
                  Yb = bb => bb.getPositions();
                  break;
                case Sb.j.NormalKind:
                  Yb = bb => bb.getNormals();
                  break;
                case Sb.j.TangentKind:
                  Yb = bb => bb.getTangents();
                  break;
                case Sb.j.UVKind:
                  Yb = bb => bb.getUVs();
                  break;
                case Sb.j.UV2Kind:
                  Yb = bb => bb.getUV2s();
                  break;
                case Sb.j.ColorKind:
                  Yb = bb => bb.getColors();
                  break;
                default:
                  return
              }
              for (let Vb = 0; Vb < bb.length; Vb++) {
                let Lb = bb[Vb];
                for (let Hb = 0; Hb < Qb.numTargets; Hb++) {
                  const Sb = Qb.getTarget(Hb),
                    rb = Sb.influence;
                  if (0 !== rb) {
                    const Qb = Yb(Sb);
                    Qb && (Lb += (Qb[Vb] - bb[Vb]) * rb)
                  }
                }
                bb[Vb] = Lb
              }
            }(Qb, Yb, this.morphTargetManager);
            const fb = this.bakedVertexAnimationManager;
            let mb = !1;
            if (Lb.applyBakedVertexAnimation && fb?.isEnabled) {
              const bb = rb(Sb.j.MatricesIndicesKind),
                Vb = rb(Sb.j.MatricesWeightsKind);
              if (Vb && bb) {
                const Hb = this.numBoneInfluencers > 4,
                  Ab = Hb ? rb(Sb.j.MatricesIndicesExtraKind) : null,
                  Fb = Hb ? rb(Sb.j.MatricesWeightsExtraKind) : null;
                mb = Kb(Qb, Yb, fb, Lb.bakedVertexAnimationSettings ?? fb.animationParameters, bb, Vb, Ab, Fb, this.numBoneInfluencers)
              }
            }
            if (!mb && Lb.applySkeleton && this.skeleton) {
              const Lb = rb(Sb.j.MatricesIndicesKind),
                Vb = rb(Sb.j.MatricesWeightsKind);
              if (Vb && Lb) {
                const Hb = this.numBoneInfluencers > 4,
                  fb = Hb ? rb(Sb.j.MatricesIndicesExtraKind) : null,
                  mb = Hb ? rb(Sb.j.MatricesWeightsExtraKind) : null,
                  Ab = this.skeleton.getTransformMatrices(this);
                bb._ApplySkeleton(Qb, Yb, Ab, Lb, Vb, fb, mb)
              }
            }
            if (!1 !== Lb.updatePositionsArray && Yb === Sb.j.PositionKind) {
              const bb = this._internalAbstractMeshDataInfo._positions || [],
                Lb = bb.length;
              if (bb.length = Qb.length / 3, Lb < bb.length)
                for (let Qb = Lb; Qb < bb.length; Qb++) bb[Qb] = new Hb.l;
              for (let Yb = 0, Vb = 0; Yb < bb.length; Yb++, Vb += 3) bb[Yb].vYb(Qb[Vb], Qb[Vb + 1], Qb[Vb + 2]);
              this._internalAbstractMeshDataInfo._positions = bb
            }
            return Qb
          }
          getNormalsData() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: bb,
              applyMorph: Lb,
              updatePositionsArray: !1
            }, null, Sb.j.NormalKind)
          }
          pLb() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: bb,
              applyMorph: Lb,
              updatePositionsArray: !1
            }, Qb, Sb.j.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Ab.b(Hb.l.Zero(), Hb.l.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(bb) {
            if (!this.bC) return this;
            const Lb = this.bC.length;
            for (let Qb = 0; Qb < Lb; Qb++) {
              const Yb = this.bC[Qb];
              (Lb > 1 || !Yb.IsGlobal) && Yb.updateBoundingInfo(bb)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.EG || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(bb) {
            return this.W9().isInFrustum(bb, this.cullingStrategy)
          }
          isCompletelyInFrustum(bb) {
            return this.W9().isCompletelyInFrustum(bb)
          }
          QFb(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Qb = arguments.length > 2 ? arguments[2] : void 0;
            const Yb = this.W9(),
              Vb = bb.W9();
            if (Yb.intersects(Vb, Lb)) return !0;
            if (Qb)
              for (const Hb of this.getChildMeshes())
                if (Hb.QFb(bb, Lb, !0)) return !0;
            return !1
          }
          intersectsPoint(bb) {
            return this.W9().intersectsPoint(bb)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(bb) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = bb
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(bb) {
            let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const Qb = this.N_().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = Qb.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, Qb.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, bb, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, Lb), this
          }
          _collideForSubMesh(bb, Lb, Qb) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!bb._lastColliderWorldVertices || !bb._lastColliderTransformMatrix.equals(Lb)) {
              bb._lastColliderTransformMatrix = Lb.clone(), bb._lastColliderWorldVertices = [], bb._trianglePlanes = [];
              const Qb = bb.verticesStart,
                Yb = bb.verticesStart + bb.verticesCount;
              for (let Vb = Qb; Vb < Yb; Vb++) bb._lastColliderWorldVertices.push(Hb.l.TransformCoordinates(this._positions[Vb], Lb))
            }
            return Qb._collide(bb._trianglePlanes, bb._lastColliderWorldVertices, this.trb(), bb.indexStart, bb.indexStart + bb.indexCount, bb.verticesStart, !!bb.OG(), this, this._shouldConvertRHS(), 7 === bb.OG()?.fillMode), this
          }
          _processCollisionsForSubMeshes(bb, Lb) {
            const Qb = this._scene.getCollidingSubMeshCandidates(this, bb),
              Yb = Qb.length;
            for (let Vb = 0; Vb < Yb; Vb++) {
              const Hb = Qb.data[Vb];
              Yb > 1 && !Hb._checkCollision(bb) || this._collideForSubMesh(Hb, Lb, bb)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(bb) {
            if (!this.W9()._checkCollision(bb)) return this;
            const Lb = Hb.h.Matrix[0],
              Qb = Hb.h.Matrix[1];
            return Hb.c.ScalingToRef(1 / bb._radius.x, 1 / bb._radius.y, 1 / bb._radius.z, Lb), this.worldMatrixFromCache.multiplyToRef(Lb, Qb), this._processCollisionsForSubMeshes(bb, Qb), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(bb, Lb, Qb) {
            let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Vb = arguments.length > 4 ? arguments[4] : void 0,
              Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const rb = new mb.d,
              fb = this.getClassName(),
              Ab = "InstancedLinesMesh" === fb || "LinesMesh" === fb || "GreasedLineMesh" === fb ? this.intersectionThreshold : 0,
              Fb = this.W9();
            if (!this.bC) return rb;
            if (!Sb && (!bb.intersectsSphere(Fb.tAb, Ab) || !bb.intersectsBox(Fb.boundingBox, Ab))) return rb;
            if (Yb) return rb.hit = !Sb, rb.pickedMesh = Sb ? null : this, rb.distance = Sb ? 0 : Hb.l.Distance(bb.origin, Fb.tAb.center), rb.subMeshId = 0, rb;
            if (!this._generatePointsArray()) return rb;
            let wb = null;
            const Xb = this._scene.getIntersectingSubMeshCandidates(this, bb),
              Gb = Xb.length;
            let Tb = !1;
            for (let Hb = 0; Hb < Gb; Hb++) {
              const bb = Xb.data[Hb].OG();
              if (bb && (7 == bb.fillMode || 0 == bb.fillMode || 1 == bb.fillMode || 2 == bb.fillMode || 4 == bb.fillMode)) {
                Tb = !0;
                break
              }
            }
            if (!Tb) return rb.hit = !0, rb.pickedMesh = this, rb.distance = Hb.l.Distance(bb.origin, Fb.tAb.center), rb.subMeshId = -1, rb;
            for (let Hb = 0; Hb < Gb; Hb++) {
              const Yb = Xb.data[Hb];
              if (Gb > 1 && !Sb && !Yb.canIntersects(bb)) continue;
              const Vb = Yb.intersects(bb, this._positions, this.trb(), Lb, Qb);
              if (Vb && (Lb || !wb || Vb.distance < wb.distance) && (wb = Vb, wb.subMeshId = Yb._id, wb._internalSubMeshId = Hb, Lb)) break
            }
            if (wb) {
              const Lb = Vb ?? this.getWorldMatrix(),
                Qb = Hb.h.jG[0],
                Yb = Hb.h.jG[1];
              Hb.l.TransformCoordinatesToRef(bb.origin, Lb, Qb), bb.direction.scaleToRef(wb.distance, Yb);
              const Sb = Hb.l.TransformNormal(Yb, Lb).addInPlace(Qb);
              return rb.hit = !0, rb.distance = Hb.l.Distance(Qb, Sb), rb.pickedPoint = Sb, rb.pickedMesh = this, rb.bu = wb.bu || 0, rb.bv = wb.bv || 0, rb.subMeshFaceId = wb.faceId, rb.faceId = wb.faceId + Xb.data[wb._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), rb.subMeshId = wb.subMeshId, rb
            }
            return rb
          }
          clone(bb, Lb, Qb) {
            return null
          }
          releaseSubMeshes() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.bC)
              for (; this.bC.length;) this.bC[0].dispose(bb);
            else this.bC = [];
            return this
          }
          dispose(bb) {
            let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const Yb = this.N_();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), Yb.freeActiveMeshes(), Yb.freeRenderingGroups(), Yb.renderingManager.maintainStateBetweenFrames && Yb.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((bb => bb !== this && bb.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), Lb = 0; Lb < this._intersectionsInProgress.length; Lb++) {
              const bb = this._intersectionsInProgress[Lb],
                Qb = bb._intersectionsInProgress.indexOf(this);
              bb._intersectionsInProgress.splice(Qb, 1)
            }
            this._intersectionsInProgress.length = 0;
            const Vb = Yb.lights;
            for (const Sb of Vb) {
              let bb = Sb.includedOnlyMeshes.indexOf(this); - 1 !== bb && Sb.includedOnlyMeshes.splice(bb, 1), bb = Sb.excludedMeshes.indexOf(this), -1 !== bb && Sb.excludedMeshes.splice(bb, 1);
              const Lb = Sb.getShadowGenerators();
              if (Lb) {
                const Qb = Lb.values();
                for (let Lb = Qb.next(); !0 !== Lb.done; Lb = Qb.next()) {
                  const Qb = Lb.value.getShadowMap();
                  Qb && Qb.renderList && (bb = Qb.renderList.indexOf(this), -1 !== bb && Qb.renderList.splice(bb, 1))
                }
              }
            }
            this.releaseSubMeshes(Yb._isDisposing);
            const Hb = Yb.MG();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Hb.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Hb.wipeCaches(), Yb.h_(this), this._parentContainer) {
              const bb = this._parentContainer.meshes.indexOf(this);
              bb > -1 && this._parentContainer.meshes.splice(bb, 1), this._parentContainer = null
            }
            if (Qb && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !bb)
              for (Lb = 0; Lb < Yb.YC.length; Lb++) Yb.YC[Lb].emitter === this && (Yb.YC[Lb].dispose(), Lb--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(bb, Qb)
          }
          _initFacetData() {
            const bb = this._internalAbstractMeshDataInfo._facetData;
            bb.facetNormals || (bb.facetNormals = []), bb.facetPositions || (bb.facetPositions = []), bb.facetPartitioning || (bb.facetPartitioning = new Array), bb.facetNb = this.trb().length / 3 | 0, bb.partitioningSubdivisions = bb.partitioningSubdivisions ? bb.partitioningSubdivisions : 10, bb.partitioningBBoxRatio = bb.partitioningBBoxRatio ? bb.partitioningBBoxRatio : 1.01;
            for (let Lb = 0; Lb < bb.facetNb; Lb++) bb.facetNormals[Lb] = Hb.l.Zero(), bb.facetPositions[Lb] = Hb.l.Zero();
            return bb.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const bb = this._internalAbstractMeshDataInfo._facetData;
            bb.facetDataEnabled || this._initFacetData();
            const Lb = this.getVerticesData(Sb.j.PositionKind),
              Qb = this.trb(),
              Yb = this.getVerticesData(Sb.j.NormalKind)?.slice(),
              Vb = this.W9();
            if (bb.facetDepthSort && !bb.facetDepthSortEnabled) {
              if (bb.facetDepthSortEnabled = !0, Qb instanceof Uint16Array) bb.depthSortedIndices = new Uint16Array(Qb);
              else if (Qb instanceof Uint32Array) bb.depthSortedIndices = new Uint32Array(Qb);
              else {
                let Lb = !1;
                for (let bb = 0; bb < Qb.length; bb++)
                  if (Qb[bb] > 65535) {
                    Lb = !0;
                    break
                  } bb.depthSortedIndices = Lb ? new Uint32Array(Qb) : new Uint16Array(Qb)
              }
              if (bb.facetDepthSortFunction = function(bb, Lb) {
                  return Lb.sqDistance - bb.sqDistance
                }, !bb.facetDepthSortFrom) {
                const Lb = this.N_().activeCamera;
                bb.facetDepthSortFrom = Lb ? Lb.position : Hb.l.Zero()
              }
              bb.depthSortedFacets = [];
              for (let Lb = 0; Lb < bb.facetNb; Lb++) {
                const Qb = {
                  ind: 3 * Lb,
                  sqDistance: 0
                };
                bb.depthSortedFacets.push(Qb)
              }
              bb.invertedMatrix = Hb.c.Identity(), bb.facetDepthSortOrigin = Hb.l.Zero()
            }
            bb.bbSize.x = Vb.maximum.x - Vb.minimum.x > Nb.b ? Vb.maximum.x - Vb.minimum.x : Nb.b, bb.bbSize.y = Vb.maximum.y - Vb.minimum.y > Nb.b ? Vb.maximum.y - Vb.minimum.y : Nb.b, bb.bbSize.z = Vb.maximum.z - Vb.minimum.z > Nb.b ? Vb.maximum.z - Vb.minimum.z : Nb.b;
            let fb = bb.bbSize.x > bb.bbSize.y ? bb.bbSize.x : bb.bbSize.y;
            if (fb = fb > bb.bbSize.z ? fb : bb.bbSize.z, bb.subDiv.max = bb.partitioningSubdivisions, bb.subDiv.X = Math.floor(bb.subDiv.max * bb.bbSize.x / fb), bb.subDiv.Y = Math.floor(bb.subDiv.max * bb.bbSize.y / fb), bb.subDiv.Z = Math.floor(bb.subDiv.max * bb.bbSize.z / fb), bb.subDiv.X = bb.subDiv.X < 1 ? 1 : bb.subDiv.X, bb.subDiv.Y = bb.subDiv.Y < 1 ? 1 : bb.subDiv.Y, bb.subDiv.Z = bb.subDiv.Z < 1 ? 1 : bb.subDiv.Z, bb.facetParameters.facetNormals = this.getFacetLocalNormals(), bb.facetParameters.facetPositions = this.getFacetLocalPositions(), bb.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), bb.facetParameters.bInfo = Vb, bb.facetParameters.bbSize = bb.bbSize, bb.facetParameters.subDiv = bb.subDiv, bb.facetParameters.ratio = this.partitioningBBoxRatio, bb.facetParameters.depthSort = bb.facetDepthSort, bb.facetDepthSort && bb.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(bb.invertedMatrix), Hb.l.TransformCoordinatesToRef(bb.facetDepthSortFrom, bb.invertedMatrix, bb.facetDepthSortOrigin), bb.facetParameters.distanceTo = bb.facetDepthSortOrigin), bb.facetParameters.depthSortedFacets = bb.depthSortedFacets, Yb && rb.c.ComputeNormals(Lb, Qb, Yb, bb.facetParameters), bb.facetDepthSort && bb.facetDepthSortEnabled) {
              bb.depthSortedFacets.sort(bb.facetDepthSortFunction);
              const Lb = bb.depthSortedIndices.length / 3 | 0;
              for (let Yb = 0; Yb < Lb; Yb++) {
                const Lb = bb.depthSortedFacets[Yb].ind;
                bb.depthSortedIndices[3 * Yb] = Qb[Lb], bb.depthSortedIndices[3 * Yb + 1] = Qb[Lb + 1], bb.depthSortedIndices[3 * Yb + 2] = Qb[Lb + 2]
              }
              this.updateIndices(bb.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const bb = this._internalAbstractMeshDataInfo._facetData;
            return bb.facetNormals || this.updateFacetData(), bb.facetNormals
          }
          getFacetLocalPositions() {
            const bb = this._internalAbstractMeshDataInfo._facetData;
            return bb.facetPositions || this.updateFacetData(), bb.facetPositions
          }
          getFacetLocalPartitioning() {
            const bb = this._internalAbstractMeshDataInfo._facetData;
            return bb.facetPartitioning || this.updateFacetData(), bb.facetPartitioning
          }
          getFacetPosition(bb) {
            const Lb = Hb.l.Zero();
            return this.getFacetPositionToRef(bb, Lb), Lb
          }
          getFacetPositionToRef(bb, Lb) {
            const Qb = this.getFacetLocalPositions()[bb],
              Yb = this.getWorldMatrix();
            return Hb.l.TransformCoordinatesToRef(Qb, Yb, Lb), this
          }
          getFacetNormal(bb) {
            const Lb = Hb.l.Zero();
            return this.getFacetNormalToRef(bb, Lb), Lb
          }
          getFacetNormalToRef(bb, Lb) {
            const Qb = this.getFacetLocalNormals()[bb];
            return Hb.l.TransformNormalToRef(Qb, this.getWorldMatrix(), Lb), this
          }
          getFacetsAtLocalCoordinates(bb, Lb, Qb) {
            const Yb = this.W9(),
              Vb = this._internalAbstractMeshDataInfo._facetData,
              Hb = Math.floor((bb - Yb.minimum.x * Vb.partitioningBBoxRatio) * Vb.subDiv.X * Vb.partitioningBBoxRatio / Vb.bbSize.x),
              Sb = Math.floor((Lb - Yb.minimum.y * Vb.partitioningBBoxRatio) * Vb.subDiv.Y * Vb.partitioningBBoxRatio / Vb.bbSize.y),
              rb = Math.floor((Qb - Yb.minimum.z * Vb.partitioningBBoxRatio) * Vb.subDiv.Z * Vb.partitioningBBoxRatio / Vb.bbSize.z);
            return Hb < 0 || Hb > Vb.subDiv.max || Sb < 0 || Sb > Vb.subDiv.max || rb < 0 || rb > Vb.subDiv.max ? null : Vb.facetPartitioning[Hb + Vb.subDiv.max * Sb + Vb.subDiv.max * Vb.subDiv.max * rb]
          }
          getClosestFacetAtCoordinates(bb, Lb, Qb, Yb) {
            let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const rb = this.getWorldMatrix(),
              fb = Hb.h.Matrix[5];
            rb.invertToRef(fb);
            const mb = Hb.h.jG[8];
            Hb.l.TransformCoordinatesFromFloatsToRef(bb, Lb, Qb, fb, mb);
            const Ab = this.getClosestFacetAtLocalCoordinates(mb.x, mb.y, mb.z, Yb, Vb, Sb);
            return Yb && Hb.l.TransformCoordinatesFromFloatsToRef(Yb.x, Yb.y, Yb.z, rb, Yb), Ab
          }
          getClosestFacetAtLocalCoordinates(bb, Lb, Qb, Yb) {
            let Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Xb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Gb = null;
            const Tb = this.getFacetLocalPositions(),
              kb = this.getFacetLocalNormals(),
              ib = this.getFacetsAtLocalCoordinates(bb, Lb, Qb);
            if (!ib) return null;
            let ab, lb, Nb, sb, xb = Number.MAX_VALUE;
            for (let zb = 0; zb < ib.length; zb++) lb = ib[zb], Nb = kb[lb], sb = Tb[lb], rb = (bb - sb.x) * Nb.x + (Lb - sb.y) * Nb.y + (Qb - sb.z) * Nb.z, (!wb || wb && Xb && rb >= 0 || wb && !Xb && rb <= 0) && (rb = Nb.x * sb.x + Nb.y * sb.y + Nb.z * sb.z, fb = -(Nb.x * bb + Nb.y * Lb + Nb.z * Qb - rb) / (Nb.x * Nb.x + Nb.y * Nb.y + Nb.z * Nb.z), mb = bb + Nb.x * fb, Ab = Lb + Nb.y * fb, Fb = Qb + Nb.z * fb, Vb = mb - bb, Hb = Ab - Lb, Sb = Fb - Qb, ab = Vb * Vb + Hb * Hb + Sb * Sb, ab < xb && (xb = ab, Gb = lb, Yb && (Yb.x = mb, Yb.y = Ab, Yb.z = Fb)));
            return Gb
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const bb = this._internalAbstractMeshDataInfo._facetData;
            return bb.facetDataEnabled && (bb.facetDataEnabled = !1, bb.facetPositions = [], bb.facetNormals = [], bb.facetPartitioning = new Array, bb.facetParameters = {}, bb.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(bb, Lb) {
            return this
          }
          createNormals(bb) {
            const Lb = this.getVerticesData(Sb.j.PositionKind),
              Qb = this.trb();
            let Yb;
            return Yb = this.isVerticesDataPresent(Sb.j.NormalKind) ? this.getVerticesData(Sb.j.NormalKind) : [], rb.c.ComputeNormals(Lb, Qb, Yb, {
              useRightHandedSystem: this.N_().useRightHandedSystem
            }), this.setVerticesData(Sb.j.NormalKind, Yb, bb), this
          }
          async optimizeIndicesAsync() {
            const bb = this.trb();
            if (!bb) return this;
            const {
              OptimizeIndices: Lb
            } = await Qb.e(711).then((() => Qb(58136)));
            return Lb(bb), this.setIndices(bb, this.getTotalVertices()), this
          }
          alignWithNormal(bb, Lb) {
            Lb || (Lb = sb.c.Y);
            const Qb = Hb.h.jG[0],
              Yb = Hb.h.jG[1];
            return Hb.l.CrossToRef(Lb, bb, Yb), Hb.l.CrossToRef(bb, Yb, Qb), this.rotationQuaternion ? Hb.d.RotationQuaternionFromAxisToRef(Qb, bb, Yb, this.rotationQuaternion) : Hb.l.RotationFromAxisToRef(Qb, bb, Yb, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, kb.h)("EdgesRenderer")
          }
          enableEdgesRendering(bb, Lb, Qb) {
            throw (0, kb.h)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.YC.filter((bb => bb.emitter === this))
          }
        }, (() => {
          const Qb = "function" === typeof Symbol && Symbol.metadata ? Object.create(wb[Symbol.metadata] ?? null) : void 0;
          Lb = [zb.g.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, Yb.i)(bb, null, Lb, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: bb => "_ApplySkeleton" in bb,
              get: bb => bb._ApplySkeleton
            },
            metadata: Qb
          }, null, Xb), Qb && Object.defineProperty(bb, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qb
          })
        })(), bb.OCCLUSION_TYPE_NONE = ((0, Yb.l)(bb, Xb), 0), bb.OCCLUSION_TYPE_OPTIMISTIC = 1, bb.OCCLUSION_TYPE_STRICT = 2, bb.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, bb.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, bb.CULLINGSTRATEGY_STANDARD = 0, bb.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, bb.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, bb.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, bb.DefaultIsPickable = !0, bb
      })(),
      jb = !1;

    function Ib() {
      jb || (jb = !0, (0, gb.e)("BABYLON.AbstractMesh", ob))
    }(Xb = ob.prototype).createOrUpdateSubmeshesOctree ?? (Xb.createOrUpdateSubmeshesOctree = (0, kb.e)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Gb = ob.prototype).getPhysicsImpostor ?? (Gb.getPhysicsImpostor = (0, kb.e)("AbstractMesh", "getPhysicsImpostor")), (Tb = ob.prototype).setPhysicsLinkWith ?? (Tb.setPhysicsLinkWith = (0, kb.e)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(ob.prototype, "occlusionRetryCount") || Object.defineProperty(ob.prototype, "occlusionRetryCount", (0, kb.d)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(ob.prototype, "occlusionType") || Object.defineProperty(ob.prototype, "occlusionType", (0, kb.d)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(ob.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(ob.prototype, "occlusionQueryAlgorithmType", (0, kb.d)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(ob.prototype, "isOccluded") || Object.defineProperty(ob.prototype, "isOccluded", (0, kb.d)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(ob.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(ob.prototype, "isOcclusionQueryInProgress", (0, kb.d)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(ob.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(ob.prototype, "forceRenderingWhenOccluded", (0, kb.d)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(ob.prototype, "occlusionForRenderPassId") || Object.defineProperty(ob.prototype, "occlusionForRenderPassId", (0, kb.d)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(ob.prototype, "decalMap") || Object.defineProperty(ob.prototype, "decalMap", (0, kb.d)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(ob.prototype, "o9") || Object.defineProperty(ob.prototype, "o9", (0, kb.d)("AbstractMesh", "o9")), Object.getOwnPropertyDescriptor(ob.prototype, "physicsImpostor") || Object.defineProperty(ob.prototype, "physicsImpostor", (0, kb.d)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(ob.prototype, "showBoundingBox") || Object.defineProperty(ob.prototype, "showBoundingBox", (0, kb.d)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(ob.prototype, "edgesRenderer") || Object.defineProperty(ob.prototype, "edgesRenderer", (0, kb.d)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(ob.prototype, "renderOutline") || Object.defineProperty(ob.prototype, "renderOutline", (0, kb.d)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(ob.prototype, "renderOverlay") || Object.defineProperty(ob.prototype, "renderOverlay", (0, kb.d)("AbstractMesh", "renderOverlay"))
  },
  44617: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => ib
    });
    var Yb = Qb(40628),
      Vb = Qb(40749),
      Hb = Qb(44613),
      Sb = Qb(44337),
      rb = Qb(44484),
      fb = Qb(44619),
      mb = Qb(44495),
      Ab = Qb(44290),
      Fb = Qb(42366),
      wb = Qb(44211),
      Xb = Qb(44508),
      Gb = Qb(40647),
      Tb = Qb(44625),
      kb = Qb(44258);
    class ib {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(bb) {
        this._boundingBias ? this._boundingBias.qD(bb) : this._boundingBias = bb.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(bb) {
        const Lb = new ib(ib.RandomId(), bb.N_());
        return Lb.applyToMesh(bb), Lb
      }
      get meshes() {
        return this._meshes
      }
      constructor(bb, Lb, Qb) {
        let Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new Yb.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new Yb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Lb || Gb.e.LastCreatedScene, this._scene && (this.id = bb, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.MG(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = Vb, null !== Sb && (this._totalVertices = Sb), Qb ? this.setAllVerticesData(Qb, Vb) : null === Sb && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), Hb && (this.applyToMesh(Hb), Hb.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      N_() {
        return this._scene
      }
      MG() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let bb = 0; bb < this._meshes.length; bb++)
          if (!this._meshes[bb].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const bb = new Set;
        for (const Lb in this._vertexBuffers) bb.add(this._vertexBuffers[Lb].getWrapperBuffer());
        bb.forEach((bb => {
          bb._rebuild()
        }))
      }
      setAllVerticesData(bb, Lb) {
        bb.applyToGeometry(this, Lb), this._notifyUpdate()
      }
      setVerticesData(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        Qb && Array.isArray(Lb) && (Lb = new Float32Array(Lb));
        const Vb = new Sb.j(this._engine, Lb, bb, {
          updatable: Qb,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: Yb,
          label: "Geometry_" + this.id + "_" + bb
        });
        this.setVerticesBuffer(Vb)
      }
      removeVerticesData(bb) {
        this._vertexBuffers[bb] && (this._vertexBuffers[bb].dispose(), delete this._vertexBuffers[bb]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const Vb = bb.getKind();
        this._vertexBuffers[Vb] && Qb && this._vertexBuffers[Vb].dispose(), bb._buffer && bb._ownsBuffer && bb._buffer._increaseReferences(), this._vertexBuffers[Vb] = bb;
        const Hb = this._meshes,
          rb = Hb.length;
        if (Vb === Sb.j.PositionKind) {
          this._totalVertices = Lb ?? bb._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : bb.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const Qb = this._extend && this._extend.minimum || new Yb.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            Vb = this._extend && this._extend.maximum || new Yb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let bb = 0; bb < rb; bb++) {
            const Lb = Hb[bb];
            Lb.buildBoundingInfo(Qb, Vb), Lb._createGlobalSubMesh(Lb.isUnIndexed), Lb.computeWorldMatrix(!0), Lb.synchronizeInstances()
          }
        }
        this._notifyUpdate(Vb)
      }
      updateVerticesDataDirectly(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Vb = this.getVertexBuffer(bb);
        Vb && (Vb.updateDirectly(Lb, Qb, Yb), this._notifyUpdate(bb))
      }
      updateVerticesData(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = this.getVertexBuffer(bb);
        Yb && (Yb.update(Lb), bb === Sb.j.PositionKind && this._updateBoundingInfo(Qb, Lb), this._notifyUpdate(bb))
      }
      _updateBoundingInfo(bb, Lb) {
        if (bb && this._updateExtend(Lb), this._resetPointsArrayCache(), bb) {
          const bb = this._meshes;
          for (const Lb of bb) {
            Lb.hasBoundingInfo ? Lb.W9().reConstruct(this._extend.minimum, this._extend.maximum) : Lb.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const bb = Lb.bC;
            for (const Lb of bb) Lb.refreshBoundingInfo()
          }
        }
      }
      _bind(bb, Lb, Qb, Yb) {
        if (!bb) return;
        void 0 === Lb && (Lb = this._indexBuffer);
        const Vb = this.getVertexBuffers();
        if (!Vb) return;
        if (Lb != this._indexBuffer || !this._vertexArrayObjects && !Yb) return void this._engine.bindBuffers(Vb, Lb, bb, Qb);
        const Hb = Yb || this._vertexArrayObjects,
          Sb = this._engine;
        Hb[bb.key] || (Hb[bb.key] = Sb.recordVertexArrayObject(Vb, Lb, bb, Qb)), Sb.bindVertexArrayObject(Hb[bb.key], Lb)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(bb, Lb, Qb) {
        const Yb = this.getVertexBuffer(bb);
        return Yb ? Yb.getFloatData(this._totalVertices, Qb || Lb && 1 !== this._meshes.length) : null
      }
      copyVerticesData(bb, Lb) {
        const Qb = this.getVertexBuffer(bb);
        if (!Qb) return;
        Lb[bb] || (Lb[bb] = new Float32Array(this._totalVertices * Qb.getSize()));
        const Yb = Qb.getData();
        Yb && (0, kb.g)(Yb, Qb.getSize(), Qb.type, Qb.byteOffset, Qb.byteStride, Qb.normalized, this._totalVertices, Lb[bb])
      }
      isVertexBufferUpdatable(bb) {
        const Lb = this._vertexBuffers[bb];
        return !!Lb && Lb.isUpdatable()
      }
      getVertexBuffer(bb) {
        return this.isReady() ? this._vertexBuffers[bb] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(bb) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[bb] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(bb)
      }
      getVerticesDataKinds() {
        const bb = [];
        let Lb;
        if (!this._vertexBuffers && this._delayInfo)
          for (Lb in this._delayInfo) bb.push(Lb);
        else
          for (Lb in this._vertexBuffers) bb.push(Lb);
        return bb
      }
      updateIndices(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const Yb = bb.length !== this._indices.length;
            if (Qb || (this._indices = bb.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, bb, Lb), Yb)
              for (const bb of this._meshes) bb._createGlobalSubMesh(!0)
          } else this.setIndices(bb, null, !0)
      }
      setIndexBuffer(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = bb, this._totalVertices = Lb, this._totalIndices = Qb, bb.is32Bits = null === Yb ? Lb > 65535 : Yb;
        for (const Vb of this._meshes) Vb._createGlobalSubMesh(!0), Vb.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = bb, this._indexBufferIsUpdatable = Qb, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, Qb, "Geometry_" + this.id + "_IndexBuffer")), void 0 != Lb && (this._totalVertices = Lb);
        for (const Vb of this._meshes) Vb._createGlobalSubMesh(!Yb), Vb.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      trb(bb, Lb) {
        if (!this.isReady()) return null;
        const Qb = this._indices;
        return Lb || bb && 1 !== this._meshes.length ? Qb.slice() : Qb
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        bb && this._vertexArrayObjects && this._vertexArrayObjects[bb.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[bb.key]), delete this._vertexArrayObjects[bb.key])
      }
      releaseForMesh(bb, Lb) {
        const Qb = this._meshes,
          Yb = Qb.indexOf(bb); - 1 !== Yb && (Qb.splice(Yb, 1), this._vertexArrayObjects && bb._invalidateInstanceVertexArrayObject(), bb._geometry = null, 0 === Qb.length && Lb && this.dispose())
      }
      applyToMesh(bb) {
        if (bb._geometry === this) return;
        const Lb = bb._geometry;
        Lb && Lb.releaseForMesh(bb), this._vertexArrayObjects && bb._invalidateInstanceVertexArrayObject();
        const Qb = this._meshes;
        bb._geometry = this, bb._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), Qb.push(bb), this.isReady() ? this._applyToMesh(bb) : this._boundingInfo && bb.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!bb && (bb = this.getVerticesData(Sb.j.PositionKind), !bb)) return;
          this._extend = (0, Xb.g)(bb, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(bb) {
        for (const Lb in this._vertexBuffers) {
          const Qb = this._vertexBuffers[Lb];
          Qb._buffer.getBuffer() || Qb.create(), Lb === Sb.j.PositionKind && (this._extend || this._updateExtend(), bb.buildBoundingInfo(this._extend.minimum, this._extend.maximum), bb._createGlobalSubMesh(bb.isUnIndexed), bb._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), bb._syncGeometryWithMorphTargetManager(), bb.synchronizeInstances()
      }
      _notifyUpdate(bb) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, bb), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const Lb of this._meshes) Lb._markSubMeshesAsAttributesDirty()
      }
      load(bb, Lb) {
        2 !== this.delayLoadState && (this.isReady() ? Lb && Lb() : (this.delayLoadState = 2, this._queueLoad(bb, Lb)))
      }
      _queueLoad(bb, Lb) {
        this.delayLoadingFile && (bb.addPendingData(this), (async () => {
          try {
            const Qb = await bb._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void bb.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(Qb), this), this.delayLoadState = 1, this._delayInfo = [], bb.removePendingData(this);
            const Yb = this._meshes,
              Vb = Yb.length;
            for (let bb = 0; bb < Vb; bb++) this._applyToMesh(Yb[bb]);
            Lb && Lb()
          } catch (Qb) {
            bb.removePendingData(this), bb.nC || Fb.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${Qb}`)
          }
        })())
      }
      toLeftHanded() {
        const bb = this.trb(!1);
        if (null != bb && bb.length > 0) {
          for (let Lb = 0; Lb < bb.length; Lb += 3) {
            const Qb = bb[Lb + 0];
            bb[Lb + 0] = bb[Lb + 2], bb[Lb + 2] = Qb
          }
          this.setIndices(bb)
        }
        const Lb = this.getVerticesData(Sb.j.PositionKind, !1);
        if (null != Lb && Lb.length > 0) {
          for (let bb = 0; bb < Lb.length; bb += 3) Lb[bb + 2] = -Lb[bb + 2];
          this.setVerticesData(Sb.j.PositionKind, Lb, !1)
        }
        const Qb = this.getVerticesData(Sb.j.NormalKind, !1);
        if (null != Qb && Qb.length > 0) {
          for (let bb = 0; bb < Qb.length; bb += 3) Qb[bb + 2] = -Qb[bb + 2];
          this.setVerticesData(Sb.j.NormalKind, Qb, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const bb = this.getVerticesData(Sb.j.PositionKind);
        if (!bb || 0 === bb.length) return !1;
        for (let Lb = 3 * this._positionsCache.length, Qb = this._positionsCache.length; Lb < bb.length; Lb += 3, ++Qb) this._positionsCache[Qb] = Yb.l.FromArray(bb, Lb);
        for (let Lb = 0, Qb = 0; Lb < bb.length; Lb += 3, ++Qb) this._positionsCache[Qb].set(bb[0 + Lb], bb[1 + Lb], bb[2 + Lb]);
        return this._positionsCache.length = bb.length / 3, this._positions = this._positionsCache, !0
      }
      nC() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const Qb in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[Qb]);
          this._vertexArrayObjects = {};
          const bb = this._meshes,
            Lb = bb.length;
          for (let Qb = 0; Qb < Lb; Qb++) bb[Qb]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const bb = this._meshes,
          Lb = bb.length;
        let Qb;
        for (Qb = 0; Qb < Lb; Qb++) this.releaseForMesh(bb[Qb]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const Yb in this._vertexBuffers) this._vertexBuffers[Yb].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const bb = this._parentContainer.geometries.indexOf(this);
          bb > -1 && this._parentContainer.geometries.splice(bb, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(bb) {
        const Lb = new ib(bb, this._scene),
          Qb = this.trb(void 0, !0);
        Qb && Lb.setIndices(Qb);
        let Yb, Vb = !1;
        for (Yb in this._vertexBuffers) {
          const bb = this.getVertexBuffer(Yb),
            Qb = bb.getData();
          if (!Qb) continue;
          const Hb = bb.isUpdatable(),
            rb = bb.getSize(),
            {
              type: fb,
              byteOffset: mb,
              byteStride: Ab,
              normalized: Fb
            } = bb;
          Vb = Vb || Hb;
          let wb = this._totalVertices;
          if (bb.getIsInstanced()) {
            let bb;
            bb = Qb instanceof Array ? 4 * Qb.length : Qb.byteLength, wb = bb / Ab
          }
          const Xb = (0, kb.u)(Qb, rb, fb, mb, Ab, wb, !0),
            Gb = new Sb.j(this._engine, Xb, Yb, {
              updatable: Hb,
              useBytes: !1,
              stride: rb,
              size: rb,
              offset: 0,
              type: fb,
              normalized: Fb,
              takeBufferOwnership: !0,
              instanced: bb.getIsInstanced()
            });
          Lb.setVerticesBuffer(Gb, wb)
        }
        for (Yb in Lb._updatable = Vb, Lb.delayLoadState = this.delayLoadState, Lb.delayLoadingFile = this.delayLoadingFile, Lb._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) Lb._delayInfo = Lb._delayInfo || [], Lb._delayInfo.push(Yb);
        return Lb._boundingInfo = new mb.b(this._extend.minimum, this._extend.maximum), Lb
      }
      serialize() {
        const bb = {};
        return bb.id = this.id, bb.uniqueId = this.uniqueId, bb.updatable = this._updatable, wb.e && wb.e.HasTags(this) && (bb.tags = wb.e.GetTags(this)), bb
      }
      _toNumberArray(bb) {
        return Array.isArray(bb) ? bb : Array.prototype.slice.call(bb)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const bb in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, bb) && (this._vertexBuffers[bb]._buffer._data = null)
      }
      serializeVerticeData() {
        const bb = this.serialize();
        return this.isVerticesDataPresent(Sb.j.PositionKind) && (bb.positions = this._toNumberArray(this.getVerticesData(Sb.j.PositionKind)), this.isVertexBufferUpdatable(Sb.j.PositionKind) && (bb.positionsUpdatable = !0)), this.isVerticesDataPresent(Sb.j.NormalKind) && (bb.normals = this._toNumberArray(this.getVerticesData(Sb.j.NormalKind)), this.isVertexBufferUpdatable(Sb.j.NormalKind) && (bb.normalsUpdatable = !0)), this.isVerticesDataPresent(Sb.j.TangentKind) && (bb.tangents = this._toNumberArray(this.getVerticesData(Sb.j.TangentKind)), this.isVertexBufferUpdatable(Sb.j.TangentKind) && (bb.tangentsUpdatable = !0)), this.isVerticesDataPresent(Sb.j.UVKind) && (bb.uvs = this._toNumberArray(this.getVerticesData(Sb.j.UVKind)), this.isVertexBufferUpdatable(Sb.j.UVKind) && (bb.uvsUpdatable = !0)), this.isVerticesDataPresent(Sb.j.UV2Kind) && (bb.uvs2 = this._toNumberArray(this.getVerticesData(Sb.j.UV2Kind)), this.isVertexBufferUpdatable(Sb.j.UV2Kind) && (bb.uvs2Updatable = !0)), this.isVerticesDataPresent(Sb.j.UV3Kind) && (bb.uvs3 = this._toNumberArray(this.getVerticesData(Sb.j.UV3Kind)), this.isVertexBufferUpdatable(Sb.j.UV3Kind) && (bb.uvs3Updatable = !0)), this.isVerticesDataPresent(Sb.j.UV4Kind) && (bb.uvs4 = this._toNumberArray(this.getVerticesData(Sb.j.UV4Kind)), this.isVertexBufferUpdatable(Sb.j.UV4Kind) && (bb.uvs4Updatable = !0)), this.isVerticesDataPresent(Sb.j.UV5Kind) && (bb.uvs5 = this._toNumberArray(this.getVerticesData(Sb.j.UV5Kind)), this.isVertexBufferUpdatable(Sb.j.UV5Kind) && (bb.uvs5Updatable = !0)), this.isVerticesDataPresent(Sb.j.UV6Kind) && (bb.uvs6 = this._toNumberArray(this.getVerticesData(Sb.j.UV6Kind)), this.isVertexBufferUpdatable(Sb.j.UV6Kind) && (bb.uvs6Updatable = !0)), this.isVerticesDataPresent(Sb.j.ColorKind) && (bb.colors = this._toNumberArray(this.getVerticesData(Sb.j.ColorKind)), this.isVertexBufferUpdatable(Sb.j.ColorKind) && (bb.colorsUpdatable = !0)), this.isVerticesDataPresent(Sb.j.MatricesIndicesKind) && (bb.matricesIndices = this._toNumberArray(this.getVerticesData(Sb.j.MatricesIndicesKind)), bb.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(Sb.j.MatricesIndicesKind) && (bb.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(Sb.j.MatricesWeightsKind) && (bb.matricesWeights = this._toNumberArray(this.getVerticesData(Sb.j.MatricesWeightsKind)), this.isVertexBufferUpdatable(Sb.j.MatricesWeightsKind) && (bb.matricesWeightsUpdatable = !0)), bb.indices = this._toNumberArray(this.trb()), bb
      }
      static ExtractFromMesh(bb, Lb) {
        const Qb = bb._geometry;
        return Qb ? Qb.copy(Lb) : null
      }
      static RandomId() {
        return Ab.g.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(bb, Lb) {
        for (let Qb = 0; Qb < Lb.geometries.length; Qb++)
          if (Lb.geometries[Qb]._loadedUniqueId === bb) return Lb.geometries[Qb];
        return null
      }
      static _ImportGeometry(bb, Lb) {
        const Qb = Lb.N_(),
          Yb = bb.geometryUniqueId,
          Hb = bb.geometryId;
        if (Yb || Hb) {
          const bb = Yb ? this._GetGeometryByLoadedUniqueId(Yb, Qb) : Qb.getGeometryById(Hb);
          bb && bb.applyToMesh(Lb)
        } else if (bb instanceof ArrayBuffer) {
          const Qb = Lb._binaryInfo;
          if (Qb.positionsAttrDesc && Qb.positionsAttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.positionsAttrDesc.offset, Qb.positionsAttrDesc.count);
            Lb.setVerticesData(Sb.j.PositionKind, Yb, !1)
          }
          if (Qb.normalsAttrDesc && Qb.normalsAttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.normalsAttrDesc.offset, Qb.normalsAttrDesc.count);
            Lb.setVerticesData(Sb.j.NormalKind, Yb, !1)
          }
          if (Qb.tangetsAttrDesc && Qb.tangetsAttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.tangetsAttrDesc.offset, Qb.tangetsAttrDesc.count);
            Lb.setVerticesData(Sb.j.TangentKind, Yb, !1)
          }
          if (Qb.uvsAttrDesc && Qb.uvsAttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.uvsAttrDesc.offset, Qb.uvsAttrDesc.count);
            if (Tb.d)
              for (let bb = 1; bb < Yb.length; bb += 2) Yb[bb] = 1 - Yb[bb];
            Lb.setVerticesData(Sb.j.UVKind, Yb, !1)
          }
          if (Qb.uvs2AttrDesc && Qb.uvs2AttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.uvs2AttrDesc.offset, Qb.uvs2AttrDesc.count);
            if (Tb.d)
              for (let bb = 1; bb < Yb.length; bb += 2) Yb[bb] = 1 - Yb[bb];
            Lb.setVerticesData(Sb.j.UV2Kind, Yb, !1)
          }
          if (Qb.uvs3AttrDesc && Qb.uvs3AttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.uvs3AttrDesc.offset, Qb.uvs3AttrDesc.count);
            if (Tb.d)
              for (let bb = 1; bb < Yb.length; bb += 2) Yb[bb] = 1 - Yb[bb];
            Lb.setVerticesData(Sb.j.UV3Kind, Yb, !1)
          }
          if (Qb.uvs4AttrDesc && Qb.uvs4AttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.uvs4AttrDesc.offset, Qb.uvs4AttrDesc.count);
            if (Tb.d)
              for (let bb = 1; bb < Yb.length; bb += 2) Yb[bb] = 1 - Yb[bb];
            Lb.setVerticesData(Sb.j.UV4Kind, Yb, !1)
          }
          if (Qb.uvs5AttrDesc && Qb.uvs5AttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.uvs5AttrDesc.offset, Qb.uvs5AttrDesc.count);
            if (Tb.d)
              for (let bb = 1; bb < Yb.length; bb += 2) Yb[bb] = 1 - Yb[bb];
            Lb.setVerticesData(Sb.j.UV5Kind, Yb, !1)
          }
          if (Qb.uvs6AttrDesc && Qb.uvs6AttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.uvs6AttrDesc.offset, Qb.uvs6AttrDesc.count);
            if (Tb.d)
              for (let bb = 1; bb < Yb.length; bb += 2) Yb[bb] = 1 - Yb[bb];
            Lb.setVerticesData(Sb.j.UV6Kind, Yb, !1)
          }
          if (Qb.colorsAttrDesc && Qb.colorsAttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.colorsAttrDesc.offset, Qb.colorsAttrDesc.count);
            Lb.setVerticesData(Sb.j.ColorKind, Yb, !1, Qb.colorsAttrDesc.stride)
          }
          if (Qb.matricesIndicesAttrDesc && Qb.matricesIndicesAttrDesc.count > 0) {
            const Yb = new Int32Array(bb, Qb.matricesIndicesAttrDesc.offset, Qb.matricesIndicesAttrDesc.count),
              Vb = [];
            for (let bb = 0; bb < Yb.length; bb++) {
              const Lb = Yb[bb];
              Vb.push(255 & Lb), Vb.push((65280 & Lb) >> 8), Vb.push((16711680 & Lb) >> 16), Vb.push(Lb >> 24 & 255)
            }
            Lb.setVerticesData(Sb.j.MatricesIndicesKind, Vb, !1)
          }
          if (Qb.matricesIndicesExtraAttrDesc && Qb.matricesIndicesExtraAttrDesc.count > 0) {
            const Yb = new Int32Array(bb, Qb.matricesIndicesExtraAttrDesc.offset, Qb.matricesIndicesExtraAttrDesc.count),
              Vb = [];
            for (let bb = 0; bb < Yb.length; bb++) {
              const Lb = Yb[bb];
              Vb.push(255 & Lb), Vb.push((65280 & Lb) >> 8), Vb.push((16711680 & Lb) >> 16), Vb.push(Lb >> 24 & 255)
            }
            Lb.setVerticesData(Sb.j.MatricesIndicesExtraKind, Vb, !1)
          }
          if (Qb.matricesWeightsAttrDesc && Qb.matricesWeightsAttrDesc.count > 0) {
            const Yb = new Float32Array(bb, Qb.matricesWeightsAttrDesc.offset, Qb.matricesWeightsAttrDesc.count);
            Lb.setVerticesData(Sb.j.MatricesWeightsKind, Yb, !1)
          }
          if (Qb.indicesAttrDesc && Qb.indicesAttrDesc.count > 0) {
            const Yb = new Int32Array(bb, Qb.indicesAttrDesc.offset, Qb.indicesAttrDesc.count);
            Lb.setIndices(Yb, null)
          }
          if (Qb.subMeshesAttrDesc && Qb.subMeshesAttrDesc.count > 0) {
            const Yb = new Int32Array(bb, Qb.subMeshesAttrDesc.offset, 5 * Qb.subMeshesAttrDesc.count);
            Lb.bC = [];
            for (let bb = 0; bb < Qb.subMeshesAttrDesc.count; bb++) {
              const Qb = Yb[5 * bb + 0],
                Vb = Yb[5 * bb + 1],
                Hb = Yb[5 * bb + 2],
                Sb = Yb[5 * bb + 3],
                fb = Yb[5 * bb + 4];
              rb.b.AddToMesh(Qb, Vb, Hb, Sb, fb, Lb)
            }
          }
        } else if (bb.positions && bb.normals && bb.indices) {
          if (Lb.setVerticesData(Sb.j.PositionKind, bb.positions, bb.positions._updatable || bb.positionsUpdatable), Lb.setVerticesData(Sb.j.NormalKind, bb.normals, bb.normals._updatable || bb.normalsUpdatable), bb.tangents && Lb.setVerticesData(Sb.j.TangentKind, bb.tangents, bb.tangents._updatable || bb.tangentsUpdatable), bb.uvs && Lb.setVerticesData(Sb.j.UVKind, bb.uvs, bb.uvs._updatable || bb.uvsUpdatable), bb.uvs2 && Lb.setVerticesData(Sb.j.UV2Kind, bb.uvs2, bb.uvs2._updatable || bb.uvs2Updatable), bb.uvs3 && Lb.setVerticesData(Sb.j.UV3Kind, bb.uvs3, bb.uvs3._updatable || bb.uvs3Updatable), bb.uvs4 && Lb.setVerticesData(Sb.j.UV4Kind, bb.uvs4, bb.uvs4._updatable || bb.uvs4Updatable), bb.uvs5 && Lb.setVerticesData(Sb.j.UV5Kind, bb.uvs5, bb.uvs5._updatable || bb.uvs5Updatable), bb.uvs6 && Lb.setVerticesData(Sb.j.UV6Kind, bb.uvs6, bb.uvs6._updatable || bb.uvs6Updatable), bb.colors && Lb.setVerticesData(Sb.j.ColorKind, Vb.e.CheckColors4(bb.colors, bb.positions.length / 3), bb.colors._updatable), bb.matricesIndices)
            if (bb.matricesIndices._isExpanded || bb.matricesIndicesExpanded) delete bb.matricesIndices._isExpanded, delete bb.matricesIndicesExpanded, Lb.setVerticesData(Sb.j.MatricesIndicesKind, bb.matricesIndices, bb.matricesIndices._updatable || bb.matricesIndicesUpdatable);
            else {
              const Qb = [];
              for (let Lb = 0; Lb < bb.matricesIndices.length; Lb++) {
                const Yb = bb.matricesIndices[Lb];
                Qb.push(255 & Yb), Qb.push((65280 & Yb) >> 8), Qb.push((16711680 & Yb) >> 16), Qb.push(Yb >> 24 & 255)
              }
              Lb.setVerticesData(Sb.j.MatricesIndicesKind, Qb, bb.matricesIndices._updatable || bb.matricesIndicesUpdatable)
            } if (bb.matricesIndicesExtra)
            if (bb.matricesIndicesExtraExpanded || bb.matricesIndicesExtra._isExpanded) delete bb.matricesIndices._isExpanded, delete bb.matricesIndicesExtraExpanded, Lb.setVerticesData(Sb.j.MatricesIndicesExtraKind, bb.matricesIndicesExtra, bb.matricesIndicesExtra._updatable || bb.matricesIndicesExtraUpdatable);
            else {
              const Qb = [];
              for (let Lb = 0; Lb < bb.matricesIndicesExtra.length; Lb++) {
                const Yb = bb.matricesIndicesExtra[Lb];
                Qb.push(255 & Yb), Qb.push((65280 & Yb) >> 8), Qb.push((16711680 & Yb) >> 16), Qb.push(Yb >> 24 & 255)
              }
              Lb.setVerticesData(Sb.j.MatricesIndicesExtraKind, Qb, bb.matricesIndicesExtra._updatable || bb.matricesIndicesExtraUpdatable)
            } bb.matricesWeights && (ib._CleanMatricesWeights(bb, Lb), Lb.setVerticesData(Sb.j.MatricesWeightsKind, bb.matricesWeights, bb.matricesWeights._updatable)), bb.matricesWeightsExtra && Lb.setVerticesData(Sb.j.MatricesWeightsExtraKind, bb.matricesWeightsExtra, bb.matricesWeights._updatable), Lb.setIndices(bb.indices, null)
        }
        if (bb.bC) {
          Lb.bC = [];
          for (let Qb = 0; Qb < bb.bC.length; Qb++) {
            const Yb = bb.bC[Qb];
            rb.b.AddToMesh(Yb.materialIndex, Yb.verticesStart, Yb.verticesCount, Yb.indexStart, Yb.indexCount, Lb)
          }
        }
        Lb._shouldGenerateFlatShading && (Lb.convertToFlatShadedMesh(), Lb._shouldGenerateFlatShading = !1), Lb.computeWorldMatrix(!0), Qb.onMeshImportedObservable.notifyObservers(Lb)
      }
      static _CleanMatricesWeights(bb, Lb) {
        const Qb = .001;
        if (!fb.b.CleanBoneMatrixWeights) return;
        let Yb;
        if (!(bb.skeletonId > -1)) return;
        {
          const Qb = Lb.N_().getLastSkeletonById(bb.skeletonId);
          if (!Qb) return;
          Yb = Qb.bones.length
        }
        const Vb = Lb.getVerticesData(Sb.j.MatricesIndicesKind),
          Hb = Lb.getVerticesData(Sb.j.MatricesIndicesExtraKind),
          rb = bb.matricesWeights,
          mb = bb.matricesWeightsExtra,
          Ab = bb.numBoneInfluencer,
          Fb = rb.length;
        for (let Sb = 0; Sb < Fb; Sb += 4) {
          let bb = 0,
            Lb = -1;
          for (let Yb = 0; Yb < 4; Yb++) {
            const Vb = rb[Sb + Yb];
            bb += Vb, Vb < Qb && Lb < 0 && (Lb = Yb)
          }
          if (mb)
            for (let Yb = 0; Yb < 4; Yb++) {
              const Vb = mb[Sb + Yb];
              bb += Vb, Vb < Qb && Lb < 0 && (Lb = Yb + 4)
            }
          if ((Lb < 0 || Lb > Ab - 1) && (Lb = Ab - 1), bb > Qb) {
            const Lb = 1 / bb;
            for (let bb = 0; bb < 4; bb++) rb[Sb + bb] *= Lb;
            if (mb)
              for (let bb = 0; bb < 4; bb++) mb[Sb + bb] *= Lb
          } else Lb >= 4 ? (mb[Sb + Lb - 4] = 1 - bb, Hb[Sb + Lb - 4] = Yb) : (rb[Sb + Lb] = 1 - bb, Vb[Sb + Lb] = Yb)
        }
        Lb.setVerticesData(Sb.j.MatricesIndicesKind, Vb), bb.matricesWeightsExtra && Lb.setVerticesData(Sb.j.MatricesIndicesExtraKind, Hb)
      }
      static Parse(bb, Lb, Qb) {
        const Vb = new ib(bb.id, Lb, void 0, bb.updatable);
        return Vb._loadedUniqueId = bb.uniqueId, wb.e && wb.e.AddTagsTo(Vb, bb.tags), bb.delayLoadingFile ? (Vb.delayLoadState = 4, Vb.delayLoadingFile = Qb + bb.delayLoadingFile, Vb._boundingInfo = new mb.b(Yb.l.FromArray(bb.boundingBoxMinimum), Yb.l.FromArray(bb.boundingBoxMaximum)), Vb._delayInfo = [], bb.hasUVs && Vb._delayInfo.push(Sb.j.UVKind), bb.hasUVs2 && Vb._delayInfo.push(Sb.j.UV2Kind), bb.hasUVs3 && Vb._delayInfo.push(Sb.j.UV3Kind), bb.hasUVs4 && Vb._delayInfo.push(Sb.j.UV4Kind), bb.hasUVs5 && Vb._delayInfo.push(Sb.j.UV5Kind), bb.hasUVs6 && Vb._delayInfo.push(Sb.j.UV6Kind), bb.hasColors && Vb._delayInfo.push(Sb.j.ColorKind), bb.hasMatricesIndices && Vb._delayInfo.push(Sb.j.MatricesIndicesKind), bb.hasMatricesWeights && Vb._delayInfo.push(Sb.j.MatricesWeightsKind), Vb._delayLoadingFunction = Hb.c.ImportVertexData) : Hb.c.ImportVertexData(bb, Vb), Lb.pushGeometry(Vb, !0), Vb
      }
    }
  },
  44661: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb,
      g: () => Gb
    });
    var Yb = Qb(40628),
      Vb = Qb(42366),
      Hb = Qb(44630),
      Sb = Qb(44600),
      rb = Qb(42357),
      fb = Qb(44639),
      mb = Qb(44337),
      Ab = Qb(40674);
    class Fb extends Hb.d {
      constructor(bb, Lb) {
        super(bb, Lb.N_()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Lb.jYb(this), this._sourceMesh = Lb, this._unIndexed = Lb._unIndexed, this.position.qD(Lb.position), this.rotation.qD(Lb.rotation), this.gF.qD(Lb.gF), Lb.rotationQuaternion && (this.rotationQuaternion = Lb.rotationQuaternion.clone()), this.animations = Lb.animations.slice();
        for (const Qb of Lb.getAnimationRanges()) null != Qb && this.createAnimationRange(Qb.name, Qb.from, Qb.to);
        if (this.infiniteDistance = Lb.infiniteDistance, this.setPivotMatrix(Lb.getPivotMatrix()), Lb.skeleton || Lb.morphTargetManager || !Lb.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const bb = Lb.W9();
          this.buildBoundingInfo(bb.minimum, bb.maximum)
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
      set receiveShadows(bb) {
        this._sourceMesh?.receiveShadows !== bb && Vb.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(bb) {
        this._sourceMesh?.material !== bb && Vb.d.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(bb) {
        this._sourceMesh?.visibility !== bb && Vb.d.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(bb) {
        this._sourceMesh?.skeleton !== bb && Vb.d.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(bb) {
        this._sourceMesh && bb !== this._sourceMesh.renderingGroupId && Vb.d.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(bb) {
        this._sourceMesh && bb !== this._sourceMesh.meshBlendingTag && Vb.d.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get rFb() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(bb) {
        return this._sourceMesh.createInstance(bb)
      }
      isReady() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(bb, !0)
      }
      getVerticesData(bb, Lb, Qb) {
        return this._sourceMesh.getVerticesData(bb, Lb, Qb)
      }
      copyVerticesData(bb, Lb) {
        this._sourceMesh.copyVerticesData(bb, Lb)
      }
      getVertexBuffer(bb, Lb) {
        return this._sourceMesh.getVertexBuffer(bb, Lb)
      }
      setVerticesData(bb, Lb, Qb, Yb) {
        return this.rFb && this.rFb.setVerticesData(bb, Lb, Qb, Yb), this.rFb
      }
      updateVerticesData(bb, Lb, Qb, Yb) {
        return this.rFb && this.rFb.updateVerticesData(bb, Lb, Qb, Yb), this.rFb
      }
      setIndices(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.rFb && this.rFb.setIndices(bb, Lb), this.rFb
      }
      isVerticesDataPresent(bb) {
        return this._sourceMesh.isVerticesDataPresent(bb)
      }
      trb() {
        return this._sourceMesh.trb()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let bb, Lb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.W9().isLocked) return this;
        bb = "object" === typeof Lb ? Lb : {
          applySkeleton: Lb,
          applyMorph: Qb
        };
        const Yb = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(bb, null, mb.j.PositionKind), Yb), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(bb, Lb) {
        if (super._activate(bb, Lb), this._sourceMesh.bC || Vb.d.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, bb), Lb) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== fb.i.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new Yb.c);
          const bb = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, Yb.h.jG[7].qD(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.qD(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.qD(Yb.h.jG[7]), this._currentLOD._masterMesh = bb, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get P_() {
        return !0
      }
      getLOD(bb) {
        if (!bb) return this;
        const Lb = this.rFb.getLODLevels();
        if (Lb && 0 !== Lb.length) {
          const Lb = this.W9();
          this._currentLOD = this.rFb.getLOD(bb, Lb.tAb)
        } else this._currentLOD = this.rFb;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(bb) {
        return this.rFb._preActivateForIntermediateRendering(bb)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.bC)
          for (let bb = 0; bb < this._sourceMesh.bC.length; bb++) this._sourceMesh.bC[bb].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.W9().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Yb = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(bb);
        if (rb.d.DeepCopy(this, Yb, ["name", "bC", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "rFb", "P_", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "SFb", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "kFb", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), Lb && (Yb.parent = Lb), !Qb)
          for (let Vb = 0; Vb < this.N_().meshes.length; Vb++) {
            const bb = this.N_().meshes[Vb];
            bb.parent === this && bb.clone(bb.name, Yb)
          }
        return Yb.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(Yb), Yb
      }
      dispose(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.EYb(this), super.dispose(bb, Lb)
      }
      _serializeAsParent(bb) {
        super._serializeAsParent(bb), bb.parentId = this._sourceMesh.uniqueId, bb.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Yb = this.clone("Clone of " + (this.name || this.id), bb || this.parent, !0, Lb && Lb.newSourcedMesh);
        Yb && Qb && Qb(this, Yb);
        for (const Vb of this.getChildTransformNodes(!0)) Vb.instantiateHierarchy(Yb, Lb, Qb);
        return Yb
      }
    }
    let wb = !1;

    function Xb(bb, Lb, Qb, Yb, Vb) {
      for (let Hb = 0; Hb < Lb.length; Hb++) {
        const Sb = bb[Lb[Hb]] ?? 0,
          rb = Vb + Qb[Hb];
        Sb.toArray ? Sb.toArray(Yb, rb) : Sb.copyToArray ? Sb.copyToArray(Yb, rb) : Yb[rb] = Sb
      }
    }

    function Gb() {
      wb || (wb = !0, Sb.b._instancedMeshFactory = (bb, Lb) => {
        const Qb = new Fb(bb, Lb);
        if (Lb.o9) {
          Qb.o9 = {};
          for (const bb in Lb.o9) Qb.o9[bb] = Lb.o9[bb]
        }
        return Qb
      }, Sb.b.prototype.K9 = function(bb, Lb) {
        if (!this.o9) {
          this.o9 = {};
          for (const bb of this.instances) bb.o9 = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.MG().getCaps().vertexArrayObject ? {} : void 0
        }), this.o9[bb] = null, this._userInstancedBuffersStorage.strides[bb] = Lb;
        const Qb = this._userInstancedBuffersStorage;
        Qb.interleavedKinds = [], Qb.interleavedOffsets = [], Qb.interleavedRowStride = 0;
        for (const Yb in Qb.strides) Qb.interleavedKinds.push(Yb), Qb.interleavedOffsets.push(Qb.interleavedRowStride), Qb.interleavedRowStride += Qb.strides[Yb];
        Qb.interleavedData = new Float32Array(32 * Qb.interleavedRowStride);
        for (const Yb in Qb.interleavedBuffers) Qb.interleavedBuffers[Yb].buffer.dispose();
        Qb.interleavedBuffers = {}, Qb.vertexBuffers[bb] = null;
        for (const Yb of this.instances) Yb.o9[bb] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, Sb.b.prototype._processInstancedBuffers = function(bb, Lb) {
        const Qb = this._userInstancedBuffersStorage,
          Yb = Qb.interleavedRowStride;
        if (!Yb) return;
        const Vb = bb ? bb.length : 0,
          Hb = (Vb + 1) * Yb;
        let Sb = Qb.interleavedData;
        if (Sb.length < Hb) {
          let bb = Sb.length;
          for (; bb < Hb;) bb *= 2;
          Sb = Qb.interleavedData = new Float32Array(bb)
        }
        const rb = Qb.interleavedKinds,
          fb = Qb.interleavedOffsets;
        let Ab = 0;
        Lb && (Xb(this.o9, rb, fb, Sb, Ab), Ab += Yb);
        for (let mb = 0; mb < Vb; mb++) Xb(bb[mb].o9, rb, fb, Sb, Ab), Ab += Yb;
        let Fb = "shared",
          wb = Qb.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (Fb = this._instanceDataStorage.engine.currentRenderPassId, Qb.renderPasses || (Qb.renderPasses = {}), Qb.renderPasses[Fb] || (Qb.renderPasses[Fb] = {}), wb = Qb.renderPasses[Fb]);
        const Gb = Qb.interleavedBuffers[Fb];
        let Tb = !Gb || Gb.data !== Sb;
        for (let mb = 0; !Tb && mb < rb.length; mb++) Tb = !wb[rb[mb]];
        if (!Tb) return void Gb.buffer.updateDirectly(Sb, 0);
        Gb?.buffer.dispose();
        const kb = new mb.b(this.MG(), Sb, !0, Yb, !1, !0);
        for (let mb = 0; mb < rb.length; mb++) {
          const bb = rb[mb],
            Lb = kb.createVertexBuffer(bb, fb[mb], Qb.strides[bb]);
          Lb.hashCode += Lb.byteOffset * 2 ** 24, wb[bb] = Lb
        }
        Qb.interleavedBuffers[Fb] = {
          buffer: kb,
          data: Sb
        }, this._invalidateInstanceVertexArrayObject()
      }, Sb.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const bb in this._userInstancedBuffersStorage.vertexArrayObjects) this.MG().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[bb]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, Sb.b.prototype._disposeInstanceSpecificData = function() {
        for (const Lb in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[Lb].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const Lb in this.o9) this._userInstancedBuffersStorage.vertexBuffers[Lb] && this._userInstancedBuffersStorage.vertexBuffers[Lb].dispose();
        const bb = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (bb) {
          for (const Lb in bb) bb[Lb].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.o9 = {}
      }, (0, Ab.e)("BABYLON.InstancedMesh", Fb))
    }
  },
  44600: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => vb,
      f: () => db,
      j: () => cb
    });
    var Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib = Qb(40655),
      ab = Qb(44290),
      lb = Qb(44226),
      Nb = Qb(42357),
      sb = Qb(44211),
      xb = Qb(44605),
      zb = Qb(44413),
      Pb = Qb(40628),
      gb = Qb(40749),
      Jb = Qb(44415),
      eb = Qb(44337),
      Kb = Qb(44613),
      pb = Qb(44617),
      Mb = Qb(44630),
      ob = Qb(44484),
      jb = Qb(44475),
      Ib = Qb(44576),
      Eb = Qb(44648),
      Ob = Qb(44619),
      Bb = Qb(44202),
      hb = Qb(42366),
      tb = Qb(40674),
      Cb = Qb(44066),
      qb = Qb(44373);
    class ub {
      constructor(bb, Lb) {
        this.distanceOrScreenCoverage = bb, this.mesh = Lb
      }
    }
    class cb {}
    class yb {
      constructor() {
        this.batchCache = new Db(this), this.batchCacheReplacementModeInFrozenMode = new Db(this), this.instancesBufferSize = 2048
      }
    }
    class Wb {
      constructor() {
        this.renderPasses = {}
      }
    }
    class Db {
      constructor(bb) {
        this.parent = bb, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class Ub {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class Zb {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const nb = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class vb extends Mb.d {
      static _GetDefaultSideOrientation(bb) {
        return bb || vb.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(bb) {
        this._internalMeshDataInfo._useLODScreenCoverage = bb, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(bb) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== bb && (bb && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(eb.j.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(eb.j.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = bb, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new ib.c), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new ib.c), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new ib.c), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new ib.c), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new ib.c), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(bb) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(bb)
      }
      get SFb() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(bb) {
        this._internalMeshDataInfo._forcedInstanceCount = bb
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(bb) {
        this._internalMeshDataInfo._sideOrientation = bb, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === bb || !this._scene.useRightHandedSystem && 0 === bb
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(bb) {
        this.sideOrientation = bb, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(bb) {
        this._internalMeshDataInfo._overrideRenderingFillMode = bb
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(bb) {
        bb && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (bb.sideOrientation = null), this._setMaterial(bb)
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
      set isUnIndexed(bb) {
        this._unIndexed !== bb && (this._unIndexed = bb, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const bb = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return bb ? bb.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const bb = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return bb ? bb.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(bb) {
        this._instanceDataStorage.manualUpdate = bb
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(bb) {
        this._instanceDataStorage.previousManualUpdate = bb
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(bb) {
        this._instanceDataStorage.forceMatrixUpdates = bb
      }
      _copySource(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Vb = this.N_();
        if (bb._geometry && bb._geometry.applyToMesh(this), Nb.d.DeepCopy(bb, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "SFb", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "P_", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "kFb", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = bb, Vb.useClonedMeshMap && (bb._internalMeshDataInfo.meshMap || (bb._internalMeshDataInfo.meshMap = {}), bb._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = bb._originalBuilderSideOrientation, this._creationDataStorage = bb._creationDataStorage, bb._ranges) {
          const Lb = bb._ranges;
          for (const bb in Lb) Object.prototype.hasOwnProperty.call(Lb, bb) && Lb[bb] && this.createAnimationRange(bb, Lb[bb].from, Lb[bb].to)
        }
        if (bb.metadata && bb.metadata.clone ? this.metadata = bb.metadata.clone() : this.metadata = bb.metadata, this._internalMetadata = bb._internalMetadata, this.meshBlendingTag = bb.meshBlendingTag, sb.e && sb.e.HasTags(bb) && sb.e.AddTagsTo(this, sb.e.GetTags(bb, !0)), this.NK(bb.isEnabled(!1)), this.parent = bb.parent, this.setPivotMatrix(bb.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + bb.id, this.material = bb.material, !Lb) {
          const Vb = bb.getDescendants(!0);
          for (let bb = 0; bb < Vb.length; bb++) {
            const Hb = Vb[bb];
            Hb._isMesh ? (nb.parent = this, nb.doNotCloneChildren = Lb, nb.clonePhysicsImpostor = Qb, nb.cloneThinInstances = Yb, Hb.clone(this.name + "." + Hb.name, nb)) : Hb.clone && Hb.clone(this.name + "." + Hb.name, this)
          }
        }
        if (bb.morphTargetManager && (this.morphTargetManager = bb.morphTargetManager), (0, Cb.c)(Vb.getPhysicsEngine)) {
          const Lb = Vb.getPhysicsEngine();
          if (Qb && Lb)
            if (1 === Lb.getPluginVersion()) {
              const Qb = Lb.getImpostorForPhysicsObject(bb);
              Qb && (this.physicsImpostor = Qb.clone(this))
            } else 2 === Lb.getPluginVersion() && bb.physicsBody && bb.physicsBody.clone(this)
        }
        for (let Hb = 0; Hb < Vb.YC.length; Hb++) {
          const Lb = Vb.YC[Hb];
          Lb.emitter === bb && Lb.clone(Lb.name, this)
        }
        if (this.skeleton = bb.skeleton, Yb && (bb._thinInstanceDataStorage.matrixData ? (this.yYb("matrix", new Float32Array(bb._thinInstanceDataStorage.matrixData), 16, !bb._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = bb._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = bb._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = bb._thinInstanceDataStorage.matrixBufferSize, bb._userThinInstanceBuffersStorage)) {
          const Lb = bb._userThinInstanceBuffersStorage;
          for (const bb in Lb.data) this.yYb(bb, new Float32Array(Lb.data[bb]), Lb.strides[bb], !Lb.vertexBuffers?.[bb]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[bb] = Lb.sizes[bb]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(bb) {
        let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Hb = arguments.length > 4 ? arguments[4] : void 0,
          Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(bb, Qb), this._internalMeshDataInfo = new Zb, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Ub, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = vb.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, Qb = this.N_(), this._instanceDataStorage = new Wb, this._instanceDataStorage.engine = Qb.MG(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new yb), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (bb, Lb, Qb) => {
          bb && Qb && (this._uniformBuffer ? this.transferToEffect(Lb) : Qb.bindOnlyWorldMatrix(Lb))
        };
        let rb = !1;
        if (Yb && void 0 === Yb._addToSceneRootNodes) {
          const bb = Yb;
          Lb = bb.parent ?? null, Vb = bb.source ?? null, Hb = bb.doNotCloneChildren ?? !1, Sb = bb.clonePhysicsImpostor ?? !0, rb = bb.cloneThinInstances ?? !1
        } else Lb = Yb;
        Vb && this._copySource(Vb, Hb, Sb, rb), null !== Lb && (this.parent = Lb), this._instanceDataStorage.hardwareInstancedRendering = this.MG().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = bb => {
          bb.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new ib.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), Vb && Vb.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Yb = 0 === this.getTotalVertices() || Lb && Lb.doNotInstantiate && (!0 === Lb.doNotInstantiate || Lb.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), bb || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        Yb.parent = bb || this.parent, Yb.position = this.position.clone(), Yb.gF = this.gF.clone(), this.rotationQuaternion ? Yb.rotationQuaternion = this.rotationQuaternion.clone() : Yb.rotation = this.rotation.clone(), Qb && Qb(this, Yb);
        for (const Vb of this.getChildTransformNodes(!0)) "InstancedMesh" === Vb.getClassName() && "Mesh" === Yb.getClassName() && Vb.rFb === this ? Vb.instantiateHierarchy(Yb, {
          doNotInstantiate: Lb && Lb.doNotInstantiate || !1,
          newSourcedMesh: Yb
        }, Qb) : Vb.instantiateHierarchy(Yb, Lb, Qb);
        return Yb
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(bb) {
        let Lb = super.toString(bb);
        if (Lb += ", n vertices: " + this.getTotalVertices(), Lb += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let Qb = 0; Qb < this.animations.length; Qb++) Lb += ", animation[0]: " + this.animations[Qb].toString(bb);
        if (bb)
          if (this._geometry) {
            const bb = this.trb(),
              Qb = this.getVerticesData(eb.j.PositionKind);
            Qb && bb && (Lb += ", flat shading: " + (Qb.length / 3 === bb.length ? "YES" : "NO"))
          } else Lb += ", flat shading: UNKNOWN";
        return Lb
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const bb of this.instances) bb._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const bb = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((Lb, Qb) => Lb.distanceOrScreenCoverage < Qb.distanceOrScreenCoverage ? bb : Lb.distanceOrScreenCoverage > Qb.distanceOrScreenCoverage ? -bb : 0))
      }
      addLODLevel(bb, Lb) {
        if (Lb && Lb._masterMesh) return hb.d.Warn("You cannot use a mesh as LOD level twice"), this;
        const Qb = new ub(bb, Lb);
        return this._internalMeshDataInfo._LODLevels.push(Qb), Lb && (Lb._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(bb) {
        const Lb = this._internalMeshDataInfo;
        for (let Qb = 0; Qb < Lb._LODLevels.length; Qb++) {
          const Yb = Lb._LODLevels[Qb];
          if (Yb.distanceOrScreenCoverage === bb) return Yb.mesh
        }
        return null
      }
      removeLODLevel(bb) {
        const Lb = this._internalMeshDataInfo;
        for (let Qb = 0; Qb < Lb._LODLevels.length; Qb++) Lb._LODLevels[Qb].mesh === bb && (Lb._LODLevels.splice(Qb, 1), bb && (bb._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(bb, Lb) {
        const Qb = this._internalMeshDataInfo;
        if (!Qb._LODLevels || 0 === Qb._LODLevels.length) return this;
        const Yb = Lb || this.W9().tAb,
          Vb = bb.mode === zb.d.ORTHOGRAPHIC_CAMERA ? bb.minZ : Yb.centerWorld.subtract(bb.globalPosition).length();
        let Hb = Vb,
          Sb = 1;
        if (Qb._useLODScreenCoverage) {
          const Lb = bb.screenArea;
          let Qb = Yb.radiusWorld * bb.minZ / Vb;
          Qb = Qb * Qb * Math.PI, Hb = Qb / Lb, Sb = -1
        }
        if (Sb * Qb._LODLevels[Qb._LODLevels.length - 1].distanceOrScreenCoverage > Sb * Hb) return this.onLODLevelSelection && this.onLODLevelSelection(Hb, this, this), this;
        for (let rb = 0; rb < Qb._LODLevels.length; rb++) {
          const bb = Qb._LODLevels[rb];
          if (Sb * bb.distanceOrScreenCoverage < Sb * Hb) {
            if (bb.mesh) {
              if (4 === bb.mesh.delayLoadState) return bb.mesh._checkDelayState(), this;
              if (2 === bb.mesh.delayLoadState) return this;
              bb.mesh._preActivate(), bb.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(Hb, this, bb.mesh), bb.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(Hb, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(bb, Lb, Qb, Yb) {
        if (!this._geometry) return null;
        let Vb = Yb ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[bb]?.getFloatData(this.instances.length + 1, Qb || Lb && 1 !== this._geometry.meshes.length);
        return Vb || (Vb = this._geometry.getVerticesData(bb, Lb, Qb)), Vb
      }
      copyVerticesData(bb, Lb) {
        this._geometry && this._geometry.copyVerticesData(bb, Lb)
      }
      getVertexBuffer(bb, Lb) {
        return this._geometry ? (Lb ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[bb]) ?? this._geometry.getVertexBuffer(bb) : null
      }
      isVerticesDataPresent(bb, Lb) {
        return this._geometry ? !Lb && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[bb] || this._geometry.isVerticesDataPresent(bb) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(bb)
      }
      isVertexBufferUpdatable(bb, Lb) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(bb);
        if (!Lb) {
          const Lb = this._userInstancedBuffersStorage?.vertexBuffers[bb];
          if (Lb) return Lb.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(bb)
      }
      getVerticesDataKinds(bb) {
        if (!this._geometry) {
          const bb = [];
          if (this._delayInfo)
            for (const Lb of this._delayInfo) bb.push(Lb);
          return bb
        }
        const Lb = this._geometry.getVerticesDataKinds();
        if (!bb && this._userInstancedBuffersStorage)
          for (const Qb in this._userInstancedBuffersStorage.vertexBuffers) - 1 === Lb.indexOf(Qb) && Lb.push(Qb);
        return Lb
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      trb(bb, Lb) {
        return this._geometry ? this._geometry.trb(bb, Lb) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(bb)) return !1;
        if (!this.bC || 0 === this.bC.length) return !0;
        if (!bb) return !0;
        const Qb = this.MG(),
          Yb = this.N_(),
          Vb = Lb || Qb.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const Hb = this.material || Yb.defaultMaterial;
        if (Hb)
          if (Hb._storeEffectOnSubMeshes)
            for (const rb of this.bC) {
              const bb = rb.OG();
              if (bb)
                if (bb._storeEffectOnSubMeshes) {
                  if (!bb.isReadyForSubMesh(this, rb, Vb)) return !1
                } else if (!bb.isReady(this, Vb)) return !1
            } else if (!Hb.isReady(this, Vb)) return !1;
        const Sb = Qb.currentRenderPassId;
        for (const rb of this.lightSources) {
          const bb = rb.getShadowGenerators();
          if (!bb) continue;
          const Lb = bb.values();
          for (let Yb = Lb.next(); !0 !== Yb.done; Yb = Lb.next()) {
            const bb = Yb.value;
            if (bb && (!bb.getShadowMap()?.renderList || bb.getShadowMap()?.renderList && -1 !== bb.getShadowMap()?.renderList?.indexOf(this))) {
              const Lb = bb.getShadowMap().renderPassIds ?? [Qb.currentRenderPassId];
              for (let Yb = 0; Yb < Lb.length; ++Yb) {
                Qb.currentRenderPassId = Lb[Yb];
                for (const Lb of this.bC)
                  if (!bb.isReady(Lb, Vb, Lb.OG()?.needAlphaBlendingForMesh(this) ?? !1)) return Qb.currentRenderPassId = Sb, !1
              }
              Qb.currentRenderPassId = Sb
            }
          }
        }
        for (const rb of this._internalMeshDataInfo._LODLevels)
          if (rb.mesh && !rb.mesh.isReady(Vb)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      BG() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(bb) {
        this._instanceDataStorage.overridenInstanceCount = bb
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const bb = this._instanceDataStorage.engine.currentRenderPassId;
        let Lb = this._instanceDataStorage.renderPasses[bb];
        return Lb || (Lb = new yb, this._instanceDataStorage.renderPasses[bb] = Lb), Lb
      }
      _preActivate() {
        const bb = this._internalMeshDataInfo,
          Lb = this.N_().getRenderId();
        return bb._preActivateId === Lb || (bb._preActivateId = Lb, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(bb) {
        const Lb = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Lb.visibleInstances && (Lb.visibleInstances.intermediateDefaultRenderId = bb), this
      }
      _registerInstanceForRenderId(bb, Lb) {
        const Qb = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Qb.visibleInstances || (Qb.visibleInstances = {
          defaultRenderId: Lb,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), Qb.visibleInstances[Lb] || (void 0 === Qb.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete Qb.visibleInstances[Qb.previousRenderId], Qb.previousRenderId = Lb, Qb.visibleInstances[Lb] = new Array), Qb.visibleInstances[Lb].push(bb), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.EG || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let bb, Lb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.W9().isLocked) return this;
        bb = "object" === typeof Lb ? Lb : {
          applySkeleton: Lb,
          applyMorph: Qb
        };
        const Yb = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(bb, null, eb.j.PositionKind), Yb), this
      }
      _createGlobalSubMesh(bb) {
        const Lb = this.getTotalVertices();
        if (!Lb || !this.trb()) return null;
        if (this.bC && this.bC.length > 0) {
          const Qb = this.trb();
          if (!Qb) return null;
          const Yb = Qb.length;
          let Vb = !1;
          if (bb) Vb = !0;
          else
            for (const bb of this.bC) {
              if (bb.indexStart + bb.indexCount > Yb) {
                Vb = !0;
                break
              }
              if (bb.verticesStart + bb.verticesCount > Lb) {
                Vb = !0;
                break
              }
            }
          if (!Vb) return this.bC[0]
        }
        return this.releaseSubMeshes(), new ob.b(0, 0, Lb, 0, this.getTotalIndices() || (this.isUnIndexed ? Lb : 0), this)
      }
      subdivide(bb) {
        if (bb < 1) return;
        const Lb = this.getTotalIndices();
        let Qb = Lb / bb | 0,
          Yb = 0;
        for (; Qb % 3 !== 0;) Qb++;
        this.releaseSubMeshes();
        for (let Vb = 0; Vb < bb && !(Yb >= Lb); Vb++) ob.b.CreateFromIndices(0, Yb, Yb + Qb >= Lb ? Lb - Yb : Qb, this, void 0, !1), Yb += Qb;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(bb, Lb, Qb, Yb);
        else {
          const Yb = new Kb.c;
          Yb.set(Lb, bb);
          const Vb = this.N_();
          new pb.b(pb.b.RandomId(), Vb, Yb, Qb, this)
        }
        return this
      }
      removeVerticesData(bb) {
        this._geometry && this._geometry.removeVerticesData(bb)
      }
      markVerticesDataAsUpdatable(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qb = this.getVertexBuffer(bb);
        Qb && Qb.isUpdatable() !== Lb && this.setVerticesData(bb, this.getVerticesData(bb), Lb)
      }
      setVerticesBuffer(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = pb.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(bb, Qb, Lb), this
      }
      updateVerticesData(bb, Lb, Qb, Yb) {
        return this._geometry ? (Yb ? (this.makeGeometryUnique(), this.updateVerticesData(bb, Lb, Qb, !1)) : this._geometry.updateVerticesData(bb, Lb, Qb), this) : this
      }
      updateMeshPositions(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qb = this.getVerticesData(eb.j.PositionKind);
        if (!Qb) return this;
        if (bb(Qb), this.updateVerticesData(eb.j.PositionKind, Qb, !1, !1), Lb) {
          const bb = this.trb(),
            Lb = this.getVerticesData(eb.j.NormalKind);
          if (!Lb) return this;
          Kb.c.ComputeNormals(Qb, bb, Lb), this.updateVerticesData(eb.j.NormalKind, Lb, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const bb = this._geometry,
          Lb = this._geometry.copy(pb.b.RandomId());
        return bb.releaseForMesh(this, !0), Lb.applyToMesh(this), this
      }
      setIndexBuffer(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Vb = this._geometry;
        Vb || (Vb = new pb.b(pb.b.RandomId(), this.N_(), void 0, void 0, this)), Vb.setIndexBuffer(bb, Lb, Qb, Yb)
      }
      setIndices(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(bb, Lb, Qb, Yb);
        else {
          const Yb = new Kb.c;
          Yb.indices = bb;
          const Vb = this.N_();
          new pb.b(pb.b.RandomId(), Vb, Yb, Qb, this, Lb)
        }
        return this
      }
      updateIndices(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(bb, Lb, Qb), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(bb, Lb, Qb) {
        let Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const Vb = this.N_().MG();
        let Hb;
        if (this._unIndexed)
          if (this._getRenderingFillMode(Qb) === jb.c.WireFrameFillMode) Hb = bb._getLinesIndexBuffer(this.trb(), Vb);
          else Hb = null;
        else switch (this._getRenderingFillMode(Qb)) {
          case jb.c.PointFillMode:
            Hb = null;
            break;
          case jb.c.WireFrameFillMode:
            Hb = bb._getLinesIndexBuffer(this.trb(), Vb);
            break;
          default:
          case jb.c.TriangleFillMode:
            Hb = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(Lb, Hb, Yb)
      }
      _bindDirect(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(bb), Qb && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const bb = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const Lb in bb) this._userInstancedBuffersStorage.vertexBuffers[Lb] = bb[Lb]
          }
          this._geometry._bind(bb, Lb, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(bb, Lb);
        return this
      }
      _draw(bb, Lb, Qb) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const Yb = this.N_().MG(),
          Vb = Yb._currentMaterialContext,
          Hb = Vb && Vb.useVertexPulling;
        return this._unIndexed && Lb !== jb.c.WireFrameFillMode || Lb == jb.c.PointFillMode ? Yb.drawArraysType(Lb, bb.verticesStart, bb.verticesCount, this.forcedInstanceCount || Qb) : Lb == jb.c.WireFrameFillMode ? Yb.drawElementsType(Lb, 0, bb._linesIndexCount, this.forcedInstanceCount || Qb) : Hb ? Yb.drawArraysType(Lb, bb.indexStart, bb.indexCount, this.forcedInstanceCount || Qb) : Yb.drawElementsType(Lb, bb.indexStart, bb.indexCount, this.forcedInstanceCount || Qb), this
      }
      registerBeforeRender(bb) {
        return this.onBeforeRenderObservable.add(bb), this
      }
      unregisterBeforeRender(bb) {
        return this.onBeforeRenderObservable.removeCallback(bb), this
      }
      registerAfterRender(bb) {
        return this.onAfterRenderObservable.add(bb), this
      }
      unregisterAfterRender(bb) {
        return this.onAfterRenderObservable.removeCallback(bb), this
      }
      _getInstancesRenderList(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (Lb) return Qb.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[bb] = !1, Qb.batchCacheReplacementModeInFrozenMode.renderSelf[bb] = !0, Qb.batchCacheReplacementModeInFrozenMode;
          if (Qb.previousBatch) return Qb.previousBatch
        }
        const Yb = this.N_(),
          Vb = Yb._isInIntermediateRendering(),
          Hb = Vb ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          Sb = Qb.batchCache;
        if (Sb.mustReturn = !1, Sb.renderSelf[bb] = Lb || !Hb && this.isEnabled() && this.isVisible, Sb.visibleInstances[bb] = null, Qb.visibleInstances && !Lb) {
          const Lb = Qb.visibleInstances,
            Hb = Yb.getRenderId(),
            rb = Vb ? Lb.intermediateDefaultRenderId : Lb.defaultRenderId;
          Sb.visibleInstances[bb] = Lb[Hb], !Sb.visibleInstances[bb] && rb && (Sb.visibleInstances[bb] = Lb[rb])
        }
        return Sb.hardwareInstancedRendering[bb] = !Lb && this._instanceDataStorage.hardwareInstancedRendering && null !== Sb.visibleInstances[bb] && void 0 !== Sb.visibleInstances[bb], Qb.previousBatch = Sb, Sb
      }
      _updateInstancedBuffers(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = Lb.visibleInstances[bb._id],
          rb = Sb ? Sb.length : 0,
          fb = Lb.parent,
          mb = this._instanceDataStorage;
        let Ab = fb.instancesBuffer,
          Fb = fb.instancesPreviousBuffer,
          wb = 0,
          Xb = 0;
        const Gb = Lb.renderSelf[bb._id],
          Tb = this._scene.floatingOriginOffset,
          kb = !Ab || Qb !== fb.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !fb.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || mb.isFrozen && !kb) Xb = (Gb ? 1 : 0) + rb;
        else {
          const Lb = this.getWorldMatrix();
          if (Gb) {
            this._scene.needsPreviousWorldMatrices && (mb.masterMeshPreviousWorldMatrix ? (mb.masterMeshPreviousWorldMatrix.copyToArray(fb.instancesPreviousData, wb), mb.masterMeshPreviousWorldMatrix.qD(Lb)) : (mb.masterMeshPreviousWorldMatrix = Lb.clone(), mb.masterMeshPreviousWorldMatrix.copyToArray(fb.instancesPreviousData, wb))), Lb.copyToArray(fb.instancesData, wb);
            const bb = Lb.hrb();
            fb.instancesData[wb + 12] = bb[12] - Tb.x, fb.instancesData[wb + 13] = bb[13] - Tb.y, fb.instancesData[wb + 14] = bb[14] - Tb.z, wb += 16, Xb++
          }
          if (Sb) {
            if (vb.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && bb.OG()?.needAlphaBlendingForMesh(bb.getRenderingMesh())) {
              const bb = this._scene.activeCamera.globalPosition;
              for (let Lb = 0; Lb < Sb.length; Lb++) {
                const Qb = Sb[Lb];
                Qb._distanceToCamera = Pb.l.Distance(Qb.W9().tAb.centerWorld, bb)
              }
              Sb.sort(((bb, Lb) => bb._distanceToCamera > Lb._distanceToCamera ? -1 : bb._distanceToCamera < Lb._distanceToCamera ? 1 : 0))
            }
            for (let bb = 0; bb < Sb.length; bb++) {
              const Lb = Sb[bb],
                Qb = Lb.getWorldMatrix();
              Qb.copyToArray(fb.instancesData, wb), this._scene.needsPreviousWorldMatrices && (Lb._previousWorldMatrix ? (Lb._previousWorldMatrix.copyToArray(fb.instancesPreviousData, wb), Lb._previousWorldMatrix.qD(Qb)) : (Lb._previousWorldMatrix = Qb.clone(), Lb._previousWorldMatrix.copyToArray(fb.instancesPreviousData, wb)));
              const Yb = Qb.hrb();
              fb.instancesData[wb + 12] = Yb[12] - Tb.x, fb.instancesData[wb + 13] = Yb[13] - Tb.y, fb.instancesData[wb + 14] = Yb[14] - Tb.z, wb += 16, Xb++
            }
          }
        }
        if (kb) {
          let bb;
          if (Ab && Ab.dispose(), Fb && Fb.dispose(), Ab = new eb.b(Yb, fb.instancesData, !0, 16, !1, !0), fb.instancesBuffer = Ab, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.MG().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) bb = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const Lb = this._instanceDataStorage.engine.currentRenderPassId;
            bb = this._userInstancedBuffersStorage.renderPasses[Lb], bb || (this._userInstancedBuffersStorage.renderPasses[Lb] = bb = {})
          }
          bb.world0 = Ab.createVertexBuffer("world0", 0, 4), bb.world1 = Ab.createVertexBuffer("world1", 4, 4), bb.world2 = Ab.createVertexBuffer("world2", 8, 4), bb.world3 = Ab.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Fb = new eb.b(Yb, fb.instancesPreviousData, !0, 16, !1, !0), fb.instancesPreviousBuffer = Fb, bb.previousWorld0 = Fb.createVertexBuffer("previousWorld0", 0, 4), bb.previousWorld1 = Fb.createVertexBuffer("previousWorld1", 4, 4), bb.previousWorld2 = Fb.createVertexBuffer("previousWorld2", 8, 4), bb.previousWorld3 = Fb.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (Ab.updateDirectly(fb.instancesData, 0, Xb), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || Fb.updateDirectly(fb.instancesPreviousData, 0, Xb));
        this._processInstancedBuffers(Sb, Gb), Hb && void 0 !== Vb && (this.N_()._activeIndices.addCount(bb.indexCount * Xb, !1), Yb._currentDrawContext && (Yb._currentDrawContext.useInstancing = !0), this._bind(bb, Hb, Vb), this._draw(bb, Vb, Xb)), !this._scene.needsPreviousWorldMatrices || kb || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || Fb.updateDirectly(fb.instancesData, 0, Xb)
      }
      _renderWithInstances(bb, Lb, Qb, Yb, Vb) {
        const Hb = Qb.visibleInstances[bb._id],
          Sb = Hb ? Hb.length : 0,
          rb = Qb.parent,
          fb = rb.instancesBufferSize,
          mb = 16 * (Sb + 1) * 4;
        for (; rb.instancesBufferSize < mb;) rb.instancesBufferSize *= 2;
        return rb.instancesData && fb == rb.instancesBufferSize || (rb.instancesData = new Float32Array(rb.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !rb.instancesPreviousData || fb != rb.instancesBufferSize) && (rb.instancesPreviousData = new Float32Array(rb.instancesBufferSize / 4)), this._updateInstancedBuffers(bb, Qb, fb, Vb, Lb, Yb), Vb.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(bb, Lb, Qb, Yb) {
        const Vb = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.N_()._activeIndices.addCount(bb.indexCount * Vb, !1), Yb._currentDrawContext && (Yb._currentDrawContext.useInstancing = !0), this._bind(bb, Qb, Lb), this._draw(bb, Lb, Vb), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, Vb) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), Yb.unbindInstanceAttributes()
      }
      _processInstancedBuffers(bb, Lb) {}
      _processRendering(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        const fb = this.N_(),
          mb = fb.MG();
        if (Yb = this._getRenderingFillMode(Yb), Hb && Lb.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(Lb, Yb, Qb, mb), this;
        if (Hb) this._renderWithInstances(Lb, Yb, Vb, Qb, mb);
        else {
          mb._currentDrawContext && (mb._currentDrawContext.useInstancing = !1);
          let Qb = 0;
          Vb.renderSelf[Lb._id] && (Sb && Sb(!1, bb.getWorldMatrix(), rb), Qb++, this._draw(Lb, Yb, this._instanceDataStorage.overridenInstanceCount));
          const Hb = Vb.visibleInstances[Lb._id];
          if (Hb) {
            const bb = Hb.length;
            Qb += bb;
            for (let Qb = 0; Qb < bb; Qb++) {
              const bb = Hb[Qb].getWorldMatrix();
              Sb && Sb(!0, bb, rb), this._draw(Lb, Yb)
            }
          }
          fb._activeIndices.addCount(Lb.indexCount * Qb, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        bb?.instancesBuffer && (Lb && bb.instancesBuffer.dispose(), bb.instancesBuffer = null), bb?.instancesPreviousBuffer && (Lb && bb.instancesPreviousBuffer.dispose(), bb.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Lb in this._instanceDataStorage.renderPasses) {
          const Qb = this._instanceDataStorage.renderPasses[Lb];
          this._disposeInstanceDataStorageRenderPass(Qb, bb)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, bb), this._userInstancedBuffersStorage) {
          for (const Lb in this._userInstancedBuffersStorage.vertexBuffers) {
            const Qb = this._userInstancedBuffersStorage.vertexBuffers[Lb];
            Qb && (bb && Qb.dispose(), this._userInstancedBuffersStorage.vertexBuffers[Lb] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(bb)
      }
      _releaseRenderPassId(bb) {
        const Lb = this._instanceDataStorage.renderPasses[bb];
        if (Lb && (this._disposeInstanceDataStorageRenderPass(Lb, !0), delete this._instanceDataStorage.renderPasses[bb]), this._userInstancedBuffersStorage?.renderPasses) {
          const Lb = this._userInstancedBuffersStorage.renderPasses[bb];
          if (Lb)
            for (const bb in Lb) Lb[bb]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[bb]
        }
        const Qb = this._userInstancedBuffersStorage?.interleavedBuffers;
        Qb?.[bb] && (Qb[bb].buffer.dispose(), delete Qb[bb])
      }
      _freeze() {
        if (this.bC) {
          for (let bb = 0; bb < this.bC.length; bb++) this._getInstancesRenderList(bb);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const bb in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[bb].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(bb, Lb, Qb, Yb) {
        let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Hb = this._scene.MG(),
          Sb = Hb.currentRenderPassId;
        if (void 0 !== bb && (Hb.currentRenderPassId = bb), Yb)(!Vb || Vb && Yb.isInFrustum(this._scene._frustumPlanes)) && this.render(Yb, !!Lb, Qb);
        else
          for (let rb = 0; rb < this.bC.length; rb++) {
            const bb = this.bC[rb];
            (!Vb || Vb && bb.isInFrustum(this._scene._frustumPlanes)) && this.render(bb, !!Lb, Qb)
          }
        return void 0 !== bb && (Hb.currentRenderPassId = Sb), this
      }
      directRender() {
        if (!this.bC) return this;
        for (const bb of this.bC) this.render(bb, !1);
        return this
      }
      render(bb, Lb, Qb) {
        const Yb = this.N_(),
          Vb = Yb.MG();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const Hb = Yb.activeCameras?.length ?? 0,
          Sb = Hb > 1 && Yb.activeCamera === Yb.activeCameras[0] || Hb <= 1,
          rb = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== Vb.currentRenderPassId;
        if (Sb && this._checkOcclusionQuery(rb) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const fb = this._getInstancesRenderList(bb._id, !!Qb);
        if (fb.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let mb = 0,
          Ab = null;
        this.ignoreCameraMaxZ && Yb.activeCamera && !Yb._isInIntermediateRendering() && (mb = Yb.activeCamera.maxZ, Ab = Yb.activeCamera, Yb.activeCamera.maxZ = 0, Yb.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const Fb = bb.getRenderingMesh(),
          wb = fb.hardwareInstancedRendering[bb._id] || Fb.hasThinInstances || !!this._userInstancedBuffersStorage && !bb.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          Xb = this._instanceDataStorage,
          Gb = bb.OG();
        if (!Gb) return Ab && (Ab.maxZ = mb, Yb.updateTransformMatrix(!0)), this;
        if (Xb.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === Gb) {
          if (Gb._storeEffectOnSubMeshes && !bb._drawWrapper?._wasPreviouslyReady || !Gb._storeEffectOnSubMeshes && !Gb._getDrawWrapper()._wasPreviouslyReady) return Ab && (Ab.maxZ = mb, Yb.updateTransformMatrix(!0)), this
        } else {
          if (Gb._storeEffectOnSubMeshes) {
            if (!Gb.isReadyForSubMesh(this, bb, wb)) return Ab && (Ab.maxZ = mb, Yb.updateTransformMatrix(!0)), this
          } else if (!Gb.isReady(this, wb)) return Ab && (Ab.maxZ = mb, Yb.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = Gb
        }
        if (Lb) {
          const bb = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === bb.alphaModes.length) Vb.setAlphaMode(bb.alphaMode);
          else
            for (let Lb = 0; Lb < bb.alphaModes.length; Lb++) {
              const Qb = bb.alphaModes[Lb];
              Vb.setAlphaMode(void 0 !== Qb ? Qb : 2, !1, Lb)
            }
        }
        let Tb;
        Tb = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? bb._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const kb = Tb?.effect ?? null;
        for (let zb = 0, Pb = Yb._beforeRenderingMeshStage; zb < Pb.length; zb++) {
          Pb[zb].action(this, bb, fb, kb)
        }
        if (!Tb || !kb) return Ab && (Ab.maxZ = mb, Yb.updateTransformMatrix(!0)), this;
        const ib = Qb || this;
        let ab;
        if (!Xb.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const bb = ib._getWorldMatrixDeterminant();
          ab = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), bb < 0 && (ab = ab === jb.c.ClockWiseSideOrientation ? jb.c.CounterClockWiseSideOrientation : jb.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = ab
        }
        const lb = this._internalMeshDataInfo._effectiveMaterial._preBind(Tb, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && Vb.setDepthWrite(!0);
        const Nb = this._internalMeshDataInfo._effectiveMaterial,
          sb = Nb.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), wb || this._bind(bb, kb, sb, !1);
        const xb = ib.getWorldMatrix();
        Nb._storeEffectOnSubMeshes ? Nb.bindForSubMesh(xb, this, bb) : Nb.bind(xb, this);
        try {
          Ib.e._BindAttachmentsForEffect(Vb, kb) && (!Nb.backFaceCulling && Nb.separateCullingPass && (Vb.setState(!0, Nb.zOffset, !1, !lb, Nb.cullBackFaces, Nb.stencil, Nb.zOffsetUnits), this._processRendering(this, bb, kb, sb, fb, wb, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), Vb.setState(!0, Nb.zOffset, !1, lb, Nb.cullBackFaces, Nb.stencil, Nb.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(bb)), this._processRendering(this, bb, kb, sb, fb, wb, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          Ib.e._RestoreAttachments(Vb)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let zb = 0, Pb = Yb._afterRenderingMeshStage; zb < Pb.length; zb++) {
          Pb[zb].action(this, bb, fb, kb)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), Ab && (Ab.maxZ = mb, Yb.updateTransformMatrix(!0)), 2 !== Yb.performancePriority || Xb.isFrozen || this._freeze(), this
      }
      _renderRunFollower(bb, Lb) {
        const Qb = this._scene,
          Yb = Qb._engine;
        if (Yb.isWebGPU || bb._mesh !== this || 0 !== this.instances.length || this.render !== vb.prototype.render) return !1;
        const Vb = bb.OG();
        if (!Vb || Vb !== Qb._cachedMaterial || void 0 === Vb._canBindRunFollower) return !1;
        const Hb = bb._drawWrapper,
          Sb = Hb?.effect;
        if (!Sb || Sb !== Qb._cachedEffect || this.visibility !== Qb._cachedVisibility || Hb._forceRebindOnNextCall) return !1;
        const rb = this.hasThinInstances;
        if (!rb && this._userInstancedBuffersStorage) return !1;
        if (!Hb._wasPreviouslyReady || Hb._wasPreviouslyUsingInstances !== rb) return !1;
        const fb = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || Qb._isInIntermediateRendering() || 0 !== Qb._beforeRenderingMeshStage.length || 0 !== Qb._afterRenderingMeshStage.length || fb._onBeforeRenderObservable?.hasObservers() || fb._onBeforeBindObservable?.hasObservers() || fb._onAfterRenderObservable?.hasObservers()) return !1;
        const mb = this.occlusionType;
        if (void 0 !== mb && mb !== Mb.d.OCCLUSION_TYPE_NONE || !Vb._canBindRunFollower(Qb, Yb, this, bb, Sb)) return !1;
        const Ab = this._internalAbstractMeshDataInfo,
          Fb = Ab._isActiveIntermediate;
        Fb ? Ab._isActiveIntermediate = !1 : Ab._isActive = !1;
        const wb = Qb.activeCameras?.length ?? 0;
        (wb > 1 && Qb.activeCamera === Qb.activeCameras[0] || wb <= 1) && this._checkOcclusionQuery(!1);
        const Xb = this._getInstancesRenderList(bb._id);
        if (Xb.mustReturn) return !0;
        if (!rb && !Xb.renderSelf[bb._id]) return Fb ? Ab._isActiveIntermediate = !0 : Ab._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (fb._effectiveMaterial = Vb, Lb)
          if (1 === Vb.alphaModes.length) Yb.setAlphaMode(Vb.alphaMode);
          else
            for (let Tb = 0; Tb < Vb.alphaModes.length; Tb++) {
              const bb = Vb.alphaModes[Tb];
              Yb.setAlphaMode(void 0 !== bb ? bb : 2, !1, Tb)
            }
        if (Vb.backFaceCulling || null !== Vb.sideOrientation || Vb._twoSidedLighting) {
          const bb = this._getWorldMatrixDeterminant();
          let Lb = Vb._getEffectiveOrientation(this);
          bb < 0 && (Lb = Lb === jb.c.ClockWiseSideOrientation ? jb.c.CounterClockWiseSideOrientation : jb.c.ClockWiseSideOrientation), fb._effectiveSideOrientation = Lb
        }
        Vb._preBind(Hb, fb._effectiveSideOrientation), Vb.forceDepthWrite && Yb.setDepthWrite(!0);
        const Gb = Vb.fillMode;
        return rb || this._bind(bb, Sb, Gb, !1), Vb._bindRunFollower(this.getWorldMatrix(), this, bb, Sb), this._processRendering(this, bb, Sb, Gb, Xb, rb, this._onBeforeDraw, Vb), Vb.unbind(), 2 === Qb.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(eb.j.MatricesWeightsKind) && (this.isVerticesDataPresent(eb.j.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const bb = this.getVerticesData(eb.j.MatricesWeightsKind),
          Lb = bb.length;
        for (let Qb = 0; Qb < Lb; Qb += 4) {
          const Lb = bb[Qb] + bb[Qb + 1] + bb[Qb + 2] + bb[Qb + 3];
          if (0 === Lb) bb[Qb] = 1;
          else {
            const Yb = 1 / Lb;
            bb[Qb] *= Yb, bb[Qb + 1] *= Yb, bb[Qb + 2] *= Yb, bb[Qb + 3] *= Yb
          }
        }
        this.setVerticesData(eb.j.MatricesWeightsKind, bb)
      }
      _normalizeSkinWeightsAndExtra() {
        const bb = this.getVerticesData(eb.j.MatricesWeightsExtraKind),
          Lb = this.getVerticesData(eb.j.MatricesWeightsKind),
          Qb = Lb.length;
        for (let Yb = 0; Yb < Qb; Yb += 4) {
          let Qb = Lb[Yb] + Lb[Yb + 1] + Lb[Yb + 2] + Lb[Yb + 3];
          if (Qb += bb[Yb] + bb[Yb + 1] + bb[Yb + 2] + bb[Yb + 3], 0 === Qb) Lb[Yb] = 1;
          else {
            const Vb = 1 / Qb;
            Lb[Yb] *= Vb, Lb[Yb + 1] *= Vb, Lb[Yb + 2] *= Vb, Lb[Yb + 3] *= Vb, bb[Yb] *= Vb, bb[Yb + 1] *= Vb, bb[Yb + 2] *= Vb, bb[Yb + 3] *= Vb
          }
        }
        this.setVerticesData(eb.j.MatricesWeightsKind, Lb), this.setVerticesData(eb.j.MatricesWeightsKind, bb)
      }
      validateSkinning() {
        const bb = this.getVerticesData(eb.j.MatricesWeightsExtraKind),
          Lb = this.getVerticesData(eb.j.MatricesWeightsKind);
        if (null === Lb || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          FF: "not skinned"
        };
        const Qb = Lb.length;
        let Yb = 0,
          Vb = 0,
          Hb = 0,
          Sb = 0;
        const rb = null === bb ? 4 : 8,
          fb = [];
        for (let Xb = 0; Xb <= rb; Xb++) fb[Xb] = 0;
        for (let Xb = 0; Xb < Qb; Xb += 4) {
          let Qb = Lb[Xb],
            mb = Qb,
            Ab = 0 === mb ? 0 : 1;
          for (let Vb = 1; Vb < rb; Vb++) {
            const Hb = Vb < 4 ? Lb[Xb + Vb] : bb[Xb + Vb - 4];
            Hb > Qb && Yb++, 0 !== Hb && Ab++, mb += Hb, Qb = Hb
          }
          if (fb[Ab]++, Ab > Hb && (Hb = Ab), 0 === mb) Vb++;
          else {
            const Qb = 1 / mb;
            let Yb = 0;
            for (let Vb = 0; Vb < rb; Vb++) Yb += Vb < 4 ? Math.abs(Lb[Xb + Vb] - Lb[Xb + Vb] * Qb) : Math.abs(bb[Xb + Vb - 4] - bb[Xb + Vb - 4] * Qb);
            Yb > .001 && Sb++
          }
        }
        const mb = this.skeleton.bones.length,
          Ab = this.getVerticesData(eb.j.MatricesIndicesKind),
          Fb = this.getVerticesData(eb.j.MatricesIndicesExtraKind);
        let wb = 0;
        for (let Xb = 0; Xb < Qb; Xb += 4)
          for (let bb = 0; bb < rb; bb++) {
            const Lb = bb < 4 ? Ab[Xb + bb] : Fb[Xb + bb - 4];
            (Lb >= mb || Lb < 0) && wb++
          }
        return {
          skinned: !0,
          valid: 0 === Vb && 0 === Sb && 0 === wb,
          FF: "Number of Weights = " + Qb / 4 + "\nMaximum influences = " + Hb + "\nMissing Weights = " + Vb + "\nNot Sorted = " + Yb + "\nNot Normalized = " + Sb + "\nWeightCounts = [" + fb + "]\nNumber of bones = " + mb + "\nBad Bone Indices = " + wb
        }
      }
      _checkDelayState() {
        const bb = this.N_();
        return this._geometry ? this._geometry.load(bb) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(bb)), this
      }
      _queueLoad(bb) {
        bb.addPendingData(this);
        const Lb = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const Qb = await bb._loadDelayedFileAsync(this.delayLoadingFile, Lb, !0);
            Qb instanceof ArrayBuffer ? this._delayLoadingFunction(Qb, this) : this._delayLoadingFunction(JSON.parse(Qb), this);
            for (const bb of this.instances) bb.refreshBoundingInfo(), bb._syncSubMeshes();
            this.delayLoadState = 1, bb.removePendingData(this)
          } catch (Qb) {
            bb.removePendingData(this), bb.nC || hb.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${Qb}`)
          }
        })(), this
      }
      isInFrustum(bb) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(bb) && (this._checkDelayState(), !0))
      }
      setMaterialById(bb) {
        const Lb = this.N_().materials;
        let Qb;
        for (Qb = Lb.length - 1; Qb > -1; Qb--)
          if (Lb[Qb].id === bb) return this.material = Lb[Qb], this;
        const Yb = this.N_().multiMaterials;
        for (Qb = Yb.length - 1; Qb > -1; Qb--)
          if (Yb[Qb].id === bb) return this.material = Yb[Qb], this;
        return this
      }
      getAnimatables() {
        const bb = [];
        return this.material && bb.push(this.material), this.skeleton && bb.push(this.skeleton), bb
      }
      bakeTransformIntoVertices(bb) {
        if (!this.isVerticesDataPresent(eb.j.PositionKind)) return this;
        const Lb = this.bC.splice(0);
        this._resetPointsArrayCache();
        let Qb = this.getVerticesData(eb.j.PositionKind);
        const Yb = Pb.l.Zero();
        let Vb;
        for (Vb = 0; Vb < Qb.length; Vb += 3) Pb.l.TransformCoordinatesFromFloatsToRef(Qb[Vb], Qb[Vb + 1], Qb[Vb + 2], bb, Yb).toArray(Qb, Vb);
        if (this.setVerticesData(eb.j.PositionKind, Qb, this.getVertexBuffer(eb.j.PositionKind).isUpdatable()), this.isVerticesDataPresent(eb.j.NormalKind)) {
          for (Qb = this.getVerticesData(eb.j.NormalKind), Vb = 0; Vb < Qb.length; Vb += 3) Pb.l.TransformNormalFromFloatsToRef(Qb[Vb], Qb[Vb + 1], Qb[Vb + 2], bb, Yb).normalize().toArray(Qb, Vb);
          this.setVerticesData(eb.j.NormalKind, Qb, this.getVertexBuffer(eb.j.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(eb.j.TangentKind)) {
          for (Qb = this.getVerticesData(eb.j.TangentKind), Vb = 0; Vb < Qb.length; Vb += 4) Pb.l.TransformNormalFromFloatsToRef(Qb[Vb], Qb[Vb + 1], Qb[Vb + 2], bb, Yb).normalize().toArray(Qb, Vb);
          this.setVerticesData(eb.j.TangentKind, Qb, this.getVertexBuffer(eb.j.TangentKind).isUpdatable())
        }
        return bb.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.bC = Lb, this
      }
      bakeCurrentTransformIntoVertices() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(bb), this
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
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (Lb && void 0 === Lb._addToSceneRootNodes) {
          const Qb = Lb;
          return nb.source = this, nb.doNotCloneChildren = Qb.doNotCloneChildren, nb.clonePhysicsImpostor = Qb.clonePhysicsImpostor, nb.cloneThinInstances = Qb.cloneThinInstances, new vb(bb, this.N_(), nb)
        }
        return new vb(bb, this.N_(), Lb, this, Qb, Yb)
      }
      dispose(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const Qb = this._internalMeshDataInfo;
        if (Qb._onBeforeDrawObservable && Qb._onBeforeDrawObservable.clear(), Qb._onBeforeBindObservable && Qb._onBeforeBindObservable.clear(), Qb._onBeforeRenderObservable && Qb._onBeforeRenderObservable.clear(), Qb._onAfterRenderObservable && Qb._onAfterRenderObservable.clear(), Qb._onBetweenPassObservable && Qb._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (Qb.meshMap)
            for (const bb in Qb.meshMap) {
              const Lb = Qb.meshMap[bb];
              Lb && (Lb._internalMeshDataInfo._source = null, Qb.meshMap[bb] = void 0)
            }
          Qb._source && Qb._source._internalMeshDataInfo.meshMap && (Qb._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const bb = this.N_().meshes;
          for (const Lb of bb) {
            const bb = Lb;
            bb._internalMeshDataInfo && bb._internalMeshDataInfo._source && bb._internalMeshDataInfo._source === this && (bb._internalMeshDataInfo._source = null)
          }
        }
        Qb._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(bb, Lb)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(bb, Lb, Qb, Yb, Vb, Hb) {
        let Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          rb = arguments.length > 7 ? arguments[7] : void 0;
        const fb = this.N_();
        return (0, lb.n)(bb, (bb => {
          const rb = bb.width,
            fb = bb.height,
            mb = this.MG().createCanvas(rb, fb).getContext("2d");
          mb.drawImage(bb, 0, 0);
          const Ab = mb.getImageData(0, 0, rb, fb).data;
          this.applyDisplacementMapFromBuffer(Ab, rb, fb, Lb, Qb, Vb, Hb, Sb), Yb && Yb(this)
        }), rb || (() => {}), fb.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        let rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(eb.j.PositionKind) || !this.isVerticesDataPresent(eb.j.NormalKind) || !this.isVerticesDataPresent(eb.j.UVKind)) return hb.d.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const fb = this.getVerticesData(eb.j.PositionKind, !0, !0),
          mb = this.getVerticesData(eb.j.NormalKind),
          Ab = this.getVerticesData(eb.j.UVKind);
        let Fb = Pb.l.Zero();
        const wb = Pb.l.Zero(),
          Xb = Pb.i.Zero();
        Hb = Hb || Pb.i.Zero(), Sb = Sb || new Pb.i(1, 1);
        for (let Gb = 0; Gb < fb.length; Gb += 3) {
          Pb.l.FromArrayToRef(fb, Gb, Fb), Pb.l.FromArrayToRef(mb, Gb, wb), Pb.i.FromArrayToRef(Ab, Gb / 3 * 2, Xb);
          const rb = 4 * ((Math.abs(Xb.x * Sb.x + Hb.x % 1) * (Lb - 1) % Lb | 0) + (Math.abs(Xb.y * Sb.y + Hb.y % 1) * (Qb - 1) % Qb | 0) * Lb),
            Tb = .3 * (bb[rb] / 255) + .59 * (bb[rb + 1] / 255) + .11 * (bb[rb + 2] / 255);
          wb.normalize(), wb.scaleInPlace(Yb + (Vb - Yb) * Tb), Fb = Fb.add(wb), Fb.toArray(fb, Gb)
        }
        return Kb.c.ComputeNormals(fb, this.trb(), mb), rb ? (this.setVerticesData(eb.j.PositionKind, fb), this.setVerticesData(eb.j.NormalKind, mb), this.setVerticesData(eb.j.UVKind, Ab)) : (this.updateVerticesData(eb.j.PositionKind, fb), this.updateVerticesData(eb.j.NormalKind, mb)), this
      }
      _getFlattenedNormals(bb, Lb) {
        const Qb = new Float32Array(3 * bb.length);
        let Yb = 0;
        const Vb = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let Hb = 0; Hb < bb.length; Hb += 3) {
          const Sb = Pb.l.FromArray(Lb, 3 * bb[Hb]),
            rb = Pb.l.FromArray(Lb, 3 * bb[Hb + 1]),
            fb = Pb.l.FromArray(Lb, 3 * bb[Hb + 2]),
            mb = Sb.subtract(rb),
            Ab = fb.subtract(rb),
            Fb = Pb.l.Normalize(Pb.l.Cross(mb, Ab));
          Vb && Fb.scaleInPlace(-1);
          for (let bb = 0; bb < 3; bb++) Qb[Yb++] = Fb.x, Qb[Yb++] = Fb.y, Qb[Yb++] = Fb.z
        }
        return Qb
      }
      _convertToUnIndexedMesh() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = this.getVerticesDataKinds().filter((bb => !this.getVertexBuffer(bb)?.getIsInstanced())),
          Qb = this.trb(!1, !0),
          Yb = {},
          Vb = (bb, Lb) => {
            const Yb = new Float32Array(Qb.length * Lb);
            let Vb = 0;
            for (let Hb = 0; Hb < Qb.length; Hb++)
              for (let Sb = 0; Sb < Lb; Sb++) Yb[Vb++] = bb[Qb[Hb] * Lb + Sb];
            return Yb
          },
          Hb = this.W9(),
          Sb = this.geometry ? this.bC.slice(0) : [];
        for (const rb of Lb) Yb[rb] = this.getVerticesData(rb);
        for (const rb of Lb) {
          const Lb = this.getVertexBuffer(rb),
            Hb = Lb.getSize();
          if (bb && rb === eb.j.NormalKind) {
            const bb = this._getFlattenedNormals(Qb, Yb[eb.j.PositionKind]);
            this.setVerticesData(eb.j.NormalKind, bb, Lb.isUpdatable(), Hb)
          } else this.setVerticesData(rb, Vb(Yb[rb], Hb), Lb.isUpdatable(), Hb)
        }
        if (this.morphTargetManager) {
          for (let Lb = 0; Lb < this.morphTargetManager.numTargets; Lb++) {
            const Yb = this.morphTargetManager.getTarget(Lb),
              Hb = Yb.getPositions();
            Yb.FFb(Vb(Hb, 3));
            const Sb = Yb.getNormals();
            Sb && Yb.setNormals(bb ? this._getFlattenedNormals(Qb, Hb) : Vb(Sb, 3));
            const rb = Yb.getTangents();
            rb && Yb.setTangents(Vb(rb, 3));
            const fb = Yb.getUVs();
            fb && Yb.setUVs(Vb(fb, 2));
            const mb = Yb.getColors();
            mb && Yb.setColors(Vb(mb, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let rb = 0; rb < Qb.length; rb++) Qb[rb] = rb;
        this.setIndices(Qb), this._unIndexed = !0, this.releaseSubMeshes();
        for (const rb of Sb) {
          const bb = rb.W9();
          ob.b.AddToMesh(rb.materialIndex, rb.indexStart, rb.indexCount, rb.indexStart, rb.indexCount, this).setBoundingInfo(bb)
        }
        return this.setBoundingInfo(Hb), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = Kb.c.ExtractFromMesh(this);
        let Qb;
        if (bb && this.isVerticesDataPresent(eb.j.NormalKind) && Lb.normals) {
          for (Qb = 0; Qb < Lb.normals.length; Qb++) Lb.normals[Qb] *= -1;
          this.setVerticesData(eb.j.NormalKind, Lb.normals, this.isVertexBufferUpdatable(eb.j.NormalKind))
        }
        if (Lb.indices) {
          let bb;
          for (Qb = 0; Qb < Lb.indices.length; Qb += 3) bb = Lb.indices[Qb + 1], Lb.indices[Qb + 1] = Lb.indices[Qb + 2], Lb.indices[Qb + 2] = bb;
          this.setIndices(Lb.indices, null, this.isVertexBufferUpdatable(eb.j.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const Lb = Kb.c.ExtractFromMesh(this),
          Qb = Lb.indices && !Array.isArray(Lb.indices) && Array.from ? Array.from(Lb.indices) : Lb.indices,
          Yb = Lb.positions && !Array.isArray(Lb.positions) && Array.from ? Array.from(Lb.positions) : Lb.positions,
          Vb = Lb.uvs && !Array.isArray(Lb.uvs) && Array.from ? Array.from(Lb.uvs) : Lb.uvs,
          Hb = Lb.normals && !Array.isArray(Lb.normals) && Array.from ? Array.from(Lb.normals) : Lb.normals;
        if (Qb && Yb) {
          Lb.indices = Qb, Lb.positions = Yb, Vb && (Lb.uvs = Vb), Hb && (Lb.normals = Hb);
          const Sb = bb + 1,
            rb = [];
          for (let bb = 0; bb < Sb + 1; bb++) rb[bb] = [];
          let fb, mb;
          const Ab = new Pb.l(0, 0, 0),
            Fb = new Pb.l(0, 0, 0),
            wb = new Pb.i(0, 0),
            Xb = [],
            Gb = [],
            Tb = [];
          let kb, ib, ab, lb = Yb.length;
          Vb && (ib = Vb.length), Hb && (ab = Hb.length);
          for (let bb = 0; bb < Qb.length; bb += 3) {
            Gb[0] = Qb[bb], Gb[1] = Qb[bb + 1], Gb[2] = Qb[bb + 2];
            for (let bb = 0; bb < 3; bb++)
              if (fb = Gb[bb], mb = Gb[(bb + 1) % 3], void 0 === Tb[fb] && void 0 === Tb[mb] ? (Tb[fb] = [], Tb[mb] = []) : (void 0 === Tb[fb] && (Tb[fb] = []), void 0 === Tb[mb] && (Tb[mb] = [])), void 0 === Tb[fb][mb] && void 0 === Tb[mb][fb]) {
                Tb[fb][mb] = [], Ab.x = (Yb[3 * mb] - Yb[3 * fb]) / Sb, Ab.y = (Yb[3 * mb + 1] - Yb[3 * fb + 1]) / Sb, Ab.z = (Yb[3 * mb + 2] - Yb[3 * fb + 2]) / Sb, Hb && (Fb.x = (Hb[3 * mb] - Hb[3 * fb]) / Sb, Fb.y = (Hb[3 * mb + 1] - Hb[3 * fb + 1]) / Sb, Fb.z = (Hb[3 * mb + 2] - Hb[3 * fb + 2]) / Sb), Vb && (wb.x = (Vb[2 * mb] - Vb[2 * fb]) / Sb, wb.y = (Vb[2 * mb + 1] - Vb[2 * fb + 1]) / Sb), Tb[fb][mb].push(fb);
                for (let bb = 1; bb < Sb; bb++) Tb[fb][mb].push(Yb.length / 3), Yb[lb++] = Yb[3 * fb] + bb * Ab.x, Yb[lb++] = Yb[3 * fb + 1] + bb * Ab.y, Yb[lb++] = Yb[3 * fb + 2] + bb * Ab.z, Hb && (Hb[ab++] = Hb[3 * fb] + bb * Fb.x, Hb[ab++] = Hb[3 * fb + 1] + bb * Fb.y, Hb[ab++] = Hb[3 * fb + 2] + bb * Fb.z), Vb && (Vb[ib++] = Vb[2 * fb] + bb * wb.x, Vb[ib++] = Vb[2 * fb + 1] + bb * wb.y);
                Tb[fb][mb].push(mb), Tb[mb][fb] = [], kb = Tb[fb][mb].length;
                for (let bb = 0; bb < kb; bb++) Tb[mb][fb][bb] = Tb[fb][mb][kb - 1 - bb]
              } rb[0][0] = Qb[bb], rb[1][0] = Tb[Qb[bb]][Qb[bb + 1]][1], rb[1][1] = Tb[Qb[bb]][Qb[bb + 2]][1];
            for (let Lb = 2; Lb < Sb; Lb++) {
              rb[Lb][0] = Tb[Qb[bb]][Qb[bb + 1]][Lb], rb[Lb][Lb] = Tb[Qb[bb]][Qb[bb + 2]][Lb], Ab.x = (Yb[3 * rb[Lb][Lb]] - Yb[3 * rb[Lb][0]]) / Lb, Ab.y = (Yb[3 * rb[Lb][Lb] + 1] - Yb[3 * rb[Lb][0] + 1]) / Lb, Ab.z = (Yb[3 * rb[Lb][Lb] + 2] - Yb[3 * rb[Lb][0] + 2]) / Lb, Hb && (Fb.x = (Hb[3 * rb[Lb][Lb]] - Hb[3 * rb[Lb][0]]) / Lb, Fb.y = (Hb[3 * rb[Lb][Lb] + 1] - Hb[3 * rb[Lb][0] + 1]) / Lb, Fb.z = (Hb[3 * rb[Lb][Lb] + 2] - Hb[3 * rb[Lb][0] + 2]) / Lb), Vb && (wb.x = (Vb[2 * rb[Lb][Lb]] - Vb[2 * rb[Lb][0]]) / Lb, wb.y = (Vb[2 * rb[Lb][Lb] + 1] - Vb[2 * rb[Lb][0] + 1]) / Lb);
              for (let bb = 1; bb < Lb; bb++) rb[Lb][bb] = Yb.length / 3, Yb[lb++] = Yb[3 * rb[Lb][0]] + bb * Ab.x, Yb[lb++] = Yb[3 * rb[Lb][0] + 1] + bb * Ab.y, Yb[lb++] = Yb[3 * rb[Lb][0] + 2] + bb * Ab.z, Hb && (Hb[ab++] = Hb[3 * rb[Lb][0]] + bb * Fb.x, Hb[ab++] = Hb[3 * rb[Lb][0] + 1] + bb * Fb.y, Hb[ab++] = Hb[3 * rb[Lb][0] + 2] + bb * Fb.z), Vb && (Vb[ib++] = Vb[2 * rb[Lb][0]] + bb * wb.x, Vb[ib++] = Vb[2 * rb[Lb][0] + 1] + bb * wb.y)
            }
            rb[Sb] = Tb[Qb[bb + 1]][Qb[bb + 2]], Xb.push(rb[0][0], rb[1][0], rb[1][1]);
            for (let bb = 1; bb < Sb; bb++) {
              let Lb;
              for (Lb = 0; Lb < bb; Lb++) Xb.push(rb[bb][Lb], rb[bb + 1][Lb], rb[bb + 1][Lb + 1]), Xb.push(rb[bb][Lb], rb[bb + 1][Lb + 1], rb[bb][Lb + 1]);
              Xb.push(rb[bb][Lb], rb[bb + 1][Lb], rb[bb + 1][Lb + 1])
            }
          }
          Lb.indices = Xb, Lb.applyToMesh(this, this.isVertexBufferUpdatable(eb.j.PositionKind))
        } else hb.d.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const bb = Kb.c.ExtractFromMesh(this),
          Lb = bb.uvs,
          Qb = bb.indices,
          Yb = bb.positions,
          Vb = bb.colors,
          Hb = bb.matricesIndices,
          Sb = bb.matricesWeights,
          rb = bb.matricesIndicesExtra,
          fb = bb.matricesWeightsExtra;
        if (void 0 === Qb || void 0 === Yb || null === Qb || null === Yb) hb.d.Warn("VertexData contains empty entries");
        else {
          const mb = [],
            Ab = [],
            Fb = [],
            wb = [],
            Xb = [],
            Gb = [],
            Tb = [],
            kb = [];
          let ib, ab = 0;
          const lb = {};
          let Nb, sb;
          for (let bb = 0; bb < Qb.length; bb += 3) {
            sb = [Qb[bb], Qb[bb + 1], Qb[bb + 2]], ib = [];
            for (let bb = 0; bb < 3; bb++) {
              ib[bb] = "";
              for (let Lb = 0; Lb < 3; Lb++) Math.abs(Yb[3 * sb[bb] + Lb]) < 1e-8 && (Yb[3 * sb[bb] + Lb] = 0), ib[bb] += Yb[3 * sb[bb] + Lb] + "|"
            }
            if (ib[0] != ib[1] && ib[0] != ib[2] && ib[1] != ib[2])
              for (let bb = 0; bb < 3; bb++) {
                if (Nb = lb[ib[bb]], void 0 === Nb) {
                  lb[ib[bb]] = ab, Nb = ab++;
                  for (let Lb = 0; Lb < 3; Lb++) mb.push(Yb[3 * sb[bb] + Lb]);
                  if (null !== Vb && void 0 !== Vb)
                    for (let Lb = 0; Lb < 4; Lb++) wb.push(Vb[4 * sb[bb] + Lb]);
                  if (null !== Lb && void 0 !== Lb)
                    for (let Qb = 0; Qb < 2; Qb++) Fb.push(Lb[2 * sb[bb] + Qb]);
                  if (null !== Hb && void 0 !== Hb)
                    for (let Lb = 0; Lb < 4; Lb++) Xb.push(Hb[4 * sb[bb] + Lb]);
                  if (null !== Sb && void 0 !== Sb)
                    for (let Lb = 0; Lb < 4; Lb++) Gb.push(Sb[4 * sb[bb] + Lb]);
                  if (null !== rb && void 0 !== rb)
                    for (let Lb = 0; Lb < 4; Lb++) Tb.push(rb[4 * sb[bb] + Lb]);
                  if (null !== fb && void 0 !== fb)
                    for (let Lb = 0; Lb < 4; Lb++) kb.push(fb[4 * sb[bb] + Lb])
                }
                Ab.push(Nb)
              }
          }
          const xb = [];
          Kb.c.ComputeNormals(mb, Ab, xb), bb.positions = mb, bb.indices = Ab, bb.normals = xb, null !== Lb && void 0 !== Lb && (bb.uvs = Fb), null !== Vb && void 0 !== Vb && (bb.colors = wb), null !== Hb && void 0 !== Hb && (bb.matricesIndices = Xb), null !== Sb && void 0 !== Sb && (bb.matricesWeights = Gb), null !== rb && void 0 !== rb && (bb.matricesIndicesExtra = Tb), null !== Sb && void 0 !== Sb && (bb.matricesWeightsExtra = kb), bb.applyToMesh(this, this.isVertexBufferUpdatable(eb.j.PositionKind))
        }
      }
      static _instancedMeshFactory(bb, Lb) {
        throw (0, Cb.h)("InstancedMesh")
      }
      static _PhysicsImpostorParser(bb, Lb, Qb) {
        throw (0, Cb.h)("PhysicsImpostor")
      }
      createInstance(bb) {
        const Lb = vb._instancedMeshFactory(bb, this);
        return Lb.parent = this.parent, Lb
      }
      synchronizeInstances() {
        for (let bb = 0; bb < this.instances.length; bb++) {
          this.instances[bb]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(bb) {
        const Lb = this.trb(),
          Qb = this.getVerticesData(eb.j.PositionKind);
        if (!Qb || !Lb) return this;
        const Yb = [];
        for (let Hb = 0; Hb < Qb.length; Hb += 3) Yb.push(Pb.l.FromArray(Qb, Hb));
        const Vb = [];
        return ab.e.SyncAsyncForLoop(Yb.length, 40, (bb => {
          const Lb = Yb.length - 1 - bb,
            Qb = Yb[Lb];
          for (let Hb = 0; Hb < Lb; ++Hb) {
            const bb = Yb[Hb];
            if (Qb.equals(bb)) {
              Vb[Lb] = Hb;
              break
            }
          }
        }), (() => {
          for (let bb = 0; bb < Lb.length; ++bb) Lb[bb] = Vb[Lb[bb]] || Lb[bb];
          const Qb = this.bC.slice(0);
          this.setIndices(Lb), this.bC = Qb, bb && bb(this)
        })), this
      }
      serialize() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        bb.name = this.name, bb.id = this.id, bb.uniqueId = this.uniqueId, bb.type = this.getClassName(), sb.e && sb.e.HasTags(this) && (bb.tags = sb.e.GetTags(this)), bb.position = this.position.hrb(), this.rotationQuaternion ? bb.rotationQuaternion = this.rotationQuaternion.hrb() : this.rotation && (bb.rotation = this.rotation.hrb()), bb.gF = this.gF.hrb(), this._postMultiplyPivotMatrix ? bb.pivotMatrix = this.getPivotMatrix().hrb() : bb.localMatrix = this.getPivotMatrix().hrb(), bb.isEnabled = this.isEnabled(!1), bb.isVisible = this.isVisible, bb.infiniteDistance = this.infiniteDistance, bb.pickable = this.CT, bb.receiveShadows = this.receiveShadows, bb.billboardMode = this.billboardMode, bb.visibility = this.visibility, bb.oG = this.oG, bb.checkCollisions = this.checkCollisions, bb.ellipsoid = this.ellipsoid.hrb(), bb.ellipsoidOffset = this.ellipsoidOffset.hrb(), bb.EG = this.EG, bb.isBlocker = this.isBlocker, bb.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (bb.o_ = !0), this.parent && this.parent._serializeAsParent(bb), bb.isUnIndexed = this.isUnIndexed;
        const Lb = this._geometry;
        if (Lb && this.bC) {
          bb.geometryUniqueId = Lb.uniqueId, bb.geometryId = Lb.id, bb.bC = [];
          for (let Lb = 0; Lb < this.bC.length; Lb++) {
            const Qb = this.bC[Lb];
            bb.bC.push({
              materialIndex: Qb.materialIndex,
              verticesStart: Qb.verticesStart,
              verticesCount: Qb.verticesCount,
              indexStart: Qb.indexStart,
              indexCount: Qb.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (bb.materialUniqueId = this.material.uniqueId, bb.materialId = this.material.id) : (this.material = null, bb.materialUniqueId = this._scene.defaultMaterial.uniqueId, bb.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (bb.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (bb.skeletonId = this.skeleton.id, bb.skeletonUniqueId = this.skeleton.uniqueId, bb.numBoneInfluencers = this.numBoneInfluencers), this.N_()._getComponent(qb.b.NAME_PHYSICSENGINE)) {
          const Lb = this.getPhysicsImpostor?.();
          Lb && (bb.physicsMass = Lb.getParam("MS"), bb.physicsFriction = Lb.getParam("friction"), bb.physicsRestitution = Lb.getParam("MS"), bb.physicsImpostor = Lb.type)
        }
        this.metadata && (bb.metadata = this.metadata), 0 !== this.meshBlendingTag && (bb.meshBlendingTag = this.meshBlendingTag), bb.instances = [];
        for (let Qb = 0; Qb < this.instances.length; Qb++) {
          const Lb = this.instances[Qb];
          if (Lb.doNotSerialize) continue;
          const Yb = {
            name: Lb.name,
            id: Lb.id,
            isEnabled: Lb.isEnabled(!1),
            isVisible: Lb.isVisible,
            CT: Lb.CT,
            checkCollisions: Lb.checkCollisions,
            position: Lb.position.hrb(),
            gF: Lb.gF.hrb()
          };
          if (Lb.parent && Lb.parent._serializeAsParent(Yb), Lb.rotationQuaternion ? Yb.rotationQuaternion = Lb.rotationQuaternion.hrb() : Lb.rotation && (Yb.rotation = Lb.rotation.hrb()), this.N_()._getComponent(qb.b.NAME_PHYSICSENGINE)) {
            const bb = Lb.getPhysicsImpostor?.();
            bb && (Yb.physicsMass = bb.getParam("MS"), Yb.physicsFriction = bb.getParam("friction"), Yb.physicsRestitution = bb.getParam("MS"), Yb.physicsImpostor = bb.type)
          }
          Lb.metadata && (Yb.metadata = Lb.metadata), Lb.actionManager && (Yb.actions = Lb.actionManager.serialize(Lb.name)), bb.instances.push(Yb), Bb.b.AppendSerializedAnimations(Lb, Yb), Yb.mk = Lb.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (bb.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.oHb
          }, this._userThinInstanceBuffersStorage)) {
          const Lb = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const bb in this._userThinInstanceBuffersStorage.data) Lb.data[bb] = Array.from(this._userThinInstanceBuffersStorage.data[bb]), Lb.sizes[bb] = this._userThinInstanceBuffersStorage.sizes[bb], Lb.strides[bb] = this._userThinInstanceBuffersStorage.strides[bb];
          bb.thinInstances.userThinInstance = Lb
        }
        return Bb.b.AppendSerializedAnimations(this, bb), bb.mk = this.serializeAnimationRanges(), bb.layerMask = this.layerMask, bb.alphaIndex = this.alphaIndex, bb.hasVertexAlpha = this.hasVertexAlpha, bb.overlayAlpha = this.overlayAlpha, bb.overlayColor = this.overlayColor.hrb(), bb.renderOverlay = this.renderOverlay, bb.applyFog = this.applyFog, this.actionManager && (bb.actions = this.actionManager.serialize(this.name)), bb
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const bb = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (bb && bb.vertexCount) {
          if (bb.vertexCount !== this.getTotalVertices()) return hb.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (bb.isUsingTextureForTargets) return;
          for (let Lb = 0; Lb < bb.numInfluencers; Lb++) {
            const Qb = bb.getActiveTarget(Lb),
              Yb = Qb.getPositions();
            if (!Yb) return void hb.d.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(eb.j.PositionKind + Lb, Yb, !1, 3);
            const Vb = Qb.getNormals();
            Vb && this.geometry.setVerticesData(eb.j.NormalKind + Lb, Vb, !1, 3);
            const Hb = Qb.getTangents();
            Hb && this.geometry.setVerticesData(eb.j.TangentKind + Lb, Hb, !1, 3);
            const Sb = Qb.getUVs();
            Sb && this.geometry.setVerticesData(eb.j.UVKind + "_" + Lb, Sb, !1, 2);
            const rb = Qb.getUV2s();
            rb && this.geometry.setVerticesData(eb.j.UV2Kind + "_" + Lb, rb, !1, 2);
            const fb = Qb.getColors();
            fb && this.geometry.setVerticesData(eb.j.ColorKind + Lb, fb, !1, 4)
          }
        } else {
          let bb = 0;
          for (; this.geometry.isVerticesDataPresent(eb.j.PositionKind + bb);) this.geometry.removeVerticesData(eb.j.PositionKind + bb), this.geometry.isVerticesDataPresent(eb.j.NormalKind + bb) && this.geometry.removeVerticesData(eb.j.NormalKind + bb), this.geometry.isVerticesDataPresent(eb.j.TangentKind + bb) && this.geometry.removeVerticesData(eb.j.TangentKind + bb), this.geometry.isVerticesDataPresent(eb.j.UVKind + "_" + bb) && this.geometry.removeVerticesData(eb.j.UVKind + "_" + bb), this.geometry.isVerticesDataPresent(eb.j.UV2Kind + "_" + bb) && this.geometry.removeVerticesData(eb.j.UV2Kind + "_" + bb), this.geometry.isVerticesDataPresent(eb.j.ColorKind + bb) && this.geometry.removeVerticesData(eb.j.ColorKind + bb), bb++
        }
      }
      static Parse(bb, Lb, Qb) {
        let Yb, Vb = !1;
        if (bb.type && "LinesMesh" === bb.type ? Yb = vb._LinesMeshParser(bb, Lb) : bb.type && "GroundMesh" === bb.type ? Yb = vb._GroundMeshParser(bb, Lb) : bb.type && "GoldbergMesh" === bb.type ? Yb = vb._GoldbergMeshParser(bb, Lb) : bb.type && "GreasedLineMesh" === bb.type ? Yb = vb._GreasedLineMeshParser(bb, Lb) : bb.type && "TrailMesh" === bb.type ? Yb = vb._TrailMeshParser(bb, Lb) : bb.type && "GaussianSplattingMesh" === bb.type ? (Yb = bb._isCompound ? vb._GaussianSplattingCompoundMeshParser(bb, Lb) : vb._GaussianSplattingMeshParser(bb, Lb), Vb = !0) : bb.type && "GaussianSplattingPartProxyMesh" === bb.type ? (Yb = vb._GaussianSplattingPartProxyMeshParser(bb, Lb), Vb = !0) : Yb = new vb(bb.name, Lb), Yb.id = bb.id, Yb._waitingParsedUniqueId = bb.uniqueId, sb.e && sb.e.AddTagsTo(Yb, bb.tags), Yb.position = Pb.l.FromArray(bb.position), void 0 !== bb.metadata && (Yb.metadata = bb.metadata), void 0 !== bb.meshBlendingTag && (Yb.meshBlendingTag = bb.meshBlendingTag), bb.rotationQuaternion ? Yb.rotationQuaternion = Pb.d.FromArray(bb.rotationQuaternion) : bb.rotation && (Yb.rotation = Pb.l.FromArray(bb.rotation)), Yb.gF = Pb.l.FromArray(bb.gF), bb.localMatrix ? Yb.setPreTransformMatrix(Pb.c.FromArray(bb.localMatrix)) : bb.pivotMatrix && Yb.setPivotMatrix(Pb.c.FromArray(bb.pivotMatrix)), Yb.NK(bb.isEnabled), Yb.isVisible = bb.isVisible, Yb.infiniteDistance = bb.infiniteDistance, Yb.oG = !!bb.oG, Yb.showBoundingBox = bb.showBoundingBox, Yb.showSubMeshesBoundingBox = bb.showSubMeshesBoundingBox, void 0 !== bb.applyFog && (Yb.applyFog = bb.applyFog), void 0 !== bb.pickable && (Yb.CT = bb.pickable), void 0 !== bb.alphaIndex && (Yb.alphaIndex = bb.alphaIndex), Yb.receiveShadows = bb.receiveShadows, void 0 !== bb.billboardMode && (Yb.billboardMode = bb.billboardMode), void 0 !== bb.visibility && (Yb.visibility = bb.visibility), Yb.checkCollisions = bb.checkCollisions, Yb.EG = !!bb.EG, bb.ellipsoid && (Yb.ellipsoid = Pb.l.FromArray(bb.ellipsoid)), bb.ellipsoidOffset && (Yb.ellipsoidOffset = Pb.l.FromArray(bb.ellipsoidOffset)), null != bb.overrideMaterialSideOrientation && (Yb.sideOrientation = bb.overrideMaterialSideOrientation), void 0 !== bb.sideOrientation && (Yb.sideOrientation = bb.sideOrientation), void 0 !== bb.isBlocker && (Yb.isBlocker = bb.isBlocker), Yb._shouldGenerateFlatShading = bb.useFlatShading, bb.o_ && (Yb._waitingData.o_ = bb.o_), void 0 !== bb.parentId && (Yb._waitingParentId = bb.parentId), void 0 !== bb.parentInstanceIndex && (Yb._waitingParentInstanceIndex = bb.parentInstanceIndex), void 0 !== bb.actions && (Yb._waitingData.actions = bb.actions), void 0 !== bb.overlayAlpha && (Yb.overlayAlpha = bb.overlayAlpha), void 0 !== bb.overlayColor && (Yb.overlayColor = gb.c.FromArray(bb.overlayColor)), void 0 !== bb.renderOverlay && (Yb.renderOverlay = bb.renderOverlay), Yb.isUnIndexed = !!bb.isUnIndexed, Yb.hasVertexAlpha = bb.hasVertexAlpha, bb.delayLoadingFile ? (Yb.delayLoadState = 4, Yb.delayLoadingFile = Qb + bb.delayLoadingFile, Yb.buildBoundingInfo(Pb.l.FromArray(bb.boundingBoxMinimum), Pb.l.FromArray(bb.boundingBoxMaximum)), bb._binaryInfo && (Yb._binaryInfo = bb._binaryInfo), Yb._delayInfo = [], bb.hasUVs && Yb._delayInfo.push(eb.j.UVKind), bb.hasUVs2 && Yb._delayInfo.push(eb.j.UV2Kind), bb.hasUVs3 && Yb._delayInfo.push(eb.j.UV3Kind), bb.hasUVs4 && Yb._delayInfo.push(eb.j.UV4Kind), bb.hasUVs5 && Yb._delayInfo.push(eb.j.UV5Kind), bb.hasUVs6 && Yb._delayInfo.push(eb.j.UV6Kind), bb.hasColors && Yb._delayInfo.push(eb.j.ColorKind), bb.hasMatricesIndices && Yb._delayInfo.push(eb.j.MatricesIndicesKind), bb.hasMatricesWeights && Yb._delayInfo.push(eb.j.MatricesWeightsKind), Yb._delayLoadingFunction = pb.b._ImportGeometry, Ob.b.ForceFullSceneLoadingForIncremental && Yb._checkDelayState()) : Vb || pb.b._ImportGeometry(bb, Yb), bb.materialUniqueId ? Yb._waitingMaterialId = bb.materialUniqueId : bb.materialId && (Yb._waitingMaterialId = bb.materialId), bb.morphTargetManagerId > -1 && (Yb._waitingMorphTargetManagerId = bb.morphTargetManagerId), void 0 !== bb.skeletonId && null !== bb.skeletonId && (Yb.skeleton = Lb.getLastSkeletonById(bb.skeletonId), Yb._waitingSkeletonId = bb.skeletonId, bb.numBoneInfluencers && (Yb.numBoneInfluencers = bb.numBoneInfluencers)), void 0 !== bb.skeletonUniqueId && null !== bb.skeletonUniqueId && (Yb._waitingSkeletonUniqueId = bb.skeletonUniqueId), bb.animations) {
          for (let Lb = 0; Lb < bb.animations.length; Lb++) {
            const Qb = bb.animations[Lb],
              Vb = (0, tb.c)("BABYLON.Animation");
            Vb && Yb.animations.push(Vb.Parse(Qb))
          }
          Jb.d.ParseAnimationRanges(Yb, bb, Lb)
        }
        if (bb.autoAnimate && Lb.beginAnimation(Yb, bb.autoAnimateFrom, bb.autoAnimateTo, bb.autoAnimateLoop, bb.autoAnimateSpeed || 1), bb.layerMask && !isNaN(bb.layerMask) ? Yb.layerMask = Math.abs(parseInt(bb.layerMask)) : Yb.layerMask = 268435455, bb.physicsImpostor && (Yb.physicsImpostor = vb._PhysicsImpostorParser(Lb, Yb, bb)), bb.lodMeshIds && (Yb._waitingData.lods = {
            ids: bb.lodMeshIds,
            distances: bb.lodDistances ? bb.lodDistances : null,
            coverages: bb.lodCoverages ? bb.lodCoverages : null
          }), bb.instances)
          for (let Hb = 0; Hb < bb.instances.length; Hb++) {
            const Qb = bb.instances[Hb],
              Vb = Yb.createInstance(Qb.name);
            if (Qb.id && (Vb.id = Qb.id), sb.e && (Qb.tags ? sb.e.AddTagsTo(Vb, Qb.tags) : sb.e.AddTagsTo(Vb, bb.tags)), Vb.position = Pb.l.FromArray(Qb.position), void 0 !== Qb.metadata && (Vb.metadata = Qb.metadata), void 0 !== Qb.parentId && (Vb._waitingParentId = Qb.parentId), void 0 !== Qb.parentInstanceIndex && (Vb._waitingParentInstanceIndex = Qb.parentInstanceIndex), void 0 !== Qb.isEnabled && null !== Qb.isEnabled && Vb.NK(Qb.isEnabled), void 0 !== Qb.isVisible && null !== Qb.isVisible && (Vb.isVisible = Qb.isVisible), void 0 !== Qb.CT && null !== Qb.CT && (Vb.CT = Qb.CT), Qb.rotationQuaternion ? Vb.rotationQuaternion = Pb.d.FromArray(Qb.rotationQuaternion) : Qb.rotation && (Vb.rotation = Pb.l.FromArray(Qb.rotation)), Vb.gF = Pb.l.FromArray(Qb.gF), void 0 != Qb.checkCollisions && null != Qb.checkCollisions && (Vb.checkCollisions = Qb.checkCollisions), void 0 != Qb.pickable && null != Qb.pickable && (Vb.CT = Qb.pickable), void 0 != Qb.showBoundingBox && null != Qb.showBoundingBox && (Vb.showBoundingBox = Qb.showBoundingBox), void 0 != Qb.showSubMeshesBoundingBox && null != Qb.showSubMeshesBoundingBox && (Vb.showSubMeshesBoundingBox = Qb.showSubMeshesBoundingBox), void 0 != Qb.alphaIndex && null != Qb.showSubMeshesBoundingBox && (Vb.alphaIndex = Qb.alphaIndex), Qb.physicsImpostor && (Vb.physicsImpostor = vb._PhysicsImpostorParser(Lb, Vb, Qb)), void 0 !== Qb.actions && (Vb._waitingData.actions = Qb.actions), Qb.animations) {
              for (let bb = 0; bb < Qb.animations.length; bb++) {
                const Lb = Qb.animations[bb],
                  Yb = (0, tb.c)("BABYLON.Animation");
                Yb && Vb.animations.push(Yb.Parse(Lb))
              }
              Jb.d.ParseAnimationRanges(Vb, Qb, Lb), Qb.autoAnimate && Lb.beginAnimation(Vb, Qb.autoAnimateFrom, Qb.autoAnimateTo, Qb.autoAnimateLoop, Qb.autoAnimateSpeed || 1)
            }
          }
        if (bb.thinInstances) {
          const Lb = bb.thinInstances;
          if (Yb.oHb = !!Lb.enablePicking, Lb.matrixData ? (Yb.yYb("matrix", new Float32Array(Lb.matrixData), 16, !1), Yb._thinInstanceDataStorage.matrixBufferSize = Lb.matrixBufferSize, Yb._thinInstanceDataStorage.instancesCount = Lb.instancesCount) : Yb._thinInstanceDataStorage.matrixBufferSize = Lb.matrixBufferSize, bb.thinInstances.userThinInstance) {
            const Lb = bb.thinInstances.userThinInstance;
            for (const bb in Lb.data) Yb.yYb(bb, new Float32Array(Lb.data[bb]), Lb.strides[bb], !1), Yb._userThinInstanceBuffersStorage.sizes[bb] = Lb.sizes[bb]
          }
        }
        return Yb
      }
      setPositionsForCPUSkinning() {
        const bb = this._internalMeshDataInfo;
        if (!bb._sourcePositions) {
          const Lb = this.getVerticesData(eb.j.PositionKind);
          if (!Lb) return bb._sourcePositions;
          bb._sourcePositions = new Float32Array(Lb), this.isVertexBufferUpdatable(eb.j.PositionKind) || this.setVerticesData(eb.j.PositionKind, Lb, !0)
        }
        return bb._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const bb = this._internalMeshDataInfo;
        if (!bb._sourceNormals) {
          const Lb = this.getVerticesData(eb.j.NormalKind);
          if (!Lb) return bb._sourceNormals;
          bb._sourceNormals = new Float32Array(Lb), this.isVertexBufferUpdatable(eb.j.NormalKind) || this.setVerticesData(eb.j.NormalKind, Lb, !0)
        }
        return bb._sourceNormals
      }
      applySkeleton(bb) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.N_().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.N_().getFrameId(), !this.isVerticesDataPresent(eb.j.PositionKind)) return this;
        if (!this.isVerticesDataPresent(eb.j.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(eb.j.MatricesWeightsKind)) return this;
        const Lb = this.isVerticesDataPresent(eb.j.NormalKind),
          Qb = this._internalMeshDataInfo;
        if (!Qb._sourcePositions) {
          const bb = this.bC.slice();
          this.setPositionsForCPUSkinning(), this.bC = bb
        }
        Lb && !Qb._sourceNormals && this.setNormalsForCPUSkinning();
        let Yb = this.getVerticesData(eb.j.PositionKind);
        if (!Yb) return this;
        Yb instanceof Float32Array || (Yb = new Float32Array(Yb));
        let Vb = this.getVerticesData(eb.j.NormalKind);
        if (Lb) {
          if (!Vb) return this;
          Vb instanceof Float32Array || (Vb = new Float32Array(Vb))
        }
        const Hb = this.getVerticesData(eb.j.MatricesIndicesKind),
          Sb = this.getVerticesData(eb.j.MatricesWeightsKind);
        if (!Sb || !Hb) return this;
        const rb = this.numBoneInfluencers > 4,
          fb = rb ? this.getVerticesData(eb.j.MatricesIndicesExtraKind) : null,
          mb = rb ? this.getVerticesData(eb.j.MatricesWeightsExtraKind) : null,
          Ab = bb.getTransformMatrices(this),
          Fb = Pb.l.Zero(),
          wb = new Pb.c,
          Xb = new Pb.c;
        let Gb, Tb = 0;
        for (let kb = 0; kb < Yb.length; kb += 3, Tb += 4) {
          let bb;
          for (Gb = 0; Gb < 4; Gb++) bb = Sb[Tb + Gb], bb > 0 && (Pb.c.FromFloat32ArrayToRefScaled(Ab, Math.floor(16 * Hb[Tb + Gb]), bb, Xb), wb.addToSelf(Xb));
          if (rb)
            for (Gb = 0; Gb < 4; Gb++) bb = mb[Tb + Gb], bb > 0 && (Pb.c.FromFloat32ArrayToRefScaled(Ab, Math.floor(16 * fb[Tb + Gb]), bb, Xb), wb.addToSelf(Xb));
          Pb.l.TransformCoordinatesFromFloatsToRef(Qb._sourcePositions[kb], Qb._sourcePositions[kb + 1], Qb._sourcePositions[kb + 2], wb, Fb), Fb.toArray(Yb, kb), Lb && (Pb.l.TransformNormalFromFloatsToRef(Qb._sourceNormals[kb], Qb._sourceNormals[kb + 1], Qb._sourceNormals[kb + 2], wb, Fb), Fb.toArray(Vb, kb)), wb.reset()
        }
        return this.updateVerticesData(eb.j.PositionKind, Yb), Lb && this.updateVerticesData(eb.j.NormalKind, Vb), this
      }
      static MinMax(bb) {
        let Lb = null,
          Qb = null;
        for (const Yb of bb) {
          const bb = Yb.W9().boundingBox;
          Lb && Qb ? (Lb.minimizeInPlace(bb.minimumWorld), Qb.maximizeInPlace(bb.maximumWorld)) : (Lb = bb.minimumWorld.clone(), Qb = bb.maximumWorld.clone())
        }
        return Lb && Qb ? {
          min: Lb,
          max: Qb
        } : {
          min: Pb.l.Zero(),
          max: Pb.l.Zero()
        }
      }
      static Center(bb) {
        const Lb = bb instanceof Array ? vb.MinMax(bb) : bb;
        return Pb.l.Center(Lb.min, Lb.max)
      }
      static MergeMeshes(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0,
          Vb = arguments.length > 4 ? arguments[4] : void 0,
          Hb = arguments.length > 5 ? arguments[5] : void 0;
        return (0, xb.j)(vb._MergeMeshesCoroutine(bb, Lb, Qb, Yb, Vb, Hb, !1))
      }
      static async MergeMeshesAsync(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0,
          Vb = arguments.length > 4 ? arguments[4] : void 0,
          Hb = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, xb.g)(vb._MergeMeshesCoroutine(bb, Lb, Qb, Yb, Vb, Hb, !0), (0, xb.e)())
      }
      static * _MergeMeshesCoroutine(bb) {
        let Lb, Qb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Yb = arguments.length > 2 ? arguments[2] : void 0,
          Vb = arguments.length > 3 ? arguments[3] : void 0,
          Hb = arguments.length > 4 ? arguments[4] : void 0,
          Sb = arguments.length > 5 ? arguments[5] : void 0,
          rb = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (bb = bb.filter(Boolean)).length) return null;
        if (!Yb) {
          let Qb = 0;
          for (Lb = 0; Lb < bb.length; Lb++)
            if (Qb += bb[Lb].getTotalVertices(), Qb >= 65536) return hb.d.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const fb = bb[0];
        Sb && (Hb = !1, bb.sort(((bb, Lb) => (bb.material?.uniqueId ?? -1) - (Lb.material?.uniqueId ?? -1))));
        const mb = new Array,
          Ab = new Array,
          Fb = new Array,
          wb = bb[0].sideOrientation;
        for (Lb = 0; Lb < bb.length; Lb++) {
          const Qb = bb[Lb];
          if (Qb.P_) return hb.d.Warn("Cannot merge instance meshes."), null;
          if (wb !== Qb.sideOrientation) return hb.d.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (Hb || Sb) {
            const bb = Fb.reduce(((bb, Lb) => Math.max(bb, Lb.start + Lb.count)), 0);
            if (Sb)
              if (Qb.material) {
                const Lb = Qb.material;
                if (Lb instanceof Eb.d) {
                  for (let bb = 0; bb < Lb.DYb.length; bb++) mb.indexOf(Lb.DYb[bb]) < 0 && mb.push(Lb.DYb[bb]);
                  for (let Yb = 0; Yb < Qb.bC.length; Yb++) Ab.push(mb.indexOf(Lb.DYb[Qb.bC[Yb].materialIndex])), Fb.push({
                    start: bb + Qb.bC[Yb].indexStart,
                    count: Qb.bC[Yb].indexCount
                  })
                } else {
                  mb.indexOf(Lb) < 0 && mb.push(Lb);
                  for (let Yb = 0; Yb < Qb.bC.length; Yb++) Ab.push(mb.indexOf(Lb)), Fb.push({
                    start: bb + Qb.bC[Yb].indexStart,
                    count: Qb.bC[Yb].indexCount
                  })
                }
              } else
                for (let Lb = 0; Lb < Qb.bC.length; Lb++) Ab.push(0), Fb.push({
                  start: bb + Qb.bC[Lb].indexStart,
                  count: Qb.bC[Lb].indexCount
                });
            else Fb.push({
              start: bb,
              count: Qb.getTotalIndices()
            })
          }
        }
        if (Sb && Fb.length > 1) {
          let bb = 0;
          for (let Lb = 1; Lb < Fb.length; Lb++) {
            const Qb = Fb[bb],
              Yb = Fb[Lb];
            Ab[Lb] === Ab[bb] && Qb.start + Qb.count === Yb.start ? Qb.count += Yb.count : (bb++, Fb[bb] = Yb, Ab[bb] = Ab[Lb])
          }
          Fb.length = bb + 1, Ab.length = bb + 1
        }
        const Xb = bb => {
            const Lb = bb.computeWorldMatrix(!0);
            return {
              vertexData: Kb.c.ExtractFromMesh(bb, !1, !1),
              transform: Lb
            }
          },
          {
            vertexData: Gb,
            transform: Tb
          } = Xb(bb[0]);
        rb && (yield);
        const kb = new Array(bb.length - 1);
        for (let xb = 1; xb < bb.length; xb++) kb[xb - 1] = Xb(bb[xb]), rb && (yield);
        const ib = Gb._mergeCoroutine(Tb, kb, Yb, rb, !Qb);
        let ab = ib.next();
        for (; !ab.done;) rb && (yield), ab = ib.next();
        const lb = ab.value;
        Vb || (Vb = new vb(fb.name + "_merged", fb.N_()));
        const Nb = lb._applyToCoroutine(Vb, void 0, rb);
        let sb = Nb.next();
        for (; !sb.done;) rb && (yield), sb = Nb.next();
        if (Vb.checkCollisions = fb.checkCollisions, Vb.sideOrientation = fb.sideOrientation, Qb)
          for (Lb = 0; Lb < bb.length; Lb++) bb[Lb].dispose();
        if (Hb || Sb) {
          for (Vb.releaseSubMeshes(), Lb = 0; Lb < Fb.length;) ob.b.CreateFromIndices(0, Fb[Lb].start, Fb[Lb].count, Vb, void 0, !1), Lb++;
          for (const bb of Vb.bC) bb.refreshBoundingInfo();
          Vb.computeWorldMatrix(!0)
        }
        if (Sb) {
          const bb = new Eb.d(fb.name + "_merged", fb.N_());
          bb.DYb = mb;
          for (let Lb = 0; Lb < Vb.bC.length; Lb++) Vb.bC[Lb].materialIndex = Ab[Lb];
          Vb.material = bb
        } else Vb.material = fb.material;
        return Vb
      }
      jYb(bb) {
        bb._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(bb)
      }
      EYb(bb) {
        const Lb = bb._indexInSourceMeshInstanceArray;
        if (-1 != Lb) {
          if (Lb !== this.instances.length - 1) {
            const bb = this.instances[this.instances.length - 1];
            this.instances[Lb] = bb, bb._indexInSourceMeshInstanceArray = Lb
          }
          bb._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === jb.c.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(bb) {
        const Lb = this.N_();
        return Lb.forcePointsCloud ? jb.c.PointFillMode : Lb.forceWireframe ? jb.c.WireFrameFillMode : this.overrideRenderingFillMode ?? bb
      }
      setMaterialByID(bb) {
        return this.setMaterialById(bb)
      }
      static CreateRibbon(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(bb, Lb, Qb, Yb, Vb, Hb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(bb, Lb, Qb, Yb, Vb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(bb, Lb, Qb, Yb, Vb, Hb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(bb, Lb, Qb, Yb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(bb, Lb, Qb, Yb, Vb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(bb, Lb, Qb, Yb, Vb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(bb, Lb, Qb, Yb, Vb, Hb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(bb, Lb, Qb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(bb, Lb, Qb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(bb, Lb, Qb, Yb, Vb, Hb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(bb, Lb, Qb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(bb) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    vb.FRONTSIDE = Kb.c.FRONTSIDE, vb.BACKSIDE = Kb.c.BACKSIDE, vb.DOUBLESIDE = Kb.c.DOUBLESIDE, vb.DEFAULTSIDE = Kb.c.DEFAULTSIDE, vb.NO_CAP = 0, vb.CAP_START = 1, vb.CAP_END = 2, vb.CAP_ALL = 3, vb.NO_FLIP = 0, vb.FLIP_TILE = 1, vb.ROTATE_TILE = 2, vb.FLIP_ROW = 3, vb.ROTATE_ROW = 4, vb.FLIP_N_ROTATE_TILE = 5, vb.FLIP_N_ROTATE_ROW = 6, vb.CENTER = 0, vb.LEFT = 1, vb.RIGHT = 2, vb.TOP = 3, vb.BOTTOM = 4, vb.INSTANCEDMESH_SORT_TRANSPARENT = !1, vb._GroundMeshParser = (bb, Lb) => {
      throw (0, Cb.h)("GroundMesh")
    }, vb._GoldbergMeshParser = (bb, Lb) => {
      throw (0, Cb.h)("GoldbergMesh")
    }, vb._LinesMeshParser = (bb, Lb) => {
      throw (0, Cb.h)("LinesMesh")
    }, vb._GreasedLineMeshParser = (bb, Lb) => {
      throw (0, Cb.h)("GreasedLineMesh")
    }, vb._GreasedLineRibbonMeshParser = (bb, Lb) => {
      throw (0, Cb.h)("GreasedLineRibbonMesh")
    }, vb._TrailMeshParser = (bb, Lb) => {
      throw (0, Cb.h)("TrailMesh")
    }, vb._GaussianSplattingMeshParser = (bb, Lb) => {
      throw (0, Cb.h)("GaussianSplattingMesh")
    }, vb._GaussianSplattingPartProxyMeshParser = (bb, Lb) => {
      throw (0, Cb.h)("GaussianSplattingPartProxyMesh")
    }, vb._GaussianSplattingCompoundMeshParser = (bb, Lb) => {
      throw (0, Cb.h)("GaussianSplattingCompoundMesh")
    };
    let Rb = !1;

    function db() {
      Rb || (Rb = !0, (0, tb.e)("BABYLON.Mesh", vb))
    }(Yb = vb.prototype).K9 ?? (Yb.K9 = (0, Cb.e)("Mesh", "K9")), (Vb = vb.prototype).simplify ?? (Vb.simplify = (0, Cb.e)("Mesh", "simplify")), (Hb = vb.prototype).thinInstanceAdd ?? (Hb.thinInstanceAdd = (0, Cb.e)("Mesh", "thinInstanceAdd")), (Sb = vb.prototype).thinInstanceAddSelf ?? (Sb.thinInstanceAddSelf = (0, Cb.e)("Mesh", "thinInstanceAddSelf")), (rb = vb.prototype).thinInstanceRegisterAttribute ?? (rb.thinInstanceRegisterAttribute = (0, Cb.e)("Mesh", "thinInstanceRegisterAttribute")), (fb = vb.prototype).thinInstanceSetMatrixAt ?? (fb.thinInstanceSetMatrixAt = (0, Cb.e)("Mesh", "thinInstanceSetMatrixAt")), (mb = vb.prototype).thinInstanceSetAttributeAt ?? (mb.thinInstanceSetAttributeAt = (0, Cb.e)("Mesh", "thinInstanceSetAttributeAt")), (Ab = vb.prototype).yYb ?? (Ab.yYb = (0, Cb.e)("Mesh", "yYb")), (Fb = vb.prototype).thinInstanceGetWorldMatrices ?? (Fb.thinInstanceGetWorldMatrices = (0, Cb.e)("Mesh", "thinInstanceGetWorldMatrices")), (wb = vb.prototype).tYb ?? (wb.tYb = (0, Cb.e)("Mesh", "tYb")), (Xb = vb.prototype).thinInstancePartialBufferUpdate ?? (Xb.thinInstancePartialBufferUpdate = (0, Cb.e)("Mesh", "thinInstancePartialBufferUpdate")), (Gb = vb.prototype).thinInstanceRefreshBoundingInfo ?? (Gb.thinInstanceRefreshBoundingInfo = (0, Cb.e)("Mesh", "thinInstanceRefreshBoundingInfo")), (Tb = vb.prototype).getEmittedParticleSystems ?? (Tb.getEmittedParticleSystems = (0, Cb.e)("Mesh", "getEmittedParticleSystems")), (kb = vb.prototype).getHierarchyEmittedParticleSystems ?? (kb.getHierarchyEmittedParticleSystems = (0, Cb.e)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(vb.prototype, "edgesShareWithInstances") || Object.defineProperty(vb.prototype, "edgesShareWithInstances", (0, Cb.d)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(vb.prototype, "oHb") || Object.defineProperty(vb.prototype, "oHb", (0, Cb.d)("Mesh", "oHb")), Object.getOwnPropertyDescriptor(vb.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(vb.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, Cb.d)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(vb.prototype, "KYb") || Object.defineProperty(vb.prototype, "KYb", (0, Cb.d)("Mesh", "KYb"))
  },
  44613: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Gb
    });
    var Yb = Qb(44185),
      Vb = Qb(40628),
      Hb = Qb(44337),
      Sb = Qb(44066),
      rb = Qb(40749),
      fb = Qb(42366),
      mb = Qb(44189),
      Ab = Qb(44605),
      Fb = Qb(44241),
      wb = Qb(44484);
    class Xb {}
    let Gb = (() => {
      var bb;
      let Lb, Qb, Gb, Tb, kb = [];
      return bb = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, Ab.f)(this._applyToCoroutine.bind(this)), this.uniqueId = bb._UniqueIdGenerator, bb._UniqueIdGenerator++
        }
        set(bb, Lb) {
          switch (bb.length || fb.d.Warn(`Setting vertex data kind '${Lb}' with an empty array`), Lb) {
            case Hb.j.PositionKind:
              this.positions = bb;
              break;
            case Hb.j.NormalKind:
              this.normals = bb;
              break;
            case Hb.j.TangentKind:
              this.tangents = bb;
              break;
            case Hb.j.UVKind:
              this.uvs = bb;
              break;
            case Hb.j.UV2Kind:
              this.uvs2 = bb;
              break;
            case Hb.j.UV3Kind:
              this.uvs3 = bb;
              break;
            case Hb.j.UV4Kind:
              this.uvs4 = bb;
              break;
            case Hb.j.UV5Kind:
              this.uvs5 = bb;
              break;
            case Hb.j.UV6Kind:
              this.uvs6 = bb;
              break;
            case Hb.j.ColorKind:
              this.colors = bb;
              break;
            case Hb.j.MatricesIndicesKind:
              this.matricesIndices = bb;
              break;
            case Hb.j.MatricesWeightsKind:
              this.matricesWeights = bb;
              break;
            case Hb.j.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = bb;
              break;
            case Hb.j.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = bb
          }
        }
        applyToMesh(bb, Lb) {
          return this._applyTo(bb, Lb, !1), this
        }
        applyToGeometry(bb, Lb) {
          return this._applyTo(bb, Lb, !1), this
        }
        updateMesh(bb) {
          return this._update(bb), this
        }
        updateGeometry(bb) {
          return this._update(bb), this
        }* _applyToCoroutine(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (bb.setVerticesData(Hb.j.PositionKind, this.positions, Lb), Qb && (yield)), this.normals && (bb.setVerticesData(Hb.j.NormalKind, this.normals, Lb), Qb && (yield)), this.tangents && (bb.setVerticesData(Hb.j.TangentKind, this.tangents, Lb), Qb && (yield)), this.uvs && (bb.setVerticesData(Hb.j.UVKind, this.uvs, Lb), Qb && (yield)), this.uvs2 && (bb.setVerticesData(Hb.j.UV2Kind, this.uvs2, Lb), Qb && (yield)), this.uvs3 && (bb.setVerticesData(Hb.j.UV3Kind, this.uvs3, Lb), Qb && (yield)), this.uvs4 && (bb.setVerticesData(Hb.j.UV4Kind, this.uvs4, Lb), Qb && (yield)), this.uvs5 && (bb.setVerticesData(Hb.j.UV5Kind, this.uvs5, Lb), Qb && (yield)), this.uvs6 && (bb.setVerticesData(Hb.j.UV6Kind, this.uvs6, Lb), Qb && (yield)), this.colors) {
            const Yb = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            bb.setVerticesData(Hb.j.ColorKind, this.colors, Lb, Yb), this.hasVertexAlpha && void 0 !== bb.hasVertexAlpha && (bb.hasVertexAlpha = !0), Qb && (yield)
          }
          if (this.matricesIndices && (bb.setVerticesData(Hb.j.MatricesIndicesKind, this.matricesIndices, Lb), Qb && (yield)), this.matricesWeights && (bb.setVerticesData(Hb.j.MatricesWeightsKind, this.matricesWeights, Lb), Qb && (yield)), this.matricesIndicesExtra && (bb.setVerticesData(Hb.j.MatricesIndicesExtraKind, this.matricesIndicesExtra, Lb), Qb && (yield)), this.matricesWeightsExtra && (bb.setVerticesData(Hb.j.MatricesWeightsExtraKind, this.matricesWeightsExtra, Lb), Qb && (yield)), this.indices ? (bb.setIndices(this.indices, null, Lb), Qb && (yield)) : bb.setIndices([], null), bb.bC && this.materialInfos && this.materialInfos.length > 1) {
            const Lb = bb;
            Lb.bC = [];
            for (const bb of this.materialInfos) new wb.b(bb.materialIndex, bb.verticesStart, bb.verticesCount, bb.indexStart, bb.indexCount, Lb)
          }
          return this
        }
        _update(bb, Lb, Qb) {
          return this.positions && bb.updateVerticesData(Hb.j.PositionKind, this.positions, Lb, Qb), this.normals && bb.updateVerticesData(Hb.j.NormalKind, this.normals, Lb, Qb), this.tangents && bb.updateVerticesData(Hb.j.TangentKind, this.tangents, Lb, Qb), this.uvs && bb.updateVerticesData(Hb.j.UVKind, this.uvs, Lb, Qb), this.uvs2 && bb.updateVerticesData(Hb.j.UV2Kind, this.uvs2, Lb, Qb), this.uvs3 && bb.updateVerticesData(Hb.j.UV3Kind, this.uvs3, Lb, Qb), this.uvs4 && bb.updateVerticesData(Hb.j.UV4Kind, this.uvs4, Lb, Qb), this.uvs5 && bb.updateVerticesData(Hb.j.UV5Kind, this.uvs5, Lb, Qb), this.uvs6 && bb.updateVerticesData(Hb.j.UV6Kind, this.uvs6, Lb, Qb), this.colors && bb.updateVerticesData(Hb.j.ColorKind, this.colors, Lb, Qb), this.matricesIndices && bb.updateVerticesData(Hb.j.MatricesIndicesKind, this.matricesIndices, Lb, Qb), this.matricesWeights && bb.updateVerticesData(Hb.j.MatricesWeightsKind, this.matricesWeights, Lb, Qb), this.matricesIndicesExtra && bb.updateVerticesData(Hb.j.MatricesIndicesExtraKind, this.matricesIndicesExtra, Lb, Qb), this.matricesWeightsExtra && bb.updateVerticesData(Hb.j.MatricesWeightsExtraKind, this.matricesWeightsExtra, Lb, Qb), this.indices && bb.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb.length;
          const Hb = Vb.h.jG[0],
            Sb = Vb.h.jG[1];
          for (let rb = Qb; rb < Qb + Yb; rb += 3) Vb.l.FromArrayToRef(bb, rb, Hb), Vb.l.TransformCoordinatesToRef(Hb, Lb, Sb), bb[rb] = Sb.x, bb[rb + 1] = Sb.y, bb[rb + 2] = Sb.z
        }
        static _TransformVector3Normals(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb.length;
          const Hb = Vb.h.jG[0],
            Sb = Vb.h.jG[1];
          for (let rb = Qb; rb < Qb + Yb; rb += 3) Vb.l.FromArrayToRef(bb, rb, Hb), Vb.l.TransformNormalToRef(Hb, Lb, Sb), bb[rb] = Sb.x, bb[rb + 1] = Sb.y, bb[rb + 2] = Sb.z
        }
        static _TransformVector4Normals(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb.length;
          const Hb = Vb.h.Vector4[0],
            Sb = Vb.h.Vector4[1];
          for (let rb = Qb; rb < Qb + Yb; rb += 4) Vb.m.FromArrayToRef(bb, rb, Hb), Vb.m.TransformNormalToRef(Hb, Lb, Sb), bb[rb] = Sb.x, bb[rb + 1] = Sb.y, bb[rb + 2] = Sb.z, bb[rb + 3] = Sb.w
        }
        static _FlipFaces(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bb.length;
          for (let Yb = Lb; Yb < Lb + Qb; Yb += 3) {
            const Lb = bb[Yb + 1];
            bb[Yb + 1] = bb[Yb + 2], bb[Yb + 2] = Lb
          }
        }
        transform(Lb) {
          const Qb = Lb.determinant() < 0;
          return this.positions && bb._TransformVector3Coordinates(this.positions, Lb), this.normals && bb._TransformVector3Normals(this.normals, Lb), this.tangents && bb._TransformVector4Normals(this.tangents, Lb), Qb && this.indices && bb._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const Lb = [];
          for (const Qb of this.materialInfos) {
            const Yb = new bb;
            if (this.positions && (Yb.positions = this.positions.slice(3 * Qb.verticesStart, 3 * (Qb.verticesCount + Qb.verticesStart))), this.normals && (Yb.normals = this.normals.slice(3 * Qb.verticesStart, 3 * (Qb.verticesCount + Qb.verticesStart))), this.tangents && (Yb.tangents = this.tangents.slice(4 * Qb.verticesStart, 4 * (Qb.verticesCount + Qb.verticesStart))), this.colors && (Yb.colors = this.colors.slice(4 * Qb.verticesStart, 4 * (Qb.verticesCount + Qb.verticesStart))), this.uvs && (Yb.uvs = this.uvs.slice(2 * Qb.verticesStart, 2 * (Qb.verticesCount + Qb.verticesStart))), this.uvs2 && (Yb.uvs2 = this.uvs2.slice(2 * Qb.verticesStart, 2 * (Qb.verticesCount + Qb.verticesStart))), this.uvs3 && (Yb.uvs3 = this.uvs3.slice(2 * Qb.verticesStart, 2 * (Qb.verticesCount + Qb.verticesStart))), this.uvs4 && (Yb.uvs4 = this.uvs4.slice(2 * Qb.verticesStart, 2 * (Qb.verticesCount + Qb.verticesStart))), this.uvs5 && (Yb.uvs5 = this.uvs5.slice(2 * Qb.verticesStart, 2 * (Qb.verticesCount + Qb.verticesStart))), this.uvs6 && (Yb.uvs6 = this.uvs6.slice(2 * Qb.verticesStart, 2 * (Qb.verticesCount + Qb.verticesStart))), this.matricesIndices && (Yb.matricesIndices = this.matricesIndices.slice(4 * Qb.verticesStart, 4 * (Qb.verticesCount + Qb.verticesStart))), this.matricesIndicesExtra && (Yb.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * Qb.verticesStart, 4 * (Qb.verticesCount + Qb.verticesStart))), this.matricesWeights && (Yb.matricesWeights = this.matricesWeights.slice(4 * Qb.verticesStart, 4 * (Qb.verticesCount + Qb.verticesStart))), this.matricesWeightsExtra && (Yb.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * Qb.verticesStart, 4 * (Qb.verticesCount + Qb.verticesStart))), this.indices) {
              Yb.indices = [];
              for (let bb = Qb.indexStart; bb < Qb.indexStart + Qb.indexCount; bb++) Yb.indices.push(this.indices[bb] - Qb.verticesStart)
            }
            const Vb = new Xb;
            Vb.indexStart = 0, Vb.indexCount = Yb.indices ? Yb.indices.length : 0, Vb.materialIndex = Qb.materialIndex, Vb.verticesStart = 0, Vb.verticesCount = (Yb.positions ? Yb.positions.length : 0) / 3, Yb.materialInfos = [Vb], Lb.push(Yb)
          }
          return Lb
        }
        merge(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const Hb = Array.isArray(bb) ? bb.map((bb => ({
            vertexData: bb
          }))) : [{
            vertexData: bb
          }];
          return (0, Ab.j)(this._mergeCoroutine(void 0, Hb, Lb, !1, Qb, Yb, Vb))
        }* _mergeCoroutine(Lb, Qb) {
          let Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Vb = arguments.length > 3 ? arguments[3] : void 0,
            Sb = arguments.length > 4 ? arguments[4] : void 0,
            rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            fb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let mb = Qb.map((bb => bb.vertexData)),
            Ab = this;
          if (fb)
            for (const bb of mb) bb && (bb._validate(), !this.normals && bb.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && bb.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && bb.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && bb.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && bb.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && bb.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && bb.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && bb.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && bb.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && bb.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && bb.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && bb.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && bb.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const bb of mb)
            if (bb)
              if (fb) this.normals && !bb.normals && (bb.normals = new Float32Array(bb.positions.length)), this.tangents && !bb.tangents && (bb.tangents = new Float32Array(bb.positions.length / 3 * 4)), this.uvs && !bb.uvs && (bb.uvs = new Float32Array(bb.positions.length / 3 * 2)), this.uvs2 && !bb.uvs2 && (bb.uvs2 = new Float32Array(bb.positions.length / 3 * 2)), this.uvs3 && !bb.uvs3 && (bb.uvs3 = new Float32Array(bb.positions.length / 3 * 2)), this.uvs4 && !bb.uvs4 && (bb.uvs4 = new Float32Array(bb.positions.length / 3 * 2)), this.uvs5 && !bb.uvs5 && (bb.uvs5 = new Float32Array(bb.positions.length / 3 * 2)), this.uvs6 && !bb.uvs6 && (bb.uvs6 = new Float32Array(bb.positions.length / 3 * 2)), this.colors && !bb.colors && (bb.colors = new Float32Array(bb.positions.length / 3 * 4), bb.colors.fill(1)), this.matricesIndices && !bb.matricesIndices && (bb.matricesIndices = new Float32Array(bb.positions.length / 3 * 4)), this.matricesWeights && !bb.matricesWeights && (bb.matricesWeights = new Float32Array(bb.positions.length / 3 * 4)), this.matricesIndicesExtra && !bb.matricesIndicesExtra && (bb.matricesIndicesExtra = new Float32Array(bb.positions.length / 3 * 4)), this.matricesWeightsExtra && !bb.matricesWeightsExtra && (bb.matricesWeightsExtra = new Float32Array(bb.positions.length / 3 * 4));
              else if (bb._validate(), !this.normals !== !bb.normals || !this.tangents !== !bb.tangents || !this.uvs !== !bb.uvs || !this.uvs2 !== !bb.uvs2 || !this.uvs3 !== !bb.uvs3 || !this.uvs4 !== !bb.uvs4 || !this.uvs5 !== !bb.uvs5 || !this.uvs6 !== !bb.uvs6 || !this.colors !== !bb.colors || !this.matricesIndices !== !bb.matricesIndices || !this.matricesWeights !== !bb.matricesWeights || !this.matricesIndicesExtra !== !bb.matricesIndicesExtra || !this.matricesWeightsExtra !== !bb.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (rb) {
            let bb, Yb = 0,
              Vb = 0;
            const Hb = [];
            let Sb = null;
            const rb = [];
            for (const Qb of this.splitBasedOnMaterialID()) rb.push({
              vertexData: Qb,
              transform: Lb
            });
            for (const Lb of Qb)
              if (Lb.vertexData)
                for (const bb of Lb.vertexData.splitBasedOnMaterialID()) rb.push({
                  vertexData: bb,
                  transform: Lb.transform
                });
            rb.sort(((bb, Lb) => {
              const Qb = bb.vertexData.materialInfos ? bb.vertexData.materialInfos[0].materialIndex : 0,
                Yb = Lb.vertexData.materialInfos ? Lb.vertexData.materialInfos[0].materialIndex : 0;
              return Qb > Yb ? 1 : Qb === Yb ? 0 : -1
            }));
            for (const Lb of rb) {
              const Qb = Lb.vertexData;
              if (bb = Qb.materialInfos ? Qb.materialInfos[0].materialIndex : 0, Sb && Sb.materialIndex === bb) Sb.indexCount += Qb.indices.length, Sb.verticesCount += Qb.positions.length / 3;
              else {
                const Lb = new Xb;
                Lb.materialIndex = bb, Lb.indexStart = Yb, Lb.indexCount = Qb.indices.length, Lb.verticesStart = Vb, Lb.verticesCount = Qb.positions.length / 3, Hb.push(Lb), Sb = Lb
              }
              Yb += Qb.indices.length, Vb += Qb.positions.length / 3
            }
            const fb = rb.splice(0, 1)[0];
            Ab = fb.vertexData, Lb = fb.transform, mb = rb.map((bb => bb.vertexData)), Qb = rb, this.materialInfos = Hb
          }
          const Fb = mb.reduce(((bb, Lb) => bb + (Lb.indices?.length ?? 0)), Ab.indices?.length ?? 0);
          let wb = Sb || mb.some((bb => bb.indices === Ab.indices)) ? Ab.indices?.slice() : Ab.indices;
          if (Fb > 0) {
            let Hb = wb?.length ?? 0;
            if (wb || (wb = new Array(Fb)), wb.length !== Fb) {
              if (Array.isArray(wb)) wb.length = Fb;
              else {
                const bb = Yb || wb instanceof Uint32Array ? new Uint32Array(Fb) : new Uint16Array(Fb);
                bb.set(wb), wb = bb
              }
              Lb && Lb.determinant() < 0 && bb._FlipFaces(wb, 0, Hb)
            }
            let Sb = Ab.positions ? Ab.positions.length / 3 : 0;
            for (const {
                vertexData: Lb,
                transform: Yb
              }
              of Qb)
              if (Lb.indices) {
                for (let bb = 0; bb < Lb.indices.length; bb++) wb[Hb + bb] = Lb.indices[bb] + Sb;
                Yb && Yb.determinant() < 0 && bb._FlipFaces(wb, Hb, Lb.indices.length), Sb += Lb.positions.length / 3, Hb += Lb.indices.length, Vb && (yield)
              }
          }
          return this.indices = wb, this.positions = bb._MergeElement(Hb.j.PositionKind, Ab.positions, Lb, Qb.map((bb => [bb.vertexData.positions, bb.transform]))), Vb && (yield), Ab.normals && (this.normals = bb._MergeElement(Hb.j.NormalKind, Ab.normals, Lb, Qb.map((bb => [bb.vertexData.normals, bb.transform]))), Vb && (yield)), Ab.tangents && (this.tangents = bb._MergeElement(Hb.j.TangentKind, Ab.tangents, Lb, Qb.map((bb => [bb.vertexData.tangents, bb.transform]))), Vb && (yield)), Ab.uvs && (this.uvs = bb._MergeElement(Hb.j.UVKind, Ab.uvs, Lb, Qb.map((bb => [bb.vertexData.uvs, bb.transform]))), Vb && (yield)), Ab.uvs2 && (this.uvs2 = bb._MergeElement(Hb.j.UV2Kind, Ab.uvs2, Lb, Qb.map((bb => [bb.vertexData.uvs2, bb.transform]))), Vb && (yield)), Ab.uvs3 && (this.uvs3 = bb._MergeElement(Hb.j.UV3Kind, Ab.uvs3, Lb, Qb.map((bb => [bb.vertexData.uvs3, bb.transform]))), Vb && (yield)), Ab.uvs4 && (this.uvs4 = bb._MergeElement(Hb.j.UV4Kind, Ab.uvs4, Lb, Qb.map((bb => [bb.vertexData.uvs4, bb.transform]))), Vb && (yield)), Ab.uvs5 && (this.uvs5 = bb._MergeElement(Hb.j.UV5Kind, Ab.uvs5, Lb, Qb.map((bb => [bb.vertexData.uvs5, bb.transform]))), Vb && (yield)), Ab.uvs6 && (this.uvs6 = bb._MergeElement(Hb.j.UV6Kind, Ab.uvs6, Lb, Qb.map((bb => [bb.vertexData.uvs6, bb.transform]))), Vb && (yield)), Ab.colors && (this.colors = bb._MergeElement(Hb.j.ColorKind, Ab.colors, Lb, Qb.map((bb => [bb.vertexData.colors, bb.transform]))), (void 0 !== Ab.hasVertexAlpha || Qb.some((bb => void 0 !== bb.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = Ab.hasVertexAlpha || Qb.some((bb => bb.vertexData.hasVertexAlpha))), Vb && (yield)), Ab.matricesIndices && (this.matricesIndices = bb._MergeElement(Hb.j.MatricesIndicesKind, Ab.matricesIndices, Lb, Qb.map((bb => [bb.vertexData.matricesIndices, bb.transform]))), Vb && (yield)), Ab.matricesWeights && (this.matricesWeights = bb._MergeElement(Hb.j.MatricesWeightsKind, Ab.matricesWeights, Lb, Qb.map((bb => [bb.vertexData.matricesWeights, bb.transform]))), Vb && (yield)), Ab.matricesIndicesExtra && (this.matricesIndicesExtra = bb._MergeElement(Hb.j.MatricesIndicesExtraKind, Ab.matricesIndicesExtra, Lb, Qb.map((bb => [bb.vertexData.matricesIndicesExtra, bb.transform]))), Vb && (yield)), Ab.matricesWeightsExtra && (this.matricesWeightsExtra = bb._MergeElement(Hb.j.MatricesWeightsExtraKind, Ab.matricesWeightsExtra, Lb, Qb.map((bb => [bb.vertexData.matricesWeightsExtra, bb.transform])))), this
        }
        static _MergeElement(Lb, Qb, Yb, Vb) {
          const Sb = Vb.filter((bb => null !== bb[0] && void 0 !== bb[0]));
          if (!Qb && 0 == Sb.length) return Qb;
          if (!Qb) return this._MergeElement(Lb, Sb[0][0], Sb[0][1], Sb.slice(1));
          const rb = Sb.reduce(((bb, Lb) => bb + Lb[0].length), Qb.length),
            fb = Lb === Hb.j.PositionKind ? bb._TransformVector3Coordinates : Lb === Hb.j.NormalKind ? bb._TransformVector3Normals : Lb === Hb.j.TangentKind ? bb._TransformVector4Normals : () => {};
          if (Qb instanceof Float32Array) {
            const bb = new Float32Array(rb);
            bb.set(Qb), Yb && fb(bb, Yb, 0, Qb.length);
            let Lb = Qb.length;
            for (const [Qb, Yb] of Sb) bb.set(Qb, Lb), Yb && fb(bb, Yb, Lb, Qb.length), Lb += Qb.length;
            return bb
          } {
            const bb = new Array(rb);
            for (let Yb = 0; Yb < Qb.length; Yb++) bb[Yb] = Qb[Yb];
            Yb && fb(bb, Yb, 0, Qb.length);
            let Lb = Qb.length;
            for (const [Qb, Yb] of Sb) {
              for (let Yb = 0; Yb < Qb.length; Yb++) bb[Lb + Yb] = Qb[Yb];
              Yb && fb(bb, Yb, Lb, Qb.length), Lb += Qb.length
            }
            return bb
          }
        }
        _validate() {
          if (!this.positions) throw new Fb.f("Positions are required", Fb.e.MeshInvalidPositionsError);
          const bb = (bb, Lb) => {
              const Qb = (0, Hb.f)(bb);
              if (Lb.length % Qb !== 0) throw new Error("The " + bb + "s array count must be a multiple of " + Qb);
              return Lb.length / Qb
            },
            Lb = bb(Hb.j.PositionKind, this.positions),
            Qb = (Qb, Yb) => {
              const Vb = bb(Qb, Yb);
              if (Vb !== Lb) throw new Error("The " + Qb + "s element count (" + Vb + ") does not match the positions count (" + Lb + ")")
            };
          this.normals && Qb(Hb.j.NormalKind, this.normals), this.tangents && Qb(Hb.j.TangentKind, this.tangents), this.uvs && Qb(Hb.j.UVKind, this.uvs), this.uvs2 && Qb(Hb.j.UV2Kind, this.uvs2), this.uvs3 && Qb(Hb.j.UV3Kind, this.uvs3), this.uvs4 && Qb(Hb.j.UV4Kind, this.uvs4), this.uvs5 && Qb(Hb.j.UV5Kind, this.uvs5), this.uvs6 && Qb(Hb.j.UV6Kind, this.uvs6), this.colors && Qb(Hb.j.ColorKind, this.colors), this.matricesIndices && Qb(Hb.j.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && Qb(Hb.j.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && Qb(Hb.j.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && Qb(Hb.j.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const Lb = this.serialize();
          return bb.Parse(Lb)
        }
        serialize() {
          const bb = {};
          if (this.positions && (bb.positions = Array.from(this.positions)), this.normals && (bb.normals = Array.from(this.normals)), this.tangents && (bb.tangents = Array.from(this.tangents)), this.uvs && (bb.uvs = Array.from(this.uvs)), this.uvs2 && (bb.uvs2 = Array.from(this.uvs2)), this.uvs3 && (bb.uvs3 = Array.from(this.uvs3)), this.uvs4 && (bb.uvs4 = Array.from(this.uvs4)), this.uvs5 && (bb.uvs5 = Array.from(this.uvs5)), this.uvs6 && (bb.uvs6 = Array.from(this.uvs6)), this.colors && (bb.colors = Array.from(this.colors), bb.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (bb.matricesIndices = Array.from(this.matricesIndices), bb.matricesIndicesExpanded = !0), this.matricesWeights && (bb.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (bb.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), bb.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (bb.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), bb.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            bb.materialInfos = [];
            for (const Lb of this.materialInfos) {
              const Qb = {
                indexStart: Lb.indexStart,
                indexCount: Lb.indexCount,
                materialIndex: Lb.materialIndex,
                verticesStart: Lb.verticesStart,
                verticesCount: Lb.verticesCount
              };
              bb.materialInfos.push(Qb)
            }
          }
          return bb
        }
        static ExtractFromMesh(Lb, Qb, Yb) {
          return bb._ExtractFrom(Lb, Qb, Yb)
        }
        static ExtractFromGeometry(Lb, Qb, Yb) {
          return bb._ExtractFrom(Lb, Qb, Yb)
        }
        static _ExtractFrom(Lb, Qb, Yb) {
          const Vb = new bb;
          if (Lb.isVerticesDataPresent(Hb.j.PositionKind) && (Vb.positions = Lb.getVerticesData(Hb.j.PositionKind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.NormalKind) && (Vb.normals = Lb.getVerticesData(Hb.j.NormalKind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.TangentKind) && (Vb.tangents = Lb.getVerticesData(Hb.j.TangentKind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.UVKind) && (Vb.uvs = Lb.getVerticesData(Hb.j.UVKind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.UV2Kind) && (Vb.uvs2 = Lb.getVerticesData(Hb.j.UV2Kind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.UV3Kind) && (Vb.uvs3 = Lb.getVerticesData(Hb.j.UV3Kind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.UV4Kind) && (Vb.uvs4 = Lb.getVerticesData(Hb.j.UV4Kind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.UV5Kind) && (Vb.uvs5 = Lb.getVerticesData(Hb.j.UV5Kind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.UV6Kind) && (Vb.uvs6 = Lb.getVerticesData(Hb.j.UV6Kind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.ColorKind)) {
            const bb = Lb.geometry || Lb,
              Sb = bb.getVertexBuffer(Hb.j.ColorKind),
              rb = bb.getVerticesData(Hb.j.ColorKind, Qb, Yb);
            if (3 === Sb.getSize()) {
              const bb = new Float32Array(4 * rb.length / 3);
              for (let Lb = 0, Qb = 0; Lb < rb.length; Lb += 3, Qb += 4) bb[Qb] = rb[Lb], bb[Qb + 1] = rb[Lb + 1], bb[Qb + 2] = rb[Lb + 2], bb[Qb + 3] = 1;
              Vb.colors = bb
            } else {
              if (4 !== Sb.getSize()) throw new Error(`Unexpected number of color components: ${Sb.getSize()}`);
              Vb.colors = rb
            }
          }
          return Lb.isVerticesDataPresent(Hb.j.MatricesIndicesKind) && (Vb.matricesIndices = Lb.getVerticesData(Hb.j.MatricesIndicesKind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.MatricesWeightsKind) && (Vb.matricesWeights = Lb.getVerticesData(Hb.j.MatricesWeightsKind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.MatricesIndicesExtraKind) && (Vb.matricesIndicesExtra = Lb.getVerticesData(Hb.j.MatricesIndicesExtraKind, Qb, Yb)), Lb.isVerticesDataPresent(Hb.j.MatricesWeightsExtraKind) && (Vb.matricesWeightsExtra = Lb.getVerticesData(Hb.j.MatricesWeightsExtraKind, Qb, Yb)), Vb.indices = Lb.trb(Qb, Yb), Vb
        }
        static CreateRibbon(bb) {
          throw (0, Sb.h)("ribbonBuilder")
        }
        static CreateBox(bb) {
          throw (0, Sb.h)("boxBuilder")
        }
        static CreateTiledBox(bb) {
          throw (0, Sb.h)("tiledBoxBuilder")
        }
        static CreateTiledPlane(bb) {
          throw (0, Sb.h)("tiledPlaneBuilder")
        }
        static CreateSphere(bb) {
          throw (0, Sb.h)("sphereBuilder")
        }
        static CreateCylinder(bb) {
          throw (0, Sb.h)("cylinderBuilder")
        }
        static CreateTorus(bb) {
          throw (0, Sb.h)("torusBuilder")
        }
        static CreateLineSystem(bb) {
          throw (0, Sb.h)("linesBuilder")
        }
        static CreateDashedLines(bb) {
          throw (0, Sb.h)("linesBuilder")
        }
        static CreateGround(bb) {
          throw (0, Sb.h)("groundBuilder")
        }
        static CreateTiledGround(bb) {
          throw (0, Sb.h)("groundBuilder")
        }
        static CreateGroundFromHeightMap(bb) {
          throw (0, Sb.h)("groundBuilder")
        }
        static CreatePlane(bb) {
          throw (0, Sb.h)("planeBuilder")
        }
        static CreateDisc(bb) {
          throw (0, Sb.h)("discBuilder")
        }
        static CreatePolygon(bb, Lb, Qb, Yb, Vb, Hb, rb) {
          throw (0, Sb.h)("polygonBuilder")
        }
        static CreateIcoSphere(bb) {
          throw (0, Sb.h)("icoSphereBuilder")
        }
        static CreatePolyhedron(bb) {
          throw (0, Sb.h)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || Vb.l.Up();
          throw (0, Sb.h)("capsuleBuilder")
        }
        static CreateTorusKnot(bb) {
          throw (0, Sb.h)("torusKnotBuilder")
        }
        static ComputeNormals(bb, Lb, Qb, Yb) {
          let Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb = !1,
            Jb = !1,
            eb = !1,
            Kb = !1,
            pb = 1,
            Mb = 0,
            ob = null;
          Yb && (gb = !!Yb.facetNormals, Jb = !!Yb.facetPositions, eb = !!Yb.facetPartitioning, pb = !0 === Yb.useRightHandedSystem ? -1 : 1, Mb = Yb.ratio || 0, Kb = !!Yb.depthSort, ob = Yb.distanceTo, Kb && void 0 === ob && (ob = Vb.l.Zero()));
          let jb = 0,
            Ib = 0,
            Eb = 0,
            Ob = 0;
          for (eb && Yb && Yb.bbSize && (jb = Yb.subDiv.X * Mb / Yb.bbSize.x, Ib = Yb.subDiv.Y * Mb / Yb.bbSize.y, Eb = Yb.subDiv.Z * Mb / Yb.bbSize.z, Ob = Yb.subDiv.max * Yb.subDiv.max, Yb.facetPartitioning.length = 0), Hb = 0; Hb < bb.length; Hb++) Qb[Hb] = 0;
          const Bb = Lb.length / 3 | 0;
          for (Hb = 0; Hb < Bb; Hb++) {
            if (kb = 3 * Lb[3 * Hb], ib = kb + 1, ab = kb + 2, lb = 3 * Lb[3 * Hb + 1], Nb = lb + 1, sb = lb + 2, xb = 3 * Lb[3 * Hb + 2], zb = xb + 1, Pb = xb + 2, Sb = bb[kb] - bb[lb], rb = bb[ib] - bb[Nb], fb = bb[ab] - bb[sb], mb = bb[xb] - bb[lb], Ab = bb[zb] - bb[Nb], Fb = bb[Pb] - bb[sb], wb = pb * (rb * Fb - fb * Ab), Xb = pb * (fb * mb - Sb * Fb), Gb = pb * (Sb * Ab - rb * mb), Tb = Math.sqrt(wb * wb + Xb * Xb + Gb * Gb), Tb = 0 === Tb ? 1 : Tb, wb /= Tb, Xb /= Tb, Gb /= Tb, gb && Yb && (Yb.facetNormals[Hb].x = wb, Yb.facetNormals[Hb].y = Xb, Yb.facetNormals[Hb].z = Gb), Jb && Yb && (Yb.facetPositions[Hb].x = (bb[kb] + bb[lb] + bb[xb]) / 3, Yb.facetPositions[Hb].y = (bb[ib] + bb[Nb] + bb[zb]) / 3, Yb.facetPositions[Hb].z = (bb[ab] + bb[sb] + bb[Pb]) / 3), eb && Yb) {
              const Lb = Math.floor((Yb.facetPositions[Hb].x - Yb.bInfo.minimum.x * Mb) * jb),
                Qb = Math.floor((Yb.facetPositions[Hb].y - Yb.bInfo.minimum.y * Mb) * Ib),
                Vb = Math.floor((Yb.facetPositions[Hb].z - Yb.bInfo.minimum.z * Mb) * Eb),
                Sb = Math.floor((bb[kb] - Yb.bInfo.minimum.x * Mb) * jb),
                rb = Math.floor((bb[ib] - Yb.bInfo.minimum.y * Mb) * Ib),
                fb = Math.floor((bb[ab] - Yb.bInfo.minimum.z * Mb) * Eb),
                mb = Math.floor((bb[lb] - Yb.bInfo.minimum.x * Mb) * jb),
                Ab = Math.floor((bb[Nb] - Yb.bInfo.minimum.y * Mb) * Ib),
                Fb = Math.floor((bb[sb] - Yb.bInfo.minimum.z * Mb) * Eb),
                wb = Math.floor((bb[xb] - Yb.bInfo.minimum.x * Mb) * jb),
                Xb = Math.floor((bb[zb] - Yb.bInfo.minimum.y * Mb) * Ib),
                Gb = Math.floor((bb[Pb] - Yb.bInfo.minimum.z * Mb) * Eb),
                Tb = Sb + Yb.subDiv.max * rb + Ob * fb,
                gb = mb + Yb.subDiv.max * Ab + Ob * Fb,
                Jb = wb + Yb.subDiv.max * Xb + Ob * Gb,
                eb = Lb + Yb.subDiv.max * Qb + Ob * Vb;
              Yb.facetPartitioning[eb] = Yb.facetPartitioning[eb] ? Yb.facetPartitioning[eb] : [], Yb.facetPartitioning[Tb] = Yb.facetPartitioning[Tb] ? Yb.facetPartitioning[Tb] : [], Yb.facetPartitioning[gb] = Yb.facetPartitioning[gb] ? Yb.facetPartitioning[gb] : [], Yb.facetPartitioning[Jb] = Yb.facetPartitioning[Jb] ? Yb.facetPartitioning[Jb] : [], Yb.facetPartitioning[Tb].push(Hb), gb != Tb && Yb.facetPartitioning[gb].push(Hb), Jb != gb && Jb != Tb && Yb.facetPartitioning[Jb].push(Hb), eb != Tb && eb != gb && eb != Jb && Yb.facetPartitioning[eb].push(Hb)
            }
            if (Kb && Yb && Yb.facetPositions) {
              const bb = Yb.depthSortedFacets[Hb];
              bb.ind = 3 * Hb, bb.sqDistance = Vb.l.DistanceSquared(Yb.facetPositions[Hb], ob)
            }
            Qb[kb] += wb, Qb[ib] += Xb, Qb[ab] += Gb, Qb[lb] += wb, Qb[Nb] += Xb, Qb[sb] += Gb, Qb[xb] += wb, Qb[zb] += Xb, Qb[Pb] += Gb
          }
          for (Hb = 0; Hb < Qb.length / 3; Hb++) wb = Qb[3 * Hb], Xb = Qb[3 * Hb + 1], Gb = Qb[3 * Hb + 2], Tb = Math.sqrt(wb * wb + Xb * Xb + Gb * Gb), Tb = 0 === Tb ? 1 : Tb, wb /= Tb, Xb /= Tb, Gb /= Tb, Qb[3 * Hb] = wb, Qb[3 * Hb + 1] = Xb, Qb[3 * Hb + 2] = Gb
        }
        static _ComputeSides(Lb, Qb, Yb, Hb, Sb, rb, fb) {
          const mb = Yb.length,
            Ab = Hb.length;
          let Fb, wb;
          switch (Lb = Lb || bb.DEFAULTSIDE) {
            case bb.FRONTSIDE:
              break;
            case bb.BACKSIDE:
              for (Fb = 0; Fb < mb; Fb += 3) {
                const bb = Yb[Fb];
                Yb[Fb] = Yb[Fb + 2], Yb[Fb + 2] = bb
              }
              for (wb = 0; wb < Ab; wb++) Hb[wb] = -Hb[wb];
              break;
            case bb.DOUBLESIDE: {
              const bb = Qb.length,
                Lb = bb / 3;
              for (let Yb = 0; Yb < bb; Yb++) Qb[bb + Yb] = Qb[Yb];
              for (Fb = 0; Fb < mb; Fb += 3) Yb[Fb + mb] = Yb[Fb + 2] + Lb, Yb[Fb + 1 + mb] = Yb[Fb + 1] + Lb, Yb[Fb + 2 + mb] = Yb[Fb] + Lb;
              for (wb = 0; wb < Ab; wb++) Hb[Ab + wb] = -Hb[wb];
              const Xb = Sb.length;
              let Gb;
              for (Gb = 0; Gb < Xb; Gb++) Sb[Gb + Xb] = Sb[Gb];
              for (rb = rb || new Vb.m(0, 0, 1, 1), fb = fb || new Vb.m(0, 0, 1, 1), Gb = 0, Fb = 0; Fb < Xb / 2; Fb++) Sb[Gb] = rb.x + (rb.z - rb.x) * Sb[Gb], Sb[Gb + 1] = rb.y + (rb.w - rb.y) * Sb[Gb + 1], Sb[Gb + Xb] = fb.x + (fb.z - fb.x) * Sb[Gb + Xb], Sb[Gb + Xb + 1] = fb.y + (fb.w - fb.y) * Sb[Gb + Xb + 1], Gb += 2;
              break
            }
          }
        }
        static Parse(Lb) {
          const Qb = new bb,
            Yb = Lb.positions;
          Yb && Qb.set(Yb, Hb.j.PositionKind);
          const Vb = Lb.normals;
          Vb && Qb.set(Vb, Hb.j.NormalKind);
          const Sb = Lb.tangents;
          Sb && Qb.set(Sb, Hb.j.TangentKind);
          const fb = Lb.uvs;
          fb && Qb.set(fb, Hb.j.UVKind);
          const mb = Lb.uvs2;
          mb && Qb.set(mb, Hb.j.UV2Kind);
          const Ab = Lb.uvs3;
          Ab && Qb.set(Ab, Hb.j.UV3Kind);
          const Fb = Lb.uvs4;
          Fb && Qb.set(Fb, Hb.j.UV4Kind);
          const wb = Lb.uvs5;
          wb && Qb.set(wb, Hb.j.UV5Kind);
          const Gb = Lb.uvs6;
          Gb && Qb.set(Gb, Hb.j.UV6Kind);
          const Tb = Lb.colors;
          Tb && (Qb.set(rb.e.CheckColors4(Tb, Yb.length / 3), Hb.j.ColorKind), void 0 !== Lb.hasVertexAlpha && (Qb.hasVertexAlpha = Lb.hasVertexAlpha));
          const kb = Lb.matricesIndices;
          kb && Qb.set(kb, Hb.j.MatricesIndicesKind);
          const ib = Lb.matricesWeights;
          ib && Qb.set(ib, Hb.j.MatricesWeightsKind);
          const ab = Lb.indices;
          ab && (Qb.indices = ab);
          const lb = Lb.materialInfos;
          if (lb) {
            Qb.materialInfos = [];
            for (const bb of lb) {
              const Lb = new Xb;
              Lb.indexCount = bb.indexCount, Lb.indexStart = bb.indexStart, Lb.verticesCount = bb.verticesCount, Lb.verticesStart = bb.verticesStart, Lb.materialIndex = bb.materialIndex, Qb.materialInfos.push(Lb)
            }
          }
          return Qb
        }
        static ImportVertexData(Lb, Qb) {
          const Yb = bb.Parse(Lb);
          Qb.setAllVerticesData(Yb, Lb.updatable)
        }
      }, (() => {
        const Vb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Lb = [mb.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Qb = [mb.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Gb = [mb.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Tb = [mb.g.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Yb.i)(bb, null, Lb, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: bb => "_TransformVector3Coordinates" in bb,
            get: bb => bb._TransformVector3Coordinates
          },
          metadata: Vb
        }, null, kb), (0, Yb.i)(bb, null, Qb, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: bb => "_TransformVector3Normals" in bb,
            get: bb => bb._TransformVector3Normals
          },
          metadata: Vb
        }, null, kb), (0, Yb.i)(bb, null, Gb, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: bb => "_TransformVector4Normals" in bb,
            get: bb => bb._TransformVector4Normals
          },
          metadata: Vb
        }, null, kb), (0, Yb.i)(bb, null, Tb, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: bb => "_FlipFaces" in bb,
            get: bb => bb._FlipFaces
          },
          metadata: Vb
        }, null, kb), Vb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Vb
        })
      })(), bb.FRONTSIDE = ((0, Yb.l)(bb, kb), 0), bb.BACKSIDE = 1, bb.DOUBLESIDE = 2, bb.DEFAULTSIDE = 0, bb._UniqueIdGenerator = 0, bb
    })()
  },
  44679: (bb, Lb, Qb) => {
    var Yb = Qb(40628),
      Vb = Qb(42366),
      Hb = Qb(44495),
      Sb = Qb(44600),
      rb = Qb(44337);
    const fb = "bakedVertexAnimationSettingsInstanced";

    function mb(bb) {
      const Lb = bb.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return Lb instanceof Float32Array || Lb instanceof Uint16Array
    }

    function Ab(bb, Lb, Qb, Yb) {
      Qb.sYb(Number.POSITIVE_INFINITY), Yb.sYb(Number.NEGATIVE_INFINITY);
      for (let Vb = 0; Vb < 3 * Lb; Vb += 3) {
        const Lb = bb[Vb],
          Hb = bb[Vb + 1],
          Sb = bb[Vb + 2];
        Lb < Qb.x && (Qb.x = Lb), Hb < Qb.y && (Qb.y = Hb), Sb < Qb.z && (Qb.z = Sb), Lb > Yb.x && (Yb.x = Lb), Hb > Yb.y && (Yb.y = Hb), Sb > Yb.z && (Yb.z = Sb)
      }
    }

    function Fb(bb, Lb, Qb) {
      Qb && (bb.x -= bb.x * Qb.x + Qb.y, bb.y -= bb.y * Qb.x + Qb.y, bb.z -= bb.z * Qb.x + Qb.y, Lb.x += Lb.x * Qb.x + Qb.y, Lb.y += Lb.y * Qb.x + Qb.y, Lb.z += Lb.z * Qb.x + Qb.y)
    }

    function wb(bb, Lb, Qb, Vb, Hb) {
      const Sb = Yb.h.jG[7],
        rb = Yb.h.jG[8];
      for (let fb = 0; fb < 2; ++fb)
        for (let mb = 0; mb < 2; ++mb)
          for (let Ab = 0; Ab < 2; ++Ab) Sb.set(fb ? Lb.x : bb.x, mb ? Lb.y : bb.y, Ab ? Lb.z : bb.z), Yb.l.TransformCoordinatesToRef(Sb, Qb, rb), Vb.minimizeInPlace(rb), Hb.maximizeInPlace(rb)
    }

    function Xb(bb, Lb, Qb, Vb, Hb) {
      const Sb = Yb.h.jG[7];
      for (let rb = 0; rb < 3 * Lb; rb += 3) Yb.l.TransformCoordinatesFromFloatsToRef(bb[rb], bb[rb + 1], bb[rb + 2], Qb, Sb), Vb.minimizeInPlace(Sb), Hb.maximizeInPlace(Sb)
    }
    let Gb = !1;
    Gb || (Gb = !0, Sb.b.prototype.thinInstanceAdd = function(bb) {
      let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.N_().MG().getCaps().instancedArrays) return Vb.d.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(bb) ? bb.length : 1);
      const Qb = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(bb))
        for (let Yb = 0; Yb < bb.length; ++Yb) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, bb[Yb], Yb === bb.length - 1 && Lb);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, bb, Lb);
      return Qb
    }, Sb.b.prototype.thinInstanceAddSelf = function() {
      let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(Yb.c.IdentityReadOnly, bb)
    }, Sb.b.prototype.thinInstanceRegisterAttribute = function(bb, Lb) {
      bb === rb.j.ColorKind && (bb = rb.j.ColorInstanceKind), this.removeVerticesData(bb), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[bb] = Lb, this._userThinInstanceBuffersStorage.sizes[bb] = Lb * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[bb] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[bb]), this._userThinInstanceBuffersStorage.vertexBuffers[bb] = new rb.j(this.MG(), this._userThinInstanceBuffersStorage.data[bb], bb, !0, !1, Lb, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[bb])
    }, Sb.b.prototype.thinInstanceSetMatrixAt = function(bb, Lb) {
      let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || bb >= this._thinInstanceDataStorage.instancesCount) return !1;
      const Yb = this._thinInstanceDataStorage.matrixData;
      return Lb.copyToArray(Yb, 16 * bb), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[bb] = Lb), Qb && (this.tYb("matrix"), this.EG || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, Sb.b.prototype.thinInstanceSetAttributeAt = function(bb, Lb, Qb) {
      let Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return bb === rb.j.ColorKind && (bb = rb.j.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[bb] || Lb >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(bb, 0), this._userThinInstanceBuffersStorage.data[bb].set(Qb, Lb * this._userThinInstanceBuffersStorage.strides[bb]), Yb && this.tYb(bb), !0)
    }, Object.defineProperty(Sb.b.prototype, "KYb", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(bb) {
        const Lb = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        bb <= (Lb ? Lb.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = bb)
      },
      enumerable: !0,
      configurable: !0
    }), Sb.b.prototype._thinInstanceCreateMatrixBuffer = function(bb, Lb) {
      let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Yb = new rb.b(this.MG(), Lb, !Qb, 16, !1, !0);
      for (let Vb = 0; Vb < 4; Vb++) this.setVerticesBuffer(Yb.createVertexBuffer(bb + Vb, 4 * Vb, 4));
      return Yb
    }, Sb.b.prototype.yYb = function(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (Qb = Qb || 16, "matrix" === bb) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Lb ? Lb.length : 32 * Qb, this._thinInstanceDataStorage.matrixData = Lb, this._thinInstanceDataStorage.worldMatrices = null, null !== Lb ? (this._thinInstanceDataStorage.instancesCount = Lb.length / Qb, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Lb, Yb), this.EG || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.EG || this.refreshBoundingInfo());
      else if ("previousMatrix" === bb) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = Lb, null !== Lb && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Lb, Yb));
      else if ("splatIndex" === bb && Lb) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = Lb.length / Qb, this._userThinInstanceBuffersStorage.data[bb] = Lb, this._userThinInstanceBuffersStorage.strides[bb] = Qb, this._userThinInstanceBuffersStorage.sizes[bb] = Lb.length;
        const Yb = new rb.b(this.MG(), Lb, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = Yb;
        for (let Lb = 0; Lb < 4; Lb++) this.setVerticesBuffer(Yb.createVertexBuffer(bb + Lb, 4 * Lb, 4))
      } else bb === rb.j.ColorKind && (bb = rb.j.ColorInstanceKind), null === Lb ? this._userThinInstanceBuffersStorage?.data[bb] && (this.removeVerticesData(bb), delete this._userThinInstanceBuffersStorage.data[bb], delete this._userThinInstanceBuffersStorage.strides[bb], delete this._userThinInstanceBuffersStorage.sizes[bb], delete this._userThinInstanceBuffersStorage.vertexBuffers[bb]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[bb] = Lb, this._userThinInstanceBuffersStorage.strides[bb] = Qb, this._userThinInstanceBuffersStorage.sizes[bb] = Lb.length, this._userThinInstanceBuffersStorage.vertexBuffers[bb] = new rb.j(this.MG(), Lb, bb, !Yb, !1, Qb, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[bb]))
    }, Sb.b.prototype.tYb = function(bb) {
      "matrix" === bb ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(bb), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === bb ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(bb), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === bb ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[bb], 0, this._thinInstanceDataStorage.instancesCount) : (bb === rb.j.ColorKind && (bb = rb.j.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[bb] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[bb].isUpdatable() && this._thinInstanceRecreateBuffer(bb), this._userThinInstanceBuffersStorage.vertexBuffers[bb].updateDirectly(this._userThinInstanceBuffersStorage.data[bb], 0)))
    }, Sb.b.prototype.thinInstancePartialBufferUpdate = function(bb, Lb, Qb) {
      if ("matrix" === bb) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof Lb ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * Qb * Float32Array.BYTES_PER_ELEMENT, 16 * Lb), 16 * Qb) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(Lb, Qb));
      else if (bb === rb.j.ColorKind && (bb = rb.j.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[bb]) {
        const Yb = this._userThinInstanceBuffersStorage.vertexBuffers[bb];
        if ("number" === typeof Lb) {
          const Yb = new Float32Array(this._userThinInstanceBuffersStorage.data[bb].buffer, this._userThinInstanceBuffersStorage.data[bb].byteOffset + Qb * this._userThinInstanceBuffersStorage.strides[bb] * Float32Array.BYTES_PER_ELEMENT, Lb * this._userThinInstanceBuffersStorage.strides[bb]);
          this._userThinInstanceBuffersStorage.vertexBuffers[bb].updateDirectly(Yb, Qb * this._userThinInstanceBuffersStorage.strides[bb])
        } else Yb.updateDirectly(Lb, Qb)
      }
    }, Sb.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const bb = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let Lb = 0; Lb < this._thinInstanceDataStorage.instancesCount; ++Lb) this._thinInstanceDataStorage.worldMatrices[Lb] = Yb.c.FromArray(bb, 16 * Lb)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, Sb.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const Sb = this._thinInstanceDataStorage.boundingVectors;
      if (bb || !this.rawBoundingInfo) {
        if (Sb.length = 0, Vb && function(bb, Lb, Qb) {
            const Vb = bb._userThinInstanceBuffersStorage,
              Sb = Vb?.data[fb],
              Gb = Vb?.strides[fb];
            if (!Sb || !Gb || Gb < 4 || !mb(bb)) return !1;
            const Tb = bb._thinInstanceDataStorage.matrixData;
            if (!Tb) return !1;
            const kb = {},
              ib = Yb.h.Vector4[0],
              ab = Yb.h.jG[1],
              lb = Yb.h.jG[2],
              Nb = Yb.h.jG[3],
              sb = Yb.h.jG[4],
              xb = Yb.h.jG[5],
              zb = Yb.h.jG[6],
              Pb = Yb.h.Matrix[2],
              gb = bb.geometry ? bb.geometry.boundingBias : null,
              Jb = bb.getTotalVertices();
            ab.sYb(Number.POSITIVE_INFINITY), lb.sYb(Number.NEGATIVE_INFINITY), Nb.sYb(Number.POSITIVE_INFINITY), sb.sYb(Number.NEGATIVE_INFINITY);
            for (let Hb = 0; Hb < bb._thinInstanceDataStorage.instancesCount; ++Hb) {
              const Lb = Hb * Gb;
              ib.set(Sb[Lb], Sb[Lb + 1], Sb[Lb + 2], Sb[Lb + 3]);
              const Vb = bb._getData({
                applyMorph: Qb,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: ib,
                updatePositionsArray: !1,
                cache: kb
              }, null, rb.j.PositionKind);
              if (!Vb) return !1;
              Ab(Vb, Jb, xb, zb), Fb(xb, zb, gb), ab.minimizeInPlace(xb), lb.maximizeInPlace(zb), Yb.c.FromArrayToRef(Tb, 16 * Hb, Pb), gb ? wb(xb, zb, Pb, Nb, sb) : Xb(Vb, Jb, Pb, Nb, sb)
            }
            return !(!isFinite(ab.x) || !isFinite(Nb.x)) && (bb.W9().reConstruct(Nb, sb), bb.rawBoundingInfo = new Hb.b(ab, lb), function(bb, Lb) {
              bb.length = 0;
              for (let Qb = 0; Qb < Lb.boundingBox.vectors.length; ++Qb) bb.push(Lb.boundingBox.vectors[Qb].clone())
            }(Lb, bb.rawBoundingInfo), bb._updateBoundingInfo(), !0)
          }(this, Sb, Qb)) return;
        Vb && this.bakedVertexAnimationManager?.isEnabled && mb(this) ? this.refreshBoundingInfo({
          applySkeleton: Lb,
          applyMorph: Qb,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(Lb, Qb);
        const bb = this.W9();
        this.rawBoundingInfo = new Hb.b(bb.minimum, bb.maximum)
      }
      const Gb = this.W9(),
        Tb = this._thinInstanceDataStorage.matrixData;
      if (0 === Sb.length)
        for (let Yb = 0; Yb < Gb.boundingBox.vectors.length; ++Yb) Sb.push(Gb.boundingBox.vectors[Yb].clone());
      Yb.h.jG[0].sYb(Number.POSITIVE_INFINITY), Yb.h.jG[1].sYb(Number.NEGATIVE_INFINITY);
      for (let Hb = 0; Hb < this._thinInstanceDataStorage.instancesCount; ++Hb) {
        Yb.c.FromArrayToRef(Tb, 16 * Hb, Yb.h.Matrix[0]);
        for (let bb = 0; bb < Sb.length; ++bb) Yb.l.TransformCoordinatesToRef(Sb[bb], Yb.h.Matrix[0], Yb.h.jG[2]), Yb.h.jG[0].minimizeInPlace(Yb.h.jG[2]), Yb.h.jG[1].maximizeInPlace(Yb.h.jG[2])
      }
      Gb.reConstruct(Yb.h.jG[0], Yb.h.jG[1]), this._updateBoundingInfo()
    }, Sb.b.prototype._thinInstanceRecreateBuffer = function(bb) {
      let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === bb ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Lb)) : "previousMatrix" === bb ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, Lb)) : (bb === rb.j.ColorKind && (bb = rb.j.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[bb]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[bb] = new rb.j(this.MG(), this._userThinInstanceBuffersStorage.data[bb], bb, !Lb, !1, this._userThinInstanceBuffersStorage.strides[bb], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[bb]))
    }, Sb.b.prototype._thinInstanceUpdateBufferSize = function(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      bb === rb.j.ColorKind && (bb = rb.j.ColorInstanceKind);
      const Qb = "matrix" === bb;
      if (!Qb && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[bb])) return;
      const Yb = Qb ? 16 : this._userThinInstanceBuffersStorage.strides[bb],
        Vb = Qb ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[bb];
      let Hb = Qb ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[bb];
      const Sb = (this._thinInstanceDataStorage.instancesCount + Lb) * Yb;
      let fb = Vb;
      for (; fb < Sb;) fb *= 2;
      if (!Hb || Vb != fb) {
        if (Hb) {
          const bb = new Float32Array(fb);
          bb.set(Hb, 0), Hb = bb
        } else Hb = new Float32Array(fb);
        Qb ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Hb, !1), this._thinInstanceDataStorage.matrixData = Hb, this._thinInstanceDataStorage.matrixBufferSize = fb, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Hb, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[bb]?.dispose(), this._userThinInstanceBuffersStorage.data[bb] = Hb, this._userThinInstanceBuffersStorage.sizes[bb] = fb, this._userThinInstanceBuffersStorage.vertexBuffers[bb] = new rb.j(this.MG(), Hb, bb, !0, !1, Yb, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[bb]))
      }
    }, Sb.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, Sb.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  44639: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => ab,
      i: () => Tb
    });
    var Yb, Vb, Hb, Sb, rb = Qb(44185),
      fb = Qb(44189),
      mb = Qb(44202),
      Ab = Qb(40655),
      Fb = Qb(40628),
      wb = Qb(44415),
      Xb = Qb(40674),
      Gb = Qb(44066);
    let Tb = (() => {
      var bb;
      let Lb, Qb, Yb, Vb, Hb, Sb, Xb, Gb, Tb, kb = wb.d,
        ib = [],
        ab = [],
        lb = [],
        Nb = [],
        sb = [],
        xb = [],
        zb = [],
        Pb = [],
        gb = [],
        Jb = [],
        eb = [],
        Kb = [],
        pb = [],
        Mb = [],
        ob = [],
        jb = [],
        Ib = [],
        Eb = [];
      return bb = class extends kb {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(Lb) {
          this._billboardMode !== Lb && (this._billboardMode = Lb, this._cache.useBillboardPosition = 0 !== (this._billboardMode & bb.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(bb) {
          this._infiniteDistance !== bb && (this._infiniteDistance = bb)
        }
        constructor(Lb) {
          let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(Lb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Fb.l(0, 0, 1), this._up = new Fb.l(0, 1, 0), this._right = new Fb.l(1, 0, 0), this._position = (0, rb.l)(this, ib, Fb.l.Zero()), this._rotation = ((0, rb.l)(this, ab), (0, rb.l)(this, lb, Fb.l.Zero())), this._rotationQuaternion = ((0, rb.l)(this, Nb), (0, rb.l)(this, sb, null)), this._scaling = ((0, rb.l)(this, xb), (0, rb.l)(this, zb, Fb.l.One())), this._transformToBoneReferal = ((0, rb.l)(this, Pb), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, rb.l)(this, gb, bb.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, rb.l)(this, Jb), (0, rb.l)(this, eb, 1)), this._infiniteDistance = ((0, rb.l)(this, Kb), (0, rb.l)(this, pb, !1)), this.ignoreNonUniformScaling = ((0, rb.l)(this, Mb), (0, rb.l)(this, ob, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, rb.l)(this, jb), (0, rb.l)(this, Ib, !1)), this._poseMatrix = ((0, rb.l)(this, Eb), null), this._localMatrix = Fb.c.Zero(), this._usePivotMatrix = !1, this._absolutePosition = Fb.l.Zero(), this._absoluteScaling = Fb.l.Zero(), this._absoluteRotationQuaternion = Fb.d.Identity(), this._pivotMatrix = Fb.c.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new Ab.c, this._nonUniformScaling = !1, Qb && this.N_().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(bb) {
          this._position = bb, this._markAsDirtyInternal()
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
        set rotation(bb) {
          this._rotation = bb, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get gF() {
          return this._scaling
        }
        set gF(bb) {
          this._scaling = bb, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(bb) {
          this._rotationQuaternion = bb, bb && this._rotation.sYb(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return Fb.l.TransformNormalFromFloatsToRef(0, 0, this.N_().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return Fb.l.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return Fb.l.TransformNormalFromFloatsToRef(this.N_().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(bb) {
          return this._poseMatrix ? (this._poseMatrix.qD(bb), this) : (this._poseMatrix = bb.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = Fb.c.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const Lb = this._cache;
          return this._billboardMode === Lb.billboardMode && this._billboardMode === bb.BILLBOARDMODE_NONE && (!Lb.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const bb = this._cache;
          bb.localMatrixUpdated = !1, bb.billboardMode = -1, bb.infiniteDistance = !1, bb.useBillboardPosition = !1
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
        setPreTransformMatrix(bb) {
          return this.setPivotMatrix(bb, !1)
        }
        setPivotMatrix(bb) {
          let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.qD(bb), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = Lb, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = Fb.c.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            Lb = arguments.length > 1 ? arguments[1] : void 0,
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          const Yb = this.clone("Clone of " + (this.name || this.id), bb || this.parent, !0);
          Yb && Qb && Qb(this, Yb);
          for (const Vb of this.getChildTransformNodes(!0)) Vb.instantiateHierarchy(Yb, Lb, Qb);
          return Yb
        }
        o_() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return bb ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.sYb(0), this._rotationQuaternion = this._rotationQuaternion || Fb.d.Identity(), bb.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = bb, this._absolutePosition.vYb(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get kFb() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(bb) {
          if (!bb) return this;
          let Lb, Qb, Yb;
          if (void 0 === bb.x) {
            if (arguments.length < 3) return this;
            Lb = arguments[0], Qb = arguments[1], Yb = arguments[2]
          } else Lb = bb.x, Qb = bb.y, Yb = bb.z;
          if (this.parent) {
            const bb = Fb.h.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(bb), Fb.l.TransformCoordinatesFromFloatsToRef(Lb, Qb, Yb, bb, this.position)
          } else this.position.x = Lb, this.position.y = Qb, this.position.z = Yb;
          return this._absolutePosition.qD(bb), this
        }
        setPositionWithLocalVector(bb) {
          return this.computeWorldMatrix(), this.position = Fb.l.TransformNormal(bb, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const bb = Fb.h.Matrix[0];
          return this._localMatrix.invertToRef(bb), Fb.l.TransformNormal(this.position, bb)
        }
        locallyTranslate(bb) {
          return this.computeWorldMatrix(!0), this.position = Fb.l.TransformCoordinates(bb, this._localMatrix), this
        }
        lookAt(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const Sb = bb._LookAtVectorCache,
            rb = 0 === Hb ? this.position : this.getAbsolutePosition();
          if (Lb.subtractToRef(rb, Sb), this.setDirection(Sb, Qb, Yb, Vb), 1 === Hb && this.parent)
            if (this.rotationQuaternion) {
              const bb = Fb.h.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(bb);
              const Lb = Fb.h.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Lb), Lb.invert(), bb.multiplyToRef(Lb, bb), this.rotationQuaternion.fromRotationMatrix(bb)
            } else {
              const bb = Fb.h.Quaternion[0];
              Fb.d.FromEulerVectorToRef(this.rotation, bb);
              const Lb = Fb.h.Matrix[0];
              bb.toRotationMatrix(Lb);
              const Qb = Fb.h.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Qb), Qb.invert(), Lb.multiplyToRef(Qb, Lb), bb.fromRotationMatrix(Lb), bb.toEulerAnglesToRef(this.rotation)
            } return this
        }
        VQb(bb) {
          const Lb = Fb.l.Zero();
          return this.getDirectionToRef(bb, Lb), Lb
        }
        getDirectionToRef(bb, Lb) {
          return Fb.l.TransformNormalToRef(bb, this.getWorldMatrix(), Lb), this
        }
        setDirection(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const Vb = -Math.atan2(bb.z, bb.x) + Math.PI / 2,
            Hb = Math.sqrt(bb.x * bb.x + bb.z * bb.z),
            Sb = -Math.atan2(bb.y, Hb);
          return this.rotationQuaternion ? Fb.d.RotationYawPitchRollToRef(Vb + Lb, Sb + Qb, Yb, this.rotationQuaternion) : (this.rotation.x = Sb + Qb, this.rotation.y = Vb + Lb, this.rotation.z = Yb), this
        }
        setPivotPoint(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.N_().getRenderId() && this.computeWorldMatrix(!0);
          const Qb = this.getWorldMatrix();
          if (1 == Lb) {
            const Lb = Fb.h.Matrix[0];
            Qb.invertToRef(Lb), bb = Fb.l.TransformCoordinates(bb, Lb)
          }
          return this.setPivotMatrix(Fb.c.Translation(-bb.x, -bb.y, -bb.z), !0)
        }
        getPivotPoint() {
          const bb = Fb.l.Zero();
          return this.getPivotPointToRef(bb), bb
        }
        getPivotPointToRef(bb) {
          return bb.x = -this._pivotMatrix.m[12], bb.y = -this._pivotMatrix.m[13], bb.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const bb = Fb.l.Zero();
          return this.getAbsolutePivotPointToRef(bb), bb
        }
        getAbsolutePivotPointToRef(bb) {
          return this.getPivotPointToRef(bb), Fb.l.TransformCoordinatesToRef(bb, this.getWorldMatrix(), bb), this
        }
        qHb(bb) {
          if (this._isDirty) return this;
          if (this._children)
            for (const Lb of this._children) Lb.qHb(bb);
          return super.qHb(bb)
        }
        setParent(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!Lb && !this.parent) return this;
          const Vb = Fb.h.Quaternion[0],
            Hb = Fb.h.jG[0],
            Sb = Fb.h.jG[1],
            rb = Fb.h.Matrix[1];
          Fb.c.IdentityToRef(rb);
          const fb = Fb.h.Matrix[0];
          this.computeWorldMatrix(!0);
          let mb = this.rotationQuaternion;
          return mb || (mb = bb._TmpRotation, Fb.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, mb)), Fb.c.ComposeToRef(this.gF, mb, this.position, fb), this.parent && fb.multiplyToRef(this.parent.computeWorldMatrix(!0), fb), Lb && (Lb.computeWorldMatrix(!0).invertToRef(rb), fb.multiplyToRef(rb, fb)), fb.decompose(Sb, Vb, Hb, Qb ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.qD(Vb) : Vb.toEulerAnglesToRef(this.rotation), this.gF.qD(Sb), this.position.qD(Hb), this.parent = Lb, Yb && this.setPivotMatrix(Fb.c.Identity()), this
        }
        addChild(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return bb.setParent(this, Lb), this
        }
        removeChild(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return bb.parent !== this || bb.setParent(null, Lb), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(bb) {
          return this._nonUniformScaling !== bb && (this._nonUniformScaling = bb, !0)
        }
        attachToBone(bb, Lb) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = Lb, this.parent = bb, bb.getSkeleton().prepare(!0), bb.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = bb ? this._currentParentWhenAttachingToBone : null, this) : (bb && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(Lb, Qb, Yb) {
          let Vb;
          if (Lb.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.sYb(0)), Yb && 0 !== Yb) {
            if (this.parent) {
              const bb = this.parent.getWorldMatrix(),
                Yb = Fb.h.Matrix[0];
              bb.invertToRef(Yb), Lb = Fb.l.TransformNormal(Lb, Yb), bb.determinant() < 0 && (Qb *= -1)
            }
            Vb = Fb.d.RotationAxisToRef(Lb, Qb, bb._RotationAxisCache), Vb.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else Vb = Fb.d.RotationAxisToRef(Lb, Qb, bb._RotationAxisCache), this.rotationQuaternion.multiplyToRef(Vb, this.rotationQuaternion);
          return this
        }
        rotateAround(bb, Lb, Qb) {
          Lb.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Fb.d.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.sYb(0));
          const Yb = Fb.h.jG[0],
            Vb = Fb.h.jG[1],
            Hb = Fb.h.jG[2],
            Sb = Fb.h.Quaternion[0],
            rb = Fb.h.Matrix[0],
            fb = Fb.h.Matrix[1],
            mb = Fb.h.Matrix[2],
            Ab = Fb.h.Matrix[3];
          return bb.subtractToRef(this.position, Yb), Fb.c.TranslationToRef(Yb.x, Yb.y, Yb.z, rb), Fb.c.TranslationToRef(-Yb.x, -Yb.y, -Yb.z, fb), Fb.c.RotationAxisToRef(Lb, Qb, mb), fb.multiplyToRef(mb, Ab), Ab.multiplyToRef(rb, Ab), Ab.decompose(Vb, Sb, Hb), this.position.addInPlace(Hb), Sb.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(bb, Lb, Qb) {
          const Yb = bb.scale(Lb);
          if (Qb && 0 !== Qb) this.setAbsolutePosition(this.getAbsolutePosition().add(Yb));
          else {
            const bb = this.getPositionExpressedInLocalSpace().add(Yb);
            this.setPositionWithLocalVector(bb)
          }
          return this
        }
        addRotation(bb, Lb, Qb) {
          let Yb;
          this.rotationQuaternion ? Yb = this.rotationQuaternion : (Yb = Fb.h.Quaternion[1], Fb.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Yb));
          const Vb = Fb.h.Quaternion[0];
          return Fb.d.RotationYawPitchRollToRef(Lb, bb, Qb, Vb), Yb.multiplyInPlace(Vb), this.rotationQuaternion || Yb.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== bb.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let Lb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const Yb = this.N_().getRenderId();
          if (!this._isDirty && !Lb && (this._currentRenderId === Yb || this.isSynchronized())) return this._currentRenderId = Yb, this._worldMatrix;
          Qb = Qb || this.N_().activeCamera, this._updateCache();
          const Vb = this._cache;
          Vb.pivotMatrixUpdated = !1, Vb.billboardMode = this.billboardMode, Vb.infiniteDistance = this.infiniteDistance, Vb.parent = this._parentNode, this._currentRenderId = Yb, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const Hb = this._getEffectiveParent(),
            Sb = bb._TmpScaling;
          let rb, fb = this._position;
          if (this._infiniteDistance && !this.parent && Qb) {
            const Lb = Qb.getWorldMatrix().m;
            fb = bb._TmpTranslation, fb.vYb(this._position.x + Lb[12], this._position.y + Lb[13], this._position.z + Lb[14])
          }
          if (Sb.vYb(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, rb = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Fb.d.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.vYb(0, 0, 0))
            }
          } else rb = bb._TmpRotation, Fb.d.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, rb);
          if (this._usePivotMatrix) {
            const bb = Fb.h.Matrix[1];
            Fb.c.ScalingToRef(Sb.x, Sb.y, Sb.z, bb);
            const Lb = Fb.h.Matrix[0];
            rb.toRotationMatrix(Lb), this._pivotMatrix.multiplyToRef(bb, Fb.h.Matrix[4]), Fb.h.Matrix[4].multiplyToRef(Lb, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(fb.x, fb.y, fb.z)
          } else Fb.c.ComposeToRef(Sb, rb, fb, this._localMatrix);
          if (Hb && Hb.getWorldMatrix) {
            if (Lb && Hb.computeWorldMatrix(Lb), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const bb = this.parent;
                bb.getSkeleton().prepare(), bb.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Fb.h.Matrix[7])
              } else Fb.h.Matrix[7].qD(Hb.getWorldMatrix());
              const Lb = Fb.h.jG[5],
                Qb = Fb.h.jG[6],
                Yb = Fb.h.Quaternion[0];
              Fb.h.Matrix[7].decompose(Qb, Yb, Lb), Fb.c.ScalingToRef(Qb.x, Qb.y, Qb.z, Fb.h.Matrix[7]), Fb.h.Matrix[7].setTranslation(Lb), bb.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(Yb, Lb), this._localMatrix.setTranslation(Lb)), this._localMatrix.multiplyToRef(Fb.h.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const bb = this.parent;
              bb.getSkeleton().prepare(), this._localMatrix.multiplyToRef(bb.getFinalMatrix(), Fb.h.Matrix[6]), Fb.h.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(Hb.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.qD(this._localMatrix);
          if (Qb && this.billboardMode)
            if (Vb.useBillboardPosition) {
              const Lb = Fb.h.jG[0];
              this._worldMatrix.getTranslationToRef(Lb);
              const Yb = Qb.globalPosition;
              this._worldMatrix.invertToRef(Fb.h.Matrix[1]);
              const Vb = Fb.h.jG[1];
              Fb.l.TransformCoordinatesToRef(Yb, Fb.h.Matrix[1], Vb), Vb.normalize();
              const Hb = -Math.atan2(Vb.z, Vb.x) + Math.PI / 2,
                Sb = Math.sqrt(Vb.x * Vb.x + Vb.z * Vb.z),
                rb = -Math.atan2(Vb.y, Sb);
              if (Fb.d.RotationYawPitchRollToRef(Hb, rb, 0, Fb.h.Quaternion[0]), (this.billboardMode & bb.BILLBOARDMODE_ALL) !== bb.BILLBOARDMODE_ALL) {
                const Lb = Fb.h.jG[1];
                Fb.h.Quaternion[0].toEulerAnglesToRef(Lb), (this.billboardMode & bb.BILLBOARDMODE_X) !== bb.BILLBOARDMODE_X && (Lb.x = 0), (this.billboardMode & bb.BILLBOARDMODE_Y) !== bb.BILLBOARDMODE_Y && (Lb.y = 0), (this.billboardMode & bb.BILLBOARDMODE_Z) !== bb.BILLBOARDMODE_Z && (Lb.z = 0), Fb.c.RotationYawPitchRollToRef(Lb.y, Lb.x, Lb.z, Fb.h.Matrix[0])
              } else Fb.c.FromQuaternionToRef(Fb.h.Quaternion[0], Fb.h.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Fb.h.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Fb.h.jG[0])
            } else {
              const Lb = Fb.h.jG[0];
              this._worldMatrix.getTranslationToRef(Lb), Fb.h.Matrix[1].qD(Qb.getViewMatrix());
              const Yb = this.N_().useRightHandedSystem;
              if (Yb && Fb.h.Matrix[1].multiplyToRef(bb._TmpRHRestore, Fb.h.Matrix[1]), Fb.h.Matrix[1].setTranslationFromFloats(0, 0, 0), Fb.h.Matrix[1].invertToRef(Fb.h.Matrix[0]), (this.billboardMode & bb.BILLBOARDMODE_ALL) !== bb.BILLBOARDMODE_ALL) {
                Fb.h.Matrix[0].decompose(void 0, Fb.h.Quaternion[0], void 0);
                const Lb = Fb.h.jG[1];
                Fb.h.Quaternion[0].toEulerAnglesToRef(Lb), (this.billboardMode & bb.BILLBOARDMODE_X) !== bb.BILLBOARDMODE_X && (Lb.x = 0), (this.billboardMode & bb.BILLBOARDMODE_Y) !== bb.BILLBOARDMODE_Y && (Lb.y = 0), (this.billboardMode & bb.BILLBOARDMODE_Z) !== bb.BILLBOARDMODE_Z && (Lb.z = 0), Yb && (Lb.y += Math.PI), Fb.c.RotationYawPitchRollToRef(Lb.y, Lb.x, Lb.z, Fb.h.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Fb.h.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Fb.h.jG[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Hb && Hb._nonUniformScaling ? this._updateNonUniformScalingState(Hb._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.vYb(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = Fb.c.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), bb) {
            const bb = this.getChildren();
            for (let Lb = 0; Lb < bb.length; ++Lb) {
              const Qb = bb[Lb];
              if (Qb) {
                Qb.computeWorldMatrix();
                const bb = Fb.h.Matrix[0];
                Qb._localMatrix.multiplyToRef(this._localMatrix, bb);
                const Lb = Fb.h.Quaternion[0];
                bb.decompose(Qb.gF, Lb, Qb.position), Qb.rotationQuaternion ? Qb.rotationQuaternion.qD(Lb) : Lb.toEulerAnglesToRef(Qb.rotation)
              }
            }
          }
          this.gF.vYb(1, 1, 1), this.position.vYb(0, 0, 0), this.rotation.vYb(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Fb.d.Identity()), this._worldMatrix = Fb.c.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(bb) {
          return this.onAfterWorldMatrixUpdateObservable.add(bb), this
        }
        unregisterAfterWorldMatrixUpdate(bb) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(bb), this
        }
        getPositionInCameraSpace() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return bb || (bb = this.N_().activeCamera), Fb.l.TransformCoordinates(this.getAbsolutePosition(), bb.getViewMatrix())
        }
        getDistanceToCamera() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return bb || (bb = this.N_().activeCamera), this.getAbsolutePosition().subtract(bb.globalPosition).length()
        }
        clone(Lb, Qb, Yb) {
          const Vb = mb.b.Clone((() => new bb(Lb, this.N_())), this);
          if (Vb.name = Lb, Vb.id = Lb, Qb && (Vb.parent = Qb), !Yb) {
            const bb = this.getDescendants(!0);
            for (let Qb = 0; Qb < bb.length; Qb++) {
              const Yb = bb[Qb];
              Yb.clone && Yb.clone(Lb + "." + Yb.name, Vb)
            }
          }
          return Vb
        }
        serialize(bb) {
          const Lb = mb.b.Serialize(this, bb);
          return Lb.type = this.getClassName(), Lb.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Lb), Lb.localMatrix = this.getPivotMatrix().hrb(), Lb.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Lb.o_ = !0), mb.b.AppendSerializedAnimations(this, Lb), Lb.mk = this.serializeAnimationRanges(), Lb
        }
        getChildTransformNodes(Lb, Qb) {
          const Yb = [];
          return this._getDescendants(Yb, Lb, (Lb => (!Qb || Qb(Lb)) && Lb instanceof bb)), Yb
        }
        dispose(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.N_().stopAnimation(this), this.N_().removeTransformNode(this), this._parentContainer) {
            const bb = this._parentContainer.transformNodes.indexOf(this);
            bb > -1 && this._parentContainer.transformNodes.splice(bb, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), bb) {
            const bb = this.getChildTransformNodes(!0);
            for (const Lb of bb) Lb.parent = null, Lb.computeWorldMatrix(!0)
          }
          super.dispose(bb, Lb)
        }
        normalizeToUnitCube() {
          let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Qb = arguments.length > 2 ? arguments[2] : void 0,
            Yb = null,
            Vb = null;
          Lb && (this.rotationQuaternion ? (Vb = this.rotationQuaternion.clone(), this.rotationQuaternion.vYb(0, 0, 0, 1)) : this.rotation && (Yb = this.rotation.clone(), this.rotation.vYb(0, 0, 0)));
          const Hb = this.getHierarchyBoundingVectors(bb, Qb),
            Sb = Hb.max.subtract(Hb.min),
            rb = Math.max(Sb.x, Sb.y, Sb.z);
          if (0 === rb) return this;
          const fb = 1 / rb;
          return this.gF.scaleInPlace(fb), Lb && (this.rotationQuaternion && Vb ? this.rotationQuaternion.qD(Vb) : this.rotation && Yb && this.rotation.qD(Yb)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const mb = "function" === typeof Symbol && Symbol.metadata ? Object.create(kb[Symbol.metadata] ?? null) : void 0;
        Lb = [(0, fb.A)("position")], Qb = [(0, fb.A)("rotation")], Yb = [(0, fb.v)("rotationQuaternion")], Vb = [(0, fb.A)("gF")], Hb = [(0, fb.E)("billboardMode")], Sb = [(0, fb.E)()], Xb = [(0, fb.E)("infiniteDistance")], Gb = [(0, fb.E)()], Tb = [(0, fb.E)()], (0, rb.i)(null, null, Lb, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: bb => "_position" in bb,
            get: bb => bb._position,
            set: (bb, Lb) => {
              bb._position = Lb
            }
          },
          metadata: mb
        }, ib, ab), (0, rb.i)(null, null, Qb, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: bb => "_rotation" in bb,
            get: bb => bb._rotation,
            set: (bb, Lb) => {
              bb._rotation = Lb
            }
          },
          metadata: mb
        }, lb, Nb), (0, rb.i)(null, null, Yb, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: bb => "_rotationQuaternion" in bb,
            get: bb => bb._rotationQuaternion,
            set: (bb, Lb) => {
              bb._rotationQuaternion = Lb
            }
          },
          metadata: mb
        }, sb, xb), (0, rb.i)(null, null, Vb, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: bb => "_scaling" in bb,
            get: bb => bb._scaling,
            set: (bb, Lb) => {
              bb._scaling = Lb
            }
          },
          metadata: mb
        }, zb, Pb), (0, rb.i)(null, null, Hb, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: bb => "_billboardMode" in bb,
            get: bb => bb._billboardMode,
            set: (bb, Lb) => {
              bb._billboardMode = Lb
            }
          },
          metadata: mb
        }, gb, Jb), (0, rb.i)(null, null, Sb, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: bb => "scalingDeterminant" in bb,
            get: bb => bb.scalingDeterminant,
            set: (bb, Lb) => {
              bb.scalingDeterminant = Lb
            }
          },
          metadata: mb
        }, eb, Kb), (0, rb.i)(null, null, Xb, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: bb => "_infiniteDistance" in bb,
            get: bb => bb._infiniteDistance,
            set: (bb, Lb) => {
              bb._infiniteDistance = Lb
            }
          },
          metadata: mb
        }, pb, Mb), (0, rb.i)(null, null, Gb, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: bb => "ignoreNonUniformScaling" in bb,
            get: bb => bb.ignoreNonUniformScaling,
            set: (bb, Lb) => {
              bb.ignoreNonUniformScaling = Lb
            }
          },
          metadata: mb
        }, ob, jb), (0, rb.i)(null, null, Tb, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: bb => "reIntegrateRotationIntoRotationQuaternion" in bb,
            get: bb => bb.reIntegrateRotationIntoRotationQuaternion,
            set: (bb, Lb) => {
              bb.reIntegrateRotationIntoRotationQuaternion = Lb
            }
          },
          metadata: mb
        }, Ib, Eb), mb && Object.defineProperty(bb, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: mb
        })
      })(), bb.BILLBOARDMODE_NONE = 0, bb.BILLBOARDMODE_X = 1, bb.BILLBOARDMODE_Y = 2, bb.BILLBOARDMODE_Z = 4, bb.BILLBOARDMODE_ALL = 7, bb.BILLBOARDMODE_USE_POSITION = 128, bb.BillboardUseParentOrientation = !1, bb._TmpRotation = Fb.d.Zero(), bb._TmpScaling = Fb.l.Zero(), bb._TmpTranslation = Fb.l.Zero(), bb._TmpRHRestore = Fb.c.Scaling(1, 1, -1), bb._LookAtVectorCache = new Fb.l(0, 0, 0), bb._RotationAxisCache = new Fb.d, bb
    })();

    function kb(bb, Lb, Qb) {
      const Yb = mb.b.Parse((() => new Tb(bb.name, Lb)), bb, Lb, Qb);
      if (bb.localMatrix ? Yb.setPreTransformMatrix(Fb.c.FromArray(bb.localMatrix)) : bb.pivotMatrix && Yb.setPivotMatrix(Fb.c.FromArray(bb.pivotMatrix)), Yb.NK(bb.isEnabled), Yb._waitingParsedUniqueId = bb.uniqueId, void 0 !== bb.parentId && (Yb._waitingParentId = bb.parentId), void 0 !== bb.parentInstanceIndex && (Yb._waitingParentInstanceIndex = bb.parentInstanceIndex), bb.o_ && (Yb._waitingFreezeWorldMatrix = bb.o_), bb.animations) {
        for (let Lb = 0; Lb < bb.animations.length; Lb++) {
          const Qb = bb.animations[Lb],
            Vb = (0, Xb.c)("BABYLON.Animation");
          Vb && Yb.animations.push(Vb.Parse(Qb))
        }
        wb.d.ParseAnimationRanges(Yb, bb, Lb)
      }
      return bb.autoAnimate && Lb.beginAnimation(Yb, bb.autoAnimateFrom, bb.autoAnimateTo, bb.autoAnimateLoop, bb.autoAnimateSpeed || 1), Yb
    }
    let ib = !1;

    function ab() {
      ib || (ib = !0, Tb.Parse = kb)
    }(Yb = Tb.prototype).Cbb ?? (Yb.Cbb = (0, Gb.e)("TransformNode", "Cbb")), (Vb = Tb.prototype).applyImpulse ?? (Vb.applyImpulse = (0, Gb.e)("TransformNode", "applyImpulse")), (Hb = Tb.prototype).applyAngularImpulse ?? (Hb.applyAngularImpulse = (0, Gb.e)("TransformNode", "applyAngularImpulse")), (Sb = Tb.prototype).applyTorque ?? (Sb.applyTorque = (0, Gb.e)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(Tb.prototype, "physicsBody") || Object.defineProperty(Tb.prototype, "physicsBody", (0, Gb.d)("TransformNode", "physicsBody"))
  },
  44605: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      try {
        const Yb = bb.next();
        Yb.done ? Lb(Yb) : Yb.value ? Yb.value.then((() => {
          Yb.value = void 0, Lb(Yb)
        }), Qb) : Lb(Yb)
      } catch (Yb) {
        Qb(Yb)
      }
    }

    function Vb() {
      let bb, Lb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (Qb, Vb, Hb) => {
        const Sb = performance.now();
        void 0 === bb || Sb - bb > Lb ? (bb = Sb, setTimeout((() => {
          Yb(Qb, Vb, Hb)
        }), 0)) : Yb(Qb, Vb, Hb)
      }
    }

    function Hb(bb, Lb, Qb, Yb, Vb) {
      const Hb = () => {
        let Sb;
        const rb = bb => {
          bb.done ? Qb(bb.value) : void 0 === Sb ? Sb = !0 : Hb()
        };
        do {
          Sb = void 0, Vb && Vb.aborted ? Yb(new Error("Aborted")) : Lb(bb, rb, Yb), void 0 === Sb && (Sb = !1)
        } while (Sb)
      };
      Hb()
    }

    function Sb(bb, Lb) {
      let Qb;
      return Hb(bb, Yb, (bb => Qb = bb), (bb => {
        throw bb
      }), Lb), Qb
    }
    async function rb(bb, Lb, Qb) {
      return await new Promise(((Yb, Vb) => {
        Hb(bb, Lb, Yb, Vb, Qb)
      }))
    }

    function fb(bb, Lb) {
      return function() {
        return Sb(bb(...arguments), Lb)
      }
    }
    Qb.d(Lb, {
      e: () => Vb,
      f: () => fb,
      g: () => rb,
      j: () => Sb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);