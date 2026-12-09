export const id = 321;
export const ids = [321];
export const modules = {
  44635: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ne,
      d: () => pe
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(44532),
      Re = je(40942),
      ne = je(40916),
      Ye = je(44643),
      re = je(42668),
      oe = je(40959),
      Ke = je(44307),
      ie = je(41958),
      Ae = je(41610),
      we = je(44378),
      fe = je(44441);
    let Ne = (() => {
      var ee;
      let Qe, je, oe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Fe, ge, te, Be, ze, Le, Te = Ye.b,
        Ue = [],
        qe = [],
        Je = [],
        We = [],
        Ce = [],
        ye = [],
        Ie = [],
        He = [],
        se = [],
        be = [],
        de = [],
        ke = [],
        Oe = [],
        Xe = [],
        xe = [],
        Ee = [],
        Ve = [],
        ue = [],
        Ze = [],
        De = [],
        eQ = [],
        QQ = [],
        jQ = [],
        lQ = [],
        MQ = [];
      return ee = class extends Te {
        get position() {
          return this._position
        }
        set position(ee) {
          this._position = ee
        }
        set upVector(ee) {
          this._upVector = ee
        }
        get upVector() {
          return this._upVector
        }
        get screenArea() {
          let Qe, je;
          if (this.mode === ee.PERSPECTIVE_CAMERA) this.fovMode === ee.FOVMODE_VERTICAL_FIXED ? (je = 2 * this.minZ * Math.tan(this.fov / 2), Qe = this.Dw().getAspectRatio(this) * je) : (Qe = 2 * this.minZ * Math.tan(this.fov / 2), je = Qe / this.Dw().getAspectRatio(this));
          else {
            const ee = this.Dw().getRenderWidth() / 2,
              le = this.Dw().getRenderHeight() / 2;
            Qe = (this.orthoRight ?? ee) - (this.orthoLeft ?? -ee), je = (this.orthoTop ?? le) - (this.orthoBottom ?? -le)
          }
          return Qe * je
        }
        set orthoLeft(ee) {
          this._orthoLeft = ee;
          for (const Qe of this._rigCameras) Qe.orthoLeft = ee
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(ee) {
          this._orthoRight = ee;
          for (const Qe of this._rigCameras) Qe.orthoRight = ee
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(ee) {
          this._orthoBottom = ee;
          for (const Qe of this._rigCameras) Qe.orthoBottom = ee
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(ee) {
          this._orthoTop = ee;
          for (const Qe of this._rigCameras) Qe.orthoTop = ee
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(Qe / (2 * ee))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(ee) {
          this._baseInertia = ee
        }
        set mode(ee) {
          this._mode = ee;
          for (const Qe of this._rigCameras) Qe.mode = ee
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(Qe, je, Me) {
          let Ye = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, we.c)(), super(Qe, Me, !1), this.inputs = (0, le.k)(this, Ue), this._position = (0, le.k)(this, qe, ne.q.Zero()), this._upVector = ((0, le.k)(this, Je), (0, le.k)(this, We, ne.q.Up())), this.oblique = ((0, le.k)(this, Ce), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, le.k)(this, ye, .8), this.projectionPlaneTilt = ((0, le.k)(this, Ie), (0, le.k)(this, He, 0)), this.minZ = ((0, le.k)(this, se), (0, le.k)(this, be, 1)), this.maxZ = ((0, le.k)(this, de), (0, le.k)(this, ke, 1e4)), this._baseInertia = ((0, le.k)(this, Oe), .9), this._mode = ee.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new ie.b(0, 0, 1, 1), this.layerMask = (0, le.k)(this, Xe, 268435455), this.fovMode = ((0, le.k)(this, xe), (0, le.k)(this, Ee, ee.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, le.k)(this, Ve), (0, le.k)(this, ue, ee.RIG_MODE_NONE)), this.interaxialDistance = ((0, le.k)(this, Ze), (0, le.k)(this, De, void 0)), this.isStereoscopicSideBySide = ((0, le.k)(this, eQ), (0, le.k)(this, QQ, void 0)), this.ignoreCameraMaxZ = ((0, le.k)(this, jQ), (0, le.k)(this, lQ, !1)), this.customRenderTargets = ((0, le.k)(this, MQ), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new Re.e, this.onProjectionMatrixChangedObservable = new Re.e, this.onAfterCheckInputsObservable = new Re.e, this.onRestoreStateObservable = new Re.e, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new ne.b, this._postProcesses = new Array, this._activeMeshes = new ae.i(256), this._globalPosition = ne.q.Zero(), this._computedViewMatrix = ne.b.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = ne.b.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = ne.f.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.yE().defaultCameraLayerMask, this.yE().addCamera(this), Ye && !this.yE().activeCamera && (this.yE().activeCamera = this), this.position = je, this.renderPassId = this.yE().Dw().createRenderPassId(`Camera ${Qe}`)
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
          return "PP"
        }
        toString(ee) {
          let Qe = "Name: " + this.name;
          if (Qe += ", type: " + this.getClassName(), this.animations)
            for (let je = 0; je < this.animations.length; je++) Qe += ", animation[0]: " + this.animations[je].toString(ee);
          return Qe
        }
        applyVerticalCorrection() {
          const ee = this.absoluteRotation.toEulerAngles();
          this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -ee.x : ee.x
        }
        get globalPosition() {
          return this._globalPosition
        }
        getActiveMeshes() {
          return this._activeMeshes
        }
        isActiveMesh(ee) {
          return -1 !== this._activeMeshes.indexOf(ee)
        }
        isReady() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (ee)
            for (const Qe of this._postProcesses)
              if (Qe && !Qe.isReady()) return !1;
          return super.isReady(ee)
        }
        _initCache() {
          super._initCache(), this._cache.position = new ne.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new ne.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(ee) {
          ee || super._updateCache(), this._cache.position.fC(this.position), this._cache.upVector.fC(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const Qe = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let je = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === Qe;
          if (!je) return !1;
          const le = this.Dw();
          return this.mode === ee.PERSPECTIVE_CAMERA ? je = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === le.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (je = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === le.getRenderWidth() && this._cache.renderHeight === le.getRenderHeight(), this.oblique && (je = je && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), je
        }
        attachControl(ee, Qe) {}
        detachControl(ee) {}
        update() {
          this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== ee.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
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
          for (let ee = 0; ee < this._postProcesses.length; ee++)
            if (null !== this._postProcesses[ee]) return this._postProcesses[ee];
          return null
        }
        _cascadePostProcessesToRigCams() {
          const ee = this._getFirstPostProcess();
          ee && ee.markTextureDirty();
          for (let Qe = 0, je = this._rigCameras.length; Qe < je; Qe++) {
            const ee = this._rigCameras[Qe],
              je = ee._rigPostProcess;
            if (je) {
              "pass" === je.getEffectName() && (ee.isIntermediate = 0 === this._postProcesses.length), ee._postProcesses = this._postProcesses.slice(0).concat(je), je.markTextureDirty()
            } else ee._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !ee.isReusable() && this._postProcesses.indexOf(ee) > -1 ? (re.d.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Qe || Qe < 0 ? this._postProcesses.push(ee) : null === this._postProcesses[Qe] ? this._postProcesses[Qe] = ee : this._postProcesses.splice(Qe, 0, ee), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.Yae(), this._postProcesses.indexOf(ee))
        }
        detachPostProcess(ee) {
          const Qe = this._postProcesses.indexOf(ee); - 1 !== Qe && (this._postProcesses[Qe] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.Yae(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return ne.b.Identity()
        }
        getViewMatrix(ee) {
          return !ee && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.yE().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(ee) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== ee && (this._projectionMatrix = ee)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(Qe) {
          if (this._doNotComputeProjectionMatrix || !Qe && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const je = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = je, this._refreshFrustumPlanes = !0;
          const le = this.Dw(),
            Me = this.yE(),
            ae = le.kRe;
          if (this.mode === ee.PERSPECTIVE_CAMERA) {
            let Qe;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = le.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Qe = Me.useRightHandedSystem ? ne.b.PerspectiveFovRHToRef : ne.b.PerspectiveFovLHToRef, Qe(this.fov, le.getAspectRatio(this), ae ? je : this.minZ, ae ? this.minZ : je, this._projectionMatrix, this.fovMode === ee.FOVMODE_VERTICAL_FIXED, le.isNDCHalfZRange, this.projectionPlaneTilt, ae)
          } else {
            const ee = le.getRenderWidth() / 2,
              Qe = le.getRenderHeight() / 2;
            Me.useRightHandedSystem ? this.oblique ? ne.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ee, this.orthoRight ?? ee, this.orthoBottom ?? -Qe, this.orthoTop ?? Qe, ae ? je : this.minZ, ae ? this.minZ : je, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, le.isNDCHalfZRange) : ne.b.OrthoOffCenterRHToRef(this.orthoLeft ?? -ee, this.orthoRight ?? ee, this.orthoBottom ?? -Qe, this.orthoTop ?? Qe, ae ? je : this.minZ, ae ? this.minZ : je, this._projectionMatrix, le.isNDCHalfZRange) : this.oblique ? ne.b.ObliqueOffCenterLHToRef(this.orthoLeft ?? -ee, this.orthoRight ?? ee, this.orthoBottom ?? -Qe, this.orthoTop ?? Qe, ae ? je : this.minZ, ae ? this.minZ : je, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, le.isNDCHalfZRange) : ne.b.OrthoOffCenterLHToRef(this.orthoLeft ?? -ee, this.orthoRight ?? ee, this.orthoBottom ?? -Qe, this.orthoTop ?? Qe, ae ? je : this.minZ, ae ? this.minZ : je, this._projectionMatrix, le.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = le.getRenderWidth(), this._cache.renderHeight = le.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(ee) {
          return (this.radius || (this.target ? ne.q.Distance(this.position, this.target) : this.position.length())) + ee
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? Ae.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = Ae.e.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), Qe && this.rigCameras.length > 0) {
            let Qe = !1;
            for (const je of this.rigCameras) je._updateFrustumPlanes(), Qe = Qe || ee.isInFrustum(je._frustumPlanes);
            return Qe
          }
          return ee.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(ee) {
          return this._updateFrustumPlanes(), ee.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, Ke.m)("Ray")
        }
        getForwardRayToRef(ee) {
          throw (0, Ke.m)("Ray")
        }
        dispose(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.yE().stopAnimation(this), this.yE().removeCamera(this); this._rigCameras.length > 0;) {
            const ee = this._rigCameras.pop();
            ee && ee.dispose()
          }
          if (this._parentContainer) {
            const ee = this._parentContainer.cameras.indexOf(this);
            ee > -1 && this._parentContainer.cameras.splice(ee, 1), this._parentContainer = null
          }
          if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
          else if (this.cameraRigMode !== ee.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
          else {
            let ee = this._postProcesses.length;
            for (; --ee >= 0;) {
              const Qe = this._postProcesses[ee];
              Qe && Qe.dispose(this)
            }
          }
          let le = this.customRenderTargets.length;
          for (; --le >= 0;) this.customRenderTargets[le].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.yE().Dw().releaseRenderPassId(this.renderPassId), super.dispose(Qe, je)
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
        setCameraRigMode(Qe, je) {
          if (this.cameraRigMode !== Qe) {
            for (; this._rigCameras.length > 0;) {
              const ee = this._rigCameras.pop();
              ee && ee.dispose()
            }
            if (this.cameraRigMode = Qe, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = je.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== ee.RIG_MODE_NONE) {
              const ee = this.createRigCamera(this.name + "_L", 0);
              ee && (ee._isLeftCamera = !0);
              const Qe = this.createRigCamera(this.name + "_R", 1);
              Qe && (Qe._isRightCamera = !0), ee && Qe && (this._rigCameras.push(ee), this._rigCameras.push(Qe))
            }
            this._setRigMode(je), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(ee) {}
        _getVRProjectionMatrix() {
          return ne.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.Dw().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(ee, Qe) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[ee] = Qe, "interaxialDistance" === ee && (this._cameraRigParams.stereoHalfAngle = Qe / .0637 * (Math.PI / 180))
        }
        createRigCamera(ee, Qe) {
          return null
        }
        _updateRigCameras() {
          for (let ee = 0; ee < this._rigCameras.length; ee++) this._rigCameras[ee].minZ = this.minZ, this._rigCameras[ee].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ee].fov = this.fov, this._rigCameras[ee].upVector.fC(this.upVector);
          this.cameraRigMode === ee.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const ee = fe.c.Serialize(this);
          return ee.uniqueId = this.uniqueId, ee.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ee), this.inputs && this.inputs.serialize(ee), fe.c.AppendSerializedAnimations(this, ee), ee.tN = this.serializeAnimationRanges(), ee.isEnabled = this.isEnabled(), ee
        }
        clone(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const le = fe.c.Clone(ee.GetConstructorFromName(this.getClassName(), Qe, this.yE(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return le.name = Qe, le.parent = je, this.onClonedObservable.notifyObservers(le), le
        }
        cQe(ee) {
          const Qe = ne.q.Zero();
          return this.getDirectionToRef(ee, Qe), Qe
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(ee, Qe) {
          ne.q.TransformNormalToRef(ee, this.getWorldMatrix(), Qe)
        }
        static GetConstructorFromName(Qe, je, le) {
          let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            ae = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Re = Ye.b.Construct(Qe, je, le, {
            interaxial_distance: Me,
            isStereoscopicSideBySide: ae
          });
          return Re || (() => ee._CreateDefaultParsedCamera(je, le))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let ee = this.yE().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (ee *= -1), ee
        }
      }, (() => {
        const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Te[Symbol.metadata] ?? null) : void 0;
        Qe = [(0, Me.G)("position")], je = [(0, Me.G)("upVector")], oe = [(0, Me.J)()], Ne = [(0, Me.J)()], Pe = [(0, Me.J)()], me = [(0, Me.J)()], pe = [(0, Me.J)()], ce = [(0, Me.J)()], ve = [(0, Me.J)()], Se = [(0, Me.J)()], he = [(0, Me.J)()], Ge = [(0, Me.J)()], Fe = [(0, Me.J)()], ge = [(0, Me.J)()], te = [(0, Me.J)()], Be = [(0, Me.J)()], ze = [(0, Me.J)()], Le = [(0, Me.J)()], (0, le.h)(ee, null, oe, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "orthoLeft" in ee,
            get: ee => ee.orthoLeft
          },
          metadata: ae
        }, null, Ue), (0, le.h)(ee, null, Ne, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "orthoRight" in ee,
            get: ee => ee.orthoRight
          },
          metadata: ae
        }, null, Ue), (0, le.h)(ee, null, Pe, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: ee => "orthoBottom" in ee,
            get: ee => ee.orthoBottom
          },
          metadata: ae
        }, null, Ue), (0, le.h)(ee, null, me, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: ee => "orthoTop" in ee,
            get: ee => ee.orthoTop
          },
          metadata: ae
        }, null, Ue), (0, le.h)(ee, null, he, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: ee => "inertia" in ee,
            get: ee => ee.inertia
          },
          metadata: ae
        }, null, Ue), (0, le.h)(ee, null, Ge, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: ee => "mode" in ee,
            get: ee => ee.mode
          },
          metadata: ae
        }, null, Ue), (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ee => "_position" in ee,
            get: ee => ee._position,
            set: (ee, Qe) => {
              ee._position = Qe
            }
          },
          metadata: ae
        }, qe, Je), (0, le.h)(null, null, je, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: ee => "_upVector" in ee,
            get: ee => ee._upVector,
            set: (ee, Qe) => {
              ee._upVector = Qe
            }
          },
          metadata: ae
        }, We, Ce), (0, le.h)(null, null, pe, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: ee => "fov" in ee,
            get: ee => ee.fov,
            set: (ee, Qe) => {
              ee.fov = Qe
            }
          },
          metadata: ae
        }, ye, Ie), (0, le.h)(null, null, ce, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: ee => "projectionPlaneTilt" in ee,
            get: ee => ee.projectionPlaneTilt,
            set: (ee, Qe) => {
              ee.projectionPlaneTilt = Qe
            }
          },
          metadata: ae
        }, He, se), (0, le.h)(null, null, ve, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "minZ" in ee,
            get: ee => ee.minZ,
            set: (ee, Qe) => {
              ee.minZ = Qe
            }
          },
          metadata: ae
        }, be, de), (0, le.h)(null, null, Se, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "maxZ" in ee,
            get: ee => ee.maxZ,
            set: (ee, Qe) => {
              ee.maxZ = Qe
            }
          },
          metadata: ae
        }, ke, Oe), (0, le.h)(null, null, Fe, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: ee => "layerMask" in ee,
            get: ee => ee.layerMask,
            set: (ee, Qe) => {
              ee.layerMask = Qe
            }
          },
          metadata: ae
        }, Xe, xe), (0, le.h)(null, null, ge, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "fovMode" in ee,
            get: ee => ee.fovMode,
            set: (ee, Qe) => {
              ee.fovMode = Qe
            }
          },
          metadata: ae
        }, Ee, Ve), (0, le.h)(null, null, te, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "cameraRigMode" in ee,
            get: ee => ee.cameraRigMode,
            set: (ee, Qe) => {
              ee.cameraRigMode = Qe
            }
          },
          metadata: ae
        }, ue, Ze), (0, le.h)(null, null, Be, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: ee => "interaxialDistance" in ee,
            get: ee => ee.interaxialDistance,
            set: (ee, Qe) => {
              ee.interaxialDistance = Qe
            }
          },
          metadata: ae
        }, De, eQ), (0, le.h)(null, null, ze, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: ee => "isStereoscopicSideBySide" in ee,
            get: ee => ee.isStereoscopicSideBySide,
            set: (ee, Qe) => {
              ee.isStereoscopicSideBySide = Qe
            }
          },
          metadata: ae
        }, QQ, jQ), (0, le.h)(null, null, Le, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "ignoreCameraMaxZ" in ee,
            get: ee => ee.ignoreCameraMaxZ,
            set: (ee, Qe) => {
              ee.ignoreCameraMaxZ = Qe
            }
          },
          metadata: ae
        }, lQ, MQ), ae && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ae
        })
      })(), ee._CreateDefaultParsedCamera = (ee, Qe) => {
        throw (0, Ke.m)("UniversalCamera")
      }, ee.PERSPECTIVE_CAMERA = 0, ee.ORTHOGRAPHIC_CAMERA = 1, ee.FOVMODE_VERTICAL_FIXED = 0, ee.FOVMODE_HORIZONTAL_FIXED = 1, ee.RIG_MODE_NONE = 0, ee.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, ee.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, ee.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, ee.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, ee.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, ee.RIG_MODE_VR = 20, ee.RIG_MODE_CUSTOM = 22, ee.ForceAttachControlToAlwaysPreventDefault = !1, ee
    })();

    function Pe(ee, Qe) {
      const je = ee.type,
        le = Ne.GetConstructorFromName(je, ee.name, Qe, ee.interaxial_distance, ee.isStereoscopicSideBySide),
        Me = fe.c.Parse(le, ee, Qe);
      if (void 0 !== ee.parentId && (Me._waitingParentId = ee.parentId), void 0 !== ee.parentInstanceIndex && (Me._waitingParentInstanceIndex = ee.parentInstanceIndex), Me.inputs && (Me.inputs.parse(ee), Me._setupInputs()), ee.upVector && (Me.upVector = ne.q.FromArray(ee.upVector)), Me.setPosition && (Me.position.fle(0, 0, 0), Me.setPosition(ne.q.FromArray(ee.position))), ee.target && Me.setTarget && Me.setTarget(ne.q.FromArray(ee.target)), ee.cameraRigMode) {
        const Qe = ee.interaxial_distance ? {
          interaxialDistance: ee.interaxial_distance
        } : {};
        Me.setCameraRigMode(ee.cameraRigMode, Qe)
      }
      if (ee.animations) {
        for (let Qe = 0; Qe < ee.animations.length; Qe++) {
          const je = ee.animations[Qe],
            le = (0, oe.c)("BABYLON.Animation");
          le && Me.animations.push(le.Parse(je))
        }
        Ye.b.ParseAnimationRanges(Me, ee, Qe)
      }
      return ee.autoAnimate && Qe.beginAnimation(Me, ee.autoAnimateFrom, ee.autoAnimateTo, ee.autoAnimateLoop, ee.autoAnimateSpeed || 1), void 0 !== ee.isEnabled && Me.sG(ee.isEnabled), Me
    }
    let me = !1;

    function pe() {
      me || (me = !0, Ne.Parse = Pe)
    }
  },
  44653: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(40916);
    class Me {
      constructor(ee, Qe, je) {
        this._cameraPosition = Qe, this._behavior = je, this.activeInput = !1, this.speed = 1, this.Wee = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new le.q, this.rotationAccumulatedPixels = new le.q, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = le.q.Zero(), this.rotationDeltaCurrentFrame = le.q.Zero(), this._zoomVelocity = 0, this._panVelocity = new le.q, this.referenceFrameRate = 60, this._rotationVelocity = new le.q, this._prevFrameTimeMs = 0, this._scene = ee
      }
      computeCurrentFrameDeltas() {
        const ee = this._scene.Dw().getDeltaTime(),
          Qe = this._getEffectiveDeltaMs(ee);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.yje(0), this.rotationDeltaCurrentFrame.yje(0), this.zoomDeltaCurrentFrame = 0, void(ee > 0 && (this._prevFrameTimeMs = ee));
        this.panDeltaCurrentFrame.yje(0), this.rotationDeltaCurrentFrame.yje(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.fle(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * Qe, this.panDeltaCurrentFrame), this._rotationVelocity.fle(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.fle(this._rotationVelocity.x * this.speed * this.rotationXSpeed * Qe, this._rotationVelocity.y * this.speed * this.rotationYSpeed * Qe, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.Wee * this._zoomSpeedMultiplier) * Qe, ee > 0 && (this._prevFrameTimeMs = ee), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.yje(0), this.rotationAccumulatedPixels.yje(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.yje(0), this.rotationAccumulatedPixels.yje(0)
      }
      resetPanVelocity() {
        this._panVelocity.yje(0), this.panAccumulatedPixels.yje(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(ee) {
        const Qe = this._scene.Dw().getDeltaTime(),
          je = this._getEffectiveDeltaMs(Qe),
          le = 1e3 / this.referenceFrameRate;
        return Math.pow(ee, je / le)
      }
      getFrameIndependentInputScale(ee) {
        const Qe = 1 - ee;
        if (Qe <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(ee)) / Qe
      }
      _getEffectiveDeltaMs(ee) {
        return ee > 0 ? ee : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(ee, Qe, je) {
        let le = ee;
        const Me = this._scene.Dw().getDeltaTime(),
          ae = this._getEffectiveDeltaMs(Me);
        if (0 === ae) return le;
        const Re = this.getFrameIndependentDecay(je);
        if (le *= Re, 0 !== Qe || this.activeInput) {
          const ee = 1 - je;
          le += Qe / ae * (ee > 0 ? (1 - Re) / ee : 1)
        } else Math.abs(le) < 1e-6 && (le = 0);
        return le
      }
    }
  },
  44657: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor(ee, Qe) {
        this.inputMap = [], this.handlers = ee, this._createDefaultEntries = Qe, this.resetInputMap()
      }
      resolveInteraction(ee, Qe) {
        for (const je of this.inputMap)
          if (je.source === ee && this._entryMatches(je, Qe)) return je;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(ee, Qe, je) {
        const le = this.inputMap;
        for (let Me = 0; Me < le.length; Me++) {
          const ae = le[Me];
          if (ae.source === ee && ae.interaction === Qe && this._entryConditionsMatch(ae, je)) return ae
        }
      }
      getEntries(ee, Qe, je) {
        const le = [],
          Me = this.inputMap;
        for (let ae = 0; ae < Me.length; ae++) {
          const Re = Me[ae];
          Re.source === ee && Re.interaction === Qe && this._entryConditionsMatch(Re, je) && le.push(Re)
        }
        return le
      }
      addEntry(ee) {
        const Qe = this._entrySpecificity(ee);
        let je = this.inputMap.length;
        for (let le = 0; le < this.inputMap.length; le++)
          if (this._entrySpecificity(this.inputMap[le]) < Qe) {
            je = le;
            break
          } this.inputMap.splice(je, 0, ee)
      }
      setInteraction(ee, Qe, je) {
        const le = this.resolveInteraction(ee, Qe);
        return le && this._entryCoversAllConditionsOf(le, Qe) ? (le.interaction = je, !0) : (this.addEntry({
          source: ee,
          ...Qe ?? {},
          interaction: je
        }), !0)
      }
      _entryCoversAllConditionsOf(ee, Qe) {
        if (!Qe) return !0;
        const je = ee;
        for (const le of Object.keys(Qe)) {
          const ee = Qe[le];
          if (void 0 !== ee)
            if ("modifiers" === le) {
              const Qe = je.modifiers ?? {};
              for (const je of Object.keys(ee))
                if (void 0 !== ee[je] && void 0 === Qe[je]) return !1
            } else if (void 0 === je[le]) return !1
        }
        return !0
      }
      setInteractions(ee, Qe, je) {
        let le = 0;
        const Me = this.inputMap;
        for (let ae = 0; ae < Me.length; ae++) {
          const Re = Me[ae];
          Re.source === ee && this._entryMatches(Re, Qe) && (Re.interaction = je, le++)
        }
        return le
      }
      _entryMatches(ee, Qe) {
        switch (ee.source) {
          case "pointer":
            return (void 0 === ee.button || ee.button === Qe?.button) && this._matchModifiers(ee.modifiers, Qe?.modifiers);
          case "wheel":
            return this._matchModifiers(ee.modifiers, Qe?.modifiers);
          case "touch":
            return void 0 === ee.touchCount || ee.touchCount === Qe?.touchCount;
          case "keyboard":
            return (void 0 === ee.key || (Array.isArray(ee.key) ? -1 !== ee.key.indexOf(Qe?.key ?? -1) : ee.key === Qe?.key)) && this._matchModifiers(ee.modifiers, Qe?.modifiers)
        }
      }
      _entryConditionsMatch(ee, Qe) {
        if (!Qe) return !0;
        switch (ee.source) {
          case "pointer":
            return (!("button" in Qe) || ee.button === Qe.button) && (!("modifiers" in Qe) || this._entryModifiersMatch(ee.modifiers, Qe.modifiers));
          case "wheel":
            return !("modifiers" in Qe) || this._entryModifiersMatch(ee.modifiers, Qe.modifiers);
          case "touch":
            return !("touchCount" in Qe) || ee.touchCount === Qe.touchCount;
          case "keyboard":
            if ("key" in Qe) {
              if (void 0 === ee.key) return void 0 === Qe.key;
              if (void 0 === Qe.key || (Array.isArray(ee.key) ? -1 === ee.key.indexOf(Qe.key) : ee.key !== Qe.key)) return !1
            }
            return !("modifiers" in Qe) || this._entryModifiersMatch(ee.modifiers, Qe.modifiers)
        }
      }
      _entrySpecificity(ee) {
        let Qe = 0;
        return "button" in ee && void 0 !== ee.button && Qe++, "key" in ee && void 0 !== ee.key && Qe++, "touchCount" in ee && void 0 !== ee.touchCount && Qe++, "modifiers" in ee && ee.modifiers && Qe++, Qe
      }
      _matchModifiers(ee, Qe) {
        return !ee || (void 0 === ee.ctrl || ee.ctrl === (Qe?.ctrl ?? !1)) && ((void 0 === ee.shift || ee.shift === (Qe?.shift ?? !1)) && (void 0 === ee.alt || ee.alt === (Qe?.alt ?? !1)))
      }
      _entryModifiersMatch(ee, Qe) {
        if (!Qe) return !ee;
        return void 0 !== Qe.ctrl || void 0 !== Qe.shift || void 0 !== Qe.alt ? (void 0 === Qe.ctrl || ee?.ctrl === Qe.ctrl) && ((void 0 === Qe.shift || ee?.shift === Qe.shift) && (void 0 === Qe.alt || ee?.alt === Qe.alt)) : !ee || void 0 === ee.ctrl && void 0 === ee.shift && void 0 === ee.alt
      }
    }
  },
  44632: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Pe,
      h: () => fe
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(44635),
      Re = je(40916),
      ne = je(40920),
      Ye = je(44651),
      re = je(44643),
      oe = je(44653),
      Ke = je(44657);
    class ie extends oe.e {
      constructor(ee, Qe, je) {
        super(ee, Qe, je), this.input = new Ke.b({
          translate: (ee, Qe, je) => {
            this.panAccumulatedPixels.x += ee, this.panAccumulatedPixels.y += Qe, this.panAccumulatedPixels.z += je
          },
          rotate: (ee, Qe) => {
            this.rotationAccumulatedPixels.x += ee, this.rotationAccumulatedPixels.y += Qe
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
    const Ae = Re.b.Zero(),
      we = Re.f.Identity();
    let fe = (() => {
        var ee;
        let Qe, je, re, oe, Ke = ae.b,
          fe = [],
          Ne = [],
          Pe = [],
          me = [],
          pe = [],
          ce = [],
          ve = [],
          Se = [];
        return ee = class extends Ke {
          get inertia() {
            return this._targetInertia
          }
          set inertia(ee) {
            this._targetInertia = ee, this.movement && (this.movement.panInertia = ee, this.movement.rotationInertia = ee)
          }
          constructor(ee, Qe, je) {
            super(ee, Qe, je, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Re.q(0, 0, 0), this.cameraRotation = new Re.o(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, le.k)(this, fe, !1), this.rotation = ((0, le.k)(this, Ne), (0, le.k)(this, Pe, void 0)), this.rotationQuaternion = (0, le.k)(this, me), this.speed = (0, le.k)(this, pe, 2), this.noRotationConstraint = ((0, le.k)(this, ce), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = ne.c, this._rotationEpsilon = ne.c, this.lockedTarget = (0, le.k)(this, ve, null), this._currentTarget = ((0, le.k)(this, Se), Re.q.Zero()), this._initialFocalDistance = 1, this._viewMatrix = Re.b.Zero(), this._cameraTransformMatrix = Re.b.Zero(), this._cameraRotationMatrix = Re.b.Zero(), this._transformedReferencePoint = Re.q.Zero(), this._deferredPositionUpdate = new Re.q, this._deferredRotationQuaternionUpdate = new Re.f, this._deferredRotationUpdate = new Re.q, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = Re.q.Forward(this.yE().useRightHandedSystem), this.rotation = new Re.q(0, this.yE().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new ie(this.yE(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(ee) {
            this.getWorldMatrix();
            const Qe = Re.m.Qf[0],
              je = Re.m.Qf[1];
            return je.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(je, Qe), Qe.scaleInPlace(ee), this.globalPosition.add(Qe)
          }
          _getLockedTargetPosition() {
            if (!this.lockedTarget) return null;
            if (this.lockedTarget.absolutePosition) {
              const ee = this.lockedTarget;
              ee.computeWorldMatrix().getTranslationToRef(ee.absolutePosition)
            }
            return this.lockedTarget.absolutePosition || this.lockedTarget
          }
          storeState() {
            return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
          }
          _restoreStateValues() {
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.fle(0, 0, 0), this.cameraRotation.fle(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new Re.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Re.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Re.f(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(ee) {
            ee || super._updateCache();
            const Qe = this._getLockedTargetPosition();
            Qe ? this._cache.lockedTarget ? this._cache.lockedTarget.fC(Qe) : this._cache.lockedTarget = Qe.clone() : this._cache.lockedTarget = null, this._cache.rotation.fC(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.fC(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const ee = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(ee) : !ee) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const ee = this.Dw();
            return this.speed * Math.sqrt(ee.getDeltaTime() / (100 * ee.getFps()))
          }
          setTarget(ee) {
            this.upVector.normalize(), this._initialFocalDistance = ee.subtract(this.position).length(), this.position.z === ee.z && (this.position.z += ne.c), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.yE().useRightHandedSystem ? Re.b.LookAtRHToRef(this.position, ee, Re.q.UpReadOnly, Ae) : Re.b.LookAtLHToRef(this.position, ee, Re.q.UpReadOnly, Ae), Ae.invert();
            const Qe = this.rotationQuaternion || we;
            Re.f.FromRotationMatrixToRef(Ae, Qe), Qe.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
          }
          get target() {
            return this.getTarget()
          }
          set target(ee) {
            this.setTarget(ee)
          }
          getTarget() {
            return this._currentTarget
          }
          _decideIfNeedsToMove() {
            return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
          }
          _updatePosition() {
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(Re.m.Matrix[0]), Re.q.TransformNormalToRef(this.cameraDirection, Re.m.Matrix[0], Re.m.Qf[0]), this._deferredPositionUpdate.addInPlace(Re.m.Qf[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.fC(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.fC(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const ee = this.movement,
              Qe = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            ee.panAccumulatedPixels.addInPlace(this.cameraDirection), ee.rotationAccumulatedPixels.x += this.cameraRotation.x, ee.rotationAccumulatedPixels.y += this.cameraRotation.y, ee.computeCurrentFrameDeltas(), this.cameraDirection.fC(ee.panDeltaCurrentFrame), this.cameraRotation.set(ee.rotationDeltaCurrentFrame.x, ee.rotationDeltaCurrentFrame.y);
            const je = this.speed * this._panningEpsilon;
            !Qe && Math.abs(this.cameraDirection.x) < je && Math.abs(this.cameraDirection.y) < je && Math.abs(this.cameraDirection.z) < je && (this.cameraDirection.yje(0), ee.resetPanVelocity());
            const le = this.invertRotation ? -this.inverseRotationSpeed : 1,
              Me = this._decideIfNeedsToMove(),
              ae = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.fC(this.rotation), this._deferredPositionUpdate.fC(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.fC(this.rotationQuaternion), Me && this._updatePosition(), ae) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * le, this._deferredRotationUpdate.y += this.cameraRotation.y * le, !this.noRotationConstraint) {
                const ee = 1.570796;
                this._deferredRotationUpdate.x > ee && (this._deferredRotationUpdate.x = ee), this._deferredRotationUpdate.x < -ee && (this._deferredRotationUpdate.x = -ee)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.fC(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (Re.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.fC(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.yje(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Re.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return Re.q.TransformNormalToRef(Re.q.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), Re.q.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? Ye.e.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (Re.f.FromEulerVectorToRef(this.rotation, we), Ye.e.Y.rotateByQuaternionToRef(we, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(ee, Qe, je) {
            if (this.yE().useRightHandedSystem ? Re.b.LookAtRHToRef(ee, Qe, je, this._viewMatrix) : Re.b.LookAtLHToRef(ee, Qe, je, this._viewMatrix), this.parent) {
              const ee = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ee, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(Qe, je) {
            if (this.cameraRigMode !== ae.b.RIG_MODE_NONE) {
              const je = new ee(Qe, this.position.clone(), this.yE());
              return je.isRigCamera = !0, je.rigParent = this, this.cameraRigMode === ae.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Re.f), je._cameraRigParams = {}, je.rotationQuaternion = new Re.f), je.mode = this.mode, je.orthoLeft = this.orthoLeft, je.orthoRight = this.orthoRight, je.orthoTop = this.orthoTop, je.orthoBottom = this.orthoBottom, je
            }
            return null
          }
          _updateRigCameras() {
            const ee = this._rigCameras[0],
              Qe = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case ae.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case ae.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case ae.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case ae.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case ae.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const je = this.cameraRigMode === ae.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  le = this.cameraRigMode === ae.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * je, ee), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * le, Qe);
                break
              }
              case ae.b.RIG_MODE_VR:
                ee.rotationQuaternion && Qe.rotationQuaternion && this.rotationQuaternion ? (ee.rotationQuaternion.fC(this.rotationQuaternion), Qe.rotationQuaternion.fC(this.rotationQuaternion)) : (ee.rotation.fC(this.rotation), Qe.rotation.fC(this.rotation)), ee.position.fC(this.position), Qe.position.fC(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(Qe, je) {
            this.getTarget().subtractToRef(this.position, ee._TargetFocalPoint), ee._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const le = ee._TargetFocalPoint.addInPlace(this.position);
            Re.b.TranslationToRef(-le.x, -le.y, -le.z, ee._TargetTransformMatrix), ee._TargetTransformMatrix.multiplyToRef(Re.b.RotationAxis(je.upVector, Qe), ee._RigCamTransformMatrix), Re.b.TranslationToRef(le.x, le.y, le.z, ee._TargetTransformMatrix), ee._RigCamTransformMatrix.multiplyToRef(ee._TargetTransformMatrix, ee._RigCamTransformMatrix), Re.q.TransformCoordinatesToRef(this.position, ee._RigCamTransformMatrix, je.position), je.setTarget(le)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ke[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.J)()], je = [(0, Me.G)()], re = [(0, Me.J)()], oe = [(0, Me.y)("lockedTargetId")], (0, le.h)(null, null, Qe, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: ee => "updateUpVectorFromRotation" in ee,
              get: ee => ee.updateUpVectorFromRotation,
              set: (ee, Qe) => {
                ee.updateUpVectorFromRotation = Qe
              }
            },
            metadata: ae
          }, fe, Ne), (0, le.h)(null, null, je, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: ee => "rotation" in ee,
              get: ee => ee.rotation,
              set: (ee, Qe) => {
                ee.rotation = Qe
              }
            },
            metadata: ae
          }, Pe, me), (0, le.h)(null, null, re, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: ee => "speed" in ee,
              get: ee => ee.speed,
              set: (ee, Qe) => {
                ee.speed = Qe
              }
            },
            metadata: ae
          }, pe, ce), (0, le.h)(null, null, oe, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: ee => "lockedTarget" in ee,
              get: ee => ee.lockedTarget,
              set: (ee, Qe) => {
                ee.lockedTarget = Qe
              }
            },
            metadata: ae
          }, ve, Se), ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ae
          })
        })(), ee._RigCamTransformMatrix = new Re.b, ee._TargetTransformMatrix = new Re.b, ee._TargetFocalPoint = new Re.q, ee
      })(),
      Ne = !1;

    function Pe() {
      Ne || (Ne = !0, re.b.AddNodeConstructor("TargetCamera", ((ee, Qe) => () => new fe(ee, Re.q.Zero(), Qe))))
    }
  },
  44375: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(44325);
    let Me = !1;

    function ae() {
      Me || (Me = !0, le.c.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, le.c.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, le.c.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, le.c.prototype.getAspectRatio = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = ee.viewport;
        return this.getRenderWidth(Qe) * je.width / (this.getRenderHeight(Qe) * je.height)
      }, le.c.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, le.c.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  44460: (ee, Qe, je) => {
    var le = je(44325),
      Me = je(44462);
    let ae = !1;
    ae || (ae = !0, (0, Me.u)(), le.c.prototype._loadFileAsync = async function(ee, Qe, je) {
      return await new Promise(((le, Me) => {
        this._loadFile(ee, (ee => {
          le(ee)
        }), void 0, Qe, je, ((ee, Qe) => {
          Me(Qe)
        }))
      }))
    })
  },
  44453: (ee, Qe, je) => {
    (0, je(44378).c)()
  },
  44378: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(44325);
    let Me = !1;

    function ae() {
      Me || (Me = !0, le.c.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, le.c.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, le.c.prototype.createRenderPassId = function(ee) {
        const Qe = ++le.c._RenderPassIdCounter;
        return this._renderPassNames[Qe] = ee ?? "NONAME", Qe
      }, le.c.prototype.releaseRenderPassId = function(ee) {
        this._renderPassNames[ee] = void 0;
        for (let Qe = 0; Qe < this.scenes.length; ++Qe) {
          const je = this.scenes[Qe];
          for (let Qe = 0; Qe < je.meshes.length; ++Qe) {
            const le = je.meshes[Qe];
            if (le._releaseRenderPassId(ee), le.fT)
              for (let Qe = 0; Qe < le.fT.length; ++Qe) {
                le.fT[Qe]._removeDrawWrapper(ee)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(ee)
      })
    }
  },
  44497: (ee, Qe, je) => {
    var le = je(44499),
      Me = je(44325);
    let ae = !1;
    ae || (ae = !0, Me.c.GetCompatibleTextureLoader = le.d)
  },
  44382: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(44273);
    let Me = !1;

    function ae() {
      Me || (Me = !0, le.ThinEngine.prototype.setAlphaMode = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[je] === ee) {
          if (!Qe) {
            const Qe = 0 === ee;
            this.depthCullingState.depthMask !== Qe && (this.depthCullingState.depthMask = Qe)
          }
          return
        }
        const le = 0 === ee;
        this._alphaState.setAlphaBlend(!le, je), this._alphaState.setAlphaMode(ee, je), Qe || (this.depthCullingState.depthMask = le), this._alphaMode[je] = ee
      })
    }
  },
  44392: (ee, Qe, je) => {
    var le = je(44266),
      Me = je(42668),
      ae = je(44273),
      Re = je(44400),
      ne = je(44369);
    class Ye extends Re.e {
      setDepthStencilTexture(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(ee, Qe), !ee) return;
        const je = this._engine,
          le = this._context,
          Me = ee._hardwareTexture;
        if (Me && ee._autoMSAAManagement && this._MSAAFramebuffer) {
          const Qe = je._currentFramebuffer;
          je._bindUnboundFramebuffer(this._MSAAFramebuffer), le.framebufferRenderbuffer(le.FRAMEBUFFER, (0, ne.e)(ee.format) ? le.DEPTH_STENCIL_ATTACHMENT : le.DEPTH_ATTACHMENT, le.RENDERBUFFER, Me.getMSAARenderBuffer()), je._bindUnboundFramebuffer(Qe)
        }
      }
      constructor(ee, Qe, je, le, Me) {
        super(ee, Qe, je, le), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Me
      }
      _cloneRenderTargetWrapper() {
        let ee;
        return this._colorTextureArray && this._depthStencilTextureArray ? (ee = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), ee.texture.isReady = !0) : ee = super._cloneRenderTargetWrapper(), ee
      }
      _swapRenderTargetWrapper(ee) {
        super._swapRenderTargetWrapper(ee), ee._framebuffer = this._framebuffer, ee._depthStencilBuffer = this._depthStencilBuffer, ee._MSAAFramebuffer = this._MSAAFramebuffer, ee._colorTextureArray = this._colorTextureArray, ee._depthStencilTextureArray = this._depthStencilTextureArray, this._framebuffer = this._depthStencilBuffer = this._MSAAFramebuffer = this._colorTextureArray = this._depthStencilTextureArray = null
      }
      createDepthStencilTexture() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          ae = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const ee = this._engine,
            Qe = ee._currentFramebuffer,
            je = this._context;
          ee._bindUnboundFramebuffer(this._framebuffer), je.framebufferRenderbuffer(je.FRAMEBUFFER, je.DEPTH_STENCIL_ATTACHMENT, je.RENDERBUFFER, null), je.framebufferRenderbuffer(je.FRAMEBUFFER, je.DEPTH_ATTACHMENT, je.RENDERBUFFER, null), je.framebufferRenderbuffer(je.FRAMEBUFFER, je.STENCIL_ATTACHMENT, je.RENDERBUFFER, null), ee._bindUnboundFramebuffer(Qe), je.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(ee, Qe, je, le, Me, ae)
      }
      shareDepth(ee) {
        super.shareDepth(ee);
        const Qe = this._context,
          je = this._depthStencilBuffer,
          le = ee._MSAAFramebuffer || ee._framebuffer,
          Me = this._engine;
        ee._depthStencilBuffer && ee._depthStencilBuffer !== je && Qe.deleteRenderbuffer(ee._depthStencilBuffer), ee._depthStencilBuffer = je;
        const ae = ee._generateStencilBuffer ? Qe.DEPTH_STENCIL_ATTACHMENT : Qe.DEPTH_ATTACHMENT;
        Me._bindUnboundFramebuffer(le), Qe.framebufferRenderbuffer(Qe.FRAMEBUFFER, ae, Qe.RENDERBUFFER, je), Me._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Me = ee._hardwareTexture;
        if (!Me) return;
        const ae = this._framebuffer,
          Re = this._engine,
          ne = Re._currentFramebuffer;
        let Ye;
        if (Re._bindUnboundFramebuffer(ae), Re.Lf > 1) {
          const ae = this._context;
          Ye = ae["COLOR_ATTACHMENT" + Qe], ee.is2DArray || ee.is3D ? (je = je ?? this.layerIndices?.[Qe] ?? 0, ae.framebufferTextureLayer(ae.FRAMEBUFFER, Ye, Me.underlyingResource, le, je)) : ee.isCube ? (je = je ?? this.faceIndices?.[Qe] ?? 0, ae.framebufferTexture2D(ae.FRAMEBUFFER, Ye, ae.TEXTURE_CUBE_MAP_POSITIVE_X + je, Me.underlyingResource, le)) : ae.framebufferTexture2D(ae.FRAMEBUFFER, Ye, ae.TEXTURE_2D, Me.underlyingResource, le)
        } else {
          const ee = this._context;
          Ye = ee["COLOR_ATTACHMENT" + Qe + "_WEBGL"];
          const ae = void 0 !== je ? ee.TEXTURE_CUBE_MAP_POSITIVE_X + je : ee.TEXTURE_2D;
          ee.framebufferTexture2D(ee.FRAMEBUFFER, Ye, ae, Me.underlyingResource, le)
        }
        if (ee._autoMSAAManagement && this._MSAAFramebuffer) {
          const ee = this._context;
          Re._bindUnboundFramebuffer(this._MSAAFramebuffer), ee.framebufferRenderbuffer(ee.FRAMEBUFFER, Ye, ee.RENDERBUFFER, Me.getMSAARenderBuffer())
        }
        Re._bindUnboundFramebuffer(ne)
      }
      setTexture(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(ee, Qe, je), this._bindTextureRenderTarget(ee, Qe)
      }
      setLayerAndFaceIndices(ee, Qe) {
        if (super.setLayerAndFaceIndices(ee, Qe), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const je = this._attachments?.length ?? this.textures.length;
        for (let le = 0; le < je; le++) {
          const ee = this.textures[le];
          ee && (ee.is2DArray || ee.is3D ? this._bindTextureRenderTarget(ee, le, this.layerIndices[le]) : ee.isCube ? this._bindTextureRenderTarget(ee, le, this.faceIndices[le]) : this._bindTextureRenderTarget(ee, le))
        }
      }
      setLayerAndFaceIndex() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(ee, Qe, je), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const le = this.textures[ee];
        le.is2DArray || le.is3D ? this._bindTextureRenderTarget(this.textures[ee], ee, this.layerIndices[ee]) : le.isCube && this._bindTextureRenderTarget(this.textures[ee], ee, this.faceIndices[ee])
      }
      resolveMSAATextures() {
        const ee = this._engine,
          Qe = ee._currentFramebuffer;
        ee._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), ee._bindUnboundFramebuffer(Qe)
      }
      dispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const Qe = this._context;
        ee || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (Qe.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (Qe.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (Qe.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(ee)
      }
    }
    let re = !1;
    re || (re = !0, ae.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(ee, Qe, je) {
      const le = new Ye(ee, Qe, je, this, this._gl);
      return this._renderTargetWrapperCache.push(le), le
    }, ae.ThinEngine.prototype.createRenderTargetTexture = function(ee, Qe) {
      const je = this._createHardwareRenderTargetWrapper(!1, !1, ee);
      let le, Me, ae = !0,
        Re = !1,
        ne = !1,
        Ye = 1;
      void 0 !== Qe && "object" === typeof Qe && (ae = Qe.generateDepthBuffer ?? !0, Re = !!Qe.generateStencilBuffer, ne = !!Qe.noColorAttachment, le = Qe.colorAttachment, Ye = Qe.samples ?? 1, Me = Qe.label);
      const re = le || (ne ? null : this._createInternalTexture(ee, Qe, !0, 5)),
        oe = ee.width || ee,
        Ke = ee.height || ee,
        ie = this._currentFramebuffer,
        Ae = this._gl,
        we = Ae.createFramebuffer();
      if (this._bindUnboundFramebuffer(we), je._depthStencilBuffer = this._setupFramebufferDepthAttachments(Re, ae, oe, Ke), !re || re.is2DArray || re.is3D || Ae.framebufferTexture2D(Ae.FRAMEBUFFER, Ae.COLOR_ATTACHMENT0, Ae.TEXTURE_2D, re._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(ie), je.label = Me ?? "RenderTargetWrapper", je._framebuffer = we, je._generateDepthBuffer = ae, je._generateStencilBuffer = Re, je.setTextures(re), le) {
        if (je._samples = le.samples, le.samples > 1) {
          const ee = le._hardwareTexture.getMSAARenderBuffer(0);
          je._MSAAFramebuffer = Ae.createFramebuffer(), this._bindUnboundFramebuffer(je._MSAAFramebuffer), Ae.framebufferRenderbuffer(Ae.FRAMEBUFFER, Ae.COLOR_ATTACHMENT0, Ae.RENDERBUFFER, ee), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(je, Ye);
      return je
    }, ae.ThinEngine.prototype._createDepthStencilTexture = function(ee, Qe, je) {
      const ae = this._gl,
        Re = ee.layers || 0,
        Ye = ee.depth || 0;
      let re = ae.TEXTURE_2D;
      0 !== Re ? re = ae.TEXTURE_2D_ARRAY : 0 !== Ye && (re = ae.TEXTURE_3D);
      const oe = new le.c(this, 12);
      if (oe.label = Qe.label, !this._caps.depthTextureExtension) return Me.d.Error("Depth texture is not supported by your browser or hardware."), oe;
      const Ke = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...Qe
      };
      if (this._bindTextureDirectly(re, oe, !0), this._setupDepthStencilTexture(oe, ee, 0 !== Ke.comparisonFunction && Ke.bilinearFiltering, Ke.comparisonFunction, Ke.samples), void 0 !== Ke.depthTextureFormat) {
        if (15 !== Ke.depthTextureFormat && 16 !== Ke.depthTextureFormat && 17 !== Ke.depthTextureFormat && 13 !== Ke.depthTextureFormat && 14 !== Ke.depthTextureFormat && 18 !== Ke.depthTextureFormat) return Me.d.Error(`Depth texture ${Ke.depthTextureFormat} format is not supported.`), oe;
        oe.format = Ke.depthTextureFormat
      } else oe.format = Ke.generateStencil ? 13 : 16;
      const ie = (0, ne.e)(oe.format),
        Ae = this._getWebGLTextureTypeFromDepthTextureFormat(oe.format),
        we = ie ? ae.DEPTH_STENCIL : ae.DEPTH_COMPONENT,
        fe = this._getInternalFormatFromDepthTextureFormat(oe.format, !0, ie);
      return oe.is2DArray ? ae.texImage3D(re, 0, fe, oe.width, oe.height, Re, 0, we, Ae, null) : oe.is3D ? ae.texImage3D(re, 0, fe, oe.width, oe.height, Ye, 0, we, Ae, null) : ae.texImage2D(re, 0, fe, oe.width, oe.height, 0, we, Ae, null), this._bindTextureDirectly(re, null), this._internalTexturesCache.push(oe), je._depthStencilBuffer && (ae.deleteRenderbuffer(je._depthStencilBuffer), je._depthStencilBuffer = null), this._bindUnboundFramebuffer(je._MSAAFramebuffer ?? je._framebuffer), je._generateStencilBuffer = ie, je._depthStencilTextureWithStencil = ie, je._depthStencilBuffer = this._setupFramebufferDepthAttachments(je._generateStencilBuffer, je._generateDepthBuffer, je.width, je.height, je.samples, oe.format), this._bindUnboundFramebuffer(null), oe
    }, ae.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(ee, Qe) {
      if (this.Lf < 2 || !ee) return 1;
      if (ee.samples === Qe) return Qe;
      const je = this._gl;
      Qe = Math.min(Qe, this.getCaps().maxMSAASamples), ee._depthStencilBuffer && (je.deleteRenderbuffer(ee._depthStencilBuffer), ee._depthStencilBuffer = null), ee._MSAAFramebuffer && (je.deleteFramebuffer(ee._MSAAFramebuffer), ee._MSAAFramebuffer = null);
      const le = ee.texture?._hardwareTexture;
      if (le?.releaseMSAARenderBuffers(), ee.texture && Qe > 1 && "function" === typeof je.renderbufferStorageMultisample) {
        const Me = je.createFramebuffer();
        if (!Me) throw new Error("Unable to create multi sampled framebuffer");
        ee._MSAAFramebuffer = Me, this._bindUnboundFramebuffer(ee._MSAAFramebuffer);
        const ae = this._createRenderBuffer(ee.texture.width, ee.texture.height, Qe, -1, this._getRGBABufferInternalSizedFormat(ee.texture.type, ee.texture.format, ee.texture._useSRGBBuffer), je.COLOR_ATTACHMENT0, !1);
        if (!ae) throw new Error("Unable to create multi sampled framebuffer");
        le?.addMSAARenderBuffer(ae)
      }
      this._bindUnboundFramebuffer(ee._MSAAFramebuffer ?? ee._framebuffer), ee.texture && (ee.texture.samples = Qe), ee._samples = Qe;
      const Me = ee._depthStencilTexture ? ee._depthStencilTexture.format : void 0;
      return ee._depthStencilBuffer = this._setupFramebufferDepthAttachments(ee._generateStencilBuffer, ee._generateDepthBuffer, ee.width, ee.height, Qe, Me), this._bindUnboundFramebuffer(null), Qe
    }, ae.ThinEngine.prototype._setupDepthStencilTexture = function(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const ae = Qe.width ?? Qe,
        Re = Qe.height ?? Qe,
        ne = Qe.layers || 0,
        Ye = Qe.depth || 0;
      ee.baseWidth = ae, ee.baseHeight = Re, ee.width = ae, ee.height = Re, ee.is2DArray = ne > 0, ee.depth = ne || Ye, ee.isReady = !0, ee.samples = Me, ee.generateMipMaps = !1, ee.samplingMode = je ? 2 : 1, ee.type = 0, ee._comparisonFunction = le;
      const re = this._gl,
        oe = this._getTextureTarget(ee),
        Ke = this._getSamplingParameters(ee.samplingMode, !1);
      re.texParameteri(oe, re.TEXTURE_MAG_FILTER, Ke.mag), re.texParameteri(oe, re.TEXTURE_MIN_FILTER, Ke.min), re.texParameteri(oe, re.TEXTURE_WRAP_S, re.CLAMP_TO_EDGE), re.texParameteri(oe, re.TEXTURE_WRAP_T, re.CLAMP_TO_EDGE), this.Lf > 1 && (0 === le ? (re.texParameteri(oe, re.TEXTURE_COMPARE_FUNC, 515), re.texParameteri(oe, re.TEXTURE_COMPARE_MODE, re.NONE)) : (re.texParameteri(oe, re.TEXTURE_COMPARE_FUNC, le), re.texParameteri(oe, re.TEXTURE_COMPARE_MODE, re.COMPARE_REF_TO_TEXTURE)))
    })
  },
  44253: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le.d
    });
    var le = je(44261);
    (0, je(44382).c)();
    var Me = je(44273);
    let ae = !1;
    ! function() {
      if (ae) return;
      ae = !0;
      const ee = new WeakMap,
        Qe = new WeakMap,
        je = new WeakMap,
        le = new WeakMap;
      Me.ThinEngine.prototype.getAlphaToCoverage = function() {
        return ee.get(this) ?? !1
      }, Me.ThinEngine.prototype.setAlphaToCoverage = function(je) {
        (ee.get(this) !== je || this._gl && Qe.get(this) !== this._gl) && (ee.set(this, je), this._gl && (je ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), Qe.set(this, this._gl)))
      }, Object.defineProperty(Me.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (le.get(this) !== this._gl && (je.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), le.set(this, this._gl)), je.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var Re = je(44266),
      ne = je(42668),
      Ye = je(44362);
    let re = !1;
    ! function() {
      function ee(ee, Qe, je, le) {
        let Me, ae = 1;
        1 === le ? Me = new Float32Array(Qe * je * 4) : 2 === le ? (Me = new Uint16Array(Qe * je * 4), ae = 15360) : Me = 7 === le ? new Uint32Array(Qe * je * 4) : new Uint8Array(Qe * je * 4);
        for (let Re = 0; Re < Qe; Re++)
          for (let le = 0; le < je; le++) {
            const je = 3 * (le * Qe + Re),
              ne = 4 * (le * Qe + Re);
            Me[ne + 0] = ee[je + 0], Me[ne + 1] = ee[je + 1], Me[ne + 2] = ee[je + 2], Me[ne + 3] = ae
          }
        return Me
      }

      function Qe(ee) {
        return function(Qe, je, le, Me, ae, ne, Ye, re) {
          let oe = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const ie = ee ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            Ae = ee ? 10 : 11,
            we = new Re.c(this, Ae);
          we.baseWidth = je, we.baseHeight = le, we.baseDepth = Me, we.width = je, we.height = le, we.depth = Me, we.format = ae, we.type = Ke, we.generateMipMaps = ne, we.samplingMode = re, ee ? we.is3D = !0 : we.is2DArray = !0, this._doNotHandleContextLost || (we._bufferView = Qe), ee ? this.updateRawTexture3D(we, Qe, ae, Ye, oe, Ke) : this.updateRawTexture2DArray(we, Qe, ae, Ye, oe, Ke), this._bindTextureDirectly(ie, we, !0);
          const fe = this._getSamplingParameters(re, ne);
          return this._gl.texParameteri(ie, this._gl.TEXTURE_MAG_FILTER, fe.mag), this._gl.texParameteri(ie, this._gl.TEXTURE_MIN_FILTER, fe.min), ne && this._gl.generateMipmap(ie), this._bindTextureDirectly(ie, null), this._internalTexturesCache.push(we), we
        }
      }

      function je(ee) {
        return function(Qe, je, le, Me) {
          let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const ne = ee ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            Ye = this._getWebGLTextureType(Re),
            re = this._getInternalFormat(le),
            oe = this._getRGBABufferInternalSizedFormat(Re, le);
          this._bindTextureDirectly(ne, Qe, !0), this._unpackFlipY(void 0 === Me || !!Me), this._doNotHandleContextLost || (Qe._bufferView = je, Qe.format = le, Qe.invertY = Me, Qe._compression = ae), Qe.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), ae && je ? this._gl.compressedTexImage3D(ne, 0, this.getCaps().s3tc[ae], Qe.width, Qe.height, Qe.depth, 0, je) : this._gl.texImage3D(ne, 0, oe, Qe.width, Qe.height, Qe.depth, 0, re, Ye, je), Qe.generateMipMaps && this._gl.generateMipmap(ne), this._bindTextureDirectly(ne, null), Qe.isReady = !0
        }
      }
      re || (re = !0, Me.ThinEngine.prototype.updateRawTexture = function(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!ee) return;
        const ne = this._getRGBABufferInternalSizedFormat(ae, je, Re),
          Ye = this._getInternalFormat(je),
          re = this._getWebGLTextureType(ae);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, ee, !0), this._unpackFlipY(void 0 === le || !!le), this._doNotHandleContextLost || (ee._bufferView = Qe, ee.format = je, ee.type = ae, ee.invertY = le, ee._compression = Me), ee.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Me && Qe ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[Me], ee.width, ee.height, 0, Qe) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, ne, ee.width, ee.height, 0, Ye, re, Qe), ee.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), ee.isReady = !0
      }, Me.ThinEngine.prototype.createRawTexture = function(ee, Qe, je, le, Me, ae, ne) {
        let Ye = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          re = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          oe = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Ke = new Re.c(this, 3);
        Ke.baseWidth = Qe, Ke.baseHeight = je, Ke.width = Qe, Ke.height = je, Ke.format = le, Ke.generateMipMaps = Me, Ke.samplingMode = ne, Ke.invertY = ae, Ke._compression = Ye, Ke.type = re, Ke._useSRGBBuffer = this._getUseSRGBBuffer(oe, !Me), this._doNotHandleContextLost || (Ke._bufferView = ee), this.updateRawTexture(Ke, ee, le, ae, Ye, re, Ke._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, Ke, !0);
        const ie = this._getSamplingParameters(ne, Me);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, ie.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, ie.min), Me && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(Ke), Ke
      }, Me.ThinEngine.prototype.createRawCubeTexture = function(ee, Qe, je, le, Me, ae, re) {
        let oe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const Ke = this._gl,
          ie = new Re.c(this, 8);
        ie.isCube = !0, ie.format = je, ie.type = le, this._doNotHandleContextLost || (ie._bufferViewArray = ee);
        const Ae = this._getWebGLTextureType(le);
        let we = this._getInternalFormat(je);
        we === Ke.RGB && (we = Ke.RGBA), Ae !== Ke.FLOAT || this._caps.textureFloatLinearFiltering ? Ae !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? Ae !== Ke.FLOAT || this._caps.textureFloatRender ? Ae !== Ke.HALF_FLOAT || this._caps.colorBufferFloat || (Me = !1, ne.d.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (Me = !1, ne.d.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (Me = !1, re = 1, ne.d.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (Me = !1, re = 1, ne.d.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const fe = Qe,
          Ne = fe;
        ie.width = fe, ie.height = Ne, ie.invertY = ae, ie._compression = oe;
        if (!this.needPOTTextures || (0, Ye.i)(ie.width) && (0, Ye.i)(ie.height) || (Me = !1), ee) this.updateRawCubeTexture(ie, ee, je, le, ae, oe);
        else {
          const ee = this._getRGBABufferInternalSizedFormat(le),
            Qe = 0;
          this._bindTextureDirectly(Ke.TEXTURE_CUBE_MAP, ie, !0);
          for (let je = 0; je < 6; je++) oe ? Ke.compressedTexImage2D(Ke.TEXTURE_CUBE_MAP_POSITIVE_X + je, Qe, this.getCaps().s3tc[oe], ie.width, ie.height, 0, void 0) : Ke.texImage2D(Ke.TEXTURE_CUBE_MAP_POSITIVE_X + je, Qe, ee, ie.width, ie.height, 0, we, Ae, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ie, !0), ee && Me && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const Pe = this._getSamplingParameters(re, Me);
        return Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_MAG_FILTER, Pe.mag), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_MIN_FILTER, Pe.min), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_WRAP_S, Ke.CLAMP_TO_EDGE), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_WRAP_T, Ke.CLAMP_TO_EDGE), this._bindTextureDirectly(Ke.TEXTURE_CUBE_MAP, null), ie.generateMipMaps = Me, ie.samplingMode = re, ie.isReady = !0, ie
      }, Me.ThinEngine.prototype.updateRawCubeTexture = function(Qe, je, le, Me, ae) {
        let Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        Qe._bufferViewArray = je, Qe.format = le, Qe.type = Me, Qe.invertY = ae, Qe._compression = Re;
        const re = this._gl,
          oe = this._getWebGLTextureType(Me);
        let Ke = this._getInternalFormat(le);
        const ie = this._getRGBABufferInternalSizedFormat(Me);
        let Ae = !1;
        Ke === re.RGB && (Ke = re.RGBA, Ae = !0), this._bindTextureDirectly(re.TEXTURE_CUBE_MAP, Qe, !0), this._unpackFlipY(void 0 === ae || !!ae), Qe.width % 4 !== 0 && re.pixelStorei(re.UNPACK_ALIGNMENT, 1);
        for (let Ye = 0; Ye < 6; Ye++) {
          let le = je[Ye];
          Re ? re.compressedTexImage2D(re.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, ne, this.getCaps().s3tc[Re], Qe.width, Qe.height, 0, le) : (Ae && (le = ee(le, Qe.width, Qe.height, Me)), re.texImage2D(re.TEXTURE_CUBE_MAP_POSITIVE_X + Ye, ne, ie, Qe.width, Qe.height, 0, Ke, oe, le))
        }(!this.needPOTTextures || (0, Ye.i)(Qe.width) && (0, Ye.i)(Qe.height)) && Qe.generateMipMaps && 0 === ne && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Qe.isReady = !0
      }, Me.ThinEngine.prototype.createRawCubeTextureFromUrl = function(Qe, je, le, Me, ae, Re, ne, Ye) {
        let re = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          oe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Ke = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          ie = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Ae = this._gl,
          we = this.createRawCubeTexture(null, le, Me, ae, !Re, ie, Ke, null);
        je?.addPendingData(we), we.url = Qe, we.isReady = !1, this._internalTexturesCache.push(we);
        const fe = (ee, Qe) => {
            je?.removePendingData(we), oe && oe(ee ? ee.status + " " + ee.statusText : "Failed to parse texture data", Qe)
          },
          Ne = async Qe => {
            if (!we._hardwareTexture) return;
            const le = ne(Qe);
            if (!le) return;
            const Re = le instanceof Promise ? await le : le,
              oe = we.width;
            if (Ye) {
              const Qe = this._getWebGLTextureType(ae);
              let je = this._getInternalFormat(Me);
              const le = this._getRGBABufferInternalSizedFormat(ae);
              let ne = !1;
              je === Ae.RGB && (je = Ae.RGBA, ne = !0), this._bindTextureDirectly(Ae.TEXTURE_CUBE_MAP, we, !0), this._unpackFlipY(!1);
              const re = Ye(Re);
              for (let Me = 0; Me < re.length; Me++) {
                const Re = oe >> Me;
                for (let Ye = 0; Ye < 6; Ye++) {
                  let oe = re[Me][Ye];
                  ne && (oe = ee(oe, Re, Re, ae)), Ae.texImage2D(Ye, Me, le, Re, Re, 0, je, Qe, oe)
                }
              }
              this._bindTextureDirectly(Ae.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(we, Re, Me, ae, ie);
            we.isReady = !0, je?.removePendingData(we), we.onLoadedObservable.notifyObservers(we), we.onLoadedObservable.clear(), re && re()
          };
        return this._loadFile(Qe, (ee => {
          Ne(ee).catch((ee => {
            fe(void 0, ee)
          }))
        }), void 0, je?.offlineProvider, !0, fe), we
      }, Me.ThinEngine.prototype.createRawTexture2DArray = Qe(!1), Me.ThinEngine.prototype.createRawTexture3D = Qe(!0), Me.ThinEngine.prototype.updateRawTexture2DArray = je(!1), Me.ThinEngine.prototype.updateRawTexture3D = je(!0))
    }();
    var oe = je(44300);
    let Ke = !1;
    Ke || (Ke = !0, Me.ThinEngine.prototype._readTexturePixelsSync = function(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Re = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Ye = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        re = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const Ke = this._gl;
      if (!Ke) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const ee = Ke.createFramebuffer();
        if (!ee) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = ee
      }
      Ke.bindFramebuffer(Ke.FRAMEBUFFER, this._dummyFramebuffer), le > -1 && (ee.is2DArray || ee.is3D) ? Ke.framebufferTextureLayer(Ke.FRAMEBUFFER, Ke.COLOR_ATTACHMENT0, ee._hardwareTexture?.underlyingResource, Me, le) : le > -1 ? Ke.framebufferTexture2D(Ke.FRAMEBUFFER, Ke.COLOR_ATTACHMENT0, Ke.TEXTURE_CUBE_MAP_POSITIVE_X + le, ee._hardwareTexture?.underlyingResource, Me) : Ke.framebufferTexture2D(Ke.FRAMEBUFFER, Ke.COLOR_ATTACHMENT0, Ke.TEXTURE_2D, ee._hardwareTexture?.underlyingResource, Me);
      let ie = void 0 !== ee.type ? this._getWebGLTextureType(ee.type) : Ke.UNSIGNED_BYTE;
      return ne ? ae || (ae = (0, oe.m)(ee.type, 4 * Qe * je)) : ie === Ke.UNSIGNED_BYTE ? (ae || (ae = new Uint8Array(4 * Qe * je)), ie = Ke.UNSIGNED_BYTE) : (ae || (ae = new Float32Array(4 * Qe * je)), ie = Ke.FLOAT), Re && this.flushFramebuffer(), Ke.readPixels(Ye, re, Qe, je, Ke.RGBA, ie, ae), Ke.bindFramebuffer(Ke.FRAMEBUFFER, this._currentFramebuffer), ae
    }, Me.ThinEngine.prototype._readTexturePixels = function(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Re = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Ye = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        re = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(ee, Qe, je, le, Me, ae, Re, ne, Ye, re))
    }), (0, je(44390).e)();
    let ie = !1;
    ie || (ie = !0, Me.ThinEngine.prototype._createDepthStencilCubeTexture = function(ee, Qe) {
      const je = new Re.c(this, 12);
      if (je.isCube = !0, 1 === this.Lf) return ne.d.Error("Depth cube texture is not supported by WebGL 1."), je;
      const le = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...Qe
        },
        Me = this._gl;
      this._bindTextureDirectly(Me.TEXTURE_CUBE_MAP, je, !0), this._setupDepthStencilTexture(je, ee, le.bilinearFiltering, le.comparisonFunction);
      for (let ae = 0; ae < 6; ae++) le.generateStencil ? Me.texImage2D(Me.TEXTURE_CUBE_MAP_POSITIVE_X + ae, 0, Me.DEPTH24_STENCIL8, ee, ee, 0, Me.DEPTH_STENCIL, Me.UNSIGNED_INT_24_8, null) : Me.texImage2D(Me.TEXTURE_CUBE_MAP_POSITIVE_X + ae, 0, Me.DEPTH_COMPONENT24, ee, ee, 0, Me.DEPTH_COMPONENT, Me.UNSIGNED_INT, null);
      return this._bindTextureDirectly(Me.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(je), je
    }, Me.ThinEngine.prototype._setCubeMapTextureParams = function(ee, Qe, je) {
      const le = this._gl;
      le.texParameteri(le.TEXTURE_CUBE_MAP, le.TEXTURE_MAG_FILTER, le.LINEAR), le.texParameteri(le.TEXTURE_CUBE_MAP, le.TEXTURE_MIN_FILTER, Qe ? le.LINEAR_MIPMAP_LINEAR : le.LINEAR), le.texParameteri(le.TEXTURE_CUBE_MAP, le.TEXTURE_WRAP_S, le.CLAMP_TO_EDGE), le.texParameteri(le.TEXTURE_CUBE_MAP, le.TEXTURE_WRAP_T, le.CLAMP_TO_EDGE), ee.samplingMode = Qe ? 3 : 2, Qe && this.getCaps().textureMaxLevel && void 0 !== je && je > 0 && (le.texParameteri(le.TEXTURE_CUBE_MAP, le.TEXTURE_MAX_LEVEL, je), ee._maxLodLevel = je), this._bindTextureDirectly(le.TEXTURE_CUBE_MAP, null)
    }, Me.ThinEngine.prototype.createCubeTexture = function(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Re = arguments.length > 6 ? arguments[6] : void 0,
        re = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        oe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        ie = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        Ae = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        we = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        fe = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const Ne = this._gl;
      return this.createCubeTextureBase(ee, Qe, je, !!le, Me, ae, Re, re, oe, Ke, ie, Ae, (ee => this._bindTextureDirectly(Ne.TEXTURE_CUBE_MAP, ee, !0)), ((ee, Qe) => {
        const je = this.needPOTTextures ? (0, Ye.g)(Qe[0].width, this._caps.maxCubemapTextureSize) : Qe[0].width,
          ae = je,
          re = [Ne.TEXTURE_CUBE_MAP_POSITIVE_X, Ne.TEXTURE_CUBE_MAP_POSITIVE_Y, Ne.TEXTURE_CUBE_MAP_POSITIVE_Z, Ne.TEXTURE_CUBE_MAP_NEGATIVE_X, Ne.TEXTURE_CUBE_MAP_NEGATIVE_Y, Ne.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(Ne.TEXTURE_CUBE_MAP, ee, !0), this._unpackFlipY(!1);
        const oe = Re ? this._getInternalFormat(Re, ee._useSRGBBuffer) : ee._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : Ne.RGBA;
        let Ke = Re ? this._getInternalFormat(Re) : Ne.RGBA;
        ee._useSRGBBuffer && 1 === this.Lf && (Ke = oe);
        for (let le = 0; le < re.length; le++)
          if (Qe[le].width !== je || Qe[le].height !== ae) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void ne.d.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = je, this._workingCanvas.height = ae, this._workingContext.drawImage(Qe[le], 0, 0, Qe[le].width, Qe[le].height, 0, 0, je, ae), Ne.texImage2D(re[le], 0, oe, Ke, Ne.UNSIGNED_BYTE, this._workingCanvas)
          } else Ne.texImage2D(re[le], 0, oe, Ke, Ne.UNSIGNED_BYTE, Qe[le]);
        le || Ne.generateMipmap(Ne.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(ee, !le), ee.width = je, ee.height = ae, ee.isReady = !0, Re && (ee.format = Re), ee.onLoadedObservable.notifyObservers(ee), ee.onLoadedObservable.clear(), Me && Me()
      }), !!we, fe)
    }, Me.ThinEngine.prototype.generateMipMapsForCubemap = function(ee) {
      let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ee.generateMipMaps) {
        const je = this._gl;
        this._bindTextureDirectly(je.TEXTURE_CUBE_MAP, ee, !0), je.generateMipmap(je.TEXTURE_CUBE_MAP), Qe && this._bindTextureDirectly(je.TEXTURE_CUBE_MAP, null)
      }
    });
    je(44392);
    let Ae = !1;
    Ae || (Ae = !0, Me.ThinEngine.prototype.setDepthStencilTexture = function(ee, Qe, je, le) {
      void 0 !== ee && (Qe && (this._boundUniforms[ee] = Qe), je && je.depthStencilTexture ? this._setTexture(ee, je, !1, !0, le) : this._setTexture(ee, null, void 0, void 0, le))
    });
    let we = !1;
    we || (we = !0, Me.ThinEngine.prototype.createRenderTargetCubeTexture = function(ee, Qe) {
      const je = this._createHardwareRenderTargetWrapper(!1, !0, ee),
        le = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...Qe
        };
      le.generateStencilBuffer = le.generateDepthBuffer && le.generateStencilBuffer, (1 !== le.type || this._caps.textureFloatLinearFiltering) && (2 !== le.type || this._caps.textureHalfFloatLinearFiltering) || (le.samplingMode = 1);
      const Me = this._gl,
        ae = new Re.c(this, 5);
      this._bindTextureDirectly(Me.TEXTURE_CUBE_MAP, ae, !0);
      const Ye = this._getSamplingParameters(le.samplingMode, le.generateMipMaps);
      1 !== le.type || this._caps.textureFloat || (le.type = 0, ne.d.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), Me.texParameteri(Me.TEXTURE_CUBE_MAP, Me.TEXTURE_MAG_FILTER, Ye.mag), Me.texParameteri(Me.TEXTURE_CUBE_MAP, Me.TEXTURE_MIN_FILTER, Ye.min), Me.texParameteri(Me.TEXTURE_CUBE_MAP, Me.TEXTURE_WRAP_S, Me.CLAMP_TO_EDGE), Me.texParameteri(Me.TEXTURE_CUBE_MAP, Me.TEXTURE_WRAP_T, Me.CLAMP_TO_EDGE);
      for (let Re = 0; Re < 6; Re++) Me.texImage2D(Me.TEXTURE_CUBE_MAP_POSITIVE_X + Re, 0, this._getRGBABufferInternalSizedFormat(le.type, le.format), ee, ee, 0, this._getInternalFormat(le.format), this._getWebGLTextureType(le.type), null);
      const re = Me.createFramebuffer();
      return this._bindUnboundFramebuffer(re), je._depthStencilBuffer = this._setupFramebufferDepthAttachments(le.generateStencilBuffer, le.generateDepthBuffer, ee, ee), le.generateMipMaps && Me.generateMipmap(Me.TEXTURE_CUBE_MAP), this._bindTextureDirectly(Me.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), je._framebuffer = re, je._generateDepthBuffer = le.generateDepthBuffer, je._generateStencilBuffer = le.generateStencilBuffer, ae.width = ee, ae.height = ee, ae.isReady = !0, ae.isCube = !0, ae.samples = 1, ae.generateMipMaps = le.generateMipMaps, ae.samplingMode = le.samplingMode, ae.type = le.type, ae.format = le.format, this._internalTexturesCache.push(ae), je.setTextures(ae), je
    });
    var fe = je(44404),
      Ne = je(44410);
    let Pe = !1;
    Pe || (Pe = !0, Me.ThinEngine.prototype.createPrefilteredCubeTexture = function(ee, Qe, le, Me) {
      let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        re = arguments.length > 6 ? arguments[6] : void 0,
        oe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Ke = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        ie = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(ee, Qe, null, !1, (async ee => {
        if (!ee) return void(ae && ae(null));
        const Ye = ee.texture;
        if (Ke ? ee.info.sphericalPolynomial && (Ye._sphericalPolynomial = ee.info.sphericalPolynomial) : Ye._sphericalPolynomial = Ye._sphericalPolynomial ?? new fe.e, Ye._source = 9, this.getCaps().textureLOD) return void(ae && ae(Ye));
        const re = this._gl,
          oe = ee.width;
        if (!oe) return;
        const {
          DDSTools: ie
        } = await je.e(668).then((() => je(57575))), Ae = [];
        for (let je = 0; je < 3; je++) {
          const ae = 1 - je / 2,
            Ke = Me,
            we = Math.log2(oe) * le + Me,
            fe = Ke + (we - Ke) * ae,
            Pe = Math.round(Math.min(Math.max(fe, 0), we)),
            me = new Re.c(this, 2);
          if (me.type = Ye.type, me.format = Ye.format, me.width = Math.pow(2, Math.max(Math.log2(oe) - Pe, 0)), me.height = me.width, me.isCube = !0, me._cachedWrapU = 0, me._cachedWrapV = 0, this._bindTextureDirectly(re.TEXTURE_CUBE_MAP, me, !0), me.samplingMode = 2, re.texParameteri(re.TEXTURE_CUBE_MAP, re.TEXTURE_MAG_FILTER, re.LINEAR), re.texParameteri(re.TEXTURE_CUBE_MAP, re.TEXTURE_MIN_FILTER, re.LINEAR), re.texParameteri(re.TEXTURE_CUBE_MAP, re.TEXTURE_WRAP_S, re.CLAMP_TO_EDGE), re.texParameteri(re.TEXTURE_CUBE_MAP, re.TEXTURE_WRAP_T, re.CLAMP_TO_EDGE), ee.isDDS) {
            const Qe = ee.info,
              je = ee.data;
            this._unpackFlipY(Qe.isCompressed), ie.UploadDDSLevels(this, me, je, Qe, !0, 6, Pe)
          } else ne.d.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(re.TEXTURE_CUBE_MAP, null);
          const pe = new Ne.c(Qe);
          pe._isCube = !0, pe._texture = me, me.isReady = !0, Ae.push(pe)
        }
        Ye._lodTextureHigh = Ae[2], Ye._lodTextureMid = Ae[1], Ye._lodTextureLow = Ae[0], ae && ae(Ye)
      }), Ye, re, oe, Ke, le, Me, null, void 0, !1, ie)
    });
    var me = je(44353);
    let pe = !1;
    pe || (pe = !0, Me.ThinEngine.prototype.createUniformBuffer = function(ee, Qe) {
      const je = this._gl.createBuffer();
      if (!je) throw new Error("Unable to create uniform buffer");
      const le = new me.c(je);
      return this.bindUniformBuffer(le), ee instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ee, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ee), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), le.references = 1, le
    }, Me.ThinEngine.prototype.createDynamicUniformBuffer = function(ee, Qe) {
      const je = this._gl.createBuffer();
      if (!je) throw new Error("Unable to create dynamic uniform buffer");
      const le = new me.c(je);
      return this.bindUniformBuffer(le), ee instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ee, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ee), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), le.references = 1, le
    }, Me.ThinEngine.prototype.updateUniformBuffer = function(ee, Qe, je, le) {
      this.bindUniformBuffer(ee), void 0 === je && (je = 0), void 0 === le ? Qe instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, je, Qe) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, je, new Float32Array(Qe)) : Qe instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, Qe.subarray(je, je + le)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(Qe).subarray(je, je + le)), this.bindUniformBuffer(null)
    }, Me.ThinEngine.prototype.bindUniformBuffer = function(ee) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, ee ? ee.underlyingResource : null)
    }, Me.ThinEngine.prototype.bindUniformBufferBase = function(ee, Qe, je) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, Qe, ee ? ee.underlyingResource : null)
    }, Me.ThinEngine.prototype.bindUniformBlock = function(ee, Qe, je) {
      const le = ee.program,
        Me = this._gl.getUniformBlockIndex(le, Qe);
      4294967295 !== Me && this._gl.uniformBlockBinding(le, Me, je)
    });
    var ce = je(44295),
      ve = je(44325);
    let Se = !1;
    Se || (Se = !0, ve.c.prototype.displayLoadingUI = function() {
      if (!(0, ce.j)()) return;
      const ee = this.loadingScreen;
      ee && ee.displayLoadingUI()
    }, ve.c.prototype.hideLoadingUI = function() {
      if (!(0, ce.j)()) return;
      const ee = this._loadingScreen;
      ee && ee.hideLoadingUI()
    }, Object.defineProperty(ve.c.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = ve.c.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(ee) {
        this._loadingScreen = ee
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(ve.c.prototype, "loadingUIText", {
      set: function(ee) {
        this.loadingScreen.loadingUIText = ee
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(ve.c.prototype, "loadingUIBackgroundColor", {
      set: function(ee) {
        this.loadingScreen.loadingUIBackgroundColor = ee
      },
      enumerable: !0,
      configurable: !0
    })), (0, je(44375).c)();
    let he = !1;
    he || (he = !0, ve.c.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, ve.c.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, ve.c.prototype.setDepthFunction = function(ee) {
      this._depthCullingState.depthFunc = ee
    }, ve.c.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, ve.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, ve.c.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, ve.c.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, ve.c.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, ve.c.prototype.setDepthWrite = function(ee) {
      this._depthCullingState.depthMask = ee
    }, ve.c.prototype.setAlphaConstants = function(ee, Qe, je, le) {
      this._alphaState.setAlphaBlendConstants(ee, Qe, je, le)
    }, ve.c.prototype.getAlphaMode = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[ee]
    }, ve.c.prototype.getAlphaEquation = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[ee]
    });
    let Ge = !1;
    Ge || (Ge = !0, ve.c.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, ve.c.prototype.setStencilBuffer = function(ee) {
      this._stencilState.stencilTest = ee
    }, ve.c.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, ve.c.prototype.setStencilMask = function(ee) {
      this._stencilState.stencilMask = ee
    }, ve.c.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, ve.c.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, ve.c.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, ve.c.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, ve.c.prototype.setStencilFunction = function(ee) {
      this._stencilState.stencilFunc = ee
    }, ve.c.prototype.setStencilBackFunction = function(ee) {
      this._stencilState.stencilBackFunc = ee
    }, ve.c.prototype.setStencilFunctionReference = function(ee) {
      this._stencilState.stencilFuncRef = ee
    }, ve.c.prototype.setStencilFunctionMask = function(ee) {
      this._stencilState.stencilFuncMask = ee
    }, ve.c.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, ve.c.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, ve.c.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, ve.c.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, ve.c.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, ve.c.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, ve.c.prototype.setStencilOperationFail = function(ee) {
      this._stencilState.stencilOpStencilFail = ee
    }, ve.c.prototype.setStencilBackOperationFail = function(ee) {
      this._stencilState.stencilBackOpStencilFail = ee
    }, ve.c.prototype.setStencilOperationDepthFail = function(ee) {
      this._stencilState.stencilOpDepthFail = ee
    }, ve.c.prototype.setStencilBackOperationDepthFail = function(ee) {
      this._stencilState.stencilBackOpDepthFail = ee
    }, ve.c.prototype.setStencilOperationPass = function(ee) {
      this._stencilState.stencilOpStencilDepthPass = ee
    }, ve.c.prototype.setStencilBackOperationPass = function(ee) {
      this._stencilState.stencilBackOpStencilDepthPass = ee
    }, ve.c.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, ve.c.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    je(44453);
    let Fe = !1;
    Fe || (Fe = !0, ve.c.prototype.createDepthStencilTexture = function(ee, Qe, je) {
      if (Qe.isCube) {
        const je = ee.width || ee;
        return this._createDepthStencilCubeTexture(je, Qe)
      }
      return this._createDepthStencilTexture(ee, Qe, je)
    });
    je(44460), je(44497);
    let ge = !1;
    ge || (ge = !0, Me.ThinEngine.prototype.enableScissor = function(ee, Qe, je, le) {
      const Me = this._gl;
      Me.enable(Me.SCISSOR_TEST), Me.scissor(ee, Qe, je, le)
    }, Me.ThinEngine.prototype.disableScissor = function() {
      const ee = this._gl;
      ee.disable(ee.SCISSOR_TEST)
    })
  },
  44261: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ve
    });
    var le = je(44266),
      Me = je(40933),
      ae = je(44273),
      Re = je(44334);
    class ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new Ye(ee)
      }
      sampleFrame() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.d.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const Qe = ee - this._lastFrameTimeMs;
            this._rollingFrameTime.add(Qe)
          }
          this._lastFrameTimeMs = ee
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
        const ee = this._rollingFrameTime.history(0);
        return 0 === ee ? 0 : 1e3 / ee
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
    class Ye {
      constructor(ee) {
        this._samples = new Array(ee), this.reset()
      }
      add(ee) {
        let Qe;
        if (this.isSaturated()) {
          const ee = this._samples[this._pos];
          Qe = ee - this.average, this.average -= Qe / (this._sampleCount - 1), this._m2 -= Qe * (ee - this.average)
        } else this._sampleCount++;
        Qe = ee - this.average, this.average += Qe / this._sampleCount, this._m2 += Qe * (ee - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ee, this._pos++, this._pos %= this._samples.length
      }
      history(ee) {
        if (ee >= this._sampleCount || ee >= this._samples.length) return 0;
        const Qe = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(Qe - ee)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(ee) {
        const Qe = this._samples.length;
        return (ee % Qe + Qe) % Qe
      }
    }
    var re = je(44353),
      oe = je(42668),
      Ke = je(44365),
      ie = je(44325),
      Ae = je(44295);

    function we(ee) {
      const Qe = function(ee) {
        if (!(0, Ae.e)() || !document.body) return null;
        const Qe = document.createElement("span");
        Qe.textContent = "Hg", Qe.style.font = ee;
        const je = document.createElement("div");
        je.style.display = "inline-block", je.style.width = "1px", je.style.height = "0px", je.style.verticalAlign = "bottom";
        const le = document.createElement("div");
        let Me, ae;
        le.style.whiteSpace = "nowrap", le.appendChild(Qe), le.appendChild(je), document.body.appendChild(le);
        try {
          ae = je.getBoundingClientRect().top - Qe.getBoundingClientRect().top, je.style.verticalAlign = "baseline", Me = je.getBoundingClientRect().top - Qe.getBoundingClientRect().top
        } finally {
          document.body.removeChild(le)
        }
        const Re = {
          ascent: Me,
          height: ae,
          descent: ae - Me
        };
        return fe(Re) ? Re : null
      }(ee);
      if (Qe) return Qe;
      const je = function(ee) {
        let Qe = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? Qe = new OffscreenCanvas(64, 64) : (0, Ae.e)() && "function" === typeof document.createElement && (Qe = document.createElement("canvas"), Qe.width = 64, Qe.height = 64);
          const je = Qe?.getContext("2d");
          if (!je) return null;
          je.font = ee;
          const le = je.measureText("Hg"),
            Me = Number(le.actualBoundingBoxAscent ?? le.fontBoundingBoxAscent),
            ae = Number(le.actualBoundingBoxDescent ?? le.fontBoundingBoxDescent),
            Re = {
              ascent: Me,
              height: Me + ae,
              descent: ae
            };
          return fe(Re) ? Re : null
        } catch {
          return null
        } finally {
          const ee = Qe;
          "function" === typeof ee?.dispose && ee.dispose()
        }
      }(ee);
      return je || function(ee) {
        const Qe = Math.max(1, function(ee) {
            const Qe = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(ee || ""));
            return Qe ? Number(Qe[1]) : 16
          }(ee)),
          je = .8 * Qe,
          le = .2 * Qe;
        return {
          ascent: je,
          height: je + le,
          descent: le
        }
      }(ee)
    }

    function fe(ee) {
      return Number.isFinite(ee.ascent) && Number.isFinite(ee.height) && Number.isFinite(ee.descent) && ee.height > 0
    }

    function Ne(ee) {
      if (ee.requestPointerLock) {
        const Qe = ee.requestPointerLock();
        Qe instanceof Promise ? Qe.then((() => {
          ee.focus()
        })).catch((() => {})) : ee.focus()
      }
    }
    var Pe = je(44372),
      me = je(44319),
      pe = je(44375),
      ce = je(44378);
    class ve extends ae.ThinEngine {
      static get NpmPackage() {
        return ie.c.NpmPackage
      }
      static get Version() {
        return ie.c.Version
      }
      static get Instances() {
        return Me.b.Instances
      }
      static get LastCreatedEngine() {
        return Me.b.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return Me.b.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(ee) {
        return ie.c.DefaultLoadingScreenFactory(ee)
      }
      get _supportsHardwareTextureRescaling() {
        return !!ve._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, pe.c)(), (0, ce.c)(), super(ee, Qe, je, le), this._performanceMonitor = new ne, this._drawCalls = new Pe.b, ee && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(ee) {
        super._sharedInit(ee),
          function(ee, Qe, je) {
            ee._onCanvasFocus = () => {
              ee.onCanvasFocusObservable.notifyObservers(ee)
            }, ee._onCanvasBlur = () => {
              ee.onCanvasBlurObservable.notifyObservers(ee)
            }, ee._onCanvasContextMenu = Qe => {
              ee.disableContextMenu && Qe.preventDefault()
            }, Qe.addEventListener("focus", ee._onCanvasFocus), Qe.addEventListener("blur", ee._onCanvasBlur), Qe.addEventListener("contextmenu", ee._onCanvasContextMenu), ee._onBlur = () => {
              ee.disablePerformanceMonitorInBackground && ee.performanceMonitor.disable(), ee._windowIsBackground = !0
            }, ee._onFocus = () => {
              ee.disablePerformanceMonitorInBackground && ee.performanceMonitor.enable(), ee._windowIsBackground = !1
            }, ee._onCanvasPointerOut = je => {
              document.elementFromPoint(je.clientX, je.clientY) !== Qe && ee.onCanvasPointerOutObservable.notifyObservers(je)
            };
            const le = ee.getHostWindow();
            le && "function" === typeof le.addEventListener && (le.addEventListener("blur", ee._onBlur), le.addEventListener("focus", ee._onFocus)), Qe.addEventListener("pointerout", ee._onCanvasPointerOut), je.doNotHandleTouchAction || function(ee) {
              ee && ee.setAttribute && (ee.setAttribute("touch-action", "none"), ee.style.touchAction = "none", ee.style.webkitTapHighlightColor = "transparent")
            }(Qe), !ie.c.audioEngine && je.audioEngine && ie.c.AudioEngineFactory && (ie.c.audioEngine = ie.c.AudioEngineFactory(ee.getRenderingCanvas(), ee.getAudioContext(), ee.getAudioDestination())), (0, Ae.e)() && (ee._onFullscreenChange = () => {
              ee.isFullscreen = !!document.fullscreenElement, ee.isFullscreen && ee._pointerLockRequested && Qe && Ne(Qe)
            }, document.addEventListener("fullscreenchange", ee._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", ee._onFullscreenChange, !1), ee._onPointerLockChange = () => {
              ee.isPointerLock = document.pointerLockElement === Qe
            }, document.addEventListener("pointerlockchange", ee._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ee._onPointerLockChange, !1)), ee.enableOfflineSupport = void 0 !== ie.c.OfflineProviderFactory, ee._deterministicLockstep = !!je.deterministicLockstep, ee._lockstepMaxSteps = je.lockstepMaxSteps || 0, ee._timeStep = je.timeStep || 1 / 60
          }(this, ee, this._creationOptions)
      }
      resizeImageBitmap(ee, Qe, je) {
        return function(ee, Qe, je, le) {
          const Me = ee.createCanvas(je, le).getContext("2d");
          if (!Me) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return Me.drawImage(Qe, 0, 0), Me.getImageData(0, 0, je, le).data
        }(this, ee, Qe, je)
      }
      async _createImageBitmapFromSource(ee, Qe) {
        return await async function(ee, Qe, je) {
          return await new Promise(((le, Me) => {
            const ae = new Image;
            ae.onload = () => {
              ae.decode().then((() => {
                ee.createImageBitmap(ae, je).then((ee => {
                  le(ee)
                }))
              }))
            }, ae.onerror = () => {
              Me(`Error loading image ${ae.src}`)
            }, ae.src = Qe
          }))
        }(this, ee, Qe)
      }
      switchFullscreen(ee) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(ee)
      }
      enterFullscreen(ee) {
        this.isFullscreen || (this._pointerLockRequested = ee, this._renderingCanvas && function(ee) {
          const Qe = ee.requestFullscreen || ee.webkitRequestFullscreen;
          Qe && Qe.call(ee)
        }(this._renderingCanvas))
      }
      exitFullscreen() {
        this.isFullscreen && function() {
          const ee = document;
          document.exitFullscreen ? document.exitFullscreen() : ee.webkitCancelFullScreen && ee.webkitCancelFullScreen()
        }()
      }
      setDitheringState(ee) {
        ee ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
      }
      setRasterizerState(ee) {
        ee ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
      }
      setDirectViewport(ee, Qe, je, le) {
        const Me = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(ee, Qe, je, le), Me
      }
      scissorClear(ee, Qe, je, le, Me) {
        this.enableScissor(ee, Qe, je, le), this.clear(Me, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(ee) {
        const Qe = this._gl.getAttachedShaders(ee);
        return Qe ? this._gl.getShaderSource(Qe[0]) : null
      }
      getFragmentShaderSource(ee) {
        const Qe = this._gl.getAttachedShaders(ee);
        return Qe ? this._gl.getShaderSource(Qe[1]) : null
      }
      set framebufferDimensionsObject(ee) {
        this._framebufferDimensionsObject = ee, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
      }
      _rebuildBuffers() {
        for (const ee of this.scenes) ee.resetCachedMaterial(), ee._rebuildGeometries();
        for (const ee of this._virtualScenes) ee.resetCachedMaterial(), ee._rebuildGeometries();
        super._rebuildBuffers()
      }
      getFontOffset(ee) {
        return we(ee)
      }
      enterPointerlock() {
        this._renderingCanvas && Ne(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      eT() {
        this._measureFps(), super.eT()
      }
      _deletePipelineContext(ee) {
        const Qe = ee;
        Qe && Qe.program && Qe.transformFeedback && (this.deleteTransformFeedback(Qe.transformFeedback), Qe.transformFeedback = null), super._deletePipelineContext(ee)
      }
      createShaderProgram(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        Me = Me || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const Re = super.createShaderProgram(ee, Qe, je, le, Me, ae);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), Re
      }
      _createShaderProgram(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const ae = le.createProgram();
        if (ee.program = ae, !ae) throw new Error("Unable to create program");
        if (le.attachShader(ae, Qe), le.attachShader(ae, je), this.Lf > 1 && Me) {
          const Qe = this.createTransformFeedback();
          this.bindTransformFeedback(Qe), this.setTranformFeedbackVaryings(ae, Me), ee.transformFeedback = Qe
        }
        return le.linkProgram(ae), this.Lf > 1 && Me && this.bindTransformFeedback(null), ee.context = le, ee.vertexShader = Qe, ee.fragmentShader = je, ee.isParallelCompiled || this._finalizePipelineContext(ee), ae
      }
      _releaseTexture(ee) {
        super._releaseTexture(ee)
      }
      _releaseRenderTargetWrapper(ee) {
        super._releaseRenderTargetWrapper(ee);
        for (const Qe of this.scenes) {
          for (const je of Qe.postProcesses) je._outputTexture === ee && (je._outputTexture = null);
          for (const je of Qe.cameras)
            for (const Qe of je._postProcesses) Qe && Qe._outputTexture === ee && (Qe._outputTexture = null)
        }
      }
      _rescaleTexture(ee, Qe, je, le, Me) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const ae = this.createRenderTargetTexture({
          width: Qe.width,
          height: Qe.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && ve._RescalePostProcessFactory && (this._rescalePostProcess = ve._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const Re = () => {
              this._rescalePostProcess.onApply = function(Qe) {
                Qe._bindTexture("textureSampler", ee)
              };
              let Re = je;
              Re || (Re = this.scenes[this.scenes.length - 1]), Re.postProcessManager.directRender([this._rescalePostProcess], ae, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, Qe, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, le, 0, 0, Qe.width, Qe.height, 0), this.unBindFramebuffer(ae), ae.dispose(), Me && Me()
            },
            ne = this._rescalePostProcess.getEffect();
          ne ? ne.executeWhenCompiled(Re) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((ee => {
            ee.executeWhenCompiled(Re)
          }))
        }
      }
      wrapWebGLTexture(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Re = new Ke.c(ee, this._gl),
          ne = new le.c(this, 15, !0);
        return ne._hardwareTexture = Re, ne.baseWidth = Me, ne.baseHeight = ae, ne.width = Me, ne.height = ae, ne.isReady = !0, ne.useMipMaps = Qe, this.updateTextureSamplingMode(je, ne), ne
      }
      updateWrappedWebGLTexture(ee, Qe) {
        if (15 !== ee.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const le of this._renderTargetWrapperCache)
          if (le.textures?.includes(ee)) {
            if (le.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (le._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } ee._hardwareTexture = new Ke.c(Qe, this._gl), ee.isReady = !0, ee._cachedCoordinatesMode = null, ee._cachedWrapU = null, ee._cachedWrapV = null, ee._cachedWrapR = null, ee._cachedAnisotropicFilteringLevel = null;
        for (const le in this._boundTexturesCache) this._boundTexturesCache[le] === ee && (this._boundTexturesCache[le] = null);
        this.updateTextureSamplingMode(ee.samplingMode, ee);
        const je = this._gl;
        for (const le of this._renderTargetWrapperCache) {
          if (le.texture !== ee) continue;
          const Me = le,
            ae = le.samples,
            Re = ae > 1;
          Me._framebuffer && je.deleteFramebuffer(Me._framebuffer), !Re && Me._depthStencilBuffer && (je.deleteRenderbuffer(Me._depthStencilBuffer), Me._depthStencilBuffer = null);
          const ne = this._currentFramebuffer,
            Ye = je.createFramebuffer();
          this._bindUnboundFramebuffer(Ye), je.framebufferTexture2D(je.FRAMEBUFFER, je.COLOR_ATTACHMENT0, je.TEXTURE_2D, Qe, 0), Re || (Me._depthStencilBuffer = this._setupFramebufferDepthAttachments(le._generateStencilBuffer, le._generateDepthBuffer, le.width, le.height)), this._bindUnboundFramebuffer(ne), Me._framebuffer = Ye, Re && (le._samples = 1, this.updateRenderTargetTextureSampleCount(Me, ae))
        }
      }
      _uploadImageToTexture(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Me = this._gl,
          ae = this._getWebGLTextureType(ee.type),
          Re = this._getInternalFormat(ee.format),
          ne = this._getRGBABufferInternalSizedFormat(ee.type, Re),
          Ye = ee.isCube ? Me.TEXTURE_CUBE_MAP : Me.TEXTURE_2D;
        this._bindTextureDirectly(Ye, ee, !0), this._unpackFlipY(ee.invertY);
        let re = Me.TEXTURE_2D;
        ee.isCube && (re = Me.TEXTURE_CUBE_MAP_POSITIVE_X + je), Me.texImage2D(re, le, ne, Re, ae, Qe), this._bindTextureDirectly(Ye, null, !0)
      }
      updateTextureComparisonFunction(ee, Qe) {
        if (1 === this.Lf) return void oe.d.Error("WebGL 1 does not support texture comparison.");
        const je = this._gl;
        ee.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ee, !0), 0 === Qe ? (je.texParameteri(je.TEXTURE_CUBE_MAP, je.TEXTURE_COMPARE_FUNC, 515), je.texParameteri(je.TEXTURE_CUBE_MAP, je.TEXTURE_COMPARE_MODE, je.NONE)) : (je.texParameteri(je.TEXTURE_CUBE_MAP, je.TEXTURE_COMPARE_FUNC, Qe), je.texParameteri(je.TEXTURE_CUBE_MAP, je.TEXTURE_COMPARE_MODE, je.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, ee, !0), 0 === Qe ? (je.texParameteri(je.TEXTURE_2D, je.TEXTURE_COMPARE_FUNC, 515), je.texParameteri(je.TEXTURE_2D, je.TEXTURE_COMPARE_MODE, je.NONE)) : (je.texParameteri(je.TEXTURE_2D, je.TEXTURE_COMPARE_FUNC, Qe), je.texParameteri(je.TEXTURE_2D, je.TEXTURE_COMPARE_MODE, je.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), ee._comparisonFunction = Qe
      }
      createInstancesBuffer(ee) {
        const Qe = this._gl.createBuffer();
        if (!Qe) throw new Error("Unable to create instance buffer");
        const je = new re.c(Qe);
        return je.capacity = ee, this.bindArrayBuffer(je), this._gl.bufferData(this._gl.ARRAY_BUFFER, ee, this._gl.DYNAMIC_DRAW), je.references = 1, je
      }
      deleteInstancesBuffer(ee) {
        this._gl.deleteBuffer(ee)
      }
      async _clientWaitAsync(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const le = this._gl;
        return await new Promise(((Me, ae) => {
          (0, me.h)((() => {
            const je = le.clientWaitSync(ee, Qe, 0);
            if (je == le.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return je != le.TIMEOUT_EXPIRED
          }), Me, ae, je)
        }))
      }
      _readPixelsAsync(ee, Qe, je, le, Me, ae, Re) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const ne = this._gl,
          Ye = ne.createBuffer();
        ne.bindBuffer(ne.PIXEL_PACK_BUFFER, Ye), ne.bufferData(ne.PIXEL_PACK_BUFFER, Re.byteLength, ne.STREAM_READ), ne.readPixels(ee, Qe, je, le, Me, ae, 0), ne.bindBuffer(ne.PIXEL_PACK_BUFFER, null);
        const re = ne.fenceSync(ne.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return re ? (ne.flush(), this._clientWaitAsync(re, 0, 10).then((() => (ne.deleteSync(re), ne.bindBuffer(ne.PIXEL_PACK_BUFFER, Ye), ne.getBufferSubData(ne.PIXEL_PACK_BUFFER, 0, Re), ne.bindBuffer(ne.PIXEL_PACK_BUFFER, null), ne.deleteBuffer(Ye), Re)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(ee, Qe) {
            1 === Me.b.Instances.length && ie.c.audioEngine && (ie.c.audioEngine.dispose(), ie.c.audioEngine = null);
            const je = ee.getHostWindow();
            je && "function" === typeof je.removeEventListener && (je.removeEventListener("blur", ee._onBlur), je.removeEventListener("focus", ee._onFocus)), Qe && (Qe.removeEventListener("focus", ee._onCanvasFocus), Qe.removeEventListener("blur", ee._onCanvasBlur), Qe.removeEventListener("pointerout", ee._onCanvasPointerOut), Qe.removeEventListener("contextmenu", ee._onCanvasContextMenu)), (0, Ae.e)() && (document.removeEventListener("fullscreenchange", ee._onFullscreenChange), document.removeEventListener("mozfullscreenchange", ee._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", ee._onFullscreenChange), document.removeEventListener("msfullscreenchange", ee._onFullscreenChange), document.removeEventListener("pointerlockchange", ee._onPointerLockChange), document.removeEventListener("mspointerlockchange", ee._onPointerLockChange), document.removeEventListener("mozpointerlockchange", ee._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", ee._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    ve.ALPHA_DISABLE = 0, ve.ALPHA_ADD = 1, ve.ALPHA_COMBINE = 2, ve.ALPHA_SUBTRACT = 3, ve.ALPHA_MULTIPLY = 4, ve.ALPHA_MAXIMIZED = 5, ve.ALPHA_ONEONE = 6, ve.ALPHA_PREMULTIPLIED = 7, ve.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, ve.ALPHA_INTERPOLATE = 9, ve.ALPHA_SCREENMODE = 10, ve.DELAYLOADSTATE_NONE = 0, ve.DELAYLOADSTATE_LOADED = 1, ve.DELAYLOADSTATE_LOADING = 2, ve.DELAYLOADSTATE_NOTLOADED = 4, ve.NEVER = 512, ve.ALWAYS = 519, ve.LESS = 513, ve.EQUAL = 514, ve.LEQUAL = 515, ve.GREATER = 516, ve.GEQUAL = 518, ve.NOTEQUAL = 517, ve.KEEP = 7680, ve.REPLACE = 7681, ve.INCR = 7682, ve.DECR = 7683, ve.INVERT = 5386, ve.INCR_WRAP = 34055, ve.DECR_WRAP = 34056, ve.TEXTURE_CLAMP_ADDRESSMODE = 0, ve.TEXTURE_WRAP_ADDRESSMODE = 1, ve.TEXTURE_MIRROR_ADDRESSMODE = 2, ve.TEXTUREFORMAT_ALPHA = 0, ve.TEXTUREFORMAT_LUMINANCE = 1, ve.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, ve.TEXTUREFORMAT_RGB = 4, ve.TEXTUREFORMAT_RGBA = 5, ve.TEXTUREFORMAT_RED = 6, ve.TEXTUREFORMAT_R = 6, ve.TEXTUREFORMAT_R16_UNORM = 33322, ve.TEXTUREFORMAT_RG16_UNORM = 33324, ve.TEXTUREFORMAT_RGB16_UNORM = 32852, ve.TEXTUREFORMAT_RGBA16_UNORM = 32859, ve.TEXTUREFORMAT_R16_SNORM = 36760, ve.TEXTUREFORMAT_RG16_SNORM = 36761, ve.TEXTUREFORMAT_RGB16_SNORM = 36762, ve.TEXTUREFORMAT_RGBA16_SNORM = 36763, ve.TEXTUREFORMAT_RG = 7, ve.TEXTUREFORMAT_RED_INTEGER = 8, ve.TEXTUREFORMAT_R_INTEGER = 8, ve.TEXTUREFORMAT_RG_INTEGER = 9, ve.TEXTUREFORMAT_RGB_INTEGER = 10, ve.TEXTUREFORMAT_RGBA_INTEGER = 11, ve.TEXTURETYPE_UNSIGNED_BYTE = 0, ve.TEXTURETYPE_UNSIGNED_INT = 0, ve.TEXTURETYPE_FLOAT = 1, ve.TEXTURETYPE_HALF_FLOAT = 2, ve.TEXTURETYPE_BYTE = 3, ve.TEXTURETYPE_SHORT = 4, ve.TEXTURETYPE_UNSIGNED_SHORT = 5, ve.TEXTURETYPE_INT = 6, ve.TEXTURETYPE_UNSIGNED_INTEGER = 7, ve.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, ve.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, ve.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, ve.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, ve.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, ve.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, ve.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, ve.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, ve.TEXTURE_NEAREST_SAMPLINGMODE = 1, ve.TEXTURE_BILINEAR_SAMPLINGMODE = 2, ve.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, ve.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, ve.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, ve.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, ve.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, ve.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, ve.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, ve.TEXTURE_NEAREST_LINEAR = 7, ve.TEXTURE_NEAREST_NEAREST = 1, ve.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, ve.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, ve.TEXTURE_LINEAR_LINEAR = 2, ve.TEXTURE_LINEAR_NEAREST = 12, ve.TEXTURE_EXPLICIT_MODE = 0, ve.TEXTURE_SPHERICAL_MODE = 1, ve.TEXTURE_PLANAR_MODE = 2, ve.TEXTURE_CUBIC_MODE = 3, ve.TEXTURE_PROJECTION_MODE = 4, ve.TEXTURE_SKYBOX_MODE = 5, ve.TEXTURE_INVCUBIC_MODE = 6, ve.TEXTURE_EQUIRECTANGULAR_MODE = 7, ve.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, ve.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, ve.SCALEMODE_FLOOR = 1, ve.SCALEMODE_NEAREST = 2, ve.SCALEMODE_CEILING = 3
  },
  44400: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(44369);
    class Me {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(ee) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ee, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, ee && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, le.e)(ee.format))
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
      getBaseArrayLayer(ee) {
        if (!this._textures) return -1;
        const Qe = this._textures[ee],
          je = this._layerIndices?.[ee] ?? 0,
          le = this._faceIndices?.[ee] ?? 0;
        return Qe.isCube ? 6 * je + le : Qe.is3D ? 0 : je
      }
      get samples() {
        return this._samples
      }
      setSamples(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === ee && !je) return ee;
        const le = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, ee, Qe) : this._engine.updateRenderTargetTextureSampleCount(this, ee);
        return this._samples = ee, le
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(ee, Qe, je, le, Me) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = ee, this._isCube = Qe, this._size = je, this._engine = le, this._depthStencilTexture = null, this.label = Me
      }
      setTextures(ee) {
        Array.isArray(ee) ? this._textures = ee : this._textures = ee ? [ee] : null
      }
      setTexture(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[Qe] !== ee && (this._textures[Qe] && je && this._textures[Qe].dispose(), this._textures[Qe] = ee)
      }
      setLayerAndFaceIndices(ee, Qe) {
        this._layerIndices = ee, this._faceIndices = Qe
      }
      setLayerAndFaceIndex() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Qe && Qe >= 0 && (this._layerIndices[ee] = Qe), void 0 !== je && je >= 0 && (this._faceIndices[ee] = je)
      }
      createDepthStencilTexture() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          ae = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = je, this._depthStencilTextureLabel = ae, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: Qe,
          comparisonFunction: ee,
          generateStencil: je,
          isCube: this._isCube,
          samples: le,
          depthTextureFormat: Me,
          label: ae
        }, this), this._depthStencilTexture
      }
      _shareDepth(ee) {
        this.shareDepth(ee)
      }
      shareDepth(ee) {
        this._depthStencilTexture && (ee._depthStencilTexture && ee._depthStencilTexture.dispose(), ee._depthStencilTexture = this._depthStencilTexture, ee._depthStencilTextureWithStencil = this._depthStencilTextureWithStencil, this._depthStencilTexture.incrementReferences())
      }
      _swapAndDie(ee) {
        this.texture && this.texture._swapAndDie(ee), this._textures = null, this.dispose(!0)
      }
      _cloneRenderTargetWrapper() {
        let ee = null;
        if (this._isMulti) {
          const Qe = this.textures;
          if (Qe && Qe.length > 0) {
            let je = !1,
              le = Qe.length,
              Me = -1;
            const ae = Qe[Qe.length - 1]._source;
            14 !== ae && 12 !== ae || (je = !0, Me = Qe[Qe.length - 1].format, le--);
            const Re = [],
              ne = [],
              Ye = [],
              re = [],
              oe = [],
              Ke = [],
              ie = [],
              Ae = {};
            for (let ee = 0; ee < le; ++ee) {
              const je = Qe[ee];
              Re.push(je.samplingMode), ne.push(je.type), Ye.push(je.format);
              void 0 !== Ae[je.uniqueId] ? (re.push(-1), ie.push(0)) : (Ae[je.uniqueId] = ee, je.is2DArray ? (re.push(35866), ie.push(je.depth)) : je.isCube ? (re.push(34067), ie.push(0)) : je.is3D ? (re.push(32879), ie.push(je.depth)) : (re.push(3553), ie.push(0))), this._faceIndices && oe.push(this._faceIndices[ee] ?? 0), this._layerIndices && Ke.push(this._layerIndices[ee] ?? 0)
            }
            const we = {
                samplingModes: Re,
                generateMipMaps: Qe[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: je,
                depthTextureFormat: Me,
                types: ne,
                formats: Ye,
                Loe: le,
                targetTypes: re,
                faceIndex: oe,
                layerIndex: Ke,
                layerCounts: ie,
                label: this.label
              },
              fe = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            ee = this._engine.createMultipleRenderTarget(fe, we);
            for (let Ne = 0; Ne < le; ++Ne) {
              if (-1 !== re[Ne]) continue;
              const je = Ae[Qe[Ne].uniqueId];
              ee.setTexture(ee.textures[je], Ne)
            }
          }
        } else {
          const Qe = {};
          if (Qe.generateDepthBuffer = this._generateDepthBuffer, Qe.generateMipMaps = this.texture?.generateMipMaps ?? !1, Qe.generateStencilBuffer = this._generateStencilBuffer, Qe.samplingMode = this.texture?.samplingMode, Qe.type = this.texture?.type, Qe.format = this.texture?.format, Qe.noColorAttachment = !this._textures, Qe.label = this.label, this.isCube) ee = this._engine.createRenderTargetCubeTexture(this.width, Qe);
          else {
            const je = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            ee = this._engine.createRenderTargetTexture(je, Qe)
          }
          ee.texture && (ee.texture.isReady = !0)
        }
        return ee
      }
      _swapRenderTargetWrapper(ee) {
        if (this._textures && ee._textures)
          for (let Qe = 0; Qe < this._textures.length; ++Qe) this._textures[Qe]._swapAndDie(ee._textures[Qe], !1), ee._textures[Qe].isReady = !0;
        this._depthStencilTexture && ee._depthStencilTexture && (this._depthStencilTexture._swapAndDie(ee._depthStencilTexture), ee._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const ee = this._cloneRenderTargetWrapper();
        if (ee) {
          if (this._depthStencilTexture) {
            const Qe = this._depthStencilTexture.samplingMode,
              je = this._depthStencilTexture.format,
              le = 2 === Qe || 3 === Qe || 11 === Qe;
            ee.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, le, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, je, this._depthStencilTextureLabel)
          }
          this.samples > 1 && ee.setSamples(this.samples), ee._swapRenderTargetWrapper(this), ee.dispose()
        }
      }
      releaseTextures() {
        if (this._textures)
          for (let ee = 0; ee < this._textures.length; ++ee) this._textures[ee].dispose();
        this._textures = null
      }
      dispose() {
        arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
      }
    }
  },
  44862: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {
      static get ForceFullSceneLoadingForIncremental() {
        return le._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(ee) {
        le._ForceFullSceneLoadingForIncremental = ee
      }
      static get ShowLoadingScreen() {
        return le._ShowLoadingScreen
      }
      static set ShowLoadingScreen(ee) {
        le._ShowLoadingScreen = ee
      }
      static get loggingLevel() {
        return le._LoggingLevel
      }
      static set loggingLevel(ee) {
        le._LoggingLevel = ee
      }
      static get CleanBoneMatrixWeights() {
        return le._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(ee) {
        le._CleanBoneMatrixWeights = ee
      }
    }
    le._ForceFullSceneLoadingForIncremental = !1, le._ShowLoadingScreen = !0, le._CleanBoneMatrixWeights = !1, le._LoggingLevel = 0
  },
  44499: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re
    });
    var le = je(42668);
    const Me = new Map;

    function ae(ee, Qe) {
      (function(ee) {
        return Me.delete(ee)
      })(ee) && le.d.Warn(`Extension with the name '${ee}' already exists`), Me.set(ee, Qe)
    }

    function Re(ee, Qe) {
      "image/ktx" !== Qe && "image/ktx2" !== Qe || (ee = ".ktx"), Me.has(ee) || (ee.endsWith(".ies") && ae(".ies", (async () => await je.e(671).then((() => je(57581))).then((ee => new ee._IESTextureLoader)))), ee.endsWith(".dds") && ae(".dds", (async () => await je.e(669).then((() => je(57584))).then((ee => new ee._DDSTextureLoader)))), ee.endsWith(".basis") && ae(".basis", (async () => await je.e(672).then((() => je(57590))).then((ee => new ee._BasisTextureLoader)))), ee.endsWith(".env") && ae(".env", (async () => await Promise.all([je.e(673), je.e(670)]).then((() => je(57598))).then((ee => new ee._ENVTextureLoader)))), ee.endsWith(".hdr") && ae(".hdr", (async () => await je.e(674).then((() => je(57645))).then((ee => new ee._HDRTextureLoader)))), (ee.endsWith(".ktx") || ee.endsWith(".ktx2")) && (ae(".ktx", (async () => await je.e(675).then((() => je(57654))).then((ee => new ee._KTXTextureLoader)))), ae(".ktx2", (async () => await je.e(675).then((() => je(57654))).then((ee => new ee._KTXTextureLoader))))), ee.endsWith(".tga") && ae(".tga", (async () => await je.e(676).then((() => je(57665))).then((ee => new ee._TGATextureLoader)))), ee.endsWith(".exr") && ae(".exr", (async () => await je.e(677).then((() => je(57669))).then((ee => new ee._ExrTextureLoader)))));
      const le = Me.get(ee);
      return le ? Promise.resolve(le(Qe)) : null
    }
  },
  44886: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      g: () => re
    });
    var le = je(44709),
      Me = je(44447),
      ae = je(40959);
    class Re extends le.b {
      get ole() {
        return this._subMaterials
      }
      set ole(ee) {
        this._subMaterials = ee, this._hookArray(ee)
      }
      getChildren() {
        return this.ole
      }
      constructor(ee, Qe) {
        super(ee, Qe, !0), this._waitingSubMaterialsUniqueIds = [], this.yE().addMultiMaterial(this), this.ole = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(ee) {
        var Qe = this;
        const je = ee.push;
        ee.push = function() {
          for (var le = arguments.length, Me = new Array(le), ae = 0; ae < le; ae++) Me[ae] = arguments[ae];
          const Re = je.apply(ee, Me);
          return Qe._markAllSubMeshesAsTexturesDirty(), Re
        };
        const le = ee.splice;
        ee.splice = (Qe, je) => {
          const Me = le.call(ee, Qe, je ?? ee.length);
          return this._markAllSubMeshesAsTexturesDirty(), Me
        }
      }
      getSubMaterial(ee) {
        return ee < 0 || ee >= this.ole.length ? this.yE().defaultMaterial : this.ole[ee]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.ole.map((ee => ee ? ee.getActiveTextures() : [])))
      }
      hasTexture(ee) {
        if (super.hasTexture(ee)) return !0;
        for (let Qe = 0; Qe < this.ole.length; Qe++)
          if (this.ole[Qe]?.hasTexture(ee)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(ee, Qe, je) {
        for (let le = 0; le < this.ole.length; le++) {
          const Me = this.ole[le];
          if (Me) {
            if (Me._storeEffectOnSubMeshes) {
              if (!Me.isReadyForSubMesh(ee, Qe, je)) return !1;
              continue
            }
            if (!Me.isReady(ee)) return !1
          }
        }
        return !0
      }
      clone(ee, Qe) {
        const je = new Re(ee, this.yE());
        for (let le = 0; le < this.ole.length; le++) {
          let Me;
          const ae = this.ole[le];
          Me = Qe && ae ? ae.clone(ee + "-" + ae.name) : this.ole[le], je.ole.push(Me)
        }
        return je
      }
      serialize() {
        const ee = {};
        ee.name = this.name, ee.id = this.id, ee.uniqueId = this.uniqueId, Me.c && (ee.tags = Me.c.GetTags(this)), ee.materialsUniqueIds = [], ee.materials = [];
        for (let Qe = 0; Qe < this.ole.length; Qe++) {
          const je = this.ole[Qe];
          je ? (ee.materialsUniqueIds.push(je.uniqueId), ee.materials.push(je.id)) : (ee.materialsUniqueIds.push(null), ee.materials.push(null))
        }
        return ee
      }
      dispose(ee, Qe, je) {
        const le = this.yE();
        if (!le) return;
        if (je)
          for (let ae = 0; ae < this.ole.length; ae++) {
            const je = this.ole[ae];
            je && je.dispose(ee, Qe)
          }
        const Me = le.multiMaterials.indexOf(this);
        Me >= 0 && le.multiMaterials.splice(Me, 1), super.dispose(ee, Qe)
      }
    }
    let ne = !1;

    function Ye(ee, Qe) {
      const je = new Re(ee.name, Qe);
      if (je.id = ee.id, je._loadedUniqueId = ee.uniqueId, Me.c && Me.c.AddTagsTo(je, ee.tags), ee.materialsUniqueIds) je._waitingSubMaterialsUniqueIds = ee.materialsUniqueIds;
      else
        for (const le of ee.materials) je.ole.push(Qe.getLastMaterialById(le));
      return je
    }

    function re() {
      ne || (ne = !0, Re.ParseMultiMaterial = Ye, (0, ae.e)("BABYLON.MultiMaterial", Re))
    }
  },
  44651: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le, Me, ae = je(40916);
    ! function(ee) {
      ee[ee.LOCAL = 0] = "LOCAL", ee[ee.WORLD = 1] = "WORLD", ee[ee.BONE = 2] = "BONE"
    }(le || (le = {}));
    class Re {}
    Re.X = new ae.q(1, 0, 0), Re.Y = new ae.q(0, 1, 0), Re.Z = new ae.q(0, 0, 1),
      function(ee) {
        ee[ee.X = 0] = "X", ee[ee.Y = 1] = "Y", ee[ee.Z = 2] = "Z"
      }(Me || (Me = {}))
  },
  44404: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      e: () => re
    });
    var le = je(40916);
    const Me = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      ae = [() => 1, ee => ee.y, ee => ee.z, ee => ee.x, ee => ee.x * ee.y, ee => ee.y * ee.z, ee => 3 * ee.z * ee.z - 1, ee => ee.x * ee.z, ee => ee.x * ee.x - ee.y * ee.y],
      Re = (ee, Qe) => Me[ee] * ae[ee](Qe),
      ne = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class Ye {
      constructor() {
        this.preScaled = !1, this.l00 = le.q.Zero(), this.l1_1 = le.q.Zero(), this.l10 = le.q.Zero(), this.l11 = le.q.Zero(), this.l2_2 = le.q.Zero(), this.l2_1 = le.q.Zero(), this.l20 = le.q.Zero(), this.l21 = le.q.Zero(), this.l22 = le.q.Zero()
      }
      addLight(ee, Qe, je) {
        le.m.Qf[0].set(Qe.r, Qe.g, Qe.b);
        const Me = le.m.Qf[0],
          ae = le.m.Qf[1];
        Me.scaleToRef(je, ae), ae.scaleToRef(Re(0, ee), le.m.Qf[2]), this.l00.addInPlace(le.m.Qf[2]), ae.scaleToRef(Re(1, ee), le.m.Qf[2]), this.l1_1.addInPlace(le.m.Qf[2]), ae.scaleToRef(Re(2, ee), le.m.Qf[2]), this.l10.addInPlace(le.m.Qf[2]), ae.scaleToRef(Re(3, ee), le.m.Qf[2]), this.l11.addInPlace(le.m.Qf[2]), ae.scaleToRef(Re(4, ee), le.m.Qf[2]), this.l2_2.addInPlace(le.m.Qf[2]), ae.scaleToRef(Re(5, ee), le.m.Qf[2]), this.l2_1.addInPlace(le.m.Qf[2]), ae.scaleToRef(Re(6, ee), le.m.Qf[2]), this.l20.addInPlace(le.m.Qf[2]), ae.scaleToRef(Re(7, ee), le.m.Qf[2]), this.l21.addInPlace(le.m.Qf[2]), ae.scaleToRef(Re(8, ee), le.m.Qf[2]), this.l22.addInPlace(le.m.Qf[2])
      }
      scaleInPlace(ee) {
        this.l00.scaleInPlace(ee), this.l1_1.scaleInPlace(ee), this.l10.scaleInPlace(ee), this.l11.scaleInPlace(ee), this.l2_2.scaleInPlace(ee), this.l2_1.scaleInPlace(ee), this.l20.scaleInPlace(ee), this.l21.scaleInPlace(ee), this.l22.scaleInPlace(ee)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(ne[0]), this.l1_1.scaleInPlace(ne[1]), this.l10.scaleInPlace(ne[2]), this.l11.scaleInPlace(ne[3]), this.l2_2.scaleInPlace(ne[4]), this.l2_1.scaleInPlace(ne[5]), this.l20.scaleInPlace(ne[6]), this.l21.scaleInPlace(ne[7]), this.l22.scaleInPlace(ne[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(Me[0]), this.l1_1.scaleInPlace(Me[1]), this.l10.scaleInPlace(Me[2]), this.l11.scaleInPlace(Me[3]), this.l2_2.scaleInPlace(Me[4]), this.l2_1.scaleInPlace(Me[5]), this.l20.scaleInPlace(Me[6]), this.l21.scaleInPlace(Me[7]), this.l22.scaleInPlace(Me[8])
      }
      updateFromArray(ee) {
        return le.q.FromArrayToRef(ee[0], 0, this.l00), le.q.FromArrayToRef(ee[1], 0, this.l1_1), le.q.FromArrayToRef(ee[2], 0, this.l10), le.q.FromArrayToRef(ee[3], 0, this.l11), le.q.FromArrayToRef(ee[4], 0, this.l2_2), le.q.FromArrayToRef(ee[5], 0, this.l2_1), le.q.FromArrayToRef(ee[6], 0, this.l20), le.q.FromArrayToRef(ee[7], 0, this.l21), le.q.FromArrayToRef(ee[8], 0, this.l22), this
      }
      updateFromFloatsArray(ee) {
        return le.q.FromFloatsToRef(ee[0], ee[1], ee[2], this.l00), le.q.FromFloatsToRef(ee[3], ee[4], ee[5], this.l1_1), le.q.FromFloatsToRef(ee[6], ee[7], ee[8], this.l10), le.q.FromFloatsToRef(ee[9], ee[10], ee[11], this.l11), le.q.FromFloatsToRef(ee[12], ee[13], ee[14], this.l2_2), le.q.FromFloatsToRef(ee[15], ee[16], ee[17], this.l2_1), le.q.FromFloatsToRef(ee[18], ee[19], ee[20], this.l20), le.q.FromFloatsToRef(ee[21], ee[22], ee[23], this.l21), le.q.FromFloatsToRef(ee[24], ee[25], ee[26], this.l22), this
      }
      static FromArray(ee) {
        return (new Ye).updateFromArray(ee)
      }
      static FromPolynomial(ee) {
        const Qe = new Ye;
        return Qe.l00 = ee.xx.scale(.376127).add(ee.yy.scale(.376127)).add(ee.zz.scale(.376126)), Qe.l1_1 = ee.y.scale(.977204), Qe.l10 = ee.z.scale(.977204), Qe.l11 = ee.x.scale(.977204), Qe.l2_2 = ee.xy.scale(1.16538), Qe.l2_1 = ee.yz.scale(1.16538), Qe.l20 = ee.zz.scale(1.34567).subtract(ee.xx.scale(.672834)).subtract(ee.yy.scale(.672834)), Qe.l21 = ee.zx.scale(1.16538), Qe.l22 = ee.xx.scale(1.16538).subtract(ee.yy.scale(1.16538)), Qe.l1_1.scaleInPlace(-1), Qe.l11.scaleInPlace(-1), Qe.l2_1.scaleInPlace(-1), Qe.l21.scaleInPlace(-1), Qe.scaleInPlace(Math.PI), Qe
      }
    }
    class re {
      constructor() {
        this.x = le.q.Zero(), this.y = le.q.Zero(), this.z = le.q.Zero(), this.xx = le.q.Zero(), this.yy = le.q.Zero(), this.zz = le.q.Zero(), this.xy = le.q.Zero(), this.yz = le.q.Zero(), this.zx = le.q.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = Ye.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(ee) {
        le.m.Qf[0].fle(ee.r, ee.g, ee.b);
        const Qe = le.m.Qf[0];
        this.xx.addInPlace(Qe), this.yy.addInPlace(Qe), this.zz.addInPlace(Qe)
      }
      scaleInPlace(ee) {
        this.x.scaleInPlace(ee), this.y.scaleInPlace(ee), this.z.scaleInPlace(ee), this.xx.scaleInPlace(ee), this.yy.scaleInPlace(ee), this.zz.scaleInPlace(ee), this.yz.scaleInPlace(ee), this.zx.scaleInPlace(ee), this.xy.scaleInPlace(ee)
      }
      updateFromHarmonics(ee) {
        return this._harmonics = ee, this.x.fC(ee.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.fC(ee.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.fC(ee.l10), this.z.scaleInPlace(1.02333), this.xx.fC(ee.l00), le.m.Qf[0].fC(ee.l20).scaleInPlace(.247708), le.m.Qf[1].fC(ee.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).Zre(le.m.Qf[0]).addInPlace(le.m.Qf[1]), this.yy.fC(ee.l00), this.yy.scaleInPlace(.886277).Zre(le.m.Qf[0]).Zre(le.m.Qf[1]), this.zz.fC(ee.l00), le.m.Qf[0].fC(ee.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(le.m.Qf[0]), this.yz.fC(ee.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.fC(ee.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.fC(ee.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(ee) {
        return (new re).updateFromHarmonics(ee)
      }
      static FromArray(ee) {
        const Qe = new re;
        return le.q.FromArrayToRef(ee[0], 0, Qe.x), le.q.FromArrayToRef(ee[1], 0, Qe.y), le.q.FromArrayToRef(ee[2], 0, Qe.z), le.q.FromArrayToRef(ee[3], 0, Qe.xx), le.q.FromArrayToRef(ee[4], 0, Qe.yy), le.q.FromArrayToRef(ee[5], 0, Qe.zz), le.q.FromArrayToRef(ee[6], 0, Qe.yz), le.q.FromArrayToRef(ee[7], 0, Qe.zx), le.q.FromArrayToRef(ee[8], 0, Qe.xy), Qe
      }
    }
  },
  44876: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Te,
      e: () => qe
    });
    var le = je(44416),
      Me = je(40942),
      ae = je(40916),
      Re = je(44558),
      ne = je(44852),
      Ye = je(44883),
      re = je(44554),
      oe = je(44725),
      Ke = je(44550);
    class ie {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new ae.q(0, 0, 0), this._diffPositionForCollisions = new ae.q(0, 0, 0), this._collisionResponse = !0
      }
    }
    var Ae, we, fe, Ne = je(44307),
      Pe = je(44495),
      me = je(44741),
      pe = je(41046),
      ce = je(40920),
      ve = je(44651),
      Se = je(42668),
      he = je(44419),
      Ge = je(44325),
      Fe = je(40959);

    function ge(ee, Qe) {
      return ee - Math.floor(ee / Qe) * Qe
    }

    function te(ee, Qe, je) {
      ee instanceof Float32Array ? ae.b.FromArrayToRef(ee, Qe, je) : je.fle((0, Pe.d)(ee[Qe]), (0, Pe.d)(ee[Qe + 1]), (0, Pe.d)(ee[Qe + 2]), (0, Pe.d)(ee[Qe + 3]), (0, Pe.d)(ee[Qe + 4]), (0, Pe.d)(ee[Qe + 5]), (0, Pe.d)(ee[Qe + 6]), (0, Pe.d)(ee[Qe + 7]), (0, Pe.d)(ee[Qe + 8]), (0, Pe.d)(ee[Qe + 9]), (0, Pe.d)(ee[Qe + 10]), (0, Pe.d)(ee[Qe + 11]), (0, Pe.d)(ee[Qe + 12]), (0, Pe.d)(ee[Qe + 13]), (0, Pe.d)(ee[Qe + 14]), (0, Pe.d)(ee[Qe + 15]))
    }

    function Be(ee, Qe, je, le, Me, ne, Ye, re, oe) {
      const Ke = je.texture,
        ie = Ke?.getInternalTexture(),
        Ae = ie?._bufferView;
      if (!(Ae instanceof Float32Array) && !(Ae instanceof Uint16Array)) return Se.d.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const we = Ke.getSize(),
        fe = function(ee, Qe) {
          const je = ee.y - ee.x + 1,
            le = Qe * ee.w / je,
            Me = le < 1 ? 0 : 1,
            ae = je - Me;
          let Re = ge(le - Math.floor(le), 1) * ae;
          return Re = ge(Re + ee.z, ae), Math.floor(Re) + ee.x + Me
        }(le, je.time);
      if (!isFinite(fe) || fe < 0 || fe >= we.height) return Se.d.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const Ne = ae.m.Qf[0],
        Pe = ae.m.Matrix[0],
        me = ae.m.Matrix[1],
        pe = fe * we.width * 4,
        ce = Qe === Re.m.NormalKind ? ae.q.TransformNormalFromFloatsToRef : ae.q.TransformCoordinatesFromFloatsToRef;
      for (let ae = 0, Re = 0; ae < ee.length; ae += 3, Re += 4) {
        let Qe, je;
        for (Pe.reset(), Qe = 0; Qe < 4 && Qe < oe; Qe++) je = ne[Re + Qe], je > 0 && (te(Ae, pe + 16 * Math.floor(Me[Re + Qe]), me), me.scaleAndAddToRef(je, Pe));
        if (Ye && re)
          for (Qe = 0; Qe < 4 && Qe + 4 < oe; Qe++) je = re[Re + Qe], je > 0 && (te(Ae, pe + 16 * Math.floor(Ye[Re + Qe]), me), me.scaleAndAddToRef(je, Pe));
        ce(ee[ae], ee[ae + 1], ee[ae + 2], Pe, Ne), Ne.toArray(ee, ae)
      }
      return !0
    }
    class ze {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = ae.q.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class Le {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new ze, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new ie, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let Te = (() => {
        var ee;
        let Qe, ie = Ye.h,
          Ae = [];
        return ee = class extends ie {
          static get BILLBOARDMODE_NONE() {
            return Ye.h.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return Ye.h.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return Ye.h.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return Ye.h.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return Ye.h.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return Ye.h.BILLBOARDMODE_USE_POSITION
          }
          get facetNb() {
            return this._internalAbstractMeshDataInfo._facetData.facetNb
          }
          get partitioningSubdivisions() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
          }
          set partitioningSubdivisions(ee) {
            this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions = ee
          }
          get partitioningBBoxRatio() {
            return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio
          }
          set partitioningBBoxRatio(ee) {
            this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio = ee
          }
          get mustDepthSortFacets() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSort
          }
          set mustDepthSortFacets(ee) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSort = ee
          }
          get facetDepthSortFrom() {
            return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom
          }
          set facetDepthSortFrom(ee) {
            this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom = ee
          }
          get collisionRetryCount() {
            return this._internalAbstractMeshDataInfo._collisionRetryCount
          }
          set collisionRetryCount(ee) {
            this._internalAbstractMeshDataInfo._collisionRetryCount = ee
          }
          get isFacetDataEnabled() {
            return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled
          }
          get morphTargetManager() {
            return this._internalAbstractMeshDataInfo._morphTargetManager
          }
          set morphTargetManager(ee) {
            this._internalAbstractMeshDataInfo._morphTargetManager !== ee && (this._internalAbstractMeshDataInfo._morphTargetManager = ee, this._syncGeometryWithMorphTargetManager())
          }
          get bakedVertexAnimationManager() {
            return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager
          }
          set bakedVertexAnimationManager(ee) {
            this._internalAbstractMeshDataInfo._bakedVertexAnimationManager !== ee && (this._internalAbstractMeshDataInfo._bakedVertexAnimationManager = ee, this._markSubMeshesAsAttributesDirty())
          }
          _syncGeometryWithMorphTargetManager() {}
          _updateNonUniformScalingState(ee) {
            return !!super._updateNonUniformScalingState(ee) && (this._markSubMeshesAsMiscDirty(), !0)
          }
          get rawBoundingInfo() {
            return this._internalAbstractMeshDataInfo._rawBoundingInfo
          }
          set rawBoundingInfo(ee) {
            this._internalAbstractMeshDataInfo._rawBoundingInfo = ee
          }
          set Di(ee) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver && this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver = this.onCollideObservable.add(ee)
          }
          set onCollisionPositionChange(ee) {
            this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver && this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver), this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver = this.onCollisionPositionChangeObservable.add(ee)
          }
          get visibility() {
            return this._internalAbstractMeshDataInfo._visibility
          }
          set visibility(ee) {
            if (this._internalAbstractMeshDataInfo._visibility === ee) return;
            const Qe = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = ee, (1 === Qe && 1 !== ee || 1 !== Qe && 1 === ee) && this._markSubMeshesAsDirty((ee => {
              ee.markAsMiscDirty(), ee.markAsPrePassDirty()
            }))
          }
          get pointerOverDisableMeshTesting() {
            return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting
          }
          set pointerOverDisableMeshTesting(ee) {
            this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting = ee
          }
          get renderingGroupId() {
            return this._internalAbstractMeshDataInfo._renderingGroupId
          }
          set renderingGroupId(ee) {
            this._internalAbstractMeshDataInfo._renderingGroupId = ee
          }
          get meshBlendingTag() {
            return this._internalAbstractMeshDataInfo._meshBlendingTag
          }
          set meshBlendingTag(ee) {
            if (!Number.isInteger(ee) || ee < 0 || ee > 255 || 0 !== ee && 0 === (63 & ee)) throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");
            this._internalAbstractMeshDataInfo._meshBlendingTag = ee
          }
          get material() {
            return this._internalAbstractMeshDataInfo._material
          }
          set material(ee) {
            this._setMaterial(ee)
          }
          _setMaterial(ee) {
            this._internalAbstractMeshDataInfo._material !== ee && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = ee, ee && ee.meshMap && (ee.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.fT && (this.resetDrawCache(void 0, null == ee), this._unBindEffect()))
          }
          getMaterialForRenderPass(ee) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[ee]
          }
          setMaterialForRenderPass(ee, Qe) {
            this.resetDrawCache(ee), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const je = this._internalAbstractMeshDataInfo._materialForRenderPass[ee];
            je?.meshMap?.[this.uniqueId] && (je.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[ee] = Qe, Qe && Qe.meshMap && (Qe.meshMap[this.uniqueId] = this)
          }
          get receiveShadows() {
            return this._internalAbstractMeshDataInfo._receiveShadows
          }
          set receiveShadows(ee) {
            this._internalAbstractMeshDataInfo._receiveShadows !== ee && (this._internalAbstractMeshDataInfo._receiveShadows = ee, this._markSubMeshesAsLightDirty())
          }
          get hasVertexAlpha() {
            return this._internalAbstractMeshDataInfo._hasVertexAlpha
          }
          set hasVertexAlpha(ee) {
            this._internalAbstractMeshDataInfo._hasVertexAlpha !== ee && (this._internalAbstractMeshDataInfo._hasVertexAlpha = ee, this._markSubMeshesAsAttributesDirty(), this._markSubMeshesAsMiscDirty())
          }
          get useVertexColors() {
            return this._internalAbstractMeshDataInfo._useVertexColors
          }
          set useVertexColors(ee) {
            this._internalAbstractMeshDataInfo._useVertexColors !== ee && (this._internalAbstractMeshDataInfo._useVertexColors = ee, this._markSubMeshesAsAttributesDirty())
          }
          get computeBonesUsingShaders() {
            return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
          }
          set computeBonesUsingShaders(ee) {
            this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ee && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = ee, this._markSubMeshesAsAttributesDirty())
          }
          get numBoneInfluencers() {
            return this._internalAbstractMeshDataInfo._numBoneInfluencers
          }
          set numBoneInfluencers(ee) {
            this._internalAbstractMeshDataInfo._numBoneInfluencers !== ee && (this._internalAbstractMeshDataInfo._numBoneInfluencers = ee, this._markSubMeshesAsAttributesDirty())
          }
          get applyFog() {
            return this._internalAbstractMeshDataInfo._applyFog
          }
          set applyFog(ee) {
            this._internalAbstractMeshDataInfo._applyFog !== ee && (this._internalAbstractMeshDataInfo._applyFog = ee, this._markSubMeshesAsMiscDirty())
          }
          get enableDistantPicking() {
            return this._internalAbstractMeshDataInfo._enableDistantPicking
          }
          set enableDistantPicking(ee) {
            this._internalAbstractMeshDataInfo._enableDistantPicking = ee
          }
          get layerMask() {
            return this._internalAbstractMeshDataInfo._layerMask
          }
          set layerMask(ee) {
            ee !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = ee, this._resyncLightSources())
          }
          get collisionMask() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
          }
          set collisionMask(ee) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(ee) ? -1 : ee
          }
          get collisionResponse() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
          }
          set collisionResponse(ee) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = ee
          }
          get collisionGroup() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
          }
          set collisionGroup(ee) {
            this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(ee) ? -1 : ee
          }
          get surroundingMeshes() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
          }
          set surroundingMeshes(ee) {
            this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = ee
          }
          get lightSources() {
            return this._lightSources
          }
          set skeleton(ee) {
            const Qe = this._internalAbstractMeshDataInfo._skeleton;
            Qe && Qe.needInitialSkinMatrix && Qe._unregisterMeshWithPoseMatrix(this), ee && ee.needInitialSkinMatrix && ee._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = ee, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(Qe) {
            var je;
            let le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(Qe, le, !1), je = this, this._internalAbstractMeshDataInfo = new Le, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = ee.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new Me.e, this.onCollisionPositionChangeObservable = new Me.e, this.onMaterialChangedObservable = new Me.e, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.AN = ee.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = pe.d.Red(), this.outlineWidth = .02, this.overlayColor = pe.d.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.ef = !1, this.lf = !1, this.actionManager = null, this.ellipsoid = new ae.q(.5, 1, .5), this.ellipsoidOffset = new ae.q(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new pe.h(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                QV: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new Me.e, this._onCollisionPositionChange = function(ee, Qe) {
                let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                Qe.subtractToRef(je._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, je._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), je._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > Ge.c.CollisionsEpsilon && je.position.addInPlace(je._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), le && je.onCollideObservable.notifyObservers(le), je.onCollisionPositionChangeObservable.notifyObservers(je.position)
              }, le = this.yE(), this.layerMask = le.defaultRenderableLayerMask, le.dRe(this), this._resyncLightSources(), this._uniformBuffer = new Ke.b(this.yE().Dw(), void 0, void 0, Qe, !this.yE().Dw().isWebGPU), this._buildUniformLayout(), le.performancePriority) {
              case 2:
                this.lf = !0;
              case 1:
                this.ef = !0, this.AN = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(ee) {
            const Qe = this._uniformBuffer;
            Qe.Zje("world", ee), Qe.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Qe.update()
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
          toString(ee) {
            let Qe = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            Qe += ", # of submeshes: " + (this.fT ? this.fT.length : 0);
            const je = this._internalAbstractMeshDataInfo._skeleton;
            return je && (Qe += ", skeleton: " + je.name), ee && (Qe += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Qe += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.QV ? "YES" : "NO")), Qe
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== Ye.h.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(ee) {
            let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (Qe || this.actionManager.isRecursive)) {
              if (!ee) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(ee)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(ee, !1) : null
          }
          _releaseRenderPassId(ee) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.fT) {
              for (const ee of this.fT) ee._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const ee of this.yE().lights) ee.isEnabled() && ee.canAffectMesh(this) && this._lightSources.push(ee);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(ee) {
            const Qe = ee.isEnabled() && ee.canAffectMesh(this),
              je = this._lightSources.indexOf(ee);
            let le = !1;
            if (-1 === je) {
              if (!Qe) return;
              this._lightSources.push(ee)
            } else {
              if (Qe) return;
              le = !0, this._lightSources.splice(je, 1)
            }
            this._markSubMeshesAsLightDirty(le)
          }
          _unBindEffect() {
            for (const ee of this.fT) ee.setEffect(null)
          }
          _removeLightSource(ee, Qe) {
            const je = this._lightSources.indexOf(ee); - 1 !== je && (this._lightSources.splice(je, 1), this._markSubMeshesAsLightDirty(Qe))
          }
          _markSubMeshesAsDirty(ee) {
            if (this.fT)
              for (const Qe of this.fT)
                for (let je = 0; je < Qe._drawWrappers.length; ++je) {
                  const le = Qe._drawWrappers[je];
                  le && le.defines && le.defines.markAllAsDirty && ee(le.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((Qe => Qe.markAsLightDirty(ee)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((ee => ee.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((ee => ee.markAsMiscDirty()))
          }
          Yae(ee) {
            return this._currentRenderId = Number.MAX_VALUE, super.Yae(ee), this._isDirty = !0, this
          }
          resetDrawCache(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.fT)
              for (const je of this.fT) je.resetDrawCache(ee, Qe)
          }
          get isBlocked() {
            return !1
          }
          getLOD(ee) {
            return this
          }
          getTotalVertices() {
            return 0
          }
          getTotalIndices() {
            return 0
          }
          xRe() {
            return null
          }
          getVerticesData(ee) {
            return null
          }
          setVerticesData(ee, Qe, je, le) {
            return this
          }
          updateVerticesData(ee, Qe, je, le) {
            return this
          }
          setIndices(ee, Qe) {
            return this
          }
          isVerticesDataPresent(ee) {
            return !1
          }
          wZ() {
            return this._masterMesh ? this._masterMesh.wZ() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.wZ()
          }
          setBoundingInfo(ee) {
            return this._boundingInfo = ee, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(ee, Qe, je) {
            return this._boundingInfo = new oe.d(ee, Qe, je), this._boundingInfo
          }
          normalizeToUnitCube() {
            let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              je = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(ee, Qe, je)
          }
          get useBones() {
            return this.skeleton && this.yE().skeletonsEnabled && this.isVerticesDataPresent(Re.m.MatricesIndicesKind) && this.isVerticesDataPresent(Re.m.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(ee) {}
          _activate(ee, Qe) {
            return this._renderId = ee, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === Ye.h.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get OE() {
            return !1
          }
          get Goe() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(ee, Qe, je) {
            return this.position.addInPlace(this.calcMovePOV(ee, Qe, je)), this
          }
          calcMovePOV(ee, Qe, je) {
            const le = new ae.b;
            (this.rotationQuaternion ? this.rotationQuaternion : ae.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(le);
            const Me = ae.q.Zero(),
              Re = this.definedFacingForward ? -1 : 1;
            return ae.q.TransformCoordinatesFromFloatsToRef(ee * Re, Qe, je * Re, le, Me), Me
          }
          rotatePOV(ee, Qe, je) {
            return this.rotation.addInPlace(this.calcRotatePOV(ee, Qe, je)), this
          }
          calcRotatePOV(ee, Qe, je) {
            const le = this.definedFacingForward ? 1 : -1;
            return new ae.q(ee * le, Qe, je * le)
          }
          _refreshBoundingInfo(ee, Qe) {
            if (ee) {
              const je = (0, me.h)(ee, 0, this.getTotalVertices(), Qe);
              this._boundingInfo ? this._boundingInfo.reConstruct(je.minimum, je.maximum) : this._boundingInfo = new oe.d(je.minimum, je.maximum)
            }
            if (this.fT)
              for (let je = 0; je < this.fT.length; je++) this.fT[je].refreshBoundingInfo(ee);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(ee) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(ee.minimum, ee.maximum) : this._boundingInfo = new oe.d(ee.minimum, ee.maximum), this.fT)
              for (let Qe = 0; Qe < this.fT.length; Qe++) this.fT[Qe].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(ee, Qe, je, le, Me, ne, Ye) {
            ! function(ee, Qe, je, le, Me, ne, Ye) {
              const re = ae.m.Qf[0],
                oe = ae.m.Matrix[0],
                Ke = ae.m.Matrix[1],
                ie = Qe === Re.m.NormalKind ? ae.q.TransformNormalFromFloatsToRef : ae.q.TransformCoordinatesFromFloatsToRef;
              for (let Re = 0, Ae = 0; Re < ee.length; Re += 3, Ae += 4) {
                let Qe, we;
                for (oe.reset(), Qe = 0; Qe < 4; Qe++) we = Me[Ae + Qe], we > 0 && (ae.b.FromFloat32ArrayToRefScaled(je, Math.floor(16 * le[Ae + Qe]), we, Ke), oe.addToSelf(Ke));
                if (ne && Ye)
                  for (Qe = 0; Qe < 4; Qe++) we = Ye[Ae + Qe], we > 0 && (ae.b.FromFloat32ArrayToRefScaled(je, Math.floor(16 * ne[Ae + Qe]), we, Ke), oe.addToSelf(Ke));
                ie(ee[Re], ee[Re + 1], ee[Re + 2], oe, re), re.toArray(ee, Re)
              }
            }(ee, Qe, je, le, Me, ne, Ye)
          }
          _getData(Qe, je) {
            let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Re.m.PositionKind;
            const Me = Qe.cache,
              ne = ee => {
                if (Me) {
                  const Qe = Me._vertexData || (Me._vertexData = {});
                  return Qe[ee] || this.copyVerticesData(ee, Qe), Qe[ee]
                }
                return this.getVerticesData(ee)
              };
            if (je || (je = ne(le)), !je) return null;
            Me ? (Me._outputData ? Me._outputData.set(je) : Me._outputData = new Float32Array(je), je = Me._outputData) : (Qe.applyMorph && this.morphTargetManager || Qe.applySkeleton && this.skeleton || Qe.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (je = je.slice()), Qe.applyMorph && this.morphTargetManager && function(ee, Qe, je) {
              let le;
              switch (Qe) {
                case Re.m.PositionKind:
                  le = ee => ee.getPositions();
                  break;
                case Re.m.NormalKind:
                  le = ee => ee.getNormals();
                  break;
                case Re.m.TangentKind:
                  le = ee => ee.getTangents();
                  break;
                case Re.m.UVKind:
                  le = ee => ee.getUVs();
                  break;
                case Re.m.UV2Kind:
                  le = ee => ee.getUV2s();
                  break;
                case Re.m.ColorKind:
                  le = ee => ee.getColors();
                  break;
                default:
                  return
              }
              for (let Me = 0; Me < ee.length; Me++) {
                let Qe = ee[Me];
                for (let ae = 0; ae < je.numTargets; ae++) {
                  const Re = je.getTarget(ae),
                    ne = Re.influence;
                  if (0 !== ne) {
                    const je = le(Re);
                    je && (Qe += (je[Me] - ee[Me]) * ne)
                  }
                }
                ee[Me] = Qe
              }
            }(je, le, this.morphTargetManager);
            const Ye = this.bakedVertexAnimationManager;
            let re = !1;
            if (Qe.applyBakedVertexAnimation && Ye?.isEnabled) {
              const ee = ne(Re.m.MatricesIndicesKind),
                Me = ne(Re.m.MatricesWeightsKind);
              if (Me && ee) {
                const ae = this.numBoneInfluencers > 4,
                  oe = ae ? ne(Re.m.MatricesIndicesExtraKind) : null,
                  Ke = ae ? ne(Re.m.MatricesWeightsExtraKind) : null;
                re = Be(je, le, Ye, Qe.bakedVertexAnimationSettings ?? Ye.animationParameters, ee, Me, oe, Ke, this.numBoneInfluencers)
              }
            }
            if (!re && Qe.applySkeleton && this.skeleton) {
              const Qe = ne(Re.m.MatricesIndicesKind),
                Me = ne(Re.m.MatricesWeightsKind);
              if (Me && Qe) {
                const ae = this.numBoneInfluencers > 4,
                  Ye = ae ? ne(Re.m.MatricesIndicesExtraKind) : null,
                  re = ae ? ne(Re.m.MatricesWeightsExtraKind) : null,
                  oe = this.skeleton.getTransformMatrices(this);
                ee._ApplySkeleton(je, le, oe, Qe, Me, Ye, re)
              }
            }
            if (!1 !== Qe.updatePositionsArray && le === Re.m.PositionKind) {
              const ee = this._internalAbstractMeshDataInfo._positions || [],
                Qe = ee.length;
              if (ee.length = je.length / 3, Qe < ee.length)
                for (let je = Qe; je < ee.length; je++) ee[je] = new ae.q;
              for (let le = 0, Me = 0; le < ee.length; le++, Me += 3) ee[le].fle(je[Me], je[Me + 1], je[Me + 2]);
              this._internalAbstractMeshDataInfo._positions = ee
            }
            return je
          }
          getNormalsData() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: ee,
              applyMorph: Qe,
              updatePositionsArray: !1
            }, null, Re.m.NormalKind)
          }
          Iee() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: ee,
              applyMorph: Qe,
              updatePositionsArray: !1
            }, je, Re.m.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new oe.d(ae.q.Zero(), ae.q.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(ee) {
            if (!this.fT) return this;
            const Qe = this.fT.length;
            for (let je = 0; je < Qe; je++) {
              const le = this.fT[je];
              (Qe > 1 || !le.IsGlobal) && le.updateBoundingInfo(ee)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.lf || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(ee) {
            return this.wZ().isInFrustum(ee, this.cullingStrategy)
          }
          isCompletelyInFrustum(ee) {
            return this.wZ().isCompletelyInFrustum(ee)
          }
          poe(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              je = arguments.length > 2 ? arguments[2] : void 0;
            const le = this.wZ(),
              Me = ee.wZ();
            if (le.intersects(Me, Qe)) return !0;
            if (je)
              for (const ae of this.getChildMeshes())
                if (ae.poe(ee, Qe, !0)) return !0;
            return !1
          }
          intersectsPoint(ee) {
            return this.wZ().intersectsPoint(ee)
          }
          get checkCollisions() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
          }
          set checkCollisions(ee) {
            this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = ee
          }
          get collider() {
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider
          }
          moveWithCollisions(ee) {
            let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const je = this.yE().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = je.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, je.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, ee, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, Qe), this
          }
          _collideForSubMesh(ee, Qe, je) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!ee._lastColliderWorldVertices || !ee._lastColliderTransformMatrix.equals(Qe)) {
              ee._lastColliderTransformMatrix = Qe.clone(), ee._lastColliderWorldVertices = [], ee._trianglePlanes = [];
              const je = ee.verticesStart,
                le = ee.verticesStart + ee.verticesCount;
              for (let Me = je; Me < le; Me++) ee._lastColliderWorldVertices.push(ae.q.TransformCoordinates(this._positions[Me], Qe))
            }
            return je._collide(ee._trianglePlanes, ee._lastColliderWorldVertices, this.xRe(), ee.indexStart, ee.indexStart + ee.indexCount, ee.verticesStart, !!ee.Mf(), this, this._shouldConvertRHS(), 7 === ee.Mf()?.fillMode), this
          }
          _processCollisionsForSubMeshes(ee, Qe) {
            const je = this._scene.getCollidingSubMeshCandidates(this, ee),
              le = je.length;
            for (let Me = 0; Me < le; Me++) {
              const ae = je.data[Me];
              le > 1 && !ae._checkCollision(ee) || this._collideForSubMesh(ae, Qe, ee)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(ee) {
            if (!this.wZ()._checkCollision(ee)) return this;
            const Qe = ae.m.Matrix[0],
              je = ae.m.Matrix[1];
            return ae.b.ScalingToRef(1 / ee._radius.x, 1 / ee._radius.y, 1 / ee._radius.z, Qe), this.worldMatrixFromCache.multiplyToRef(Qe, je), this._processCollisionsForSubMeshes(ee, je), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(ee, Qe, je) {
            let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              Me = arguments.length > 4 ? arguments[4] : void 0,
              Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const ne = new re.d,
              Ye = this.getClassName(),
              oe = "InstancedLinesMesh" === Ye || "LinesMesh" === Ye || "GreasedLineMesh" === Ye ? this.intersectionThreshold : 0,
              Ke = this.wZ();
            if (!this.fT) return ne;
            if (!Re && (!ee.intersectsSphere(Ke.loe, oe) || !ee.intersectsBox(Ke.boundingBox, oe))) return ne;
            if (le) return ne.hit = !Re, ne.pickedMesh = Re ? null : this, ne.distance = Re ? 0 : ae.q.Distance(ee.origin, Ke.loe.center), ne.subMeshId = 0, ne;
            if (!this._generatePointsArray()) return ne;
            let ie = null;
            const Ae = this._scene.getIntersectingSubMeshCandidates(this, ee),
              we = Ae.length;
            let fe = !1;
            for (let ae = 0; ae < we; ae++) {
              const ee = Ae.data[ae].Mf();
              if (ee && (7 == ee.fillMode || 0 == ee.fillMode || 1 == ee.fillMode || 2 == ee.fillMode || 4 == ee.fillMode)) {
                fe = !0;
                break
              }
            }
            if (!fe) return ne.hit = !0, ne.pickedMesh = this, ne.distance = ae.q.Distance(ee.origin, Ke.loe.center), ne.subMeshId = -1, ne;
            for (let ae = 0; ae < we; ae++) {
              const le = Ae.data[ae];
              if (we > 1 && !Re && !le.canIntersects(ee)) continue;
              const Me = le.intersects(ee, this._positions, this.xRe(), Qe, je);
              if (Me && (Qe || !ie || Me.distance < ie.distance) && (ie = Me, ie.subMeshId = le._id, ie._internalSubMeshId = ae, Qe)) break
            }
            if (ie) {
              const Qe = Me ?? this.getWorldMatrix(),
                je = ae.m.Qf[0],
                le = ae.m.Qf[1];
              ae.q.TransformCoordinatesToRef(ee.origin, Qe, je), ee.direction.scaleToRef(ie.distance, le);
              const Re = ae.q.TransformNormal(le, Qe).addInPlace(je);
              return ne.hit = !0, ne.distance = ae.q.Distance(je, Re), ne.pickedPoint = Re, ne.pickedMesh = this, ne.bu = ie.bu || 0, ne.bv = ie.bv || 0, ne.subMeshFaceId = ie.faceId, ne.faceId = ie.faceId + Ae.data[ie._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), ne.subMeshId = ie.subMeshId, ne
            }
            return ne
          }
          clone(ee, Qe, je) {
            return null
          }
          releaseSubMeshes() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.fT)
              for (; this.fT.length;) this.fT[0].dispose(ee);
            else this.fT = [];
            return this
          }
          dispose(ee) {
            let Qe, je = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const le = this.yE();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), le.freeActiveMeshes(), le.freeRenderingGroups(), le.renderingManager.maintainStateBetweenFrames && le.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((ee => ee !== this && ee.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), Qe = 0; Qe < this._intersectionsInProgress.length; Qe++) {
              const ee = this._intersectionsInProgress[Qe],
                je = ee._intersectionsInProgress.indexOf(this);
              ee._intersectionsInProgress.splice(je, 1)
            }
            this._intersectionsInProgress.length = 0;
            const Me = le.lights;
            for (const Re of Me) {
              let ee = Re.includedOnlyMeshes.indexOf(this); - 1 !== ee && Re.includedOnlyMeshes.splice(ee, 1), ee = Re.excludedMeshes.indexOf(this), -1 !== ee && Re.excludedMeshes.splice(ee, 1);
              const Qe = Re.getShadowGenerators();
              if (Qe) {
                const je = Qe.values();
                for (let Qe = je.next(); !0 !== Qe.done; Qe = je.next()) {
                  const je = Qe.value.getShadowMap();
                  je && je.renderList && (ee = je.renderList.indexOf(this), -1 !== ee && je.renderList.splice(ee, 1))
                }
              }
            }
            this.releaseSubMeshes(le._isDisposing);
            const ae = le.Dw();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, ae.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), ae.wipeCaches(), le.RV(this), this._parentContainer) {
              const ee = this._parentContainer.meshes.indexOf(this);
              ee > -1 && this._parentContainer.meshes.splice(ee, 1), this._parentContainer = null
            }
            if (je && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !ee)
              for (Qe = 0; Qe < le.pT.length; Qe++) le.pT[Qe].emitter === this && (le.pT[Qe].dispose(), Qe--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(ee, je)
          }
          _initFacetData() {
            const ee = this._internalAbstractMeshDataInfo._facetData;
            ee.facetNormals || (ee.facetNormals = []), ee.facetPositions || (ee.facetPositions = []), ee.facetPartitioning || (ee.facetPartitioning = new Array), ee.facetNb = this.xRe().length / 3 | 0, ee.partitioningSubdivisions = ee.partitioningSubdivisions ? ee.partitioningSubdivisions : 10, ee.partitioningBBoxRatio = ee.partitioningBBoxRatio ? ee.partitioningBBoxRatio : 1.01;
            for (let Qe = 0; Qe < ee.facetNb; Qe++) ee.facetNormals[Qe] = ae.q.Zero(), ee.facetPositions[Qe] = ae.q.Zero();
            return ee.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const ee = this._internalAbstractMeshDataInfo._facetData;
            ee.facetDataEnabled || this._initFacetData();
            const Qe = this.getVerticesData(Re.m.PositionKind),
              je = this.xRe(),
              le = this.getVerticesData(Re.m.NormalKind)?.slice(),
              Me = this.wZ();
            if (ee.facetDepthSort && !ee.facetDepthSortEnabled) {
              if (ee.facetDepthSortEnabled = !0, je instanceof Uint16Array) ee.depthSortedIndices = new Uint16Array(je);
              else if (je instanceof Uint32Array) ee.depthSortedIndices = new Uint32Array(je);
              else {
                let Qe = !1;
                for (let ee = 0; ee < je.length; ee++)
                  if (je[ee] > 65535) {
                    Qe = !0;
                    break
                  } ee.depthSortedIndices = Qe ? new Uint32Array(je) : new Uint16Array(je)
              }
              if (ee.facetDepthSortFunction = function(ee, Qe) {
                  return Qe.sqDistance - ee.sqDistance
                }, !ee.facetDepthSortFrom) {
                const Qe = this.yE().activeCamera;
                ee.facetDepthSortFrom = Qe ? Qe.position : ae.q.Zero()
              }
              ee.depthSortedFacets = [];
              for (let Qe = 0; Qe < ee.facetNb; Qe++) {
                const je = {
                  ind: 3 * Qe,
                  sqDistance: 0
                };
                ee.depthSortedFacets.push(je)
              }
              ee.invertedMatrix = ae.b.Identity(), ee.facetDepthSortOrigin = ae.q.Zero()
            }
            ee.bbSize.x = Me.maximum.x - Me.minimum.x > ce.c ? Me.maximum.x - Me.minimum.x : ce.c, ee.bbSize.y = Me.maximum.y - Me.minimum.y > ce.c ? Me.maximum.y - Me.minimum.y : ce.c, ee.bbSize.z = Me.maximum.z - Me.minimum.z > ce.c ? Me.maximum.z - Me.minimum.z : ce.c;
            let Ye = ee.bbSize.x > ee.bbSize.y ? ee.bbSize.x : ee.bbSize.y;
            if (Ye = Ye > ee.bbSize.z ? Ye : ee.bbSize.z, ee.subDiv.max = ee.partitioningSubdivisions, ee.subDiv.X = Math.floor(ee.subDiv.max * ee.bbSize.x / Ye), ee.subDiv.Y = Math.floor(ee.subDiv.max * ee.bbSize.y / Ye), ee.subDiv.Z = Math.floor(ee.subDiv.max * ee.bbSize.z / Ye), ee.subDiv.X = ee.subDiv.X < 1 ? 1 : ee.subDiv.X, ee.subDiv.Y = ee.subDiv.Y < 1 ? 1 : ee.subDiv.Y, ee.subDiv.Z = ee.subDiv.Z < 1 ? 1 : ee.subDiv.Z, ee.facetParameters.facetNormals = this.getFacetLocalNormals(), ee.facetParameters.facetPositions = this.getFacetLocalPositions(), ee.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), ee.facetParameters.bInfo = Me, ee.facetParameters.bbSize = ee.bbSize, ee.facetParameters.subDiv = ee.subDiv, ee.facetParameters.ratio = this.partitioningBBoxRatio, ee.facetParameters.depthSort = ee.facetDepthSort, ee.facetDepthSort && ee.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(ee.invertedMatrix), ae.q.TransformCoordinatesToRef(ee.facetDepthSortFrom, ee.invertedMatrix, ee.facetDepthSortOrigin), ee.facetParameters.distanceTo = ee.facetDepthSortOrigin), ee.facetParameters.depthSortedFacets = ee.depthSortedFacets, le && ne.b.ComputeNormals(Qe, je, le, ee.facetParameters), ee.facetDepthSort && ee.facetDepthSortEnabled) {
              ee.depthSortedFacets.sort(ee.facetDepthSortFunction);
              const Qe = ee.depthSortedIndices.length / 3 | 0;
              for (let le = 0; le < Qe; le++) {
                const Qe = ee.depthSortedFacets[le].ind;
                ee.depthSortedIndices[3 * le] = je[Qe], ee.depthSortedIndices[3 * le + 1] = je[Qe + 1], ee.depthSortedIndices[3 * le + 2] = je[Qe + 2]
              }
              this.updateIndices(ee.depthSortedIndices, void 0, !0)
            }
            return this
          }
          getFacetLocalNormals() {
            const ee = this._internalAbstractMeshDataInfo._facetData;
            return ee.facetNormals || this.updateFacetData(), ee.facetNormals
          }
          getFacetLocalPositions() {
            const ee = this._internalAbstractMeshDataInfo._facetData;
            return ee.facetPositions || this.updateFacetData(), ee.facetPositions
          }
          getFacetLocalPartitioning() {
            const ee = this._internalAbstractMeshDataInfo._facetData;
            return ee.facetPartitioning || this.updateFacetData(), ee.facetPartitioning
          }
          getFacetPosition(ee) {
            const Qe = ae.q.Zero();
            return this.getFacetPositionToRef(ee, Qe), Qe
          }
          getFacetPositionToRef(ee, Qe) {
            const je = this.getFacetLocalPositions()[ee],
              le = this.getWorldMatrix();
            return ae.q.TransformCoordinatesToRef(je, le, Qe), this
          }
          getFacetNormal(ee) {
            const Qe = ae.q.Zero();
            return this.getFacetNormalToRef(ee, Qe), Qe
          }
          getFacetNormalToRef(ee, Qe) {
            const je = this.getFacetLocalNormals()[ee];
            return ae.q.TransformNormalToRef(je, this.getWorldMatrix(), Qe), this
          }
          getFacetsAtLocalCoordinates(ee, Qe, je) {
            const le = this.wZ(),
              Me = this._internalAbstractMeshDataInfo._facetData,
              ae = Math.floor((ee - le.minimum.x * Me.partitioningBBoxRatio) * Me.subDiv.X * Me.partitioningBBoxRatio / Me.bbSize.x),
              Re = Math.floor((Qe - le.minimum.y * Me.partitioningBBoxRatio) * Me.subDiv.Y * Me.partitioningBBoxRatio / Me.bbSize.y),
              ne = Math.floor((je - le.minimum.z * Me.partitioningBBoxRatio) * Me.subDiv.Z * Me.partitioningBBoxRatio / Me.bbSize.z);
            return ae < 0 || ae > Me.subDiv.max || Re < 0 || Re > Me.subDiv.max || ne < 0 || ne > Me.subDiv.max ? null : Me.facetPartitioning[ae + Me.subDiv.max * Re + Me.subDiv.max * Me.subDiv.max * ne]
          }
          getClosestFacetAtCoordinates(ee, Qe, je, le) {
            let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Re = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const ne = this.getWorldMatrix(),
              Ye = ae.m.Matrix[5];
            ne.invertToRef(Ye);
            const re = ae.m.Qf[8];
            ae.q.TransformCoordinatesFromFloatsToRef(ee, Qe, je, Ye, re);
            const oe = this.getClosestFacetAtLocalCoordinates(re.x, re.y, re.z, le, Me, Re);
            return le && ae.q.TransformCoordinatesFromFloatsToRef(le.x, le.y, le.z, ne, le), oe
          }
          getClosestFacetAtLocalCoordinates(ee, Qe, je, le) {
            let Me, ae, Re, ne, Ye, re, oe, Ke, ie = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              we = null;
            const fe = this.getFacetLocalPositions(),
              Ne = this.getFacetLocalNormals(),
              Pe = this.getFacetsAtLocalCoordinates(ee, Qe, je);
            if (!Pe) return null;
            let me, pe, ce, ve, Se = Number.MAX_VALUE;
            for (let he = 0; he < Pe.length; he++) pe = Pe[he], ce = Ne[pe], ve = fe[pe], ne = (ee - ve.x) * ce.x + (Qe - ve.y) * ce.y + (je - ve.z) * ce.z, (!ie || ie && Ae && ne >= 0 || ie && !Ae && ne <= 0) && (ne = ce.x * ve.x + ce.y * ve.y + ce.z * ve.z, Ye = -(ce.x * ee + ce.y * Qe + ce.z * je - ne) / (ce.x * ce.x + ce.y * ce.y + ce.z * ce.z), re = ee + ce.x * Ye, oe = Qe + ce.y * Ye, Ke = je + ce.z * Ye, Me = re - ee, ae = oe - Qe, Re = Ke - je, me = Me * Me + ae * ae + Re * Re, me < Se && (Se = me, we = pe, le && (le.x = re, le.y = oe, le.z = Ke)));
            return we
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const ee = this._internalAbstractMeshDataInfo._facetData;
            return ee.facetDataEnabled && (ee.facetDataEnabled = !1, ee.facetPositions = [], ee.facetNormals = [], ee.facetPartitioning = new Array, ee.facetParameters = {}, ee.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(ee, Qe) {
            return this
          }
          createNormals(ee) {
            const Qe = this.getVerticesData(Re.m.PositionKind),
              je = this.xRe();
            let le;
            return le = this.isVerticesDataPresent(Re.m.NormalKind) ? this.getVerticesData(Re.m.NormalKind) : [], ne.b.ComputeNormals(Qe, je, le, {
              useRightHandedSystem: this.yE().useRightHandedSystem
            }), this.setVerticesData(Re.m.NormalKind, le, ee), this
          }
          async optimizeIndicesAsync() {
            const ee = this.xRe();
            if (!ee) return this;
            const {
              OptimizeIndices: Qe
            } = await je.e(713).then((() => je(58321)));
            return Qe(ee), this.setIndices(ee, this.getTotalVertices()), this
          }
          alignWithNormal(ee, Qe) {
            Qe || (Qe = ve.e.Y);
            const je = ae.m.Qf[0],
              le = ae.m.Qf[1];
            return ae.q.CrossToRef(Qe, ee, le), ae.q.CrossToRef(ee, le, je), this.rotationQuaternion ? ae.f.RotationQuaternionFromAxisToRef(je, ee, le, this.rotationQuaternion) : ae.q.RotationFromAxisToRef(je, ee, le, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, Ne.m)("EdgesRenderer")
          }
          enableEdgesRendering(ee, Qe, je) {
            throw (0, Ne.m)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.pT.filter((ee => ee.emitter === this))
          }
        }, (() => {
          const je = "function" === typeof Symbol && Symbol.metadata ? Object.create(ie[Symbol.metadata] ?? null) : void 0;
          Qe = [he.f.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, le.h)(ee, null, Qe, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: ee => "_ApplySkeleton" in ee,
              get: ee => ee._ApplySkeleton
            },
            metadata: je
          }, null, Ae), je && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: je
          })
        })(), ee.OCCLUSION_TYPE_NONE = ((0, le.k)(ee, Ae), 0), ee.OCCLUSION_TYPE_OPTIMISTIC = 1, ee.OCCLUSION_TYPE_STRICT = 2, ee.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, ee.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, ee.CULLINGSTRATEGY_STANDARD = 0, ee.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, ee.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, ee.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, ee.DefaultIsPickable = !0, ee
      })(),
      Ue = !1;

    function qe() {
      Ue || (Ue = !0, (0, Fe.e)("BABYLON.AbstractMesh", Te))
    }(Ae = Te.prototype).createOrUpdateSubmeshesOctree ?? (Ae.createOrUpdateSubmeshesOctree = (0, Ne.k)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (we = Te.prototype).getPhysicsImpostor ?? (we.getPhysicsImpostor = (0, Ne.k)("AbstractMesh", "getPhysicsImpostor")), (fe = Te.prototype).setPhysicsLinkWith ?? (fe.setPhysicsLinkWith = (0, Ne.k)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(Te.prototype, "occlusionRetryCount") || Object.defineProperty(Te.prototype, "occlusionRetryCount", (0, Ne.h)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(Te.prototype, "occlusionType") || Object.defineProperty(Te.prototype, "occlusionType", (0, Ne.h)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(Te.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(Te.prototype, "occlusionQueryAlgorithmType", (0, Ne.h)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(Te.prototype, "isOccluded") || Object.defineProperty(Te.prototype, "isOccluded", (0, Ne.h)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(Te.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(Te.prototype, "isOcclusionQueryInProgress", (0, Ne.h)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(Te.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(Te.prototype, "forceRenderingWhenOccluded", (0, Ne.h)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(Te.prototype, "occlusionForRenderPassId") || Object.defineProperty(Te.prototype, "occlusionForRenderPassId", (0, Ne.h)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(Te.prototype, "decalMap") || Object.defineProperty(Te.prototype, "decalMap", (0, Ne.h)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(Te.prototype, "eZ") || Object.defineProperty(Te.prototype, "eZ", (0, Ne.h)("AbstractMesh", "eZ")), Object.getOwnPropertyDescriptor(Te.prototype, "physicsImpostor") || Object.defineProperty(Te.prototype, "physicsImpostor", (0, Ne.h)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(Te.prototype, "showBoundingBox") || Object.defineProperty(Te.prototype, "showBoundingBox", (0, Ne.h)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(Te.prototype, "edgesRenderer") || Object.defineProperty(Te.prototype, "edgesRenderer", (0, Ne.h)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(Te.prototype, "renderOutline") || Object.defineProperty(Te.prototype, "renderOutline", (0, Ne.h)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(Te.prototype, "renderOverlay") || Object.defineProperty(Te.prototype, "renderOverlay", (0, Ne.h)("AbstractMesh", "renderOverlay"))
  },
  44859: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Pe
    });
    var le = je(40916),
      Me = je(41046),
      ae = je(44852),
      Re = je(44558),
      ne = je(44718),
      Ye = je(44862),
      re = je(44725),
      oe = je(44522),
      Ke = je(42668),
      ie = je(44447),
      Ae = je(44741),
      we = je(40933),
      fe = je(44871),
      Ne = je(44487);
    class Pe {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(ee) {
        this._boundingBias ? this._boundingBias.fC(ee) : this._boundingBias = ee.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(ee) {
        const Qe = new Pe(Pe.RandomId(), ee.yE());
        return Qe.applyToMesh(ee), Qe
      }
      get meshes() {
        return this._meshes
      }
      constructor(ee, Qe, je) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new le.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new le.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Qe || we.b.LastCreatedScene, this._scene && (this.id = ee, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.Dw(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = Me, null !== Re && (this._totalVertices = Re), je ? this.setAllVerticesData(je, Me) : null === Re && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), ae && (this.applyToMesh(ae), ae.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      yE() {
        return this._scene
      }
      Dw() {
        return this._engine
      }
      isReady() {
        return 1 === this.delayLoadState || 0 === this.delayLoadState
      }
      get doNotSerialize() {
        for (let ee = 0; ee < this._meshes.length; ee++)
          if (!this._meshes[ee].doNotSerialize) return !1;
        return !0
      }
      _rebuild() {
        this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
        const ee = new Set;
        for (const Qe in this._vertexBuffers) ee.add(this._vertexBuffers[Qe].getWrapperBuffer());
        ee.forEach((ee => {
          ee._rebuild()
        }))
      }
      setAllVerticesData(ee, Qe) {
        ee.applyToGeometry(this, Qe), this._notifyUpdate()
      }
      setVerticesData(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 ? arguments[3] : void 0;
        je && Array.isArray(Qe) && (Qe = new Float32Array(Qe));
        const Me = new Re.m(this._engine, Qe, ee, {
          updatable: je,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: le,
          label: "Geometry_" + this.id + "_" + ee
        });
        this.setVerticesBuffer(Me)
      }
      removeVerticesData(ee) {
        this._vertexBuffers[ee] && (this._vertexBuffers[ee].dispose(), delete this._vertexBuffers[ee]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const Me = ee.getKind();
        this._vertexBuffers[Me] && je && this._vertexBuffers[Me].dispose(), ee._buffer && ee._ownsBuffer && ee._buffer._increaseReferences(), this._vertexBuffers[Me] = ee;
        const ae = this._meshes,
          ne = ae.length;
        if (Me === Re.m.PositionKind) {
          this._totalVertices = Qe ?? ee._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : ee.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const je = this._extend && this._extend.minimum || new le.q(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            Me = this._extend && this._extend.maximum || new le.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let ee = 0; ee < ne; ee++) {
            const Qe = ae[ee];
            Qe.buildBoundingInfo(je, Me), Qe._createGlobalSubMesh(Qe.isUnIndexed), Qe.computeWorldMatrix(!0), Qe.synchronizeInstances()
          }
        }
        this._notifyUpdate(Me)
      }
      updateVerticesDataDirectly(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Me = this.getVertexBuffer(ee);
        Me && (Me.updateDirectly(Qe, je, le), this._notifyUpdate(ee))
      }
      updateVerticesData(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = this.getVertexBuffer(ee);
        le && (le.update(Qe), ee === Re.m.PositionKind && this._updateBoundingInfo(je, Qe), this._notifyUpdate(ee))
      }
      _updateBoundingInfo(ee, Qe) {
        if (ee && this._updateExtend(Qe), this._resetPointsArrayCache(), ee) {
          const ee = this._meshes;
          for (const Qe of ee) {
            Qe.hasBoundingInfo ? Qe.wZ().reConstruct(this._extend.minimum, this._extend.maximum) : Qe.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const ee = Qe.fT;
            for (const Qe of ee) Qe.refreshBoundingInfo()
          }
        }
      }
      _bind(ee, Qe, je, le) {
        if (!ee) return;
        void 0 === Qe && (Qe = this._indexBuffer);
        const Me = this.getVertexBuffers();
        if (!Me) return;
        if (Qe != this._indexBuffer || !this._vertexArrayObjects && !le) return void this._engine.bindBuffers(Me, Qe, ee, je);
        const ae = le || this._vertexArrayObjects,
          Re = this._engine;
        ae[ee.key] || (ae[ee.key] = Re.recordVertexArrayObject(Me, Qe, ee, je)), Re.bindVertexArrayObject(ae[ee.key], Qe)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(ee, Qe, je) {
        const le = this.getVertexBuffer(ee);
        return le ? le.getFloatData(this._totalVertices, je || Qe && 1 !== this._meshes.length) : null
      }
      copyVerticesData(ee, Qe) {
        const je = this.getVertexBuffer(ee);
        if (!je) return;
        Qe[ee] || (Qe[ee] = new Float32Array(this._totalVertices * je.getSize()));
        const le = je.getData();
        le && (0, Ne.g)(le, je.getSize(), je.type, je.byteOffset, je.byteStride, je.normalized, this._totalVertices, Qe[ee])
      }
      isVertexBufferUpdatable(ee) {
        const Qe = this._vertexBuffers[ee];
        return !!Qe && Qe.isUpdatable()
      }
      getVertexBuffer(ee) {
        return this.isReady() ? this._vertexBuffers[ee] : null
      }
      getVertexBuffers() {
        return this.isReady() ? this._vertexBuffers : null
      }
      isVerticesDataPresent(ee) {
        return this._vertexBuffers ? void 0 !== this._vertexBuffers[ee] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ee)
      }
      getVerticesDataKinds() {
        const ee = [];
        let Qe;
        if (!this._vertexBuffers && this._delayInfo)
          for (Qe in this._delayInfo) ee.push(Qe);
        else
          for (Qe in this._vertexBuffers) ee.push(Qe);
        return ee
      }
      updateIndices(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const le = ee.length !== this._indices.length;
            if (je || (this._indices = ee.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, ee, Qe), le)
              for (const ee of this._meshes) ee._createGlobalSubMesh(!0)
          } else this.setIndices(ee, null, !0)
      }
      setIndexBuffer(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = ee, this._totalVertices = Qe, this._totalIndices = je, ee.is32Bits = null === le ? Qe > 65535 : le;
        for (const Me of this._meshes) Me._createGlobalSubMesh(!0), Me.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = ee, this._indexBufferIsUpdatable = je, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, je, "Geometry_" + this.id + "_IndexBuffer")), void 0 != Qe && (this._totalVertices = Qe);
        for (const Me of this._meshes) Me._createGlobalSubMesh(!le), Me.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      xRe(ee, Qe) {
        if (!this.isReady()) return null;
        const je = this._indices;
        return Qe || ee && 1 !== this._meshes.length ? je.slice() : je
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        ee && this._vertexArrayObjects && this._vertexArrayObjects[ee.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[ee.key]), delete this._vertexArrayObjects[ee.key])
      }
      releaseForMesh(ee, Qe) {
        const je = this._meshes,
          le = je.indexOf(ee); - 1 !== le && (je.splice(le, 1), this._vertexArrayObjects && ee._invalidateInstanceVertexArrayObject(), ee._geometry = null, 0 === je.length && Qe && this.dispose())
      }
      applyToMesh(ee) {
        if (ee._geometry === this) return;
        const Qe = ee._geometry;
        Qe && Qe.releaseForMesh(ee), this._vertexArrayObjects && ee._invalidateInstanceVertexArrayObject();
        const je = this._meshes;
        ee._geometry = this, ee._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), je.push(ee), this.isReady() ? this._applyToMesh(ee) : this._boundingInfo && ee.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!ee && (ee = this.getVerticesData(Re.m.PositionKind), !ee)) return;
          this._extend = (0, Ae.h)(ee, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(ee) {
        for (const Qe in this._vertexBuffers) {
          const je = this._vertexBuffers[Qe];
          je._buffer.getBuffer() || je.create(), Qe === Re.m.PositionKind && (this._extend || this._updateExtend(), ee.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ee._createGlobalSubMesh(ee.isUnIndexed), ee._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), ee._syncGeometryWithMorphTargetManager(), ee.synchronizeInstances()
      }
      _notifyUpdate(ee) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, ee), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const Qe of this._meshes) Qe._markSubMeshesAsAttributesDirty()
      }
      load(ee, Qe) {
        2 !== this.delayLoadState && (this.isReady() ? Qe && Qe() : (this.delayLoadState = 2, this._queueLoad(ee, Qe)))
      }
      _queueLoad(ee, Qe) {
        this.delayLoadingFile && (ee.addPendingData(this), (async () => {
          try {
            const je = await ee._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void ee.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(je), this), this.delayLoadState = 1, this._delayInfo = [], ee.removePendingData(this);
            const le = this._meshes,
              Me = le.length;
            for (let ee = 0; ee < Me; ee++) this._applyToMesh(le[ee]);
            Qe && Qe()
          } catch (je) {
            ee.removePendingData(this), ee.mq || Ke.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${je}`)
          }
        })())
      }
      toLeftHanded() {
        const ee = this.xRe(!1);
        if (null != ee && ee.length > 0) {
          for (let Qe = 0; Qe < ee.length; Qe += 3) {
            const je = ee[Qe + 0];
            ee[Qe + 0] = ee[Qe + 2], ee[Qe + 2] = je
          }
          this.setIndices(ee)
        }
        const Qe = this.getVerticesData(Re.m.PositionKind, !1);
        if (null != Qe && Qe.length > 0) {
          for (let ee = 0; ee < Qe.length; ee += 3) Qe[ee + 2] = -Qe[ee + 2];
          this.setVerticesData(Re.m.PositionKind, Qe, !1)
        }
        const je = this.getVerticesData(Re.m.NormalKind, !1);
        if (null != je && je.length > 0) {
          for (let ee = 0; ee < je.length; ee += 3) je[ee + 2] = -je[ee + 2];
          this.setVerticesData(Re.m.NormalKind, je, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const ee = this.getVerticesData(Re.m.PositionKind);
        if (!ee || 0 === ee.length) return !1;
        for (let Qe = 3 * this._positionsCache.length, je = this._positionsCache.length; Qe < ee.length; Qe += 3, ++je) this._positionsCache[je] = le.q.FromArray(ee, Qe);
        for (let Qe = 0, je = 0; Qe < ee.length; Qe += 3, ++je) this._positionsCache[je].set(ee[0 + Qe], ee[1 + Qe], ee[2 + Qe]);
        return this._positionsCache.length = ee.length / 3, this._positions = this._positionsCache, !0
      }
      mq() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const je in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[je]);
          this._vertexArrayObjects = {};
          const ee = this._meshes,
            Qe = ee.length;
          for (let je = 0; je < Qe; je++) ee[je]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const ee = this._meshes,
          Qe = ee.length;
        let je;
        for (je = 0; je < Qe; je++) this.releaseForMesh(ee[je]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const le in this._vertexBuffers) this._vertexBuffers[le].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const ee = this._parentContainer.geometries.indexOf(this);
          ee > -1 && this._parentContainer.geometries.splice(ee, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(ee) {
        const Qe = new Pe(ee, this._scene),
          je = this.xRe(void 0, !0);
        je && Qe.setIndices(je);
        let le, Me = !1;
        for (le in this._vertexBuffers) {
          const ee = this.getVertexBuffer(le),
            je = ee.getData();
          if (!je) continue;
          const ae = ee.isUpdatable(),
            ne = ee.getSize(),
            {
              type: Ye,
              byteOffset: re,
              byteStride: oe,
              normalized: Ke
            } = ee;
          Me = Me || ae;
          let ie = this._totalVertices;
          if (ee.getIsInstanced()) {
            let ee;
            ee = je instanceof Array ? 4 * je.length : je.byteLength, ie = ee / oe
          }
          const Ae = (0, Ne.q)(je, ne, Ye, re, oe, ie, !0),
            we = new Re.m(this._engine, Ae, le, {
              updatable: ae,
              useBytes: !1,
              stride: ne,
              size: ne,
              offset: 0,
              type: Ye,
              normalized: Ke,
              takeBufferOwnership: !0,
              instanced: ee.getIsInstanced()
            });
          Qe.setVerticesBuffer(we, ie)
        }
        for (le in Qe._updatable = Me, Qe.delayLoadState = this.delayLoadState, Qe.delayLoadingFile = this.delayLoadingFile, Qe._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) Qe._delayInfo = Qe._delayInfo || [], Qe._delayInfo.push(le);
        return Qe._boundingInfo = new re.d(this._extend.minimum, this._extend.maximum), Qe
      }
      serialize() {
        const ee = {};
        return ee.id = this.id, ee.uniqueId = this.uniqueId, ee.updatable = this._updatable, ie.c && ie.c.HasTags(this) && (ee.tags = ie.c.GetTags(this)), ee
      }
      _toNumberArray(ee) {
        return Array.isArray(ee) ? ee : Array.prototype.slice.call(ee)
      }
      clearCachedData() {
        this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
        for (const ee in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, ee) && (this._vertexBuffers[ee]._buffer._data = null)
      }
      serializeVerticeData() {
        const ee = this.serialize();
        return this.isVerticesDataPresent(Re.m.PositionKind) && (ee.positions = this._toNumberArray(this.getVerticesData(Re.m.PositionKind)), this.isVertexBufferUpdatable(Re.m.PositionKind) && (ee.positionsUpdatable = !0)), this.isVerticesDataPresent(Re.m.NormalKind) && (ee.normals = this._toNumberArray(this.getVerticesData(Re.m.NormalKind)), this.isVertexBufferUpdatable(Re.m.NormalKind) && (ee.normalsUpdatable = !0)), this.isVerticesDataPresent(Re.m.TangentKind) && (ee.tangents = this._toNumberArray(this.getVerticesData(Re.m.TangentKind)), this.isVertexBufferUpdatable(Re.m.TangentKind) && (ee.tangentsUpdatable = !0)), this.isVerticesDataPresent(Re.m.UVKind) && (ee.uvs = this._toNumberArray(this.getVerticesData(Re.m.UVKind)), this.isVertexBufferUpdatable(Re.m.UVKind) && (ee.uvsUpdatable = !0)), this.isVerticesDataPresent(Re.m.UV2Kind) && (ee.uvs2 = this._toNumberArray(this.getVerticesData(Re.m.UV2Kind)), this.isVertexBufferUpdatable(Re.m.UV2Kind) && (ee.uvs2Updatable = !0)), this.isVerticesDataPresent(Re.m.UV3Kind) && (ee.uvs3 = this._toNumberArray(this.getVerticesData(Re.m.UV3Kind)), this.isVertexBufferUpdatable(Re.m.UV3Kind) && (ee.uvs3Updatable = !0)), this.isVerticesDataPresent(Re.m.UV4Kind) && (ee.uvs4 = this._toNumberArray(this.getVerticesData(Re.m.UV4Kind)), this.isVertexBufferUpdatable(Re.m.UV4Kind) && (ee.uvs4Updatable = !0)), this.isVerticesDataPresent(Re.m.UV5Kind) && (ee.uvs5 = this._toNumberArray(this.getVerticesData(Re.m.UV5Kind)), this.isVertexBufferUpdatable(Re.m.UV5Kind) && (ee.uvs5Updatable = !0)), this.isVerticesDataPresent(Re.m.UV6Kind) && (ee.uvs6 = this._toNumberArray(this.getVerticesData(Re.m.UV6Kind)), this.isVertexBufferUpdatable(Re.m.UV6Kind) && (ee.uvs6Updatable = !0)), this.isVerticesDataPresent(Re.m.ColorKind) && (ee.colors = this._toNumberArray(this.getVerticesData(Re.m.ColorKind)), this.isVertexBufferUpdatable(Re.m.ColorKind) && (ee.colorsUpdatable = !0)), this.isVerticesDataPresent(Re.m.MatricesIndicesKind) && (ee.matricesIndices = this._toNumberArray(this.getVerticesData(Re.m.MatricesIndicesKind)), ee.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(Re.m.MatricesIndicesKind) && (ee.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(Re.m.MatricesWeightsKind) && (ee.matricesWeights = this._toNumberArray(this.getVerticesData(Re.m.MatricesWeightsKind)), this.isVertexBufferUpdatable(Re.m.MatricesWeightsKind) && (ee.matricesWeightsUpdatable = !0)), ee.indices = this._toNumberArray(this.xRe()), ee
      }
      static ExtractFromMesh(ee, Qe) {
        const je = ee._geometry;
        return je ? je.copy(Qe) : null
      }
      static RandomId() {
        return oe.f.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(ee, Qe) {
        for (let je = 0; je < Qe.geometries.length; je++)
          if (Qe.geometries[je]._loadedUniqueId === ee) return Qe.geometries[je];
        return null
      }
      static _ImportGeometry(ee, Qe) {
        const je = Qe.yE(),
          le = ee.geometryUniqueId,
          ae = ee.geometryId;
        if (le || ae) {
          const ee = le ? this._GetGeometryByLoadedUniqueId(le, je) : je.getGeometryById(ae);
          ee && ee.applyToMesh(Qe)
        } else if (ee instanceof ArrayBuffer) {
          const je = Qe._binaryInfo;
          if (je.positionsAttrDesc && je.positionsAttrDesc.count > 0) {
            const le = new Float32Array(ee, je.positionsAttrDesc.offset, je.positionsAttrDesc.count);
            Qe.setVerticesData(Re.m.PositionKind, le, !1)
          }
          if (je.normalsAttrDesc && je.normalsAttrDesc.count > 0) {
            const le = new Float32Array(ee, je.normalsAttrDesc.offset, je.normalsAttrDesc.count);
            Qe.setVerticesData(Re.m.NormalKind, le, !1)
          }
          if (je.tangetsAttrDesc && je.tangetsAttrDesc.count > 0) {
            const le = new Float32Array(ee, je.tangetsAttrDesc.offset, je.tangetsAttrDesc.count);
            Qe.setVerticesData(Re.m.TangentKind, le, !1)
          }
          if (je.uvsAttrDesc && je.uvsAttrDesc.count > 0) {
            const le = new Float32Array(ee, je.uvsAttrDesc.offset, je.uvsAttrDesc.count);
            if (fe.e)
              for (let ee = 1; ee < le.length; ee += 2) le[ee] = 1 - le[ee];
            Qe.setVerticesData(Re.m.UVKind, le, !1)
          }
          if (je.uvs2AttrDesc && je.uvs2AttrDesc.count > 0) {
            const le = new Float32Array(ee, je.uvs2AttrDesc.offset, je.uvs2AttrDesc.count);
            if (fe.e)
              for (let ee = 1; ee < le.length; ee += 2) le[ee] = 1 - le[ee];
            Qe.setVerticesData(Re.m.UV2Kind, le, !1)
          }
          if (je.uvs3AttrDesc && je.uvs3AttrDesc.count > 0) {
            const le = new Float32Array(ee, je.uvs3AttrDesc.offset, je.uvs3AttrDesc.count);
            if (fe.e)
              for (let ee = 1; ee < le.length; ee += 2) le[ee] = 1 - le[ee];
            Qe.setVerticesData(Re.m.UV3Kind, le, !1)
          }
          if (je.uvs4AttrDesc && je.uvs4AttrDesc.count > 0) {
            const le = new Float32Array(ee, je.uvs4AttrDesc.offset, je.uvs4AttrDesc.count);
            if (fe.e)
              for (let ee = 1; ee < le.length; ee += 2) le[ee] = 1 - le[ee];
            Qe.setVerticesData(Re.m.UV4Kind, le, !1)
          }
          if (je.uvs5AttrDesc && je.uvs5AttrDesc.count > 0) {
            const le = new Float32Array(ee, je.uvs5AttrDesc.offset, je.uvs5AttrDesc.count);
            if (fe.e)
              for (let ee = 1; ee < le.length; ee += 2) le[ee] = 1 - le[ee];
            Qe.setVerticesData(Re.m.UV5Kind, le, !1)
          }
          if (je.uvs6AttrDesc && je.uvs6AttrDesc.count > 0) {
            const le = new Float32Array(ee, je.uvs6AttrDesc.offset, je.uvs6AttrDesc.count);
            if (fe.e)
              for (let ee = 1; ee < le.length; ee += 2) le[ee] = 1 - le[ee];
            Qe.setVerticesData(Re.m.UV6Kind, le, !1)
          }
          if (je.colorsAttrDesc && je.colorsAttrDesc.count > 0) {
            const le = new Float32Array(ee, je.colorsAttrDesc.offset, je.colorsAttrDesc.count);
            Qe.setVerticesData(Re.m.ColorKind, le, !1, je.colorsAttrDesc.stride)
          }
          if (je.matricesIndicesAttrDesc && je.matricesIndicesAttrDesc.count > 0) {
            const le = new Int32Array(ee, je.matricesIndicesAttrDesc.offset, je.matricesIndicesAttrDesc.count),
              Me = [];
            for (let ee = 0; ee < le.length; ee++) {
              const Qe = le[ee];
              Me.push(255 & Qe), Me.push((65280 & Qe) >> 8), Me.push((16711680 & Qe) >> 16), Me.push(Qe >> 24 & 255)
            }
            Qe.setVerticesData(Re.m.MatricesIndicesKind, Me, !1)
          }
          if (je.matricesIndicesExtraAttrDesc && je.matricesIndicesExtraAttrDesc.count > 0) {
            const le = new Int32Array(ee, je.matricesIndicesExtraAttrDesc.offset, je.matricesIndicesExtraAttrDesc.count),
              Me = [];
            for (let ee = 0; ee < le.length; ee++) {
              const Qe = le[ee];
              Me.push(255 & Qe), Me.push((65280 & Qe) >> 8), Me.push((16711680 & Qe) >> 16), Me.push(Qe >> 24 & 255)
            }
            Qe.setVerticesData(Re.m.MatricesIndicesExtraKind, Me, !1)
          }
          if (je.matricesWeightsAttrDesc && je.matricesWeightsAttrDesc.count > 0) {
            const le = new Float32Array(ee, je.matricesWeightsAttrDesc.offset, je.matricesWeightsAttrDesc.count);
            Qe.setVerticesData(Re.m.MatricesWeightsKind, le, !1)
          }
          if (je.indicesAttrDesc && je.indicesAttrDesc.count > 0) {
            const le = new Int32Array(ee, je.indicesAttrDesc.offset, je.indicesAttrDesc.count);
            Qe.setIndices(le, null)
          }
          if (je.subMeshesAttrDesc && je.subMeshesAttrDesc.count > 0) {
            const le = new Int32Array(ee, je.subMeshesAttrDesc.offset, 5 * je.subMeshesAttrDesc.count);
            Qe.fT = [];
            for (let ee = 0; ee < je.subMeshesAttrDesc.count; ee++) {
              const je = le[5 * ee + 0],
                Me = le[5 * ee + 1],
                ae = le[5 * ee + 2],
                Re = le[5 * ee + 3],
                Ye = le[5 * ee + 4];
              ne.e.AddToMesh(je, Me, ae, Re, Ye, Qe)
            }
          }
        } else if (ee.positions && ee.normals && ee.indices) {
          if (Qe.setVerticesData(Re.m.PositionKind, ee.positions, ee.positions._updatable || ee.positionsUpdatable), Qe.setVerticesData(Re.m.NormalKind, ee.normals, ee.normals._updatable || ee.normalsUpdatable), ee.tangents && Qe.setVerticesData(Re.m.TangentKind, ee.tangents, ee.tangents._updatable || ee.tangentsUpdatable), ee.uvs && Qe.setVerticesData(Re.m.UVKind, ee.uvs, ee.uvs._updatable || ee.uvsUpdatable), ee.uvs2 && Qe.setVerticesData(Re.m.UV2Kind, ee.uvs2, ee.uvs2._updatable || ee.uvs2Updatable), ee.uvs3 && Qe.setVerticesData(Re.m.UV3Kind, ee.uvs3, ee.uvs3._updatable || ee.uvs3Updatable), ee.uvs4 && Qe.setVerticesData(Re.m.UV4Kind, ee.uvs4, ee.uvs4._updatable || ee.uvs4Updatable), ee.uvs5 && Qe.setVerticesData(Re.m.UV5Kind, ee.uvs5, ee.uvs5._updatable || ee.uvs5Updatable), ee.uvs6 && Qe.setVerticesData(Re.m.UV6Kind, ee.uvs6, ee.uvs6._updatable || ee.uvs6Updatable), ee.colors && Qe.setVerticesData(Re.m.ColorKind, Me.h.CheckColors4(ee.colors, ee.positions.length / 3), ee.colors._updatable), ee.matricesIndices)
            if (ee.matricesIndices._isExpanded || ee.matricesIndicesExpanded) delete ee.matricesIndices._isExpanded, delete ee.matricesIndicesExpanded, Qe.setVerticesData(Re.m.MatricesIndicesKind, ee.matricesIndices, ee.matricesIndices._updatable || ee.matricesIndicesUpdatable);
            else {
              const je = [];
              for (let Qe = 0; Qe < ee.matricesIndices.length; Qe++) {
                const le = ee.matricesIndices[Qe];
                je.push(255 & le), je.push((65280 & le) >> 8), je.push((16711680 & le) >> 16), je.push(le >> 24 & 255)
              }
              Qe.setVerticesData(Re.m.MatricesIndicesKind, je, ee.matricesIndices._updatable || ee.matricesIndicesUpdatable)
            } if (ee.matricesIndicesExtra)
            if (ee.matricesIndicesExtraExpanded || ee.matricesIndicesExtra._isExpanded) delete ee.matricesIndices._isExpanded, delete ee.matricesIndicesExtraExpanded, Qe.setVerticesData(Re.m.MatricesIndicesExtraKind, ee.matricesIndicesExtra, ee.matricesIndicesExtra._updatable || ee.matricesIndicesExtraUpdatable);
            else {
              const je = [];
              for (let Qe = 0; Qe < ee.matricesIndicesExtra.length; Qe++) {
                const le = ee.matricesIndicesExtra[Qe];
                je.push(255 & le), je.push((65280 & le) >> 8), je.push((16711680 & le) >> 16), je.push(le >> 24 & 255)
              }
              Qe.setVerticesData(Re.m.MatricesIndicesExtraKind, je, ee.matricesIndicesExtra._updatable || ee.matricesIndicesExtraUpdatable)
            } ee.matricesWeights && (Pe._CleanMatricesWeights(ee, Qe), Qe.setVerticesData(Re.m.MatricesWeightsKind, ee.matricesWeights, ee.matricesWeights._updatable)), ee.matricesWeightsExtra && Qe.setVerticesData(Re.m.MatricesWeightsExtraKind, ee.matricesWeightsExtra, ee.matricesWeights._updatable), Qe.setIndices(ee.indices, null)
        }
        if (ee.fT) {
          Qe.fT = [];
          for (let je = 0; je < ee.fT.length; je++) {
            const le = ee.fT[je];
            ne.e.AddToMesh(le.materialIndex, le.verticesStart, le.verticesCount, le.indexStart, le.indexCount, Qe)
          }
        }
        Qe._shouldGenerateFlatShading && (Qe.convertToFlatShadedMesh(), Qe._shouldGenerateFlatShading = !1), Qe.computeWorldMatrix(!0), je.onMeshImportedObservable.notifyObservers(Qe)
      }
      static _CleanMatricesWeights(ee, Qe) {
        const je = .001;
        if (!Ye.d.CleanBoneMatrixWeights) return;
        let le;
        if (!(ee.skeletonId > -1)) return;
        {
          const je = Qe.yE().getLastSkeletonById(ee.skeletonId);
          if (!je) return;
          le = je.bones.length
        }
        const Me = Qe.getVerticesData(Re.m.MatricesIndicesKind),
          ae = Qe.getVerticesData(Re.m.MatricesIndicesExtraKind),
          ne = ee.matricesWeights,
          re = ee.matricesWeightsExtra,
          oe = ee.numBoneInfluencer,
          Ke = ne.length;
        for (let Re = 0; Re < Ke; Re += 4) {
          let ee = 0,
            Qe = -1;
          for (let le = 0; le < 4; le++) {
            const Me = ne[Re + le];
            ee += Me, Me < je && Qe < 0 && (Qe = le)
          }
          if (re)
            for (let le = 0; le < 4; le++) {
              const Me = re[Re + le];
              ee += Me, Me < je && Qe < 0 && (Qe = le + 4)
            }
          if ((Qe < 0 || Qe > oe - 1) && (Qe = oe - 1), ee > je) {
            const Qe = 1 / ee;
            for (let ee = 0; ee < 4; ee++) ne[Re + ee] *= Qe;
            if (re)
              for (let ee = 0; ee < 4; ee++) re[Re + ee] *= Qe
          } else Qe >= 4 ? (re[Re + Qe - 4] = 1 - ee, ae[Re + Qe - 4] = le) : (ne[Re + Qe] = 1 - ee, Me[Re + Qe] = le)
        }
        Qe.setVerticesData(Re.m.MatricesIndicesKind, Me), ee.matricesWeightsExtra && Qe.setVerticesData(Re.m.MatricesIndicesExtraKind, ae)
      }
      static Parse(ee, Qe, je) {
        const Me = new Pe(ee.id, Qe, void 0, ee.updatable);
        return Me._loadedUniqueId = ee.uniqueId, ie.c && ie.c.AddTagsTo(Me, ee.tags), ee.delayLoadingFile ? (Me.delayLoadState = 4, Me.delayLoadingFile = je + ee.delayLoadingFile, Me._boundingInfo = new re.d(le.q.FromArray(ee.boundingBoxMinimum), le.q.FromArray(ee.boundingBoxMaximum)), Me._delayInfo = [], ee.hasUVs && Me._delayInfo.push(Re.m.UVKind), ee.hasUVs2 && Me._delayInfo.push(Re.m.UV2Kind), ee.hasUVs3 && Me._delayInfo.push(Re.m.UV3Kind), ee.hasUVs4 && Me._delayInfo.push(Re.m.UV4Kind), ee.hasUVs5 && Me._delayInfo.push(Re.m.UV5Kind), ee.hasUVs6 && Me._delayInfo.push(Re.m.UV6Kind), ee.hasColors && Me._delayInfo.push(Re.m.ColorKind), ee.hasMatricesIndices && Me._delayInfo.push(Re.m.MatricesIndicesKind), ee.hasMatricesWeights && Me._delayInfo.push(Re.m.MatricesWeightsKind), Me._delayLoadingFunction = ae.b.ImportVertexData) : ae.b.ImportVertexData(ee, Me), Qe.pushGeometry(Me, !0), Me
      }
    }
  },
  44902: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ke,
      f: () => we
    });
    var le = je(40916),
      Me = je(42668),
      ae = je(44876),
      Re = je(44840),
      ne = je(42664),
      Ye = je(44883),
      re = je(44558),
      oe = je(40959);
    class Ke extends ae.c {
      constructor(ee, Qe) {
        super(ee, Qe.yE()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Qe.Eje(this), this._sourceMesh = Qe, this._unIndexed = Qe._unIndexed, this.position.fC(Qe.position), this.rotation.fC(Qe.rotation), this.JK.fC(Qe.JK), Qe.rotationQuaternion && (this.rotationQuaternion = Qe.rotationQuaternion.clone()), this.animations = Qe.animations.slice();
        for (const je of Qe.getAnimationRanges()) null != je && this.createAnimationRange(je.name, je.from, je.to);
        if (this.infiniteDistance = Qe.infiniteDistance, this.setPivotMatrix(Qe.getPivotMatrix()), Qe.skeleton || Qe.morphTargetManager || !Qe.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const ee = Qe.wZ();
          this.buildBoundingInfo(ee.minimum, ee.maximum)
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
      set receiveShadows(ee) {
        this._sourceMesh?.receiveShadows !== ee && Me.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(ee) {
        this._sourceMesh?.material !== ee && Me.d.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(ee) {
        this._sourceMesh?.visibility !== ee && Me.d.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(ee) {
        this._sourceMesh?.skeleton !== ee && Me.d.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(ee) {
        this._sourceMesh && ee !== this._sourceMesh.renderingGroupId && Me.d.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(ee) {
        this._sourceMesh && ee !== this._sourceMesh.meshBlendingTag && Me.d.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get Foe() {
        return this._sourceMesh
      }
      get geometry() {
        return this._sourceMesh._geometry
      }
      createInstance(ee) {
        return this._sourceMesh.createInstance(ee)
      }
      isReady() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return this._sourceMesh.isReady(ee, !0)
      }
      getVerticesData(ee, Qe, je) {
        return this._sourceMesh.getVerticesData(ee, Qe, je)
      }
      copyVerticesData(ee, Qe) {
        this._sourceMesh.copyVerticesData(ee, Qe)
      }
      getVertexBuffer(ee, Qe) {
        return this._sourceMesh.getVertexBuffer(ee, Qe)
      }
      setVerticesData(ee, Qe, je, le) {
        return this.Foe && this.Foe.setVerticesData(ee, Qe, je, le), this.Foe
      }
      updateVerticesData(ee, Qe, je, le) {
        return this.Foe && this.Foe.updateVerticesData(ee, Qe, je, le), this.Foe
      }
      setIndices(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.Foe && this.Foe.setIndices(ee, Qe), this.Foe
      }
      isVerticesDataPresent(ee) {
        return this._sourceMesh.isVerticesDataPresent(ee)
      }
      xRe() {
        return this._sourceMesh.xRe()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let ee, Qe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          je = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.wZ().isLocked) return this;
        ee = "object" === typeof Qe ? Qe : {
          applySkeleton: Qe,
          applyMorph: je
        };
        const le = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(ee, null, re.m.PositionKind), le), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(ee, Qe) {
        if (super._activate(ee, Qe), this._sourceMesh.fT || Me.d.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, ee), Qe) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== Ye.h.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new le.b);
          const ee = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, le.m.Qf[7].fC(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.fC(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.fC(le.m.Qf[7]), this._currentLOD._masterMesh = ee, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get OE() {
        return !0
      }
      getLOD(ee) {
        if (!ee) return this;
        const Qe = this.Foe.getLODLevels();
        if (Qe && 0 !== Qe.length) {
          const Qe = this.wZ();
          this._currentLOD = this.Foe.getLOD(ee, Qe.loe)
        } else this._currentLOD = this.Foe;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(ee) {
        return this.Foe._preActivateForIntermediateRendering(ee)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.fT)
          for (let ee = 0; ee < this._sourceMesh.fT.length; ee++) this._sourceMesh.fT[ee].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.wZ().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const le = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(ee);
        if (ne.c.DeepCopy(this, le, ["name", "fT", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "Foe", "OE", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "Goe", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "yoe", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), Qe && (le.parent = Qe), !je)
          for (let Me = 0; Me < this.yE().meshes.length; Me++) {
            const ee = this.yE().meshes[Me];
            ee.parent === this && ee.clone(ee.name, le)
          }
        return le.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(le), le
      }
      dispose(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.uje(this), super.dispose(ee, Qe)
      }
      _serializeAsParent(ee) {
        super._serializeAsParent(ee), ee.parentId = this._sourceMesh.uniqueId, ee.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const le = this.clone("Clone of " + (this.name || this.id), ee || this.parent, !0, Qe && Qe.newSourcedMesh);
        le && je && je(this, le);
        for (const Me of this.getChildTransformNodes(!0)) Me.instantiateHierarchy(le, Qe, je);
        return le
      }
    }
    let ie = !1;

    function Ae(ee, Qe, je, le, Me) {
      for (let ae = 0; ae < Qe.length; ae++) {
        const Re = ee[Qe[ae]] ?? 0,
          ne = Me + je[ae];
        Re.toArray ? Re.toArray(le, ne) : Re.copyToArray ? Re.copyToArray(le, ne) : le[ne] = Re
      }
    }

    function we() {
      ie || (ie = !0, Re.b._instancedMeshFactory = (ee, Qe) => {
        const je = new Ke(ee, Qe);
        if (Qe.eZ) {
          je.eZ = {};
          for (const ee in Qe.eZ) je.eZ[ee] = Qe.eZ[ee]
        }
        return je
      }, Re.b.prototype.VV = function(ee, Qe) {
        if (!this.eZ) {
          this.eZ = {};
          for (const ee of this.instances) ee.eZ = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.Dw().getCaps().vertexArrayObject ? {} : void 0
        }), this.eZ[ee] = null, this._userInstancedBuffersStorage.strides[ee] = Qe;
        const je = this._userInstancedBuffersStorage;
        je.interleavedKinds = [], je.interleavedOffsets = [], je.interleavedRowStride = 0;
        for (const le in je.strides) je.interleavedKinds.push(le), je.interleavedOffsets.push(je.interleavedRowStride), je.interleavedRowStride += je.strides[le];
        je.interleavedData = new Float32Array(32 * je.interleavedRowStride);
        for (const le in je.interleavedBuffers) je.interleavedBuffers[le].buffer.dispose();
        je.interleavedBuffers = {}, je.vertexBuffers[ee] = null;
        for (const le of this.instances) le.eZ[ee] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, Re.b.prototype._processInstancedBuffers = function(ee, Qe) {
        const je = this._userInstancedBuffersStorage,
          le = je.interleavedRowStride;
        if (!le) return;
        const Me = ee ? ee.length : 0,
          ae = (Me + 1) * le;
        let Re = je.interleavedData;
        if (Re.length < ae) {
          let ee = Re.length;
          for (; ee < ae;) ee *= 2;
          Re = je.interleavedData = new Float32Array(ee)
        }
        const ne = je.interleavedKinds,
          Ye = je.interleavedOffsets;
        let oe = 0;
        Qe && (Ae(this.eZ, ne, Ye, Re, oe), oe += le);
        for (let re = 0; re < Me; re++) Ae(ee[re].eZ, ne, Ye, Re, oe), oe += le;
        let Ke = "shared",
          ie = je.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (Ke = this._instanceDataStorage.engine.currentRenderPassId, je.renderPasses || (je.renderPasses = {}), je.renderPasses[Ke] || (je.renderPasses[Ke] = {}), ie = je.renderPasses[Ke]);
        const we = je.interleavedBuffers[Ke];
        let fe = !we || we.data !== Re;
        for (let re = 0; !fe && re < ne.length; re++) fe = !ie[ne[re]];
        if (!fe) return void we.buffer.updateDirectly(Re, 0);
        we?.buffer.dispose();
        const Ne = new re.e(this.Dw(), Re, !0, le, !1, !0);
        for (let re = 0; re < ne.length; re++) {
          const ee = ne[re],
            Qe = Ne.createVertexBuffer(ee, Ye[re], je.strides[ee]);
          Qe.hashCode += Qe.byteOffset * 2 ** 24, ie[ee] = Qe
        }
        je.interleavedBuffers[Ke] = {
          buffer: Ne,
          data: Re
        }, this._invalidateInstanceVertexArrayObject()
      }, Re.b.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const ee in this._userInstancedBuffersStorage.vertexArrayObjects) this.Dw().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[ee]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, Re.b.prototype._disposeInstanceSpecificData = function() {
        for (const Qe in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[Qe].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const Qe in this.eZ) this._userInstancedBuffersStorage.vertexBuffers[Qe] && this._userInstancedBuffersStorage.vertexBuffers[Qe].dispose();
        const ee = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (ee) {
          for (const Qe in ee) ee[Qe].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.eZ = {}
      }, (0, oe.e)("BABYLON.InstancedMesh", Ke))
    }
  },
  44840: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ue,
      e: () => De,
      f: () => de
    });
    var le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe = je(40942),
      me = je(44522),
      pe = je(44462),
      ce = je(42664),
      ve = je(44447),
      Se = je(44849),
      he = je(44635),
      Ge = je(40916),
      Fe = je(41046),
      ge = je(44643),
      te = je(44558),
      Be = je(44852),
      ze = je(44859),
      Le = je(44876),
      Te = je(44718),
      Ue = je(44709),
      qe = je(44801),
      Je = je(44886),
      We = je(44862),
      Ce = je(44441),
      ye = je(42668),
      Ie = je(40959),
      He = je(44307),
      se = je(44587);
    class be {
      constructor(ee, Qe) {
        this.distanceOrScreenCoverage = ee, this.mesh = Qe
      }
    }
    class de {}
    class ke {
      constructor() {
        this.batchCache = new Xe(this), this.batchCacheReplacementModeInFrozenMode = new Xe(this), this.instancesBufferSize = 2048
      }
    }
    class Oe {
      constructor() {
        this.renderPasses = {}
      }
    }
    class Xe {
      constructor(ee) {
        this.parent = ee, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class xe {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class Ee {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const Ve = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class ue extends Le.c {
      static _GetDefaultSideOrientation(ee) {
        return ee || ue.FRONTSIDE
      }
      get useLODScreenCoverage() {
        return this._internalMeshDataInfo._useLODScreenCoverage
      }
      set useLODScreenCoverage(ee) {
        this._internalMeshDataInfo._useLODScreenCoverage = ee, this._sortLODLevels()
      }
      get computeBonesUsingShaders() {
        return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
      }
      set computeBonesUsingShaders(ee) {
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ee && (ee && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(te.m.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(te.m.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = ee, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new Pe.e), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new Pe.e), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new Pe.e), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new Pe.e), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new Pe.e), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(ee) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(ee)
      }
      get Goe() {
        return this.instances.length > 0
      }
      get hasThinInstances() {
        return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
      }
      get forcedInstanceCount() {
        return this._internalMeshDataInfo._forcedInstanceCount
      }
      set forcedInstanceCount(ee) {
        this._internalMeshDataInfo._forcedInstanceCount = ee
      }
      get sideOrientation() {
        return this._internalMeshDataInfo._sideOrientation
      }
      set sideOrientation(ee) {
        this._internalMeshDataInfo._sideOrientation = ee, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === ee || !this._scene.useRightHandedSystem && 0 === ee
      }
      get _effectiveSideOrientation() {
        return this._internalMeshDataInfo._effectiveSideOrientation
      }
      get overrideMaterialSideOrientation() {
        return this.sideOrientation
      }
      set overrideMaterialSideOrientation(ee) {
        this.sideOrientation = ee, this.material && (this.material.sideOrientation = null)
      }
      get overrideRenderingFillMode() {
        return this._internalMeshDataInfo._overrideRenderingFillMode
      }
      set overrideRenderingFillMode(ee) {
        this._internalMeshDataInfo._overrideRenderingFillMode = ee
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(ee) {
        ee && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (ee.sideOrientation = null), this._setMaterial(ee)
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
      set isUnIndexed(ee) {
        this._unIndexed !== ee && (this._unIndexed = ee, this._markSubMeshesAsAttributesDirty())
      }
      get worldMatrixInstancedBuffer() {
        const ee = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return ee ? ee.instancesData : void 0
      }
      get previousWorldMatrixInstancedBuffer() {
        const ee = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
        return ee ? ee.instancesPreviousData : void 0
      }
      get manualUpdateOfWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.manualUpdate
      }
      set manualUpdateOfWorldMatrixInstancedBuffer(ee) {
        this._instanceDataStorage.manualUpdate = ee
      }
      get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
        return this._instanceDataStorage.previousManualUpdate
      }
      set manualUpdateOfPreviousWorldMatrixInstancedBuffer(ee) {
        this._instanceDataStorage.previousManualUpdate = ee
      }
      get forceWorldMatrixInstancedBufferUpdate() {
        return this._instanceDataStorage.forceMatrixUpdates
      }
      set forceWorldMatrixInstancedBufferUpdate(ee) {
        this._instanceDataStorage.forceMatrixUpdates = ee
      }
      _copySource(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Me = this.yE();
        if (ee._geometry && ee._geometry.applyToMesh(this), ce.c.DeepCopy(ee, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Goe", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "OE", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "yoe", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = ee, Me.useClonedMeshMap && (ee._internalMeshDataInfo.meshMap || (ee._internalMeshDataInfo.meshMap = {}), ee._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = ee._originalBuilderSideOrientation, this._creationDataStorage = ee._creationDataStorage, ee._ranges) {
          const Qe = ee._ranges;
          for (const ee in Qe) Object.prototype.hasOwnProperty.call(Qe, ee) && Qe[ee] && this.createAnimationRange(ee, Qe[ee].from, Qe[ee].to)
        }
        if (ee.metadata && ee.metadata.clone ? this.metadata = ee.metadata.clone() : this.metadata = ee.metadata, this._internalMetadata = ee._internalMetadata, this.meshBlendingTag = ee.meshBlendingTag, ve.c && ve.c.HasTags(ee) && ve.c.AddTagsTo(this, ve.c.GetTags(ee, !0)), this.sG(ee.isEnabled(!1)), this.parent = ee.parent, this.setPivotMatrix(ee.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + ee.id, this.material = ee.material, !Qe) {
          const Me = ee.getDescendants(!0);
          for (let ee = 0; ee < Me.length; ee++) {
            const ae = Me[ee];
            ae._isMesh ? (Ve.parent = this, Ve.doNotCloneChildren = Qe, Ve.clonePhysicsImpostor = je, Ve.cloneThinInstances = le, ae.clone(this.name + "." + ae.name, Ve)) : ae.clone && ae.clone(this.name + "." + ae.name, this)
          }
        }
        if (ee.morphTargetManager && (this.morphTargetManager = ee.morphTargetManager), (0, He.d)(Me.getPhysicsEngine)) {
          const Qe = Me.getPhysicsEngine();
          if (je && Qe)
            if (1 === Qe.getPluginVersion()) {
              const je = Qe.getImpostorForPhysicsObject(ee);
              je && (this.physicsImpostor = je.clone(this))
            } else 2 === Qe.getPluginVersion() && ee.physicsBody && ee.physicsBody.clone(this)
        }
        for (let ae = 0; ae < Me.pT.length; ae++) {
          const Qe = Me.pT[ae];
          Qe.emitter === ee && Qe.clone(Qe.name, this)
        }
        if (this.skeleton = ee.skeleton, le && (ee._thinInstanceDataStorage.matrixData ? (this.nle("matrix", new Float32Array(ee._thinInstanceDataStorage.matrixData), 16, !ee._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = ee._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = ee._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = ee._thinInstanceDataStorage.matrixBufferSize, ee._userThinInstanceBuffersStorage)) {
          const Qe = ee._userThinInstanceBuffersStorage;
          for (const ee in Qe.data) this.nle(ee, new Float32Array(Qe.data[ee]), Qe.strides[ee], !Qe.vertexBuffers?.[ee]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[ee] = Qe.sizes[ee]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(ee) {
        let Qe, je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ae = arguments.length > 4 ? arguments[4] : void 0,
          Re = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(ee, je), this._internalMeshDataInfo = new Ee, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new xe, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = ue.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, je = this.yE(), this._instanceDataStorage = new Oe, this._instanceDataStorage.engine = je.Dw(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new ke), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (ee, Qe, je) => {
          ee && je && (this._uniformBuffer ? this.transferToEffect(Qe) : je.bindOnlyWorldMatrix(Qe))
        };
        let ne = !1;
        if (le && void 0 === le._addToSceneRootNodes) {
          const ee = le;
          Qe = ee.parent ?? null, Me = ee.source ?? null, ae = ee.doNotCloneChildren ?? !1, Re = ee.clonePhysicsImpostor ?? !0, ne = ee.cloneThinInstances ?? !1
        } else Qe = le;
        Me && this._copySource(Me, ae, Re, ne), null !== Qe && (this.parent = Qe), this._instanceDataStorage.hardwareInstancedRendering = this.Dw().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ee => {
          ee.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new Pe.e(this._internalMeshDataInfo._onMeshReadyObserverAdded), Me && Me.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const le = 0 === this.getTotalVertices() || Qe && Qe.doNotInstantiate && (!0 === Qe.doNotInstantiate || Qe.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), ee || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        le.parent = ee || this.parent, le.position = this.position.clone(), le.JK = this.JK.clone(), this.rotationQuaternion ? le.rotationQuaternion = this.rotationQuaternion.clone() : le.rotation = this.rotation.clone(), je && je(this, le);
        for (const Me of this.getChildTransformNodes(!0)) "InstancedMesh" === Me.getClassName() && "Mesh" === le.getClassName() && Me.Foe === this ? Me.instantiateHierarchy(le, {
          doNotInstantiate: Qe && Qe.doNotInstantiate || !1,
          newSourcedMesh: le
        }, je) : Me.instantiateHierarchy(le, Qe, je);
        return le
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(ee) {
        let Qe = super.toString(ee);
        if (Qe += ", n vertices: " + this.getTotalVertices(), Qe += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let je = 0; je < this.animations.length; je++) Qe += ", animation[0]: " + this.animations[je].toString(ee);
        if (ee)
          if (this._geometry) {
            const ee = this.xRe(),
              je = this.getVerticesData(te.m.PositionKind);
            je && ee && (Qe += ", flat shading: " + (je.length / 3 === ee.length ? "YES" : "NO"))
          } else Qe += ", flat shading: UNKNOWN";
        return Qe
      }
      _unBindEffect() {
        super._unBindEffect();
        for (const ee of this.instances) ee._unBindEffect()
      }
      get hasLODLevels() {
        return this._internalMeshDataInfo._LODLevels.length > 0
      }
      getLODLevels() {
        return this._internalMeshDataInfo._LODLevels
      }
      _sortLODLevels() {
        const ee = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
        this._internalMeshDataInfo._LODLevels.sort(((Qe, je) => Qe.distanceOrScreenCoverage < je.distanceOrScreenCoverage ? ee : Qe.distanceOrScreenCoverage > je.distanceOrScreenCoverage ? -ee : 0))
      }
      addLODLevel(ee, Qe) {
        if (Qe && Qe._masterMesh) return ye.d.Warn("You cannot use a mesh as LOD level twice"), this;
        const je = new be(ee, Qe);
        return this._internalMeshDataInfo._LODLevels.push(je), Qe && (Qe._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(ee) {
        const Qe = this._internalMeshDataInfo;
        for (let je = 0; je < Qe._LODLevels.length; je++) {
          const le = Qe._LODLevels[je];
          if (le.distanceOrScreenCoverage === ee) return le.mesh
        }
        return null
      }
      removeLODLevel(ee) {
        const Qe = this._internalMeshDataInfo;
        for (let je = 0; je < Qe._LODLevels.length; je++) Qe._LODLevels[je].mesh === ee && (Qe._LODLevels.splice(je, 1), ee && (ee._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(ee, Qe) {
        const je = this._internalMeshDataInfo;
        if (!je._LODLevels || 0 === je._LODLevels.length) return this;
        const le = Qe || this.wZ().loe,
          Me = ee.mode === he.b.ORTHOGRAPHIC_CAMERA ? ee.minZ : le.centerWorld.subtract(ee.globalPosition).length();
        let ae = Me,
          Re = 1;
        if (je._useLODScreenCoverage) {
          const Qe = ee.screenArea;
          let je = le.radiusWorld * ee.minZ / Me;
          je = je * je * Math.PI, ae = je / Qe, Re = -1
        }
        if (Re * je._LODLevels[je._LODLevels.length - 1].distanceOrScreenCoverage > Re * ae) return this.onLODLevelSelection && this.onLODLevelSelection(ae, this, this), this;
        for (let ne = 0; ne < je._LODLevels.length; ne++) {
          const ee = je._LODLevels[ne];
          if (Re * ee.distanceOrScreenCoverage < Re * ae) {
            if (ee.mesh) {
              if (4 === ee.mesh.delayLoadState) return ee.mesh._checkDelayState(), this;
              if (2 === ee.mesh.delayLoadState) return this;
              ee.mesh._preActivate(), ee.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(ae, this, ee.mesh), ee.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(ae, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(ee, Qe, je, le) {
        if (!this._geometry) return null;
        let Me = le ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ee]?.getFloatData(this.instances.length + 1, je || Qe && 1 !== this._geometry.meshes.length);
        return Me || (Me = this._geometry.getVerticesData(ee, Qe, je)), Me
      }
      copyVerticesData(ee, Qe) {
        this._geometry && this._geometry.copyVerticesData(ee, Qe)
      }
      getVertexBuffer(ee, Qe) {
        return this._geometry ? (Qe ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ee]) ?? this._geometry.getVertexBuffer(ee) : null
      }
      isVerticesDataPresent(ee, Qe) {
        return this._geometry ? !Qe && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[ee] || this._geometry.isVerticesDataPresent(ee) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ee)
      }
      isVertexBufferUpdatable(ee, Qe) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(ee);
        if (!Qe) {
          const Qe = this._userInstancedBuffersStorage?.vertexBuffers[ee];
          if (Qe) return Qe.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(ee)
      }
      getVerticesDataKinds(ee) {
        if (!this._geometry) {
          const ee = [];
          if (this._delayInfo)
            for (const Qe of this._delayInfo) ee.push(Qe);
          return ee
        }
        const Qe = this._geometry.getVerticesDataKinds();
        if (!ee && this._userInstancedBuffersStorage)
          for (const je in this._userInstancedBuffersStorage.vertexBuffers) - 1 === Qe.indexOf(je) && Qe.push(je);
        return Qe
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      xRe(ee, Qe) {
        return this._geometry ? this._geometry.xRe(ee, Qe) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(ee)) return !1;
        if (!this.fT || 0 === this.fT.length) return !0;
        if (!ee) return !0;
        const je = this.Dw(),
          le = this.yE(),
          Me = Qe || je.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const ae = this.material || le.defaultMaterial;
        if (ae)
          if (ae._storeEffectOnSubMeshes)
            for (const ne of this.fT) {
              const ee = ne.Mf();
              if (ee)
                if (ee._storeEffectOnSubMeshes) {
                  if (!ee.isReadyForSubMesh(this, ne, Me)) return !1
                } else if (!ee.isReady(this, Me)) return !1
            } else if (!ae.isReady(this, Me)) return !1;
        const Re = je.currentRenderPassId;
        for (const ne of this.lightSources) {
          const ee = ne.getShadowGenerators();
          if (!ee) continue;
          const Qe = ee.values();
          for (let le = Qe.next(); !0 !== le.done; le = Qe.next()) {
            const ee = le.value;
            if (ee && (!ee.getShadowMap()?.renderList || ee.getShadowMap()?.renderList && -1 !== ee.getShadowMap()?.renderList?.indexOf(this))) {
              const Qe = ee.getShadowMap().renderPassIds ?? [je.currentRenderPassId];
              for (let le = 0; le < Qe.length; ++le) {
                je.currentRenderPassId = Qe[le];
                for (const Qe of this.fT)
                  if (!ee.isReady(Qe, Me, Qe.Mf()?.needAlphaBlendingForMesh(this) ?? !1)) return je.currentRenderPassId = Re, !1
              }
              je.currentRenderPassId = Re
            }
          }
        }
        for (const ne of this._internalMeshDataInfo._LODLevels)
          if (ne.mesh && !ne.mesh.isReady(Me)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      af() {
        return this._internalMeshDataInfo._areNormalsFrozen = !0, this
      }
      unfreezeNormals() {
        return this._internalMeshDataInfo._areNormalsFrozen = !1, this
      }
      set overridenInstanceCount(ee) {
        this._instanceDataStorage.overridenInstanceCount = ee
      }
      _getInstanceDataStorage() {
        if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
        const ee = this._instanceDataStorage.engine.currentRenderPassId;
        let Qe = this._instanceDataStorage.renderPasses[ee];
        return Qe || (Qe = new ke, this._instanceDataStorage.renderPasses[ee] = Qe), Qe
      }
      _preActivate() {
        const ee = this._internalMeshDataInfo,
          Qe = this.yE().getRenderId();
        return ee._preActivateId === Qe || (ee._preActivateId = Qe, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(ee) {
        const Qe = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Qe.visibleInstances && (Qe.visibleInstances.intermediateDefaultRenderId = ee), this
      }
      _registerInstanceForRenderId(ee, Qe) {
        const je = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return je.visibleInstances || (je.visibleInstances = {
          defaultRenderId: Qe,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), je.visibleInstances[Qe] || (void 0 === je.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete je.visibleInstances[je.previousRenderId], je.previousRenderId = Qe, je.visibleInstances[Qe] = new Array), je.visibleInstances[Qe].push(ee), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.lf || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let ee, Qe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          je = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.wZ().isLocked) return this;
        ee = "object" === typeof Qe ? Qe : {
          applySkeleton: Qe,
          applyMorph: je
        };
        const le = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(ee, null, te.m.PositionKind), le), this
      }
      _createGlobalSubMesh(ee) {
        const Qe = this.getTotalVertices();
        if (!Qe || !this.xRe()) return null;
        if (this.fT && this.fT.length > 0) {
          const je = this.xRe();
          if (!je) return null;
          const le = je.length;
          let Me = !1;
          if (ee) Me = !0;
          else
            for (const ee of this.fT) {
              if (ee.indexStart + ee.indexCount > le) {
                Me = !0;
                break
              }
              if (ee.verticesStart + ee.verticesCount > Qe) {
                Me = !0;
                break
              }
            }
          if (!Me) return this.fT[0]
        }
        return this.releaseSubMeshes(), new Te.e(0, 0, Qe, 0, this.getTotalIndices() || (this.isUnIndexed ? Qe : 0), this)
      }
      subdivide(ee) {
        if (ee < 1) return;
        const Qe = this.getTotalIndices();
        let je = Qe / ee | 0,
          le = 0;
        for (; je % 3 !== 0;) je++;
        this.releaseSubMeshes();
        for (let Me = 0; Me < ee && !(le >= Qe); Me++) Te.e.CreateFromIndices(0, le, le + je >= Qe ? Qe - le : je, this, void 0, !1), le += je;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(ee, Qe, je, le);
        else {
          const le = new Be.b;
          le.set(Qe, ee);
          const Me = this.yE();
          new ze.b(ze.b.RandomId(), Me, le, je, this)
        }
        return this
      }
      removeVerticesData(ee) {
        this._geometry && this._geometry.removeVerticesData(ee)
      }
      markVerticesDataAsUpdatable(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const je = this.getVertexBuffer(ee);
        je && je.isUpdatable() !== Qe && this.setVerticesData(ee, this.getVerticesData(ee), Qe)
      }
      setVerticesBuffer(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = ze.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ee, je, Qe), this
      }
      updateVerticesData(ee, Qe, je, le) {
        return this._geometry ? (le ? (this.makeGeometryUnique(), this.updateVerticesData(ee, Qe, je, !1)) : this._geometry.updateVerticesData(ee, Qe, je), this) : this
      }
      updateMeshPositions(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const je = this.getVerticesData(te.m.PositionKind);
        if (!je) return this;
        if (ee(je), this.updateVerticesData(te.m.PositionKind, je, !1, !1), Qe) {
          const ee = this.xRe(),
            Qe = this.getVerticesData(te.m.NormalKind);
          if (!Qe) return this;
          Be.b.ComputeNormals(je, ee, Qe), this.updateVerticesData(te.m.NormalKind, Qe, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const ee = this._geometry,
          Qe = this._geometry.copy(ze.b.RandomId());
        return ee.releaseForMesh(this, !0), Qe.applyToMesh(this), this
      }
      setIndexBuffer(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Me = this._geometry;
        Me || (Me = new ze.b(ze.b.RandomId(), this.yE(), void 0, void 0, this)), Me.setIndexBuffer(ee, Qe, je, le)
      }
      setIndices(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(ee, Qe, je, le);
        else {
          const le = new Be.b;
          le.indices = ee;
          const Me = this.yE();
          new ze.b(ze.b.RandomId(), Me, le, je, this, Qe)
        }
        return this
      }
      updateIndices(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(ee, Qe, je), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(ee, Qe, je) {
        let le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const Me = this.yE().Dw();
        let ae;
        if (this._unIndexed)
          if (this._getRenderingFillMode(je) === Ue.b.WireFrameFillMode) ae = ee._getLinesIndexBuffer(this.xRe(), Me);
          else ae = null;
        else switch (this._getRenderingFillMode(je)) {
          case Ue.b.PointFillMode:
            ae = null;
            break;
          case Ue.b.WireFrameFillMode:
            ae = ee._getLinesIndexBuffer(this.xRe(), Me);
            break;
          default:
          case Ue.b.TriangleFillMode:
            ae = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(Qe, ae, le)
      }
      _bindDirect(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(ee), je && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const ee = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const Qe in ee) this._userInstancedBuffersStorage.vertexBuffers[Qe] = ee[Qe]
          }
          this._geometry._bind(ee, Qe, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(ee, Qe);
        return this
      }
      _draw(ee, Qe, je) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const le = this.yE().Dw(),
          Me = le._currentMaterialContext,
          ae = Me && Me.useVertexPulling;
        return this._unIndexed && Qe !== Ue.b.WireFrameFillMode || Qe == Ue.b.PointFillMode ? le.drawArraysType(Qe, ee.verticesStart, ee.verticesCount, this.forcedInstanceCount || je) : Qe == Ue.b.WireFrameFillMode ? le.drawElementsType(Qe, 0, ee._linesIndexCount, this.forcedInstanceCount || je) : ae ? le.drawArraysType(Qe, ee.indexStart, ee.indexCount, this.forcedInstanceCount || je) : le.drawElementsType(Qe, ee.indexStart, ee.indexCount, this.forcedInstanceCount || je), this
      }
      registerBeforeRender(ee) {
        return this.onBeforeRenderObservable.add(ee), this
      }
      unregisterBeforeRender(ee) {
        return this.onBeforeRenderObservable.removeCallback(ee), this
      }
      registerAfterRender(ee) {
        return this.onAfterRenderObservable.add(ee), this
      }
      unregisterAfterRender(ee) {
        return this.onAfterRenderObservable.removeCallback(ee), this
      }
      _getInstancesRenderList(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (Qe) return je.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[ee] = !1, je.batchCacheReplacementModeInFrozenMode.renderSelf[ee] = !0, je.batchCacheReplacementModeInFrozenMode;
          if (je.previousBatch) return je.previousBatch
        }
        const le = this.yE(),
          Me = le._isInIntermediateRendering(),
          ae = Me ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          Re = je.batchCache;
        if (Re.mustReturn = !1, Re.renderSelf[ee] = Qe || !ae && this.isEnabled() && this.isVisible, Re.visibleInstances[ee] = null, je.visibleInstances && !Qe) {
          const Qe = je.visibleInstances,
            ae = le.getRenderId(),
            ne = Me ? Qe.intermediateDefaultRenderId : Qe.defaultRenderId;
          Re.visibleInstances[ee] = Qe[ae], !Re.visibleInstances[ee] && ne && (Re.visibleInstances[ee] = Qe[ne])
        }
        return Re.hardwareInstancedRendering[ee] = !Qe && this._instanceDataStorage.hardwareInstancedRendering && null !== Re.visibleInstances[ee] && void 0 !== Re.visibleInstances[ee], je.previousBatch = Re, Re
      }
      _updateInstancedBuffers(ee, Qe, je, le, Me, ae) {
        const Re = Qe.visibleInstances[ee._id],
          ne = Re ? Re.length : 0,
          Ye = Qe.parent,
          re = this._instanceDataStorage;
        let oe = Ye.instancesBuffer,
          Ke = Ye.instancesPreviousBuffer,
          ie = 0,
          Ae = 0;
        const we = Qe.renderSelf[ee._id],
          fe = this._scene.floatingOriginOffset,
          Ne = !oe || je !== Ye.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !Ye.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || re.isFrozen && !Ne) Ae = (we ? 1 : 0) + ne;
        else {
          const Qe = this.getWorldMatrix();
          if (we) {
            this._scene.needsPreviousWorldMatrices && (re.masterMeshPreviousWorldMatrix ? (re.masterMeshPreviousWorldMatrix.copyToArray(Ye.instancesPreviousData, ie), re.masterMeshPreviousWorldMatrix.fC(Qe)) : (re.masterMeshPreviousWorldMatrix = Qe.clone(), re.masterMeshPreviousWorldMatrix.copyToArray(Ye.instancesPreviousData, ie))), Qe.copyToArray(Ye.instancesData, ie);
            const ee = Qe.XRe();
            Ye.instancesData[ie + 12] = ee[12] - fe.x, Ye.instancesData[ie + 13] = ee[13] - fe.y, Ye.instancesData[ie + 14] = ee[14] - fe.z, ie += 16, Ae++
          }
          if (Re) {
            if (ue.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ee.Mf()?.needAlphaBlendingForMesh(ee.getRenderingMesh())) {
              const ee = this._scene.activeCamera.globalPosition;
              for (let Qe = 0; Qe < Re.length; Qe++) {
                const je = Re[Qe];
                je._distanceToCamera = Ge.q.Distance(je.wZ().loe.centerWorld, ee)
              }
              Re.sort(((ee, Qe) => ee._distanceToCamera > Qe._distanceToCamera ? -1 : ee._distanceToCamera < Qe._distanceToCamera ? 1 : 0))
            }
            for (let ee = 0; ee < Re.length; ee++) {
              const Qe = Re[ee],
                je = Qe.getWorldMatrix();
              je.copyToArray(Ye.instancesData, ie), this._scene.needsPreviousWorldMatrices && (Qe._previousWorldMatrix ? (Qe._previousWorldMatrix.copyToArray(Ye.instancesPreviousData, ie), Qe._previousWorldMatrix.fC(je)) : (Qe._previousWorldMatrix = je.clone(), Qe._previousWorldMatrix.copyToArray(Ye.instancesPreviousData, ie)));
              const le = je.XRe();
              Ye.instancesData[ie + 12] = le[12] - fe.x, Ye.instancesData[ie + 13] = le[13] - fe.y, Ye.instancesData[ie + 14] = le[14] - fe.z, ie += 16, Ae++
            }
          }
        }
        if (Ne) {
          let ee;
          if (oe && oe.dispose(), Ke && Ke.dispose(), oe = new te.e(le, Ye.instancesData, !0, 16, !1, !0), Ye.instancesBuffer = oe, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.Dw().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) ee = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const Qe = this._instanceDataStorage.engine.currentRenderPassId;
            ee = this._userInstancedBuffersStorage.renderPasses[Qe], ee || (this._userInstancedBuffersStorage.renderPasses[Qe] = ee = {})
          }
          ee.world0 = oe.createVertexBuffer("world0", 0, 4), ee.world1 = oe.createVertexBuffer("world1", 4, 4), ee.world2 = oe.createVertexBuffer("world2", 8, 4), ee.world3 = oe.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Ke = new te.e(le, Ye.instancesPreviousData, !0, 16, !1, !0), Ye.instancesPreviousBuffer = Ke, ee.previousWorld0 = Ke.createVertexBuffer("previousWorld0", 0, 4), ee.previousWorld1 = Ke.createVertexBuffer("previousWorld1", 4, 4), ee.previousWorld2 = Ke.createVertexBuffer("previousWorld2", 8, 4), ee.previousWorld3 = Ke.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (oe.updateDirectly(Ye.instancesData, 0, Ae), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || Ke.updateDirectly(Ye.instancesPreviousData, 0, Ae));
        this._processInstancedBuffers(Re, we), ae && void 0 !== Me && (this.yE()._activeIndices.addCount(ee.indexCount * Ae, !1), le._currentDrawContext && (le._currentDrawContext.useInstancing = !0), this._bind(ee, ae, Me), this._draw(ee, Me, Ae)), !this._scene.needsPreviousWorldMatrices || Ne || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || Ke.updateDirectly(Ye.instancesData, 0, Ae)
      }
      _renderWithInstances(ee, Qe, je, le, Me) {
        const ae = je.visibleInstances[ee._id],
          Re = ae ? ae.length : 0,
          ne = je.parent,
          Ye = ne.instancesBufferSize,
          re = 16 * (Re + 1) * 4;
        for (; ne.instancesBufferSize < re;) ne.instancesBufferSize *= 2;
        return ne.instancesData && Ye == ne.instancesBufferSize || (ne.instancesData = new Float32Array(ne.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !ne.instancesPreviousData || Ye != ne.instancesBufferSize) && (ne.instancesPreviousData = new Float32Array(ne.instancesBufferSize / 4)), this._updateInstancedBuffers(ee, je, Ye, Me, Qe, le), Me.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(ee, Qe, je, le) {
        const Me = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.yE()._activeIndices.addCount(ee.indexCount * Me, !1), le._currentDrawContext && (le._currentDrawContext.useInstancing = !0), this._bind(ee, je, Qe), this._draw(ee, Qe, Me), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, Me) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), le.unbindInstanceAttributes()
      }
      _processInstancedBuffers(ee, Qe) {}
      _processRendering(ee, Qe, je, le, Me, ae, Re, ne) {
        const Ye = this.yE(),
          re = Ye.Dw();
        if (le = this._getRenderingFillMode(le), ae && Qe.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(Qe, le, je, re), this;
        if (ae) this._renderWithInstances(Qe, le, Me, je, re);
        else {
          re._currentDrawContext && (re._currentDrawContext.useInstancing = !1);
          let je = 0;
          Me.renderSelf[Qe._id] && (Re && Re(!1, ee.getWorldMatrix(), ne), je++, this._draw(Qe, le, this._instanceDataStorage.overridenInstanceCount));
          const ae = Me.visibleInstances[Qe._id];
          if (ae) {
            const ee = ae.length;
            je += ee;
            for (let je = 0; je < ee; je++) {
              const ee = ae[je].getWorldMatrix();
              Re && Re(!0, ee, ne), this._draw(Qe, le)
            }
          }
          Ye._activeIndices.addCount(Qe.indexCount * je, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ee?.instancesBuffer && (Qe && ee.instancesBuffer.dispose(), ee.instancesBuffer = null), ee?.instancesPreviousBuffer && (Qe && ee.instancesPreviousBuffer.dispose(), ee.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Qe in this._instanceDataStorage.renderPasses) {
          const je = this._instanceDataStorage.renderPasses[Qe];
          this._disposeInstanceDataStorageRenderPass(je, ee)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, ee), this._userInstancedBuffersStorage) {
          for (const Qe in this._userInstancedBuffersStorage.vertexBuffers) {
            const je = this._userInstancedBuffersStorage.vertexBuffers[Qe];
            je && (ee && je.dispose(), this._userInstancedBuffersStorage.vertexBuffers[Qe] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(ee)
      }
      _releaseRenderPassId(ee) {
        const Qe = this._instanceDataStorage.renderPasses[ee];
        if (Qe && (this._disposeInstanceDataStorageRenderPass(Qe, !0), delete this._instanceDataStorage.renderPasses[ee]), this._userInstancedBuffersStorage?.renderPasses) {
          const Qe = this._userInstancedBuffersStorage.renderPasses[ee];
          if (Qe)
            for (const ee in Qe) Qe[ee]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[ee]
        }
        const je = this._userInstancedBuffersStorage?.interleavedBuffers;
        je?.[ee] && (je[ee].buffer.dispose(), delete je[ee])
      }
      _freeze() {
        if (this.fT) {
          for (let ee = 0; ee < this.fT.length; ee++) this._getInstancesRenderList(ee);
          this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
        }
      }
      _unFreeze() {
        this._instanceDataStorage.isFrozen = !1;
        for (const ee in this._instanceDataStorage.renderPasses) {
          this._instanceDataStorage.renderPasses[ee].previousBatch = null
        }
        this._instanceDataStorage.dataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass.previousBatch = null)
      }
      renderWithRenderPassId(ee, Qe, je, le) {
        let Me = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const ae = this._scene.Dw(),
          Re = ae.currentRenderPassId;
        if (void 0 !== ee && (ae.currentRenderPassId = ee), le)(!Me || Me && le.isInFrustum(this._scene._frustumPlanes)) && this.render(le, !!Qe, je);
        else
          for (let ne = 0; ne < this.fT.length; ne++) {
            const ee = this.fT[ne];
            (!Me || Me && ee.isInFrustum(this._scene._frustumPlanes)) && this.render(ee, !!Qe, je)
          }
        return void 0 !== ee && (ae.currentRenderPassId = Re), this
      }
      directRender() {
        if (!this.fT) return this;
        for (const ee of this.fT) this.render(ee, !1);
        return this
      }
      render(ee, Qe, je) {
        const le = this.yE(),
          Me = le.Dw();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const ae = le.activeCameras?.length ?? 0,
          Re = ae > 1 && le.activeCamera === le.activeCameras[0] || ae <= 1,
          ne = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== Me.currentRenderPassId;
        if (Re && this._checkOcclusionQuery(ne) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const Ye = this._getInstancesRenderList(ee._id, !!je);
        if (Ye.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let re = 0,
          oe = null;
        this.ignoreCameraMaxZ && le.activeCamera && !le._isInIntermediateRendering() && (re = le.activeCamera.maxZ, oe = le.activeCamera, le.activeCamera.maxZ = 0, le.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const Ke = ee.getRenderingMesh(),
          ie = Ye.hardwareInstancedRendering[ee._id] || Ke.hasThinInstances || !!this._userInstancedBuffersStorage && !ee.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          Ae = this._instanceDataStorage,
          we = ee.Mf();
        if (!we) return oe && (oe.maxZ = re, le.updateTransformMatrix(!0)), this;
        if (Ae.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === we) {
          if (we._storeEffectOnSubMeshes && !ee._drawWrapper?._wasPreviouslyReady || !we._storeEffectOnSubMeshes && !we._getDrawWrapper()._wasPreviouslyReady) return oe && (oe.maxZ = re, le.updateTransformMatrix(!0)), this
        } else {
          if (we._storeEffectOnSubMeshes) {
            if (!we.isReadyForSubMesh(this, ee, ie)) return oe && (oe.maxZ = re, le.updateTransformMatrix(!0)), this
          } else if (!we.isReady(this, ie)) return oe && (oe.maxZ = re, le.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = we
        }
        if (Qe) {
          const ee = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === ee.alphaModes.length) Me.setAlphaMode(ee.alphaMode);
          else
            for (let Qe = 0; Qe < ee.alphaModes.length; Qe++) {
              const je = ee.alphaModes[Qe];
              Me.setAlphaMode(void 0 !== je ? je : 2, !1, Qe)
            }
        }
        let fe;
        fe = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? ee._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const Ne = fe?.effect ?? null;
        for (let he = 0, Ge = le._beforeRenderingMeshStage; he < Ge.length; he++) {
          Ge[he].action(this, ee, Ye, Ne)
        }
        if (!fe || !Ne) return oe && (oe.maxZ = re, le.updateTransformMatrix(!0)), this;
        const Pe = je || this;
        let me;
        if (!Ae.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const ee = Pe._getWorldMatrixDeterminant();
          me = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ee < 0 && (me = me === Ue.b.ClockWiseSideOrientation ? Ue.b.CounterClockWiseSideOrientation : Ue.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = me
        }
        const pe = this._internalMeshDataInfo._effectiveMaterial._preBind(fe, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && Me.setDepthWrite(!0);
        const ce = this._internalMeshDataInfo._effectiveMaterial,
          ve = ce.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), ie || this._bind(ee, Ne, ve, !1);
        const Se = Pe.getWorldMatrix();
        ce._storeEffectOnSubMeshes ? ce.bindForSubMesh(Se, this, ee) : ce.bind(Se, this);
        try {
          qe.b._BindAttachmentsForEffect(Me, Ne) && (!ce.backFaceCulling && ce.separateCullingPass && (Me.setState(!0, ce.zOffset, !1, !pe, ce.cullBackFaces, ce.stencil, ce.zOffsetUnits), this._processRendering(this, ee, Ne, ve, Ye, ie, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), Me.setState(!0, ce.zOffset, !1, pe, ce.cullBackFaces, ce.stencil, ce.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(ee)), this._processRendering(this, ee, Ne, ve, Ye, ie, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          qe.b._RestoreAttachments(Me)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let he = 0, Ge = le._afterRenderingMeshStage; he < Ge.length; he++) {
          Ge[he].action(this, ee, Ye, Ne)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), oe && (oe.maxZ = re, le.updateTransformMatrix(!0)), 2 !== le.performancePriority || Ae.isFrozen || this._freeze(), this
      }
      _renderRunFollower(ee, Qe) {
        const je = this._scene,
          le = je._engine;
        if (le.isWebGPU || ee._mesh !== this || 0 !== this.instances.length || this.render !== ue.prototype.render) return !1;
        const Me = ee.Mf();
        if (!Me || Me !== je._cachedMaterial || void 0 === Me._canBindRunFollower) return !1;
        const ae = ee._drawWrapper,
          Re = ae?.effect;
        if (!Re || Re !== je._cachedEffect || this.visibility !== je._cachedVisibility || ae._forceRebindOnNextCall) return !1;
        const ne = this.hasThinInstances;
        if (!ne && this._userInstancedBuffersStorage) return !1;
        if (!ae._wasPreviouslyReady || ae._wasPreviouslyUsingInstances !== ne) return !1;
        const Ye = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || je._isInIntermediateRendering() || 0 !== je._beforeRenderingMeshStage.length || 0 !== je._afterRenderingMeshStage.length || Ye._onBeforeRenderObservable?.hasObservers() || Ye._onBeforeBindObservable?.hasObservers() || Ye._onAfterRenderObservable?.hasObservers()) return !1;
        const re = this.occlusionType;
        if (void 0 !== re && re !== Le.c.OCCLUSION_TYPE_NONE || !Me._canBindRunFollower(je, le, this, ee, Re)) return !1;
        const oe = this._internalAbstractMeshDataInfo,
          Ke = oe._isActiveIntermediate;
        Ke ? oe._isActiveIntermediate = !1 : oe._isActive = !1;
        const ie = je.activeCameras?.length ?? 0;
        (ie > 1 && je.activeCamera === je.activeCameras[0] || ie <= 1) && this._checkOcclusionQuery(!1);
        const Ae = this._getInstancesRenderList(ee._id);
        if (Ae.mustReturn) return !0;
        if (!ne && !Ae.renderSelf[ee._id]) return Ke ? oe._isActiveIntermediate = !0 : oe._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (Ye._effectiveMaterial = Me, Qe)
          if (1 === Me.alphaModes.length) le.setAlphaMode(Me.alphaMode);
          else
            for (let fe = 0; fe < Me.alphaModes.length; fe++) {
              const ee = Me.alphaModes[fe];
              le.setAlphaMode(void 0 !== ee ? ee : 2, !1, fe)
            }
        if (Me.backFaceCulling || null !== Me.sideOrientation || Me._twoSidedLighting) {
          const ee = this._getWorldMatrixDeterminant();
          let Qe = Me._getEffectiveOrientation(this);
          ee < 0 && (Qe = Qe === Ue.b.ClockWiseSideOrientation ? Ue.b.CounterClockWiseSideOrientation : Ue.b.ClockWiseSideOrientation), Ye._effectiveSideOrientation = Qe
        }
        Me._preBind(ae, Ye._effectiveSideOrientation), Me.forceDepthWrite && le.setDepthWrite(!0);
        const we = Me.fillMode;
        return ne || this._bind(ee, Re, we, !1), Me._bindRunFollower(this.getWorldMatrix(), this, ee, Re), this._processRendering(this, ee, Re, we, Ae, ne, this._onBeforeDraw, Me), Me.unbind(), 2 === je.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(te.m.MatricesWeightsKind) && (this.isVerticesDataPresent(te.m.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const ee = this.getVerticesData(te.m.MatricesWeightsKind),
          Qe = ee.length;
        for (let je = 0; je < Qe; je += 4) {
          const Qe = ee[je] + ee[je + 1] + ee[je + 2] + ee[je + 3];
          if (0 === Qe) ee[je] = 1;
          else {
            const le = 1 / Qe;
            ee[je] *= le, ee[je + 1] *= le, ee[je + 2] *= le, ee[je + 3] *= le
          }
        }
        this.setVerticesData(te.m.MatricesWeightsKind, ee)
      }
      _normalizeSkinWeightsAndExtra() {
        const ee = this.getVerticesData(te.m.MatricesWeightsExtraKind),
          Qe = this.getVerticesData(te.m.MatricesWeightsKind),
          je = Qe.length;
        for (let le = 0; le < je; le += 4) {
          let je = Qe[le] + Qe[le + 1] + Qe[le + 2] + Qe[le + 3];
          if (je += ee[le] + ee[le + 1] + ee[le + 2] + ee[le + 3], 0 === je) Qe[le] = 1;
          else {
            const Me = 1 / je;
            Qe[le] *= Me, Qe[le + 1] *= Me, Qe[le + 2] *= Me, Qe[le + 3] *= Me, ee[le] *= Me, ee[le + 1] *= Me, ee[le + 2] *= Me, ee[le + 3] *= Me
          }
        }
        this.setVerticesData(te.m.MatricesWeightsKind, Qe), this.setVerticesData(te.m.MatricesWeightsKind, ee)
      }
      validateSkinning() {
        const ee = this.getVerticesData(te.m.MatricesWeightsExtraKind),
          Qe = this.getVerticesData(te.m.MatricesWeightsKind);
        if (null === Qe || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          cK: "not skinned"
        };
        const je = Qe.length;
        let le = 0,
          Me = 0,
          ae = 0,
          Re = 0;
        const ne = null === ee ? 4 : 8,
          Ye = [];
        for (let Ae = 0; Ae <= ne; Ae++) Ye[Ae] = 0;
        for (let Ae = 0; Ae < je; Ae += 4) {
          let je = Qe[Ae],
            re = je,
            oe = 0 === re ? 0 : 1;
          for (let Me = 1; Me < ne; Me++) {
            const ae = Me < 4 ? Qe[Ae + Me] : ee[Ae + Me - 4];
            ae > je && le++, 0 !== ae && oe++, re += ae, je = ae
          }
          if (Ye[oe]++, oe > ae && (ae = oe), 0 === re) Me++;
          else {
            const je = 1 / re;
            let le = 0;
            for (let Me = 0; Me < ne; Me++) le += Me < 4 ? Math.abs(Qe[Ae + Me] - Qe[Ae + Me] * je) : Math.abs(ee[Ae + Me - 4] - ee[Ae + Me - 4] * je);
            le > .001 && Re++
          }
        }
        const re = this.skeleton.bones.length,
          oe = this.getVerticesData(te.m.MatricesIndicesKind),
          Ke = this.getVerticesData(te.m.MatricesIndicesExtraKind);
        let ie = 0;
        for (let Ae = 0; Ae < je; Ae += 4)
          for (let ee = 0; ee < ne; ee++) {
            const Qe = ee < 4 ? oe[Ae + ee] : Ke[Ae + ee - 4];
            (Qe >= re || Qe < 0) && ie++
          }
        return {
          skinned: !0,
          valid: 0 === Me && 0 === Re && 0 === ie,
          cK: "Number of Weights = " + je / 4 + "\nMaximum influences = " + ae + "\nMissing Weights = " + Me + "\nNot Sorted = " + le + "\nNot Normalized = " + Re + "\nWeightCounts = [" + Ye + "]\nNumber of bones = " + re + "\nBad Bone Indices = " + ie
        }
      }
      _checkDelayState() {
        const ee = this.yE();
        return this._geometry ? this._geometry.load(ee) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(ee)), this
      }
      _queueLoad(ee) {
        ee.addPendingData(this);
        const Qe = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const je = await ee._loadDelayedFileAsync(this.delayLoadingFile, Qe, !0);
            je instanceof ArrayBuffer ? this._delayLoadingFunction(je, this) : this._delayLoadingFunction(JSON.parse(je), this);
            for (const ee of this.instances) ee.refreshBoundingInfo(), ee._syncSubMeshes();
            this.delayLoadState = 1, ee.removePendingData(this)
          } catch (je) {
            ee.removePendingData(this), ee.mq || ye.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${je}`)
          }
        })(), this
      }
      isInFrustum(ee) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(ee) && (this._checkDelayState(), !0))
      }
      setMaterialById(ee) {
        const Qe = this.yE().materials;
        let je;
        for (je = Qe.length - 1; je > -1; je--)
          if (Qe[je].id === ee) return this.material = Qe[je], this;
        const le = this.yE().multiMaterials;
        for (je = le.length - 1; je > -1; je--)
          if (le[je].id === ee) return this.material = le[je], this;
        return this
      }
      getAnimatables() {
        const ee = [];
        return this.material && ee.push(this.material), this.skeleton && ee.push(this.skeleton), ee
      }
      bakeTransformIntoVertices(ee) {
        if (!this.isVerticesDataPresent(te.m.PositionKind)) return this;
        const Qe = this.fT.splice(0);
        this._resetPointsArrayCache();
        let je = this.getVerticesData(te.m.PositionKind);
        const le = Ge.q.Zero();
        let Me;
        for (Me = 0; Me < je.length; Me += 3) Ge.q.TransformCoordinatesFromFloatsToRef(je[Me], je[Me + 1], je[Me + 2], ee, le).toArray(je, Me);
        if (this.setVerticesData(te.m.PositionKind, je, this.getVertexBuffer(te.m.PositionKind).isUpdatable()), this.isVerticesDataPresent(te.m.NormalKind)) {
          for (je = this.getVerticesData(te.m.NormalKind), Me = 0; Me < je.length; Me += 3) Ge.q.TransformNormalFromFloatsToRef(je[Me], je[Me + 1], je[Me + 2], ee, le).normalize().toArray(je, Me);
          this.setVerticesData(te.m.NormalKind, je, this.getVertexBuffer(te.m.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(te.m.TangentKind)) {
          for (je = this.getVerticesData(te.m.TangentKind), Me = 0; Me < je.length; Me += 4) Ge.q.TransformNormalFromFloatsToRef(je[Me], je[Me + 1], je[Me + 2], ee, le).normalize().toArray(je, Me);
          this.setVerticesData(te.m.TangentKind, je, this.getVertexBuffer(te.m.TangentKind).isUpdatable())
        }
        return ee.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.fT = Qe, this
      }
      bakeCurrentTransformIntoVertices() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(ee), this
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
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (Qe && void 0 === Qe._addToSceneRootNodes) {
          const je = Qe;
          return Ve.source = this, Ve.doNotCloneChildren = je.doNotCloneChildren, Ve.clonePhysicsImpostor = je.clonePhysicsImpostor, Ve.cloneThinInstances = je.cloneThinInstances, new ue(ee, this.yE(), Ve)
        }
        return new ue(ee, this.yE(), Qe, this, je, le)
      }
      dispose(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const je = this._internalMeshDataInfo;
        if (je._onBeforeDrawObservable && je._onBeforeDrawObservable.clear(), je._onBeforeBindObservable && je._onBeforeBindObservable.clear(), je._onBeforeRenderObservable && je._onBeforeRenderObservable.clear(), je._onAfterRenderObservable && je._onAfterRenderObservable.clear(), je._onBetweenPassObservable && je._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (je.meshMap)
            for (const ee in je.meshMap) {
              const Qe = je.meshMap[ee];
              Qe && (Qe._internalMeshDataInfo._source = null, je.meshMap[ee] = void 0)
            }
          je._source && je._source._internalMeshDataInfo.meshMap && (je._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const ee = this.yE().meshes;
          for (const Qe of ee) {
            const ee = Qe;
            ee._internalMeshDataInfo && ee._internalMeshDataInfo._source && ee._internalMeshDataInfo._source === this && (ee._internalMeshDataInfo._source = null)
          }
        }
        je._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(ee, Qe)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(ee, Qe, je, le, Me, ae) {
        let Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          ne = arguments.length > 7 ? arguments[7] : void 0;
        const Ye = this.yE();
        return (0, pe.p)(ee, (ee => {
          const ne = ee.width,
            Ye = ee.height,
            re = this.Dw().createCanvas(ne, Ye).getContext("2d");
          re.drawImage(ee, 0, 0);
          const oe = re.getImageData(0, 0, ne, Ye).data;
          this.applyDisplacementMapFromBuffer(oe, ne, Ye, Qe, je, Me, ae, Re), le && le(this)
        }), ne || (() => {}), Ye.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(ee, Qe, je, le, Me, ae, Re) {
        let ne = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(te.m.PositionKind) || !this.isVerticesDataPresent(te.m.NormalKind) || !this.isVerticesDataPresent(te.m.UVKind)) return ye.d.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const Ye = this.getVerticesData(te.m.PositionKind, !0, !0),
          re = this.getVerticesData(te.m.NormalKind),
          oe = this.getVerticesData(te.m.UVKind);
        let Ke = Ge.q.Zero();
        const ie = Ge.q.Zero(),
          Ae = Ge.o.Zero();
        ae = ae || Ge.o.Zero(), Re = Re || new Ge.o(1, 1);
        for (let we = 0; we < Ye.length; we += 3) {
          Ge.q.FromArrayToRef(Ye, we, Ke), Ge.q.FromArrayToRef(re, we, ie), Ge.o.FromArrayToRef(oe, we / 3 * 2, Ae);
          const ne = 4 * ((Math.abs(Ae.x * Re.x + ae.x % 1) * (Qe - 1) % Qe | 0) + (Math.abs(Ae.y * Re.y + ae.y % 1) * (je - 1) % je | 0) * Qe),
            fe = .3 * (ee[ne] / 255) + .59 * (ee[ne + 1] / 255) + .11 * (ee[ne + 2] / 255);
          ie.normalize(), ie.scaleInPlace(le + (Me - le) * fe), Ke = Ke.add(ie), Ke.toArray(Ye, we)
        }
        return Be.b.ComputeNormals(Ye, this.xRe(), re), ne ? (this.setVerticesData(te.m.PositionKind, Ye), this.setVerticesData(te.m.NormalKind, re), this.setVerticesData(te.m.UVKind, oe)) : (this.updateVerticesData(te.m.PositionKind, Ye), this.updateVerticesData(te.m.NormalKind, re)), this
      }
      _getFlattenedNormals(ee, Qe) {
        const je = new Float32Array(3 * ee.length);
        let le = 0;
        const Me = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let ae = 0; ae < ee.length; ae += 3) {
          const Re = Ge.q.FromArray(Qe, 3 * ee[ae]),
            ne = Ge.q.FromArray(Qe, 3 * ee[ae + 1]),
            Ye = Ge.q.FromArray(Qe, 3 * ee[ae + 2]),
            re = Re.subtract(ne),
            oe = Ye.subtract(ne),
            Ke = Ge.q.Normalize(Ge.q.Cross(re, oe));
          Me && Ke.scaleInPlace(-1);
          for (let ee = 0; ee < 3; ee++) je[le++] = Ke.x, je[le++] = Ke.y, je[le++] = Ke.z
        }
        return je
      }
      _convertToUnIndexedMesh() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = this.getVerticesDataKinds().filter((ee => !this.getVertexBuffer(ee)?.getIsInstanced())),
          je = this.xRe(!1, !0),
          le = {},
          Me = (ee, Qe) => {
            const le = new Float32Array(je.length * Qe);
            let Me = 0;
            for (let ae = 0; ae < je.length; ae++)
              for (let Re = 0; Re < Qe; Re++) le[Me++] = ee[je[ae] * Qe + Re];
            return le
          },
          ae = this.wZ(),
          Re = this.geometry ? this.fT.slice(0) : [];
        for (const ne of Qe) le[ne] = this.getVerticesData(ne);
        for (const ne of Qe) {
          const Qe = this.getVertexBuffer(ne),
            ae = Qe.getSize();
          if (ee && ne === te.m.NormalKind) {
            const ee = this._getFlattenedNormals(je, le[te.m.PositionKind]);
            this.setVerticesData(te.m.NormalKind, ee, Qe.isUpdatable(), ae)
          } else this.setVerticesData(ne, Me(le[ne], ae), Qe.isUpdatable(), ae)
        }
        if (this.morphTargetManager) {
          for (let Qe = 0; Qe < this.morphTargetManager.numTargets; Qe++) {
            const le = this.morphTargetManager.getTarget(Qe),
              ae = le.getPositions();
            le.Uoe(Me(ae, 3));
            const Re = le.getNormals();
            Re && le.setNormals(ee ? this._getFlattenedNormals(je, ae) : Me(Re, 3));
            const ne = le.getTangents();
            ne && le.setTangents(Me(ne, 3));
            const Ye = le.getUVs();
            Ye && le.setUVs(Me(Ye, 2));
            const re = le.getColors();
            re && le.setColors(Me(re, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let ne = 0; ne < je.length; ne++) je[ne] = ne;
        this.setIndices(je), this._unIndexed = !0, this.releaseSubMeshes();
        for (const ne of Re) {
          const ee = ne.wZ();
          Te.e.AddToMesh(ne.materialIndex, ne.indexStart, ne.indexCount, ne.indexStart, ne.indexCount, this).setBoundingInfo(ee)
        }
        return this.setBoundingInfo(ae), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = Be.b.ExtractFromMesh(this);
        let je;
        if (ee && this.isVerticesDataPresent(te.m.NormalKind) && Qe.normals) {
          for (je = 0; je < Qe.normals.length; je++) Qe.normals[je] *= -1;
          this.setVerticesData(te.m.NormalKind, Qe.normals, this.isVertexBufferUpdatable(te.m.NormalKind))
        }
        if (Qe.indices) {
          let ee;
          for (je = 0; je < Qe.indices.length; je += 3) ee = Qe.indices[je + 1], Qe.indices[je + 1] = Qe.indices[je + 2], Qe.indices[je + 2] = ee;
          this.setIndices(Qe.indices, null, this.isVertexBufferUpdatable(te.m.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const Qe = Be.b.ExtractFromMesh(this),
          je = Qe.indices && !Array.isArray(Qe.indices) && Array.from ? Array.from(Qe.indices) : Qe.indices,
          le = Qe.positions && !Array.isArray(Qe.positions) && Array.from ? Array.from(Qe.positions) : Qe.positions,
          Me = Qe.uvs && !Array.isArray(Qe.uvs) && Array.from ? Array.from(Qe.uvs) : Qe.uvs,
          ae = Qe.normals && !Array.isArray(Qe.normals) && Array.from ? Array.from(Qe.normals) : Qe.normals;
        if (je && le) {
          Qe.indices = je, Qe.positions = le, Me && (Qe.uvs = Me), ae && (Qe.normals = ae);
          const Re = ee + 1,
            ne = [];
          for (let ee = 0; ee < Re + 1; ee++) ne[ee] = [];
          let Ye, re;
          const oe = new Ge.q(0, 0, 0),
            Ke = new Ge.q(0, 0, 0),
            ie = new Ge.o(0, 0),
            Ae = [],
            we = [],
            fe = [];
          let Ne, Pe, me, pe = le.length;
          Me && (Pe = Me.length), ae && (me = ae.length);
          for (let ee = 0; ee < je.length; ee += 3) {
            we[0] = je[ee], we[1] = je[ee + 1], we[2] = je[ee + 2];
            for (let ee = 0; ee < 3; ee++)
              if (Ye = we[ee], re = we[(ee + 1) % 3], void 0 === fe[Ye] && void 0 === fe[re] ? (fe[Ye] = [], fe[re] = []) : (void 0 === fe[Ye] && (fe[Ye] = []), void 0 === fe[re] && (fe[re] = [])), void 0 === fe[Ye][re] && void 0 === fe[re][Ye]) {
                fe[Ye][re] = [], oe.x = (le[3 * re] - le[3 * Ye]) / Re, oe.y = (le[3 * re + 1] - le[3 * Ye + 1]) / Re, oe.z = (le[3 * re + 2] - le[3 * Ye + 2]) / Re, ae && (Ke.x = (ae[3 * re] - ae[3 * Ye]) / Re, Ke.y = (ae[3 * re + 1] - ae[3 * Ye + 1]) / Re, Ke.z = (ae[3 * re + 2] - ae[3 * Ye + 2]) / Re), Me && (ie.x = (Me[2 * re] - Me[2 * Ye]) / Re, ie.y = (Me[2 * re + 1] - Me[2 * Ye + 1]) / Re), fe[Ye][re].push(Ye);
                for (let ee = 1; ee < Re; ee++) fe[Ye][re].push(le.length / 3), le[pe++] = le[3 * Ye] + ee * oe.x, le[pe++] = le[3 * Ye + 1] + ee * oe.y, le[pe++] = le[3 * Ye + 2] + ee * oe.z, ae && (ae[me++] = ae[3 * Ye] + ee * Ke.x, ae[me++] = ae[3 * Ye + 1] + ee * Ke.y, ae[me++] = ae[3 * Ye + 2] + ee * Ke.z), Me && (Me[Pe++] = Me[2 * Ye] + ee * ie.x, Me[Pe++] = Me[2 * Ye + 1] + ee * ie.y);
                fe[Ye][re].push(re), fe[re][Ye] = [], Ne = fe[Ye][re].length;
                for (let ee = 0; ee < Ne; ee++) fe[re][Ye][ee] = fe[Ye][re][Ne - 1 - ee]
              } ne[0][0] = je[ee], ne[1][0] = fe[je[ee]][je[ee + 1]][1], ne[1][1] = fe[je[ee]][je[ee + 2]][1];
            for (let Qe = 2; Qe < Re; Qe++) {
              ne[Qe][0] = fe[je[ee]][je[ee + 1]][Qe], ne[Qe][Qe] = fe[je[ee]][je[ee + 2]][Qe], oe.x = (le[3 * ne[Qe][Qe]] - le[3 * ne[Qe][0]]) / Qe, oe.y = (le[3 * ne[Qe][Qe] + 1] - le[3 * ne[Qe][0] + 1]) / Qe, oe.z = (le[3 * ne[Qe][Qe] + 2] - le[3 * ne[Qe][0] + 2]) / Qe, ae && (Ke.x = (ae[3 * ne[Qe][Qe]] - ae[3 * ne[Qe][0]]) / Qe, Ke.y = (ae[3 * ne[Qe][Qe] + 1] - ae[3 * ne[Qe][0] + 1]) / Qe, Ke.z = (ae[3 * ne[Qe][Qe] + 2] - ae[3 * ne[Qe][0] + 2]) / Qe), Me && (ie.x = (Me[2 * ne[Qe][Qe]] - Me[2 * ne[Qe][0]]) / Qe, ie.y = (Me[2 * ne[Qe][Qe] + 1] - Me[2 * ne[Qe][0] + 1]) / Qe);
              for (let ee = 1; ee < Qe; ee++) ne[Qe][ee] = le.length / 3, le[pe++] = le[3 * ne[Qe][0]] + ee * oe.x, le[pe++] = le[3 * ne[Qe][0] + 1] + ee * oe.y, le[pe++] = le[3 * ne[Qe][0] + 2] + ee * oe.z, ae && (ae[me++] = ae[3 * ne[Qe][0]] + ee * Ke.x, ae[me++] = ae[3 * ne[Qe][0] + 1] + ee * Ke.y, ae[me++] = ae[3 * ne[Qe][0] + 2] + ee * Ke.z), Me && (Me[Pe++] = Me[2 * ne[Qe][0]] + ee * ie.x, Me[Pe++] = Me[2 * ne[Qe][0] + 1] + ee * ie.y)
            }
            ne[Re] = fe[je[ee + 1]][je[ee + 2]], Ae.push(ne[0][0], ne[1][0], ne[1][1]);
            for (let ee = 1; ee < Re; ee++) {
              let Qe;
              for (Qe = 0; Qe < ee; Qe++) Ae.push(ne[ee][Qe], ne[ee + 1][Qe], ne[ee + 1][Qe + 1]), Ae.push(ne[ee][Qe], ne[ee + 1][Qe + 1], ne[ee][Qe + 1]);
              Ae.push(ne[ee][Qe], ne[ee + 1][Qe], ne[ee + 1][Qe + 1])
            }
          }
          Qe.indices = Ae, Qe.applyToMesh(this, this.isVertexBufferUpdatable(te.m.PositionKind))
        } else ye.d.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const ee = Be.b.ExtractFromMesh(this),
          Qe = ee.uvs,
          je = ee.indices,
          le = ee.positions,
          Me = ee.colors,
          ae = ee.matricesIndices,
          Re = ee.matricesWeights,
          ne = ee.matricesIndicesExtra,
          Ye = ee.matricesWeightsExtra;
        if (void 0 === je || void 0 === le || null === je || null === le) ye.d.Warn("VertexData contains empty entries");
        else {
          const re = [],
            oe = [],
            Ke = [],
            ie = [],
            Ae = [],
            we = [],
            fe = [],
            Ne = [];
          let Pe, me = 0;
          const pe = {};
          let ce, ve;
          for (let ee = 0; ee < je.length; ee += 3) {
            ve = [je[ee], je[ee + 1], je[ee + 2]], Pe = [];
            for (let ee = 0; ee < 3; ee++) {
              Pe[ee] = "";
              for (let Qe = 0; Qe < 3; Qe++) Math.abs(le[3 * ve[ee] + Qe]) < 1e-8 && (le[3 * ve[ee] + Qe] = 0), Pe[ee] += le[3 * ve[ee] + Qe] + "|"
            }
            if (Pe[0] != Pe[1] && Pe[0] != Pe[2] && Pe[1] != Pe[2])
              for (let ee = 0; ee < 3; ee++) {
                if (ce = pe[Pe[ee]], void 0 === ce) {
                  pe[Pe[ee]] = me, ce = me++;
                  for (let Qe = 0; Qe < 3; Qe++) re.push(le[3 * ve[ee] + Qe]);
                  if (null !== Me && void 0 !== Me)
                    for (let Qe = 0; Qe < 4; Qe++) ie.push(Me[4 * ve[ee] + Qe]);
                  if (null !== Qe && void 0 !== Qe)
                    for (let je = 0; je < 2; je++) Ke.push(Qe[2 * ve[ee] + je]);
                  if (null !== ae && void 0 !== ae)
                    for (let Qe = 0; Qe < 4; Qe++) Ae.push(ae[4 * ve[ee] + Qe]);
                  if (null !== Re && void 0 !== Re)
                    for (let Qe = 0; Qe < 4; Qe++) we.push(Re[4 * ve[ee] + Qe]);
                  if (null !== ne && void 0 !== ne)
                    for (let Qe = 0; Qe < 4; Qe++) fe.push(ne[4 * ve[ee] + Qe]);
                  if (null !== Ye && void 0 !== Ye)
                    for (let Qe = 0; Qe < 4; Qe++) Ne.push(Ye[4 * ve[ee] + Qe])
                }
                oe.push(ce)
              }
          }
          const Se = [];
          Be.b.ComputeNormals(re, oe, Se), ee.positions = re, ee.indices = oe, ee.normals = Se, null !== Qe && void 0 !== Qe && (ee.uvs = Ke), null !== Me && void 0 !== Me && (ee.colors = ie), null !== ae && void 0 !== ae && (ee.matricesIndices = Ae), null !== Re && void 0 !== Re && (ee.matricesWeights = we), null !== ne && void 0 !== ne && (ee.matricesIndicesExtra = fe), null !== Re && void 0 !== Re && (ee.matricesWeightsExtra = Ne), ee.applyToMesh(this, this.isVertexBufferUpdatable(te.m.PositionKind))
        }
      }
      static _instancedMeshFactory(ee, Qe) {
        throw (0, He.m)("InstancedMesh")
      }
      static _PhysicsImpostorParser(ee, Qe, je) {
        throw (0, He.m)("PhysicsImpostor")
      }
      createInstance(ee) {
        const Qe = ue._instancedMeshFactory(ee, this);
        return Qe.parent = this.parent, Qe
      }
      synchronizeInstances() {
        for (let ee = 0; ee < this.instances.length; ee++) {
          this.instances[ee]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(ee) {
        const Qe = this.xRe(),
          je = this.getVerticesData(te.m.PositionKind);
        if (!je || !Qe) return this;
        const le = [];
        for (let ae = 0; ae < je.length; ae += 3) le.push(Ge.q.FromArray(je, ae));
        const Me = [];
        return me.c.SyncAsyncForLoop(le.length, 40, (ee => {
          const Qe = le.length - 1 - ee,
            je = le[Qe];
          for (let ae = 0; ae < Qe; ++ae) {
            const ee = le[ae];
            if (je.equals(ee)) {
              Me[Qe] = ae;
              break
            }
          }
        }), (() => {
          for (let ee = 0; ee < Qe.length; ++ee) Qe[ee] = Me[Qe[ee]] || Qe[ee];
          const je = this.fT.slice(0);
          this.setIndices(Qe), this.fT = je, ee && ee(this)
        })), this
      }
      serialize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        ee.name = this.name, ee.id = this.id, ee.uniqueId = this.uniqueId, ee.type = this.getClassName(), ve.c && ve.c.HasTags(this) && (ee.tags = ve.c.GetTags(this)), ee.position = this.position.XRe(), this.rotationQuaternion ? ee.rotationQuaternion = this.rotationQuaternion.XRe() : this.rotation && (ee.rotation = this.rotation.XRe()), ee.JK = this.JK.XRe(), this._postMultiplyPivotMatrix ? ee.pivotMatrix = this.getPivotMatrix().XRe() : ee.localMatrix = this.getPivotMatrix().XRe(), ee.isEnabled = this.isEnabled(!1), ee.isVisible = this.isVisible, ee.infiniteDistance = this.infiniteDistance, ee.pickable = this.AN, ee.receiveShadows = this.receiveShadows, ee.billboardMode = this.billboardMode, ee.visibility = this.visibility, ee.ef = this.ef, ee.checkCollisions = this.checkCollisions, ee.ellipsoid = this.ellipsoid.XRe(), ee.ellipsoidOffset = this.ellipsoidOffset.XRe(), ee.lf = this.lf, ee.isBlocker = this.isBlocker, ee.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (ee.QV = !0), this.parent && this.parent._serializeAsParent(ee), ee.isUnIndexed = this.isUnIndexed;
        const Qe = this._geometry;
        if (Qe && this.fT) {
          ee.geometryUniqueId = Qe.uniqueId, ee.geometryId = Qe.id, ee.fT = [];
          for (let Qe = 0; Qe < this.fT.length; Qe++) {
            const je = this.fT[Qe];
            ee.fT.push({
              materialIndex: je.materialIndex,
              verticesStart: je.verticesStart,
              verticesCount: je.verticesCount,
              indexStart: je.indexStart,
              indexCount: je.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (ee.materialUniqueId = this.material.uniqueId, ee.materialId = this.material.id) : (this.material = null, ee.materialUniqueId = this._scene.defaultMaterial.uniqueId, ee.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (ee.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (ee.skeletonId = this.skeleton.id, ee.skeletonUniqueId = this.skeleton.uniqueId, ee.numBoneInfluencers = this.numBoneInfluencers), this.yE()._getComponent(se.b.NAME_PHYSICSENGINE)) {
          const Qe = this.getPhysicsImpostor?.();
          Qe && (ee.physicsMass = Qe.getParam("RK"), ee.physicsFriction = Qe.getParam("friction"), ee.physicsRestitution = Qe.getParam("RK"), ee.physicsImpostor = Qe.type)
        }
        this.metadata && (ee.metadata = this.metadata), 0 !== this.meshBlendingTag && (ee.meshBlendingTag = this.meshBlendingTag), ee.instances = [];
        for (let je = 0; je < this.instances.length; je++) {
          const Qe = this.instances[je];
          if (Qe.doNotSerialize) continue;
          const le = {
            name: Qe.name,
            id: Qe.id,
            isEnabled: Qe.isEnabled(!1),
            isVisible: Qe.isVisible,
            AN: Qe.AN,
            checkCollisions: Qe.checkCollisions,
            position: Qe.position.XRe(),
            JK: Qe.JK.XRe()
          };
          if (Qe.parent && Qe.parent._serializeAsParent(le), Qe.rotationQuaternion ? le.rotationQuaternion = Qe.rotationQuaternion.XRe() : Qe.rotation && (le.rotation = Qe.rotation.XRe()), this.yE()._getComponent(se.b.NAME_PHYSICSENGINE)) {
            const ee = Qe.getPhysicsImpostor?.();
            ee && (le.physicsMass = ee.getParam("RK"), le.physicsFriction = ee.getParam("friction"), le.physicsRestitution = ee.getParam("RK"), le.physicsImpostor = ee.type)
          }
          Qe.metadata && (le.metadata = Qe.metadata), Qe.actionManager && (le.actions = Qe.actionManager.serialize(Qe.name)), ee.instances.push(le), Ce.c.AppendSerializedAnimations(Qe, le), le.tN = Qe.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (ee.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.uMe
          }, this._userThinInstanceBuffersStorage)) {
          const Qe = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const ee in this._userThinInstanceBuffersStorage.data) Qe.data[ee] = Array.from(this._userThinInstanceBuffersStorage.data[ee]), Qe.sizes[ee] = this._userThinInstanceBuffersStorage.sizes[ee], Qe.strides[ee] = this._userThinInstanceBuffersStorage.strides[ee];
          ee.thinInstances.userThinInstance = Qe
        }
        return Ce.c.AppendSerializedAnimations(this, ee), ee.tN = this.serializeAnimationRanges(), ee.layerMask = this.layerMask, ee.alphaIndex = this.alphaIndex, ee.hasVertexAlpha = this.hasVertexAlpha, ee.overlayAlpha = this.overlayAlpha, ee.overlayColor = this.overlayColor.XRe(), ee.renderOverlay = this.renderOverlay, ee.applyFog = this.applyFog, this.actionManager && (ee.actions = this.actionManager.serialize(this.name)), ee
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const ee = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (ee && ee.vertexCount) {
          if (ee.vertexCount !== this.getTotalVertices()) return ye.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (ee.isUsingTextureForTargets) return;
          for (let Qe = 0; Qe < ee.numInfluencers; Qe++) {
            const je = ee.getActiveTarget(Qe),
              le = je.getPositions();
            if (!le) return void ye.d.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(te.m.PositionKind + Qe, le, !1, 3);
            const Me = je.getNormals();
            Me && this.geometry.setVerticesData(te.m.NormalKind + Qe, Me, !1, 3);
            const ae = je.getTangents();
            ae && this.geometry.setVerticesData(te.m.TangentKind + Qe, ae, !1, 3);
            const Re = je.getUVs();
            Re && this.geometry.setVerticesData(te.m.UVKind + "_" + Qe, Re, !1, 2);
            const ne = je.getUV2s();
            ne && this.geometry.setVerticesData(te.m.UV2Kind + "_" + Qe, ne, !1, 2);
            const Ye = je.getColors();
            Ye && this.geometry.setVerticesData(te.m.ColorKind + Qe, Ye, !1, 4)
          }
        } else {
          let ee = 0;
          for (; this.geometry.isVerticesDataPresent(te.m.PositionKind + ee);) this.geometry.removeVerticesData(te.m.PositionKind + ee), this.geometry.isVerticesDataPresent(te.m.NormalKind + ee) && this.geometry.removeVerticesData(te.m.NormalKind + ee), this.geometry.isVerticesDataPresent(te.m.TangentKind + ee) && this.geometry.removeVerticesData(te.m.TangentKind + ee), this.geometry.isVerticesDataPresent(te.m.UVKind + "_" + ee) && this.geometry.removeVerticesData(te.m.UVKind + "_" + ee), this.geometry.isVerticesDataPresent(te.m.UV2Kind + "_" + ee) && this.geometry.removeVerticesData(te.m.UV2Kind + "_" + ee), this.geometry.isVerticesDataPresent(te.m.ColorKind + ee) && this.geometry.removeVerticesData(te.m.ColorKind + ee), ee++
        }
      }
      static Parse(ee, Qe, je) {
        let le, Me = !1;
        if (ee.type && "LinesMesh" === ee.type ? le = ue._LinesMeshParser(ee, Qe) : ee.type && "GroundMesh" === ee.type ? le = ue._GroundMeshParser(ee, Qe) : ee.type && "GoldbergMesh" === ee.type ? le = ue._GoldbergMeshParser(ee, Qe) : ee.type && "GreasedLineMesh" === ee.type ? le = ue._GreasedLineMeshParser(ee, Qe) : ee.type && "TrailMesh" === ee.type ? le = ue._TrailMeshParser(ee, Qe) : ee.type && "GaussianSplattingMesh" === ee.type ? (le = ee._isCompound ? ue._GaussianSplattingCompoundMeshParser(ee, Qe) : ue._GaussianSplattingMeshParser(ee, Qe), Me = !0) : ee.type && "GaussianSplattingPartProxyMesh" === ee.type ? (le = ue._GaussianSplattingPartProxyMeshParser(ee, Qe), Me = !0) : le = new ue(ee.name, Qe), le.id = ee.id, le._waitingParsedUniqueId = ee.uniqueId, ve.c && ve.c.AddTagsTo(le, ee.tags), le.position = Ge.q.FromArray(ee.position), void 0 !== ee.metadata && (le.metadata = ee.metadata), void 0 !== ee.meshBlendingTag && (le.meshBlendingTag = ee.meshBlendingTag), ee.rotationQuaternion ? le.rotationQuaternion = Ge.f.FromArray(ee.rotationQuaternion) : ee.rotation && (le.rotation = Ge.q.FromArray(ee.rotation)), le.JK = Ge.q.FromArray(ee.JK), ee.localMatrix ? le.setPreTransformMatrix(Ge.b.FromArray(ee.localMatrix)) : ee.pivotMatrix && le.setPivotMatrix(Ge.b.FromArray(ee.pivotMatrix)), le.sG(ee.isEnabled), le.isVisible = ee.isVisible, le.infiniteDistance = ee.infiniteDistance, le.ef = !!ee.ef, le.showBoundingBox = ee.showBoundingBox, le.showSubMeshesBoundingBox = ee.showSubMeshesBoundingBox, void 0 !== ee.applyFog && (le.applyFog = ee.applyFog), void 0 !== ee.pickable && (le.AN = ee.pickable), void 0 !== ee.alphaIndex && (le.alphaIndex = ee.alphaIndex), le.receiveShadows = ee.receiveShadows, void 0 !== ee.billboardMode && (le.billboardMode = ee.billboardMode), void 0 !== ee.visibility && (le.visibility = ee.visibility), le.checkCollisions = ee.checkCollisions, le.lf = !!ee.lf, ee.ellipsoid && (le.ellipsoid = Ge.q.FromArray(ee.ellipsoid)), ee.ellipsoidOffset && (le.ellipsoidOffset = Ge.q.FromArray(ee.ellipsoidOffset)), null != ee.overrideMaterialSideOrientation && (le.sideOrientation = ee.overrideMaterialSideOrientation), void 0 !== ee.sideOrientation && (le.sideOrientation = ee.sideOrientation), void 0 !== ee.isBlocker && (le.isBlocker = ee.isBlocker), le._shouldGenerateFlatShading = ee.useFlatShading, ee.QV && (le._waitingData.QV = ee.QV), void 0 !== ee.parentId && (le._waitingParentId = ee.parentId), void 0 !== ee.parentInstanceIndex && (le._waitingParentInstanceIndex = ee.parentInstanceIndex), void 0 !== ee.actions && (le._waitingData.actions = ee.actions), void 0 !== ee.overlayAlpha && (le.overlayAlpha = ee.overlayAlpha), void 0 !== ee.overlayColor && (le.overlayColor = Fe.d.FromArray(ee.overlayColor)), void 0 !== ee.renderOverlay && (le.renderOverlay = ee.renderOverlay), le.isUnIndexed = !!ee.isUnIndexed, le.hasVertexAlpha = ee.hasVertexAlpha, ee.delayLoadingFile ? (le.delayLoadState = 4, le.delayLoadingFile = je + ee.delayLoadingFile, le.buildBoundingInfo(Ge.q.FromArray(ee.boundingBoxMinimum), Ge.q.FromArray(ee.boundingBoxMaximum)), ee._binaryInfo && (le._binaryInfo = ee._binaryInfo), le._delayInfo = [], ee.hasUVs && le._delayInfo.push(te.m.UVKind), ee.hasUVs2 && le._delayInfo.push(te.m.UV2Kind), ee.hasUVs3 && le._delayInfo.push(te.m.UV3Kind), ee.hasUVs4 && le._delayInfo.push(te.m.UV4Kind), ee.hasUVs5 && le._delayInfo.push(te.m.UV5Kind), ee.hasUVs6 && le._delayInfo.push(te.m.UV6Kind), ee.hasColors && le._delayInfo.push(te.m.ColorKind), ee.hasMatricesIndices && le._delayInfo.push(te.m.MatricesIndicesKind), ee.hasMatricesWeights && le._delayInfo.push(te.m.MatricesWeightsKind), le._delayLoadingFunction = ze.b._ImportGeometry, We.d.ForceFullSceneLoadingForIncremental && le._checkDelayState()) : Me || ze.b._ImportGeometry(ee, le), ee.materialUniqueId ? le._waitingMaterialId = ee.materialUniqueId : ee.materialId && (le._waitingMaterialId = ee.materialId), ee.morphTargetManagerId > -1 && (le._waitingMorphTargetManagerId = ee.morphTargetManagerId), void 0 !== ee.skeletonId && null !== ee.skeletonId && (le.skeleton = Qe.getLastSkeletonById(ee.skeletonId), le._waitingSkeletonId = ee.skeletonId, ee.numBoneInfluencers && (le.numBoneInfluencers = ee.numBoneInfluencers)), void 0 !== ee.skeletonUniqueId && null !== ee.skeletonUniqueId && (le._waitingSkeletonUniqueId = ee.skeletonUniqueId), ee.animations) {
          for (let Qe = 0; Qe < ee.animations.length; Qe++) {
            const je = ee.animations[Qe],
              Me = (0, Ie.c)("BABYLON.Animation");
            Me && le.animations.push(Me.Parse(je))
          }
          ge.b.ParseAnimationRanges(le, ee, Qe)
        }
        if (ee.autoAnimate && Qe.beginAnimation(le, ee.autoAnimateFrom, ee.autoAnimateTo, ee.autoAnimateLoop, ee.autoAnimateSpeed || 1), ee.layerMask && !isNaN(ee.layerMask) ? le.layerMask = Math.abs(parseInt(ee.layerMask)) : le.layerMask = 268435455, ee.physicsImpostor && (le.physicsImpostor = ue._PhysicsImpostorParser(Qe, le, ee)), ee.lodMeshIds && (le._waitingData.lods = {
            ids: ee.lodMeshIds,
            distances: ee.lodDistances ? ee.lodDistances : null,
            coverages: ee.lodCoverages ? ee.lodCoverages : null
          }), ee.instances)
          for (let ae = 0; ae < ee.instances.length; ae++) {
            const je = ee.instances[ae],
              Me = le.createInstance(je.name);
            if (je.id && (Me.id = je.id), ve.c && (je.tags ? ve.c.AddTagsTo(Me, je.tags) : ve.c.AddTagsTo(Me, ee.tags)), Me.position = Ge.q.FromArray(je.position), void 0 !== je.metadata && (Me.metadata = je.metadata), void 0 !== je.parentId && (Me._waitingParentId = je.parentId), void 0 !== je.parentInstanceIndex && (Me._waitingParentInstanceIndex = je.parentInstanceIndex), void 0 !== je.isEnabled && null !== je.isEnabled && Me.sG(je.isEnabled), void 0 !== je.isVisible && null !== je.isVisible && (Me.isVisible = je.isVisible), void 0 !== je.AN && null !== je.AN && (Me.AN = je.AN), je.rotationQuaternion ? Me.rotationQuaternion = Ge.f.FromArray(je.rotationQuaternion) : je.rotation && (Me.rotation = Ge.q.FromArray(je.rotation)), Me.JK = Ge.q.FromArray(je.JK), void 0 != je.checkCollisions && null != je.checkCollisions && (Me.checkCollisions = je.checkCollisions), void 0 != je.pickable && null != je.pickable && (Me.AN = je.pickable), void 0 != je.showBoundingBox && null != je.showBoundingBox && (Me.showBoundingBox = je.showBoundingBox), void 0 != je.showSubMeshesBoundingBox && null != je.showSubMeshesBoundingBox && (Me.showSubMeshesBoundingBox = je.showSubMeshesBoundingBox), void 0 != je.alphaIndex && null != je.showSubMeshesBoundingBox && (Me.alphaIndex = je.alphaIndex), je.physicsImpostor && (Me.physicsImpostor = ue._PhysicsImpostorParser(Qe, Me, je)), void 0 !== je.actions && (Me._waitingData.actions = je.actions), je.animations) {
              for (let ee = 0; ee < je.animations.length; ee++) {
                const Qe = je.animations[ee],
                  le = (0, Ie.c)("BABYLON.Animation");
                le && Me.animations.push(le.Parse(Qe))
              }
              ge.b.ParseAnimationRanges(Me, je, Qe), je.autoAnimate && Qe.beginAnimation(Me, je.autoAnimateFrom, je.autoAnimateTo, je.autoAnimateLoop, je.autoAnimateSpeed || 1)
            }
          }
        if (ee.thinInstances) {
          const Qe = ee.thinInstances;
          if (le.uMe = !!Qe.enablePicking, Qe.matrixData ? (le.nle("matrix", new Float32Array(Qe.matrixData), 16, !1), le._thinInstanceDataStorage.matrixBufferSize = Qe.matrixBufferSize, le._thinInstanceDataStorage.instancesCount = Qe.instancesCount) : le._thinInstanceDataStorage.matrixBufferSize = Qe.matrixBufferSize, ee.thinInstances.userThinInstance) {
            const Qe = ee.thinInstances.userThinInstance;
            for (const ee in Qe.data) le.nle(ee, new Float32Array(Qe.data[ee]), Qe.strides[ee], !1), le._userThinInstanceBuffersStorage.sizes[ee] = Qe.sizes[ee]
          }
        }
        return le
      }
      setPositionsForCPUSkinning() {
        const ee = this._internalMeshDataInfo;
        if (!ee._sourcePositions) {
          const Qe = this.getVerticesData(te.m.PositionKind);
          if (!Qe) return ee._sourcePositions;
          ee._sourcePositions = new Float32Array(Qe), this.isVertexBufferUpdatable(te.m.PositionKind) || this.setVerticesData(te.m.PositionKind, Qe, !0)
        }
        return ee._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const ee = this._internalMeshDataInfo;
        if (!ee._sourceNormals) {
          const Qe = this.getVerticesData(te.m.NormalKind);
          if (!Qe) return ee._sourceNormals;
          ee._sourceNormals = new Float32Array(Qe), this.isVertexBufferUpdatable(te.m.NormalKind) || this.setVerticesData(te.m.NormalKind, Qe, !0)
        }
        return ee._sourceNormals
      }
      applySkeleton(ee) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.yE().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.yE().getFrameId(), !this.isVerticesDataPresent(te.m.PositionKind)) return this;
        if (!this.isVerticesDataPresent(te.m.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(te.m.MatricesWeightsKind)) return this;
        const Qe = this.isVerticesDataPresent(te.m.NormalKind),
          je = this._internalMeshDataInfo;
        if (!je._sourcePositions) {
          const ee = this.fT.slice();
          this.setPositionsForCPUSkinning(), this.fT = ee
        }
        Qe && !je._sourceNormals && this.setNormalsForCPUSkinning();
        let le = this.getVerticesData(te.m.PositionKind);
        if (!le) return this;
        le instanceof Float32Array || (le = new Float32Array(le));
        let Me = this.getVerticesData(te.m.NormalKind);
        if (Qe) {
          if (!Me) return this;
          Me instanceof Float32Array || (Me = new Float32Array(Me))
        }
        const ae = this.getVerticesData(te.m.MatricesIndicesKind),
          Re = this.getVerticesData(te.m.MatricesWeightsKind);
        if (!Re || !ae) return this;
        const ne = this.numBoneInfluencers > 4,
          Ye = ne ? this.getVerticesData(te.m.MatricesIndicesExtraKind) : null,
          re = ne ? this.getVerticesData(te.m.MatricesWeightsExtraKind) : null,
          oe = ee.getTransformMatrices(this),
          Ke = Ge.q.Zero(),
          ie = new Ge.b,
          Ae = new Ge.b;
        let we, fe = 0;
        for (let Ne = 0; Ne < le.length; Ne += 3, fe += 4) {
          let ee;
          for (we = 0; we < 4; we++) ee = Re[fe + we], ee > 0 && (Ge.b.FromFloat32ArrayToRefScaled(oe, Math.floor(16 * ae[fe + we]), ee, Ae), ie.addToSelf(Ae));
          if (ne)
            for (we = 0; we < 4; we++) ee = re[fe + we], ee > 0 && (Ge.b.FromFloat32ArrayToRefScaled(oe, Math.floor(16 * Ye[fe + we]), ee, Ae), ie.addToSelf(Ae));
          Ge.q.TransformCoordinatesFromFloatsToRef(je._sourcePositions[Ne], je._sourcePositions[Ne + 1], je._sourcePositions[Ne + 2], ie, Ke), Ke.toArray(le, Ne), Qe && (Ge.q.TransformNormalFromFloatsToRef(je._sourceNormals[Ne], je._sourceNormals[Ne + 1], je._sourceNormals[Ne + 2], ie, Ke), Ke.toArray(Me, Ne)), ie.reset()
        }
        return this.updateVerticesData(te.m.PositionKind, le), Qe && this.updateVerticesData(te.m.NormalKind, Me), this
      }
      static MinMax(ee) {
        let Qe = null,
          je = null;
        for (const le of ee) {
          const ee = le.wZ().boundingBox;
          Qe && je ? (Qe.minimizeInPlace(ee.minimumWorld), je.maximizeInPlace(ee.maximumWorld)) : (Qe = ee.minimumWorld.clone(), je = ee.maximumWorld.clone())
        }
        return Qe && je ? {
          min: Qe,
          max: je
        } : {
          min: Ge.q.Zero(),
          max: Ge.q.Zero()
        }
      }
      static Center(ee) {
        const Qe = ee instanceof Array ? ue.MinMax(ee) : ee;
        return Ge.q.Center(Qe.min, Qe.max)
      }
      static MergeMeshes(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0,
          Me = arguments.length > 4 ? arguments[4] : void 0,
          ae = arguments.length > 5 ? arguments[5] : void 0;
        return (0, Se.l)(ue._MergeMeshesCoroutine(ee, Qe, je, le, Me, ae, !1))
      }
      static async MergeMeshesAsync(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0,
          Me = arguments.length > 4 ? arguments[4] : void 0,
          ae = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, Se.i)(ue._MergeMeshesCoroutine(ee, Qe, je, le, Me, ae, !0), (0, Se.b)())
      }
      static * _MergeMeshesCoroutine(ee) {
        let Qe, je = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          le = arguments.length > 2 ? arguments[2] : void 0,
          Me = arguments.length > 3 ? arguments[3] : void 0,
          ae = arguments.length > 4 ? arguments[4] : void 0,
          Re = arguments.length > 5 ? arguments[5] : void 0,
          ne = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (ee = ee.filter(Boolean)).length) return null;
        if (!le) {
          let je = 0;
          for (Qe = 0; Qe < ee.length; Qe++)
            if (je += ee[Qe].getTotalVertices(), je >= 65536) return ye.d.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const Ye = ee[0];
        Re && (ae = !1, ee.sort(((ee, Qe) => (ee.material?.uniqueId ?? -1) - (Qe.material?.uniqueId ?? -1))));
        const re = new Array,
          oe = new Array,
          Ke = new Array,
          ie = ee[0].sideOrientation;
        for (Qe = 0; Qe < ee.length; Qe++) {
          const je = ee[Qe];
          if (je.OE) return ye.d.Warn("Cannot merge instance meshes."), null;
          if (ie !== je.sideOrientation) return ye.d.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (ae || Re) {
            const ee = Ke.reduce(((ee, Qe) => Math.max(ee, Qe.start + Qe.count)), 0);
            if (Re)
              if (je.material) {
                const Qe = je.material;
                if (Qe instanceof Je.e) {
                  for (let ee = 0; ee < Qe.ole.length; ee++) re.indexOf(Qe.ole[ee]) < 0 && re.push(Qe.ole[ee]);
                  for (let le = 0; le < je.fT.length; le++) oe.push(re.indexOf(Qe.ole[je.fT[le].materialIndex])), Ke.push({
                    start: ee + je.fT[le].indexStart,
                    count: je.fT[le].indexCount
                  })
                } else {
                  re.indexOf(Qe) < 0 && re.push(Qe);
                  for (let le = 0; le < je.fT.length; le++) oe.push(re.indexOf(Qe)), Ke.push({
                    start: ee + je.fT[le].indexStart,
                    count: je.fT[le].indexCount
                  })
                }
              } else
                for (let Qe = 0; Qe < je.fT.length; Qe++) oe.push(0), Ke.push({
                  start: ee + je.fT[Qe].indexStart,
                  count: je.fT[Qe].indexCount
                });
            else Ke.push({
              start: ee,
              count: je.getTotalIndices()
            })
          }
        }
        if (Re && Ke.length > 1) {
          let ee = 0;
          for (let Qe = 1; Qe < Ke.length; Qe++) {
            const je = Ke[ee],
              le = Ke[Qe];
            oe[Qe] === oe[ee] && je.start + je.count === le.start ? je.count += le.count : (ee++, Ke[ee] = le, oe[ee] = oe[Qe])
          }
          Ke.length = ee + 1, oe.length = ee + 1
        }
        const Ae = ee => {
            const Qe = ee.computeWorldMatrix(!0);
            return {
              vertexData: Be.b.ExtractFromMesh(ee, !1, !1),
              transform: Qe
            }
          },
          {
            vertexData: we,
            transform: fe
          } = Ae(ee[0]);
        ne && (yield);
        const Ne = new Array(ee.length - 1);
        for (let Se = 1; Se < ee.length; Se++) Ne[Se - 1] = Ae(ee[Se]), ne && (yield);
        const Pe = we._mergeCoroutine(fe, Ne, le, ne, !je);
        let me = Pe.next();
        for (; !me.done;) ne && (yield), me = Pe.next();
        const pe = me.value;
        Me || (Me = new ue(Ye.name + "_merged", Ye.yE()));
        const ce = pe._applyToCoroutine(Me, void 0, ne);
        let ve = ce.next();
        for (; !ve.done;) ne && (yield), ve = ce.next();
        if (Me.checkCollisions = Ye.checkCollisions, Me.sideOrientation = Ye.sideOrientation, je)
          for (Qe = 0; Qe < ee.length; Qe++) ee[Qe].dispose();
        if (ae || Re) {
          for (Me.releaseSubMeshes(), Qe = 0; Qe < Ke.length;) Te.e.CreateFromIndices(0, Ke[Qe].start, Ke[Qe].count, Me, void 0, !1), Qe++;
          for (const ee of Me.fT) ee.refreshBoundingInfo();
          Me.computeWorldMatrix(!0)
        }
        if (Re) {
          const ee = new Je.e(Ye.name + "_merged", Ye.yE());
          ee.ole = re;
          for (let Qe = 0; Qe < Me.fT.length; Qe++) Me.fT[Qe].materialIndex = oe[Qe];
          Me.material = ee
        } else Me.material = Ye.material;
        return Me
      }
      Eje(ee) {
        ee._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(ee)
      }
      uje(ee) {
        const Qe = ee._indexInSourceMeshInstanceArray;
        if (-1 != Qe) {
          if (Qe !== this.instances.length - 1) {
            const ee = this.instances[this.instances.length - 1];
            this.instances[Qe] = ee, ee._indexInSourceMeshInstanceArray = Qe
          }
          ee._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === Ue.b.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(ee) {
        const Qe = this.yE();
        return Qe.forcePointsCloud ? Ue.b.PointFillMode : Qe.forceWireframe ? Ue.b.WireFrameFillMode : this.overrideRenderingFillMode ?? ee
      }
      setMaterialByID(ee) {
        return this.setMaterialById(ee)
      }
      static CreateRibbon(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(ee, Qe, je, le, Me, ae) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(ee, Qe, je, le, Me) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(ee, Qe, je, le, Me, ae) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(ee, Qe, je, le) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(ee, Qe, je, le, Me, ae, Re) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(ee, Qe, je, le, Me) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(ee, Qe, je, le, Me, ae, Re, ne) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(ee, Qe, je, le, Me, ae, Re) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(ee, Qe, je, le, Me, ae, Re, ne) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(ee, Qe, je, le, Me, ae, Re) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(ee, Qe, je, le, Me) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(ee, Qe, je, le, Me, ae) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(ee, Qe, je) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(ee, Qe, je) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(ee, Qe, je, le, Me, ae) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(ee, Qe, je) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(ee) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    ue.FRONTSIDE = Be.b.FRONTSIDE, ue.BACKSIDE = Be.b.BACKSIDE, ue.DOUBLESIDE = Be.b.DOUBLESIDE, ue.DEFAULTSIDE = Be.b.DEFAULTSIDE, ue.NO_CAP = 0, ue.CAP_START = 1, ue.CAP_END = 2, ue.CAP_ALL = 3, ue.NO_FLIP = 0, ue.FLIP_TILE = 1, ue.ROTATE_TILE = 2, ue.FLIP_ROW = 3, ue.ROTATE_ROW = 4, ue.FLIP_N_ROTATE_TILE = 5, ue.FLIP_N_ROTATE_ROW = 6, ue.CENTER = 0, ue.LEFT = 1, ue.RIGHT = 2, ue.TOP = 3, ue.BOTTOM = 4, ue.INSTANCEDMESH_SORT_TRANSPARENT = !1, ue._GroundMeshParser = (ee, Qe) => {
      throw (0, He.m)("GroundMesh")
    }, ue._GoldbergMeshParser = (ee, Qe) => {
      throw (0, He.m)("GoldbergMesh")
    }, ue._LinesMeshParser = (ee, Qe) => {
      throw (0, He.m)("LinesMesh")
    }, ue._GreasedLineMeshParser = (ee, Qe) => {
      throw (0, He.m)("GreasedLineMesh")
    }, ue._GreasedLineRibbonMeshParser = (ee, Qe) => {
      throw (0, He.m)("GreasedLineRibbonMesh")
    }, ue._TrailMeshParser = (ee, Qe) => {
      throw (0, He.m)("TrailMesh")
    }, ue._GaussianSplattingMeshParser = (ee, Qe) => {
      throw (0, He.m)("GaussianSplattingMesh")
    }, ue._GaussianSplattingPartProxyMeshParser = (ee, Qe) => {
      throw (0, He.m)("GaussianSplattingPartProxyMesh")
    }, ue._GaussianSplattingCompoundMeshParser = (ee, Qe) => {
      throw (0, He.m)("GaussianSplattingCompoundMesh")
    };
    let Ze = !1;

    function De() {
      Ze || (Ze = !0, (0, Ie.e)("BABYLON.Mesh", ue))
    }(le = ue.prototype).VV ?? (le.VV = (0, He.k)("Mesh", "VV")), (Me = ue.prototype).simplify ?? (Me.simplify = (0, He.k)("Mesh", "simplify")), (ae = ue.prototype).thinInstanceAdd ?? (ae.thinInstanceAdd = (0, He.k)("Mesh", "thinInstanceAdd")), (Re = ue.prototype).thinInstanceAddSelf ?? (Re.thinInstanceAddSelf = (0, He.k)("Mesh", "thinInstanceAddSelf")), (ne = ue.prototype).thinInstanceRegisterAttribute ?? (ne.thinInstanceRegisterAttribute = (0, He.k)("Mesh", "thinInstanceRegisterAttribute")), (Ye = ue.prototype).thinInstanceSetMatrixAt ?? (Ye.thinInstanceSetMatrixAt = (0, He.k)("Mesh", "thinInstanceSetMatrixAt")), (re = ue.prototype).thinInstanceSetAttributeAt ?? (re.thinInstanceSetAttributeAt = (0, He.k)("Mesh", "thinInstanceSetAttributeAt")), (oe = ue.prototype).nle ?? (oe.nle = (0, He.k)("Mesh", "nle")), (Ke = ue.prototype).thinInstanceGetWorldMatrices ?? (Ke.thinInstanceGetWorldMatrices = (0, He.k)("Mesh", "thinInstanceGetWorldMatrices")), (ie = ue.prototype).jle ?? (ie.jle = (0, He.k)("Mesh", "jle")), (Ae = ue.prototype).thinInstancePartialBufferUpdate ?? (Ae.thinInstancePartialBufferUpdate = (0, He.k)("Mesh", "thinInstancePartialBufferUpdate")), (we = ue.prototype).thinInstanceRefreshBoundingInfo ?? (we.thinInstanceRefreshBoundingInfo = (0, He.k)("Mesh", "thinInstanceRefreshBoundingInfo")), (fe = ue.prototype).getEmittedParticleSystems ?? (fe.getEmittedParticleSystems = (0, He.k)("Mesh", "getEmittedParticleSystems")), (Ne = ue.prototype).getHierarchyEmittedParticleSystems ?? (Ne.getHierarchyEmittedParticleSystems = (0, He.k)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(ue.prototype, "edgesShareWithInstances") || Object.defineProperty(ue.prototype, "edgesShareWithInstances", (0, He.h)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(ue.prototype, "uMe") || Object.defineProperty(ue.prototype, "uMe", (0, He.h)("Mesh", "uMe")), Object.getOwnPropertyDescriptor(ue.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(ue.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, He.h)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(ue.prototype, "kje") || Object.defineProperty(ue.prototype, "kje", (0, He.h)("Mesh", "kje"))
  },
  44852: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => we
    });
    var le = je(44416),
      Me = je(40916),
      ae = je(44558),
      Re = je(44307),
      ne = je(41046),
      Ye = je(42668),
      re = je(44419),
      oe = je(44849),
      Ke = je(44476),
      ie = je(44718);
    class Ae {}
    let we = (() => {
      var ee;
      let Qe, je, we, fe, Ne = [];
      return ee = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, oe.e)(this._applyToCoroutine.bind(this)), this.uniqueId = ee._UniqueIdGenerator, ee._UniqueIdGenerator++
        }
        set(ee, Qe) {
          switch (ee.length || Ye.d.Warn(`Setting vertex data kind '${Qe}' with an empty array`), Qe) {
            case ae.m.PositionKind:
              this.positions = ee;
              break;
            case ae.m.NormalKind:
              this.normals = ee;
              break;
            case ae.m.TangentKind:
              this.tangents = ee;
              break;
            case ae.m.UVKind:
              this.uvs = ee;
              break;
            case ae.m.UV2Kind:
              this.uvs2 = ee;
              break;
            case ae.m.UV3Kind:
              this.uvs3 = ee;
              break;
            case ae.m.UV4Kind:
              this.uvs4 = ee;
              break;
            case ae.m.UV5Kind:
              this.uvs5 = ee;
              break;
            case ae.m.UV6Kind:
              this.uvs6 = ee;
              break;
            case ae.m.ColorKind:
              this.colors = ee;
              break;
            case ae.m.MatricesIndicesKind:
              this.matricesIndices = ee;
              break;
            case ae.m.MatricesWeightsKind:
              this.matricesWeights = ee;
              break;
            case ae.m.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = ee;
              break;
            case ae.m.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = ee
          }
        }
        applyToMesh(ee, Qe) {
          return this._applyTo(ee, Qe, !1), this
        }
        applyToGeometry(ee, Qe) {
          return this._applyTo(ee, Qe, !1), this
        }
        updateMesh(ee) {
          return this._update(ee), this
        }
        updateGeometry(ee) {
          return this._update(ee), this
        }* _applyToCoroutine(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            je = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (ee.setVerticesData(ae.m.PositionKind, this.positions, Qe), je && (yield)), this.normals && (ee.setVerticesData(ae.m.NormalKind, this.normals, Qe), je && (yield)), this.tangents && (ee.setVerticesData(ae.m.TangentKind, this.tangents, Qe), je && (yield)), this.uvs && (ee.setVerticesData(ae.m.UVKind, this.uvs, Qe), je && (yield)), this.uvs2 && (ee.setVerticesData(ae.m.UV2Kind, this.uvs2, Qe), je && (yield)), this.uvs3 && (ee.setVerticesData(ae.m.UV3Kind, this.uvs3, Qe), je && (yield)), this.uvs4 && (ee.setVerticesData(ae.m.UV4Kind, this.uvs4, Qe), je && (yield)), this.uvs5 && (ee.setVerticesData(ae.m.UV5Kind, this.uvs5, Qe), je && (yield)), this.uvs6 && (ee.setVerticesData(ae.m.UV6Kind, this.uvs6, Qe), je && (yield)), this.colors) {
            const le = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            ee.setVerticesData(ae.m.ColorKind, this.colors, Qe, le), this.hasVertexAlpha && void 0 !== ee.hasVertexAlpha && (ee.hasVertexAlpha = !0), je && (yield)
          }
          if (this.matricesIndices && (ee.setVerticesData(ae.m.MatricesIndicesKind, this.matricesIndices, Qe), je && (yield)), this.matricesWeights && (ee.setVerticesData(ae.m.MatricesWeightsKind, this.matricesWeights, Qe), je && (yield)), this.matricesIndicesExtra && (ee.setVerticesData(ae.m.MatricesIndicesExtraKind, this.matricesIndicesExtra, Qe), je && (yield)), this.matricesWeightsExtra && (ee.setVerticesData(ae.m.MatricesWeightsExtraKind, this.matricesWeightsExtra, Qe), je && (yield)), this.indices ? (ee.setIndices(this.indices, null, Qe), je && (yield)) : ee.setIndices([], null), ee.fT && this.materialInfos && this.materialInfos.length > 1) {
            const Qe = ee;
            Qe.fT = [];
            for (const ee of this.materialInfos) new ie.e(ee.materialIndex, ee.verticesStart, ee.verticesCount, ee.indexStart, ee.indexCount, Qe)
          }
          return this
        }
        _update(ee, Qe, je) {
          return this.positions && ee.updateVerticesData(ae.m.PositionKind, this.positions, Qe, je), this.normals && ee.updateVerticesData(ae.m.NormalKind, this.normals, Qe, je), this.tangents && ee.updateVerticesData(ae.m.TangentKind, this.tangents, Qe, je), this.uvs && ee.updateVerticesData(ae.m.UVKind, this.uvs, Qe, je), this.uvs2 && ee.updateVerticesData(ae.m.UV2Kind, this.uvs2, Qe, je), this.uvs3 && ee.updateVerticesData(ae.m.UV3Kind, this.uvs3, Qe, je), this.uvs4 && ee.updateVerticesData(ae.m.UV4Kind, this.uvs4, Qe, je), this.uvs5 && ee.updateVerticesData(ae.m.UV5Kind, this.uvs5, Qe, je), this.uvs6 && ee.updateVerticesData(ae.m.UV6Kind, this.uvs6, Qe, je), this.colors && ee.updateVerticesData(ae.m.ColorKind, this.colors, Qe, je), this.matricesIndices && ee.updateVerticesData(ae.m.MatricesIndicesKind, this.matricesIndices, Qe, je), this.matricesWeights && ee.updateVerticesData(ae.m.MatricesWeightsKind, this.matricesWeights, Qe, je), this.matricesIndicesExtra && ee.updateVerticesData(ae.m.MatricesIndicesExtraKind, this.matricesIndicesExtra, Qe, je), this.matricesWeightsExtra && ee.updateVerticesData(ae.m.MatricesWeightsExtraKind, this.matricesWeightsExtra, Qe, je), this.indices && ee.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.length;
          const ae = Me.m.Qf[0],
            Re = Me.m.Qf[1];
          for (let ne = je; ne < je + le; ne += 3) Me.q.FromArrayToRef(ee, ne, ae), Me.q.TransformCoordinatesToRef(ae, Qe, Re), ee[ne] = Re.x, ee[ne + 1] = Re.y, ee[ne + 2] = Re.z
        }
        static _TransformVector3Normals(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.length;
          const ae = Me.m.Qf[0],
            Re = Me.m.Qf[1];
          for (let ne = je; ne < je + le; ne += 3) Me.q.FromArrayToRef(ee, ne, ae), Me.q.TransformNormalToRef(ae, Qe, Re), ee[ne] = Re.x, ee[ne + 1] = Re.y, ee[ne + 2] = Re.z
        }
        static _TransformVector4Normals(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.length;
          const ae = Me.m.Vector4[0],
            Re = Me.m.Vector4[1];
          for (let ne = je; ne < je + le; ne += 4) Me.u.FromArrayToRef(ee, ne, ae), Me.u.TransformNormalToRef(ae, Qe, Re), ee[ne] = Re.x, ee[ne + 1] = Re.y, ee[ne + 2] = Re.z, ee[ne + 3] = Re.w
        }
        static _FlipFaces(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.length;
          for (let le = Qe; le < Qe + je; le += 3) {
            const Qe = ee[le + 1];
            ee[le + 1] = ee[le + 2], ee[le + 2] = Qe
          }
        }
        transform(Qe) {
          const je = Qe.determinant() < 0;
          return this.positions && ee._TransformVector3Coordinates(this.positions, Qe), this.normals && ee._TransformVector3Normals(this.normals, Qe), this.tangents && ee._TransformVector4Normals(this.tangents, Qe), je && this.indices && ee._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const Qe = [];
          for (const je of this.materialInfos) {
            const le = new ee;
            if (this.positions && (le.positions = this.positions.slice(3 * je.verticesStart, 3 * (je.verticesCount + je.verticesStart))), this.normals && (le.normals = this.normals.slice(3 * je.verticesStart, 3 * (je.verticesCount + je.verticesStart))), this.tangents && (le.tangents = this.tangents.slice(4 * je.verticesStart, 4 * (je.verticesCount + je.verticesStart))), this.colors && (le.colors = this.colors.slice(4 * je.verticesStart, 4 * (je.verticesCount + je.verticesStart))), this.uvs && (le.uvs = this.uvs.slice(2 * je.verticesStart, 2 * (je.verticesCount + je.verticesStart))), this.uvs2 && (le.uvs2 = this.uvs2.slice(2 * je.verticesStart, 2 * (je.verticesCount + je.verticesStart))), this.uvs3 && (le.uvs3 = this.uvs3.slice(2 * je.verticesStart, 2 * (je.verticesCount + je.verticesStart))), this.uvs4 && (le.uvs4 = this.uvs4.slice(2 * je.verticesStart, 2 * (je.verticesCount + je.verticesStart))), this.uvs5 && (le.uvs5 = this.uvs5.slice(2 * je.verticesStart, 2 * (je.verticesCount + je.verticesStart))), this.uvs6 && (le.uvs6 = this.uvs6.slice(2 * je.verticesStart, 2 * (je.verticesCount + je.verticesStart))), this.matricesIndices && (le.matricesIndices = this.matricesIndices.slice(4 * je.verticesStart, 4 * (je.verticesCount + je.verticesStart))), this.matricesIndicesExtra && (le.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * je.verticesStart, 4 * (je.verticesCount + je.verticesStart))), this.matricesWeights && (le.matricesWeights = this.matricesWeights.slice(4 * je.verticesStart, 4 * (je.verticesCount + je.verticesStart))), this.matricesWeightsExtra && (le.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * je.verticesStart, 4 * (je.verticesCount + je.verticesStart))), this.indices) {
              le.indices = [];
              for (let ee = je.indexStart; ee < je.indexStart + je.indexCount; ee++) le.indices.push(this.indices[ee] - je.verticesStart)
            }
            const Me = new Ae;
            Me.indexStart = 0, Me.indexCount = le.indices ? le.indices.length : 0, Me.materialIndex = je.materialIndex, Me.verticesStart = 0, Me.verticesCount = (le.positions ? le.positions.length : 0) / 3, le.materialInfos = [Me], Qe.push(le)
          }
          return Qe
        }
        merge(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const ae = Array.isArray(ee) ? ee.map((ee => ({
            vertexData: ee
          }))) : [{
            vertexData: ee
          }];
          return (0, oe.l)(this._mergeCoroutine(void 0, ae, Qe, !1, je, le, Me))
        }* _mergeCoroutine(Qe, je) {
          let le = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Me = arguments.length > 3 ? arguments[3] : void 0,
            Re = arguments.length > 4 ? arguments[4] : void 0,
            ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            Ye = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let re = je.map((ee => ee.vertexData)),
            oe = this;
          if (Ye)
            for (const ee of re) ee && (ee._validate(), !this.normals && ee.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && ee.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && ee.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && ee.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && ee.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && ee.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && ee.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && ee.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && ee.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && ee.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && ee.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && ee.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && ee.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const ee of re)
            if (ee)
              if (Ye) this.normals && !ee.normals && (ee.normals = new Float32Array(ee.positions.length)), this.tangents && !ee.tangents && (ee.tangents = new Float32Array(ee.positions.length / 3 * 4)), this.uvs && !ee.uvs && (ee.uvs = new Float32Array(ee.positions.length / 3 * 2)), this.uvs2 && !ee.uvs2 && (ee.uvs2 = new Float32Array(ee.positions.length / 3 * 2)), this.uvs3 && !ee.uvs3 && (ee.uvs3 = new Float32Array(ee.positions.length / 3 * 2)), this.uvs4 && !ee.uvs4 && (ee.uvs4 = new Float32Array(ee.positions.length / 3 * 2)), this.uvs5 && !ee.uvs5 && (ee.uvs5 = new Float32Array(ee.positions.length / 3 * 2)), this.uvs6 && !ee.uvs6 && (ee.uvs6 = new Float32Array(ee.positions.length / 3 * 2)), this.colors && !ee.colors && (ee.colors = new Float32Array(ee.positions.length / 3 * 4), ee.colors.fill(1)), this.matricesIndices && !ee.matricesIndices && (ee.matricesIndices = new Float32Array(ee.positions.length / 3 * 4)), this.matricesWeights && !ee.matricesWeights && (ee.matricesWeights = new Float32Array(ee.positions.length / 3 * 4)), this.matricesIndicesExtra && !ee.matricesIndicesExtra && (ee.matricesIndicesExtra = new Float32Array(ee.positions.length / 3 * 4)), this.matricesWeightsExtra && !ee.matricesWeightsExtra && (ee.matricesWeightsExtra = new Float32Array(ee.positions.length / 3 * 4));
              else if (ee._validate(), !this.normals !== !ee.normals || !this.tangents !== !ee.tangents || !this.uvs !== !ee.uvs || !this.uvs2 !== !ee.uvs2 || !this.uvs3 !== !ee.uvs3 || !this.uvs4 !== !ee.uvs4 || !this.uvs5 !== !ee.uvs5 || !this.uvs6 !== !ee.uvs6 || !this.colors !== !ee.colors || !this.matricesIndices !== !ee.matricesIndices || !this.matricesWeights !== !ee.matricesWeights || !this.matricesIndicesExtra !== !ee.matricesIndicesExtra || !this.matricesWeightsExtra !== !ee.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (ne) {
            let ee, le = 0,
              Me = 0;
            const ae = [];
            let Re = null;
            const ne = [];
            for (const je of this.splitBasedOnMaterialID()) ne.push({
              vertexData: je,
              transform: Qe
            });
            for (const Qe of je)
              if (Qe.vertexData)
                for (const ee of Qe.vertexData.splitBasedOnMaterialID()) ne.push({
                  vertexData: ee,
                  transform: Qe.transform
                });
            ne.sort(((ee, Qe) => {
              const je = ee.vertexData.materialInfos ? ee.vertexData.materialInfos[0].materialIndex : 0,
                le = Qe.vertexData.materialInfos ? Qe.vertexData.materialInfos[0].materialIndex : 0;
              return je > le ? 1 : je === le ? 0 : -1
            }));
            for (const Qe of ne) {
              const je = Qe.vertexData;
              if (ee = je.materialInfos ? je.materialInfos[0].materialIndex : 0, Re && Re.materialIndex === ee) Re.indexCount += je.indices.length, Re.verticesCount += je.positions.length / 3;
              else {
                const Qe = new Ae;
                Qe.materialIndex = ee, Qe.indexStart = le, Qe.indexCount = je.indices.length, Qe.verticesStart = Me, Qe.verticesCount = je.positions.length / 3, ae.push(Qe), Re = Qe
              }
              le += je.indices.length, Me += je.positions.length / 3
            }
            const Ye = ne.splice(0, 1)[0];
            oe = Ye.vertexData, Qe = Ye.transform, re = ne.map((ee => ee.vertexData)), je = ne, this.materialInfos = ae
          }
          const Ke = re.reduce(((ee, Qe) => ee + (Qe.indices?.length ?? 0)), oe.indices?.length ?? 0);
          let ie = Re || re.some((ee => ee.indices === oe.indices)) ? oe.indices?.slice() : oe.indices;
          if (Ke > 0) {
            let ae = ie?.length ?? 0;
            if (ie || (ie = new Array(Ke)), ie.length !== Ke) {
              if (Array.isArray(ie)) ie.length = Ke;
              else {
                const ee = le || ie instanceof Uint32Array ? new Uint32Array(Ke) : new Uint16Array(Ke);
                ee.set(ie), ie = ee
              }
              Qe && Qe.determinant() < 0 && ee._FlipFaces(ie, 0, ae)
            }
            let Re = oe.positions ? oe.positions.length / 3 : 0;
            for (const {
                vertexData: Qe,
                transform: le
              }
              of je)
              if (Qe.indices) {
                for (let ee = 0; ee < Qe.indices.length; ee++) ie[ae + ee] = Qe.indices[ee] + Re;
                le && le.determinant() < 0 && ee._FlipFaces(ie, ae, Qe.indices.length), Re += Qe.positions.length / 3, ae += Qe.indices.length, Me && (yield)
              }
          }
          return this.indices = ie, this.positions = ee._MergeElement(ae.m.PositionKind, oe.positions, Qe, je.map((ee => [ee.vertexData.positions, ee.transform]))), Me && (yield), oe.normals && (this.normals = ee._MergeElement(ae.m.NormalKind, oe.normals, Qe, je.map((ee => [ee.vertexData.normals, ee.transform]))), Me && (yield)), oe.tangents && (this.tangents = ee._MergeElement(ae.m.TangentKind, oe.tangents, Qe, je.map((ee => [ee.vertexData.tangents, ee.transform]))), Me && (yield)), oe.uvs && (this.uvs = ee._MergeElement(ae.m.UVKind, oe.uvs, Qe, je.map((ee => [ee.vertexData.uvs, ee.transform]))), Me && (yield)), oe.uvs2 && (this.uvs2 = ee._MergeElement(ae.m.UV2Kind, oe.uvs2, Qe, je.map((ee => [ee.vertexData.uvs2, ee.transform]))), Me && (yield)), oe.uvs3 && (this.uvs3 = ee._MergeElement(ae.m.UV3Kind, oe.uvs3, Qe, je.map((ee => [ee.vertexData.uvs3, ee.transform]))), Me && (yield)), oe.uvs4 && (this.uvs4 = ee._MergeElement(ae.m.UV4Kind, oe.uvs4, Qe, je.map((ee => [ee.vertexData.uvs4, ee.transform]))), Me && (yield)), oe.uvs5 && (this.uvs5 = ee._MergeElement(ae.m.UV5Kind, oe.uvs5, Qe, je.map((ee => [ee.vertexData.uvs5, ee.transform]))), Me && (yield)), oe.uvs6 && (this.uvs6 = ee._MergeElement(ae.m.UV6Kind, oe.uvs6, Qe, je.map((ee => [ee.vertexData.uvs6, ee.transform]))), Me && (yield)), oe.colors && (this.colors = ee._MergeElement(ae.m.ColorKind, oe.colors, Qe, je.map((ee => [ee.vertexData.colors, ee.transform]))), (void 0 !== oe.hasVertexAlpha || je.some((ee => void 0 !== ee.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = oe.hasVertexAlpha || je.some((ee => ee.vertexData.hasVertexAlpha))), Me && (yield)), oe.matricesIndices && (this.matricesIndices = ee._MergeElement(ae.m.MatricesIndicesKind, oe.matricesIndices, Qe, je.map((ee => [ee.vertexData.matricesIndices, ee.transform]))), Me && (yield)), oe.matricesWeights && (this.matricesWeights = ee._MergeElement(ae.m.MatricesWeightsKind, oe.matricesWeights, Qe, je.map((ee => [ee.vertexData.matricesWeights, ee.transform]))), Me && (yield)), oe.matricesIndicesExtra && (this.matricesIndicesExtra = ee._MergeElement(ae.m.MatricesIndicesExtraKind, oe.matricesIndicesExtra, Qe, je.map((ee => [ee.vertexData.matricesIndicesExtra, ee.transform]))), Me && (yield)), oe.matricesWeightsExtra && (this.matricesWeightsExtra = ee._MergeElement(ae.m.MatricesWeightsExtraKind, oe.matricesWeightsExtra, Qe, je.map((ee => [ee.vertexData.matricesWeightsExtra, ee.transform])))), this
        }
        static _MergeElement(Qe, je, le, Me) {
          const Re = Me.filter((ee => null !== ee[0] && void 0 !== ee[0]));
          if (!je && 0 == Re.length) return je;
          if (!je) return this._MergeElement(Qe, Re[0][0], Re[0][1], Re.slice(1));
          const ne = Re.reduce(((ee, Qe) => ee + Qe[0].length), je.length),
            Ye = Qe === ae.m.PositionKind ? ee._TransformVector3Coordinates : Qe === ae.m.NormalKind ? ee._TransformVector3Normals : Qe === ae.m.TangentKind ? ee._TransformVector4Normals : () => {};
          if (je instanceof Float32Array) {
            const ee = new Float32Array(ne);
            ee.set(je), le && Ye(ee, le, 0, je.length);
            let Qe = je.length;
            for (const [je, le] of Re) ee.set(je, Qe), le && Ye(ee, le, Qe, je.length), Qe += je.length;
            return ee
          } {
            const ee = new Array(ne);
            for (let le = 0; le < je.length; le++) ee[le] = je[le];
            le && Ye(ee, le, 0, je.length);
            let Qe = je.length;
            for (const [je, le] of Re) {
              for (let le = 0; le < je.length; le++) ee[Qe + le] = je[le];
              le && Ye(ee, le, Qe, je.length), Qe += je.length
            }
            return ee
          }
        }
        _validate() {
          if (!this.positions) throw new Ke.h("Positions are required", Ke.f.MeshInvalidPositionsError);
          const ee = (ee, Qe) => {
              const je = (0, ae.l)(ee);
              if (Qe.length % je !== 0) throw new Error("The " + ee + "s array count must be a multiple of " + je);
              return Qe.length / je
            },
            Qe = ee(ae.m.PositionKind, this.positions),
            je = (je, le) => {
              const Me = ee(je, le);
              if (Me !== Qe) throw new Error("The " + je + "s element count (" + Me + ") does not match the positions count (" + Qe + ")")
            };
          this.normals && je(ae.m.NormalKind, this.normals), this.tangents && je(ae.m.TangentKind, this.tangents), this.uvs && je(ae.m.UVKind, this.uvs), this.uvs2 && je(ae.m.UV2Kind, this.uvs2), this.uvs3 && je(ae.m.UV3Kind, this.uvs3), this.uvs4 && je(ae.m.UV4Kind, this.uvs4), this.uvs5 && je(ae.m.UV5Kind, this.uvs5), this.uvs6 && je(ae.m.UV6Kind, this.uvs6), this.colors && je(ae.m.ColorKind, this.colors), this.matricesIndices && je(ae.m.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && je(ae.m.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && je(ae.m.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && je(ae.m.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const Qe = this.serialize();
          return ee.Parse(Qe)
        }
        serialize() {
          const ee = {};
          if (this.positions && (ee.positions = Array.from(this.positions)), this.normals && (ee.normals = Array.from(this.normals)), this.tangents && (ee.tangents = Array.from(this.tangents)), this.uvs && (ee.uvs = Array.from(this.uvs)), this.uvs2 && (ee.uvs2 = Array.from(this.uvs2)), this.uvs3 && (ee.uvs3 = Array.from(this.uvs3)), this.uvs4 && (ee.uvs4 = Array.from(this.uvs4)), this.uvs5 && (ee.uvs5 = Array.from(this.uvs5)), this.uvs6 && (ee.uvs6 = Array.from(this.uvs6)), this.colors && (ee.colors = Array.from(this.colors), ee.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (ee.matricesIndices = Array.from(this.matricesIndices), ee.matricesIndicesExpanded = !0), this.matricesWeights && (ee.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (ee.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), ee.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (ee.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), ee.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            ee.materialInfos = [];
            for (const Qe of this.materialInfos) {
              const je = {
                indexStart: Qe.indexStart,
                indexCount: Qe.indexCount,
                materialIndex: Qe.materialIndex,
                verticesStart: Qe.verticesStart,
                verticesCount: Qe.verticesCount
              };
              ee.materialInfos.push(je)
            }
          }
          return ee
        }
        static ExtractFromMesh(Qe, je, le) {
          return ee._ExtractFrom(Qe, je, le)
        }
        static ExtractFromGeometry(Qe, je, le) {
          return ee._ExtractFrom(Qe, je, le)
        }
        static _ExtractFrom(Qe, je, le) {
          const Me = new ee;
          if (Qe.isVerticesDataPresent(ae.m.PositionKind) && (Me.positions = Qe.getVerticesData(ae.m.PositionKind, je, le)), Qe.isVerticesDataPresent(ae.m.NormalKind) && (Me.normals = Qe.getVerticesData(ae.m.NormalKind, je, le)), Qe.isVerticesDataPresent(ae.m.TangentKind) && (Me.tangents = Qe.getVerticesData(ae.m.TangentKind, je, le)), Qe.isVerticesDataPresent(ae.m.UVKind) && (Me.uvs = Qe.getVerticesData(ae.m.UVKind, je, le)), Qe.isVerticesDataPresent(ae.m.UV2Kind) && (Me.uvs2 = Qe.getVerticesData(ae.m.UV2Kind, je, le)), Qe.isVerticesDataPresent(ae.m.UV3Kind) && (Me.uvs3 = Qe.getVerticesData(ae.m.UV3Kind, je, le)), Qe.isVerticesDataPresent(ae.m.UV4Kind) && (Me.uvs4 = Qe.getVerticesData(ae.m.UV4Kind, je, le)), Qe.isVerticesDataPresent(ae.m.UV5Kind) && (Me.uvs5 = Qe.getVerticesData(ae.m.UV5Kind, je, le)), Qe.isVerticesDataPresent(ae.m.UV6Kind) && (Me.uvs6 = Qe.getVerticesData(ae.m.UV6Kind, je, le)), Qe.isVerticesDataPresent(ae.m.ColorKind)) {
            const ee = Qe.geometry || Qe,
              Re = ee.getVertexBuffer(ae.m.ColorKind),
              ne = ee.getVerticesData(ae.m.ColorKind, je, le);
            if (3 === Re.getSize()) {
              const ee = new Float32Array(4 * ne.length / 3);
              for (let Qe = 0, je = 0; Qe < ne.length; Qe += 3, je += 4) ee[je] = ne[Qe], ee[je + 1] = ne[Qe + 1], ee[je + 2] = ne[Qe + 2], ee[je + 3] = 1;
              Me.colors = ee
            } else {
              if (4 !== Re.getSize()) throw new Error(`Unexpected number of color components: ${Re.getSize()}`);
              Me.colors = ne
            }
          }
          return Qe.isVerticesDataPresent(ae.m.MatricesIndicesKind) && (Me.matricesIndices = Qe.getVerticesData(ae.m.MatricesIndicesKind, je, le)), Qe.isVerticesDataPresent(ae.m.MatricesWeightsKind) && (Me.matricesWeights = Qe.getVerticesData(ae.m.MatricesWeightsKind, je, le)), Qe.isVerticesDataPresent(ae.m.MatricesIndicesExtraKind) && (Me.matricesIndicesExtra = Qe.getVerticesData(ae.m.MatricesIndicesExtraKind, je, le)), Qe.isVerticesDataPresent(ae.m.MatricesWeightsExtraKind) && (Me.matricesWeightsExtra = Qe.getVerticesData(ae.m.MatricesWeightsExtraKind, je, le)), Me.indices = Qe.xRe(je, le), Me
        }
        static CreateRibbon(ee) {
          throw (0, Re.m)("ribbonBuilder")
        }
        static CreateBox(ee) {
          throw (0, Re.m)("boxBuilder")
        }
        static CreateTiledBox(ee) {
          throw (0, Re.m)("tiledBoxBuilder")
        }
        static CreateTiledPlane(ee) {
          throw (0, Re.m)("tiledPlaneBuilder")
        }
        static CreateSphere(ee) {
          throw (0, Re.m)("sphereBuilder")
        }
        static CreateCylinder(ee) {
          throw (0, Re.m)("cylinderBuilder")
        }
        static CreateTorus(ee) {
          throw (0, Re.m)("torusBuilder")
        }
        static CreateLineSystem(ee) {
          throw (0, Re.m)("linesBuilder")
        }
        static CreateDashedLines(ee) {
          throw (0, Re.m)("linesBuilder")
        }
        static CreateGround(ee) {
          throw (0, Re.m)("groundBuilder")
        }
        static CreateTiledGround(ee) {
          throw (0, Re.m)("groundBuilder")
        }
        static CreateGroundFromHeightMap(ee) {
          throw (0, Re.m)("groundBuilder")
        }
        static CreatePlane(ee) {
          throw (0, Re.m)("planeBuilder")
        }
        static CreateDisc(ee) {
          throw (0, Re.m)("discBuilder")
        }
        static CreatePolygon(ee, Qe, je, le, Me, ae, ne) {
          throw (0, Re.m)("polygonBuilder")
        }
        static CreateIcoSphere(ee) {
          throw (0, Re.m)("icoSphereBuilder")
        }
        static CreatePolyhedron(ee) {
          throw (0, Re.m)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || Me.q.Up();
          throw (0, Re.m)("capsuleBuilder")
        }
        static CreateTorusKnot(ee) {
          throw (0, Re.m)("torusKnotBuilder")
        }
        static ComputeNormals(ee, Qe, je, le) {
          let ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Fe = !1,
            ge = !1,
            te = !1,
            Be = !1,
            ze = 1,
            Le = 0,
            Te = null;
          le && (Fe = !!le.facetNormals, ge = !!le.facetPositions, te = !!le.facetPartitioning, ze = !0 === le.useRightHandedSystem ? -1 : 1, Le = le.ratio || 0, Be = !!le.depthSort, Te = le.distanceTo, Be && void 0 === Te && (Te = Me.q.Zero()));
          let Ue = 0,
            qe = 0,
            Je = 0,
            We = 0;
          for (te && le && le.bbSize && (Ue = le.subDiv.X * Le / le.bbSize.x, qe = le.subDiv.Y * Le / le.bbSize.y, Je = le.subDiv.Z * Le / le.bbSize.z, We = le.subDiv.max * le.subDiv.max, le.facetPartitioning.length = 0), ae = 0; ae < ee.length; ae++) je[ae] = 0;
          const Ce = Qe.length / 3 | 0;
          for (ae = 0; ae < Ce; ae++) {
            if (Ne = 3 * Qe[3 * ae], Pe = Ne + 1, me = Ne + 2, pe = 3 * Qe[3 * ae + 1], ce = pe + 1, ve = pe + 2, Se = 3 * Qe[3 * ae + 2], he = Se + 1, Ge = Se + 2, Re = ee[Ne] - ee[pe], ne = ee[Pe] - ee[ce], Ye = ee[me] - ee[ve], re = ee[Se] - ee[pe], oe = ee[he] - ee[ce], Ke = ee[Ge] - ee[ve], ie = ze * (ne * Ke - Ye * oe), Ae = ze * (Ye * re - Re * Ke), we = ze * (Re * oe - ne * re), fe = Math.sqrt(ie * ie + Ae * Ae + we * we), fe = 0 === fe ? 1 : fe, ie /= fe, Ae /= fe, we /= fe, Fe && le && (le.facetNormals[ae].x = ie, le.facetNormals[ae].y = Ae, le.facetNormals[ae].z = we), ge && le && (le.facetPositions[ae].x = (ee[Ne] + ee[pe] + ee[Se]) / 3, le.facetPositions[ae].y = (ee[Pe] + ee[ce] + ee[he]) / 3, le.facetPositions[ae].z = (ee[me] + ee[ve] + ee[Ge]) / 3), te && le) {
              const Qe = Math.floor((le.facetPositions[ae].x - le.bInfo.minimum.x * Le) * Ue),
                je = Math.floor((le.facetPositions[ae].y - le.bInfo.minimum.y * Le) * qe),
                Me = Math.floor((le.facetPositions[ae].z - le.bInfo.minimum.z * Le) * Je),
                Re = Math.floor((ee[Ne] - le.bInfo.minimum.x * Le) * Ue),
                ne = Math.floor((ee[Pe] - le.bInfo.minimum.y * Le) * qe),
                Ye = Math.floor((ee[me] - le.bInfo.minimum.z * Le) * Je),
                re = Math.floor((ee[pe] - le.bInfo.minimum.x * Le) * Ue),
                oe = Math.floor((ee[ce] - le.bInfo.minimum.y * Le) * qe),
                Ke = Math.floor((ee[ve] - le.bInfo.minimum.z * Le) * Je),
                ie = Math.floor((ee[Se] - le.bInfo.minimum.x * Le) * Ue),
                Ae = Math.floor((ee[he] - le.bInfo.minimum.y * Le) * qe),
                we = Math.floor((ee[Ge] - le.bInfo.minimum.z * Le) * Je),
                fe = Re + le.subDiv.max * ne + We * Ye,
                Fe = re + le.subDiv.max * oe + We * Ke,
                ge = ie + le.subDiv.max * Ae + We * we,
                te = Qe + le.subDiv.max * je + We * Me;
              le.facetPartitioning[te] = le.facetPartitioning[te] ? le.facetPartitioning[te] : [], le.facetPartitioning[fe] = le.facetPartitioning[fe] ? le.facetPartitioning[fe] : [], le.facetPartitioning[Fe] = le.facetPartitioning[Fe] ? le.facetPartitioning[Fe] : [], le.facetPartitioning[ge] = le.facetPartitioning[ge] ? le.facetPartitioning[ge] : [], le.facetPartitioning[fe].push(ae), Fe != fe && le.facetPartitioning[Fe].push(ae), ge != Fe && ge != fe && le.facetPartitioning[ge].push(ae), te != fe && te != Fe && te != ge && le.facetPartitioning[te].push(ae)
            }
            if (Be && le && le.facetPositions) {
              const ee = le.depthSortedFacets[ae];
              ee.ind = 3 * ae, ee.sqDistance = Me.q.DistanceSquared(le.facetPositions[ae], Te)
            }
            je[Ne] += ie, je[Pe] += Ae, je[me] += we, je[pe] += ie, je[ce] += Ae, je[ve] += we, je[Se] += ie, je[he] += Ae, je[Ge] += we
          }
          for (ae = 0; ae < je.length / 3; ae++) ie = je[3 * ae], Ae = je[3 * ae + 1], we = je[3 * ae + 2], fe = Math.sqrt(ie * ie + Ae * Ae + we * we), fe = 0 === fe ? 1 : fe, ie /= fe, Ae /= fe, we /= fe, je[3 * ae] = ie, je[3 * ae + 1] = Ae, je[3 * ae + 2] = we
        }
        static _ComputeSides(Qe, je, le, ae, Re, ne, Ye) {
          const re = le.length,
            oe = ae.length;
          let Ke, ie;
          switch (Qe = Qe || ee.DEFAULTSIDE) {
            case ee.FRONTSIDE:
              break;
            case ee.BACKSIDE:
              for (Ke = 0; Ke < re; Ke += 3) {
                const ee = le[Ke];
                le[Ke] = le[Ke + 2], le[Ke + 2] = ee
              }
              for (ie = 0; ie < oe; ie++) ae[ie] = -ae[ie];
              break;
            case ee.DOUBLESIDE: {
              const ee = je.length,
                Qe = ee / 3;
              for (let le = 0; le < ee; le++) je[ee + le] = je[le];
              for (Ke = 0; Ke < re; Ke += 3) le[Ke + re] = le[Ke + 2] + Qe, le[Ke + 1 + re] = le[Ke + 1] + Qe, le[Ke + 2 + re] = le[Ke] + Qe;
              for (ie = 0; ie < oe; ie++) ae[oe + ie] = -ae[ie];
              const Ae = Re.length;
              let we;
              for (we = 0; we < Ae; we++) Re[we + Ae] = Re[we];
              for (ne = ne || new Me.u(0, 0, 1, 1), Ye = Ye || new Me.u(0, 0, 1, 1), we = 0, Ke = 0; Ke < Ae / 2; Ke++) Re[we] = ne.x + (ne.z - ne.x) * Re[we], Re[we + 1] = ne.y + (ne.w - ne.y) * Re[we + 1], Re[we + Ae] = Ye.x + (Ye.z - Ye.x) * Re[we + Ae], Re[we + Ae + 1] = Ye.y + (Ye.w - Ye.y) * Re[we + Ae + 1], we += 2;
              break
            }
          }
        }
        static Parse(Qe) {
          const je = new ee,
            le = Qe.positions;
          le && je.set(le, ae.m.PositionKind);
          const Me = Qe.normals;
          Me && je.set(Me, ae.m.NormalKind);
          const Re = Qe.tangents;
          Re && je.set(Re, ae.m.TangentKind);
          const Ye = Qe.uvs;
          Ye && je.set(Ye, ae.m.UVKind);
          const re = Qe.uvs2;
          re && je.set(re, ae.m.UV2Kind);
          const oe = Qe.uvs3;
          oe && je.set(oe, ae.m.UV3Kind);
          const Ke = Qe.uvs4;
          Ke && je.set(Ke, ae.m.UV4Kind);
          const ie = Qe.uvs5;
          ie && je.set(ie, ae.m.UV5Kind);
          const we = Qe.uvs6;
          we && je.set(we, ae.m.UV6Kind);
          const fe = Qe.colors;
          fe && (je.set(ne.h.CheckColors4(fe, le.length / 3), ae.m.ColorKind), void 0 !== Qe.hasVertexAlpha && (je.hasVertexAlpha = Qe.hasVertexAlpha));
          const Ne = Qe.matricesIndices;
          Ne && je.set(Ne, ae.m.MatricesIndicesKind);
          const Pe = Qe.matricesWeights;
          Pe && je.set(Pe, ae.m.MatricesWeightsKind);
          const me = Qe.indices;
          me && (je.indices = me);
          const pe = Qe.materialInfos;
          if (pe) {
            je.materialInfos = [];
            for (const ee of pe) {
              const Qe = new Ae;
              Qe.indexCount = ee.indexCount, Qe.indexStart = ee.indexStart, Qe.verticesCount = ee.verticesCount, Qe.verticesStart = ee.verticesStart, Qe.materialIndex = ee.materialIndex, je.materialInfos.push(Qe)
            }
          }
          return je
        }
        static ImportVertexData(Qe, je) {
          const le = ee.Parse(Qe);
          je.setAllVerticesData(le, Qe.updatable)
        }
      }, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Qe = [re.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], je = [re.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], we = [re.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], fe = [re.f.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, le.h)(ee, null, Qe, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: ee => "_TransformVector3Coordinates" in ee,
            get: ee => ee._TransformVector3Coordinates
          },
          metadata: Me
        }, null, Ne), (0, le.h)(ee, null, je, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: ee => "_TransformVector3Normals" in ee,
            get: ee => ee._TransformVector3Normals
          },
          metadata: Me
        }, null, Ne), (0, le.h)(ee, null, we, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: ee => "_TransformVector4Normals" in ee,
            get: ee => ee._TransformVector4Normals
          },
          metadata: Me
        }, null, Ne), (0, le.h)(ee, null, fe, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: ee => "_FlipFaces" in ee,
            get: ee => ee._FlipFaces
          },
          metadata: Me
        }, null, Ne), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee.FRONTSIDE = ((0, le.k)(ee, Ne), 0), ee.BACKSIDE = 1, ee.DOUBLESIDE = 2, ee.DEFAULTSIDE = 0, ee._UniqueIdGenerator = 0, ee
    })()
  },
  44920: (ee, Qe, je) => {
    var le = je(40916),
      Me = je(42668),
      ae = je(44725),
      Re = je(44840),
      ne = je(44558);
    const Ye = "bakedVertexAnimationSettingsInstanced";

    function re(ee) {
      const Qe = ee.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return Qe instanceof Float32Array || Qe instanceof Uint16Array
    }

    function oe(ee, Qe, je, le) {
      je.yje(Number.POSITIVE_INFINITY), le.yje(Number.NEGATIVE_INFINITY);
      for (let Me = 0; Me < 3 * Qe; Me += 3) {
        const Qe = ee[Me],
          ae = ee[Me + 1],
          Re = ee[Me + 2];
        Qe < je.x && (je.x = Qe), ae < je.y && (je.y = ae), Re < je.z && (je.z = Re), Qe > le.x && (le.x = Qe), ae > le.y && (le.y = ae), Re > le.z && (le.z = Re)
      }
    }

    function Ke(ee, Qe, je) {
      je && (ee.x -= ee.x * je.x + je.y, ee.y -= ee.y * je.x + je.y, ee.z -= ee.z * je.x + je.y, Qe.x += Qe.x * je.x + je.y, Qe.y += Qe.y * je.x + je.y, Qe.z += Qe.z * je.x + je.y)
    }

    function ie(ee, Qe, je, Me, ae) {
      const Re = le.m.Qf[7],
        ne = le.m.Qf[8];
      for (let Ye = 0; Ye < 2; ++Ye)
        for (let re = 0; re < 2; ++re)
          for (let oe = 0; oe < 2; ++oe) Re.set(Ye ? Qe.x : ee.x, re ? Qe.y : ee.y, oe ? Qe.z : ee.z), le.q.TransformCoordinatesToRef(Re, je, ne), Me.minimizeInPlace(ne), ae.maximizeInPlace(ne)
    }

    function Ae(ee, Qe, je, Me, ae) {
      const Re = le.m.Qf[7];
      for (let ne = 0; ne < 3 * Qe; ne += 3) le.q.TransformCoordinatesFromFloatsToRef(ee[ne], ee[ne + 1], ee[ne + 2], je, Re), Me.minimizeInPlace(Re), ae.maximizeInPlace(Re)
    }
    let we = !1;
    we || (we = !0, Re.b.prototype.thinInstanceAdd = function(ee) {
      let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.yE().Dw().getCaps().instancedArrays) return Me.d.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(ee) ? ee.length : 1);
      const je = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(ee))
        for (let le = 0; le < ee.length; ++le) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ee[le], le === ee.length - 1 && Qe);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ee, Qe);
      return je
    }, Re.b.prototype.thinInstanceAddSelf = function() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(le.b.IdentityReadOnly, ee)
    }, Re.b.prototype.thinInstanceRegisterAttribute = function(ee, Qe) {
      ee === ne.m.ColorKind && (ee = ne.m.ColorInstanceKind), this.removeVerticesData(ee), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ee] = Qe, this._userThinInstanceBuffersStorage.sizes[ee] = Qe * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[ee] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[ee]), this._userThinInstanceBuffersStorage.vertexBuffers[ee] = new ne.m(this.Dw(), this._userThinInstanceBuffersStorage.data[ee], ee, !0, !1, Qe, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ee])
    }, Re.b.prototype.thinInstanceSetMatrixAt = function(ee, Qe) {
      let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || ee >= this._thinInstanceDataStorage.instancesCount) return !1;
      const le = this._thinInstanceDataStorage.matrixData;
      return Qe.copyToArray(le, 16 * ee), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[ee] = Qe), je && (this.jle("matrix"), this.lf || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, Re.b.prototype.thinInstanceSetAttributeAt = function(ee, Qe, je) {
      let le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return ee === ne.m.ColorKind && (ee = ne.m.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[ee] || Qe >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(ee, 0), this._userThinInstanceBuffersStorage.data[ee].set(je, Qe * this._userThinInstanceBuffersStorage.strides[ee]), le && this.jle(ee), !0)
    }, Object.defineProperty(Re.b.prototype, "kje", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(ee) {
        const Qe = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        ee <= (Qe ? Qe.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = ee)
      },
      enumerable: !0,
      configurable: !0
    }), Re.b.prototype._thinInstanceCreateMatrixBuffer = function(ee, Qe) {
      let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const le = new ne.e(this.Dw(), Qe, !je, 16, !1, !0);
      for (let Me = 0; Me < 4; Me++) this.setVerticesBuffer(le.createVertexBuffer(ee + Me, 4 * Me, 4));
      return le
    }, Re.b.prototype.nle = function(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (je = je || 16, "matrix" === ee) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Qe ? Qe.length : 32 * je, this._thinInstanceDataStorage.matrixData = Qe, this._thinInstanceDataStorage.worldMatrices = null, null !== Qe ? (this._thinInstanceDataStorage.instancesCount = Qe.length / je, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Qe, le), this.lf || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.lf || this.refreshBoundingInfo());
      else if ("previousMatrix" === ee) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = Qe, null !== Qe && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Qe, le));
      else if ("splatIndex" === ee && Qe) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = Qe.length / je, this._userThinInstanceBuffersStorage.data[ee] = Qe, this._userThinInstanceBuffersStorage.strides[ee] = je, this._userThinInstanceBuffersStorage.sizes[ee] = Qe.length;
        const le = new ne.e(this.Dw(), Qe, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = le;
        for (let Qe = 0; Qe < 4; Qe++) this.setVerticesBuffer(le.createVertexBuffer(ee + Qe, 4 * Qe, 4))
      } else ee === ne.m.ColorKind && (ee = ne.m.ColorInstanceKind), null === Qe ? this._userThinInstanceBuffersStorage?.data[ee] && (this.removeVerticesData(ee), delete this._userThinInstanceBuffersStorage.data[ee], delete this._userThinInstanceBuffersStorage.strides[ee], delete this._userThinInstanceBuffersStorage.sizes[ee], delete this._userThinInstanceBuffersStorage.vertexBuffers[ee]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[ee] = Qe, this._userThinInstanceBuffersStorage.strides[ee] = je, this._userThinInstanceBuffersStorage.sizes[ee] = Qe.length, this._userThinInstanceBuffersStorage.vertexBuffers[ee] = new ne.m(this.Dw(), Qe, ee, !le, !1, je, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ee]))
    }, Re.b.prototype.jle = function(ee) {
      "matrix" === ee ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ee), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === ee ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ee), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === ee ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[ee], 0, this._thinInstanceDataStorage.instancesCount) : (ee === ne.m.ColorKind && (ee = ne.m.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ee] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[ee].isUpdatable() && this._thinInstanceRecreateBuffer(ee), this._userThinInstanceBuffersStorage.vertexBuffers[ee].updateDirectly(this._userThinInstanceBuffersStorage.data[ee], 0)))
    }, Re.b.prototype.thinInstancePartialBufferUpdate = function(ee, Qe, je) {
      if ("matrix" === ee) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof Qe ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * je * Float32Array.BYTES_PER_ELEMENT, 16 * Qe), 16 * je) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(Qe, je));
      else if (ee === ne.m.ColorKind && (ee = ne.m.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ee]) {
        const le = this._userThinInstanceBuffersStorage.vertexBuffers[ee];
        if ("number" === typeof Qe) {
          const le = new Float32Array(this._userThinInstanceBuffersStorage.data[ee].buffer, this._userThinInstanceBuffersStorage.data[ee].byteOffset + je * this._userThinInstanceBuffersStorage.strides[ee] * Float32Array.BYTES_PER_ELEMENT, Qe * this._userThinInstanceBuffersStorage.strides[ee]);
          this._userThinInstanceBuffersStorage.vertexBuffers[ee].updateDirectly(le, je * this._userThinInstanceBuffersStorage.strides[ee])
        } else le.updateDirectly(Qe, je)
      }
    }, Re.b.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const ee = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let Qe = 0; Qe < this._thinInstanceDataStorage.instancesCount; ++Qe) this._thinInstanceDataStorage.worldMatrices[Qe] = le.b.FromArray(ee, 16 * Qe)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, Re.b.prototype.thinInstanceRefreshBoundingInfo = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const Re = this._thinInstanceDataStorage.boundingVectors;
      if (ee || !this.rawBoundingInfo) {
        if (Re.length = 0, Me && function(ee, Qe, je) {
            const Me = ee._userThinInstanceBuffersStorage,
              Re = Me?.data[Ye],
              we = Me?.strides[Ye];
            if (!Re || !we || we < 4 || !re(ee)) return !1;
            const fe = ee._thinInstanceDataStorage.matrixData;
            if (!fe) return !1;
            const Ne = {},
              Pe = le.m.Vector4[0],
              me = le.m.Qf[1],
              pe = le.m.Qf[2],
              ce = le.m.Qf[3],
              ve = le.m.Qf[4],
              Se = le.m.Qf[5],
              he = le.m.Qf[6],
              Ge = le.m.Matrix[2],
              Fe = ee.geometry ? ee.geometry.boundingBias : null,
              ge = ee.getTotalVertices();
            me.yje(Number.POSITIVE_INFINITY), pe.yje(Number.NEGATIVE_INFINITY), ce.yje(Number.POSITIVE_INFINITY), ve.yje(Number.NEGATIVE_INFINITY);
            for (let ae = 0; ae < ee._thinInstanceDataStorage.instancesCount; ++ae) {
              const Qe = ae * we;
              Pe.set(Re[Qe], Re[Qe + 1], Re[Qe + 2], Re[Qe + 3]);
              const Me = ee._getData({
                applyMorph: je,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: Pe,
                updatePositionsArray: !1,
                cache: Ne
              }, null, ne.m.PositionKind);
              if (!Me) return !1;
              oe(Me, ge, Se, he), Ke(Se, he, Fe), me.minimizeInPlace(Se), pe.maximizeInPlace(he), le.b.FromArrayToRef(fe, 16 * ae, Ge), Fe ? ie(Se, he, Ge, ce, ve) : Ae(Me, ge, Ge, ce, ve)
            }
            return !(!isFinite(me.x) || !isFinite(ce.x)) && (ee.wZ().reConstruct(ce, ve), ee.rawBoundingInfo = new ae.d(me, pe), function(ee, Qe) {
              ee.length = 0;
              for (let je = 0; je < Qe.boundingBox.vectors.length; ++je) ee.push(Qe.boundingBox.vectors[je].clone())
            }(Qe, ee.rawBoundingInfo), ee._updateBoundingInfo(), !0)
          }(this, Re, je)) return;
        Me && this.bakedVertexAnimationManager?.isEnabled && re(this) ? this.refreshBoundingInfo({
          applySkeleton: Qe,
          applyMorph: je,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(Qe, je);
        const ee = this.wZ();
        this.rawBoundingInfo = new ae.d(ee.minimum, ee.maximum)
      }
      const we = this.wZ(),
        fe = this._thinInstanceDataStorage.matrixData;
      if (0 === Re.length)
        for (let le = 0; le < we.boundingBox.vectors.length; ++le) Re.push(we.boundingBox.vectors[le].clone());
      le.m.Qf[0].yje(Number.POSITIVE_INFINITY), le.m.Qf[1].yje(Number.NEGATIVE_INFINITY);
      for (let ae = 0; ae < this._thinInstanceDataStorage.instancesCount; ++ae) {
        le.b.FromArrayToRef(fe, 16 * ae, le.m.Matrix[0]);
        for (let ee = 0; ee < Re.length; ++ee) le.q.TransformCoordinatesToRef(Re[ee], le.m.Matrix[0], le.m.Qf[2]), le.m.Qf[0].minimizeInPlace(le.m.Qf[2]), le.m.Qf[1].maximizeInPlace(le.m.Qf[2])
      }
      we.reConstruct(le.m.Qf[0], le.m.Qf[1]), this._updateBoundingInfo()
    }, Re.b.prototype._thinInstanceRecreateBuffer = function(ee) {
      let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === ee ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Qe)) : "previousMatrix" === ee ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, Qe)) : (ee === ne.m.ColorKind && (ee = ne.m.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[ee]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[ee] = new ne.m(this.Dw(), this._userThinInstanceBuffersStorage.data[ee], ee, !Qe, !1, this._userThinInstanceBuffersStorage.strides[ee], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ee]))
    }, Re.b.prototype._thinInstanceUpdateBufferSize = function(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      ee === ne.m.ColorKind && (ee = ne.m.ColorInstanceKind);
      const je = "matrix" === ee;
      if (!je && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[ee])) return;
      const le = je ? 16 : this._userThinInstanceBuffersStorage.strides[ee],
        Me = je ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[ee];
      let ae = je ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[ee];
      const Re = (this._thinInstanceDataStorage.instancesCount + Qe) * le;
      let Ye = Me;
      for (; Ye < Re;) Ye *= 2;
      if (!ae || Me != Ye) {
        if (ae) {
          const ee = new Float32Array(Ye);
          ee.set(ae, 0), ae = ee
        } else ae = new Float32Array(Ye);
        je ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", ae, !1), this._thinInstanceDataStorage.matrixData = ae, this._thinInstanceDataStorage.matrixBufferSize = Ye, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", ae, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[ee]?.dispose(), this._userThinInstanceBuffersStorage.data[ee] = ae, this._userThinInstanceBuffersStorage.sizes[ee] = Ye, this._userThinInstanceBuffersStorage.vertexBuffers[ee] = new ne.m(this.Dw(), ae, ee, !0, !1, le, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ee]))
      }
    }, Re.b.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, Re.b.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  44883: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => me,
      h: () => fe
    });
    var le, Me, ae, Re, ne = je(44416),
      Ye = je(44419),
      re = je(44441),
      oe = je(40942),
      Ke = je(40916),
      ie = je(44643),
      Ae = je(40959),
      we = je(44307);
    let fe = (() => {
      var ee;
      let Qe, je, le, Me, ae, Re, Ae, we, fe, Ne = ie.b,
        Pe = [],
        me = [],
        pe = [],
        ce = [],
        ve = [],
        Se = [],
        he = [],
        Ge = [],
        Fe = [],
        ge = [],
        te = [],
        Be = [],
        ze = [],
        Le = [],
        Te = [],
        Ue = [],
        qe = [],
        Je = [];
      return ee = class extends Ne {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(Qe) {
          this._billboardMode !== Qe && (this._billboardMode = Qe, this._cache.useBillboardPosition = 0 !== (this._billboardMode & ee.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(ee) {
          this._infiniteDistance !== ee && (this._infiniteDistance = ee)
        }
        constructor(Qe) {
          let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(Qe, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Ke.q(0, 0, 1), this._up = new Ke.q(0, 1, 0), this._right = new Ke.q(1, 0, 0), this._position = (0, ne.k)(this, Pe, Ke.q.Zero()), this._rotation = ((0, ne.k)(this, me), (0, ne.k)(this, pe, Ke.q.Zero())), this._rotationQuaternion = ((0, ne.k)(this, ce), (0, ne.k)(this, ve, null)), this._scaling = ((0, ne.k)(this, Se), (0, ne.k)(this, he, Ke.q.One())), this._transformToBoneReferal = ((0, ne.k)(this, Ge), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, ne.k)(this, Fe, ee.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, ne.k)(this, ge), (0, ne.k)(this, te, 1)), this._infiniteDistance = ((0, ne.k)(this, Be), (0, ne.k)(this, ze, !1)), this.ignoreNonUniformScaling = ((0, ne.k)(this, Le), (0, ne.k)(this, Te, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, ne.k)(this, Ue), (0, ne.k)(this, qe, !1)), this._poseMatrix = ((0, ne.k)(this, Je), null), this._localMatrix = Ke.b.Zero(), this._usePivotMatrix = !1, this._absolutePosition = Ke.q.Zero(), this._absoluteScaling = Ke.q.Zero(), this._absoluteRotationQuaternion = Ke.f.Identity(), this._pivotMatrix = Ke.b.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new oe.e, this._nonUniformScaling = !1, je && this.yE().addTransformNode(this)
        }
        getClassName() {
          return "TransformNode"
        }
        get position() {
          return this._position
        }
        set position(ee) {
          this._position = ee, this._markAsDirtyInternal()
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
        set rotation(ee) {
          this._rotation = ee, this._rotationQuaternion = null, this._markAsDirtyInternal()
        }
        get JK() {
          return this._scaling
        }
        set JK(ee) {
          this._scaling = ee, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(ee) {
          this._rotationQuaternion = ee, ee && this._rotation.yje(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return Ke.q.TransformNormalFromFloatsToRef(0, 0, this.yE().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return Ke.q.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return Ke.q.TransformNormalFromFloatsToRef(this.yE().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(ee) {
          return this._poseMatrix ? (this._poseMatrix.fC(ee), this) : (this._poseMatrix = ee.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = Ke.b.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const Qe = this._cache;
          return this._billboardMode === Qe.billboardMode && this._billboardMode === ee.BILLBOARDMODE_NONE && (!Qe.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
        }
        _initCache() {
          super._initCache();
          const ee = this._cache;
          ee.localMatrixUpdated = !1, ee.billboardMode = -1, ee.infiniteDistance = !1, ee.useBillboardPosition = !1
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
        setPreTransformMatrix(ee) {
          return this.setPivotMatrix(ee, !1)
        }
        setPivotMatrix(ee) {
          let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.fC(ee), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = Qe, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = Ke.b.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            Qe = arguments.length > 1 ? arguments[1] : void 0,
            je = arguments.length > 2 ? arguments[2] : void 0;
          const le = this.clone("Clone of " + (this.name || this.id), ee || this.parent, !0);
          le && je && je(this, le);
          for (const Me of this.getChildTransformNodes(!0)) Me.instantiateHierarchy(le, Qe, je);
          return le
        }
        QV() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ee ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.yje(0), this._rotationQuaternion = this._rotationQuaternion || Ke.f.Identity(), ee.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = ee, this._absolutePosition.fle(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get yoe() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(ee) {
          if (!ee) return this;
          let Qe, je, le;
          if (void 0 === ee.x) {
            if (arguments.length < 3) return this;
            Qe = arguments[0], je = arguments[1], le = arguments[2]
          } else Qe = ee.x, je = ee.y, le = ee.z;
          if (this.parent) {
            const ee = Ke.m.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(ee), Ke.q.TransformCoordinatesFromFloatsToRef(Qe, je, le, ee, this.position)
          } else this.position.x = Qe, this.position.y = je, this.position.z = le;
          return this._absolutePosition.fC(ee), this
        }
        setPositionWithLocalVector(ee) {
          return this.computeWorldMatrix(), this.position = Ke.q.TransformNormal(ee, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const ee = Ke.m.Matrix[0];
          return this._localMatrix.invertToRef(ee), Ke.q.TransformNormal(this.position, ee)
        }
        locallyTranslate(ee) {
          return this.computeWorldMatrix(!0), this.position = Ke.q.TransformCoordinates(ee, this._localMatrix), this
        }
        lookAt(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const Re = ee._LookAtVectorCache,
            ne = 0 === ae ? this.position : this.getAbsolutePosition();
          if (Qe.subtractToRef(ne, Re), this.setDirection(Re, je, le, Me), 1 === ae && this.parent)
            if (this.rotationQuaternion) {
              const ee = Ke.m.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(ee);
              const Qe = Ke.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Qe), Qe.invert(), ee.multiplyToRef(Qe, ee), this.rotationQuaternion.fromRotationMatrix(ee)
            } else {
              const ee = Ke.m.Quaternion[0];
              Ke.f.FromEulerVectorToRef(this.rotation, ee);
              const Qe = Ke.m.Matrix[0];
              ee.toRotationMatrix(Qe);
              const je = Ke.m.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(je), je.invert(), Qe.multiplyToRef(je, Qe), ee.fromRotationMatrix(Qe), ee.toEulerAnglesToRef(this.rotation)
            } return this
        }
        cQe(ee) {
          const Qe = Ke.q.Zero();
          return this.getDirectionToRef(ee, Qe), Qe
        }
        getDirectionToRef(ee, Qe) {
          return Ke.q.TransformNormalToRef(ee, this.getWorldMatrix(), Qe), this
        }
        setDirection(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const Me = -Math.atan2(ee.z, ee.x) + Math.PI / 2,
            ae = Math.sqrt(ee.x * ee.x + ee.z * ee.z),
            Re = -Math.atan2(ee.y, ae);
          return this.rotationQuaternion ? Ke.f.RotationYawPitchRollToRef(Me + Qe, Re + je, le, this.rotationQuaternion) : (this.rotation.x = Re + je, this.rotation.y = Me + Qe, this.rotation.z = le), this
        }
        setPivotPoint(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.yE().getRenderId() && this.computeWorldMatrix(!0);
          const je = this.getWorldMatrix();
          if (1 == Qe) {
            const Qe = Ke.m.Matrix[0];
            je.invertToRef(Qe), ee = Ke.q.TransformCoordinates(ee, Qe)
          }
          return this.setPivotMatrix(Ke.b.Translation(-ee.x, -ee.y, -ee.z), !0)
        }
        getPivotPoint() {
          const ee = Ke.q.Zero();
          return this.getPivotPointToRef(ee), ee
        }
        getPivotPointToRef(ee) {
          return ee.x = -this._pivotMatrix.m[12], ee.y = -this._pivotMatrix.m[13], ee.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const ee = Ke.q.Zero();
          return this.getAbsolutePivotPointToRef(ee), ee
        }
        getAbsolutePivotPointToRef(ee) {
          return this.getPivotPointToRef(ee), Ke.q.TransformCoordinatesToRef(ee, this.getWorldMatrix(), ee), this
        }
        Yae(ee) {
          if (this._isDirty) return this;
          if (this._children)
            for (const Qe of this._children) Qe.Yae(ee);
          return super.Yae(ee)
        }
        setParent(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            le = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!Qe && !this.parent) return this;
          const Me = Ke.m.Quaternion[0],
            ae = Ke.m.Qf[0],
            Re = Ke.m.Qf[1],
            ne = Ke.m.Matrix[1];
          Ke.b.IdentityToRef(ne);
          const Ye = Ke.m.Matrix[0];
          this.computeWorldMatrix(!0);
          let re = this.rotationQuaternion;
          return re || (re = ee._TmpRotation, Ke.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, re)), Ke.b.ComposeToRef(this.JK, re, this.position, Ye), this.parent && Ye.multiplyToRef(this.parent.computeWorldMatrix(!0), Ye), Qe && (Qe.computeWorldMatrix(!0).invertToRef(ne), Ye.multiplyToRef(ne, Ye)), Ye.decompose(Re, Me, ae, je ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.fC(Me) : Me.toEulerAnglesToRef(this.rotation), this.JK.fC(Re), this.position.fC(ae), this.parent = Qe, le && this.setPivotMatrix(Ke.b.Identity()), this
        }
        addChild(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ee.setParent(this, Qe), this
        }
        removeChild(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ee.parent !== this || ee.setParent(null, Qe), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(ee) {
          return this._nonUniformScaling !== ee && (this._nonUniformScaling = ee, !0)
        }
        attachToBone(ee, Qe) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = Qe, this.parent = ee, ee.getSkeleton().prepare(!0), ee.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = ee ? this._currentParentWhenAttachingToBone : null, this) : (ee && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(Qe, je, le) {
          let Me;
          if (Qe.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.yje(0)), le && 0 !== le) {
            if (this.parent) {
              const ee = this.parent.getWorldMatrix(),
                le = Ke.m.Matrix[0];
              ee.invertToRef(le), Qe = Ke.q.TransformNormal(Qe, le), ee.determinant() < 0 && (je *= -1)
            }
            Me = Ke.f.RotationAxisToRef(Qe, je, ee._RotationAxisCache), Me.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else Me = Ke.f.RotationAxisToRef(Qe, je, ee._RotationAxisCache), this.rotationQuaternion.multiplyToRef(Me, this.rotationQuaternion);
          return this
        }
        rotateAround(ee, Qe, je) {
          Qe.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Ke.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.yje(0));
          const le = Ke.m.Qf[0],
            Me = Ke.m.Qf[1],
            ae = Ke.m.Qf[2],
            Re = Ke.m.Quaternion[0],
            ne = Ke.m.Matrix[0],
            Ye = Ke.m.Matrix[1],
            re = Ke.m.Matrix[2],
            oe = Ke.m.Matrix[3];
          return ee.subtractToRef(this.position, le), Ke.b.TranslationToRef(le.x, le.y, le.z, ne), Ke.b.TranslationToRef(-le.x, -le.y, -le.z, Ye), Ke.b.RotationAxisToRef(Qe, je, re), Ye.multiplyToRef(re, oe), oe.multiplyToRef(ne, oe), oe.decompose(Me, Re, ae), this.position.addInPlace(ae), Re.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(ee, Qe, je) {
          const le = ee.scale(Qe);
          if (je && 0 !== je) this.setAbsolutePosition(this.getAbsolutePosition().add(le));
          else {
            const ee = this.getPositionExpressedInLocalSpace().add(le);
            this.setPositionWithLocalVector(ee)
          }
          return this
        }
        addRotation(ee, Qe, je) {
          let le;
          this.rotationQuaternion ? le = this.rotationQuaternion : (le = Ke.m.Quaternion[1], Ke.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, le));
          const Me = Ke.m.Quaternion[0];
          return Ke.f.RotationYawPitchRollToRef(Qe, ee, je, Me), le.multiplyInPlace(Me), this.rotationQuaternion || le.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== ee.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let Qe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const le = this.yE().getRenderId();
          if (!this._isDirty && !Qe && (this._currentRenderId === le || this.isSynchronized())) return this._currentRenderId = le, this._worldMatrix;
          je = je || this.yE().activeCamera, this._updateCache();
          const Me = this._cache;
          Me.pivotMatrixUpdated = !1, Me.billboardMode = this.billboardMode, Me.infiniteDistance = this.infiniteDistance, Me.parent = this._parentNode, this._currentRenderId = le, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const ae = this._getEffectiveParent(),
            Re = ee._TmpScaling;
          let ne, Ye = this._position;
          if (this._infiniteDistance && !this.parent && je) {
            const Qe = je.getWorldMatrix().m;
            Ye = ee._TmpTranslation, Ye.fle(this._position.x + Qe[12], this._position.y + Qe[13], this._position.z + Qe[14])
          }
          if (Re.fle(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, ne = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Ke.f.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.fle(0, 0, 0))
            }
          } else ne = ee._TmpRotation, Ke.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, ne);
          if (this._usePivotMatrix) {
            const ee = Ke.m.Matrix[1];
            Ke.b.ScalingToRef(Re.x, Re.y, Re.z, ee);
            const Qe = Ke.m.Matrix[0];
            ne.toRotationMatrix(Qe), this._pivotMatrix.multiplyToRef(ee, Ke.m.Matrix[4]), Ke.m.Matrix[4].multiplyToRef(Qe, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(Ye.x, Ye.y, Ye.z)
          } else Ke.b.ComposeToRef(Re, ne, Ye, this._localMatrix);
          if (ae && ae.getWorldMatrix) {
            if (Qe && ae.computeWorldMatrix(Qe), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const ee = this.parent;
                ee.getSkeleton().prepare(), ee.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Ke.m.Matrix[7])
              } else Ke.m.Matrix[7].fC(ae.getWorldMatrix());
              const Qe = Ke.m.Qf[5],
                je = Ke.m.Qf[6],
                le = Ke.m.Quaternion[0];
              Ke.m.Matrix[7].decompose(je, le, Qe), Ke.b.ScalingToRef(je.x, je.y, je.z, Ke.m.Matrix[7]), Ke.m.Matrix[7].setTranslation(Qe), ee.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(le, Qe), this._localMatrix.setTranslation(Qe)), this._localMatrix.multiplyToRef(Ke.m.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const ee = this.parent;
              ee.getSkeleton().prepare(), this._localMatrix.multiplyToRef(ee.getFinalMatrix(), Ke.m.Matrix[6]), Ke.m.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(ae.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.fC(this._localMatrix);
          if (je && this.billboardMode)
            if (Me.useBillboardPosition) {
              const Qe = Ke.m.Qf[0];
              this._worldMatrix.getTranslationToRef(Qe);
              const le = je.globalPosition;
              this._worldMatrix.invertToRef(Ke.m.Matrix[1]);
              const Me = Ke.m.Qf[1];
              Ke.q.TransformCoordinatesToRef(le, Ke.m.Matrix[1], Me), Me.normalize();
              const ae = -Math.atan2(Me.z, Me.x) + Math.PI / 2,
                Re = Math.sqrt(Me.x * Me.x + Me.z * Me.z),
                ne = -Math.atan2(Me.y, Re);
              if (Ke.f.RotationYawPitchRollToRef(ae, ne, 0, Ke.m.Quaternion[0]), (this.billboardMode & ee.BILLBOARDMODE_ALL) !== ee.BILLBOARDMODE_ALL) {
                const Qe = Ke.m.Qf[1];
                Ke.m.Quaternion[0].toEulerAnglesToRef(Qe), (this.billboardMode & ee.BILLBOARDMODE_X) !== ee.BILLBOARDMODE_X && (Qe.x = 0), (this.billboardMode & ee.BILLBOARDMODE_Y) !== ee.BILLBOARDMODE_Y && (Qe.y = 0), (this.billboardMode & ee.BILLBOARDMODE_Z) !== ee.BILLBOARDMODE_Z && (Qe.z = 0), Ke.b.RotationYawPitchRollToRef(Qe.y, Qe.x, Qe.z, Ke.m.Matrix[0])
              } else Ke.b.FromQuaternionToRef(Ke.m.Quaternion[0], Ke.m.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Ke.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Ke.m.Qf[0])
            } else {
              const Qe = Ke.m.Qf[0];
              this._worldMatrix.getTranslationToRef(Qe), Ke.m.Matrix[1].fC(je.getViewMatrix());
              const le = this.yE().useRightHandedSystem;
              if (le && Ke.m.Matrix[1].multiplyToRef(ee._TmpRHRestore, Ke.m.Matrix[1]), Ke.m.Matrix[1].setTranslationFromFloats(0, 0, 0), Ke.m.Matrix[1].invertToRef(Ke.m.Matrix[0]), (this.billboardMode & ee.BILLBOARDMODE_ALL) !== ee.BILLBOARDMODE_ALL) {
                Ke.m.Matrix[0].decompose(void 0, Ke.m.Quaternion[0], void 0);
                const Qe = Ke.m.Qf[1];
                Ke.m.Quaternion[0].toEulerAnglesToRef(Qe), (this.billboardMode & ee.BILLBOARDMODE_X) !== ee.BILLBOARDMODE_X && (Qe.x = 0), (this.billboardMode & ee.BILLBOARDMODE_Y) !== ee.BILLBOARDMODE_Y && (Qe.y = 0), (this.billboardMode & ee.BILLBOARDMODE_Z) !== ee.BILLBOARDMODE_Z && (Qe.z = 0), le && (Qe.y += Math.PI), Ke.b.RotationYawPitchRollToRef(Qe.y, Qe.x, Qe.z, Ke.m.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Ke.m.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Ke.m.Qf[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : ae && ae._nonUniformScaling ? this._updateNonUniformScalingState(ae._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.fle(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = Ke.b.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), ee) {
            const ee = this.getChildren();
            for (let Qe = 0; Qe < ee.length; ++Qe) {
              const je = ee[Qe];
              if (je) {
                je.computeWorldMatrix();
                const ee = Ke.m.Matrix[0];
                je._localMatrix.multiplyToRef(this._localMatrix, ee);
                const Qe = Ke.m.Quaternion[0];
                ee.decompose(je.JK, Qe, je.position), je.rotationQuaternion ? je.rotationQuaternion.fC(Qe) : Qe.toEulerAnglesToRef(je.rotation)
              }
            }
          }
          this.JK.fle(1, 1, 1), this.position.fle(0, 0, 0), this.rotation.fle(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Ke.f.Identity()), this._worldMatrix = Ke.b.Identity()
        }
        _afterComputeWorldMatrix() {}
        registerAfterWorldMatrixUpdate(ee) {
          return this.onAfterWorldMatrixUpdateObservable.add(ee), this
        }
        unregisterAfterWorldMatrixUpdate(ee) {
          return this.onAfterWorldMatrixUpdateObservable.removeCallback(ee), this
        }
        getPositionInCameraSpace() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ee || (ee = this.yE().activeCamera), Ke.q.TransformCoordinates(this.getAbsolutePosition(), ee.getViewMatrix())
        }
        getDistanceToCamera() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ee || (ee = this.yE().activeCamera), this.getAbsolutePosition().subtract(ee.globalPosition).length()
        }
        clone(Qe, je, le) {
          const Me = re.c.Clone((() => new ee(Qe, this.yE())), this);
          if (Me.name = Qe, Me.id = Qe, je && (Me.parent = je), !le) {
            const ee = this.getDescendants(!0);
            for (let je = 0; je < ee.length; je++) {
              const le = ee[je];
              le.clone && le.clone(Qe + "." + le.name, Me)
            }
          }
          return Me
        }
        serialize(ee) {
          const Qe = re.c.Serialize(this, ee);
          return Qe.type = this.getClassName(), Qe.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Qe), Qe.localMatrix = this.getPivotMatrix().XRe(), Qe.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Qe.QV = !0), re.c.AppendSerializedAnimations(this, Qe), Qe.tN = this.serializeAnimationRanges(), Qe
        }
        getChildTransformNodes(Qe, je) {
          const le = [];
          return this._getDescendants(le, Qe, (Qe => (!je || je(Qe)) && Qe instanceof ee)), le
        }
        dispose(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.yE().stopAnimation(this), this.yE().removeTransformNode(this), this._parentContainer) {
            const ee = this._parentContainer.transformNodes.indexOf(this);
            ee > -1 && this._parentContainer.transformNodes.splice(ee, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), ee) {
            const ee = this.getChildTransformNodes(!0);
            for (const Qe of ee) Qe.parent = null, Qe.computeWorldMatrix(!0)
          }
          super.dispose(ee, Qe)
        }
        normalizeToUnitCube() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            je = arguments.length > 2 ? arguments[2] : void 0,
            le = null,
            Me = null;
          Qe && (this.rotationQuaternion ? (Me = this.rotationQuaternion.clone(), this.rotationQuaternion.fle(0, 0, 0, 1)) : this.rotation && (le = this.rotation.clone(), this.rotation.fle(0, 0, 0)));
          const ae = this.getHierarchyBoundingVectors(ee, je),
            Re = ae.max.subtract(ae.min),
            ne = Math.max(Re.x, Re.y, Re.z);
          if (0 === ne) return this;
          const Ye = 1 / ne;
          return this.JK.scaleInPlace(Ye), Qe && (this.rotationQuaternion && Me ? this.rotationQuaternion.fC(Me) : this.rotation && le && this.rotation.fC(le)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const re = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ne[Symbol.metadata] ?? null) : void 0;
        Qe = [(0, Ye.G)("position")], je = [(0, Ye.G)("rotation")], le = [(0, Ye.z)("rotationQuaternion")], Me = [(0, Ye.G)("JK")], ae = [(0, Ye.J)("billboardMode")], Re = [(0, Ye.J)()], Ae = [(0, Ye.J)("infiniteDistance")], we = [(0, Ye.J)()], fe = [(0, Ye.J)()], (0, ne.h)(null, null, Qe, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ee => "_position" in ee,
            get: ee => ee._position,
            set: (ee, Qe) => {
              ee._position = Qe
            }
          },
          metadata: re
        }, Pe, me), (0, ne.h)(null, null, je, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: ee => "_rotation" in ee,
            get: ee => ee._rotation,
            set: (ee, Qe) => {
              ee._rotation = Qe
            }
          },
          metadata: re
        }, pe, ce), (0, ne.h)(null, null, le, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ee => "_rotationQuaternion" in ee,
            get: ee => ee._rotationQuaternion,
            set: (ee, Qe) => {
              ee._rotationQuaternion = Qe
            }
          },
          metadata: re
        }, ve, Se), (0, ne.h)(null, null, Me, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: ee => "_scaling" in ee,
            get: ee => ee._scaling,
            set: (ee, Qe) => {
              ee._scaling = Qe
            }
          },
          metadata: re
        }, he, Ge), (0, ne.h)(null, null, ae, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "_billboardMode" in ee,
            get: ee => ee._billboardMode,
            set: (ee, Qe) => {
              ee._billboardMode = Qe
            }
          },
          metadata: re
        }, Fe, ge), (0, ne.h)(null, null, Re, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: ee => "scalingDeterminant" in ee,
            get: ee => ee.scalingDeterminant,
            set: (ee, Qe) => {
              ee.scalingDeterminant = Qe
            }
          },
          metadata: re
        }, te, Be), (0, ne.h)(null, null, Ae, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: ee => "_infiniteDistance" in ee,
            get: ee => ee._infiniteDistance,
            set: (ee, Qe) => {
              ee._infiniteDistance = Qe
            }
          },
          metadata: re
        }, ze, Le), (0, ne.h)(null, null, we, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: ee => "ignoreNonUniformScaling" in ee,
            get: ee => ee.ignoreNonUniformScaling,
            set: (ee, Qe) => {
              ee.ignoreNonUniformScaling = Qe
            }
          },
          metadata: re
        }, Te, Ue), (0, ne.h)(null, null, fe, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ee => "reIntegrateRotationIntoRotationQuaternion" in ee,
            get: ee => ee.reIntegrateRotationIntoRotationQuaternion,
            set: (ee, Qe) => {
              ee.reIntegrateRotationIntoRotationQuaternion = Qe
            }
          },
          metadata: re
        }, qe, Je), re && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: re
        })
      })(), ee.BILLBOARDMODE_NONE = 0, ee.BILLBOARDMODE_X = 1, ee.BILLBOARDMODE_Y = 2, ee.BILLBOARDMODE_Z = 4, ee.BILLBOARDMODE_ALL = 7, ee.BILLBOARDMODE_USE_POSITION = 128, ee.BillboardUseParentOrientation = !1, ee._TmpRotation = Ke.f.Zero(), ee._TmpScaling = Ke.q.Zero(), ee._TmpTranslation = Ke.q.Zero(), ee._TmpRHRestore = Ke.b.Scaling(1, 1, -1), ee._LookAtVectorCache = new Ke.q(0, 0, 0), ee._RotationAxisCache = new Ke.f, ee
    })();

    function Ne(ee, Qe, je) {
      const le = re.c.Parse((() => new fe(ee.name, Qe)), ee, Qe, je);
      if (ee.localMatrix ? le.setPreTransformMatrix(Ke.b.FromArray(ee.localMatrix)) : ee.pivotMatrix && le.setPivotMatrix(Ke.b.FromArray(ee.pivotMatrix)), le.sG(ee.isEnabled), le._waitingParsedUniqueId = ee.uniqueId, void 0 !== ee.parentId && (le._waitingParentId = ee.parentId), void 0 !== ee.parentInstanceIndex && (le._waitingParentInstanceIndex = ee.parentInstanceIndex), ee.QV && (le._waitingFreezeWorldMatrix = ee.QV), ee.animations) {
        for (let Qe = 0; Qe < ee.animations.length; Qe++) {
          const je = ee.animations[Qe],
            Me = (0, Ae.c)("BABYLON.Animation");
          Me && le.animations.push(Me.Parse(je))
        }
        ie.b.ParseAnimationRanges(le, ee, Qe)
      }
      return ee.autoAnimate && Qe.beginAnimation(le, ee.autoAnimateFrom, ee.autoAnimateTo, ee.autoAnimateLoop, ee.autoAnimateSpeed || 1), le
    }
    let Pe = !1;

    function me() {
      Pe || (Pe = !0, fe.Parse = Ne)
    }(le = fe.prototype).k_ ?? (le.k_ = (0, we.k)("TransformNode", "k_")), (Me = fe.prototype).applyImpulse ?? (Me.applyImpulse = (0, we.k)("TransformNode", "applyImpulse")), (ae = fe.prototype).applyAngularImpulse ?? (ae.applyAngularImpulse = (0, we.k)("TransformNode", "applyAngularImpulse")), (Re = fe.prototype).applyTorque ?? (Re.applyTorque = (0, we.k)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(fe.prototype, "physicsBody") || Object.defineProperty(fe.prototype, "physicsBody", (0, we.h)("TransformNode", "physicsBody"))
  },
  44849: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      try {
        const le = ee.next();
        le.done ? Qe(le) : le.value ? le.value.then((() => {
          le.value = void 0, Qe(le)
        }), je) : Qe(le)
      } catch (le) {
        je(le)
      }
    }

    function Me() {
      let ee, Qe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (je, Me, ae) => {
        const Re = performance.now();
        void 0 === ee || Re - ee > Qe ? (ee = Re, setTimeout((() => {
          le(je, Me, ae)
        }), 0)) : le(je, Me, ae)
      }
    }

    function ae(ee, Qe, je, le, Me) {
      const ae = () => {
        let Re;
        const ne = ee => {
          ee.done ? je(ee.value) : void 0 === Re ? Re = !0 : ae()
        };
        do {
          Re = void 0, Me && Me.aborted ? le(new Error("Aborted")) : Qe(ee, ne, le), void 0 === Re && (Re = !1)
        } while (Re)
      };
      ae()
    }

    function Re(ee, Qe) {
      let je;
      return ae(ee, le, (ee => je = ee), (ee => {
        throw ee
      }), Qe), je
    }
    async function ne(ee, Qe, je) {
      return await new Promise(((le, Me) => {
        ae(ee, Qe, le, Me, je)
      }))
    }

    function Ye(ee, Qe) {
      return function() {
        return Re(ee(...arguments), Qe)
      }
    }
    je.d(Qe, {
      b: () => Me,
      e: () => Ye,
      i: () => ne,
      l: () => Re
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);