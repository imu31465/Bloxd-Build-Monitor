export const id = 287;
export const ids = [287];
export const modules = {
  42030: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ot,
      f: () => Rt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(41921),
      Wt = bt(38578),
      Dt = bt(38548),
      Qt = bt(42037),
      Ct = bt(40187),
      Jt = bt(38591),
      Vt = bt(41707),
      pt = bt(39612),
      It = bt(39236),
      Tt = bt(41773),
      nt = bt(41818);
    let ot = (() => {
      var tt;
      let jt, bt, Jt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt, vt, Ot, St, Mt, Ht, ct, st = Qt.b,
        mt = [],
        et = [],
        Ut = [],
        Gt = [],
        xt = [],
        ht = [],
        Zt = [],
        Pt = [],
        ut = [],
        gt = [],
        Xt = [],
        Et = [],
        Ft = [],
        yt = [],
        Lt = [],
        kt = [],
        ft = [],
        wt = [],
        At = [],
        tj = [],
        jj = [],
        bj = [],
        dj = [],
        qj = [],
        Kj = [];
      return tt = class extends st {
        get position() {
          return this._position
        }
        set position(tt) {
          this._position = tt
        }
        set upVector(tt) {
          this._upVector = tt
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let jt, bt;
          if (this.mode === tt.PERSPECTIVE_CAMERA) this.fovMode === tt.FOVMODE_VERTICAL_FIXED ? (bt = 2 * this.minZ * Math.tan(this.fov / 2), jt = this.HI().getAspectRatio(this) * bt) : (jt = 2 * this.minZ * Math.tan(this.fov / 2), bt = jt / this.HI().getAspectRatio(this));
          else {
            const tt = this.HI().getRenderWidth() / 2,
              dt = this.HI().getRenderHeight() / 2;
            jt = (this.orthoRight ?? tt) - (this.orthoLeft ?? -tt), bt = (this.orthoTop ?? dt) - (this.orthoBottom ?? -dt)
          }
          return jt * bt
        }
        set orthoLeft(tt) {
          this._orthoLeft = tt;
          for (const jt of this._rigCameras) jt.orthoLeft = tt
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(tt) {
          this._orthoRight = tt;
          for (const jt of this._rigCameras) jt.orthoRight = tt
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(tt) {
          this._orthoBottom = tt;
          for (const jt of this._rigCameras) jt.orthoBottom = tt
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(tt) {
          this._orthoTop = tt;
          for (const jt of this._rigCameras) jt.orthoTop = tt
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(jt / (2 * tt))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(tt) {
          this._baseInertia = tt
        }
        set mode(tt) {
          this._mode = tt;
          for (const jt of this._rigCameras) jt.mode = tt
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(jt, bt, qt) {
          let Qt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, Tt.c)(), super(jt, qt, !1), this.inputs = (0, dt.l)(this, mt), this._position = (0, dt.l)(this, et, Dt.o.Zero()), this._upVector = ((0, dt.l)(this, Ut), (0, dt.l)(this, Gt, Dt.o.Up())), this.oblique = ((0, dt.l)(this, xt), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, dt.l)(this, ht, .8), this.projectionPlaneTilt = ((0, dt.l)(this, Zt), (0, dt.l)(this, Pt, 0)), this.minZ = ((0, dt.l)(this, ut), (0, dt.l)(this, gt, 1)), this.maxZ = ((0, dt.l)(this, Xt), (0, dt.l)(this, Et, 1e4)), this._baseInertia = ((0, dt.l)(this, Ft), .9), this._mode = tt.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new pt.e(0, 0, 1, 1), this.layerMask = (0, dt.l)(this, yt, 268435455), this.fovMode = ((0, dt.l)(this, Lt), (0, dt.l)(this, kt, tt.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, dt.l)(this, ft), (0, dt.l)(this, wt, tt.RIG_MODE_NONE)), this.interaxialDistance = ((0, dt.l)(this, At), (0, dt.l)(this, tj, void 0)), this.isStereoscopicSideBySide = ((0, dt.l)(this, jj), (0, dt.l)(this, bj, void 0)), this.ignoreCameraMaxZ = ((0, dt.l)(this, dj), (0, dt.l)(this, qj, !1)), this.customRenderTargets = ((0, dt.l)(this, Kj), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new Wt.d, this.onProjectionMatrixChangedObservable = new Wt.d, this.onAfterCheckInputsObservable = new Wt.d, this.onRestoreStateObservable = new Wt.d, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new Dt.c, this._postProcesses = new Array, this._activeMeshes = new Kt.g(256), this._globalPosition = Dt.o.Zero(), this._computedViewMatrix = Dt.c.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = Dt.c.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = Dt.e.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.Hx().defaultCameraLayerMask, this.Hx().addCamera(this), Qt && !this.Hx().activeCamera && (this.Hx().activeCamera = this), this.position = bt, this.renderPassId = this.Hx().HI().createRenderPassId(`Camera ${jt}`)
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
          return "jo"
        }
        toString(tt) {
          let jt = "Name: " + this.name;
          if (jt += ", type: " + this.getClassName(), this.animations)
            for (let bt = 0; bt < this.animations.length; bt++) jt += ", animation[0]: " + this.animations[bt].toString(tt);
          return jt
        }
        applyVerticalCorrection() {
          const tt = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -tt.x : tt.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(tt) {
          return -1 !== this._activeMeshes.indexOf(tt)
        }
        isReady() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (tt)
            for (const jt of this._postProcesses)
              if (jt && !jt.isReady()) return !1;
          return super.isReady(tt)
        }
        _initCache() {
          super._initCache(), this._cache.position = new Dt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Dt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(tt) {
          tt || super._updateCache(), this._cache.position.Tm(this.position), this._cache.upVector.Tm(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const jt = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let bt = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === jt;
          if (!bt) return !1;
          const dt = this.HI();
          return this.mode === tt.PERSPECTIVE_CAMERA ? bt = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === dt.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (bt = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === dt.getRenderWidth() && this._cache.renderHeight === dt.getRenderHeight(), this.oblique && (bt = bt && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), bt
        }
        attachControl(tt, jt) {}
        detachControl(tt) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== tt.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let tt = 0; tt < this._postProcesses.length; tt++)
            if (null !== this._postProcesses[tt]) return this._postProcesses[tt];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const tt = this._getFirstPostProcess();
          tt && tt.markTextureDirty();
          for (let jt = 0, bt = this._rigCameras.length; jt < bt; jt++) {
            const tt = this._rigCameras[jt],
              bt = tt._rigPostProcess;
            if (bt) {
              "pass" === bt.getEffectName() && (tt.isIntermediate = 0 === this._postProcesses.length), tt._postProcesses = this._postProcesses.slice(0).concat(bt), bt.markTextureDirty()
            } else tt._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !tt.isReusable() && this._postProcesses.indexOf(tt) > -1 ? (Ct.d.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == jt || jt < 0 ? this._postProcesses.push(tt) : null === this._postProcesses[jt] ? this._postProcesses[jt] = tt : this._postProcesses.splice(jt, 0, tt), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.idt(), this._postProcesses.indexOf(tt))
        }
        detachPostProcess(tt) {
          const jt = this._postProcesses.indexOf(tt); - 1 !== jt && (this._postProcesses[jt] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.idt(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return Dt.c.Identity()
        }
        getViewMatrix(tt) {
          return !tt && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.Hx().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(tt) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== tt && (this._projectionMatrix = tt)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(jt) {
          if (this._doNotComputeProjectionMatrix || !jt && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const bt = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = bt, this._refreshFrustumPlanes = !0;
          const dt = this.HI(),
            qt = this.Hx(),
            Kt = dt.Pqt;
          if (this.mode === tt.PERSPECTIVE_CAMERA) {
            let jt;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = dt.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), jt = qt.useRightHandedSystem ? Dt.c.PerspectiveFovRHToRef : Dt.c.PerspectiveFovLHToRef, jt(this.fov, dt.getAspectRatio(this), Kt ? bt : this.minZ, Kt ? this.minZ : bt, this._projectionMatrix, this.fovMode === tt.FOVMODE_VERTICAL_FIXED, dt.isNDCHalfZRange, this.projectionPlaneTilt, Kt)
          } else {
            const tt = dt.getRenderWidth() / 2,
              jt = dt.getRenderHeight() / 2;
            qt.useRightHandedSystem ? this.oblique ? Dt.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -tt, this.orthoRight ?? tt, this.orthoBottom ?? -jt, this.orthoTop ?? jt, Kt ? bt : this.minZ, Kt ? this.minZ : bt, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, dt.isNDCHalfZRange) : Dt.c.OrthoOffCenterRHToRef(this.orthoLeft ?? -tt, this.orthoRight ?? tt, this.orthoBottom ?? -jt, this.orthoTop ?? jt, Kt ? bt : this.minZ, Kt ? this.minZ : bt, this._projectionMatrix, dt.isNDCHalfZRange) : this.oblique ? Dt.c.ObliqueOffCenterLHToRef(this.orthoLeft ?? -tt, this.orthoRight ?? tt, this.orthoBottom ?? -jt, this.orthoTop ?? jt, Kt ? bt : this.minZ, Kt ? this.minZ : bt, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, dt.isNDCHalfZRange) : Dt.c.OrthoOffCenterLHToRef(this.orthoLeft ?? -tt, this.orthoRight ?? tt, this.orthoBottom ?? -jt, this.orthoTop ?? jt, Kt ? bt : this.minZ, Kt ? this.minZ : bt, this._projectionMatrix, dt.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = dt.getRenderWidth(), this._cache.renderHeight = dt.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(tt) {
          return (this.radius || (this.target ? Dt.o.Distance(this.position, this.target) : this.position.length())) + tt
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? It.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = It.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), jt && this.rigCameras.length > 0) {
            let jt = !1;
            for (const bt of this.rigCameras) bt._updateFrustumPlanes(), jt = jt || tt.isInFrustum(bt._frustumPlanes);
            return jt
          }
          return tt.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(tt) {
          return this._updateFrustumPlanes(), tt.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, Vt.m)("Ray")
        }
        getForwardRayToRef(tt) {
          throw (0, Vt.m)("Ray")
        }
        dispose(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.Hx().stopAnimation(this), this.Hx().removeCamera(this); this._rigCameras.length > 0;) {
            const tt = this._rigCameras.pop();
            tt && tt.dispose()
          }
          if (this._parentContainer) {
            const tt = this._parentContainer.cameras.indexOf(this);
            tt > -1 && this._parentContainer.cameras.splice(tt, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== tt.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let tt = this._postProcesses.length;
            for (; --tt >= 0;) {
              const jt = this._postProcesses[tt];
              jt && jt.dispose(this)
            }
          }
          let dt = this.customRenderTargets.length;
          for (; --dt >= 0;) this.customRenderTargets[dt].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.Hx().HI().releaseRenderPassId(this.renderPassId), super.dispose(jt, bt)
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
        setCameraRigMode(jt, bt) {
          if (this.cameraRigMode !== jt) {
            for (; this._rigCameras.length > 0;) {
              const tt = this._rigCameras.pop();
              tt && tt.dispose()
            }
            if (this.cameraRigMode = jt, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = bt.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== tt.RIG_MODE_NONE) {
              const tt = this.createRigCamera(this.name + "_L", 0);
              tt && (tt._isLeftCamera = !0);
              const jt = this.createRigCamera(this.name + "_R", 1);
              jt && (jt._isRightCamera = !0), tt && jt && (this._rigCameras.push(tt), this._rigCameras.push(jt))
            }
            this._setRigMode(bt), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(tt) {}
        _getVRProjectionMatrix() {
          return Dt.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.HI().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(tt, jt) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[tt] = jt, "interaxialDistance" === tt && (this._cameraRigParams.stereoHalfAngle = jt / .0637 * (Math.PI / 180))
        }
        createRigCamera(tt, jt) {
          return null
        }
        _updateRigCameras() {
          for (let tt = 0; tt < this._rigCameras.length; tt++) this._rigCameras[tt].minZ = this.minZ, this._rigCameras[tt].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[tt].fov = this.fov, this._rigCameras[tt].upVector.Tm(this.upVector);
          this.cameraRigMode === tt.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const tt = nt.e.Serialize(this);
          return tt.uniqueId = this.uniqueId, tt.type = this.getClassName(), this.parent && this.parent._serializeAsParent(tt), this.inputs && this.inputs.serialize(tt), nt.e.AppendSerializedAnimations(this, tt), tt.Dn = this.serializeAnimationRanges(), tt.isEnabled = this.isEnabled(), tt
        }
        clone(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const dt = nt.e.Clone(tt.GetConstructorFromName(this.getClassName(), jt, this.Hx(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return dt.name = jt, dt.parent = bt, this.onClonedObservable.notifyObservers(dt), dt
        }
        h_(tt) {
          const jt = Dt.o.Zero();
          return this.getDirectionToRef(tt, jt), jt
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(tt, jt) {
          Dt.o.TransformNormalToRef(tt, this.getWorldMatrix(), jt)
        }
        static GetConstructorFromName(jt, bt, dt) {
          let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Kt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Wt = Qt.b.Construct(jt, bt, dt, {
            interaxial_distance: qt,
            isStereoscopicSideBySide: Kt
          });
          return Wt || (() => tt._CreateDefaultParsedCamera(bt, dt))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let tt = this.Hx().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (tt *= -1), tt
        }
      }, (() => {
        const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(st[Symbol.metadata] ?? null) : void 0;
        jt = [(0, qt.I)("position")], bt = [(0, qt.I)("upVector")], Jt = [(0, qt.J)()], ot = [(0, qt.J)()], rt = [(0, qt.J)()], it = [(0, qt.J)()], Rt = [(0, qt.J)()], zt = [(0, qt.J)()], lt = [(0, qt.J)()], Bt = [(0, qt.J)()], Yt = [(0, qt.J)()], Nt = [(0, qt.J)()], vt = [(0, qt.J)()], Ot = [(0, qt.J)()], St = [(0, qt.J)()], Mt = [(0, qt.J)()], Ht = [(0, qt.J)()], ct = [(0, qt.J)()], (0, dt.i)(tt, null, Jt, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: tt => "orthoLeft" in tt,
            get: tt => tt.orthoLeft
          },
          metadata: Kt
        }, null, mt), (0, dt.i)(tt, null, ot, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: tt => "orthoRight" in tt,
            get: tt => tt.orthoRight
          },
          metadata: Kt
        }, null, mt), (0, dt.i)(tt, null, rt, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: tt => "orthoBottom" in tt,
            get: tt => tt.orthoBottom
          },
          metadata: Kt
        }, null, mt), (0, dt.i)(tt, null, it, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: tt => "orthoTop" in tt,
            get: tt => tt.orthoTop
          },
          metadata: Kt
        }, null, mt), (0, dt.i)(tt, null, Yt, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: tt => "inertia" in tt,
            get: tt => tt.inertia
          },
          metadata: Kt
        }, null, mt), (0, dt.i)(tt, null, Nt, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: tt => "mode" in tt,
            get: tt => tt.mode
          },
          metadata: Kt
        }, null, mt), (0, dt.i)(null, null, jt, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: tt => "_position" in tt,
            get: tt => tt._position,
            set: (tt, jt) => {
              tt._position = jt
            }
          },
          metadata: Kt
        }, et, Ut), (0, dt.i)(null, null, bt, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: tt => "_upVector" in tt,
            get: tt => tt._upVector,
            set: (tt, jt) => {
              tt._upVector = jt
            }
          },
          metadata: Kt
        }, Gt, xt), (0, dt.i)(null, null, Rt, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: tt => "fov" in tt,
            get: tt => tt.fov,
            set: (tt, jt) => {
              tt.fov = jt
            }
          },
          metadata: Kt
        }, ht, Zt), (0, dt.i)(null, null, zt, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: tt => "projectionPlaneTilt" in tt,
            get: tt => tt.projectionPlaneTilt,
            set: (tt, jt) => {
              tt.projectionPlaneTilt = jt
            }
          },
          metadata: Kt
        }, Pt, ut), (0, dt.i)(null, null, lt, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "minZ" in tt,
            get: tt => tt.minZ,
            set: (tt, jt) => {
              tt.minZ = jt
            }
          },
          metadata: Kt
        }, gt, Xt), (0, dt.i)(null, null, Bt, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "maxZ" in tt,
            get: tt => tt.maxZ,
            set: (tt, jt) => {
              tt.maxZ = jt
            }
          },
          metadata: Kt
        }, Et, Ft), (0, dt.i)(null, null, vt, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: tt => "layerMask" in tt,
            get: tt => tt.layerMask,
            set: (tt, jt) => {
              tt.layerMask = jt
            }
          },
          metadata: Kt
        }, yt, Lt), (0, dt.i)(null, null, Ot, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "fovMode" in tt,
            get: tt => tt.fovMode,
            set: (tt, jt) => {
              tt.fovMode = jt
            }
          },
          metadata: Kt
        }, kt, ft), (0, dt.i)(null, null, St, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "cameraRigMode" in tt,
            get: tt => tt.cameraRigMode,
            set: (tt, jt) => {
              tt.cameraRigMode = jt
            }
          },
          metadata: Kt
        }, wt, At), (0, dt.i)(null, null, Mt, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: tt => "interaxialDistance" in tt,
            get: tt => tt.interaxialDistance,
            set: (tt, jt) => {
              tt.interaxialDistance = jt
            }
          },
          metadata: Kt
        }, tj, jj), (0, dt.i)(null, null, Ht, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: tt => "isStereoscopicSideBySide" in tt,
            get: tt => tt.isStereoscopicSideBySide,
            set: (tt, jt) => {
              tt.isStereoscopicSideBySide = jt
            }
          },
          metadata: Kt
        }, bj, dj), (0, dt.i)(null, null, ct, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "ignoreCameraMaxZ" in tt,
            get: tt => tt.ignoreCameraMaxZ,
            set: (tt, jt) => {
              tt.ignoreCameraMaxZ = jt
            }
          },
          metadata: Kt
        }, qj, Kj), Kt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kt
        })
      })(), tt._CreateDefaultParsedCamera = (tt, jt) => {
        throw (0, Vt.m)("UniversalCamera")
      }, tt.PERSPECTIVE_CAMERA = 0, tt.ORTHOGRAPHIC_CAMERA = 1, tt.FOVMODE_VERTICAL_FIXED = 0, tt.FOVMODE_HORIZONTAL_FIXED = 1, tt.RIG_MODE_NONE = 0, tt.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, tt.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, tt.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, tt.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, tt.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, tt.RIG_MODE_VR = 20, tt.RIG_MODE_CUSTOM = 22, tt.ForceAttachControlToAlwaysPreventDefault = !1, tt
    })();

    function rt(tt, jt) {
      const bt = tt.type,
        dt = ot.GetConstructorFromName(bt, tt.name, jt, tt.interaxial_distance, tt.isStereoscopicSideBySide),
        qt = nt.e.Parse(dt, tt, jt);
      if (void 0 !== tt.parentId && (qt._waitingParentId = tt.parentId), void 0 !== tt.parentInstanceIndex && (qt._waitingParentInstanceIndex = tt.parentInstanceIndex), qt.inputs && (qt.inputs.parse(tt), qt._setupInputs()), tt.upVector && (qt.upVector = Dt.o.FromArray(tt.upVector)), qt.setPosition && (qt.position.ljt(0, 0, 0), qt.setPosition(Dt.o.FromArray(tt.position))), tt.target && qt.setTarget && qt.setTarget(Dt.o.FromArray(tt.target)), tt.cameraRigMode) {
        const jt = tt.interaxial_distance ? {
          interaxialDistance: tt.interaxial_distance
        } : {};
        qt.setCameraRigMode(tt.cameraRigMode, jt)
      }
      if (tt.animations) {
        for (let jt = 0; jt < tt.animations.length; jt++) {
          const bt = tt.animations[jt],
            dt = (0, Jt.c)("BABYLON.Animation");
          dt && qt.animations.push(dt.Parse(bt))
        }
        Qt.b.ParseAnimationRanges(qt, tt, jt)
      }
      return tt.autoAnimate && jt.beginAnimation(qt, tt.autoAnimateFrom, tt.autoAnimateTo, tt.autoAnimateLoop, tt.autoAnimateSpeed || 1), void 0 !== tt.isEnabled && qt.TY(tt.isEnabled), qt
    }
    let it = !1;

    function Rt() {
      it || (it = !0, ot.Parse = rt)
    }
  },
  42045: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    var dt = bt(38548);
    class qt {
      constructor(tt, jt, bt) {
        this._cameraPosition = jt, this._behavior = bt, this.activeInput = !1, this.speed = 1, this.U3 = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new dt.o, this.rotationAccumulatedPixels = new dt.o, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = dt.o.Zero(), this.rotationDeltaCurrentFrame = dt.o.Zero(), this._zoomVelocity = 0, this._panVelocity = new dt.o, this.referenceFrameRate = 60, this._rotationVelocity = new dt.o, this._prevFrameTimeMs = 0, this._scene = tt
      }
      computeCurrentFrameDeltas() {
        const tt = this._scene.HI().getDeltaTime(),
          jt = this._getEffectiveDeltaMs(tt);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.Ett(0), this.rotationDeltaCurrentFrame.Ett(0), this.zoomDeltaCurrentFrame = 0, void(tt > 0 && (this._prevFrameTimeMs = tt));
        this.panDeltaCurrentFrame.Ett(0), this.rotationDeltaCurrentFrame.Ett(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.ljt(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * jt, this.panDeltaCurrentFrame), this._rotationVelocity.ljt(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.ljt(this._rotationVelocity.x * this.speed * this.rotationXSpeed * jt, this._rotationVelocity.y * this.speed * this.rotationYSpeed * jt, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.U3 * this._zoomSpeedMultiplier) * jt, tt > 0 && (this._prevFrameTimeMs = tt), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.Ett(0), this.rotationAccumulatedPixels.Ett(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.Ett(0), this.rotationAccumulatedPixels.Ett(0)
      }
      resetPanVelocity() {
        this._panVelocity.Ett(0), this.panAccumulatedPixels.Ett(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(tt) {
        const jt = this._scene.HI().getDeltaTime(),
          bt = this._getEffectiveDeltaMs(jt),
          dt = 1e3 / this.referenceFrameRate;
        return Math.pow(tt, bt / dt)
      }
      getFrameIndependentInputScale(tt) {
        const jt = 1 - tt;
        if (jt <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(tt)) / jt
      }
      _getEffectiveDeltaMs(tt) {
        return tt > 0 ? tt : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(tt, jt, bt) {
        let dt = tt;
        const qt = this._scene.HI().getDeltaTime(),
          Kt = this._getEffectiveDeltaMs(qt);
        if (0 === Kt) return dt;
        const Wt = this.getFrameIndependentDecay(bt);
        if (dt *= Wt, 0 !== jt || this.activeInput) {
          const tt = 1 - bt;
          dt += jt / Kt * (tt > 0 ? (1 - Wt) / tt : 1)
        } else Math.abs(dt) < 1e-6 && (dt = 0);
        return dt
      }
    }
  },
  42051: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    class dt {
      constructor(tt, jt) {
        this.inputMap = [], this.handlers = tt, this._createDefaultEntries = jt, this.resetInputMap()
      }
      resolveInteraction(tt, jt) {
        for (const bt of this.inputMap)
          if (bt.source === tt && this._entryMatches(bt, jt)) return bt;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(tt, jt, bt) {
        const dt = this.inputMap;
        for (let qt = 0; qt < dt.length; qt++) {
          const Kt = dt[qt];
          if (Kt.source === tt && Kt.interaction === jt && this._entryConditionsMatch(Kt, bt)) return Kt
        }
      }
      getEntries(tt, jt, bt) {
        const dt = [],
          qt = this.inputMap;
        for (let Kt = 0; Kt < qt.length; Kt++) {
          const Wt = qt[Kt];
          Wt.source === tt && Wt.interaction === jt && this._entryConditionsMatch(Wt, bt) && dt.push(Wt)
        }
        return dt
      }
      addEntry(tt) {
        const jt = this._entrySpecificity(tt);
        let bt = this.inputMap.length;
        for (let dt = 0; dt < this.inputMap.length; dt++)
          if (this._entrySpecificity(this.inputMap[dt]) < jt) {
            bt = dt;
            break
          } this.inputMap.splice(bt, 0, tt)
      }
      setInteraction(tt, jt, bt) {
        const dt = this.resolveInteraction(tt, jt);
        return dt && this._entryCoversAllConditionsOf(dt, jt) ? (dt.interaction = bt, !0) : (this.addEntry({
          source: tt,
          ...jt ?? {},
          interaction: bt
        }), !0)
      }
      _entryCoversAllConditionsOf(tt, jt) {
        if (!jt) return !0;
        const bt = tt;
        for (const dt of Object.keys(jt)) {
          const tt = jt[dt];
          if (void 0 !== tt)
            if ("modifiers" === dt) {
              const jt = bt.modifiers ?? {};
              for (const bt of Object.keys(tt))
                if (void 0 !== tt[bt] && void 0 === jt[bt]) return !1
            } else if (void 0 === bt[dt]) return !1
        }
        return !0
      }
      setInteractions(tt, jt, bt) {
        let dt = 0;
        const qt = this.inputMap;
        for (let Kt = 0; Kt < qt.length; Kt++) {
          const Wt = qt[Kt];
          Wt.source === tt && this._entryMatches(Wt, jt) && (Wt.interaction = bt, dt++)
        }
        return dt
      }
      _entryMatches(tt, jt) {
        switch (tt.source) {
          case "pointer":
            return (void 0 === tt.button || tt.button === jt?.button) && this._matchModifiers(tt.modifiers, jt?.modifiers);
          case "wheel":
            return this._matchModifiers(tt.modifiers, jt?.modifiers);
          case "touch":
            return void 0 === tt.touchCount || tt.touchCount === jt?.touchCount;
          case "keyboard":
            return (void 0 === tt.key || (Array.isArray(tt.key) ? -1 !== tt.key.indexOf(jt?.key ?? -1) : tt.key === jt?.key)) && this._matchModifiers(tt.modifiers, jt?.modifiers)
        }
      }
      _entryConditionsMatch(tt, jt) {
        if (!jt) return !0;
        switch (tt.source) {
          case "pointer":
            return (!("button" in jt) || tt.button === jt.button) && (!("modifiers" in jt) || this._entryModifiersMatch(tt.modifiers, jt.modifiers));
          case "wheel":
            return !("modifiers" in jt) || this._entryModifiersMatch(tt.modifiers, jt.modifiers);
          case "touch":
            return !("touchCount" in jt) || tt.touchCount === jt.touchCount;
          case "keyboard":
            if ("key" in jt) {
              if (void 0 === tt.key) return void 0 === jt.key;
              if (void 0 === jt.key || (Array.isArray(tt.key) ? -1 === tt.key.indexOf(jt.key) : tt.key !== jt.key)) return !1
            }
            return !("modifiers" in jt) || this._entryModifiersMatch(tt.modifiers, jt.modifiers)
        }
      }
      _entrySpecificity(tt) {
        let jt = 0;
        return "button" in tt && void 0 !== tt.button && jt++, "key" in tt && void 0 !== tt.key && jt++, "touchCount" in tt && void 0 !== tt.touchCount && jt++, "modifiers" in tt && tt.modifiers && jt++, jt
      }
      _matchModifiers(tt, jt) {
        return !tt || (void 0 === tt.ctrl || tt.ctrl === (jt?.ctrl ?? !1)) && ((void 0 === tt.shift || tt.shift === (jt?.shift ?? !1)) && (void 0 === tt.alt || tt.alt === (jt?.alt ?? !1)))
      }
      _entryModifiersMatch(tt, jt) {
        if (!jt) return !tt;
        return void 0 !== jt.ctrl || void 0 !== jt.shift || void 0 !== jt.alt ? (void 0 === jt.ctrl || tt?.ctrl === jt.ctrl) && ((void 0 === jt.shift || tt?.shift === jt.shift) && (void 0 === jt.alt || tt?.alt === jt.alt)) : !tt || void 0 === tt.ctrl && void 0 === tt.shift && void 0 === tt.alt
      }
    }
  },
  42022: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => rt,
      i: () => nt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(42030),
      Wt = bt(38548),
      Dt = bt(38553),
      Qt = bt(42042),
      Ct = bt(42037),
      Jt = bt(42045),
      Vt = bt(42051);
    class pt extends Jt.e {
      constructor(tt, jt, bt) {
        super(tt, jt, bt), this.input = new Vt.b({
          translate: (tt, jt, bt) => {
            this.panAccumulatedPixels.x += tt, this.panAccumulatedPixels.y += jt, this.panAccumulatedPixels.z += bt
          },
          rotate: (tt, jt) => {
            this.rotationAccumulatedPixels.x += tt, this.rotationAccumulatedPixels.y += jt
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
    const It = Wt.c.Zero(),
      Tt = Wt.e.Identity();
    let nt = (() => {
        var tt;
        let jt, bt, Ct, Jt, Vt = Kt.d,
          nt = [],
          ot = [],
          rt = [],
          it = [],
          Rt = [],
          zt = [],
          lt = [],
          Bt = [];
        return tt = class extends Vt {
          get inertia() {
            return this._targetInertia
          }
          set inertia(tt) {
            this._targetInertia = tt, this.movement && (this.movement.panInertia = tt, this.movement.rotationInertia = tt)
          }
          constructor(tt, jt, bt) {
            super(tt, jt, bt, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Wt.o(0, 0, 0), this.cameraRotation = new Wt.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, dt.l)(this, nt, !1), this.rotation = ((0, dt.l)(this, ot), (0, dt.l)(this, rt, void 0)), this.rotationQuaternion = (0, dt.l)(this, it), this.speed = (0, dt.l)(this, Rt, 2), this.noRotationConstraint = ((0, dt.l)(this, zt), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = Dt.b, this._rotationEpsilon = Dt.b, this.lockedTarget = (0, dt.l)(this, lt, null), this._currentTarget = ((0, dt.l)(this, Bt), Wt.o.Zero()), this._initialFocalDistance = 1, this._viewMatrix = Wt.c.Zero(), this._cameraTransformMatrix = Wt.c.Zero(), this._cameraRotationMatrix = Wt.c.Zero(), this._transformedReferencePoint = Wt.o.Zero(), this._deferredPositionUpdate = new Wt.o, this._deferredRotationQuaternionUpdate = new Wt.e, this._deferredRotationUpdate = new Wt.o, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = Wt.o.Forward(this.Hx().useRightHandedSystem), this.rotation = new Wt.o(0, this.Hx().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new pt(this.Hx(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(tt) {
            this.getWorldMatrix();
            const jt = Wt.j.sI[0],
              bt = Wt.j.sI[1];
            return bt.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(bt, jt), jt.scaleInPlace(tt), this.globalPosition.add(jt)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const tt = this.lockedTarget;
              tt.computeWorldMatrix().getTranslationToRef(tt.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.ljt(0, 0, 0), this.cameraRotation.ljt(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new Wt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Wt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Wt.e(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(tt) {
            tt || super._updateCache();
            const jt = this._getLockedTargetPosition();
            jt ? this._cache.lockedTarget ? this._cache.lockedTarget.Tm(jt) : this._cache.lockedTarget = jt.clone() : this._cache.lockedTarget = null, this._cache.rotation.Tm(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.Tm(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const tt = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(tt) : !tt) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const tt = this.HI();
            return this.speed * Math.sqrt(tt.getDeltaTime() / (100 * tt.getFps()))
          }
          setTarget(tt) {
            this.upVector.normalize(), this._initialFocalDistance = tt.subtract(this.position).length(), this.position.z === tt.z && (this.position.z += Dt.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.Hx().useRightHandedSystem ? Wt.c.LookAtRHToRef(this.position, tt, Wt.o.UpReadOnly, It) : Wt.c.LookAtLHToRef(this.position, tt, Wt.o.UpReadOnly, It), It.invert();
            const jt = this.rotationQuaternion || Tt;
            Wt.e.FromRotationMatrixToRef(It, jt), jt.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(tt) {
            this.setTarget(tt)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(Wt.j.Matrix[0]), Wt.o.TransformNormalToRef(this.cameraDirection, Wt.j.Matrix[0], Wt.j.sI[0]), this._deferredPositionUpdate.addInPlace(Wt.j.sI[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.Tm(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.Tm(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const tt = this.movement,
              jt = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            tt.panAccumulatedPixels.addInPlace(this.cameraDirection), tt.rotationAccumulatedPixels.x += this.cameraRotation.x, tt.rotationAccumulatedPixels.y += this.cameraRotation.y, tt.computeCurrentFrameDeltas(), this.cameraDirection.Tm(tt.panDeltaCurrentFrame), this.cameraRotation.set(tt.rotationDeltaCurrentFrame.x, tt.rotationDeltaCurrentFrame.y);
            const bt = this.speed * this._panningEpsilon;
            !jt && Math.abs(this.cameraDirection.x) < bt && Math.abs(this.cameraDirection.y) < bt && Math.abs(this.cameraDirection.z) < bt && (this.cameraDirection.Ett(0), tt.resetPanVelocity());
            const dt = this.invertRotation ? -this.inverseRotationSpeed : 1,
              qt = this._decideIfNeedsToMove(),
              Kt = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.Tm(this.rotation), this._deferredPositionUpdate.Tm(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.Tm(this.rotationQuaternion), qt && this._updatePosition(), Kt) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * dt, this._deferredRotationUpdate.y += this.cameraRotation.y * dt, !this.noRotationConstraint) {
                const tt = 1.570796;
                this._deferredRotationUpdate.x > tt && (this._deferredRotationUpdate.x = tt), this._deferredRotationUpdate.x < -tt && (this._deferredRotationUpdate.x = -tt)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.Tm(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (Wt.e.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.Tm(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.Ett(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Wt.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return Wt.o.TransformNormalToRef(Wt.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), Wt.o.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? Qt.e.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (Wt.e.FromEulerVectorToRef(this.rotation, Tt), Qt.e.Y.rotateByQuaternionToRef(Tt, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(tt, jt, bt) {
            if (this.Hx().useRightHandedSystem ? Wt.c.LookAtRHToRef(tt, jt, bt, this._viewMatrix) : Wt.c.LookAtLHToRef(tt, jt, bt, this._viewMatrix), this.parent) {
              const tt = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(tt, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(jt, bt) {
            if (this.cameraRigMode !== Kt.d.RIG_MODE_NONE) {
              const bt = new tt(jt, this.position.clone(), this.Hx());
              return bt.isRigCamera = !0, bt.rigParent = this, this.cameraRigMode === Kt.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Wt.e), bt._cameraRigParams = {}, bt.rotationQuaternion = new Wt.e), bt.mode = this.mode, bt.orthoLeft = this.orthoLeft, bt.orthoRight = this.orthoRight, bt.orthoTop = this.orthoTop, bt.orthoBottom = this.orthoBottom, bt
            }
            return null
          }
          _updateRigCameras() {
            const tt = this._rigCameras[0],
              jt = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case Kt.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Kt.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Kt.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case Kt.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Kt.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const bt = this.cameraRigMode === Kt.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  dt = this.cameraRigMode === Kt.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * bt, tt), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * dt, jt);
                break
              }
              case Kt.d.RIG_MODE_VR:
                tt.rotationQuaternion && jt.rotationQuaternion && this.rotationQuaternion ? (tt.rotationQuaternion.Tm(this.rotationQuaternion), jt.rotationQuaternion.Tm(this.rotationQuaternion)) : (tt.rotation.Tm(this.rotation), jt.rotation.Tm(this.rotation)), tt.position.Tm(this.position), jt.position.Tm(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(jt, bt) {
            this.getTarget().subtractToRef(this.position, tt._TargetFocalPoint), tt._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const dt = tt._TargetFocalPoint.addInPlace(this.position);
            Wt.c.TranslationToRef(-dt.x, -dt.y, -dt.z, tt._TargetTransformMatrix), tt._TargetTransformMatrix.multiplyToRef(Wt.c.RotationAxis(bt.upVector, jt), tt._RigCamTransformMatrix), Wt.c.TranslationToRef(dt.x, dt.y, dt.z, tt._TargetTransformMatrix), tt._RigCamTransformMatrix.multiplyToRef(tt._TargetTransformMatrix, tt._RigCamTransformMatrix), Wt.o.TransformCoordinatesToRef(this.position, tt._RigCamTransformMatrix, bt.position), bt.setTarget(dt)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Vt[Symbol.metadata] ?? null) : void 0;
          jt = [(0, qt.J)()], bt = [(0, qt.I)()], Ct = [(0, qt.J)()], Jt = [(0, qt.v)("lockedTargetId")], (0, dt.i)(null, null, jt, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: tt => "updateUpVectorFromRotation" in tt,
              get: tt => tt.updateUpVectorFromRotation,
              set: (tt, jt) => {
                tt.updateUpVectorFromRotation = jt
              }
            },
            metadata: Kt
          }, nt, ot), (0, dt.i)(null, null, bt, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: tt => "rotation" in tt,
              get: tt => tt.rotation,
              set: (tt, jt) => {
                tt.rotation = jt
              }
            },
            metadata: Kt
          }, rt, it), (0, dt.i)(null, null, Ct, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: tt => "speed" in tt,
              get: tt => tt.speed,
              set: (tt, jt) => {
                tt.speed = jt
              }
            },
            metadata: Kt
          }, Rt, zt), (0, dt.i)(null, null, Jt, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: tt => "lockedTarget" in tt,
              get: tt => tt.lockedTarget,
              set: (tt, jt) => {
                tt.lockedTarget = jt
              }
            },
            metadata: Kt
          }, lt, Bt), Kt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kt
          })
        })(), tt._RigCamTransformMatrix = new Wt.c, tt._TargetTransformMatrix = new Wt.c, tt._TargetFocalPoint = new Wt.o, tt
      })(),
      ot = !1;

    function rt() {
      ot || (ot = !0, Ct.b.AddNodeConstructor("TargetCamera", ((tt, jt) => () => new nt(tt, Wt.o.Zero(), jt))))
    }
  },
  41770: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(41720);
    let qt = !1;

    function Kt() {
      qt || (qt = !0, dt.e.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, dt.e.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, dt.e.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, dt.e.prototype.getAspectRatio = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = tt.viewport;
        return this.getRenderWidth(jt) * bt.width / (this.getRenderHeight(jt) * bt.height)
      }, dt.e.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, dt.e.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  41837: (tt, jt, bt) => {
    var dt = bt(41720),
      qt = bt(41846);
    let Kt = !1;
    Kt || (Kt = !0, (0, qt.v)(), dt.e.prototype._loadFileAsync = async function(tt, jt, bt) {
      return await new Promise(((dt, qt) => {
        this._loadFile(tt, (tt => {
          dt(tt)
        }), void 0, jt, bt, ((tt, jt) => {
          qt(jt)
        }))
      }))
    })
  },
  41829: (tt, jt, bt) => {
    (0, bt(41773).c)()
  },
  41773: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(41720);
    let qt = !1;

    function Kt() {
      qt || (qt = !0, dt.e.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, dt.e.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, dt.e.prototype.createRenderPassId = function(tt) {
        const jt = ++dt.e._RenderPassIdCounter;
        return this._renderPassNames[jt] = tt ?? "NONAME", jt
      }, dt.e.prototype.releaseRenderPassId = function(tt) {
        this._renderPassNames[tt] = void 0;
        for (let jt = 0; jt < this.scenes.length; ++jt) {
          const bt = this.scenes[jt];
          for (let jt = 0; jt < bt.meshes.length; ++jt) {
            const dt = bt.meshes[jt];
            if (dt._releaseRenderPassId(tt), dt.kN)
              for (let jt = 0; jt < dt.kN.length; ++jt) {
                dt.kN[jt]._removeDrawWrapper(tt)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(tt)
      })
    }
  },
  41887: (tt, jt, bt) => {
    var dt = bt(41889),
      qt = bt(41720);
    let Kt = !1;
    Kt || (Kt = !0, qt.e.GetCompatibleTextureLoader = dt.c)
  },
  41775: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(41665);
    let qt = !1;

    function Kt() {
      qt || (qt = !0, dt.ThinEngine.prototype.setAlphaMode = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[bt] === tt) {
          if (!jt) {
            const jt = 0 === tt;
            this.depthCullingState.depthMask !== jt && (this.depthCullingState.depthMask = jt)
          }
          return
        }
        const dt = 0 === tt;
        this._alphaState.setAlphaBlend(!dt, bt), this._alphaState.setAlphaMode(tt, bt), jt || (this.depthCullingState.depthMask = dt), this._alphaMode[bt] = tt
      })
    }
  },
  41781: (tt, jt, bt) => {
    var dt = bt(41653),
      qt = bt(40187),
      Kt = bt(41665),
      Wt = bt(41786),
      Dt = bt(41762);
    class Qt extends Wt.c {
      setDepthStencilTexture(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(tt, jt), !tt) return;
        const bt = this._engine,
          dt = this._context,
          qt = tt._hardwareTexture;
        if (qt && tt._autoMSAAManagement && this._MSAAFramebuffer) {
          const jt = bt._currentFramebuffer;
          bt._bindUnboundFramebuffer(this._MSAAFramebuffer), dt.framebufferRenderbuffer(dt.FRAMEBUFFER, (0, Dt.e)(tt.format) ? dt.DEPTH_STENCIL_ATTACHMENT : dt.DEPTH_ATTACHMENT, dt.RENDERBUFFER, qt.getMSAARenderBuffer()), bt._bindUnboundFramebuffer(jt)
        }
      }
      constructor(tt, jt, bt, dt, qt) {
        super(tt, jt, bt, dt), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = qt
      }
      _cloneRenderTargetWrapper() {
        let tt;
        return this._colorTextureArray && this._depthStencilTextureArray ? (tt = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), tt.texture.isReady = !0) : tt = super._cloneRenderTargetWrapper(), tt
      }
      _swapRenderTargetWrapper(tt) {
        super._swapRenderTargetWrapper(tt), tt._framebuffer = this._framebuffer, tt._depthStencilBuffer = this._depthStencilBuffer, tt._MSAAFramebuffer = this._MSAAFramebuffer, tt._colorTextureArray = this._colorTextureArray, tt._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Kt = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const tt = this._engine,
            jt = tt._currentFramebuffer,
            bt = this._context;
          tt._bindUnboundFramebuffer(this._framebuffer), bt.framebufferRenderbuffer(bt.FRAMEBUFFER, bt.DEPTH_STENCIL_ATTACHMENT, bt.RENDERBUFFER, null), bt.framebufferRenderbuffer(bt.FRAMEBUFFER, bt.DEPTH_ATTACHMENT, bt.RENDERBUFFER, null), bt.framebufferRenderbuffer(bt.FRAMEBUFFER, bt.STENCIL_ATTACHMENT, bt.RENDERBUFFER, null), tt._bindUnboundFramebuffer(jt), bt.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(tt, jt, bt, dt, qt, Kt)
      }
      shareDepth(tt) {
        super.shareDepth(tt);
        const jt = this._context,
          bt = this._depthStencilBuffer,
          dt = tt._MSAAFramebuffer || tt._framebuffer,
          qt = this._engine;
        tt._depthStencilBuffer && tt._depthStencilBuffer !== bt && jt.deleteRenderbuffer(tt._depthStencilBuffer), tt._depthStencilBuffer = bt;
        const Kt = tt._generateStencilBuffer ? jt.DEPTH_STENCIL_ATTACHMENT : jt.DEPTH_ATTACHMENT;
        qt._bindUnboundFramebuffer(dt), jt.framebufferRenderbuffer(jt.FRAMEBUFFER, Kt, jt.RENDERBUFFER, bt), qt._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const qt = tt._hardwareTexture;
        if (!qt) return;
        const Kt = this._framebuffer,
          Wt = this._engine,
          Dt = Wt._currentFramebuffer;
        let Qt;
        if (Wt._bindUnboundFramebuffer(Kt), Wt.WT > 1) {
          const Kt = this._context;
          Qt = Kt["COLOR_ATTACHMENT" + jt], tt.is2DArray || tt.is3D ? (bt = bt ?? this.layerIndices?.[jt] ?? 0, Kt.framebufferTextureLayer(Kt.FRAMEBUFFER, Qt, qt.underlyingResource, dt, bt)) : tt.isCube ? (bt = bt ?? this.faceIndices?.[jt] ?? 0, Kt.framebufferTexture2D(Kt.FRAMEBUFFER, Qt, Kt.TEXTURE_CUBE_MAP_POSITIVE_X + bt, qt.underlyingResource, dt)) : Kt.framebufferTexture2D(Kt.FRAMEBUFFER, Qt, Kt.TEXTURE_2D, qt.underlyingResource, dt)
        } else {
          const tt = this._context;
          Qt = tt["COLOR_ATTACHMENT" + jt + "_WEBGL"];
          const Kt = void 0 !== bt ? tt.TEXTURE_CUBE_MAP_POSITIVE_X + bt : tt.TEXTURE_2D;
          tt.framebufferTexture2D(tt.FRAMEBUFFER, Qt, Kt, qt.underlyingResource, dt)
        }
        if (tt._autoMSAAManagement && this._MSAAFramebuffer) {
          const tt = this._context;
          Wt._bindUnboundFramebuffer(this._MSAAFramebuffer), tt.framebufferRenderbuffer(tt.FRAMEBUFFER, Qt, tt.RENDERBUFFER, qt.getMSAARenderBuffer())
        }
        Wt._bindUnboundFramebuffer(Dt)
      }
      setTexture(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(tt, jt, bt), this._bindTextureRenderTarget(tt, jt)
      }
      setLayerAndFaceIndices(tt, jt) {
        if (super.setLayerAndFaceIndices(tt, jt), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const bt = this._attachments?.length ?? this.textures.length;
        for (let dt = 0; dt < bt; dt++) {
          const tt = this.textures[dt];
          tt && (tt.is2DArray || tt.is3D ? this._bindTextureRenderTarget(tt, dt, this.layerIndices[dt]) : tt.isCube ? this._bindTextureRenderTarget(tt, dt, this.faceIndices[dt]) : this._bindTextureRenderTarget(tt, dt))
        }
      }
      setLayerAndFaceIndex() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(tt, jt, bt), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const dt = this.textures[tt];
        dt.is2DArray || dt.is3D ? this._bindTextureRenderTarget(this.textures[tt], tt, this.layerIndices[tt]) : dt.isCube && this._bindTextureRenderTarget(this.textures[tt], tt, this.faceIndices[tt])
      }
      resolveMSAATextures() {
        const tt = this._engine,
          jt = tt._currentFramebuffer;
        tt._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), tt._bindUnboundFramebuffer(jt)
      }
      dispose() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const jt = this._context;
        tt || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (jt.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (jt.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (jt.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(tt)
      }
    }
    let Ct = !1;
    Ct || (Ct = !0, Kt.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(tt, jt, bt) {
      const dt = new Qt(tt, jt, bt, this, this._gl);
      return this._renderTargetWrapperCache.push(dt), dt
    }, Kt.ThinEngine.prototype.createRenderTargetTexture = function(tt, jt) {
      const bt = this._createHardwareRenderTargetWrapper(!1, !1, tt);
      let dt, qt, Kt = !0,
        Wt = !1,
        Dt = !1,
        Qt = 1;
      void 0 !== jt && "object" === typeof jt && (Kt = jt.generateDepthBuffer ?? !0, Wt = !!jt.generateStencilBuffer, Dt = !!jt.noColorAttachment, dt = jt.colorAttachment, Qt = jt.samples ?? 1, qt = jt.label);
      const Ct = dt || (Dt ? null : this._createInternalTexture(tt, jt, !0, 5)),
        Jt = tt.width || tt,
        Vt = tt.height || tt,
        pt = this._currentFramebuffer,
        It = this._gl,
        Tt = It.createFramebuffer();
      if (this._bindUnboundFramebuffer(Tt), bt._depthStencilBuffer = this._setupFramebufferDepthAttachments(Wt, Kt, Jt, Vt), !Ct || Ct.is2DArray || Ct.is3D || It.framebufferTexture2D(It.FRAMEBUFFER, It.COLOR_ATTACHMENT0, It.TEXTURE_2D, Ct._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(pt), bt.label = qt ?? "RenderTargetWrapper", bt._framebuffer = Tt, bt._generateDepthBuffer = Kt, bt._generateStencilBuffer = Wt, bt.setTextures(Ct), dt) {
        if (bt._samples = dt.samples, dt.samples > 1) {
          const tt = dt._hardwareTexture.getMSAARenderBuffer(0);
          bt._MSAAFramebuffer = It.createFramebuffer(), this._bindUnboundFramebuffer(bt._MSAAFramebuffer), It.framebufferRenderbuffer(It.FRAMEBUFFER, It.COLOR_ATTACHMENT0, It.RENDERBUFFER, tt), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(bt, Qt);
      return bt
    }, Kt.ThinEngine.prototype._createDepthStencilTexture = function(tt, jt, bt) {
      const Kt = this._gl,
        Wt = tt.layers || 0,
        Qt = tt.depth || 0;
      let Ct = Kt.TEXTURE_2D;
      0 !== Wt ? Ct = Kt.TEXTURE_2D_ARRAY : 0 !== Qt && (Ct = Kt.TEXTURE_3D);
      const Jt = new dt.d(this, 12);
      if (Jt.label = jt.label, !this._caps.depthTextureExtension) return qt.d.Error("Depth texture is not supported by your browser or hardware."), Jt;
      const Vt = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...jt
      };
      if (this._bindTextureDirectly(Ct, Jt, !0), this._setupDepthStencilTexture(Jt, tt, 0 !== Vt.comparisonFunction && Vt.bilinearFiltering, Vt.comparisonFunction, Vt.samples), void 0 !== Vt.depthTextureFormat) {
        if (15 !== Vt.depthTextureFormat && 16 !== Vt.depthTextureFormat && 17 !== Vt.depthTextureFormat && 13 !== Vt.depthTextureFormat && 14 !== Vt.depthTextureFormat && 18 !== Vt.depthTextureFormat) return qt.d.Error(`Depth texture ${Vt.depthTextureFormat} format is not supported.`), Jt;
        Jt.format = Vt.depthTextureFormat
      } else Jt.format = Vt.generateStencil ? 13 : 16;
      const pt = (0, Dt.e)(Jt.format),
        It = this._getWebGLTextureTypeFromDepthTextureFormat(Jt.format),
        Tt = pt ? Kt.DEPTH_STENCIL : Kt.DEPTH_COMPONENT,
        nt = this._getInternalFormatFromDepthTextureFormat(Jt.format, !0, pt);
      return Jt.is2DArray ? Kt.texImage3D(Ct, 0, nt, Jt.width, Jt.height, Wt, 0, Tt, It, null) : Jt.is3D ? Kt.texImage3D(Ct, 0, nt, Jt.width, Jt.height, Qt, 0, Tt, It, null) : Kt.texImage2D(Ct, 0, nt, Jt.width, Jt.height, 0, Tt, It, null), this._bindTextureDirectly(Ct, null), this._internalTexturesCache.push(Jt), bt._depthStencilBuffer && (Kt.deleteRenderbuffer(bt._depthStencilBuffer), bt._depthStencilBuffer = null), this._bindUnboundFramebuffer(bt._MSAAFramebuffer ?? bt._framebuffer), bt._generateStencilBuffer = pt, bt._depthStencilTextureWithStencil = pt, bt._depthStencilBuffer = this._setupFramebufferDepthAttachments(bt._generateStencilBuffer, bt._generateDepthBuffer, bt.width, bt.height, bt.samples, Jt.format), this._bindUnboundFramebuffer(null), Jt
    }, Kt.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(tt, jt) {
      if (this.WT < 2 || !tt) return 1;
      if (tt.samples === jt) return jt;
      const bt = this._gl;
      jt = Math.min(jt, this.getCaps().maxMSAASamples), tt._depthStencilBuffer && (bt.deleteRenderbuffer(tt._depthStencilBuffer), tt._depthStencilBuffer = null), tt._MSAAFramebuffer && (bt.deleteFramebuffer(tt._MSAAFramebuffer), tt._MSAAFramebuffer = null);
      const dt = tt.texture?._hardwareTexture;
      if (dt?.releaseMSAARenderBuffers(), tt.texture && jt > 1 && "function" === typeof bt.renderbufferStorageMultisample) {
        const qt = bt.createFramebuffer();
        if (!qt) throw new Error("Unable to create multi sampled framebuffer");
        tt._MSAAFramebuffer = qt, this._bindUnboundFramebuffer(tt._MSAAFramebuffer);
        const Kt = this._createRenderBuffer(tt.texture.width, tt.texture.height, jt, -1, this._getRGBABufferInternalSizedFormat(tt.texture.type, tt.texture.format, tt.texture._useSRGBBuffer), bt.COLOR_ATTACHMENT0, !1);
        if (!Kt) throw new Error("Unable to create multi sampled framebuffer");
        dt?.addMSAARenderBuffer(Kt)
      }
      this._bindUnboundFramebuffer(tt._MSAAFramebuffer ?? tt._framebuffer), tt.texture && (tt.texture.samples = jt), tt._samples = jt;
      const qt = tt._depthStencilTexture ? tt._depthStencilTexture.format : void 0;
      return tt._depthStencilBuffer = this._setupFramebufferDepthAttachments(tt._generateStencilBuffer, tt._generateDepthBuffer, tt.width, tt.height, jt, qt), this._bindUnboundFramebuffer(null), jt
    }, Kt.ThinEngine.prototype._setupDepthStencilTexture = function(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const Kt = jt.width ?? jt,
        Wt = jt.height ?? jt,
        Dt = jt.layers || 0,
        Qt = jt.depth || 0;
      tt.baseWidth = Kt, tt.baseHeight = Wt, tt.width = Kt, tt.height = Wt, tt.is2DArray = Dt > 0, tt.depth = Dt || Qt, tt.isReady = !0, tt.samples = qt, tt.generateMipMaps = !1, tt.samplingMode = bt ? 2 : 1, tt.type = 0, tt._comparisonFunction = dt;
      const Ct = this._gl,
        Jt = this._getTextureTarget(tt),
        Vt = this._getSamplingParameters(tt.samplingMode, !1);
      Ct.texParameteri(Jt, Ct.TEXTURE_MAG_FILTER, Vt.mag), Ct.texParameteri(Jt, Ct.TEXTURE_MIN_FILTER, Vt.min), Ct.texParameteri(Jt, Ct.TEXTURE_WRAP_S, Ct.CLAMP_TO_EDGE), Ct.texParameteri(Jt, Ct.TEXTURE_WRAP_T, Ct.CLAMP_TO_EDGE), this.WT > 1 && (0 === dt ? (Ct.texParameteri(Jt, Ct.TEXTURE_COMPARE_FUNC, 515), Ct.texParameteri(Jt, Ct.TEXTURE_COMPARE_MODE, Ct.NONE)) : (Ct.texParameteri(Jt, Ct.TEXTURE_COMPARE_FUNC, dt), Ct.texParameteri(Jt, Ct.TEXTURE_COMPARE_MODE, Ct.COMPARE_REF_TO_TEXTURE)))
    })
  },
  41641: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.d
    });
    var dt = bt(41646);
    (0, bt(41775).d)();
    var qt = bt(41665);
    let Kt = !1;
    ! function() {
      if (Kt) return;
      Kt = !0;
      const tt = new WeakMap,
        jt = new WeakMap,
        bt = new WeakMap,
        dt = new WeakMap;
      qt.ThinEngine.prototype.getAlphaToCoverage = function() {
        return tt.get(this) ?? !1
      }, qt.ThinEngine.prototype.setAlphaToCoverage = function(bt) {
        (tt.get(this) !== bt || this._gl && jt.get(this) !== this._gl) && (tt.set(this, bt), this._gl && (bt ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), jt.set(this, this._gl)))
      }, Object.defineProperty(qt.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (dt.get(this) !== this._gl && (bt.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), dt.set(this, this._gl)), bt.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var Wt = bt(41653),
      Dt = bt(40187),
      Qt = bt(41754);
    let Ct = !1;
    ! function() {
      function tt(tt, jt, bt, dt) {
        let qt, Kt = 1;
        1 === dt ? qt = new Float32Array(jt * bt * 4) : 2 === dt ? (qt = new Uint16Array(jt * bt * 4), Kt = 15360) : qt = 7 === dt ? new Uint32Array(jt * bt * 4) : new Uint8Array(jt * bt * 4);
        for (let Wt = 0; Wt < jt; Wt++)
          for (let dt = 0; dt < bt; dt++) {
            const bt = 3 * (dt * jt + Wt),
              Dt = 4 * (dt * jt + Wt);
            qt[Dt + 0] = tt[bt + 0], qt[Dt + 1] = tt[bt + 1], qt[Dt + 2] = tt[bt + 2], qt[Dt + 3] = Kt
          }
        return qt
      }

      function jt(tt) {
        return function(jt, bt, dt, qt, Kt, Dt, Qt, Ct) {
          let Jt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Vt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const pt = tt ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            It = tt ? 10 : 11,
            Tt = new Wt.d(this, It);
          Tt.baseWidth = bt, Tt.baseHeight = dt, Tt.baseDepth = qt, Tt.width = bt, Tt.height = dt, Tt.depth = qt, Tt.format = Kt, Tt.type = Vt, Tt.generateMipMaps = Dt, Tt.samplingMode = Ct, tt ? Tt.is3D = !0 : Tt.is2DArray = !0, this._doNotHandleContextLost || (Tt._bufferView = jt), tt ? this.updateRawTexture3D(Tt, jt, Kt, Qt, Jt, Vt) : this.updateRawTexture2DArray(Tt, jt, Kt, Qt, Jt, Vt), this._bindTextureDirectly(pt, Tt, !0);
          const nt = this._getSamplingParameters(Ct, Dt);
          return this._gl.texParameteri(pt, this._gl.TEXTURE_MAG_FILTER, nt.mag), this._gl.texParameteri(pt, this._gl.TEXTURE_MIN_FILTER, nt.min), Dt && this._gl.generateMipmap(pt), this._bindTextureDirectly(pt, null), this._internalTexturesCache.push(Tt), Tt
        }
      }

      function bt(tt) {
        return function(jt, bt, dt, qt) {
          let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Dt = tt ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            Qt = this._getWebGLTextureType(Wt),
            Ct = this._getInternalFormat(dt),
            Jt = this._getRGBABufferInternalSizedFormat(Wt, dt);
          this._bindTextureDirectly(Dt, jt, !0), this._unpackFlipY(void 0 === qt || !!qt), this._doNotHandleContextLost || (jt._bufferView = bt, jt.format = dt, jt.invertY = qt, jt._compression = Kt), jt.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Kt && bt ? this._gl.compressedTexImage3D(Dt, 0, this.getCaps().s3tc[Kt], jt.width, jt.height, jt.depth, 0, bt) : this._gl.texImage3D(Dt, 0, Jt, jt.width, jt.height, jt.depth, 0, Ct, Qt, bt), jt.generateMipMaps && this._gl.generateMipmap(Dt), this._bindTextureDirectly(Dt, null), jt.isReady = !0
        }
      }
      Ct || (Ct = !0, qt.ThinEngine.prototype.updateRawTexture = function(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!tt) return;
        const Dt = this._getRGBABufferInternalSizedFormat(Kt, bt, Wt),
          Qt = this._getInternalFormat(bt),
          Ct = this._getWebGLTextureType(Kt);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, tt, !0), this._unpackFlipY(void 0 === dt || !!dt), this._doNotHandleContextLost || (tt._bufferView = jt, tt.format = bt, tt.type = Kt, tt.invertY = dt, tt._compression = qt), tt.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), qt && jt ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[qt], tt.width, tt.height, 0, jt) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, Dt, tt.width, tt.height, 0, Qt, Ct, jt), tt.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), tt.isReady = !0
      }, qt.ThinEngine.prototype.createRawTexture = function(tt, jt, bt, dt, qt, Kt, Dt) {
        let Qt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Ct = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Jt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Vt = new Wt.d(this, 3);
        Vt.baseWidth = jt, Vt.baseHeight = bt, Vt.width = jt, Vt.height = bt, Vt.format = dt, Vt.generateMipMaps = qt, Vt.samplingMode = Dt, Vt.invertY = Kt, Vt._compression = Qt, Vt.type = Ct, Vt._useSRGBBuffer = this._getUseSRGBBuffer(Jt, !qt), this._doNotHandleContextLost || (Vt._bufferView = tt), this.updateRawTexture(Vt, tt, dt, Kt, Qt, Ct, Vt._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, Vt, !0);
        const pt = this._getSamplingParameters(Dt, qt);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, pt.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, pt.min), qt && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(Vt), Vt
      }, qt.ThinEngine.prototype.createRawCubeTexture = function(tt, jt, bt, dt, qt, Kt, Ct) {
        let Jt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const Vt = this._gl,
          pt = new Wt.d(this, 8);
        pt.isCube = !0, pt.format = bt, pt.type = dt, this._doNotHandleContextLost || (pt._bufferViewArray = tt);
        const It = this._getWebGLTextureType(dt);
        let Tt = this._getInternalFormat(bt);
        Tt === Vt.RGB && (Tt = Vt.RGBA), It !== Vt.FLOAT || this._caps.textureFloatLinearFiltering ? It !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? It !== Vt.FLOAT || this._caps.textureFloatRender ? It !== Vt.HALF_FLOAT || this._caps.colorBufferFloat || (qt = !1, Dt.d.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (qt = !1, Dt.d.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (qt = !1, Ct = 1, Dt.d.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (qt = !1, Ct = 1, Dt.d.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const nt = jt,
          ot = nt;
        pt.width = nt, pt.height = ot, pt.invertY = Kt, pt._compression = Jt;
        if (!this.needPOTTextures || (0, Qt.i)(pt.width) && (0, Qt.i)(pt.height) || (qt = !1), tt) this.updateRawCubeTexture(pt, tt, bt, dt, Kt, Jt);
        else {
          const tt = this._getRGBABufferInternalSizedFormat(dt),
            jt = 0;
          this._bindTextureDirectly(Vt.TEXTURE_CUBE_MAP, pt, !0);
          for (let bt = 0; bt < 6; bt++) Jt ? Vt.compressedTexImage2D(Vt.TEXTURE_CUBE_MAP_POSITIVE_X + bt, jt, this.getCaps().s3tc[Jt], pt.width, pt.height, 0, void 0) : Vt.texImage2D(Vt.TEXTURE_CUBE_MAP_POSITIVE_X + bt, jt, tt, pt.width, pt.height, 0, Tt, It, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, pt, !0), tt && qt && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const rt = this._getSamplingParameters(Ct, qt);
        return Vt.texParameteri(Vt.TEXTURE_CUBE_MAP, Vt.TEXTURE_MAG_FILTER, rt.mag), Vt.texParameteri(Vt.TEXTURE_CUBE_MAP, Vt.TEXTURE_MIN_FILTER, rt.min), Vt.texParameteri(Vt.TEXTURE_CUBE_MAP, Vt.TEXTURE_WRAP_S, Vt.CLAMP_TO_EDGE), Vt.texParameteri(Vt.TEXTURE_CUBE_MAP, Vt.TEXTURE_WRAP_T, Vt.CLAMP_TO_EDGE), this._bindTextureDirectly(Vt.TEXTURE_CUBE_MAP, null), pt.generateMipMaps = qt, pt.samplingMode = Ct, pt.isReady = !0, pt
      }, qt.ThinEngine.prototype.updateRawCubeTexture = function(jt, bt, dt, qt, Kt) {
        let Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Dt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        jt._bufferViewArray = bt, jt.format = dt, jt.type = qt, jt.invertY = Kt, jt._compression = Wt;
        const Ct = this._gl,
          Jt = this._getWebGLTextureType(qt);
        let Vt = this._getInternalFormat(dt);
        const pt = this._getRGBABufferInternalSizedFormat(qt);
        let It = !1;
        Vt === Ct.RGB && (Vt = Ct.RGBA, It = !0), this._bindTextureDirectly(Ct.TEXTURE_CUBE_MAP, jt, !0), this._unpackFlipY(void 0 === Kt || !!Kt), jt.width % 4 !== 0 && Ct.pixelStorei(Ct.UNPACK_ALIGNMENT, 1);
        for (let Qt = 0; Qt < 6; Qt++) {
          let dt = bt[Qt];
          Wt ? Ct.compressedTexImage2D(Ct.TEXTURE_CUBE_MAP_POSITIVE_X + Qt, Dt, this.getCaps().s3tc[Wt], jt.width, jt.height, 0, dt) : (It && (dt = tt(dt, jt.width, jt.height, qt)), Ct.texImage2D(Ct.TEXTURE_CUBE_MAP_POSITIVE_X + Qt, Dt, pt, jt.width, jt.height, 0, Vt, Jt, dt))
        }(!this.needPOTTextures || (0, Qt.i)(jt.width) && (0, Qt.i)(jt.height)) && jt.generateMipMaps && 0 === Dt && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), jt.isReady = !0
      }, qt.ThinEngine.prototype.createRawCubeTextureFromUrl = function(jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        let Ct = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Jt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Vt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          pt = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const It = this._gl,
          Tt = this.createRawCubeTexture(null, dt, qt, Kt, !Wt, pt, Vt, null);
        bt?.addPendingData(Tt), Tt.url = jt, Tt.isReady = !1, this._internalTexturesCache.push(Tt);
        const nt = (tt, jt) => {
            bt?.removePendingData(Tt), Jt && Jt(tt ? tt.status + " " + tt.statusText : "Failed to parse texture data", jt)
          },
          ot = async jt => {
            if (!Tt._hardwareTexture) return;
            const dt = Dt(jt);
            if (!dt) return;
            const Wt = dt instanceof Promise ? await dt : dt,
              Jt = Tt.width;
            if (Qt) {
              const jt = this._getWebGLTextureType(Kt);
              let bt = this._getInternalFormat(qt);
              const dt = this._getRGBABufferInternalSizedFormat(Kt);
              let Dt = !1;
              bt === It.RGB && (bt = It.RGBA, Dt = !0), this._bindTextureDirectly(It.TEXTURE_CUBE_MAP, Tt, !0), this._unpackFlipY(!1);
              const Ct = Qt(Wt);
              for (let qt = 0; qt < Ct.length; qt++) {
                const Wt = Jt >> qt;
                for (let Qt = 0; Qt < 6; Qt++) {
                  let Jt = Ct[qt][Qt];
                  Dt && (Jt = tt(Jt, Wt, Wt, Kt)), It.texImage2D(Qt, qt, dt, Wt, Wt, 0, bt, jt, Jt)
                }
              }
              this._bindTextureDirectly(It.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(Tt, Wt, qt, Kt, pt);
            Tt.isReady = !0, bt?.removePendingData(Tt), Tt.onLoadedObservable.notifyObservers(Tt), Tt.onLoadedObservable.clear(), Ct && Ct()
          };
        return this._loadFile(jt, (tt => {
          ot(tt).catch((tt => {
            nt(void 0, tt)
          }))
        }), void 0, bt?.offlineProvider, !0, nt), Tt
      }, qt.ThinEngine.prototype.createRawTexture2DArray = jt(!1), qt.ThinEngine.prototype.createRawTexture3D = jt(!0), qt.ThinEngine.prototype.updateRawTexture2DArray = bt(!1), qt.ThinEngine.prototype.updateRawTexture3D = bt(!0))
    }();
    var Jt = bt(41702);
    let Vt = !1;
    Vt || (Vt = !0, qt.ThinEngine.prototype._readTexturePixelsSync = function(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Wt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Qt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        Ct = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const Vt = this._gl;
      if (!Vt) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const tt = Vt.createFramebuffer();
        if (!tt) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = tt
      }
      Vt.bindFramebuffer(Vt.FRAMEBUFFER, this._dummyFramebuffer), dt > -1 && (tt.is2DArray || tt.is3D) ? Vt.framebufferTextureLayer(Vt.FRAMEBUFFER, Vt.COLOR_ATTACHMENT0, tt._hardwareTexture?.underlyingResource, qt, dt) : dt > -1 ? Vt.framebufferTexture2D(Vt.FRAMEBUFFER, Vt.COLOR_ATTACHMENT0, Vt.TEXTURE_CUBE_MAP_POSITIVE_X + dt, tt._hardwareTexture?.underlyingResource, qt) : Vt.framebufferTexture2D(Vt.FRAMEBUFFER, Vt.COLOR_ATTACHMENT0, Vt.TEXTURE_2D, tt._hardwareTexture?.underlyingResource, qt);
      let pt = void 0 !== tt.type ? this._getWebGLTextureType(tt.type) : Vt.UNSIGNED_BYTE;
      return Dt ? Kt || (Kt = (0, Jt.o)(tt.type, 4 * jt * bt)) : pt === Vt.UNSIGNED_BYTE ? (Kt || (Kt = new Uint8Array(4 * jt * bt)), pt = Vt.UNSIGNED_BYTE) : (Kt || (Kt = new Float32Array(4 * jt * bt)), pt = Vt.FLOAT), Wt && this.flushFramebuffer(), Vt.readPixels(Qt, Ct, jt, bt, Vt.RGBA, pt, Kt), Vt.bindFramebuffer(Vt.FRAMEBUFFER, this._currentFramebuffer), Kt
    }, qt.ThinEngine.prototype._readTexturePixels = function(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Wt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Qt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        Ct = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct))
    }), (0, bt(41777).e)();
    let pt = !1;
    pt || (pt = !0, qt.ThinEngine.prototype._createDepthStencilCubeTexture = function(tt, jt) {
      const bt = new Wt.d(this, 12);
      if (bt.isCube = !0, 1 === this.WT) return Dt.d.Error("Depth cube texture is not supported by WebGL 1."), bt;
      const dt = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...jt
        },
        qt = this._gl;
      this._bindTextureDirectly(qt.TEXTURE_CUBE_MAP, bt, !0), this._setupDepthStencilTexture(bt, tt, dt.bilinearFiltering, dt.comparisonFunction);
      for (let Kt = 0; Kt < 6; Kt++) dt.generateStencil ? qt.texImage2D(qt.TEXTURE_CUBE_MAP_POSITIVE_X + Kt, 0, qt.DEPTH24_STENCIL8, tt, tt, 0, qt.DEPTH_STENCIL, qt.UNSIGNED_INT_24_8, null) : qt.texImage2D(qt.TEXTURE_CUBE_MAP_POSITIVE_X + Kt, 0, qt.DEPTH_COMPONENT24, tt, tt, 0, qt.DEPTH_COMPONENT, qt.UNSIGNED_INT, null);
      return this._bindTextureDirectly(qt.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(bt), bt
    }, qt.ThinEngine.prototype._setCubeMapTextureParams = function(tt, jt, bt) {
      const dt = this._gl;
      dt.texParameteri(dt.TEXTURE_CUBE_MAP, dt.TEXTURE_MAG_FILTER, dt.LINEAR), dt.texParameteri(dt.TEXTURE_CUBE_MAP, dt.TEXTURE_MIN_FILTER, jt ? dt.LINEAR_MIPMAP_LINEAR : dt.LINEAR), dt.texParameteri(dt.TEXTURE_CUBE_MAP, dt.TEXTURE_WRAP_S, dt.CLAMP_TO_EDGE), dt.texParameteri(dt.TEXTURE_CUBE_MAP, dt.TEXTURE_WRAP_T, dt.CLAMP_TO_EDGE), tt.samplingMode = jt ? 3 : 2, jt && this.getCaps().textureMaxLevel && void 0 !== bt && bt > 0 && (dt.texParameteri(dt.TEXTURE_CUBE_MAP, dt.TEXTURE_MAX_LEVEL, bt), tt._maxLodLevel = bt), this._bindTextureDirectly(dt.TEXTURE_CUBE_MAP, null)
    }, qt.ThinEngine.prototype.createCubeTexture = function(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Wt = arguments.length > 6 ? arguments[6] : void 0,
        Ct = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Jt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Vt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        pt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        It = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        Tt = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        nt = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const ot = this._gl;
      return this.createCubeTextureBase(tt, jt, bt, !!dt, qt, Kt, Wt, Ct, Jt, Vt, pt, It, (tt => this._bindTextureDirectly(ot.TEXTURE_CUBE_MAP, tt, !0)), ((tt, jt) => {
        const bt = this.needPOTTextures ? (0, Qt.e)(jt[0].width, this._caps.maxCubemapTextureSize) : jt[0].width,
          Kt = bt,
          Ct = [ot.TEXTURE_CUBE_MAP_POSITIVE_X, ot.TEXTURE_CUBE_MAP_POSITIVE_Y, ot.TEXTURE_CUBE_MAP_POSITIVE_Z, ot.TEXTURE_CUBE_MAP_NEGATIVE_X, ot.TEXTURE_CUBE_MAP_NEGATIVE_Y, ot.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(ot.TEXTURE_CUBE_MAP, tt, !0), this._unpackFlipY(!1);
        const Jt = Wt ? this._getInternalFormat(Wt, tt._useSRGBBuffer) : tt._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : ot.RGBA;
        let Vt = Wt ? this._getInternalFormat(Wt) : ot.RGBA;
        tt._useSRGBBuffer && 1 === this.WT && (Vt = Jt);
        for (let dt = 0; dt < Ct.length; dt++)
          if (jt[dt].width !== bt || jt[dt].height !== Kt) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Dt.d.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = bt, this._workingCanvas.height = Kt, this._workingContext.drawImage(jt[dt], 0, 0, jt[dt].width, jt[dt].height, 0, 0, bt, Kt), ot.texImage2D(Ct[dt], 0, Jt, Vt, ot.UNSIGNED_BYTE, this._workingCanvas)
          } else ot.texImage2D(Ct[dt], 0, Jt, Vt, ot.UNSIGNED_BYTE, jt[dt]);
        dt || ot.generateMipmap(ot.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(tt, !dt), tt.width = bt, tt.height = Kt, tt.isReady = !0, Wt && (tt.format = Wt), tt.onLoadedObservable.notifyObservers(tt), tt.onLoadedObservable.clear(), qt && qt()
      }), !!Tt, nt)
    }, qt.ThinEngine.prototype.generateMipMapsForCubemap = function(tt) {
      let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (tt.generateMipMaps) {
        const bt = this._gl;
        this._bindTextureDirectly(bt.TEXTURE_CUBE_MAP, tt, !0), bt.generateMipmap(bt.TEXTURE_CUBE_MAP), jt && this._bindTextureDirectly(bt.TEXTURE_CUBE_MAP, null)
      }
    });
    bt(41781);
    let It = !1;
    It || (It = !0, qt.ThinEngine.prototype.setDepthStencilTexture = function(tt, jt, bt, dt) {
      void 0 !== tt && (jt && (this._boundUniforms[tt] = jt), bt && bt.depthStencilTexture ? this._setTexture(tt, bt, !1, !0, dt) : this._setTexture(tt, null, void 0, void 0, dt))
    });
    let Tt = !1;
    Tt || (Tt = !0, qt.ThinEngine.prototype.createRenderTargetCubeTexture = function(tt, jt) {
      const bt = this._createHardwareRenderTargetWrapper(!1, !0, tt),
        dt = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...jt
        };
      dt.generateStencilBuffer = dt.generateDepthBuffer && dt.generateStencilBuffer, (1 !== dt.type || this._caps.textureFloatLinearFiltering) && (2 !== dt.type || this._caps.textureHalfFloatLinearFiltering) || (dt.samplingMode = 1);
      const qt = this._gl,
        Kt = new Wt.d(this, 5);
      this._bindTextureDirectly(qt.TEXTURE_CUBE_MAP, Kt, !0);
      const Qt = this._getSamplingParameters(dt.samplingMode, dt.generateMipMaps);
      1 !== dt.type || this._caps.textureFloat || (dt.type = 0, Dt.d.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), qt.texParameteri(qt.TEXTURE_CUBE_MAP, qt.TEXTURE_MAG_FILTER, Qt.mag), qt.texParameteri(qt.TEXTURE_CUBE_MAP, qt.TEXTURE_MIN_FILTER, Qt.min), qt.texParameteri(qt.TEXTURE_CUBE_MAP, qt.TEXTURE_WRAP_S, qt.CLAMP_TO_EDGE), qt.texParameteri(qt.TEXTURE_CUBE_MAP, qt.TEXTURE_WRAP_T, qt.CLAMP_TO_EDGE);
      for (let Wt = 0; Wt < 6; Wt++) qt.texImage2D(qt.TEXTURE_CUBE_MAP_POSITIVE_X + Wt, 0, this._getRGBABufferInternalSizedFormat(dt.type, dt.format), tt, tt, 0, this._getInternalFormat(dt.format), this._getWebGLTextureType(dt.type), null);
      const Ct = qt.createFramebuffer();
      return this._bindUnboundFramebuffer(Ct), bt._depthStencilBuffer = this._setupFramebufferDepthAttachments(dt.generateStencilBuffer, dt.generateDepthBuffer, tt, tt), dt.generateMipMaps && qt.generateMipmap(qt.TEXTURE_CUBE_MAP), this._bindTextureDirectly(qt.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), bt._framebuffer = Ct, bt._generateDepthBuffer = dt.generateDepthBuffer, bt._generateStencilBuffer = dt.generateStencilBuffer, Kt.width = tt, Kt.height = tt, Kt.isReady = !0, Kt.isCube = !0, Kt.samples = 1, Kt.generateMipMaps = dt.generateMipMaps, Kt.samplingMode = dt.samplingMode, Kt.type = dt.type, Kt.format = dt.format, this._internalTexturesCache.push(Kt), bt.setTextures(Kt), bt
    });
    var nt = bt(41792),
      ot = bt(41796);
    let rt = !1;
    rt || (rt = !0, qt.ThinEngine.prototype.createPrefilteredCubeTexture = function(tt, jt, dt, qt) {
      let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Qt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ct = arguments.length > 6 ? arguments[6] : void 0,
        Jt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Vt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        pt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(tt, jt, null, !1, (async tt => {
        if (!tt) return void(Kt && Kt(null));
        const Qt = tt.texture;
        if (Vt ? tt.info.sphericalPolynomial && (Qt._sphericalPolynomial = tt.info.sphericalPolynomial) : Qt._sphericalPolynomial = Qt._sphericalPolynomial ?? new nt.i, Qt._source = 9, this.getCaps().textureLOD) return void(Kt && Kt(Qt));
        const Ct = this._gl,
          Jt = tt.width;
        if (!Jt) return;
        const {
          DDSTools: pt
        } = await bt.e(625).then((() => bt(54147))), It = [];
        for (let bt = 0; bt < 3; bt++) {
          const Kt = 1 - bt / 2,
            Vt = qt,
            Tt = Math.log2(Jt) * dt + qt,
            nt = Vt + (Tt - Vt) * Kt,
            rt = Math.round(Math.min(Math.max(nt, 0), Tt)),
            it = new Wt.d(this, 2);
          if (it.type = Qt.type, it.format = Qt.format, it.width = Math.pow(2, Math.max(Math.log2(Jt) - rt, 0)), it.height = it.width, it.isCube = !0, it._cachedWrapU = 0, it._cachedWrapV = 0, this._bindTextureDirectly(Ct.TEXTURE_CUBE_MAP, it, !0), it.samplingMode = 2, Ct.texParameteri(Ct.TEXTURE_CUBE_MAP, Ct.TEXTURE_MAG_FILTER, Ct.LINEAR), Ct.texParameteri(Ct.TEXTURE_CUBE_MAP, Ct.TEXTURE_MIN_FILTER, Ct.LINEAR), Ct.texParameteri(Ct.TEXTURE_CUBE_MAP, Ct.TEXTURE_WRAP_S, Ct.CLAMP_TO_EDGE), Ct.texParameteri(Ct.TEXTURE_CUBE_MAP, Ct.TEXTURE_WRAP_T, Ct.CLAMP_TO_EDGE), tt.isDDS) {
            const jt = tt.info,
              bt = tt.data;
            this._unpackFlipY(jt.isCompressed), pt.UploadDDSLevels(this, it, bt, jt, !0, 6, rt)
          } else Dt.d.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(Ct.TEXTURE_CUBE_MAP, null);
          const Rt = new ot.d(jt);
          Rt._isCube = !0, Rt._texture = it, it.isReady = !0, It.push(Rt)
        }
        Qt._lodTextureHigh = It[2], Qt._lodTextureMid = It[1], Qt._lodTextureLow = It[0], Kt && Kt(Qt)
      }), Qt, Ct, Jt, Vt, dt, qt, null, void 0, !1, pt)
    });
    var it = bt(41745);
    let Rt = !1;
    Rt || (Rt = !0, qt.ThinEngine.prototype.createUniformBuffer = function(tt, jt) {
      const bt = this._gl.createBuffer();
      if (!bt) throw new Error("Unable to create uniform buffer");
      const dt = new it.d(bt);
      return this.bindUniformBuffer(dt), tt instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, tt, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(tt), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), dt.references = 1, dt
    }, qt.ThinEngine.prototype.createDynamicUniformBuffer = function(tt, jt) {
      const bt = this._gl.createBuffer();
      if (!bt) throw new Error("Unable to create dynamic uniform buffer");
      const dt = new it.d(bt);
      return this.bindUniformBuffer(dt), tt instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, tt, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(tt), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), dt.references = 1, dt
    }, qt.ThinEngine.prototype.updateUniformBuffer = function(tt, jt, bt, dt) {
      this.bindUniformBuffer(tt), void 0 === bt && (bt = 0), void 0 === dt ? jt instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, bt, jt) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, bt, new Float32Array(jt)) : jt instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, jt.subarray(bt, bt + dt)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(jt).subarray(bt, bt + dt)), this.bindUniformBuffer(null)
    }, qt.ThinEngine.prototype.bindUniformBuffer = function(tt) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, tt ? tt.underlyingResource : null)
    }, qt.ThinEngine.prototype.bindUniformBufferBase = function(tt, jt, bt) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, jt, tt ? tt.underlyingResource : null)
    }, qt.ThinEngine.prototype.bindUniformBlock = function(tt, jt, bt) {
      const dt = tt.program,
        qt = this._gl.getUniformBlockIndex(dt, jt);
      4294967295 !== qt && this._gl.uniformBlockBinding(dt, qt, bt)
    });
    var zt = bt(41688),
      lt = bt(41720);
    let Bt = !1;
    Bt || (Bt = !0, lt.e.prototype.displayLoadingUI = function() {
      if (!(0, zt.k)()) return;
      const tt = this.loadingScreen;
      tt && tt.displayLoadingUI()
    }, lt.e.prototype.hideLoadingUI = function() {
      if (!(0, zt.k)()) return;
      const tt = this._loadingScreen;
      tt && tt.hideLoadingUI()
    }, Object.defineProperty(lt.e.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = lt.e.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(tt) {
        this._loadingScreen = tt
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(lt.e.prototype, "loadingUIText", {
      set: function(tt) {
        this.loadingScreen.loadingUIText = tt
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(lt.e.prototype, "loadingUIBackgroundColor", {
      set: function(tt) {
        this.loadingScreen.loadingUIBackgroundColor = tt
      },
      enumerable: !0,
      configurable: !0
    })), (0, bt(41770).c)();
    let Yt = !1;
    Yt || (Yt = !0, lt.e.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, lt.e.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, lt.e.prototype.setDepthFunction = function(tt) {
      this._depthCullingState.depthFunc = tt
    }, lt.e.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, lt.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, lt.e.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, lt.e.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, lt.e.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, lt.e.prototype.setDepthWrite = function(tt) {
      this._depthCullingState.depthMask = tt
    }, lt.e.prototype.setAlphaConstants = function(tt, jt, bt, dt) {
      this._alphaState.setAlphaBlendConstants(tt, jt, bt, dt)
    }, lt.e.prototype.getAlphaMode = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[tt]
    }, lt.e.prototype.getAlphaEquation = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[tt]
    });
    let Nt = !1;
    Nt || (Nt = !0, lt.e.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, lt.e.prototype.setStencilBuffer = function(tt) {
      this._stencilState.stencilTest = tt
    }, lt.e.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, lt.e.prototype.setStencilMask = function(tt) {
      this._stencilState.stencilMask = tt
    }, lt.e.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, lt.e.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, lt.e.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, lt.e.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, lt.e.prototype.setStencilFunction = function(tt) {
      this._stencilState.stencilFunc = tt
    }, lt.e.prototype.setStencilBackFunction = function(tt) {
      this._stencilState.stencilBackFunc = tt
    }, lt.e.prototype.setStencilFunctionReference = function(tt) {
      this._stencilState.stencilFuncRef = tt
    }, lt.e.prototype.setStencilFunctionMask = function(tt) {
      this._stencilState.stencilFuncMask = tt
    }, lt.e.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, lt.e.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, lt.e.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, lt.e.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, lt.e.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, lt.e.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, lt.e.prototype.setStencilOperationFail = function(tt) {
      this._stencilState.stencilOpStencilFail = tt
    }, lt.e.prototype.setStencilBackOperationFail = function(tt) {
      this._stencilState.stencilBackOpStencilFail = tt
    }, lt.e.prototype.setStencilOperationDepthFail = function(tt) {
      this._stencilState.stencilOpDepthFail = tt
    }, lt.e.prototype.setStencilBackOperationDepthFail = function(tt) {
      this._stencilState.stencilBackOpDepthFail = tt
    }, lt.e.prototype.setStencilOperationPass = function(tt) {
      this._stencilState.stencilOpStencilDepthPass = tt
    }, lt.e.prototype.setStencilBackOperationPass = function(tt) {
      this._stencilState.stencilBackOpStencilDepthPass = tt
    }, lt.e.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, lt.e.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    bt(41829);
    let vt = !1;
    vt || (vt = !0, lt.e.prototype.createDepthStencilTexture = function(tt, jt, bt) {
      if (jt.isCube) {
        const bt = tt.width || tt;
        return this._createDepthStencilCubeTexture(bt, jt)
      }
      return this._createDepthStencilTexture(tt, jt, bt)
    });
    bt(41837), bt(41887);
    let Ot = !1;
    Ot || (Ot = !0, qt.ThinEngine.prototype.enableScissor = function(tt, jt, bt, dt) {
      const qt = this._gl;
      qt.enable(qt.SCISSOR_TEST), qt.scissor(tt, jt, bt, dt)
    }, qt.ThinEngine.prototype.disableScissor = function() {
      const tt = this._gl;
      tt.disable(tt.SCISSOR_TEST)
    })
  },
  41646: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => lt
    });
    var dt = bt(41653),
      qt = bt(38570),
      Kt = bt(41665),
      Wt = bt(41723);
    class Dt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new Qt(tt)
      }
      sampleFrame() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.d.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const jt = tt - this._lastFrameTimeMs;
            this._rollingFrameTime.add(jt)
          }
          this._lastFrameTimeMs = tt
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
        const tt = this._rollingFrameTime.history(0);
        return 0 === tt ? 0 : 1e3 / tt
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
    class Qt {
      constructor(tt) {
        this._samples = new Array(tt), this.reset()
      }
      add(tt) {
        let jt;
        if (this.isSaturated()) {
          const tt = this._samples[this._pos];
          jt = tt - this.average, this.average -= jt / (this._sampleCount - 1), this._m2 -= jt * (tt - this.average)
        } else this._sampleCount++;
        jt = tt - this.average, this.average += jt / this._sampleCount, this._m2 += jt * (tt - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = tt, this._pos++, this._pos %= this._samples.length
      }
      history(tt) {
        if (tt >= this._sampleCount || tt >= this._samples.length) return 0;
        const jt = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(jt - tt)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(tt) {
        const jt = this._samples.length;
        return (tt % jt + jt) % jt
      }
    }
    var Ct = bt(41745),
      Jt = bt(40187),
      Vt = bt(41759),
      pt = bt(41720),
      It = bt(41688);

    function Tt(tt) {
      const jt = function(tt) {
        if (!(0, It.f)() || !document.body) return null;
        const jt = document.createElement("span");
        jt.textContent = "Hg", jt.style.font = tt;
        const bt = document.createElement("div");
        bt.style.display = "inline-block", bt.style.width = "1px", bt.style.height = "0px", bt.style.verticalAlign = "bottom";
        const dt = document.createElement("div");
        let qt, Kt;
        dt.style.whiteSpace = "nowrap", dt.appendChild(jt), dt.appendChild(bt), document.body.appendChild(dt);
        try {
          Kt = bt.getBoundingClientRect().top - jt.getBoundingClientRect().top, bt.style.verticalAlign = "baseline", qt = bt.getBoundingClientRect().top - jt.getBoundingClientRect().top
        } finally {
          document.body.removeChild(dt)
        }
        const Wt = {
          ascent: qt,
          height: Kt,
          descent: Kt - qt
        };
        return nt(Wt) ? Wt : null
      }(tt);
      if (jt) return jt;
      const bt = function(tt) {
        let jt = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? jt = new OffscreenCanvas(64, 64) : (0, It.f)() && "function" === typeof document.createElement && (jt = document.createElement("canvas"), jt.width = 64, jt.height = 64);
          const bt = jt?.getContext("2d");
          if (!bt) return null;
          bt.font = tt;
          const dt = bt.measureText("Hg"),
            qt = Number(dt.actualBoundingBoxAscent ?? dt.fontBoundingBoxAscent),
            Kt = Number(dt.actualBoundingBoxDescent ?? dt.fontBoundingBoxDescent),
            Wt = {
              ascent: qt,
              height: qt + Kt,
              descent: Kt
            };
          return nt(Wt) ? Wt : null
        } catch {
          return null
        } finally {
          const tt = jt;
          "function" === typeof tt?.dispose && tt.dispose()
        }
      }(tt);
      return bt || function(tt) {
        const jt = Math.max(1, function(tt) {
            const jt = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(tt || ""));
            return jt ? Number(jt[1]) : 16
          }(tt)),
          bt = .8 * jt,
          dt = .2 * jt;
        return {
          ascent: bt,
          height: bt + dt,
          descent: dt
        }
      }(tt)
    }

    function nt(tt) {
      return Number.isFinite(tt.ascent) && Number.isFinite(tt.height) && Number.isFinite(tt.descent) && tt.height > 0
    }

    function ot(tt) {
      if (tt.requestPointerLock) {
        const jt = tt.requestPointerLock();
        jt instanceof Promise ? jt.then((() => {
          tt.focus()
        })).catch((() => {})) : tt.focus()
      }
    }
    var rt = bt(41768),
      it = bt(41713),
      Rt = bt(41770),
      zt = bt(41773);
    class lt extends Kt.ThinEngine {
      static get NpmPackage() {
        return pt.e.NpmPackage
      }
      static get Version() {
        return pt.e.Version
      }
      static get Instances() {
        return qt.d.Instances
      }
      static get LastCreatedEngine() {
        return qt.d.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return qt.d.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(tt) {
        return pt.e.DefaultLoadingScreenFactory(tt)
      }
      get _supportsHardwareTextureRescaling() {
        return !!lt._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, Rt.c)(), (0, zt.c)(), super(tt, jt, bt, dt), this._performanceMonitor = new Dt, this._drawCalls = new rt.c, tt && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(tt) {
        super._sharedInit(tt),
          function(tt, jt, bt) {
            tt._onCanvasFocus = () => {
              tt.onCanvasFocusObservable.notifyObservers(tt)
            }, tt._onCanvasBlur = () => {
              tt.onCanvasBlurObservable.notifyObservers(tt)
            }, tt._onCanvasContextMenu = jt => {
              tt.disableContextMenu && jt.preventDefault()
            }, jt.addEventListener("focus", tt._onCanvasFocus), jt.addEventListener("blur", tt._onCanvasBlur), jt.addEventListener("contextmenu", tt._onCanvasContextMenu), tt._onBlur = () => {
              tt.disablePerformanceMonitorInBackground && tt.performanceMonitor.disable(), tt._windowIsBackground = !0
            }, tt._onFocus = () => {
              tt.disablePerformanceMonitorInBackground && tt.performanceMonitor.enable(), tt._windowIsBackground = !1
            }, tt._onCanvasPointerOut = bt => {
              document.elementFromPoint(bt.clientX, bt.clientY) !== jt && tt.onCanvasPointerOutObservable.notifyObservers(bt)
            };
            const dt = tt.getHostWindow();
            dt && "function" === typeof dt.addEventListener && (dt.addEventListener("blur", tt._onBlur), dt.addEventListener("focus", tt._onFocus)), jt.addEventListener("pointerout", tt._onCanvasPointerOut), bt.doNotHandleTouchAction || function(tt) {
              tt && tt.setAttribute && (tt.setAttribute("touch-action", "none"), tt.style.touchAction = "none", tt.style.webkitTapHighlightColor = "transparent")
            }(jt), !pt.e.audioEngine && bt.audioEngine && pt.e.AudioEngineFactory && (pt.e.audioEngine = pt.e.AudioEngineFactory(tt.getRenderingCanvas(), tt.getAudioContext(), tt.getAudioDestination())), (0, It.f)() && (tt._onFullscreenChange = () => {
              tt.isFullscreen = !!document.fullscreenElement, tt.isFullscreen && tt._pointerLockRequested && jt && ot(jt)
            }, document.addEventListener("fullscreenchange", tt._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", tt._onFullscreenChange, !1), tt._onPointerLockChange = () => {
              tt.isPointerLock = document.pointerLockElement === jt
            }, document.addEventListener("pointerlockchange", tt._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", tt._onPointerLockChange, !1)), tt.enableOfflineSupport = void 0 !== pt.e.OfflineProviderFactory, tt._deterministicLockstep = !!bt.deterministicLockstep, tt._lockstepMaxSteps = bt.lockstepMaxSteps || 0, tt._timeStep = bt.timeStep || 1 / 60
          }(this, tt, this._creationOptions)
      }
      resizeImageBitmap(tt, jt, bt) {
        return function(tt, jt, bt, dt) {
          const qt = tt.createCanvas(bt, dt).getContext("2d");
          if (!qt) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return qt.drawImage(jt, 0, 0), qt.getImageData(0, 0, bt, dt).data
        }(this, tt, jt, bt)
      }
      async _createImageBitmapFromSource(tt, jt) {
        return await async function(tt, jt, bt) {
          return await new Promise(((dt, qt) => {
            const Kt = new Image;
            Kt.onload = () => {
              Kt.decode().then((() => {
                tt.createImageBitmap(Kt, bt).then((tt => {
                  dt(tt)
                }))
              }))
            }, Kt.onerror = () => {
              qt(`Error loading image ${Kt.src}`)
            }, Kt.src = jt
          }))
        }(this, tt, jt)
      }
      switchFullscreen(tt) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(tt)
      }
      enterFullscreen(tt) {
        this.isFullscreen || (this._pointerLockRequested = tt, this._renderingCanvas && function(tt) {
          const jt = tt.requestFullscreen || tt.webkitRequestFullscreen;
          jt && jt.call(tt)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const tt = document;
          document.exitFullscreen ? document.exitFullscreen() : tt.webkitCancelFullScreen && tt.webkitCancelFullScreen()
        }()
      }
      setDitheringState(tt) {
        tt ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(tt) {
        tt ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(tt, jt, bt, dt) {
        const qt = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(tt, jt, bt, dt), qt
      }
      scissorClear(tt, jt, bt, dt, qt) {
        this.enableScissor(tt, jt, bt, dt), this.clear(qt, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(tt) {
        const jt = this._gl.getAttachedShaders(tt);
        return jt ? this._gl.getShaderSource(jt[0]) : null
      }
      getFragmentShaderSource(tt) {
        const jt = this._gl.getAttachedShaders(tt);
        return jt ? this._gl.getShaderSource(jt[1]) : null
      }
      set framebufferDimensionsObject(tt) {
        this._framebufferDimensionsObject = tt, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const tt of this.scenes) tt.resetCachedMaterial(), tt._rebuildGeometries();
        for (const tt of this._virtualScenes) tt.resetCachedMaterial(), tt._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(tt) {
        return Tt(tt)
      }
      enterPointerlock() {
        this._renderingCanvas && ot(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      hN() {
        this._measureFps(), super.hN()
      }
      _deletePipelineContext(tt) {
        const jt = tt;
        jt && jt.program && jt.transformFeedback && (this.deleteTransformFeedback(jt.transformFeedback), jt.transformFeedback = null), super._deletePipelineContext(tt)
      }
      createShaderProgram(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        qt = qt || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const Wt = super.createShaderProgram(tt, jt, bt, dt, qt, Kt);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), Wt
      }
      _createShaderProgram(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Kt = dt.createProgram();
        if (tt.program = Kt, !Kt) throw new Error("Unable to create program");
        if (dt.attachShader(Kt, jt), dt.attachShader(Kt, bt), this.WT > 1 && qt) {
          const jt = this.createTransformFeedback();
          this.bindTransformFeedback(jt), this.setTranformFeedbackVaryings(Kt, qt), tt.transformFeedback = jt
        }
        return dt.linkProgram(Kt), this.WT > 1 && qt && this.bindTransformFeedback(null), tt.context = dt, tt.vertexShader = jt, tt.fragmentShader = bt, tt.isParallelCompiled || this._finalizePipelineContext(tt), Kt
      }
      _releaseTexture(tt) {
        super._releaseTexture(tt)
      }
      _releaseRenderTargetWrapper(tt) {
        super._releaseRenderTargetWrapper(tt);
        for (const jt of this.scenes) {
          for (const bt of jt.postProcesses) bt._outputTexture === tt && (bt._outputTexture = null);
          for (const bt of jt.cameras)
            for (const jt of bt._postProcesses) jt && jt._outputTexture === tt && (jt._outputTexture = null)
        }
      }
      _rescaleTexture(tt, jt, bt, dt, qt) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const Kt = this.createRenderTargetTexture({
          width: jt.width,
          height: jt.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && lt._RescalePostProcessFactory && (this._rescalePostProcess = lt._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const Wt = () => {
              this._rescalePostProcess.onApply = function(jt) {
                jt._bindTexture("textureSampler", tt)
              };
              let Wt = bt;
              Wt || (Wt = this.scenes[this.scenes.length - 1]), Wt.postProcessManager.directRender([this._rescalePostProcess], Kt, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, jt, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, dt, 0, 0, jt.width, jt.height, 0), this.unBindFramebuffer(Kt), Kt.dispose(), qt && qt()
            },
            Dt = this._rescalePostProcess.getEffect();
          Dt ? Dt.executeWhenCompiled(Wt) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((tt => {
            tt.executeWhenCompiled(Wt)
          }))
        }
      }
      wrapWebGLTexture(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Wt = new Vt.d(tt, this._gl),
          Dt = new dt.d(this, 15, !0);
        return Dt._hardwareTexture = Wt, Dt.baseWidth = qt, Dt.baseHeight = Kt, Dt.width = qt, Dt.height = Kt, Dt.isReady = !0, Dt.useMipMaps = jt, this.updateTextureSamplingMode(bt, Dt), Dt
      }
      updateWrappedWebGLTexture(tt, jt) {
        if (15 !== tt.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const dt of this._renderTargetWrapperCache)
          if (dt.textures?.includes(tt)) {
            if (dt.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (dt._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } tt._hardwareTexture = new Vt.d(jt, this._gl), tt.isReady = !0, tt._cachedCoordinatesMode = null, tt._cachedWrapU = null, tt._cachedWrapV = null, tt._cachedWrapR = null, tt._cachedAnisotropicFilteringLevel = null;
        for (const dt in this._boundTexturesCache) this._boundTexturesCache[dt] === tt && (this._boundTexturesCache[dt] = null);
        this.updateTextureSamplingMode(tt.samplingMode, tt);
        const bt = this._gl;
        for (const dt of this._renderTargetWrapperCache) {
          if (dt.texture !== tt) continue;
          const qt = dt,
            Kt = dt.samples,
            Wt = Kt > 1;
          qt._framebuffer && bt.deleteFramebuffer(qt._framebuffer), !Wt && qt._depthStencilBuffer && (bt.deleteRenderbuffer(qt._depthStencilBuffer), qt._depthStencilBuffer = null);
          const Dt = this._currentFramebuffer,
            Qt = bt.createFramebuffer();
          this._bindUnboundFramebuffer(Qt), bt.framebufferTexture2D(bt.FRAMEBUFFER, bt.COLOR_ATTACHMENT0, bt.TEXTURE_2D, jt, 0), Wt || (qt._depthStencilBuffer = this._setupFramebufferDepthAttachments(dt._generateStencilBuffer, dt._generateDepthBuffer, dt.width, dt.height)), this._bindUnboundFramebuffer(Dt), qt._framebuffer = Qt, Wt && (dt._samples = 1, this.updateRenderTargetTextureSampleCount(qt, Kt))
        }
      }
      _uploadImageToTexture(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const qt = this._gl,
          Kt = this._getWebGLTextureType(tt.type),
          Wt = this._getInternalFormat(tt.format),
          Dt = this._getRGBABufferInternalSizedFormat(tt.type, Wt),
          Qt = tt.isCube ? qt.TEXTURE_CUBE_MAP : qt.TEXTURE_2D;
        this._bindTextureDirectly(Qt, tt, !0), this._unpackFlipY(tt.invertY);
        let Ct = qt.TEXTURE_2D;
        tt.isCube && (Ct = qt.TEXTURE_CUBE_MAP_POSITIVE_X + bt), qt.texImage2D(Ct, dt, Dt, Wt, Kt, jt), this._bindTextureDirectly(Qt, null, !0)
      }
      updateTextureComparisonFunction(tt, jt) {
        if (1 === this.WT) return void Jt.d.Error("WebGL 1 does not support texture comparison.");
        const bt = this._gl;
        tt.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, tt, !0), 0 === jt ? (bt.texParameteri(bt.TEXTURE_CUBE_MAP, bt.TEXTURE_COMPARE_FUNC, 515), bt.texParameteri(bt.TEXTURE_CUBE_MAP, bt.TEXTURE_COMPARE_MODE, bt.NONE)) : (bt.texParameteri(bt.TEXTURE_CUBE_MAP, bt.TEXTURE_COMPARE_FUNC, jt), bt.texParameteri(bt.TEXTURE_CUBE_MAP, bt.TEXTURE_COMPARE_MODE, bt.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, tt, !0), 0 === jt ? (bt.texParameteri(bt.TEXTURE_2D, bt.TEXTURE_COMPARE_FUNC, 515), bt.texParameteri(bt.TEXTURE_2D, bt.TEXTURE_COMPARE_MODE, bt.NONE)) : (bt.texParameteri(bt.TEXTURE_2D, bt.TEXTURE_COMPARE_FUNC, jt), bt.texParameteri(bt.TEXTURE_2D, bt.TEXTURE_COMPARE_MODE, bt.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), tt._comparisonFunction = jt
      }
      createInstancesBuffer(tt) {
        const jt = this._gl.createBuffer();
        if (!jt) throw new Error("Unable to create instance buffer");
        const bt = new Ct.d(jt);
        return bt.EJ = tt, this.bindArrayBuffer(bt), this._gl.bufferData(this._gl.ARRAY_BUFFER, tt, this._gl.DYNAMIC_DRAW), bt.references = 1, bt
      }
      deleteInstancesBuffer(tt) {
        this._gl.deleteBuffer(tt)
      }
      async _clientWaitAsync(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const dt = this._gl;
        return await new Promise(((qt, Kt) => {
          (0, it.g)((() => {
            const bt = dt.clientWaitSync(tt, jt, 0);
            if (bt == dt.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return bt != dt.TIMEOUT_EXPIRED
          }), qt, Kt, bt)
        }))
      }
      _readPixelsAsync(tt, jt, bt, dt, qt, Kt, Wt) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const Dt = this._gl,
          Qt = Dt.createBuffer();
        Dt.bindBuffer(Dt.PIXEL_PACK_BUFFER, Qt), Dt.bufferData(Dt.PIXEL_PACK_BUFFER, Wt.byteLength, Dt.STREAM_READ), Dt.readPixels(tt, jt, bt, dt, qt, Kt, 0), Dt.bindBuffer(Dt.PIXEL_PACK_BUFFER, null);
        const Ct = Dt.fenceSync(Dt.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return Ct ? (Dt.flush(), this._clientWaitAsync(Ct, 0, 10).then((() => (Dt.deleteSync(Ct), Dt.bindBuffer(Dt.PIXEL_PACK_BUFFER, Qt), Dt.getBufferSubData(Dt.PIXEL_PACK_BUFFER, 0, Wt), Dt.bindBuffer(Dt.PIXEL_PACK_BUFFER, null), Dt.deleteBuffer(Qt), Wt)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(tt, jt) {
            1 === qt.d.Instances.length && pt.e.audioEngine && (pt.e.audioEngine.dispose(), pt.e.audioEngine = null);
            const bt = tt.getHostWindow();
            bt && "function" === typeof bt.removeEventListener && (bt.removeEventListener("blur", tt._onBlur), bt.removeEventListener("focus", tt._onFocus)), jt && (jt.removeEventListener("focus", tt._onCanvasFocus), jt.removeEventListener("blur", tt._onCanvasBlur), jt.removeEventListener("pointerout", tt._onCanvasPointerOut), jt.removeEventListener("contextmenu", tt._onCanvasContextMenu)), (0, It.f)() && (document.removeEventListener("fullscreenchange", tt._onFullscreenChange), document.removeEventListener("mozfullscreenchange", tt._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", tt._onFullscreenChange), document.removeEventListener("msfullscreenchange", tt._onFullscreenChange), document.removeEventListener("pointerlockchange", tt._onPointerLockChange), document.removeEventListener("mspointerlockchange", tt._onPointerLockChange), document.removeEventListener("mozpointerlockchange", tt._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", tt._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    lt.ALPHA_DISABLE = 0, lt.ALPHA_ADD = 1, lt.ALPHA_COMBINE = 2, lt.ALPHA_SUBTRACT = 3, lt.ALPHA_MULTIPLY = 4, lt.ALPHA_MAXIMIZED = 5, lt.ALPHA_ONEONE = 6, lt.ALPHA_PREMULTIPLIED = 7, lt.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, lt.ALPHA_INTERPOLATE = 9, lt.ALPHA_SCREENMODE = 10, lt.DELAYLOADSTATE_NONE = 0, lt.DELAYLOADSTATE_LOADED = 1, lt.DELAYLOADSTATE_LOADING = 2, lt.DELAYLOADSTATE_NOTLOADED = 4, lt.NEVER = 512, lt.ALWAYS = 519, lt.LESS = 513, lt.EQUAL = 514, lt.LEQUAL = 515, lt.GREATER = 516, lt.GEQUAL = 518, lt.NOTEQUAL = 517, lt.KEEP = 7680, lt.REPLACE = 7681, lt.INCR = 7682, lt.DECR = 7683, lt.INVERT = 5386, lt.INCR_WRAP = 34055, lt.DECR_WRAP = 34056, lt.TEXTURE_CLAMP_ADDRESSMODE = 0, lt.TEXTURE_WRAP_ADDRESSMODE = 1, lt.TEXTURE_MIRROR_ADDRESSMODE = 2, lt.TEXTUREFORMAT_ALPHA = 0, lt.TEXTUREFORMAT_LUMINANCE = 1, lt.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, lt.TEXTUREFORMAT_RGB = 4, lt.TEXTUREFORMAT_RGBA = 5, lt.TEXTUREFORMAT_RED = 6, lt.TEXTUREFORMAT_R = 6, lt.TEXTUREFORMAT_R16_UNORM = 33322, lt.TEXTUREFORMAT_RG16_UNORM = 33324, lt.TEXTUREFORMAT_RGB16_UNORM = 32852, lt.TEXTUREFORMAT_RGBA16_UNORM = 32859, lt.TEXTUREFORMAT_R16_SNORM = 36760, lt.TEXTUREFORMAT_RG16_SNORM = 36761, lt.TEXTUREFORMAT_RGB16_SNORM = 36762, lt.TEXTUREFORMAT_RGBA16_SNORM = 36763, lt.TEXTUREFORMAT_RG = 7, lt.TEXTUREFORMAT_RED_INTEGER = 8, lt.TEXTUREFORMAT_R_INTEGER = 8, lt.TEXTUREFORMAT_RG_INTEGER = 9, lt.TEXTUREFORMAT_RGB_INTEGER = 10, lt.TEXTUREFORMAT_RGBA_INTEGER = 11, lt.TEXTURETYPE_UNSIGNED_BYTE = 0, lt.TEXTURETYPE_UNSIGNED_INT = 0, lt.TEXTURETYPE_FLOAT = 1, lt.TEXTURETYPE_HALF_FLOAT = 2, lt.TEXTURETYPE_BYTE = 3, lt.TEXTURETYPE_SHORT = 4, lt.TEXTURETYPE_UNSIGNED_SHORT = 5, lt.TEXTURETYPE_INT = 6, lt.TEXTURETYPE_UNSIGNED_INTEGER = 7, lt.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, lt.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, lt.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, lt.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, lt.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, lt.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, lt.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, lt.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, lt.TEXTURE_NEAREST_SAMPLINGMODE = 1, lt.TEXTURE_BILINEAR_SAMPLINGMODE = 2, lt.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, lt.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, lt.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, lt.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, lt.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, lt.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, lt.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, lt.TEXTURE_NEAREST_LINEAR = 7, lt.TEXTURE_NEAREST_NEAREST = 1, lt.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, lt.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, lt.TEXTURE_LINEAR_LINEAR = 2, lt.TEXTURE_LINEAR_NEAREST = 12, lt.TEXTURE_EXPLICIT_MODE = 0, lt.TEXTURE_SPHERICAL_MODE = 1, lt.TEXTURE_PLANAR_MODE = 2, lt.TEXTURE_CUBIC_MODE = 3, lt.TEXTURE_PROJECTION_MODE = 4, lt.TEXTURE_SKYBOX_MODE = 5, lt.TEXTURE_INVCUBIC_MODE = 6, lt.TEXTURE_EQUIRECTANGULAR_MODE = 7, lt.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, lt.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, lt.SCALEMODE_FLOOR = 1, lt.SCALEMODE_NEAREST = 2, lt.SCALEMODE_CEILING = 3
  },
  41786: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt
    });
    var dt = bt(41762);
    class qt {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(tt) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = tt, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, tt && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, dt.e)(tt.format))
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
      getBaseArrayLayer(tt) {
        if (!this._textures) return -1;
        const jt = this._textures[tt],
          bt = this._layerIndices?.[tt] ?? 0,
          dt = this._faceIndices?.[tt] ?? 0;
        return jt.isCube ? 6 * bt + dt : jt.is3D ? 0 : bt
      }
      get samples() {
        return this._samples
      }
      setSamples(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === tt && !bt) return tt;
        const dt = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, tt, jt) : this._engine.updateRenderTargetTextureSampleCount(this, tt);
        return this._samples = tt, dt
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(tt, jt, bt, dt, qt) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = tt, this._isCube = jt, this._size = bt, this._engine = dt, this._depthStencilTexture = null, this.label = qt
      }
      setTextures(tt) {
        Array.isArray(tt) ? this._textures = tt : this._textures = tt ? [tt] : null
      }
      setTexture(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[jt] !== tt && (this._textures[jt] && bt && this._textures[jt].dispose(), this._textures[jt] = tt)
      }
      setLayerAndFaceIndices(tt, jt) {
        this._layerIndices = tt, this._faceIndices = jt
      }
      setLayerAndFaceIndex() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== jt && jt >= 0 && (this._layerIndices[tt] = jt), void 0 !== bt && bt >= 0 && (this._faceIndices[tt] = bt)
      }
      createDepthStencilTexture() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Kt = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = bt, this._depthStencilTextureLabel = Kt, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: jt,
          comparisonFunction: tt,
          generateStencil: bt,
          isCube: this._isCube,
          samples: dt,
          depthTextureFormat: qt,
          label: Kt
        }, this), this._depthStencilTexture
      }
      _shareDepth(tt) {
        this.shareDepth(tt)
      }
      shareDepth(tt) {
        this._depthStencilTexture && (tt._depthStencilTexture && tt._depthStencilTexture.dispose(), tt._depthStencilTexture = this._depthStencilTexture, tt._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(tt) {
        this.texture && this.texture._swapAndDie(tt), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let tt = null;
        if (this._isMulti) {
          const jt = this.textures;
          if (jt && jt.length > 0) {
            let bt = !1,
              dt = jt.length,
              qt = -1;
            const Kt = jt[jt.length - 1]._source;
            14 !== Kt && 12 !== Kt || (bt = !0, qt = jt[jt.length - 1].format, dt--);
            const Wt = [],
              Dt = [],
              Qt = [],
              Ct = [],
              Jt = [],
              Vt = [],
              pt = [],
              It = {};
            for (let tt = 0; tt < dt; ++tt) {
              const bt = jt[tt];
              Wt.push(bt.samplingMode), Dt.push(bt.type), Qt.push(bt.format);
              void 0 !== It[bt.uniqueId] ? (Ct.push(-1), pt.push(0)) : (It[bt.uniqueId] = tt, bt.is2DArray ? (Ct.push(35866), pt.push(bt.depth)) : bt.isCube ? (Ct.push(34067), pt.push(0)) : bt.is3D ? (Ct.push(32879), pt.push(bt.depth)) : (Ct.push(3553), pt.push(0))), this._faceIndices && Jt.push(this._faceIndices[tt] ?? 0), this._layerIndices && Vt.push(this._layerIndices[tt] ?? 0)
            }
            const Tt = {
                samplingModes: Wt,
                generateMipMaps: jt[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: bt,
                depthTextureFormat: qt,
                types: Dt,
                formats: Qt,
                Lat: dt,
                targetTypes: Ct,
                faceIndex: Jt,
                layerIndex: Vt,
                layerCounts: pt,
                label: this.label
              },
              nt = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            tt = this._engine.createMultipleRenderTarget(nt, Tt);
            for (let ot = 0; ot < dt; ++ot) {
              if (-1 !== Ct[ot]) continue;
              const bt = It[jt[ot].uniqueId];
              tt.setTexture(tt.textures[bt], ot)
            }
          }
        } else {
          const jt = {};
          if (jt.generateDepthBuffer = this._generateDepthBuffer, jt.generateMipMaps = this.texture?.generateMipMaps ?? !1, jt.generateStencilBuffer = this._generateStencilBuffer, jt.samplingMode = this.texture?.samplingMode, jt.type = this.texture?.type, jt.format = this.texture?.format, jt.noColorAttachment = !this._textures, jt.label = this.label, this.isCube) tt = this._engine.createRenderTargetCubeTexture(this.width, jt);
          else {
            const bt = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            tt = this._engine.createRenderTargetTexture(bt, jt)
          }
          tt.texture && (tt.texture.isReady = !0)
        }
        return tt
      }
      _swapRenderTargetWrapper(tt) {
        if (this._textures && tt._textures)
          for (let jt = 0; jt < this._textures.length; ++jt) this._textures[jt]._swapAndDie(tt._textures[jt], !1), tt._textures[jt].isReady = !0;
        this._depthStencilTexture && tt._depthStencilTexture && (this._depthStencilTexture._swapAndDie(tt._depthStencilTexture), tt._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const tt = this._cloneRenderTargetWrapper();
        if (tt) {
          if (this._depthStencilTexture) {
            const jt = this._depthStencilTexture.samplingMode,
              bt = this._depthStencilTexture.format,
              dt = 2 === jt || 3 === jt || 11 === jt;
            tt.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, dt, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, bt, this._depthStencilTextureLabel)
          }
          this.samples > 1 && tt.setSamples(this.samples), tt._swapRenderTargetWrapper(this), tt.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let tt = 0; tt < this._textures.length; ++tt) this._textures[tt].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  42253: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      static get ForceFullSceneLoadingForIncremental() {
        return dt._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(tt) {
        dt._ForceFullSceneLoadingForIncremental = tt
      }
      static get ShowLoadingScreen() {
        return dt._ShowLoadingScreen
      }
      static set ShowLoadingScreen(tt) {
        dt._ShowLoadingScreen = tt
      }
      static get loggingLevel() {
        return dt._LoggingLevel
      }
      static set loggingLevel(tt) {
        dt._LoggingLevel = tt
      }
      static get CleanBoneMatrixWeights() {
        return dt._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(tt) {
        dt._CleanBoneMatrixWeights = tt
      }
    }
    dt._ForceFullSceneLoadingForIncremental = !1, dt._ShowLoadingScreen = !0, dt._CleanBoneMatrixWeights = !1, dt._LoggingLevel = 0
  },
  41889: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt
    });
    var dt = bt(40187);
    const qt = new Map;

    function Kt(tt, jt) {
      (function(tt) {
        return qt.delete(tt)
      })(tt) && dt.d.Warn(`Extension with the name '${tt}' already exists`), qt.set(tt, jt)
    }

    function Wt(tt, jt) {
      "image/ktx" !== jt && "image/ktx2" !== jt || (tt = ".ktx"), qt.has(tt) || (tt.endsWith(".ies") && Kt(".ies", (async () => await bt.e(628).then((() => bt(54154))).then((tt => new tt._IESTextureLoader)))), tt.endsWith(".dds") && Kt(".dds", (async () => await bt.e(626).then((() => bt(54163))).then((tt => new tt._DDSTextureLoader)))), tt.endsWith(".basis") && Kt(".basis", (async () => await bt.e(629).then((() => bt(54172))).then((tt => new tt._BasisTextureLoader)))), tt.endsWith(".env") && Kt(".env", (async () => await Promise.all([bt.e(630), bt.e(627)]).then((() => bt(54178))).then((tt => new tt._ENVTextureLoader)))), tt.endsWith(".hdr") && Kt(".hdr", (async () => await bt.e(631).then((() => bt(54233))).then((tt => new tt._HDRTextureLoader)))), (tt.endsWith(".ktx") || tt.endsWith(".ktx2")) && (Kt(".ktx", (async () => await bt.e(632).then((() => bt(54238))).then((tt => new tt._KTXTextureLoader)))), Kt(".ktx2", (async () => await bt.e(632).then((() => bt(54238))).then((tt => new tt._KTXTextureLoader))))), tt.endsWith(".tga") && Kt(".tga", (async () => await bt.e(633).then((() => bt(54243))).then((tt => new tt._TGATextureLoader)))), tt.endsWith(".exr") && Kt(".exr", (async () => await bt.e(634).then((() => bt(54251))).then((tt => new tt._ExrTextureLoader)))));
      const dt = qt.get(tt);
      return dt ? Promise.resolve(dt(jt)) : null
    }
  },
  42272: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      c: () => Ct
    });
    var dt = bt(42101),
      qt = bt(41820),
      Kt = bt(38591);
    class Wt extends dt.e {
      get rjt() {
        return this._subMaterials
      }
      set rjt(tt) {
        this._subMaterials = tt, this._hookArray(tt)
      }
      getChildren() {
        return this.rjt
      }
      constructor(tt, jt) {
        super(tt, jt, !0), this._waitingSubMaterialsUniqueIds = [], this.Hx().addMultiMaterial(this), this.rjt = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(tt) {
        var jt = this;
        const bt = tt.push;
        tt.push = function() {
          for (var dt = arguments.length, qt = new Array(dt), Kt = 0; Kt < dt; Kt++) qt[Kt] = arguments[Kt];
          const Wt = bt.apply(tt, qt);
          return jt._markAllSubMeshesAsTexturesDirty(), Wt
        };
        const dt = tt.splice;
        tt.splice = (jt, bt) => {
          const qt = dt.call(tt, jt, bt ?? tt.length);
          return this._markAllSubMeshesAsTexturesDirty(), qt
        }
      }
      getSubMaterial(tt) {
        return tt < 0 || tt >= this.rjt.length ? this.Hx().defaultMaterial : this.rjt[tt]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.rjt.map((tt => tt ? tt.getActiveTextures() : [])))
      }
      hasTexture(tt) {
        if (super.hasTexture(tt)) return !0;
        for (let jt = 0; jt < this.rjt.length; jt++)
          if (this.rjt[jt]?.hasTexture(tt)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(tt, jt, bt) {
        for (let dt = 0; dt < this.rjt.length; dt++) {
          const qt = this.rjt[dt];
          if (qt) {
            if (qt._storeEffectOnSubMeshes) {
              if (!qt.isReadyForSubMesh(tt, jt, bt)) return !1;
              continue
            }
            if (!qt.isReady(tt)) return !1
          }
        }
        return !0
      }
      clone(tt, jt) {
        const bt = new Wt(tt, this.Hx());
        for (let dt = 0; dt < this.rjt.length; dt++) {
          let qt;
          const Kt = this.rjt[dt];
          qt = jt && Kt ? Kt.clone(tt + "-" + Kt.name) : this.rjt[dt], bt.rjt.push(qt)
        }
        return bt
      }
      serialize() {
        const tt = {};
        tt.name = this.name, tt.id = this.id, tt.uniqueId = this.uniqueId, qt.d && (tt.tags = qt.d.GetTags(this)), tt.materialsUniqueIds = [], tt.materials = [];
        for (let jt = 0; jt < this.rjt.length; jt++) {
          const bt = this.rjt[jt];
          bt ? (tt.materialsUniqueIds.push(bt.uniqueId), tt.materials.push(bt.id)) : (tt.materialsUniqueIds.push(null), tt.materials.push(null))
        }
        return tt
      }
      dispose(tt, jt, bt) {
        const dt = this.Hx();
        if (!dt) return;
        if (bt)
          for (let Kt = 0; Kt < this.rjt.length; Kt++) {
            const bt = this.rjt[Kt];
            bt && bt.dispose(tt, jt)
          }
        const qt = dt.multiMaterials.indexOf(this);
        qt >= 0 && dt.multiMaterials.splice(qt, 1), super.dispose(tt, jt)
      }
    }
    let Dt = !1;

    function Qt(tt, jt) {
      const bt = new Wt(tt.name, jt);
      if (bt.id = tt.id, bt._loadedUniqueId = tt.uniqueId, qt.d && qt.d.AddTagsTo(bt, tt.tags), tt.materialsUniqueIds) bt._waitingSubMaterialsUniqueIds = tt.materialsUniqueIds;
      else
        for (const dt of tt.materials) bt.rjt.push(jt.getLastMaterialById(dt));
      return bt
    }

    function Ct() {
      Dt || (Dt = !0, Wt.ParseMultiMaterial = Qt, (0, Kt.g)("BABYLON.MultiMaterial", Wt))
    }
  },
  42042: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    var dt, qt, Kt = bt(38548);
    ! function(tt) {
      tt[tt.LOCAL = 0] = "LOCAL", tt[tt.WORLD = 1] = "WORLD", tt[tt.BONE = 2] = "BONE"
    }(dt || (dt = {}));
    class Wt {}
    Wt.X = new Kt.o(1, 0, 0), Wt.Y = new Kt.o(0, 1, 0), Wt.Z = new Kt.o(0, 0, 1),
      function(tt) {
        tt[tt.X = 0] = "X", tt[tt.Y = 1] = "Y", tt[tt.Z = 2] = "Z"
      }(qt || (qt = {}))
  },
  41792: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Qt,
      i: () => Ct
    });
    var dt = bt(38548);
    const qt = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      Kt = [() => 1, tt => tt.y, tt => tt.z, tt => tt.x, tt => tt.x * tt.y, tt => tt.y * tt.z, tt => 3 * tt.z * tt.z - 1, tt => tt.x * tt.z, tt => tt.x * tt.x - tt.y * tt.y],
      Wt = (tt, jt) => qt[tt] * Kt[tt](jt),
      Dt = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class Qt {
      constructor() {
        this.preScaled = !1, this.l00 = dt.o.Zero(), this.l1_1 = dt.o.Zero(), this.l10 = dt.o.Zero(), this.l11 = dt.o.Zero(), this.l2_2 = dt.o.Zero(), this.l2_1 = dt.o.Zero(), this.l20 = dt.o.Zero(), this.l21 = dt.o.Zero(), this.l22 = dt.o.Zero()
      }
      addLight(tt, jt, bt) {
        dt.j.sI[0].set(jt.r, jt.g, jt.b);
        const qt = dt.j.sI[0],
          Kt = dt.j.sI[1];
        qt.scaleToRef(bt, Kt), Kt.scaleToRef(Wt(0, tt), dt.j.sI[2]), this.l00.addInPlace(dt.j.sI[2]), Kt.scaleToRef(Wt(1, tt), dt.j.sI[2]), this.l1_1.addInPlace(dt.j.sI[2]), Kt.scaleToRef(Wt(2, tt), dt.j.sI[2]), this.l10.addInPlace(dt.j.sI[2]), Kt.scaleToRef(Wt(3, tt), dt.j.sI[2]), this.l11.addInPlace(dt.j.sI[2]), Kt.scaleToRef(Wt(4, tt), dt.j.sI[2]), this.l2_2.addInPlace(dt.j.sI[2]), Kt.scaleToRef(Wt(5, tt), dt.j.sI[2]), this.l2_1.addInPlace(dt.j.sI[2]), Kt.scaleToRef(Wt(6, tt), dt.j.sI[2]), this.l20.addInPlace(dt.j.sI[2]), Kt.scaleToRef(Wt(7, tt), dt.j.sI[2]), this.l21.addInPlace(dt.j.sI[2]), Kt.scaleToRef(Wt(8, tt), dt.j.sI[2]), this.l22.addInPlace(dt.j.sI[2])
      }
      scaleInPlace(tt) {
        this.l00.scaleInPlace(tt), this.l1_1.scaleInPlace(tt), this.l10.scaleInPlace(tt), this.l11.scaleInPlace(tt), this.l2_2.scaleInPlace(tt), this.l2_1.scaleInPlace(tt), this.l20.scaleInPlace(tt), this.l21.scaleInPlace(tt), this.l22.scaleInPlace(tt)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(Dt[0]), this.l1_1.scaleInPlace(Dt[1]), this.l10.scaleInPlace(Dt[2]), this.l11.scaleInPlace(Dt[3]), this.l2_2.scaleInPlace(Dt[4]), this.l2_1.scaleInPlace(Dt[5]), this.l20.scaleInPlace(Dt[6]), this.l21.scaleInPlace(Dt[7]), this.l22.scaleInPlace(Dt[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(qt[0]), this.l1_1.scaleInPlace(qt[1]), this.l10.scaleInPlace(qt[2]), this.l11.scaleInPlace(qt[3]), this.l2_2.scaleInPlace(qt[4]), this.l2_1.scaleInPlace(qt[5]), this.l20.scaleInPlace(qt[6]), this.l21.scaleInPlace(qt[7]), this.l22.scaleInPlace(qt[8])
      }
      updateFromArray(tt) {
        return dt.o.FromArrayToRef(tt[0], 0, this.l00), dt.o.FromArrayToRef(tt[1], 0, this.l1_1), dt.o.FromArrayToRef(tt[2], 0, this.l10), dt.o.FromArrayToRef(tt[3], 0, this.l11), dt.o.FromArrayToRef(tt[4], 0, this.l2_2), dt.o.FromArrayToRef(tt[5], 0, this.l2_1), dt.o.FromArrayToRef(tt[6], 0, this.l20), dt.o.FromArrayToRef(tt[7], 0, this.l21), dt.o.FromArrayToRef(tt[8], 0, this.l22), this
      }
      updateFromFloatsArray(tt) {
        return dt.o.FromFloatsToRef(tt[0], tt[1], tt[2], this.l00), dt.o.FromFloatsToRef(tt[3], tt[4], tt[5], this.l1_1), dt.o.FromFloatsToRef(tt[6], tt[7], tt[8], this.l10), dt.o.FromFloatsToRef(tt[9], tt[10], tt[11], this.l11), dt.o.FromFloatsToRef(tt[12], tt[13], tt[14], this.l2_2), dt.o.FromFloatsToRef(tt[15], tt[16], tt[17], this.l2_1), dt.o.FromFloatsToRef(tt[18], tt[19], tt[20], this.l20), dt.o.FromFloatsToRef(tt[21], tt[22], tt[23], this.l21), dt.o.FromFloatsToRef(tt[24], tt[25], tt[26], this.l22), this
      }
      static FromArray(tt) {
        return (new Qt).updateFromArray(tt)
      }
      static FromPolynomial(tt) {
        const jt = new Qt;
        return jt.l00 = tt.xx.scale(.376127).add(tt.yy.scale(.376127)).add(tt.zz.scale(.376126)), jt.l1_1 = tt.y.scale(.977204), jt.l10 = tt.z.scale(.977204), jt.l11 = tt.x.scale(.977204), jt.l2_2 = tt.xy.scale(1.16538), jt.l2_1 = tt.yz.scale(1.16538), jt.l20 = tt.zz.scale(1.34567).subtract(tt.xx.scale(.672834)).subtract(tt.yy.scale(.672834)), jt.l21 = tt.zx.scale(1.16538), jt.l22 = tt.xx.scale(1.16538).subtract(tt.yy.scale(1.16538)), jt.l1_1.scaleInPlace(-1), jt.l11.scaleInPlace(-1), jt.l2_1.scaleInPlace(-1), jt.l21.scaleInPlace(-1), jt.scaleInPlace(Math.PI), jt
      }
    }
    class Ct {
      constructor() {
        this.x = dt.o.Zero(), this.y = dt.o.Zero(), this.z = dt.o.Zero(), this.xx = dt.o.Zero(), this.yy = dt.o.Zero(), this.zz = dt.o.Zero(), this.xy = dt.o.Zero(), this.yz = dt.o.Zero(), this.zx = dt.o.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = Qt.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(tt) {
        dt.j.sI[0].ljt(tt.r, tt.g, tt.b);
        const jt = dt.j.sI[0];
        this.xx.addInPlace(jt), this.yy.addInPlace(jt), this.zz.addInPlace(jt)
      }
      scaleInPlace(tt) {
        this.x.scaleInPlace(tt), this.y.scaleInPlace(tt), this.z.scaleInPlace(tt), this.xx.scaleInPlace(tt), this.yy.scaleInPlace(tt), this.zz.scaleInPlace(tt), this.yz.scaleInPlace(tt), this.zx.scaleInPlace(tt), this.xy.scaleInPlace(tt)
      }
      updateFromHarmonics(tt) {
        return this._harmonics = tt, this.x.Tm(tt.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.Tm(tt.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.Tm(tt.l10), this.z.scaleInPlace(1.02333), this.xx.Tm(tt.l00), dt.j.sI[0].Tm(tt.l20).scaleInPlace(.247708), dt.j.sI[1].Tm(tt.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).GKt(dt.j.sI[0]).addInPlace(dt.j.sI[1]), this.yy.Tm(tt.l00), this.yy.scaleInPlace(.886277).GKt(dt.j.sI[0]).GKt(dt.j.sI[1]), this.zz.Tm(tt.l00), dt.j.sI[0].Tm(tt.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(dt.j.sI[0]), this.yz.Tm(tt.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.Tm(tt.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.Tm(tt.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(tt) {
        return (new Ct).updateFromHarmonics(tt)
      }
      static FromArray(tt) {
        const jt = new Ct;
        return dt.o.FromArrayToRef(tt[0], 0, jt.x), dt.o.FromArrayToRef(tt[1], 0, jt.y), dt.o.FromArrayToRef(tt[2], 0, jt.z), dt.o.FromArrayToRef(tt[3], 0, jt.xx), dt.o.FromArrayToRef(tt[4], 0, jt.yy), dt.o.FromArrayToRef(tt[5], 0, jt.zz), dt.o.FromArrayToRef(tt[6], 0, jt.yz), dt.o.FromArrayToRef(tt[7], 0, jt.zx), dt.o.FromArrayToRef(tt[8], 0, jt.xy), jt
      }
    }
  },
  42261: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => st,
      g: () => et
    });
    var dt = bt(41802),
      qt = bt(38578),
      Kt = bt(38548),
      Wt = bt(41955),
      Dt = bt(42237),
      Qt = bt(42268),
      Ct = bt(41947),
      Jt = bt(42113),
      Vt = bt(41940);
    class pt {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Kt.o(0, 0, 0), this._diffPositionForCollisions = new Kt.o(0, 0, 0), this._collisionResponse = !0
      }
    }
    var It, Tt, nt, ot = bt(41707),
      rt = bt(41882),
      it = bt(42126),
      Rt = bt(38663),
      zt = bt(38553),
      lt = bt(42042),
      Bt = bt(40187),
      Yt = bt(41805),
      Nt = bt(41720),
      vt = bt(38591);

    function Ot(tt, jt) {
      return tt - Math.floor(tt / jt) * jt
    }

    function St(tt, jt, bt) {
      tt instanceof Float32Array ? Kt.c.FromArrayToRef(tt, jt, bt) : bt.ljt((0, rt.c)(tt[jt]), (0, rt.c)(tt[jt + 1]), (0, rt.c)(tt[jt + 2]), (0, rt.c)(tt[jt + 3]), (0, rt.c)(tt[jt + 4]), (0, rt.c)(tt[jt + 5]), (0, rt.c)(tt[jt + 6]), (0, rt.c)(tt[jt + 7]), (0, rt.c)(tt[jt + 8]), (0, rt.c)(tt[jt + 9]), (0, rt.c)(tt[jt + 10]), (0, rt.c)(tt[jt + 11]), (0, rt.c)(tt[jt + 12]), (0, rt.c)(tt[jt + 13]), (0, rt.c)(tt[jt + 14]), (0, rt.c)(tt[jt + 15]))
    }

    function Mt(tt, jt, bt, dt, qt, Dt, Qt, Ct, Jt) {
      const Vt = bt.texture,
        pt = Vt?.getInternalTexture(),
        It = pt?._bufferView;
      if (!(It instanceof Float32Array) && !(It instanceof Uint16Array)) return Bt.d.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const Tt = Vt.getSize(),
        nt = function(tt, jt) {
          const bt = tt.y - tt.x + 1,
            dt = jt * tt.w / bt,
            qt = dt < 1 ? 0 : 1,
            Kt = bt - qt;
          let Wt = Ot(dt - Math.floor(dt), 1) * Kt;
          return Wt = Ot(Wt + tt.z, Kt), Math.floor(Wt) + tt.x + qt
        }(dt, bt.time);
      if (!isFinite(nt) || nt < 0 || nt >= Tt.height) return Bt.d.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const ot = Kt.j.sI[0],
        rt = Kt.j.Matrix[0],
        it = Kt.j.Matrix[1],
        Rt = nt * Tt.width * 4,
        zt = jt === Wt.m.NormalKind ? Kt.o.TransformNormalFromFloatsToRef : Kt.o.TransformCoordinatesFromFloatsToRef;
      for (let Kt = 0, Wt = 0; Kt < tt.length; Kt += 3, Wt += 4) {
        let jt, bt;
        for (rt.reset(), jt = 0; jt < 4 && jt < Jt; jt++) bt = Dt[Wt + jt], bt > 0 && (St(It, Rt + 16 * Math.floor(qt[Wt + jt]), it), it.scaleAndAddToRef(bt, rt));
        if (Qt && Ct)
          for (jt = 0; jt < 4 && jt + 4 < Jt; jt++) bt = Ct[Wt + jt], bt > 0 && (St(It, Rt + 16 * Math.floor(Qt[Wt + jt]), it), it.scaleAndAddToRef(bt, rt));
        zt(tt[Kt], tt[Kt + 1], tt[Kt + 2], rt, ot), ot.toArray(tt, Kt)
      }
      return !0
    }
    class Ht {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Kt.o.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class ct {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new Ht, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new pt, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let st = (() => {
        var tt;
        let jt, pt = Qt.f,
          It = [];
        return tt = class extends pt {
          static get BILLBOARDMODE_NONE() {
            return Qt.f.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return Qt.f.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return Qt.f.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return Qt.f.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return Qt.f.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return Qt.f.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(tt) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = tt
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(tt) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = tt
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(tt) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = tt
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(tt) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = tt
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(tt) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = tt
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(tt) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== tt && (this._internalAbstractMeshDataInfo._morphTargetManager = tt, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(tt) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== tt && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = tt, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(tt) {
            return !!super._updateNonUniformScalingState(tt) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(tt) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = tt
          }
          set SV(tt) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(tt)
          }
          set onCollisionPositionChange(tt) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(tt)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(tt) {
            if (this._internalAbstractMeshDataInfo._visibility === tt) return;
            const jt = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = tt, (1 === jt && 1 !== tt || 1 !== jt && 1 === tt) && this._markSubMeshesAsDirty((tt => {
              tt.markAsMiscDirty(), tt.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(tt) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = tt
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(tt) {
            this._internalAbstractMeshDataInfo._renderingGroupId = tt
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(tt) {
            if (!Number.isInteger(tt) || tt < 0 || tt > 255 || 0 !== tt && 0 === (63 & tt)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = tt
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(tt) {
            this._setMaterial(tt)
          }
          _setMaterial(tt) {
            this._internalAbstractMeshDataInfo._material !== tt && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = tt, tt && tt.meshMap && (tt.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.kN && (this.resetDrawCache(void 0, null == tt), this._unBindEffect()))
          }
          getMaterialForRenderPass(tt) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[tt]
          }
          setMaterialForRenderPass(tt, jt) {
            this.resetDrawCache(tt), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const bt = this._internalAbstractMeshDataInfo._materialForRenderPass[tt];
            bt?.meshMap?.[this.uniqueId] && (bt.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[tt] = jt, jt && jt.meshMap && (jt.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(tt) {
            this._internalAbstractMeshDataInfo._receiveShadows !== tt && (this._internalAbstractMeshDataInfo._receiveShadows = tt, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(tt) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== tt && (this._internalAbstractMeshDataInfo._hasVertexAlpha = tt, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(tt) {
            this._internalAbstractMeshDataInfo._useVertexColors !== tt && (this._internalAbstractMeshDataInfo._useVertexColors = tt, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(tt) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== tt && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = tt, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(tt) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== tt && (this._internalAbstractMeshDataInfo._numBoneInfluencers = tt, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(tt) {
            this._internalAbstractMeshDataInfo._applyFog !== tt && (this._internalAbstractMeshDataInfo._applyFog = tt, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(tt) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = tt
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(tt) {
            tt !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = tt, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(tt) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(tt) ? -1 : tt
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(tt) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = tt
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(tt) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(tt) ? -1 : tt
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(tt) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = tt
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(tt) {
            const jt = this._internalAbstractMeshDataInfo._skeleton;
            jt && jt.needInitialSkinMatrix && jt._unregisterMeshWithPoseMatrix(this), tt && tt.needInitialSkinMatrix && tt._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = tt, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(jt) {
            var bt;
            let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(jt, dt, !1), bt = this, this._internalAbstractMeshDataInfo = new ct, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = tt.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new qt.d, this.onCollisionPositionChangeObservable = new qt.d, this.onMaterialChangedObservable = new qt.d, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.ZT = tt.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = Rt.b.Red(), this.outlineWidth = .02, this.overlayColor = Rt.b.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.cI = !1, this.eI = !1, this.actionManager = null, this.ellipsoid = new Kt.o(.5, 1, .5), this.ellipsoidOffset = new Kt.o(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new Rt.d(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                RZ: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new qt.d, this._onCollisionPositionChange = function(tt, jt) {
                let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                jt.subtractToRef(bt._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, bt._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), bt._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > Nt.e.CollisionsEpsilon && bt.position.addInPlace(bt._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), dt && bt.onCollideObservable.notifyObservers(dt), bt.onCollisionPositionChangeObservable.notifyObservers(bt.position)
              }, dt = this.Hx(), this.layerMask = dt.defaultRenderableLayerMask, dt.YKt(this), this._resyncLightSources(), this._uniformBuffer = new Vt.d(this.Hx().HI(), void 0, void 0, jt, !this.Hx().HI().isWebGPU), this._buildUniformLayout(), dt.performancePriority) {
              case 2:
                this.eI = !0;
              case 1:
                this.cI = !0, this.ZT = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(tt) {
            const jt = this._uniformBuffer;
            jt.ajt("world", tt), jt.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), jt.update()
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
          toString(tt) {
            let jt = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            jt += ", # of submeshes: " + (this.kN ? this.kN.length : 0);
            const bt = this._internalAbstractMeshDataInfo._skeleton;
            return bt && (jt += ", skeleton: " + bt.name), tt && (jt += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], jt += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.RZ ? "YES" : "NO")), jt
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== Qt.f.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(tt) {
            let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (jt || this.actionManager.isRecursive)) {
              if (!tt) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(tt)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(tt, !1) : null
          }
          _releaseRenderPassId(tt) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.kN) {
              for (const tt of this.kN) tt._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const tt of this.Hx().lights) tt.isEnabled() && tt.canAffectMesh(this) && this._lightSources.push(tt);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(tt) {
            const jt = tt.isEnabled() && tt.canAffectMesh(this),
              bt = this._lightSources.indexOf(tt);
            let dt = !1;
            if (-1 === bt) {
              if (!jt) return;
              this._lightSources.push(tt)
            } else {
              if (jt) return;
              dt = !0, this._lightSources.splice(bt, 1)
            }
            this._markSubMeshesAsLightDirty(dt)
          }
          _unBindEffect() {
            for (const tt of this.kN) tt.setEffect(null)
          }
          _removeLightSource(tt, jt) {
            const bt = this._lightSources.indexOf(tt); - 1 !== bt && (this._lightSources.splice(bt, 1), this._markSubMeshesAsLightDirty(jt))
          }
          _markSubMeshesAsDirty(tt) {
            if (this.kN)
              for (const jt of this.kN)
                for (let bt = 0; bt < jt._drawWrappers.length; ++bt) {
                  const dt = jt._drawWrappers[bt];
                  dt && dt.defines && dt.defines.markAllAsDirty && tt(dt.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((jt => jt.markAsLightDirty(tt)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((tt => tt.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((tt => tt.markAsMiscDirty()))
          }
          idt(tt) {
            return this._currentRenderId = Number.MAX_VALUE, super.idt(tt), this._isDirty = !0, this
          }
          resetDrawCache(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.kN)
              for (const bt of this.kN) bt.resetDrawCache(tt, jt)
          }
          get isBlocked() {
            return !1
          }
          getLOD(tt) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          WWt() {
            return null
          }
          getVerticesData(tt) {
            return null
          }
          setVerticesData(tt, jt, bt, dt) {
            return this
          }
          updateVerticesData(tt, jt, bt, dt) {
            return this
          }
          setIndices(tt, jt) {
            return this
          }
          isVerticesDataPresent(tt) {
            return !1
          }
          aE() {
            return this._masterMesh ? this._masterMesh.aE() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.aE()
          }
          setBoundingInfo(tt) {
            return this._boundingInfo = tt, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(tt, jt, bt) {
            return this._boundingInfo = new Jt.d(tt, jt, bt), this._boundingInfo
          }
          normalizeToUnitCube() {
            let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              bt = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(tt, jt, bt)
          }
          get useBones() {
            return this.skeleton && this.Hx().skeletonsEnabled && this.isVerticesDataPresent(Wt.m.MatricesIndicesKind) && this.isVerticesDataPresent(Wt.m.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(tt) {}
          _activate(tt, jt) {
            return this._renderId = tt, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === Qt.f.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get Xx() {
            return !1
          }
          get JWt() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(tt, jt, bt) {
            return this.position.addInPlace(this.calcMovePOV(tt, jt, bt)), this
          }
          calcMovePOV(tt, jt, bt) {
            const dt = new Kt.c;
            (this.rotationQuaternion ? this.rotationQuaternion : Kt.e.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(dt);
            const qt = Kt.o.Zero(),
              Wt = this.definedFacingForward ? -1 : 1;
            return Kt.o.TransformCoordinatesFromFloatsToRef(tt * Wt, jt, bt * Wt, dt, qt), qt
          }
          rotatePOV(tt, jt, bt) {
            return this.rotation.addInPlace(this.calcRotatePOV(tt, jt, bt)), this
          }
          calcRotatePOV(tt, jt, bt) {
            const dt = this.definedFacingForward ? 1 : -1;
            return new Kt.o(tt * dt, jt, bt * dt)
          }
          _refreshBoundingInfo(tt, jt) {
            if (tt) {
              const bt = (0, it.g)(tt, 0, this.getTotalVertices(), jt);
              this._boundingInfo ? this._boundingInfo.reConstruct(bt.minimum, bt.maximum) : this._boundingInfo = new Jt.d(bt.minimum, bt.maximum)
            }
            if (this.kN)
              for (let bt = 0; bt < this.kN.length; bt++) this.kN[bt].refreshBoundingInfo(tt);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(tt) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(tt.minimum, tt.maximum) : this._boundingInfo = new Jt.d(tt.minimum, tt.maximum), this.kN)
              for (let jt = 0; jt < this.kN.length; jt++) this.kN[jt].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(tt, jt, bt, dt, qt, Dt, Qt) {
            ! function(tt, jt, bt, dt, qt, Dt, Qt) {
              const Ct = Kt.j.sI[0],
                Jt = Kt.j.Matrix[0],
                Vt = Kt.j.Matrix[1],
                pt = jt === Wt.m.NormalKind ? Kt.o.TransformNormalFromFloatsToRef : Kt.o.TransformCoordinatesFromFloatsToRef;
              for (let Wt = 0, It = 0; Wt < tt.length; Wt += 3, It += 4) {
                let jt, Tt;
                for (Jt.reset(), jt = 0; jt < 4; jt++) Tt = qt[It + jt], Tt > 0 && (Kt.c.FromFloat32ArrayToRefScaled(bt, Math.floor(16 * dt[It + jt]), Tt, Vt), Jt.addToSelf(Vt));
                if (Dt && Qt)
                  for (jt = 0; jt < 4; jt++) Tt = Qt[It + jt], Tt > 0 && (Kt.c.FromFloat32ArrayToRefScaled(bt, Math.floor(16 * Dt[It + jt]), Tt, Vt), Jt.addToSelf(Vt));
                pt(tt[Wt], tt[Wt + 1], tt[Wt + 2], Jt, Ct), Ct.toArray(tt, Wt)
              }
            }(tt, jt, bt, dt, qt, Dt, Qt)
          }
          _getData(jt, bt) {
            let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wt.m.PositionKind;
            const qt = jt.cache,
              Dt = tt => {
                if (qt) {
                  const jt = qt._vertexData || (qt._vertexData = {});
                  return jt[tt] || this.copyVerticesData(tt, jt), jt[tt]
                }
                return this.getVerticesData(tt)
              };
            if (bt || (bt = Dt(dt)), !bt) return null;
            qt ? (qt._outputData ? qt._outputData.set(bt) : qt._outputData = new Float32Array(bt), bt = qt._outputData) : (jt.applyMorph && this.morphTargetManager || jt.applySkeleton && this.skeleton || jt.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (bt = bt.slice()), jt.applyMorph && this.morphTargetManager && function(tt, jt, bt) {
              let dt;
              switch (jt) {
                case Wt.m.PositionKind:
                  dt = tt => tt.getPositions();
                  break;
                case Wt.m.NormalKind:
                  dt = tt => tt.getNormals();
                  break;
                case Wt.m.TangentKind:
                  dt = tt => tt.getTangents();
                  break;
                case Wt.m.UVKind:
                  dt = tt => tt.getUVs();
                  break;
                case Wt.m.UV2Kind:
                  dt = tt => tt.getUV2s();
                  break;
                case Wt.m.ColorKind:
                  dt = tt => tt.getColors();
                  break;
                default:
                  return
              }
              for (let qt = 0; qt < tt.length; qt++) {
                let jt = tt[qt];
                for (let Kt = 0; Kt < bt.numTargets; Kt++) {
                  const Wt = bt.getTarget(Kt),
                    Dt = Wt.influence;
                  if (0 !== Dt) {
                    const bt = dt(Wt);
                    bt && (jt += (bt[qt] - tt[qt]) * Dt)
                  }
                }
                tt[qt] = jt
              }
            }(bt, dt, this.morphTargetManager);
            const Qt = this.bakedVertexAnimationManager;
            let Ct = !1;
            if (jt.applyBakedVertexAnimation && Qt?.isEnabled) {
              const tt = Dt(Wt.m.MatricesIndicesKind),
                qt = Dt(Wt.m.MatricesWeightsKind);
              if (qt && tt) {
                const Kt = this.numBoneInfluencers > 4,
                  Jt = Kt ? Dt(Wt.m.MatricesIndicesExtraKind) : null,
                  Vt = Kt ? Dt(Wt.m.MatricesWeightsExtraKind) : null;
                Ct = Mt(bt, dt, Qt, jt.bakedVertexAnimationSettings ?? Qt.animationParameters, tt, qt, Jt, Vt, this.numBoneInfluencers)
              }
            }
            if (!Ct && jt.applySkeleton && this.skeleton) {
              const jt = Dt(Wt.m.MatricesIndicesKind),
                qt = Dt(Wt.m.MatricesWeightsKind);
              if (qt && jt) {
                const Kt = this.numBoneInfluencers > 4,
                  Qt = Kt ? Dt(Wt.m.MatricesIndicesExtraKind) : null,
                  Ct = Kt ? Dt(Wt.m.MatricesWeightsExtraKind) : null,
                  Jt = this.skeleton.getTransformMatrices(this);
                tt._ApplySkeleton(bt, dt, Jt, jt, qt, Qt, Ct)
              }
            }
            if (!1 !== jt.updatePositionsArray && dt === Wt.m.PositionKind) {
              const tt = this._internalAbstractMeshDataInfo._positions || [],
                jt = tt.length;
              if (tt.length = bt.length / 3, jt < tt.length)
                for (let bt = jt; bt < tt.length; bt++) tt[bt] = new Kt.o;
              for (let dt = 0, qt = 0; dt < tt.length; dt++, qt += 3) tt[dt].ljt(bt[qt], bt[qt + 1], bt[qt + 2]);
              this._internalAbstractMeshDataInfo._positions = tt
            }
            return bt
          }
          getNormalsData() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: tt,
              applyMorph: jt,
              updatePositionsArray: !1
            }, null, Wt.m.NormalKind)
          }
          W8() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: tt,
              applyMorph: jt,
              updatePositionsArray: !1
            }, bt, Wt.m.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Jt.d(Kt.o.Zero(), Kt.o.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(tt) {
            if (!this.kN) return this;
            const jt = this.kN.length;
            for (let bt = 0; bt < jt; bt++) {
              const dt = this.kN[bt];
              (jt > 1 || !dt.IsGlobal) && dt.updateBoundingInfo(tt)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.eI || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(tt) {
            return this.aE().isInFrustum(tt, this.cullingStrategy)
          }
          isCompletelyInFrustum(tt) {
            return this.aE().isCompletelyInFrustum(tt)
          }
          dWt(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              bt = arguments.length > 2 ? arguments[2] : void 0;
            const dt = this.aE(),
              qt = tt.aE();
            if (dt.intersects(qt, jt)) return !0;
            if (bt)
              for (const Kt of this.getChildMeshes())
                if (Kt.dWt(tt, jt, !0)) return !0;
            return !1
          }
          intersectsPoint(tt) {
            return this.aE().intersectsPoint(tt)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(tt) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = tt
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(tt) {
            let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const bt = this.Hx().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = bt.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, bt.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, tt, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, jt), this
          }
          _collideForSubMesh(tt, jt, bt) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!tt._lastColliderWorldVertices || !tt._lastColliderTransformMatrix.equals(jt)) {
              tt._lastColliderTransformMatrix = jt.clone(), tt._lastColliderWorldVertices = [], tt._trianglePlanes = [];
              const bt = tt.verticesStart,
                dt = tt.verticesStart + tt.verticesCount;
              for (let qt = bt; qt < dt; qt++) tt._lastColliderWorldVertices.push(Kt.o.TransformCoordinates(this._positions[qt], jt))
            }
            return bt._collide(tt._trianglePlanes, tt._lastColliderWorldVertices, this.WWt(), tt.indexStart, tt.indexStart + tt.indexCount, tt.verticesStart, !!tt.UI(), this, this._shouldConvertRHS(), 7 === tt.UI()?.fillMode), this
          }
          _processCollisionsForSubMeshes(tt, jt) {
            const bt = this._scene.getCollidingSubMeshCandidates(this, tt),
              dt = bt.length;
            for (let qt = 0; qt < dt; qt++) {
              const Kt = bt.data[qt];
              dt > 1 && !Kt._checkCollision(tt) || this._collideForSubMesh(Kt, jt, tt)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(tt) {
            if (!this.aE()._checkCollision(tt)) return this;
            const jt = Kt.j.Matrix[0],
              bt = Kt.j.Matrix[1];
            return Kt.c.ScalingToRef(1 / tt._radius.x, 1 / tt._radius.y, 1 / tt._radius.z, jt), this.worldMatrixFromCache.multiplyToRef(jt, bt), this._processCollisionsForSubMeshes(tt, bt), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(tt, jt, bt) {
            let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              qt = arguments.length > 4 ? arguments[4] : void 0,
              Wt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const Dt = new Ct.b,
              Qt = this.getClassName(),
              Jt = "InstancedLinesMesh" === Qt || "LinesMesh" === Qt || "GreasedLineMesh" === Qt ? this.intersectionThreshold : 0,
              Vt = this.aE();
            if (!this.kN) return Dt;
            if (!Wt && (!tt.intersectsSphere(Vt.PKt, Jt) || !tt.intersectsBox(Vt.boundingBox, Jt))) return Dt;
            if (dt) return Dt.hit = !Wt, Dt.pickedMesh = Wt ? null : this, Dt.distance = Wt ? 0 : Kt.o.Distance(tt.origin, Vt.PKt.center), Dt.subMeshId = 0, Dt;
            if (!this._generatePointsArray()) return Dt;
            let pt = null;
            const It = this._scene.getIntersectingSubMeshCandidates(this, tt),
              Tt = It.length;
            let nt = !1;
            for (let Kt = 0; Kt < Tt; Kt++) {
              const tt = It.data[Kt].UI();
              if (tt && (7 == tt.fillMode || 0 == tt.fillMode || 1 == tt.fillMode || 2 == tt.fillMode || 4 == tt.fillMode)) {
                nt = !0;
                break
              }
            }
            if (!nt) return Dt.hit = !0, Dt.pickedMesh = this, Dt.distance = Kt.o.Distance(tt.origin, Vt.PKt.center), Dt.subMeshId = -1, Dt;
            for (let Kt = 0; Kt < Tt; Kt++) {
              const dt = It.data[Kt];
              if (Tt > 1 && !Wt && !dt.canIntersects(tt)) continue;
              const qt = dt.intersects(tt, this._positions, this.WWt(), jt, bt);
              if (qt && (jt || !pt || qt.distance < pt.distance) && (pt = qt, pt.subMeshId = dt._id, pt._internalSubMeshId = Kt, jt)) break
            }
            if (pt) {
              const jt = qt ?? this.getWorldMatrix(),
                bt = Kt.j.sI[0],
                dt = Kt.j.sI[1];
              Kt.o.TransformCoordinatesToRef(tt.origin, jt, bt), tt.direction.scaleToRef(pt.distance, dt);
              const Wt = Kt.o.TransformNormal(dt, jt).addInPlace(bt);
              return Dt.hit = !0, Dt.distance = Kt.o.Distance(bt, Wt), Dt.pickedPoint = Wt, Dt.pickedMesh = this, Dt.bu = pt.bu || 0, Dt.bv = pt.bv || 0, Dt.subMeshFaceId = pt.faceId, Dt.faceId = pt.faceId + It.data[pt._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), Dt.subMeshId = pt.subMeshId, Dt
            }
            return Dt
          }
          clone(tt, jt, bt) {
            return null
          }
          releaseSubMeshes() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.kN)
              for (; this.kN.length;) this.kN[0].dispose(tt);
            else this.kN = [];
            return this
          }
          dispose(tt) {
            let jt, bt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const dt = this.Hx();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), dt.freeActiveMeshes(), dt.freeRenderingGroups(), dt.renderingManager.maintainStateBetweenFrames && dt.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((tt => tt !== this && tt.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), jt = 0; jt < this._intersectionsInProgress.length; jt++) {
              const tt = this._intersectionsInProgress[jt],
                bt = tt._intersectionsInProgress.indexOf(this);
              tt._intersectionsInProgress.splice(bt, 1)
            }
            this._intersectionsInProgress.length = 0;
            const qt = dt.lights;
            for (const Wt of qt) {
              let tt = Wt.includedOnlyMeshes.indexOf(this); - 1 !== tt && Wt.includedOnlyMeshes.splice(tt, 1), tt = Wt.excludedMeshes.indexOf(this), -1 !== tt && Wt.excludedMeshes.splice(tt, 1);
              const jt = Wt.getShadowGenerators();
              if (jt) {
                const bt = jt.values();
                for (let jt = bt.next(); !0 !== jt.done; jt = bt.next()) {
                  const bt = jt.value.getShadowMap();
                  bt && bt.renderList && (tt = bt.renderList.indexOf(this), -1 !== tt && bt.renderList.splice(tt, 1))
                }
              }
            }
            this.releaseSubMeshes(dt._isDisposing);
            const Kt = dt.HI();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Kt.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Kt.wipeCaches(), dt.sZ(this), this._parentContainer) {
              const tt = this._parentContainer.meshes.indexOf(this);
              tt > -1 && this._parentContainer.meshes.splice(tt, 1), this._parentContainer = null
            }
            if (bt && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !tt)
              for (jt = 0; jt < dt.Dv.length; jt++) dt.Dv[jt].emitter === this && (dt.Dv[jt].dispose(), jt--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(tt, bt)
          }
          _initFacetData() {
            const tt = this._internalAbstractMeshDataInfo._facetData;
            tt.facetNormals || (tt.facetNormals = []), tt.facetPositions || (tt.facetPositions = []), tt.facetPartitioning || (tt.facetPartitioning = new Array), tt.facetNb = this.WWt().length / 3 | 0, tt.partitioningSubdivisions = tt.partitioningSubdivisions ? tt.partitioningSubdivisions : 10, tt.partitioningBBoxRatio = tt.partitioningBBoxRatio ? tt.partitioningBBoxRatio : 1.01;
            for (let jt = 0; jt < tt.facetNb; jt++) tt.facetNormals[jt] = Kt.o.Zero(), tt.facetPositions[jt] = Kt.o.Zero();
            return tt.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const tt = this._internalAbstractMeshDataInfo._facetData;
            tt.facetDataEnabled || this._initFacetData();
            const jt = this.getVerticesData(Wt.m.PositionKind),
              bt = this.WWt(),
              dt = this.getVerticesData(Wt.m.NormalKind)?.slice(),
              qt = this.aE();
            if (tt.facetDepthSort && !tt.facetDepthSortEnabled) {
              if (tt.facetDepthSortEnabled = !0, bt instanceof Uint16Array) tt.depthSortedIndices = new Uint16Array(bt);
              else if (bt instanceof Uint32Array) tt.depthSortedIndices = new Uint32Array(bt);
              else {
                let jt = !1;
                for (let tt = 0; tt < bt.length; tt++)
                  if (bt[tt] > 65535) {
                    jt = !0;
                    break
                  } tt.depthSortedIndices = jt ? new Uint32Array(bt) : new Uint16Array(bt)
              }
              if (tt.facetDepthSortFunction = function(tt, jt) {
                  return jt.sqDistance - tt.sqDistance
                }, !tt.facetDepthSortFrom) {
                const jt = this.Hx().activeCamera;
                tt.facetDepthSortFrom = jt ? jt.position : Kt.o.Zero()
              }
              tt.depthSortedFacets = [];
              for (let jt = 0; jt < tt.facetNb; jt++) {
                const bt = {
                  ind: 3 * jt,
                  sqDistance: 0
                };
                tt.depthSortedFacets.push(bt)
              }
              tt.invertedMatrix = Kt.c.Identity(), tt.facetDepthSortOrigin = Kt.o.Zero()
            }
            tt.bbSize.x = qt.maximum.x - qt.minimum.x > zt.b ? qt.maximum.x - qt.minimum.x : zt.b, tt.bbSize.y = qt.maximum.y - qt.minimum.y > zt.b ? qt.maximum.y - qt.minimum.y : zt.b, tt.bbSize.z = qt.maximum.z - qt.minimum.z > zt.b ? qt.maximum.z - qt.minimum.z : zt.b;
            let Qt = tt.bbSize.x > tt.bbSize.y ? tt.bbSize.x : tt.bbSize.y;
            if (Qt = Qt > tt.bbSize.z ? Qt : tt.bbSize.z, tt.subDiv.max = tt.partitioningSubdivisions, tt.subDiv.X = Math.floor(tt.subDiv.max * tt.bbSize.x / Qt), tt.subDiv.Y = Math.floor(tt.subDiv.max * tt.bbSize.y / Qt), tt.subDiv.Z = Math.floor(tt.subDiv.max * tt.bbSize.z / Qt), tt.subDiv.X = tt.subDiv.X < 1 ? 1 : tt.subDiv.X, tt.subDiv.Y = tt.subDiv.Y < 1 ? 1 : tt.subDiv.Y, tt.subDiv.Z = tt.subDiv.Z < 1 ? 1 : tt.subDiv.Z, tt.facetParameters.facetNormals = this.getFacetLocalNormals(), tt.facetParameters.facetPositions = this.getFacetLocalPositions(), tt.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), tt.facetParameters.bInfo = qt, tt.facetParameters.bbSize = tt.bbSize, tt.facetParameters.subDiv = tt.subDiv, tt.facetParameters.ratio = this.partitioningBBoxRatio, tt.facetParameters.depthSort = tt.facetDepthSort, tt.facetDepthSort && tt.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(tt.invertedMatrix), Kt.o.TransformCoordinatesToRef(tt.facetDepthSortFrom, tt.invertedMatrix, tt.facetDepthSortOrigin), tt.facetParameters.distanceTo = tt.facetDepthSortOrigin), tt.facetParameters.depthSortedFacets = tt.depthSortedFacets, dt && Dt.d.ComputeNormals(jt, bt, dt, tt.facetParameters), tt.facetDepthSort && tt.facetDepthSortEnabled) {
              tt.depthSortedFacets.sort(tt.facetDepthSortFunction);
              const jt = tt.depthSortedIndices.length / 3 | 0;
              for (let dt = 0; dt < jt; dt++) {
                const jt = tt.depthSortedFacets[dt].ind;
                tt.depthSortedIndices[3 * dt] = bt[jt], tt.depthSortedIndices[3 * dt + 1] = bt[jt + 1], tt.depthSortedIndices[3 * dt + 2] = bt[jt + 2]
              }
              this.updateIndices(tt.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const tt = this._internalAbstractMeshDataInfo._facetData;
            return tt.facetNormals || this.updateFacetData(), tt.facetNormals
          }
          getFacetLocalPositions() {
            const tt = this._internalAbstractMeshDataInfo._facetData;
            return tt.facetPositions || this.updateFacetData(), tt.facetPositions
          }
          getFacetLocalPartitioning() {
            const tt = this._internalAbstractMeshDataInfo._facetData;
            return tt.facetPartitioning || this.updateFacetData(), tt.facetPartitioning
          }
          getFacetPosition(tt) {
            const jt = Kt.o.Zero();
            return this.getFacetPositionToRef(tt, jt), jt
          }
          getFacetPositionToRef(tt, jt) {
            const bt = this.getFacetLocalPositions()[tt],
              dt = this.getWorldMatrix();
            return Kt.o.TransformCoordinatesToRef(bt, dt, jt), this
          }
          getFacetNormal(tt) {
            const jt = Kt.o.Zero();
            return this.getFacetNormalToRef(tt, jt), jt
          }
          getFacetNormalToRef(tt, jt) {
            const bt = this.getFacetLocalNormals()[tt];
            return Kt.o.TransformNormalToRef(bt, this.getWorldMatrix(), jt), this
          }
          getFacetsAtLocalCoordinates(tt, jt, bt) {
            const dt = this.aE(),
              qt = this._internalAbstractMeshDataInfo._facetData,
              Kt = Math.floor((tt - dt.minimum.x * qt.partitioningBBoxRatio) * qt.subDiv.X * qt.partitioningBBoxRatio / qt.bbSize.x),
              Wt = Math.floor((jt - dt.minimum.y * qt.partitioningBBoxRatio) * qt.subDiv.Y * qt.partitioningBBoxRatio / qt.bbSize.y),
              Dt = Math.floor((bt - dt.minimum.z * qt.partitioningBBoxRatio) * qt.subDiv.Z * qt.partitioningBBoxRatio / qt.bbSize.z);
            return Kt < 0 || Kt > qt.subDiv.max || Wt < 0 || Wt > qt.subDiv.max || Dt < 0 || Dt > qt.subDiv.max ? null : qt.facetPartitioning[Kt + qt.subDiv.max * Wt + qt.subDiv.max * qt.subDiv.max * Dt]
          }
          getClosestFacetAtCoordinates(tt, jt, bt, dt) {
            let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Wt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Dt = this.getWorldMatrix(),
              Qt = Kt.j.Matrix[5];
            Dt.invertToRef(Qt);
            const Ct = Kt.j.sI[8];
            Kt.o.TransformCoordinatesFromFloatsToRef(tt, jt, bt, Qt, Ct);
            const Jt = this.getClosestFacetAtLocalCoordinates(Ct.x, Ct.y, Ct.z, dt, qt, Wt);
            return dt && Kt.o.TransformCoordinatesFromFloatsToRef(dt.x, dt.y, dt.z, Dt, dt), Jt
          }
          getClosestFacetAtLocalCoordinates(tt, jt, bt, dt) {
            let qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              It = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              Tt = null;
            const nt = this.getFacetLocalPositions(),
              ot = this.getFacetLocalNormals(),
              rt = this.getFacetsAtLocalCoordinates(tt, jt, bt);
            if (!rt) return null;
            let it, Rt, zt, lt, Bt = Number.MAX_VALUE;
            for (let Yt = 0; Yt < rt.length; Yt++) Rt = rt[Yt], zt = ot[Rt], lt = nt[Rt], Dt = (tt - lt.x) * zt.x + (jt - lt.y) * zt.y + (bt - lt.z) * zt.z, (!pt || pt && It && Dt >= 0 || pt && !It && Dt <= 0) && (Dt = zt.x * lt.x + zt.y * lt.y + zt.z * lt.z, Qt = -(zt.x * tt + zt.y * jt + zt.z * bt - Dt) / (zt.x * zt.x + zt.y * zt.y + zt.z * zt.z), Ct = tt + zt.x * Qt, Jt = jt + zt.y * Qt, Vt = bt + zt.z * Qt, qt = Ct - tt, Kt = Jt - jt, Wt = Vt - bt, it = qt * qt + Kt * Kt + Wt * Wt, it < Bt && (Bt = it, Tt = Rt, dt && (dt.x = Ct, dt.y = Jt, dt.z = Vt)));
            return Tt
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const tt = this._internalAbstractMeshDataInfo._facetData;
            return tt.facetDataEnabled && (tt.facetDataEnabled = !1, tt.facetPositions = [], tt.facetNormals = [], tt.facetPartitioning = new Array, tt.facetParameters = {}, tt.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(tt, jt) {
            return this
          }
          createNormals(tt) {
            const jt = this.getVerticesData(Wt.m.PositionKind),
              bt = this.WWt();
            let dt;
            return dt = this.isVerticesDataPresent(Wt.m.NormalKind) ? this.getVerticesData(Wt.m.NormalKind) : [], Dt.d.ComputeNormals(jt, bt, dt, {
              useRightHandedSystem: this.Hx().useRightHandedSystem
            }), this.setVerticesData(Wt.m.NormalKind, dt, tt), this
          }
          async optimizeIndicesAsync() {
            const tt = this.WWt();
            if (!tt) return this;
            const {
              OptimizeIndices: jt
            } = await bt.e(670).then((() => bt(54935)));
            return jt(tt), this.setIndices(tt, this.getTotalVertices()), this
          }
          alignWithNormal(tt, jt) {
            jt || (jt = lt.e.Y);
            const bt = Kt.j.sI[0],
              dt = Kt.j.sI[1];
            return Kt.o.CrossToRef(jt, tt, dt), Kt.o.CrossToRef(tt, dt, bt), this.rotationQuaternion ? Kt.e.RotationQuaternionFromAxisToRef(bt, tt, dt, this.rotationQuaternion) : Kt.o.RotationFromAxisToRef(bt, tt, dt, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, ot.m)("EdgesRenderer")
          }
          enableEdgesRendering(tt, jt, bt) {
            throw (0, ot.m)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.Dv.filter((tt => tt.emitter === this))
          }
        }, (() => {
          const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(pt[Symbol.metadata] ?? null) : void 0;
          jt = [Yt.j.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, dt.i)(tt, null, jt, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: tt => "_ApplySkeleton" in tt,
              get: tt => tt._ApplySkeleton
            },
            metadata: bt
          }, null, It), bt && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bt
          })
        })(), tt.OCCLUSION_TYPE_NONE = ((0, dt.l)(tt, It), 0), tt.OCCLUSION_TYPE_OPTIMISTIC = 1, tt.OCCLUSION_TYPE_STRICT = 2, tt.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, tt.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, tt.CULLINGSTRATEGY_STANDARD = 0, tt.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, tt.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, tt.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, tt.DefaultIsPickable = !0, tt
      })(),
      mt = !1;

    function et() {
      mt || (mt = !0, (0, vt.g)("BABYLON.AbstractMesh", st))
    }(It = st.prototype).createOrUpdateSubmeshesOctree ?? (It.createOrUpdateSubmeshesOctree = (0, ot.j)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Tt = st.prototype).getPhysicsImpostor ?? (Tt.getPhysicsImpostor = (0, ot.j)("AbstractMesh", "getPhysicsImpostor")), (nt = st.prototype).setPhysicsLinkWith ?? (nt.setPhysicsLinkWith = (0, ot.j)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(st.prototype, "occlusionRetryCount") || Object.defineProperty(st.prototype, "occlusionRetryCount", (0, ot.f)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(st.prototype, "occlusionType") || Object.defineProperty(st.prototype, "occlusionType", (0, ot.f)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(st.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(st.prototype, "occlusionQueryAlgorithmType", (0, ot.f)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(st.prototype, "isOccluded") || Object.defineProperty(st.prototype, "isOccluded", (0, ot.f)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(st.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(st.prototype, "isOcclusionQueryInProgress", (0, ot.f)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(st.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(st.prototype, "forceRenderingWhenOccluded", (0, ot.f)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(st.prototype, "occlusionForRenderPassId") || Object.defineProperty(st.prototype, "occlusionForRenderPassId", (0, ot.f)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(st.prototype, "decalMap") || Object.defineProperty(st.prototype, "decalMap", (0, ot.f)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(st.prototype, "qE") || Object.defineProperty(st.prototype, "qE", (0, ot.f)("AbstractMesh", "qE")), Object.getOwnPropertyDescriptor(st.prototype, "physicsImpostor") || Object.defineProperty(st.prototype, "physicsImpostor", (0, ot.f)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(st.prototype, "showBoundingBox") || Object.defineProperty(st.prototype, "showBoundingBox", (0, ot.f)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(st.prototype, "edgesRenderer") || Object.defineProperty(st.prototype, "edgesRenderer", (0, ot.f)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(st.prototype, "renderOutline") || Object.defineProperty(st.prototype, "renderOutline", (0, ot.f)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(st.prototype, "renderOverlay") || Object.defineProperty(st.prototype, "renderOverlay", (0, ot.f)("AbstractMesh", "renderOverlay"))
  },
  42244: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => rt
    });
    var dt = bt(38548),
      qt = bt(38663),
      Kt = bt(42237),
      Wt = bt(41955),
      Dt = bt(42106),
      Qt = bt(42253),
      Ct = bt(42113),
      Jt = bt(41912),
      Vt = bt(40187),
      pt = bt(41820),
      It = bt(42126),
      Tt = bt(38570),
      nt = bt(42256),
      ot = bt(41873);
    class rt {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(tt) {
        this._boundingBias ? this._boundingBias.Tm(tt) : this._boundingBias = tt.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(tt) {
        const jt = new rt(rt.RandomId(), tt.Hx());
        return jt.applyToMesh(tt), jt
      }
      get meshes() {
        return this._meshes
      }
      constructor(tt, jt, bt) {
        let qt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new dt.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new dt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = jt || Tt.d.LastCreatedScene, this._scene && (this.id = tt, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.HI(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = qt, null !== Wt && (this._totalVertices = Wt), bt ? this.setAllVerticesData(bt, qt) : null === Wt && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), Kt && (this.applyToMesh(Kt), Kt.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      Hx() {
        return this._scene
      }
      HI() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let tt = 0; tt < this._meshes.length; tt++)
          if (!this._meshes[tt].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const tt = new Set;
        for (const jt in this._vertexBuffers) tt.add(this._vertexBuffers[jt].getWrapperBuffer());
        tt.forEach((tt => {
          tt._rebuild()
        }))
      }
      setAllVerticesData(tt, jt) {
        tt.applyToGeometry(this, jt), this._notifyUpdate()
      }
      setVerticesData(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 ? arguments[3] : void 0;
        bt && Array.isArray(jt) && (jt = new Float32Array(jt));
        const qt = new Wt.m(this._engine, jt, tt, {
          updatable: bt,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: dt,
          label: "Geometry_" + this.id + "_" + tt
        });
        this.setVerticesBuffer(qt)
      }
      removeVerticesData(tt) {
        this._vertexBuffers[tt] && (this._vertexBuffers[tt].dispose(), delete this._vertexBuffers[tt]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const qt = tt.getKind();
        this._vertexBuffers[qt] && bt && this._vertexBuffers[qt].dispose(), tt._buffer && tt._ownsBuffer && tt._buffer._increaseReferences(), this._vertexBuffers[qt] = tt;
        const Kt = this._meshes,
          Dt = Kt.length;
        if (qt === Wt.m.PositionKind) {
          this._totalVertices = jt ?? tt._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : tt.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const bt = this._extend && this._extend.minimum || new dt.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            qt = this._extend && this._extend.maximum || new dt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let tt = 0; tt < Dt; tt++) {
            const jt = Kt[tt];
            jt.buildBoundingInfo(bt, qt), jt._createGlobalSubMesh(jt.isUnIndexed), jt.computeWorldMatrix(!0), jt.synchronizeInstances()
          }
        }
        this._notifyUpdate(qt)
      }
      updateVerticesDataDirectly(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const qt = this.getVertexBuffer(tt);
        qt && (qt.updateDirectly(jt, bt, dt), this._notifyUpdate(tt))
      }
      updateVerticesData(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = this.getVertexBuffer(tt);
        dt && (dt.update(jt), tt === Wt.m.PositionKind && this._updateBoundingInfo(bt, jt), this._notifyUpdate(tt))
      }
      _updateBoundingInfo(tt, jt) {
        if (tt && this._updateExtend(jt), this._resetPointsArrayCache(), tt) {
          const tt = this._meshes;
          for (const jt of tt) {
            jt.hasBoundingInfo ? jt.aE().reConstruct(this._extend.minimum, this._extend.maximum) : jt.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const tt = jt.kN;
            for (const jt of tt) jt.refreshBoundingInfo()
          }
        }
      }
      _bind(tt, jt, bt, dt) {
        if (!tt) return;
        void 0 === jt && (jt = this._indexBuffer);
        const qt = this.getVertexBuffers();
        if (!qt) return;
        if (jt != this._indexBuffer || !this._vertexArrayObjects && !dt) return void this._engine.bindBuffers(qt, jt, tt, bt);
        const Kt = dt || this._vertexArrayObjects,
          Wt = this._engine;
        Kt[tt.key] || (Kt[tt.key] = Wt.recordVertexArrayObject(qt, jt, tt, bt)), Wt.bindVertexArrayObject(Kt[tt.key], jt)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(tt, jt, bt) {
        const dt = this.getVertexBuffer(tt);
        return dt ? dt.getFloatData(this._totalVertices, bt || jt && 1 !== this._meshes.length) : null
      }
      copyVerticesData(tt, jt) {
        const bt = this.getVertexBuffer(tt);
        if (!bt) return;
        jt[tt] || (jt[tt] = new Float32Array(this._totalVertices * bt.getSize()));
        const dt = bt.getData();
        dt && (0, ot.e)(dt, bt.getSize(), bt.type, bt.byteOffset, bt.byteStride, bt.normalized, this._totalVertices, jt[tt])
      }
      isVertexBufferUpdatable(tt) {
        const jt = this._vertexBuffers[tt];
        return !!jt && jt.isUpdatable()
      }
      getVertexBuffer(tt) {
        return this.isReady() ? this._vertexBuffers[tt] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(tt) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[tt] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(tt)
      }
      getVerticesDataKinds() {
        const tt = [];
        let jt;
        if (!this._vertexBuffers && this._delayInfo)
          for (jt in this._delayInfo) tt.push(jt);
        else
          for (jt in this._vertexBuffers) tt.push(jt);
        return tt
      }
      updateIndices(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const dt = tt.length !== this._indices.length;
            if (bt || (this._indices = tt.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, tt, jt), dt)
              for (const tt of this._meshes) tt._createGlobalSubMesh(!0)
          } else this.setIndices(tt, null, !0)
      }
      setIndexBuffer(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = tt, this._totalVertices = jt, this._totalIndices = bt, tt.is32Bits = null === dt ? jt > 65535 : dt;
        for (const qt of this._meshes) qt._createGlobalSubMesh(!0), qt.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = tt, this._indexBufferIsUpdatable = bt, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, bt, "Geometry_" + this.id + "_IndexBuffer")), void 0 != jt && (this._totalVertices = jt);
        for (const qt of this._meshes) qt._createGlobalSubMesh(!dt), qt.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      WWt(tt, jt) {
        if (!this.isReady()) return null;
        const bt = this._indices;
        return jt || tt && 1 !== this._meshes.length ? bt.slice() : bt
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        tt && this._vertexArrayObjects && this._vertexArrayObjects[tt.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[tt.key]), delete this._vertexArrayObjects[tt.key])
      }
      releaseForMesh(tt, jt) {
        const bt = this._meshes,
          dt = bt.indexOf(tt); - 1 !== dt && (bt.splice(dt, 1), this._vertexArrayObjects && tt._invalidateInstanceVertexArrayObject(), tt._geometry = null, 0 === bt.length && jt && this.dispose())
      }
      applyToMesh(tt) {
        if (tt._geometry === this) return;
        const jt = tt._geometry;
        jt && jt.releaseForMesh(tt), this._vertexArrayObjects && tt._invalidateInstanceVertexArrayObject();
        const bt = this._meshes;
        tt._geometry = this, tt._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), bt.push(tt), this.isReady() ? this._applyToMesh(tt) : this._boundingInfo && tt.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!tt && (tt = this.getVerticesData(Wt.m.PositionKind), !tt)) return;
          this._extend = (0, It.g)(tt, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(tt) {
        for (const jt in this._vertexBuffers) {
          const bt = this._vertexBuffers[jt];
          bt._buffer.getBuffer() || bt.create(), jt === Wt.m.PositionKind && (this._extend || this._updateExtend(), tt.buildBoundingInfo(this._extend.minimum, this._extend.maximum), tt._createGlobalSubMesh(tt.isUnIndexed), tt._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), tt._syncGeometryWithMorphTargetManager(), tt.synchronizeInstances()
      }
      _notifyUpdate(tt) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, tt), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const jt of this._meshes) jt._markSubMeshesAsAttributesDirty()
      }
      load(tt, jt) {
        2 !== this.delayLoadState && (this.isReady() ? jt && jt() : (this.delayLoadState = 2, this._queueLoad(tt, jt)))
      }
      _queueLoad(tt, jt) {
        this.delayLoadingFile && (tt.addPendingData(this), (async () => {
          try {
            const bt = await tt._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void tt.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(bt), this), this.delayLoadState = 1, this._delayInfo = [], tt.removePendingData(this);
            const dt = this._meshes,
              qt = dt.length;
            for (let tt = 0; tt < qt; tt++) this._applyToMesh(dt[tt]);
            jt && jt()
          } catch (bt) {
            tt.removePendingData(this), tt.bM || Vt.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${bt}`)
          }
        })())
      }
      toLeftHanded() {
        const tt = this.WWt(!1);
        if (null != tt && tt.length > 0) {
          for (let jt = 0; jt < tt.length; jt += 3) {
            const bt = tt[jt + 0];
            tt[jt + 0] = tt[jt + 2], tt[jt + 2] = bt
          }
          this.setIndices(tt)
        }
        const jt = this.getVerticesData(Wt.m.PositionKind, !1);
        if (null != jt && jt.length > 0) {
          for (let tt = 0; tt < jt.length; tt += 3) jt[tt + 2] = -jt[tt + 2];
          this.setVerticesData(Wt.m.PositionKind, jt, !1)
        }
        const bt = this.getVerticesData(Wt.m.NormalKind, !1);
        if (null != bt && bt.length > 0) {
          for (let tt = 0; tt < bt.length; tt += 3) bt[tt + 2] = -bt[tt + 2];
          this.setVerticesData(Wt.m.NormalKind, bt, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const tt = this.getVerticesData(Wt.m.PositionKind);
        if (!tt || 0 === tt.length) return !1;
        for (let jt = 3 * this._positionsCache.length, bt = this._positionsCache.length; jt < tt.length; jt += 3, ++bt) this._positionsCache[bt] = dt.o.FromArray(tt, jt);
        for (let jt = 0, bt = 0; jt < tt.length; jt += 3, ++bt) this._positionsCache[bt].set(tt[0 + jt], tt[1 + jt], tt[2 + jt]);
        return this._positionsCache.length = tt.length / 3, this._positions = this._positionsCache, !0
      }
      bM() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const bt in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[bt]);
          this._vertexArrayObjects = {};
          const tt = this._meshes,
            jt = tt.length;
          for (let bt = 0; bt < jt; bt++) tt[bt]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const tt = this._meshes,
          jt = tt.length;
        let bt;
        for (bt = 0; bt < jt; bt++) this.releaseForMesh(tt[bt]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const dt in this._vertexBuffers) this._vertexBuffers[dt].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const tt = this._parentContainer.geometries.indexOf(this);
          tt > -1 && this._parentContainer.geometries.splice(tt, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(tt) {
        const jt = new rt(tt, this._scene),
          bt = this.WWt(void 0, !0);
        bt && jt.setIndices(bt);
        let dt, qt = !1;
        for (dt in this._vertexBuffers) {
          const tt = this.getVertexBuffer(dt),
            bt = tt.getData();
          if (!bt) continue;
          const Kt = tt.isUpdatable(),
            Dt = tt.getSize(),
            {
              type: Qt,
              byteOffset: Ct,
              byteStride: Jt,
              normalized: Vt
            } = tt;
          qt = qt || Kt;
          let pt = this._totalVertices;
          if (tt.getIsInstanced()) {
            let tt;
            tt = bt instanceof Array ? 4 * bt.length : bt.byteLength, pt = tt / Jt
          }
          const It = (0, ot.r)(bt, Dt, Qt, Ct, Jt, pt, !0),
            Tt = new Wt.m(this._engine, It, dt, {
              updatable: Kt,
              useBytes: !1,
              stride: Dt,
              size: Dt,
              offset: 0,
              type: Qt,
              normalized: Vt,
              takeBufferOwnership: !0,
              instanced: tt.getIsInstanced()
            });
          jt.setVerticesBuffer(Tt, pt)
        }
        for (dt in jt._updatable = qt, jt.delayLoadState = this.delayLoadState, jt.delayLoadingFile = this.delayLoadingFile, jt._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) jt._delayInfo = jt._delayInfo || [], jt._delayInfo.push(dt);
        return jt._boundingInfo = new Ct.d(this._extend.minimum, this._extend.maximum), jt
      }
      serialize() {
        const tt = {};
        return tt.id = this.id, tt.uniqueId = this.uniqueId, tt.updatable = this._updatable, pt.d && pt.d.HasTags(this) && (tt.tags = pt.d.GetTags(this)), tt
      }
      _toNumberArray(tt) {
        return Array.isArray(tt) ? tt : Array.prototype.slice.call(tt)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const tt in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, tt) && (this._vertexBuffers[tt]._buffer._data = null)
      }
      serializeVerticeData() {
        const tt = this.serialize();
        return this.isVerticesDataPresent(Wt.m.PositionKind) && (tt.positions = this._toNumberArray(this.getVerticesData(Wt.m.PositionKind)), this.isVertexBufferUpdatable(Wt.m.PositionKind) && (tt.positionsUpdatable = !0)), this.isVerticesDataPresent(Wt.m.NormalKind) && (tt.normals = this._toNumberArray(this.getVerticesData(Wt.m.NormalKind)), this.isVertexBufferUpdatable(Wt.m.NormalKind) && (tt.normalsUpdatable = !0)), this.isVerticesDataPresent(Wt.m.TangentKind) && (tt.tangents = this._toNumberArray(this.getVerticesData(Wt.m.TangentKind)), this.isVertexBufferUpdatable(Wt.m.TangentKind) && (tt.tangentsUpdatable = !0)), this.isVerticesDataPresent(Wt.m.UVKind) && (tt.uvs = this._toNumberArray(this.getVerticesData(Wt.m.UVKind)), this.isVertexBufferUpdatable(Wt.m.UVKind) && (tt.uvsUpdatable = !0)), this.isVerticesDataPresent(Wt.m.UV2Kind) && (tt.uvs2 = this._toNumberArray(this.getVerticesData(Wt.m.UV2Kind)), this.isVertexBufferUpdatable(Wt.m.UV2Kind) && (tt.uvs2Updatable = !0)), this.isVerticesDataPresent(Wt.m.UV3Kind) && (tt.uvs3 = this._toNumberArray(this.getVerticesData(Wt.m.UV3Kind)), this.isVertexBufferUpdatable(Wt.m.UV3Kind) && (tt.uvs3Updatable = !0)), this.isVerticesDataPresent(Wt.m.UV4Kind) && (tt.uvs4 = this._toNumberArray(this.getVerticesData(Wt.m.UV4Kind)), this.isVertexBufferUpdatable(Wt.m.UV4Kind) && (tt.uvs4Updatable = !0)), this.isVerticesDataPresent(Wt.m.UV5Kind) && (tt.uvs5 = this._toNumberArray(this.getVerticesData(Wt.m.UV5Kind)), this.isVertexBufferUpdatable(Wt.m.UV5Kind) && (tt.uvs5Updatable = !0)), this.isVerticesDataPresent(Wt.m.UV6Kind) && (tt.uvs6 = this._toNumberArray(this.getVerticesData(Wt.m.UV6Kind)), this.isVertexBufferUpdatable(Wt.m.UV6Kind) && (tt.uvs6Updatable = !0)), this.isVerticesDataPresent(Wt.m.ColorKind) && (tt.colors = this._toNumberArray(this.getVerticesData(Wt.m.ColorKind)), this.isVertexBufferUpdatable(Wt.m.ColorKind) && (tt.colorsUpdatable = !0)), this.isVerticesDataPresent(Wt.m.MatricesIndicesKind) && (tt.matricesIndices = this._toNumberArray(this.getVerticesData(Wt.m.MatricesIndicesKind)), tt.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(Wt.m.MatricesIndicesKind) && (tt.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(Wt.m.MatricesWeightsKind) && (tt.matricesWeights = this._toNumberArray(this.getVerticesData(Wt.m.MatricesWeightsKind)), this.isVertexBufferUpdatable(Wt.m.MatricesWeightsKind) && (tt.matricesWeightsUpdatable = !0)), tt.indices = this._toNumberArray(this.WWt()), tt
      }
      static ExtractFromMesh(tt, jt) {
        const bt = tt._geometry;
        return bt ? bt.copy(jt) : null
      }
      static RandomId() {
        return Jt.e.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(tt, jt) {
        for (let bt = 0; bt < jt.geometries.length; bt++)
          if (jt.geometries[bt]._loadedUniqueId === tt) return jt.geometries[bt];
        return null
      }
      static _ImportGeometry(tt, jt) {
        const bt = jt.Hx(),
          dt = tt.geometryUniqueId,
          Kt = tt.geometryId;
        if (dt || Kt) {
          const tt = dt ? this._GetGeometryByLoadedUniqueId(dt, bt) : bt.getGeometryById(Kt);
          tt && tt.applyToMesh(jt)
        } else if (tt instanceof ArrayBuffer) {
          const bt = jt._binaryInfo;
          if (bt.positionsAttrDesc && bt.positionsAttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.positionsAttrDesc.offset, bt.positionsAttrDesc.count);
            jt.setVerticesData(Wt.m.PositionKind, dt, !1)
          }
          if (bt.normalsAttrDesc && bt.normalsAttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.normalsAttrDesc.offset, bt.normalsAttrDesc.count);
            jt.setVerticesData(Wt.m.NormalKind, dt, !1)
          }
          if (bt.tangetsAttrDesc && bt.tangetsAttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.tangetsAttrDesc.offset, bt.tangetsAttrDesc.count);
            jt.setVerticesData(Wt.m.TangentKind, dt, !1)
          }
          if (bt.uvsAttrDesc && bt.uvsAttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.uvsAttrDesc.offset, bt.uvsAttrDesc.count);
            if (nt.c)
              for (let tt = 1; tt < dt.length; tt += 2) dt[tt] = 1 - dt[tt];
            jt.setVerticesData(Wt.m.UVKind, dt, !1)
          }
          if (bt.uvs2AttrDesc && bt.uvs2AttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.uvs2AttrDesc.offset, bt.uvs2AttrDesc.count);
            if (nt.c)
              for (let tt = 1; tt < dt.length; tt += 2) dt[tt] = 1 - dt[tt];
            jt.setVerticesData(Wt.m.UV2Kind, dt, !1)
          }
          if (bt.uvs3AttrDesc && bt.uvs3AttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.uvs3AttrDesc.offset, bt.uvs3AttrDesc.count);
            if (nt.c)
              for (let tt = 1; tt < dt.length; tt += 2) dt[tt] = 1 - dt[tt];
            jt.setVerticesData(Wt.m.UV3Kind, dt, !1)
          }
          if (bt.uvs4AttrDesc && bt.uvs4AttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.uvs4AttrDesc.offset, bt.uvs4AttrDesc.count);
            if (nt.c)
              for (let tt = 1; tt < dt.length; tt += 2) dt[tt] = 1 - dt[tt];
            jt.setVerticesData(Wt.m.UV4Kind, dt, !1)
          }
          if (bt.uvs5AttrDesc && bt.uvs5AttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.uvs5AttrDesc.offset, bt.uvs5AttrDesc.count);
            if (nt.c)
              for (let tt = 1; tt < dt.length; tt += 2) dt[tt] = 1 - dt[tt];
            jt.setVerticesData(Wt.m.UV5Kind, dt, !1)
          }
          if (bt.uvs6AttrDesc && bt.uvs6AttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.uvs6AttrDesc.offset, bt.uvs6AttrDesc.count);
            if (nt.c)
              for (let tt = 1; tt < dt.length; tt += 2) dt[tt] = 1 - dt[tt];
            jt.setVerticesData(Wt.m.UV6Kind, dt, !1)
          }
          if (bt.colorsAttrDesc && bt.colorsAttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.colorsAttrDesc.offset, bt.colorsAttrDesc.count);
            jt.setVerticesData(Wt.m.ColorKind, dt, !1, bt.colorsAttrDesc.stride)
          }
          if (bt.matricesIndicesAttrDesc && bt.matricesIndicesAttrDesc.count > 0) {
            const dt = new Int32Array(tt, bt.matricesIndicesAttrDesc.offset, bt.matricesIndicesAttrDesc.count),
              qt = [];
            for (let tt = 0; tt < dt.length; tt++) {
              const jt = dt[tt];
              qt.push(255 & jt), qt.push((65280 & jt) >> 8), qt.push((16711680 & jt) >> 16), qt.push(jt >> 24 & 255)
            }
            jt.setVerticesData(Wt.m.MatricesIndicesKind, qt, !1)
          }
          if (bt.matricesIndicesExtraAttrDesc && bt.matricesIndicesExtraAttrDesc.count > 0) {
            const dt = new Int32Array(tt, bt.matricesIndicesExtraAttrDesc.offset, bt.matricesIndicesExtraAttrDesc.count),
              qt = [];
            for (let tt = 0; tt < dt.length; tt++) {
              const jt = dt[tt];
              qt.push(255 & jt), qt.push((65280 & jt) >> 8), qt.push((16711680 & jt) >> 16), qt.push(jt >> 24 & 255)
            }
            jt.setVerticesData(Wt.m.MatricesIndicesExtraKind, qt, !1)
          }
          if (bt.matricesWeightsAttrDesc && bt.matricesWeightsAttrDesc.count > 0) {
            const dt = new Float32Array(tt, bt.matricesWeightsAttrDesc.offset, bt.matricesWeightsAttrDesc.count);
            jt.setVerticesData(Wt.m.MatricesWeightsKind, dt, !1)
          }
          if (bt.indicesAttrDesc && bt.indicesAttrDesc.count > 0) {
            const dt = new Int32Array(tt, bt.indicesAttrDesc.offset, bt.indicesAttrDesc.count);
            jt.setIndices(dt, null)
          }
          if (bt.subMeshesAttrDesc && bt.subMeshesAttrDesc.count > 0) {
            const dt = new Int32Array(tt, bt.subMeshesAttrDesc.offset, 5 * bt.subMeshesAttrDesc.count);
            jt.kN = [];
            for (let tt = 0; tt < bt.subMeshesAttrDesc.count; tt++) {
              const bt = dt[5 * tt + 0],
                qt = dt[5 * tt + 1],
                Kt = dt[5 * tt + 2],
                Wt = dt[5 * tt + 3],
                Qt = dt[5 * tt + 4];
              Dt.e.AddToMesh(bt, qt, Kt, Wt, Qt, jt)
            }
          }
        } else if (tt.positions && tt.normals && tt.indices) {
          if (jt.setVerticesData(Wt.m.PositionKind, tt.positions, tt.positions._updatable || tt.positionsUpdatable), jt.setVerticesData(Wt.m.NormalKind, tt.normals, tt.normals._updatable || tt.normalsUpdatable), tt.tangents && jt.setVerticesData(Wt.m.TangentKind, tt.tangents, tt.tangents._updatable || tt.tangentsUpdatable), tt.uvs && jt.setVerticesData(Wt.m.UVKind, tt.uvs, tt.uvs._updatable || tt.uvsUpdatable), tt.uvs2 && jt.setVerticesData(Wt.m.UV2Kind, tt.uvs2, tt.uvs2._updatable || tt.uvs2Updatable), tt.uvs3 && jt.setVerticesData(Wt.m.UV3Kind, tt.uvs3, tt.uvs3._updatable || tt.uvs3Updatable), tt.uvs4 && jt.setVerticesData(Wt.m.UV4Kind, tt.uvs4, tt.uvs4._updatable || tt.uvs4Updatable), tt.uvs5 && jt.setVerticesData(Wt.m.UV5Kind, tt.uvs5, tt.uvs5._updatable || tt.uvs5Updatable), tt.uvs6 && jt.setVerticesData(Wt.m.UV6Kind, tt.uvs6, tt.uvs6._updatable || tt.uvs6Updatable), tt.colors && jt.setVerticesData(Wt.m.ColorKind, qt.d.CheckColors4(tt.colors, tt.positions.length / 3), tt.colors._updatable), tt.matricesIndices)
            if (tt.matricesIndices._isExpanded || tt.matricesIndicesExpanded) delete tt.matricesIndices._isExpanded, delete tt.matricesIndicesExpanded, jt.setVerticesData(Wt.m.MatricesIndicesKind, tt.matricesIndices, tt.matricesIndices._updatable || tt.matricesIndicesUpdatable);
            else {
              const bt = [];
              for (let jt = 0; jt < tt.matricesIndices.length; jt++) {
                const dt = tt.matricesIndices[jt];
                bt.push(255 & dt), bt.push((65280 & dt) >> 8), bt.push((16711680 & dt) >> 16), bt.push(dt >> 24 & 255)
              }
              jt.setVerticesData(Wt.m.MatricesIndicesKind, bt, tt.matricesIndices._updatable || tt.matricesIndicesUpdatable)
            } if (tt.matricesIndicesExtra)
            if (tt.matricesIndicesExtraExpanded || tt.matricesIndicesExtra._isExpanded) delete tt.matricesIndices._isExpanded, delete tt.matricesIndicesExtraExpanded, jt.setVerticesData(Wt.m.MatricesIndicesExtraKind, tt.matricesIndicesExtra, tt.matricesIndicesExtra._updatable || tt.matricesIndicesExtraUpdatable);
            else {
              const bt = [];
              for (let jt = 0; jt < tt.matricesIndicesExtra.length; jt++) {
                const dt = tt.matricesIndicesExtra[jt];
                bt.push(255 & dt), bt.push((65280 & dt) >> 8), bt.push((16711680 & dt) >> 16), bt.push(dt >> 24 & 255)
              }
              jt.setVerticesData(Wt.m.MatricesIndicesExtraKind, bt, tt.matricesIndicesExtra._updatable || tt.matricesIndicesExtraUpdatable)
            } tt.matricesWeights && (rt._CleanMatricesWeights(tt, jt), jt.setVerticesData(Wt.m.MatricesWeightsKind, tt.matricesWeights, tt.matricesWeights._updatable)), tt.matricesWeightsExtra && jt.setVerticesData(Wt.m.MatricesWeightsExtraKind, tt.matricesWeightsExtra, tt.matricesWeights._updatable), jt.setIndices(tt.indices, null)
        }
        if (tt.kN) {
          jt.kN = [];
          for (let bt = 0; bt < tt.kN.length; bt++) {
            const dt = tt.kN[bt];
            Dt.e.AddToMesh(dt.materialIndex, dt.verticesStart, dt.verticesCount, dt.indexStart, dt.indexCount, jt)
          }
        }
        jt._shouldGenerateFlatShading && (jt.convertToFlatShadedMesh(), jt._shouldGenerateFlatShading = !1), jt.computeWorldMatrix(!0), bt.onMeshImportedObservable.notifyObservers(jt)
      }
      static _CleanMatricesWeights(tt, jt) {
        const bt = .001;
        if (!Qt.d.CleanBoneMatrixWeights) return;
        let dt;
        if (!(tt.skeletonId > -1)) return;
        {
          const bt = jt.Hx().getLastSkeletonById(tt.skeletonId);
          if (!bt) return;
          dt = bt.bones.length
        }
        const qt = jt.getVerticesData(Wt.m.MatricesIndicesKind),
          Kt = jt.getVerticesData(Wt.m.MatricesIndicesExtraKind),
          Dt = tt.matricesWeights,
          Ct = tt.matricesWeightsExtra,
          Jt = tt.numBoneInfluencer,
          Vt = Dt.length;
        for (let Wt = 0; Wt < Vt; Wt += 4) {
          let tt = 0,
            jt = -1;
          for (let dt = 0; dt < 4; dt++) {
            const qt = Dt[Wt + dt];
            tt += qt, qt < bt && jt < 0 && (jt = dt)
          }
          if (Ct)
            for (let dt = 0; dt < 4; dt++) {
              const qt = Ct[Wt + dt];
              tt += qt, qt < bt && jt < 0 && (jt = dt + 4)
            }
          if ((jt < 0 || jt > Jt - 1) && (jt = Jt - 1), tt > bt) {
            const jt = 1 / tt;
            for (let tt = 0; tt < 4; tt++) Dt[Wt + tt] *= jt;
            if (Ct)
              for (let tt = 0; tt < 4; tt++) Ct[Wt + tt] *= jt
          } else jt >= 4 ? (Ct[Wt + jt - 4] = 1 - tt, Kt[Wt + jt - 4] = dt) : (Dt[Wt + jt] = 1 - tt, qt[Wt + jt] = dt)
        }
        jt.setVerticesData(Wt.m.MatricesIndicesKind, qt), tt.matricesWeightsExtra && jt.setVerticesData(Wt.m.MatricesIndicesExtraKind, Kt)
      }
      static Parse(tt, jt, bt) {
        const qt = new rt(tt.id, jt, void 0, tt.updatable);
        return qt._loadedUniqueId = tt.uniqueId, pt.d && pt.d.AddTagsTo(qt, tt.tags), tt.delayLoadingFile ? (qt.delayLoadState = 4, qt.delayLoadingFile = bt + tt.delayLoadingFile, qt._boundingInfo = new Ct.d(dt.o.FromArray(tt.boundingBoxMinimum), dt.o.FromArray(tt.boundingBoxMaximum)), qt._delayInfo = [], tt.hasUVs && qt._delayInfo.push(Wt.m.UVKind), tt.hasUVs2 && qt._delayInfo.push(Wt.m.UV2Kind), tt.hasUVs3 && qt._delayInfo.push(Wt.m.UV3Kind), tt.hasUVs4 && qt._delayInfo.push(Wt.m.UV4Kind), tt.hasUVs5 && qt._delayInfo.push(Wt.m.UV5Kind), tt.hasUVs6 && qt._delayInfo.push(Wt.m.UV6Kind), tt.hasColors && qt._delayInfo.push(Wt.m.ColorKind), tt.hasMatricesIndices && qt._delayInfo.push(Wt.m.MatricesIndicesKind), tt.hasMatricesWeights && qt._delayInfo.push(Wt.m.MatricesWeightsKind), qt._delayLoadingFunction = Kt.d.ImportVertexData) : Kt.d.ImportVertexData(tt, qt), jt.pushGeometry(qt, !0), qt
      }
    }
  },
  42287: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Vt,
      e: () => Tt
    });
    var dt = bt(38548),
      qt = bt(40187),
      Kt = bt(42261),
      Wt = bt(42224),
      Dt = bt(40185),
      Qt = bt(42268),
      Ct = bt(41955),
      Jt = bt(38591);
    class Vt extends Kt.c {
      constructor(tt, jt) {
        super(tt, jt.Hx()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, jt.qjt(this), this._sourceMesh = jt, this._unIndexed = jt._unIndexed, this.position.Tm(jt.position), this.rotation.Tm(jt.rotation), this.iJ.Tm(jt.iJ), jt.rotationQuaternion && (this.rotationQuaternion = jt.rotationQuaternion.clone()), this.animations = jt.animations.slice();
        for (const bt of jt.getAnimationRanges()) null != bt && this.createAnimationRange(bt.name, bt.from, bt.to);
        if (this.infiniteDistance = jt.infiniteDistance, this.setPivotMatrix(jt.getPivotMatrix()), jt.skeleton || jt.morphTargetManager || !jt.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const tt = jt.aE();
          this.buildBoundingInfo(tt.minimum, tt.maximum)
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
      set receiveShadows(tt) {
        this._sourceMesh?.receiveShadows !== tt && qt.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(tt) {
        this._sourceMesh?.material !== tt && qt.d.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(tt) {
        this._sourceMesh?.visibility !== tt && qt.d.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(tt) {
        this._sourceMesh?.skeleton !== tt && qt.d.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(tt) {
        this._sourceMesh && tt !== this._sourceMesh.renderingGroupId && qt.d.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(tt) {
        this._sourceMesh && tt !== this._sourceMesh.meshBlendingTag && qt.d.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get VWt() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(tt) {
        return this._sourceMesh.createInstance(tt)
      }
      isReady() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(tt, !0)
      }
      getVerticesData(tt, jt, bt) {
        return this._sourceMesh.getVerticesData(tt, jt, bt)
      }
      copyVerticesData(tt, jt) {
        this._sourceMesh.copyVerticesData(tt, jt)
      }
      getVertexBuffer(tt, jt) {
        return this._sourceMesh.getVertexBuffer(tt, jt)
      }
      setVerticesData(tt, jt, bt, dt) {
        return this.VWt && this.VWt.setVerticesData(tt, jt, bt, dt), this.VWt
      }
      updateVerticesData(tt, jt, bt, dt) {
        return this.VWt && this.VWt.updateVerticesData(tt, jt, bt, dt), this.VWt
      }
      setIndices(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.VWt && this.VWt.setIndices(tt, jt), this.VWt
      }
      isVerticesDataPresent(tt) {
        return this._sourceMesh.isVerticesDataPresent(tt)
      }
      WWt() {
        return this._sourceMesh.WWt()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let tt, jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          bt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.aE().isLocked) return this;
        tt = "object" === typeof jt ? jt : {
          applySkeleton: jt,
          applyMorph: bt
        };
        const dt = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(tt, null, Ct.m.PositionKind), dt), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(tt, jt) {
        if (super._activate(tt, jt), this._sourceMesh.kN || qt.d.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, tt), jt) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== Qt.f.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new dt.c);
          const tt = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, dt.j.sI[7].Tm(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.Tm(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.Tm(dt.j.sI[7]), this._currentLOD._masterMesh = tt, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get Xx() {
        return !0
      }
      getLOD(tt) {
        if (!tt) return this;
        const jt = this.VWt.getLODLevels();
        if (jt && 0 !== jt.length) {
          const jt = this.aE();
          this._currentLOD = this.VWt.getLOD(tt, jt.PKt)
        } else this._currentLOD = this.VWt;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(tt) {
        return this.VWt._preActivateForIntermediateRendering(tt)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.kN)
          for (let tt = 0; tt < this._sourceMesh.kN.length; tt++) this._sourceMesh.kN[tt].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.aE().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const dt = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(tt);
        if (Dt.d.DeepCopy(this, dt, ["name", "kN", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "VWt", "Xx", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "JWt", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "bQt", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), jt && (dt.parent = jt), !bt)
          for (let qt = 0; qt < this.Hx().meshes.length; qt++) {
            const tt = this.Hx().meshes[qt];
            tt.parent === this && tt.clone(tt.name, dt)
          }
        return dt.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(dt), dt
      }
      dispose(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.Djt(this), super.dispose(tt, jt)
      }
      _serializeAsParent(tt) {
        super._serializeAsParent(tt), tt.parentId = this._sourceMesh.uniqueId, tt.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const dt = this.clone("Clone of " + (this.name || this.id), tt || this.parent, !0, jt && jt.newSourcedMesh);
        dt && bt && bt(this, dt);
        for (const qt of this.getChildTransformNodes(!0)) qt.instantiateHierarchy(dt, jt, bt);
        return dt
      }
    }
    let pt = !1;

    function It(tt, jt, bt, dt, qt) {
      for (let Kt = 0; Kt < jt.length; Kt++) {
        const Wt = tt[jt[Kt]] ?? 0,
          Dt = qt + bt[Kt];
        Wt.toArray ? Wt.toArray(dt, Dt) : Wt.copyToArray ? Wt.copyToArray(dt, Dt) : dt[Dt] = Wt
      }
    }

    function Tt() {
      pt || (pt = !0, Wt.d._instancedMeshFactory = (tt, jt) => {
        const bt = new Vt(tt, jt);
        if (jt.qE) {
          bt.qE = {};
          for (const tt in jt.qE) bt.qE[tt] = jt.qE[tt]
        }
        return bt
      }, Wt.d.prototype.yX = function(tt, jt) {
        if (!this.qE) {
          this.qE = {};
          for (const tt of this.instances) tt.qE = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.HI().getCaps().vertexArrayObject ? {} : void 0
        }), this.qE[tt] = null, this._userInstancedBuffersStorage.strides[tt] = jt;
        const bt = this._userInstancedBuffersStorage;
        bt.interleavedKinds = [], bt.interleavedOffsets = [], bt.interleavedRowStride = 0;
        for (const dt in bt.strides) bt.interleavedKinds.push(dt), bt.interleavedOffsets.push(bt.interleavedRowStride), bt.interleavedRowStride += bt.strides[dt];
        bt.interleavedData = new Float32Array(32 * bt.interleavedRowStride);
        for (const dt in bt.interleavedBuffers) bt.interleavedBuffers[dt].buffer.dispose();
        bt.interleavedBuffers = {}, bt.vertexBuffers[tt] = null;
        for (const dt of this.instances) dt.qE[tt] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, Wt.d.prototype._processInstancedBuffers = function(tt, jt) {
        const bt = this._userInstancedBuffersStorage,
          dt = bt.interleavedRowStride;
        if (!dt) return;
        const qt = tt ? tt.length : 0,
          Kt = (qt + 1) * dt;
        let Wt = bt.interleavedData;
        if (Wt.length < Kt) {
          let tt = Wt.length;
          for (; tt < Kt;) tt *= 2;
          Wt = bt.interleavedData = new Float32Array(tt)
        }
        const Dt = bt.interleavedKinds,
          Qt = bt.interleavedOffsets;
        let Jt = 0;
        jt && (It(this.qE, Dt, Qt, Wt, Jt), Jt += dt);
        for (let Ct = 0; Ct < qt; Ct++) It(tt[Ct].qE, Dt, Qt, Wt, Jt), Jt += dt;
        let Vt = "shared",
          pt = bt.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (Vt = this._instanceDataStorage.engine.currentRenderPassId, bt.renderPasses || (bt.renderPasses = {}), bt.renderPasses[Vt] || (bt.renderPasses[Vt] = {}), pt = bt.renderPasses[Vt]);
        const Tt = bt.interleavedBuffers[Vt];
        let nt = !Tt || Tt.data !== Wt;
        for (let Ct = 0; !nt && Ct < Dt.length; Ct++) nt = !pt[Dt[Ct]];
        if (!nt) return void Tt.buffer.updateDirectly(Wt, 0);
        Tt?.buffer.dispose();
        const ot = new Ct.b(this.HI(), Wt, !0, dt, !1, !0);
        for (let Ct = 0; Ct < Dt.length; Ct++) {
          const tt = Dt[Ct],
            jt = ot.createVertexBuffer(tt, Qt[Ct], bt.strides[tt]);
          jt.hashCode += jt.byteOffset * 2 ** 24, pt[tt] = jt
        }
        bt.interleavedBuffers[Vt] = {
          buffer: ot,
          data: Wt
        }, this._invalidateInstanceVertexArrayObject()
      }, Wt.d.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const tt in this._userInstancedBuffersStorage.vertexArrayObjects) this.HI().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[tt]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, Wt.d.prototype._disposeInstanceSpecificData = function() {
        for (const jt in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[jt].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const jt in this.qE) this._userInstancedBuffersStorage.vertexBuffers[jt] && this._userInstancedBuffersStorage.vertexBuffers[jt].dispose();
        const tt = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (tt) {
          for (const jt in tt) tt[jt].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.qE = {}
      }, (0, Jt.g)("BABYLON.InstancedMesh", Vt))
    }
  },
  42224: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => wt,
      g: () => tj,
      j: () => Xt
    });
    var dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt = bt(38578),
      it = bt(41912),
      Rt = bt(41846),
      zt = bt(40185),
      lt = bt(41820),
      Bt = bt(42233),
      Yt = bt(42030),
      Nt = bt(38548),
      vt = bt(38663),
      Ot = bt(42037),
      St = bt(41955),
      Mt = bt(42237),
      Ht = bt(42244),
      ct = bt(42261),
      st = bt(42106),
      mt = bt(42101),
      et = bt(42187),
      Ut = bt(42272),
      Gt = bt(42253),
      xt = bt(41818),
      ht = bt(40187),
      Zt = bt(38591),
      Pt = bt(41707),
      ut = bt(41986);
    class gt {
      constructor(tt, jt) {
        this.distanceOrScreenCoverage = tt, this.mesh = jt
      }
    }
    class Xt {}
    class Et {
      constructor() {
        this.batchCache = new yt(this), this.batchCacheReplacementModeInFrozenMode = new yt(this), this.instancesBufferSize = 2048
      }
    }
    class Ft {
      constructor() {
        this.renderPasses = {}
      }
    }
    class yt {
      constructor(tt) {
        this.parent = tt, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class Lt {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class kt {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const ft = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class wt extends ct.c {
      static _GetDefaultSideOrientation(tt) {
        return tt || wt.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(tt) {
        this._internalMeshDataInfo._useLODScreenCoverage = tt, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(tt) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== tt && (tt && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(St.m.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(St.m.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = tt, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new rt.d), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new rt.d), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new rt.d), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new rt.d), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new rt.d), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(tt) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(tt)
      }
      get JWt() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(tt) {
        this._internalMeshDataInfo._forcedInstanceCount = tt
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(tt) {
        this._internalMeshDataInfo._sideOrientation = tt, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === tt || !this._scene.useRightHandedSystem && 0 === tt
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(tt) {
        this.sideOrientation = tt, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(tt) {
        this._internalMeshDataInfo._overrideRenderingFillMode = tt
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(tt) {
        tt && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (tt.sideOrientation = null), this._setMaterial(tt)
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
      set isUnIndexed(tt) {
        this._unIndexed !== tt && (this._unIndexed = tt, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const tt = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return tt ? tt.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const tt = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return tt ? tt.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(tt) {
        this._instanceDataStorage.manualUpdate = tt
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(tt) {
        this._instanceDataStorage.previousManualUpdate = tt
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(tt) {
        this._instanceDataStorage.forceMatrixUpdates = tt
      }
      _copySource(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const qt = this.Hx();
        if (tt._geometry && tt._geometry.applyToMesh(this), zt.d.DeepCopy(tt, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "JWt", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "Xx", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "bQt", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = tt, qt.useClonedMeshMap && (tt._internalMeshDataInfo.meshMap || (tt._internalMeshDataInfo.meshMap = {}), tt._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = tt._originalBuilderSideOrientation, this._creationDataStorage = tt._creationDataStorage, tt._ranges) {
          const jt = tt._ranges;
          for (const tt in jt) Object.prototype.hasOwnProperty.call(jt, tt) && jt[tt] && this.createAnimationRange(tt, jt[tt].from, jt[tt].to)
        }
        if (tt.metadata && tt.metadata.clone ? this.metadata = tt.metadata.clone() : this.metadata = tt.metadata, this._internalMetadata = tt._internalMetadata, this.meshBlendingTag = tt.meshBlendingTag, lt.d && lt.d.HasTags(tt) && lt.d.AddTagsTo(this, lt.d.GetTags(tt, !0)), this.TY(tt.isEnabled(!1)), this.parent = tt.parent, this.setPivotMatrix(tt.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + tt.id, this.material = tt.material, !jt) {
          const qt = tt.getDescendants(!0);
          for (let tt = 0; tt < qt.length; tt++) {
            const Kt = qt[tt];
            Kt._isMesh ? (ft.parent = this, ft.doNotCloneChildren = jt, ft.clonePhysicsImpostor = bt, ft.cloneThinInstances = dt, Kt.clone(this.name + "." + Kt.name, ft)) : Kt.clone && Kt.clone(this.name + "." + Kt.name, this)
          }
        }
        if (tt.morphTargetManager && (this.morphTargetManager = tt.morphTargetManager), (0, Pt.c)(qt.getPhysicsEngine)) {
          const jt = qt.getPhysicsEngine();
          if (bt && jt)
            if (1 === jt.getPluginVersion()) {
              const bt = jt.getImpostorForPhysicsObject(tt);
              bt && (this.physicsImpostor = bt.clone(this))
            } else 2 === jt.getPluginVersion() && tt.physicsBody && tt.physicsBody.clone(this)
        }
        for (let Kt = 0; Kt < qt.Dv.length; Kt++) {
          const jt = qt.Dv[Kt];
          jt.emitter === tt && jt.clone(jt.name, this)
        }
        if (this.skeleton = tt.skeleton, dt && (tt._thinInstanceDataStorage.matrixData ? (this.njt("matrix", new Float32Array(tt._thinInstanceDataStorage.matrixData), 16, !tt._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = tt._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = tt._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = tt._thinInstanceDataStorage.matrixBufferSize, tt._userThinInstanceBuffersStorage)) {
          const jt = tt._userThinInstanceBuffersStorage;
          for (const tt in jt.data) this.njt(tt, new Float32Array(jt.data[tt]), jt.strides[tt], !jt.vertexBuffers?.[tt]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[tt] = jt.sizes[tt]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(tt) {
        let jt, bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Kt = arguments.length > 4 ? arguments[4] : void 0,
          Wt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(tt, bt), this._internalMeshDataInfo = new kt, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Lt, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = wt.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, bt = this.Hx(), this._instanceDataStorage = new Ft, this._instanceDataStorage.engine = bt.HI(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new Et), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (tt, jt, bt) => {
          tt && bt && (this._uniformBuffer ? this.transferToEffect(jt) : bt.bindOnlyWorldMatrix(jt))
        };
        let Dt = !1;
        if (dt && void 0 === dt._addToSceneRootNodes) {
          const tt = dt;
          jt = tt.parent ?? null, qt = tt.source ?? null, Kt = tt.doNotCloneChildren ?? !1, Wt = tt.clonePhysicsImpostor ?? !0, Dt = tt.cloneThinInstances ?? !1
        } else jt = dt;
        qt && this._copySource(qt, Kt, Wt, Dt), null !== jt && (this.parent = jt), this._instanceDataStorage.hardwareInstancedRendering = this.HI().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = tt => {
          tt.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new rt.d(this._internalMeshDataInfo._onMeshReadyObserverAdded), qt && qt.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const dt = 0 === this.getTotalVertices() || jt && jt.doNotInstantiate && (!0 === jt.doNotInstantiate || jt.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), tt || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        dt.parent = tt || this.parent, dt.position = this.position.clone(), dt.iJ = this.iJ.clone(), this.rotationQuaternion ? dt.rotationQuaternion = this.rotationQuaternion.clone() : dt.rotation = this.rotation.clone(), bt && bt(this, dt);
        for (const qt of this.getChildTransformNodes(!0)) "InstancedMesh" === qt.getClassName() && "Mesh" === dt.getClassName() && qt.VWt === this ? qt.instantiateHierarchy(dt, {
          doNotInstantiate: jt && jt.doNotInstantiate || !1,
          newSourcedMesh: dt
        }, bt) : qt.instantiateHierarchy(dt, jt, bt);
        return dt
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(tt) {
        let jt = super.toString(tt);
        if (jt += ", n vertices: " + this.getTotalVertices(), jt += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let bt = 0; bt < this.animations.length; bt++) jt += ", animation[0]: " + this.animations[bt].toString(tt);
        if (tt)
          if (this._geometry) {
            const tt = this.WWt(),
              bt = this.getVerticesData(St.m.PositionKind);
            bt && tt && (jt += ", flat shading: " + (bt.length / 3 === tt.length ? "YES" : "NO"))
          } else jt += ", flat shading: UNKNOWN";
        return jt
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const tt of this.instances) tt._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const tt = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((jt, bt) => jt.distanceOrScreenCoverage < bt.distanceOrScreenCoverage ? tt : jt.distanceOrScreenCoverage > bt.distanceOrScreenCoverage ? -tt : 0))
      }
      addLODLevel(tt, jt) {
        if (jt && jt._masterMesh) return ht.d.Warn("You cannot use a mesh as LOD level twice"), this;
        const bt = new gt(tt, jt);
        return this._internalMeshDataInfo._LODLevels.push(bt), jt && (jt._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(tt) {
        const jt = this._internalMeshDataInfo;
        for (let bt = 0; bt < jt._LODLevels.length; bt++) {
          const dt = jt._LODLevels[bt];
          if (dt.distanceOrScreenCoverage === tt) return dt.mesh
        }
        return null
      }
      removeLODLevel(tt) {
        const jt = this._internalMeshDataInfo;
        for (let bt = 0; bt < jt._LODLevels.length; bt++) jt._LODLevels[bt].mesh === tt && (jt._LODLevels.splice(bt, 1), tt && (tt._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(tt, jt) {
        const bt = this._internalMeshDataInfo;
        if (!bt._LODLevels || 0 === bt._LODLevels.length) return this;
        const dt = jt || this.aE().PKt,
          qt = tt.mode === Yt.d.ORTHOGRAPHIC_CAMERA ? tt.minZ : dt.centerWorld.subtract(tt.globalPosition).length();
        let Kt = qt,
          Wt = 1;
        if (bt._useLODScreenCoverage) {
          const jt = tt.screenArea;
          let bt = dt.radiusWorld * tt.minZ / qt;
          bt = bt * bt * Math.PI, Kt = bt / jt, Wt = -1
        }
        if (Wt * bt._LODLevels[bt._LODLevels.length - 1].distanceOrScreenCoverage > Wt * Kt) return this.onLODLevelSelection && this.onLODLevelSelection(Kt, this, this), this;
        for (let Dt = 0; Dt < bt._LODLevels.length; Dt++) {
          const tt = bt._LODLevels[Dt];
          if (Wt * tt.distanceOrScreenCoverage < Wt * Kt) {
            if (tt.mesh) {
              if (4 === tt.mesh.delayLoadState) return tt.mesh._checkDelayState(), this;
              if (2 === tt.mesh.delayLoadState) return this;
              tt.mesh._preActivate(), tt.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(Kt, this, tt.mesh), tt.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(Kt, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(tt, jt, bt, dt) {
        if (!this._geometry) return null;
        let qt = dt ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[tt]?.getFloatData(this.instances.length + 1, bt || jt && 1 !== this._geometry.meshes.length);
        return qt || (qt = this._geometry.getVerticesData(tt, jt, bt)), qt
      }
      copyVerticesData(tt, jt) {
        this._geometry && this._geometry.copyVerticesData(tt, jt)
      }
      getVertexBuffer(tt, jt) {
        return this._geometry ? (jt ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[tt]) ?? this._geometry.getVertexBuffer(tt) : null
      }
      isVerticesDataPresent(tt, jt) {
        return this._geometry ? !jt && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[tt] || this._geometry.isVerticesDataPresent(tt) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(tt)
      }
      isVertexBufferUpdatable(tt, jt) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(tt);
        if (!jt) {
          const jt = this._userInstancedBuffersStorage?.vertexBuffers[tt];
          if (jt) return jt.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(tt)
      }
      getVerticesDataKinds(tt) {
        if (!this._geometry) {
          const tt = [];
          if (this._delayInfo)
            for (const jt of this._delayInfo) tt.push(jt);
          return tt
        }
        const jt = this._geometry.getVerticesDataKinds();
        if (!tt && this._userInstancedBuffersStorage)
          for (const bt in this._userInstancedBuffersStorage.vertexBuffers) - 1 === jt.indexOf(bt) && jt.push(bt);
        return jt
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      WWt(tt, jt) {
        return this._geometry ? this._geometry.WWt(tt, jt) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(tt)) return !1;
        if (!this.kN || 0 === this.kN.length) return !0;
        if (!tt) return !0;
        const bt = this.HI(),
          dt = this.Hx(),
          qt = jt || bt.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const Kt = this.material || dt.defaultMaterial;
        if (Kt)
          if (Kt._storeEffectOnSubMeshes)
            for (const Dt of this.kN) {
              const tt = Dt.UI();
              if (tt)
                if (tt._storeEffectOnSubMeshes) {
                  if (!tt.isReadyForSubMesh(this, Dt, qt)) return !1
                } else if (!tt.isReady(this, qt)) return !1
            } else if (!Kt.isReady(this, qt)) return !1;
        const Wt = bt.currentRenderPassId;
        for (const Dt of this.lightSources) {
          const tt = Dt.getShadowGenerators();
          if (!tt) continue;
          const jt = tt.values();
          for (let dt = jt.next(); !0 !== dt.done; dt = jt.next()) {
            const tt = dt.value;
            if (tt && (!tt.getShadowMap()?.renderList || tt.getShadowMap()?.renderList && -1 !== tt.getShadowMap()?.renderList?.indexOf(this))) {
              const jt = tt.getShadowMap().renderPassIds ?? [bt.currentRenderPassId];
              for (let dt = 0; dt < jt.length; ++dt) {
                bt.currentRenderPassId = jt[dt];
                for (const jt of this.kN)
                  if (!tt.isReady(jt, qt, jt.UI()?.needAlphaBlendingForMesh(this) ?? !1)) return bt.currentRenderPassId = Wt, !1
              }
              bt.currentRenderPassId = Wt
            }
          }
        }
        for (const Dt of this._internalMeshDataInfo._LODLevels)
          if (Dt.mesh && !Dt.mesh.isReady(qt)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      GI() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(tt) {
        this._instanceDataStorage.overridenInstanceCount = tt
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const tt = this._instanceDataStorage.engine.currentRenderPassId;
        let jt = this._instanceDataStorage.renderPasses[tt];
        return jt || (jt = new Et, this._instanceDataStorage.renderPasses[tt] = jt), jt
      }
      _preActivate() {
        const tt = this._internalMeshDataInfo,
          jt = this.Hx().getRenderId();
        return tt._preActivateId === jt || (tt._preActivateId = jt, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(tt) {
        const jt = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return jt.visibleInstances && (jt.visibleInstances.intermediateDefaultRenderId = tt), this
      }
      _registerInstanceForRenderId(tt, jt) {
        const bt = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return bt.visibleInstances || (bt.visibleInstances = {
          defaultRenderId: jt,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), bt.visibleInstances[jt] || (void 0 === bt.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete bt.visibleInstances[bt.previousRenderId], bt.previousRenderId = jt, bt.visibleInstances[jt] = new Array), bt.visibleInstances[jt].push(tt), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.eI || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let tt, jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          bt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.aE().isLocked) return this;
        tt = "object" === typeof jt ? jt : {
          applySkeleton: jt,
          applyMorph: bt
        };
        const dt = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(tt, null, St.m.PositionKind), dt), this
      }
      _createGlobalSubMesh(tt) {
        const jt = this.getTotalVertices();
        if (!jt || !this.WWt()) return null;
        if (this.kN && this.kN.length > 0) {
          const bt = this.WWt();
          if (!bt) return null;
          const dt = bt.length;
          let qt = !1;
          if (tt) qt = !0;
          else
            for (const tt of this.kN) {
              if (tt.indexStart + tt.indexCount > dt) {
                qt = !0;
                break
              }
              if (tt.verticesStart + tt.verticesCount > jt) {
                qt = !0;
                break
              }
            }
          if (!qt) return this.kN[0]
        }
        return this.releaseSubMeshes(), new st.e(0, 0, jt, 0, this.getTotalIndices() || (this.isUnIndexed ? jt : 0), this)
      }
      subdivide(tt) {
        if (tt < 1) return;
        const jt = this.getTotalIndices();
        let bt = jt / tt | 0,
          dt = 0;
        for (; bt % 3 !== 0;) bt++;
        this.releaseSubMeshes();
        for (let qt = 0; qt < tt && !(dt >= jt); qt++) st.e.CreateFromIndices(0, dt, dt + bt >= jt ? jt - dt : bt, this, void 0, !1), dt += bt;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(tt, jt, bt, dt);
        else {
          const dt = new Mt.d;
          dt.set(jt, tt);
          const qt = this.Hx();
          new Ht.c(Ht.c.RandomId(), qt, dt, bt, this)
        }
        return this
      }
      removeVerticesData(tt) {
        this._geometry && this._geometry.removeVerticesData(tt)
      }
      markVerticesDataAsUpdatable(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bt = this.getVertexBuffer(tt);
        bt && bt.isUpdatable() !== jt && this.setVerticesData(tt, this.getVerticesData(tt), jt)
      }
      setVerticesBuffer(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = Ht.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(tt, bt, jt), this
      }
      updateVerticesData(tt, jt, bt, dt) {
        return this._geometry ? (dt ? (this.makeGeometryUnique(), this.updateVerticesData(tt, jt, bt, !1)) : this._geometry.updateVerticesData(tt, jt, bt), this) : this
      }
      updateMeshPositions(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bt = this.getVerticesData(St.m.PositionKind);
        if (!bt) return this;
        if (tt(bt), this.updateVerticesData(St.m.PositionKind, bt, !1, !1), jt) {
          const tt = this.WWt(),
            jt = this.getVerticesData(St.m.NormalKind);
          if (!jt) return this;
          Mt.d.ComputeNormals(bt, tt, jt), this.updateVerticesData(St.m.NormalKind, jt, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const tt = this._geometry,
          jt = this._geometry.copy(Ht.c.RandomId());
        return tt.releaseForMesh(this, !0), jt.applyToMesh(this), this
      }
      setIndexBuffer(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          qt = this._geometry;
        qt || (qt = new Ht.c(Ht.c.RandomId(), this.Hx(), void 0, void 0, this)), qt.setIndexBuffer(tt, jt, bt, dt)
      }
      setIndices(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(tt, jt, bt, dt);
        else {
          const dt = new Mt.d;
          dt.indices = tt;
          const qt = this.Hx();
          new Ht.c(Ht.c.RandomId(), qt, dt, bt, this, jt)
        }
        return this
      }
      updateIndices(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(tt, jt, bt), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(tt, jt, bt) {
        let dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const qt = this.Hx().HI();
        let Kt;
        if (this._unIndexed)
          if (this._getRenderingFillMode(bt) === mt.e.WireFrameFillMode) Kt = tt._getLinesIndexBuffer(this.WWt(), qt);
          else Kt = null;
        else switch (this._getRenderingFillMode(bt)) {
          case mt.e.PointFillMode:
            Kt = null;
            break;
          case mt.e.WireFrameFillMode:
            Kt = tt._getLinesIndexBuffer(this.WWt(), qt);
            break;
          default:
          case mt.e.TriangleFillMode:
            Kt = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(jt, Kt, dt)
      }
      _bindDirect(tt, jt) {
        let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(tt), bt && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const tt = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const jt in tt) this._userInstancedBuffersStorage.vertexBuffers[jt] = tt[jt]
          }
          this._geometry._bind(tt, jt, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(tt, jt);
        return this
      }
      _draw(tt, jt, bt) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const dt = this.Hx().HI(),
          qt = dt._currentMaterialContext,
          Kt = qt && qt.useVertexPulling;
        return this._unIndexed && jt !== mt.e.WireFrameFillMode || jt == mt.e.PointFillMode ? dt.drawArraysType(jt, tt.verticesStart, tt.verticesCount, this.forcedInstanceCount || bt) : jt == mt.e.WireFrameFillMode ? dt.drawElementsType(jt, 0, tt._linesIndexCount, this.forcedInstanceCount || bt) : Kt ? dt.drawArraysType(jt, tt.indexStart, tt.indexCount, this.forcedInstanceCount || bt) : dt.drawElementsType(jt, tt.indexStart, tt.indexCount, this.forcedInstanceCount || bt), this
      }
      registerBeforeRender(tt) {
        return this.onBeforeRenderObservable.add(tt), this
      }
      unregisterBeforeRender(tt) {
        return this.onBeforeRenderObservable.removeCallback(tt), this
      }
      registerAfterRender(tt) {
        return this.onAfterRenderObservable.add(tt), this
      }
      unregisterAfterRender(tt) {
        return this.onAfterRenderObservable.removeCallback(tt), this
      }
      _getInstancesRenderList(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (jt) return bt.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[tt] = !1, bt.batchCacheReplacementModeInFrozenMode.renderSelf[tt] = !0, bt.batchCacheReplacementModeInFrozenMode;
          if (bt.previousBatch) return bt.previousBatch
        }
        const dt = this.Hx(),
          qt = dt._isInIntermediateRendering(),
          Kt = qt ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          Wt = bt.batchCache;
        if (Wt.mustReturn = !1, Wt.renderSelf[tt] = jt || !Kt && this.isEnabled() && this.isVisible, Wt.visibleInstances[tt] = null, bt.visibleInstances && !jt) {
          const jt = bt.visibleInstances,
            Kt = dt.getRenderId(),
            Dt = qt ? jt.intermediateDefaultRenderId : jt.defaultRenderId;
          Wt.visibleInstances[tt] = jt[Kt], !Wt.visibleInstances[tt] && Dt && (Wt.visibleInstances[tt] = jt[Dt])
        }
        return Wt.hardwareInstancedRendering[tt] = !jt && this._instanceDataStorage.hardwareInstancedRendering && null !== Wt.visibleInstances[tt] && void 0 !== Wt.visibleInstances[tt], bt.previousBatch = Wt, Wt
      }
      _updateInstancedBuffers(tt, jt, bt, dt, qt, Kt) {
        const Wt = jt.visibleInstances[tt._id],
          Dt = Wt ? Wt.length : 0,
          Qt = jt.parent,
          Ct = this._instanceDataStorage;
        let Jt = Qt.instancesBuffer,
          Vt = Qt.instancesPreviousBuffer,
          pt = 0,
          It = 0;
        const Tt = jt.renderSelf[tt._id],
          nt = this._scene.floatingOriginOffset,
          ot = !Jt || bt !== Qt.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !Qt.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || Ct.isFrozen && !ot) It = (Tt ? 1 : 0) + Dt;
        else {
          const jt = this.getWorldMatrix();
          if (Tt) {
            this._scene.needsPreviousWorldMatrices && (Ct.masterMeshPreviousWorldMatrix ? (Ct.masterMeshPreviousWorldMatrix.copyToArray(Qt.instancesPreviousData, pt), Ct.masterMeshPreviousWorldMatrix.Tm(jt)) : (Ct.masterMeshPreviousWorldMatrix = jt.clone(), Ct.masterMeshPreviousWorldMatrix.copyToArray(Qt.instancesPreviousData, pt))), jt.copyToArray(Qt.instancesData, pt);
            const tt = jt.RKt();
            Qt.instancesData[pt + 12] = tt[12] - nt.x, Qt.instancesData[pt + 13] = tt[13] - nt.y, Qt.instancesData[pt + 14] = tt[14] - nt.z, pt += 16, It++
          }
          if (Wt) {
            if (wt.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && tt.UI()?.needAlphaBlendingForMesh(tt.getRenderingMesh())) {
              const tt = this._scene.activeCamera.globalPosition;
              for (let jt = 0; jt < Wt.length; jt++) {
                const bt = Wt[jt];
                bt._distanceToCamera = Nt.o.Distance(bt.aE().PKt.centerWorld, tt)
              }
              Wt.sort(((tt, jt) => tt._distanceToCamera > jt._distanceToCamera ? -1 : tt._distanceToCamera < jt._distanceToCamera ? 1 : 0))
            }
            for (let tt = 0; tt < Wt.length; tt++) {
              const jt = Wt[tt],
                bt = jt.getWorldMatrix();
              bt.copyToArray(Qt.instancesData, pt), this._scene.needsPreviousWorldMatrices && (jt._previousWorldMatrix ? (jt._previousWorldMatrix.copyToArray(Qt.instancesPreviousData, pt), jt._previousWorldMatrix.Tm(bt)) : (jt._previousWorldMatrix = bt.clone(), jt._previousWorldMatrix.copyToArray(Qt.instancesPreviousData, pt)));
              const dt = bt.RKt();
              Qt.instancesData[pt + 12] = dt[12] - nt.x, Qt.instancesData[pt + 13] = dt[13] - nt.y, Qt.instancesData[pt + 14] = dt[14] - nt.z, pt += 16, It++
            }
          }
        }
        if (ot) {
          let tt;
          if (Jt && Jt.dispose(), Vt && Vt.dispose(), Jt = new St.b(dt, Qt.instancesData, !0, 16, !1, !0), Qt.instancesBuffer = Jt, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.HI().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) tt = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const jt = this._instanceDataStorage.engine.currentRenderPassId;
            tt = this._userInstancedBuffersStorage.renderPasses[jt], tt || (this._userInstancedBuffersStorage.renderPasses[jt] = tt = {})
          }
          tt.world0 = Jt.createVertexBuffer("world0", 0, 4), tt.world1 = Jt.createVertexBuffer("world1", 4, 4), tt.world2 = Jt.createVertexBuffer("world2", 8, 4), tt.world3 = Jt.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Vt = new St.b(dt, Qt.instancesPreviousData, !0, 16, !1, !0), Qt.instancesPreviousBuffer = Vt, tt.previousWorld0 = Vt.createVertexBuffer("previousWorld0", 0, 4), tt.previousWorld1 = Vt.createVertexBuffer("previousWorld1", 4, 4), tt.previousWorld2 = Vt.createVertexBuffer("previousWorld2", 8, 4), tt.previousWorld3 = Vt.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (Jt.updateDirectly(Qt.instancesData, 0, It), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || Vt.updateDirectly(Qt.instancesPreviousData, 0, It));
        this._processInstancedBuffers(Wt, Tt), Kt && void 0 !== qt && (this.Hx()._activeIndices.addCount(tt.indexCount * It, !1), dt._currentDrawContext && (dt._currentDrawContext.useInstancing = !0), this._bind(tt, Kt, qt), this._draw(tt, qt, It)), !this._scene.needsPreviousWorldMatrices || ot || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || Vt.updateDirectly(Qt.instancesData, 0, It)
      }
      _renderWithInstances(tt, jt, bt, dt, qt) {
        const Kt = bt.visibleInstances[tt._id],
          Wt = Kt ? Kt.length : 0,
          Dt = bt.parent,
          Qt = Dt.instancesBufferSize,
          Ct = 16 * (Wt + 1) * 4;
        for (; Dt.instancesBufferSize < Ct;) Dt.instancesBufferSize *= 2;
        return Dt.instancesData && Qt == Dt.instancesBufferSize || (Dt.instancesData = new Float32Array(Dt.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !Dt.instancesPreviousData || Qt != Dt.instancesBufferSize) && (Dt.instancesPreviousData = new Float32Array(Dt.instancesBufferSize / 4)), this._updateInstancedBuffers(tt, bt, Qt, qt, jt, dt), qt.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(tt, jt, bt, dt) {
        const qt = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.Hx()._activeIndices.addCount(tt.indexCount * qt, !1), dt._currentDrawContext && (dt._currentDrawContext.useInstancing = !0), this._bind(tt, bt, jt), this._draw(tt, jt, qt), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, qt) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), dt.unbindInstanceAttributes()
      }
      _processInstancedBuffers(tt, jt) {}
      _processRendering(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        const Qt = this.Hx(),
          Ct = Qt.HI();
        if (dt = this._getRenderingFillMode(dt), Kt && jt.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(jt, dt, bt, Ct), this;
        if (Kt) this._renderWithInstances(jt, dt, qt, bt, Ct);
        else {
          Ct._currentDrawContext && (Ct._currentDrawContext.useInstancing = !1);
          let bt = 0;
          qt.renderSelf[jt._id] && (Wt && Wt(!1, tt.getWorldMatrix(), Dt), bt++, this._draw(jt, dt, this._instanceDataStorage.overridenInstanceCount));
          const Kt = qt.visibleInstances[jt._id];
          if (Kt) {
            const tt = Kt.length;
            bt += tt;
            for (let bt = 0; bt < tt; bt++) {
              const tt = Kt[bt].getWorldMatrix();
              Wt && Wt(!0, tt, Dt), this._draw(jt, dt)
            }
          }
          Qt._activeIndices.addCount(jt.indexCount * bt, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        tt?.instancesBuffer && (jt && tt.instancesBuffer.dispose(), tt.instancesBuffer = null), tt?.instancesPreviousBuffer && (jt && tt.instancesPreviousBuffer.dispose(), tt.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const jt in this._instanceDataStorage.renderPasses) {
          const bt = this._instanceDataStorage.renderPasses[jt];
          this._disposeInstanceDataStorageRenderPass(bt, tt)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, tt), this._userInstancedBuffersStorage) {
          for (const jt in this._userInstancedBuffersStorage.vertexBuffers) {
            const bt = this._userInstancedBuffersStorage.vertexBuffers[jt];
            bt && (tt && bt.dispose(), this._userInstancedBuffersStorage.vertexBuffers[jt] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(tt)
      }
      _releaseRenderPassId(tt) {
        const jt = this._instanceDataStorage.renderPasses[tt];
        if (jt && (this._disposeInstanceDataStorageRenderPass(jt, !0), delete this._instanceDataStorage.renderPasses[tt]), this._userInstancedBuffersStorage?.renderPasses) {
          const jt = this._userInstancedBuffersStorage.renderPasses[tt];
          if (jt)
            for (const tt in jt) jt[tt]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[tt]
        }
        const bt = this._userInstancedBuffersStorage?.interleavedBuffers;
        bt?.[tt] && (bt[tt].buffer.dispose(), delete bt[tt])
      }
      _freeze() {
        if (this.kN) {
          for (let tt = 0; tt < this.kN.length; tt++) this._getInstancesRenderList(tt);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const tt in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[tt].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(tt, jt, bt, dt) {
        let qt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Kt = this._scene.HI(),
          Wt = Kt.currentRenderPassId;
        if (void 0 !== tt && (Kt.currentRenderPassId = tt), dt)(!qt || qt && dt.isInFrustum(this._scene._frustumPlanes)) && this.render(dt, !!jt, bt);
        else
          for (let Dt = 0; Dt < this.kN.length; Dt++) {
            const tt = this.kN[Dt];
            (!qt || qt && tt.isInFrustum(this._scene._frustumPlanes)) && this.render(tt, !!jt, bt)
          }
        return void 0 !== tt && (Kt.currentRenderPassId = Wt), this
      }
      directRender() {
        if (!this.kN) return this;
        for (const tt of this.kN) this.render(tt, !1);
        return this
      }
      render(tt, jt, bt) {
        const dt = this.Hx(),
          qt = dt.HI();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const Kt = dt.activeCameras?.length ?? 0,
          Wt = Kt > 1 && dt.activeCamera === dt.activeCameras[0] || Kt <= 1,
          Dt = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== qt.currentRenderPassId;
        if (Wt && this._checkOcclusionQuery(Dt) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const Qt = this._getInstancesRenderList(tt._id, !!bt);
        if (Qt.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let Ct = 0,
          Jt = null;
        this.ignoreCameraMaxZ && dt.activeCamera && !dt._isInIntermediateRendering() && (Ct = dt.activeCamera.maxZ, Jt = dt.activeCamera, dt.activeCamera.maxZ = 0, dt.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const Vt = tt.getRenderingMesh(),
          pt = Qt.hardwareInstancedRendering[tt._id] || Vt.hasThinInstances || !!this._userInstancedBuffersStorage && !tt.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          It = this._instanceDataStorage,
          Tt = tt.UI();
        if (!Tt) return Jt && (Jt.maxZ = Ct, dt.updateTransformMatrix(!0)), this;
        if (It.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === Tt) {
          if (Tt._storeEffectOnSubMeshes && !tt._drawWrapper?._wasPreviouslyReady || !Tt._storeEffectOnSubMeshes && !Tt._getDrawWrapper()._wasPreviouslyReady) return Jt && (Jt.maxZ = Ct, dt.updateTransformMatrix(!0)), this
        } else {
          if (Tt._storeEffectOnSubMeshes) {
            if (!Tt.isReadyForSubMesh(this, tt, pt)) return Jt && (Jt.maxZ = Ct, dt.updateTransformMatrix(!0)), this
          } else if (!Tt.isReady(this, pt)) return Jt && (Jt.maxZ = Ct, dt.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = Tt
        }
        if (jt) {
          const tt = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === tt.alphaModes.length) qt.setAlphaMode(tt.alphaMode);
          else
            for (let jt = 0; jt < tt.alphaModes.length; jt++) {
              const bt = tt.alphaModes[jt];
              qt.setAlphaMode(void 0 !== bt ? bt : 2, !1, jt)
            }
        }
        let nt;
        nt = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? tt._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const ot = nt?.effect ?? null;
        for (let Yt = 0, Nt = dt._beforeRenderingMeshStage; Yt < Nt.length; Yt++) {
          Nt[Yt].action(this, tt, Qt, ot)
        }
        if (!nt || !ot) return Jt && (Jt.maxZ = Ct, dt.updateTransformMatrix(!0)), this;
        const rt = bt || this;
        let it;
        if (!It.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const tt = rt._getWorldMatrixDeterminant();
          it = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), tt < 0 && (it = it === mt.e.ClockWiseSideOrientation ? mt.e.CounterClockWiseSideOrientation : mt.e.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = it
        }
        const Rt = this._internalMeshDataInfo._effectiveMaterial._preBind(nt, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && qt.setDepthWrite(!0);
        const zt = this._internalMeshDataInfo._effectiveMaterial,
          lt = zt.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), pt || this._bind(tt, ot, lt, !1);
        const Bt = rt.getWorldMatrix();
        zt._storeEffectOnSubMeshes ? zt.bindForSubMesh(Bt, this, tt) : zt.bind(Bt, this);
        try {
          et.e._BindAttachmentsForEffect(qt, ot) && (!zt.backFaceCulling && zt.separateCullingPass && (qt.setState(!0, zt.zOffset, !1, !Rt, zt.cullBackFaces, zt.stencil, zt.zOffsetUnits), this._processRendering(this, tt, ot, lt, Qt, pt, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), qt.setState(!0, zt.zOffset, !1, Rt, zt.cullBackFaces, zt.stencil, zt.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(tt)), this._processRendering(this, tt, ot, lt, Qt, pt, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          et.e._RestoreAttachments(qt)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let Yt = 0, Nt = dt._afterRenderingMeshStage; Yt < Nt.length; Yt++) {
          Nt[Yt].action(this, tt, Qt, ot)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), Jt && (Jt.maxZ = Ct, dt.updateTransformMatrix(!0)), 2 !== dt.performancePriority || It.isFrozen || this._freeze(), this
      }
      _renderRunFollower(tt, jt) {
        const bt = this._scene,
          dt = bt._engine;
        if (dt.isWebGPU || tt._mesh !== this || 0 !== this.instances.length || this.render !== wt.prototype.render) return !1;
        const qt = tt.UI();
        if (!qt || qt !== bt._cachedMaterial || void 0 === qt._canBindRunFollower) return !1;
        const Kt = tt._drawWrapper,
          Wt = Kt?.effect;
        if (!Wt || Wt !== bt._cachedEffect || this.visibility !== bt._cachedVisibility || Kt._forceRebindOnNextCall) return !1;
        const Dt = this.hasThinInstances;
        if (!Dt && this._userInstancedBuffersStorage) return !1;
        if (!Kt._wasPreviouslyReady || Kt._wasPreviouslyUsingInstances !== Dt) return !1;
        const Qt = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || bt._isInIntermediateRendering() || 0 !== bt._beforeRenderingMeshStage.length || 0 !== bt._afterRenderingMeshStage.length || Qt._onBeforeRenderObservable?.hasObservers() || Qt._onBeforeBindObservable?.hasObservers() || Qt._onAfterRenderObservable?.hasObservers()) return !1;
        const Ct = this.occlusionType;
        if (void 0 !== Ct && Ct !== ct.c.OCCLUSION_TYPE_NONE || !qt._canBindRunFollower(bt, dt, this, tt, Wt)) return !1;
        const Jt = this._internalAbstractMeshDataInfo,
          Vt = Jt._isActiveIntermediate;
        Vt ? Jt._isActiveIntermediate = !1 : Jt._isActive = !1;
        const pt = bt.activeCameras?.length ?? 0;
        (pt > 1 && bt.activeCamera === bt.activeCameras[0] || pt <= 1) && this._checkOcclusionQuery(!1);
        const It = this._getInstancesRenderList(tt._id);
        if (It.mustReturn) return !0;
        if (!Dt && !It.renderSelf[tt._id]) return Vt ? Jt._isActiveIntermediate = !0 : Jt._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (Qt._effectiveMaterial = qt, jt)
          if (1 === qt.alphaModes.length) dt.setAlphaMode(qt.alphaMode);
          else
            for (let nt = 0; nt < qt.alphaModes.length; nt++) {
              const tt = qt.alphaModes[nt];
              dt.setAlphaMode(void 0 !== tt ? tt : 2, !1, nt)
            }
        if (qt.backFaceCulling || null !== qt.sideOrientation || qt._twoSidedLighting) {
          const tt = this._getWorldMatrixDeterminant();
          let jt = qt._getEffectiveOrientation(this);
          tt < 0 && (jt = jt === mt.e.ClockWiseSideOrientation ? mt.e.CounterClockWiseSideOrientation : mt.e.ClockWiseSideOrientation), Qt._effectiveSideOrientation = jt
        }
        qt._preBind(Kt, Qt._effectiveSideOrientation), qt.forceDepthWrite && dt.setDepthWrite(!0);
        const Tt = qt.fillMode;
        return Dt || this._bind(tt, Wt, Tt, !1), qt._bindRunFollower(this.getWorldMatrix(), this, tt, Wt), this._processRendering(this, tt, Wt, Tt, It, Dt, this._onBeforeDraw, qt), qt.unbind(), 2 === bt.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(St.m.MatricesWeightsKind) && (this.isVerticesDataPresent(St.m.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const tt = this.getVerticesData(St.m.MatricesWeightsKind),
          jt = tt.length;
        for (let bt = 0; bt < jt; bt += 4) {
          const jt = tt[bt] + tt[bt + 1] + tt[bt + 2] + tt[bt + 3];
          if (0 === jt) tt[bt] = 1;
          else {
            const dt = 1 / jt;
            tt[bt] *= dt, tt[bt + 1] *= dt, tt[bt + 2] *= dt, tt[bt + 3] *= dt
          }
        }
        this.setVerticesData(St.m.MatricesWeightsKind, tt)
      }
      _normalizeSkinWeightsAndExtra() {
        const tt = this.getVerticesData(St.m.MatricesWeightsExtraKind),
          jt = this.getVerticesData(St.m.MatricesWeightsKind),
          bt = jt.length;
        for (let dt = 0; dt < bt; dt += 4) {
          let bt = jt[dt] + jt[dt + 1] + jt[dt + 2] + jt[dt + 3];
          if (bt += tt[dt] + tt[dt + 1] + tt[dt + 2] + tt[dt + 3], 0 === bt) jt[dt] = 1;
          else {
            const qt = 1 / bt;
            jt[dt] *= qt, jt[dt + 1] *= qt, jt[dt + 2] *= qt, jt[dt + 3] *= qt, tt[dt] *= qt, tt[dt + 1] *= qt, tt[dt + 2] *= qt, tt[dt + 3] *= qt
          }
        }
        this.setVerticesData(St.m.MatricesWeightsKind, jt), this.setVerticesData(St.m.MatricesWeightsKind, tt)
      }
      validateSkinning() {
        const tt = this.getVerticesData(St.m.MatricesWeightsExtraKind),
          jt = this.getVerticesData(St.m.MatricesWeightsKind);
        if (null === jt || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          KJ: "not skinned"
        };
        const bt = jt.length;
        let dt = 0,
          qt = 0,
          Kt = 0,
          Wt = 0;
        const Dt = null === tt ? 4 : 8,
          Qt = [];
        for (let It = 0; It <= Dt; It++) Qt[It] = 0;
        for (let It = 0; It < bt; It += 4) {
          let bt = jt[It],
            Ct = bt,
            Jt = 0 === Ct ? 0 : 1;
          for (let qt = 1; qt < Dt; qt++) {
            const Kt = qt < 4 ? jt[It + qt] : tt[It + qt - 4];
            Kt > bt && dt++, 0 !== Kt && Jt++, Ct += Kt, bt = Kt
          }
          if (Qt[Jt]++, Jt > Kt && (Kt = Jt), 0 === Ct) qt++;
          else {
            const bt = 1 / Ct;
            let dt = 0;
            for (let qt = 0; qt < Dt; qt++) dt += qt < 4 ? Math.abs(jt[It + qt] - jt[It + qt] * bt) : Math.abs(tt[It + qt - 4] - tt[It + qt - 4] * bt);
            dt > .001 && Wt++
          }
        }
        const Ct = this.skeleton.bones.length,
          Jt = this.getVerticesData(St.m.MatricesIndicesKind),
          Vt = this.getVerticesData(St.m.MatricesIndicesExtraKind);
        let pt = 0;
        for (let It = 0; It < bt; It += 4)
          for (let tt = 0; tt < Dt; tt++) {
            const jt = tt < 4 ? Jt[It + tt] : Vt[It + tt - 4];
            (jt >= Ct || jt < 0) && pt++
          }
        return {
          skinned: !0,
          valid: 0 === qt && 0 === Wt && 0 === pt,
          KJ: "Number of Weights = " + bt / 4 + "\nMaximum influences = " + Kt + "\nMissing Weights = " + qt + "\nNot Sorted = " + dt + "\nNot Normalized = " + Wt + "\nWeightCounts = [" + Qt + "]\nNumber of bones = " + Ct + "\nBad Bone Indices = " + pt
        }
      }
      _checkDelayState() {
        const tt = this.Hx();
        return this._geometry ? this._geometry.load(tt) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(tt)), this
      }
      _queueLoad(tt) {
        tt.addPendingData(this);
        const jt = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const bt = await tt._loadDelayedFileAsync(this.delayLoadingFile, jt, !0);
            bt instanceof ArrayBuffer ? this._delayLoadingFunction(bt, this) : this._delayLoadingFunction(JSON.parse(bt), this);
            for (const tt of this.instances) tt.refreshBoundingInfo(), tt._syncSubMeshes();
            this.delayLoadState = 1, tt.removePendingData(this)
          } catch (bt) {
            tt.removePendingData(this), tt.bM || ht.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${bt}`)
          }
        })(), this
      }
      isInFrustum(tt) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(tt) && (this._checkDelayState(), !0))
      }
      setMaterialById(tt) {
        const jt = this.Hx().materials;
        let bt;
        for (bt = jt.length - 1; bt > -1; bt--)
          if (jt[bt].id === tt) return this.material = jt[bt], this;
        const dt = this.Hx().multiMaterials;
        for (bt = dt.length - 1; bt > -1; bt--)
          if (dt[bt].id === tt) return this.material = dt[bt], this;
        return this
      }
      getAnimatables() {
        const tt = [];
        return this.material && tt.push(this.material), this.skeleton && tt.push(this.skeleton), tt
      }
      bakeTransformIntoVertices(tt) {
        if (!this.isVerticesDataPresent(St.m.PositionKind)) return this;
        const jt = this.kN.splice(0);
        this._resetPointsArrayCache();
        let bt = this.getVerticesData(St.m.PositionKind);
        const dt = Nt.o.Zero();
        let qt;
        for (qt = 0; qt < bt.length; qt += 3) Nt.o.TransformCoordinatesFromFloatsToRef(bt[qt], bt[qt + 1], bt[qt + 2], tt, dt).toArray(bt, qt);
        if (this.setVerticesData(St.m.PositionKind, bt, this.getVertexBuffer(St.m.PositionKind).isUpdatable()), this.isVerticesDataPresent(St.m.NormalKind)) {
          for (bt = this.getVerticesData(St.m.NormalKind), qt = 0; qt < bt.length; qt += 3) Nt.o.TransformNormalFromFloatsToRef(bt[qt], bt[qt + 1], bt[qt + 2], tt, dt).normalize().toArray(bt, qt);
          this.setVerticesData(St.m.NormalKind, bt, this.getVertexBuffer(St.m.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(St.m.TangentKind)) {
          for (bt = this.getVerticesData(St.m.TangentKind), qt = 0; qt < bt.length; qt += 4) Nt.o.TransformNormalFromFloatsToRef(bt[qt], bt[qt + 1], bt[qt + 2], tt, dt).normalize().toArray(bt, qt);
          this.setVerticesData(St.m.TangentKind, bt, this.getVertexBuffer(St.m.TangentKind).isUpdatable())
        }
        return tt.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.kN = jt, this
      }
      bakeCurrentTransformIntoVertices() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(tt), this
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (jt && void 0 === jt._addToSceneRootNodes) {
          const bt = jt;
          return ft.source = this, ft.doNotCloneChildren = bt.doNotCloneChildren, ft.clonePhysicsImpostor = bt.clonePhysicsImpostor, ft.cloneThinInstances = bt.cloneThinInstances, new wt(tt, this.Hx(), ft)
        }
        return new wt(tt, this.Hx(), jt, this, bt, dt)
      }
      dispose(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const bt = this._internalMeshDataInfo;
        if (bt._onBeforeDrawObservable && bt._onBeforeDrawObservable.clear(), bt._onBeforeBindObservable && bt._onBeforeBindObservable.clear(), bt._onBeforeRenderObservable && bt._onBeforeRenderObservable.clear(), bt._onAfterRenderObservable && bt._onAfterRenderObservable.clear(), bt._onBetweenPassObservable && bt._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (bt.meshMap)
            for (const tt in bt.meshMap) {
              const jt = bt.meshMap[tt];
              jt && (jt._internalMeshDataInfo._source = null, bt.meshMap[tt] = void 0)
            }
          bt._source && bt._source._internalMeshDataInfo.meshMap && (bt._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const tt = this.Hx().meshes;
          for (const jt of tt) {
            const tt = jt;
            tt._internalMeshDataInfo && tt._internalMeshDataInfo._source && tt._internalMeshDataInfo._source === this && (tt._internalMeshDataInfo._source = null)
          }
        }
        bt._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(tt, jt)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(tt, jt, bt, dt, qt, Kt) {
        let Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Dt = arguments.length > 7 ? arguments[7] : void 0;
        const Qt = this.Hx();
        return (0, Rt.q)(tt, (tt => {
          const Dt = tt.width,
            Qt = tt.height,
            Ct = this.HI().createCanvas(Dt, Qt).getContext("2d");
          Ct.drawImage(tt, 0, 0);
          const Jt = Ct.getImageData(0, 0, Dt, Qt).data;
          this.applyDisplacementMapFromBuffer(Jt, Dt, Qt, jt, bt, qt, Kt, Wt), dt && dt(this)
        }), Dt || (() => {}), Qt.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(tt, jt, bt, dt, qt, Kt, Wt) {
        let Dt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(St.m.PositionKind) || !this.isVerticesDataPresent(St.m.NormalKind) || !this.isVerticesDataPresent(St.m.UVKind)) return ht.d.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const Qt = this.getVerticesData(St.m.PositionKind, !0, !0),
          Ct = this.getVerticesData(St.m.NormalKind),
          Jt = this.getVerticesData(St.m.UVKind);
        let Vt = Nt.o.Zero();
        const pt = Nt.o.Zero(),
          It = Nt.n.Zero();
        Kt = Kt || Nt.n.Zero(), Wt = Wt || new Nt.n(1, 1);
        for (let Tt = 0; Tt < Qt.length; Tt += 3) {
          Nt.o.FromArrayToRef(Qt, Tt, Vt), Nt.o.FromArrayToRef(Ct, Tt, pt), Nt.n.FromArrayToRef(Jt, Tt / 3 * 2, It);
          const Dt = 4 * ((Math.abs(It.x * Wt.x + Kt.x % 1) * (jt - 1) % jt | 0) + (Math.abs(It.y * Wt.y + Kt.y % 1) * (bt - 1) % bt | 0) * jt),
            nt = .3 * (tt[Dt] / 255) + .59 * (tt[Dt + 1] / 255) + .11 * (tt[Dt + 2] / 255);
          pt.normalize(), pt.scaleInPlace(dt + (qt - dt) * nt), Vt = Vt.add(pt), Vt.toArray(Qt, Tt)
        }
        return Mt.d.ComputeNormals(Qt, this.WWt(), Ct), Dt ? (this.setVerticesData(St.m.PositionKind, Qt), this.setVerticesData(St.m.NormalKind, Ct), this.setVerticesData(St.m.UVKind, Jt)) : (this.updateVerticesData(St.m.PositionKind, Qt), this.updateVerticesData(St.m.NormalKind, Ct)), this
      }
      _getFlattenedNormals(tt, jt) {
        const bt = new Float32Array(3 * tt.length);
        let dt = 0;
        const qt = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let Kt = 0; Kt < tt.length; Kt += 3) {
          const Wt = Nt.o.FromArray(jt, 3 * tt[Kt]),
            Dt = Nt.o.FromArray(jt, 3 * tt[Kt + 1]),
            Qt = Nt.o.FromArray(jt, 3 * tt[Kt + 2]),
            Ct = Wt.subtract(Dt),
            Jt = Qt.subtract(Dt),
            Vt = Nt.o.Normalize(Nt.o.Cross(Ct, Jt));
          qt && Vt.scaleInPlace(-1);
          for (let tt = 0; tt < 3; tt++) bt[dt++] = Vt.x, bt[dt++] = Vt.y, bt[dt++] = Vt.z
        }
        return bt
      }
      _convertToUnIndexedMesh() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = this.getVerticesDataKinds().filter((tt => !this.getVertexBuffer(tt)?.getIsInstanced())),
          bt = this.WWt(!1, !0),
          dt = {},
          qt = (tt, jt) => {
            const dt = new Float32Array(bt.length * jt);
            let qt = 0;
            for (let Kt = 0; Kt < bt.length; Kt++)
              for (let Wt = 0; Wt < jt; Wt++) dt[qt++] = tt[bt[Kt] * jt + Wt];
            return dt
          },
          Kt = this.aE(),
          Wt = this.geometry ? this.kN.slice(0) : [];
        for (const Dt of jt) dt[Dt] = this.getVerticesData(Dt);
        for (const Dt of jt) {
          const jt = this.getVertexBuffer(Dt),
            Kt = jt.getSize();
          if (tt && Dt === St.m.NormalKind) {
            const tt = this._getFlattenedNormals(bt, dt[St.m.PositionKind]);
            this.setVerticesData(St.m.NormalKind, tt, jt.isUpdatable(), Kt)
          } else this.setVerticesData(Dt, qt(dt[Dt], Kt), jt.isUpdatable(), Kt)
        }
        if (this.morphTargetManager) {
          for (let jt = 0; jt < this.morphTargetManager.numTargets; jt++) {
            const dt = this.morphTargetManager.getTarget(jt),
              Kt = dt.getPositions();
            dt.wat(qt(Kt, 3));
            const Wt = dt.getNormals();
            Wt && dt.setNormals(tt ? this._getFlattenedNormals(bt, Kt) : qt(Wt, 3));
            const Dt = dt.getTangents();
            Dt && dt.setTangents(qt(Dt, 3));
            const Qt = dt.getUVs();
            Qt && dt.setUVs(qt(Qt, 2));
            const Ct = dt.getColors();
            Ct && dt.setColors(qt(Ct, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let Dt = 0; Dt < bt.length; Dt++) bt[Dt] = Dt;
        this.setIndices(bt), this._unIndexed = !0, this.releaseSubMeshes();
        for (const Dt of Wt) {
          const tt = Dt.aE();
          st.e.AddToMesh(Dt.materialIndex, Dt.indexStart, Dt.indexCount, Dt.indexStart, Dt.indexCount, this).setBoundingInfo(tt)
        }
        return this.setBoundingInfo(Kt), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = Mt.d.ExtractFromMesh(this);
        let bt;
        if (tt && this.isVerticesDataPresent(St.m.NormalKind) && jt.normals) {
          for (bt = 0; bt < jt.normals.length; bt++) jt.normals[bt] *= -1;
          this.setVerticesData(St.m.NormalKind, jt.normals, this.isVertexBufferUpdatable(St.m.NormalKind))
        }
        if (jt.indices) {
          let tt;
          for (bt = 0; bt < jt.indices.length; bt += 3) tt = jt.indices[bt + 1], jt.indices[bt + 1] = jt.indices[bt + 2], jt.indices[bt + 2] = tt;
          this.setIndices(jt.indices, null, this.isVertexBufferUpdatable(St.m.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const jt = Mt.d.ExtractFromMesh(this),
          bt = jt.indices && !Array.isArray(jt.indices) && Array.from ? Array.from(jt.indices) : jt.indices,
          dt = jt.positions && !Array.isArray(jt.positions) && Array.from ? Array.from(jt.positions) : jt.positions,
          qt = jt.uvs && !Array.isArray(jt.uvs) && Array.from ? Array.from(jt.uvs) : jt.uvs,
          Kt = jt.normals && !Array.isArray(jt.normals) && Array.from ? Array.from(jt.normals) : jt.normals;
        if (bt && dt) {
          jt.indices = bt, jt.positions = dt, qt && (jt.uvs = qt), Kt && (jt.normals = Kt);
          const Wt = tt + 1,
            Dt = [];
          for (let tt = 0; tt < Wt + 1; tt++) Dt[tt] = [];
          let Qt, Ct;
          const Jt = new Nt.o(0, 0, 0),
            Vt = new Nt.o(0, 0, 0),
            pt = new Nt.n(0, 0),
            It = [],
            Tt = [],
            nt = [];
          let ot, rt, it, Rt = dt.length;
          qt && (rt = qt.length), Kt && (it = Kt.length);
          for (let tt = 0; tt < bt.length; tt += 3) {
            Tt[0] = bt[tt], Tt[1] = bt[tt + 1], Tt[2] = bt[tt + 2];
            for (let tt = 0; tt < 3; tt++)
              if (Qt = Tt[tt], Ct = Tt[(tt + 1) % 3], void 0 === nt[Qt] && void 0 === nt[Ct] ? (nt[Qt] = [], nt[Ct] = []) : (void 0 === nt[Qt] && (nt[Qt] = []), void 0 === nt[Ct] && (nt[Ct] = [])), void 0 === nt[Qt][Ct] && void 0 === nt[Ct][Qt]) {
                nt[Qt][Ct] = [], Jt.x = (dt[3 * Ct] - dt[3 * Qt]) / Wt, Jt.y = (dt[3 * Ct + 1] - dt[3 * Qt + 1]) / Wt, Jt.z = (dt[3 * Ct + 2] - dt[3 * Qt + 2]) / Wt, Kt && (Vt.x = (Kt[3 * Ct] - Kt[3 * Qt]) / Wt, Vt.y = (Kt[3 * Ct + 1] - Kt[3 * Qt + 1]) / Wt, Vt.z = (Kt[3 * Ct + 2] - Kt[3 * Qt + 2]) / Wt), qt && (pt.x = (qt[2 * Ct] - qt[2 * Qt]) / Wt, pt.y = (qt[2 * Ct + 1] - qt[2 * Qt + 1]) / Wt), nt[Qt][Ct].push(Qt);
                for (let tt = 1; tt < Wt; tt++) nt[Qt][Ct].push(dt.length / 3), dt[Rt++] = dt[3 * Qt] + tt * Jt.x, dt[Rt++] = dt[3 * Qt + 1] + tt * Jt.y, dt[Rt++] = dt[3 * Qt + 2] + tt * Jt.z, Kt && (Kt[it++] = Kt[3 * Qt] + tt * Vt.x, Kt[it++] = Kt[3 * Qt + 1] + tt * Vt.y, Kt[it++] = Kt[3 * Qt + 2] + tt * Vt.z), qt && (qt[rt++] = qt[2 * Qt] + tt * pt.x, qt[rt++] = qt[2 * Qt + 1] + tt * pt.y);
                nt[Qt][Ct].push(Ct), nt[Ct][Qt] = [], ot = nt[Qt][Ct].length;
                for (let tt = 0; tt < ot; tt++) nt[Ct][Qt][tt] = nt[Qt][Ct][ot - 1 - tt]
              } Dt[0][0] = bt[tt], Dt[1][0] = nt[bt[tt]][bt[tt + 1]][1], Dt[1][1] = nt[bt[tt]][bt[tt + 2]][1];
            for (let jt = 2; jt < Wt; jt++) {
              Dt[jt][0] = nt[bt[tt]][bt[tt + 1]][jt], Dt[jt][jt] = nt[bt[tt]][bt[tt + 2]][jt], Jt.x = (dt[3 * Dt[jt][jt]] - dt[3 * Dt[jt][0]]) / jt, Jt.y = (dt[3 * Dt[jt][jt] + 1] - dt[3 * Dt[jt][0] + 1]) / jt, Jt.z = (dt[3 * Dt[jt][jt] + 2] - dt[3 * Dt[jt][0] + 2]) / jt, Kt && (Vt.x = (Kt[3 * Dt[jt][jt]] - Kt[3 * Dt[jt][0]]) / jt, Vt.y = (Kt[3 * Dt[jt][jt] + 1] - Kt[3 * Dt[jt][0] + 1]) / jt, Vt.z = (Kt[3 * Dt[jt][jt] + 2] - Kt[3 * Dt[jt][0] + 2]) / jt), qt && (pt.x = (qt[2 * Dt[jt][jt]] - qt[2 * Dt[jt][0]]) / jt, pt.y = (qt[2 * Dt[jt][jt] + 1] - qt[2 * Dt[jt][0] + 1]) / jt);
              for (let tt = 1; tt < jt; tt++) Dt[jt][tt] = dt.length / 3, dt[Rt++] = dt[3 * Dt[jt][0]] + tt * Jt.x, dt[Rt++] = dt[3 * Dt[jt][0] + 1] + tt * Jt.y, dt[Rt++] = dt[3 * Dt[jt][0] + 2] + tt * Jt.z, Kt && (Kt[it++] = Kt[3 * Dt[jt][0]] + tt * Vt.x, Kt[it++] = Kt[3 * Dt[jt][0] + 1] + tt * Vt.y, Kt[it++] = Kt[3 * Dt[jt][0] + 2] + tt * Vt.z), qt && (qt[rt++] = qt[2 * Dt[jt][0]] + tt * pt.x, qt[rt++] = qt[2 * Dt[jt][0] + 1] + tt * pt.y)
            }
            Dt[Wt] = nt[bt[tt + 1]][bt[tt + 2]], It.push(Dt[0][0], Dt[1][0], Dt[1][1]);
            for (let tt = 1; tt < Wt; tt++) {
              let jt;
              for (jt = 0; jt < tt; jt++) It.push(Dt[tt][jt], Dt[tt + 1][jt], Dt[tt + 1][jt + 1]), It.push(Dt[tt][jt], Dt[tt + 1][jt + 1], Dt[tt][jt + 1]);
              It.push(Dt[tt][jt], Dt[tt + 1][jt], Dt[tt + 1][jt + 1])
            }
          }
          jt.indices = It, jt.applyToMesh(this, this.isVertexBufferUpdatable(St.m.PositionKind))
        } else ht.d.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const tt = Mt.d.ExtractFromMesh(this),
          jt = tt.uvs,
          bt = tt.indices,
          dt = tt.positions,
          qt = tt.colors,
          Kt = tt.matricesIndices,
          Wt = tt.matricesWeights,
          Dt = tt.matricesIndicesExtra,
          Qt = tt.matricesWeightsExtra;
        if (void 0 === bt || void 0 === dt || null === bt || null === dt) ht.d.Warn("VertexData contains empty entries");
        else {
          const Ct = [],
            Jt = [],
            Vt = [],
            pt = [],
            It = [],
            Tt = [],
            nt = [],
            ot = [];
          let rt, it = 0;
          const Rt = {};
          let zt, lt;
          for (let tt = 0; tt < bt.length; tt += 3) {
            lt = [bt[tt], bt[tt + 1], bt[tt + 2]], rt = [];
            for (let tt = 0; tt < 3; tt++) {
              rt[tt] = "";
              for (let jt = 0; jt < 3; jt++) Math.abs(dt[3 * lt[tt] + jt]) < 1e-8 && (dt[3 * lt[tt] + jt] = 0), rt[tt] += dt[3 * lt[tt] + jt] + "|"
            }
            if (rt[0] != rt[1] && rt[0] != rt[2] && rt[1] != rt[2])
              for (let tt = 0; tt < 3; tt++) {
                if (zt = Rt[rt[tt]], void 0 === zt) {
                  Rt[rt[tt]] = it, zt = it++;
                  for (let jt = 0; jt < 3; jt++) Ct.push(dt[3 * lt[tt] + jt]);
                  if (null !== qt && void 0 !== qt)
                    for (let jt = 0; jt < 4; jt++) pt.push(qt[4 * lt[tt] + jt]);
                  if (null !== jt && void 0 !== jt)
                    for (let bt = 0; bt < 2; bt++) Vt.push(jt[2 * lt[tt] + bt]);
                  if (null !== Kt && void 0 !== Kt)
                    for (let jt = 0; jt < 4; jt++) It.push(Kt[4 * lt[tt] + jt]);
                  if (null !== Wt && void 0 !== Wt)
                    for (let jt = 0; jt < 4; jt++) Tt.push(Wt[4 * lt[tt] + jt]);
                  if (null !== Dt && void 0 !== Dt)
                    for (let jt = 0; jt < 4; jt++) nt.push(Dt[4 * lt[tt] + jt]);
                  if (null !== Qt && void 0 !== Qt)
                    for (let jt = 0; jt < 4; jt++) ot.push(Qt[4 * lt[tt] + jt])
                }
                Jt.push(zt)
              }
          }
          const Bt = [];
          Mt.d.ComputeNormals(Ct, Jt, Bt), tt.positions = Ct, tt.indices = Jt, tt.normals = Bt, null !== jt && void 0 !== jt && (tt.uvs = Vt), null !== qt && void 0 !== qt && (tt.colors = pt), null !== Kt && void 0 !== Kt && (tt.matricesIndices = It), null !== Wt && void 0 !== Wt && (tt.matricesWeights = Tt), null !== Dt && void 0 !== Dt && (tt.matricesIndicesExtra = nt), null !== Wt && void 0 !== Wt && (tt.matricesWeightsExtra = ot), tt.applyToMesh(this, this.isVertexBufferUpdatable(St.m.PositionKind))
        }
      }
      static _instancedMeshFactory(tt, jt) {
        throw (0, Pt.m)("InstancedMesh")
      }
      static _PhysicsImpostorParser(tt, jt, bt) {
        throw (0, Pt.m)("PhysicsImpostor")
      }
      createInstance(tt) {
        const jt = wt._instancedMeshFactory(tt, this);
        return jt.parent = this.parent, jt
      }
      synchronizeInstances() {
        for (let tt = 0; tt < this.instances.length; tt++) {
          this.instances[tt]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(tt) {
        const jt = this.WWt(),
          bt = this.getVerticesData(St.m.PositionKind);
        if (!bt || !jt) return this;
        const dt = [];
        for (let Kt = 0; Kt < bt.length; Kt += 3) dt.push(Nt.o.FromArray(bt, Kt));
        const qt = [];
        return it.b.SyncAsyncForLoop(dt.length, 40, (tt => {
          const jt = dt.length - 1 - tt,
            bt = dt[jt];
          for (let Kt = 0; Kt < jt; ++Kt) {
            const tt = dt[Kt];
            if (bt.equals(tt)) {
              qt[jt] = Kt;
              break
            }
          }
        }), (() => {
          for (let tt = 0; tt < jt.length; ++tt) jt[tt] = qt[jt[tt]] || jt[tt];
          const bt = this.kN.slice(0);
          this.setIndices(jt), this.kN = bt, tt && tt(this)
        })), this
      }
      serialize() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        tt.name = this.name, tt.id = this.id, tt.uniqueId = this.uniqueId, tt.type = this.getClassName(), lt.d && lt.d.HasTags(this) && (tt.tags = lt.d.GetTags(this)), tt.position = this.position.RKt(), this.rotationQuaternion ? tt.rotationQuaternion = this.rotationQuaternion.RKt() : this.rotation && (tt.rotation = this.rotation.RKt()), tt.iJ = this.iJ.RKt(), this._postMultiplyPivotMatrix ? tt.pivotMatrix = this.getPivotMatrix().RKt() : tt.localMatrix = this.getPivotMatrix().RKt(), tt.isEnabled = this.isEnabled(!1), tt.isVisible = this.isVisible, tt.infiniteDistance = this.infiniteDistance, tt.pickable = this.ZT, tt.receiveShadows = this.receiveShadows, tt.billboardMode = this.billboardMode, tt.visibility = this.visibility, tt.cI = this.cI, tt.checkCollisions = this.checkCollisions, tt.ellipsoid = this.ellipsoid.RKt(), tt.ellipsoidOffset = this.ellipsoidOffset.RKt(), tt.eI = this.eI, tt.isBlocker = this.isBlocker, tt.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (tt.RZ = !0), this.parent && this.parent._serializeAsParent(tt), tt.isUnIndexed = this.isUnIndexed;
        const jt = this._geometry;
        if (jt && this.kN) {
          tt.geometryUniqueId = jt.uniqueId, tt.geometryId = jt.id, tt.kN = [];
          for (let jt = 0; jt < this.kN.length; jt++) {
            const bt = this.kN[jt];
            tt.kN.push({
              materialIndex: bt.materialIndex,
              verticesStart: bt.verticesStart,
              verticesCount: bt.verticesCount,
              indexStart: bt.indexStart,
              indexCount: bt.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (tt.materialUniqueId = this.material.uniqueId, tt.materialId = this.material.id) : (this.material = null, tt.materialUniqueId = this._scene.defaultMaterial.uniqueId, tt.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (tt.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (tt.skeletonId = this.skeleton.id, tt.skeletonUniqueId = this.skeleton.uniqueId, tt.numBoneInfluencers = this.numBoneInfluencers), this.Hx()._getComponent(ut.e.NAME_PHYSICSENGINE)) {
          const jt = this.getPhysicsImpostor?.();
          jt && (tt.physicsMass = jt.getParam("AW"), tt.physicsFriction = jt.getParam("friction"), tt.physicsRestitution = jt.getParam("AW"), tt.physicsImpostor = jt.type)
        }
        this.metadata && (tt.metadata = this.metadata), 0 !== this.meshBlendingTag && (tt.meshBlendingTag = this.meshBlendingTag), tt.instances = [];
        for (let bt = 0; bt < this.instances.length; bt++) {
          const jt = this.instances[bt];
          if (jt.doNotSerialize) continue;
          const dt = {
            name: jt.name,
            id: jt.id,
            isEnabled: jt.isEnabled(!1),
            isVisible: jt.isVisible,
            ZT: jt.ZT,
            checkCollisions: jt.checkCollisions,
            position: jt.position.RKt(),
            iJ: jt.iJ.RKt()
          };
          if (jt.parent && jt.parent._serializeAsParent(dt), jt.rotationQuaternion ? dt.rotationQuaternion = jt.rotationQuaternion.RKt() : jt.rotation && (dt.rotation = jt.rotation.RKt()), this.Hx()._getComponent(ut.e.NAME_PHYSICSENGINE)) {
            const tt = jt.getPhysicsImpostor?.();
            tt && (dt.physicsMass = tt.getParam("AW"), dt.physicsFriction = tt.getParam("friction"), dt.physicsRestitution = tt.getParam("AW"), dt.physicsImpostor = tt.type)
          }
          jt.metadata && (dt.metadata = jt.metadata), jt.actionManager && (dt.actions = jt.actionManager.serialize(jt.name)), tt.instances.push(dt), xt.e.AppendSerializedAnimations(jt, dt), dt.Dn = jt.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (tt.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.adt
          }, this._userThinInstanceBuffersStorage)) {
          const jt = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const tt in this._userThinInstanceBuffersStorage.data) jt.data[tt] = Array.from(this._userThinInstanceBuffersStorage.data[tt]), jt.sizes[tt] = this._userThinInstanceBuffersStorage.sizes[tt], jt.strides[tt] = this._userThinInstanceBuffersStorage.strides[tt];
          tt.thinInstances.userThinInstance = jt
        }
        return xt.e.AppendSerializedAnimations(this, tt), tt.Dn = this.serializeAnimationRanges(), tt.layerMask = this.layerMask, tt.alphaIndex = this.alphaIndex, tt.hasVertexAlpha = this.hasVertexAlpha, tt.overlayAlpha = this.overlayAlpha, tt.overlayColor = this.overlayColor.RKt(), tt.renderOverlay = this.renderOverlay, tt.applyFog = this.applyFog, this.actionManager && (tt.actions = this.actionManager.serialize(this.name)), tt
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const tt = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (tt && tt.vertexCount) {
          if (tt.vertexCount !== this.getTotalVertices()) return ht.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (tt.isUsingTextureForTargets) return;
          for (let jt = 0; jt < tt.numInfluencers; jt++) {
            const bt = tt.getActiveTarget(jt),
              dt = bt.getPositions();
            if (!dt) return void ht.d.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(St.m.PositionKind + jt, dt, !1, 3);
            const qt = bt.getNormals();
            qt && this.geometry.setVerticesData(St.m.NormalKind + jt, qt, !1, 3);
            const Kt = bt.getTangents();
            Kt && this.geometry.setVerticesData(St.m.TangentKind + jt, Kt, !1, 3);
            const Wt = bt.getUVs();
            Wt && this.geometry.setVerticesData(St.m.UVKind + "_" + jt, Wt, !1, 2);
            const Dt = bt.getUV2s();
            Dt && this.geometry.setVerticesData(St.m.UV2Kind + "_" + jt, Dt, !1, 2);
            const Qt = bt.getColors();
            Qt && this.geometry.setVerticesData(St.m.ColorKind + jt, Qt, !1, 4)
          }
        } else {
          let tt = 0;
          for (; this.geometry.isVerticesDataPresent(St.m.PositionKind + tt);) this.geometry.removeVerticesData(St.m.PositionKind + tt), this.geometry.isVerticesDataPresent(St.m.NormalKind + tt) && this.geometry.removeVerticesData(St.m.NormalKind + tt), this.geometry.isVerticesDataPresent(St.m.TangentKind + tt) && this.geometry.removeVerticesData(St.m.TangentKind + tt), this.geometry.isVerticesDataPresent(St.m.UVKind + "_" + tt) && this.geometry.removeVerticesData(St.m.UVKind + "_" + tt), this.geometry.isVerticesDataPresent(St.m.UV2Kind + "_" + tt) && this.geometry.removeVerticesData(St.m.UV2Kind + "_" + tt), this.geometry.isVerticesDataPresent(St.m.ColorKind + tt) && this.geometry.removeVerticesData(St.m.ColorKind + tt), tt++
        }
      }
      static Parse(tt, jt, bt) {
        let dt, qt = !1;
        if (tt.type && "LinesMesh" === tt.type ? dt = wt._LinesMeshParser(tt, jt) : tt.type && "GroundMesh" === tt.type ? dt = wt._GroundMeshParser(tt, jt) : tt.type && "GoldbergMesh" === tt.type ? dt = wt._GoldbergMeshParser(tt, jt) : tt.type && "GreasedLineMesh" === tt.type ? dt = wt._GreasedLineMeshParser(tt, jt) : tt.type && "TrailMesh" === tt.type ? dt = wt._TrailMeshParser(tt, jt) : tt.type && "GaussianSplattingMesh" === tt.type ? (dt = tt._isCompound ? wt._GaussianSplattingCompoundMeshParser(tt, jt) : wt._GaussianSplattingMeshParser(tt, jt), qt = !0) : tt.type && "GaussianSplattingPartProxyMesh" === tt.type ? (dt = wt._GaussianSplattingPartProxyMeshParser(tt, jt), qt = !0) : dt = new wt(tt.name, jt), dt.id = tt.id, dt._waitingParsedUniqueId = tt.uniqueId, lt.d && lt.d.AddTagsTo(dt, tt.tags), dt.position = Nt.o.FromArray(tt.position), void 0 !== tt.metadata && (dt.metadata = tt.metadata), void 0 !== tt.meshBlendingTag && (dt.meshBlendingTag = tt.meshBlendingTag), tt.rotationQuaternion ? dt.rotationQuaternion = Nt.e.FromArray(tt.rotationQuaternion) : tt.rotation && (dt.rotation = Nt.o.FromArray(tt.rotation)), dt.iJ = Nt.o.FromArray(tt.iJ), tt.localMatrix ? dt.setPreTransformMatrix(Nt.c.FromArray(tt.localMatrix)) : tt.pivotMatrix && dt.setPivotMatrix(Nt.c.FromArray(tt.pivotMatrix)), dt.TY(tt.isEnabled), dt.isVisible = tt.isVisible, dt.infiniteDistance = tt.infiniteDistance, dt.cI = !!tt.cI, dt.showBoundingBox = tt.showBoundingBox, dt.showSubMeshesBoundingBox = tt.showSubMeshesBoundingBox, void 0 !== tt.applyFog && (dt.applyFog = tt.applyFog), void 0 !== tt.pickable && (dt.ZT = tt.pickable), void 0 !== tt.alphaIndex && (dt.alphaIndex = tt.alphaIndex), dt.receiveShadows = tt.receiveShadows, void 0 !== tt.billboardMode && (dt.billboardMode = tt.billboardMode), void 0 !== tt.visibility && (dt.visibility = tt.visibility), dt.checkCollisions = tt.checkCollisions, dt.eI = !!tt.eI, tt.ellipsoid && (dt.ellipsoid = Nt.o.FromArray(tt.ellipsoid)), tt.ellipsoidOffset && (dt.ellipsoidOffset = Nt.o.FromArray(tt.ellipsoidOffset)), null != tt.overrideMaterialSideOrientation && (dt.sideOrientation = tt.overrideMaterialSideOrientation), void 0 !== tt.sideOrientation && (dt.sideOrientation = tt.sideOrientation), void 0 !== tt.isBlocker && (dt.isBlocker = tt.isBlocker), dt._shouldGenerateFlatShading = tt.useFlatShading, tt.RZ && (dt._waitingData.RZ = tt.RZ), void 0 !== tt.parentId && (dt._waitingParentId = tt.parentId), void 0 !== tt.parentInstanceIndex && (dt._waitingParentInstanceIndex = tt.parentInstanceIndex), void 0 !== tt.actions && (dt._waitingData.actions = tt.actions), void 0 !== tt.overlayAlpha && (dt.overlayAlpha = tt.overlayAlpha), void 0 !== tt.overlayColor && (dt.overlayColor = vt.b.FromArray(tt.overlayColor)), void 0 !== tt.renderOverlay && (dt.renderOverlay = tt.renderOverlay), dt.isUnIndexed = !!tt.isUnIndexed, dt.hasVertexAlpha = tt.hasVertexAlpha, tt.delayLoadingFile ? (dt.delayLoadState = 4, dt.delayLoadingFile = bt + tt.delayLoadingFile, dt.buildBoundingInfo(Nt.o.FromArray(tt.boundingBoxMinimum), Nt.o.FromArray(tt.boundingBoxMaximum)), tt._binaryInfo && (dt._binaryInfo = tt._binaryInfo), dt._delayInfo = [], tt.hasUVs && dt._delayInfo.push(St.m.UVKind), tt.hasUVs2 && dt._delayInfo.push(St.m.UV2Kind), tt.hasUVs3 && dt._delayInfo.push(St.m.UV3Kind), tt.hasUVs4 && dt._delayInfo.push(St.m.UV4Kind), tt.hasUVs5 && dt._delayInfo.push(St.m.UV5Kind), tt.hasUVs6 && dt._delayInfo.push(St.m.UV6Kind), tt.hasColors && dt._delayInfo.push(St.m.ColorKind), tt.hasMatricesIndices && dt._delayInfo.push(St.m.MatricesIndicesKind), tt.hasMatricesWeights && dt._delayInfo.push(St.m.MatricesWeightsKind), dt._delayLoadingFunction = Ht.c._ImportGeometry, Gt.d.ForceFullSceneLoadingForIncremental && dt._checkDelayState()) : qt || Ht.c._ImportGeometry(tt, dt), tt.materialUniqueId ? dt._waitingMaterialId = tt.materialUniqueId : tt.materialId && (dt._waitingMaterialId = tt.materialId), tt.morphTargetManagerId > -1 && (dt._waitingMorphTargetManagerId = tt.morphTargetManagerId), void 0 !== tt.skeletonId && null !== tt.skeletonId && (dt.skeleton = jt.getLastSkeletonById(tt.skeletonId), dt._waitingSkeletonId = tt.skeletonId, tt.numBoneInfluencers && (dt.numBoneInfluencers = tt.numBoneInfluencers)), void 0 !== tt.skeletonUniqueId && null !== tt.skeletonUniqueId && (dt._waitingSkeletonUniqueId = tt.skeletonUniqueId), tt.animations) {
          for (let jt = 0; jt < tt.animations.length; jt++) {
            const bt = tt.animations[jt],
              qt = (0, Zt.c)("BABYLON.Animation");
            qt && dt.animations.push(qt.Parse(bt))
          }
          Ot.b.ParseAnimationRanges(dt, tt, jt)
        }
        if (tt.autoAnimate && jt.beginAnimation(dt, tt.autoAnimateFrom, tt.autoAnimateTo, tt.autoAnimateLoop, tt.autoAnimateSpeed || 1), tt.layerMask && !isNaN(tt.layerMask) ? dt.layerMask = Math.abs(parseInt(tt.layerMask)) : dt.layerMask = 268435455, tt.physicsImpostor && (dt.physicsImpostor = wt._PhysicsImpostorParser(jt, dt, tt)), tt.lodMeshIds && (dt._waitingData.lods = {
            ids: tt.lodMeshIds,
            distances: tt.lodDistances ? tt.lodDistances : null,
            coverages: tt.lodCoverages ? tt.lodCoverages : null
          }), tt.instances)
          for (let Kt = 0; Kt < tt.instances.length; Kt++) {
            const bt = tt.instances[Kt],
              qt = dt.createInstance(bt.name);
            if (bt.id && (qt.id = bt.id), lt.d && (bt.tags ? lt.d.AddTagsTo(qt, bt.tags) : lt.d.AddTagsTo(qt, tt.tags)), qt.position = Nt.o.FromArray(bt.position), void 0 !== bt.metadata && (qt.metadata = bt.metadata), void 0 !== bt.parentId && (qt._waitingParentId = bt.parentId), void 0 !== bt.parentInstanceIndex && (qt._waitingParentInstanceIndex = bt.parentInstanceIndex), void 0 !== bt.isEnabled && null !== bt.isEnabled && qt.TY(bt.isEnabled), void 0 !== bt.isVisible && null !== bt.isVisible && (qt.isVisible = bt.isVisible), void 0 !== bt.ZT && null !== bt.ZT && (qt.ZT = bt.ZT), bt.rotationQuaternion ? qt.rotationQuaternion = Nt.e.FromArray(bt.rotationQuaternion) : bt.rotation && (qt.rotation = Nt.o.FromArray(bt.rotation)), qt.iJ = Nt.o.FromArray(bt.iJ), void 0 != bt.checkCollisions && null != bt.checkCollisions && (qt.checkCollisions = bt.checkCollisions), void 0 != bt.pickable && null != bt.pickable && (qt.ZT = bt.pickable), void 0 != bt.showBoundingBox && null != bt.showBoundingBox && (qt.showBoundingBox = bt.showBoundingBox), void 0 != bt.showSubMeshesBoundingBox && null != bt.showSubMeshesBoundingBox && (qt.showSubMeshesBoundingBox = bt.showSubMeshesBoundingBox), void 0 != bt.alphaIndex && null != bt.showSubMeshesBoundingBox && (qt.alphaIndex = bt.alphaIndex), bt.physicsImpostor && (qt.physicsImpostor = wt._PhysicsImpostorParser(jt, qt, bt)), void 0 !== bt.actions && (qt._waitingData.actions = bt.actions), bt.animations) {
              for (let tt = 0; tt < bt.animations.length; tt++) {
                const jt = bt.animations[tt],
                  dt = (0, Zt.c)("BABYLON.Animation");
                dt && qt.animations.push(dt.Parse(jt))
              }
              Ot.b.ParseAnimationRanges(qt, bt, jt), bt.autoAnimate && jt.beginAnimation(qt, bt.autoAnimateFrom, bt.autoAnimateTo, bt.autoAnimateLoop, bt.autoAnimateSpeed || 1)
            }
          }
        if (tt.thinInstances) {
          const jt = tt.thinInstances;
          if (dt.adt = !!jt.enablePicking, jt.matrixData ? (dt.njt("matrix", new Float32Array(jt.matrixData), 16, !1), dt._thinInstanceDataStorage.matrixBufferSize = jt.matrixBufferSize, dt._thinInstanceDataStorage.instancesCount = jt.instancesCount) : dt._thinInstanceDataStorage.matrixBufferSize = jt.matrixBufferSize, tt.thinInstances.userThinInstance) {
            const jt = tt.thinInstances.userThinInstance;
            for (const tt in jt.data) dt.njt(tt, new Float32Array(jt.data[tt]), jt.strides[tt], !1), dt._userThinInstanceBuffersStorage.sizes[tt] = jt.sizes[tt]
          }
        }
        return dt
      }
      setPositionsForCPUSkinning() {
        const tt = this._internalMeshDataInfo;
        if (!tt._sourcePositions) {
          const jt = this.getVerticesData(St.m.PositionKind);
          if (!jt) return tt._sourcePositions;
          tt._sourcePositions = new Float32Array(jt), this.isVertexBufferUpdatable(St.m.PositionKind) || this.setVerticesData(St.m.PositionKind, jt, !0)
        }
        return tt._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const tt = this._internalMeshDataInfo;
        if (!tt._sourceNormals) {
          const jt = this.getVerticesData(St.m.NormalKind);
          if (!jt) return tt._sourceNormals;
          tt._sourceNormals = new Float32Array(jt), this.isVertexBufferUpdatable(St.m.NormalKind) || this.setVerticesData(St.m.NormalKind, jt, !0)
        }
        return tt._sourceNormals
      }
      applySkeleton(tt) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.Hx().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.Hx().getFrameId(), !this.isVerticesDataPresent(St.m.PositionKind)) return this;
        if (!this.isVerticesDataPresent(St.m.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(St.m.MatricesWeightsKind)) return this;
        const jt = this.isVerticesDataPresent(St.m.NormalKind),
          bt = this._internalMeshDataInfo;
        if (!bt._sourcePositions) {
          const tt = this.kN.slice();
          this.setPositionsForCPUSkinning(), this.kN = tt
        }
        jt && !bt._sourceNormals && this.setNormalsForCPUSkinning();
        let dt = this.getVerticesData(St.m.PositionKind);
        if (!dt) return this;
        dt instanceof Float32Array || (dt = new Float32Array(dt));
        let qt = this.getVerticesData(St.m.NormalKind);
        if (jt) {
          if (!qt) return this;
          qt instanceof Float32Array || (qt = new Float32Array(qt))
        }
        const Kt = this.getVerticesData(St.m.MatricesIndicesKind),
          Wt = this.getVerticesData(St.m.MatricesWeightsKind);
        if (!Wt || !Kt) return this;
        const Dt = this.numBoneInfluencers > 4,
          Qt = Dt ? this.getVerticesData(St.m.MatricesIndicesExtraKind) : null,
          Ct = Dt ? this.getVerticesData(St.m.MatricesWeightsExtraKind) : null,
          Jt = tt.getTransformMatrices(this),
          Vt = Nt.o.Zero(),
          pt = new Nt.c,
          It = new Nt.c;
        let Tt, nt = 0;
        for (let ot = 0; ot < dt.length; ot += 3, nt += 4) {
          let tt;
          for (Tt = 0; Tt < 4; Tt++) tt = Wt[nt + Tt], tt > 0 && (Nt.c.FromFloat32ArrayToRefScaled(Jt, Math.floor(16 * Kt[nt + Tt]), tt, It), pt.addToSelf(It));
          if (Dt)
            for (Tt = 0; Tt < 4; Tt++) tt = Ct[nt + Tt], tt > 0 && (Nt.c.FromFloat32ArrayToRefScaled(Jt, Math.floor(16 * Qt[nt + Tt]), tt, It), pt.addToSelf(It));
          Nt.o.TransformCoordinatesFromFloatsToRef(bt._sourcePositions[ot], bt._sourcePositions[ot + 1], bt._sourcePositions[ot + 2], pt, Vt), Vt.toArray(dt, ot), jt && (Nt.o.TransformNormalFromFloatsToRef(bt._sourceNormals[ot], bt._sourceNormals[ot + 1], bt._sourceNormals[ot + 2], pt, Vt), Vt.toArray(qt, ot)), pt.reset()
        }
        return this.updateVerticesData(St.m.PositionKind, dt), jt && this.updateVerticesData(St.m.NormalKind, qt), this
      }
      static MinMax(tt) {
        let jt = null,
          bt = null;
        for (const dt of tt) {
          const tt = dt.aE().boundingBox;
          jt && bt ? (jt.minimizeInPlace(tt.minimumWorld), bt.maximizeInPlace(tt.maximumWorld)) : (jt = tt.minimumWorld.clone(), bt = tt.maximumWorld.clone())
        }
        return jt && bt ? {
          min: jt,
          max: bt
        } : {
          min: Nt.o.Zero(),
          max: Nt.o.Zero()
        }
      }
      static Center(tt) {
        const jt = tt instanceof Array ? wt.MinMax(tt) : tt;
        return Nt.o.Center(jt.min, jt.max)
      }
      static MergeMeshes(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0,
          qt = arguments.length > 4 ? arguments[4] : void 0,
          Kt = arguments.length > 5 ? arguments[5] : void 0;
        return (0, Bt.l)(wt._MergeMeshesCoroutine(tt, jt, bt, dt, qt, Kt, !1))
      }
      static async MergeMeshesAsync(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0,
          qt = arguments.length > 4 ? arguments[4] : void 0,
          Kt = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, Bt.i)(wt._MergeMeshesCoroutine(tt, jt, bt, dt, qt, Kt, !0), (0, Bt.d)())
      }
      static * _MergeMeshesCoroutine(tt) {
        let jt, bt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          dt = arguments.length > 2 ? arguments[2] : void 0,
          qt = arguments.length > 3 ? arguments[3] : void 0,
          Kt = arguments.length > 4 ? arguments[4] : void 0,
          Wt = arguments.length > 5 ? arguments[5] : void 0,
          Dt = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (tt = tt.filter(Boolean)).length) return null;
        if (!dt) {
          let bt = 0;
          for (jt = 0; jt < tt.length; jt++)
            if (bt += tt[jt].getTotalVertices(), bt >= 65536) return ht.d.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const Qt = tt[0];
        Wt && (Kt = !1, tt.sort(((tt, jt) => (tt.material?.uniqueId ?? -1) - (jt.material?.uniqueId ?? -1))));
        const Ct = new Array,
          Jt = new Array,
          Vt = new Array,
          pt = tt[0].sideOrientation;
        for (jt = 0; jt < tt.length; jt++) {
          const bt = tt[jt];
          if (bt.Xx) return ht.d.Warn("Cannot merge instance meshes."), null;
          if (pt !== bt.sideOrientation) return ht.d.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (Kt || Wt) {
            const tt = Vt.reduce(((tt, jt) => Math.max(tt, jt.start + jt.count)), 0);
            if (Wt)
              if (bt.material) {
                const jt = bt.material;
                if (jt instanceof Ut.b) {
                  for (let tt = 0; tt < jt.rjt.length; tt++) Ct.indexOf(jt.rjt[tt]) < 0 && Ct.push(jt.rjt[tt]);
                  for (let dt = 0; dt < bt.kN.length; dt++) Jt.push(Ct.indexOf(jt.rjt[bt.kN[dt].materialIndex])), Vt.push({
                    start: tt + bt.kN[dt].indexStart,
                    count: bt.kN[dt].indexCount
                  })
                } else {
                  Ct.indexOf(jt) < 0 && Ct.push(jt);
                  for (let dt = 0; dt < bt.kN.length; dt++) Jt.push(Ct.indexOf(jt)), Vt.push({
                    start: tt + bt.kN[dt].indexStart,
                    count: bt.kN[dt].indexCount
                  })
                }
              } else
                for (let jt = 0; jt < bt.kN.length; jt++) Jt.push(0), Vt.push({
                  start: tt + bt.kN[jt].indexStart,
                  count: bt.kN[jt].indexCount
                });
            else Vt.push({
              start: tt,
              count: bt.getTotalIndices()
            })
          }
        }
        if (Wt && Vt.length > 1) {
          let tt = 0;
          for (let jt = 1; jt < Vt.length; jt++) {
            const bt = Vt[tt],
              dt = Vt[jt];
            Jt[jt] === Jt[tt] && bt.start + bt.count === dt.start ? bt.count += dt.count : (tt++, Vt[tt] = dt, Jt[tt] = Jt[jt])
          }
          Vt.length = tt + 1, Jt.length = tt + 1
        }
        const It = tt => {
            const jt = tt.computeWorldMatrix(!0);
            return {
              vertexData: Mt.d.ExtractFromMesh(tt, !1, !1),
              transform: jt
            }
          },
          {
            vertexData: Tt,
            transform: nt
          } = It(tt[0]);
        Dt && (yield);
        const ot = new Array(tt.length - 1);
        for (let Bt = 1; Bt < tt.length; Bt++) ot[Bt - 1] = It(tt[Bt]), Dt && (yield);
        const rt = Tt._mergeCoroutine(nt, ot, dt, Dt, !bt);
        let it = rt.next();
        for (; !it.done;) Dt && (yield), it = rt.next();
        const Rt = it.value;
        qt || (qt = new wt(Qt.name + "_merged", Qt.Hx()));
        const zt = Rt._applyToCoroutine(qt, void 0, Dt);
        let lt = zt.next();
        for (; !lt.done;) Dt && (yield), lt = zt.next();
        if (qt.checkCollisions = Qt.checkCollisions, qt.sideOrientation = Qt.sideOrientation, bt)
          for (jt = 0; jt < tt.length; jt++) tt[jt].dispose();
        if (Kt || Wt) {
          for (qt.releaseSubMeshes(), jt = 0; jt < Vt.length;) st.e.CreateFromIndices(0, Vt[jt].start, Vt[jt].count, qt, void 0, !1), jt++;
          for (const tt of qt.kN) tt.refreshBoundingInfo();
          qt.computeWorldMatrix(!0)
        }
        if (Wt) {
          const tt = new Ut.b(Qt.name + "_merged", Qt.Hx());
          tt.rjt = Ct;
          for (let jt = 0; jt < qt.kN.length; jt++) qt.kN[jt].materialIndex = Jt[jt];
          qt.material = tt
        } else qt.material = Qt.material;
        return qt
      }
      qjt(tt) {
        tt._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(tt)
      }
      Djt(tt) {
        const jt = tt._indexInSourceMeshInstanceArray;
        if (-1 != jt) {
          if (jt !== this.instances.length - 1) {
            const tt = this.instances[this.instances.length - 1];
            this.instances[jt] = tt, tt._indexInSourceMeshInstanceArray = jt
          }
          tt._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === mt.e.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(tt) {
        const jt = this.Hx();
        return jt.forcePointsCloud ? mt.e.PointFillMode : jt.forceWireframe ? mt.e.WireFrameFillMode : this.overrideRenderingFillMode ?? tt
      }
      setMaterialByID(tt) {
        return this.setMaterialById(tt)
      }
      static CreateRibbon(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(tt, jt, bt, dt, qt, Kt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(tt, jt, bt, dt, qt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(tt, jt, bt, dt, qt, Kt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(tt, jt, bt, dt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(tt, jt, bt, dt, qt, Kt, Wt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(tt, jt, bt, dt, qt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(tt, jt, bt, dt, qt, Kt, Wt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(tt, jt, bt, dt, qt, Kt, Wt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(tt, jt, bt, dt, qt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(tt, jt, bt, dt, qt, Kt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(tt, jt, bt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(tt, jt, bt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(tt, jt, bt, dt, qt, Kt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(tt, jt, bt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(tt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    wt.FRONTSIDE = Mt.d.FRONTSIDE, wt.BACKSIDE = Mt.d.BACKSIDE, wt.DOUBLESIDE = Mt.d.DOUBLESIDE, wt.DEFAULTSIDE = Mt.d.DEFAULTSIDE, wt.NO_CAP = 0, wt.CAP_START = 1, wt.CAP_END = 2, wt.CAP_ALL = 3, wt.NO_FLIP = 0, wt.FLIP_TILE = 1, wt.ROTATE_TILE = 2, wt.FLIP_ROW = 3, wt.ROTATE_ROW = 4, wt.FLIP_N_ROTATE_TILE = 5, wt.FLIP_N_ROTATE_ROW = 6, wt.CENTER = 0, wt.LEFT = 1, wt.RIGHT = 2, wt.TOP = 3, wt.BOTTOM = 4, wt.INSTANCEDMESH_SORT_TRANSPARENT = !1, wt._GroundMeshParser = (tt, jt) => {
      throw (0, Pt.m)("GroundMesh")
    }, wt._GoldbergMeshParser = (tt, jt) => {
      throw (0, Pt.m)("GoldbergMesh")
    }, wt._LinesMeshParser = (tt, jt) => {
      throw (0, Pt.m)("LinesMesh")
    }, wt._GreasedLineMeshParser = (tt, jt) => {
      throw (0, Pt.m)("GreasedLineMesh")
    }, wt._GreasedLineRibbonMeshParser = (tt, jt) => {
      throw (0, Pt.m)("GreasedLineRibbonMesh")
    }, wt._TrailMeshParser = (tt, jt) => {
      throw (0, Pt.m)("TrailMesh")
    }, wt._GaussianSplattingMeshParser = (tt, jt) => {
      throw (0, Pt.m)("GaussianSplattingMesh")
    }, wt._GaussianSplattingPartProxyMeshParser = (tt, jt) => {
      throw (0, Pt.m)("GaussianSplattingPartProxyMesh")
    }, wt._GaussianSplattingCompoundMeshParser = (tt, jt) => {
      throw (0, Pt.m)("GaussianSplattingCompoundMesh")
    };
    let At = !1;

    function tj() {
      At || (At = !0, (0, Zt.g)("BABYLON.Mesh", wt))
    }(dt = wt.prototype).yX ?? (dt.yX = (0, Pt.j)("Mesh", "yX")), (qt = wt.prototype).simplify ?? (qt.simplify = (0, Pt.j)("Mesh", "simplify")), (Kt = wt.prototype).thinInstanceAdd ?? (Kt.thinInstanceAdd = (0, Pt.j)("Mesh", "thinInstanceAdd")), (Wt = wt.prototype).thinInstanceAddSelf ?? (Wt.thinInstanceAddSelf = (0, Pt.j)("Mesh", "thinInstanceAddSelf")), (Dt = wt.prototype).thinInstanceRegisterAttribute ?? (Dt.thinInstanceRegisterAttribute = (0, Pt.j)("Mesh", "thinInstanceRegisterAttribute")), (Qt = wt.prototype).thinInstanceSetMatrixAt ?? (Qt.thinInstanceSetMatrixAt = (0, Pt.j)("Mesh", "thinInstanceSetMatrixAt")), (Ct = wt.prototype).thinInstanceSetAttributeAt ?? (Ct.thinInstanceSetAttributeAt = (0, Pt.j)("Mesh", "thinInstanceSetAttributeAt")), (Jt = wt.prototype).njt ?? (Jt.njt = (0, Pt.j)("Mesh", "njt")), (Vt = wt.prototype).thinInstanceGetWorldMatrices ?? (Vt.thinInstanceGetWorldMatrices = (0, Pt.j)("Mesh", "thinInstanceGetWorldMatrices")), (pt = wt.prototype).Jjt ?? (pt.Jjt = (0, Pt.j)("Mesh", "Jjt")), (It = wt.prototype).thinInstancePartialBufferUpdate ?? (It.thinInstancePartialBufferUpdate = (0, Pt.j)("Mesh", "thinInstancePartialBufferUpdate")), (Tt = wt.prototype).thinInstanceRefreshBoundingInfo ?? (Tt.thinInstanceRefreshBoundingInfo = (0, Pt.j)("Mesh", "thinInstanceRefreshBoundingInfo")), (nt = wt.prototype).getEmittedParticleSystems ?? (nt.getEmittedParticleSystems = (0, Pt.j)("Mesh", "getEmittedParticleSystems")), (ot = wt.prototype).getHierarchyEmittedParticleSystems ?? (ot.getHierarchyEmittedParticleSystems = (0, Pt.j)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(wt.prototype, "edgesShareWithInstances") || Object.defineProperty(wt.prototype, "edgesShareWithInstances", (0, Pt.f)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(wt.prototype, "adt") || Object.defineProperty(wt.prototype, "adt", (0, Pt.f)("Mesh", "adt")), Object.getOwnPropertyDescriptor(wt.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(wt.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, Pt.f)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(wt.prototype, "tjt") || Object.defineProperty(wt.prototype, "tjt", (0, Pt.f)("Mesh", "tjt"))
  },
  42237: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Tt
    });
    var dt = bt(41802),
      qt = bt(38548),
      Kt = bt(41955),
      Wt = bt(41707),
      Dt = bt(38663),
      Qt = bt(40187),
      Ct = bt(41805),
      Jt = bt(42233),
      Vt = bt(41857),
      pt = bt(42106);
    class It {}
    let Tt = (() => {
      var tt;
      let jt, bt, Tt, nt, ot = [];
      return tt = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, Jt.g)(this._applyToCoroutine.bind(this)), this.uniqueId = tt._UniqueIdGenerator, tt._UniqueIdGenerator++
        }
        set(tt, jt) {
          switch (tt.length || Qt.d.Warn(`Setting vertex data kind '${jt}' with an empty array`), jt) {
            case Kt.m.PositionKind:
              this.positions = tt;
              break;
            case Kt.m.NormalKind:
              this.normals = tt;
              break;
            case Kt.m.TangentKind:
              this.tangents = tt;
              break;
            case Kt.m.UVKind:
              this.uvs = tt;
              break;
            case Kt.m.UV2Kind:
              this.uvs2 = tt;
              break;
            case Kt.m.UV3Kind:
              this.uvs3 = tt;
              break;
            case Kt.m.UV4Kind:
              this.uvs4 = tt;
              break;
            case Kt.m.UV5Kind:
              this.uvs5 = tt;
              break;
            case Kt.m.UV6Kind:
              this.uvs6 = tt;
              break;
            case Kt.m.ColorKind:
              this.colors = tt;
              break;
            case Kt.m.MatricesIndicesKind:
              this.matricesIndices = tt;
              break;
            case Kt.m.MatricesWeightsKind:
              this.matricesWeights = tt;
              break;
            case Kt.m.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = tt;
              break;
            case Kt.m.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = tt
          }
        }
        applyToMesh(tt, jt) {
          return this._applyTo(tt, jt, !1), this
        }
        applyToGeometry(tt, jt) {
          return this._applyTo(tt, jt, !1), this
        }
        updateMesh(tt) {
          return this._update(tt), this
        }
        updateGeometry(tt) {
          return this._update(tt), this
        }* _applyToCoroutine(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            bt = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (tt.setVerticesData(Kt.m.PositionKind, this.positions, jt), bt && (yield)), this.normals && (tt.setVerticesData(Kt.m.NormalKind, this.normals, jt), bt && (yield)), this.tangents && (tt.setVerticesData(Kt.m.TangentKind, this.tangents, jt), bt && (yield)), this.uvs && (tt.setVerticesData(Kt.m.UVKind, this.uvs, jt), bt && (yield)), this.uvs2 && (tt.setVerticesData(Kt.m.UV2Kind, this.uvs2, jt), bt && (yield)), this.uvs3 && (tt.setVerticesData(Kt.m.UV3Kind, this.uvs3, jt), bt && (yield)), this.uvs4 && (tt.setVerticesData(Kt.m.UV4Kind, this.uvs4, jt), bt && (yield)), this.uvs5 && (tt.setVerticesData(Kt.m.UV5Kind, this.uvs5, jt), bt && (yield)), this.uvs6 && (tt.setVerticesData(Kt.m.UV6Kind, this.uvs6, jt), bt && (yield)), this.colors) {
            const dt = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            tt.setVerticesData(Kt.m.ColorKind, this.colors, jt, dt), this.hasVertexAlpha && void 0 !== tt.hasVertexAlpha && (tt.hasVertexAlpha = !0), bt && (yield)
          }
          if (this.matricesIndices && (tt.setVerticesData(Kt.m.MatricesIndicesKind, this.matricesIndices, jt), bt && (yield)), this.matricesWeights && (tt.setVerticesData(Kt.m.MatricesWeightsKind, this.matricesWeights, jt), bt && (yield)), this.matricesIndicesExtra && (tt.setVerticesData(Kt.m.MatricesIndicesExtraKind, this.matricesIndicesExtra, jt), bt && (yield)), this.matricesWeightsExtra && (tt.setVerticesData(Kt.m.MatricesWeightsExtraKind, this.matricesWeightsExtra, jt), bt && (yield)), this.indices ? (tt.setIndices(this.indices, null, jt), bt && (yield)) : tt.setIndices([], null), tt.kN && this.materialInfos && this.materialInfos.length > 1) {
            const jt = tt;
            jt.kN = [];
            for (const tt of this.materialInfos) new pt.e(tt.materialIndex, tt.verticesStart, tt.verticesCount, tt.indexStart, tt.indexCount, jt)
          }
          return this
        }
        _update(tt, jt, bt) {
          return this.positions && tt.updateVerticesData(Kt.m.PositionKind, this.positions, jt, bt), this.normals && tt.updateVerticesData(Kt.m.NormalKind, this.normals, jt, bt), this.tangents && tt.updateVerticesData(Kt.m.TangentKind, this.tangents, jt, bt), this.uvs && tt.updateVerticesData(Kt.m.UVKind, this.uvs, jt, bt), this.uvs2 && tt.updateVerticesData(Kt.m.UV2Kind, this.uvs2, jt, bt), this.uvs3 && tt.updateVerticesData(Kt.m.UV3Kind, this.uvs3, jt, bt), this.uvs4 && tt.updateVerticesData(Kt.m.UV4Kind, this.uvs4, jt, bt), this.uvs5 && tt.updateVerticesData(Kt.m.UV5Kind, this.uvs5, jt, bt), this.uvs6 && tt.updateVerticesData(Kt.m.UV6Kind, this.uvs6, jt, bt), this.colors && tt.updateVerticesData(Kt.m.ColorKind, this.colors, jt, bt), this.matricesIndices && tt.updateVerticesData(Kt.m.MatricesIndicesKind, this.matricesIndices, jt, bt), this.matricesWeights && tt.updateVerticesData(Kt.m.MatricesWeightsKind, this.matricesWeights, jt, bt), this.matricesIndicesExtra && tt.updateVerticesData(Kt.m.MatricesIndicesExtraKind, this.matricesIndicesExtra, jt, bt), this.matricesWeightsExtra && tt.updateVerticesData(Kt.m.MatricesWeightsExtraKind, this.matricesWeightsExtra, jt, bt), this.indices && tt.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
          const Kt = qt.j.sI[0],
            Wt = qt.j.sI[1];
          for (let Dt = bt; Dt < bt + dt; Dt += 3) qt.o.FromArrayToRef(tt, Dt, Kt), qt.o.TransformCoordinatesToRef(Kt, jt, Wt), tt[Dt] = Wt.x, tt[Dt + 1] = Wt.y, tt[Dt + 2] = Wt.z
        }
        static _TransformVector3Normals(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
          const Kt = qt.j.sI[0],
            Wt = qt.j.sI[1];
          for (let Dt = bt; Dt < bt + dt; Dt += 3) qt.o.FromArrayToRef(tt, Dt, Kt), qt.o.TransformNormalToRef(Kt, jt, Wt), tt[Dt] = Wt.x, tt[Dt + 1] = Wt.y, tt[Dt + 2] = Wt.z
        }
        static _TransformVector4Normals(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
          const Kt = qt.j.Vector4[0],
            Wt = qt.j.Vector4[1];
          for (let Dt = bt; Dt < bt + dt; Dt += 4) qt.s.FromArrayToRef(tt, Dt, Kt), qt.s.TransformNormalToRef(Kt, jt, Wt), tt[Dt] = Wt.x, tt[Dt + 1] = Wt.y, tt[Dt + 2] = Wt.z, tt[Dt + 3] = Wt.w
        }
        static _FlipFaces(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.length;
          for (let dt = jt; dt < jt + bt; dt += 3) {
            const jt = tt[dt + 1];
            tt[dt + 1] = tt[dt + 2], tt[dt + 2] = jt
          }
        }
        transform(jt) {
          const bt = jt.determinant() < 0;
          return this.positions && tt._TransformVector3Coordinates(this.positions, jt), this.normals && tt._TransformVector3Normals(this.normals, jt), this.tangents && tt._TransformVector4Normals(this.tangents, jt), bt && this.indices && tt._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const jt = [];
          for (const bt of this.materialInfos) {
            const dt = new tt;
            if (this.positions && (dt.positions = this.positions.slice(3 * bt.verticesStart, 3 * (bt.verticesCount + bt.verticesStart))), this.normals && (dt.normals = this.normals.slice(3 * bt.verticesStart, 3 * (bt.verticesCount + bt.verticesStart))), this.tangents && (dt.tangents = this.tangents.slice(4 * bt.verticesStart, 4 * (bt.verticesCount + bt.verticesStart))), this.colors && (dt.colors = this.colors.slice(4 * bt.verticesStart, 4 * (bt.verticesCount + bt.verticesStart))), this.uvs && (dt.uvs = this.uvs.slice(2 * bt.verticesStart, 2 * (bt.verticesCount + bt.verticesStart))), this.uvs2 && (dt.uvs2 = this.uvs2.slice(2 * bt.verticesStart, 2 * (bt.verticesCount + bt.verticesStart))), this.uvs3 && (dt.uvs3 = this.uvs3.slice(2 * bt.verticesStart, 2 * (bt.verticesCount + bt.verticesStart))), this.uvs4 && (dt.uvs4 = this.uvs4.slice(2 * bt.verticesStart, 2 * (bt.verticesCount + bt.verticesStart))), this.uvs5 && (dt.uvs5 = this.uvs5.slice(2 * bt.verticesStart, 2 * (bt.verticesCount + bt.verticesStart))), this.uvs6 && (dt.uvs6 = this.uvs6.slice(2 * bt.verticesStart, 2 * (bt.verticesCount + bt.verticesStart))), this.matricesIndices && (dt.matricesIndices = this.matricesIndices.slice(4 * bt.verticesStart, 4 * (bt.verticesCount + bt.verticesStart))), this.matricesIndicesExtra && (dt.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * bt.verticesStart, 4 * (bt.verticesCount + bt.verticesStart))), this.matricesWeights && (dt.matricesWeights = this.matricesWeights.slice(4 * bt.verticesStart, 4 * (bt.verticesCount + bt.verticesStart))), this.matricesWeightsExtra && (dt.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * bt.verticesStart, 4 * (bt.verticesCount + bt.verticesStart))), this.indices) {
              dt.indices = [];
              for (let tt = bt.indexStart; tt < bt.indexStart + bt.indexCount; tt++) dt.indices.push(this.indices[tt] - bt.verticesStart)
            }
            const qt = new It;
            qt.indexStart = 0, qt.indexCount = dt.indices ? dt.indices.length : 0, qt.materialIndex = bt.materialIndex, qt.verticesStart = 0, qt.verticesCount = (dt.positions ? dt.positions.length : 0) / 3, dt.materialInfos = [qt], jt.push(dt)
          }
          return jt
        }
        merge(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const Kt = Array.isArray(tt) ? tt.map((tt => ({
            vertexData: tt
          }))) : [{
            vertexData: tt
          }];
          return (0, Jt.l)(this._mergeCoroutine(void 0, Kt, jt, !1, bt, dt, qt))
        }* _mergeCoroutine(jt, bt) {
          let dt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            qt = arguments.length > 3 ? arguments[3] : void 0,
            Wt = arguments.length > 4 ? arguments[4] : void 0,
            Dt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            Qt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let Ct = bt.map((tt => tt.vertexData)),
            Jt = this;
          if (Qt)
            for (const tt of Ct) tt && (tt._validate(), !this.normals && tt.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && tt.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && tt.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && tt.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && tt.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && tt.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && tt.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && tt.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && tt.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && tt.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && tt.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && tt.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && tt.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const tt of Ct)
            if (tt)
              if (Qt) this.normals && !tt.normals && (tt.normals = new Float32Array(tt.positions.length)), this.tangents && !tt.tangents && (tt.tangents = new Float32Array(tt.positions.length / 3 * 4)), this.uvs && !tt.uvs && (tt.uvs = new Float32Array(tt.positions.length / 3 * 2)), this.uvs2 && !tt.uvs2 && (tt.uvs2 = new Float32Array(tt.positions.length / 3 * 2)), this.uvs3 && !tt.uvs3 && (tt.uvs3 = new Float32Array(tt.positions.length / 3 * 2)), this.uvs4 && !tt.uvs4 && (tt.uvs4 = new Float32Array(tt.positions.length / 3 * 2)), this.uvs5 && !tt.uvs5 && (tt.uvs5 = new Float32Array(tt.positions.length / 3 * 2)), this.uvs6 && !tt.uvs6 && (tt.uvs6 = new Float32Array(tt.positions.length / 3 * 2)), this.colors && !tt.colors && (tt.colors = new Float32Array(tt.positions.length / 3 * 4), tt.colors.fill(1)), this.matricesIndices && !tt.matricesIndices && (tt.matricesIndices = new Float32Array(tt.positions.length / 3 * 4)), this.matricesWeights && !tt.matricesWeights && (tt.matricesWeights = new Float32Array(tt.positions.length / 3 * 4)), this.matricesIndicesExtra && !tt.matricesIndicesExtra && (tt.matricesIndicesExtra = new Float32Array(tt.positions.length / 3 * 4)), this.matricesWeightsExtra && !tt.matricesWeightsExtra && (tt.matricesWeightsExtra = new Float32Array(tt.positions.length / 3 * 4));
              else if (tt._validate(), !this.normals !== !tt.normals || !this.tangents !== !tt.tangents || !this.uvs !== !tt.uvs || !this.uvs2 !== !tt.uvs2 || !this.uvs3 !== !tt.uvs3 || !this.uvs4 !== !tt.uvs4 || !this.uvs5 !== !tt.uvs5 || !this.uvs6 !== !tt.uvs6 || !this.colors !== !tt.colors || !this.matricesIndices !== !tt.matricesIndices || !this.matricesWeights !== !tt.matricesWeights || !this.matricesIndicesExtra !== !tt.matricesIndicesExtra || !this.matricesWeightsExtra !== !tt.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (Dt) {
            let tt, dt = 0,
              qt = 0;
            const Kt = [];
            let Wt = null;
            const Dt = [];
            for (const bt of this.splitBasedOnMaterialID()) Dt.push({
              vertexData: bt,
              transform: jt
            });
            for (const jt of bt)
              if (jt.vertexData)
                for (const tt of jt.vertexData.splitBasedOnMaterialID()) Dt.push({
                  vertexData: tt,
                  transform: jt.transform
                });
            Dt.sort(((tt, jt) => {
              const bt = tt.vertexData.materialInfos ? tt.vertexData.materialInfos[0].materialIndex : 0,
                dt = jt.vertexData.materialInfos ? jt.vertexData.materialInfos[0].materialIndex : 0;
              return bt > dt ? 1 : bt === dt ? 0 : -1
            }));
            for (const jt of Dt) {
              const bt = jt.vertexData;
              if (tt = bt.materialInfos ? bt.materialInfos[0].materialIndex : 0, Wt && Wt.materialIndex === tt) Wt.indexCount += bt.indices.length, Wt.verticesCount += bt.positions.length / 3;
              else {
                const jt = new It;
                jt.materialIndex = tt, jt.indexStart = dt, jt.indexCount = bt.indices.length, jt.verticesStart = qt, jt.verticesCount = bt.positions.length / 3, Kt.push(jt), Wt = jt
              }
              dt += bt.indices.length, qt += bt.positions.length / 3
            }
            const Qt = Dt.splice(0, 1)[0];
            Jt = Qt.vertexData, jt = Qt.transform, Ct = Dt.map((tt => tt.vertexData)), bt = Dt, this.materialInfos = Kt
          }
          const Vt = Ct.reduce(((tt, jt) => tt + (jt.indices?.length ?? 0)), Jt.indices?.length ?? 0);
          let pt = Wt || Ct.some((tt => tt.indices === Jt.indices)) ? Jt.indices?.slice() : Jt.indices;
          if (Vt > 0) {
            let Kt = pt?.length ?? 0;
            if (pt || (pt = new Array(Vt)), pt.length !== Vt) {
              if (Array.isArray(pt)) pt.length = Vt;
              else {
                const tt = dt || pt instanceof Uint32Array ? new Uint32Array(Vt) : new Uint16Array(Vt);
                tt.set(pt), pt = tt
              }
              jt && jt.determinant() < 0 && tt._FlipFaces(pt, 0, Kt)
            }
            let Wt = Jt.positions ? Jt.positions.length / 3 : 0;
            for (const {
                vertexData: jt,
                transform: dt
              }
              of bt)
              if (jt.indices) {
                for (let tt = 0; tt < jt.indices.length; tt++) pt[Kt + tt] = jt.indices[tt] + Wt;
                dt && dt.determinant() < 0 && tt._FlipFaces(pt, Kt, jt.indices.length), Wt += jt.positions.length / 3, Kt += jt.indices.length, qt && (yield)
              }
          }
          return this.indices = pt, this.positions = tt._MergeElement(Kt.m.PositionKind, Jt.positions, jt, bt.map((tt => [tt.vertexData.positions, tt.transform]))), qt && (yield), Jt.normals && (this.normals = tt._MergeElement(Kt.m.NormalKind, Jt.normals, jt, bt.map((tt => [tt.vertexData.normals, tt.transform]))), qt && (yield)), Jt.tangents && (this.tangents = tt._MergeElement(Kt.m.TangentKind, Jt.tangents, jt, bt.map((tt => [tt.vertexData.tangents, tt.transform]))), qt && (yield)), Jt.uvs && (this.uvs = tt._MergeElement(Kt.m.UVKind, Jt.uvs, jt, bt.map((tt => [tt.vertexData.uvs, tt.transform]))), qt && (yield)), Jt.uvs2 && (this.uvs2 = tt._MergeElement(Kt.m.UV2Kind, Jt.uvs2, jt, bt.map((tt => [tt.vertexData.uvs2, tt.transform]))), qt && (yield)), Jt.uvs3 && (this.uvs3 = tt._MergeElement(Kt.m.UV3Kind, Jt.uvs3, jt, bt.map((tt => [tt.vertexData.uvs3, tt.transform]))), qt && (yield)), Jt.uvs4 && (this.uvs4 = tt._MergeElement(Kt.m.UV4Kind, Jt.uvs4, jt, bt.map((tt => [tt.vertexData.uvs4, tt.transform]))), qt && (yield)), Jt.uvs5 && (this.uvs5 = tt._MergeElement(Kt.m.UV5Kind, Jt.uvs5, jt, bt.map((tt => [tt.vertexData.uvs5, tt.transform]))), qt && (yield)), Jt.uvs6 && (this.uvs6 = tt._MergeElement(Kt.m.UV6Kind, Jt.uvs6, jt, bt.map((tt => [tt.vertexData.uvs6, tt.transform]))), qt && (yield)), Jt.colors && (this.colors = tt._MergeElement(Kt.m.ColorKind, Jt.colors, jt, bt.map((tt => [tt.vertexData.colors, tt.transform]))), (void 0 !== Jt.hasVertexAlpha || bt.some((tt => void 0 !== tt.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = Jt.hasVertexAlpha || bt.some((tt => tt.vertexData.hasVertexAlpha))), qt && (yield)), Jt.matricesIndices && (this.matricesIndices = tt._MergeElement(Kt.m.MatricesIndicesKind, Jt.matricesIndices, jt, bt.map((tt => [tt.vertexData.matricesIndices, tt.transform]))), qt && (yield)), Jt.matricesWeights && (this.matricesWeights = tt._MergeElement(Kt.m.MatricesWeightsKind, Jt.matricesWeights, jt, bt.map((tt => [tt.vertexData.matricesWeights, tt.transform]))), qt && (yield)), Jt.matricesIndicesExtra && (this.matricesIndicesExtra = tt._MergeElement(Kt.m.MatricesIndicesExtraKind, Jt.matricesIndicesExtra, jt, bt.map((tt => [tt.vertexData.matricesIndicesExtra, tt.transform]))), qt && (yield)), Jt.matricesWeightsExtra && (this.matricesWeightsExtra = tt._MergeElement(Kt.m.MatricesWeightsExtraKind, Jt.matricesWeightsExtra, jt, bt.map((tt => [tt.vertexData.matricesWeightsExtra, tt.transform])))), this
        }
        static _MergeElement(jt, bt, dt, qt) {
          const Wt = qt.filter((tt => null !== tt[0] && void 0 !== tt[0]));
          if (!bt && 0 == Wt.length) return bt;
          if (!bt) return this._MergeElement(jt, Wt[0][0], Wt[0][1], Wt.slice(1));
          const Dt = Wt.reduce(((tt, jt) => tt + jt[0].length), bt.length),
            Qt = jt === Kt.m.PositionKind ? tt._TransformVector3Coordinates : jt === Kt.m.NormalKind ? tt._TransformVector3Normals : jt === Kt.m.TangentKind ? tt._TransformVector4Normals : () => {};
          if (bt instanceof Float32Array) {
            const tt = new Float32Array(Dt);
            tt.set(bt), dt && Qt(tt, dt, 0, bt.length);
            let jt = bt.length;
            for (const [bt, dt] of Wt) tt.set(bt, jt), dt && Qt(tt, dt, jt, bt.length), jt += bt.length;
            return tt
          } {
            const tt = new Array(Dt);
            for (let dt = 0; dt < bt.length; dt++) tt[dt] = bt[dt];
            dt && Qt(tt, dt, 0, bt.length);
            let jt = bt.length;
            for (const [bt, dt] of Wt) {
              for (let dt = 0; dt < bt.length; dt++) tt[jt + dt] = bt[dt];
              dt && Qt(tt, dt, jt, bt.length), jt += bt.length
            }
            return tt
          }
        }
        _validate() {
          if (!this.positions) throw new Vt.i("Positions are required", Vt.e.MeshInvalidPositionsError);
          const tt = (tt, jt) => {
              const bt = (0, Kt.i)(tt);
              if (jt.length % bt !== 0) throw new Error("The " + tt + "s array count must be a multiple of " + bt);
              return jt.length / bt
            },
            jt = tt(Kt.m.PositionKind, this.positions),
            bt = (bt, dt) => {
              const qt = tt(bt, dt);
              if (qt !== jt) throw new Error("The " + bt + "s element count (" + qt + ") does not match the positions count (" + jt + ")")
            };
          this.normals && bt(Kt.m.NormalKind, this.normals), this.tangents && bt(Kt.m.TangentKind, this.tangents), this.uvs && bt(Kt.m.UVKind, this.uvs), this.uvs2 && bt(Kt.m.UV2Kind, this.uvs2), this.uvs3 && bt(Kt.m.UV3Kind, this.uvs3), this.uvs4 && bt(Kt.m.UV4Kind, this.uvs4), this.uvs5 && bt(Kt.m.UV5Kind, this.uvs5), this.uvs6 && bt(Kt.m.UV6Kind, this.uvs6), this.colors && bt(Kt.m.ColorKind, this.colors), this.matricesIndices && bt(Kt.m.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && bt(Kt.m.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && bt(Kt.m.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && bt(Kt.m.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const jt = this.serialize();
          return tt.Parse(jt)
        }
        serialize() {
          const tt = {};
          if (this.positions && (tt.positions = Array.from(this.positions)), this.normals && (tt.normals = Array.from(this.normals)), this.tangents && (tt.tangents = Array.from(this.tangents)), this.uvs && (tt.uvs = Array.from(this.uvs)), this.uvs2 && (tt.uvs2 = Array.from(this.uvs2)), this.uvs3 && (tt.uvs3 = Array.from(this.uvs3)), this.uvs4 && (tt.uvs4 = Array.from(this.uvs4)), this.uvs5 && (tt.uvs5 = Array.from(this.uvs5)), this.uvs6 && (tt.uvs6 = Array.from(this.uvs6)), this.colors && (tt.colors = Array.from(this.colors), tt.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (tt.matricesIndices = Array.from(this.matricesIndices), tt.matricesIndicesExpanded = !0), this.matricesWeights && (tt.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (tt.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), tt.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (tt.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), tt.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            tt.materialInfos = [];
            for (const jt of this.materialInfos) {
              const bt = {
                indexStart: jt.indexStart,
                indexCount: jt.indexCount,
                materialIndex: jt.materialIndex,
                verticesStart: jt.verticesStart,
                verticesCount: jt.verticesCount
              };
              tt.materialInfos.push(bt)
            }
          }
          return tt
        }
        static ExtractFromMesh(jt, bt, dt) {
          return tt._ExtractFrom(jt, bt, dt)
        }
        static ExtractFromGeometry(jt, bt, dt) {
          return tt._ExtractFrom(jt, bt, dt)
        }
        static _ExtractFrom(jt, bt, dt) {
          const qt = new tt;
          if (jt.isVerticesDataPresent(Kt.m.PositionKind) && (qt.positions = jt.getVerticesData(Kt.m.PositionKind, bt, dt)), jt.isVerticesDataPresent(Kt.m.NormalKind) && (qt.normals = jt.getVerticesData(Kt.m.NormalKind, bt, dt)), jt.isVerticesDataPresent(Kt.m.TangentKind) && (qt.tangents = jt.getVerticesData(Kt.m.TangentKind, bt, dt)), jt.isVerticesDataPresent(Kt.m.UVKind) && (qt.uvs = jt.getVerticesData(Kt.m.UVKind, bt, dt)), jt.isVerticesDataPresent(Kt.m.UV2Kind) && (qt.uvs2 = jt.getVerticesData(Kt.m.UV2Kind, bt, dt)), jt.isVerticesDataPresent(Kt.m.UV3Kind) && (qt.uvs3 = jt.getVerticesData(Kt.m.UV3Kind, bt, dt)), jt.isVerticesDataPresent(Kt.m.UV4Kind) && (qt.uvs4 = jt.getVerticesData(Kt.m.UV4Kind, bt, dt)), jt.isVerticesDataPresent(Kt.m.UV5Kind) && (qt.uvs5 = jt.getVerticesData(Kt.m.UV5Kind, bt, dt)), jt.isVerticesDataPresent(Kt.m.UV6Kind) && (qt.uvs6 = jt.getVerticesData(Kt.m.UV6Kind, bt, dt)), jt.isVerticesDataPresent(Kt.m.ColorKind)) {
            const tt = jt.geometry || jt,
              Wt = tt.getVertexBuffer(Kt.m.ColorKind),
              Dt = tt.getVerticesData(Kt.m.ColorKind, bt, dt);
            if (3 === Wt.getSize()) {
              const tt = new Float32Array(4 * Dt.length / 3);
              for (let jt = 0, bt = 0; jt < Dt.length; jt += 3, bt += 4) tt[bt] = Dt[jt], tt[bt + 1] = Dt[jt + 1], tt[bt + 2] = Dt[jt + 2], tt[bt + 3] = 1;
              qt.colors = tt
            } else {
              if (4 !== Wt.getSize()) throw new Error(`Unexpected number of color components: ${Wt.getSize()}`);
              qt.colors = Dt
            }
          }
          return jt.isVerticesDataPresent(Kt.m.MatricesIndicesKind) && (qt.matricesIndices = jt.getVerticesData(Kt.m.MatricesIndicesKind, bt, dt)), jt.isVerticesDataPresent(Kt.m.MatricesWeightsKind) && (qt.matricesWeights = jt.getVerticesData(Kt.m.MatricesWeightsKind, bt, dt)), jt.isVerticesDataPresent(Kt.m.MatricesIndicesExtraKind) && (qt.matricesIndicesExtra = jt.getVerticesData(Kt.m.MatricesIndicesExtraKind, bt, dt)), jt.isVerticesDataPresent(Kt.m.MatricesWeightsExtraKind) && (qt.matricesWeightsExtra = jt.getVerticesData(Kt.m.MatricesWeightsExtraKind, bt, dt)), qt.indices = jt.WWt(bt, dt), qt
        }
        static CreateRibbon(tt) {
          throw (0, Wt.m)("ribbonBuilder")
        }
        static CreateBox(tt) {
          throw (0, Wt.m)("boxBuilder")
        }
        static CreateTiledBox(tt) {
          throw (0, Wt.m)("tiledBoxBuilder")
        }
        static CreateTiledPlane(tt) {
          throw (0, Wt.m)("tiledPlaneBuilder")
        }
        static CreateSphere(tt) {
          throw (0, Wt.m)("sphereBuilder")
        }
        static CreateCylinder(tt) {
          throw (0, Wt.m)("cylinderBuilder")
        }
        static CreateTorus(tt) {
          throw (0, Wt.m)("torusBuilder")
        }
        static CreateLineSystem(tt) {
          throw (0, Wt.m)("linesBuilder")
        }
        static CreateDashedLines(tt) {
          throw (0, Wt.m)("linesBuilder")
        }
        static CreateGround(tt) {
          throw (0, Wt.m)("groundBuilder")
        }
        static CreateTiledGround(tt) {
          throw (0, Wt.m)("groundBuilder")
        }
        static CreateGroundFromHeightMap(tt) {
          throw (0, Wt.m)("groundBuilder")
        }
        static CreatePlane(tt) {
          throw (0, Wt.m)("planeBuilder")
        }
        static CreateDisc(tt) {
          throw (0, Wt.m)("discBuilder")
        }
        static CreatePolygon(tt, jt, bt, dt, qt, Kt, Dt) {
          throw (0, Wt.m)("polygonBuilder")
        }
        static CreateIcoSphere(tt) {
          throw (0, Wt.m)("icoSphereBuilder")
        }
        static CreatePolyhedron(tt) {
          throw (0, Wt.m)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || qt.o.Up();
          throw (0, Wt.m)("capsuleBuilder")
        }
        static CreateTorusKnot(tt) {
          throw (0, Wt.m)("torusKnotBuilder")
        }
        static ComputeNormals(tt, jt, bt, dt) {
          let Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt, vt = !1,
            Ot = !1,
            St = !1,
            Mt = !1,
            Ht = 1,
            ct = 0,
            st = null;
          dt && (vt = !!dt.facetNormals, Ot = !!dt.facetPositions, St = !!dt.facetPartitioning, Ht = !0 === dt.useRightHandedSystem ? -1 : 1, ct = dt.ratio || 0, Mt = !!dt.depthSort, st = dt.distanceTo, Mt && void 0 === st && (st = qt.o.Zero()));
          let mt = 0,
            et = 0,
            Ut = 0,
            Gt = 0;
          for (St && dt && dt.bbSize && (mt = dt.subDiv.X * ct / dt.bbSize.x, et = dt.subDiv.Y * ct / dt.bbSize.y, Ut = dt.subDiv.Z * ct / dt.bbSize.z, Gt = dt.subDiv.max * dt.subDiv.max, dt.facetPartitioning.length = 0), Kt = 0; Kt < tt.length; Kt++) bt[Kt] = 0;
          const xt = jt.length / 3 | 0;
          for (Kt = 0; Kt < xt; Kt++) {
            if (ot = 3 * jt[3 * Kt], rt = ot + 1, it = ot + 2, Rt = 3 * jt[3 * Kt + 1], zt = Rt + 1, lt = Rt + 2, Bt = 3 * jt[3 * Kt + 2], Yt = Bt + 1, Nt = Bt + 2, Wt = tt[ot] - tt[Rt], Dt = tt[rt] - tt[zt], Qt = tt[it] - tt[lt], Ct = tt[Bt] - tt[Rt], Jt = tt[Yt] - tt[zt], Vt = tt[Nt] - tt[lt], pt = Ht * (Dt * Vt - Qt * Jt), It = Ht * (Qt * Ct - Wt * Vt), Tt = Ht * (Wt * Jt - Dt * Ct), nt = Math.sqrt(pt * pt + It * It + Tt * Tt), nt = 0 === nt ? 1 : nt, pt /= nt, It /= nt, Tt /= nt, vt && dt && (dt.facetNormals[Kt].x = pt, dt.facetNormals[Kt].y = It, dt.facetNormals[Kt].z = Tt), Ot && dt && (dt.facetPositions[Kt].x = (tt[ot] + tt[Rt] + tt[Bt]) / 3, dt.facetPositions[Kt].y = (tt[rt] + tt[zt] + tt[Yt]) / 3, dt.facetPositions[Kt].z = (tt[it] + tt[lt] + tt[Nt]) / 3), St && dt) {
              const jt = Math.floor((dt.facetPositions[Kt].x - dt.bInfo.minimum.x * ct) * mt),
                bt = Math.floor((dt.facetPositions[Kt].y - dt.bInfo.minimum.y * ct) * et),
                qt = Math.floor((dt.facetPositions[Kt].z - dt.bInfo.minimum.z * ct) * Ut),
                Wt = Math.floor((tt[ot] - dt.bInfo.minimum.x * ct) * mt),
                Dt = Math.floor((tt[rt] - dt.bInfo.minimum.y * ct) * et),
                Qt = Math.floor((tt[it] - dt.bInfo.minimum.z * ct) * Ut),
                Ct = Math.floor((tt[Rt] - dt.bInfo.minimum.x * ct) * mt),
                Jt = Math.floor((tt[zt] - dt.bInfo.minimum.y * ct) * et),
                Vt = Math.floor((tt[lt] - dt.bInfo.minimum.z * ct) * Ut),
                pt = Math.floor((tt[Bt] - dt.bInfo.minimum.x * ct) * mt),
                It = Math.floor((tt[Yt] - dt.bInfo.minimum.y * ct) * et),
                Tt = Math.floor((tt[Nt] - dt.bInfo.minimum.z * ct) * Ut),
                nt = Wt + dt.subDiv.max * Dt + Gt * Qt,
                vt = Ct + dt.subDiv.max * Jt + Gt * Vt,
                Ot = pt + dt.subDiv.max * It + Gt * Tt,
                St = jt + dt.subDiv.max * bt + Gt * qt;
              dt.facetPartitioning[St] = dt.facetPartitioning[St] ? dt.facetPartitioning[St] : [], dt.facetPartitioning[nt] = dt.facetPartitioning[nt] ? dt.facetPartitioning[nt] : [], dt.facetPartitioning[vt] = dt.facetPartitioning[vt] ? dt.facetPartitioning[vt] : [], dt.facetPartitioning[Ot] = dt.facetPartitioning[Ot] ? dt.facetPartitioning[Ot] : [], dt.facetPartitioning[nt].push(Kt), vt != nt && dt.facetPartitioning[vt].push(Kt), Ot != vt && Ot != nt && dt.facetPartitioning[Ot].push(Kt), St != nt && St != vt && St != Ot && dt.facetPartitioning[St].push(Kt)
            }
            if (Mt && dt && dt.facetPositions) {
              const tt = dt.depthSortedFacets[Kt];
              tt.ind = 3 * Kt, tt.sqDistance = qt.o.DistanceSquared(dt.facetPositions[Kt], st)
            }
            bt[ot] += pt, bt[rt] += It, bt[it] += Tt, bt[Rt] += pt, bt[zt] += It, bt[lt] += Tt, bt[Bt] += pt, bt[Yt] += It, bt[Nt] += Tt
          }
          for (Kt = 0; Kt < bt.length / 3; Kt++) pt = bt[3 * Kt], It = bt[3 * Kt + 1], Tt = bt[3 * Kt + 2], nt = Math.sqrt(pt * pt + It * It + Tt * Tt), nt = 0 === nt ? 1 : nt, pt /= nt, It /= nt, Tt /= nt, bt[3 * Kt] = pt, bt[3 * Kt + 1] = It, bt[3 * Kt + 2] = Tt
        }
        static _ComputeSides(jt, bt, dt, Kt, Wt, Dt, Qt) {
          const Ct = dt.length,
            Jt = Kt.length;
          let Vt, pt;
          switch (jt = jt || tt.DEFAULTSIDE) {
            case tt.FRONTSIDE:
              break;
            case tt.BACKSIDE:
              for (Vt = 0; Vt < Ct; Vt += 3) {
                const tt = dt[Vt];
                dt[Vt] = dt[Vt + 2], dt[Vt + 2] = tt
              }
              for (pt = 0; pt < Jt; pt++) Kt[pt] = -Kt[pt];
              break;
            case tt.DOUBLESIDE: {
              const tt = bt.length,
                jt = tt / 3;
              for (let dt = 0; dt < tt; dt++) bt[tt + dt] = bt[dt];
              for (Vt = 0; Vt < Ct; Vt += 3) dt[Vt + Ct] = dt[Vt + 2] + jt, dt[Vt + 1 + Ct] = dt[Vt + 1] + jt, dt[Vt + 2 + Ct] = dt[Vt] + jt;
              for (pt = 0; pt < Jt; pt++) Kt[Jt + pt] = -Kt[pt];
              const It = Wt.length;
              let Tt;
              for (Tt = 0; Tt < It; Tt++) Wt[Tt + It] = Wt[Tt];
              for (Dt = Dt || new qt.s(0, 0, 1, 1), Qt = Qt || new qt.s(0, 0, 1, 1), Tt = 0, Vt = 0; Vt < It / 2; Vt++) Wt[Tt] = Dt.x + (Dt.z - Dt.x) * Wt[Tt], Wt[Tt + 1] = Dt.y + (Dt.w - Dt.y) * Wt[Tt + 1], Wt[Tt + It] = Qt.x + (Qt.z - Qt.x) * Wt[Tt + It], Wt[Tt + It + 1] = Qt.y + (Qt.w - Qt.y) * Wt[Tt + It + 1], Tt += 2;
              break
            }
          }
        }
        static Parse(jt) {
          const bt = new tt,
            dt = jt.positions;
          dt && bt.set(dt, Kt.m.PositionKind);
          const qt = jt.normals;
          qt && bt.set(qt, Kt.m.NormalKind);
          const Wt = jt.tangents;
          Wt && bt.set(Wt, Kt.m.TangentKind);
          const Qt = jt.uvs;
          Qt && bt.set(Qt, Kt.m.UVKind);
          const Ct = jt.uvs2;
          Ct && bt.set(Ct, Kt.m.UV2Kind);
          const Jt = jt.uvs3;
          Jt && bt.set(Jt, Kt.m.UV3Kind);
          const Vt = jt.uvs4;
          Vt && bt.set(Vt, Kt.m.UV4Kind);
          const pt = jt.uvs5;
          pt && bt.set(pt, Kt.m.UV5Kind);
          const Tt = jt.uvs6;
          Tt && bt.set(Tt, Kt.m.UV6Kind);
          const nt = jt.colors;
          nt && (bt.set(Dt.d.CheckColors4(nt, dt.length / 3), Kt.m.ColorKind), void 0 !== jt.hasVertexAlpha && (bt.hasVertexAlpha = jt.hasVertexAlpha));
          const ot = jt.matricesIndices;
          ot && bt.set(ot, Kt.m.MatricesIndicesKind);
          const rt = jt.matricesWeights;
          rt && bt.set(rt, Kt.m.MatricesWeightsKind);
          const it = jt.indices;
          it && (bt.indices = it);
          const Rt = jt.materialInfos;
          if (Rt) {
            bt.materialInfos = [];
            for (const tt of Rt) {
              const jt = new It;
              jt.indexCount = tt.indexCount, jt.indexStart = tt.indexStart, jt.verticesCount = tt.verticesCount, jt.verticesStart = tt.verticesStart, jt.materialIndex = tt.materialIndex, bt.materialInfos.push(jt)
            }
          }
          return bt
        }
        static ImportVertexData(jt, bt) {
          const dt = tt.Parse(jt);
          bt.setAllVerticesData(dt, jt.updatable)
        }
      }, (() => {
        const qt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        jt = [Ct.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], bt = [Ct.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Tt = [Ct.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], nt = [Ct.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, dt.i)(tt, null, jt, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: tt => "_TransformVector3Coordinates" in tt,
            get: tt => tt._TransformVector3Coordinates
          },
          metadata: qt
        }, null, ot), (0, dt.i)(tt, null, bt, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: tt => "_TransformVector3Normals" in tt,
            get: tt => tt._TransformVector3Normals
          },
          metadata: qt
        }, null, ot), (0, dt.i)(tt, null, Tt, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: tt => "_TransformVector4Normals" in tt,
            get: tt => tt._TransformVector4Normals
          },
          metadata: qt
        }, null, ot), (0, dt.i)(tt, null, nt, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: tt => "_FlipFaces" in tt,
            get: tt => tt._FlipFaces
          },
          metadata: qt
        }, null, ot), qt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: qt
        })
      })(), tt.FRONTSIDE = ((0, dt.l)(tt, ot), 0), tt.BACKSIDE = 1, tt.DOUBLESIDE = 2, tt.DEFAULTSIDE = 0, tt._UniqueIdGenerator = 0, tt
    })()
  },
  42303: (tt, jt, bt) => {
    var dt = bt(38548),
      qt = bt(40187),
      Kt = bt(42113),
      Wt = bt(42224),
      Dt = bt(41955);
    const Qt = "bakedVertexAnimationSettingsInstanced";

    function Ct(tt) {
      const jt = tt.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return jt instanceof Float32Array || jt instanceof Uint16Array
    }

    function Jt(tt, jt, bt, dt) {
      bt.Ett(Number.POSITIVE_INFINITY), dt.Ett(Number.NEGATIVE_INFINITY);
      for (let qt = 0; qt < 3 * jt; qt += 3) {
        const jt = tt[qt],
          Kt = tt[qt + 1],
          Wt = tt[qt + 2];
        jt < bt.x && (bt.x = jt), Kt < bt.y && (bt.y = Kt), Wt < bt.z && (bt.z = Wt), jt > dt.x && (dt.x = jt), Kt > dt.y && (dt.y = Kt), Wt > dt.z && (dt.z = Wt)
      }
    }

    function Vt(tt, jt, bt) {
      bt && (tt.x -= tt.x * bt.x + bt.y, tt.y -= tt.y * bt.x + bt.y, tt.z -= tt.z * bt.x + bt.y, jt.x += jt.x * bt.x + bt.y, jt.y += jt.y * bt.x + bt.y, jt.z += jt.z * bt.x + bt.y)
    }

    function pt(tt, jt, bt, qt, Kt) {
      const Wt = dt.j.sI[7],
        Dt = dt.j.sI[8];
      for (let Qt = 0; Qt < 2; ++Qt)
        for (let Ct = 0; Ct < 2; ++Ct)
          for (let Jt = 0; Jt < 2; ++Jt) Wt.set(Qt ? jt.x : tt.x, Ct ? jt.y : tt.y, Jt ? jt.z : tt.z), dt.o.TransformCoordinatesToRef(Wt, bt, Dt), qt.minimizeInPlace(Dt), Kt.maximizeInPlace(Dt)
    }

    function It(tt, jt, bt, qt, Kt) {
      const Wt = dt.j.sI[7];
      for (let Dt = 0; Dt < 3 * jt; Dt += 3) dt.o.TransformCoordinatesFromFloatsToRef(tt[Dt], tt[Dt + 1], tt[Dt + 2], bt, Wt), qt.minimizeInPlace(Wt), Kt.maximizeInPlace(Wt)
    }
    let Tt = !1;
    Tt || (Tt = !0, Wt.d.prototype.thinInstanceAdd = function(tt) {
      let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.Hx().HI().getCaps().instancedArrays) return qt.d.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(tt) ? tt.length : 1);
      const bt = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(tt))
        for (let dt = 0; dt < tt.length; ++dt) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, tt[dt], dt === tt.length - 1 && jt);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, tt, jt);
      return bt
    }, Wt.d.prototype.thinInstanceAddSelf = function() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(dt.c.IdentityReadOnly, tt)
    }, Wt.d.prototype.thinInstanceRegisterAttribute = function(tt, jt) {
      tt === Dt.m.ColorKind && (tt = Dt.m.ColorInstanceKind), this.removeVerticesData(tt), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[tt] = jt, this._userThinInstanceBuffersStorage.sizes[tt] = jt * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[tt] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[tt]), this._userThinInstanceBuffersStorage.vertexBuffers[tt] = new Dt.m(this.HI(), this._userThinInstanceBuffersStorage.data[tt], tt, !0, !1, jt, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[tt])
    }, Wt.d.prototype.thinInstanceSetMatrixAt = function(tt, jt) {
      let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || tt >= this._thinInstanceDataStorage.instancesCount) return !1;
      const dt = this._thinInstanceDataStorage.matrixData;
      return jt.copyToArray(dt, 16 * tt), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[tt] = jt), bt && (this.Jjt("matrix"), this.eI || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, Wt.d.prototype.thinInstanceSetAttributeAt = function(tt, jt, bt) {
      let dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return tt === Dt.m.ColorKind && (tt = Dt.m.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[tt] || jt >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(tt, 0), this._userThinInstanceBuffersStorage.data[tt].set(bt, jt * this._userThinInstanceBuffersStorage.strides[tt]), dt && this.Jjt(tt), !0)
    }, Object.defineProperty(Wt.d.prototype, "tjt", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(tt) {
        const jt = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        tt <= (jt ? jt.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = tt)
      },
      enumerable: !0,
      configurable: !0
    }), Wt.d.prototype._thinInstanceCreateMatrixBuffer = function(tt, jt) {
      let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const dt = new Dt.b(this.HI(), jt, !bt, 16, !1, !0);
      for (let qt = 0; qt < 4; qt++) this.setVerticesBuffer(dt.createVertexBuffer(tt + qt, 4 * qt, 4));
      return dt
    }, Wt.d.prototype.njt = function(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (bt = bt || 16, "matrix" === tt) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = jt ? jt.length : 32 * bt, this._thinInstanceDataStorage.matrixData = jt, this._thinInstanceDataStorage.worldMatrices = null, null !== jt ? (this._thinInstanceDataStorage.instancesCount = jt.length / bt, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", jt, dt), this.eI || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.eI || this.refreshBoundingInfo());
      else if ("previousMatrix" === tt) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = jt, null !== jt && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", jt, dt));
      else if ("splatIndex" === tt && jt) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = jt.length / bt, this._userThinInstanceBuffersStorage.data[tt] = jt, this._userThinInstanceBuffersStorage.strides[tt] = bt, this._userThinInstanceBuffersStorage.sizes[tt] = jt.length;
        const dt = new Dt.b(this.HI(), jt, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = dt;
        for (let jt = 0; jt < 4; jt++) this.setVerticesBuffer(dt.createVertexBuffer(tt + jt, 4 * jt, 4))
      } else tt === Dt.m.ColorKind && (tt = Dt.m.ColorInstanceKind), null === jt ? this._userThinInstanceBuffersStorage?.data[tt] && (this.removeVerticesData(tt), delete this._userThinInstanceBuffersStorage.data[tt], delete this._userThinInstanceBuffersStorage.strides[tt], delete this._userThinInstanceBuffersStorage.sizes[tt], delete this._userThinInstanceBuffersStorage.vertexBuffers[tt]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[tt] = jt, this._userThinInstanceBuffersStorage.strides[tt] = bt, this._userThinInstanceBuffersStorage.sizes[tt] = jt.length, this._userThinInstanceBuffersStorage.vertexBuffers[tt] = new Dt.m(this.HI(), jt, tt, !dt, !1, bt, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[tt]))
    }, Wt.d.prototype.Jjt = function(tt) {
      "matrix" === tt ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(tt), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === tt ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(tt), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === tt ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[tt], 0, this._thinInstanceDataStorage.instancesCount) : (tt === Dt.m.ColorKind && (tt = Dt.m.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[tt] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[tt].isUpdatable() && this._thinInstanceRecreateBuffer(tt), this._userThinInstanceBuffersStorage.vertexBuffers[tt].updateDirectly(this._userThinInstanceBuffersStorage.data[tt], 0)))
    }, Wt.d.prototype.thinInstancePartialBufferUpdate = function(tt, jt, bt) {
      if ("matrix" === tt) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof jt ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * bt * Float32Array.BYTES_PER_ELEMENT, 16 * jt), 16 * bt) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(jt, bt));
      else if (tt === Dt.m.ColorKind && (tt = Dt.m.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[tt]) {
        const dt = this._userThinInstanceBuffersStorage.vertexBuffers[tt];
        if ("number" === typeof jt) {
          const dt = new Float32Array(this._userThinInstanceBuffersStorage.data[tt].buffer, this._userThinInstanceBuffersStorage.data[tt].byteOffset + bt * this._userThinInstanceBuffersStorage.strides[tt] * Float32Array.BYTES_PER_ELEMENT, jt * this._userThinInstanceBuffersStorage.strides[tt]);
          this._userThinInstanceBuffersStorage.vertexBuffers[tt].updateDirectly(dt, bt * this._userThinInstanceBuffersStorage.strides[tt])
        } else dt.updateDirectly(jt, bt)
      }
    }, Wt.d.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const tt = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let jt = 0; jt < this._thinInstanceDataStorage.instancesCount; ++jt) this._thinInstanceDataStorage.worldMatrices[jt] = dt.c.FromArray(tt, 16 * jt)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, Wt.d.prototype.thinInstanceRefreshBoundingInfo = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        qt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const Wt = this._thinInstanceDataStorage.boundingVectors;
      if (tt || !this.rawBoundingInfo) {
        if (Wt.length = 0, qt && function(tt, jt, bt) {
            const qt = tt._userThinInstanceBuffersStorage,
              Wt = qt?.data[Qt],
              Tt = qt?.strides[Qt];
            if (!Wt || !Tt || Tt < 4 || !Ct(tt)) return !1;
            const nt = tt._thinInstanceDataStorage.matrixData;
            if (!nt) return !1;
            const ot = {},
              rt = dt.j.Vector4[0],
              it = dt.j.sI[1],
              Rt = dt.j.sI[2],
              zt = dt.j.sI[3],
              lt = dt.j.sI[4],
              Bt = dt.j.sI[5],
              Yt = dt.j.sI[6],
              Nt = dt.j.Matrix[2],
              vt = tt.geometry ? tt.geometry.boundingBias : null,
              Ot = tt.getTotalVertices();
            it.Ett(Number.POSITIVE_INFINITY), Rt.Ett(Number.NEGATIVE_INFINITY), zt.Ett(Number.POSITIVE_INFINITY), lt.Ett(Number.NEGATIVE_INFINITY);
            for (let Kt = 0; Kt < tt._thinInstanceDataStorage.instancesCount; ++Kt) {
              const jt = Kt * Tt;
              rt.set(Wt[jt], Wt[jt + 1], Wt[jt + 2], Wt[jt + 3]);
              const qt = tt._getData({
                applyMorph: bt,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: rt,
                updatePositionsArray: !1,
                cache: ot
              }, null, Dt.m.PositionKind);
              if (!qt) return !1;
              Jt(qt, Ot, Bt, Yt), Vt(Bt, Yt, vt), it.minimizeInPlace(Bt), Rt.maximizeInPlace(Yt), dt.c.FromArrayToRef(nt, 16 * Kt, Nt), vt ? pt(Bt, Yt, Nt, zt, lt) : It(qt, Ot, Nt, zt, lt)
            }
            return !(!isFinite(it.x) || !isFinite(zt.x)) && (tt.aE().reConstruct(zt, lt), tt.rawBoundingInfo = new Kt.d(it, Rt), function(tt, jt) {
              tt.length = 0;
              for (let bt = 0; bt < jt.boundingBox.vectors.length; ++bt) tt.push(jt.boundingBox.vectors[bt].clone())
            }(jt, tt.rawBoundingInfo), tt._updateBoundingInfo(), !0)
          }(this, Wt, bt)) return;
        qt && this.bakedVertexAnimationManager?.isEnabled && Ct(this) ? this.refreshBoundingInfo({
          applySkeleton: jt,
          applyMorph: bt,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(jt, bt);
        const tt = this.aE();
        this.rawBoundingInfo = new Kt.d(tt.minimum, tt.maximum)
      }
      const Tt = this.aE(),
        nt = this._thinInstanceDataStorage.matrixData;
      if (0 === Wt.length)
        for (let dt = 0; dt < Tt.boundingBox.vectors.length; ++dt) Wt.push(Tt.boundingBox.vectors[dt].clone());
      dt.j.sI[0].Ett(Number.POSITIVE_INFINITY), dt.j.sI[1].Ett(Number.NEGATIVE_INFINITY);
      for (let Kt = 0; Kt < this._thinInstanceDataStorage.instancesCount; ++Kt) {
        dt.c.FromArrayToRef(nt, 16 * Kt, dt.j.Matrix[0]);
        for (let tt = 0; tt < Wt.length; ++tt) dt.o.TransformCoordinatesToRef(Wt[tt], dt.j.Matrix[0], dt.j.sI[2]), dt.j.sI[0].minimizeInPlace(dt.j.sI[2]), dt.j.sI[1].maximizeInPlace(dt.j.sI[2])
      }
      Tt.reConstruct(dt.j.sI[0], dt.j.sI[1]), this._updateBoundingInfo()
    }, Wt.d.prototype._thinInstanceRecreateBuffer = function(tt) {
      let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === tt ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, jt)) : "previousMatrix" === tt ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, jt)) : (tt === Dt.m.ColorKind && (tt = Dt.m.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[tt]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[tt] = new Dt.m(this.HI(), this._userThinInstanceBuffersStorage.data[tt], tt, !jt, !1, this._userThinInstanceBuffersStorage.strides[tt], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[tt]))
    }, Wt.d.prototype._thinInstanceUpdateBufferSize = function(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      tt === Dt.m.ColorKind && (tt = Dt.m.ColorInstanceKind);
      const bt = "matrix" === tt;
      if (!bt && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[tt])) return;
      const dt = bt ? 16 : this._userThinInstanceBuffersStorage.strides[tt],
        qt = bt ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[tt];
      let Kt = bt ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[tt];
      const Wt = (this._thinInstanceDataStorage.instancesCount + jt) * dt;
      let Qt = qt;
      for (; Qt < Wt;) Qt *= 2;
      if (!Kt || qt != Qt) {
        if (Kt) {
          const tt = new Float32Array(Qt);
          tt.set(Kt, 0), Kt = tt
        } else Kt = new Float32Array(Qt);
        bt ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Kt, !1), this._thinInstanceDataStorage.matrixData = Kt, this._thinInstanceDataStorage.matrixBufferSize = Qt, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Kt, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[tt]?.dispose(), this._userThinInstanceBuffersStorage.data[tt] = Kt, this._userThinInstanceBuffersStorage.sizes[tt] = Qt, this._userThinInstanceBuffersStorage.vertexBuffers[tt] = new Dt.m(this.HI(), Kt, tt, !0, !1, dt, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[tt]))
      }
    }, Wt.d.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, Wt.d.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  42268: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => it,
      f: () => nt
    });
    var dt, qt, Kt, Wt, Dt = bt(41802),
      Qt = bt(41805),
      Ct = bt(41818),
      Jt = bt(38578),
      Vt = bt(38548),
      pt = bt(42037),
      It = bt(38591),
      Tt = bt(41707);
    let nt = (() => {
      var tt;
      let jt, bt, dt, qt, Kt, Wt, It, Tt, nt, ot = pt.b,
        rt = [],
        it = [],
        Rt = [],
        zt = [],
        lt = [],
        Bt = [],
        Yt = [],
        Nt = [],
        vt = [],
        Ot = [],
        St = [],
        Mt = [],
        Ht = [],
        ct = [],
        st = [],
        mt = [],
        et = [],
        Ut = [];
      return tt = class extends ot {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(jt) {
          this._billboardMode !== jt && (this._billboardMode = jt, this._cache.useBillboardPosition = 0 !== (this._billboardMode & tt.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(tt) {
          this._infiniteDistance !== tt && (this._infiniteDistance = tt)
        }
        constructor(jt) {
          let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(jt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Vt.o(0, 0, 1), this._up = new Vt.o(0, 1, 0), this._right = new Vt.o(1, 0, 0), this._position = (0, Dt.l)(this, rt, Vt.o.Zero()), this._rotation = ((0, Dt.l)(this, it), (0, Dt.l)(this, Rt, Vt.o.Zero())), this._rotationQuaternion = ((0, Dt.l)(this, zt), (0, Dt.l)(this, lt, null)), this._scaling = ((0, Dt.l)(this, Bt), (0, Dt.l)(this, Yt, Vt.o.One())), this._transformToBoneReferal = ((0, Dt.l)(this, Nt), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, Dt.l)(this, vt, tt.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, Dt.l)(this, Ot), (0, Dt.l)(this, St, 1)), this._infiniteDistance = ((0, Dt.l)(this, Mt), (0, Dt.l)(this, Ht, !1)), this.ignoreNonUniformScaling = ((0, Dt.l)(this, ct), (0, Dt.l)(this, st, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, Dt.l)(this, mt), (0, Dt.l)(this, et, !1)), this._poseMatrix = ((0, Dt.l)(this, Ut), null), this._localMatrix = Vt.c.Zero(), this._usePivotMatrix = !1, this._absolutePosition = Vt.o.Zero(), this._absoluteScaling = Vt.o.Zero(), this._absoluteRotationQuaternion = Vt.e.Identity(), this._pivotMatrix = Vt.c.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new Jt.d, this._nonUniformScaling = !1, bt && this.Hx().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(tt) {
          this._position = tt, this._markAsDirtyInternal()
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
        set rotation(tt) {
          this._rotation = tt, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get iJ() {
          return this._scaling
        }
        set iJ(tt) {
          this._scaling = tt, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(tt) {
          this._rotationQuaternion = tt, tt && this._rotation.Ett(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return Vt.o.TransformNormalFromFloatsToRef(0, 0, this.Hx().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return Vt.o.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return Vt.o.TransformNormalFromFloatsToRef(this.Hx().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(tt) {
          return this._poseMatrix ? (this._poseMatrix.Tm(tt), this) : (this._poseMatrix = tt.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = Vt.c.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const jt = this._cache;
          return this._billboardMode === jt.billboardMode && this._billboardMode === tt.BILLBOARDMODE_NONE && (!jt.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const tt = this._cache;
          tt.localMatrixUpdated = !1, tt.billboardMode = -1, tt.infiniteDistance = !1, tt.useBillboardPosition = !1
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
        setPreTransformMatrix(tt) {
          return this.setPivotMatrix(tt, !1)
        }
        setPivotMatrix(tt) {
          let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.Tm(tt), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = jt, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = Vt.c.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            jt = arguments.length > 1 ? arguments[1] : void 0,
            bt = arguments.length > 2 ? arguments[2] : void 0;
          const dt = this.clone("Clone of " + (this.name || this.id), tt || this.parent, !0);
          dt && bt && bt(this, dt);
          for (const qt of this.getChildTransformNodes(!0)) qt.instantiateHierarchy(dt, jt, bt);
          return dt
        }
        RZ() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return tt ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.Ett(0), this._rotationQuaternion = this._rotationQuaternion || Vt.e.Identity(), tt.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = tt, this._absolutePosition.ljt(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get bQt() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(tt) {
          if (!tt) return this;
          let jt, bt, dt;
          if (void 0 === tt.x) {
            if (arguments.length < 3) return this;
            jt = arguments[0], bt = arguments[1], dt = arguments[2]
          } else jt = tt.x, bt = tt.y, dt = tt.z;
          if (this.parent) {
            const tt = Vt.j.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(tt), Vt.o.TransformCoordinatesFromFloatsToRef(jt, bt, dt, tt, this.position)
          } else this.position.x = jt, this.position.y = bt, this.position.z = dt;
          return this._absolutePosition.Tm(tt), this
        }
        setPositionWithLocalVector(tt) {
          return this.computeWorldMatrix(), this.position = Vt.o.TransformNormal(tt, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const tt = Vt.j.Matrix[0];
          return this._localMatrix.invertToRef(tt), Vt.o.TransformNormal(this.position, tt)
        }
        locallyTranslate(tt) {
          return this.computeWorldMatrix(!0), this.position = Vt.o.TransformCoordinates(tt, this._localMatrix), this
        }
        lookAt(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const Wt = tt._LookAtVectorCache,
            Dt = 0 === Kt ? this.position : this.getAbsolutePosition();
          if (jt.subtractToRef(Dt, Wt), this.setDirection(Wt, bt, dt, qt), 1 === Kt && this.parent)
            if (this.rotationQuaternion) {
              const tt = Vt.j.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(tt);
              const jt = Vt.j.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(jt), jt.invert(), tt.multiplyToRef(jt, tt), this.rotationQuaternion.fromRotationMatrix(tt)
            } else {
              const tt = Vt.j.Quaternion[0];
              Vt.e.FromEulerVectorToRef(this.rotation, tt);
              const jt = Vt.j.Matrix[0];
              tt.toRotationMatrix(jt);
              const bt = Vt.j.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(bt), bt.invert(), jt.multiplyToRef(bt, jt), tt.fromRotationMatrix(jt), tt.toEulerAnglesToRef(this.rotation)
            } return this
        }
        h_(tt) {
          const jt = Vt.o.Zero();
          return this.getDirectionToRef(tt, jt), jt
        }
        getDirectionToRef(tt, jt) {
          return Vt.o.TransformNormalToRef(tt, this.getWorldMatrix(), jt), this
        }
        setDirection(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const qt = -Math.atan2(tt.z, tt.x) + Math.PI / 2,
            Kt = Math.sqrt(tt.x * tt.x + tt.z * tt.z),
            Wt = -Math.atan2(tt.y, Kt);
          return this.rotationQuaternion ? Vt.e.RotationYawPitchRollToRef(qt + jt, Wt + bt, dt, this.rotationQuaternion) : (this.rotation.x = Wt + bt, this.rotation.y = qt + jt, this.rotation.z = dt), this
        }
        setPivotPoint(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.Hx().getRenderId() && this.computeWorldMatrix(!0);
          const bt = this.getWorldMatrix();
          if (1 == jt) {
            const jt = Vt.j.Matrix[0];
            bt.invertToRef(jt), tt = Vt.o.TransformCoordinates(tt, jt)
          }
          return this.setPivotMatrix(Vt.c.Translation(-tt.x, -tt.y, -tt.z), !0)
        }
        getPivotPoint() {
          const tt = Vt.o.Zero();
          return this.getPivotPointToRef(tt), tt
        }
        getPivotPointToRef(tt) {
          return tt.x = -this._pivotMatrix.m[12], tt.y = -this._pivotMatrix.m[13], tt.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const tt = Vt.o.Zero();
          return this.getAbsolutePivotPointToRef(tt), tt
        }
        getAbsolutePivotPointToRef(tt) {
          return this.getPivotPointToRef(tt), Vt.o.TransformCoordinatesToRef(tt, this.getWorldMatrix(), tt), this
        }
        idt(tt) {
          if (this._isDirty) return this;
          if (this._children)
            for (const jt of this._children) jt.idt(tt);
          return super.idt(tt)
        }
        setParent(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            dt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!jt && !this.parent) return this;
          const qt = Vt.j.Quaternion[0],
            Kt = Vt.j.sI[0],
            Wt = Vt.j.sI[1],
            Dt = Vt.j.Matrix[1];
          Vt.c.IdentityToRef(Dt);
          const Qt = Vt.j.Matrix[0];
          this.computeWorldMatrix(!0);
          let Ct = this.rotationQuaternion;
          return Ct || (Ct = tt._TmpRotation, Vt.e.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Ct)), Vt.c.ComposeToRef(this.iJ, Ct, this.position, Qt), this.parent && Qt.multiplyToRef(this.parent.computeWorldMatrix(!0), Qt), jt && (jt.computeWorldMatrix(!0).invertToRef(Dt), Qt.multiplyToRef(Dt, Qt)), Qt.decompose(Wt, qt, Kt, bt ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.Tm(qt) : qt.toEulerAnglesToRef(this.rotation), this.iJ.Tm(Wt), this.position.Tm(Kt), this.parent = jt, dt && this.setPivotMatrix(Vt.c.Identity()), this
        }
        addChild(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return tt.setParent(this, jt), this
        }
        removeChild(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return tt.parent !== this || tt.setParent(null, jt), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(tt) {
          return this._nonUniformScaling !== tt && (this._nonUniformScaling = tt, !0)
        }
        attachToBone(tt, jt) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = jt, this.parent = tt, tt.getSkeleton().prepare(!0), tt.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = tt ? this._currentParentWhenAttachingToBone : null, this) : (tt && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(jt, bt, dt) {
          let qt;
          if (jt.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.Ett(0)), dt && 0 !== dt) {
            if (this.parent) {
              const tt = this.parent.getWorldMatrix(),
                dt = Vt.j.Matrix[0];
              tt.invertToRef(dt), jt = Vt.o.TransformNormal(jt, dt), tt.determinant() < 0 && (bt *= -1)
            }
            qt = Vt.e.RotationAxisToRef(jt, bt, tt._RotationAxisCache), qt.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else qt = Vt.e.RotationAxisToRef(jt, bt, tt._RotationAxisCache), this.rotationQuaternion.multiplyToRef(qt, this.rotationQuaternion);
          return this
        }
        rotateAround(tt, jt, bt) {
          jt.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Vt.e.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.Ett(0));
          const dt = Vt.j.sI[0],
            qt = Vt.j.sI[1],
            Kt = Vt.j.sI[2],
            Wt = Vt.j.Quaternion[0],
            Dt = Vt.j.Matrix[0],
            Qt = Vt.j.Matrix[1],
            Ct = Vt.j.Matrix[2],
            Jt = Vt.j.Matrix[3];
          return tt.subtractToRef(this.position, dt), Vt.c.TranslationToRef(dt.x, dt.y, dt.z, Dt), Vt.c.TranslationToRef(-dt.x, -dt.y, -dt.z, Qt), Vt.c.RotationAxisToRef(jt, bt, Ct), Qt.multiplyToRef(Ct, Jt), Jt.multiplyToRef(Dt, Jt), Jt.decompose(qt, Wt, Kt), this.position.addInPlace(Kt), Wt.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(tt, jt, bt) {
          const dt = tt.scale(jt);
          if (bt && 0 !== bt) this.setAbsolutePosition(this.getAbsolutePosition().add(dt));
          else {
            const tt = this.getPositionExpressedInLocalSpace().add(dt);
            this.setPositionWithLocalVector(tt)
          }
          return this
        }
        addRotation(tt, jt, bt) {
          let dt;
          this.rotationQuaternion ? dt = this.rotationQuaternion : (dt = Vt.j.Quaternion[1], Vt.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, dt));
          const qt = Vt.j.Quaternion[0];
          return Vt.e.RotationYawPitchRollToRef(jt, tt, bt, qt), dt.multiplyInPlace(qt), this.rotationQuaternion || dt.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== tt.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const dt = this.Hx().getRenderId();
          if (!this._isDirty && !jt && (this._currentRenderId === dt || this.isSynchronized())) return this._currentRenderId = dt, this._worldMatrix;
          bt = bt || this.Hx().activeCamera, this._updateCache();
          const qt = this._cache;
          qt.pivotMatrixUpdated = !1, qt.billboardMode = this.billboardMode, qt.infiniteDistance = this.infiniteDistance, qt.parent = this._parentNode, this._currentRenderId = dt, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const Kt = this._getEffectiveParent(),
            Wt = tt._TmpScaling;
          let Dt, Qt = this._position;
          if (this._infiniteDistance && !this.parent && bt) {
            const jt = bt.getWorldMatrix().m;
            Qt = tt._TmpTranslation, Qt.ljt(this._position.x + jt[12], this._position.y + jt[13], this._position.z + jt[14])
          }
          if (Wt.ljt(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, Dt = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Vt.e.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.ljt(0, 0, 0))
            }
          } else Dt = tt._TmpRotation, Vt.e.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Dt);
          if (this._usePivotMatrix) {
            const tt = Vt.j.Matrix[1];
            Vt.c.ScalingToRef(Wt.x, Wt.y, Wt.z, tt);
            const jt = Vt.j.Matrix[0];
            Dt.toRotationMatrix(jt), this._pivotMatrix.multiplyToRef(tt, Vt.j.Matrix[4]), Vt.j.Matrix[4].multiplyToRef(jt, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(Qt.x, Qt.y, Qt.z)
          } else Vt.c.ComposeToRef(Wt, Dt, Qt, this._localMatrix);
          if (Kt && Kt.getWorldMatrix) {
            if (jt && Kt.computeWorldMatrix(jt), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const tt = this.parent;
                tt.getSkeleton().prepare(), tt.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Vt.j.Matrix[7])
              } else Vt.j.Matrix[7].Tm(Kt.getWorldMatrix());
              const jt = Vt.j.sI[5],
                bt = Vt.j.sI[6],
                dt = Vt.j.Quaternion[0];
              Vt.j.Matrix[7].decompose(bt, dt, jt), Vt.c.ScalingToRef(bt.x, bt.y, bt.z, Vt.j.Matrix[7]), Vt.j.Matrix[7].setTranslation(jt), tt.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(dt, jt), this._localMatrix.setTranslation(jt)), this._localMatrix.multiplyToRef(Vt.j.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const tt = this.parent;
              tt.getSkeleton().prepare(), this._localMatrix.multiplyToRef(tt.getFinalMatrix(), Vt.j.Matrix[6]), Vt.j.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(Kt.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.Tm(this._localMatrix);
          if (bt && this.billboardMode)
            if (qt.useBillboardPosition) {
              const jt = Vt.j.sI[0];
              this._worldMatrix.getTranslationToRef(jt);
              const dt = bt.globalPosition;
              this._worldMatrix.invertToRef(Vt.j.Matrix[1]);
              const qt = Vt.j.sI[1];
              Vt.o.TransformCoordinatesToRef(dt, Vt.j.Matrix[1], qt), qt.normalize();
              const Kt = -Math.atan2(qt.z, qt.x) + Math.PI / 2,
                Wt = Math.sqrt(qt.x * qt.x + qt.z * qt.z),
                Dt = -Math.atan2(qt.y, Wt);
              if (Vt.e.RotationYawPitchRollToRef(Kt, Dt, 0, Vt.j.Quaternion[0]), (this.billboardMode & tt.BILLBOARDMODE_ALL) !== tt.BILLBOARDMODE_ALL) {
                const jt = Vt.j.sI[1];
                Vt.j.Quaternion[0].toEulerAnglesToRef(jt), (this.billboardMode & tt.BILLBOARDMODE_X) !== tt.BILLBOARDMODE_X && (jt.x = 0), (this.billboardMode & tt.BILLBOARDMODE_Y) !== tt.BILLBOARDMODE_Y && (jt.y = 0), (this.billboardMode & tt.BILLBOARDMODE_Z) !== tt.BILLBOARDMODE_Z && (jt.z = 0), Vt.c.RotationYawPitchRollToRef(jt.y, jt.x, jt.z, Vt.j.Matrix[0])
              } else Vt.c.FromQuaternionToRef(Vt.j.Quaternion[0], Vt.j.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Vt.j.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Vt.j.sI[0])
            } else {
              const jt = Vt.j.sI[0];
              this._worldMatrix.getTranslationToRef(jt), Vt.j.Matrix[1].Tm(bt.getViewMatrix());
              const dt = this.Hx().useRightHandedSystem;
              if (dt && Vt.j.Matrix[1].multiplyToRef(tt._TmpRHRestore, Vt.j.Matrix[1]), Vt.j.Matrix[1].setTranslationFromFloats(0, 0, 0), Vt.j.Matrix[1].invertToRef(Vt.j.Matrix[0]), (this.billboardMode & tt.BILLBOARDMODE_ALL) !== tt.BILLBOARDMODE_ALL) {
                Vt.j.Matrix[0].decompose(void 0, Vt.j.Quaternion[0], void 0);
                const jt = Vt.j.sI[1];
                Vt.j.Quaternion[0].toEulerAnglesToRef(jt), (this.billboardMode & tt.BILLBOARDMODE_X) !== tt.BILLBOARDMODE_X && (jt.x = 0), (this.billboardMode & tt.BILLBOARDMODE_Y) !== tt.BILLBOARDMODE_Y && (jt.y = 0), (this.billboardMode & tt.BILLBOARDMODE_Z) !== tt.BILLBOARDMODE_Z && (jt.z = 0), dt && (jt.y += Math.PI), Vt.c.RotationYawPitchRollToRef(jt.y, jt.x, jt.z, Vt.j.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Vt.j.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Vt.j.sI[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Kt && Kt._nonUniformScaling ? this._updateNonUniformScalingState(Kt._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.ljt(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = Vt.c.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), tt) {
            const tt = this.getChildren();
            for (let jt = 0; jt < tt.length; ++jt) {
              const bt = tt[jt];
              if (bt) {
                bt.computeWorldMatrix();
                const tt = Vt.j.Matrix[0];
                bt._localMatrix.multiplyToRef(this._localMatrix, tt);
                const jt = Vt.j.Quaternion[0];
                tt.decompose(bt.iJ, jt, bt.position), bt.rotationQuaternion ? bt.rotationQuaternion.Tm(jt) : jt.toEulerAnglesToRef(bt.rotation)
              }
            }
          }
          this.iJ.ljt(1, 1, 1), this.position.ljt(0, 0, 0), this.rotation.ljt(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Vt.e.Identity()), this._worldMatrix = Vt.c.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(tt) {
          return this.onAfterWorldMatrixUpdateObservable.add(tt), this
        }
        unregisterAfterWorldMatrixUpdate(tt) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(tt), this
        }
        getPositionInCameraSpace() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return tt || (tt = this.Hx().activeCamera), Vt.o.TransformCoordinates(this.getAbsolutePosition(), tt.getViewMatrix())
        }
        getDistanceToCamera() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return tt || (tt = this.Hx().activeCamera), this.getAbsolutePosition().subtract(tt.globalPosition).length()
        }
        clone(jt, bt, dt) {
          const qt = Ct.e.Clone((() => new tt(jt, this.Hx())), this);
          if (qt.name = jt, qt.id = jt, bt && (qt.parent = bt), !dt) {
            const tt = this.getDescendants(!0);
            for (let bt = 0; bt < tt.length; bt++) {
              const dt = tt[bt];
              dt.clone && dt.clone(jt + "." + dt.name, qt)
            }
          }
          return qt
        }
        serialize(tt) {
          const jt = Ct.e.Serialize(this, tt);
          return jt.type = this.getClassName(), jt.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(jt), jt.localMatrix = this.getPivotMatrix().RKt(), jt.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (jt.RZ = !0), Ct.e.AppendSerializedAnimations(this, jt), jt.Dn = this.serializeAnimationRanges(), jt
        }
        getChildTransformNodes(jt, bt) {
          const dt = [];
          return this._getDescendants(dt, jt, (jt => (!bt || bt(jt)) && jt instanceof tt)), dt
        }
        dispose(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.Hx().stopAnimation(this), this.Hx().removeTransformNode(this), this._parentContainer) {
            const tt = this._parentContainer.transformNodes.indexOf(this);
            tt > -1 && this._parentContainer.transformNodes.splice(tt, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), tt) {
            const tt = this.getChildTransformNodes(!0);
            for (const jt of tt) jt.parent = null, jt.computeWorldMatrix(!0)
          }
          super.dispose(tt, jt)
        }
        normalizeToUnitCube() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            bt = arguments.length > 2 ? arguments[2] : void 0,
            dt = null,
            qt = null;
          jt && (this.rotationQuaternion ? (qt = this.rotationQuaternion.clone(), this.rotationQuaternion.ljt(0, 0, 0, 1)) : this.rotation && (dt = this.rotation.clone(), this.rotation.ljt(0, 0, 0)));
          const Kt = this.getHierarchyBoundingVectors(tt, bt),
            Wt = Kt.max.subtract(Kt.min),
            Dt = Math.max(Wt.x, Wt.y, Wt.z);
          if (0 === Dt) return this;
          const Qt = 1 / Dt;
          return this.iJ.scaleInPlace(Qt), jt && (this.rotationQuaternion && qt ? this.rotationQuaternion.Tm(qt) : this.rotation && dt && this.rotation.Tm(dt)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const Ct = "function" === typeof Symbol && Symbol.metadata ? Object.create(ot[Symbol.metadata] ?? null) : void 0;
        jt = [(0, Qt.I)("position")], bt = [(0, Qt.I)("rotation")], dt = [(0, Qt.z)("rotationQuaternion")], qt = [(0, Qt.I)("iJ")], Kt = [(0, Qt.J)("billboardMode")], Wt = [(0, Qt.J)()], It = [(0, Qt.J)("infiniteDistance")], Tt = [(0, Qt.J)()], nt = [(0, Qt.J)()], (0, Dt.i)(null, null, jt, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: tt => "_position" in tt,
            get: tt => tt._position,
            set: (tt, jt) => {
              tt._position = jt
            }
          },
          metadata: Ct
        }, rt, it), (0, Dt.i)(null, null, bt, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: tt => "_rotation" in tt,
            get: tt => tt._rotation,
            set: (tt, jt) => {
              tt._rotation = jt
            }
          },
          metadata: Ct
        }, Rt, zt), (0, Dt.i)(null, null, dt, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: tt => "_rotationQuaternion" in tt,
            get: tt => tt._rotationQuaternion,
            set: (tt, jt) => {
              tt._rotationQuaternion = jt
            }
          },
          metadata: Ct
        }, lt, Bt), (0, Dt.i)(null, null, qt, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: tt => "_scaling" in tt,
            get: tt => tt._scaling,
            set: (tt, jt) => {
              tt._scaling = jt
            }
          },
          metadata: Ct
        }, Yt, Nt), (0, Dt.i)(null, null, Kt, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "_billboardMode" in tt,
            get: tt => tt._billboardMode,
            set: (tt, jt) => {
              tt._billboardMode = jt
            }
          },
          metadata: Ct
        }, vt, Ot), (0, Dt.i)(null, null, Wt, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: tt => "scalingDeterminant" in tt,
            get: tt => tt.scalingDeterminant,
            set: (tt, jt) => {
              tt.scalingDeterminant = jt
            }
          },
          metadata: Ct
        }, St, Mt), (0, Dt.i)(null, null, It, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: tt => "_infiniteDistance" in tt,
            get: tt => tt._infiniteDistance,
            set: (tt, jt) => {
              tt._infiniteDistance = jt
            }
          },
          metadata: Ct
        }, Ht, ct), (0, Dt.i)(null, null, Tt, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: tt => "ignoreNonUniformScaling" in tt,
            get: tt => tt.ignoreNonUniformScaling,
            set: (tt, jt) => {
              tt.ignoreNonUniformScaling = jt
            }
          },
          metadata: Ct
        }, st, mt), (0, Dt.i)(null, null, nt, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: tt => "reIntegrateRotationIntoRotationQuaternion" in tt,
            get: tt => tt.reIntegrateRotationIntoRotationQuaternion,
            set: (tt, jt) => {
              tt.reIntegrateRotationIntoRotationQuaternion = jt
            }
          },
          metadata: Ct
        }, et, Ut), Ct && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ct
        })
      })(), tt.BILLBOARDMODE_NONE = 0, tt.BILLBOARDMODE_X = 1, tt.BILLBOARDMODE_Y = 2, tt.BILLBOARDMODE_Z = 4, tt.BILLBOARDMODE_ALL = 7, tt.BILLBOARDMODE_USE_POSITION = 128, tt.BillboardUseParentOrientation = !1, tt._TmpRotation = Vt.e.Zero(), tt._TmpScaling = Vt.o.Zero(), tt._TmpTranslation = Vt.o.Zero(), tt._TmpRHRestore = Vt.c.Scaling(1, 1, -1), tt._LookAtVectorCache = new Vt.o(0, 0, 0), tt._RotationAxisCache = new Vt.e, tt
    })();

    function ot(tt, jt, bt) {
      const dt = Ct.e.Parse((() => new nt(tt.name, jt)), tt, jt, bt);
      if (tt.localMatrix ? dt.setPreTransformMatrix(Vt.c.FromArray(tt.localMatrix)) : tt.pivotMatrix && dt.setPivotMatrix(Vt.c.FromArray(tt.pivotMatrix)), dt.TY(tt.isEnabled), dt._waitingParsedUniqueId = tt.uniqueId, void 0 !== tt.parentId && (dt._waitingParentId = tt.parentId), void 0 !== tt.parentInstanceIndex && (dt._waitingParentInstanceIndex = tt.parentInstanceIndex), tt.RZ && (dt._waitingFreezeWorldMatrix = tt.RZ), tt.animations) {
        for (let jt = 0; jt < tt.animations.length; jt++) {
          const bt = tt.animations[jt],
            qt = (0, It.c)("BABYLON.Animation");
          qt && dt.animations.push(qt.Parse(bt))
        }
        pt.b.ParseAnimationRanges(dt, tt, jt)
      }
      return tt.autoAnimate && jt.beginAnimation(dt, tt.autoAnimateFrom, tt.autoAnimateTo, tt.autoAnimateLoop, tt.autoAnimateSpeed || 1), dt
    }
    let rt = !1;

    function it() {
      rt || (rt = !0, nt.Parse = ot)
    }(dt = nt.prototype).Dk ?? (dt.Dk = (0, Tt.j)("TransformNode", "Dk")), (qt = nt.prototype).applyImpulse ?? (qt.applyImpulse = (0, Tt.j)("TransformNode", "applyImpulse")), (Kt = nt.prototype).applyAngularImpulse ?? (Kt.applyAngularImpulse = (0, Tt.j)("TransformNode", "applyAngularImpulse")), (Wt = nt.prototype).applyTorque ?? (Wt.applyTorque = (0, Tt.j)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(nt.prototype, "physicsBody") || Object.defineProperty(nt.prototype, "physicsBody", (0, Tt.f)("TransformNode", "physicsBody"))
  },
  42233: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      try {
        const dt = tt.next();
        dt.done ? jt(dt) : dt.value ? dt.value.then((() => {
          dt.value = void 0, jt(dt)
        }), bt) : jt(dt)
      } catch (dt) {
        bt(dt)
      }
    }

    function qt() {
      let tt, jt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (bt, qt, Kt) => {
        const Wt = performance.now();
        void 0 === tt || Wt - tt > jt ? (tt = Wt, setTimeout((() => {
          dt(bt, qt, Kt)
        }), 0)) : dt(bt, qt, Kt)
      }
    }

    function Kt(tt, jt, bt, dt, qt) {
      const Kt = () => {
        let Wt;
        const Dt = tt => {
          tt.done ? bt(tt.value) : void 0 === Wt ? Wt = !0 : Kt()
        };
        do {
          Wt = void 0, qt && qt.aborted ? dt(new Error("Aborted")) : jt(tt, Dt, dt), void 0 === Wt && (Wt = !1)
        } while (Wt)
      };
      Kt()
    }

    function Wt(tt, jt) {
      let bt;
      return Kt(tt, dt, (tt => bt = tt), (tt => {
        throw tt
      }), jt), bt
    }
    async function Dt(tt, jt, bt) {
      return await new Promise(((dt, qt) => {
        Kt(tt, jt, dt, qt, bt)
      }))
    }

    function Qt(tt, jt) {
      return function() {
        return Wt(tt(...arguments), jt)
      }
    }
    bt.d(jt, {
      d: () => qt,
      g: () => Qt,
      i: () => Dt,
      l: () => Wt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);