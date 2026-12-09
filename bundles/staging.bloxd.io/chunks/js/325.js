export const id = 325;
export const ids = [325];
export const modules = {
  45044: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Kt,
      g: () => ot
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(44943),
      bt = ht(41258),
      Ut = ht(41225),
      Gt = ht(45047),
      et = ht(42964),
      kt = ht(41278),
      mt = ht(44716),
      Tt = ht(42300),
      Ot = ht(41955),
      rt = ht(44798),
      ft = ht(44854);
    let Kt = (() => {
      var tt;
      let pt, ht, kt, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt, st, dt = Gt.c,
        Wt = [],
        ut = [],
        Pt = [],
        gt = [],
        Ft = [],
        nt = [],
        vt = [],
        Zt = [],
        yt = [],
        Nt = [],
        wt = [],
        xt = [],
        Ht = [],
        Vt = [],
        ct = [],
        zt = [],
        Et = [],
        St = [],
        Jt = [],
        tp = [],
        pp = [],
        hp = [],
        Lp = [],
        Rp = [],
        Ap = [];
      return tt = class extends dt {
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
          let pt, ht;
          if (this.mode === tt.PERSPECTIVE_CAMERA) this.fovMode === tt.FOVMODE_VERTICAL_FIXED ? (ht = 2 * this.minZ * Math.tan(this.fov / 2), pt = this.Vr().getAspectRatio(this) * ht) : (pt = 2 * this.minZ * Math.tan(this.fov / 2), ht = pt / this.Vr().getAspectRatio(this));
          else {
            const tt = this.Vr().getRenderWidth() / 2,
              Lt = this.Vr().getRenderHeight() / 2;
            pt = (this.orthoRight ?? tt) - (this.orthoLeft ?? -tt), ht = (this.orthoTop ?? Lt) - (this.orthoBottom ?? -Lt)
          }
          return pt * ht
        }
        set orthoLeft(tt) {
          this._orthoLeft = tt;
          for (const pt of this._rigCameras) pt.orthoLeft = tt
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(tt) {
          this._orthoRight = tt;
          for (const pt of this._rigCameras) pt.orthoRight = tt
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(tt) {
          this._orthoBottom = tt;
          for (const pt of this._rigCameras) pt.orthoBottom = tt
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(tt) {
          this._orthoTop = tt;
          for (const pt of this._rigCameras) pt.orthoTop = tt
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(pt / (2 * tt))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(tt) {
          this._baseInertia = tt
        }
        set mode(tt) {
          this._mode = tt;
          for (const pt of this._rigCameras) pt.mode = tt
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(pt, ht, Rt) {
          let Gt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, rt.d)(), super(pt, Rt, !1), this.inputs = (0, Lt.l)(this, Wt), this._position = (0, Lt.l)(this, ut, Ut.s.Zero()), this._upVector = ((0, Lt.l)(this, Pt), (0, Lt.l)(this, gt, Ut.s.Up())), this.oblique = ((0, Lt.l)(this, Ft), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, Lt.l)(this, nt, .8), this.projectionPlaneTilt = ((0, Lt.l)(this, vt), (0, Lt.l)(this, Zt, 0)), this.minZ = ((0, Lt.l)(this, yt), (0, Lt.l)(this, Nt, 1)), this.maxZ = ((0, Lt.l)(this, wt), (0, Lt.l)(this, xt, 1e4)), this._baseInertia = ((0, Lt.l)(this, Ht), .9), this._mode = tt.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new Tt.c(0, 0, 1, 1), this.layerMask = (0, Lt.l)(this, Vt, 268435455), this.fovMode = ((0, Lt.l)(this, ct), (0, Lt.l)(this, zt, tt.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, Lt.l)(this, Et), (0, Lt.l)(this, St, tt.RIG_MODE_NONE)), this.interaxialDistance = ((0, Lt.l)(this, Jt), (0, Lt.l)(this, tp, void 0)), this.isStereoscopicSideBySide = ((0, Lt.l)(this, pp), (0, Lt.l)(this, hp, void 0)), this.ignoreCameraMaxZ = ((0, Lt.l)(this, Lp), (0, Lt.l)(this, Rp, !1)), this.customRenderTargets = ((0, Lt.l)(this, Ap), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new bt.c, this.onProjectionMatrixChangedObservable = new bt.c, this.onAfterCheckInputsObservable = new bt.c, this.onRestoreStateObservable = new bt.c, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new Ut.c, this._postProcesses = new Array, this._activeMeshes = new At.f(256), this._globalPosition = Ut.s.Zero(), this._computedViewMatrix = Ut.c.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = Ut.c.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = Ut.g.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.bJ().defaultCameraLayerMask, this.bJ().addCamera(this), Gt && !this.bJ().activeCamera && (this.bJ().activeCamera = this), this.position = ht, this.renderPassId = this.bJ().Vr().createRenderPassId(`Camera ${pt}`)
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
          return "qi"
        }
        toString(tt) {
          let pt = "Name: " + this.name;
          if (pt += ", type: " + this.getClassName(), this.animations)
            for (let ht = 0; ht < this.animations.length; ht++) pt += ", animation[0]: " + this.animations[ht].toString(tt);
          return pt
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
            for (const pt of this._postProcesses)
              if (pt && !pt.isReady()) return !1;
          return super.isReady(tt)
        }
        _initCache() {
          super._initCache(), this._cache.position = new Ut.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Ut.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(tt) {
          tt || super._updateCache(), this._cache.position.Jw(this.position), this._cache.upVector.Jw(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const pt = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let ht = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === pt;
          if (!ht) return !1;
          const Lt = this.Vr();
          return this.mode === tt.PERSPECTIVE_CAMERA ? ht = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === Lt.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (ht = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === Lt.getRenderWidth() && this._cache.renderHeight === Lt.getRenderHeight(), this.oblique && (ht = ht && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), ht
        }
        attachControl(tt, pt) {}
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
          for (let pt = 0, ht = this._rigCameras.length; pt < ht; pt++) {
            const tt = this._rigCameras[pt],
              ht = tt._rigPostProcess;
            if (ht) {
              "pass" === ht.getEffectName() && (tt.isIntermediate = 0 === this._postProcesses.length), tt._postProcesses = this._postProcesses.slice(0).concat(ht), ht.markTextureDirty()
            } else tt._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !tt.isReusable() && this._postProcesses.indexOf(tt) > -1 ? (et.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == pt || pt < 0 ? this._postProcesses.push(tt) : null === this._postProcesses[pt] ? this._postProcesses[pt] = tt : this._postProcesses.splice(pt, 0, tt), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.TAt(), this._postProcesses.indexOf(tt))
        }
        detachPostProcess(tt) {
          const pt = this._postProcesses.indexOf(tt); - 1 !== pt && (this._postProcesses[pt] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.TAt(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return Ut.c.Identity()
        }
        getViewMatrix(tt) {
          return !tt && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.bJ().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(tt) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== tt && (this._projectionMatrix = tt)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(pt) {
          if (this._doNotComputeProjectionMatrix || !pt && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const ht = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = ht, this._refreshFrustumPlanes = !0;
          const Lt = this.Vr(),
            Rt = this.bJ(),
            At = Lt.RUt;
          if (this.mode === tt.PERSPECTIVE_CAMERA) {
            let pt;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Lt.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), pt = Rt.useRightHandedSystem ? Ut.c.PerspectiveFovRHToRef : Ut.c.PerspectiveFovLHToRef, pt(this.fov, Lt.getAspectRatio(this), At ? ht : this.minZ, At ? this.minZ : ht, this._projectionMatrix, this.fovMode === tt.FOVMODE_VERTICAL_FIXED, Lt.isNDCHalfZRange, this.projectionPlaneTilt, At)
          } else {
            const tt = Lt.getRenderWidth() / 2,
              pt = Lt.getRenderHeight() / 2;
            Rt.useRightHandedSystem ? this.oblique ? Ut.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -tt, this.orthoRight ?? tt, this.orthoBottom ?? -pt, this.orthoTop ?? pt, At ? ht : this.minZ, At ? this.minZ : ht, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Lt.isNDCHalfZRange) : Ut.c.OrthoOffCenterRHToRef(this.orthoLeft ?? -tt, this.orthoRight ?? tt, this.orthoBottom ?? -pt, this.orthoTop ?? pt, At ? ht : this.minZ, At ? this.minZ : ht, this._projectionMatrix, Lt.isNDCHalfZRange) : this.oblique ? Ut.c.ObliqueOffCenterLHToRef(this.orthoLeft ?? -tt, this.orthoRight ?? tt, this.orthoBottom ?? -pt, this.orthoTop ?? pt, At ? ht : this.minZ, At ? this.minZ : ht, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Lt.isNDCHalfZRange) : Ut.c.OrthoOffCenterLHToRef(this.orthoLeft ?? -tt, this.orthoRight ?? tt, this.orthoBottom ?? -pt, this.orthoTop ?? pt, At ? ht : this.minZ, At ? this.minZ : ht, this._projectionMatrix, Lt.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = Lt.getRenderWidth(), this._cache.renderHeight = Lt.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(tt) {
          return (this.radius || (this.target ? Ut.s.Distance(this.position, this.target) : this.position.length())) + tt
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? Ot.c.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Ot.c.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), pt && this.rigCameras.length > 0) {
            let pt = !1;
            for (const ht of this.rigCameras) ht._updateFrustumPlanes(), pt = pt || tt.isInFrustum(ht._frustumPlanes);
            return pt
          }
          return tt.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(tt) {
          return this._updateFrustumPlanes(), tt.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, mt.k)("Ray")
        }
        getForwardRayToRef(tt) {
          throw (0, mt.k)("Ray")
        }
        dispose(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.bJ().stopAnimation(this), this.bJ().removeCamera(this); this._rigCameras.length > 0;) {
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
              const pt = this._postProcesses[tt];
              pt && pt.dispose(this)
            }
          }
          let Lt = this.customRenderTargets.length;
          for (; --Lt >= 0;) this.customRenderTargets[Lt].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.bJ().Vr().releaseRenderPassId(this.renderPassId), super.dispose(pt, ht)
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
        setCameraRigMode(pt, ht) {
          if (this.cameraRigMode !== pt) {
            for (; this._rigCameras.length > 0;) {
              const tt = this._rigCameras.pop();
              tt && tt.dispose()
            }
            if (this.cameraRigMode = pt, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = ht.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== tt.RIG_MODE_NONE) {
              const tt = this.createRigCamera(this.name + "_L", 0);
              tt && (tt._isLeftCamera = !0);
              const pt = this.createRigCamera(this.name + "_R", 1);
              pt && (pt._isRightCamera = !0), tt && pt && (this._rigCameras.push(tt), this._rigCameras.push(pt))
            }
            this._setRigMode(ht), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(tt) {}
        _getVRProjectionMatrix() {
          return Ut.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.Vr().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(tt, pt) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[tt] = pt, "interaxialDistance" === tt && (this._cameraRigParams.stereoHalfAngle = pt / .0637 * (Math.PI / 180))
        }
        createRigCamera(tt, pt) {
          return null
        }
        _updateRigCameras() {
          for (let tt = 0; tt < this._rigCameras.length; tt++) this._rigCameras[tt].minZ = this.minZ, this._rigCameras[tt].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[tt].fov = this.fov, this._rigCameras[tt].upVector.Jw(this.upVector);
          this.cameraRigMode === tt.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const tt = ft.d.Serialize(this);
          return tt.uniqueId = this.uniqueId, tt.type = this.getClassName(), this.parent && this.parent._serializeAsParent(tt), this.inputs && this.inputs.serialize(tt), ft.d.AppendSerializedAnimations(this, tt), tt.CK = this.serializeAnimationRanges(), tt.isEnabled = this.isEnabled(), tt
        }
        clone(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Lt = ft.d.Clone(tt.GetConstructorFromName(this.getClassName(), pt, this.bJ(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return Lt.name = pt, Lt.parent = ht, this.onClonedObservable.notifyObservers(Lt), Lt
        }
        jpt(tt) {
          const pt = Ut.s.Zero();
          return this.getDirectionToRef(tt, pt), pt
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(tt, pt) {
          Ut.s.TransformNormalToRef(tt, this.getWorldMatrix(), pt)
        }
        static GetConstructorFromName(pt, ht, Lt) {
          let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            At = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const bt = Gt.c.Construct(pt, ht, Lt, {
            interaxial_distance: Rt,
            isStereoscopicSideBySide: At
          });
          return bt || (() => tt._CreateDefaultParsedCamera(ht, Lt))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let tt = this.bJ().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (tt *= -1), tt
        }
      }, (() => {
        const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(dt[Symbol.metadata] ?? null) : void 0;
        pt = [(0, Rt.H)("position")], ht = [(0, Rt.H)("upVector")], kt = [(0, Rt.I)()], Kt = [(0, Rt.I)()], it = [(0, Rt.I)()], qt = [(0, Rt.I)()], ot = [(0, Rt.I)()], It = [(0, Rt.I)()], Qt = [(0, Rt.I)()], Yt = [(0, Rt.I)()], Bt = [(0, Rt.I)()], Dt = [(0, Rt.I)()], Mt = [(0, Rt.I)()], Ct = [(0, Rt.I)()], jt = [(0, Rt.I)()], lt = [(0, Rt.I)()], Xt = [(0, Rt.I)()], st = [(0, Rt.I)()], (0, Lt.h)(tt, null, kt, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: tt => "orthoLeft" in tt,
            get: tt => tt.orthoLeft
          },
          metadata: At
        }, null, Wt), (0, Lt.h)(tt, null, Kt, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: tt => "orthoRight" in tt,
            get: tt => tt.orthoRight
          },
          metadata: At
        }, null, Wt), (0, Lt.h)(tt, null, it, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: tt => "orthoBottom" in tt,
            get: tt => tt.orthoBottom
          },
          metadata: At
        }, null, Wt), (0, Lt.h)(tt, null, qt, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: tt => "orthoTop" in tt,
            get: tt => tt.orthoTop
          },
          metadata: At
        }, null, Wt), (0, Lt.h)(tt, null, Bt, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: tt => "inertia" in tt,
            get: tt => tt.inertia
          },
          metadata: At
        }, null, Wt), (0, Lt.h)(tt, null, Dt, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: tt => "mode" in tt,
            get: tt => tt.mode
          },
          metadata: At
        }, null, Wt), (0, Lt.h)(null, null, pt, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: tt => "_position" in tt,
            get: tt => tt._position,
            set: (tt, pt) => {
              tt._position = pt
            }
          },
          metadata: At
        }, ut, Pt), (0, Lt.h)(null, null, ht, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: tt => "_upVector" in tt,
            get: tt => tt._upVector,
            set: (tt, pt) => {
              tt._upVector = pt
            }
          },
          metadata: At
        }, gt, Ft), (0, Lt.h)(null, null, ot, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: tt => "fov" in tt,
            get: tt => tt.fov,
            set: (tt, pt) => {
              tt.fov = pt
            }
          },
          metadata: At
        }, nt, vt), (0, Lt.h)(null, null, It, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: tt => "projectionPlaneTilt" in tt,
            get: tt => tt.projectionPlaneTilt,
            set: (tt, pt) => {
              tt.projectionPlaneTilt = pt
            }
          },
          metadata: At
        }, Zt, yt), (0, Lt.h)(null, null, Qt, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "minZ" in tt,
            get: tt => tt.minZ,
            set: (tt, pt) => {
              tt.minZ = pt
            }
          },
          metadata: At
        }, Nt, wt), (0, Lt.h)(null, null, Yt, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "maxZ" in tt,
            get: tt => tt.maxZ,
            set: (tt, pt) => {
              tt.maxZ = pt
            }
          },
          metadata: At
        }, xt, Ht), (0, Lt.h)(null, null, Mt, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: tt => "layerMask" in tt,
            get: tt => tt.layerMask,
            set: (tt, pt) => {
              tt.layerMask = pt
            }
          },
          metadata: At
        }, Vt, ct), (0, Lt.h)(null, null, Ct, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "fovMode" in tt,
            get: tt => tt.fovMode,
            set: (tt, pt) => {
              tt.fovMode = pt
            }
          },
          metadata: At
        }, zt, Et), (0, Lt.h)(null, null, jt, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "cameraRigMode" in tt,
            get: tt => tt.cameraRigMode,
            set: (tt, pt) => {
              tt.cameraRigMode = pt
            }
          },
          metadata: At
        }, St, Jt), (0, Lt.h)(null, null, lt, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: tt => "interaxialDistance" in tt,
            get: tt => tt.interaxialDistance,
            set: (tt, pt) => {
              tt.interaxialDistance = pt
            }
          },
          metadata: At
        }, tp, pp), (0, Lt.h)(null, null, Xt, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: tt => "isStereoscopicSideBySide" in tt,
            get: tt => tt.isStereoscopicSideBySide,
            set: (tt, pt) => {
              tt.isStereoscopicSideBySide = pt
            }
          },
          metadata: At
        }, hp, Lp), (0, Lt.h)(null, null, st, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "ignoreCameraMaxZ" in tt,
            get: tt => tt.ignoreCameraMaxZ,
            set: (tt, pt) => {
              tt.ignoreCameraMaxZ = pt
            }
          },
          metadata: At
        }, Rp, Ap), At && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: At
        })
      })(), tt._CreateDefaultParsedCamera = (tt, pt) => {
        throw (0, mt.k)("UniversalCamera")
      }, tt.PERSPECTIVE_CAMERA = 0, tt.ORTHOGRAPHIC_CAMERA = 1, tt.FOVMODE_VERTICAL_FIXED = 0, tt.FOVMODE_HORIZONTAL_FIXED = 1, tt.RIG_MODE_NONE = 0, tt.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, tt.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, tt.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, tt.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, tt.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, tt.RIG_MODE_VR = 20, tt.RIG_MODE_CUSTOM = 22, tt.ForceAttachControlToAlwaysPreventDefault = !1, tt
    })();

    function it(tt, pt) {
      const ht = tt.type,
        Lt = Kt.GetConstructorFromName(ht, tt.name, pt, tt.interaxial_distance, tt.isStereoscopicSideBySide),
        Rt = ft.d.Parse(Lt, tt, pt);
      if (void 0 !== tt.parentId && (Rt._waitingParentId = tt.parentId), void 0 !== tt.parentInstanceIndex && (Rt._waitingParentInstanceIndex = tt.parentInstanceIndex), Rt.inputs && (Rt.inputs.parse(tt), Rt._setupInputs()), tt.upVector && (Rt.upVector = Ut.s.FromArray(tt.upVector)), Rt.setPosition && (Rt.position.MLt(0, 0, 0), Rt.setPosition(Ut.s.FromArray(tt.position))), tt.target && Rt.setTarget && Rt.setTarget(Ut.s.FromArray(tt.target)), tt.cameraRigMode) {
        const pt = tt.interaxial_distance ? {
          interaxialDistance: tt.interaxial_distance
        } : {};
        Rt.setCameraRigMode(tt.cameraRigMode, pt)
      }
      if (tt.animations) {
        for (let pt = 0; pt < tt.animations.length; pt++) {
          const ht = tt.animations[pt],
            Lt = (0, kt.d)("BABYLON.Animation");
          Lt && Rt.animations.push(Lt.Parse(ht))
        }
        Gt.c.ParseAnimationRanges(Rt, tt, pt)
      }
      return tt.autoAnimate && pt.beginAnimation(Rt, tt.autoAnimateFrom, tt.autoAnimateTo, tt.autoAnimateLoop, tt.autoAnimateSpeed || 1), void 0 !== tt.isEnabled && Rt.RD(tt.isEnabled), Rt
    }
    let qt = !1;

    function ot() {
      qt || (qt = !0, Kt.Parse = it)
    }
  },
  45057: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt
    });
    var Lt = ht(41225);
    class Rt {
      constructor(tt, pt, ht) {
        this._cameraPosition = pt, this._behavior = ht, this.activeInput = !1, this.speed = 1, this.Vtt = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new Lt.s, this.rotationAccumulatedPixels = new Lt.s, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = Lt.s.Zero(), this.rotationDeltaCurrentFrame = Lt.s.Zero(), this._zoomVelocity = 0, this._panVelocity = new Lt.s, this.referenceFrameRate = 60, this._rotationVelocity = new Lt.s, this._prevFrameTimeMs = 0, this._scene = tt
      }
      computeCurrentFrameDeltas() {
        const tt = this._scene.Vr().getDeltaTime(),
          pt = this._getEffectiveDeltaMs(tt);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.Eht(0), this.rotationDeltaCurrentFrame.Eht(0), this.zoomDeltaCurrentFrame = 0, void(tt > 0 && (this._prevFrameTimeMs = tt));
        this.panDeltaCurrentFrame.Eht(0), this.rotationDeltaCurrentFrame.Eht(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.MLt(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * pt, this.panDeltaCurrentFrame), this._rotationVelocity.MLt(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.MLt(this._rotationVelocity.x * this.speed * this.rotationXSpeed * pt, this._rotationVelocity.y * this.speed * this.rotationYSpeed * pt, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.Vtt * this._zoomSpeedMultiplier) * pt, tt > 0 && (this._prevFrameTimeMs = tt), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.Eht(0), this.rotationAccumulatedPixels.Eht(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.Eht(0), this.rotationAccumulatedPixels.Eht(0)
      }
      resetPanVelocity() {
        this._panVelocity.Eht(0), this.panAccumulatedPixels.Eht(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(tt) {
        const pt = this._scene.Vr().getDeltaTime(),
          ht = this._getEffectiveDeltaMs(pt),
          Lt = 1e3 / this.referenceFrameRate;
        return Math.pow(tt, ht / Lt)
      }
      getFrameIndependentInputScale(tt) {
        const pt = 1 - tt;
        if (pt <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(tt)) / pt
      }
      _getEffectiveDeltaMs(tt) {
        return tt > 0 ? tt : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(tt, pt, ht) {
        let Lt = tt;
        const Rt = this._scene.Vr().getDeltaTime(),
          At = this._getEffectiveDeltaMs(Rt);
        if (0 === At) return Lt;
        const bt = this.getFrameIndependentDecay(ht);
        if (Lt *= bt, 0 !== pt || this.activeInput) {
          const tt = 1 - ht;
          Lt += pt / At * (tt > 0 ? (1 - bt) / tt : 1)
        } else Math.abs(Lt) < 1e-6 && (Lt = 0);
        return Lt
      }
    }
  },
  45063: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    class Lt {
      constructor(tt, pt) {
        this.inputMap = [], this.handlers = tt, this._createDefaultEntries = pt, this.resetInputMap()
      }
      resolveInteraction(tt, pt) {
        for (const ht of this.inputMap)
          if (ht.source === tt && this._entryMatches(ht, pt)) return ht;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(tt, pt, ht) {
        const Lt = this.inputMap;
        for (let Rt = 0; Rt < Lt.length; Rt++) {
          const At = Lt[Rt];
          if (At.source === tt && At.interaction === pt && this._entryConditionsMatch(At, ht)) return At
        }
      }
      getEntries(tt, pt, ht) {
        const Lt = [],
          Rt = this.inputMap;
        for (let At = 0; At < Rt.length; At++) {
          const bt = Rt[At];
          bt.source === tt && bt.interaction === pt && this._entryConditionsMatch(bt, ht) && Lt.push(bt)
        }
        return Lt
      }
      addEntry(tt) {
        const pt = this._entrySpecificity(tt);
        let ht = this.inputMap.length;
        for (let Lt = 0; Lt < this.inputMap.length; Lt++)
          if (this._entrySpecificity(this.inputMap[Lt]) < pt) {
            ht = Lt;
            break
          } this.inputMap.splice(ht, 0, tt)
      }
      setInteraction(tt, pt, ht) {
        const Lt = this.resolveInteraction(tt, pt);
        return Lt && this._entryCoversAllConditionsOf(Lt, pt) ? (Lt.interaction = ht, !0) : (this.addEntry({
          source: tt,
          ...pt ?? {},
          interaction: ht
        }), !0)
      }
      _entryCoversAllConditionsOf(tt, pt) {
        if (!pt) return !0;
        const ht = tt;
        for (const Lt of Object.keys(pt)) {
          const tt = pt[Lt];
          if (void 0 !== tt)
            if ("modifiers" === Lt) {
              const pt = ht.modifiers ?? {};
              for (const ht of Object.keys(tt))
                if (void 0 !== tt[ht] && void 0 === pt[ht]) return !1
            } else if (void 0 === ht[Lt]) return !1
        }
        return !0
      }
      setInteractions(tt, pt, ht) {
        let Lt = 0;
        const Rt = this.inputMap;
        for (let At = 0; At < Rt.length; At++) {
          const bt = Rt[At];
          bt.source === tt && this._entryMatches(bt, pt) && (bt.interaction = ht, Lt++)
        }
        return Lt
      }
      _entryMatches(tt, pt) {
        switch (tt.source) {
          case "pointer":
            return (void 0 === tt.button || tt.button === pt?.button) && this._matchModifiers(tt.modifiers, pt?.modifiers);
          case "wheel":
            return this._matchModifiers(tt.modifiers, pt?.modifiers);
          case "touch":
            return void 0 === tt.touchCount || tt.touchCount === pt?.touchCount;
          case "keyboard":
            return (void 0 === tt.key || (Array.isArray(tt.key) ? -1 !== tt.key.indexOf(pt?.key ?? -1) : tt.key === pt?.key)) && this._matchModifiers(tt.modifiers, pt?.modifiers)
        }
      }
      _entryConditionsMatch(tt, pt) {
        if (!pt) return !0;
        switch (tt.source) {
          case "pointer":
            return (!("button" in pt) || tt.button === pt.button) && (!("modifiers" in pt) || this._entryModifiersMatch(tt.modifiers, pt.modifiers));
          case "wheel":
            return !("modifiers" in pt) || this._entryModifiersMatch(tt.modifiers, pt.modifiers);
          case "touch":
            return !("touchCount" in pt) || tt.touchCount === pt.touchCount;
          case "keyboard":
            if ("key" in pt) {
              if (void 0 === tt.key) return void 0 === pt.key;
              if (void 0 === pt.key || (Array.isArray(tt.key) ? -1 === tt.key.indexOf(pt.key) : tt.key !== pt.key)) return !1
            }
            return !("modifiers" in pt) || this._entryModifiersMatch(tt.modifiers, pt.modifiers)
        }
      }
      _entrySpecificity(tt) {
        let pt = 0;
        return "button" in tt && void 0 !== tt.button && pt++, "key" in tt && void 0 !== tt.key && pt++, "touchCount" in tt && void 0 !== tt.touchCount && pt++, "modifiers" in tt && tt.modifiers && pt++, pt
      }
      _matchModifiers(tt, pt) {
        return !tt || (void 0 === tt.ctrl || tt.ctrl === (pt?.ctrl ?? !1)) && ((void 0 === tt.shift || tt.shift === (pt?.shift ?? !1)) && (void 0 === tt.alt || tt.alt === (pt?.alt ?? !1)))
      }
      _entryModifiersMatch(tt, pt) {
        if (!pt) return !tt;
        return void 0 !== pt.ctrl || void 0 !== pt.shift || void 0 !== pt.alt ? (void 0 === pt.ctrl || tt?.ctrl === pt.ctrl) && ((void 0 === pt.shift || tt?.shift === pt.shift) && (void 0 === pt.alt || tt?.alt === pt.alt)) : !tt || void 0 === tt.ctrl && void 0 === tt.shift && void 0 === tt.alt
      }
    }
  },
  45036: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => it,
      i: () => ft
    });
    var Lt = ht(44827),
      Rt = ht(44835),
      At = ht(45044),
      bt = ht(41225),
      Ut = ht(41232),
      Gt = ht(45055),
      et = ht(45047),
      kt = ht(45057),
      mt = ht(45063);
    class Tt extends kt.e {
      constructor(tt, pt, ht) {
        super(tt, pt, ht), this.input = new mt.e({
          translate: (tt, pt, ht) => {
            this.panAccumulatedPixels.x += tt, this.panAccumulatedPixels.y += pt, this.panAccumulatedPixels.z += ht
          },
          rotate: (tt, pt) => {
            this.rotationAccumulatedPixels.x += tt, this.rotationAccumulatedPixels.y += pt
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
    const Ot = bt.c.Zero(),
      rt = bt.g.Identity();
    let ft = (() => {
        var tt;
        let pt, ht, et, kt, mt = At.c,
          ft = [],
          Kt = [],
          it = [],
          qt = [],
          ot = [],
          It = [],
          Qt = [],
          Yt = [];
        return tt = class extends mt {
          get inertia() {
            return this._targetInertia
          }
          set inertia(tt) {
            this._targetInertia = tt, this.movement && (this.movement.panInertia = tt, this.movement.rotationInertia = tt)
          }
          constructor(tt, pt, ht) {
            super(tt, pt, ht, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new bt.s(0, 0, 0), this.cameraRotation = new bt.p(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Lt.l)(this, ft, !1), this.rotation = ((0, Lt.l)(this, Kt), (0, Lt.l)(this, it, void 0)), this.rotationQuaternion = (0, Lt.l)(this, qt), this.speed = (0, Lt.l)(this, ot, 2), this.noRotationConstraint = ((0, Lt.l)(this, It), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = Ut.d, this._rotationEpsilon = Ut.d, this.lockedTarget = (0, Lt.l)(this, Qt, null), this._currentTarget = ((0, Lt.l)(this, Yt), bt.s.Zero()), this._initialFocalDistance = 1, this._viewMatrix = bt.c.Zero(), this._cameraTransformMatrix = bt.c.Zero(), this._cameraRotationMatrix = bt.c.Zero(), this._transformedReferencePoint = bt.s.Zero(), this._deferredPositionUpdate = new bt.s, this._deferredRotationQuaternionUpdate = new bt.g, this._deferredRotationUpdate = new bt.s, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = bt.s.Forward(this.bJ().useRightHandedSystem), this.rotation = new bt.s(0, this.bJ().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new Tt(this.bJ(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(tt) {
            this.getWorldMatrix();
            const pt = bt.n.ar[0],
              ht = bt.n.ar[1];
            return ht.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(ht, pt), pt.scaleInPlace(tt), this.globalPosition.add(pt)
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
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.MLt(0, 0, 0), this.cameraRotation.MLt(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new bt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new bt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new bt.g(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(tt) {
            tt || super._updateCache();
            const pt = this._getLockedTargetPosition();
            pt ? this._cache.lockedTarget ? this._cache.lockedTarget.Jw(pt) : this._cache.lockedTarget = pt.clone() : this._cache.lockedTarget = null, this._cache.rotation.Jw(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.Jw(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const tt = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(tt) : !tt) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const tt = this.Vr();
            return this.speed * Math.sqrt(tt.getDeltaTime() / (100 * tt.getFps()))
          }
          setTarget(tt) {
            this.upVector.normalize(), this._initialFocalDistance = tt.subtract(this.position).length(), this.position.z === tt.z && (this.position.z += Ut.d), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.bJ().useRightHandedSystem ? bt.c.LookAtRHToRef(this.position, tt, bt.s.UpReadOnly, Ot) : bt.c.LookAtLHToRef(this.position, tt, bt.s.UpReadOnly, Ot), Ot.invert();
            const pt = this.rotationQuaternion || rt;
            bt.g.FromRotationMatrixToRef(Ot, pt), pt.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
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
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(bt.n.Matrix[0]), bt.s.TransformNormalToRef(this.cameraDirection, bt.n.Matrix[0], bt.n.ar[0]), this._deferredPositionUpdate.addInPlace(bt.n.ar[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.Jw(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.Jw(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const tt = this.movement,
              pt = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            tt.panAccumulatedPixels.addInPlace(this.cameraDirection), tt.rotationAccumulatedPixels.x += this.cameraRotation.x, tt.rotationAccumulatedPixels.y += this.cameraRotation.y, tt.computeCurrentFrameDeltas(), this.cameraDirection.Jw(tt.panDeltaCurrentFrame), this.cameraRotation.set(tt.rotationDeltaCurrentFrame.x, tt.rotationDeltaCurrentFrame.y);
            const ht = this.speed * this._panningEpsilon;
            !pt && Math.abs(this.cameraDirection.x) < ht && Math.abs(this.cameraDirection.y) < ht && Math.abs(this.cameraDirection.z) < ht && (this.cameraDirection.Eht(0), tt.resetPanVelocity());
            const Lt = this.invertRotation ? -this.inverseRotationSpeed : 1,
              Rt = this._decideIfNeedsToMove(),
              At = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.Jw(this.rotation), this._deferredPositionUpdate.Jw(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.Jw(this.rotationQuaternion), Rt && this._updatePosition(), At) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * Lt, this._deferredRotationUpdate.y += this.cameraRotation.y * Lt, !this.noRotationConstraint) {
                const tt = 1.570796;
                this._deferredRotationUpdate.x > tt && (this._deferredRotationUpdate.x = tt), this._deferredRotationUpdate.x < -tt && (this._deferredRotationUpdate.x = -tt)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.Jw(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (bt.g.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.Jw(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.Eht(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : bt.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return bt.s.TransformNormalToRef(bt.s.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), bt.s.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? Gt.b.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (bt.g.FromEulerVectorToRef(this.rotation, rt), Gt.b.Y.rotateByQuaternionToRef(rt, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(tt, pt, ht) {
            if (this.bJ().useRightHandedSystem ? bt.c.LookAtRHToRef(tt, pt, ht, this._viewMatrix) : bt.c.LookAtLHToRef(tt, pt, ht, this._viewMatrix), this.parent) {
              const tt = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(tt, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(pt, ht) {
            if (this.cameraRigMode !== At.c.RIG_MODE_NONE) {
              const ht = new tt(pt, this.position.clone(), this.bJ());
              return ht.isRigCamera = !0, ht.rigParent = this, this.cameraRigMode === At.c.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new bt.g), ht._cameraRigParams = {}, ht.rotationQuaternion = new bt.g), ht.mode = this.mode, ht.orthoLeft = this.orthoLeft, ht.orthoRight = this.orthoRight, ht.orthoTop = this.orthoTop, ht.orthoBottom = this.orthoBottom, ht
            }
            return null
          }
          _updateRigCameras() {
            const tt = this._rigCameras[0],
              pt = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case At.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case At.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case At.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case At.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case At.c.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const ht = this.cameraRigMode === At.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  Lt = this.cameraRigMode === At.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * ht, tt), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Lt, pt);
                break
              }
              case At.c.RIG_MODE_VR:
                tt.rotationQuaternion && pt.rotationQuaternion && this.rotationQuaternion ? (tt.rotationQuaternion.Jw(this.rotationQuaternion), pt.rotationQuaternion.Jw(this.rotationQuaternion)) : (tt.rotation.Jw(this.rotation), pt.rotation.Jw(this.rotation)), tt.position.Jw(this.position), pt.position.Jw(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(pt, ht) {
            this.getTarget().subtractToRef(this.position, tt._TargetFocalPoint), tt._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const Lt = tt._TargetFocalPoint.addInPlace(this.position);
            bt.c.TranslationToRef(-Lt.x, -Lt.y, -Lt.z, tt._TargetTransformMatrix), tt._TargetTransformMatrix.multiplyToRef(bt.c.RotationAxis(ht.upVector, pt), tt._RigCamTransformMatrix), bt.c.TranslationToRef(Lt.x, Lt.y, Lt.z, tt._TargetTransformMatrix), tt._RigCamTransformMatrix.multiplyToRef(tt._TargetTransformMatrix, tt._RigCamTransformMatrix), bt.s.TransformCoordinatesToRef(this.position, tt._RigCamTransformMatrix, ht.position), ht.setTarget(Lt)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(mt[Symbol.metadata] ?? null) : void 0;
          pt = [(0, Rt.I)()], ht = [(0, Rt.H)()], et = [(0, Rt.I)()], kt = [(0, Rt.u)("lockedTargetId")], (0, Lt.h)(null, null, pt, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: tt => "updateUpVectorFromRotation" in tt,
              get: tt => tt.updateUpVectorFromRotation,
              set: (tt, pt) => {
                tt.updateUpVectorFromRotation = pt
              }
            },
            metadata: At
          }, ft, Kt), (0, Lt.h)(null, null, ht, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: tt => "rotation" in tt,
              get: tt => tt.rotation,
              set: (tt, pt) => {
                tt.rotation = pt
              }
            },
            metadata: At
          }, it, qt), (0, Lt.h)(null, null, et, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: tt => "speed" in tt,
              get: tt => tt.speed,
              set: (tt, pt) => {
                tt.speed = pt
              }
            },
            metadata: At
          }, ot, It), (0, Lt.h)(null, null, kt, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: tt => "lockedTarget" in tt,
              get: tt => tt.lockedTarget,
              set: (tt, pt) => {
                tt.lockedTarget = pt
              }
            },
            metadata: At
          }, Qt, Yt), At && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: At
          })
        })(), tt._RigCamTransformMatrix = new bt.c, tt._TargetTransformMatrix = new bt.c, tt._TargetFocalPoint = new bt.s, tt
      })(),
      Kt = !1;

    function it() {
      Kt || (Kt = !0, et.c.AddNodeConstructor("TargetCamera", ((tt, pt) => () => new ft(tt, bt.s.Zero(), pt))))
    }
  },
  44791: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(44738);
    let Rt = !1;

    function At() {
      Rt || (Rt = !0, Lt.b.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, Lt.b.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, Lt.b.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, Lt.b.prototype.getAspectRatio = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = tt.viewport;
        return this.getRenderWidth(pt) * ht.width / (this.getRenderHeight(pt) * ht.height)
      }, Lt.b.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, Lt.b.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  44868: (tt, pt, ht) => {
    var Lt = ht(44738),
      Rt = ht(44872);
    let At = !1;
    At || (At = !0, (0, Rt.z)(), Lt.b.prototype._loadFileAsync = async function(tt, pt, ht) {
      return await new Promise(((Lt, Rt) => {
        this._loadFile(tt, (tt => {
          Lt(tt)
        }), void 0, pt, ht, ((tt, pt) => {
          Rt(pt)
        }))
      }))
    })
  },
  44866: (tt, pt, ht) => {
    (0, ht(44798).d)()
  },
  44798: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At
    });
    var Lt = ht(44738);
    let Rt = !1;

    function At() {
      Rt || (Rt = !0, Lt.b.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, Lt.b.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, Lt.b.prototype.createRenderPassId = function(tt) {
        const pt = ++Lt.b._RenderPassIdCounter;
        return this._renderPassNames[pt] = tt ?? "NONAME", pt
      }, Lt.b.prototype.releaseRenderPassId = function(tt) {
        this._renderPassNames[tt] = void 0;
        for (let pt = 0; pt < this.scenes.length; ++pt) {
          const ht = this.scenes[pt];
          for (let pt = 0; pt < ht.meshes.length; ++pt) {
            const Lt = ht.meshes[pt];
            if (Lt._releaseRenderPassId(tt), Lt.FX)
              for (let pt = 0; pt < Lt.FX.length; ++pt) {
                Lt.FX[pt]._removeDrawWrapper(tt)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(tt)
      })
    }
  },
  44909: (tt, pt, ht) => {
    var Lt = ht(44916),
      Rt = ht(44738);
    let At = !1;
    At || (At = !0, Rt.b.GetCompatibleTextureLoader = Lt.c)
  },
  44800: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At
    });
    var Lt = ht(44689);
    let Rt = !1;

    function At() {
      Rt || (Rt = !0, Lt.ThinEngine.prototype.setAlphaMode = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[ht] === tt) {
          if (!pt) {
            const pt = 0 === tt;
            this.depthCullingState.depthMask !== pt && (this.depthCullingState.depthMask = pt)
          }
          return
        }
        const Lt = 0 === tt;
        this._alphaState.setAlphaBlend(!Lt, ht), this._alphaState.setAlphaMode(tt, ht), pt || (this.depthCullingState.depthMask = Lt), this._alphaMode[ht] = tt
      })
    }
  },
  44809: (tt, pt, ht) => {
    var Lt = ht(44681),
      Rt = ht(42964),
      At = ht(44689),
      bt = ht(44816),
      Ut = ht(44782);
    class Gt extends bt.b {
      setDepthStencilTexture(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(tt, pt), !tt) return;
        const ht = this._engine,
          Lt = this._context,
          Rt = tt._hardwareTexture;
        if (Rt && tt._autoMSAAManagement && this._MSAAFramebuffer) {
          const pt = ht._currentFramebuffer;
          ht._bindUnboundFramebuffer(this._MSAAFramebuffer), Lt.framebufferRenderbuffer(Lt.FRAMEBUFFER, (0, Ut.b)(tt.format) ? Lt.DEPTH_STENCIL_ATTACHMENT : Lt.DEPTH_ATTACHMENT, Lt.RENDERBUFFER, Rt.getMSAARenderBuffer()), ht._bindUnboundFramebuffer(pt)
        }
      }
      constructor(tt, pt, ht, Lt, Rt) {
        super(tt, pt, ht, Lt), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Rt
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
          pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          At = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const tt = this._engine,
            pt = tt._currentFramebuffer,
            ht = this._context;
          tt._bindUnboundFramebuffer(this._framebuffer), ht.framebufferRenderbuffer(ht.FRAMEBUFFER, ht.DEPTH_STENCIL_ATTACHMENT, ht.RENDERBUFFER, null), ht.framebufferRenderbuffer(ht.FRAMEBUFFER, ht.DEPTH_ATTACHMENT, ht.RENDERBUFFER, null), ht.framebufferRenderbuffer(ht.FRAMEBUFFER, ht.STENCIL_ATTACHMENT, ht.RENDERBUFFER, null), tt._bindUnboundFramebuffer(pt), ht.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(tt, pt, ht, Lt, Rt, At)
      }
      shareDepth(tt) {
        super.shareDepth(tt);
        const pt = this._context,
          ht = this._depthStencilBuffer,
          Lt = tt._MSAAFramebuffer || tt._framebuffer,
          Rt = this._engine;
        tt._depthStencilBuffer && tt._depthStencilBuffer !== ht && pt.deleteRenderbuffer(tt._depthStencilBuffer), tt._depthStencilBuffer = ht;
        const At = tt._generateStencilBuffer ? pt.DEPTH_STENCIL_ATTACHMENT : pt.DEPTH_ATTACHMENT;
        Rt._bindUnboundFramebuffer(Lt), pt.framebufferRenderbuffer(pt.FRAMEBUFFER, At, pt.RENDERBUFFER, ht), Rt._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Rt = tt._hardwareTexture;
        if (!Rt) return;
        const At = this._framebuffer,
          bt = this._engine,
          Ut = bt._currentFramebuffer;
        let Gt;
        if (bt._bindUnboundFramebuffer(At), bt.Mf > 1) {
          const At = this._context;
          Gt = At["COLOR_ATTACHMENT" + pt], tt.is2DArray || tt.is3D ? (ht = ht ?? this.layerIndices?.[pt] ?? 0, At.framebufferTextureLayer(At.FRAMEBUFFER, Gt, Rt.underlyingResource, Lt, ht)) : tt.isCube ? (ht = ht ?? this.faceIndices?.[pt] ?? 0, At.framebufferTexture2D(At.FRAMEBUFFER, Gt, At.TEXTURE_CUBE_MAP_POSITIVE_X + ht, Rt.underlyingResource, Lt)) : At.framebufferTexture2D(At.FRAMEBUFFER, Gt, At.TEXTURE_2D, Rt.underlyingResource, Lt)
        } else {
          const tt = this._context;
          Gt = tt["COLOR_ATTACHMENT" + pt + "_WEBGL"];
          const At = void 0 !== ht ? tt.TEXTURE_CUBE_MAP_POSITIVE_X + ht : tt.TEXTURE_2D;
          tt.framebufferTexture2D(tt.FRAMEBUFFER, Gt, At, Rt.underlyingResource, Lt)
        }
        if (tt._autoMSAAManagement && this._MSAAFramebuffer) {
          const tt = this._context;
          bt._bindUnboundFramebuffer(this._MSAAFramebuffer), tt.framebufferRenderbuffer(tt.FRAMEBUFFER, Gt, tt.RENDERBUFFER, Rt.getMSAARenderBuffer())
        }
        bt._bindUnboundFramebuffer(Ut)
      }
      setTexture(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(tt, pt, ht), this._bindTextureRenderTarget(tt, pt)
      }
      setLayerAndFaceIndices(tt, pt) {
        if (super.setLayerAndFaceIndices(tt, pt), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const ht = this._attachments?.length ?? this.textures.length;
        for (let Lt = 0; Lt < ht; Lt++) {
          const tt = this.textures[Lt];
          tt && (tt.is2DArray || tt.is3D ? this._bindTextureRenderTarget(tt, Lt, this.layerIndices[Lt]) : tt.isCube ? this._bindTextureRenderTarget(tt, Lt, this.faceIndices[Lt]) : this._bindTextureRenderTarget(tt, Lt))
        }
      }
      setLayerAndFaceIndex() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(tt, pt, ht), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const Lt = this.textures[tt];
        Lt.is2DArray || Lt.is3D ? this._bindTextureRenderTarget(this.textures[tt], tt, this.layerIndices[tt]) : Lt.isCube && this._bindTextureRenderTarget(this.textures[tt], tt, this.faceIndices[tt])
      }
      resolveMSAATextures() {
        const tt = this._engine,
          pt = tt._currentFramebuffer;
        tt._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), tt._bindUnboundFramebuffer(pt)
      }
      dispose() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const pt = this._context;
        tt || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (pt.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (pt.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (pt.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(tt)
      }
    }
    let et = !1;
    et || (et = !0, At.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(tt, pt, ht) {
      const Lt = new Gt(tt, pt, ht, this, this._gl);
      return this._renderTargetWrapperCache.push(Lt), Lt
    }, At.ThinEngine.prototype.createRenderTargetTexture = function(tt, pt) {
      const ht = this._createHardwareRenderTargetWrapper(!1, !1, tt);
      let Lt, Rt, At = !0,
        bt = !1,
        Ut = !1,
        Gt = 1;
      void 0 !== pt && "object" === typeof pt && (At = pt.generateDepthBuffer ?? !0, bt = !!pt.generateStencilBuffer, Ut = !!pt.noColorAttachment, Lt = pt.colorAttachment, Gt = pt.samples ?? 1, Rt = pt.label);
      const et = Lt || (Ut ? null : this._createInternalTexture(tt, pt, !0, 5)),
        kt = tt.width || tt,
        mt = tt.height || tt,
        Tt = this._currentFramebuffer,
        Ot = this._gl,
        rt = Ot.createFramebuffer();
      if (this._bindUnboundFramebuffer(rt), ht._depthStencilBuffer = this._setupFramebufferDepthAttachments(bt, At, kt, mt), !et || et.is2DArray || et.is3D || Ot.framebufferTexture2D(Ot.FRAMEBUFFER, Ot.COLOR_ATTACHMENT0, Ot.TEXTURE_2D, et._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(Tt), ht.label = Rt ?? "RenderTargetWrapper", ht._framebuffer = rt, ht._generateDepthBuffer = At, ht._generateStencilBuffer = bt, ht.setTextures(et), Lt) {
        if (ht._samples = Lt.samples, Lt.samples > 1) {
          const tt = Lt._hardwareTexture.getMSAARenderBuffer(0);
          ht._MSAAFramebuffer = Ot.createFramebuffer(), this._bindUnboundFramebuffer(ht._MSAAFramebuffer), Ot.framebufferRenderbuffer(Ot.FRAMEBUFFER, Ot.COLOR_ATTACHMENT0, Ot.RENDERBUFFER, tt), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(ht, Gt);
      return ht
    }, At.ThinEngine.prototype._createDepthStencilTexture = function(tt, pt, ht) {
      const At = this._gl,
        bt = tt.layers || 0,
        Gt = tt.depth || 0;
      let et = At.TEXTURE_2D;
      0 !== bt ? et = At.TEXTURE_2D_ARRAY : 0 !== Gt && (et = At.TEXTURE_3D);
      const kt = new Lt.d(this, 12);
      if (kt.label = pt.label, !this._caps.depthTextureExtension) return Rt.c.Error("Depth texture is not supported by your browser or hardware."), kt;
      const mt = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...pt
      };
      if (this._bindTextureDirectly(et, kt, !0), this._setupDepthStencilTexture(kt, tt, 0 !== mt.comparisonFunction && mt.bilinearFiltering, mt.comparisonFunction, mt.samples), void 0 !== mt.depthTextureFormat) {
        if (15 !== mt.depthTextureFormat && 16 !== mt.depthTextureFormat && 17 !== mt.depthTextureFormat && 13 !== mt.depthTextureFormat && 14 !== mt.depthTextureFormat && 18 !== mt.depthTextureFormat) return Rt.c.Error(`Depth texture ${mt.depthTextureFormat} format is not supported.`), kt;
        kt.format = mt.depthTextureFormat
      } else kt.format = mt.generateStencil ? 13 : 16;
      const Tt = (0, Ut.b)(kt.format),
        Ot = this._getWebGLTextureTypeFromDepthTextureFormat(kt.format),
        rt = Tt ? At.DEPTH_STENCIL : At.DEPTH_COMPONENT,
        ft = this._getInternalFormatFromDepthTextureFormat(kt.format, !0, Tt);
      return kt.is2DArray ? At.texImage3D(et, 0, ft, kt.width, kt.height, bt, 0, rt, Ot, null) : kt.is3D ? At.texImage3D(et, 0, ft, kt.width, kt.height, Gt, 0, rt, Ot, null) : At.texImage2D(et, 0, ft, kt.width, kt.height, 0, rt, Ot, null), this._bindTextureDirectly(et, null), this._internalTexturesCache.push(kt), ht._depthStencilBuffer && (At.deleteRenderbuffer(ht._depthStencilBuffer), ht._depthStencilBuffer = null), this._bindUnboundFramebuffer(ht._MSAAFramebuffer ?? ht._framebuffer), ht._generateStencilBuffer = Tt, ht._depthStencilTextureWithStencil = Tt, ht._depthStencilBuffer = this._setupFramebufferDepthAttachments(ht._generateStencilBuffer, ht._generateDepthBuffer, ht.width, ht.height, ht.samples, kt.format), this._bindUnboundFramebuffer(null), kt
    }, At.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(tt, pt) {
      if (this.Mf < 2 || !tt) return 1;
      if (tt.samples === pt) return pt;
      const ht = this._gl;
      pt = Math.min(pt, this.getCaps().maxMSAASamples), tt._depthStencilBuffer && (ht.deleteRenderbuffer(tt._depthStencilBuffer), tt._depthStencilBuffer = null), tt._MSAAFramebuffer && (ht.deleteFramebuffer(tt._MSAAFramebuffer), tt._MSAAFramebuffer = null);
      const Lt = tt.texture?._hardwareTexture;
      if (Lt?.releaseMSAARenderBuffers(), tt.texture && pt > 1 && "function" === typeof ht.renderbufferStorageMultisample) {
        const Rt = ht.createFramebuffer();
        if (!Rt) throw new Error("Unable to create multi sampled framebuffer");
        tt._MSAAFramebuffer = Rt, this._bindUnboundFramebuffer(tt._MSAAFramebuffer);
        const At = this._createRenderBuffer(tt.texture.width, tt.texture.height, pt, -1, this._getRGBABufferInternalSizedFormat(tt.texture.type, tt.texture.format, tt.texture._useSRGBBuffer), ht.COLOR_ATTACHMENT0, !1);
        if (!At) throw new Error("Unable to create multi sampled framebuffer");
        Lt?.addMSAARenderBuffer(At)
      }
      this._bindUnboundFramebuffer(tt._MSAAFramebuffer ?? tt._framebuffer), tt.texture && (tt.texture.samples = pt), tt._samples = pt;
      const Rt = tt._depthStencilTexture ? tt._depthStencilTexture.format : void 0;
      return tt._depthStencilBuffer = this._setupFramebufferDepthAttachments(tt._generateStencilBuffer, tt._generateDepthBuffer, tt.width, tt.height, pt, Rt), this._bindUnboundFramebuffer(null), pt
    }, At.ThinEngine.prototype._setupDepthStencilTexture = function(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const At = pt.width ?? pt,
        bt = pt.height ?? pt,
        Ut = pt.layers || 0,
        Gt = pt.depth || 0;
      tt.baseWidth = At, tt.baseHeight = bt, tt.width = At, tt.height = bt, tt.is2DArray = Ut > 0, tt.depth = Ut || Gt, tt.isReady = !0, tt.samples = Rt, tt.generateMipMaps = !1, tt.samplingMode = ht ? 2 : 1, tt.type = 0, tt._comparisonFunction = Lt;
      const et = this._gl,
        kt = this._getTextureTarget(tt),
        mt = this._getSamplingParameters(tt.samplingMode, !1);
      et.texParameteri(kt, et.TEXTURE_MAG_FILTER, mt.mag), et.texParameteri(kt, et.TEXTURE_MIN_FILTER, mt.min), et.texParameteri(kt, et.TEXTURE_WRAP_S, et.CLAMP_TO_EDGE), et.texParameteri(kt, et.TEXTURE_WRAP_T, et.CLAMP_TO_EDGE), this.Mf > 1 && (0 === Lt ? (et.texParameteri(kt, et.TEXTURE_COMPARE_FUNC, 515), et.texParameteri(kt, et.TEXTURE_COMPARE_MODE, et.NONE)) : (et.texParameteri(kt, et.TEXTURE_COMPARE_FUNC, Lt), et.texParameteri(kt, et.TEXTURE_COMPARE_MODE, et.COMPARE_REF_TO_TEXTURE)))
    })
  },
  44670: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt.e
    });
    var Lt = ht(44677);
    (0, ht(44800).d)();
    var Rt = ht(44689);
    let At = !1;
    ! function() {
      if (At) return;
      At = !0;
      const tt = new WeakMap,
        pt = new WeakMap,
        ht = new WeakMap,
        Lt = new WeakMap;
      Rt.ThinEngine.prototype.getAlphaToCoverage = function() {
        return tt.get(this) ?? !1
      }, Rt.ThinEngine.prototype.setAlphaToCoverage = function(ht) {
        (tt.get(this) !== ht || this._gl && pt.get(this) !== this._gl) && (tt.set(this, ht), this._gl && (ht ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), pt.set(this, this._gl)))
      }, Object.defineProperty(Rt.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (Lt.get(this) !== this._gl && (ht.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), Lt.set(this, this._gl)), ht.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var bt = ht(44681),
      Ut = ht(42964),
      Gt = ht(44771);
    let et = !1;
    ! function() {
      function tt(tt, pt, ht, Lt) {
        let Rt, At = 1;
        1 === Lt ? Rt = new Float32Array(pt * ht * 4) : 2 === Lt ? (Rt = new Uint16Array(pt * ht * 4), At = 15360) : Rt = 7 === Lt ? new Uint32Array(pt * ht * 4) : new Uint8Array(pt * ht * 4);
        for (let bt = 0; bt < pt; bt++)
          for (let Lt = 0; Lt < ht; Lt++) {
            const ht = 3 * (Lt * pt + bt),
              Ut = 4 * (Lt * pt + bt);
            Rt[Ut + 0] = tt[ht + 0], Rt[Ut + 1] = tt[ht + 1], Rt[Ut + 2] = tt[ht + 2], Rt[Ut + 3] = At
          }
        return Rt
      }

      function pt(tt) {
        return function(pt, ht, Lt, Rt, At, Ut, Gt, et) {
          let kt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            mt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const Tt = tt ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            Ot = tt ? 10 : 11,
            rt = new bt.d(this, Ot);
          rt.baseWidth = ht, rt.baseHeight = Lt, rt.baseDepth = Rt, rt.width = ht, rt.height = Lt, rt.depth = Rt, rt.format = At, rt.type = mt, rt.generateMipMaps = Ut, rt.samplingMode = et, tt ? rt.is3D = !0 : rt.is2DArray = !0, this._doNotHandleContextLost || (rt._bufferView = pt), tt ? this.updateRawTexture3D(rt, pt, At, Gt, kt, mt) : this.updateRawTexture2DArray(rt, pt, At, Gt, kt, mt), this._bindTextureDirectly(Tt, rt, !0);
          const ft = this._getSamplingParameters(et, Ut);
          return this._gl.texParameteri(Tt, this._gl.TEXTURE_MAG_FILTER, ft.mag), this._gl.texParameteri(Tt, this._gl.TEXTURE_MIN_FILTER, ft.min), Ut && this._gl.generateMipmap(Tt), this._bindTextureDirectly(Tt, null), this._internalTexturesCache.push(rt), rt
        }
      }

      function ht(tt) {
        return function(pt, ht, Lt, Rt) {
          let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Ut = tt ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            Gt = this._getWebGLTextureType(bt),
            et = this._getInternalFormat(Lt),
            kt = this._getRGBABufferInternalSizedFormat(bt, Lt);
          this._bindTextureDirectly(Ut, pt, !0), this._unpackFlipY(void 0 === Rt || !!Rt), this._doNotHandleContextLost || (pt._bufferView = ht, pt.format = Lt, pt.invertY = Rt, pt._compression = At), pt.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), At && ht ? this._gl.compressedTexImage3D(Ut, 0, this.getCaps().s3tc[At], pt.width, pt.height, pt.depth, 0, ht) : this._gl.texImage3D(Ut, 0, kt, pt.width, pt.height, pt.depth, 0, et, Gt, ht), pt.generateMipMaps && this._gl.generateMipmap(Ut), this._bindTextureDirectly(Ut, null), pt.isReady = !0
        }
      }
      et || (et = !0, Rt.ThinEngine.prototype.updateRawTexture = function(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!tt) return;
        const Ut = this._getRGBABufferInternalSizedFormat(At, ht, bt),
          Gt = this._getInternalFormat(ht),
          et = this._getWebGLTextureType(At);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, tt, !0), this._unpackFlipY(void 0 === Lt || !!Lt), this._doNotHandleContextLost || (tt._bufferView = pt, tt.format = ht, tt.type = At, tt.invertY = Lt, tt._compression = Rt), tt.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Rt && pt ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[Rt], tt.width, tt.height, 0, pt) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, Ut, tt.width, tt.height, 0, Gt, et, pt), tt.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), tt.isReady = !0
      }, Rt.ThinEngine.prototype.createRawTexture = function(tt, pt, ht, Lt, Rt, At, Ut) {
        let Gt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          et = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          kt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const mt = new bt.d(this, 3);
        mt.baseWidth = pt, mt.baseHeight = ht, mt.width = pt, mt.height = ht, mt.format = Lt, mt.generateMipMaps = Rt, mt.samplingMode = Ut, mt.invertY = At, mt._compression = Gt, mt.type = et, mt._useSRGBBuffer = this._getUseSRGBBuffer(kt, !Rt), this._doNotHandleContextLost || (mt._bufferView = tt), this.updateRawTexture(mt, tt, Lt, At, Gt, et, mt._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, mt, !0);
        const Tt = this._getSamplingParameters(Ut, Rt);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, Tt.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, Tt.min), Rt && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(mt), mt
      }, Rt.ThinEngine.prototype.createRawCubeTexture = function(tt, pt, ht, Lt, Rt, At, et) {
        let kt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const mt = this._gl,
          Tt = new bt.d(this, 8);
        Tt.isCube = !0, Tt.format = ht, Tt.type = Lt, this._doNotHandleContextLost || (Tt._bufferViewArray = tt);
        const Ot = this._getWebGLTextureType(Lt);
        let rt = this._getInternalFormat(ht);
        rt === mt.RGB && (rt = mt.RGBA), Ot !== mt.FLOAT || this._caps.textureFloatLinearFiltering ? Ot !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? Ot !== mt.FLOAT || this._caps.textureFloatRender ? Ot !== mt.HALF_FLOAT || this._caps.colorBufferFloat || (Rt = !1, Ut.c.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (Rt = !1, Ut.c.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (Rt = !1, et = 1, Ut.c.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (Rt = !1, et = 1, Ut.c.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const ft = pt,
          Kt = ft;
        Tt.width = ft, Tt.height = Kt, Tt.invertY = At, Tt._compression = kt;
        if (!this.needPOTTextures || (0, Gt.j)(Tt.width) && (0, Gt.j)(Tt.height) || (Rt = !1), tt) this.updateRawCubeTexture(Tt, tt, ht, Lt, At, kt);
        else {
          const tt = this._getRGBABufferInternalSizedFormat(Lt),
            pt = 0;
          this._bindTextureDirectly(mt.TEXTURE_CUBE_MAP, Tt, !0);
          for (let ht = 0; ht < 6; ht++) kt ? mt.compressedTexImage2D(mt.TEXTURE_CUBE_MAP_POSITIVE_X + ht, pt, this.getCaps().s3tc[kt], Tt.width, Tt.height, 0, void 0) : mt.texImage2D(mt.TEXTURE_CUBE_MAP_POSITIVE_X + ht, pt, tt, Tt.width, Tt.height, 0, rt, Ot, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, Tt, !0), tt && Rt && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const it = this._getSamplingParameters(et, Rt);
        return mt.texParameteri(mt.TEXTURE_CUBE_MAP, mt.TEXTURE_MAG_FILTER, it.mag), mt.texParameteri(mt.TEXTURE_CUBE_MAP, mt.TEXTURE_MIN_FILTER, it.min), mt.texParameteri(mt.TEXTURE_CUBE_MAP, mt.TEXTURE_WRAP_S, mt.CLAMP_TO_EDGE), mt.texParameteri(mt.TEXTURE_CUBE_MAP, mt.TEXTURE_WRAP_T, mt.CLAMP_TO_EDGE), this._bindTextureDirectly(mt.TEXTURE_CUBE_MAP, null), Tt.generateMipMaps = Rt, Tt.samplingMode = et, Tt.isReady = !0, Tt
      }, Rt.ThinEngine.prototype.updateRawCubeTexture = function(pt, ht, Lt, Rt, At) {
        let bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ut = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        pt._bufferViewArray = ht, pt.format = Lt, pt.type = Rt, pt.invertY = At, pt._compression = bt;
        const et = this._gl,
          kt = this._getWebGLTextureType(Rt);
        let mt = this._getInternalFormat(Lt);
        const Tt = this._getRGBABufferInternalSizedFormat(Rt);
        let Ot = !1;
        mt === et.RGB && (mt = et.RGBA, Ot = !0), this._bindTextureDirectly(et.TEXTURE_CUBE_MAP, pt, !0), this._unpackFlipY(void 0 === At || !!At), pt.width % 4 !== 0 && et.pixelStorei(et.UNPACK_ALIGNMENT, 1);
        for (let Gt = 0; Gt < 6; Gt++) {
          let Lt = ht[Gt];
          bt ? et.compressedTexImage2D(et.TEXTURE_CUBE_MAP_POSITIVE_X + Gt, Ut, this.getCaps().s3tc[bt], pt.width, pt.height, 0, Lt) : (Ot && (Lt = tt(Lt, pt.width, pt.height, Rt)), et.texImage2D(et.TEXTURE_CUBE_MAP_POSITIVE_X + Gt, Ut, Tt, pt.width, pt.height, 0, mt, kt, Lt))
        }(!this.needPOTTextures || (0, Gt.j)(pt.width) && (0, Gt.j)(pt.height)) && pt.generateMipMaps && 0 === Ut && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), pt.isReady = !0
      }, Rt.ThinEngine.prototype.createRawCubeTextureFromUrl = function(pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        let et = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          kt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          mt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          Tt = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Ot = this._gl,
          rt = this.createRawCubeTexture(null, Lt, Rt, At, !bt, Tt, mt, null);
        ht?.addPendingData(rt), rt.url = pt, rt.isReady = !1, this._internalTexturesCache.push(rt);
        const ft = (tt, pt) => {
            ht?.removePendingData(rt), kt && kt(tt ? tt.status + " " + tt.statusText : "Failed to parse texture data", pt)
          },
          Kt = async pt => {
            if (!rt._hardwareTexture) return;
            const Lt = Ut(pt);
            if (!Lt) return;
            const bt = Lt instanceof Promise ? await Lt : Lt,
              kt = rt.width;
            if (Gt) {
              const pt = this._getWebGLTextureType(At);
              let ht = this._getInternalFormat(Rt);
              const Lt = this._getRGBABufferInternalSizedFormat(At);
              let Ut = !1;
              ht === Ot.RGB && (ht = Ot.RGBA, Ut = !0), this._bindTextureDirectly(Ot.TEXTURE_CUBE_MAP, rt, !0), this._unpackFlipY(!1);
              const et = Gt(bt);
              for (let Rt = 0; Rt < et.length; Rt++) {
                const bt = kt >> Rt;
                for (let Gt = 0; Gt < 6; Gt++) {
                  let kt = et[Rt][Gt];
                  Ut && (kt = tt(kt, bt, bt, At)), Ot.texImage2D(Gt, Rt, Lt, bt, bt, 0, ht, pt, kt)
                }
              }
              this._bindTextureDirectly(Ot.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(rt, bt, Rt, At, Tt);
            rt.isReady = !0, ht?.removePendingData(rt), rt.onLoadedObservable.notifyObservers(rt), rt.onLoadedObservable.clear(), et && et()
          };
        return this._loadFile(pt, (tt => {
          Kt(tt).catch((tt => {
            ft(void 0, tt)
          }))
        }), void 0, ht?.offlineProvider, !0, ft), rt
      }, Rt.ThinEngine.prototype.createRawTexture2DArray = pt(!1), Rt.ThinEngine.prototype.createRawTexture3D = pt(!0), Rt.ThinEngine.prototype.updateRawTexture2DArray = ht(!1), Rt.ThinEngine.prototype.updateRawTexture3D = ht(!0))
    }();
    var kt = ht(44714);
    let mt = !1;
    mt || (mt = !0, Rt.ThinEngine.prototype._readTexturePixelsSync = function(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Gt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        et = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const mt = this._gl;
      if (!mt) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const tt = mt.createFramebuffer();
        if (!tt) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = tt
      }
      mt.bindFramebuffer(mt.FRAMEBUFFER, this._dummyFramebuffer), Lt > -1 && (tt.is2DArray || tt.is3D) ? mt.framebufferTextureLayer(mt.FRAMEBUFFER, mt.COLOR_ATTACHMENT0, tt._hardwareTexture?.underlyingResource, Rt, Lt) : Lt > -1 ? mt.framebufferTexture2D(mt.FRAMEBUFFER, mt.COLOR_ATTACHMENT0, mt.TEXTURE_CUBE_MAP_POSITIVE_X + Lt, tt._hardwareTexture?.underlyingResource, Rt) : mt.framebufferTexture2D(mt.FRAMEBUFFER, mt.COLOR_ATTACHMENT0, mt.TEXTURE_2D, tt._hardwareTexture?.underlyingResource, Rt);
      let Tt = void 0 !== tt.type ? this._getWebGLTextureType(tt.type) : mt.UNSIGNED_BYTE;
      return Ut ? At || (At = (0, kt.k)(tt.type, 4 * pt * ht)) : Tt === mt.UNSIGNED_BYTE ? (At || (At = new Uint8Array(4 * pt * ht)), Tt = mt.UNSIGNED_BYTE) : (At || (At = new Float32Array(4 * pt * ht)), Tt = mt.FLOAT), bt && this.flushFramebuffer(), mt.readPixels(Gt, et, pt, ht, mt.RGBA, Tt, At), mt.bindFramebuffer(mt.FRAMEBUFFER, this._currentFramebuffer), At
    }, Rt.ThinEngine.prototype._readTexturePixels = function(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Gt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        et = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et))
    }), (0, ht(44804).c)();
    let Tt = !1;
    Tt || (Tt = !0, Rt.ThinEngine.prototype._createDepthStencilCubeTexture = function(tt, pt) {
      const ht = new bt.d(this, 12);
      if (ht.isCube = !0, 1 === this.Mf) return Ut.c.Error("Depth cube texture is not supported by WebGL 1."), ht;
      const Lt = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...pt
        },
        Rt = this._gl;
      this._bindTextureDirectly(Rt.TEXTURE_CUBE_MAP, ht, !0), this._setupDepthStencilTexture(ht, tt, Lt.bilinearFiltering, Lt.comparisonFunction);
      for (let At = 0; At < 6; At++) Lt.generateStencil ? Rt.texImage2D(Rt.TEXTURE_CUBE_MAP_POSITIVE_X + At, 0, Rt.DEPTH24_STENCIL8, tt, tt, 0, Rt.DEPTH_STENCIL, Rt.UNSIGNED_INT_24_8, null) : Rt.texImage2D(Rt.TEXTURE_CUBE_MAP_POSITIVE_X + At, 0, Rt.DEPTH_COMPONENT24, tt, tt, 0, Rt.DEPTH_COMPONENT, Rt.UNSIGNED_INT, null);
      return this._bindTextureDirectly(Rt.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(ht), ht
    }, Rt.ThinEngine.prototype._setCubeMapTextureParams = function(tt, pt, ht) {
      const Lt = this._gl;
      Lt.texParameteri(Lt.TEXTURE_CUBE_MAP, Lt.TEXTURE_MAG_FILTER, Lt.LINEAR), Lt.texParameteri(Lt.TEXTURE_CUBE_MAP, Lt.TEXTURE_MIN_FILTER, pt ? Lt.LINEAR_MIPMAP_LINEAR : Lt.LINEAR), Lt.texParameteri(Lt.TEXTURE_CUBE_MAP, Lt.TEXTURE_WRAP_S, Lt.CLAMP_TO_EDGE), Lt.texParameteri(Lt.TEXTURE_CUBE_MAP, Lt.TEXTURE_WRAP_T, Lt.CLAMP_TO_EDGE), tt.samplingMode = pt ? 3 : 2, pt && this.getCaps().textureMaxLevel && void 0 !== ht && ht > 0 && (Lt.texParameteri(Lt.TEXTURE_CUBE_MAP, Lt.TEXTURE_MAX_LEVEL, ht), tt._maxLodLevel = ht), this._bindTextureDirectly(Lt.TEXTURE_CUBE_MAP, null)
    }, Rt.ThinEngine.prototype.createCubeTexture = function(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        bt = arguments.length > 6 ? arguments[6] : void 0,
        et = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        kt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        mt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        Tt = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        Ot = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        rt = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        ft = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const Kt = this._gl;
      return this.createCubeTextureBase(tt, pt, ht, !!Lt, Rt, At, bt, et, kt, mt, Tt, Ot, (tt => this._bindTextureDirectly(Kt.TEXTURE_CUBE_MAP, tt, !0)), ((tt, pt) => {
        const ht = this.needPOTTextures ? (0, Gt.f)(pt[0].width, this._caps.maxCubemapTextureSize) : pt[0].width,
          At = ht,
          et = [Kt.TEXTURE_CUBE_MAP_POSITIVE_X, Kt.TEXTURE_CUBE_MAP_POSITIVE_Y, Kt.TEXTURE_CUBE_MAP_POSITIVE_Z, Kt.TEXTURE_CUBE_MAP_NEGATIVE_X, Kt.TEXTURE_CUBE_MAP_NEGATIVE_Y, Kt.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(Kt.TEXTURE_CUBE_MAP, tt, !0), this._unpackFlipY(!1);
        const kt = bt ? this._getInternalFormat(bt, tt._useSRGBBuffer) : tt._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : Kt.RGBA;
        let mt = bt ? this._getInternalFormat(bt) : Kt.RGBA;
        tt._useSRGBBuffer && 1 === this.Mf && (mt = kt);
        for (let Lt = 0; Lt < et.length; Lt++)
          if (pt[Lt].width !== ht || pt[Lt].height !== At) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Ut.c.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = ht, this._workingCanvas.height = At, this._workingContext.drawImage(pt[Lt], 0, 0, pt[Lt].width, pt[Lt].height, 0, 0, ht, At), Kt.texImage2D(et[Lt], 0, kt, mt, Kt.UNSIGNED_BYTE, this._workingCanvas)
          } else Kt.texImage2D(et[Lt], 0, kt, mt, Kt.UNSIGNED_BYTE, pt[Lt]);
        Lt || Kt.generateMipmap(Kt.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(tt, !Lt), tt.width = ht, tt.height = At, tt.isReady = !0, bt && (tt.format = bt), tt.onLoadedObservable.notifyObservers(tt), tt.onLoadedObservable.clear(), Rt && Rt()
      }), !!rt, ft)
    }, Rt.ThinEngine.prototype.generateMipMapsForCubemap = function(tt) {
      let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (tt.generateMipMaps) {
        const ht = this._gl;
        this._bindTextureDirectly(ht.TEXTURE_CUBE_MAP, tt, !0), ht.generateMipmap(ht.TEXTURE_CUBE_MAP), pt && this._bindTextureDirectly(ht.TEXTURE_CUBE_MAP, null)
      }
    });
    ht(44809);
    let Ot = !1;
    Ot || (Ot = !0, Rt.ThinEngine.prototype.setDepthStencilTexture = function(tt, pt, ht, Lt) {
      void 0 !== tt && (pt && (this._boundUniforms[tt] = pt), ht && ht.depthStencilTexture ? this._setTexture(tt, ht, !1, !0, Lt) : this._setTexture(tt, null, void 0, void 0, Lt))
    });
    let rt = !1;
    rt || (rt = !0, Rt.ThinEngine.prototype.createRenderTargetCubeTexture = function(tt, pt) {
      const ht = this._createHardwareRenderTargetWrapper(!1, !0, tt),
        Lt = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...pt
        };
      Lt.generateStencilBuffer = Lt.generateDepthBuffer && Lt.generateStencilBuffer, (1 !== Lt.type || this._caps.textureFloatLinearFiltering) && (2 !== Lt.type || this._caps.textureHalfFloatLinearFiltering) || (Lt.samplingMode = 1);
      const Rt = this._gl,
        At = new bt.d(this, 5);
      this._bindTextureDirectly(Rt.TEXTURE_CUBE_MAP, At, !0);
      const Gt = this._getSamplingParameters(Lt.samplingMode, Lt.generateMipMaps);
      1 !== Lt.type || this._caps.textureFloat || (Lt.type = 0, Ut.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), Rt.texParameteri(Rt.TEXTURE_CUBE_MAP, Rt.TEXTURE_MAG_FILTER, Gt.mag), Rt.texParameteri(Rt.TEXTURE_CUBE_MAP, Rt.TEXTURE_MIN_FILTER, Gt.min), Rt.texParameteri(Rt.TEXTURE_CUBE_MAP, Rt.TEXTURE_WRAP_S, Rt.CLAMP_TO_EDGE), Rt.texParameteri(Rt.TEXTURE_CUBE_MAP, Rt.TEXTURE_WRAP_T, Rt.CLAMP_TO_EDGE);
      for (let bt = 0; bt < 6; bt++) Rt.texImage2D(Rt.TEXTURE_CUBE_MAP_POSITIVE_X + bt, 0, this._getRGBABufferInternalSizedFormat(Lt.type, Lt.format), tt, tt, 0, this._getInternalFormat(Lt.format), this._getWebGLTextureType(Lt.type), null);
      const et = Rt.createFramebuffer();
      return this._bindUnboundFramebuffer(et), ht._depthStencilBuffer = this._setupFramebufferDepthAttachments(Lt.generateStencilBuffer, Lt.generateDepthBuffer, tt, tt), Lt.generateMipMaps && Rt.generateMipmap(Rt.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Rt.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), ht._framebuffer = et, ht._generateDepthBuffer = Lt.generateDepthBuffer, ht._generateStencilBuffer = Lt.generateStencilBuffer, At.width = tt, At.height = tt, At.isReady = !0, At.isCube = !0, At.samples = 1, At.generateMipMaps = Lt.generateMipMaps, At.samplingMode = Lt.samplingMode, At.type = Lt.type, At.format = Lt.format, this._internalTexturesCache.push(At), ht.setTextures(At), ht
    });
    var ft = ht(44818),
      Kt = ht(44821);
    let it = !1;
    it || (it = !0, Rt.ThinEngine.prototype.createPrefilteredCubeTexture = function(tt, pt, Lt, Rt) {
      let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        et = arguments.length > 6 ? arguments[6] : void 0,
        kt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        mt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        Tt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(tt, pt, null, !1, (async tt => {
        if (!tt) return void(At && At(null));
        const Gt = tt.texture;
        if (mt ? tt.info.sphericalPolynomial && (Gt._sphericalPolynomial = tt.info.sphericalPolynomial) : Gt._sphericalPolynomial = Gt._sphericalPolynomial ?? new ft.f, Gt._source = 9, this.getCaps().textureLOD) return void(At && At(Gt));
        const et = this._gl,
          kt = tt.width;
        if (!kt) return;
        const {
          DDSTools: Tt
        } = await ht.e(672).then((() => ht(57934))), Ot = [];
        for (let ht = 0; ht < 3; ht++) {
          const At = 1 - ht / 2,
            mt = Rt,
            rt = Math.log2(kt) * Lt + Rt,
            ft = mt + (rt - mt) * At,
            it = Math.round(Math.min(Math.max(ft, 0), rt)),
            qt = new bt.d(this, 2);
          if (qt.type = Gt.type, qt.format = Gt.format, qt.width = Math.pow(2, Math.max(Math.log2(kt) - it, 0)), qt.height = qt.width, qt.isCube = !0, qt._cachedWrapU = 0, qt._cachedWrapV = 0, this._bindTextureDirectly(et.TEXTURE_CUBE_MAP, qt, !0), qt.samplingMode = 2, et.texParameteri(et.TEXTURE_CUBE_MAP, et.TEXTURE_MAG_FILTER, et.LINEAR), et.texParameteri(et.TEXTURE_CUBE_MAP, et.TEXTURE_MIN_FILTER, et.LINEAR), et.texParameteri(et.TEXTURE_CUBE_MAP, et.TEXTURE_WRAP_S, et.CLAMP_TO_EDGE), et.texParameteri(et.TEXTURE_CUBE_MAP, et.TEXTURE_WRAP_T, et.CLAMP_TO_EDGE), tt.isDDS) {
            const pt = tt.info,
              ht = tt.data;
            this._unpackFlipY(pt.isCompressed), Tt.UploadDDSLevels(this, qt, ht, pt, !0, 6, it)
          } else Ut.c.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(et.TEXTURE_CUBE_MAP, null);
          const ot = new Kt.c(pt);
          ot._isCube = !0, ot._texture = qt, qt.isReady = !0, Ot.push(ot)
        }
        Gt._lodTextureHigh = Ot[2], Gt._lodTextureMid = Ot[1], Gt._lodTextureLow = Ot[0], At && At(Gt)
      }), Gt, et, kt, mt, Lt, Rt, null, void 0, !1, Tt)
    });
    var qt = ht(44762);
    let ot = !1;
    ot || (ot = !0, Rt.ThinEngine.prototype.createUniformBuffer = function(tt, pt) {
      const ht = this._gl.createBuffer();
      if (!ht) throw new Error("Unable to create uniform buffer");
      const Lt = new qt.c(ht);
      return this.bindUniformBuffer(Lt), tt instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, tt, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(tt), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), Lt.references = 1, Lt
    }, Rt.ThinEngine.prototype.createDynamicUniformBuffer = function(tt, pt) {
      const ht = this._gl.createBuffer();
      if (!ht) throw new Error("Unable to create dynamic uniform buffer");
      const Lt = new qt.c(ht);
      return this.bindUniformBuffer(Lt), tt instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, tt, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(tt), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), Lt.references = 1, Lt
    }, Rt.ThinEngine.prototype.updateUniformBuffer = function(tt, pt, ht, Lt) {
      this.bindUniformBuffer(tt), void 0 === ht && (ht = 0), void 0 === Lt ? pt instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, ht, pt) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, ht, new Float32Array(pt)) : pt instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, pt.subarray(ht, ht + Lt)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(pt).subarray(ht, ht + Lt)), this.bindUniformBuffer(null)
    }, Rt.ThinEngine.prototype.bindUniformBuffer = function(tt) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, tt ? tt.underlyingResource : null)
    }, Rt.ThinEngine.prototype.bindUniformBufferBase = function(tt, pt, ht) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, pt, tt ? tt.underlyingResource : null)
    }, Rt.ThinEngine.prototype.bindUniformBlock = function(tt, pt, ht) {
      const Lt = tt.program,
        Rt = this._gl.getUniformBlockIndex(Lt, pt);
      4294967295 !== Rt && this._gl.uniformBlockBinding(Lt, Rt, ht)
    });
    var It = ht(44708),
      Qt = ht(44738);
    let Yt = !1;
    Yt || (Yt = !0, Qt.b.prototype.displayLoadingUI = function() {
      if (!(0, It.l)()) return;
      const tt = this.loadingScreen;
      tt && tt.displayLoadingUI()
    }, Qt.b.prototype.hideLoadingUI = function() {
      if (!(0, It.l)()) return;
      const tt = this._loadingScreen;
      tt && tt.hideLoadingUI()
    }, Object.defineProperty(Qt.b.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = Qt.b.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(tt) {
        this._loadingScreen = tt
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(Qt.b.prototype, "loadingUIText", {
      set: function(tt) {
        this.loadingScreen.loadingUIText = tt
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(Qt.b.prototype, "loadingUIBackgroundColor", {
      set: function(tt) {
        this.loadingScreen.loadingUIBackgroundColor = tt
      },
      enumerable: !0,
      configurable: !0
    })), (0, ht(44791).b)();
    let Bt = !1;
    Bt || (Bt = !0, Qt.b.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, Qt.b.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, Qt.b.prototype.setDepthFunction = function(tt) {
      this._depthCullingState.depthFunc = tt
    }, Qt.b.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, Qt.b.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, Qt.b.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, Qt.b.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, Qt.b.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, Qt.b.prototype.setDepthWrite = function(tt) {
      this._depthCullingState.depthMask = tt
    }, Qt.b.prototype.setAlphaConstants = function(tt, pt, ht, Lt) {
      this._alphaState.setAlphaBlendConstants(tt, pt, ht, Lt)
    }, Qt.b.prototype.getAlphaMode = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[tt]
    }, Qt.b.prototype.getAlphaEquation = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[tt]
    });
    let Dt = !1;
    Dt || (Dt = !0, Qt.b.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, Qt.b.prototype.setStencilBuffer = function(tt) {
      this._stencilState.stencilTest = tt
    }, Qt.b.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, Qt.b.prototype.setStencilMask = function(tt) {
      this._stencilState.stencilMask = tt
    }, Qt.b.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, Qt.b.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, Qt.b.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, Qt.b.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, Qt.b.prototype.setStencilFunction = function(tt) {
      this._stencilState.stencilFunc = tt
    }, Qt.b.prototype.setStencilBackFunction = function(tt) {
      this._stencilState.stencilBackFunc = tt
    }, Qt.b.prototype.setStencilFunctionReference = function(tt) {
      this._stencilState.stencilFuncRef = tt
    }, Qt.b.prototype.setStencilFunctionMask = function(tt) {
      this._stencilState.stencilFuncMask = tt
    }, Qt.b.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, Qt.b.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, Qt.b.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, Qt.b.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, Qt.b.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, Qt.b.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, Qt.b.prototype.setStencilOperationFail = function(tt) {
      this._stencilState.stencilOpStencilFail = tt
    }, Qt.b.prototype.setStencilBackOperationFail = function(tt) {
      this._stencilState.stencilBackOpStencilFail = tt
    }, Qt.b.prototype.setStencilOperationDepthFail = function(tt) {
      this._stencilState.stencilOpDepthFail = tt
    }, Qt.b.prototype.setStencilBackOperationDepthFail = function(tt) {
      this._stencilState.stencilBackOpDepthFail = tt
    }, Qt.b.prototype.setStencilOperationPass = function(tt) {
      this._stencilState.stencilOpStencilDepthPass = tt
    }, Qt.b.prototype.setStencilBackOperationPass = function(tt) {
      this._stencilState.stencilBackOpStencilDepthPass = tt
    }, Qt.b.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, Qt.b.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    ht(44866);
    let Mt = !1;
    Mt || (Mt = !0, Qt.b.prototype.createDepthStencilTexture = function(tt, pt, ht) {
      if (pt.isCube) {
        const ht = tt.width || tt;
        return this._createDepthStencilCubeTexture(ht, pt)
      }
      return this._createDepthStencilTexture(tt, pt, ht)
    });
    ht(44868), ht(44909);
    let Ct = !1;
    Ct || (Ct = !0, Rt.ThinEngine.prototype.enableScissor = function(tt, pt, ht, Lt) {
      const Rt = this._gl;
      Rt.enable(Rt.SCISSOR_TEST), Rt.scissor(tt, pt, ht, Lt)
    }, Rt.ThinEngine.prototype.disableScissor = function() {
      const tt = this._gl;
      tt.disable(tt.SCISSOR_TEST)
    })
  },
  44677: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Qt
    });
    var Lt = ht(44681),
      Rt = ht(41251),
      At = ht(44689),
      bt = ht(44747);
    class Ut {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new Gt(tt)
      }
      sampleFrame() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.b.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const pt = tt - this._lastFrameTimeMs;
            this._rollingFrameTime.add(pt)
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
    class Gt {
      constructor(tt) {
        this._samples = new Array(tt), this.reset()
      }
      add(tt) {
        let pt;
        if (this.isSaturated()) {
          const tt = this._samples[this._pos];
          pt = tt - this.average, this.average -= pt / (this._sampleCount - 1), this._m2 -= pt * (tt - this.average)
        } else this._sampleCount++;
        pt = tt - this.average, this.average += pt / this._sampleCount, this._m2 += pt * (tt - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = tt, this._pos++, this._pos %= this._samples.length
      }
      history(tt) {
        if (tt >= this._sampleCount || tt >= this._samples.length) return 0;
        const pt = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(pt - tt)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(tt) {
        const pt = this._samples.length;
        return (tt % pt + pt) % pt
      }
    }
    var et = ht(44762),
      kt = ht(42964),
      mt = ht(44773),
      Tt = ht(44738),
      Ot = ht(44708);

    function rt(tt) {
      const pt = function(tt) {
        if (!(0, Ot.g)() || !document.body) return null;
        const pt = document.createElement("span");
        pt.textContent = "Hg", pt.style.font = tt;
        const ht = document.createElement("div");
        ht.style.display = "inline-block", ht.style.width = "1px", ht.style.height = "0px", ht.style.verticalAlign = "bottom";
        const Lt = document.createElement("div");
        let Rt, At;
        Lt.style.whiteSpace = "nowrap", Lt.appendChild(pt), Lt.appendChild(ht), document.body.appendChild(Lt);
        try {
          At = ht.getBoundingClientRect().top - pt.getBoundingClientRect().top, ht.style.verticalAlign = "baseline", Rt = ht.getBoundingClientRect().top - pt.getBoundingClientRect().top
        } finally {
          document.body.removeChild(Lt)
        }
        const bt = {
          ascent: Rt,
          height: At,
          descent: At - Rt
        };
        return ft(bt) ? bt : null
      }(tt);
      if (pt) return pt;
      const ht = function(tt) {
        let pt = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? pt = new OffscreenCanvas(64, 64) : (0, Ot.g)() && "function" === typeof document.createElement && (pt = document.createElement("canvas"), pt.width = 64, pt.height = 64);
          const ht = pt?.getContext("2d");
          if (!ht) return null;
          ht.font = tt;
          const Lt = ht.measureText("Hg"),
            Rt = Number(Lt.actualBoundingBoxAscent ?? Lt.fontBoundingBoxAscent),
            At = Number(Lt.actualBoundingBoxDescent ?? Lt.fontBoundingBoxDescent),
            bt = {
              ascent: Rt,
              height: Rt + At,
              descent: At
            };
          return ft(bt) ? bt : null
        } catch {
          return null
        } finally {
          const tt = pt;
          "function" === typeof tt?.dispose && tt.dispose()
        }
      }(tt);
      return ht || function(tt) {
        const pt = Math.max(1, function(tt) {
            const pt = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(tt || ""));
            return pt ? Number(pt[1]) : 16
          }(tt)),
          ht = .8 * pt,
          Lt = .2 * pt;
        return {
          ascent: ht,
          height: ht + Lt,
          descent: Lt
        }
      }(tt)
    }

    function ft(tt) {
      return Number.isFinite(tt.ascent) && Number.isFinite(tt.height) && Number.isFinite(tt.descent) && tt.height > 0
    }

    function Kt(tt) {
      if (tt.requestPointerLock) {
        const pt = tt.requestPointerLock();
        pt instanceof Promise ? pt.then((() => {
          tt.focus()
        })).catch((() => {})) : tt.focus()
      }
    }
    var it = ht(44788),
      qt = ht(44734),
      ot = ht(44791),
      It = ht(44798);
    class Qt extends At.ThinEngine {
      static get NpmPackage() {
        return Tt.b.NpmPackage
      }
      static get Version() {
        return Tt.b.Version
      }
      static get Instances() {
        return Rt.d.Instances
      }
      static get LastCreatedEngine() {
        return Rt.d.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return Rt.d.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(tt) {
        return Tt.b.DefaultLoadingScreenFactory(tt)
      }
      get _supportsHardwareTextureRescaling() {
        return !!Qt._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, ot.b)(), (0, It.d)(), super(tt, pt, ht, Lt), this._performanceMonitor = new Ut, this._drawCalls = new it.b, tt && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(tt) {
        super._sharedInit(tt),
          function(tt, pt, ht) {
            tt._onCanvasFocus = () => {
              tt.onCanvasFocusObservable.notifyObservers(tt)
            }, tt._onCanvasBlur = () => {
              tt.onCanvasBlurObservable.notifyObservers(tt)
            }, tt._onCanvasContextMenu = pt => {
              tt.disableContextMenu && pt.preventDefault()
            }, pt.addEventListener("focus", tt._onCanvasFocus), pt.addEventListener("blur", tt._onCanvasBlur), pt.addEventListener("contextmenu", tt._onCanvasContextMenu), tt._onBlur = () => {
              tt.disablePerformanceMonitorInBackground && tt.performanceMonitor.disable(), tt._windowIsBackground = !0
            }, tt._onFocus = () => {
              tt.disablePerformanceMonitorInBackground && tt.performanceMonitor.enable(), tt._windowIsBackground = !1
            }, tt._onCanvasPointerOut = ht => {
              document.elementFromPoint(ht.clientX, ht.clientY) !== pt && tt.onCanvasPointerOutObservable.notifyObservers(ht)
            };
            const Lt = tt.getHostWindow();
            Lt && "function" === typeof Lt.addEventListener && (Lt.addEventListener("blur", tt._onBlur), Lt.addEventListener("focus", tt._onFocus)), pt.addEventListener("pointerout", tt._onCanvasPointerOut), ht.doNotHandleTouchAction || function(tt) {
              tt && tt.setAttribute && (tt.setAttribute("touch-action", "none"), tt.style.touchAction = "none", tt.style.webkitTapHighlightColor = "transparent")
            }(pt), !Tt.b.audioEngine && ht.audioEngine && Tt.b.AudioEngineFactory && (Tt.b.audioEngine = Tt.b.AudioEngineFactory(tt.getRenderingCanvas(), tt.getAudioContext(), tt.getAudioDestination())), (0, Ot.g)() && (tt._onFullscreenChange = () => {
              tt.isFullscreen = !!document.fullscreenElement, tt.isFullscreen && tt._pointerLockRequested && pt && Kt(pt)
            }, document.addEventListener("fullscreenchange", tt._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", tt._onFullscreenChange, !1), tt._onPointerLockChange = () => {
              tt.isPointerLock = document.pointerLockElement === pt
            }, document.addEventListener("pointerlockchange", tt._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", tt._onPointerLockChange, !1)), tt.enableOfflineSupport = void 0 !== Tt.b.OfflineProviderFactory, tt._deterministicLockstep = !!ht.deterministicLockstep, tt._lockstepMaxSteps = ht.lockstepMaxSteps || 0, tt._timeStep = ht.timeStep || 1 / 60
          }(this, tt, this._creationOptions)
      }
      resizeImageBitmap(tt, pt, ht) {
        return function(tt, pt, ht, Lt) {
          const Rt = tt.createCanvas(ht, Lt).getContext("2d");
          if (!Rt) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return Rt.drawImage(pt, 0, 0), Rt.getImageData(0, 0, ht, Lt).data
        }(this, tt, pt, ht)
      }
      async _createImageBitmapFromSource(tt, pt) {
        return await async function(tt, pt, ht) {
          return await new Promise(((Lt, Rt) => {
            const At = new Image;
            At.onload = () => {
              At.decode().then((() => {
                tt.createImageBitmap(At, ht).then((tt => {
                  Lt(tt)
                }))
              }))
            }, At.onerror = () => {
              Rt(`Error loading image ${At.src}`)
            }, At.src = pt
          }))
        }(this, tt, pt)
      }
      switchFullscreen(tt) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(tt)
      }
      enterFullscreen(tt) {
        this.isFullscreen || (this._pointerLockRequested = tt, this._renderingCanvas && function(tt) {
          const pt = tt.requestFullscreen || tt.webkitRequestFullscreen;
          pt && pt.call(tt)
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
      setDirectViewport(tt, pt, ht, Lt) {
        const Rt = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(tt, pt, ht, Lt), Rt
      }
      scissorClear(tt, pt, ht, Lt, Rt) {
        this.enableScissor(tt, pt, ht, Lt), this.clear(Rt, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(tt) {
        const pt = this._gl.getAttachedShaders(tt);
        return pt ? this._gl.getShaderSource(pt[0]) : null
      }
      getFragmentShaderSource(tt) {
        const pt = this._gl.getAttachedShaders(tt);
        return pt ? this._gl.getShaderSource(pt[1]) : null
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
        return rt(tt)
      }
      enterPointerlock() {
        this._renderingCanvas && Kt(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      gC() {
        this._measureFps(), super.gC()
      }
      _deletePipelineContext(tt) {
        const pt = tt;
        pt && pt.program && pt.transformFeedback && (this.deleteTransformFeedback(pt.transformFeedback), pt.transformFeedback = null), super._deletePipelineContext(tt)
      }
      createShaderProgram(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        Rt = Rt || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const bt = super.createShaderProgram(tt, pt, ht, Lt, Rt, At);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), bt
      }
      _createShaderProgram(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const At = Lt.createProgram();
        if (tt.program = At, !At) throw new Error("Unable to create program");
        if (Lt.attachShader(At, pt), Lt.attachShader(At, ht), this.Mf > 1 && Rt) {
          const pt = this.createTransformFeedback();
          this.bindTransformFeedback(pt), this.setTranformFeedbackVaryings(At, Rt), tt.transformFeedback = pt
        }
        return Lt.linkProgram(At), this.Mf > 1 && Rt && this.bindTransformFeedback(null), tt.context = Lt, tt.vertexShader = pt, tt.fragmentShader = ht, tt.isParallelCompiled || this._finalizePipelineContext(tt), At
      }
      _releaseTexture(tt) {
        super._releaseTexture(tt)
      }
      _releaseRenderTargetWrapper(tt) {
        super._releaseRenderTargetWrapper(tt);
        for (const pt of this.scenes) {
          for (const ht of pt.postProcesses) ht._outputTexture === tt && (ht._outputTexture = null);
          for (const ht of pt.cameras)
            for (const pt of ht._postProcesses) pt && pt._outputTexture === tt && (pt._outputTexture = null)
        }
      }
      _rescaleTexture(tt, pt, ht, Lt, Rt) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const At = this.createRenderTargetTexture({
          width: pt.width,
          height: pt.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && Qt._RescalePostProcessFactory && (this._rescalePostProcess = Qt._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const bt = () => {
              this._rescalePostProcess.onApply = function(pt) {
                pt._bindTexture("textureSampler", tt)
              };
              let bt = ht;
              bt || (bt = this.scenes[this.scenes.length - 1]), bt.postProcessManager.directRender([this._rescalePostProcess], At, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, pt, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, Lt, 0, 0, pt.width, pt.height, 0), this.unBindFramebuffer(At), At.dispose(), Rt && Rt()
            },
            Ut = this._rescalePostProcess.getEffect();
          Ut ? Ut.executeWhenCompiled(bt) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((tt => {
            tt.executeWhenCompiled(bt)
          }))
        }
      }
      wrapWebGLTexture(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const bt = new mt.b(tt, this._gl),
          Ut = new Lt.d(this, 15, !0);
        return Ut._hardwareTexture = bt, Ut.baseWidth = Rt, Ut.baseHeight = At, Ut.width = Rt, Ut.height = At, Ut.isReady = !0, Ut.useMipMaps = pt, this.updateTextureSamplingMode(ht, Ut), Ut
      }
      updateWrappedWebGLTexture(tt, pt) {
        if (15 !== tt.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const Lt of this._renderTargetWrapperCache)
          if (Lt.textures?.includes(tt)) {
            if (Lt.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (Lt._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } tt._hardwareTexture = new mt.b(pt, this._gl), tt.isReady = !0, tt._cachedCoordinatesMode = null, tt._cachedWrapU = null, tt._cachedWrapV = null, tt._cachedWrapR = null, tt._cachedAnisotropicFilteringLevel = null;
        for (const Lt in this._boundTexturesCache) this._boundTexturesCache[Lt] === tt && (this._boundTexturesCache[Lt] = null);
        this.updateTextureSamplingMode(tt.samplingMode, tt);
        const ht = this._gl;
        for (const Lt of this._renderTargetWrapperCache) {
          if (Lt.texture !== tt) continue;
          const Rt = Lt,
            At = Lt.samples,
            bt = At > 1;
          Rt._framebuffer && ht.deleteFramebuffer(Rt._framebuffer), !bt && Rt._depthStencilBuffer && (ht.deleteRenderbuffer(Rt._depthStencilBuffer), Rt._depthStencilBuffer = null);
          const Ut = this._currentFramebuffer,
            Gt = ht.createFramebuffer();
          this._bindUnboundFramebuffer(Gt), ht.framebufferTexture2D(ht.FRAMEBUFFER, ht.COLOR_ATTACHMENT0, ht.TEXTURE_2D, pt, 0), bt || (Rt._depthStencilBuffer = this._setupFramebufferDepthAttachments(Lt._generateStencilBuffer, Lt._generateDepthBuffer, Lt.width, Lt.height)), this._bindUnboundFramebuffer(Ut), Rt._framebuffer = Gt, bt && (Lt._samples = 1, this.updateRenderTargetTextureSampleCount(Rt, At))
        }
      }
      _uploadImageToTexture(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Rt = this._gl,
          At = this._getWebGLTextureType(tt.type),
          bt = this._getInternalFormat(tt.format),
          Ut = this._getRGBABufferInternalSizedFormat(tt.type, bt),
          Gt = tt.isCube ? Rt.TEXTURE_CUBE_MAP : Rt.TEXTURE_2D;
        this._bindTextureDirectly(Gt, tt, !0), this._unpackFlipY(tt.invertY);
        let et = Rt.TEXTURE_2D;
        tt.isCube && (et = Rt.TEXTURE_CUBE_MAP_POSITIVE_X + ht), Rt.texImage2D(et, Lt, Ut, bt, At, pt), this._bindTextureDirectly(Gt, null, !0)
      }
      updateTextureComparisonFunction(tt, pt) {
        if (1 === this.Mf) return void kt.c.Error("WebGL 1 does not support texture comparison.");
        const ht = this._gl;
        tt.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, tt, !0), 0 === pt ? (ht.texParameteri(ht.TEXTURE_CUBE_MAP, ht.TEXTURE_COMPARE_FUNC, 515), ht.texParameteri(ht.TEXTURE_CUBE_MAP, ht.TEXTURE_COMPARE_MODE, ht.NONE)) : (ht.texParameteri(ht.TEXTURE_CUBE_MAP, ht.TEXTURE_COMPARE_FUNC, pt), ht.texParameteri(ht.TEXTURE_CUBE_MAP, ht.TEXTURE_COMPARE_MODE, ht.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, tt, !0), 0 === pt ? (ht.texParameteri(ht.TEXTURE_2D, ht.TEXTURE_COMPARE_FUNC, 515), ht.texParameteri(ht.TEXTURE_2D, ht.TEXTURE_COMPARE_MODE, ht.NONE)) : (ht.texParameteri(ht.TEXTURE_2D, ht.TEXTURE_COMPARE_FUNC, pt), ht.texParameteri(ht.TEXTURE_2D, ht.TEXTURE_COMPARE_MODE, ht.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), tt._comparisonFunction = pt
      }
      createInstancesBuffer(tt) {
        const pt = this._gl.createBuffer();
        if (!pt) throw new Error("Unable to create instance buffer");
        const ht = new et.c(pt);
        return ht.capacity = tt, this.bindArrayBuffer(ht), this._gl.bufferData(this._gl.ARRAY_BUFFER, tt, this._gl.DYNAMIC_DRAW), ht.references = 1, ht
      }
      deleteInstancesBuffer(tt) {
        this._gl.deleteBuffer(tt)
      }
      async _clientWaitAsync(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const Lt = this._gl;
        return await new Promise(((Rt, At) => {
          (0, qt.e)((() => {
            const ht = Lt.clientWaitSync(tt, pt, 0);
            if (ht == Lt.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return ht != Lt.TIMEOUT_EXPIRED
          }), Rt, At, ht)
        }))
      }
      _readPixelsAsync(tt, pt, ht, Lt, Rt, At, bt) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const Ut = this._gl,
          Gt = Ut.createBuffer();
        Ut.bindBuffer(Ut.PIXEL_PACK_BUFFER, Gt), Ut.bufferData(Ut.PIXEL_PACK_BUFFER, bt.byteLength, Ut.STREAM_READ), Ut.readPixels(tt, pt, ht, Lt, Rt, At, 0), Ut.bindBuffer(Ut.PIXEL_PACK_BUFFER, null);
        const et = Ut.fenceSync(Ut.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return et ? (Ut.flush(), this._clientWaitAsync(et, 0, 10).then((() => (Ut.deleteSync(et), Ut.bindBuffer(Ut.PIXEL_PACK_BUFFER, Gt), Ut.getBufferSubData(Ut.PIXEL_PACK_BUFFER, 0, bt), Ut.bindBuffer(Ut.PIXEL_PACK_BUFFER, null), Ut.deleteBuffer(Gt), bt)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(tt, pt) {
            1 === Rt.d.Instances.length && Tt.b.audioEngine && (Tt.b.audioEngine.dispose(), Tt.b.audioEngine = null);
            const ht = tt.getHostWindow();
            ht && "function" === typeof ht.removeEventListener && (ht.removeEventListener("blur", tt._onBlur), ht.removeEventListener("focus", tt._onFocus)), pt && (pt.removeEventListener("focus", tt._onCanvasFocus), pt.removeEventListener("blur", tt._onCanvasBlur), pt.removeEventListener("pointerout", tt._onCanvasPointerOut), pt.removeEventListener("contextmenu", tt._onCanvasContextMenu)), (0, Ot.g)() && (document.removeEventListener("fullscreenchange", tt._onFullscreenChange), document.removeEventListener("mozfullscreenchange", tt._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", tt._onFullscreenChange), document.removeEventListener("msfullscreenchange", tt._onFullscreenChange), document.removeEventListener("pointerlockchange", tt._onPointerLockChange), document.removeEventListener("mspointerlockchange", tt._onPointerLockChange), document.removeEventListener("mozpointerlockchange", tt._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", tt._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    Qt.ALPHA_DISABLE = 0, Qt.ALPHA_ADD = 1, Qt.ALPHA_COMBINE = 2, Qt.ALPHA_SUBTRACT = 3, Qt.ALPHA_MULTIPLY = 4, Qt.ALPHA_MAXIMIZED = 5, Qt.ALPHA_ONEONE = 6, Qt.ALPHA_PREMULTIPLIED = 7, Qt.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Qt.ALPHA_INTERPOLATE = 9, Qt.ALPHA_SCREENMODE = 10, Qt.DELAYLOADSTATE_NONE = 0, Qt.DELAYLOADSTATE_LOADED = 1, Qt.DELAYLOADSTATE_LOADING = 2, Qt.DELAYLOADSTATE_NOTLOADED = 4, Qt.NEVER = 512, Qt.ALWAYS = 519, Qt.LESS = 513, Qt.EQUAL = 514, Qt.LEQUAL = 515, Qt.GREATER = 516, Qt.GEQUAL = 518, Qt.NOTEQUAL = 517, Qt.KEEP = 7680, Qt.REPLACE = 7681, Qt.INCR = 7682, Qt.DECR = 7683, Qt.INVERT = 5386, Qt.INCR_WRAP = 34055, Qt.DECR_WRAP = 34056, Qt.TEXTURE_CLAMP_ADDRESSMODE = 0, Qt.TEXTURE_WRAP_ADDRESSMODE = 1, Qt.TEXTURE_MIRROR_ADDRESSMODE = 2, Qt.TEXTUREFORMAT_ALPHA = 0, Qt.TEXTUREFORMAT_LUMINANCE = 1, Qt.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Qt.TEXTUREFORMAT_RGB = 4, Qt.TEXTUREFORMAT_RGBA = 5, Qt.TEXTUREFORMAT_RED = 6, Qt.TEXTUREFORMAT_R = 6, Qt.TEXTUREFORMAT_R16_UNORM = 33322, Qt.TEXTUREFORMAT_RG16_UNORM = 33324, Qt.TEXTUREFORMAT_RGB16_UNORM = 32852, Qt.TEXTUREFORMAT_RGBA16_UNORM = 32859, Qt.TEXTUREFORMAT_R16_SNORM = 36760, Qt.TEXTUREFORMAT_RG16_SNORM = 36761, Qt.TEXTUREFORMAT_RGB16_SNORM = 36762, Qt.TEXTUREFORMAT_RGBA16_SNORM = 36763, Qt.TEXTUREFORMAT_RG = 7, Qt.TEXTUREFORMAT_RED_INTEGER = 8, Qt.TEXTUREFORMAT_R_INTEGER = 8, Qt.TEXTUREFORMAT_RG_INTEGER = 9, Qt.TEXTUREFORMAT_RGB_INTEGER = 10, Qt.TEXTUREFORMAT_RGBA_INTEGER = 11, Qt.TEXTURETYPE_UNSIGNED_BYTE = 0, Qt.TEXTURETYPE_UNSIGNED_INT = 0, Qt.TEXTURETYPE_FLOAT = 1, Qt.TEXTURETYPE_HALF_FLOAT = 2, Qt.TEXTURETYPE_BYTE = 3, Qt.TEXTURETYPE_SHORT = 4, Qt.TEXTURETYPE_UNSIGNED_SHORT = 5, Qt.TEXTURETYPE_INT = 6, Qt.TEXTURETYPE_UNSIGNED_INTEGER = 7, Qt.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Qt.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Qt.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Qt.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Qt.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Qt.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Qt.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Qt.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Qt.TEXTURE_NEAREST_SAMPLINGMODE = 1, Qt.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Qt.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Qt.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Qt.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Qt.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Qt.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Qt.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Qt.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Qt.TEXTURE_NEAREST_LINEAR = 7, Qt.TEXTURE_NEAREST_NEAREST = 1, Qt.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Qt.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Qt.TEXTURE_LINEAR_LINEAR = 2, Qt.TEXTURE_LINEAR_NEAREST = 12, Qt.TEXTURE_EXPLICIT_MODE = 0, Qt.TEXTURE_SPHERICAL_MODE = 1, Qt.TEXTURE_PLANAR_MODE = 2, Qt.TEXTURE_CUBIC_MODE = 3, Qt.TEXTURE_PROJECTION_MODE = 4, Qt.TEXTURE_SKYBOX_MODE = 5, Qt.TEXTURE_INVCUBIC_MODE = 6, Qt.TEXTURE_EQUIRECTANGULAR_MODE = 7, Qt.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Qt.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Qt.SCALEMODE_FLOOR = 1, Qt.SCALEMODE_NEAREST = 2, Qt.SCALEMODE_CEILING = 3
  },
  44816: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(44782);
    class Rt {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(tt) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = tt, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, tt && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, Lt.b)(tt.format))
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
        const pt = this._textures[tt],
          ht = this._layerIndices?.[tt] ?? 0,
          Lt = this._faceIndices?.[tt] ?? 0;
        return pt.isCube ? 6 * ht + Lt : pt.is3D ? 0 : ht
      }
      get samples() {
        return this._samples
      }
      setSamples(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === tt && !ht) return tt;
        const Lt = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, tt, pt) : this._engine.updateRenderTargetTextureSampleCount(this, tt);
        return this._samples = tt, Lt
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(tt, pt, ht, Lt, Rt) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = tt, this._isCube = pt, this._size = ht, this._engine = Lt, this._depthStencilTexture = null, this.label = Rt
      }
      setTextures(tt) {
        Array.isArray(tt) ? this._textures = tt : this._textures = tt ? [tt] : null
      }
      setTexture(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[pt] !== tt && (this._textures[pt] && ht && this._textures[pt].dispose(), this._textures[pt] = tt)
      }
      setLayerAndFaceIndices(tt, pt) {
        this._layerIndices = tt, this._faceIndices = pt
      }
      setLayerAndFaceIndex() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== pt && pt >= 0 && (this._layerIndices[tt] = pt), void 0 !== ht && ht >= 0 && (this._faceIndices[tt] = ht)
      }
      createDepthStencilTexture() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          At = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = ht, this._depthStencilTextureLabel = At, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: pt,
          comparisonFunction: tt,
          generateStencil: ht,
          isCube: this._isCube,
          samples: Lt,
          depthTextureFormat: Rt,
          label: At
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
          const pt = this.textures;
          if (pt && pt.length > 0) {
            let ht = !1,
              Lt = pt.length,
              Rt = -1;
            const At = pt[pt.length - 1]._source;
            14 !== At && 12 !== At || (ht = !0, Rt = pt[pt.length - 1].format, Lt--);
            const bt = [],
              Ut = [],
              Gt = [],
              et = [],
              kt = [],
              mt = [],
              Tt = [],
              Ot = {};
            for (let tt = 0; tt < Lt; ++tt) {
              const ht = pt[tt];
              bt.push(ht.samplingMode), Ut.push(ht.type), Gt.push(ht.format);
              void 0 !== Ot[ht.uniqueId] ? (et.push(-1), Tt.push(0)) : (Ot[ht.uniqueId] = tt, ht.is2DArray ? (et.push(35866), Tt.push(ht.depth)) : ht.isCube ? (et.push(34067), Tt.push(0)) : ht.is3D ? (et.push(32879), Tt.push(ht.depth)) : (et.push(3553), Tt.push(0))), this._faceIndices && kt.push(this._faceIndices[tt] ?? 0), this._layerIndices && mt.push(this._layerIndices[tt] ?? 0)
            }
            const rt = {
                samplingModes: bt,
                generateMipMaps: pt[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: ht,
                depthTextureFormat: Rt,
                types: Ut,
                formats: Gt,
                Ekt: Lt,
                targetTypes: et,
                faceIndex: kt,
                layerIndex: mt,
                layerCounts: Tt,
                label: this.label
              },
              ft = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            tt = this._engine.createMultipleRenderTarget(ft, rt);
            for (let Kt = 0; Kt < Lt; ++Kt) {
              if (-1 !== et[Kt]) continue;
              const ht = Ot[pt[Kt].uniqueId];
              tt.setTexture(tt.textures[ht], Kt)
            }
          }
        } else {
          const pt = {};
          if (pt.generateDepthBuffer = this._generateDepthBuffer, pt.generateMipMaps = this.texture?.generateMipMaps ?? !1, pt.generateStencilBuffer = this._generateStencilBuffer, pt.samplingMode = this.texture?.samplingMode, pt.type = this.texture?.type, pt.format = this.texture?.format, pt.noColorAttachment = !this._textures, pt.label = this.label, this.isCube) tt = this._engine.createRenderTargetCubeTexture(this.width, pt);
          else {
            const ht = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            tt = this._engine.createRenderTargetTexture(ht, pt)
          }
          tt.texture && (tt.texture.isReady = !0)
        }
        return tt
      }
      _swapRenderTargetWrapper(tt) {
        if (this._textures && tt._textures)
          for (let pt = 0; pt < this._textures.length; ++pt) this._textures[pt]._swapAndDie(tt._textures[pt], !1), tt._textures[pt].isReady = !0;
        this._depthStencilTexture && tt._depthStencilTexture && (this._depthStencilTexture._swapAndDie(tt._depthStencilTexture), tt._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const tt = this._cloneRenderTargetWrapper();
        if (tt) {
          if (this._depthStencilTexture) {
            const pt = this._depthStencilTexture.samplingMode,
              ht = this._depthStencilTexture.format,
              Lt = 2 === pt || 3 === pt || 11 === pt;
            tt.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, Lt, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, ht, this._depthStencilTextureLabel)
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
  45269: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      static get ForceFullSceneLoadingForIncremental() {
        return Lt._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(tt) {
        Lt._ForceFullSceneLoadingForIncremental = tt
      }
      static get ShowLoadingScreen() {
        return Lt._ShowLoadingScreen
      }
      static set ShowLoadingScreen(tt) {
        Lt._ShowLoadingScreen = tt
      }
      static get loggingLevel() {
        return Lt._LoggingLevel
      }
      static set loggingLevel(tt) {
        Lt._LoggingLevel = tt
      }
      static get CleanBoneMatrixWeights() {
        return Lt._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(tt) {
        Lt._CleanBoneMatrixWeights = tt
      }
    }
    Lt._ForceFullSceneLoadingForIncremental = !1, Lt._ShowLoadingScreen = !0, Lt._CleanBoneMatrixWeights = !1, Lt._LoggingLevel = 0
  },
  44916: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(42964);
    const Rt = new Map;

    function At(tt, pt) {
      (function(tt) {
        return Rt.delete(tt)
      })(tt) && Lt.c.Warn(`Extension with the name '${tt}' already exists`), Rt.set(tt, pt)
    }

    function bt(tt, pt) {
      "image/ktx" !== pt && "image/ktx2" !== pt || (tt = ".ktx"), Rt.has(tt) || (tt.endsWith(".ies") && At(".ies", (async () => await ht.e(675).then((() => ht(57942))).then((tt => new tt._IESTextureLoader)))), tt.endsWith(".dds") && At(".dds", (async () => await ht.e(673).then((() => ht(57950))).then((tt => new tt._DDSTextureLoader)))), tt.endsWith(".basis") && At(".basis", (async () => await ht.e(676).then((() => ht(57957))).then((tt => new tt._BasisTextureLoader)))), tt.endsWith(".env") && At(".env", (async () => await Promise.all([ht.e(677), ht.e(674)]).then((() => ht(57960))).then((tt => new tt._ENVTextureLoader)))), tt.endsWith(".hdr") && At(".hdr", (async () => await ht.e(678).then((() => ht(58007))).then((tt => new tt._HDRTextureLoader)))), (tt.endsWith(".ktx") || tt.endsWith(".ktx2")) && (At(".ktx", (async () => await ht.e(679).then((() => ht(58009))).then((tt => new tt._KTXTextureLoader)))), At(".ktx2", (async () => await ht.e(679).then((() => ht(58009))).then((tt => new tt._KTXTextureLoader))))), tt.endsWith(".tga") && At(".tga", (async () => await ht.e(680).then((() => ht(58025))).then((tt => new tt._TGATextureLoader)))), tt.endsWith(".exr") && At(".exr", (async () => await ht.e(681).then((() => ht(58033))).then((tt => new tt._ExrTextureLoader)))));
      const Lt = Rt.get(tt);
      return Lt ? Promise.resolve(Lt(pt)) : null
    }
  },
  45291: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      f: () => et
    });
    var Lt = ht(45120),
      Rt = ht(44863),
      At = ht(41278);
    class bt extends Lt.b {
      get QLt() {
        return this._subMaterials
      }
      set QLt(tt) {
        this._subMaterials = tt, this._hookArray(tt)
      }
      getChildren() {
        return this.QLt
      }
      constructor(tt, pt) {
        super(tt, pt, !0), this._waitingSubMaterialsUniqueIds = [], this.bJ().addMultiMaterial(this), this.QLt = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(tt) {
        var pt = this;
        const ht = tt.push;
        tt.push = function() {
          for (var Lt = arguments.length, Rt = new Array(Lt), At = 0; At < Lt; At++) Rt[At] = arguments[At];
          const bt = ht.apply(tt, Rt);
          return pt._markAllSubMeshesAsTexturesDirty(), bt
        };
        const Lt = tt.splice;
        tt.splice = (pt, ht) => {
          const Rt = Lt.call(tt, pt, ht ?? tt.length);
          return this._markAllSubMeshesAsTexturesDirty(), Rt
        }
      }
      getSubMaterial(tt) {
        return tt < 0 || tt >= this.QLt.length ? this.bJ().defaultMaterial : this.QLt[tt]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.QLt.map((tt => tt ? tt.getActiveTextures() : [])))
      }
      hasTexture(tt) {
        if (super.hasTexture(tt)) return !0;
        for (let pt = 0; pt < this.QLt.length; pt++)
          if (this.QLt[pt]?.hasTexture(tt)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(tt, pt, ht) {
        for (let Lt = 0; Lt < this.QLt.length; Lt++) {
          const Rt = this.QLt[Lt];
          if (Rt) {
            if (Rt._storeEffectOnSubMeshes) {
              if (!Rt.isReadyForSubMesh(tt, pt, ht)) return !1;
              continue
            }
            if (!Rt.isReady(tt)) return !1
          }
        }
        return !0
      }
      clone(tt, pt) {
        const ht = new bt(tt, this.bJ());
        for (let Lt = 0; Lt < this.QLt.length; Lt++) {
          let Rt;
          const At = this.QLt[Lt];
          Rt = pt && At ? At.clone(tt + "-" + At.name) : this.QLt[Lt], ht.QLt.push(Rt)
        }
        return ht
      }
      serialize() {
        const tt = {};
        tt.name = this.name, tt.id = this.id, tt.uniqueId = this.uniqueId, Rt.d && (tt.tags = Rt.d.GetTags(this)), tt.materialsUniqueIds = [], tt.materials = [];
        for (let pt = 0; pt < this.QLt.length; pt++) {
          const ht = this.QLt[pt];
          ht ? (tt.materialsUniqueIds.push(ht.uniqueId), tt.materials.push(ht.id)) : (tt.materialsUniqueIds.push(null), tt.materials.push(null))
        }
        return tt
      }
      dispose(tt, pt, ht) {
        const Lt = this.bJ();
        if (!Lt) return;
        if (ht)
          for (let At = 0; At < this.QLt.length; At++) {
            const ht = this.QLt[At];
            ht && ht.dispose(tt, pt)
          }
        const Rt = Lt.multiMaterials.indexOf(this);
        Rt >= 0 && Lt.multiMaterials.splice(Rt, 1), super.dispose(tt, pt)
      }
    }
    let Ut = !1;

    function Gt(tt, pt) {
      const ht = new bt(tt.name, pt);
      if (ht.id = tt.id, ht._loadedUniqueId = tt.uniqueId, Rt.d && Rt.d.AddTagsTo(ht, tt.tags), tt.materialsUniqueIds) ht._waitingSubMaterialsUniqueIds = tt.materialsUniqueIds;
      else
        for (const Lt of tt.materials) ht.QLt.push(pt.getLastMaterialById(Lt));
      return ht
    }

    function et() {
      Ut || (Ut = !0, bt.ParseMultiMaterial = Gt, (0, At.e)("BABYLON.MultiMaterial", bt))
    }
  },
  45055: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt
    });
    var Lt, Rt, At = ht(41225);
    ! function(tt) {
      tt[tt.LOCAL = 0] = "LOCAL", tt[tt.WORLD = 1] = "WORLD", tt[tt.BONE = 2] = "BONE"
    }(Lt || (Lt = {}));
    class bt {}
    bt.X = new At.s(1, 0, 0), bt.Y = new At.s(0, 1, 0), bt.Z = new At.s(0, 0, 1),
      function(tt) {
        tt[tt.X = 0] = "X", tt[tt.Y = 1] = "Y", tt[tt.Z = 2] = "Z"
      }(Rt || (Rt = {}))
  },
  44818: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      f: () => et
    });
    var Lt = ht(41225);
    const Rt = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      At = [() => 1, tt => tt.y, tt => tt.z, tt => tt.x, tt => tt.x * tt.y, tt => tt.y * tt.z, tt => 3 * tt.z * tt.z - 1, tt => tt.x * tt.z, tt => tt.x * tt.x - tt.y * tt.y],
      bt = (tt, pt) => Rt[tt] * At[tt](pt),
      Ut = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class Gt {
      constructor() {
        this.preScaled = !1, this.l00 = Lt.s.Zero(), this.l1_1 = Lt.s.Zero(), this.l10 = Lt.s.Zero(), this.l11 = Lt.s.Zero(), this.l2_2 = Lt.s.Zero(), this.l2_1 = Lt.s.Zero(), this.l20 = Lt.s.Zero(), this.l21 = Lt.s.Zero(), this.l22 = Lt.s.Zero()
      }
      addLight(tt, pt, ht) {
        Lt.n.ar[0].set(pt.r, pt.g, pt.b);
        const Rt = Lt.n.ar[0],
          At = Lt.n.ar[1];
        Rt.scaleToRef(ht, At), At.scaleToRef(bt(0, tt), Lt.n.ar[2]), this.l00.addInPlace(Lt.n.ar[2]), At.scaleToRef(bt(1, tt), Lt.n.ar[2]), this.l1_1.addInPlace(Lt.n.ar[2]), At.scaleToRef(bt(2, tt), Lt.n.ar[2]), this.l10.addInPlace(Lt.n.ar[2]), At.scaleToRef(bt(3, tt), Lt.n.ar[2]), this.l11.addInPlace(Lt.n.ar[2]), At.scaleToRef(bt(4, tt), Lt.n.ar[2]), this.l2_2.addInPlace(Lt.n.ar[2]), At.scaleToRef(bt(5, tt), Lt.n.ar[2]), this.l2_1.addInPlace(Lt.n.ar[2]), At.scaleToRef(bt(6, tt), Lt.n.ar[2]), this.l20.addInPlace(Lt.n.ar[2]), At.scaleToRef(bt(7, tt), Lt.n.ar[2]), this.l21.addInPlace(Lt.n.ar[2]), At.scaleToRef(bt(8, tt), Lt.n.ar[2]), this.l22.addInPlace(Lt.n.ar[2])
      }
      scaleInPlace(tt) {
        this.l00.scaleInPlace(tt), this.l1_1.scaleInPlace(tt), this.l10.scaleInPlace(tt), this.l11.scaleInPlace(tt), this.l2_2.scaleInPlace(tt), this.l2_1.scaleInPlace(tt), this.l20.scaleInPlace(tt), this.l21.scaleInPlace(tt), this.l22.scaleInPlace(tt)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(Ut[0]), this.l1_1.scaleInPlace(Ut[1]), this.l10.scaleInPlace(Ut[2]), this.l11.scaleInPlace(Ut[3]), this.l2_2.scaleInPlace(Ut[4]), this.l2_1.scaleInPlace(Ut[5]), this.l20.scaleInPlace(Ut[6]), this.l21.scaleInPlace(Ut[7]), this.l22.scaleInPlace(Ut[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(Rt[0]), this.l1_1.scaleInPlace(Rt[1]), this.l10.scaleInPlace(Rt[2]), this.l11.scaleInPlace(Rt[3]), this.l2_2.scaleInPlace(Rt[4]), this.l2_1.scaleInPlace(Rt[5]), this.l20.scaleInPlace(Rt[6]), this.l21.scaleInPlace(Rt[7]), this.l22.scaleInPlace(Rt[8])
      }
      updateFromArray(tt) {
        return Lt.s.FromArrayToRef(tt[0], 0, this.l00), Lt.s.FromArrayToRef(tt[1], 0, this.l1_1), Lt.s.FromArrayToRef(tt[2], 0, this.l10), Lt.s.FromArrayToRef(tt[3], 0, this.l11), Lt.s.FromArrayToRef(tt[4], 0, this.l2_2), Lt.s.FromArrayToRef(tt[5], 0, this.l2_1), Lt.s.FromArrayToRef(tt[6], 0, this.l20), Lt.s.FromArrayToRef(tt[7], 0, this.l21), Lt.s.FromArrayToRef(tt[8], 0, this.l22), this
      }
      updateFromFloatsArray(tt) {
        return Lt.s.FromFloatsToRef(tt[0], tt[1], tt[2], this.l00), Lt.s.FromFloatsToRef(tt[3], tt[4], tt[5], this.l1_1), Lt.s.FromFloatsToRef(tt[6], tt[7], tt[8], this.l10), Lt.s.FromFloatsToRef(tt[9], tt[10], tt[11], this.l11), Lt.s.FromFloatsToRef(tt[12], tt[13], tt[14], this.l2_2), Lt.s.FromFloatsToRef(tt[15], tt[16], tt[17], this.l2_1), Lt.s.FromFloatsToRef(tt[18], tt[19], tt[20], this.l20), Lt.s.FromFloatsToRef(tt[21], tt[22], tt[23], this.l21), Lt.s.FromFloatsToRef(tt[24], tt[25], tt[26], this.l22), this
      }
      static FromArray(tt) {
        return (new Gt).updateFromArray(tt)
      }
      static FromPolynomial(tt) {
        const pt = new Gt;
        return pt.l00 = tt.xx.scale(.376127).add(tt.yy.scale(.376127)).add(tt.zz.scale(.376126)), pt.l1_1 = tt.y.scale(.977204), pt.l10 = tt.z.scale(.977204), pt.l11 = tt.x.scale(.977204), pt.l2_2 = tt.xy.scale(1.16538), pt.l2_1 = tt.yz.scale(1.16538), pt.l20 = tt.zz.scale(1.34567).subtract(tt.xx.scale(.672834)).subtract(tt.yy.scale(.672834)), pt.l21 = tt.zx.scale(1.16538), pt.l22 = tt.xx.scale(1.16538).subtract(tt.yy.scale(1.16538)), pt.l1_1.scaleInPlace(-1), pt.l11.scaleInPlace(-1), pt.l2_1.scaleInPlace(-1), pt.l21.scaleInPlace(-1), pt.scaleInPlace(Math.PI), pt
      }
    }
    class et {
      constructor() {
        this.x = Lt.s.Zero(), this.y = Lt.s.Zero(), this.z = Lt.s.Zero(), this.xx = Lt.s.Zero(), this.yy = Lt.s.Zero(), this.zz = Lt.s.Zero(), this.xy = Lt.s.Zero(), this.yz = Lt.s.Zero(), this.zx = Lt.s.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = Gt.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(tt) {
        Lt.n.ar[0].MLt(tt.r, tt.g, tt.b);
        const pt = Lt.n.ar[0];
        this.xx.addInPlace(pt), this.yy.addInPlace(pt), this.zz.addInPlace(pt)
      }
      scaleInPlace(tt) {
        this.x.scaleInPlace(tt), this.y.scaleInPlace(tt), this.z.scaleInPlace(tt), this.xx.scaleInPlace(tt), this.yy.scaleInPlace(tt), this.zz.scaleInPlace(tt), this.yz.scaleInPlace(tt), this.zx.scaleInPlace(tt), this.xy.scaleInPlace(tt)
      }
      updateFromHarmonics(tt) {
        return this._harmonics = tt, this.x.Jw(tt.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.Jw(tt.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.Jw(tt.l10), this.z.scaleInPlace(1.02333), this.xx.Jw(tt.l00), Lt.n.ar[0].Jw(tt.l20).scaleInPlace(.247708), Lt.n.ar[1].Jw(tt.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).Ikt(Lt.n.ar[0]).addInPlace(Lt.n.ar[1]), this.yy.Jw(tt.l00), this.yy.scaleInPlace(.886277).Ikt(Lt.n.ar[0]).Ikt(Lt.n.ar[1]), this.zz.Jw(tt.l00), Lt.n.ar[0].Jw(tt.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(Lt.n.ar[0]), this.yz.Jw(tt.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.Jw(tt.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.Jw(tt.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(tt) {
        return (new et).updateFromHarmonics(tt)
      }
      static FromArray(tt) {
        const pt = new et;
        return Lt.s.FromArrayToRef(tt[0], 0, pt.x), Lt.s.FromArrayToRef(tt[1], 0, pt.y), Lt.s.FromArrayToRef(tt[2], 0, pt.z), Lt.s.FromArrayToRef(tt[3], 0, pt.xx), Lt.s.FromArrayToRef(tt[4], 0, pt.yy), Lt.s.FromArrayToRef(tt[5], 0, pt.zz), Lt.s.FromArrayToRef(tt[6], 0, pt.yz), Lt.s.FromArrayToRef(tt[7], 0, pt.zx), Lt.s.FromArrayToRef(tt[8], 0, pt.xy), pt
      }
    }
  },
  45280: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => dt,
      g: () => ut
    });
    var Lt = ht(44827),
      Rt = ht(41258),
      At = ht(41225),
      bt = ht(44980),
      Ut = ht(45254),
      Gt = ht(45285),
      et = ht(44971),
      kt = ht(45141),
      mt = ht(44968);
    class Tt {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new At.s(0, 0, 0), this._diffPositionForCollisions = new At.s(0, 0, 0), this._collisionResponse = !0
      }
    }
    var Ot, rt, ft, Kt = ht(44716),
      it = ht(44903),
      qt = ht(45153),
      ot = ht(41329),
      It = ht(41232),
      Qt = ht(45055),
      Yt = ht(42964),
      Bt = ht(44835),
      Dt = ht(44738),
      Mt = ht(41278);

    function Ct(tt, pt) {
      return tt - Math.floor(tt / pt) * pt
    }

    function jt(tt, pt, ht) {
      tt instanceof Float32Array ? At.c.FromArrayToRef(tt, pt, ht) : ht.MLt((0, it.c)(tt[pt]), (0, it.c)(tt[pt + 1]), (0, it.c)(tt[pt + 2]), (0, it.c)(tt[pt + 3]), (0, it.c)(tt[pt + 4]), (0, it.c)(tt[pt + 5]), (0, it.c)(tt[pt + 6]), (0, it.c)(tt[pt + 7]), (0, it.c)(tt[pt + 8]), (0, it.c)(tt[pt + 9]), (0, it.c)(tt[pt + 10]), (0, it.c)(tt[pt + 11]), (0, it.c)(tt[pt + 12]), (0, it.c)(tt[pt + 13]), (0, it.c)(tt[pt + 14]), (0, it.c)(tt[pt + 15]))
    }

    function lt(tt, pt, ht, Lt, Rt, Ut, Gt, et, kt) {
      const mt = ht.texture,
        Tt = mt?.getInternalTexture(),
        Ot = Tt?._bufferView;
      if (!(Ot instanceof Float32Array) && !(Ot instanceof Uint16Array)) return Yt.c.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const rt = mt.getSize(),
        ft = function(tt, pt) {
          const ht = tt.y - tt.x + 1,
            Lt = pt * tt.w / ht,
            Rt = Lt < 1 ? 0 : 1,
            At = ht - Rt;
          let bt = Ct(Lt - Math.floor(Lt), 1) * At;
          return bt = Ct(bt + tt.z, At), Math.floor(bt) + tt.x + Rt
        }(Lt, ht.time);
      if (!isFinite(ft) || ft < 0 || ft >= rt.height) return Yt.c.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const Kt = At.n.ar[0],
        it = At.n.Matrix[0],
        qt = At.n.Matrix[1],
        ot = ft * rt.width * 4,
        It = pt === bt.l.NormalKind ? At.s.TransformNormalFromFloatsToRef : At.s.TransformCoordinatesFromFloatsToRef;
      for (let At = 0, bt = 0; At < tt.length; At += 3, bt += 4) {
        let pt, ht;
        for (it.reset(), pt = 0; pt < 4 && pt < kt; pt++) ht = Ut[bt + pt], ht > 0 && (jt(Ot, ot + 16 * Math.floor(Rt[bt + pt]), qt), qt.scaleAndAddToRef(ht, it));
        if (Gt && et)
          for (pt = 0; pt < 4 && pt + 4 < kt; pt++) ht = et[bt + pt], ht > 0 && (jt(Ot, ot + 16 * Math.floor(Gt[bt + pt]), qt), qt.scaleAndAddToRef(ht, it));
        It(tt[At], tt[At + 1], tt[At + 2], it, Kt), Kt.toArray(tt, At)
      }
      return !0
    }
    class Xt {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = At.s.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class st {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new Xt, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new Tt, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let dt = (() => {
        var tt;
        let pt, Tt = Gt.h,
          Ot = [];
        return tt = class extends Tt {
          static get BILLBOARDMODE_NONE() {
            return Gt.h.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return Gt.h.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return Gt.h.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return Gt.h.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return Gt.h.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return Gt.h.BILLBOARDMODE_USE_POSITION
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
          set NT(tt) {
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
            const pt = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = tt, (1 === pt && 1 !== tt || 1 !== pt && 1 === tt) && this._markSubMeshesAsDirty((tt => {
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
            this._internalAbstractMeshDataInfo._material !== tt && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = tt, tt && tt.meshMap && (tt.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.FX && (this.resetDrawCache(void 0, null == tt), this._unBindEffect()))
          }
          getMaterialForRenderPass(tt) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[tt]
          }
          setMaterialForRenderPass(tt, pt) {
            this.resetDrawCache(tt), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const ht = this._internalAbstractMeshDataInfo._materialForRenderPass[tt];
            ht?.meshMap?.[this.uniqueId] && (ht.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[tt] = pt, pt && pt.meshMap && (pt.meshMap[this.uniqueId] = this)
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
            const pt = this._internalAbstractMeshDataInfo._skeleton;
            pt && pt.needInitialSkinMatrix && pt._unregisterMeshWithPoseMatrix(this), tt && tt.needInitialSkinMatrix && tt._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = tt, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(pt) {
            var ht;
            let Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(pt, Lt, !1), ht = this, this._internalAbstractMeshDataInfo = new st, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = tt.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new Rt.c, this.onCollisionPositionChangeObservable = new Rt.c, this.onMaterialChangedObservable = new Rt.c, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.GK = tt.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = ot.c.Red(), this.outlineWidth = .02, this.overlayColor = ot.c.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.zr = !1, this.Sr = !1, this.actionManager = null, this.ellipsoid = new At.s(.5, 1, .5), this.ellipsoidOffset = new At.s(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new ot.e(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                WJ: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new Rt.c, this._onCollisionPositionChange = function(tt, pt) {
                let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                pt.subtractToRef(ht._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, ht._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), ht._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > Dt.b.CollisionsEpsilon && ht.position.addInPlace(ht._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Lt && ht.onCollideObservable.notifyObservers(Lt), ht.onCollisionPositionChangeObservable.notifyObservers(ht.position)
              }, Lt = this.bJ(), this.layerMask = Lt.defaultRenderableLayerMask, Lt.LUt(this), this._resyncLightSources(), this._uniformBuffer = new mt.e(this.bJ().Vr(), void 0, void 0, pt, !this.bJ().Vr().isWebGPU), this._buildUniformLayout(), Lt.performancePriority) {
              case 2:
                this.Sr = !0;
              case 1:
                this.zr = !0, this.GK = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(tt) {
            const pt = this._uniformBuffer;
            pt.kLt("world", tt), pt.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), pt.update()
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
            let pt = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            pt += ", # of submeshes: " + (this.FX ? this.FX.length : 0);
            const ht = this._internalAbstractMeshDataInfo._skeleton;
            return ht && (pt += ", skeleton: " + ht.name), tt && (pt += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], pt += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.WJ ? "YES" : "NO")), pt
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== Gt.h.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(tt) {
            let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (pt || this.actionManager.isRecursive)) {
              if (!tt) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(tt)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(tt, !1) : null
          }
          _releaseRenderPassId(tt) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.FX) {
              for (const tt of this.FX) tt._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const tt of this.bJ().lights) tt.isEnabled() && tt.canAffectMesh(this) && this._lightSources.push(tt);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(tt) {
            const pt = tt.isEnabled() && tt.canAffectMesh(this),
              ht = this._lightSources.indexOf(tt);
            let Lt = !1;
            if (-1 === ht) {
              if (!pt) return;
              this._lightSources.push(tt)
            } else {
              if (pt) return;
              Lt = !0, this._lightSources.splice(ht, 1)
            }
            this._markSubMeshesAsLightDirty(Lt)
          }
          _unBindEffect() {
            for (const tt of this.FX) tt.setEffect(null)
          }
          _removeLightSource(tt, pt) {
            const ht = this._lightSources.indexOf(tt); - 1 !== ht && (this._lightSources.splice(ht, 1), this._markSubMeshesAsLightDirty(pt))
          }
          _markSubMeshesAsDirty(tt) {
            if (this.FX)
              for (const pt of this.FX)
                for (let ht = 0; ht < pt._drawWrappers.length; ++ht) {
                  const Lt = pt._drawWrappers[ht];
                  Lt && Lt.defines && Lt.defines.markAllAsDirty && tt(Lt.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((pt => pt.markAsLightDirty(tt)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((tt => tt.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((tt => tt.markAsMiscDirty()))
          }
          TAt(tt) {
            return this._currentRenderId = Number.MAX_VALUE, super.TAt(tt), this._isDirty = !0, this
          }
          resetDrawCache(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.FX)
              for (const ht of this.FX) ht.resetDrawCache(tt, pt)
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
          UUt() {
            return null
          }
          getVerticesData(tt) {
            return null
          }
          setVerticesData(tt, pt, ht, Lt) {
            return this
          }
          updateVerticesData(tt, pt, ht, Lt) {
            return this
          }
          setIndices(tt, pt) {
            return this
          }
          isVerticesDataPresent(tt) {
            return !1
          }
          I6() {
            return this._masterMesh ? this._masterMesh.I6() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.I6()
          }
          setBoundingInfo(tt) {
            return this._boundingInfo = tt, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(tt, pt, ht) {
            return this._boundingInfo = new kt.b(tt, pt, ht), this._boundingInfo
          }
          normalizeToUnitCube() {
            let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ht = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(tt, pt, ht)
          }
          get useBones() {
            return this.skeleton && this.bJ().skeletonsEnabled && this.isVerticesDataPresent(bt.l.MatricesIndicesKind) && this.isVerticesDataPresent(bt.l.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(tt) {}
          _activate(tt, pt) {
            return this._renderId = tt, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === Gt.h.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get qJ() {
            return !1
          }
          get Vkt() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(tt, pt, ht) {
            return this.position.addInPlace(this.calcMovePOV(tt, pt, ht)), this
          }
          calcMovePOV(tt, pt, ht) {
            const Lt = new At.c;
            (this.rotationQuaternion ? this.rotationQuaternion : At.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(Lt);
            const Rt = At.s.Zero(),
              bt = this.definedFacingForward ? -1 : 1;
            return At.s.TransformCoordinatesFromFloatsToRef(tt * bt, pt, ht * bt, Lt, Rt), Rt
          }
          rotatePOV(tt, pt, ht) {
            return this.rotation.addInPlace(this.calcRotatePOV(tt, pt, ht)), this
          }
          calcRotatePOV(tt, pt, ht) {
            const Lt = this.definedFacingForward ? 1 : -1;
            return new At.s(tt * Lt, pt, ht * Lt)
          }
          _refreshBoundingInfo(tt, pt) {
            if (tt) {
              const ht = (0, qt.e)(tt, 0, this.getTotalVertices(), pt);
              this._boundingInfo ? this._boundingInfo.reConstruct(ht.minimum, ht.maximum) : this._boundingInfo = new kt.b(ht.minimum, ht.maximum)
            }
            if (this.FX)
              for (let ht = 0; ht < this.FX.length; ht++) this.FX[ht].refreshBoundingInfo(tt);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(tt) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(tt.minimum, tt.maximum) : this._boundingInfo = new kt.b(tt.minimum, tt.maximum), this.FX)
              for (let pt = 0; pt < this.FX.length; pt++) this.FX[pt].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(tt, pt, ht, Lt, Rt, Ut, Gt) {
            ! function(tt, pt, ht, Lt, Rt, Ut, Gt) {
              const et = At.n.ar[0],
                kt = At.n.Matrix[0],
                mt = At.n.Matrix[1],
                Tt = pt === bt.l.NormalKind ? At.s.TransformNormalFromFloatsToRef : At.s.TransformCoordinatesFromFloatsToRef;
              for (let bt = 0, Ot = 0; bt < tt.length; bt += 3, Ot += 4) {
                let pt, rt;
                for (kt.reset(), pt = 0; pt < 4; pt++) rt = Rt[Ot + pt], rt > 0 && (At.c.FromFloat32ArrayToRefScaled(ht, Math.floor(16 * Lt[Ot + pt]), rt, mt), kt.addToSelf(mt));
                if (Ut && Gt)
                  for (pt = 0; pt < 4; pt++) rt = Gt[Ot + pt], rt > 0 && (At.c.FromFloat32ArrayToRefScaled(ht, Math.floor(16 * Ut[Ot + pt]), rt, mt), kt.addToSelf(mt));
                Tt(tt[bt], tt[bt + 1], tt[bt + 2], kt, et), et.toArray(tt, bt)
              }
            }(tt, pt, ht, Lt, Rt, Ut, Gt)
          }
          _getData(pt, ht) {
            let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bt.l.PositionKind;
            const Rt = pt.cache,
              Ut = tt => {
                if (Rt) {
                  const pt = Rt._vertexData || (Rt._vertexData = {});
                  return pt[tt] || this.copyVerticesData(tt, pt), pt[tt]
                }
                return this.getVerticesData(tt)
              };
            if (ht || (ht = Ut(Lt)), !ht) return null;
            Rt ? (Rt._outputData ? Rt._outputData.set(ht) : Rt._outputData = new Float32Array(ht), ht = Rt._outputData) : (pt.applyMorph && this.morphTargetManager || pt.applySkeleton && this.skeleton || pt.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (ht = ht.slice()), pt.applyMorph && this.morphTargetManager && function(tt, pt, ht) {
              let Lt;
              switch (pt) {
                case bt.l.PositionKind:
                  Lt = tt => tt.getPositions();
                  break;
                case bt.l.NormalKind:
                  Lt = tt => tt.getNormals();
                  break;
                case bt.l.TangentKind:
                  Lt = tt => tt.getTangents();
                  break;
                case bt.l.UVKind:
                  Lt = tt => tt.getUVs();
                  break;
                case bt.l.UV2Kind:
                  Lt = tt => tt.getUV2s();
                  break;
                case bt.l.ColorKind:
                  Lt = tt => tt.getColors();
                  break;
                default:
                  return
              }
              for (let Rt = 0; Rt < tt.length; Rt++) {
                let pt = tt[Rt];
                for (let At = 0; At < ht.numTargets; At++) {
                  const bt = ht.getTarget(At),
                    Ut = bt.influence;
                  if (0 !== Ut) {
                    const ht = Lt(bt);
                    ht && (pt += (ht[Rt] - tt[Rt]) * Ut)
                  }
                }
                tt[Rt] = pt
              }
            }(ht, Lt, this.morphTargetManager);
            const Gt = this.bakedVertexAnimationManager;
            let et = !1;
            if (pt.applyBakedVertexAnimation && Gt?.isEnabled) {
              const tt = Ut(bt.l.MatricesIndicesKind),
                Rt = Ut(bt.l.MatricesWeightsKind);
              if (Rt && tt) {
                const At = this.numBoneInfluencers > 4,
                  kt = At ? Ut(bt.l.MatricesIndicesExtraKind) : null,
                  mt = At ? Ut(bt.l.MatricesWeightsExtraKind) : null;
                et = lt(ht, Lt, Gt, pt.bakedVertexAnimationSettings ?? Gt.animationParameters, tt, Rt, kt, mt, this.numBoneInfluencers)
              }
            }
            if (!et && pt.applySkeleton && this.skeleton) {
              const pt = Ut(bt.l.MatricesIndicesKind),
                Rt = Ut(bt.l.MatricesWeightsKind);
              if (Rt && pt) {
                const At = this.numBoneInfluencers > 4,
                  Gt = At ? Ut(bt.l.MatricesIndicesExtraKind) : null,
                  et = At ? Ut(bt.l.MatricesWeightsExtraKind) : null,
                  kt = this.skeleton.getTransformMatrices(this);
                tt._ApplySkeleton(ht, Lt, kt, pt, Rt, Gt, et)
              }
            }
            if (!1 !== pt.updatePositionsArray && Lt === bt.l.PositionKind) {
              const tt = this._internalAbstractMeshDataInfo._positions || [],
                pt = tt.length;
              if (tt.length = ht.length / 3, pt < tt.length)
                for (let ht = pt; ht < tt.length; ht++) tt[ht] = new At.s;
              for (let Lt = 0, Rt = 0; Lt < tt.length; Lt++, Rt += 3) tt[Lt].MLt(ht[Rt], ht[Rt + 1], ht[Rt + 2]);
              this._internalAbstractMeshDataInfo._positions = tt
            }
            return ht
          }
          getNormalsData() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: tt,
              applyMorph: pt,
              updatePositionsArray: !1
            }, null, bt.l.NormalKind)
          }
          Ett() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: tt,
              applyMorph: pt,
              updatePositionsArray: !1
            }, ht, bt.l.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new kt.b(At.s.Zero(), At.s.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(tt) {
            if (!this.FX) return this;
            const pt = this.FX.length;
            for (let ht = 0; ht < pt; ht++) {
              const Lt = this.FX[ht];
              (pt > 1 || !Lt.IsGlobal) && Lt.updateBoundingInfo(tt)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.Sr || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(tt) {
            return this.I6().isInFrustum(tt, this.cullingStrategy)
          }
          isCompletelyInFrustum(tt) {
            return this.I6().isCompletelyInFrustum(tt)
          }
          Nkt(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ht = arguments.length > 2 ? arguments[2] : void 0;
            const Lt = this.I6(),
              Rt = tt.I6();
            if (Lt.intersects(Rt, pt)) return !0;
            if (ht)
              for (const At of this.getChildMeshes())
                if (At.Nkt(tt, pt, !0)) return !0;
            return !1
          }
          intersectsPoint(tt) {
            return this.I6().intersectsPoint(tt)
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
            let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const ht = this.bJ().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = ht.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, ht.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, tt, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, pt), this
          }
          _collideForSubMesh(tt, pt, ht) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!tt._lastColliderWorldVertices || !tt._lastColliderTransformMatrix.equals(pt)) {
              tt._lastColliderTransformMatrix = pt.clone(), tt._lastColliderWorldVertices = [], tt._trianglePlanes = [];
              const ht = tt.verticesStart,
                Lt = tt.verticesStart + tt.verticesCount;
              for (let Rt = ht; Rt < Lt; Rt++) tt._lastColliderWorldVertices.push(At.s.TransformCoordinates(this._positions[Rt], pt))
            }
            return ht._collide(tt._trianglePlanes, tt._lastColliderWorldVertices, this.UUt(), tt.indexStart, tt.indexStart + tt.indexCount, tt.verticesStart, !!tt.Jr(), this, this._shouldConvertRHS(), 7 === tt.Jr()?.fillMode), this
          }
          _processCollisionsForSubMeshes(tt, pt) {
            const ht = this._scene.getCollidingSubMeshCandidates(this, tt),
              Lt = ht.length;
            for (let Rt = 0; Rt < Lt; Rt++) {
              const At = ht.data[Rt];
              Lt > 1 && !At._checkCollision(tt) || this._collideForSubMesh(At, pt, tt)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(tt) {
            if (!this.I6()._checkCollision(tt)) return this;
            const pt = At.n.Matrix[0],
              ht = At.n.Matrix[1];
            return At.c.ScalingToRef(1 / tt._radius.x, 1 / tt._radius.y, 1 / tt._radius.z, pt), this.worldMatrixFromCache.multiplyToRef(pt, ht), this._processCollisionsForSubMeshes(tt, ht), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(tt, pt, ht) {
            let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Rt = arguments.length > 4 ? arguments[4] : void 0,
              bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const Ut = new et.c,
              Gt = this.getClassName(),
              kt = "InstancedLinesMesh" === Gt || "LinesMesh" === Gt || "GreasedLineMesh" === Gt ? this.intersectionThreshold : 0,
              mt = this.I6();
            if (!this.FX) return Ut;
            if (!bt && (!tt.intersectsSphere(mt.Dkt, kt) || !tt.intersectsBox(mt.boundingBox, kt))) return Ut;
            if (Lt) return Ut.hit = !bt, Ut.pickedMesh = bt ? null : this, Ut.LO = bt ? 0 : At.s.Distance(tt.origin, mt.Dkt.center), Ut.subMeshId = 0, Ut;
            if (!this._generatePointsArray()) return Ut;
            let Tt = null;
            const Ot = this._scene.getIntersectingSubMeshCandidates(this, tt),
              rt = Ot.length;
            let ft = !1;
            for (let At = 0; At < rt; At++) {
              const tt = Ot.data[At].Jr();
              if (tt && (7 == tt.fillMode || 0 == tt.fillMode || 1 == tt.fillMode || 2 == tt.fillMode || 4 == tt.fillMode)) {
                ft = !0;
                break
              }
            }
            if (!ft) return Ut.hit = !0, Ut.pickedMesh = this, Ut.LO = At.s.Distance(tt.origin, mt.Dkt.center), Ut.subMeshId = -1, Ut;
            for (let At = 0; At < rt; At++) {
              const Lt = Ot.data[At];
              if (rt > 1 && !bt && !Lt.canIntersects(tt)) continue;
              const Rt = Lt.intersects(tt, this._positions, this.UUt(), pt, ht);
              if (Rt && (pt || !Tt || Rt.LO < Tt.LO) && (Tt = Rt, Tt.subMeshId = Lt._id, Tt._internalSubMeshId = At, pt)) break
            }
            if (Tt) {
              const pt = Rt ?? this.getWorldMatrix(),
                ht = At.n.ar[0],
                Lt = At.n.ar[1];
              At.s.TransformCoordinatesToRef(tt.origin, pt, ht), tt.direction.scaleToRef(Tt.LO, Lt);
              const bt = At.s.TransformNormal(Lt, pt).addInPlace(ht);
              return Ut.hit = !0, Ut.LO = At.s.Distance(ht, bt), Ut.pickedPoint = bt, Ut.pickedMesh = this, Ut.bu = Tt.bu || 0, Ut.bv = Tt.bv || 0, Ut.subMeshFaceId = Tt.faceId, Ut.faceId = Tt.faceId + Ot.data[Tt._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), Ut.subMeshId = Tt.subMeshId, Ut
            }
            return Ut
          }
          clone(tt, pt, ht) {
            return null
          }
          releaseSubMeshes() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.FX)
              for (; this.FX.length;) this.FX[0].dispose(tt);
            else this.FX = [];
            return this
          }
          dispose(tt) {
            let pt, ht = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const Lt = this.bJ();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), Lt.freeActiveMeshes(), Lt.freeRenderingGroups(), Lt.renderingManager.maintainStateBetweenFrames && Lt.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((tt => tt !== this && tt.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), pt = 0; pt < this._intersectionsInProgress.length; pt++) {
              const tt = this._intersectionsInProgress[pt],
                ht = tt._intersectionsInProgress.indexOf(this);
              tt._intersectionsInProgress.splice(ht, 1)
            }
            this._intersectionsInProgress.length = 0;
            const Rt = Lt.lights;
            for (const bt of Rt) {
              let tt = bt.includedOnlyMeshes.indexOf(this); - 1 !== tt && bt.includedOnlyMeshes.splice(tt, 1), tt = bt.excludedMeshes.indexOf(this), -1 !== tt && bt.excludedMeshes.splice(tt, 1);
              const pt = bt.getShadowGenerators();
              if (pt) {
                const ht = pt.values();
                for (let pt = ht.next(); !0 !== pt.done; pt = ht.next()) {
                  const ht = pt.value.getShadowMap();
                  ht && ht.renderList && (tt = ht.renderList.indexOf(this), -1 !== tt && ht.renderList.splice(tt, 1))
                }
              }
            }
            this.releaseSubMeshes(Lt._isDisposing);
            const At = Lt.Vr();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, At.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), At.wipeCaches(), Lt.xJ(this), this._parentContainer) {
              const tt = this._parentContainer.meshes.indexOf(this);
              tt > -1 && this._parentContainer.meshes.splice(tt, 1), this._parentContainer = null
            }
            if (ht && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !tt)
              for (pt = 0; pt < Lt.eW.length; pt++) Lt.eW[pt].emitter === this && (Lt.eW[pt].dispose(), pt--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(tt, ht)
          }
          _initFacetData() {
            const tt = this._internalAbstractMeshDataInfo._facetData;
            tt.facetNormals || (tt.facetNormals = []), tt.facetPositions || (tt.facetPositions = []), tt.facetPartitioning || (tt.facetPartitioning = new Array), tt.facetNb = this.UUt().length / 3 | 0, tt.partitioningSubdivisions = tt.partitioningSubdivisions ? tt.partitioningSubdivisions : 10, tt.partitioningBBoxRatio = tt.partitioningBBoxRatio ? tt.partitioningBBoxRatio : 1.01;
            for (let pt = 0; pt < tt.facetNb; pt++) tt.facetNormals[pt] = At.s.Zero(), tt.facetPositions[pt] = At.s.Zero();
            return tt.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const tt = this._internalAbstractMeshDataInfo._facetData;
            tt.facetDataEnabled || this._initFacetData();
            const pt = this.getVerticesData(bt.l.PositionKind),
              ht = this.UUt(),
              Lt = this.getVerticesData(bt.l.NormalKind)?.slice(),
              Rt = this.I6();
            if (tt.facetDepthSort && !tt.facetDepthSortEnabled) {
              if (tt.facetDepthSortEnabled = !0, ht instanceof Uint16Array) tt.depthSortedIndices = new Uint16Array(ht);
              else if (ht instanceof Uint32Array) tt.depthSortedIndices = new Uint32Array(ht);
              else {
                let pt = !1;
                for (let tt = 0; tt < ht.length; tt++)
                  if (ht[tt] > 65535) {
                    pt = !0;
                    break
                  } tt.depthSortedIndices = pt ? new Uint32Array(ht) : new Uint16Array(ht)
              }
              if (tt.facetDepthSortFunction = function(tt, pt) {
                  return pt.sqDistance - tt.sqDistance
                }, !tt.facetDepthSortFrom) {
                const pt = this.bJ().activeCamera;
                tt.facetDepthSortFrom = pt ? pt.position : At.s.Zero()
              }
              tt.depthSortedFacets = [];
              for (let pt = 0; pt < tt.facetNb; pt++) {
                const ht = {
                  ind: 3 * pt,
                  sqDistance: 0
                };
                tt.depthSortedFacets.push(ht)
              }
              tt.invertedMatrix = At.c.Identity(), tt.facetDepthSortOrigin = At.s.Zero()
            }
            tt.bbSize.x = Rt.maximum.x - Rt.minimum.x > It.d ? Rt.maximum.x - Rt.minimum.x : It.d, tt.bbSize.y = Rt.maximum.y - Rt.minimum.y > It.d ? Rt.maximum.y - Rt.minimum.y : It.d, tt.bbSize.z = Rt.maximum.z - Rt.minimum.z > It.d ? Rt.maximum.z - Rt.minimum.z : It.d;
            let Gt = tt.bbSize.x > tt.bbSize.y ? tt.bbSize.x : tt.bbSize.y;
            if (Gt = Gt > tt.bbSize.z ? Gt : tt.bbSize.z, tt.subDiv.max = tt.partitioningSubdivisions, tt.subDiv.X = Math.floor(tt.subDiv.max * tt.bbSize.x / Gt), tt.subDiv.Y = Math.floor(tt.subDiv.max * tt.bbSize.y / Gt), tt.subDiv.Z = Math.floor(tt.subDiv.max * tt.bbSize.z / Gt), tt.subDiv.X = tt.subDiv.X < 1 ? 1 : tt.subDiv.X, tt.subDiv.Y = tt.subDiv.Y < 1 ? 1 : tt.subDiv.Y, tt.subDiv.Z = tt.subDiv.Z < 1 ? 1 : tt.subDiv.Z, tt.facetParameters.facetNormals = this.getFacetLocalNormals(), tt.facetParameters.facetPositions = this.getFacetLocalPositions(), tt.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), tt.facetParameters.bInfo = Rt, tt.facetParameters.bbSize = tt.bbSize, tt.facetParameters.subDiv = tt.subDiv, tt.facetParameters.ratio = this.partitioningBBoxRatio, tt.facetParameters.depthSort = tt.facetDepthSort, tt.facetDepthSort && tt.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(tt.invertedMatrix), At.s.TransformCoordinatesToRef(tt.facetDepthSortFrom, tt.invertedMatrix, tt.facetDepthSortOrigin), tt.facetParameters.distanceTo = tt.facetDepthSortOrigin), tt.facetParameters.depthSortedFacets = tt.depthSortedFacets, Lt && Ut.b.ComputeNormals(pt, ht, Lt, tt.facetParameters), tt.facetDepthSort && tt.facetDepthSortEnabled) {
              tt.depthSortedFacets.sort(tt.facetDepthSortFunction);
              const pt = tt.depthSortedIndices.length / 3 | 0;
              for (let Lt = 0; Lt < pt; Lt++) {
                const pt = tt.depthSortedFacets[Lt].ind;
                tt.depthSortedIndices[3 * Lt] = ht[pt], tt.depthSortedIndices[3 * Lt + 1] = ht[pt + 1], tt.depthSortedIndices[3 * Lt + 2] = ht[pt + 2]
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
            const pt = At.s.Zero();
            return this.getFacetPositionToRef(tt, pt), pt
          }
          getFacetPositionToRef(tt, pt) {
            const ht = this.getFacetLocalPositions()[tt],
              Lt = this.getWorldMatrix();
            return At.s.TransformCoordinatesToRef(ht, Lt, pt), this
          }
          getFacetNormal(tt) {
            const pt = At.s.Zero();
            return this.getFacetNormalToRef(tt, pt), pt
          }
          getFacetNormalToRef(tt, pt) {
            const ht = this.getFacetLocalNormals()[tt];
            return At.s.TransformNormalToRef(ht, this.getWorldMatrix(), pt), this
          }
          getFacetsAtLocalCoordinates(tt, pt, ht) {
            const Lt = this.I6(),
              Rt = this._internalAbstractMeshDataInfo._facetData,
              At = Math.floor((tt - Lt.minimum.x * Rt.partitioningBBoxRatio) * Rt.subDiv.X * Rt.partitioningBBoxRatio / Rt.bbSize.x),
              bt = Math.floor((pt - Lt.minimum.y * Rt.partitioningBBoxRatio) * Rt.subDiv.Y * Rt.partitioningBBoxRatio / Rt.bbSize.y),
              Ut = Math.floor((ht - Lt.minimum.z * Rt.partitioningBBoxRatio) * Rt.subDiv.Z * Rt.partitioningBBoxRatio / Rt.bbSize.z);
            return At < 0 || At > Rt.subDiv.max || bt < 0 || bt > Rt.subDiv.max || Ut < 0 || Ut > Rt.subDiv.max ? null : Rt.facetPartitioning[At + Rt.subDiv.max * bt + Rt.subDiv.max * Rt.subDiv.max * Ut]
          }
          getClosestFacetAtCoordinates(tt, pt, ht, Lt) {
            let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Ut = this.getWorldMatrix(),
              Gt = At.n.Matrix[5];
            Ut.invertToRef(Gt);
            const et = At.n.ar[8];
            At.s.TransformCoordinatesFromFloatsToRef(tt, pt, ht, Gt, et);
            const kt = this.getClosestFacetAtLocalCoordinates(et.x, et.y, et.z, Lt, Rt, bt);
            return Lt && At.s.TransformCoordinatesFromFloatsToRef(Lt.x, Lt.y, Lt.z, Ut, Lt), kt
          }
          getClosestFacetAtLocalCoordinates(tt, pt, ht, Lt) {
            let Rt, At, bt, Ut, Gt, et, kt, mt, Tt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Ot = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              rt = null;
            const ft = this.getFacetLocalPositions(),
              Kt = this.getFacetLocalNormals(),
              it = this.getFacetsAtLocalCoordinates(tt, pt, ht);
            if (!it) return null;
            let qt, ot, It, Qt, Yt = Number.MAX_VALUE;
            for (let Bt = 0; Bt < it.length; Bt++) ot = it[Bt], It = Kt[ot], Qt = ft[ot], Ut = (tt - Qt.x) * It.x + (pt - Qt.y) * It.y + (ht - Qt.z) * It.z, (!Tt || Tt && Ot && Ut >= 0 || Tt && !Ot && Ut <= 0) && (Ut = It.x * Qt.x + It.y * Qt.y + It.z * Qt.z, Gt = -(It.x * tt + It.y * pt + It.z * ht - Ut) / (It.x * It.x + It.y * It.y + It.z * It.z), et = tt + It.x * Gt, kt = pt + It.y * Gt, mt = ht + It.z * Gt, Rt = et - tt, At = kt - pt, bt = mt - ht, qt = Rt * Rt + At * At + bt * bt, qt < Yt && (Yt = qt, rt = ot, Lt && (Lt.x = et, Lt.y = kt, Lt.z = mt)));
            return rt
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const tt = this._internalAbstractMeshDataInfo._facetData;
            return tt.facetDataEnabled && (tt.facetDataEnabled = !1, tt.facetPositions = [], tt.facetNormals = [], tt.facetPartitioning = new Array, tt.facetParameters = {}, tt.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(tt, pt) {
            return this
          }
          createNormals(tt) {
            const pt = this.getVerticesData(bt.l.PositionKind),
              ht = this.UUt();
            let Lt;
            return Lt = this.isVerticesDataPresent(bt.l.NormalKind) ? this.getVerticesData(bt.l.NormalKind) : [], Ut.b.ComputeNormals(pt, ht, Lt, {
              useRightHandedSystem: this.bJ().useRightHandedSystem
            }), this.setVerticesData(bt.l.NormalKind, Lt, tt), this
          }
          async optimizeIndicesAsync() {
            const tt = this.UUt();
            if (!tt) return this;
            const {
              OptimizeIndices: pt
            } = await ht.e(717).then((() => ht(58707)));
            return pt(tt), this.setIndices(tt, this.getTotalVertices()), this
          }
          alignWithNormal(tt, pt) {
            pt || (pt = Qt.b.Y);
            const ht = At.n.ar[0],
              Lt = At.n.ar[1];
            return At.s.CrossToRef(pt, tt, Lt), At.s.CrossToRef(tt, Lt, ht), this.rotationQuaternion ? At.g.RotationQuaternionFromAxisToRef(ht, tt, Lt, this.rotationQuaternion) : At.s.RotationFromAxisToRef(ht, tt, Lt, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, Kt.k)("EdgesRenderer")
          }
          enableEdgesRendering(tt, pt, ht) {
            throw (0, Kt.k)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.eW.filter((tt => tt.emitter === this))
          }
        }, (() => {
          const ht = "function" === typeof Symbol && Symbol.metadata ? Object.create(Tt[Symbol.metadata] ?? null) : void 0;
          pt = [Bt.j.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, Lt.h)(tt, null, pt, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: tt => "_ApplySkeleton" in tt,
              get: tt => tt._ApplySkeleton
            },
            metadata: ht
          }, null, Ot), ht && Object.defineProperty(tt, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ht
          })
        })(), tt.OCCLUSION_TYPE_NONE = ((0, Lt.l)(tt, Ot), 0), tt.OCCLUSION_TYPE_OPTIMISTIC = 1, tt.OCCLUSION_TYPE_STRICT = 2, tt.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, tt.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, tt.CULLINGSTRATEGY_STANDARD = 0, tt.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, tt.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, tt.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, tt.DefaultIsPickable = !0, tt
      })(),
      Wt = !1;

    function ut() {
      Wt || (Wt = !0, (0, Mt.e)("BABYLON.AbstractMesh", dt))
    }(Ot = dt.prototype).createOrUpdateSubmeshesOctree ?? (Ot.createOrUpdateSubmeshesOctree = (0, Kt.j)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (rt = dt.prototype).getPhysicsImpostor ?? (rt.getPhysicsImpostor = (0, Kt.j)("AbstractMesh", "getPhysicsImpostor")), (ft = dt.prototype).setPhysicsLinkWith ?? (ft.setPhysicsLinkWith = (0, Kt.j)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(dt.prototype, "occlusionRetryCount") || Object.defineProperty(dt.prototype, "occlusionRetryCount", (0, Kt.g)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(dt.prototype, "occlusionType") || Object.defineProperty(dt.prototype, "occlusionType", (0, Kt.g)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(dt.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(dt.prototype, "occlusionQueryAlgorithmType", (0, Kt.g)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(dt.prototype, "isOccluded") || Object.defineProperty(dt.prototype, "isOccluded", (0, Kt.g)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(dt.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(dt.prototype, "isOcclusionQueryInProgress", (0, Kt.g)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(dt.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(dt.prototype, "forceRenderingWhenOccluded", (0, Kt.g)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(dt.prototype, "occlusionForRenderPassId") || Object.defineProperty(dt.prototype, "occlusionForRenderPassId", (0, Kt.g)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(dt.prototype, "decalMap") || Object.defineProperty(dt.prototype, "decalMap", (0, Kt.g)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(dt.prototype, "R6") || Object.defineProperty(dt.prototype, "R6", (0, Kt.g)("AbstractMesh", "R6")), Object.getOwnPropertyDescriptor(dt.prototype, "physicsImpostor") || Object.defineProperty(dt.prototype, "physicsImpostor", (0, Kt.g)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(dt.prototype, "showBoundingBox") || Object.defineProperty(dt.prototype, "showBoundingBox", (0, Kt.g)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(dt.prototype, "edgesRenderer") || Object.defineProperty(dt.prototype, "edgesRenderer", (0, Kt.g)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(dt.prototype, "renderOutline") || Object.defineProperty(dt.prototype, "renderOutline", (0, Kt.g)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(dt.prototype, "renderOverlay") || Object.defineProperty(dt.prototype, "renderOverlay", (0, Kt.g)("AbstractMesh", "renderOverlay"))
  },
  45261: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => it
    });
    var Lt = ht(41225),
      Rt = ht(41329),
      At = ht(45254),
      bt = ht(44980),
      Ut = ht(45129),
      Gt = ht(45269),
      et = ht(45141),
      kt = ht(44928),
      mt = ht(42964),
      Tt = ht(44863),
      Ot = ht(45153),
      rt = ht(41251),
      ft = ht(45274),
      Kt = ht(44897);
    class it {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(tt) {
        this._boundingBias ? this._boundingBias.Jw(tt) : this._boundingBias = tt.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(tt) {
        const pt = new it(it.RandomId(), tt.bJ());
        return pt.applyToMesh(tt), pt
      }
      get meshes() {
        return this._meshes
      }
      constructor(tt, pt, ht) {
        let Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new Lt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new Lt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = pt || rt.d.LastCreatedScene, this._scene && (this.id = tt, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.Vr(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = Rt, null !== bt && (this._totalVertices = bt), ht ? this.setAllVerticesData(ht, Rt) : null === bt && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), At && (this.applyToMesh(At), At.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      bJ() {
        return this._scene
      }
      Vr() {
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
        for (const pt in this._vertexBuffers) tt.add(this._vertexBuffers[pt].getWrapperBuffer());
        tt.forEach((tt => {
          tt._rebuild()
        }))
      }
      setAllVerticesData(tt, pt) {
        tt.applyToGeometry(this, pt), this._notifyUpdate()
      }
      setVerticesData(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        ht && Array.isArray(pt) && (pt = new Float32Array(pt));
        const Rt = new bt.l(this._engine, pt, tt, {
          updatable: ht,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: Lt,
          label: "Geometry_" + this.id + "_" + tt
        });
        this.setVerticesBuffer(Rt)
      }
      removeVerticesData(tt) {
        this._vertexBuffers[tt] && (this._vertexBuffers[tt].dispose(), delete this._vertexBuffers[tt]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const Rt = tt.getKind();
        this._vertexBuffers[Rt] && ht && this._vertexBuffers[Rt].dispose(), tt._buffer && tt._ownsBuffer && tt._buffer._increaseReferences(), this._vertexBuffers[Rt] = tt;
        const At = this._meshes,
          Ut = At.length;
        if (Rt === bt.l.PositionKind) {
          this._totalVertices = pt ?? tt._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : tt.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const ht = this._extend && this._extend.minimum || new Lt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            Rt = this._extend && this._extend.maximum || new Lt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let tt = 0; tt < Ut; tt++) {
            const pt = At[tt];
            pt.buildBoundingInfo(ht, Rt), pt._createGlobalSubMesh(pt.isUnIndexed), pt.computeWorldMatrix(!0), pt.synchronizeInstances()
          }
        }
        this._notifyUpdate(Rt)
      }
      updateVerticesDataDirectly(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Rt = this.getVertexBuffer(tt);
        Rt && (Rt.updateDirectly(pt, ht, Lt), this._notifyUpdate(tt))
      }
      updateVerticesData(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = this.getVertexBuffer(tt);
        Lt && (Lt.update(pt), tt === bt.l.PositionKind && this._updateBoundingInfo(ht, pt), this._notifyUpdate(tt))
      }
      _updateBoundingInfo(tt, pt) {
        if (tt && this._updateExtend(pt), this._resetPointsArrayCache(), tt) {
          const tt = this._meshes;
          for (const pt of tt) {
            pt.hasBoundingInfo ? pt.I6().reConstruct(this._extend.minimum, this._extend.maximum) : pt.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const tt = pt.FX;
            for (const pt of tt) pt.refreshBoundingInfo()
          }
        }
      }
      _bind(tt, pt, ht, Lt) {
        if (!tt) return;
        void 0 === pt && (pt = this._indexBuffer);
        const Rt = this.getVertexBuffers();
        if (!Rt) return;
        if (pt != this._indexBuffer || !this._vertexArrayObjects && !Lt) return void this._engine.bindBuffers(Rt, pt, tt, ht);
        const At = Lt || this._vertexArrayObjects,
          bt = this._engine;
        At[tt.key] || (At[tt.key] = bt.recordVertexArrayObject(Rt, pt, tt, ht)), bt.bindVertexArrayObject(At[tt.key], pt)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(tt, pt, ht) {
        const Lt = this.getVertexBuffer(tt);
        return Lt ? Lt.getFloatData(this._totalVertices, ht || pt && 1 !== this._meshes.length) : null
      }
      copyVerticesData(tt, pt) {
        const ht = this.getVertexBuffer(tt);
        if (!ht) return;
        pt[tt] || (pt[tt] = new Float32Array(this._totalVertices * ht.getSize()));
        const Lt = ht.getData();
        Lt && (0, Kt.g)(Lt, ht.getSize(), ht.type, ht.byteOffset, ht.byteStride, ht.normalized, this._totalVertices, pt[tt])
      }
      isVertexBufferUpdatable(tt) {
        const pt = this._vertexBuffers[tt];
        return !!pt && pt.isUpdatable()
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
        let pt;
        if (!this._vertexBuffers && this._delayInfo)
          for (pt in this._delayInfo) tt.push(pt);
        else
          for (pt in this._vertexBuffers) tt.push(pt);
        return tt
      }
      updateIndices(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const Lt = tt.length !== this._indices.length;
            if (ht || (this._indices = tt.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, tt, pt), Lt)
              for (const tt of this._meshes) tt._createGlobalSubMesh(!0)
          } else this.setIndices(tt, null, !0)
      }
      setIndexBuffer(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = tt, this._totalVertices = pt, this._totalIndices = ht, tt.is32Bits = null === Lt ? pt > 65535 : Lt;
        for (const Rt of this._meshes) Rt._createGlobalSubMesh(!0), Rt.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = tt, this._indexBufferIsUpdatable = ht, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, ht, "Geometry_" + this.id + "_IndexBuffer")), void 0 != pt && (this._totalVertices = pt);
        for (const Rt of this._meshes) Rt._createGlobalSubMesh(!Lt), Rt.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      UUt(tt, pt) {
        if (!this.isReady()) return null;
        const ht = this._indices;
        return pt || tt && 1 !== this._meshes.length ? ht.slice() : ht
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        tt && this._vertexArrayObjects && this._vertexArrayObjects[tt.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[tt.key]), delete this._vertexArrayObjects[tt.key])
      }
      releaseForMesh(tt, pt) {
        const ht = this._meshes,
          Lt = ht.indexOf(tt); - 1 !== Lt && (ht.splice(Lt, 1), this._vertexArrayObjects && tt._invalidateInstanceVertexArrayObject(), tt._geometry = null, 0 === ht.length && pt && this.dispose())
      }
      applyToMesh(tt) {
        if (tt._geometry === this) return;
        const pt = tt._geometry;
        pt && pt.releaseForMesh(tt), this._vertexArrayObjects && tt._invalidateInstanceVertexArrayObject();
        const ht = this._meshes;
        tt._geometry = this, tt._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), ht.push(tt), this.isReady() ? this._applyToMesh(tt) : this._boundingInfo && tt.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!tt && (tt = this.getVerticesData(bt.l.PositionKind), !tt)) return;
          this._extend = (0, Ot.e)(tt, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(tt) {
        for (const pt in this._vertexBuffers) {
          const ht = this._vertexBuffers[pt];
          ht._buffer.getBuffer() || ht.create(), pt === bt.l.PositionKind && (this._extend || this._updateExtend(), tt.buildBoundingInfo(this._extend.minimum, this._extend.maximum), tt._createGlobalSubMesh(tt.isUnIndexed), tt._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), tt._syncGeometryWithMorphTargetManager(), tt.synchronizeInstances()
      }
      _notifyUpdate(tt) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, tt), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const pt of this._meshes) pt._markSubMeshesAsAttributesDirty()
      }
      load(tt, pt) {
        2 !== this.delayLoadState && (this.isReady() ? pt && pt() : (this.delayLoadState = 2, this._queueLoad(tt, pt)))
      }
      _queueLoad(tt, pt) {
        this.delayLoadingFile && (tt.addPendingData(this), (async () => {
          try {
            const ht = await tt._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void tt.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(ht), this), this.delayLoadState = 1, this._delayInfo = [], tt.removePendingData(this);
            const Lt = this._meshes,
              Rt = Lt.length;
            for (let tt = 0; tt < Rt; tt++) this._applyToMesh(Lt[tt]);
            pt && pt()
          } catch (ht) {
            tt.removePendingData(this), tt.mF || mt.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${ht}`)
          }
        })())
      }
      toLeftHanded() {
        const tt = this.UUt(!1);
        if (null != tt && tt.length > 0) {
          for (let pt = 0; pt < tt.length; pt += 3) {
            const ht = tt[pt + 0];
            tt[pt + 0] = tt[pt + 2], tt[pt + 2] = ht
          }
          this.setIndices(tt)
        }
        const pt = this.getVerticesData(bt.l.PositionKind, !1);
        if (null != pt && pt.length > 0) {
          for (let tt = 0; tt < pt.length; tt += 3) pt[tt + 2] = -pt[tt + 2];
          this.setVerticesData(bt.l.PositionKind, pt, !1)
        }
        const ht = this.getVerticesData(bt.l.NormalKind, !1);
        if (null != ht && ht.length > 0) {
          for (let tt = 0; tt < ht.length; tt += 3) ht[tt + 2] = -ht[tt + 2];
          this.setVerticesData(bt.l.NormalKind, ht, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const tt = this.getVerticesData(bt.l.PositionKind);
        if (!tt || 0 === tt.length) return !1;
        for (let pt = 3 * this._positionsCache.length, ht = this._positionsCache.length; pt < tt.length; pt += 3, ++ht) this._positionsCache[ht] = Lt.s.FromArray(tt, pt);
        for (let pt = 0, ht = 0; pt < tt.length; pt += 3, ++ht) this._positionsCache[ht].set(tt[0 + pt], tt[1 + pt], tt[2 + pt]);
        return this._positionsCache.length = tt.length / 3, this._positions = this._positionsCache, !0
      }
      mF() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const ht in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[ht]);
          this._vertexArrayObjects = {};
          const tt = this._meshes,
            pt = tt.length;
          for (let ht = 0; ht < pt; ht++) tt[ht]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const tt = this._meshes,
          pt = tt.length;
        let ht;
        for (ht = 0; ht < pt; ht++) this.releaseForMesh(tt[ht]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const Lt in this._vertexBuffers) this._vertexBuffers[Lt].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const tt = this._parentContainer.geometries.indexOf(this);
          tt > -1 && this._parentContainer.geometries.splice(tt, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(tt) {
        const pt = new it(tt, this._scene),
          ht = this.UUt(void 0, !0);
        ht && pt.setIndices(ht);
        let Lt, Rt = !1;
        for (Lt in this._vertexBuffers) {
          const tt = this.getVertexBuffer(Lt),
            ht = tt.getData();
          if (!ht) continue;
          const At = tt.isUpdatable(),
            Ut = tt.getSize(),
            {
              type: Gt,
              byteOffset: et,
              byteStride: kt,
              normalized: mt
            } = tt;
          Rt = Rt || At;
          let Tt = this._totalVertices;
          if (tt.getIsInstanced()) {
            let tt;
            tt = ht instanceof Array ? 4 * ht.length : ht.byteLength, Tt = tt / kt
          }
          const Ot = (0, Kt.t)(ht, Ut, Gt, et, kt, Tt, !0),
            rt = new bt.l(this._engine, Ot, Lt, {
              updatable: At,
              useBytes: !1,
              stride: Ut,
              size: Ut,
              offset: 0,
              type: Gt,
              normalized: mt,
              takeBufferOwnership: !0,
              instanced: tt.getIsInstanced()
            });
          pt.setVerticesBuffer(rt, Tt)
        }
        for (Lt in pt._updatable = Rt, pt.delayLoadState = this.delayLoadState, pt.delayLoadingFile = this.delayLoadingFile, pt._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) pt._delayInfo = pt._delayInfo || [], pt._delayInfo.push(Lt);
        return pt._boundingInfo = new et.b(this._extend.minimum, this._extend.maximum), pt
      }
      serialize() {
        const tt = {};
        return tt.id = this.id, tt.uniqueId = this.uniqueId, tt.updatable = this._updatable, Tt.d && Tt.d.HasTags(this) && (tt.tags = Tt.d.GetTags(this)), tt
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
        return this.isVerticesDataPresent(bt.l.PositionKind) && (tt.positions = this._toNumberArray(this.getVerticesData(bt.l.PositionKind)), this.isVertexBufferUpdatable(bt.l.PositionKind) && (tt.positionsUpdatable = !0)), this.isVerticesDataPresent(bt.l.NormalKind) && (tt.normals = this._toNumberArray(this.getVerticesData(bt.l.NormalKind)), this.isVertexBufferUpdatable(bt.l.NormalKind) && (tt.normalsUpdatable = !0)), this.isVerticesDataPresent(bt.l.TangentKind) && (tt.tangents = this._toNumberArray(this.getVerticesData(bt.l.TangentKind)), this.isVertexBufferUpdatable(bt.l.TangentKind) && (tt.tangentsUpdatable = !0)), this.isVerticesDataPresent(bt.l.UVKind) && (tt.uvs = this._toNumberArray(this.getVerticesData(bt.l.UVKind)), this.isVertexBufferUpdatable(bt.l.UVKind) && (tt.uvsUpdatable = !0)), this.isVerticesDataPresent(bt.l.UV2Kind) && (tt.uvs2 = this._toNumberArray(this.getVerticesData(bt.l.UV2Kind)), this.isVertexBufferUpdatable(bt.l.UV2Kind) && (tt.uvs2Updatable = !0)), this.isVerticesDataPresent(bt.l.UV3Kind) && (tt.uvs3 = this._toNumberArray(this.getVerticesData(bt.l.UV3Kind)), this.isVertexBufferUpdatable(bt.l.UV3Kind) && (tt.uvs3Updatable = !0)), this.isVerticesDataPresent(bt.l.UV4Kind) && (tt.uvs4 = this._toNumberArray(this.getVerticesData(bt.l.UV4Kind)), this.isVertexBufferUpdatable(bt.l.UV4Kind) && (tt.uvs4Updatable = !0)), this.isVerticesDataPresent(bt.l.UV5Kind) && (tt.uvs5 = this._toNumberArray(this.getVerticesData(bt.l.UV5Kind)), this.isVertexBufferUpdatable(bt.l.UV5Kind) && (tt.uvs5Updatable = !0)), this.isVerticesDataPresent(bt.l.UV6Kind) && (tt.uvs6 = this._toNumberArray(this.getVerticesData(bt.l.UV6Kind)), this.isVertexBufferUpdatable(bt.l.UV6Kind) && (tt.uvs6Updatable = !0)), this.isVerticesDataPresent(bt.l.ColorKind) && (tt.colors = this._toNumberArray(this.getVerticesData(bt.l.ColorKind)), this.isVertexBufferUpdatable(bt.l.ColorKind) && (tt.colorsUpdatable = !0)), this.isVerticesDataPresent(bt.l.MatricesIndicesKind) && (tt.matricesIndices = this._toNumberArray(this.getVerticesData(bt.l.MatricesIndicesKind)), tt.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(bt.l.MatricesIndicesKind) && (tt.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(bt.l.MatricesWeightsKind) && (tt.matricesWeights = this._toNumberArray(this.getVerticesData(bt.l.MatricesWeightsKind)), this.isVertexBufferUpdatable(bt.l.MatricesWeightsKind) && (tt.matricesWeightsUpdatable = !0)), tt.indices = this._toNumberArray(this.UUt()), tt
      }
      static ExtractFromMesh(tt, pt) {
        const ht = tt._geometry;
        return ht ? ht.copy(pt) : null
      }
      static RandomId() {
        return kt.j.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(tt, pt) {
        for (let ht = 0; ht < pt.geometries.length; ht++)
          if (pt.geometries[ht]._loadedUniqueId === tt) return pt.geometries[ht];
        return null
      }
      static _ImportGeometry(tt, pt) {
        const ht = pt.bJ(),
          Lt = tt.geometryUniqueId,
          At = tt.geometryId;
        if (Lt || At) {
          const tt = Lt ? this._GetGeometryByLoadedUniqueId(Lt, ht) : ht.getGeometryById(At);
          tt && tt.applyToMesh(pt)
        } else if (tt instanceof ArrayBuffer) {
          const ht = pt._binaryInfo;
          if (ht.positionsAttrDesc && ht.positionsAttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.positionsAttrDesc.offset, ht.positionsAttrDesc.count);
            pt.setVerticesData(bt.l.PositionKind, Lt, !1)
          }
          if (ht.normalsAttrDesc && ht.normalsAttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.normalsAttrDesc.offset, ht.normalsAttrDesc.count);
            pt.setVerticesData(bt.l.NormalKind, Lt, !1)
          }
          if (ht.tangetsAttrDesc && ht.tangetsAttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.tangetsAttrDesc.offset, ht.tangetsAttrDesc.count);
            pt.setVerticesData(bt.l.TangentKind, Lt, !1)
          }
          if (ht.uvsAttrDesc && ht.uvsAttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.uvsAttrDesc.offset, ht.uvsAttrDesc.count);
            if (ft.d)
              for (let tt = 1; tt < Lt.length; tt += 2) Lt[tt] = 1 - Lt[tt];
            pt.setVerticesData(bt.l.UVKind, Lt, !1)
          }
          if (ht.uvs2AttrDesc && ht.uvs2AttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.uvs2AttrDesc.offset, ht.uvs2AttrDesc.count);
            if (ft.d)
              for (let tt = 1; tt < Lt.length; tt += 2) Lt[tt] = 1 - Lt[tt];
            pt.setVerticesData(bt.l.UV2Kind, Lt, !1)
          }
          if (ht.uvs3AttrDesc && ht.uvs3AttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.uvs3AttrDesc.offset, ht.uvs3AttrDesc.count);
            if (ft.d)
              for (let tt = 1; tt < Lt.length; tt += 2) Lt[tt] = 1 - Lt[tt];
            pt.setVerticesData(bt.l.UV3Kind, Lt, !1)
          }
          if (ht.uvs4AttrDesc && ht.uvs4AttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.uvs4AttrDesc.offset, ht.uvs4AttrDesc.count);
            if (ft.d)
              for (let tt = 1; tt < Lt.length; tt += 2) Lt[tt] = 1 - Lt[tt];
            pt.setVerticesData(bt.l.UV4Kind, Lt, !1)
          }
          if (ht.uvs5AttrDesc && ht.uvs5AttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.uvs5AttrDesc.offset, ht.uvs5AttrDesc.count);
            if (ft.d)
              for (let tt = 1; tt < Lt.length; tt += 2) Lt[tt] = 1 - Lt[tt];
            pt.setVerticesData(bt.l.UV5Kind, Lt, !1)
          }
          if (ht.uvs6AttrDesc && ht.uvs6AttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.uvs6AttrDesc.offset, ht.uvs6AttrDesc.count);
            if (ft.d)
              for (let tt = 1; tt < Lt.length; tt += 2) Lt[tt] = 1 - Lt[tt];
            pt.setVerticesData(bt.l.UV6Kind, Lt, !1)
          }
          if (ht.colorsAttrDesc && ht.colorsAttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.colorsAttrDesc.offset, ht.colorsAttrDesc.count);
            pt.setVerticesData(bt.l.ColorKind, Lt, !1, ht.colorsAttrDesc.stride)
          }
          if (ht.matricesIndicesAttrDesc && ht.matricesIndicesAttrDesc.count > 0) {
            const Lt = new Int32Array(tt, ht.matricesIndicesAttrDesc.offset, ht.matricesIndicesAttrDesc.count),
              Rt = [];
            for (let tt = 0; tt < Lt.length; tt++) {
              const pt = Lt[tt];
              Rt.push(255 & pt), Rt.push((65280 & pt) >> 8), Rt.push((16711680 & pt) >> 16), Rt.push(pt >> 24 & 255)
            }
            pt.setVerticesData(bt.l.MatricesIndicesKind, Rt, !1)
          }
          if (ht.matricesIndicesExtraAttrDesc && ht.matricesIndicesExtraAttrDesc.count > 0) {
            const Lt = new Int32Array(tt, ht.matricesIndicesExtraAttrDesc.offset, ht.matricesIndicesExtraAttrDesc.count),
              Rt = [];
            for (let tt = 0; tt < Lt.length; tt++) {
              const pt = Lt[tt];
              Rt.push(255 & pt), Rt.push((65280 & pt) >> 8), Rt.push((16711680 & pt) >> 16), Rt.push(pt >> 24 & 255)
            }
            pt.setVerticesData(bt.l.MatricesIndicesExtraKind, Rt, !1)
          }
          if (ht.matricesWeightsAttrDesc && ht.matricesWeightsAttrDesc.count > 0) {
            const Lt = new Float32Array(tt, ht.matricesWeightsAttrDesc.offset, ht.matricesWeightsAttrDesc.count);
            pt.setVerticesData(bt.l.MatricesWeightsKind, Lt, !1)
          }
          if (ht.indicesAttrDesc && ht.indicesAttrDesc.count > 0) {
            const Lt = new Int32Array(tt, ht.indicesAttrDesc.offset, ht.indicesAttrDesc.count);
            pt.setIndices(Lt, null)
          }
          if (ht.subMeshesAttrDesc && ht.subMeshesAttrDesc.count > 0) {
            const Lt = new Int32Array(tt, ht.subMeshesAttrDesc.offset, 5 * ht.subMeshesAttrDesc.count);
            pt.FX = [];
            for (let tt = 0; tt < ht.subMeshesAttrDesc.count; tt++) {
              const ht = Lt[5 * tt + 0],
                Rt = Lt[5 * tt + 1],
                At = Lt[5 * tt + 2],
                bt = Lt[5 * tt + 3],
                Gt = Lt[5 * tt + 4];
              Ut.d.AddToMesh(ht, Rt, At, bt, Gt, pt)
            }
          }
        } else if (tt.positions && tt.normals && tt.indices) {
          if (pt.setVerticesData(bt.l.PositionKind, tt.positions, tt.positions._updatable || tt.positionsUpdatable), pt.setVerticesData(bt.l.NormalKind, tt.normals, tt.normals._updatable || tt.normalsUpdatable), tt.tangents && pt.setVerticesData(bt.l.TangentKind, tt.tangents, tt.tangents._updatable || tt.tangentsUpdatable), tt.uvs && pt.setVerticesData(bt.l.UVKind, tt.uvs, tt.uvs._updatable || tt.uvsUpdatable), tt.uvs2 && pt.setVerticesData(bt.l.UV2Kind, tt.uvs2, tt.uvs2._updatable || tt.uvs2Updatable), tt.uvs3 && pt.setVerticesData(bt.l.UV3Kind, tt.uvs3, tt.uvs3._updatable || tt.uvs3Updatable), tt.uvs4 && pt.setVerticesData(bt.l.UV4Kind, tt.uvs4, tt.uvs4._updatable || tt.uvs4Updatable), tt.uvs5 && pt.setVerticesData(bt.l.UV5Kind, tt.uvs5, tt.uvs5._updatable || tt.uvs5Updatable), tt.uvs6 && pt.setVerticesData(bt.l.UV6Kind, tt.uvs6, tt.uvs6._updatable || tt.uvs6Updatable), tt.colors && pt.setVerticesData(bt.l.ColorKind, Rt.e.CheckColors4(tt.colors, tt.positions.length / 3), tt.colors._updatable), tt.matricesIndices)
            if (tt.matricesIndices._isExpanded || tt.matricesIndicesExpanded) delete tt.matricesIndices._isExpanded, delete tt.matricesIndicesExpanded, pt.setVerticesData(bt.l.MatricesIndicesKind, tt.matricesIndices, tt.matricesIndices._updatable || tt.matricesIndicesUpdatable);
            else {
              const ht = [];
              for (let pt = 0; pt < tt.matricesIndices.length; pt++) {
                const Lt = tt.matricesIndices[pt];
                ht.push(255 & Lt), ht.push((65280 & Lt) >> 8), ht.push((16711680 & Lt) >> 16), ht.push(Lt >> 24 & 255)
              }
              pt.setVerticesData(bt.l.MatricesIndicesKind, ht, tt.matricesIndices._updatable || tt.matricesIndicesUpdatable)
            } if (tt.matricesIndicesExtra)
            if (tt.matricesIndicesExtraExpanded || tt.matricesIndicesExtra._isExpanded) delete tt.matricesIndices._isExpanded, delete tt.matricesIndicesExtraExpanded, pt.setVerticesData(bt.l.MatricesIndicesExtraKind, tt.matricesIndicesExtra, tt.matricesIndicesExtra._updatable || tt.matricesIndicesExtraUpdatable);
            else {
              const ht = [];
              for (let pt = 0; pt < tt.matricesIndicesExtra.length; pt++) {
                const Lt = tt.matricesIndicesExtra[pt];
                ht.push(255 & Lt), ht.push((65280 & Lt) >> 8), ht.push((16711680 & Lt) >> 16), ht.push(Lt >> 24 & 255)
              }
              pt.setVerticesData(bt.l.MatricesIndicesExtraKind, ht, tt.matricesIndicesExtra._updatable || tt.matricesIndicesExtraUpdatable)
            } tt.matricesWeights && (it._CleanMatricesWeights(tt, pt), pt.setVerticesData(bt.l.MatricesWeightsKind, tt.matricesWeights, tt.matricesWeights._updatable)), tt.matricesWeightsExtra && pt.setVerticesData(bt.l.MatricesWeightsExtraKind, tt.matricesWeightsExtra, tt.matricesWeights._updatable), pt.setIndices(tt.indices, null)
        }
        if (tt.FX) {
          pt.FX = [];
          for (let ht = 0; ht < tt.FX.length; ht++) {
            const Lt = tt.FX[ht];
            Ut.d.AddToMesh(Lt.materialIndex, Lt.verticesStart, Lt.verticesCount, Lt.indexStart, Lt.indexCount, pt)
          }
        }
        pt._shouldGenerateFlatShading && (pt.convertToFlatShadedMesh(), pt._shouldGenerateFlatShading = !1), pt.computeWorldMatrix(!0), ht.onMeshImportedObservable.notifyObservers(pt)
      }
      static _CleanMatricesWeights(tt, pt) {
        const ht = .001;
        if (!Gt.d.CleanBoneMatrixWeights) return;
        let Lt;
        if (!(tt.skeletonId > -1)) return;
        {
          const ht = pt.bJ().getLastSkeletonById(tt.skeletonId);
          if (!ht) return;
          Lt = ht.bones.length
        }
        const Rt = pt.getVerticesData(bt.l.MatricesIndicesKind),
          At = pt.getVerticesData(bt.l.MatricesIndicesExtraKind),
          Ut = tt.matricesWeights,
          et = tt.matricesWeightsExtra,
          kt = tt.numBoneInfluencer,
          mt = Ut.length;
        for (let bt = 0; bt < mt; bt += 4) {
          let tt = 0,
            pt = -1;
          for (let Lt = 0; Lt < 4; Lt++) {
            const Rt = Ut[bt + Lt];
            tt += Rt, Rt < ht && pt < 0 && (pt = Lt)
          }
          if (et)
            for (let Lt = 0; Lt < 4; Lt++) {
              const Rt = et[bt + Lt];
              tt += Rt, Rt < ht && pt < 0 && (pt = Lt + 4)
            }
          if ((pt < 0 || pt > kt - 1) && (pt = kt - 1), tt > ht) {
            const pt = 1 / tt;
            for (let tt = 0; tt < 4; tt++) Ut[bt + tt] *= pt;
            if (et)
              for (let tt = 0; tt < 4; tt++) et[bt + tt] *= pt
          } else pt >= 4 ? (et[bt + pt - 4] = 1 - tt, At[bt + pt - 4] = Lt) : (Ut[bt + pt] = 1 - tt, Rt[bt + pt] = Lt)
        }
        pt.setVerticesData(bt.l.MatricesIndicesKind, Rt), tt.matricesWeightsExtra && pt.setVerticesData(bt.l.MatricesIndicesExtraKind, At)
      }
      static Parse(tt, pt, ht) {
        const Rt = new it(tt.id, pt, void 0, tt.updatable);
        return Rt._loadedUniqueId = tt.uniqueId, Tt.d && Tt.d.AddTagsTo(Rt, tt.tags), tt.delayLoadingFile ? (Rt.delayLoadState = 4, Rt.delayLoadingFile = ht + tt.delayLoadingFile, Rt._boundingInfo = new et.b(Lt.s.FromArray(tt.boundingBoxMinimum), Lt.s.FromArray(tt.boundingBoxMaximum)), Rt._delayInfo = [], tt.hasUVs && Rt._delayInfo.push(bt.l.UVKind), tt.hasUVs2 && Rt._delayInfo.push(bt.l.UV2Kind), tt.hasUVs3 && Rt._delayInfo.push(bt.l.UV3Kind), tt.hasUVs4 && Rt._delayInfo.push(bt.l.UV4Kind), tt.hasUVs5 && Rt._delayInfo.push(bt.l.UV5Kind), tt.hasUVs6 && Rt._delayInfo.push(bt.l.UV6Kind), tt.hasColors && Rt._delayInfo.push(bt.l.ColorKind), tt.hasMatricesIndices && Rt._delayInfo.push(bt.l.MatricesIndicesKind), tt.hasMatricesWeights && Rt._delayInfo.push(bt.l.MatricesWeightsKind), Rt._delayLoadingFunction = At.b.ImportVertexData) : At.b.ImportVertexData(tt, Rt), pt.pushGeometry(Rt, !0), Rt
      }
    }
  },
  45308: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => mt,
      g: () => rt
    });
    var Lt = ht(41225),
      Rt = ht(42964),
      At = ht(45280),
      bt = ht(45242),
      Ut = ht(42956),
      Gt = ht(45285),
      et = ht(44980),
      kt = ht(41278);
    class mt extends At.e {
      constructor(tt, pt) {
        super(tt, pt.bJ()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, pt.ULt(this), this._sourceMesh = pt, this._unIndexed = pt._unIndexed, this.position.Jw(pt.position), this.rotation.Jw(pt.rotation), this.sm.Jw(pt.sm), pt.rotationQuaternion && (this.rotationQuaternion = pt.rotationQuaternion.clone()), this.animations = pt.animations.slice();
        for (const ht of pt.getAnimationRanges()) null != ht && this.createAnimationRange(ht.name, ht.from, ht.to);
        if (this.infiniteDistance = pt.infiniteDistance, this.setPivotMatrix(pt.getPivotMatrix()), pt.skeleton || pt.morphTargetManager || !pt.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const tt = pt.I6();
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
        this._sourceMesh?.receiveShadows !== tt && Rt.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(tt) {
        this._sourceMesh?.material !== tt && Rt.c.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(tt) {
        this._sourceMesh?.visibility !== tt && Rt.c.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(tt) {
        this._sourceMesh?.skeleton !== tt && Rt.c.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(tt) {
        this._sourceMesh && tt !== this._sourceMesh.renderingGroupId && Rt.c.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(tt) {
        this._sourceMesh && tt !== this._sourceMesh.meshBlendingTag && Rt.c.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get ckt() {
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
      getVerticesData(tt, pt, ht) {
        return this._sourceMesh.getVerticesData(tt, pt, ht)
      }
      copyVerticesData(tt, pt) {
        this._sourceMesh.copyVerticesData(tt, pt)
      }
      getVertexBuffer(tt, pt) {
        return this._sourceMesh.getVertexBuffer(tt, pt)
      }
      setVerticesData(tt, pt, ht, Lt) {
        return this.ckt && this.ckt.setVerticesData(tt, pt, ht, Lt), this.ckt
      }
      updateVerticesData(tt, pt, ht, Lt) {
        return this.ckt && this.ckt.updateVerticesData(tt, pt, ht, Lt), this.ckt
      }
      setIndices(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.ckt && this.ckt.setIndices(tt, pt), this.ckt
      }
      isVerticesDataPresent(tt) {
        return this._sourceMesh.isVerticesDataPresent(tt)
      }
      UUt() {
        return this._sourceMesh.UUt()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let tt, pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ht = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.I6().isLocked) return this;
        tt = "object" === typeof pt ? pt : {
          applySkeleton: pt,
          applyMorph: ht
        };
        const Lt = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(tt, null, et.l.PositionKind), Lt), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(tt, pt) {
        if (super._activate(tt, pt), this._sourceMesh.FX || Rt.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, tt), pt) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== Gt.h.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new Lt.c);
          const tt = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, Lt.n.ar[7].Jw(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.Jw(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.Jw(Lt.n.ar[7]), this._currentLOD._masterMesh = tt, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get qJ() {
        return !0
      }
      getLOD(tt) {
        if (!tt) return this;
        const pt = this.ckt.getLODLevels();
        if (pt && 0 !== pt.length) {
          const pt = this.I6();
          this._currentLOD = this.ckt.getLOD(tt, pt.Dkt)
        } else this._currentLOD = this.ckt;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(tt) {
        return this.ckt._preActivateForIntermediateRendering(tt)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.FX)
          for (let tt = 0; tt < this._sourceMesh.FX.length; tt++) this._sourceMesh.FX[tt].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.I6().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Lt = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(tt);
        if (Ut.b.DeepCopy(this, Lt, ["name", "FX", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "ckt", "qJ", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "Vkt", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "Rmt", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), pt && (Lt.parent = pt), !ht)
          for (let Rt = 0; Rt < this.bJ().meshes.length; Rt++) {
            const tt = this.bJ().meshes[Rt];
            tt.parent === this && tt.clone(tt.name, Lt)
          }
        return Lt.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(Lt), Lt
      }
      dispose(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.eLt(this), super.dispose(tt, pt)
      }
      _serializeAsParent(tt) {
        super._serializeAsParent(tt), tt.parentId = this._sourceMesh.uniqueId, tt.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Lt = this.clone("Clone of " + (this.name || this.id), tt || this.parent, !0, pt && pt.newSourcedMesh);
        Lt && ht && ht(this, Lt);
        for (const Rt of this.getChildTransformNodes(!0)) Rt.instantiateHierarchy(Lt, pt, ht);
        return Lt
      }
    }
    let Tt = !1;

    function Ot(tt, pt, ht, Lt, Rt) {
      for (let At = 0; At < pt.length; At++) {
        const bt = tt[pt[At]] ?? 0,
          Ut = Rt + ht[At];
        bt.toArray ? bt.toArray(Lt, Ut) : bt.copyToArray ? bt.copyToArray(Lt, Ut) : Lt[Ut] = bt
      }
    }

    function rt() {
      Tt || (Tt = !0, bt.b._instancedMeshFactory = (tt, pt) => {
        const ht = new mt(tt, pt);
        if (pt.R6) {
          ht.R6 = {};
          for (const tt in pt.R6) ht.R6[tt] = pt.R6[tt]
        }
        return ht
      }, bt.b.prototype.I9 = function(tt, pt) {
        if (!this.R6) {
          this.R6 = {};
          for (const tt of this.instances) tt.R6 = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.Vr().getCaps().vertexArrayObject ? {} : void 0
        }), this.R6[tt] = null, this._userInstancedBuffersStorage.strides[tt] = pt;
        const ht = this._userInstancedBuffersStorage;
        ht.interleavedKinds = [], ht.interleavedOffsets = [], ht.interleavedRowStride = 0;
        for (const Lt in ht.strides) ht.interleavedKinds.push(Lt), ht.interleavedOffsets.push(ht.interleavedRowStride), ht.interleavedRowStride += ht.strides[Lt];
        ht.interleavedData = new Float32Array(32 * ht.interleavedRowStride);
        for (const Lt in ht.interleavedBuffers) ht.interleavedBuffers[Lt].buffer.dispose();
        ht.interleavedBuffers = {}, ht.vertexBuffers[tt] = null;
        for (const Lt of this.instances) Lt.R6[tt] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, bt.b.prototype._processInstancedBuffers = function(tt, pt) {
        const ht = this._userInstancedBuffersStorage,
          Lt = ht.interleavedRowStride;
        if (!Lt) return;
        const Rt = tt ? tt.length : 0,
          At = (Rt + 1) * Lt;
        let bt = ht.interleavedData;
        if (bt.length < At) {
          let tt = bt.length;
          for (; tt < At;) tt *= 2;
          bt = ht.interleavedData = new Float32Array(tt)
        }
        const Ut = ht.interleavedKinds,
          Gt = ht.interleavedOffsets;
        let kt = 0;
        pt && (Ot(this.R6, Ut, Gt, bt, kt), kt += Lt);
        for (let et = 0; et < Rt; et++) Ot(tt[et].R6, Ut, Gt, bt, kt), kt += Lt;
        let mt = "shared",
          Tt = ht.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (mt = this._instanceDataStorage.engine.currentRenderPassId, ht.renderPasses || (ht.renderPasses = {}), ht.renderPasses[mt] || (ht.renderPasses[mt] = {}), Tt = ht.renderPasses[mt]);
        const rt = ht.interleavedBuffers[mt];
        let ft = !rt || rt.data !== bt;
        for (let et = 0; !ft && et < Ut.length; et++) ft = !Tt[Ut[et]];
        if (!ft) return void rt.buffer.updateDirectly(bt, 0);
        rt?.buffer.dispose();
        const Kt = new et.b(this.Vr(), bt, !0, Lt, !1, !0);
        for (let et = 0; et < Ut.length; et++) {
          const tt = Ut[et],
            pt = Kt.createVertexBuffer(tt, Gt[et], ht.strides[tt]);
          pt.hashCode += pt.byteOffset * 2 ** 24, Tt[tt] = pt
        }
        ht.interleavedBuffers[mt] = {
          buffer: Kt,
          data: bt
        }, this._invalidateInstanceVertexArrayObject()
      }, bt.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const tt in this._userInstancedBuffersStorage.vertexArrayObjects) this.Vr().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[tt]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, bt.b.prototype._disposeInstanceSpecificData = function() {
        for (const pt in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[pt].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const pt in this.R6) this._userInstancedBuffersStorage.vertexBuffers[pt] && this._userInstancedBuffersStorage.vertexBuffers[pt].dispose();
        const tt = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (tt) {
          for (const pt in tt) tt[pt].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.R6 = {}
      }, (0, kt.e)("BABYLON.InstancedMesh", mt))
    }
  },
  45242: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => St,
      c: () => tp,
      g: () => wt
    });
    var Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it = ht(41258),
      qt = ht(44928),
      ot = ht(44872),
      It = ht(42956),
      Qt = ht(44863),
      Yt = ht(45249),
      Bt = ht(45044),
      Dt = ht(41225),
      Mt = ht(41329),
      Ct = ht(45047),
      jt = ht(44980),
      lt = ht(45254),
      Xt = ht(45261),
      st = ht(45280),
      dt = ht(45129),
      Wt = ht(45120),
      ut = ht(45213),
      Pt = ht(45291),
      gt = ht(45269),
      Ft = ht(44854),
      nt = ht(42964),
      vt = ht(41278),
      Zt = ht(44716),
      yt = ht(45004);
    class Nt {
      constructor(tt, pt) {
        this.distanceOrScreenCoverage = tt, this.mesh = pt
      }
    }
    class wt {}
    class xt {
      constructor() {
        this.batchCache = new Vt(this), this.batchCacheReplacementModeInFrozenMode = new Vt(this), this.instancesBufferSize = 2048
      }
    }
    class Ht {
      constructor() {
        this.renderPasses = {}
      }
    }
    class Vt {
      constructor(tt) {
        this.parent = tt, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class ct {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class zt {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const Et = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class St extends st.e {
      static _GetDefaultSideOrientation(tt) {
        return tt || St.FRONTSIDE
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
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== tt && (tt && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(jt.l.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(jt.l.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = tt, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new it.c), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new it.c), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new it.c), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new it.c), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new it.c), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(tt) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(tt)
      }
      get Vkt() {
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
      _copySource(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Rt = this.bJ();
        if (tt._geometry && tt._geometry.applyToMesh(this), It.b.DeepCopy(tt, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Vkt", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "qJ", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "Rmt", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = tt, Rt.useClonedMeshMap && (tt._internalMeshDataInfo.meshMap || (tt._internalMeshDataInfo.meshMap = {}), tt._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = tt._originalBuilderSideOrientation, this._creationDataStorage = tt._creationDataStorage, tt._ranges) {
          const pt = tt._ranges;
          for (const tt in pt) Object.prototype.hasOwnProperty.call(pt, tt) && pt[tt] && this.createAnimationRange(tt, pt[tt].from, pt[tt].to)
        }
        if (tt.metadata && tt.metadata.clone ? this.metadata = tt.metadata.clone() : this.metadata = tt.metadata, this._internalMetadata = tt._internalMetadata, this.meshBlendingTag = tt.meshBlendingTag, Qt.d && Qt.d.HasTags(tt) && Qt.d.AddTagsTo(this, Qt.d.GetTags(tt, !0)), this.RD(tt.isEnabled(!1)), this.parent = tt.parent, this.setPivotMatrix(tt.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + tt.id, this.material = tt.material, !pt) {
          const Rt = tt.getDescendants(!0);
          for (let tt = 0; tt < Rt.length; tt++) {
            const At = Rt[tt];
            At._isMesh ? (Et.parent = this, Et.doNotCloneChildren = pt, Et.clonePhysicsImpostor = ht, Et.cloneThinInstances = Lt, At.clone(this.name + "." + At.name, Et)) : At.clone && At.clone(this.name + "." + At.name, this)
          }
        }
        if (tt.morphTargetManager && (this.morphTargetManager = tt.morphTargetManager), (0, Zt.c)(Rt.getPhysicsEngine)) {
          const pt = Rt.getPhysicsEngine();
          if (ht && pt)
            if (1 === pt.getPluginVersion()) {
              const ht = pt.getImpostorForPhysicsObject(tt);
              ht && (this.physicsImpostor = ht.clone(this))
            } else 2 === pt.getPluginVersion() && tt.physicsBody && tt.physicsBody.clone(this)
        }
        for (let At = 0; At < Rt.eW.length; At++) {
          const pt = Rt.eW[At];
          pt.emitter === tt && pt.clone(pt.name, this)
        }
        if (this.skeleton = tt.skeleton, Lt && (tt._thinInstanceDataStorage.matrixData ? (this.qLt("matrix", new Float32Array(tt._thinInstanceDataStorage.matrixData), 16, !tt._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = tt._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = tt._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = tt._thinInstanceDataStorage.matrixBufferSize, tt._userThinInstanceBuffersStorage)) {
          const pt = tt._userThinInstanceBuffersStorage;
          for (const tt in pt.data) this.qLt(tt, new Float32Array(pt.data[tt]), pt.strides[tt], !pt.vertexBuffers?.[tt]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[tt] = pt.sizes[tt]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(tt) {
        let pt, ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          At = arguments.length > 4 ? arguments[4] : void 0,
          bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(tt, ht), this._internalMeshDataInfo = new zt, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new ct, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = St.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, ht = this.bJ(), this._instanceDataStorage = new Ht, this._instanceDataStorage.engine = ht.Vr(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new xt), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (tt, pt, ht) => {
          tt && ht && (this._uniformBuffer ? this.transferToEffect(pt) : ht.bindOnlyWorldMatrix(pt))
        };
        let Ut = !1;
        if (Lt && void 0 === Lt._addToSceneRootNodes) {
          const tt = Lt;
          pt = tt.parent ?? null, Rt = tt.source ?? null, At = tt.doNotCloneChildren ?? !1, bt = tt.clonePhysicsImpostor ?? !0, Ut = tt.cloneThinInstances ?? !1
        } else pt = Lt;
        Rt && this._copySource(Rt, At, bt, Ut), null !== pt && (this.parent = pt), this._instanceDataStorage.hardwareInstancedRendering = this.Vr().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = tt => {
          tt.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new it.c(this._internalMeshDataInfo._onMeshReadyObserverAdded), Rt && Rt.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Lt = 0 === this.getTotalVertices() || pt && pt.doNotInstantiate && (!0 === pt.doNotInstantiate || pt.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), tt || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        Lt.parent = tt || this.parent, Lt.position = this.position.clone(), Lt.sm = this.sm.clone(), this.rotationQuaternion ? Lt.rotationQuaternion = this.rotationQuaternion.clone() : Lt.rotation = this.rotation.clone(), ht && ht(this, Lt);
        for (const Rt of this.getChildTransformNodes(!0)) "InstancedMesh" === Rt.getClassName() && "Mesh" === Lt.getClassName() && Rt.ckt === this ? Rt.instantiateHierarchy(Lt, {
          doNotInstantiate: pt && pt.doNotInstantiate || !1,
          newSourcedMesh: Lt
        }, ht) : Rt.instantiateHierarchy(Lt, pt, ht);
        return Lt
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(tt) {
        let pt = super.toString(tt);
        if (pt += ", n vertices: " + this.getTotalVertices(), pt += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let ht = 0; ht < this.animations.length; ht++) pt += ", animation[0]: " + this.animations[ht].toString(tt);
        if (tt)
          if (this._geometry) {
            const tt = this.UUt(),
              ht = this.getVerticesData(jt.l.PositionKind);
            ht && tt && (pt += ", flat shading: " + (ht.length / 3 === tt.length ? "YES" : "NO"))
          } else pt += ", flat shading: UNKNOWN";
        return pt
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
        this._internalMeshDataInfo._LODLevels.sort(((pt, ht) => pt.distanceOrScreenCoverage < ht.distanceOrScreenCoverage ? tt : pt.distanceOrScreenCoverage > ht.distanceOrScreenCoverage ? -tt : 0))
      }
      addLODLevel(tt, pt) {
        if (pt && pt._masterMesh) return nt.c.Warn("You cannot use a mesh as LOD level twice"), this;
        const ht = new Nt(tt, pt);
        return this._internalMeshDataInfo._LODLevels.push(ht), pt && (pt._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(tt) {
        const pt = this._internalMeshDataInfo;
        for (let ht = 0; ht < pt._LODLevels.length; ht++) {
          const Lt = pt._LODLevels[ht];
          if (Lt.distanceOrScreenCoverage === tt) return Lt.mesh
        }
        return null
      }
      removeLODLevel(tt) {
        const pt = this._internalMeshDataInfo;
        for (let ht = 0; ht < pt._LODLevels.length; ht++) pt._LODLevels[ht].mesh === tt && (pt._LODLevels.splice(ht, 1), tt && (tt._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(tt, pt) {
        const ht = this._internalMeshDataInfo;
        if (!ht._LODLevels || 0 === ht._LODLevels.length) return this;
        const Lt = pt || this.I6().Dkt,
          Rt = tt.mode === Bt.c.ORTHOGRAPHIC_CAMERA ? tt.minZ : Lt.centerWorld.subtract(tt.globalPosition).length();
        let At = Rt,
          bt = 1;
        if (ht._useLODScreenCoverage) {
          const pt = tt.screenArea;
          let ht = Lt.radiusWorld * tt.minZ / Rt;
          ht = ht * ht * Math.PI, At = ht / pt, bt = -1
        }
        if (bt * ht._LODLevels[ht._LODLevels.length - 1].distanceOrScreenCoverage > bt * At) return this.onLODLevelSelection && this.onLODLevelSelection(At, this, this), this;
        for (let Ut = 0; Ut < ht._LODLevels.length; Ut++) {
          const tt = ht._LODLevels[Ut];
          if (bt * tt.distanceOrScreenCoverage < bt * At) {
            if (tt.mesh) {
              if (4 === tt.mesh.delayLoadState) return tt.mesh._checkDelayState(), this;
              if (2 === tt.mesh.delayLoadState) return this;
              tt.mesh._preActivate(), tt.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(At, this, tt.mesh), tt.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(At, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(tt, pt, ht, Lt) {
        if (!this._geometry) return null;
        let Rt = Lt ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[tt]?.getFloatData(this.instances.length + 1, ht || pt && 1 !== this._geometry.meshes.length);
        return Rt || (Rt = this._geometry.getVerticesData(tt, pt, ht)), Rt
      }
      copyVerticesData(tt, pt) {
        this._geometry && this._geometry.copyVerticesData(tt, pt)
      }
      getVertexBuffer(tt, pt) {
        return this._geometry ? (pt ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[tt]) ?? this._geometry.getVertexBuffer(tt) : null
      }
      isVerticesDataPresent(tt, pt) {
        return this._geometry ? !pt && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[tt] || this._geometry.isVerticesDataPresent(tt) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(tt)
      }
      isVertexBufferUpdatable(tt, pt) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(tt);
        if (!pt) {
          const pt = this._userInstancedBuffersStorage?.vertexBuffers[tt];
          if (pt) return pt.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(tt)
      }
      getVerticesDataKinds(tt) {
        if (!this._geometry) {
          const tt = [];
          if (this._delayInfo)
            for (const pt of this._delayInfo) tt.push(pt);
          return tt
        }
        const pt = this._geometry.getVerticesDataKinds();
        if (!tt && this._userInstancedBuffersStorage)
          for (const ht in this._userInstancedBuffersStorage.vertexBuffers) - 1 === pt.indexOf(ht) && pt.push(ht);
        return pt
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      UUt(tt, pt) {
        return this._geometry ? this._geometry.UUt(tt, pt) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(tt)) return !1;
        if (!this.FX || 0 === this.FX.length) return !0;
        if (!tt) return !0;
        const ht = this.Vr(),
          Lt = this.bJ(),
          Rt = pt || ht.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const At = this.material || Lt.defaultMaterial;
        if (At)
          if (At._storeEffectOnSubMeshes)
            for (const Ut of this.FX) {
              const tt = Ut.Jr();
              if (tt)
                if (tt._storeEffectOnSubMeshes) {
                  if (!tt.isReadyForSubMesh(this, Ut, Rt)) return !1
                } else if (!tt.isReady(this, Rt)) return !1
            } else if (!At.isReady(this, Rt)) return !1;
        const bt = ht.currentRenderPassId;
        for (const Ut of this.lightSources) {
          const tt = Ut.getShadowGenerators();
          if (!tt) continue;
          const pt = tt.values();
          for (let Lt = pt.next(); !0 !== Lt.done; Lt = pt.next()) {
            const tt = Lt.value;
            if (tt && (!tt.getShadowMap()?.renderList || tt.getShadowMap()?.renderList && -1 !== tt.getShadowMap()?.renderList?.indexOf(this))) {
              const pt = tt.getShadowMap().renderPassIds ?? [ht.currentRenderPassId];
              for (let Lt = 0; Lt < pt.length; ++Lt) {
                ht.currentRenderPassId = pt[Lt];
                for (const pt of this.FX)
                  if (!tt.isReady(pt, Rt, pt.Jr()?.needAlphaBlendingForMesh(this) ?? !1)) return ht.currentRenderPassId = bt, !1
              }
              ht.currentRenderPassId = bt
            }
          }
        }
        for (const Ut of this._internalMeshDataInfo._LODLevels)
          if (Ut.mesh && !Ut.mesh.isReady(Rt)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      tf() {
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
        let pt = this._instanceDataStorage.renderPasses[tt];
        return pt || (pt = new xt, this._instanceDataStorage.renderPasses[tt] = pt), pt
      }
      _preActivate() {
        const tt = this._internalMeshDataInfo,
          pt = this.bJ().getRenderId();
        return tt._preActivateId === pt || (tt._preActivateId = pt, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(tt) {
        const pt = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return pt.visibleInstances && (pt.visibleInstances.intermediateDefaultRenderId = tt), this
      }
      _registerInstanceForRenderId(tt, pt) {
        const ht = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return ht.visibleInstances || (ht.visibleInstances = {
          defaultRenderId: pt,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), ht.visibleInstances[pt] || (void 0 === ht.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete ht.visibleInstances[ht.previousRenderId], ht.previousRenderId = pt, ht.visibleInstances[pt] = new Array), ht.visibleInstances[pt].push(tt), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.Sr || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let tt, pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ht = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.I6().isLocked) return this;
        tt = "object" === typeof pt ? pt : {
          applySkeleton: pt,
          applyMorph: ht
        };
        const Lt = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(tt, null, jt.l.PositionKind), Lt), this
      }
      _createGlobalSubMesh(tt) {
        const pt = this.getTotalVertices();
        if (!pt || !this.UUt()) return null;
        if (this.FX && this.FX.length > 0) {
          const ht = this.UUt();
          if (!ht) return null;
          const Lt = ht.length;
          let Rt = !1;
          if (tt) Rt = !0;
          else
            for (const tt of this.FX) {
              if (tt.indexStart + tt.indexCount > Lt) {
                Rt = !0;
                break
              }
              if (tt.verticesStart + tt.verticesCount > pt) {
                Rt = !0;
                break
              }
            }
          if (!Rt) return this.FX[0]
        }
        return this.releaseSubMeshes(), new dt.d(0, 0, pt, 0, this.getTotalIndices() || (this.isUnIndexed ? pt : 0), this)
      }
      subdivide(tt) {
        if (tt < 1) return;
        const pt = this.getTotalIndices();
        let ht = pt / tt | 0,
          Lt = 0;
        for (; ht % 3 !== 0;) ht++;
        this.releaseSubMeshes();
        for (let Rt = 0; Rt < tt && !(Lt >= pt); Rt++) dt.d.CreateFromIndices(0, Lt, Lt + ht >= pt ? pt - Lt : ht, this, void 0, !1), Lt += ht;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(tt, pt, ht, Lt);
        else {
          const Lt = new lt.b;
          Lt.set(pt, tt);
          const Rt = this.bJ();
          new Xt.c(Xt.c.RandomId(), Rt, Lt, ht, this)
        }
        return this
      }
      removeVerticesData(tt) {
        this._geometry && this._geometry.removeVerticesData(tt)
      }
      markVerticesDataAsUpdatable(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ht = this.getVertexBuffer(tt);
        ht && ht.isUpdatable() !== pt && this.setVerticesData(tt, this.getVerticesData(tt), pt)
      }
      setVerticesBuffer(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = Xt.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(tt, ht, pt), this
      }
      updateVerticesData(tt, pt, ht, Lt) {
        return this._geometry ? (Lt ? (this.makeGeometryUnique(), this.updateVerticesData(tt, pt, ht, !1)) : this._geometry.updateVerticesData(tt, pt, ht), this) : this
      }
      updateMeshPositions(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ht = this.getVerticesData(jt.l.PositionKind);
        if (!ht) return this;
        if (tt(ht), this.updateVerticesData(jt.l.PositionKind, ht, !1, !1), pt) {
          const tt = this.UUt(),
            pt = this.getVerticesData(jt.l.NormalKind);
          if (!pt) return this;
          lt.b.ComputeNormals(ht, tt, pt), this.updateVerticesData(jt.l.NormalKind, pt, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const tt = this._geometry,
          pt = this._geometry.copy(Xt.c.RandomId());
        return tt.releaseForMesh(this, !0), pt.applyToMesh(this), this
      }
      setIndexBuffer(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Rt = this._geometry;
        Rt || (Rt = new Xt.c(Xt.c.RandomId(), this.bJ(), void 0, void 0, this)), Rt.setIndexBuffer(tt, pt, ht, Lt)
      }
      setIndices(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(tt, pt, ht, Lt);
        else {
          const Lt = new lt.b;
          Lt.indices = tt;
          const Rt = this.bJ();
          new Xt.c(Xt.c.RandomId(), Rt, Lt, ht, this, pt)
        }
        return this
      }
      updateIndices(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(tt, pt, ht), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(tt, pt, ht) {
        let Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const Rt = this.bJ().Vr();
        let At;
        if (this._unIndexed)
          if (this._getRenderingFillMode(ht) === Wt.b.WireFrameFillMode) At = tt._getLinesIndexBuffer(this.UUt(), Rt);
          else At = null;
        else switch (this._getRenderingFillMode(ht)) {
          case Wt.b.PointFillMode:
            At = null;
            break;
          case Wt.b.WireFrameFillMode:
            At = tt._getLinesIndexBuffer(this.UUt(), Rt);
            break;
          default:
          case Wt.b.TriangleFillMode:
            At = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(pt, At, Lt)
      }
      _bindDirect(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(tt), ht && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const tt = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const pt in tt) this._userInstancedBuffersStorage.vertexBuffers[pt] = tt[pt]
          }
          this._geometry._bind(tt, pt, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(tt, pt);
        return this
      }
      _draw(tt, pt, ht) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const Lt = this.bJ().Vr(),
          Rt = Lt._currentMaterialContext,
          At = Rt && Rt.useVertexPulling;
        return this._unIndexed && pt !== Wt.b.WireFrameFillMode || pt == Wt.b.PointFillMode ? Lt.drawArraysType(pt, tt.verticesStart, tt.verticesCount, this.forcedInstanceCount || ht) : pt == Wt.b.WireFrameFillMode ? Lt.drawElementsType(pt, 0, tt._linesIndexCount, this.forcedInstanceCount || ht) : At ? Lt.drawArraysType(pt, tt.indexStart, tt.indexCount, this.forcedInstanceCount || ht) : Lt.drawElementsType(pt, tt.indexStart, tt.indexCount, this.forcedInstanceCount || ht), this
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
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (pt) return ht.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[tt] = !1, ht.batchCacheReplacementModeInFrozenMode.renderSelf[tt] = !0, ht.batchCacheReplacementModeInFrozenMode;
          if (ht.previousBatch) return ht.previousBatch
        }
        const Lt = this.bJ(),
          Rt = Lt._isInIntermediateRendering(),
          At = Rt ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          bt = ht.batchCache;
        if (bt.mustReturn = !1, bt.renderSelf[tt] = pt || !At && this.isEnabled() && this.isVisible, bt.visibleInstances[tt] = null, ht.visibleInstances && !pt) {
          const pt = ht.visibleInstances,
            At = Lt.getRenderId(),
            Ut = Rt ? pt.intermediateDefaultRenderId : pt.defaultRenderId;
          bt.visibleInstances[tt] = pt[At], !bt.visibleInstances[tt] && Ut && (bt.visibleInstances[tt] = pt[Ut])
        }
        return bt.hardwareInstancedRendering[tt] = !pt && this._instanceDataStorage.hardwareInstancedRendering && null !== bt.visibleInstances[tt] && void 0 !== bt.visibleInstances[tt], ht.previousBatch = bt, bt
      }
      _updateInstancedBuffers(tt, pt, ht, Lt, Rt, At) {
        const bt = pt.visibleInstances[tt._id],
          Ut = bt ? bt.length : 0,
          Gt = pt.parent,
          et = this._instanceDataStorage;
        let kt = Gt.instancesBuffer,
          mt = Gt.instancesPreviousBuffer,
          Tt = 0,
          Ot = 0;
        const rt = pt.renderSelf[tt._id],
          ft = this._scene.floatingOriginOffset,
          Kt = !kt || ht !== Gt.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !Gt.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || et.isFrozen && !Kt) Ot = (rt ? 1 : 0) + Ut;
        else {
          const pt = this.getWorldMatrix();
          if (rt) {
            this._scene.needsPreviousWorldMatrices && (et.masterMeshPreviousWorldMatrix ? (et.masterMeshPreviousWorldMatrix.copyToArray(Gt.instancesPreviousData, Tt), et.masterMeshPreviousWorldMatrix.Jw(pt)) : (et.masterMeshPreviousWorldMatrix = pt.clone(), et.masterMeshPreviousWorldMatrix.copyToArray(Gt.instancesPreviousData, Tt))), pt.copyToArray(Gt.instancesData, Tt);
            const tt = pt.bUt();
            Gt.instancesData[Tt + 12] = tt[12] - ft.x, Gt.instancesData[Tt + 13] = tt[13] - ft.y, Gt.instancesData[Tt + 14] = tt[14] - ft.z, Tt += 16, Ot++
          }
          if (bt) {
            if (St.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && tt.Jr()?.needAlphaBlendingForMesh(tt.getRenderingMesh())) {
              const tt = this._scene.activeCamera.globalPosition;
              for (let pt = 0; pt < bt.length; pt++) {
                const ht = bt[pt];
                ht._distanceToCamera = Dt.s.Distance(ht.I6().Dkt.centerWorld, tt)
              }
              bt.sort(((tt, pt) => tt._distanceToCamera > pt._distanceToCamera ? -1 : tt._distanceToCamera < pt._distanceToCamera ? 1 : 0))
            }
            for (let tt = 0; tt < bt.length; tt++) {
              const pt = bt[tt],
                ht = pt.getWorldMatrix();
              ht.copyToArray(Gt.instancesData, Tt), this._scene.needsPreviousWorldMatrices && (pt._previousWorldMatrix ? (pt._previousWorldMatrix.copyToArray(Gt.instancesPreviousData, Tt), pt._previousWorldMatrix.Jw(ht)) : (pt._previousWorldMatrix = ht.clone(), pt._previousWorldMatrix.copyToArray(Gt.instancesPreviousData, Tt)));
              const Lt = ht.bUt();
              Gt.instancesData[Tt + 12] = Lt[12] - ft.x, Gt.instancesData[Tt + 13] = Lt[13] - ft.y, Gt.instancesData[Tt + 14] = Lt[14] - ft.z, Tt += 16, Ot++
            }
          }
        }
        if (Kt) {
          let tt;
          if (kt && kt.dispose(), mt && mt.dispose(), kt = new jt.b(Lt, Gt.instancesData, !0, 16, !1, !0), Gt.instancesBuffer = kt, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.Vr().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) tt = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const pt = this._instanceDataStorage.engine.currentRenderPassId;
            tt = this._userInstancedBuffersStorage.renderPasses[pt], tt || (this._userInstancedBuffersStorage.renderPasses[pt] = tt = {})
          }
          tt.world0 = kt.createVertexBuffer("world0", 0, 4), tt.world1 = kt.createVertexBuffer("world1", 4, 4), tt.world2 = kt.createVertexBuffer("world2", 8, 4), tt.world3 = kt.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (mt = new jt.b(Lt, Gt.instancesPreviousData, !0, 16, !1, !0), Gt.instancesPreviousBuffer = mt, tt.previousWorld0 = mt.createVertexBuffer("previousWorld0", 0, 4), tt.previousWorld1 = mt.createVertexBuffer("previousWorld1", 4, 4), tt.previousWorld2 = mt.createVertexBuffer("previousWorld2", 8, 4), tt.previousWorld3 = mt.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (kt.updateDirectly(Gt.instancesData, 0, Ot), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || mt.updateDirectly(Gt.instancesPreviousData, 0, Ot));
        this._processInstancedBuffers(bt, rt), At && void 0 !== Rt && (this.bJ()._activeIndices.addCount(tt.indexCount * Ot, !1), Lt._currentDrawContext && (Lt._currentDrawContext.useInstancing = !0), this._bind(tt, At, Rt), this._draw(tt, Rt, Ot)), !this._scene.needsPreviousWorldMatrices || Kt || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || mt.updateDirectly(Gt.instancesData, 0, Ot)
      }
      _renderWithInstances(tt, pt, ht, Lt, Rt) {
        const At = ht.visibleInstances[tt._id],
          bt = At ? At.length : 0,
          Ut = ht.parent,
          Gt = Ut.instancesBufferSize,
          et = 16 * (bt + 1) * 4;
        for (; Ut.instancesBufferSize < et;) Ut.instancesBufferSize *= 2;
        return Ut.instancesData && Gt == Ut.instancesBufferSize || (Ut.instancesData = new Float32Array(Ut.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !Ut.instancesPreviousData || Gt != Ut.instancesBufferSize) && (Ut.instancesPreviousData = new Float32Array(Ut.instancesBufferSize / 4)), this._updateInstancedBuffers(tt, ht, Gt, Rt, pt, Lt), Rt.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(tt, pt, ht, Lt) {
        const Rt = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.bJ()._activeIndices.addCount(tt.indexCount * Rt, !1), Lt._currentDrawContext && (Lt._currentDrawContext.useInstancing = !0), this._bind(tt, ht, pt), this._draw(tt, pt, Rt), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, Rt) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), Lt.unbindInstanceAttributes()
      }
      _processInstancedBuffers(tt, pt) {}
      _processRendering(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        const Gt = this.bJ(),
          et = Gt.Vr();
        if (Lt = this._getRenderingFillMode(Lt), At && pt.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(pt, Lt, ht, et), this;
        if (At) this._renderWithInstances(pt, Lt, Rt, ht, et);
        else {
          et._currentDrawContext && (et._currentDrawContext.useInstancing = !1);
          let ht = 0;
          Rt.renderSelf[pt._id] && (bt && bt(!1, tt.getWorldMatrix(), Ut), ht++, this._draw(pt, Lt, this._instanceDataStorage.overridenInstanceCount));
          const At = Rt.visibleInstances[pt._id];
          if (At) {
            const tt = At.length;
            ht += tt;
            for (let ht = 0; ht < tt; ht++) {
              const tt = At[ht].getWorldMatrix();
              bt && bt(!0, tt, Ut), this._draw(pt, Lt)
            }
          }
          Gt._activeIndices.addCount(pt.indexCount * ht, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        tt?.instancesBuffer && (pt && tt.instancesBuffer.dispose(), tt.instancesBuffer = null), tt?.instancesPreviousBuffer && (pt && tt.instancesPreviousBuffer.dispose(), tt.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const pt in this._instanceDataStorage.renderPasses) {
          const ht = this._instanceDataStorage.renderPasses[pt];
          this._disposeInstanceDataStorageRenderPass(ht, tt)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, tt), this._userInstancedBuffersStorage) {
          for (const pt in this._userInstancedBuffersStorage.vertexBuffers) {
            const ht = this._userInstancedBuffersStorage.vertexBuffers[pt];
            ht && (tt && ht.dispose(), this._userInstancedBuffersStorage.vertexBuffers[pt] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(tt)
      }
      _releaseRenderPassId(tt) {
        const pt = this._instanceDataStorage.renderPasses[tt];
        if (pt && (this._disposeInstanceDataStorageRenderPass(pt, !0), delete this._instanceDataStorage.renderPasses[tt]), this._userInstancedBuffersStorage?.renderPasses) {
          const pt = this._userInstancedBuffersStorage.renderPasses[tt];
          if (pt)
            for (const tt in pt) pt[tt]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[tt]
        }
        const ht = this._userInstancedBuffersStorage?.interleavedBuffers;
        ht?.[tt] && (ht[tt].buffer.dispose(), delete ht[tt])
      }
      _freeze() {
        if (this.FX) {
          for (let tt = 0; tt < this.FX.length; tt++) this._getInstancesRenderList(tt);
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
      renderWithRenderPassId(tt, pt, ht, Lt) {
        let Rt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const At = this._scene.Vr(),
          bt = At.currentRenderPassId;
        if (void 0 !== tt && (At.currentRenderPassId = tt), Lt)(!Rt || Rt && Lt.isInFrustum(this._scene._frustumPlanes)) && this.render(Lt, !!pt, ht);
        else
          for (let Ut = 0; Ut < this.FX.length; Ut++) {
            const tt = this.FX[Ut];
            (!Rt || Rt && tt.isInFrustum(this._scene._frustumPlanes)) && this.render(tt, !!pt, ht)
          }
        return void 0 !== tt && (At.currentRenderPassId = bt), this
      }
      directRender() {
        if (!this.FX) return this;
        for (const tt of this.FX) this.render(tt, !1);
        return this
      }
      render(tt, pt, ht) {
        const Lt = this.bJ(),
          Rt = Lt.Vr();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const At = Lt.activeCameras?.length ?? 0,
          bt = At > 1 && Lt.activeCamera === Lt.activeCameras[0] || At <= 1,
          Ut = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== Rt.currentRenderPassId;
        if (bt && this._checkOcclusionQuery(Ut) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const Gt = this._getInstancesRenderList(tt._id, !!ht);
        if (Gt.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let et = 0,
          kt = null;
        this.ignoreCameraMaxZ && Lt.activeCamera && !Lt._isInIntermediateRendering() && (et = Lt.activeCamera.maxZ, kt = Lt.activeCamera, Lt.activeCamera.maxZ = 0, Lt.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const mt = tt.getRenderingMesh(),
          Tt = Gt.hardwareInstancedRendering[tt._id] || mt.hasThinInstances || !!this._userInstancedBuffersStorage && !tt.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          Ot = this._instanceDataStorage,
          rt = tt.Jr();
        if (!rt) return kt && (kt.maxZ = et, Lt.updateTransformMatrix(!0)), this;
        if (Ot.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === rt) {
          if (rt._storeEffectOnSubMeshes && !tt._drawWrapper?._wasPreviouslyReady || !rt._storeEffectOnSubMeshes && !rt._getDrawWrapper()._wasPreviouslyReady) return kt && (kt.maxZ = et, Lt.updateTransformMatrix(!0)), this
        } else {
          if (rt._storeEffectOnSubMeshes) {
            if (!rt.isReadyForSubMesh(this, tt, Tt)) return kt && (kt.maxZ = et, Lt.updateTransformMatrix(!0)), this
          } else if (!rt.isReady(this, Tt)) return kt && (kt.maxZ = et, Lt.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = rt
        }
        if (pt) {
          const tt = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === tt.alphaModes.length) Rt.setAlphaMode(tt.alphaMode);
          else
            for (let pt = 0; pt < tt.alphaModes.length; pt++) {
              const ht = tt.alphaModes[pt];
              Rt.setAlphaMode(void 0 !== ht ? ht : 2, !1, pt)
            }
        }
        let ft;
        ft = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? tt._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const Kt = ft?.effect ?? null;
        for (let Bt = 0, Dt = Lt._beforeRenderingMeshStage; Bt < Dt.length; Bt++) {
          Dt[Bt].action(this, tt, Gt, Kt)
        }
        if (!ft || !Kt) return kt && (kt.maxZ = et, Lt.updateTransformMatrix(!0)), this;
        const it = ht || this;
        let qt;
        if (!Ot.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const tt = it._getWorldMatrixDeterminant();
          qt = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), tt < 0 && (qt = qt === Wt.b.ClockWiseSideOrientation ? Wt.b.CounterClockWiseSideOrientation : Wt.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = qt
        }
        const ot = this._internalMeshDataInfo._effectiveMaterial._preBind(ft, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && Rt.setDepthWrite(!0);
        const It = this._internalMeshDataInfo._effectiveMaterial,
          Qt = It.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), Tt || this._bind(tt, Kt, Qt, !1);
        const Yt = it.getWorldMatrix();
        It._storeEffectOnSubMeshes ? It.bindForSubMesh(Yt, this, tt) : It.bind(Yt, this);
        try {
          ut.c._BindAttachmentsForEffect(Rt, Kt) && (!It.backFaceCulling && It.separateCullingPass && (Rt.setState(!0, It.zOffset, !1, !ot, It.cullBackFaces, It.stencil, It.zOffsetUnits), this._processRendering(this, tt, Kt, Qt, Gt, Tt, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), Rt.setState(!0, It.zOffset, !1, ot, It.cullBackFaces, It.stencil, It.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(tt)), this._processRendering(this, tt, Kt, Qt, Gt, Tt, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          ut.c._RestoreAttachments(Rt)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let Bt = 0, Dt = Lt._afterRenderingMeshStage; Bt < Dt.length; Bt++) {
          Dt[Bt].action(this, tt, Gt, Kt)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), kt && (kt.maxZ = et, Lt.updateTransformMatrix(!0)), 2 !== Lt.performancePriority || Ot.isFrozen || this._freeze(), this
      }
      _renderRunFollower(tt, pt) {
        const ht = this._scene,
          Lt = ht._engine;
        if (Lt.isWebGPU || tt._mesh !== this || 0 !== this.instances.length || this.render !== St.prototype.render) return !1;
        const Rt = tt.Jr();
        if (!Rt || Rt !== ht._cachedMaterial || void 0 === Rt._canBindRunFollower) return !1;
        const At = tt._drawWrapper,
          bt = At?.effect;
        if (!bt || bt !== ht._cachedEffect || this.visibility !== ht._cachedVisibility || At._forceRebindOnNextCall) return !1;
        const Ut = this.hasThinInstances;
        if (!Ut && this._userInstancedBuffersStorage) return !1;
        if (!At._wasPreviouslyReady || At._wasPreviouslyUsingInstances !== Ut) return !1;
        const Gt = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || ht._isInIntermediateRendering() || 0 !== ht._beforeRenderingMeshStage.length || 0 !== ht._afterRenderingMeshStage.length || Gt._onBeforeRenderObservable?.hasObservers() || Gt._onBeforeBindObservable?.hasObservers() || Gt._onAfterRenderObservable?.hasObservers()) return !1;
        const et = this.occlusionType;
        if (void 0 !== et && et !== st.e.OCCLUSION_TYPE_NONE || !Rt._canBindRunFollower(ht, Lt, this, tt, bt)) return !1;
        const kt = this._internalAbstractMeshDataInfo,
          mt = kt._isActiveIntermediate;
        mt ? kt._isActiveIntermediate = !1 : kt._isActive = !1;
        const Tt = ht.activeCameras?.length ?? 0;
        (Tt > 1 && ht.activeCamera === ht.activeCameras[0] || Tt <= 1) && this._checkOcclusionQuery(!1);
        const Ot = this._getInstancesRenderList(tt._id);
        if (Ot.mustReturn) return !0;
        if (!Ut && !Ot.renderSelf[tt._id]) return mt ? kt._isActiveIntermediate = !0 : kt._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (Gt._effectiveMaterial = Rt, pt)
          if (1 === Rt.alphaModes.length) Lt.setAlphaMode(Rt.alphaMode);
          else
            for (let ft = 0; ft < Rt.alphaModes.length; ft++) {
              const tt = Rt.alphaModes[ft];
              Lt.setAlphaMode(void 0 !== tt ? tt : 2, !1, ft)
            }
        if (Rt.backFaceCulling || null !== Rt.sideOrientation || Rt._twoSidedLighting) {
          const tt = this._getWorldMatrixDeterminant();
          let pt = Rt._getEffectiveOrientation(this);
          tt < 0 && (pt = pt === Wt.b.ClockWiseSideOrientation ? Wt.b.CounterClockWiseSideOrientation : Wt.b.ClockWiseSideOrientation), Gt._effectiveSideOrientation = pt
        }
        Rt._preBind(At, Gt._effectiveSideOrientation), Rt.forceDepthWrite && Lt.setDepthWrite(!0);
        const rt = Rt.fillMode;
        return Ut || this._bind(tt, bt, rt, !1), Rt._bindRunFollower(this.getWorldMatrix(), this, tt, bt), this._processRendering(this, tt, bt, rt, Ot, Ut, this._onBeforeDraw, Rt), Rt.unbind(), 2 === ht.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(jt.l.MatricesWeightsKind) && (this.isVerticesDataPresent(jt.l.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const tt = this.getVerticesData(jt.l.MatricesWeightsKind),
          pt = tt.length;
        for (let ht = 0; ht < pt; ht += 4) {
          const pt = tt[ht] + tt[ht + 1] + tt[ht + 2] + tt[ht + 3];
          if (0 === pt) tt[ht] = 1;
          else {
            const Lt = 1 / pt;
            tt[ht] *= Lt, tt[ht + 1] *= Lt, tt[ht + 2] *= Lt, tt[ht + 3] *= Lt
          }
        }
        this.setVerticesData(jt.l.MatricesWeightsKind, tt)
      }
      _normalizeSkinWeightsAndExtra() {
        const tt = this.getVerticesData(jt.l.MatricesWeightsExtraKind),
          pt = this.getVerticesData(jt.l.MatricesWeightsKind),
          ht = pt.length;
        for (let Lt = 0; Lt < ht; Lt += 4) {
          let ht = pt[Lt] + pt[Lt + 1] + pt[Lt + 2] + pt[Lt + 3];
          if (ht += tt[Lt] + tt[Lt + 1] + tt[Lt + 2] + tt[Lt + 3], 0 === ht) pt[Lt] = 1;
          else {
            const Rt = 1 / ht;
            pt[Lt] *= Rt, pt[Lt + 1] *= Rt, pt[Lt + 2] *= Rt, pt[Lt + 3] *= Rt, tt[Lt] *= Rt, tt[Lt + 1] *= Rt, tt[Lt + 2] *= Rt, tt[Lt + 3] *= Rt
          }
        }
        this.setVerticesData(jt.l.MatricesWeightsKind, pt), this.setVerticesData(jt.l.MatricesWeightsKind, tt)
      }
      validateSkinning() {
        const tt = this.getVerticesData(jt.l.MatricesWeightsExtraKind),
          pt = this.getVerticesData(jt.l.MatricesWeightsKind);
        if (null === pt || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          Km: "not skinned"
        };
        const ht = pt.length;
        let Lt = 0,
          Rt = 0,
          At = 0,
          bt = 0;
        const Ut = null === tt ? 4 : 8,
          Gt = [];
        for (let Ot = 0; Ot <= Ut; Ot++) Gt[Ot] = 0;
        for (let Ot = 0; Ot < ht; Ot += 4) {
          let ht = pt[Ot],
            et = ht,
            kt = 0 === et ? 0 : 1;
          for (let Rt = 1; Rt < Ut; Rt++) {
            const At = Rt < 4 ? pt[Ot + Rt] : tt[Ot + Rt - 4];
            At > ht && Lt++, 0 !== At && kt++, et += At, ht = At
          }
          if (Gt[kt]++, kt > At && (At = kt), 0 === et) Rt++;
          else {
            const ht = 1 / et;
            let Lt = 0;
            for (let Rt = 0; Rt < Ut; Rt++) Lt += Rt < 4 ? Math.abs(pt[Ot + Rt] - pt[Ot + Rt] * ht) : Math.abs(tt[Ot + Rt - 4] - tt[Ot + Rt - 4] * ht);
            Lt > .001 && bt++
          }
        }
        const et = this.skeleton.bones.length,
          kt = this.getVerticesData(jt.l.MatricesIndicesKind),
          mt = this.getVerticesData(jt.l.MatricesIndicesExtraKind);
        let Tt = 0;
        for (let Ot = 0; Ot < ht; Ot += 4)
          for (let tt = 0; tt < Ut; tt++) {
            const pt = tt < 4 ? kt[Ot + tt] : mt[Ot + tt - 4];
            (pt >= et || pt < 0) && Tt++
          }
        return {
          skinned: !0,
          valid: 0 === Rt && 0 === bt && 0 === Tt,
          Km: "Number of Weights = " + ht / 4 + "\nMaximum influences = " + At + "\nMissing Weights = " + Rt + "\nNot Sorted = " + Lt + "\nNot Normalized = " + bt + "\nWeightCounts = [" + Gt + "]\nNumber of bones = " + et + "\nBad Bone Indices = " + Tt
        }
      }
      _checkDelayState() {
        const tt = this.bJ();
        return this._geometry ? this._geometry.load(tt) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(tt)), this
      }
      _queueLoad(tt) {
        tt.addPendingData(this);
        const pt = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const ht = await tt._loadDelayedFileAsync(this.delayLoadingFile, pt, !0);
            ht instanceof ArrayBuffer ? this._delayLoadingFunction(ht, this) : this._delayLoadingFunction(JSON.parse(ht), this);
            for (const tt of this.instances) tt.refreshBoundingInfo(), tt._syncSubMeshes();
            this.delayLoadState = 1, tt.removePendingData(this)
          } catch (ht) {
            tt.removePendingData(this), tt.mF || nt.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${ht}`)
          }
        })(), this
      }
      isInFrustum(tt) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(tt) && (this._checkDelayState(), !0))
      }
      setMaterialById(tt) {
        const pt = this.bJ().materials;
        let ht;
        for (ht = pt.length - 1; ht > -1; ht--)
          if (pt[ht].id === tt) return this.material = pt[ht], this;
        const Lt = this.bJ().multiMaterials;
        for (ht = Lt.length - 1; ht > -1; ht--)
          if (Lt[ht].id === tt) return this.material = Lt[ht], this;
        return this
      }
      getAnimatables() {
        const tt = [];
        return this.material && tt.push(this.material), this.skeleton && tt.push(this.skeleton), tt
      }
      bakeTransformIntoVertices(tt) {
        if (!this.isVerticesDataPresent(jt.l.PositionKind)) return this;
        const pt = this.FX.splice(0);
        this._resetPointsArrayCache();
        let ht = this.getVerticesData(jt.l.PositionKind);
        const Lt = Dt.s.Zero();
        let Rt;
        for (Rt = 0; Rt < ht.length; Rt += 3) Dt.s.TransformCoordinatesFromFloatsToRef(ht[Rt], ht[Rt + 1], ht[Rt + 2], tt, Lt).toArray(ht, Rt);
        if (this.setVerticesData(jt.l.PositionKind, ht, this.getVertexBuffer(jt.l.PositionKind).isUpdatable()), this.isVerticesDataPresent(jt.l.NormalKind)) {
          for (ht = this.getVerticesData(jt.l.NormalKind), Rt = 0; Rt < ht.length; Rt += 3) Dt.s.TransformNormalFromFloatsToRef(ht[Rt], ht[Rt + 1], ht[Rt + 2], tt, Lt).normalize().toArray(ht, Rt);
          this.setVerticesData(jt.l.NormalKind, ht, this.getVertexBuffer(jt.l.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(jt.l.TangentKind)) {
          for (ht = this.getVerticesData(jt.l.TangentKind), Rt = 0; Rt < ht.length; Rt += 4) Dt.s.TransformNormalFromFloatsToRef(ht[Rt], ht[Rt + 1], ht[Rt + 2], tt, Lt).normalize().toArray(ht, Rt);
          this.setVerticesData(jt.l.TangentKind, ht, this.getVertexBuffer(jt.l.TangentKind).isUpdatable())
        }
        return tt.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.FX = pt, this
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
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (pt && void 0 === pt._addToSceneRootNodes) {
          const ht = pt;
          return Et.source = this, Et.doNotCloneChildren = ht.doNotCloneChildren, Et.clonePhysicsImpostor = ht.clonePhysicsImpostor, Et.cloneThinInstances = ht.cloneThinInstances, new St(tt, this.bJ(), Et)
        }
        return new St(tt, this.bJ(), pt, this, ht, Lt)
      }
      dispose(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const ht = this._internalMeshDataInfo;
        if (ht._onBeforeDrawObservable && ht._onBeforeDrawObservable.clear(), ht._onBeforeBindObservable && ht._onBeforeBindObservable.clear(), ht._onBeforeRenderObservable && ht._onBeforeRenderObservable.clear(), ht._onAfterRenderObservable && ht._onAfterRenderObservable.clear(), ht._onBetweenPassObservable && ht._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (ht.meshMap)
            for (const tt in ht.meshMap) {
              const pt = ht.meshMap[tt];
              pt && (pt._internalMeshDataInfo._source = null, ht.meshMap[tt] = void 0)
            }
          ht._source && ht._source._internalMeshDataInfo.meshMap && (ht._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const tt = this.bJ().meshes;
          for (const pt of tt) {
            const tt = pt;
            tt._internalMeshDataInfo && tt._internalMeshDataInfo._source && tt._internalMeshDataInfo._source === this && (tt._internalMeshDataInfo._source = null)
          }
        }
        ht._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(tt, pt)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(tt, pt, ht, Lt, Rt, At) {
        let bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Ut = arguments.length > 7 ? arguments[7] : void 0;
        const Gt = this.bJ();
        return (0, ot.t)(tt, (tt => {
          const Ut = tt.width,
            Gt = tt.height,
            et = this.Vr().createCanvas(Ut, Gt).getContext("2d");
          et.drawImage(tt, 0, 0);
          const kt = et.getImageData(0, 0, Ut, Gt).data;
          this.applyDisplacementMapFromBuffer(kt, Ut, Gt, pt, ht, Rt, At, bt), Lt && Lt(this)
        }), Ut || (() => {}), Gt.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(tt, pt, ht, Lt, Rt, At, bt) {
        let Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(jt.l.PositionKind) || !this.isVerticesDataPresent(jt.l.NormalKind) || !this.isVerticesDataPresent(jt.l.UVKind)) return nt.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const Gt = this.getVerticesData(jt.l.PositionKind, !0, !0),
          et = this.getVerticesData(jt.l.NormalKind),
          kt = this.getVerticesData(jt.l.UVKind);
        let mt = Dt.s.Zero();
        const Tt = Dt.s.Zero(),
          Ot = Dt.p.Zero();
        At = At || Dt.p.Zero(), bt = bt || new Dt.p(1, 1);
        for (let rt = 0; rt < Gt.length; rt += 3) {
          Dt.s.FromArrayToRef(Gt, rt, mt), Dt.s.FromArrayToRef(et, rt, Tt), Dt.p.FromArrayToRef(kt, rt / 3 * 2, Ot);
          const Ut = 4 * ((Math.abs(Ot.x * bt.x + At.x % 1) * (pt - 1) % pt | 0) + (Math.abs(Ot.y * bt.y + At.y % 1) * (ht - 1) % ht | 0) * pt),
            ft = .3 * (tt[Ut] / 255) + .59 * (tt[Ut + 1] / 255) + .11 * (tt[Ut + 2] / 255);
          Tt.normalize(), Tt.scaleInPlace(Lt + (Rt - Lt) * ft), mt = mt.add(Tt), mt.toArray(Gt, rt)
        }
        return lt.b.ComputeNormals(Gt, this.UUt(), et), Ut ? (this.setVerticesData(jt.l.PositionKind, Gt), this.setVerticesData(jt.l.NormalKind, et), this.setVerticesData(jt.l.UVKind, kt)) : (this.updateVerticesData(jt.l.PositionKind, Gt), this.updateVerticesData(jt.l.NormalKind, et)), this
      }
      _getFlattenedNormals(tt, pt) {
        const ht = new Float32Array(3 * tt.length);
        let Lt = 0;
        const Rt = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let At = 0; At < tt.length; At += 3) {
          const bt = Dt.s.FromArray(pt, 3 * tt[At]),
            Ut = Dt.s.FromArray(pt, 3 * tt[At + 1]),
            Gt = Dt.s.FromArray(pt, 3 * tt[At + 2]),
            et = bt.subtract(Ut),
            kt = Gt.subtract(Ut),
            mt = Dt.s.Normalize(Dt.s.Cross(et, kt));
          Rt && mt.scaleInPlace(-1);
          for (let tt = 0; tt < 3; tt++) ht[Lt++] = mt.x, ht[Lt++] = mt.y, ht[Lt++] = mt.z
        }
        return ht
      }
      _convertToUnIndexedMesh() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = this.getVerticesDataKinds().filter((tt => !this.getVertexBuffer(tt)?.getIsInstanced())),
          ht = this.UUt(!1, !0),
          Lt = {},
          Rt = (tt, pt) => {
            const Lt = new Float32Array(ht.length * pt);
            let Rt = 0;
            for (let At = 0; At < ht.length; At++)
              for (let bt = 0; bt < pt; bt++) Lt[Rt++] = tt[ht[At] * pt + bt];
            return Lt
          },
          At = this.I6(),
          bt = this.geometry ? this.FX.slice(0) : [];
        for (const Ut of pt) Lt[Ut] = this.getVerticesData(Ut);
        for (const Ut of pt) {
          const pt = this.getVertexBuffer(Ut),
            At = pt.getSize();
          if (tt && Ut === jt.l.NormalKind) {
            const tt = this._getFlattenedNormals(ht, Lt[jt.l.PositionKind]);
            this.setVerticesData(jt.l.NormalKind, tt, pt.isUpdatable(), At)
          } else this.setVerticesData(Ut, Rt(Lt[Ut], At), pt.isUpdatable(), At)
        }
        if (this.morphTargetManager) {
          for (let pt = 0; pt < this.morphTargetManager.numTargets; pt++) {
            const Lt = this.morphTargetManager.getTarget(pt),
              At = Lt.getPositions();
            Lt.Skt(Rt(At, 3));
            const bt = Lt.getNormals();
            bt && Lt.setNormals(tt ? this._getFlattenedNormals(ht, At) : Rt(bt, 3));
            const Ut = Lt.getTangents();
            Ut && Lt.setTangents(Rt(Ut, 3));
            const Gt = Lt.getUVs();
            Gt && Lt.setUVs(Rt(Gt, 2));
            const et = Lt.getColors();
            et && Lt.setColors(Rt(et, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let Ut = 0; Ut < ht.length; Ut++) ht[Ut] = Ut;
        this.setIndices(ht), this._unIndexed = !0, this.releaseSubMeshes();
        for (const Ut of bt) {
          const tt = Ut.I6();
          dt.d.AddToMesh(Ut.materialIndex, Ut.indexStart, Ut.indexCount, Ut.indexStart, Ut.indexCount, this).setBoundingInfo(tt)
        }
        return this.setBoundingInfo(At), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = lt.b.ExtractFromMesh(this);
        let ht;
        if (tt && this.isVerticesDataPresent(jt.l.NormalKind) && pt.normals) {
          for (ht = 0; ht < pt.normals.length; ht++) pt.normals[ht] *= -1;
          this.setVerticesData(jt.l.NormalKind, pt.normals, this.isVertexBufferUpdatable(jt.l.NormalKind))
        }
        if (pt.indices) {
          let tt;
          for (ht = 0; ht < pt.indices.length; ht += 3) tt = pt.indices[ht + 1], pt.indices[ht + 1] = pt.indices[ht + 2], pt.indices[ht + 2] = tt;
          this.setIndices(pt.indices, null, this.isVertexBufferUpdatable(jt.l.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const pt = lt.b.ExtractFromMesh(this),
          ht = pt.indices && !Array.isArray(pt.indices) && Array.from ? Array.from(pt.indices) : pt.indices,
          Lt = pt.positions && !Array.isArray(pt.positions) && Array.from ? Array.from(pt.positions) : pt.positions,
          Rt = pt.uvs && !Array.isArray(pt.uvs) && Array.from ? Array.from(pt.uvs) : pt.uvs,
          At = pt.normals && !Array.isArray(pt.normals) && Array.from ? Array.from(pt.normals) : pt.normals;
        if (ht && Lt) {
          pt.indices = ht, pt.positions = Lt, Rt && (pt.uvs = Rt), At && (pt.normals = At);
          const bt = tt + 1,
            Ut = [];
          for (let tt = 0; tt < bt + 1; tt++) Ut[tt] = [];
          let Gt, et;
          const kt = new Dt.s(0, 0, 0),
            mt = new Dt.s(0, 0, 0),
            Tt = new Dt.p(0, 0),
            Ot = [],
            rt = [],
            ft = [];
          let Kt, it, qt, ot = Lt.length;
          Rt && (it = Rt.length), At && (qt = At.length);
          for (let tt = 0; tt < ht.length; tt += 3) {
            rt[0] = ht[tt], rt[1] = ht[tt + 1], rt[2] = ht[tt + 2];
            for (let tt = 0; tt < 3; tt++)
              if (Gt = rt[tt], et = rt[(tt + 1) % 3], void 0 === ft[Gt] && void 0 === ft[et] ? (ft[Gt] = [], ft[et] = []) : (void 0 === ft[Gt] && (ft[Gt] = []), void 0 === ft[et] && (ft[et] = [])), void 0 === ft[Gt][et] && void 0 === ft[et][Gt]) {
                ft[Gt][et] = [], kt.x = (Lt[3 * et] - Lt[3 * Gt]) / bt, kt.y = (Lt[3 * et + 1] - Lt[3 * Gt + 1]) / bt, kt.z = (Lt[3 * et + 2] - Lt[3 * Gt + 2]) / bt, At && (mt.x = (At[3 * et] - At[3 * Gt]) / bt, mt.y = (At[3 * et + 1] - At[3 * Gt + 1]) / bt, mt.z = (At[3 * et + 2] - At[3 * Gt + 2]) / bt), Rt && (Tt.x = (Rt[2 * et] - Rt[2 * Gt]) / bt, Tt.y = (Rt[2 * et + 1] - Rt[2 * Gt + 1]) / bt), ft[Gt][et].push(Gt);
                for (let tt = 1; tt < bt; tt++) ft[Gt][et].push(Lt.length / 3), Lt[ot++] = Lt[3 * Gt] + tt * kt.x, Lt[ot++] = Lt[3 * Gt + 1] + tt * kt.y, Lt[ot++] = Lt[3 * Gt + 2] + tt * kt.z, At && (At[qt++] = At[3 * Gt] + tt * mt.x, At[qt++] = At[3 * Gt + 1] + tt * mt.y, At[qt++] = At[3 * Gt + 2] + tt * mt.z), Rt && (Rt[it++] = Rt[2 * Gt] + tt * Tt.x, Rt[it++] = Rt[2 * Gt + 1] + tt * Tt.y);
                ft[Gt][et].push(et), ft[et][Gt] = [], Kt = ft[Gt][et].length;
                for (let tt = 0; tt < Kt; tt++) ft[et][Gt][tt] = ft[Gt][et][Kt - 1 - tt]
              } Ut[0][0] = ht[tt], Ut[1][0] = ft[ht[tt]][ht[tt + 1]][1], Ut[1][1] = ft[ht[tt]][ht[tt + 2]][1];
            for (let pt = 2; pt < bt; pt++) {
              Ut[pt][0] = ft[ht[tt]][ht[tt + 1]][pt], Ut[pt][pt] = ft[ht[tt]][ht[tt + 2]][pt], kt.x = (Lt[3 * Ut[pt][pt]] - Lt[3 * Ut[pt][0]]) / pt, kt.y = (Lt[3 * Ut[pt][pt] + 1] - Lt[3 * Ut[pt][0] + 1]) / pt, kt.z = (Lt[3 * Ut[pt][pt] + 2] - Lt[3 * Ut[pt][0] + 2]) / pt, At && (mt.x = (At[3 * Ut[pt][pt]] - At[3 * Ut[pt][0]]) / pt, mt.y = (At[3 * Ut[pt][pt] + 1] - At[3 * Ut[pt][0] + 1]) / pt, mt.z = (At[3 * Ut[pt][pt] + 2] - At[3 * Ut[pt][0] + 2]) / pt), Rt && (Tt.x = (Rt[2 * Ut[pt][pt]] - Rt[2 * Ut[pt][0]]) / pt, Tt.y = (Rt[2 * Ut[pt][pt] + 1] - Rt[2 * Ut[pt][0] + 1]) / pt);
              for (let tt = 1; tt < pt; tt++) Ut[pt][tt] = Lt.length / 3, Lt[ot++] = Lt[3 * Ut[pt][0]] + tt * kt.x, Lt[ot++] = Lt[3 * Ut[pt][0] + 1] + tt * kt.y, Lt[ot++] = Lt[3 * Ut[pt][0] + 2] + tt * kt.z, At && (At[qt++] = At[3 * Ut[pt][0]] + tt * mt.x, At[qt++] = At[3 * Ut[pt][0] + 1] + tt * mt.y, At[qt++] = At[3 * Ut[pt][0] + 2] + tt * mt.z), Rt && (Rt[it++] = Rt[2 * Ut[pt][0]] + tt * Tt.x, Rt[it++] = Rt[2 * Ut[pt][0] + 1] + tt * Tt.y)
            }
            Ut[bt] = ft[ht[tt + 1]][ht[tt + 2]], Ot.push(Ut[0][0], Ut[1][0], Ut[1][1]);
            for (let tt = 1; tt < bt; tt++) {
              let pt;
              for (pt = 0; pt < tt; pt++) Ot.push(Ut[tt][pt], Ut[tt + 1][pt], Ut[tt + 1][pt + 1]), Ot.push(Ut[tt][pt], Ut[tt + 1][pt + 1], Ut[tt][pt + 1]);
              Ot.push(Ut[tt][pt], Ut[tt + 1][pt], Ut[tt + 1][pt + 1])
            }
          }
          pt.indices = Ot, pt.applyToMesh(this, this.isVertexBufferUpdatable(jt.l.PositionKind))
        } else nt.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const tt = lt.b.ExtractFromMesh(this),
          pt = tt.uvs,
          ht = tt.indices,
          Lt = tt.positions,
          Rt = tt.colors,
          At = tt.matricesIndices,
          bt = tt.matricesWeights,
          Ut = tt.matricesIndicesExtra,
          Gt = tt.matricesWeightsExtra;
        if (void 0 === ht || void 0 === Lt || null === ht || null === Lt) nt.c.Warn("VertexData contains empty entries");
        else {
          const et = [],
            kt = [],
            mt = [],
            Tt = [],
            Ot = [],
            rt = [],
            ft = [],
            Kt = [];
          let it, qt = 0;
          const ot = {};
          let It, Qt;
          for (let tt = 0; tt < ht.length; tt += 3) {
            Qt = [ht[tt], ht[tt + 1], ht[tt + 2]], it = [];
            for (let tt = 0; tt < 3; tt++) {
              it[tt] = "";
              for (let pt = 0; pt < 3; pt++) Math.abs(Lt[3 * Qt[tt] + pt]) < 1e-8 && (Lt[3 * Qt[tt] + pt] = 0), it[tt] += Lt[3 * Qt[tt] + pt] + "|"
            }
            if (it[0] != it[1] && it[0] != it[2] && it[1] != it[2])
              for (let tt = 0; tt < 3; tt++) {
                if (It = ot[it[tt]], void 0 === It) {
                  ot[it[tt]] = qt, It = qt++;
                  for (let pt = 0; pt < 3; pt++) et.push(Lt[3 * Qt[tt] + pt]);
                  if (null !== Rt && void 0 !== Rt)
                    for (let pt = 0; pt < 4; pt++) Tt.push(Rt[4 * Qt[tt] + pt]);
                  if (null !== pt && void 0 !== pt)
                    for (let ht = 0; ht < 2; ht++) mt.push(pt[2 * Qt[tt] + ht]);
                  if (null !== At && void 0 !== At)
                    for (let pt = 0; pt < 4; pt++) Ot.push(At[4 * Qt[tt] + pt]);
                  if (null !== bt && void 0 !== bt)
                    for (let pt = 0; pt < 4; pt++) rt.push(bt[4 * Qt[tt] + pt]);
                  if (null !== Ut && void 0 !== Ut)
                    for (let pt = 0; pt < 4; pt++) ft.push(Ut[4 * Qt[tt] + pt]);
                  if (null !== Gt && void 0 !== Gt)
                    for (let pt = 0; pt < 4; pt++) Kt.push(Gt[4 * Qt[tt] + pt])
                }
                kt.push(It)
              }
          }
          const Yt = [];
          lt.b.ComputeNormals(et, kt, Yt), tt.positions = et, tt.indices = kt, tt.normals = Yt, null !== pt && void 0 !== pt && (tt.uvs = mt), null !== Rt && void 0 !== Rt && (tt.colors = Tt), null !== At && void 0 !== At && (tt.matricesIndices = Ot), null !== bt && void 0 !== bt && (tt.matricesWeights = rt), null !== Ut && void 0 !== Ut && (tt.matricesIndicesExtra = ft), null !== bt && void 0 !== bt && (tt.matricesWeightsExtra = Kt), tt.applyToMesh(this, this.isVertexBufferUpdatable(jt.l.PositionKind))
        }
      }
      static _instancedMeshFactory(tt, pt) {
        throw (0, Zt.k)("InstancedMesh")
      }
      static _PhysicsImpostorParser(tt, pt, ht) {
        throw (0, Zt.k)("PhysicsImpostor")
      }
      createInstance(tt) {
        const pt = St._instancedMeshFactory(tt, this);
        return pt.parent = this.parent, pt
      }
      synchronizeInstances() {
        for (let tt = 0; tt < this.instances.length; tt++) {
          this.instances[tt]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(tt) {
        const pt = this.UUt(),
          ht = this.getVerticesData(jt.l.PositionKind);
        if (!ht || !pt) return this;
        const Lt = [];
        for (let At = 0; At < ht.length; At += 3) Lt.push(Dt.s.FromArray(ht, At));
        const Rt = [];
        return qt.b.SyncAsyncForLoop(Lt.length, 40, (tt => {
          const pt = Lt.length - 1 - tt,
            ht = Lt[pt];
          for (let At = 0; At < pt; ++At) {
            const tt = Lt[At];
            if (ht.equals(tt)) {
              Rt[pt] = At;
              break
            }
          }
        }), (() => {
          for (let tt = 0; tt < pt.length; ++tt) pt[tt] = Rt[pt[tt]] || pt[tt];
          const ht = this.FX.slice(0);
          this.setIndices(pt), this.FX = ht, tt && tt(this)
        })), this
      }
      serialize() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        tt.name = this.name, tt.id = this.id, tt.uniqueId = this.uniqueId, tt.type = this.getClassName(), Qt.d && Qt.d.HasTags(this) && (tt.tags = Qt.d.GetTags(this)), tt.position = this.position.bUt(), this.rotationQuaternion ? tt.rotationQuaternion = this.rotationQuaternion.bUt() : this.rotation && (tt.rotation = this.rotation.bUt()), tt.sm = this.sm.bUt(), this._postMultiplyPivotMatrix ? tt.pivotMatrix = this.getPivotMatrix().bUt() : tt.localMatrix = this.getPivotMatrix().bUt(), tt.isEnabled = this.isEnabled(!1), tt.isVisible = this.isVisible, tt.infiniteDistance = this.infiniteDistance, tt.pickable = this.GK, tt.receiveShadows = this.receiveShadows, tt.billboardMode = this.billboardMode, tt.visibility = this.visibility, tt.zr = this.zr, tt.checkCollisions = this.checkCollisions, tt.ellipsoid = this.ellipsoid.bUt(), tt.ellipsoidOffset = this.ellipsoidOffset.bUt(), tt.Sr = this.Sr, tt.isBlocker = this.isBlocker, tt.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (tt.WJ = !0), this.parent && this.parent._serializeAsParent(tt), tt.isUnIndexed = this.isUnIndexed;
        const pt = this._geometry;
        if (pt && this.FX) {
          tt.geometryUniqueId = pt.uniqueId, tt.geometryId = pt.id, tt.FX = [];
          for (let pt = 0; pt < this.FX.length; pt++) {
            const ht = this.FX[pt];
            tt.FX.push({
              materialIndex: ht.materialIndex,
              verticesStart: ht.verticesStart,
              verticesCount: ht.verticesCount,
              indexStart: ht.indexStart,
              indexCount: ht.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (tt.materialUniqueId = this.material.uniqueId, tt.materialId = this.material.id) : (this.material = null, tt.materialUniqueId = this._scene.defaultMaterial.uniqueId, tt.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (tt.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (tt.skeletonId = this.skeleton.id, tt.skeletonUniqueId = this.skeleton.uniqueId, tt.numBoneInfluencers = this.numBoneInfluencers), this.bJ()._getComponent(yt.e.NAME_PHYSICSENGINE)) {
          const pt = this.getPhysicsImpostor?.();
          pt && (tt.physicsMass = pt.getParam("He"), tt.physicsFriction = pt.getParam("friction"), tt.physicsRestitution = pt.getParam("He"), tt.physicsImpostor = pt.type)
        }
        this.metadata && (tt.metadata = this.metadata), 0 !== this.meshBlendingTag && (tt.meshBlendingTag = this.meshBlendingTag), tt.instances = [];
        for (let ht = 0; ht < this.instances.length; ht++) {
          const pt = this.instances[ht];
          if (pt.doNotSerialize) continue;
          const Lt = {
            name: pt.name,
            id: pt.id,
            isEnabled: pt.isEnabled(!1),
            isVisible: pt.isVisible,
            GK: pt.GK,
            checkCollisions: pt.checkCollisions,
            position: pt.position.bUt(),
            sm: pt.sm.bUt()
          };
          if (pt.parent && pt.parent._serializeAsParent(Lt), pt.rotationQuaternion ? Lt.rotationQuaternion = pt.rotationQuaternion.bUt() : pt.rotation && (Lt.rotation = pt.rotation.bUt()), this.bJ()._getComponent(yt.e.NAME_PHYSICSENGINE)) {
            const tt = pt.getPhysicsImpostor?.();
            tt && (Lt.physicsMass = tt.getParam("He"), Lt.physicsFriction = tt.getParam("friction"), Lt.physicsRestitution = tt.getParam("He"), Lt.physicsImpostor = tt.type)
          }
          pt.metadata && (Lt.metadata = pt.metadata), pt.actionManager && (Lt.actions = pt.actionManager.serialize(pt.name)), tt.instances.push(Lt), Ft.d.AppendSerializedAnimations(pt, Lt), Lt.CK = pt.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (tt.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.hAt
          }, this._userThinInstanceBuffersStorage)) {
          const pt = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const tt in this._userThinInstanceBuffersStorage.data) pt.data[tt] = Array.from(this._userThinInstanceBuffersStorage.data[tt]), pt.sizes[tt] = this._userThinInstanceBuffersStorage.sizes[tt], pt.strides[tt] = this._userThinInstanceBuffersStorage.strides[tt];
          tt.thinInstances.userThinInstance = pt
        }
        return Ft.d.AppendSerializedAnimations(this, tt), tt.CK = this.serializeAnimationRanges(), tt.layerMask = this.layerMask, tt.alphaIndex = this.alphaIndex, tt.hasVertexAlpha = this.hasVertexAlpha, tt.overlayAlpha = this.overlayAlpha, tt.overlayColor = this.overlayColor.bUt(), tt.renderOverlay = this.renderOverlay, tt.applyFog = this.applyFog, this.actionManager && (tt.actions = this.actionManager.serialize(this.name)), tt
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const tt = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (tt && tt.vertexCount) {
          if (tt.vertexCount !== this.getTotalVertices()) return nt.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (tt.isUsingTextureForTargets) return;
          for (let pt = 0; pt < tt.numInfluencers; pt++) {
            const ht = tt.getActiveTarget(pt),
              Lt = ht.getPositions();
            if (!Lt) return void nt.c.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(jt.l.PositionKind + pt, Lt, !1, 3);
            const Rt = ht.getNormals();
            Rt && this.geometry.setVerticesData(jt.l.NormalKind + pt, Rt, !1, 3);
            const At = ht.getTangents();
            At && this.geometry.setVerticesData(jt.l.TangentKind + pt, At, !1, 3);
            const bt = ht.getUVs();
            bt && this.geometry.setVerticesData(jt.l.UVKind + "_" + pt, bt, !1, 2);
            const Ut = ht.getUV2s();
            Ut && this.geometry.setVerticesData(jt.l.UV2Kind + "_" + pt, Ut, !1, 2);
            const Gt = ht.getColors();
            Gt && this.geometry.setVerticesData(jt.l.ColorKind + pt, Gt, !1, 4)
          }
        } else {
          let tt = 0;
          for (; this.geometry.isVerticesDataPresent(jt.l.PositionKind + tt);) this.geometry.removeVerticesData(jt.l.PositionKind + tt), this.geometry.isVerticesDataPresent(jt.l.NormalKind + tt) && this.geometry.removeVerticesData(jt.l.NormalKind + tt), this.geometry.isVerticesDataPresent(jt.l.TangentKind + tt) && this.geometry.removeVerticesData(jt.l.TangentKind + tt), this.geometry.isVerticesDataPresent(jt.l.UVKind + "_" + tt) && this.geometry.removeVerticesData(jt.l.UVKind + "_" + tt), this.geometry.isVerticesDataPresent(jt.l.UV2Kind + "_" + tt) && this.geometry.removeVerticesData(jt.l.UV2Kind + "_" + tt), this.geometry.isVerticesDataPresent(jt.l.ColorKind + tt) && this.geometry.removeVerticesData(jt.l.ColorKind + tt), tt++
        }
      }
      static Parse(tt, pt, ht) {
        let Lt, Rt = !1;
        if (tt.type && "LinesMesh" === tt.type ? Lt = St._LinesMeshParser(tt, pt) : tt.type && "GroundMesh" === tt.type ? Lt = St._GroundMeshParser(tt, pt) : tt.type && "GoldbergMesh" === tt.type ? Lt = St._GoldbergMeshParser(tt, pt) : tt.type && "GreasedLineMesh" === tt.type ? Lt = St._GreasedLineMeshParser(tt, pt) : tt.type && "TrailMesh" === tt.type ? Lt = St._TrailMeshParser(tt, pt) : tt.type && "GaussianSplattingMesh" === tt.type ? (Lt = tt._isCompound ? St._GaussianSplattingCompoundMeshParser(tt, pt) : St._GaussianSplattingMeshParser(tt, pt), Rt = !0) : tt.type && "GaussianSplattingPartProxyMesh" === tt.type ? (Lt = St._GaussianSplattingPartProxyMeshParser(tt, pt), Rt = !0) : Lt = new St(tt.name, pt), Lt.id = tt.id, Lt._waitingParsedUniqueId = tt.uniqueId, Qt.d && Qt.d.AddTagsTo(Lt, tt.tags), Lt.position = Dt.s.FromArray(tt.position), void 0 !== tt.metadata && (Lt.metadata = tt.metadata), void 0 !== tt.meshBlendingTag && (Lt.meshBlendingTag = tt.meshBlendingTag), tt.rotationQuaternion ? Lt.rotationQuaternion = Dt.g.FromArray(tt.rotationQuaternion) : tt.rotation && (Lt.rotation = Dt.s.FromArray(tt.rotation)), Lt.sm = Dt.s.FromArray(tt.sm), tt.localMatrix ? Lt.setPreTransformMatrix(Dt.c.FromArray(tt.localMatrix)) : tt.pivotMatrix && Lt.setPivotMatrix(Dt.c.FromArray(tt.pivotMatrix)), Lt.RD(tt.isEnabled), Lt.isVisible = tt.isVisible, Lt.infiniteDistance = tt.infiniteDistance, Lt.zr = !!tt.zr, Lt.showBoundingBox = tt.showBoundingBox, Lt.showSubMeshesBoundingBox = tt.showSubMeshesBoundingBox, void 0 !== tt.applyFog && (Lt.applyFog = tt.applyFog), void 0 !== tt.pickable && (Lt.GK = tt.pickable), void 0 !== tt.alphaIndex && (Lt.alphaIndex = tt.alphaIndex), Lt.receiveShadows = tt.receiveShadows, void 0 !== tt.billboardMode && (Lt.billboardMode = tt.billboardMode), void 0 !== tt.visibility && (Lt.visibility = tt.visibility), Lt.checkCollisions = tt.checkCollisions, Lt.Sr = !!tt.Sr, tt.ellipsoid && (Lt.ellipsoid = Dt.s.FromArray(tt.ellipsoid)), tt.ellipsoidOffset && (Lt.ellipsoidOffset = Dt.s.FromArray(tt.ellipsoidOffset)), null != tt.overrideMaterialSideOrientation && (Lt.sideOrientation = tt.overrideMaterialSideOrientation), void 0 !== tt.sideOrientation && (Lt.sideOrientation = tt.sideOrientation), void 0 !== tt.isBlocker && (Lt.isBlocker = tt.isBlocker), Lt._shouldGenerateFlatShading = tt.useFlatShading, tt.WJ && (Lt._waitingData.WJ = tt.WJ), void 0 !== tt.parentId && (Lt._waitingParentId = tt.parentId), void 0 !== tt.parentInstanceIndex && (Lt._waitingParentInstanceIndex = tt.parentInstanceIndex), void 0 !== tt.actions && (Lt._waitingData.actions = tt.actions), void 0 !== tt.overlayAlpha && (Lt.overlayAlpha = tt.overlayAlpha), void 0 !== tt.overlayColor && (Lt.overlayColor = Mt.c.FromArray(tt.overlayColor)), void 0 !== tt.renderOverlay && (Lt.renderOverlay = tt.renderOverlay), Lt.isUnIndexed = !!tt.isUnIndexed, Lt.hasVertexAlpha = tt.hasVertexAlpha, tt.delayLoadingFile ? (Lt.delayLoadState = 4, Lt.delayLoadingFile = ht + tt.delayLoadingFile, Lt.buildBoundingInfo(Dt.s.FromArray(tt.boundingBoxMinimum), Dt.s.FromArray(tt.boundingBoxMaximum)), tt._binaryInfo && (Lt._binaryInfo = tt._binaryInfo), Lt._delayInfo = [], tt.hasUVs && Lt._delayInfo.push(jt.l.UVKind), tt.hasUVs2 && Lt._delayInfo.push(jt.l.UV2Kind), tt.hasUVs3 && Lt._delayInfo.push(jt.l.UV3Kind), tt.hasUVs4 && Lt._delayInfo.push(jt.l.UV4Kind), tt.hasUVs5 && Lt._delayInfo.push(jt.l.UV5Kind), tt.hasUVs6 && Lt._delayInfo.push(jt.l.UV6Kind), tt.hasColors && Lt._delayInfo.push(jt.l.ColorKind), tt.hasMatricesIndices && Lt._delayInfo.push(jt.l.MatricesIndicesKind), tt.hasMatricesWeights && Lt._delayInfo.push(jt.l.MatricesWeightsKind), Lt._delayLoadingFunction = Xt.c._ImportGeometry, gt.d.ForceFullSceneLoadingForIncremental && Lt._checkDelayState()) : Rt || Xt.c._ImportGeometry(tt, Lt), tt.materialUniqueId ? Lt._waitingMaterialId = tt.materialUniqueId : tt.materialId && (Lt._waitingMaterialId = tt.materialId), tt.morphTargetManagerId > -1 && (Lt._waitingMorphTargetManagerId = tt.morphTargetManagerId), void 0 !== tt.skeletonId && null !== tt.skeletonId && (Lt.skeleton = pt.getLastSkeletonById(tt.skeletonId), Lt._waitingSkeletonId = tt.skeletonId, tt.numBoneInfluencers && (Lt.numBoneInfluencers = tt.numBoneInfluencers)), void 0 !== tt.skeletonUniqueId && null !== tt.skeletonUniqueId && (Lt._waitingSkeletonUniqueId = tt.skeletonUniqueId), tt.animations) {
          for (let pt = 0; pt < tt.animations.length; pt++) {
            const ht = tt.animations[pt],
              Rt = (0, vt.d)("BABYLON.Animation");
            Rt && Lt.animations.push(Rt.Parse(ht))
          }
          Ct.c.ParseAnimationRanges(Lt, tt, pt)
        }
        if (tt.autoAnimate && pt.beginAnimation(Lt, tt.autoAnimateFrom, tt.autoAnimateTo, tt.autoAnimateLoop, tt.autoAnimateSpeed || 1), tt.layerMask && !isNaN(tt.layerMask) ? Lt.layerMask = Math.abs(parseInt(tt.layerMask)) : Lt.layerMask = 268435455, tt.physicsImpostor && (Lt.physicsImpostor = St._PhysicsImpostorParser(pt, Lt, tt)), tt.lodMeshIds && (Lt._waitingData.lods = {
            ids: tt.lodMeshIds,
            distances: tt.lodDistances ? tt.lodDistances : null,
            coverages: tt.lodCoverages ? tt.lodCoverages : null
          }), tt.instances)
          for (let At = 0; At < tt.instances.length; At++) {
            const ht = tt.instances[At],
              Rt = Lt.createInstance(ht.name);
            if (ht.id && (Rt.id = ht.id), Qt.d && (ht.tags ? Qt.d.AddTagsTo(Rt, ht.tags) : Qt.d.AddTagsTo(Rt, tt.tags)), Rt.position = Dt.s.FromArray(ht.position), void 0 !== ht.metadata && (Rt.metadata = ht.metadata), void 0 !== ht.parentId && (Rt._waitingParentId = ht.parentId), void 0 !== ht.parentInstanceIndex && (Rt._waitingParentInstanceIndex = ht.parentInstanceIndex), void 0 !== ht.isEnabled && null !== ht.isEnabled && Rt.RD(ht.isEnabled), void 0 !== ht.isVisible && null !== ht.isVisible && (Rt.isVisible = ht.isVisible), void 0 !== ht.GK && null !== ht.GK && (Rt.GK = ht.GK), ht.rotationQuaternion ? Rt.rotationQuaternion = Dt.g.FromArray(ht.rotationQuaternion) : ht.rotation && (Rt.rotation = Dt.s.FromArray(ht.rotation)), Rt.sm = Dt.s.FromArray(ht.sm), void 0 != ht.checkCollisions && null != ht.checkCollisions && (Rt.checkCollisions = ht.checkCollisions), void 0 != ht.pickable && null != ht.pickable && (Rt.GK = ht.pickable), void 0 != ht.showBoundingBox && null != ht.showBoundingBox && (Rt.showBoundingBox = ht.showBoundingBox), void 0 != ht.showSubMeshesBoundingBox && null != ht.showSubMeshesBoundingBox && (Rt.showSubMeshesBoundingBox = ht.showSubMeshesBoundingBox), void 0 != ht.alphaIndex && null != ht.showSubMeshesBoundingBox && (Rt.alphaIndex = ht.alphaIndex), ht.physicsImpostor && (Rt.physicsImpostor = St._PhysicsImpostorParser(pt, Rt, ht)), void 0 !== ht.actions && (Rt._waitingData.actions = ht.actions), ht.animations) {
              for (let tt = 0; tt < ht.animations.length; tt++) {
                const pt = ht.animations[tt],
                  Lt = (0, vt.d)("BABYLON.Animation");
                Lt && Rt.animations.push(Lt.Parse(pt))
              }
              Ct.c.ParseAnimationRanges(Rt, ht, pt), ht.autoAnimate && pt.beginAnimation(Rt, ht.autoAnimateFrom, ht.autoAnimateTo, ht.autoAnimateLoop, ht.autoAnimateSpeed || 1)
            }
          }
        if (tt.thinInstances) {
          const pt = tt.thinInstances;
          if (Lt.hAt = !!pt.enablePicking, pt.matrixData ? (Lt.qLt("matrix", new Float32Array(pt.matrixData), 16, !1), Lt._thinInstanceDataStorage.matrixBufferSize = pt.matrixBufferSize, Lt._thinInstanceDataStorage.instancesCount = pt.instancesCount) : Lt._thinInstanceDataStorage.matrixBufferSize = pt.matrixBufferSize, tt.thinInstances.userThinInstance) {
            const pt = tt.thinInstances.userThinInstance;
            for (const tt in pt.data) Lt.qLt(tt, new Float32Array(pt.data[tt]), pt.strides[tt], !1), Lt._userThinInstanceBuffersStorage.sizes[tt] = pt.sizes[tt]
          }
        }
        return Lt
      }
      setPositionsForCPUSkinning() {
        const tt = this._internalMeshDataInfo;
        if (!tt._sourcePositions) {
          const pt = this.getVerticesData(jt.l.PositionKind);
          if (!pt) return tt._sourcePositions;
          tt._sourcePositions = new Float32Array(pt), this.isVertexBufferUpdatable(jt.l.PositionKind) || this.setVerticesData(jt.l.PositionKind, pt, !0)
        }
        return tt._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const tt = this._internalMeshDataInfo;
        if (!tt._sourceNormals) {
          const pt = this.getVerticesData(jt.l.NormalKind);
          if (!pt) return tt._sourceNormals;
          tt._sourceNormals = new Float32Array(pt), this.isVertexBufferUpdatable(jt.l.NormalKind) || this.setVerticesData(jt.l.NormalKind, pt, !0)
        }
        return tt._sourceNormals
      }
      applySkeleton(tt) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.bJ().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.bJ().getFrameId(), !this.isVerticesDataPresent(jt.l.PositionKind)) return this;
        if (!this.isVerticesDataPresent(jt.l.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(jt.l.MatricesWeightsKind)) return this;
        const pt = this.isVerticesDataPresent(jt.l.NormalKind),
          ht = this._internalMeshDataInfo;
        if (!ht._sourcePositions) {
          const tt = this.FX.slice();
          this.setPositionsForCPUSkinning(), this.FX = tt
        }
        pt && !ht._sourceNormals && this.setNormalsForCPUSkinning();
        let Lt = this.getVerticesData(jt.l.PositionKind);
        if (!Lt) return this;
        Lt instanceof Float32Array || (Lt = new Float32Array(Lt));
        let Rt = this.getVerticesData(jt.l.NormalKind);
        if (pt) {
          if (!Rt) return this;
          Rt instanceof Float32Array || (Rt = new Float32Array(Rt))
        }
        const At = this.getVerticesData(jt.l.MatricesIndicesKind),
          bt = this.getVerticesData(jt.l.MatricesWeightsKind);
        if (!bt || !At) return this;
        const Ut = this.numBoneInfluencers > 4,
          Gt = Ut ? this.getVerticesData(jt.l.MatricesIndicesExtraKind) : null,
          et = Ut ? this.getVerticesData(jt.l.MatricesWeightsExtraKind) : null,
          kt = tt.getTransformMatrices(this),
          mt = Dt.s.Zero(),
          Tt = new Dt.c,
          Ot = new Dt.c;
        let rt, ft = 0;
        for (let Kt = 0; Kt < Lt.length; Kt += 3, ft += 4) {
          let tt;
          for (rt = 0; rt < 4; rt++) tt = bt[ft + rt], tt > 0 && (Dt.c.FromFloat32ArrayToRefScaled(kt, Math.floor(16 * At[ft + rt]), tt, Ot), Tt.addToSelf(Ot));
          if (Ut)
            for (rt = 0; rt < 4; rt++) tt = et[ft + rt], tt > 0 && (Dt.c.FromFloat32ArrayToRefScaled(kt, Math.floor(16 * Gt[ft + rt]), tt, Ot), Tt.addToSelf(Ot));
          Dt.s.TransformCoordinatesFromFloatsToRef(ht._sourcePositions[Kt], ht._sourcePositions[Kt + 1], ht._sourcePositions[Kt + 2], Tt, mt), mt.toArray(Lt, Kt), pt && (Dt.s.TransformNormalFromFloatsToRef(ht._sourceNormals[Kt], ht._sourceNormals[Kt + 1], ht._sourceNormals[Kt + 2], Tt, mt), mt.toArray(Rt, Kt)), Tt.reset()
        }
        return this.updateVerticesData(jt.l.PositionKind, Lt), pt && this.updateVerticesData(jt.l.NormalKind, Rt), this
      }
      static MinMax(tt) {
        let pt = null,
          ht = null;
        for (const Lt of tt) {
          const tt = Lt.I6().boundingBox;
          pt && ht ? (pt.minimizeInPlace(tt.minimumWorld), ht.maximizeInPlace(tt.maximumWorld)) : (pt = tt.minimumWorld.clone(), ht = tt.maximumWorld.clone())
        }
        return pt && ht ? {
          min: pt,
          max: ht
        } : {
          min: Dt.s.Zero(),
          max: Dt.s.Zero()
        }
      }
      static Center(tt) {
        const pt = tt instanceof Array ? St.MinMax(tt) : tt;
        return Dt.s.Center(pt.min, pt.max)
      }
      static MergeMeshes(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          Rt = arguments.length > 4 ? arguments[4] : void 0,
          At = arguments.length > 5 ? arguments[5] : void 0;
        return (0, Yt.p)(St._MergeMeshesCoroutine(tt, pt, ht, Lt, Rt, At, !1))
      }
      static async MergeMeshesAsync(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          Rt = arguments.length > 4 ? arguments[4] : void 0,
          At = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, Yt.l)(St._MergeMeshesCoroutine(tt, pt, ht, Lt, Rt, At, !0), (0, Yt.d)())
      }
      static * _MergeMeshesCoroutine(tt) {
        let pt, ht = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Lt = arguments.length > 2 ? arguments[2] : void 0,
          Rt = arguments.length > 3 ? arguments[3] : void 0,
          At = arguments.length > 4 ? arguments[4] : void 0,
          bt = arguments.length > 5 ? arguments[5] : void 0,
          Ut = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (tt = tt.filter(Boolean)).length) return null;
        if (!Lt) {
          let ht = 0;
          for (pt = 0; pt < tt.length; pt++)
            if (ht += tt[pt].getTotalVertices(), ht >= 65536) return nt.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const Gt = tt[0];
        bt && (At = !1, tt.sort(((tt, pt) => (tt.material?.uniqueId ?? -1) - (pt.material?.uniqueId ?? -1))));
        const et = new Array,
          kt = new Array,
          mt = new Array,
          Tt = tt[0].sideOrientation;
        for (pt = 0; pt < tt.length; pt++) {
          const ht = tt[pt];
          if (ht.qJ) return nt.c.Warn("Cannot merge instance meshes."), null;
          if (Tt !== ht.sideOrientation) return nt.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (At || bt) {
            const tt = mt.reduce(((tt, pt) => Math.max(tt, pt.start + pt.count)), 0);
            if (bt)
              if (ht.material) {
                const pt = ht.material;
                if (pt instanceof Pt.c) {
                  for (let tt = 0; tt < pt.QLt.length; tt++) et.indexOf(pt.QLt[tt]) < 0 && et.push(pt.QLt[tt]);
                  for (let Lt = 0; Lt < ht.FX.length; Lt++) kt.push(et.indexOf(pt.QLt[ht.FX[Lt].materialIndex])), mt.push({
                    start: tt + ht.FX[Lt].indexStart,
                    count: ht.FX[Lt].indexCount
                  })
                } else {
                  et.indexOf(pt) < 0 && et.push(pt);
                  for (let Lt = 0; Lt < ht.FX.length; Lt++) kt.push(et.indexOf(pt)), mt.push({
                    start: tt + ht.FX[Lt].indexStart,
                    count: ht.FX[Lt].indexCount
                  })
                }
              } else
                for (let pt = 0; pt < ht.FX.length; pt++) kt.push(0), mt.push({
                  start: tt + ht.FX[pt].indexStart,
                  count: ht.FX[pt].indexCount
                });
            else mt.push({
              start: tt,
              count: ht.getTotalIndices()
            })
          }
        }
        if (bt && mt.length > 1) {
          let tt = 0;
          for (let pt = 1; pt < mt.length; pt++) {
            const ht = mt[tt],
              Lt = mt[pt];
            kt[pt] === kt[tt] && ht.start + ht.count === Lt.start ? ht.count += Lt.count : (tt++, mt[tt] = Lt, kt[tt] = kt[pt])
          }
          mt.length = tt + 1, kt.length = tt + 1
        }
        const Ot = tt => {
            const pt = tt.computeWorldMatrix(!0);
            return {
              vertexData: lt.b.ExtractFromMesh(tt, !1, !1),
              transform: pt
            }
          },
          {
            vertexData: rt,
            transform: ft
          } = Ot(tt[0]);
        Ut && (yield);
        const Kt = new Array(tt.length - 1);
        for (let Yt = 1; Yt < tt.length; Yt++) Kt[Yt - 1] = Ot(tt[Yt]), Ut && (yield);
        const it = rt._mergeCoroutine(ft, Kt, Lt, Ut, !ht);
        let qt = it.next();
        for (; !qt.done;) Ut && (yield), qt = it.next();
        const ot = qt.value;
        Rt || (Rt = new St(Gt.name + "_merged", Gt.bJ()));
        const It = ot._applyToCoroutine(Rt, void 0, Ut);
        let Qt = It.next();
        for (; !Qt.done;) Ut && (yield), Qt = It.next();
        if (Rt.checkCollisions = Gt.checkCollisions, Rt.sideOrientation = Gt.sideOrientation, ht)
          for (pt = 0; pt < tt.length; pt++) tt[pt].dispose();
        if (At || bt) {
          for (Rt.releaseSubMeshes(), pt = 0; pt < mt.length;) dt.d.CreateFromIndices(0, mt[pt].start, mt[pt].count, Rt, void 0, !1), pt++;
          for (const tt of Rt.FX) tt.refreshBoundingInfo();
          Rt.computeWorldMatrix(!0)
        }
        if (bt) {
          const tt = new Pt.c(Gt.name + "_merged", Gt.bJ());
          tt.QLt = et;
          for (let pt = 0; pt < Rt.FX.length; pt++) Rt.FX[pt].materialIndex = kt[pt];
          Rt.material = tt
        } else Rt.material = Gt.material;
        return Rt
      }
      ULt(tt) {
        tt._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(tt)
      }
      eLt(tt) {
        const pt = tt._indexInSourceMeshInstanceArray;
        if (-1 != pt) {
          if (pt !== this.instances.length - 1) {
            const tt = this.instances[this.instances.length - 1];
            this.instances[pt] = tt, tt._indexInSourceMeshInstanceArray = pt
          }
          tt._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === Wt.b.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(tt) {
        const pt = this.bJ();
        return pt.forcePointsCloud ? Wt.b.PointFillMode : pt.forceWireframe ? Wt.b.WireFrameFillMode : this.overrideRenderingFillMode ?? tt
      }
      setMaterialByID(tt) {
        return this.setMaterialById(tt)
      }
      static CreateRibbon(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(tt, pt, ht, Lt, Rt, At) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(tt, pt, ht, Lt, Rt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(tt, pt, ht, Lt, Rt, At) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(tt, pt, ht, Lt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(tt, pt, ht, Lt, Rt, At, bt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(tt, pt, ht, Lt, Rt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(tt, pt, ht, Lt, Rt, At, bt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(tt, pt, ht, Lt, Rt, At, bt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(tt, pt, ht, Lt, Rt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(tt, pt, ht, Lt, Rt, At) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(tt, pt, ht) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(tt, pt, ht) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(tt, pt, ht, Lt, Rt, At) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(tt, pt, ht) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(tt) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    St.FRONTSIDE = lt.b.FRONTSIDE, St.BACKSIDE = lt.b.BACKSIDE, St.DOUBLESIDE = lt.b.DOUBLESIDE, St.DEFAULTSIDE = lt.b.DEFAULTSIDE, St.NO_CAP = 0, St.CAP_START = 1, St.CAP_END = 2, St.CAP_ALL = 3, St.NO_FLIP = 0, St.FLIP_TILE = 1, St.ROTATE_TILE = 2, St.FLIP_ROW = 3, St.ROTATE_ROW = 4, St.FLIP_N_ROTATE_TILE = 5, St.FLIP_N_ROTATE_ROW = 6, St.CENTER = 0, St.LEFT = 1, St.RIGHT = 2, St.TOP = 3, St.BOTTOM = 4, St.INSTANCEDMESH_SORT_TRANSPARENT = !1, St._GroundMeshParser = (tt, pt) => {
      throw (0, Zt.k)("GroundMesh")
    }, St._GoldbergMeshParser = (tt, pt) => {
      throw (0, Zt.k)("GoldbergMesh")
    }, St._LinesMeshParser = (tt, pt) => {
      throw (0, Zt.k)("LinesMesh")
    }, St._GreasedLineMeshParser = (tt, pt) => {
      throw (0, Zt.k)("GreasedLineMesh")
    }, St._GreasedLineRibbonMeshParser = (tt, pt) => {
      throw (0, Zt.k)("GreasedLineRibbonMesh")
    }, St._TrailMeshParser = (tt, pt) => {
      throw (0, Zt.k)("TrailMesh")
    }, St._GaussianSplattingMeshParser = (tt, pt) => {
      throw (0, Zt.k)("GaussianSplattingMesh")
    }, St._GaussianSplattingPartProxyMeshParser = (tt, pt) => {
      throw (0, Zt.k)("GaussianSplattingPartProxyMesh")
    }, St._GaussianSplattingCompoundMeshParser = (tt, pt) => {
      throw (0, Zt.k)("GaussianSplattingCompoundMesh")
    };
    let Jt = !1;

    function tp() {
      Jt || (Jt = !0, (0, vt.e)("BABYLON.Mesh", St))
    }(Lt = St.prototype).I9 ?? (Lt.I9 = (0, Zt.j)("Mesh", "I9")), (Rt = St.prototype).simplify ?? (Rt.simplify = (0, Zt.j)("Mesh", "simplify")), (At = St.prototype).thinInstanceAdd ?? (At.thinInstanceAdd = (0, Zt.j)("Mesh", "thinInstanceAdd")), (bt = St.prototype).thinInstanceAddSelf ?? (bt.thinInstanceAddSelf = (0, Zt.j)("Mesh", "thinInstanceAddSelf")), (Ut = St.prototype).thinInstanceRegisterAttribute ?? (Ut.thinInstanceRegisterAttribute = (0, Zt.j)("Mesh", "thinInstanceRegisterAttribute")), (Gt = St.prototype).thinInstanceSetMatrixAt ?? (Gt.thinInstanceSetMatrixAt = (0, Zt.j)("Mesh", "thinInstanceSetMatrixAt")), (et = St.prototype).thinInstanceSetAttributeAt ?? (et.thinInstanceSetAttributeAt = (0, Zt.j)("Mesh", "thinInstanceSetAttributeAt")), (kt = St.prototype).qLt ?? (kt.qLt = (0, Zt.j)("Mesh", "qLt")), (mt = St.prototype).thinInstanceGetWorldMatrices ?? (mt.thinInstanceGetWorldMatrices = (0, Zt.j)("Mesh", "thinInstanceGetWorldMatrices")), (Tt = St.prototype).OLt ?? (Tt.OLt = (0, Zt.j)("Mesh", "OLt")), (Ot = St.prototype).thinInstancePartialBufferUpdate ?? (Ot.thinInstancePartialBufferUpdate = (0, Zt.j)("Mesh", "thinInstancePartialBufferUpdate")), (rt = St.prototype).thinInstanceRefreshBoundingInfo ?? (rt.thinInstanceRefreshBoundingInfo = (0, Zt.j)("Mesh", "thinInstanceRefreshBoundingInfo")), (ft = St.prototype).getEmittedParticleSystems ?? (ft.getEmittedParticleSystems = (0, Zt.j)("Mesh", "getEmittedParticleSystems")), (Kt = St.prototype).getHierarchyEmittedParticleSystems ?? (Kt.getHierarchyEmittedParticleSystems = (0, Zt.j)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(St.prototype, "edgesShareWithInstances") || Object.defineProperty(St.prototype, "edgesShareWithInstances", (0, Zt.g)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(St.prototype, "hAt") || Object.defineProperty(St.prototype, "hAt", (0, Zt.g)("Mesh", "hAt")), Object.getOwnPropertyDescriptor(St.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(St.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, Zt.g)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(St.prototype, "LLt") || Object.defineProperty(St.prototype, "LLt", (0, Zt.g)("Mesh", "LLt"))
  },
  45254: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => rt
    });
    var Lt = ht(44827),
      Rt = ht(41225),
      At = ht(44980),
      bt = ht(44716),
      Ut = ht(41329),
      Gt = ht(42964),
      et = ht(44835),
      kt = ht(45249),
      mt = ht(44882),
      Tt = ht(45129);
    class Ot {}
    let rt = (() => {
      var tt;
      let pt, ht, rt, ft, Kt = [];
      return tt = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, kt.h)(this._applyToCoroutine.bind(this)), this.uniqueId = tt._UniqueIdGenerator, tt._UniqueIdGenerator++
        }
        set(tt, pt) {
          switch (tt.length || Gt.c.Warn(`Setting vertex data kind '${pt}' with an empty array`), pt) {
            case At.l.PositionKind:
              this.positions = tt;
              break;
            case At.l.NormalKind:
              this.normals = tt;
              break;
            case At.l.TangentKind:
              this.tangents = tt;
              break;
            case At.l.UVKind:
              this.uvs = tt;
              break;
            case At.l.UV2Kind:
              this.uvs2 = tt;
              break;
            case At.l.UV3Kind:
              this.uvs3 = tt;
              break;
            case At.l.UV4Kind:
              this.uvs4 = tt;
              break;
            case At.l.UV5Kind:
              this.uvs5 = tt;
              break;
            case At.l.UV6Kind:
              this.uvs6 = tt;
              break;
            case At.l.ColorKind:
              this.colors = tt;
              break;
            case At.l.MatricesIndicesKind:
              this.matricesIndices = tt;
              break;
            case At.l.MatricesWeightsKind:
              this.matricesWeights = tt;
              break;
            case At.l.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = tt;
              break;
            case At.l.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = tt
          }
        }
        applyToMesh(tt, pt) {
          return this._applyTo(tt, pt, !1), this
        }
        applyToGeometry(tt, pt) {
          return this._applyTo(tt, pt, !1), this
        }
        updateMesh(tt) {
          return this._update(tt), this
        }
        updateGeometry(tt) {
          return this._update(tt), this
        }* _applyToCoroutine(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ht = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (tt.setVerticesData(At.l.PositionKind, this.positions, pt), ht && (yield)), this.normals && (tt.setVerticesData(At.l.NormalKind, this.normals, pt), ht && (yield)), this.tangents && (tt.setVerticesData(At.l.TangentKind, this.tangents, pt), ht && (yield)), this.uvs && (tt.setVerticesData(At.l.UVKind, this.uvs, pt), ht && (yield)), this.uvs2 && (tt.setVerticesData(At.l.UV2Kind, this.uvs2, pt), ht && (yield)), this.uvs3 && (tt.setVerticesData(At.l.UV3Kind, this.uvs3, pt), ht && (yield)), this.uvs4 && (tt.setVerticesData(At.l.UV4Kind, this.uvs4, pt), ht && (yield)), this.uvs5 && (tt.setVerticesData(At.l.UV5Kind, this.uvs5, pt), ht && (yield)), this.uvs6 && (tt.setVerticesData(At.l.UV6Kind, this.uvs6, pt), ht && (yield)), this.colors) {
            const Lt = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            tt.setVerticesData(At.l.ColorKind, this.colors, pt, Lt), this.hasVertexAlpha && void 0 !== tt.hasVertexAlpha && (tt.hasVertexAlpha = !0), ht && (yield)
          }
          if (this.matricesIndices && (tt.setVerticesData(At.l.MatricesIndicesKind, this.matricesIndices, pt), ht && (yield)), this.matricesWeights && (tt.setVerticesData(At.l.MatricesWeightsKind, this.matricesWeights, pt), ht && (yield)), this.matricesIndicesExtra && (tt.setVerticesData(At.l.MatricesIndicesExtraKind, this.matricesIndicesExtra, pt), ht && (yield)), this.matricesWeightsExtra && (tt.setVerticesData(At.l.MatricesWeightsExtraKind, this.matricesWeightsExtra, pt), ht && (yield)), this.indices ? (tt.setIndices(this.indices, null, pt), ht && (yield)) : tt.setIndices([], null), tt.FX && this.materialInfos && this.materialInfos.length > 1) {
            const pt = tt;
            pt.FX = [];
            for (const tt of this.materialInfos) new Tt.d(tt.materialIndex, tt.verticesStart, tt.verticesCount, tt.indexStart, tt.indexCount, pt)
          }
          return this
        }
        _update(tt, pt, ht) {
          return this.positions && tt.updateVerticesData(At.l.PositionKind, this.positions, pt, ht), this.normals && tt.updateVerticesData(At.l.NormalKind, this.normals, pt, ht), this.tangents && tt.updateVerticesData(At.l.TangentKind, this.tangents, pt, ht), this.uvs && tt.updateVerticesData(At.l.UVKind, this.uvs, pt, ht), this.uvs2 && tt.updateVerticesData(At.l.UV2Kind, this.uvs2, pt, ht), this.uvs3 && tt.updateVerticesData(At.l.UV3Kind, this.uvs3, pt, ht), this.uvs4 && tt.updateVerticesData(At.l.UV4Kind, this.uvs4, pt, ht), this.uvs5 && tt.updateVerticesData(At.l.UV5Kind, this.uvs5, pt, ht), this.uvs6 && tt.updateVerticesData(At.l.UV6Kind, this.uvs6, pt, ht), this.colors && tt.updateVerticesData(At.l.ColorKind, this.colors, pt, ht), this.matricesIndices && tt.updateVerticesData(At.l.MatricesIndicesKind, this.matricesIndices, pt, ht), this.matricesWeights && tt.updateVerticesData(At.l.MatricesWeightsKind, this.matricesWeights, pt, ht), this.matricesIndicesExtra && tt.updateVerticesData(At.l.MatricesIndicesExtraKind, this.matricesIndicesExtra, pt, ht), this.matricesWeightsExtra && tt.updateVerticesData(At.l.MatricesWeightsExtraKind, this.matricesWeightsExtra, pt, ht), this.indices && tt.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
          const At = Rt.n.ar[0],
            bt = Rt.n.ar[1];
          for (let Ut = ht; Ut < ht + Lt; Ut += 3) Rt.s.FromArrayToRef(tt, Ut, At), Rt.s.TransformCoordinatesToRef(At, pt, bt), tt[Ut] = bt.x, tt[Ut + 1] = bt.y, tt[Ut + 2] = bt.z
        }
        static _TransformVector3Normals(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
          const At = Rt.n.ar[0],
            bt = Rt.n.ar[1];
          for (let Ut = ht; Ut < ht + Lt; Ut += 3) Rt.s.FromArrayToRef(tt, Ut, At), Rt.s.TransformNormalToRef(At, pt, bt), tt[Ut] = bt.x, tt[Ut + 1] = bt.y, tt[Ut + 2] = bt.z
        }
        static _TransformVector4Normals(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
          const At = Rt.n.Vector4[0],
            bt = Rt.n.Vector4[1];
          for (let Ut = ht; Ut < ht + Lt; Ut += 4) Rt.w.FromArrayToRef(tt, Ut, At), Rt.w.TransformNormalToRef(At, pt, bt), tt[Ut] = bt.x, tt[Ut + 1] = bt.y, tt[Ut + 2] = bt.z, tt[Ut + 3] = bt.w
        }
        static _FlipFaces(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.length;
          for (let Lt = pt; Lt < pt + ht; Lt += 3) {
            const pt = tt[Lt + 1];
            tt[Lt + 1] = tt[Lt + 2], tt[Lt + 2] = pt
          }
        }
        transform(pt) {
          const ht = pt.determinant() < 0;
          return this.positions && tt._TransformVector3Coordinates(this.positions, pt), this.normals && tt._TransformVector3Normals(this.normals, pt), this.tangents && tt._TransformVector4Normals(this.tangents, pt), ht && this.indices && tt._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const pt = [];
          for (const ht of this.materialInfos) {
            const Lt = new tt;
            if (this.positions && (Lt.positions = this.positions.slice(3 * ht.verticesStart, 3 * (ht.verticesCount + ht.verticesStart))), this.normals && (Lt.normals = this.normals.slice(3 * ht.verticesStart, 3 * (ht.verticesCount + ht.verticesStart))), this.tangents && (Lt.tangents = this.tangents.slice(4 * ht.verticesStart, 4 * (ht.verticesCount + ht.verticesStart))), this.colors && (Lt.colors = this.colors.slice(4 * ht.verticesStart, 4 * (ht.verticesCount + ht.verticesStart))), this.uvs && (Lt.uvs = this.uvs.slice(2 * ht.verticesStart, 2 * (ht.verticesCount + ht.verticesStart))), this.uvs2 && (Lt.uvs2 = this.uvs2.slice(2 * ht.verticesStart, 2 * (ht.verticesCount + ht.verticesStart))), this.uvs3 && (Lt.uvs3 = this.uvs3.slice(2 * ht.verticesStart, 2 * (ht.verticesCount + ht.verticesStart))), this.uvs4 && (Lt.uvs4 = this.uvs4.slice(2 * ht.verticesStart, 2 * (ht.verticesCount + ht.verticesStart))), this.uvs5 && (Lt.uvs5 = this.uvs5.slice(2 * ht.verticesStart, 2 * (ht.verticesCount + ht.verticesStart))), this.uvs6 && (Lt.uvs6 = this.uvs6.slice(2 * ht.verticesStart, 2 * (ht.verticesCount + ht.verticesStart))), this.matricesIndices && (Lt.matricesIndices = this.matricesIndices.slice(4 * ht.verticesStart, 4 * (ht.verticesCount + ht.verticesStart))), this.matricesIndicesExtra && (Lt.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * ht.verticesStart, 4 * (ht.verticesCount + ht.verticesStart))), this.matricesWeights && (Lt.matricesWeights = this.matricesWeights.slice(4 * ht.verticesStart, 4 * (ht.verticesCount + ht.verticesStart))), this.matricesWeightsExtra && (Lt.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * ht.verticesStart, 4 * (ht.verticesCount + ht.verticesStart))), this.indices) {
              Lt.indices = [];
              for (let tt = ht.indexStart; tt < ht.indexStart + ht.indexCount; tt++) Lt.indices.push(this.indices[tt] - ht.verticesStart)
            }
            const Rt = new Ot;
            Rt.indexStart = 0, Rt.indexCount = Lt.indices ? Lt.indices.length : 0, Rt.materialIndex = ht.materialIndex, Rt.verticesStart = 0, Rt.verticesCount = (Lt.positions ? Lt.positions.length : 0) / 3, Lt.materialInfos = [Rt], pt.push(Lt)
          }
          return pt
        }
        merge(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const At = Array.isArray(tt) ? tt.map((tt => ({
            vertexData: tt
          }))) : [{
            vertexData: tt
          }];
          return (0, kt.p)(this._mergeCoroutine(void 0, At, pt, !1, ht, Lt, Rt))
        }* _mergeCoroutine(pt, ht) {
          let Lt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Rt = arguments.length > 3 ? arguments[3] : void 0,
            bt = arguments.length > 4 ? arguments[4] : void 0,
            Ut = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            Gt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let et = ht.map((tt => tt.vertexData)),
            kt = this;
          if (Gt)
            for (const tt of et) tt && (tt._validate(), !this.normals && tt.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && tt.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && tt.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && tt.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && tt.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && tt.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && tt.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && tt.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && tt.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && tt.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && tt.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && tt.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && tt.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const tt of et)
            if (tt)
              if (Gt) this.normals && !tt.normals && (tt.normals = new Float32Array(tt.positions.length)), this.tangents && !tt.tangents && (tt.tangents = new Float32Array(tt.positions.length / 3 * 4)), this.uvs && !tt.uvs && (tt.uvs = new Float32Array(tt.positions.length / 3 * 2)), this.uvs2 && !tt.uvs2 && (tt.uvs2 = new Float32Array(tt.positions.length / 3 * 2)), this.uvs3 && !tt.uvs3 && (tt.uvs3 = new Float32Array(tt.positions.length / 3 * 2)), this.uvs4 && !tt.uvs4 && (tt.uvs4 = new Float32Array(tt.positions.length / 3 * 2)), this.uvs5 && !tt.uvs5 && (tt.uvs5 = new Float32Array(tt.positions.length / 3 * 2)), this.uvs6 && !tt.uvs6 && (tt.uvs6 = new Float32Array(tt.positions.length / 3 * 2)), this.colors && !tt.colors && (tt.colors = new Float32Array(tt.positions.length / 3 * 4), tt.colors.fill(1)), this.matricesIndices && !tt.matricesIndices && (tt.matricesIndices = new Float32Array(tt.positions.length / 3 * 4)), this.matricesWeights && !tt.matricesWeights && (tt.matricesWeights = new Float32Array(tt.positions.length / 3 * 4)), this.matricesIndicesExtra && !tt.matricesIndicesExtra && (tt.matricesIndicesExtra = new Float32Array(tt.positions.length / 3 * 4)), this.matricesWeightsExtra && !tt.matricesWeightsExtra && (tt.matricesWeightsExtra = new Float32Array(tt.positions.length / 3 * 4));
              else if (tt._validate(), !this.normals !== !tt.normals || !this.tangents !== !tt.tangents || !this.uvs !== !tt.uvs || !this.uvs2 !== !tt.uvs2 || !this.uvs3 !== !tt.uvs3 || !this.uvs4 !== !tt.uvs4 || !this.uvs5 !== !tt.uvs5 || !this.uvs6 !== !tt.uvs6 || !this.colors !== !tt.colors || !this.matricesIndices !== !tt.matricesIndices || !this.matricesWeights !== !tt.matricesWeights || !this.matricesIndicesExtra !== !tt.matricesIndicesExtra || !this.matricesWeightsExtra !== !tt.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (Ut) {
            let tt, Lt = 0,
              Rt = 0;
            const At = [];
            let bt = null;
            const Ut = [];
            for (const ht of this.splitBasedOnMaterialID()) Ut.push({
              vertexData: ht,
              transform: pt
            });
            for (const pt of ht)
              if (pt.vertexData)
                for (const tt of pt.vertexData.splitBasedOnMaterialID()) Ut.push({
                  vertexData: tt,
                  transform: pt.transform
                });
            Ut.sort(((tt, pt) => {
              const ht = tt.vertexData.materialInfos ? tt.vertexData.materialInfos[0].materialIndex : 0,
                Lt = pt.vertexData.materialInfos ? pt.vertexData.materialInfos[0].materialIndex : 0;
              return ht > Lt ? 1 : ht === Lt ? 0 : -1
            }));
            for (const pt of Ut) {
              const ht = pt.vertexData;
              if (tt = ht.materialInfos ? ht.materialInfos[0].materialIndex : 0, bt && bt.materialIndex === tt) bt.indexCount += ht.indices.length, bt.verticesCount += ht.positions.length / 3;
              else {
                const pt = new Ot;
                pt.materialIndex = tt, pt.indexStart = Lt, pt.indexCount = ht.indices.length, pt.verticesStart = Rt, pt.verticesCount = ht.positions.length / 3, At.push(pt), bt = pt
              }
              Lt += ht.indices.length, Rt += ht.positions.length / 3
            }
            const Gt = Ut.splice(0, 1)[0];
            kt = Gt.vertexData, pt = Gt.transform, et = Ut.map((tt => tt.vertexData)), ht = Ut, this.materialInfos = At
          }
          const mt = et.reduce(((tt, pt) => tt + (pt.indices?.length ?? 0)), kt.indices?.length ?? 0);
          let Tt = bt || et.some((tt => tt.indices === kt.indices)) ? kt.indices?.slice() : kt.indices;
          if (mt > 0) {
            let At = Tt?.length ?? 0;
            if (Tt || (Tt = new Array(mt)), Tt.length !== mt) {
              if (Array.isArray(Tt)) Tt.length = mt;
              else {
                const tt = Lt || Tt instanceof Uint32Array ? new Uint32Array(mt) : new Uint16Array(mt);
                tt.set(Tt), Tt = tt
              }
              pt && pt.determinant() < 0 && tt._FlipFaces(Tt, 0, At)
            }
            let bt = kt.positions ? kt.positions.length / 3 : 0;
            for (const {
                vertexData: pt,
                transform: Lt
              }
              of ht)
              if (pt.indices) {
                for (let tt = 0; tt < pt.indices.length; tt++) Tt[At + tt] = pt.indices[tt] + bt;
                Lt && Lt.determinant() < 0 && tt._FlipFaces(Tt, At, pt.indices.length), bt += pt.positions.length / 3, At += pt.indices.length, Rt && (yield)
              }
          }
          return this.indices = Tt, this.positions = tt._MergeElement(At.l.PositionKind, kt.positions, pt, ht.map((tt => [tt.vertexData.positions, tt.transform]))), Rt && (yield), kt.normals && (this.normals = tt._MergeElement(At.l.NormalKind, kt.normals, pt, ht.map((tt => [tt.vertexData.normals, tt.transform]))), Rt && (yield)), kt.tangents && (this.tangents = tt._MergeElement(At.l.TangentKind, kt.tangents, pt, ht.map((tt => [tt.vertexData.tangents, tt.transform]))), Rt && (yield)), kt.uvs && (this.uvs = tt._MergeElement(At.l.UVKind, kt.uvs, pt, ht.map((tt => [tt.vertexData.uvs, tt.transform]))), Rt && (yield)), kt.uvs2 && (this.uvs2 = tt._MergeElement(At.l.UV2Kind, kt.uvs2, pt, ht.map((tt => [tt.vertexData.uvs2, tt.transform]))), Rt && (yield)), kt.uvs3 && (this.uvs3 = tt._MergeElement(At.l.UV3Kind, kt.uvs3, pt, ht.map((tt => [tt.vertexData.uvs3, tt.transform]))), Rt && (yield)), kt.uvs4 && (this.uvs4 = tt._MergeElement(At.l.UV4Kind, kt.uvs4, pt, ht.map((tt => [tt.vertexData.uvs4, tt.transform]))), Rt && (yield)), kt.uvs5 && (this.uvs5 = tt._MergeElement(At.l.UV5Kind, kt.uvs5, pt, ht.map((tt => [tt.vertexData.uvs5, tt.transform]))), Rt && (yield)), kt.uvs6 && (this.uvs6 = tt._MergeElement(At.l.UV6Kind, kt.uvs6, pt, ht.map((tt => [tt.vertexData.uvs6, tt.transform]))), Rt && (yield)), kt.colors && (this.colors = tt._MergeElement(At.l.ColorKind, kt.colors, pt, ht.map((tt => [tt.vertexData.colors, tt.transform]))), (void 0 !== kt.hasVertexAlpha || ht.some((tt => void 0 !== tt.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = kt.hasVertexAlpha || ht.some((tt => tt.vertexData.hasVertexAlpha))), Rt && (yield)), kt.matricesIndices && (this.matricesIndices = tt._MergeElement(At.l.MatricesIndicesKind, kt.matricesIndices, pt, ht.map((tt => [tt.vertexData.matricesIndices, tt.transform]))), Rt && (yield)), kt.matricesWeights && (this.matricesWeights = tt._MergeElement(At.l.MatricesWeightsKind, kt.matricesWeights, pt, ht.map((tt => [tt.vertexData.matricesWeights, tt.transform]))), Rt && (yield)), kt.matricesIndicesExtra && (this.matricesIndicesExtra = tt._MergeElement(At.l.MatricesIndicesExtraKind, kt.matricesIndicesExtra, pt, ht.map((tt => [tt.vertexData.matricesIndicesExtra, tt.transform]))), Rt && (yield)), kt.matricesWeightsExtra && (this.matricesWeightsExtra = tt._MergeElement(At.l.MatricesWeightsExtraKind, kt.matricesWeightsExtra, pt, ht.map((tt => [tt.vertexData.matricesWeightsExtra, tt.transform])))), this
        }
        static _MergeElement(pt, ht, Lt, Rt) {
          const bt = Rt.filter((tt => null !== tt[0] && void 0 !== tt[0]));
          if (!ht && 0 == bt.length) return ht;
          if (!ht) return this._MergeElement(pt, bt[0][0], bt[0][1], bt.slice(1));
          const Ut = bt.reduce(((tt, pt) => tt + pt[0].length), ht.length),
            Gt = pt === At.l.PositionKind ? tt._TransformVector3Coordinates : pt === At.l.NormalKind ? tt._TransformVector3Normals : pt === At.l.TangentKind ? tt._TransformVector4Normals : () => {};
          if (ht instanceof Float32Array) {
            const tt = new Float32Array(Ut);
            tt.set(ht), Lt && Gt(tt, Lt, 0, ht.length);
            let pt = ht.length;
            for (const [ht, Lt] of bt) tt.set(ht, pt), Lt && Gt(tt, Lt, pt, ht.length), pt += ht.length;
            return tt
          } {
            const tt = new Array(Ut);
            for (let Lt = 0; Lt < ht.length; Lt++) tt[Lt] = ht[Lt];
            Lt && Gt(tt, Lt, 0, ht.length);
            let pt = ht.length;
            for (const [ht, Lt] of bt) {
              for (let Lt = 0; Lt < ht.length; Lt++) tt[pt + Lt] = ht[Lt];
              Lt && Gt(tt, Lt, pt, ht.length), pt += ht.length
            }
            return tt
          }
        }
        _validate() {
          if (!this.positions) throw new mt.j("Positions are required", mt.f.MeshInvalidPositionsError);
          const tt = (tt, pt) => {
              const ht = (0, At.i)(tt);
              if (pt.length % ht !== 0) throw new Error("The " + tt + "s array count must be a multiple of " + ht);
              return pt.length / ht
            },
            pt = tt(At.l.PositionKind, this.positions),
            ht = (ht, Lt) => {
              const Rt = tt(ht, Lt);
              if (Rt !== pt) throw new Error("The " + ht + "s element count (" + Rt + ") does not match the positions count (" + pt + ")")
            };
          this.normals && ht(At.l.NormalKind, this.normals), this.tangents && ht(At.l.TangentKind, this.tangents), this.uvs && ht(At.l.UVKind, this.uvs), this.uvs2 && ht(At.l.UV2Kind, this.uvs2), this.uvs3 && ht(At.l.UV3Kind, this.uvs3), this.uvs4 && ht(At.l.UV4Kind, this.uvs4), this.uvs5 && ht(At.l.UV5Kind, this.uvs5), this.uvs6 && ht(At.l.UV6Kind, this.uvs6), this.colors && ht(At.l.ColorKind, this.colors), this.matricesIndices && ht(At.l.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && ht(At.l.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && ht(At.l.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && ht(At.l.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const pt = this.serialize();
          return tt.Parse(pt)
        }
        serialize() {
          const tt = {};
          if (this.positions && (tt.positions = Array.from(this.positions)), this.normals && (tt.normals = Array.from(this.normals)), this.tangents && (tt.tangents = Array.from(this.tangents)), this.uvs && (tt.uvs = Array.from(this.uvs)), this.uvs2 && (tt.uvs2 = Array.from(this.uvs2)), this.uvs3 && (tt.uvs3 = Array.from(this.uvs3)), this.uvs4 && (tt.uvs4 = Array.from(this.uvs4)), this.uvs5 && (tt.uvs5 = Array.from(this.uvs5)), this.uvs6 && (tt.uvs6 = Array.from(this.uvs6)), this.colors && (tt.colors = Array.from(this.colors), tt.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (tt.matricesIndices = Array.from(this.matricesIndices), tt.matricesIndicesExpanded = !0), this.matricesWeights && (tt.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (tt.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), tt.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (tt.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), tt.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            tt.materialInfos = [];
            for (const pt of this.materialInfos) {
              const ht = {
                indexStart: pt.indexStart,
                indexCount: pt.indexCount,
                materialIndex: pt.materialIndex,
                verticesStart: pt.verticesStart,
                verticesCount: pt.verticesCount
              };
              tt.materialInfos.push(ht)
            }
          }
          return tt
        }
        static ExtractFromMesh(pt, ht, Lt) {
          return tt._ExtractFrom(pt, ht, Lt)
        }
        static ExtractFromGeometry(pt, ht, Lt) {
          return tt._ExtractFrom(pt, ht, Lt)
        }
        static _ExtractFrom(pt, ht, Lt) {
          const Rt = new tt;
          if (pt.isVerticesDataPresent(At.l.PositionKind) && (Rt.positions = pt.getVerticesData(At.l.PositionKind, ht, Lt)), pt.isVerticesDataPresent(At.l.NormalKind) && (Rt.normals = pt.getVerticesData(At.l.NormalKind, ht, Lt)), pt.isVerticesDataPresent(At.l.TangentKind) && (Rt.tangents = pt.getVerticesData(At.l.TangentKind, ht, Lt)), pt.isVerticesDataPresent(At.l.UVKind) && (Rt.uvs = pt.getVerticesData(At.l.UVKind, ht, Lt)), pt.isVerticesDataPresent(At.l.UV2Kind) && (Rt.uvs2 = pt.getVerticesData(At.l.UV2Kind, ht, Lt)), pt.isVerticesDataPresent(At.l.UV3Kind) && (Rt.uvs3 = pt.getVerticesData(At.l.UV3Kind, ht, Lt)), pt.isVerticesDataPresent(At.l.UV4Kind) && (Rt.uvs4 = pt.getVerticesData(At.l.UV4Kind, ht, Lt)), pt.isVerticesDataPresent(At.l.UV5Kind) && (Rt.uvs5 = pt.getVerticesData(At.l.UV5Kind, ht, Lt)), pt.isVerticesDataPresent(At.l.UV6Kind) && (Rt.uvs6 = pt.getVerticesData(At.l.UV6Kind, ht, Lt)), pt.isVerticesDataPresent(At.l.ColorKind)) {
            const tt = pt.geometry || pt,
              bt = tt.getVertexBuffer(At.l.ColorKind),
              Ut = tt.getVerticesData(At.l.ColorKind, ht, Lt);
            if (3 === bt.getSize()) {
              const tt = new Float32Array(4 * Ut.length / 3);
              for (let pt = 0, ht = 0; pt < Ut.length; pt += 3, ht += 4) tt[ht] = Ut[pt], tt[ht + 1] = Ut[pt + 1], tt[ht + 2] = Ut[pt + 2], tt[ht + 3] = 1;
              Rt.colors = tt
            } else {
              if (4 !== bt.getSize()) throw new Error(`Unexpected number of color components: ${bt.getSize()}`);
              Rt.colors = Ut
            }
          }
          return pt.isVerticesDataPresent(At.l.MatricesIndicesKind) && (Rt.matricesIndices = pt.getVerticesData(At.l.MatricesIndicesKind, ht, Lt)), pt.isVerticesDataPresent(At.l.MatricesWeightsKind) && (Rt.matricesWeights = pt.getVerticesData(At.l.MatricesWeightsKind, ht, Lt)), pt.isVerticesDataPresent(At.l.MatricesIndicesExtraKind) && (Rt.matricesIndicesExtra = pt.getVerticesData(At.l.MatricesIndicesExtraKind, ht, Lt)), pt.isVerticesDataPresent(At.l.MatricesWeightsExtraKind) && (Rt.matricesWeightsExtra = pt.getVerticesData(At.l.MatricesWeightsExtraKind, ht, Lt)), Rt.indices = pt.UUt(ht, Lt), Rt
        }
        static CreateRibbon(tt) {
          throw (0, bt.k)("ribbonBuilder")
        }
        static CreateBox(tt) {
          throw (0, bt.k)("boxBuilder")
        }
        static CreateTiledBox(tt) {
          throw (0, bt.k)("tiledBoxBuilder")
        }
        static CreateTiledPlane(tt) {
          throw (0, bt.k)("tiledPlaneBuilder")
        }
        static CreateSphere(tt) {
          throw (0, bt.k)("sphereBuilder")
        }
        static CreateCylinder(tt) {
          throw (0, bt.k)("cylinderBuilder")
        }
        static CreateTorus(tt) {
          throw (0, bt.k)("torusBuilder")
        }
        static CreateLineSystem(tt) {
          throw (0, bt.k)("linesBuilder")
        }
        static CreateDashedLines(tt) {
          throw (0, bt.k)("linesBuilder")
        }
        static CreateGround(tt) {
          throw (0, bt.k)("groundBuilder")
        }
        static CreateTiledGround(tt) {
          throw (0, bt.k)("groundBuilder")
        }
        static CreateGroundFromHeightMap(tt) {
          throw (0, bt.k)("groundBuilder")
        }
        static CreatePlane(tt) {
          throw (0, bt.k)("planeBuilder")
        }
        static CreateDisc(tt) {
          throw (0, bt.k)("discBuilder")
        }
        static CreatePolygon(tt, pt, ht, Lt, Rt, At, Ut) {
          throw (0, bt.k)("polygonBuilder")
        }
        static CreateIcoSphere(tt) {
          throw (0, bt.k)("icoSphereBuilder")
        }
        static CreatePolyhedron(tt) {
          throw (0, bt.k)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || Rt.s.Up();
          throw (0, bt.k)("capsuleBuilder")
        }
        static CreateTorusKnot(tt) {
          throw (0, bt.k)("torusKnotBuilder")
        }
        static ComputeNormals(tt, pt, ht, Lt) {
          let At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt = !1,
            Ct = !1,
            jt = !1,
            lt = !1,
            Xt = 1,
            st = 0,
            dt = null;
          Lt && (Mt = !!Lt.facetNormals, Ct = !!Lt.facetPositions, jt = !!Lt.facetPartitioning, Xt = !0 === Lt.useRightHandedSystem ? -1 : 1, st = Lt.ratio || 0, lt = !!Lt.depthSort, dt = Lt.distanceTo, lt && void 0 === dt && (dt = Rt.s.Zero()));
          let Wt = 0,
            ut = 0,
            Pt = 0,
            gt = 0;
          for (jt && Lt && Lt.bbSize && (Wt = Lt.subDiv.X * st / Lt.bbSize.x, ut = Lt.subDiv.Y * st / Lt.bbSize.y, Pt = Lt.subDiv.Z * st / Lt.bbSize.z, gt = Lt.subDiv.max * Lt.subDiv.max, Lt.facetPartitioning.length = 0), At = 0; At < tt.length; At++) ht[At] = 0;
          const Ft = pt.length / 3 | 0;
          for (At = 0; At < Ft; At++) {
            if (Kt = 3 * pt[3 * At], it = Kt + 1, qt = Kt + 2, ot = 3 * pt[3 * At + 1], It = ot + 1, Qt = ot + 2, Yt = 3 * pt[3 * At + 2], Bt = Yt + 1, Dt = Yt + 2, bt = tt[Kt] - tt[ot], Ut = tt[it] - tt[It], Gt = tt[qt] - tt[Qt], et = tt[Yt] - tt[ot], kt = tt[Bt] - tt[It], mt = tt[Dt] - tt[Qt], Tt = Xt * (Ut * mt - Gt * kt), Ot = Xt * (Gt * et - bt * mt), rt = Xt * (bt * kt - Ut * et), ft = Math.sqrt(Tt * Tt + Ot * Ot + rt * rt), ft = 0 === ft ? 1 : ft, Tt /= ft, Ot /= ft, rt /= ft, Mt && Lt && (Lt.facetNormals[At].x = Tt, Lt.facetNormals[At].y = Ot, Lt.facetNormals[At].z = rt), Ct && Lt && (Lt.facetPositions[At].x = (tt[Kt] + tt[ot] + tt[Yt]) / 3, Lt.facetPositions[At].y = (tt[it] + tt[It] + tt[Bt]) / 3, Lt.facetPositions[At].z = (tt[qt] + tt[Qt] + tt[Dt]) / 3), jt && Lt) {
              const pt = Math.floor((Lt.facetPositions[At].x - Lt.bInfo.minimum.x * st) * Wt),
                ht = Math.floor((Lt.facetPositions[At].y - Lt.bInfo.minimum.y * st) * ut),
                Rt = Math.floor((Lt.facetPositions[At].z - Lt.bInfo.minimum.z * st) * Pt),
                bt = Math.floor((tt[Kt] - Lt.bInfo.minimum.x * st) * Wt),
                Ut = Math.floor((tt[it] - Lt.bInfo.minimum.y * st) * ut),
                Gt = Math.floor((tt[qt] - Lt.bInfo.minimum.z * st) * Pt),
                et = Math.floor((tt[ot] - Lt.bInfo.minimum.x * st) * Wt),
                kt = Math.floor((tt[It] - Lt.bInfo.minimum.y * st) * ut),
                mt = Math.floor((tt[Qt] - Lt.bInfo.minimum.z * st) * Pt),
                Tt = Math.floor((tt[Yt] - Lt.bInfo.minimum.x * st) * Wt),
                Ot = Math.floor((tt[Bt] - Lt.bInfo.minimum.y * st) * ut),
                rt = Math.floor((tt[Dt] - Lt.bInfo.minimum.z * st) * Pt),
                ft = bt + Lt.subDiv.max * Ut + gt * Gt,
                Mt = et + Lt.subDiv.max * kt + gt * mt,
                Ct = Tt + Lt.subDiv.max * Ot + gt * rt,
                jt = pt + Lt.subDiv.max * ht + gt * Rt;
              Lt.facetPartitioning[jt] = Lt.facetPartitioning[jt] ? Lt.facetPartitioning[jt] : [], Lt.facetPartitioning[ft] = Lt.facetPartitioning[ft] ? Lt.facetPartitioning[ft] : [], Lt.facetPartitioning[Mt] = Lt.facetPartitioning[Mt] ? Lt.facetPartitioning[Mt] : [], Lt.facetPartitioning[Ct] = Lt.facetPartitioning[Ct] ? Lt.facetPartitioning[Ct] : [], Lt.facetPartitioning[ft].push(At), Mt != ft && Lt.facetPartitioning[Mt].push(At), Ct != Mt && Ct != ft && Lt.facetPartitioning[Ct].push(At), jt != ft && jt != Mt && jt != Ct && Lt.facetPartitioning[jt].push(At)
            }
            if (lt && Lt && Lt.facetPositions) {
              const tt = Lt.depthSortedFacets[At];
              tt.ind = 3 * At, tt.sqDistance = Rt.s.DistanceSquared(Lt.facetPositions[At], dt)
            }
            ht[Kt] += Tt, ht[it] += Ot, ht[qt] += rt, ht[ot] += Tt, ht[It] += Ot, ht[Qt] += rt, ht[Yt] += Tt, ht[Bt] += Ot, ht[Dt] += rt
          }
          for (At = 0; At < ht.length / 3; At++) Tt = ht[3 * At], Ot = ht[3 * At + 1], rt = ht[3 * At + 2], ft = Math.sqrt(Tt * Tt + Ot * Ot + rt * rt), ft = 0 === ft ? 1 : ft, Tt /= ft, Ot /= ft, rt /= ft, ht[3 * At] = Tt, ht[3 * At + 1] = Ot, ht[3 * At + 2] = rt
        }
        static _ComputeSides(pt, ht, Lt, At, bt, Ut, Gt) {
          const et = Lt.length,
            kt = At.length;
          let mt, Tt;
          switch (pt = pt || tt.DEFAULTSIDE) {
            case tt.FRONTSIDE:
              break;
            case tt.BACKSIDE:
              for (mt = 0; mt < et; mt += 3) {
                const tt = Lt[mt];
                Lt[mt] = Lt[mt + 2], Lt[mt + 2] = tt
              }
              for (Tt = 0; Tt < kt; Tt++) At[Tt] = -At[Tt];
              break;
            case tt.DOUBLESIDE: {
              const tt = ht.length,
                pt = tt / 3;
              for (let Lt = 0; Lt < tt; Lt++) ht[tt + Lt] = ht[Lt];
              for (mt = 0; mt < et; mt += 3) Lt[mt + et] = Lt[mt + 2] + pt, Lt[mt + 1 + et] = Lt[mt + 1] + pt, Lt[mt + 2 + et] = Lt[mt] + pt;
              for (Tt = 0; Tt < kt; Tt++) At[kt + Tt] = -At[Tt];
              const Ot = bt.length;
              let rt;
              for (rt = 0; rt < Ot; rt++) bt[rt + Ot] = bt[rt];
              for (Ut = Ut || new Rt.w(0, 0, 1, 1), Gt = Gt || new Rt.w(0, 0, 1, 1), rt = 0, mt = 0; mt < Ot / 2; mt++) bt[rt] = Ut.x + (Ut.z - Ut.x) * bt[rt], bt[rt + 1] = Ut.y + (Ut.w - Ut.y) * bt[rt + 1], bt[rt + Ot] = Gt.x + (Gt.z - Gt.x) * bt[rt + Ot], bt[rt + Ot + 1] = Gt.y + (Gt.w - Gt.y) * bt[rt + Ot + 1], rt += 2;
              break
            }
          }
        }
        static Parse(pt) {
          const ht = new tt,
            Lt = pt.positions;
          Lt && ht.set(Lt, At.l.PositionKind);
          const Rt = pt.normals;
          Rt && ht.set(Rt, At.l.NormalKind);
          const bt = pt.tangents;
          bt && ht.set(bt, At.l.TangentKind);
          const Gt = pt.uvs;
          Gt && ht.set(Gt, At.l.UVKind);
          const et = pt.uvs2;
          et && ht.set(et, At.l.UV2Kind);
          const kt = pt.uvs3;
          kt && ht.set(kt, At.l.UV3Kind);
          const mt = pt.uvs4;
          mt && ht.set(mt, At.l.UV4Kind);
          const Tt = pt.uvs5;
          Tt && ht.set(Tt, At.l.UV5Kind);
          const rt = pt.uvs6;
          rt && ht.set(rt, At.l.UV6Kind);
          const ft = pt.colors;
          ft && (ht.set(Ut.e.CheckColors4(ft, Lt.length / 3), At.l.ColorKind), void 0 !== pt.hasVertexAlpha && (ht.hasVertexAlpha = pt.hasVertexAlpha));
          const Kt = pt.matricesIndices;
          Kt && ht.set(Kt, At.l.MatricesIndicesKind);
          const it = pt.matricesWeights;
          it && ht.set(it, At.l.MatricesWeightsKind);
          const qt = pt.indices;
          qt && (ht.indices = qt);
          const ot = pt.materialInfos;
          if (ot) {
            ht.materialInfos = [];
            for (const tt of ot) {
              const pt = new Ot;
              pt.indexCount = tt.indexCount, pt.indexStart = tt.indexStart, pt.verticesCount = tt.verticesCount, pt.verticesStart = tt.verticesStart, pt.materialIndex = tt.materialIndex, ht.materialInfos.push(pt)
            }
          }
          return ht
        }
        static ImportVertexData(pt, ht) {
          const Lt = tt.Parse(pt);
          ht.setAllVerticesData(Lt, pt.updatable)
        }
      }, (() => {
        const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        pt = [et.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], ht = [et.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], rt = [et.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], ft = [et.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Lt.h)(tt, null, pt, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: tt => "_TransformVector3Coordinates" in tt,
            get: tt => tt._TransformVector3Coordinates
          },
          metadata: Rt
        }, null, Kt), (0, Lt.h)(tt, null, ht, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: tt => "_TransformVector3Normals" in tt,
            get: tt => tt._TransformVector3Normals
          },
          metadata: Rt
        }, null, Kt), (0, Lt.h)(tt, null, rt, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: tt => "_TransformVector4Normals" in tt,
            get: tt => tt._TransformVector4Normals
          },
          metadata: Rt
        }, null, Kt), (0, Lt.h)(tt, null, ft, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: tt => "_FlipFaces" in tt,
            get: tt => tt._FlipFaces
          },
          metadata: Rt
        }, null, Kt), Rt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Rt
        })
      })(), tt.FRONTSIDE = ((0, Lt.l)(tt, Kt), 0), tt.BACKSIDE = 1, tt.DOUBLESIDE = 2, tt.DEFAULTSIDE = 0, tt._UniqueIdGenerator = 0, tt
    })()
  },
  45324: (tt, pt, ht) => {
    var Lt = ht(41225),
      Rt = ht(42964),
      At = ht(45141),
      bt = ht(45242),
      Ut = ht(44980);
    const Gt = "bakedVertexAnimationSettingsInstanced";

    function et(tt) {
      const pt = tt.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return pt instanceof Float32Array || pt instanceof Uint16Array
    }

    function kt(tt, pt, ht, Lt) {
      ht.Eht(Number.POSITIVE_INFINITY), Lt.Eht(Number.NEGATIVE_INFINITY);
      for (let Rt = 0; Rt < 3 * pt; Rt += 3) {
        const pt = tt[Rt],
          At = tt[Rt + 1],
          bt = tt[Rt + 2];
        pt < ht.x && (ht.x = pt), At < ht.y && (ht.y = At), bt < ht.z && (ht.z = bt), pt > Lt.x && (Lt.x = pt), At > Lt.y && (Lt.y = At), bt > Lt.z && (Lt.z = bt)
      }
    }

    function mt(tt, pt, ht) {
      ht && (tt.x -= tt.x * ht.x + ht.y, tt.y -= tt.y * ht.x + ht.y, tt.z -= tt.z * ht.x + ht.y, pt.x += pt.x * ht.x + ht.y, pt.y += pt.y * ht.x + ht.y, pt.z += pt.z * ht.x + ht.y)
    }

    function Tt(tt, pt, ht, Rt, At) {
      const bt = Lt.n.ar[7],
        Ut = Lt.n.ar[8];
      for (let Gt = 0; Gt < 2; ++Gt)
        for (let et = 0; et < 2; ++et)
          for (let kt = 0; kt < 2; ++kt) bt.set(Gt ? pt.x : tt.x, et ? pt.y : tt.y, kt ? pt.z : tt.z), Lt.s.TransformCoordinatesToRef(bt, ht, Ut), Rt.minimizeInPlace(Ut), At.maximizeInPlace(Ut)
    }

    function Ot(tt, pt, ht, Rt, At) {
      const bt = Lt.n.ar[7];
      for (let Ut = 0; Ut < 3 * pt; Ut += 3) Lt.s.TransformCoordinatesFromFloatsToRef(tt[Ut], tt[Ut + 1], tt[Ut + 2], ht, bt), Rt.minimizeInPlace(bt), At.maximizeInPlace(bt)
    }
    let rt = !1;
    rt || (rt = !0, bt.b.prototype.thinInstanceAdd = function(tt) {
      let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.bJ().Vr().getCaps().instancedArrays) return Rt.c.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(tt) ? tt.length : 1);
      const ht = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(tt))
        for (let Lt = 0; Lt < tt.length; ++Lt) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, tt[Lt], Lt === tt.length - 1 && pt);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, tt, pt);
      return ht
    }, bt.b.prototype.thinInstanceAddSelf = function() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(Lt.c.IdentityReadOnly, tt)
    }, bt.b.prototype.thinInstanceRegisterAttribute = function(tt, pt) {
      tt === Ut.l.ColorKind && (tt = Ut.l.ColorInstanceKind), this.removeVerticesData(tt), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[tt] = pt, this._userThinInstanceBuffersStorage.sizes[tt] = pt * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[tt] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[tt]), this._userThinInstanceBuffersStorage.vertexBuffers[tt] = new Ut.l(this.Vr(), this._userThinInstanceBuffersStorage.data[tt], tt, !0, !1, pt, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[tt])
    }, bt.b.prototype.thinInstanceSetMatrixAt = function(tt, pt) {
      let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || tt >= this._thinInstanceDataStorage.instancesCount) return !1;
      const Lt = this._thinInstanceDataStorage.matrixData;
      return pt.copyToArray(Lt, 16 * tt), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[tt] = pt), ht && (this.OLt("matrix"), this.Sr || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, bt.b.prototype.thinInstanceSetAttributeAt = function(tt, pt, ht) {
      let Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return tt === Ut.l.ColorKind && (tt = Ut.l.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[tt] || pt >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(tt, 0), this._userThinInstanceBuffersStorage.data[tt].set(ht, pt * this._userThinInstanceBuffersStorage.strides[tt]), Lt && this.OLt(tt), !0)
    }, Object.defineProperty(bt.b.prototype, "LLt", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(tt) {
        const pt = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        tt <= (pt ? pt.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = tt)
      },
      enumerable: !0,
      configurable: !0
    }), bt.b.prototype._thinInstanceCreateMatrixBuffer = function(tt, pt) {
      let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Lt = new Ut.b(this.Vr(), pt, !ht, 16, !1, !0);
      for (let Rt = 0; Rt < 4; Rt++) this.setVerticesBuffer(Lt.createVertexBuffer(tt + Rt, 4 * Rt, 4));
      return Lt
    }, bt.b.prototype.qLt = function(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (ht = ht || 16, "matrix" === tt) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = pt ? pt.length : 32 * ht, this._thinInstanceDataStorage.matrixData = pt, this._thinInstanceDataStorage.worldMatrices = null, null !== pt ? (this._thinInstanceDataStorage.instancesCount = pt.length / ht, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", pt, Lt), this.Sr || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.Sr || this.refreshBoundingInfo());
      else if ("previousMatrix" === tt) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = pt, null !== pt && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", pt, Lt));
      else if ("splatIndex" === tt && pt) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = pt.length / ht, this._userThinInstanceBuffersStorage.data[tt] = pt, this._userThinInstanceBuffersStorage.strides[tt] = ht, this._userThinInstanceBuffersStorage.sizes[tt] = pt.length;
        const Lt = new Ut.b(this.Vr(), pt, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = Lt;
        for (let pt = 0; pt < 4; pt++) this.setVerticesBuffer(Lt.createVertexBuffer(tt + pt, 4 * pt, 4))
      } else tt === Ut.l.ColorKind && (tt = Ut.l.ColorInstanceKind), null === pt ? this._userThinInstanceBuffersStorage?.data[tt] && (this.removeVerticesData(tt), delete this._userThinInstanceBuffersStorage.data[tt], delete this._userThinInstanceBuffersStorage.strides[tt], delete this._userThinInstanceBuffersStorage.sizes[tt], delete this._userThinInstanceBuffersStorage.vertexBuffers[tt]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[tt] = pt, this._userThinInstanceBuffersStorage.strides[tt] = ht, this._userThinInstanceBuffersStorage.sizes[tt] = pt.length, this._userThinInstanceBuffersStorage.vertexBuffers[tt] = new Ut.l(this.Vr(), pt, tt, !Lt, !1, ht, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[tt]))
    }, bt.b.prototype.OLt = function(tt) {
      "matrix" === tt ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(tt), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === tt ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(tt), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === tt ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[tt], 0, this._thinInstanceDataStorage.instancesCount) : (tt === Ut.l.ColorKind && (tt = Ut.l.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[tt] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[tt].isUpdatable() && this._thinInstanceRecreateBuffer(tt), this._userThinInstanceBuffersStorage.vertexBuffers[tt].updateDirectly(this._userThinInstanceBuffersStorage.data[tt], 0)))
    }, bt.b.prototype.thinInstancePartialBufferUpdate = function(tt, pt, ht) {
      if ("matrix" === tt) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof pt ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * ht * Float32Array.BYTES_PER_ELEMENT, 16 * pt), 16 * ht) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(pt, ht));
      else if (tt === Ut.l.ColorKind && (tt = Ut.l.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[tt]) {
        const Lt = this._userThinInstanceBuffersStorage.vertexBuffers[tt];
        if ("number" === typeof pt) {
          const Lt = new Float32Array(this._userThinInstanceBuffersStorage.data[tt].buffer, this._userThinInstanceBuffersStorage.data[tt].byteOffset + ht * this._userThinInstanceBuffersStorage.strides[tt] * Float32Array.BYTES_PER_ELEMENT, pt * this._userThinInstanceBuffersStorage.strides[tt]);
          this._userThinInstanceBuffersStorage.vertexBuffers[tt].updateDirectly(Lt, ht * this._userThinInstanceBuffersStorage.strides[tt])
        } else Lt.updateDirectly(pt, ht)
      }
    }, bt.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const tt = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let pt = 0; pt < this._thinInstanceDataStorage.instancesCount; ++pt) this._thinInstanceDataStorage.worldMatrices[pt] = Lt.c.FromArray(tt, 16 * pt)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, bt.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const bt = this._thinInstanceDataStorage.boundingVectors;
      if (tt || !this.rawBoundingInfo) {
        if (bt.length = 0, Rt && function(tt, pt, ht) {
            const Rt = tt._userThinInstanceBuffersStorage,
              bt = Rt?.data[Gt],
              rt = Rt?.strides[Gt];
            if (!bt || !rt || rt < 4 || !et(tt)) return !1;
            const ft = tt._thinInstanceDataStorage.matrixData;
            if (!ft) return !1;
            const Kt = {},
              it = Lt.n.Vector4[0],
              qt = Lt.n.ar[1],
              ot = Lt.n.ar[2],
              It = Lt.n.ar[3],
              Qt = Lt.n.ar[4],
              Yt = Lt.n.ar[5],
              Bt = Lt.n.ar[6],
              Dt = Lt.n.Matrix[2],
              Mt = tt.geometry ? tt.geometry.boundingBias : null,
              Ct = tt.getTotalVertices();
            qt.Eht(Number.POSITIVE_INFINITY), ot.Eht(Number.NEGATIVE_INFINITY), It.Eht(Number.POSITIVE_INFINITY), Qt.Eht(Number.NEGATIVE_INFINITY);
            for (let At = 0; At < tt._thinInstanceDataStorage.instancesCount; ++At) {
              const pt = At * rt;
              it.set(bt[pt], bt[pt + 1], bt[pt + 2], bt[pt + 3]);
              const Rt = tt._getData({
                applyMorph: ht,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: it,
                updatePositionsArray: !1,
                cache: Kt
              }, null, Ut.l.PositionKind);
              if (!Rt) return !1;
              kt(Rt, Ct, Yt, Bt), mt(Yt, Bt, Mt), qt.minimizeInPlace(Yt), ot.maximizeInPlace(Bt), Lt.c.FromArrayToRef(ft, 16 * At, Dt), Mt ? Tt(Yt, Bt, Dt, It, Qt) : Ot(Rt, Ct, Dt, It, Qt)
            }
            return !(!isFinite(qt.x) || !isFinite(It.x)) && (tt.I6().reConstruct(It, Qt), tt.rawBoundingInfo = new At.b(qt, ot), function(tt, pt) {
              tt.length = 0;
              for (let ht = 0; ht < pt.boundingBox.vectors.length; ++ht) tt.push(pt.boundingBox.vectors[ht].clone())
            }(pt, tt.rawBoundingInfo), tt._updateBoundingInfo(), !0)
          }(this, bt, ht)) return;
        Rt && this.bakedVertexAnimationManager?.isEnabled && et(this) ? this.refreshBoundingInfo({
          applySkeleton: pt,
          applyMorph: ht,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(pt, ht);
        const tt = this.I6();
        this.rawBoundingInfo = new At.b(tt.minimum, tt.maximum)
      }
      const rt = this.I6(),
        ft = this._thinInstanceDataStorage.matrixData;
      if (0 === bt.length)
        for (let Lt = 0; Lt < rt.boundingBox.vectors.length; ++Lt) bt.push(rt.boundingBox.vectors[Lt].clone());
      Lt.n.ar[0].Eht(Number.POSITIVE_INFINITY), Lt.n.ar[1].Eht(Number.NEGATIVE_INFINITY);
      for (let At = 0; At < this._thinInstanceDataStorage.instancesCount; ++At) {
        Lt.c.FromArrayToRef(ft, 16 * At, Lt.n.Matrix[0]);
        for (let tt = 0; tt < bt.length; ++tt) Lt.s.TransformCoordinatesToRef(bt[tt], Lt.n.Matrix[0], Lt.n.ar[2]), Lt.n.ar[0].minimizeInPlace(Lt.n.ar[2]), Lt.n.ar[1].maximizeInPlace(Lt.n.ar[2])
      }
      rt.reConstruct(Lt.n.ar[0], Lt.n.ar[1]), this._updateBoundingInfo()
    }, bt.b.prototype._thinInstanceRecreateBuffer = function(tt) {
      let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === tt ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, pt)) : "previousMatrix" === tt ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, pt)) : (tt === Ut.l.ColorKind && (tt = Ut.l.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[tt]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[tt] = new Ut.l(this.Vr(), this._userThinInstanceBuffersStorage.data[tt], tt, !pt, !1, this._userThinInstanceBuffersStorage.strides[tt], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[tt]))
    }, bt.b.prototype._thinInstanceUpdateBufferSize = function(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      tt === Ut.l.ColorKind && (tt = Ut.l.ColorInstanceKind);
      const ht = "matrix" === tt;
      if (!ht && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[tt])) return;
      const Lt = ht ? 16 : this._userThinInstanceBuffersStorage.strides[tt],
        Rt = ht ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[tt];
      let At = ht ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[tt];
      const bt = (this._thinInstanceDataStorage.instancesCount + pt) * Lt;
      let Gt = Rt;
      for (; Gt < bt;) Gt *= 2;
      if (!At || Rt != Gt) {
        if (At) {
          const tt = new Float32Array(Gt);
          tt.set(At, 0), At = tt
        } else At = new Float32Array(Gt);
        ht ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", At, !1), this._thinInstanceDataStorage.matrixData = At, this._thinInstanceDataStorage.matrixBufferSize = Gt, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", At, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[tt]?.dispose(), this._userThinInstanceBuffersStorage.data[tt] = At, this._userThinInstanceBuffersStorage.sizes[tt] = Gt, this._userThinInstanceBuffersStorage.vertexBuffers[tt] = new Ut.l(this.Vr(), At, tt, !0, !1, Lt, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[tt]))
      }
    }, bt.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, bt.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  45285: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => qt,
      h: () => ft
    });
    var Lt, Rt, At, bt, Ut = ht(44827),
      Gt = ht(44835),
      et = ht(44854),
      kt = ht(41258),
      mt = ht(41225),
      Tt = ht(45047),
      Ot = ht(41278),
      rt = ht(44716);
    let ft = (() => {
      var tt;
      let pt, ht, Lt, Rt, At, bt, Ot, rt, ft, Kt = Tt.c,
        it = [],
        qt = [],
        ot = [],
        It = [],
        Qt = [],
        Yt = [],
        Bt = [],
        Dt = [],
        Mt = [],
        Ct = [],
        jt = [],
        lt = [],
        Xt = [],
        st = [],
        dt = [],
        Wt = [],
        ut = [],
        Pt = [];
      return tt = class extends Kt {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(pt) {
          this._billboardMode !== pt && (this._billboardMode = pt, this._cache.useBillboardPosition = 0 !== (this._billboardMode & tt.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(tt) {
          this._infiniteDistance !== tt && (this._infiniteDistance = tt)
        }
        constructor(pt) {
          let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(pt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new mt.s(0, 0, 1), this._up = new mt.s(0, 1, 0), this._right = new mt.s(1, 0, 0), this._position = (0, Ut.l)(this, it, mt.s.Zero()), this._rotation = ((0, Ut.l)(this, qt), (0, Ut.l)(this, ot, mt.s.Zero())), this._rotationQuaternion = ((0, Ut.l)(this, It), (0, Ut.l)(this, Qt, null)), this._scaling = ((0, Ut.l)(this, Yt), (0, Ut.l)(this, Bt, mt.s.One())), this._transformToBoneReferal = ((0, Ut.l)(this, Dt), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, Ut.l)(this, Mt, tt.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, Ut.l)(this, Ct), (0, Ut.l)(this, jt, 1)), this._infiniteDistance = ((0, Ut.l)(this, lt), (0, Ut.l)(this, Xt, !1)), this.ignoreNonUniformScaling = ((0, Ut.l)(this, st), (0, Ut.l)(this, dt, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, Ut.l)(this, Wt), (0, Ut.l)(this, ut, !1)), this._poseMatrix = ((0, Ut.l)(this, Pt), null), this._localMatrix = mt.c.Zero(), this._usePivotMatrix = !1, this._absolutePosition = mt.s.Zero(), this._absoluteScaling = mt.s.Zero(), this._absoluteRotationQuaternion = mt.g.Identity(), this._pivotMatrix = mt.c.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new kt.c, this._nonUniformScaling = !1, ht && this.bJ().addTransformNode(this)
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
        get sm() {
          return this._scaling
        }
        set sm(tt) {
          this._scaling = tt, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(tt) {
          this._rotationQuaternion = tt, tt && this._rotation.Eht(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return mt.s.TransformNormalFromFloatsToRef(0, 0, this.bJ().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return mt.s.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return mt.s.TransformNormalFromFloatsToRef(this.bJ().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(tt) {
          return this._poseMatrix ? (this._poseMatrix.Jw(tt), this) : (this._poseMatrix = tt.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = mt.c.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const pt = this._cache;
          return this._billboardMode === pt.billboardMode && this._billboardMode === tt.BILLBOARDMODE_NONE && (!pt.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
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
          let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.Jw(tt), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = pt, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = mt.c.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            pt = arguments.length > 1 ? arguments[1] : void 0,
            ht = arguments.length > 2 ? arguments[2] : void 0;
          const Lt = this.clone("Clone of " + (this.name || this.id), tt || this.parent, !0);
          Lt && ht && ht(this, Lt);
          for (const Rt of this.getChildTransformNodes(!0)) Rt.instantiateHierarchy(Lt, pt, ht);
          return Lt
        }
        WJ() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return tt ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.Eht(0), this._rotationQuaternion = this._rotationQuaternion || mt.g.Identity(), tt.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = tt, this._absolutePosition.MLt(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get Rmt() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(tt) {
          if (!tt) return this;
          let pt, ht, Lt;
          if (void 0 === tt.x) {
            if (arguments.length < 3) return this;
            pt = arguments[0], ht = arguments[1], Lt = arguments[2]
          } else pt = tt.x, ht = tt.y, Lt = tt.z;
          if (this.parent) {
            const tt = mt.n.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(tt), mt.s.TransformCoordinatesFromFloatsToRef(pt, ht, Lt, tt, this.position)
          } else this.position.x = pt, this.position.y = ht, this.position.z = Lt;
          return this._absolutePosition.Jw(tt), this
        }
        setPositionWithLocalVector(tt) {
          return this.computeWorldMatrix(), this.position = mt.s.TransformNormal(tt, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const tt = mt.n.Matrix[0];
          return this._localMatrix.invertToRef(tt), mt.s.TransformNormal(this.position, tt)
        }
        locallyTranslate(tt) {
          return this.computeWorldMatrix(!0), this.position = mt.s.TransformCoordinates(tt, this._localMatrix), this
        }
        lookAt(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const bt = tt._LookAtVectorCache,
            Ut = 0 === At ? this.position : this.getAbsolutePosition();
          if (pt.subtractToRef(Ut, bt), this.setDirection(bt, ht, Lt, Rt), 1 === At && this.parent)
            if (this.rotationQuaternion) {
              const tt = mt.n.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(tt);
              const pt = mt.n.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(pt), pt.invert(), tt.multiplyToRef(pt, tt), this.rotationQuaternion.fromRotationMatrix(tt)
            } else {
              const tt = mt.n.Quaternion[0];
              mt.g.FromEulerVectorToRef(this.rotation, tt);
              const pt = mt.n.Matrix[0];
              tt.toRotationMatrix(pt);
              const ht = mt.n.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(ht), ht.invert(), pt.multiplyToRef(ht, pt), tt.fromRotationMatrix(pt), tt.toEulerAnglesToRef(this.rotation)
            } return this
        }
        jpt(tt) {
          const pt = mt.s.Zero();
          return this.getDirectionToRef(tt, pt), pt
        }
        getDirectionToRef(tt, pt) {
          return mt.s.TransformNormalToRef(tt, this.getWorldMatrix(), pt), this
        }
        setDirection(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const Rt = -Math.atan2(tt.z, tt.x) + Math.PI / 2,
            At = Math.sqrt(tt.x * tt.x + tt.z * tt.z),
            bt = -Math.atan2(tt.y, At);
          return this.rotationQuaternion ? mt.g.RotationYawPitchRollToRef(Rt + pt, bt + ht, Lt, this.rotationQuaternion) : (this.rotation.x = bt + ht, this.rotation.y = Rt + pt, this.rotation.z = Lt), this
        }
        setPivotPoint(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.bJ().getRenderId() && this.computeWorldMatrix(!0);
          const ht = this.getWorldMatrix();
          if (1 == pt) {
            const pt = mt.n.Matrix[0];
            ht.invertToRef(pt), tt = mt.s.TransformCoordinates(tt, pt)
          }
          return this.setPivotMatrix(mt.c.Translation(-tt.x, -tt.y, -tt.z), !0)
        }
        getPivotPoint() {
          const tt = mt.s.Zero();
          return this.getPivotPointToRef(tt), tt
        }
        getPivotPointToRef(tt) {
          return tt.x = -this._pivotMatrix.m[12], tt.y = -this._pivotMatrix.m[13], tt.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const tt = mt.s.Zero();
          return this.getAbsolutePivotPointToRef(tt), tt
        }
        getAbsolutePivotPointToRef(tt) {
          return this.getPivotPointToRef(tt), mt.s.TransformCoordinatesToRef(tt, this.getWorldMatrix(), tt), this
        }
        TAt(tt) {
          if (this._isDirty) return this;
          if (this._children)
            for (const pt of this._children) pt.TAt(tt);
          return super.TAt(tt)
        }
        setParent(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Lt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!pt && !this.parent) return this;
          const Rt = mt.n.Quaternion[0],
            At = mt.n.ar[0],
            bt = mt.n.ar[1],
            Ut = mt.n.Matrix[1];
          mt.c.IdentityToRef(Ut);
          const Gt = mt.n.Matrix[0];
          this.computeWorldMatrix(!0);
          let et = this.rotationQuaternion;
          return et || (et = tt._TmpRotation, mt.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, et)), mt.c.ComposeToRef(this.sm, et, this.position, Gt), this.parent && Gt.multiplyToRef(this.parent.computeWorldMatrix(!0), Gt), pt && (pt.computeWorldMatrix(!0).invertToRef(Ut), Gt.multiplyToRef(Ut, Gt)), Gt.decompose(bt, Rt, At, ht ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.Jw(Rt) : Rt.toEulerAnglesToRef(this.rotation), this.sm.Jw(bt), this.position.Jw(At), this.parent = pt, Lt && this.setPivotMatrix(mt.c.Identity()), this
        }
        addChild(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return tt.setParent(this, pt), this
        }
        removeChild(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return tt.parent !== this || tt.setParent(null, pt), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(tt) {
          return this._nonUniformScaling !== tt && (this._nonUniformScaling = tt, !0)
        }
        attachToBone(tt, pt) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = pt, this.parent = tt, tt.getSkeleton().prepare(!0), tt.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = tt ? this._currentParentWhenAttachingToBone : null, this) : (tt && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(pt, ht, Lt) {
          let Rt;
          if (pt.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.Eht(0)), Lt && 0 !== Lt) {
            if (this.parent) {
              const tt = this.parent.getWorldMatrix(),
                Lt = mt.n.Matrix[0];
              tt.invertToRef(Lt), pt = mt.s.TransformNormal(pt, Lt), tt.determinant() < 0 && (ht *= -1)
            }
            Rt = mt.g.RotationAxisToRef(pt, ht, tt._RotationAxisCache), Rt.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else Rt = mt.g.RotationAxisToRef(pt, ht, tt._RotationAxisCache), this.rotationQuaternion.multiplyToRef(Rt, this.rotationQuaternion);
          return this
        }
        rotateAround(tt, pt, ht) {
          pt.normalize(), this.rotationQuaternion || (this.rotationQuaternion = mt.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.Eht(0));
          const Lt = mt.n.ar[0],
            Rt = mt.n.ar[1],
            At = mt.n.ar[2],
            bt = mt.n.Quaternion[0],
            Ut = mt.n.Matrix[0],
            Gt = mt.n.Matrix[1],
            et = mt.n.Matrix[2],
            kt = mt.n.Matrix[3];
          return tt.subtractToRef(this.position, Lt), mt.c.TranslationToRef(Lt.x, Lt.y, Lt.z, Ut), mt.c.TranslationToRef(-Lt.x, -Lt.y, -Lt.z, Gt), mt.c.RotationAxisToRef(pt, ht, et), Gt.multiplyToRef(et, kt), kt.multiplyToRef(Ut, kt), kt.decompose(Rt, bt, At), this.position.addInPlace(At), bt.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(tt, pt, ht) {
          const Lt = tt.scale(pt);
          if (ht && 0 !== ht) this.setAbsolutePosition(this.getAbsolutePosition().add(Lt));
          else {
            const tt = this.getPositionExpressedInLocalSpace().add(Lt);
            this.setPositionWithLocalVector(tt)
          }
          return this
        }
        addRotation(tt, pt, ht) {
          let Lt;
          this.rotationQuaternion ? Lt = this.rotationQuaternion : (Lt = mt.n.Quaternion[1], mt.g.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Lt));
          const Rt = mt.n.Quaternion[0];
          return mt.g.RotationYawPitchRollToRef(pt, tt, ht, Rt), Lt.multiplyInPlace(Rt), this.rotationQuaternion || Lt.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== tt.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const Lt = this.bJ().getRenderId();
          if (!this._isDirty && !pt && (this._currentRenderId === Lt || this.isSynchronized())) return this._currentRenderId = Lt, this._worldMatrix;
          ht = ht || this.bJ().activeCamera, this._updateCache();
          const Rt = this._cache;
          Rt.pivotMatrixUpdated = !1, Rt.billboardMode = this.billboardMode, Rt.infiniteDistance = this.infiniteDistance, Rt.parent = this._parentNode, this._currentRenderId = Lt, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const At = this._getEffectiveParent(),
            bt = tt._TmpScaling;
          let Ut, Gt = this._position;
          if (this._infiniteDistance && !this.parent && ht) {
            const pt = ht.getWorldMatrix().m;
            Gt = tt._TmpTranslation, Gt.MLt(this._position.x + pt[12], this._position.y + pt[13], this._position.z + pt[14])
          }
          if (bt.MLt(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, Ut = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(mt.g.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.MLt(0, 0, 0))
            }
          } else Ut = tt._TmpRotation, mt.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Ut);
          if (this._usePivotMatrix) {
            const tt = mt.n.Matrix[1];
            mt.c.ScalingToRef(bt.x, bt.y, bt.z, tt);
            const pt = mt.n.Matrix[0];
            Ut.toRotationMatrix(pt), this._pivotMatrix.multiplyToRef(tt, mt.n.Matrix[4]), mt.n.Matrix[4].multiplyToRef(pt, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(Gt.x, Gt.y, Gt.z)
          } else mt.c.ComposeToRef(bt, Ut, Gt, this._localMatrix);
          if (At && At.getWorldMatrix) {
            if (pt && At.computeWorldMatrix(pt), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const tt = this.parent;
                tt.getSkeleton().prepare(), tt.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), mt.n.Matrix[7])
              } else mt.n.Matrix[7].Jw(At.getWorldMatrix());
              const pt = mt.n.ar[5],
                ht = mt.n.ar[6],
                Lt = mt.n.Quaternion[0];
              mt.n.Matrix[7].decompose(ht, Lt, pt), mt.c.ScalingToRef(ht.x, ht.y, ht.z, mt.n.Matrix[7]), mt.n.Matrix[7].setTranslation(pt), tt.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(Lt, pt), this._localMatrix.setTranslation(pt)), this._localMatrix.multiplyToRef(mt.n.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const tt = this.parent;
              tt.getSkeleton().prepare(), this._localMatrix.multiplyToRef(tt.getFinalMatrix(), mt.n.Matrix[6]), mt.n.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(At.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.Jw(this._localMatrix);
          if (ht && this.billboardMode)
            if (Rt.useBillboardPosition) {
              const pt = mt.n.ar[0];
              this._worldMatrix.getTranslationToRef(pt);
              const Lt = ht.globalPosition;
              this._worldMatrix.invertToRef(mt.n.Matrix[1]);
              const Rt = mt.n.ar[1];
              mt.s.TransformCoordinatesToRef(Lt, mt.n.Matrix[1], Rt), Rt.normalize();
              const At = -Math.atan2(Rt.z, Rt.x) + Math.PI / 2,
                bt = Math.sqrt(Rt.x * Rt.x + Rt.z * Rt.z),
                Ut = -Math.atan2(Rt.y, bt);
              if (mt.g.RotationYawPitchRollToRef(At, Ut, 0, mt.n.Quaternion[0]), (this.billboardMode & tt.BILLBOARDMODE_ALL) !== tt.BILLBOARDMODE_ALL) {
                const pt = mt.n.ar[1];
                mt.n.Quaternion[0].toEulerAnglesToRef(pt), (this.billboardMode & tt.BILLBOARDMODE_X) !== tt.BILLBOARDMODE_X && (pt.x = 0), (this.billboardMode & tt.BILLBOARDMODE_Y) !== tt.BILLBOARDMODE_Y && (pt.y = 0), (this.billboardMode & tt.BILLBOARDMODE_Z) !== tt.BILLBOARDMODE_Z && (pt.z = 0), mt.c.RotationYawPitchRollToRef(pt.y, pt.x, pt.z, mt.n.Matrix[0])
              } else mt.c.FromQuaternionToRef(mt.n.Quaternion[0], mt.n.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(mt.n.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(mt.n.ar[0])
            } else {
              const pt = mt.n.ar[0];
              this._worldMatrix.getTranslationToRef(pt), mt.n.Matrix[1].Jw(ht.getViewMatrix());
              const Lt = this.bJ().useRightHandedSystem;
              if (Lt && mt.n.Matrix[1].multiplyToRef(tt._TmpRHRestore, mt.n.Matrix[1]), mt.n.Matrix[1].setTranslationFromFloats(0, 0, 0), mt.n.Matrix[1].invertToRef(mt.n.Matrix[0]), (this.billboardMode & tt.BILLBOARDMODE_ALL) !== tt.BILLBOARDMODE_ALL) {
                mt.n.Matrix[0].decompose(void 0, mt.n.Quaternion[0], void 0);
                const pt = mt.n.ar[1];
                mt.n.Quaternion[0].toEulerAnglesToRef(pt), (this.billboardMode & tt.BILLBOARDMODE_X) !== tt.BILLBOARDMODE_X && (pt.x = 0), (this.billboardMode & tt.BILLBOARDMODE_Y) !== tt.BILLBOARDMODE_Y && (pt.y = 0), (this.billboardMode & tt.BILLBOARDMODE_Z) !== tt.BILLBOARDMODE_Z && (pt.z = 0), Lt && (pt.y += Math.PI), mt.c.RotationYawPitchRollToRef(pt.y, pt.x, pt.z, mt.n.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(mt.n.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(mt.n.ar[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : At && At._nonUniformScaling ? this._updateNonUniformScalingState(At._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.MLt(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = mt.c.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), tt) {
            const tt = this.getChildren();
            for (let pt = 0; pt < tt.length; ++pt) {
              const ht = tt[pt];
              if (ht) {
                ht.computeWorldMatrix();
                const tt = mt.n.Matrix[0];
                ht._localMatrix.multiplyToRef(this._localMatrix, tt);
                const pt = mt.n.Quaternion[0];
                tt.decompose(ht.sm, pt, ht.position), ht.rotationQuaternion ? ht.rotationQuaternion.Jw(pt) : pt.toEulerAnglesToRef(ht.rotation)
              }
            }
          }
          this.sm.MLt(1, 1, 1), this.position.MLt(0, 0, 0), this.rotation.MLt(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = mt.g.Identity()), this._worldMatrix = mt.c.Identity()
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
          return tt || (tt = this.bJ().activeCamera), mt.s.TransformCoordinates(this.getAbsolutePosition(), tt.getViewMatrix())
        }
        getDistanceToCamera() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return tt || (tt = this.bJ().activeCamera), this.getAbsolutePosition().subtract(tt.globalPosition).length()
        }
        clone(pt, ht, Lt) {
          const Rt = et.d.Clone((() => new tt(pt, this.bJ())), this);
          if (Rt.name = pt, Rt.id = pt, ht && (Rt.parent = ht), !Lt) {
            const tt = this.getDescendants(!0);
            for (let ht = 0; ht < tt.length; ht++) {
              const Lt = tt[ht];
              Lt.clone && Lt.clone(pt + "." + Lt.name, Rt)
            }
          }
          return Rt
        }
        serialize(tt) {
          const pt = et.d.Serialize(this, tt);
          return pt.type = this.getClassName(), pt.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(pt), pt.localMatrix = this.getPivotMatrix().bUt(), pt.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (pt.WJ = !0), et.d.AppendSerializedAnimations(this, pt), pt.CK = this.serializeAnimationRanges(), pt
        }
        getChildTransformNodes(pt, ht) {
          const Lt = [];
          return this._getDescendants(Lt, pt, (pt => (!ht || ht(pt)) && pt instanceof tt)), Lt
        }
        dispose(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.bJ().stopAnimation(this), this.bJ().removeTransformNode(this), this._parentContainer) {
            const tt = this._parentContainer.transformNodes.indexOf(this);
            tt > -1 && this._parentContainer.transformNodes.splice(tt, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), tt) {
            const tt = this.getChildTransformNodes(!0);
            for (const pt of tt) pt.parent = null, pt.computeWorldMatrix(!0)
          }
          super.dispose(tt, pt)
        }
        normalizeToUnitCube() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ht = arguments.length > 2 ? arguments[2] : void 0,
            Lt = null,
            Rt = null;
          pt && (this.rotationQuaternion ? (Rt = this.rotationQuaternion.clone(), this.rotationQuaternion.MLt(0, 0, 0, 1)) : this.rotation && (Lt = this.rotation.clone(), this.rotation.MLt(0, 0, 0)));
          const At = this.getHierarchyBoundingVectors(tt, ht),
            bt = At.max.subtract(At.min),
            Ut = Math.max(bt.x, bt.y, bt.z);
          if (0 === Ut) return this;
          const Gt = 1 / Ut;
          return this.sm.scaleInPlace(Gt), pt && (this.rotationQuaternion && Rt ? this.rotationQuaternion.Jw(Rt) : this.rotation && Lt && this.rotation.Jw(Lt)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const et = "function" === typeof Symbol && Symbol.metadata ? Object.create(Kt[Symbol.metadata] ?? null) : void 0;
        pt = [(0, Gt.H)("position")], ht = [(0, Gt.H)("rotation")], Lt = [(0, Gt.y)("rotationQuaternion")], Rt = [(0, Gt.H)("sm")], At = [(0, Gt.I)("billboardMode")], bt = [(0, Gt.I)()], Ot = [(0, Gt.I)("infiniteDistance")], rt = [(0, Gt.I)()], ft = [(0, Gt.I)()], (0, Ut.h)(null, null, pt, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: tt => "_position" in tt,
            get: tt => tt._position,
            set: (tt, pt) => {
              tt._position = pt
            }
          },
          metadata: et
        }, it, qt), (0, Ut.h)(null, null, ht, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: tt => "_rotation" in tt,
            get: tt => tt._rotation,
            set: (tt, pt) => {
              tt._rotation = pt
            }
          },
          metadata: et
        }, ot, It), (0, Ut.h)(null, null, Lt, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: tt => "_rotationQuaternion" in tt,
            get: tt => tt._rotationQuaternion,
            set: (tt, pt) => {
              tt._rotationQuaternion = pt
            }
          },
          metadata: et
        }, Qt, Yt), (0, Ut.h)(null, null, Rt, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: tt => "_scaling" in tt,
            get: tt => tt._scaling,
            set: (tt, pt) => {
              tt._scaling = pt
            }
          },
          metadata: et
        }, Bt, Dt), (0, Ut.h)(null, null, At, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: tt => "_billboardMode" in tt,
            get: tt => tt._billboardMode,
            set: (tt, pt) => {
              tt._billboardMode = pt
            }
          },
          metadata: et
        }, Mt, Ct), (0, Ut.h)(null, null, bt, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: tt => "scalingDeterminant" in tt,
            get: tt => tt.scalingDeterminant,
            set: (tt, pt) => {
              tt.scalingDeterminant = pt
            }
          },
          metadata: et
        }, jt, lt), (0, Ut.h)(null, null, Ot, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: tt => "_infiniteDistance" in tt,
            get: tt => tt._infiniteDistance,
            set: (tt, pt) => {
              tt._infiniteDistance = pt
            }
          },
          metadata: et
        }, Xt, st), (0, Ut.h)(null, null, rt, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: tt => "ignoreNonUniformScaling" in tt,
            get: tt => tt.ignoreNonUniformScaling,
            set: (tt, pt) => {
              tt.ignoreNonUniformScaling = pt
            }
          },
          metadata: et
        }, dt, Wt), (0, Ut.h)(null, null, ft, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: tt => "reIntegrateRotationIntoRotationQuaternion" in tt,
            get: tt => tt.reIntegrateRotationIntoRotationQuaternion,
            set: (tt, pt) => {
              tt.reIntegrateRotationIntoRotationQuaternion = pt
            }
          },
          metadata: et
        }, ut, Pt), et && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: et
        })
      })(), tt.BILLBOARDMODE_NONE = 0, tt.BILLBOARDMODE_X = 1, tt.BILLBOARDMODE_Y = 2, tt.BILLBOARDMODE_Z = 4, tt.BILLBOARDMODE_ALL = 7, tt.BILLBOARDMODE_USE_POSITION = 128, tt.BillboardUseParentOrientation = !1, tt._TmpRotation = mt.g.Zero(), tt._TmpScaling = mt.s.Zero(), tt._TmpTranslation = mt.s.Zero(), tt._TmpRHRestore = mt.c.Scaling(1, 1, -1), tt._LookAtVectorCache = new mt.s(0, 0, 0), tt._RotationAxisCache = new mt.g, tt
    })();

    function Kt(tt, pt, ht) {
      const Lt = et.d.Parse((() => new ft(tt.name, pt)), tt, pt, ht);
      if (tt.localMatrix ? Lt.setPreTransformMatrix(mt.c.FromArray(tt.localMatrix)) : tt.pivotMatrix && Lt.setPivotMatrix(mt.c.FromArray(tt.pivotMatrix)), Lt.RD(tt.isEnabled), Lt._waitingParsedUniqueId = tt.uniqueId, void 0 !== tt.parentId && (Lt._waitingParentId = tt.parentId), void 0 !== tt.parentInstanceIndex && (Lt._waitingParentInstanceIndex = tt.parentInstanceIndex), tt.WJ && (Lt._waitingFreezeWorldMatrix = tt.WJ), tt.animations) {
        for (let pt = 0; pt < tt.animations.length; pt++) {
          const ht = tt.animations[pt],
            Rt = (0, Ot.d)("BABYLON.Animation");
          Rt && Lt.animations.push(Rt.Parse(ht))
        }
        Tt.c.ParseAnimationRanges(Lt, tt, pt)
      }
      return tt.autoAnimate && pt.beginAnimation(Lt, tt.autoAnimateFrom, tt.autoAnimateTo, tt.autoAnimateLoop, tt.autoAnimateSpeed || 1), Lt
    }
    let it = !1;

    function qt() {
      it || (it = !0, ft.Parse = Kt)
    }(Lt = ft.prototype).btt ?? (Lt.btt = (0, rt.j)("TransformNode", "btt")), (Rt = ft.prototype).applyImpulse ?? (Rt.applyImpulse = (0, rt.j)("TransformNode", "applyImpulse")), (At = ft.prototype).applyAngularImpulse ?? (At.applyAngularImpulse = (0, rt.j)("TransformNode", "applyAngularImpulse")), (bt = ft.prototype).applyTorque ?? (bt.applyTorque = (0, rt.j)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(ft.prototype, "physicsBody") || Object.defineProperty(ft.prototype, "physicsBody", (0, rt.g)("TransformNode", "physicsBody"))
  },
  45249: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      try {
        const Lt = tt.next();
        Lt.done ? pt(Lt) : Lt.value ? Lt.value.then((() => {
          Lt.value = void 0, pt(Lt)
        }), ht) : pt(Lt)
      } catch (Lt) {
        ht(Lt)
      }
    }

    function Rt() {
      let tt, pt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (ht, Rt, At) => {
        const bt = performance.now();
        void 0 === tt || bt - tt > pt ? (tt = bt, setTimeout((() => {
          Lt(ht, Rt, At)
        }), 0)) : Lt(ht, Rt, At)
      }
    }

    function At(tt, pt, ht, Lt, Rt) {
      const At = () => {
        let bt;
        const Ut = tt => {
          tt.done ? ht(tt.value) : void 0 === bt ? bt = !0 : At()
        };
        do {
          bt = void 0, Rt && Rt.aborted ? Lt(new Error("Aborted")) : pt(tt, Ut, Lt), void 0 === bt && (bt = !1)
        } while (bt)
      };
      At()
    }

    function bt(tt, pt) {
      let ht;
      return At(tt, Lt, (tt => ht = tt), (tt => {
        throw tt
      }), pt), ht
    }
    async function Ut(tt, pt, ht) {
      return await new Promise(((Lt, Rt) => {
        At(tt, pt, Lt, Rt, ht)
      }))
    }

    function Gt(tt, pt) {
      return function() {
        return bt(tt(...arguments), pt)
      }
    }
    ht.d(pt, {
      d: () => Rt,
      h: () => Gt,
      l: () => Ut,
      p: () => bt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);