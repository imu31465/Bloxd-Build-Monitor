export const id = 299;
export const ids = [299];
export const modules = {
  43218: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Oe,
      g: () => Ze
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(43112),
      Ne = Pe(39579),
      Qe = Pe(39549),
      Fe = Pe(43225),
      ge = Pe(41287),
      Ue = Pe(39593),
      Ke = Pe(42895),
      ke = Pe(40608),
      ie = Pe(40247),
      de = Pe(42970),
      me = Pe(43032);
    let Oe = (() => {
      var ee;
      let Me, Pe, Ue, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe, we, Je = Fe.c,
        Xe = [],
        le = [],
        Ge = [],
        Ve = [],
        ye = [],
        Le = [],
        Ce = [],
        We = [],
        Ye = [],
        Te = [],
        xe = [],
        He = [],
        qe = [],
        ze = [],
        pe = [],
        ce = [],
        je = [],
        se = [],
        he = [],
        te = [],
        eM = [],
        MM = [],
        PM = [],
        BM = [],
        fM = [];
      return ee = class extends Je {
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
          let Me, Pe;
          if (this.mode === ee.PERSPECTIVE_CAMERA) this.fovMode === ee.FOVMODE_VERTICAL_FIXED ? (Pe = 2 * this.minZ * Math.tan(this.fov / 2), Me = this.xd().getAspectRatio(this) * Pe) : (Me = 2 * this.minZ * Math.tan(this.fov / 2), Pe = Me / this.xd().getAspectRatio(this));
          else {
            const ee = this.xd().getRenderWidth() / 2,
              Be = this.xd().getRenderHeight() / 2;
            Me = (this.orthoRight ?? ee) - (this.orthoLeft ?? -ee), Pe = (this.orthoTop ?? Be) - (this.orthoBottom ?? -Be)
          }
          return Me * Pe
        }
        set orthoLeft(ee) {
          this._orthoLeft = ee;
          for (const Me of this._rigCameras) Me.orthoLeft = ee
        }
        get orthoLeft() {
          return this._orthoLeft
        }
        set orthoRight(ee) {
          this._orthoRight = ee;
          for (const Me of this._rigCameras) Me.orthoRight = ee
        }
        get orthoRight() {
          return this._orthoRight
        }
        set orthoBottom(ee) {
          this._orthoBottom = ee;
          for (const Me of this._rigCameras) Me.orthoBottom = ee
        }
        get orthoBottom() {
          return this._orthoBottom
        }
        set orthoTop(ee) {
          this._orthoTop = ee;
          for (const Me of this._rigCameras) Me.orthoTop = ee
        }
        get orthoTop() {
          return this._orthoTop
        }
        setFocalLength(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
          this.fov = 2 * Math.atan(Me / (2 * ee))
        }
        get inertia() {
          return this._baseInertia
        }
        set inertia(ee) {
          this._baseInertia = ee
        }
        set mode(ee) {
          this._mode = ee;
          for (const Me of this._rigCameras) Me.mode = ee
        }
        get mode() {
          return this._mode
        }
        get hasMoved() {
          return this._hasMoved
        }
        constructor(Me, Pe, fe) {
          let Fe = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
          (0, de.e)(), super(Me, fe, !1), this.inputs = (0, Be.m)(this, Xe), this._position = (0, Be.m)(this, le, Qe.v.Zero()), this._upVector = ((0, Be.m)(this, Ge), (0, Be.m)(this, Ve, Qe.v.Up())), this.oblique = ((0, Be.m)(this, ye), null), this._orthoLeft = null, this._orthoRight = null, this._orthoBottom = null, this._orthoTop = null, this.fov = (0, Be.m)(this, Le, .8), this.projectionPlaneTilt = ((0, Be.m)(this, Ce), (0, Be.m)(this, We, 0)), this.minZ = ((0, Be.m)(this, Ye), (0, Be.m)(this, Te, 1)), this.maxZ = ((0, Be.m)(this, xe), (0, Be.m)(this, He, 1e4)), this._baseInertia = ((0, Be.m)(this, qe), .9), this._mode = ee.PERSPECTIVE_CAMERA, this.isIntermediate = !1, this.viewport = new ke.b(0, 0, 1, 1), this.layerMask = (0, Be.m)(this, ze, 268435455), this.fovMode = ((0, Be.m)(this, pe), (0, Be.m)(this, ce, ee.FOVMODE_VERTICAL_FIXED)), this.cameraRigMode = ((0, Be.m)(this, je), (0, Be.m)(this, se, ee.RIG_MODE_NONE)), this.interaxialDistance = ((0, Be.m)(this, he), (0, Be.m)(this, te, void 0)), this.isStereoscopicSideBySide = ((0, Be.m)(this, eM), (0, Be.m)(this, MM, void 0)), this.ignoreCameraMaxZ = ((0, Be.m)(this, PM), (0, Be.m)(this, BM, !1)), this.customRenderTargets = ((0, Be.m)(this, fM), []), this.outputRenderTarget = null, this.onViewMatrixChangedObservable = new Ne.d, this.onProjectionMatrixChangedObservable = new Ne.d, this.onAfterCheckInputsObservable = new Ne.d, this.onRestoreStateObservable = new Ne.d, this.isRigCamera = !1, this._hasMoved = !1, this._rigCameras = new Array, this._skipRendering = !1, this._projectionMatrix = new Qe.e, this._postProcesses = new Array, this._activeMeshes = new Ee.g(256), this._globalPosition = Qe.v.Zero(), this._computedViewMatrix = Qe.e.Identity(), this._doNotComputeProjectionMatrix = !1, this._transformMatrix = Qe.e.Zero(), this._refreshFrustumPlanes = !0, this._absoluteRotation = Qe.g.Identity(), this._isCamera = !0, this._isLeftCamera = !1, this._isRightCamera = !1, this.layerMask = this.oW().defaultCameraLayerMask, this.oW().addCamera(this), Fe && !this.oW().activeCamera && (this.oW().activeCamera = this), this.position = Pe, this.renderPassId = this.oW().xd().createRenderPassId(`Camera ${Me}`)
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
          return "fR"
        }
        toString(ee) {
          let Me = "Name: " + this.name;
          if (Me += ", type: " + this.getClassName(), this.animations)
            for (let Pe = 0; Pe < this.animations.length; Pe++) Me += ", animation[0]: " + this.animations[Pe].toString(ee);
          return Me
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
            for (const Me of this._postProcesses)
              if (Me && !Me.isReady()) return !1;
          return super.isReady(ee)
        }
        _initCache() {
          super._initCache(), this._cache.position = new Qe.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Qe.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = void 0, this._cache.fov = void 0, this._cache.fovMode = void 0, this._cache.aspectRatio = void 0, this._cache.orthoLeft = void 0, this._cache.orthoRight = void 0, this._cache.orthoBottom = void 0, this._cache.orthoTop = void 0, this._cache.obliqueAngle = void 0, this._cache.obliqueLength = void 0, this._cache.obliqueOffset = void 0, this._cache.renderWidth = void 0, this._cache.renderHeight = void 0
        }
        _updateCache(ee) {
          ee || super._updateCache(), this._cache.position.tV(this.position), this._cache.upVector.tV(this.upVector)
        }
        _isSynchronized() {
          return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
        }
        _isSynchronizedViewMatrix() {
          return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
        }
        _isSynchronizedProjectionMatrix() {
          const Me = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          let Pe = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === Me;
          if (!Pe) return !1;
          const Be = this.xd();
          return this.mode === ee.PERSPECTIVE_CAMERA ? Pe = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === Be.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Pe = this._cache.orthoLeft === this.orthoLeft && this._cache.orthoRight === this.orthoRight && this._cache.orthoBottom === this.orthoBottom && this._cache.orthoTop === this.orthoTop && this._cache.renderWidth === Be.getRenderWidth() && this._cache.renderHeight === Be.getRenderHeight(), this.oblique && (Pe = Pe && this._cache.obliqueAngle === this.oblique.angle && this._cache.obliqueLength === this.oblique.length && this._cache.obliqueOffset === this.oblique.offset)), Pe
        }
        attachControl(ee, Me) {}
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
          for (let Me = 0, Pe = this._rigCameras.length; Me < Pe; Me++) {
            const ee = this._rigCameras[Me],
              Pe = ee._rigPostProcess;
            if (Pe) {
              "pass" === Pe.getEffectName() && (ee.isIntermediate = 0 === this._postProcesses.length), ee._postProcesses = this._postProcesses.slice(0).concat(Pe), Pe.markTextureDirty()
            } else ee._postProcesses = this._postProcesses.slice(0)
          }
        }
        attachPostProcess(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return !ee.isReusable() && this._postProcesses.indexOf(ee) > -1 ? (ge.d.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Me || Me < 0 ? this._postProcesses.push(ee) : null === this._postProcesses[Me] ? this._postProcesses[Me] = ee : this._postProcesses.splice(Me, 0, ee), this._cascadePostProcessesToRigCams(), this._scene.prePassRenderer && this._scene.prePassRenderer.jBe(), this._postProcesses.indexOf(ee))
        }
        detachPostProcess(ee) {
          const Me = this._postProcesses.indexOf(ee); - 1 !== Me && (this._postProcesses[Me] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.jBe(), this._cascadePostProcessesToRigCams()
        }
        getWorldMatrix() {
          return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
        }
        _getViewMatrix() {
          return Qe.e.Identity()
        }
        getViewMatrix(ee) {
          return !ee && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.oW().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams && this._cameraRigParams.vrPreViewMatrix && this._computedViewMatrix.multiplyToRef(this._cameraRigParams.vrPreViewMatrix, this._computedViewMatrix), this.parent && this.parent.onViewMatrixChangedObservable && this.parent.onViewMatrixChangedObservable.notifyObservers(this.parent), this.onViewMatrixChangedObservable.notifyObservers(this), this._computedViewMatrix.invertToRef(this._worldMatrix), this._worldMatrix.getTranslationToRef(this._globalPosition)), this._computedViewMatrix
        }
        freezeProjectionMatrix(ee) {
          this._doNotComputeProjectionMatrix = !0, void 0 !== ee && (this._projectionMatrix = ee)
        }
        unfreezeProjectionMatrix() {
          this._doNotComputeProjectionMatrix = !1
        }
        getProjectionMatrix(Me) {
          if (this._doNotComputeProjectionMatrix || !Me && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
          const Pe = this.ignoreCameraMaxZ ? 0 : this.maxZ;
          this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Pe, this._refreshFrustumPlanes = !0;
          const Be = this.xd(),
            fe = this.oW(),
            Ee = Be.XEe;
          if (this.mode === ee.PERSPECTIVE_CAMERA) {
            let Me;
            this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Be.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Me = fe.useRightHandedSystem ? Qe.e.PerspectiveFovRHToRef : Qe.e.PerspectiveFovLHToRef, Me(this.fov, Be.getAspectRatio(this), Ee ? Pe : this.minZ, Ee ? this.minZ : Pe, this._projectionMatrix, this.fovMode === ee.FOVMODE_VERTICAL_FIXED, Be.isNDCHalfZRange, this.projectionPlaneTilt, Ee)
          } else {
            const ee = Be.getRenderWidth() / 2,
              Me = Be.getRenderHeight() / 2;
            fe.useRightHandedSystem ? this.oblique ? Qe.e.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ee, this.orthoRight ?? ee, this.orthoBottom ?? -Me, this.orthoTop ?? Me, Ee ? Pe : this.minZ, Ee ? this.minZ : Pe, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Be.isNDCHalfZRange) : Qe.e.OrthoOffCenterRHToRef(this.orthoLeft ?? -ee, this.orthoRight ?? ee, this.orthoBottom ?? -Me, this.orthoTop ?? Me, Ee ? Pe : this.minZ, Ee ? this.minZ : Pe, this._projectionMatrix, Be.isNDCHalfZRange) : this.oblique ? Qe.e.ObliqueOffCenterLHToRef(this.orthoLeft ?? -ee, this.orthoRight ?? ee, this.orthoBottom ?? -Me, this.orthoTop ?? Me, Ee ? Pe : this.minZ, Ee ? this.minZ : Pe, this.oblique.length, this.oblique.angle, this._computeObliqueDistance(this.oblique.offset), this._projectionMatrix, Be.isNDCHalfZRange) : Qe.e.OrthoOffCenterLHToRef(this.orthoLeft ?? -ee, this.orthoRight ?? ee, this.orthoBottom ?? -Me, this.orthoTop ?? Me, Ee ? Pe : this.minZ, Ee ? this.minZ : Pe, this._projectionMatrix, Be.isNDCHalfZRange), this._cache.orthoLeft = this.orthoLeft, this._cache.orthoRight = this.orthoRight, this._cache.orthoBottom = this.orthoBottom, this._cache.orthoTop = this.orthoTop, this._cache.obliqueAngle = this.oblique?.angle, this._cache.obliqueLength = this.oblique?.length, this._cache.obliqueOffset = this.oblique?.offset, this._cache.renderWidth = Be.getRenderWidth(), this._cache.renderHeight = Be.getRenderHeight()
          }
          return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
        }
        getTransformationMatrix() {
          return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
        }
        _computeObliqueDistance(ee) {
          return (this.radius || (this.target ? Qe.v.Distance(this.position, this.target) : this.position.length())) + ee
        }
        _updateFrustumPlanes() {
          this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? ie.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = ie.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
        }
        isInFrustum(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this._updateFrustumPlanes(), Me && this.rigCameras.length > 0) {
            let Me = !1;
            for (const Pe of this.rigCameras) Pe._updateFrustumPlanes(), Me = Me || ee.isInFrustum(Pe._frustumPlanes);
            return Me
          }
          return ee.isInFrustum(this._frustumPlanes)
        }
        isCompletelyInFrustum(ee) {
          return this._updateFrustumPlanes(), ee.isCompletelyInFrustum(this._frustumPlanes)
        }
        getForwardRay() {
          throw (0, Ke.j)("Ray")
        }
        getForwardRayToRef(ee) {
          throw (0, Ke.j)("Ray")
        }
        dispose(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.oW().stopAnimation(this), this.oW().removeCamera(this); this._rigCameras.length > 0;) {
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
              const Me = this._postProcesses[ee];
              Me && Me.dispose(this)
            }
          }
          let Be = this.customRenderTargets.length;
          for (; --Be >= 0;) this.customRenderTargets[Be].dispose();
          this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.oW().xd().releaseRenderPassId(this.renderPassId), super.dispose(Me, Pe)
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
        setCameraRigMode(Me, Pe) {
          if (this.cameraRigMode !== Me) {
            for (; this._rigCameras.length > 0;) {
              const ee = this._rigCameras.pop();
              ee && ee.dispose()
            }
            if (this.cameraRigMode = Me, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Pe.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== ee.RIG_MODE_NONE) {
              const ee = this.createRigCamera(this.name + "_L", 0);
              ee && (ee._isLeftCamera = !0);
              const Me = this.createRigCamera(this.name + "_R", 1);
              Me && (Me._isRightCamera = !0), ee && Me && (this._rigCameras.push(ee), this._rigCameras.push(Me))
            }
            this._setRigMode(Pe), this._cascadePostProcessesToRigCams(), this.update()
          }
        }
        _setRigMode(ee) {}
        _getVRProjectionMatrix() {
          return Qe.e.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.xd().isNDCHalfZRange), this._cameraRigParams.vrWorkMatrix.multiplyToRef(this._cameraRigParams.vrHMatrix, this._projectionMatrix), this._projectionMatrix
        }
        setCameraRigParameter(ee, Me) {
          this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[ee] = Me, "interaxialDistance" === ee && (this._cameraRigParams.stereoHalfAngle = Me / .0637 * (Math.PI / 180))
        }
        createRigCamera(ee, Me) {
          return null
        }
        _updateRigCameras() {
          for (let ee = 0; ee < this._rigCameras.length; ee++) this._rigCameras[ee].minZ = this.minZ, this._rigCameras[ee].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ee].fov = this.fov, this._rigCameras[ee].upVector.tV(this.upVector);
          this.cameraRigMode === ee.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
        }
        _setupInputs() {}
        serialize() {
          const ee = me.e.Serialize(this);
          return ee.uniqueId = this.uniqueId, ee.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ee), this.inputs && this.inputs.serialize(ee), me.e.AppendSerializedAnimations(this, ee), ee.OO = this.serializeAnimationRanges(), ee.isEnabled = this.isEnabled(), ee
        }
        clone(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          const Be = me.e.Clone(ee.GetConstructorFromName(this.getClassName(), Me, this.oW(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
          return Be.name = Me, Be.parent = Pe, this.onClonedObservable.notifyObservers(Be), Be
        }
        Mee(ee) {
          const Me = Qe.v.Zero();
          return this.getDirectionToRef(ee, Me), Me
        }
        get absoluteRotation() {
          return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
        }
        getDirectionToRef(ee, Me) {
          Qe.v.TransformNormalToRef(ee, this.getWorldMatrix(), Me)
        }
        static GetConstructorFromName(Me, Pe, Be) {
          let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Ee = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
          const Ne = Fe.c.Construct(Me, Pe, Be, {
            interaxial_distance: fe,
            isStereoscopicSideBySide: Ee
          });
          return Ne || (() => ee._CreateDefaultParsedCamera(Pe, Be))
        }
        computeWorldMatrix() {
          return this.getWorldMatrix()
        }
        _calculateHandednessMultiplier() {
          let ee = this.oW().useRightHandedSystem ? -1 : 1;
          return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (ee *= -1), ee
        }
      }, (() => {
        const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Je[Symbol.metadata] ?? null) : void 0;
        Me = [(0, fe.H)("position")], Pe = [(0, fe.H)("upVector")], Ue = [(0, fe.L)()], Oe = [(0, fe.L)()], Re = [(0, fe.L)()], ue = [(0, fe.L)()], Ze = [(0, fe.L)()], Se = [(0, fe.L)()], re = [(0, fe.L)()], Ie = [(0, fe.L)()], De = [(0, fe.L)()], be = [(0, fe.L)()], ve = [(0, fe.L)()], ne = [(0, fe.L)()], Ae = [(0, fe.L)()], ae = [(0, fe.L)()], oe = [(0, fe.L)()], we = [(0, fe.L)()], (0, Be.j)(ee, null, Ue, {
          kind: "getter",
          name: "orthoLeft",
          static: !1,
          private: !1,
          access: {
            has: ee => "orthoLeft" in ee,
            get: ee => ee.orthoLeft
          },
          metadata: Ee
        }, null, Xe), (0, Be.j)(ee, null, Oe, {
          kind: "getter",
          name: "orthoRight",
          static: !1,
          private: !1,
          access: {
            has: ee => "orthoRight" in ee,
            get: ee => ee.orthoRight
          },
          metadata: Ee
        }, null, Xe), (0, Be.j)(ee, null, Re, {
          kind: "getter",
          name: "orthoBottom",
          static: !1,
          private: !1,
          access: {
            has: ee => "orthoBottom" in ee,
            get: ee => ee.orthoBottom
          },
          metadata: Ee
        }, null, Xe), (0, Be.j)(ee, null, ue, {
          kind: "getter",
          name: "orthoTop",
          static: !1,
          private: !1,
          access: {
            has: ee => "orthoTop" in ee,
            get: ee => ee.orthoTop
          },
          metadata: Ee
        }, null, Xe), (0, Be.j)(ee, null, De, {
          kind: "getter",
          name: "inertia",
          static: !1,
          private: !1,
          access: {
            has: ee => "inertia" in ee,
            get: ee => ee.inertia
          },
          metadata: Ee
        }, null, Xe), (0, Be.j)(ee, null, be, {
          kind: "getter",
          name: "mode",
          static: !1,
          private: !1,
          access: {
            has: ee => "mode" in ee,
            get: ee => ee.mode
          },
          metadata: Ee
        }, null, Xe), (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ee => "_position" in ee,
            get: ee => ee._position,
            set: (ee, Me) => {
              ee._position = Me
            }
          },
          metadata: Ee
        }, le, Ge), (0, Be.j)(null, null, Pe, {
          kind: "field",
          name: "_upVector",
          static: !1,
          private: !1,
          access: {
            has: ee => "_upVector" in ee,
            get: ee => ee._upVector,
            set: (ee, Me) => {
              ee._upVector = Me
            }
          },
          metadata: Ee
        }, Ve, ye), (0, Be.j)(null, null, Ze, {
          kind: "field",
          name: "fov",
          static: !1,
          private: !1,
          access: {
            has: ee => "fov" in ee,
            get: ee => ee.fov,
            set: (ee, Me) => {
              ee.fov = Me
            }
          },
          metadata: Ee
        }, Le, Ce), (0, Be.j)(null, null, Se, {
          kind: "field",
          name: "projectionPlaneTilt",
          static: !1,
          private: !1,
          access: {
            has: ee => "projectionPlaneTilt" in ee,
            get: ee => ee.projectionPlaneTilt,
            set: (ee, Me) => {
              ee.projectionPlaneTilt = Me
            }
          },
          metadata: Ee
        }, We, Ye), (0, Be.j)(null, null, re, {
          kind: "field",
          name: "minZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "minZ" in ee,
            get: ee => ee.minZ,
            set: (ee, Me) => {
              ee.minZ = Me
            }
          },
          metadata: Ee
        }, Te, xe), (0, Be.j)(null, null, Ie, {
          kind: "field",
          name: "maxZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "maxZ" in ee,
            get: ee => ee.maxZ,
            set: (ee, Me) => {
              ee.maxZ = Me
            }
          },
          metadata: Ee
        }, He, qe), (0, Be.j)(null, null, ve, {
          kind: "field",
          name: "layerMask",
          static: !1,
          private: !1,
          access: {
            has: ee => "layerMask" in ee,
            get: ee => ee.layerMask,
            set: (ee, Me) => {
              ee.layerMask = Me
            }
          },
          metadata: Ee
        }, ze, pe), (0, Be.j)(null, null, ne, {
          kind: "field",
          name: "fovMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "fovMode" in ee,
            get: ee => ee.fovMode,
            set: (ee, Me) => {
              ee.fovMode = Me
            }
          },
          metadata: Ee
        }, ce, je), (0, Be.j)(null, null, Ae, {
          kind: "field",
          name: "cameraRigMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "cameraRigMode" in ee,
            get: ee => ee.cameraRigMode,
            set: (ee, Me) => {
              ee.cameraRigMode = Me
            }
          },
          metadata: Ee
        }, se, he), (0, Be.j)(null, null, ae, {
          kind: "field",
          name: "interaxialDistance",
          static: !1,
          private: !1,
          access: {
            has: ee => "interaxialDistance" in ee,
            get: ee => ee.interaxialDistance,
            set: (ee, Me) => {
              ee.interaxialDistance = Me
            }
          },
          metadata: Ee
        }, te, eM), (0, Be.j)(null, null, oe, {
          kind: "field",
          name: "isStereoscopicSideBySide",
          static: !1,
          private: !1,
          access: {
            has: ee => "isStereoscopicSideBySide" in ee,
            get: ee => ee.isStereoscopicSideBySide,
            set: (ee, Me) => {
              ee.isStereoscopicSideBySide = Me
            }
          },
          metadata: Ee
        }, MM, PM), (0, Be.j)(null, null, we, {
          kind: "field",
          name: "ignoreCameraMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "ignoreCameraMaxZ" in ee,
            get: ee => ee.ignoreCameraMaxZ,
            set: (ee, Me) => {
              ee.ignoreCameraMaxZ = Me
            }
          },
          metadata: Ee
        }, BM, fM), Ee && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ee
        })
      })(), ee._CreateDefaultParsedCamera = (ee, Me) => {
        throw (0, Ke.j)("UniversalCamera")
      }, ee.PERSPECTIVE_CAMERA = 0, ee.ORTHOGRAPHIC_CAMERA = 1, ee.FOVMODE_VERTICAL_FIXED = 0, ee.FOVMODE_HORIZONTAL_FIXED = 1, ee.RIG_MODE_NONE = 0, ee.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, ee.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, ee.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, ee.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, ee.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, ee.RIG_MODE_VR = 20, ee.RIG_MODE_CUSTOM = 22, ee.ForceAttachControlToAlwaysPreventDefault = !1, ee
    })();

    function Re(ee, Me) {
      const Pe = ee.type,
        Be = Oe.GetConstructorFromName(Pe, ee.name, Me, ee.interaxial_distance, ee.isStereoscopicSideBySide),
        fe = me.e.Parse(Be, ee, Me);
      if (void 0 !== ee.parentId && (fe._waitingParentId = ee.parentId), void 0 !== ee.parentInstanceIndex && (fe._waitingParentInstanceIndex = ee.parentInstanceIndex), fe.inputs && (fe.inputs.parse(ee), fe._setupInputs()), ee.upVector && (fe.upVector = Qe.v.FromArray(ee.upVector)), fe.setPosition && (fe.position.FPe(0, 0, 0), fe.setPosition(Qe.v.FromArray(ee.position))), ee.target && fe.setTarget && fe.setTarget(Qe.v.FromArray(ee.target)), ee.cameraRigMode) {
        const Me = ee.interaxial_distance ? {
          interaxialDistance: ee.interaxial_distance
        } : {};
        fe.setCameraRigMode(ee.cameraRigMode, Me)
      }
      if (ee.animations) {
        for (let Me = 0; Me < ee.animations.length; Me++) {
          const Pe = ee.animations[Me],
            Be = (0, Ue.e)("BABYLON.Animation");
          Be && fe.animations.push(Be.Parse(Pe))
        }
        Fe.c.ParseAnimationRanges(fe, ee, Me)
      }
      return ee.autoAnimate && Me.beginAnimation(fe, ee.autoAnimateFrom, ee.autoAnimateTo, ee.autoAnimateLoop, ee.autoAnimateSpeed || 1), void 0 !== ee.isEnabled && fe.qD(ee.isEnabled), fe
    }
    let ue = !1;

    function Ze() {
      ue || (ue = !0, Oe.Parse = Re)
    }
  },
  43238: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe
    });
    var Be = Pe(39549);
    class fe {
      constructor(ee, Me, Pe) {
        this._cameraPosition = Me, this._behavior = Pe, this.activeInput = !1, this.speed = 1, this.q_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = .9, this.rotationInertia = .9, this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels = new Be.v, this.rotationAccumulatedPixels = new Be.v, this.zoomDeltaCurrentFrame = 0, this.panDeltaCurrentFrame = Be.v.Zero(), this.rotationDeltaCurrentFrame = Be.v.Zero(), this._zoomVelocity = 0, this._panVelocity = new Be.v, this.referenceFrameRate = 60, this._rotationVelocity = new Be.v, this._prevFrameTimeMs = 0, this._scene = ee
      }
      computeCurrentFrameDeltas() {
        const ee = this._scene.xd().getDeltaTime(),
          Me = this._getEffectiveDeltaMs(ee);
        if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 === this._rotationVelocity.x && 0 === this._rotationVelocity.y && 0 === this._rotationVelocity.z && 0 === this.rotationAccumulatedPixels.x && 0 === this.rotationAccumulatedPixels.y && 0 === this.rotationAccumulatedPixels.z && !this.activeInput) return this.panDeltaCurrentFrame.XMe(0), this.rotationDeltaCurrentFrame.XMe(0), this.zoomDeltaCurrentFrame = 0, void(ee > 0 && (this._prevFrameTimeMs = ee));
        this.panDeltaCurrentFrame.XMe(0), this.rotationDeltaCurrentFrame.XMe(0), this.zoomDeltaCurrentFrame = 0;
        (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.FPe(this._calculateCurrentVelocity(this._panVelocity.x, this.panAccumulatedPixels.x, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.y, this.panAccumulatedPixels.y, this.panInertia), this._calculateCurrentVelocity(this._panVelocity.z, this.panAccumulatedPixels.z, this.panInertia)), this._panVelocity.scaleToRef(this.speed * this.panSpeed * this._panSpeedMultiplier * Me, this.panDeltaCurrentFrame), this._rotationVelocity.FPe(this._calculateCurrentVelocity(this._rotationVelocity.x, this.rotationAccumulatedPixels.x, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.y, this.rotationAccumulatedPixels.y, this.rotationInertia), this._calculateCurrentVelocity(this._rotationVelocity.z, this.rotationAccumulatedPixels.z, this.rotationInertia)), this.rotationDeltaCurrentFrame.FPe(this._rotationVelocity.x * this.speed * this.rotationXSpeed * Me, this._rotationVelocity.y * this.speed * this.rotationYSpeed * Me, 0), this._zoomVelocity = this._calculateCurrentVelocity(this._zoomVelocity, this.zoomAccumulatedPixels, this.zoomInertia), this.zoomDeltaCurrentFrame = this._zoomVelocity * (this.speed * this.q_ * this._zoomSpeedMultiplier) * Me, ee > 0 && (this._prevFrameTimeMs = ee), this.zoomAccumulatedPixels = 0, this.panAccumulatedPixels.XMe(0), this.rotationAccumulatedPixels.XMe(0), this.activeInput = !1
      }
      resetRotationVelocity() {
        this._rotationVelocity.XMe(0), this.rotationAccumulatedPixels.XMe(0)
      }
      resetPanVelocity() {
        this._panVelocity.XMe(0), this.panAccumulatedPixels.XMe(0)
      }
      resetZoomVelocity() {
        this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
      }
      get isInterpolating() {
        return !!this._behavior?.isInterpolating
      }
      getFrameIndependentDecay(ee) {
        const Me = this._scene.xd().getDeltaTime(),
          Pe = this._getEffectiveDeltaMs(Me),
          Be = 1e3 / this.referenceFrameRate;
        return Math.pow(ee, Pe / Be)
      }
      getFrameIndependentInputScale(ee) {
        const Me = 1 - ee;
        if (Me <= 0) return 1;
        return (1 - this.getFrameIndependentDecay(ee)) / Me
      }
      _getEffectiveDeltaMs(ee) {
        return ee > 0 ? ee : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
      }
      _calculateCurrentVelocity(ee, Me, Pe) {
        let Be = ee;
        const fe = this._scene.xd().getDeltaTime(),
          Ee = this._getEffectiveDeltaMs(fe);
        if (0 === Ee) return Be;
        const Ne = this.getFrameIndependentDecay(Pe);
        if (Be *= Ne, 0 !== Me || this.activeInput) {
          const ee = 1 - Pe;
          Be += Me / Ee * (ee > 0 ? (1 - Ne) / ee : 1)
        } else Math.abs(Be) < 1e-6 && (Be = 0);
        return Be
      }
    }
  },
  43243: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      constructor(ee, Me) {
        this.inputMap = [], this.handlers = ee, this._createDefaultEntries = Me, this.resetInputMap()
      }
      resolveInteraction(ee, Me) {
        for (const Pe of this.inputMap)
          if (Pe.source === ee && this._entryMatches(Pe, Me)) return Pe;
        return null
      }
      resetInputMap() {
        this.inputMap = this._createDefaultEntries?.() ?? []
      }
      getEntry(ee, Me, Pe) {
        const Be = this.inputMap;
        for (let fe = 0; fe < Be.length; fe++) {
          const Ee = Be[fe];
          if (Ee.source === ee && Ee.interaction === Me && this._entryConditionsMatch(Ee, Pe)) return Ee
        }
      }
      getEntries(ee, Me, Pe) {
        const Be = [],
          fe = this.inputMap;
        for (let Ee = 0; Ee < fe.length; Ee++) {
          const Ne = fe[Ee];
          Ne.source === ee && Ne.interaction === Me && this._entryConditionsMatch(Ne, Pe) && Be.push(Ne)
        }
        return Be
      }
      addEntry(ee) {
        const Me = this._entrySpecificity(ee);
        let Pe = this.inputMap.length;
        for (let Be = 0; Be < this.inputMap.length; Be++)
          if (this._entrySpecificity(this.inputMap[Be]) < Me) {
            Pe = Be;
            break
          } this.inputMap.splice(Pe, 0, ee)
      }
      setInteraction(ee, Me, Pe) {
        const Be = this.resolveInteraction(ee, Me);
        return Be && this._entryCoversAllConditionsOf(Be, Me) ? (Be.interaction = Pe, !0) : (this.addEntry({
          source: ee,
          ...Me ?? {},
          interaction: Pe
        }), !0)
      }
      _entryCoversAllConditionsOf(ee, Me) {
        if (!Me) return !0;
        const Pe = ee;
        for (const Be of Object.keys(Me)) {
          const ee = Me[Be];
          if (void 0 !== ee)
            if ("modifiers" === Be) {
              const Me = Pe.modifiers ?? {};
              for (const Pe of Object.keys(ee))
                if (void 0 !== ee[Pe] && void 0 === Me[Pe]) return !1
            } else if (void 0 === Pe[Be]) return !1
        }
        return !0
      }
      setInteractions(ee, Me, Pe) {
        let Be = 0;
        const fe = this.inputMap;
        for (let Ee = 0; Ee < fe.length; Ee++) {
          const Ne = fe[Ee];
          Ne.source === ee && this._entryMatches(Ne, Me) && (Ne.interaction = Pe, Be++)
        }
        return Be
      }
      _entryMatches(ee, Me) {
        switch (ee.source) {
          case "pointer":
            return (void 0 === ee.button || ee.button === Me?.button) && this._matchModifiers(ee.modifiers, Me?.modifiers);
          case "wheel":
            return this._matchModifiers(ee.modifiers, Me?.modifiers);
          case "touch":
            return void 0 === ee.touchCount || ee.touchCount === Me?.touchCount;
          case "keyboard":
            return (void 0 === ee.key || (Array.isArray(ee.key) ? -1 !== ee.key.indexOf(Me?.key ?? -1) : ee.key === Me?.key)) && this._matchModifiers(ee.modifiers, Me?.modifiers)
        }
      }
      _entryConditionsMatch(ee, Me) {
        if (!Me) return !0;
        switch (ee.source) {
          case "pointer":
            return (!("button" in Me) || ee.button === Me.button) && (!("modifiers" in Me) || this._entryModifiersMatch(ee.modifiers, Me.modifiers));
          case "wheel":
            return !("modifiers" in Me) || this._entryModifiersMatch(ee.modifiers, Me.modifiers);
          case "touch":
            return !("touchCount" in Me) || ee.touchCount === Me.touchCount;
          case "keyboard":
            if ("key" in Me) {
              if (void 0 === ee.key) return void 0 === Me.key;
              if (void 0 === Me.key || (Array.isArray(ee.key) ? -1 === ee.key.indexOf(Me.key) : ee.key !== Me.key)) return !1
            }
            return !("modifiers" in Me) || this._entryModifiersMatch(ee.modifiers, Me.modifiers)
        }
      }
      _entrySpecificity(ee) {
        let Me = 0;
        return "button" in ee && void 0 !== ee.button && Me++, "key" in ee && void 0 !== ee.key && Me++, "touchCount" in ee && void 0 !== ee.touchCount && Me++, "modifiers" in ee && ee.modifiers && Me++, Me
      }
      _matchModifiers(ee, Me) {
        return !ee || (void 0 === ee.ctrl || ee.ctrl === (Me?.ctrl ?? !1)) && ((void 0 === ee.shift || ee.shift === (Me?.shift ?? !1)) && (void 0 === ee.alt || ee.alt === (Me?.alt ?? !1)))
      }
      _entryModifiersMatch(ee, Me) {
        if (!Me) return !ee;
        return void 0 !== Me.ctrl || void 0 !== Me.shift || void 0 !== Me.alt ? (void 0 === Me.ctrl || ee?.ctrl === Me.ctrl) && ((void 0 === Me.shift || ee?.shift === Me.shift) && (void 0 === Me.alt || ee?.alt === Me.alt)) : !ee || void 0 === ee.ctrl && void 0 === ee.shift && void 0 === ee.alt
      }
    }
  },
  43212: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Re,
      c: () => me
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(43218),
      Ne = Pe(39549),
      Qe = Pe(39558),
      Fe = Pe(43232),
      ge = Pe(43225),
      Ue = Pe(43238),
      Ke = Pe(43243);
    class ke extends Ue.b {
      constructor(ee, Me, Pe) {
        super(ee, Me, Pe), this.input = new Ke.d({
          translate: (ee, Me, Pe) => {
            this.panAccumulatedPixels.x += ee, this.panAccumulatedPixels.y += Me, this.panAccumulatedPixels.z += Pe
          },
          rotate: (ee, Me) => {
            this.rotationAccumulatedPixels.x += ee, this.rotationAccumulatedPixels.y += Me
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
    const ie = Ne.e.Zero(),
      de = Ne.g.Identity();
    let me = (() => {
        var ee;
        let Me, Pe, ge, Ue, Ke = Ee.d,
          me = [],
          Oe = [],
          Re = [],
          ue = [],
          Ze = [],
          Se = [],
          re = [],
          Ie = [];
        return ee = class extends Ke {
          get inertia() {
            return this._targetInertia
          }
          set inertia(ee) {
            this._targetInertia = ee, this.movement && (this.movement.panInertia = ee, this.movement.rotationInertia = ee)
          }
          constructor(ee, Me, Pe) {
            super(ee, Me, Pe, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Ne.v(0, 0, 0), this.cameraRotation = new Ne.s(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Be.m)(this, me, !1), this.rotation = ((0, Be.m)(this, Oe), (0, Be.m)(this, Re, void 0)), this.rotationQuaternion = (0, Be.m)(this, ue), this.speed = (0, Be.m)(this, Ze, 2), this.noRotationConstraint = ((0, Be.m)(this, Se), !1), this.invertRotation = !1, this.inverseRotationSpeed = .2, this._panningEpsilon = Qe.e, this._rotationEpsilon = Qe.e, this.lockedTarget = (0, Be.m)(this, re, null), this._currentTarget = ((0, Be.m)(this, Ie), Ne.v.Zero()), this._initialFocalDistance = 1, this._viewMatrix = Ne.e.Zero(), this._cameraTransformMatrix = Ne.e.Zero(), this._cameraRotationMatrix = Ne.e.Zero(), this._transformedReferencePoint = Ne.v.Zero(), this._deferredPositionUpdate = new Ne.v, this._deferredRotationQuaternionUpdate = new Ne.g, this._deferredRotationUpdate = new Ne.v, this._deferredUpdated = !1, this._deferOnly = !1, this._cachedRotationZ = 0, this._cachedQuaternionRotationZ = 0, this._referencePoint = Ne.v.Forward(this.oW().useRightHandedSystem), this.rotation = new Ne.v(0, this.oW().useRightHandedSystem ? Math.PI : 0, 0), this.movement = new ke(this.oW(), this.position), this.movement.panInertia = this.inertia, this.movement.rotationInertia = this.inertia
          }
          getFrontPosition(ee) {
            this.getWorldMatrix();
            const Me = Ne.o.qd[0],
              Pe = Ne.o.qd[1];
            return Pe.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(Pe, Me), Me.scaleInPlace(ee), this.globalPosition.add(Me)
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
            return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cameraDirection.FPe(0, 0, 0), this.cameraRotation.FPe(0, 0), !0)
          }
          _initCache() {
            super._initCache(), this._cache.lockedTarget = new Ne.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Ne.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Ne.g(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
          }
          _updateCache(ee) {
            ee || super._updateCache();
            const Me = this._getLockedTargetPosition();
            Me ? this._cache.lockedTarget ? this._cache.lockedTarget.tV(Me) : this._cache.lockedTarget = Me.clone() : this._cache.lockedTarget = null, this._cache.rotation.tV(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.tV(this.rotationQuaternion)
          }
          _isSynchronizedViewMatrix() {
            if (!super._isSynchronizedViewMatrix()) return !1;
            const ee = this._getLockedTargetPosition();
            return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(ee) : !ee) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
          }
          _computeLocalCameraSpeed() {
            const ee = this.xd();
            return this.speed * Math.sqrt(ee.getDeltaTime() / (100 * ee.getFps()))
          }
          setTarget(ee) {
            this.upVector.normalize(), this._initialFocalDistance = ee.subtract(this.position).length(), this.position.z === ee.z && (this.position.z += Qe.e), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.oW().useRightHandedSystem ? Ne.e.LookAtRHToRef(this.position, ee, Ne.v.UpReadOnly, ie) : Ne.e.LookAtLHToRef(this.position, ee, Ne.v.UpReadOnly, ie), ie.invert();
            const Me = this.rotationQuaternion || de;
            Ne.g.FromRotationMatrixToRef(ie, Me), Me.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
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
            if (this.parent) return this.parent.getWorldMatrix().invertToRef(Ne.o.Matrix[0]), Ne.v.TransformNormalToRef(this.cameraDirection, Ne.o.Matrix[0], Ne.o.qd[0]), this._deferredPositionUpdate.addInPlace(Ne.o.qd[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.position.tV(this._deferredPositionUpdate));
            this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.tV(this._deferredPositionUpdate)
          }
          _checkInputs() {
            const ee = this.movement,
              Me = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
            ee.panAccumulatedPixels.addInPlace(this.cameraDirection), ee.rotationAccumulatedPixels.x += this.cameraRotation.x, ee.rotationAccumulatedPixels.y += this.cameraRotation.y, ee.computeCurrentFrameDeltas(), this.cameraDirection.tV(ee.panDeltaCurrentFrame), this.cameraRotation.set(ee.rotationDeltaCurrentFrame.x, ee.rotationDeltaCurrentFrame.y);
            const Pe = this.speed * this._panningEpsilon;
            !Me && Math.abs(this.cameraDirection.x) < Pe && Math.abs(this.cameraDirection.y) < Pe && Math.abs(this.cameraDirection.z) < Pe && (this.cameraDirection.XMe(0), ee.resetPanVelocity());
            const Be = this.invertRotation ? -this.inverseRotationSpeed : 1,
              fe = this._decideIfNeedsToMove(),
              Ee = !(!this.cameraRotation.x && !this.cameraRotation.y);
            if (this._deferredUpdated = !1, this._deferredRotationUpdate.tV(this.rotation), this._deferredPositionUpdate.tV(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.tV(this.rotationQuaternion), fe && this._updatePosition(), Ee) {
              if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * Be, this._deferredRotationUpdate.y += this.cameraRotation.y * Be, !this.noRotationConstraint) {
                const ee = 1.570796;
                this._deferredRotationUpdate.x > ee && (this._deferredRotationUpdate.x = ee), this._deferredRotationUpdate.x < -ee && (this._deferredRotationUpdate.x = -ee)
              }
              if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.tV(this._deferredRotationUpdate), this.rotationQuaternion) {
                this._deferredRotationUpdate.lengthSquared() && (Ne.g.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : this.rotationQuaternion.tV(this._deferredRotationQuaternionUpdate))
              }
            }
            this.cameraDirection.XMe(0), this.cameraRotation.set(0, 0), super._checkInputs()
          }
          _updateCameraRotationMatrix() {
            this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Ne.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
          }
          _rotateUpVectorWithCameraRotationMatrix() {
            return Ne.v.TransformNormalToRef(Ne.v.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
          }
          _getViewMatrix() {
            return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuaternionRotationZ = this.rotationQuaternion.z) : this._cachedRotationZ !== this.rotation.z && (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedRotationZ = this.rotation.z), Ne.v.TransformCoordinatesToRef(this._referencePoint, this._cameraRotationMatrix, this._transformedReferencePoint), this.position.addToRef(this._transformedReferencePoint, this._currentTarget), this.updateUpVectorFromRotation && (this.rotationQuaternion ? Fe.d.Y.rotateByQuaternionToRef(this.rotationQuaternion, this.upVector) : (Ne.g.FromEulerVectorToRef(this.rotation, de), Fe.d.Y.rotateByQuaternionToRef(de, this.upVector))), this._computeViewMatrix(this.position, this._currentTarget, this.upVector), this._viewMatrix
          }
          _computeViewMatrix(ee, Me, Pe) {
            if (this.oW().useRightHandedSystem ? Ne.e.LookAtRHToRef(ee, Me, Pe, this._viewMatrix) : Ne.e.LookAtLHToRef(ee, Me, Pe, this._viewMatrix), this.parent) {
              const ee = this.parent.getWorldMatrix();
              this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ee, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
            }
          }
          createRigCamera(Me, Pe) {
            if (this.cameraRigMode !== Ee.d.RIG_MODE_NONE) {
              const Pe = new ee(Me, this.position.clone(), this.oW());
              return Pe.isRigCamera = !0, Pe.rigParent = this, this.cameraRigMode === Ee.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Ne.g), Pe._cameraRigParams = {}, Pe.rotationQuaternion = new Ne.g), Pe.mode = this.mode, Pe.orthoLeft = this.orthoLeft, Pe.orthoRight = this.orthoRight, Pe.orthoTop = this.orthoTop, Pe.orthoBottom = this.orthoBottom, Pe
            }
            return null
          }
          _updateRigCameras() {
            const ee = this._rigCameras[0],
              Me = this._rigCameras[1];
            switch (this.computeWorldMatrix(), this.cameraRigMode) {
              case Ee.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
              case Ee.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
              case Ee.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
              case Ee.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
              case Ee.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
                const Pe = this.cameraRigMode === Ee.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
                  Be = this.cameraRigMode === Ee.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
                this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Pe, ee), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Be, Me);
                break
              }
              case Ee.d.RIG_MODE_VR:
                ee.rotationQuaternion && Me.rotationQuaternion && this.rotationQuaternion ? (ee.rotationQuaternion.tV(this.rotationQuaternion), Me.rotationQuaternion.tV(this.rotationQuaternion)) : (ee.rotation.tV(this.rotation), Me.rotation.tV(this.rotation)), ee.position.tV(this.position), Me.position.tV(this.position)
            }
            super._updateRigCameras()
          }
          _getRigCamPositionAndTarget(Me, Pe) {
            this.getTarget().subtractToRef(this.position, ee._TargetFocalPoint), ee._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
            const Be = ee._TargetFocalPoint.addInPlace(this.position);
            Ne.e.TranslationToRef(-Be.x, -Be.y, -Be.z, ee._TargetTransformMatrix), ee._TargetTransformMatrix.multiplyToRef(Ne.e.RotationAxis(Pe.upVector, Me), ee._RigCamTransformMatrix), Ne.e.TranslationToRef(Be.x, Be.y, Be.z, ee._TargetTransformMatrix), ee._RigCamTransformMatrix.multiplyToRef(ee._TargetTransformMatrix, ee._RigCamTransformMatrix), Ne.v.TransformCoordinatesToRef(this.position, ee._RigCamTransformMatrix, Pe.position), Pe.setTarget(Be)
          }
          getClassName() {
            return "TargetCamera"
          }
        }, (() => {
          const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ke[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.L)()], Pe = [(0, fe.H)()], ge = [(0, fe.L)()], Ue = [(0, fe.s)("lockedTargetId")], (0, Be.j)(null, null, Me, {
            kind: "field",
            name: "updateUpVectorFromRotation",
            static: !1,
            private: !1,
            access: {
              has: ee => "updateUpVectorFromRotation" in ee,
              get: ee => ee.updateUpVectorFromRotation,
              set: (ee, Me) => {
                ee.updateUpVectorFromRotation = Me
              }
            },
            metadata: Ee
          }, me, Oe), (0, Be.j)(null, null, Pe, {
            kind: "field",
            name: "rotation",
            static: !1,
            private: !1,
            access: {
              has: ee => "rotation" in ee,
              get: ee => ee.rotation,
              set: (ee, Me) => {
                ee.rotation = Me
              }
            },
            metadata: Ee
          }, Re, ue), (0, Be.j)(null, null, ge, {
            kind: "field",
            name: "speed",
            static: !1,
            private: !1,
            access: {
              has: ee => "speed" in ee,
              get: ee => ee.speed,
              set: (ee, Me) => {
                ee.speed = Me
              }
            },
            metadata: Ee
          }, Ze, Se), (0, Be.j)(null, null, Ue, {
            kind: "field",
            name: "lockedTarget",
            static: !1,
            private: !1,
            access: {
              has: ee => "lockedTarget" in ee,
              get: ee => ee.lockedTarget,
              set: (ee, Me) => {
                ee.lockedTarget = Me
              }
            },
            metadata: Ee
          }, re, Ie), Ee && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ee
          })
        })(), ee._RigCamTransformMatrix = new Ne.e, ee._TargetTransformMatrix = new Ne.e, ee._TargetFocalPoint = new Ne.v, ee
      })(),
      Oe = !1;

    function Re() {
      Oe || (Oe = !0, ge.c.AddNodeConstructor("TargetCamera", ((ee, Me) => () => new me(ee, Ne.v.Zero(), Me))))
    }
  },
  42962: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = Pe(42912);
    let fe = !1;

    function Ee() {
      fe || (fe = !0, Be.b.prototype.getInputElement = function() {
        return this._renderingCanvas
      }, Be.b.prototype.getRenderingCanvasClientRect = function() {
        return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
      }, Be.b.prototype.getInputElementClientRect = function() {
        return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
      }, Be.b.prototype.getAspectRatio = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = ee.viewport;
        return this.getRenderWidth(Me) * Pe.width / (this.getRenderHeight(Me) * Pe.height)
      }, Be.b.prototype.getScreenAspectRatio = function() {
        return this.getRenderWidth(!0) / this.getRenderHeight(!0)
      }, Be.b.prototype._verifyPointerLock = function() {
        this._onPointerLockChange?.()
      })
    }
  },
  43047: (ee, Me, Pe) => {
    var Be = Pe(42912),
      fe = Pe(43056);
    let Ee = !1;
    Ee || (Ee = !0, (0, fe.r)(), Be.b.prototype._loadFileAsync = async function(ee, Me, Pe) {
      return await new Promise(((Be, fe) => {
        this._loadFile(ee, (ee => {
          Be(ee)
        }), void 0, Me, Pe, ((ee, Me) => {
          fe(Me)
        }))
      }))
    })
  },
  43040: (ee, Me, Pe) => {
    (0, Pe(42970).e)()
  },
  42970: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee
    });
    var Be = Pe(42912);
    let fe = !1;

    function Ee() {
      fe || (fe = !0, Be.b.prototype.getRenderPassNames = function() {
        return this._renderPassNames
      }, Be.b.prototype.getCurrentRenderPassName = function() {
        return this._renderPassNames[this.currentRenderPassId]
      }, Be.b.prototype.createRenderPassId = function(ee) {
        const Me = ++Be.b._RenderPassIdCounter;
        return this._renderPassNames[Me] = ee ?? "NONAME", Me
      }, Be.b.prototype.releaseRenderPassId = function(ee) {
        this._renderPassNames[ee] = void 0;
        for (let Me = 0; Me < this.scenes.length; ++Me) {
          const Pe = this.scenes[Me];
          for (let Me = 0; Me < Pe.meshes.length; ++Me) {
            const Be = Pe.meshes[Me];
            if (Be._releaseRenderPassId(ee), Be.aJ)
              for (let Me = 0; Me < Be.aJ.length; ++Me) {
                Be.aJ[Me]._removeDrawWrapper(ee)
              }
          }
        }
        this._onReleaseRenderPassObservable?.notifyObservers(ee)
      })
    }
  },
  43085: (ee, Me, Pe) => {
    var Be = Pe(43094),
      fe = Pe(42912);
    let Ee = !1;
    Ee || (Ee = !0, fe.b.GetCompatibleTextureLoader = Be.d)
  },
  42979: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = Pe(42864);
    let fe = !1;

    function Ee() {
      fe || (fe = !0, Be.ThinEngine.prototype.setAlphaMode = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this._alphaMode[Pe] === ee) {
          if (!Me) {
            const Me = 0 === ee;
            this.depthCullingState.depthMask !== Me && (this.depthCullingState.depthMask = Me)
          }
          return
        }
        const Be = 0 === ee;
        this._alphaState.setAlphaBlend(!Be, Pe), this._alphaState.setAlphaMode(ee, Pe), Me || (this.depthCullingState.depthMask = Be), this._alphaMode[Pe] = ee
      })
    }
  },
  42991: (ee, Me, Pe) => {
    var Be = Pe(42853),
      fe = Pe(41287),
      Ee = Pe(42864),
      Ne = Pe(42993),
      Qe = Pe(42952);
    class Fe extends Ne.e {
      setDepthStencilTexture(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (super.setDepthStencilTexture(ee, Me), !ee) return;
        const Pe = this._engine,
          Be = this._context,
          fe = ee._hardwareTexture;
        if (fe && ee._autoMSAAManagement && this._MSAAFramebuffer) {
          const Me = Pe._currentFramebuffer;
          Pe._bindUnboundFramebuffer(this._MSAAFramebuffer), Be.framebufferRenderbuffer(Be.FRAMEBUFFER, (0, Qe.e)(ee.format) ? Be.DEPTH_STENCIL_ATTACHMENT : Be.DEPTH_ATTACHMENT, Be.RENDERBUFFER, fe.getMSAARenderBuffer()), Pe._bindUnboundFramebuffer(Me)
        }
      }
      constructor(ee, Me, Pe, Be, fe) {
        super(ee, Me, Pe, Be), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = fe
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
          Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ee = arguments.length > 5 ? arguments[5] : void 0;
        if (this._depthStencilBuffer) {
          const ee = this._engine,
            Me = ee._currentFramebuffer,
            Pe = this._context;
          ee._bindUnboundFramebuffer(this._framebuffer), Pe.framebufferRenderbuffer(Pe.FRAMEBUFFER, Pe.DEPTH_STENCIL_ATTACHMENT, Pe.RENDERBUFFER, null), Pe.framebufferRenderbuffer(Pe.FRAMEBUFFER, Pe.DEPTH_ATTACHMENT, Pe.RENDERBUFFER, null), Pe.framebufferRenderbuffer(Pe.FRAMEBUFFER, Pe.STENCIL_ATTACHMENT, Pe.RENDERBUFFER, null), ee._bindUnboundFramebuffer(Me), Pe.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null
        }
        return super.createDepthStencilTexture(ee, Me, Pe, Be, fe, Ee)
      }
      shareDepth(ee) {
        super.shareDepth(ee);
        const Me = this._context,
          Pe = this._depthStencilBuffer,
          Be = ee._MSAAFramebuffer || ee._framebuffer,
          fe = this._engine;
        ee._depthStencilBuffer && ee._depthStencilBuffer !== Pe && Me.deleteRenderbuffer(ee._depthStencilBuffer), ee._depthStencilBuffer = Pe;
        const Ee = ee._generateStencilBuffer ? Me.DEPTH_STENCIL_ATTACHMENT : Me.DEPTH_ATTACHMENT;
        fe._bindUnboundFramebuffer(Be), Me.framebufferRenderbuffer(Me.FRAMEBUFFER, Ee, Me.RENDERBUFFER, Pe), fe._bindUnboundFramebuffer(null)
      }
      _bindTextureRenderTarget(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const fe = ee._hardwareTexture;
        if (!fe) return;
        const Ee = this._framebuffer,
          Ne = this._engine,
          Qe = Ne._currentFramebuffer;
        let Fe;
        if (Ne._bindUnboundFramebuffer(Ee), Ne.Sm > 1) {
          const Ee = this._context;
          Fe = Ee["COLOR_ATTACHMENT" + Me], ee.is2DArray || ee.is3D ? (Pe = Pe ?? this.layerIndices?.[Me] ?? 0, Ee.framebufferTextureLayer(Ee.FRAMEBUFFER, Fe, fe.underlyingResource, Be, Pe)) : ee.isCube ? (Pe = Pe ?? this.faceIndices?.[Me] ?? 0, Ee.framebufferTexture2D(Ee.FRAMEBUFFER, Fe, Ee.TEXTURE_CUBE_MAP_POSITIVE_X + Pe, fe.underlyingResource, Be)) : Ee.framebufferTexture2D(Ee.FRAMEBUFFER, Fe, Ee.TEXTURE_2D, fe.underlyingResource, Be)
        } else {
          const ee = this._context;
          Fe = ee["COLOR_ATTACHMENT" + Me + "_WEBGL"];
          const Ee = void 0 !== Pe ? ee.TEXTURE_CUBE_MAP_POSITIVE_X + Pe : ee.TEXTURE_2D;
          ee.framebufferTexture2D(ee.FRAMEBUFFER, Fe, Ee, fe.underlyingResource, Be)
        }
        if (ee._autoMSAAManagement && this._MSAAFramebuffer) {
          const ee = this._context;
          Ne._bindUnboundFramebuffer(this._MSAAFramebuffer), ee.framebufferRenderbuffer(ee.FRAMEBUFFER, Fe, ee.RENDERBUFFER, fe.getMSAARenderBuffer())
        }
        Ne._bindUnboundFramebuffer(Qe)
      }
      setTexture(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        super.setTexture(ee, Me, Pe), this._bindTextureRenderTarget(ee, Me)
      }
      setLayerAndFaceIndices(ee, Me) {
        if (super.setLayerAndFaceIndices(ee, Me), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const Pe = this._attachments?.length ?? this.textures.length;
        for (let Be = 0; Be < Pe; Be++) {
          const ee = this.textures[Be];
          ee && (ee.is2DArray || ee.is3D ? this._bindTextureRenderTarget(ee, Be, this.layerIndices[Be]) : ee.isCube ? this._bindTextureRenderTarget(ee, Be, this.faceIndices[Be]) : this._bindTextureRenderTarget(ee, Be))
        }
      }
      setLayerAndFaceIndex() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (super.setLayerAndFaceIndex(ee, Me, Pe), !this.textures || !this.layerIndices || !this.faceIndices) return;
        const Be = this.textures[ee];
        Be.is2DArray || Be.is3D ? this._bindTextureRenderTarget(this.textures[ee], ee, this.layerIndices[ee]) : Be.isCube && this._bindTextureRenderTarget(this.textures[ee], ee, this.faceIndices[ee])
      }
      resolveMSAATextures() {
        const ee = this._engine,
          Me = ee._currentFramebuffer;
        ee._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), ee._bindUnboundFramebuffer(Me)
      }
      dispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
        const Me = this._context;
        ee || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebuffer && (Me.deleteFramebuffer(this._framebuffer), this._framebuffer = null), this._depthStencilBuffer && (Me.deleteRenderbuffer(this._depthStencilBuffer), this._depthStencilBuffer = null), this._MSAAFramebuffer && (Me.deleteFramebuffer(this._MSAAFramebuffer), this._MSAAFramebuffer = null), super.dispose(ee)
      }
    }
    let ge = !1;
    ge || (ge = !0, Ee.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(ee, Me, Pe) {
      const Be = new Fe(ee, Me, Pe, this, this._gl);
      return this._renderTargetWrapperCache.push(Be), Be
    }, Ee.ThinEngine.prototype.createRenderTargetTexture = function(ee, Me) {
      const Pe = this._createHardwareRenderTargetWrapper(!1, !1, ee);
      let Be, fe, Ee = !0,
        Ne = !1,
        Qe = !1,
        Fe = 1;
      void 0 !== Me && "object" === typeof Me && (Ee = Me.generateDepthBuffer ?? !0, Ne = !!Me.generateStencilBuffer, Qe = !!Me.noColorAttachment, Be = Me.colorAttachment, Fe = Me.samples ?? 1, fe = Me.label);
      const ge = Be || (Qe ? null : this._createInternalTexture(ee, Me, !0, 5)),
        Ue = ee.width || ee,
        Ke = ee.height || ee,
        ke = this._currentFramebuffer,
        ie = this._gl,
        de = ie.createFramebuffer();
      if (this._bindUnboundFramebuffer(de), Pe._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ne, Ee, Ue, Ke), !ge || ge.is2DArray || ge.is3D || ie.framebufferTexture2D(ie.FRAMEBUFFER, ie.COLOR_ATTACHMENT0, ie.TEXTURE_2D, ge._hardwareTexture.underlyingResource, 0), this._bindUnboundFramebuffer(ke), Pe.label = fe ?? "RenderTargetWrapper", Pe._framebuffer = de, Pe._generateDepthBuffer = Ee, Pe._generateStencilBuffer = Ne, Pe.setTextures(ge), Be) {
        if (Pe._samples = Be.samples, Be.samples > 1) {
          const ee = Be._hardwareTexture.getMSAARenderBuffer(0);
          Pe._MSAAFramebuffer = ie.createFramebuffer(), this._bindUnboundFramebuffer(Pe._MSAAFramebuffer), ie.framebufferRenderbuffer(ie.FRAMEBUFFER, ie.COLOR_ATTACHMENT0, ie.RENDERBUFFER, ee), this._bindUnboundFramebuffer(null)
        }
      } else this.updateRenderTargetTextureSampleCount(Pe, Fe);
      return Pe
    }, Ee.ThinEngine.prototype._createDepthStencilTexture = function(ee, Me, Pe) {
      const Ee = this._gl,
        Ne = ee.layers || 0,
        Fe = ee.depth || 0;
      let ge = Ee.TEXTURE_2D;
      0 !== Ne ? ge = Ee.TEXTURE_2D_ARRAY : 0 !== Fe && (ge = Ee.TEXTURE_3D);
      const Ue = new Be.b(this, 12);
      if (Ue.label = Me.label, !this._caps.depthTextureExtension) return fe.d.Error("Depth texture is not supported by your browser or hardware."), Ue;
      const Ke = {
        bilinearFiltering: !1,
        comparisonFunction: 0,
        generateStencil: !1,
        ...Me
      };
      if (this._bindTextureDirectly(ge, Ue, !0), this._setupDepthStencilTexture(Ue, ee, 0 !== Ke.comparisonFunction && Ke.bilinearFiltering, Ke.comparisonFunction, Ke.samples), void 0 !== Ke.depthTextureFormat) {
        if (15 !== Ke.depthTextureFormat && 16 !== Ke.depthTextureFormat && 17 !== Ke.depthTextureFormat && 13 !== Ke.depthTextureFormat && 14 !== Ke.depthTextureFormat && 18 !== Ke.depthTextureFormat) return fe.d.Error(`Depth texture ${Ke.depthTextureFormat} format is not supported.`), Ue;
        Ue.format = Ke.depthTextureFormat
      } else Ue.format = Ke.generateStencil ? 13 : 16;
      const ke = (0, Qe.e)(Ue.format),
        ie = this._getWebGLTextureTypeFromDepthTextureFormat(Ue.format),
        de = ke ? Ee.DEPTH_STENCIL : Ee.DEPTH_COMPONENT,
        me = this._getInternalFormatFromDepthTextureFormat(Ue.format, !0, ke);
      return Ue.is2DArray ? Ee.texImage3D(ge, 0, me, Ue.width, Ue.height, Ne, 0, de, ie, null) : Ue.is3D ? Ee.texImage3D(ge, 0, me, Ue.width, Ue.height, Fe, 0, de, ie, null) : Ee.texImage2D(ge, 0, me, Ue.width, Ue.height, 0, de, ie, null), this._bindTextureDirectly(ge, null), this._internalTexturesCache.push(Ue), Pe._depthStencilBuffer && (Ee.deleteRenderbuffer(Pe._depthStencilBuffer), Pe._depthStencilBuffer = null), this._bindUnboundFramebuffer(Pe._MSAAFramebuffer ?? Pe._framebuffer), Pe._generateStencilBuffer = ke, Pe._depthStencilTextureWithStencil = ke, Pe._depthStencilBuffer = this._setupFramebufferDepthAttachments(Pe._generateStencilBuffer, Pe._generateDepthBuffer, Pe.width, Pe.height, Pe.samples, Ue.format), this._bindUnboundFramebuffer(null), Ue
    }, Ee.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(ee, Me) {
      if (this.Sm < 2 || !ee) return 1;
      if (ee.samples === Me) return Me;
      const Pe = this._gl;
      Me = Math.min(Me, this.getCaps().maxMSAASamples), ee._depthStencilBuffer && (Pe.deleteRenderbuffer(ee._depthStencilBuffer), ee._depthStencilBuffer = null), ee._MSAAFramebuffer && (Pe.deleteFramebuffer(ee._MSAAFramebuffer), ee._MSAAFramebuffer = null);
      const Be = ee.texture?._hardwareTexture;
      if (Be?.releaseMSAARenderBuffers(), ee.texture && Me > 1 && "function" === typeof Pe.renderbufferStorageMultisample) {
        const fe = Pe.createFramebuffer();
        if (!fe) throw new Error("Unable to create multi sampled framebuffer");
        ee._MSAAFramebuffer = fe, this._bindUnboundFramebuffer(ee._MSAAFramebuffer);
        const Ee = this._createRenderBuffer(ee.texture.width, ee.texture.height, Me, -1, this._getRGBABufferInternalSizedFormat(ee.texture.type, ee.texture.format, ee.texture._useSRGBBuffer), Pe.COLOR_ATTACHMENT0, !1);
        if (!Ee) throw new Error("Unable to create multi sampled framebuffer");
        Be?.addMSAARenderBuffer(Ee)
      }
      this._bindUnboundFramebuffer(ee._MSAAFramebuffer ?? ee._framebuffer), ee.texture && (ee.texture.samples = Me), ee._samples = Me;
      const fe = ee._depthStencilTexture ? ee._depthStencilTexture.format : void 0;
      return ee._depthStencilBuffer = this._setupFramebufferDepthAttachments(ee._generateStencilBuffer, ee._generateDepthBuffer, ee.width, ee.height, Me, fe), this._bindUnboundFramebuffer(null), Me
    }, Ee.ThinEngine.prototype._setupDepthStencilTexture = function(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
      const Ee = Me.width ?? Me,
        Ne = Me.height ?? Me,
        Qe = Me.layers || 0,
        Fe = Me.depth || 0;
      ee.baseWidth = Ee, ee.baseHeight = Ne, ee.width = Ee, ee.height = Ne, ee.is2DArray = Qe > 0, ee.depth = Qe || Fe, ee.isReady = !0, ee.samples = fe, ee.generateMipMaps = !1, ee.samplingMode = Pe ? 2 : 1, ee.type = 0, ee._comparisonFunction = Be;
      const ge = this._gl,
        Ue = this._getTextureTarget(ee),
        Ke = this._getSamplingParameters(ee.samplingMode, !1);
      ge.texParameteri(Ue, ge.TEXTURE_MAG_FILTER, Ke.mag), ge.texParameteri(Ue, ge.TEXTURE_MIN_FILTER, Ke.min), ge.texParameteri(Ue, ge.TEXTURE_WRAP_S, ge.CLAMP_TO_EDGE), ge.texParameteri(Ue, ge.TEXTURE_WRAP_T, ge.CLAMP_TO_EDGE), this.Sm > 1 && (0 === Be ? (ge.texParameteri(Ue, ge.TEXTURE_COMPARE_FUNC, 515), ge.texParameteri(Ue, ge.TEXTURE_COMPARE_MODE, ge.NONE)) : (ge.texParameteri(Ue, ge.TEXTURE_COMPARE_FUNC, Be), ge.texParameteri(Ue, ge.TEXTURE_COMPARE_MODE, ge.COMPARE_REF_TO_TEXTURE)))
    })
  },
  42842: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be.b
    });
    var Be = Pe(42849);
    (0, Pe(42979).b)();
    var fe = Pe(42864);
    let Ee = !1;
    ! function() {
      if (Ee) return;
      Ee = !0;
      const ee = new WeakMap,
        Me = new WeakMap,
        Pe = new WeakMap,
        Be = new WeakMap;
      fe.ThinEngine.prototype.getAlphaToCoverage = function() {
        return ee.get(this) ?? !1
      }, fe.ThinEngine.prototype.setAlphaToCoverage = function(Pe) {
        (ee.get(this) !== Pe || this._gl && Me.get(this) !== this._gl) && (ee.set(this, Pe), this._gl && (Pe ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), Me.set(this, this._gl)))
      }, Object.defineProperty(fe.ThinEngine.prototype, "currentSampleCount", {
        get: function() {
          return this._currentRenderTarget ? this._currentRenderTarget.samples : this._gl ? (Be.get(this) !== this._gl && (Pe.set(this, this._gl.getContextAttributes()?.antialias ? Math.max(1, this._gl.getParameter(this._gl.SAMPLES)) : 1), Be.set(this, this._gl)), Pe.get(this)) : 1
        },
        enumerable: !1,
        configurable: !0
      })
    }();
    var Ne = Pe(42853),
      Qe = Pe(41287),
      Fe = Pe(42944);
    let ge = !1;
    ! function() {
      function ee(ee, Me, Pe, Be) {
        let fe, Ee = 1;
        1 === Be ? fe = new Float32Array(Me * Pe * 4) : 2 === Be ? (fe = new Uint16Array(Me * Pe * 4), Ee = 15360) : fe = 7 === Be ? new Uint32Array(Me * Pe * 4) : new Uint8Array(Me * Pe * 4);
        for (let Ne = 0; Ne < Me; Ne++)
          for (let Be = 0; Be < Pe; Be++) {
            const Pe = 3 * (Be * Me + Ne),
              Qe = 4 * (Be * Me + Ne);
            fe[Qe + 0] = ee[Pe + 0], fe[Qe + 1] = ee[Pe + 1], fe[Qe + 2] = ee[Pe + 2], fe[Qe + 3] = Ee
          }
        return fe
      }

      function Me(ee) {
        return function(Me, Pe, Be, fe, Ee, Qe, Fe, ge) {
          let Ue = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
            Ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
          const ke = ee ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            ie = ee ? 10 : 11,
            de = new Ne.b(this, ie);
          de.baseWidth = Pe, de.baseHeight = Be, de.baseDepth = fe, de.width = Pe, de.height = Be, de.depth = fe, de.format = Ee, de.type = Ke, de.generateMipMaps = Qe, de.samplingMode = ge, ee ? de.is3D = !0 : de.is2DArray = !0, this._doNotHandleContextLost || (de._bufferView = Me), ee ? this.updateRawTexture3D(de, Me, Ee, Fe, Ue, Ke) : this.updateRawTexture2DArray(de, Me, Ee, Fe, Ue, Ke), this._bindTextureDirectly(ke, de, !0);
          const me = this._getSamplingParameters(ge, Qe);
          return this._gl.texParameteri(ke, this._gl.TEXTURE_MAG_FILTER, me.mag), this._gl.texParameteri(ke, this._gl.TEXTURE_MIN_FILTER, me.min), Qe && this._gl.generateMipmap(ke), this._bindTextureDirectly(ke, null), this._internalTexturesCache.push(de), de
        }
      }

      function Pe(ee) {
        return function(Me, Pe, Be, fe) {
          let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const Qe = ee ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
            Fe = this._getWebGLTextureType(Ne),
            ge = this._getInternalFormat(Be),
            Ue = this._getRGBABufferInternalSizedFormat(Ne, Be);
          this._bindTextureDirectly(Qe, Me, !0), this._unpackFlipY(void 0 === fe || !!fe), this._doNotHandleContextLost || (Me._bufferView = Pe, Me.format = Be, Me.invertY = fe, Me._compression = Ee), Me.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Ee && Pe ? this._gl.compressedTexImage3D(Qe, 0, this.getCaps().s3tc[Ee], Me.width, Me.height, Me.depth, 0, Pe) : this._gl.texImage3D(Qe, 0, Ue, Me.width, Me.height, Me.depth, 0, ge, Fe, Pe), Me.generateMipMaps && this._gl.generateMipmap(Qe), this._bindTextureDirectly(Qe, null), Me.isReady = !0
        }
      }
      ge || (ge = !0, fe.ThinEngine.prototype.updateRawTexture = function(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (!ee) return;
        const Qe = this._getRGBABufferInternalSizedFormat(Ee, Pe, Ne),
          Fe = this._getInternalFormat(Pe),
          ge = this._getWebGLTextureType(Ee);
        this._bindTextureDirectly(this._gl.TEXTURE_2D, ee, !0), this._unpackFlipY(void 0 === Be || !!Be), this._doNotHandleContextLost || (ee._bufferView = Me, ee.format = Pe, ee.type = Ee, ee.invertY = Be, ee._compression = fe), ee.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), fe && Me ? this._gl.compressedTexImage2D(this._gl.TEXTURE_2D, 0, this.getCaps().s3tc[fe], ee.width, ee.height, 0, Me) : this._gl.texImage2D(this._gl.TEXTURE_2D, 0, Qe, ee.width, ee.height, 0, Fe, ge, Me), ee.generateMipMaps && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), ee.isReady = !0
      }, fe.ThinEngine.prototype.createRawTexture = function(ee, Me, Pe, Be, fe, Ee, Qe) {
        let Fe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Ue = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Ke = new Ne.b(this, 3);
        Ke.baseWidth = Me, Ke.baseHeight = Pe, Ke.width = Me, Ke.height = Pe, Ke.format = Be, Ke.generateMipMaps = fe, Ke.samplingMode = Qe, Ke.invertY = Ee, Ke._compression = Fe, Ke.type = ge, Ke._useSRGBBuffer = this._getUseSRGBBuffer(Ue, !fe), this._doNotHandleContextLost || (Ke._bufferView = ee), this.updateRawTexture(Ke, ee, Be, Ee, Fe, ge, Ke._useSRGBBuffer), this._bindTextureDirectly(this._gl.TEXTURE_2D, Ke, !0);
        const ke = this._getSamplingParameters(Qe, fe);
        return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, ke.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, ke.min), fe && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, null), this._internalTexturesCache.push(Ke), Ke
      }, fe.ThinEngine.prototype.createRawCubeTexture = function(ee, Me, Pe, Be, fe, Ee, ge) {
        let Ue = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
        const Ke = this._gl,
          ke = new Ne.b(this, 8);
        ke.isCube = !0, ke.format = Pe, ke.type = Be, this._doNotHandleContextLost || (ke._bufferViewArray = ee);
        const ie = this._getWebGLTextureType(Be);
        let de = this._getInternalFormat(Pe);
        de === Ke.RGB && (de = Ke.RGBA), ie !== Ke.FLOAT || this._caps.textureFloatLinearFiltering ? ie !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? ie !== Ke.FLOAT || this._caps.textureFloatRender ? ie !== Ke.HALF_FLOAT || this._caps.colorBufferFloat || (fe = !1, Qe.d.Warn("Render to half float textures is not supported. Mipmap generation forced to false.")) : (fe = !1, Qe.d.Warn("Render to float textures is not supported. Mipmap generation forced to false.")) : (fe = !1, ge = 1, Qe.d.Warn("Half float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively.")) : (fe = !1, ge = 1, Qe.d.Warn("Float texture filtering is not supported. Mipmap generation and sampling mode are forced to false and TEXTURE_NEAREST_SAMPLINGMODE, respectively."));
        const me = Me,
          Oe = me;
        ke.width = me, ke.height = Oe, ke.invertY = Ee, ke._compression = Ue;
        if (!this.needPOTTextures || (0, Fe.h)(ke.width) && (0, Fe.h)(ke.height) || (fe = !1), ee) this.updateRawCubeTexture(ke, ee, Pe, Be, Ee, Ue);
        else {
          const ee = this._getRGBABufferInternalSizedFormat(Be),
            Me = 0;
          this._bindTextureDirectly(Ke.TEXTURE_CUBE_MAP, ke, !0);
          for (let Pe = 0; Pe < 6; Pe++) Ue ? Ke.compressedTexImage2D(Ke.TEXTURE_CUBE_MAP_POSITIVE_X + Pe, Me, this.getCaps().s3tc[Ue], ke.width, ke.height, 0, void 0) : Ke.texImage2D(Ke.TEXTURE_CUBE_MAP_POSITIVE_X + Pe, Me, ee, ke.width, ke.height, 0, de, ie, null);
          this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
        }
        this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ke, !0), ee && fe && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
        const Re = this._getSamplingParameters(ge, fe);
        return Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_MAG_FILTER, Re.mag), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_MIN_FILTER, Re.min), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_WRAP_S, Ke.CLAMP_TO_EDGE), Ke.texParameteri(Ke.TEXTURE_CUBE_MAP, Ke.TEXTURE_WRAP_T, Ke.CLAMP_TO_EDGE), this._bindTextureDirectly(Ke.TEXTURE_CUBE_MAP, null), ke.generateMipMaps = fe, ke.samplingMode = ge, ke.isReady = !0, ke
      }, fe.ThinEngine.prototype.updateRawCubeTexture = function(Me, Pe, Be, fe, Ee) {
        let Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        Me._bufferViewArray = Pe, Me.format = Be, Me.type = fe, Me.invertY = Ee, Me._compression = Ne;
        const ge = this._gl,
          Ue = this._getWebGLTextureType(fe);
        let Ke = this._getInternalFormat(Be);
        const ke = this._getRGBABufferInternalSizedFormat(fe);
        let ie = !1;
        Ke === ge.RGB && (Ke = ge.RGBA, ie = !0), this._bindTextureDirectly(ge.TEXTURE_CUBE_MAP, Me, !0), this._unpackFlipY(void 0 === Ee || !!Ee), Me.width % 4 !== 0 && ge.pixelStorei(ge.UNPACK_ALIGNMENT, 1);
        for (let Fe = 0; Fe < 6; Fe++) {
          let Be = Pe[Fe];
          Ne ? ge.compressedTexImage2D(ge.TEXTURE_CUBE_MAP_POSITIVE_X + Fe, Qe, this.getCaps().s3tc[Ne], Me.width, Me.height, 0, Be) : (ie && (Be = ee(Be, Me.width, Me.height, fe)), ge.texImage2D(ge.TEXTURE_CUBE_MAP_POSITIVE_X + Fe, Qe, ke, Me.width, Me.height, 0, Ke, Ue, Be))
        }(!this.needPOTTextures || (0, Fe.h)(Me.width) && (0, Fe.h)(Me.height)) && Me.generateMipMaps && 0 === Qe && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Me.isReady = !0
      }, fe.ThinEngine.prototype.createRawCubeTextureFromUrl = function(Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        let ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
          Ue = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
          Ke = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
          ke = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const ie = this._gl,
          de = this.createRawCubeTexture(null, Be, fe, Ee, !Ne, ke, Ke, null);
        Pe?.addPendingData(de), de.url = Me, de.isReady = !1, this._internalTexturesCache.push(de);
        const me = (ee, Me) => {
            Pe?.removePendingData(de), Ue && Ue(ee ? ee.status + " " + ee.statusText : "Failed to parse texture data", Me)
          },
          Oe = async Me => {
            if (!de._hardwareTexture) return;
            const Be = Qe(Me);
            if (!Be) return;
            const Ne = Be instanceof Promise ? await Be : Be,
              Ue = de.width;
            if (Fe) {
              const Me = this._getWebGLTextureType(Ee);
              let Pe = this._getInternalFormat(fe);
              const Be = this._getRGBABufferInternalSizedFormat(Ee);
              let Qe = !1;
              Pe === ie.RGB && (Pe = ie.RGBA, Qe = !0), this._bindTextureDirectly(ie.TEXTURE_CUBE_MAP, de, !0), this._unpackFlipY(!1);
              const ge = Fe(Ne);
              for (let fe = 0; fe < ge.length; fe++) {
                const Ne = Ue >> fe;
                for (let Fe = 0; Fe < 6; Fe++) {
                  let Ue = ge[fe][Fe];
                  Qe && (Ue = ee(Ue, Ne, Ne, Ee)), ie.texImage2D(Fe, fe, Be, Ne, Ne, 0, Pe, Me, Ue)
                }
              }
              this._bindTextureDirectly(ie.TEXTURE_CUBE_MAP, null)
            } else this.updateRawCubeTexture(de, Ne, fe, Ee, ke);
            de.isReady = !0, Pe?.removePendingData(de), de.onLoadedObservable.notifyObservers(de), de.onLoadedObservable.clear(), ge && ge()
          };
        return this._loadFile(Me, (ee => {
          Oe(ee).catch((ee => {
            me(void 0, ee)
          }))
        }), void 0, Pe?.offlineProvider, !0, me), de
      }, fe.ThinEngine.prototype.createRawTexture2DArray = Me(!1), fe.ThinEngine.prototype.createRawTexture3D = Me(!0), fe.ThinEngine.prototype.updateRawTexture2DArray = Pe(!1), fe.ThinEngine.prototype.updateRawTexture3D = Pe(!0))
    }();
    var Ue = Pe(42889);
    let Ke = !1;
    Ke || (Ke = !0, fe.ThinEngine.prototype._readTexturePixelsSync = function(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ne = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fe = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        ge = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      const Ke = this._gl;
      if (!Ke) throw new Error("Engine does not have gl rendering context.");
      if (!this._dummyFramebuffer) {
        const ee = Ke.createFramebuffer();
        if (!ee) throw new Error("Unable to create dummy framebuffer");
        this._dummyFramebuffer = ee
      }
      Ke.bindFramebuffer(Ke.FRAMEBUFFER, this._dummyFramebuffer), Be > -1 && (ee.is2DArray || ee.is3D) ? Ke.framebufferTextureLayer(Ke.FRAMEBUFFER, Ke.COLOR_ATTACHMENT0, ee._hardwareTexture?.underlyingResource, fe, Be) : Be > -1 ? Ke.framebufferTexture2D(Ke.FRAMEBUFFER, Ke.COLOR_ATTACHMENT0, Ke.TEXTURE_CUBE_MAP_POSITIVE_X + Be, ee._hardwareTexture?.underlyingResource, fe) : Ke.framebufferTexture2D(Ke.FRAMEBUFFER, Ke.COLOR_ATTACHMENT0, Ke.TEXTURE_2D, ee._hardwareTexture?.underlyingResource, fe);
      let ke = void 0 !== ee.type ? this._getWebGLTextureType(ee.type) : Ke.UNSIGNED_BYTE;
      return Qe ? Ee || (Ee = (0, Ue.i)(ee.type, 4 * Me * Pe)) : ke === Ke.UNSIGNED_BYTE ? (Ee || (Ee = new Uint8Array(4 * Me * Pe)), ke = Ke.UNSIGNED_BYTE) : (Ee || (Ee = new Float32Array(4 * Me * Pe)), ke = Ke.FLOAT), Ne && this.flushFramebuffer(), Ke.readPixels(Fe, ge, Me, Pe, Ke.RGBA, ke, Ee), Ke.bindFramebuffer(Ke.FRAMEBUFFER, this._currentFramebuffer), Ee
    }, fe.ThinEngine.prototype._readTexturePixels = function(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ne = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
        Fe = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
        ge = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
      return Promise.resolve(this._readTexturePixelsSync(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge))
    }), (0, Pe(42988).b)();
    let ke = !1;
    ke || (ke = !0, fe.ThinEngine.prototype._createDepthStencilCubeTexture = function(ee, Me) {
      const Pe = new Ne.b(this, 12);
      if (Pe.isCube = !0, 1 === this.Sm) return Qe.d.Error("Depth cube texture is not supported by WebGL 1."), Pe;
      const Be = {
          bilinearFiltering: !1,
          comparisonFunction: 0,
          generateStencil: !1,
          ...Me
        },
        fe = this._gl;
      this._bindTextureDirectly(fe.TEXTURE_CUBE_MAP, Pe, !0), this._setupDepthStencilTexture(Pe, ee, Be.bilinearFiltering, Be.comparisonFunction);
      for (let Ee = 0; Ee < 6; Ee++) Be.generateStencil ? fe.texImage2D(fe.TEXTURE_CUBE_MAP_POSITIVE_X + Ee, 0, fe.DEPTH24_STENCIL8, ee, ee, 0, fe.DEPTH_STENCIL, fe.UNSIGNED_INT_24_8, null) : fe.texImage2D(fe.TEXTURE_CUBE_MAP_POSITIVE_X + Ee, 0, fe.DEPTH_COMPONENT24, ee, ee, 0, fe.DEPTH_COMPONENT, fe.UNSIGNED_INT, null);
      return this._bindTextureDirectly(fe.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(Pe), Pe
    }, fe.ThinEngine.prototype._setCubeMapTextureParams = function(ee, Me, Pe) {
      const Be = this._gl;
      Be.texParameteri(Be.TEXTURE_CUBE_MAP, Be.TEXTURE_MAG_FILTER, Be.LINEAR), Be.texParameteri(Be.TEXTURE_CUBE_MAP, Be.TEXTURE_MIN_FILTER, Me ? Be.LINEAR_MIPMAP_LINEAR : Be.LINEAR), Be.texParameteri(Be.TEXTURE_CUBE_MAP, Be.TEXTURE_WRAP_S, Be.CLAMP_TO_EDGE), Be.texParameteri(Be.TEXTURE_CUBE_MAP, Be.TEXTURE_WRAP_T, Be.CLAMP_TO_EDGE), ee.samplingMode = Me ? 3 : 2, Me && this.getCaps().textureMaxLevel && void 0 !== Pe && Pe > 0 && (Be.texParameteri(Be.TEXTURE_CUBE_MAP, Be.TEXTURE_MAX_LEVEL, Pe), ee._maxLodLevel = Pe), this._bindTextureDirectly(Be.TEXTURE_CUBE_MAP, null)
    }, fe.ThinEngine.prototype.createCubeTexture = function(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        Ne = arguments.length > 6 ? arguments[6] : void 0,
        ge = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Ue = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
        Ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
        ke = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
        ie = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
        de = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        me = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : null;
      const Oe = this._gl;
      return this.createCubeTextureBase(ee, Me, Pe, !!Be, fe, Ee, Ne, ge, Ue, Ke, ke, ie, (ee => this._bindTextureDirectly(Oe.TEXTURE_CUBE_MAP, ee, !0)), ((ee, Me) => {
        const Pe = this.needPOTTextures ? (0, Fe.f)(Me[0].width, this._caps.maxCubemapTextureSize) : Me[0].width,
          Ee = Pe,
          ge = [Oe.TEXTURE_CUBE_MAP_POSITIVE_X, Oe.TEXTURE_CUBE_MAP_POSITIVE_Y, Oe.TEXTURE_CUBE_MAP_POSITIVE_Z, Oe.TEXTURE_CUBE_MAP_NEGATIVE_X, Oe.TEXTURE_CUBE_MAP_NEGATIVE_Y, Oe.TEXTURE_CUBE_MAP_NEGATIVE_Z];
        this._bindTextureDirectly(Oe.TEXTURE_CUBE_MAP, ee, !0), this._unpackFlipY(!1);
        const Ue = Ne ? this._getInternalFormat(Ne, ee._useSRGBBuffer) : ee._useSRGBBuffer ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : Oe.RGBA;
        let Ke = Ne ? this._getInternalFormat(Ne) : Oe.RGBA;
        ee._useSRGBBuffer && 1 === this.Sm && (Ke = Ue);
        for (let Be = 0; Be < ge.length; Be++)
          if (Me[Be].width !== Pe || Me[Be].height !== Ee) {
            if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Qe.d.Warn("Cannot create canvas to resize texture.");
            this._workingCanvas.width = Pe, this._workingCanvas.height = Ee, this._workingContext.drawImage(Me[Be], 0, 0, Me[Be].width, Me[Be].height, 0, 0, Pe, Ee), Oe.texImage2D(ge[Be], 0, Ue, Ke, Oe.UNSIGNED_BYTE, this._workingCanvas)
          } else Oe.texImage2D(ge[Be], 0, Ue, Ke, Oe.UNSIGNED_BYTE, Me[Be]);
        Be || Oe.generateMipmap(Oe.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(ee, !Be), ee.width = Pe, ee.height = Ee, ee.isReady = !0, Ne && (ee.format = Ne), ee.onLoadedObservable.notifyObservers(ee), ee.onLoadedObservable.clear(), fe && fe()
      }), !!de, me)
    }, fe.ThinEngine.prototype.generateMipMapsForCubemap = function(ee) {
      let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ee.generateMipMaps) {
        const Pe = this._gl;
        this._bindTextureDirectly(Pe.TEXTURE_CUBE_MAP, ee, !0), Pe.generateMipmap(Pe.TEXTURE_CUBE_MAP), Me && this._bindTextureDirectly(Pe.TEXTURE_CUBE_MAP, null)
      }
    });
    Pe(42991);
    let ie = !1;
    ie || (ie = !0, fe.ThinEngine.prototype.setDepthStencilTexture = function(ee, Me, Pe, Be) {
      void 0 !== ee && (Me && (this._boundUniforms[ee] = Me), Pe && Pe.depthStencilTexture ? this._setTexture(ee, Pe, !1, !0, Be) : this._setTexture(ee, null, void 0, void 0, Be))
    });
    let de = !1;
    de || (de = !0, fe.ThinEngine.prototype.createRenderTargetCubeTexture = function(ee, Me) {
      const Pe = this._createHardwareRenderTargetWrapper(!1, !0, ee),
        Be = {
          generateMipMaps: !0,
          generateDepthBuffer: !0,
          generateStencilBuffer: !1,
          type: 0,
          samplingMode: 3,
          format: 5,
          ...Me
        };
      Be.generateStencilBuffer = Be.generateDepthBuffer && Be.generateStencilBuffer, (1 !== Be.type || this._caps.textureFloatLinearFiltering) && (2 !== Be.type || this._caps.textureHalfFloatLinearFiltering) || (Be.samplingMode = 1);
      const fe = this._gl,
        Ee = new Ne.b(this, 5);
      this._bindTextureDirectly(fe.TEXTURE_CUBE_MAP, Ee, !0);
      const Fe = this._getSamplingParameters(Be.samplingMode, Be.generateMipMaps);
      1 !== Be.type || this._caps.textureFloat || (Be.type = 0, Qe.d.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), fe.texParameteri(fe.TEXTURE_CUBE_MAP, fe.TEXTURE_MAG_FILTER, Fe.mag), fe.texParameteri(fe.TEXTURE_CUBE_MAP, fe.TEXTURE_MIN_FILTER, Fe.min), fe.texParameteri(fe.TEXTURE_CUBE_MAP, fe.TEXTURE_WRAP_S, fe.CLAMP_TO_EDGE), fe.texParameteri(fe.TEXTURE_CUBE_MAP, fe.TEXTURE_WRAP_T, fe.CLAMP_TO_EDGE);
      for (let Ne = 0; Ne < 6; Ne++) fe.texImage2D(fe.TEXTURE_CUBE_MAP_POSITIVE_X + Ne, 0, this._getRGBABufferInternalSizedFormat(Be.type, Be.format), ee, ee, 0, this._getInternalFormat(Be.format), this._getWebGLTextureType(Be.type), null);
      const ge = fe.createFramebuffer();
      return this._bindUnboundFramebuffer(ge), Pe._depthStencilBuffer = this._setupFramebufferDepthAttachments(Be.generateStencilBuffer, Be.generateDepthBuffer, ee, ee), Be.generateMipMaps && fe.generateMipmap(fe.TEXTURE_CUBE_MAP), this._bindTextureDirectly(fe.TEXTURE_CUBE_MAP, null), this._bindUnboundFramebuffer(null), Pe._framebuffer = ge, Pe._generateDepthBuffer = Be.generateDepthBuffer, Pe._generateStencilBuffer = Be.generateStencilBuffer, Ee.width = ee, Ee.height = ee, Ee.isReady = !0, Ee.isCube = !0, Ee.samples = 1, Ee.generateMipMaps = Be.generateMipMaps, Ee.samplingMode = Be.samplingMode, Ee.type = Be.type, Ee.format = Be.format, this._internalTexturesCache.push(Ee), Pe.setTextures(Ee), Pe
    });
    var me = Pe(42996),
      Oe = Pe(43001);
    let Re = !1;
    Re || (Re = !0, fe.ThinEngine.prototype.createPrefilteredCubeTexture = function(ee, Me, Be, fe) {
      let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
        Fe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
        ge = arguments.length > 6 ? arguments[6] : void 0,
        Ue = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Ke = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        ke = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
      return this.createCubeTexture(ee, Me, null, !1, (async ee => {
        if (!ee) return void(Ee && Ee(null));
        const Fe = ee.texture;
        if (Ke ? ee.info.sphericalPolynomial && (Fe._sphericalPolynomial = ee.info.sphericalPolynomial) : Fe._sphericalPolynomial = Fe._sphericalPolynomial ?? new me.h, Fe._source = 9, this.getCaps().textureLOD) return void(Ee && Ee(Fe));
        const ge = this._gl,
          Ue = ee.width;
        if (!Ue) return;
        const {
          DDSTools: ke
        } = await Pe.e(640).then((() => Pe(55431))), ie = [];
        for (let Pe = 0; Pe < 3; Pe++) {
          const Ee = 1 - Pe / 2,
            Ke = fe,
            de = Math.log2(Ue) * Be + fe,
            me = Ke + (de - Ke) * Ee,
            Re = Math.round(Math.min(Math.max(me, 0), de)),
            ue = new Ne.b(this, 2);
          if (ue.type = Fe.type, ue.format = Fe.format, ue.width = Math.pow(2, Math.max(Math.log2(Ue) - Re, 0)), ue.height = ue.width, ue.isCube = !0, ue._cachedWrapU = 0, ue._cachedWrapV = 0, this._bindTextureDirectly(ge.TEXTURE_CUBE_MAP, ue, !0), ue.samplingMode = 2, ge.texParameteri(ge.TEXTURE_CUBE_MAP, ge.TEXTURE_MAG_FILTER, ge.LINEAR), ge.texParameteri(ge.TEXTURE_CUBE_MAP, ge.TEXTURE_MIN_FILTER, ge.LINEAR), ge.texParameteri(ge.TEXTURE_CUBE_MAP, ge.TEXTURE_WRAP_S, ge.CLAMP_TO_EDGE), ge.texParameteri(ge.TEXTURE_CUBE_MAP, ge.TEXTURE_WRAP_T, ge.CLAMP_TO_EDGE), ee.isDDS) {
            const Me = ee.info,
              Pe = ee.data;
            this._unpackFlipY(Me.isCompressed), ke.UploadDDSLevels(this, ue, Pe, Me, !0, 6, Re)
          } else Qe.d.Warn("DDS is the only prefiltered cube map supported so far.");
          this._bindTextureDirectly(ge.TEXTURE_CUBE_MAP, null);
          const Ze = new Oe.b(Me);
          Ze._isCube = !0, Ze._texture = ue, ue.isReady = !0, ie.push(Ze)
        }
        Fe._lodTextureHigh = ie[2], Fe._lodTextureMid = ie[1], Fe._lodTextureLow = ie[0], Ee && Ee(Fe)
      }), Fe, ge, Ue, Ke, Be, fe, null, void 0, !1, ke)
    });
    var ue = Pe(42937);
    let Ze = !1;
    Ze || (Ze = !0, fe.ThinEngine.prototype.createUniformBuffer = function(ee, Me) {
      const Pe = this._gl.createBuffer();
      if (!Pe) throw new Error("Unable to create uniform buffer");
      const Be = new ue.c(Pe);
      return this.bindUniformBuffer(Be), ee instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ee, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ee), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), Be.references = 1, Be
    }, fe.ThinEngine.prototype.createDynamicUniformBuffer = function(ee, Me) {
      const Pe = this._gl.createBuffer();
      if (!Pe) throw new Error("Unable to create dynamic uniform buffer");
      const Be = new ue.c(Pe);
      return this.bindUniformBuffer(Be), ee instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, ee, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(ee), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), Be.references = 1, Be
    }, fe.ThinEngine.prototype.updateUniformBuffer = function(ee, Me, Pe, Be) {
      this.bindUniformBuffer(ee), void 0 === Pe && (Pe = 0), void 0 === Be ? Me instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, Pe, Me) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, Pe, new Float32Array(Me)) : Me instanceof Float32Array ? this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, Me.subarray(Pe, Pe + Be)) : this._gl.bufferSubData(this._gl.UNIFORM_BUFFER, 0, new Float32Array(Me).subarray(Pe, Pe + Be)), this.bindUniformBuffer(null)
    }, fe.ThinEngine.prototype.bindUniformBuffer = function(ee) {
      this._gl.bindBuffer(this._gl.UNIFORM_BUFFER, ee ? ee.underlyingResource : null)
    }, fe.ThinEngine.prototype.bindUniformBufferBase = function(ee, Me, Pe) {
      this._gl.bindBufferBase(this._gl.UNIFORM_BUFFER, Me, ee ? ee.underlyingResource : null)
    }, fe.ThinEngine.prototype.bindUniformBlock = function(ee, Me, Pe) {
      const Be = ee.program,
        fe = this._gl.getUniformBlockIndex(Be, Me);
      4294967295 !== fe && this._gl.uniformBlockBinding(Be, fe, Pe)
    });
    var Se = Pe(42879),
      re = Pe(42912);
    let Ie = !1;
    Ie || (Ie = !0, re.b.prototype.displayLoadingUI = function() {
      if (!(0, Se.i)()) return;
      const ee = this.loadingScreen;
      ee && ee.displayLoadingUI()
    }, re.b.prototype.hideLoadingUI = function() {
      if (!(0, Se.i)()) return;
      const ee = this._loadingScreen;
      ee && ee.hideLoadingUI()
    }, Object.defineProperty(re.b.prototype, "loadingScreen", {
      get: function() {
        return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = re.b.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
      },
      set: function(ee) {
        this._loadingScreen = ee
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(re.b.prototype, "loadingUIText", {
      set: function(ee) {
        this.loadingScreen.loadingUIText = ee
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(re.b.prototype, "loadingUIBackgroundColor", {
      set: function(ee) {
        this.loadingScreen.loadingUIBackgroundColor = ee
      },
      enumerable: !0,
      configurable: !0
    })), (0, Pe(42962).b)();
    let De = !1;
    De || (De = !0, re.b.prototype.getInputElement = function() {
      return this._renderingCanvas
    }, re.b.prototype.getDepthFunction = function() {
      return this._depthCullingState.depthFunc
    }, re.b.prototype.setDepthFunction = function(ee) {
      this._depthCullingState.depthFunc = ee
    }, re.b.prototype.setDepthFunctionToGreater = function() {
      this.setDepthFunction(516)
    }, re.b.prototype.setDepthFunctionToGreaterOrEqual = function() {
      this.setDepthFunction(518)
    }, re.b.prototype.setDepthFunctionToLess = function() {
      this.setDepthFunction(513)
    }, re.b.prototype.setDepthFunctionToLessOrEqual = function() {
      this.setDepthFunction(515)
    }, re.b.prototype.getDepthWrite = function() {
      return this._depthCullingState.depthMask
    }, re.b.prototype.setDepthWrite = function(ee) {
      this._depthCullingState.depthMask = ee
    }, re.b.prototype.setAlphaConstants = function(ee, Me, Pe, Be) {
      this._alphaState.setAlphaBlendConstants(ee, Me, Pe, Be)
    }, re.b.prototype.getAlphaMode = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaMode[ee]
    }, re.b.prototype.getAlphaEquation = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return this._alphaEquation[ee]
    });
    let be = !1;
    be || (be = !0, re.b.prototype.getStencilBuffer = function() {
      return this._stencilState.stencilTest
    }, re.b.prototype.setStencilBuffer = function(ee) {
      this._stencilState.stencilTest = ee
    }, re.b.prototype.getStencilMask = function() {
      return this._stencilState.stencilMask
    }, re.b.prototype.setStencilMask = function(ee) {
      this._stencilState.stencilMask = ee
    }, re.b.prototype.getStencilFunction = function() {
      return this._stencilState.stencilFunc
    }, re.b.prototype.getStencilBackFunction = function() {
      return this._stencilState.stencilBackFunc
    }, re.b.prototype.getStencilFunctionReference = function() {
      return this._stencilState.stencilFuncRef
    }, re.b.prototype.getStencilFunctionMask = function() {
      return this._stencilState.stencilFuncMask
    }, re.b.prototype.setStencilFunction = function(ee) {
      this._stencilState.stencilFunc = ee
    }, re.b.prototype.setStencilBackFunction = function(ee) {
      this._stencilState.stencilBackFunc = ee
    }, re.b.prototype.setStencilFunctionReference = function(ee) {
      this._stencilState.stencilFuncRef = ee
    }, re.b.prototype.setStencilFunctionMask = function(ee) {
      this._stencilState.stencilFuncMask = ee
    }, re.b.prototype.getStencilOperationFail = function() {
      return this._stencilState.stencilOpStencilFail
    }, re.b.prototype.getStencilBackOperationFail = function() {
      return this._stencilState.stencilBackOpStencilFail
    }, re.b.prototype.getStencilOperationDepthFail = function() {
      return this._stencilState.stencilOpDepthFail
    }, re.b.prototype.getStencilBackOperationDepthFail = function() {
      return this._stencilState.stencilBackOpDepthFail
    }, re.b.prototype.getStencilOperationPass = function() {
      return this._stencilState.stencilOpStencilDepthPass
    }, re.b.prototype.getStencilBackOperationPass = function() {
      return this._stencilState.stencilBackOpStencilDepthPass
    }, re.b.prototype.setStencilOperationFail = function(ee) {
      this._stencilState.stencilOpStencilFail = ee
    }, re.b.prototype.setStencilBackOperationFail = function(ee) {
      this._stencilState.stencilBackOpStencilFail = ee
    }, re.b.prototype.setStencilOperationDepthFail = function(ee) {
      this._stencilState.stencilOpDepthFail = ee
    }, re.b.prototype.setStencilBackOperationDepthFail = function(ee) {
      this._stencilState.stencilBackOpDepthFail = ee
    }, re.b.prototype.setStencilOperationPass = function(ee) {
      this._stencilState.stencilOpStencilDepthPass = ee
    }, re.b.prototype.setStencilBackOperationPass = function(ee) {
      this._stencilState.stencilBackOpStencilDepthPass = ee
    }, re.b.prototype.cacheStencilState = function() {
      this._cachedStencilBuffer = this.getStencilBuffer(), this._cachedStencilFunction = this.getStencilFunction(), this._cachedStencilMask = this.getStencilMask(), this._cachedStencilOperationPass = this.getStencilOperationPass(), this._cachedStencilOperationFail = this.getStencilOperationFail(), this._cachedStencilOperationDepthFail = this.getStencilOperationDepthFail(), this._cachedStencilReference = this.getStencilFunctionReference()
    }, re.b.prototype.restoreStencilState = function() {
      this.setStencilFunction(this._cachedStencilFunction), this.setStencilMask(this._cachedStencilMask), this.setStencilBuffer(this._cachedStencilBuffer), this.setStencilOperationPass(this._cachedStencilOperationPass), this.setStencilOperationFail(this._cachedStencilOperationFail), this.setStencilOperationDepthFail(this._cachedStencilOperationDepthFail), this.setStencilFunctionReference(this._cachedStencilReference)
    });
    Pe(43040);
    let ve = !1;
    ve || (ve = !0, re.b.prototype.createDepthStencilTexture = function(ee, Me, Pe) {
      if (Me.isCube) {
        const Pe = ee.width || ee;
        return this._createDepthStencilCubeTexture(Pe, Me)
      }
      return this._createDepthStencilTexture(ee, Me, Pe)
    });
    Pe(43047), Pe(43085);
    let ne = !1;
    ne || (ne = !0, fe.ThinEngine.prototype.enableScissor = function(ee, Me, Pe, Be) {
      const fe = this._gl;
      fe.enable(fe.SCISSOR_TEST), fe.scissor(ee, Me, Pe, Be)
    }, fe.ThinEngine.prototype.disableScissor = function() {
      const ee = this._gl;
      ee.disable(ee.SCISSOR_TEST)
    })
  },
  42849: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => re
    });
    var Be = Pe(42853),
      fe = Pe(39574),
      Ee = Pe(42864),
      Ne = Pe(42920);
    class Qe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
        this._enabled = !0, this._rollingFrameTime = new Fe(ee)
      }
      sampleFrame() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ne.d.Now;
        if (this._enabled) {
          if (null != this._lastFrameTimeMs) {
            const Me = ee - this._lastFrameTimeMs;
            this._rollingFrameTime.add(Me)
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
    class Fe {
      constructor(ee) {
        this._samples = new Array(ee), this.reset()
      }
      add(ee) {
        let Me;
        if (this.isSaturated()) {
          const ee = this._samples[this._pos];
          Me = ee - this.average, this.average -= Me / (this._sampleCount - 1), this._m2 -= Me * (ee - this.average)
        } else this._sampleCount++;
        Me = ee - this.average, this.average += Me / this._sampleCount, this._m2 += Me * (ee - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ee, this._pos++, this._pos %= this._samples.length
      }
      history(ee) {
        if (ee >= this._sampleCount || ee >= this._samples.length) return 0;
        const Me = this._wrapPosition(this._pos - 1);
        return this._samples[this._wrapPosition(Me - ee)]
      }
      isSaturated() {
        return this._sampleCount >= this._samples.length
      }
      reset() {
        this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
      }
      _wrapPosition(ee) {
        const Me = this._samples.length;
        return (ee % Me + Me) % Me
      }
    }
    var ge = Pe(42937),
      Ue = Pe(41287),
      Ke = Pe(42947),
      ke = Pe(42912),
      ie = Pe(42879);

    function de(ee) {
      const Me = function(ee) {
        if (!(0, ie.f)() || !document.body) return null;
        const Me = document.createElement("span");
        Me.textContent = "Hg", Me.style.font = ee;
        const Pe = document.createElement("div");
        Pe.style.display = "inline-block", Pe.style.width = "1px", Pe.style.height = "0px", Pe.style.verticalAlign = "bottom";
        const Be = document.createElement("div");
        let fe, Ee;
        Be.style.whiteSpace = "nowrap", Be.appendChild(Me), Be.appendChild(Pe), document.body.appendChild(Be);
        try {
          Ee = Pe.getBoundingClientRect().top - Me.getBoundingClientRect().top, Pe.style.verticalAlign = "baseline", fe = Pe.getBoundingClientRect().top - Me.getBoundingClientRect().top
        } finally {
          document.body.removeChild(Be)
        }
        const Ne = {
          ascent: fe,
          height: Ee,
          descent: Ee - fe
        };
        return me(Ne) ? Ne : null
      }(ee);
      if (Me) return Me;
      const Pe = function(ee) {
        let Me = null;
        try {
          "undefined" !== typeof OffscreenCanvas ? Me = new OffscreenCanvas(64, 64) : (0, ie.f)() && "function" === typeof document.createElement && (Me = document.createElement("canvas"), Me.width = 64, Me.height = 64);
          const Pe = Me?.getContext("2d");
          if (!Pe) return null;
          Pe.font = ee;
          const Be = Pe.measureText("Hg"),
            fe = Number(Be.actualBoundingBoxAscent ?? Be.fontBoundingBoxAscent),
            Ee = Number(Be.actualBoundingBoxDescent ?? Be.fontBoundingBoxDescent),
            Ne = {
              ascent: fe,
              height: fe + Ee,
              descent: Ee
            };
          return me(Ne) ? Ne : null
        } catch {
          return null
        } finally {
          const ee = Me;
          "function" === typeof ee?.dispose && ee.dispose()
        }
      }(ee);
      return Pe || function(ee) {
        const Me = Math.max(1, function(ee) {
            const Me = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(ee || ""));
            return Me ? Number(Me[1]) : 16
          }(ee)),
          Pe = .8 * Me,
          Be = .2 * Me;
        return {
          ascent: Pe,
          height: Pe + Be,
          descent: Be
        }
      }(ee)
    }

    function me(ee) {
      return Number.isFinite(ee.ascent) && Number.isFinite(ee.height) && Number.isFinite(ee.descent) && ee.height > 0
    }

    function Oe(ee) {
      if (ee.requestPointerLock) {
        const Me = ee.requestPointerLock();
        Me instanceof Promise ? Me.then((() => {
          ee.focus()
        })).catch((() => {})) : ee.focus()
      }
    }
    var Re = Pe(42955),
      ue = Pe(42909),
      Ze = Pe(42962),
      Se = Pe(42970);
    class re extends Ee.ThinEngine {
      static get NpmPackage() {
        return ke.b.NpmPackage
      }
      static get Version() {
        return ke.b.Version
      }
      static get Instances() {
        return fe.c.Instances
      }
      static get LastCreatedEngine() {
        return fe.c.LastCreatedEngine
      }
      static get LastCreatedScene() {
        return fe.c.LastCreatedScene
      }
      static DefaultLoadingScreenFactory(ee) {
        return ke.b.DefaultLoadingScreenFactory(ee)
      }
      get _supportsHardwareTextureRescaling() {
        return !!re._RescalePostProcessFactory
      }
      _measureFps() {
        this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
      }
      get performanceMonitor() {
        return this._performanceMonitor
      }
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        (0, Ze.b)(), (0, Se.e)(), super(ee, Me, Pe, Be), this._performanceMonitor = new Qe, this._drawCalls = new Re.b, ee && (this._features.supportRenderPasses = !0)
      }
      _initGLContext() {
        super._initGLContext(), this._rescalePostProcess = null
      }
      _sharedInit(ee) {
        super._sharedInit(ee),
          function(ee, Me, Pe) {
            ee._onCanvasFocus = () => {
              ee.onCanvasFocusObservable.notifyObservers(ee)
            }, ee._onCanvasBlur = () => {
              ee.onCanvasBlurObservable.notifyObservers(ee)
            }, ee._onCanvasContextMenu = Me => {
              ee.disableContextMenu && Me.preventDefault()
            }, Me.addEventListener("focus", ee._onCanvasFocus), Me.addEventListener("blur", ee._onCanvasBlur), Me.addEventListener("contextmenu", ee._onCanvasContextMenu), ee._onBlur = () => {
              ee.disablePerformanceMonitorInBackground && ee.performanceMonitor.disable(), ee._windowIsBackground = !0
            }, ee._onFocus = () => {
              ee.disablePerformanceMonitorInBackground && ee.performanceMonitor.enable(), ee._windowIsBackground = !1
            }, ee._onCanvasPointerOut = Pe => {
              document.elementFromPoint(Pe.clientX, Pe.clientY) !== Me && ee.onCanvasPointerOutObservable.notifyObservers(Pe)
            };
            const Be = ee.getHostWindow();
            Be && "function" === typeof Be.addEventListener && (Be.addEventListener("blur", ee._onBlur), Be.addEventListener("focus", ee._onFocus)), Me.addEventListener("pointerout", ee._onCanvasPointerOut), Pe.doNotHandleTouchAction || function(ee) {
              ee && ee.setAttribute && (ee.setAttribute("touch-action", "none"), ee.style.touchAction = "none", ee.style.webkitTapHighlightColor = "transparent")
            }(Me), !ke.b.audioEngine && Pe.audioEngine && ke.b.AudioEngineFactory && (ke.b.audioEngine = ke.b.AudioEngineFactory(ee.getRenderingCanvas(), ee.getAudioContext(), ee.getAudioDestination())), (0, ie.f)() && (ee._onFullscreenChange = () => {
              ee.isFullscreen = !!document.fullscreenElement, ee.isFullscreen && ee._pointerLockRequested && Me && Oe(Me)
            }, document.addEventListener("fullscreenchange", ee._onFullscreenChange, !1), document.addEventListener("webkitfullscreenchange", ee._onFullscreenChange, !1), ee._onPointerLockChange = () => {
              ee.isPointerLock = document.pointerLockElement === Me
            }, document.addEventListener("pointerlockchange", ee._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ee._onPointerLockChange, !1)), ee.enableOfflineSupport = void 0 !== ke.b.OfflineProviderFactory, ee._deterministicLockstep = !!Pe.deterministicLockstep, ee._lockstepMaxSteps = Pe.lockstepMaxSteps || 0, ee._timeStep = Pe.timeStep || 1 / 60
          }(this, ee, this._creationOptions)
      }
      resizeImageBitmap(ee, Me, Pe) {
        return function(ee, Me, Pe, Be) {
          const fe = ee.createCanvas(Pe, Be).getContext("2d");
          if (!fe) throw new Error("Unable to get 2d context for resizeImageBitmap");
          return fe.drawImage(Me, 0, 0), fe.getImageData(0, 0, Pe, Be).data
        }(this, ee, Me, Pe)
      }
      async _createImageBitmapFromSource(ee, Me) {
        return await async function(ee, Me, Pe) {
          return await new Promise(((Be, fe) => {
            const Ee = new Image;
            Ee.onload = () => {
              Ee.decode().then((() => {
                ee.createImageBitmap(Ee, Pe).then((ee => {
                  Be(ee)
                }))
              }))
            }, Ee.onerror = () => {
              fe(`Error loading image ${Ee.src}`)
            }, Ee.src = Me
          }))
        }(this, ee, Me)
      }
      switchFullscreen(ee) {
        this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(ee)
      }
      enterFullscreen(ee) {
        this.isFullscreen || (this._pointerLockRequested = ee, this._renderingCanvas && function(ee) {
          const Me = ee.requestFullscreen || ee.webkitRequestFullscreen;
          Me && Me.call(ee)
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
      setDirectViewport(ee, Me, Pe, Be) {
        const fe = this._cachedViewport;
        return this._cachedViewport = null, this._viewport(ee, Me, Pe, Be), fe
      }
      scissorClear(ee, Me, Pe, Be, fe) {
        this.enableScissor(ee, Me, Pe, Be), this.clear(fe, !0, !0, !0), this.disableScissor()
      }
      getVertexShaderSource(ee) {
        const Me = this._gl.getAttachedShaders(ee);
        return Me ? this._gl.getShaderSource(Me[0]) : null
      }
      getFragmentShaderSource(ee) {
        const Me = this._gl.getAttachedShaders(ee);
        return Me ? this._gl.getShaderSource(Me[1]) : null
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
        return de(ee)
      }
      enterPointerlock() {
        this._renderingCanvas && Oe(this._renderingCanvas)
      }
      exitPointerlock() {
        document.exitPointerLock && document.exitPointerLock()
      }
      mJ() {
        this._measureFps(), super.mJ()
      }
      _deletePipelineContext(ee) {
        const Me = ee;
        Me && Me.program && Me.transformFeedback && (this.deleteTransformFeedback(Me.transformFeedback), Me.transformFeedback = null), super._deletePipelineContext(ee)
      }
      createShaderProgram(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        fe = fe || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
        const Ne = super.createShaderProgram(ee, Me, Pe, Be, fe, Ee);
        return this.onAfterShaderCompilationObservable.notifyObservers(this), Ne
      }
      _createShaderProgram(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ee = Be.createProgram();
        if (ee.program = Ee, !Ee) throw new Error("Unable to create program");
        if (Be.attachShader(Ee, Me), Be.attachShader(Ee, Pe), this.Sm > 1 && fe) {
          const Me = this.createTransformFeedback();
          this.bindTransformFeedback(Me), this.setTranformFeedbackVaryings(Ee, fe), ee.transformFeedback = Me
        }
        return Be.linkProgram(Ee), this.Sm > 1 && fe && this.bindTransformFeedback(null), ee.context = Be, ee.vertexShader = Me, ee.fragmentShader = Pe, ee.isParallelCompiled || this._finalizePipelineContext(ee), Ee
      }
      _releaseTexture(ee) {
        super._releaseTexture(ee)
      }
      _releaseRenderTargetWrapper(ee) {
        super._releaseRenderTargetWrapper(ee);
        for (const Me of this.scenes) {
          for (const Pe of Me.postProcesses) Pe._outputTexture === ee && (Pe._outputTexture = null);
          for (const Pe of Me.cameras)
            for (const Me of Pe._postProcesses) Me && Me._outputTexture === ee && (Me._outputTexture = null)
        }
      }
      _rescaleTexture(ee, Me, Pe, Be, fe) {
        this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDGE), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_T, this._gl.CLAMP_TO_EDGE);
        const Ee = this.createRenderTargetTexture({
          width: Me.width,
          height: Me.height
        }, {
          generateMipMaps: !1,
          type: 0,
          samplingMode: 2,
          generateDepthBuffer: !1,
          generateStencilBuffer: !1
        });
        if (!this._rescalePostProcess && re._RescalePostProcessFactory && (this._rescalePostProcess = re._RescalePostProcessFactory(this)), this._rescalePostProcess) {
          this._rescalePostProcess.externalTextureSamplerBinding = !0;
          const Ne = () => {
              this._rescalePostProcess.onApply = function(Me) {
                Me._bindTexture("textureSampler", ee)
              };
              let Ne = Pe;
              Ne || (Ne = this.scenes[this.scenes.length - 1]), Ne.postProcessManager.directRender([this._rescalePostProcess], Ee, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, Me, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, Be, 0, 0, Me.width, Me.height, 0), this.unBindFramebuffer(Ee), Ee.dispose(), fe && fe()
            },
            Qe = this._rescalePostProcess.getEffect();
          Qe ? Qe.executeWhenCompiled(Ne) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((ee => {
            ee.executeWhenCompiled(Ne)
          }))
        }
      }
      wrapWebGLTexture(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
          fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        const Ne = new Ke.b(ee, this._gl),
          Qe = new Be.b(this, 15, !0);
        return Qe._hardwareTexture = Ne, Qe.baseWidth = fe, Qe.baseHeight = Ee, Qe.width = fe, Qe.height = Ee, Qe.isReady = !0, Qe.useMipMaps = Me, this.updateTextureSamplingMode(Pe, Qe), Qe
      }
      updateWrappedWebGLTexture(ee, Me) {
        if (15 !== ee.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
        for (const Be of this._renderTargetWrapperCache)
          if (Be.textures?.includes(ee)) {
            if (Be.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
            if (Be._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
          } ee._hardwareTexture = new Ke.b(Me, this._gl), ee.isReady = !0, ee._cachedCoordinatesMode = null, ee._cachedWrapU = null, ee._cachedWrapV = null, ee._cachedWrapR = null, ee._cachedAnisotropicFilteringLevel = null;
        for (const Be in this._boundTexturesCache) this._boundTexturesCache[Be] === ee && (this._boundTexturesCache[Be] = null);
        this.updateTextureSamplingMode(ee.samplingMode, ee);
        const Pe = this._gl;
        for (const Be of this._renderTargetWrapperCache) {
          if (Be.texture !== ee) continue;
          const fe = Be,
            Ee = Be.samples,
            Ne = Ee > 1;
          fe._framebuffer && Pe.deleteFramebuffer(fe._framebuffer), !Ne && fe._depthStencilBuffer && (Pe.deleteRenderbuffer(fe._depthStencilBuffer), fe._depthStencilBuffer = null);
          const Qe = this._currentFramebuffer,
            Fe = Pe.createFramebuffer();
          this._bindUnboundFramebuffer(Fe), Pe.framebufferTexture2D(Pe.FRAMEBUFFER, Pe.COLOR_ATTACHMENT0, Pe.TEXTURE_2D, Me, 0), Ne || (fe._depthStencilBuffer = this._setupFramebufferDepthAttachments(Be._generateStencilBuffer, Be._generateDepthBuffer, Be.width, Be.height)), this._bindUnboundFramebuffer(Qe), fe._framebuffer = Fe, Ne && (Be._samples = 1, this.updateRenderTargetTextureSampleCount(fe, Ee))
        }
      }
      _uploadImageToTexture(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const fe = this._gl,
          Ee = this._getWebGLTextureType(ee.type),
          Ne = this._getInternalFormat(ee.format),
          Qe = this._getRGBABufferInternalSizedFormat(ee.type, Ne),
          Fe = ee.isCube ? fe.TEXTURE_CUBE_MAP : fe.TEXTURE_2D;
        this._bindTextureDirectly(Fe, ee, !0), this._unpackFlipY(ee.invertY);
        let ge = fe.TEXTURE_2D;
        ee.isCube && (ge = fe.TEXTURE_CUBE_MAP_POSITIVE_X + Pe), fe.texImage2D(ge, Be, Qe, Ne, Ee, Me), this._bindTextureDirectly(Fe, null, !0)
      }
      updateTextureComparisonFunction(ee, Me) {
        if (1 === this.Sm) return void Ue.d.Error("WebGL 1 does not support texture comparison.");
        const Pe = this._gl;
        ee.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ee, !0), 0 === Me ? (Pe.texParameteri(Pe.TEXTURE_CUBE_MAP, Pe.TEXTURE_COMPARE_FUNC, 515), Pe.texParameteri(Pe.TEXTURE_CUBE_MAP, Pe.TEXTURE_COMPARE_MODE, Pe.NONE)) : (Pe.texParameteri(Pe.TEXTURE_CUBE_MAP, Pe.TEXTURE_COMPARE_FUNC, Me), Pe.texParameteri(Pe.TEXTURE_CUBE_MAP, Pe.TEXTURE_COMPARE_MODE, Pe.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)) : (this._bindTextureDirectly(this._gl.TEXTURE_2D, ee, !0), 0 === Me ? (Pe.texParameteri(Pe.TEXTURE_2D, Pe.TEXTURE_COMPARE_FUNC, 515), Pe.texParameteri(Pe.TEXTURE_2D, Pe.TEXTURE_COMPARE_MODE, Pe.NONE)) : (Pe.texParameteri(Pe.TEXTURE_2D, Pe.TEXTURE_COMPARE_FUNC, Me), Pe.texParameteri(Pe.TEXTURE_2D, Pe.TEXTURE_COMPARE_MODE, Pe.COMPARE_REF_TO_TEXTURE)), this._bindTextureDirectly(this._gl.TEXTURE_2D, null)), ee._comparisonFunction = Me
      }
      createInstancesBuffer(ee) {
        const Me = this._gl.createBuffer();
        if (!Me) throw new Error("Unable to create instance buffer");
        const Pe = new ge.c(Me);
        return Pe.TK = ee, this.bindArrayBuffer(Pe), this._gl.bufferData(this._gl.ARRAY_BUFFER, ee, this._gl.DYNAMIC_DRAW), Pe.references = 1, Pe
      }
      deleteInstancesBuffer(ee) {
        this._gl.deleteBuffer(ee)
      }
      async _clientWaitAsync(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
        const Be = this._gl;
        return await new Promise(((fe, Ee) => {
          (0, ue.i)((() => {
            const Pe = Be.clientWaitSync(ee, Me, 0);
            if (Pe == Be.WAIT_FAILED) throw new Error("clientWaitSync failed");
            return Pe != Be.TIMEOUT_EXPIRED
          }), fe, Ee, Pe)
        }))
      }
      _readPixelsAsync(ee, Me, Pe, Be, fe, Ee, Ne) {
        if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
        const Qe = this._gl,
          Fe = Qe.createBuffer();
        Qe.bindBuffer(Qe.PIXEL_PACK_BUFFER, Fe), Qe.bufferData(Qe.PIXEL_PACK_BUFFER, Ne.byteLength, Qe.STREAM_READ), Qe.readPixels(ee, Me, Pe, Be, fe, Ee, 0), Qe.bindBuffer(Qe.PIXEL_PACK_BUFFER, null);
        const ge = Qe.fenceSync(Qe.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return ge ? (Qe.flush(), this._clientWaitAsync(ge, 0, 10).then((() => (Qe.deleteSync(ge), Qe.bindBuffer(Qe.PIXEL_PACK_BUFFER, Fe), Qe.getBufferSubData(Qe.PIXEL_PACK_BUFFER, 0, Ne), Qe.bindBuffer(Qe.PIXEL_PACK_BUFFER, null), Qe.deleteBuffer(Fe), Ne)))) : null
      }
      dispose() {
        this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
          function(ee, Me) {
            1 === fe.c.Instances.length && ke.b.audioEngine && (ke.b.audioEngine.dispose(), ke.b.audioEngine = null);
            const Pe = ee.getHostWindow();
            Pe && "function" === typeof Pe.removeEventListener && (Pe.removeEventListener("blur", ee._onBlur), Pe.removeEventListener("focus", ee._onFocus)), Me && (Me.removeEventListener("focus", ee._onCanvasFocus), Me.removeEventListener("blur", ee._onCanvasBlur), Me.removeEventListener("pointerout", ee._onCanvasPointerOut), Me.removeEventListener("contextmenu", ee._onCanvasContextMenu)), (0, ie.f)() && (document.removeEventListener("fullscreenchange", ee._onFullscreenChange), document.removeEventListener("mozfullscreenchange", ee._onFullscreenChange), document.removeEventListener("webkitfullscreenchange", ee._onFullscreenChange), document.removeEventListener("msfullscreenchange", ee._onFullscreenChange), document.removeEventListener("pointerlockchange", ee._onPointerLockChange), document.removeEventListener("mspointerlockchange", ee._onPointerLockChange), document.removeEventListener("mozpointerlockchange", ee._onPointerLockChange), document.removeEventListener("webkitpointerlockchange", ee._onPointerLockChange))
          }(this, this._renderingCanvas), super.dispose()
      }
    }
    re.ALPHA_DISABLE = 0, re.ALPHA_ADD = 1, re.ALPHA_COMBINE = 2, re.ALPHA_SUBTRACT = 3, re.ALPHA_MULTIPLY = 4, re.ALPHA_MAXIMIZED = 5, re.ALPHA_ONEONE = 6, re.ALPHA_PREMULTIPLIED = 7, re.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, re.ALPHA_INTERPOLATE = 9, re.ALPHA_SCREENMODE = 10, re.DELAYLOADSTATE_NONE = 0, re.DELAYLOADSTATE_LOADED = 1, re.DELAYLOADSTATE_LOADING = 2, re.DELAYLOADSTATE_NOTLOADED = 4, re.NEVER = 512, re.ALWAYS = 519, re.LESS = 513, re.EQUAL = 514, re.LEQUAL = 515, re.GREATER = 516, re.GEQUAL = 518, re.NOTEQUAL = 517, re.KEEP = 7680, re.REPLACE = 7681, re.INCR = 7682, re.DECR = 7683, re.INVERT = 5386, re.INCR_WRAP = 34055, re.DECR_WRAP = 34056, re.TEXTURE_CLAMP_ADDRESSMODE = 0, re.TEXTURE_WRAP_ADDRESSMODE = 1, re.TEXTURE_MIRROR_ADDRESSMODE = 2, re.TEXTUREFORMAT_ALPHA = 0, re.TEXTUREFORMAT_LUMINANCE = 1, re.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, re.TEXTUREFORMAT_RGB = 4, re.TEXTUREFORMAT_RGBA = 5, re.TEXTUREFORMAT_RED = 6, re.TEXTUREFORMAT_R = 6, re.TEXTUREFORMAT_R16_UNORM = 33322, re.TEXTUREFORMAT_RG16_UNORM = 33324, re.TEXTUREFORMAT_RGB16_UNORM = 32852, re.TEXTUREFORMAT_RGBA16_UNORM = 32859, re.TEXTUREFORMAT_R16_SNORM = 36760, re.TEXTUREFORMAT_RG16_SNORM = 36761, re.TEXTUREFORMAT_RGB16_SNORM = 36762, re.TEXTUREFORMAT_RGBA16_SNORM = 36763, re.TEXTUREFORMAT_RG = 7, re.TEXTUREFORMAT_RED_INTEGER = 8, re.TEXTUREFORMAT_R_INTEGER = 8, re.TEXTUREFORMAT_RG_INTEGER = 9, re.TEXTUREFORMAT_RGB_INTEGER = 10, re.TEXTUREFORMAT_RGBA_INTEGER = 11, re.TEXTURETYPE_UNSIGNED_BYTE = 0, re.TEXTURETYPE_UNSIGNED_INT = 0, re.TEXTURETYPE_FLOAT = 1, re.TEXTURETYPE_HALF_FLOAT = 2, re.TEXTURETYPE_BYTE = 3, re.TEXTURETYPE_SHORT = 4, re.TEXTURETYPE_UNSIGNED_SHORT = 5, re.TEXTURETYPE_INT = 6, re.TEXTURETYPE_UNSIGNED_INTEGER = 7, re.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, re.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, re.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, re.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, re.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, re.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, re.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, re.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, re.TEXTURE_NEAREST_SAMPLINGMODE = 1, re.TEXTURE_BILINEAR_SAMPLINGMODE = 2, re.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, re.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, re.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, re.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, re.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, re.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, re.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, re.TEXTURE_NEAREST_LINEAR = 7, re.TEXTURE_NEAREST_NEAREST = 1, re.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, re.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, re.TEXTURE_LINEAR_LINEAR = 2, re.TEXTURE_LINEAR_NEAREST = 12, re.TEXTURE_EXPLICIT_MODE = 0, re.TEXTURE_SPHERICAL_MODE = 1, re.TEXTURE_PLANAR_MODE = 2, re.TEXTURE_CUBIC_MODE = 3, re.TEXTURE_PROJECTION_MODE = 4, re.TEXTURE_SKYBOX_MODE = 5, re.TEXTURE_INVCUBIC_MODE = 6, re.TEXTURE_EQUIRECTANGULAR_MODE = 7, re.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, re.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, re.SCALEMODE_FLOOR = 1, re.SCALEMODE_NEAREST = 2, re.SCALEMODE_CEILING = 3
  },
  42993: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    var Be = Pe(42952);
    class fe {
      get depthStencilTexture() {
        return this._depthStencilTexture
      }
      setDepthStencilTexture(ee) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ee, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, ee && (this._generateDepthBuffer = !0, this._generateStencilBuffer = this._depthStencilTextureWithStencil = (0, Be.e)(ee.format))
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
        const Me = this._textures[ee],
          Pe = this._layerIndices?.[ee] ?? 0,
          Be = this._faceIndices?.[ee] ?? 0;
        return Me.isCube ? 6 * Pe + Be : Me.is3D ? 0 : Pe
      }
      get samples() {
        return this._samples
      }
      setSamples(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.samples === ee && !Pe) return ee;
        const Be = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, ee, Me) : this._engine.updateRenderTargetTextureSampleCount(this, ee);
        return this._samples = ee, Be
      }
      resolveMSAATextures() {
        this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
      }
      generateMipMaps() {
        this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuffer(this)
      }
      constructor(ee, Me, Pe, Be, fe) {
        this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, this.resolveMSAAColors = !0, this.resolveMSAADepth = !1, this.resolveMSAAStencil = !1, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._isMulti = ee, this._isCube = Me, this._size = Pe, this._engine = Be, this._depthStencilTexture = null, this.label = fe
      }
      setTextures(ee) {
        Array.isArray(ee) ? this._textures = ee : this._textures = ee ? [ee] : null
      }
      setTexture(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._textures || (this._textures = []), this._textures[Me] !== ee && (this._textures[Me] && Pe && this._textures[Me].dispose(), this._textures[Me] = ee)
      }
      setLayerAndFaceIndices(ee, Me) {
        this._layerIndices = ee, this._faceIndices = Me
      }
      setLayerAndFaceIndex() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Me && Me >= 0 && (this._layerIndices[ee] = Me), void 0 !== Pe && Pe >= 0 && (this._faceIndices[ee] = Pe)
      }
      createDepthStencilTexture() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          Ee = arguments.length > 5 ? arguments[5] : void 0;
        return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = Pe, this._depthStencilTextureLabel = Ee, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
          bilinearFiltering: Me,
          comparisonFunction: ee,
          generateStencil: Pe,
          isCube: this._isCube,
          samples: Be,
          depthTextureFormat: fe,
          label: Ee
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
          const Me = this.textures;
          if (Me && Me.length > 0) {
            let Pe = !1,
              Be = Me.length,
              fe = -1;
            const Ee = Me[Me.length - 1]._source;
            14 !== Ee && 12 !== Ee || (Pe = !0, fe = Me[Me.length - 1].format, Be--);
            const Ne = [],
              Qe = [],
              Fe = [],
              ge = [],
              Ue = [],
              Ke = [],
              ke = [],
              ie = {};
            for (let ee = 0; ee < Be; ++ee) {
              const Pe = Me[ee];
              Ne.push(Pe.samplingMode), Qe.push(Pe.type), Fe.push(Pe.format);
              void 0 !== ie[Pe.uniqueId] ? (ge.push(-1), ke.push(0)) : (ie[Pe.uniqueId] = ee, Pe.is2DArray ? (ge.push(35866), ke.push(Pe.depth)) : Pe.isCube ? (ge.push(34067), ke.push(0)) : Pe.is3D ? (ge.push(32879), ke.push(Pe.depth)) : (ge.push(3553), ke.push(0))), this._faceIndices && Ue.push(this._faceIndices[ee] ?? 0), this._layerIndices && Ke.push(this._layerIndices[ee] ?? 0)
            }
            const de = {
                samplingModes: Ne,
                generateMipMaps: Me[0].generateMipMaps,
                generateDepthBuffer: this._generateDepthBuffer,
                generateStencilBuffer: this._generateStencilBuffer,
                generateDepthTexture: Pe,
                depthTextureFormat: fe,
                types: Qe,
                formats: Fe,
                Nge: Be,
                targetTypes: ge,
                faceIndex: Ue,
                layerIndex: Ke,
                layerCounts: ke,
                label: this.label
              },
              me = {
                width: this.width,
                height: this.height,
                depth: this.depth
              };
            ee = this._engine.createMultipleRenderTarget(me, de);
            for (let Oe = 0; Oe < Be; ++Oe) {
              if (-1 !== ge[Oe]) continue;
              const Pe = ie[Me[Oe].uniqueId];
              ee.setTexture(ee.textures[Pe], Oe)
            }
          }
        } else {
          const Me = {};
          if (Me.generateDepthBuffer = this._generateDepthBuffer, Me.generateMipMaps = this.texture?.generateMipMaps ?? !1, Me.generateStencilBuffer = this._generateStencilBuffer, Me.samplingMode = this.texture?.samplingMode, Me.type = this.texture?.type, Me.format = this.texture?.format, Me.noColorAttachment = !this._textures, Me.label = this.label, this.isCube) ee = this._engine.createRenderTargetCubeTexture(this.width, Me);
          else {
            const Pe = {
              width: this.width,
              height: this.height,
              layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
            };
            ee = this._engine.createRenderTargetTexture(Pe, Me)
          }
          ee.texture && (ee.texture.isReady = !0)
        }
        return ee
      }
      _swapRenderTargetWrapper(ee) {
        if (this._textures && ee._textures)
          for (let Me = 0; Me < this._textures.length; ++Me) this._textures[Me]._swapAndDie(ee._textures[Me], !1), ee._textures[Me].isReady = !0;
        this._depthStencilTexture && ee._depthStencilTexture && (this._depthStencilTexture._swapAndDie(ee._depthStencilTexture), ee._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
      }
      _rebuild() {
        const ee = this._cloneRenderTargetWrapper();
        if (ee) {
          if (this._depthStencilTexture) {
            const Me = this._depthStencilTexture.samplingMode,
              Pe = this._depthStencilTexture.format,
              Be = 2 === Me || 3 === Me || 11 === Me;
            ee.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, Be, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Pe, this._depthStencilTextureLabel)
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
  43435: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      static get ForceFullSceneLoadingForIncremental() {
        return Be._ForceFullSceneLoadingForIncremental
      }
      static set ForceFullSceneLoadingForIncremental(ee) {
        Be._ForceFullSceneLoadingForIncremental = ee
      }
      static get ShowLoadingScreen() {
        return Be._ShowLoadingScreen
      }
      static set ShowLoadingScreen(ee) {
        Be._ShowLoadingScreen = ee
      }
      static get loggingLevel() {
        return Be._LoggingLevel
      }
      static set loggingLevel(ee) {
        Be._LoggingLevel = ee
      }
      static get CleanBoneMatrixWeights() {
        return Be._CleanBoneMatrixWeights
      }
      static set CleanBoneMatrixWeights(ee) {
        Be._CleanBoneMatrixWeights = ee
      }
    }
    Be._ForceFullSceneLoadingForIncremental = !1, Be._ShowLoadingScreen = !0, Be._CleanBoneMatrixWeights = !1, Be._LoggingLevel = 0
  },
  43094: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(41287);
    const fe = new Map;

    function Ee(ee, Me) {
      (function(ee) {
        return fe.delete(ee)
      })(ee) && Be.d.Warn(`Extension with the name '${ee}' already exists`), fe.set(ee, Me)
    }

    function Ne(ee, Me) {
      "image/ktx" !== Me && "image/ktx2" !== Me || (ee = ".ktx"), fe.has(ee) || (ee.endsWith(".ies") && Ee(".ies", (async () => await Pe.e(643).then((() => Pe(55441))).then((ee => new ee._IESTextureLoader)))), ee.endsWith(".dds") && Ee(".dds", (async () => await Pe.e(641).then((() => Pe(55448))).then((ee => new ee._DDSTextureLoader)))), ee.endsWith(".basis") && Ee(".basis", (async () => await Pe.e(644).then((() => Pe(55453))).then((ee => new ee._BasisTextureLoader)))), ee.endsWith(".env") && Ee(".env", (async () => await Promise.all([Pe.e(645), Pe.e(642)]).then((() => Pe(55458))).then((ee => new ee._ENVTextureLoader)))), ee.endsWith(".hdr") && Ee(".hdr", (async () => await Pe.e(646).then((() => Pe(55507))).then((ee => new ee._HDRTextureLoader)))), (ee.endsWith(".ktx") || ee.endsWith(".ktx2")) && (Ee(".ktx", (async () => await Pe.e(647).then((() => Pe(55514))).then((ee => new ee._KTXTextureLoader)))), Ee(".ktx2", (async () => await Pe.e(647).then((() => Pe(55514))).then((ee => new ee._KTXTextureLoader))))), ee.endsWith(".tga") && Ee(".tga", (async () => await Pe.e(648).then((() => Pe(55525))).then((ee => new ee._TGATextureLoader)))), ee.endsWith(".exr") && Ee(".exr", (async () => await Pe.e(649).then((() => Pe(55530))).then((ee => new ee._ExrTextureLoader)))));
      const Be = fe.get(ee);
      return Be ? Promise.resolve(Be(Me)) : null
    }
  },
  43456: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      d: () => ge
    });
    var Be = Pe(43297),
      fe = Pe(43034),
      Ee = Pe(39593);
    class Ne extends Be.b {
      get fPe() {
        return this._subMaterials
      }
      set fPe(ee) {
        this._subMaterials = ee, this._hookArray(ee)
      }
      getChildren() {
        return this.fPe
      }
      constructor(ee, Me) {
        super(ee, Me, !0), this._waitingSubMaterialsUniqueIds = [], this.oW().addMultiMaterial(this), this.fPe = [], this._storeEffectOnSubMeshes = !0
      }
      _hookArray(ee) {
        var Me = this;
        const Pe = ee.push;
        ee.push = function() {
          for (var Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
          const Ne = Pe.apply(ee, fe);
          return Me._markAllSubMeshesAsTexturesDirty(), Ne
        };
        const Be = ee.splice;
        ee.splice = (Me, Pe) => {
          const fe = Be.call(ee, Me, Pe ?? ee.length);
          return this._markAllSubMeshesAsTexturesDirty(), fe
        }
      }
      getSubMaterial(ee) {
        return ee < 0 || ee >= this.fPe.length ? this.oW().defaultMaterial : this.fPe[ee]
      }
      getActiveTextures() {
        return super.getActiveTextures().concat(...this.fPe.map((ee => ee ? ee.getActiveTextures() : [])))
      }
      hasTexture(ee) {
        if (super.hasTexture(ee)) return !0;
        for (let Me = 0; Me < this.fPe.length; Me++)
          if (this.fPe[Me]?.hasTexture(ee)) return !0;
        return !1
      }
      getClassName() {
        return "MultiMaterial"
      }
      isReadyForSubMesh(ee, Me, Pe) {
        for (let Be = 0; Be < this.fPe.length; Be++) {
          const fe = this.fPe[Be];
          if (fe) {
            if (fe._storeEffectOnSubMeshes) {
              if (!fe.isReadyForSubMesh(ee, Me, Pe)) return !1;
              continue
            }
            if (!fe.isReady(ee)) return !1
          }
        }
        return !0
      }
      clone(ee, Me) {
        const Pe = new Ne(ee, this.oW());
        for (let Be = 0; Be < this.fPe.length; Be++) {
          let fe;
          const Ee = this.fPe[Be];
          fe = Me && Ee ? Ee.clone(ee + "-" + Ee.name) : this.fPe[Be], Pe.fPe.push(fe)
        }
        return Pe
      }
      serialize() {
        const ee = {};
        ee.name = this.name, ee.id = this.id, ee.uniqueId = this.uniqueId, fe.c && (ee.tags = fe.c.GetTags(this)), ee.materialsUniqueIds = [], ee.materials = [];
        for (let Me = 0; Me < this.fPe.length; Me++) {
          const Pe = this.fPe[Me];
          Pe ? (ee.materialsUniqueIds.push(Pe.uniqueId), ee.materials.push(Pe.id)) : (ee.materialsUniqueIds.push(null), ee.materials.push(null))
        }
        return ee
      }
      dispose(ee, Me, Pe) {
        const Be = this.oW();
        if (!Be) return;
        if (Pe)
          for (let Ee = 0; Ee < this.fPe.length; Ee++) {
            const Pe = this.fPe[Ee];
            Pe && Pe.dispose(ee, Me)
          }
        const fe = Be.multiMaterials.indexOf(this);
        fe >= 0 && Be.multiMaterials.splice(fe, 1), super.dispose(ee, Me)
      }
    }
    let Qe = !1;

    function Fe(ee, Me) {
      const Pe = new Ne(ee.name, Me);
      if (Pe.id = ee.id, Pe._loadedUniqueId = ee.uniqueId, fe.c && fe.c.AddTagsTo(Pe, ee.tags), ee.materialsUniqueIds) Pe._waitingSubMaterialsUniqueIds = ee.materialsUniqueIds;
      else
        for (const Be of ee.materials) Pe.fPe.push(Me.getLastMaterialById(Be));
      return Pe
    }

    function ge() {
      Qe || (Qe = !0, Ne.ParseMultiMaterial = Fe, (0, Ee.h)("BABYLON.MultiMaterial", Ne))
    }
  },
  43232: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be, fe, Ee = Pe(39549);
    ! function(ee) {
      ee[ee.LOCAL = 0] = "LOCAL", ee[ee.WORLD = 1] = "WORLD", ee[ee.BONE = 2] = "BONE"
    }(Be || (Be = {}));
    class Ne {}
    Ne.X = new Ee.v(1, 0, 0), Ne.Y = new Ee.v(0, 1, 0), Ne.Z = new Ee.v(0, 0, 1),
      function(ee) {
        ee[ee.X = 0] = "X", ee[ee.Y = 1] = "Y", ee[ee.Z = 2] = "Z"
      }(fe || (fe = {}))
  },
  42996: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      h: () => ge
    });
    var Be = Pe(39549);
    const fe = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / (16 * Math.PI))],
      Ee = [() => 1, ee => ee.y, ee => ee.z, ee => ee.x, ee => ee.x * ee.y, ee => ee.y * ee.z, ee => 3 * ee.z * ee.z - 1, ee => ee.x * ee.z, ee => ee.x * ee.x - ee.y * ee.y],
      Ne = (ee, Me) => fe[ee] * Ee[ee](Me),
      Qe = [Math.PI, 2 * Math.PI / 3, 2 * Math.PI / 3, 2 * Math.PI / 3, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4, Math.PI / 4];
    class Fe {
      constructor() {
        this.preScaled = !1, this.l00 = Be.v.Zero(), this.l1_1 = Be.v.Zero(), this.l10 = Be.v.Zero(), this.l11 = Be.v.Zero(), this.l2_2 = Be.v.Zero(), this.l2_1 = Be.v.Zero(), this.l20 = Be.v.Zero(), this.l21 = Be.v.Zero(), this.l22 = Be.v.Zero()
      }
      addLight(ee, Me, Pe) {
        Be.o.qd[0].set(Me.r, Me.g, Me.b);
        const fe = Be.o.qd[0],
          Ee = Be.o.qd[1];
        fe.scaleToRef(Pe, Ee), Ee.scaleToRef(Ne(0, ee), Be.o.qd[2]), this.l00.addInPlace(Be.o.qd[2]), Ee.scaleToRef(Ne(1, ee), Be.o.qd[2]), this.l1_1.addInPlace(Be.o.qd[2]), Ee.scaleToRef(Ne(2, ee), Be.o.qd[2]), this.l10.addInPlace(Be.o.qd[2]), Ee.scaleToRef(Ne(3, ee), Be.o.qd[2]), this.l11.addInPlace(Be.o.qd[2]), Ee.scaleToRef(Ne(4, ee), Be.o.qd[2]), this.l2_2.addInPlace(Be.o.qd[2]), Ee.scaleToRef(Ne(5, ee), Be.o.qd[2]), this.l2_1.addInPlace(Be.o.qd[2]), Ee.scaleToRef(Ne(6, ee), Be.o.qd[2]), this.l20.addInPlace(Be.o.qd[2]), Ee.scaleToRef(Ne(7, ee), Be.o.qd[2]), this.l21.addInPlace(Be.o.qd[2]), Ee.scaleToRef(Ne(8, ee), Be.o.qd[2]), this.l22.addInPlace(Be.o.qd[2])
      }
      scaleInPlace(ee) {
        this.l00.scaleInPlace(ee), this.l1_1.scaleInPlace(ee), this.l10.scaleInPlace(ee), this.l11.scaleInPlace(ee), this.l2_2.scaleInPlace(ee), this.l2_1.scaleInPlace(ee), this.l20.scaleInPlace(ee), this.l21.scaleInPlace(ee), this.l22.scaleInPlace(ee)
      }
      convertIncidentRadianceToIrradiance() {
        this.l00.scaleInPlace(Qe[0]), this.l1_1.scaleInPlace(Qe[1]), this.l10.scaleInPlace(Qe[2]), this.l11.scaleInPlace(Qe[3]), this.l2_2.scaleInPlace(Qe[4]), this.l2_1.scaleInPlace(Qe[5]), this.l20.scaleInPlace(Qe[6]), this.l21.scaleInPlace(Qe[7]), this.l22.scaleInPlace(Qe[8])
      }
      convertIrradianceToLambertianRadiance() {
        this.scaleInPlace(1 / Math.PI)
      }
      preScaleForRendering() {
        this.preScaled = !0, this.l00.scaleInPlace(fe[0]), this.l1_1.scaleInPlace(fe[1]), this.l10.scaleInPlace(fe[2]), this.l11.scaleInPlace(fe[3]), this.l2_2.scaleInPlace(fe[4]), this.l2_1.scaleInPlace(fe[5]), this.l20.scaleInPlace(fe[6]), this.l21.scaleInPlace(fe[7]), this.l22.scaleInPlace(fe[8])
      }
      updateFromArray(ee) {
        return Be.v.FromArrayToRef(ee[0], 0, this.l00), Be.v.FromArrayToRef(ee[1], 0, this.l1_1), Be.v.FromArrayToRef(ee[2], 0, this.l10), Be.v.FromArrayToRef(ee[3], 0, this.l11), Be.v.FromArrayToRef(ee[4], 0, this.l2_2), Be.v.FromArrayToRef(ee[5], 0, this.l2_1), Be.v.FromArrayToRef(ee[6], 0, this.l20), Be.v.FromArrayToRef(ee[7], 0, this.l21), Be.v.FromArrayToRef(ee[8], 0, this.l22), this
      }
      updateFromFloatsArray(ee) {
        return Be.v.FromFloatsToRef(ee[0], ee[1], ee[2], this.l00), Be.v.FromFloatsToRef(ee[3], ee[4], ee[5], this.l1_1), Be.v.FromFloatsToRef(ee[6], ee[7], ee[8], this.l10), Be.v.FromFloatsToRef(ee[9], ee[10], ee[11], this.l11), Be.v.FromFloatsToRef(ee[12], ee[13], ee[14], this.l2_2), Be.v.FromFloatsToRef(ee[15], ee[16], ee[17], this.l2_1), Be.v.FromFloatsToRef(ee[18], ee[19], ee[20], this.l20), Be.v.FromFloatsToRef(ee[21], ee[22], ee[23], this.l21), Be.v.FromFloatsToRef(ee[24], ee[25], ee[26], this.l22), this
      }
      static FromArray(ee) {
        return (new Fe).updateFromArray(ee)
      }
      static FromPolynomial(ee) {
        const Me = new Fe;
        return Me.l00 = ee.xx.scale(.376127).add(ee.yy.scale(.376127)).add(ee.zz.scale(.376126)), Me.l1_1 = ee.y.scale(.977204), Me.l10 = ee.z.scale(.977204), Me.l11 = ee.x.scale(.977204), Me.l2_2 = ee.xy.scale(1.16538), Me.l2_1 = ee.yz.scale(1.16538), Me.l20 = ee.zz.scale(1.34567).subtract(ee.xx.scale(.672834)).subtract(ee.yy.scale(.672834)), Me.l21 = ee.zx.scale(1.16538), Me.l22 = ee.xx.scale(1.16538).subtract(ee.yy.scale(1.16538)), Me.l1_1.scaleInPlace(-1), Me.l11.scaleInPlace(-1), Me.l2_1.scaleInPlace(-1), Me.l21.scaleInPlace(-1), Me.scaleInPlace(Math.PI), Me
      }
    }
    class ge {
      constructor() {
        this.x = Be.v.Zero(), this.y = Be.v.Zero(), this.z = Be.v.Zero(), this.xx = Be.v.Zero(), this.yy = Be.v.Zero(), this.zz = Be.v.Zero(), this.xy = Be.v.Zero(), this.yz = Be.v.Zero(), this.zx = Be.v.Zero()
      }
      get preScaledHarmonics() {
        return this._harmonics || (this._harmonics = Fe.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
      }
      addAmbient(ee) {
        Be.o.qd[0].FPe(ee.r, ee.g, ee.b);
        const Me = Be.o.qd[0];
        this.xx.addInPlace(Me), this.yy.addInPlace(Me), this.zz.addInPlace(Me)
      }
      scaleInPlace(ee) {
        this.x.scaleInPlace(ee), this.y.scaleInPlace(ee), this.z.scaleInPlace(ee), this.xx.scaleInPlace(ee), this.yy.scaleInPlace(ee), this.zz.scaleInPlace(ee), this.yz.scaleInPlace(ee), this.zx.scaleInPlace(ee), this.xy.scaleInPlace(ee)
      }
      updateFromHarmonics(ee) {
        return this._harmonics = ee, this.x.tV(ee.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.tV(ee.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.tV(ee.l10), this.z.scaleInPlace(1.02333), this.xx.tV(ee.l00), Be.o.qd[0].tV(ee.l20).scaleInPlace(.247708), Be.o.qd[1].tV(ee.l22).scaleInPlace(.429043), this.xx.scaleInPlace(.886277).wFe(Be.o.qd[0]).addInPlace(Be.o.qd[1]), this.yy.tV(ee.l00), this.yy.scaleInPlace(.886277).wFe(Be.o.qd[0]).wFe(Be.o.qd[1]), this.zz.tV(ee.l00), Be.o.qd[0].tV(ee.l20).scaleInPlace(.495417), this.zz.scaleInPlace(.886277).addInPlace(Be.o.qd[0]), this.yz.tV(ee.l2_1), this.yz.scaleInPlace(.858086).scaleInPlace(-1), this.zx.tV(ee.l21), this.zx.scaleInPlace(.858086).scaleInPlace(-1), this.xy.tV(ee.l2_2), this.xy.scaleInPlace(.858086), this.scaleInPlace(1 / Math.PI), this
      }
      static FromHarmonics(ee) {
        return (new ge).updateFromHarmonics(ee)
      }
      static FromArray(ee) {
        const Me = new ge;
        return Be.v.FromArrayToRef(ee[0], 0, Me.x), Be.v.FromArrayToRef(ee[1], 0, Me.y), Be.v.FromArrayToRef(ee[2], 0, Me.z), Be.v.FromArrayToRef(ee[3], 0, Me.xx), Be.v.FromArrayToRef(ee[4], 0, Me.yy), Be.v.FromArrayToRef(ee[5], 0, Me.zz), Be.v.FromArrayToRef(ee[6], 0, Me.yz), Be.v.FromArrayToRef(ee[7], 0, Me.zx), Be.v.FromArrayToRef(ee[8], 0, Me.xy), Me
      }
    }
  },
  43445: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Je,
      d: () => le
    });
    var Be = Pe(43010),
      fe = Pe(39579),
      Ee = Pe(39549),
      Ne = Pe(43146),
      Qe = Pe(43423),
      Fe = Pe(43447),
      ge = Pe(43142),
      Ue = Pe(43307),
      Ke = Pe(43134);
    class ke {
      constructor() {
        this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Ee.v(0, 0, 0), this._diffPositionForCollisions = new Ee.v(0, 0, 0), this._collisionResponse = !0
      }
    }
    var ie, de, me, Oe = Pe(42895),
      Re = Pe(43083),
      ue = Pe(43319),
      Ze = Pe(39674),
      Se = Pe(39558),
      re = Pe(43232),
      Ie = Pe(41287),
      De = Pe(43017),
      be = Pe(42912),
      ve = Pe(39593);

    function ne(ee, Me) {
      return ee - Math.floor(ee / Me) * Me
    }

    function Ae(ee, Me, Pe) {
      ee instanceof Float32Array ? Ee.e.FromArrayToRef(ee, Me, Pe) : Pe.FPe((0, Re.c)(ee[Me]), (0, Re.c)(ee[Me + 1]), (0, Re.c)(ee[Me + 2]), (0, Re.c)(ee[Me + 3]), (0, Re.c)(ee[Me + 4]), (0, Re.c)(ee[Me + 5]), (0, Re.c)(ee[Me + 6]), (0, Re.c)(ee[Me + 7]), (0, Re.c)(ee[Me + 8]), (0, Re.c)(ee[Me + 9]), (0, Re.c)(ee[Me + 10]), (0, Re.c)(ee[Me + 11]), (0, Re.c)(ee[Me + 12]), (0, Re.c)(ee[Me + 13]), (0, Re.c)(ee[Me + 14]), (0, Re.c)(ee[Me + 15]))
    }

    function ae(ee, Me, Pe, Be, fe, Qe, Fe, ge, Ue) {
      const Ke = Pe.texture,
        ke = Ke?.getInternalTexture(),
        ie = ke?._bufferView;
      if (!(ie instanceof Float32Array) && !(ie instanceof Uint16Array)) return Ie.d.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
      const de = Ke.getSize(),
        me = function(ee, Me) {
          const Pe = ee.y - ee.x + 1,
            Be = Me * ee.w / Pe,
            fe = Be < 1 ? 0 : 1,
            Ee = Pe - fe;
          let Ne = ne(Be - Math.floor(Be), 1) * Ee;
          return Ne = ne(Ne + ee.z, Ee), Math.floor(Ne) + ee.x + fe
        }(Be, Pe.time);
      if (!isFinite(me) || me < 0 || me >= de.height) return Ie.d.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
      const Oe = Ee.o.qd[0],
        Re = Ee.o.Matrix[0],
        ue = Ee.o.Matrix[1],
        Ze = me * de.width * 4,
        Se = Me === Ne.k.NormalKind ? Ee.v.TransformNormalFromFloatsToRef : Ee.v.TransformCoordinatesFromFloatsToRef;
      for (let Ee = 0, Ne = 0; Ee < ee.length; Ee += 3, Ne += 4) {
        let Me, Pe;
        for (Re.reset(), Me = 0; Me < 4 && Me < Ue; Me++) Pe = Qe[Ne + Me], Pe > 0 && (Ae(ie, Ze + 16 * Math.floor(fe[Ne + Me]), ue), ue.scaleAndAddToRef(Pe, Re));
        if (Fe && ge)
          for (Me = 0; Me < 4 && Me + 4 < Ue; Me++) Pe = ge[Ne + Me], Pe > 0 && (Ae(ie, Ze + 16 * Math.floor(Fe[Ne + Me]), ue), ue.scaleAndAddToRef(Pe, Re));
        Se(ee[Ee], ee[Ee + 1], ee[Ee + 2], Re, Oe), Oe.toArray(ee, Ee)
      }
      return !0
    }
    class oe {
      constructor() {
        this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Ee.v.Zero(), this.subDiv = {
          max: 1,
          X: 1,
          Y: 1,
          Z: 1
        }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
      }
    }
    class we {
      constructor() {
        this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new oe, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, this._isActive = !1, this._onlyForInstances = !1, this._isActiveIntermediate = !1, this._onlyForInstancesIntermediate = !1, this._actAsRegularMesh = !1, this._currentLOD = new Map, this._collisionRetryCount = 3, this._morphTargetManager = null, this._renderingGroupId = 0, this._meshBlendingTag = 0, this._bakedVertexAnimationManager = null, this._material = null, this._positions = null, this._pointerOverDisableMeshTesting = !1, this._meshCollisionData = new ke, this._enableDistantPicking = !1, this._rawBoundingInfo = null, this._sideOrientationHint = !1, this._wasActiveLastFrame = !1
      }
    }
    let Je = (() => {
        var ee;
        let Me, ke = Fe.e,
          ie = [];
        return ee = class extends ke {
          static get BILLBOARDMODE_NONE() {
            return Fe.e.BILLBOARDMODE_NONE
          }
          static get BILLBOARDMODE_X() {
            return Fe.e.BILLBOARDMODE_X
          }
          static get BILLBOARDMODE_Y() {
            return Fe.e.BILLBOARDMODE_Y
          }
          static get BILLBOARDMODE_Z() {
            return Fe.e.BILLBOARDMODE_Z
          }
          static get BILLBOARDMODE_ALL() {
            return Fe.e.BILLBOARDMODE_ALL
          }
          static get BILLBOARDMODE_USE_POSITION() {
            return Fe.e.BILLBOARDMODE_USE_POSITION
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
          set Ak(ee) {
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
            const Me = this._internalAbstractMeshDataInfo._visibility;
            this._internalAbstractMeshDataInfo._visibility = ee, (1 === Me && 1 !== ee || 1 !== Me && 1 === ee) && this._markSubMeshesAsDirty((ee => {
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
            this._internalAbstractMeshDataInfo._material !== ee && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._material = ee, ee && ee.meshMap && (ee.meshMap[this.uniqueId] = this), this.onMaterialChangedObservable.hasObservers() && this.onMaterialChangedObservable.notifyObservers(this), this.aJ && (this.resetDrawCache(void 0, null == ee), this._unBindEffect()))
          }
          getMaterialForRenderPass(ee) {
            return this._internalAbstractMeshDataInfo._materialForRenderPass?.[ee]
          }
          setMaterialForRenderPass(ee, Me) {
            this.resetDrawCache(ee), this._internalAbstractMeshDataInfo._materialForRenderPass || (this._internalAbstractMeshDataInfo._materialForRenderPass = []);
            const Pe = this._internalAbstractMeshDataInfo._materialForRenderPass[ee];
            Pe?.meshMap?.[this.uniqueId] && (Pe.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDataInfo._materialForRenderPass[ee] = Me, Me && Me.meshMap && (Me.meshMap[this.uniqueId] = this)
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
            const Me = this._internalAbstractMeshDataInfo._skeleton;
            Me && Me.needInitialSkinMatrix && Me._unregisterMeshWithPoseMatrix(this), ee && ee.needInitialSkinMatrix && ee._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = ee, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMatrices = null), this._markSubMeshesAsAttributesDirty()
          }
          get skeleton() {
            return this._internalAbstractMeshDataInfo._skeleton
          }
          constructor(Me) {
            var Pe;
            let Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            switch (super(Me, Be, !1), Pe = this, this._internalAbstractMeshDataInfo = new we, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = ee.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY, this.onCollideObservable = new fe.d, this.onCollisionPositionChangeObservable = new fe.d, this.onMaterialChangedObservable = new fe.d, this.definedFacingForward = !0, this._occlusionQuery = null, this._renderingGroup = null, this.alphaIndex = Number.MAX_VALUE, this.fO = ee.DefaultIsPickable, this.isNearPickable = !1, this.isNearGrabbable = !1, this.showSubMeshesBoundingBox = !1, this.isBlocker = !1, this.enablePointerMoveEvents = !1, this.outlineColor = Ze.b.Red(), this.outlineWidth = .02, this.overlayColor = Ze.b.Red(), this.overlayAlpha = .5, this.useOctreeForRenderingSelection = !0, this.useOctreeForPicking = !0, this.useOctreeForCollisions = !0, this.Hd = !1, this.pd = !1, this.actionManager = null, this.ellipsoid = new Ee.v(.5, 1, .5), this.ellipsoidOffset = new Ee.v(0, 0, 0), this.edgesWidth = 1, this.edgesColor = new Ze.c(1, 0, 0, 1), this._edgesRenderer = null, this._masterMesh = null, this._boundingInfo = null, this._boundingInfoIsDirty = !0, this._renderId = 0, this._intersectionsInProgress = new Array, this._unIndexed = !1, this._lightSources = new Array, this._waitingData = {
                lods: null,
                actions: null,
                fY: null
              }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new fe.d, this._onCollisionPositionChange = function(ee, Me) {
                let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
                Me.subtractToRef(Pe._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, Pe._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Pe._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() > be.b.CollisionsEpsilon && Pe.position.addInPlace(Pe._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), Be && Pe.onCollideObservable.notifyObservers(Be), Pe.onCollisionPositionChangeObservable.notifyObservers(Pe.position)
              }, Be = this.oW(), this.layerMask = Be.defaultRenderableLayerMask, Be.JEe(this), this._resyncLightSources(), this._uniformBuffer = new Ke.c(this.oW().xd(), void 0, void 0, Me, !this.oW().xd().isWebGPU), this._buildUniformLayout(), Be.performancePriority) {
              case 2:
                this.pd = !0;
              case 1:
                this.Hd = !0, this.fO = !1
            }
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
          }
          transferToEffect(ee) {
            const Me = this._uniformBuffer;
            Me.pMe("world", ee), Me.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Me.update()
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
            let Me = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
            Me += ", # of submeshes: " + (this.aJ ? this.aJ.length : 0);
            const Pe = this._internalAbstractMeshDataInfo._skeleton;
            return Pe && (Me += ", skeleton: " + Pe.name), ee && (Me += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Me += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.fY ? "YES" : "NO")), Me
          }
          _getEffectiveParent() {
            return this._masterMesh && this.billboardMode !== Fe.e.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
          }
          _getActionManagerForTrigger(ee) {
            let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            if (this.actionManager && (Me || this.actionManager.isRecursive)) {
              if (!ee) return this.actionManager;
              if (this.actionManager.hasSpecificTrigger(ee)) return this.actionManager
            }
            return this.parent ? this.parent._getActionManagerForTrigger(ee, !1) : null
          }
          _releaseRenderPassId(ee) {}
          _rebuild() {
            if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.aJ) {
              for (const ee of this.aJ) ee._rebuild();
              this.resetDrawCache()
            }
          }
          _resyncLightSources() {
            this._lightSources.length = 0;
            for (const ee of this.oW().lights) ee.isEnabled() && ee.canAffectMesh(this) && this._lightSources.push(ee);
            this._markSubMeshesAsLightDirty()
          }
          _resyncLightSource(ee) {
            const Me = ee.isEnabled() && ee.canAffectMesh(this),
              Pe = this._lightSources.indexOf(ee);
            let Be = !1;
            if (-1 === Pe) {
              if (!Me) return;
              this._lightSources.push(ee)
            } else {
              if (Me) return;
              Be = !0, this._lightSources.splice(Pe, 1)
            }
            this._markSubMeshesAsLightDirty(Be)
          }
          _unBindEffect() {
            for (const ee of this.aJ) ee.setEffect(null)
          }
          _removeLightSource(ee, Me) {
            const Pe = this._lightSources.indexOf(ee); - 1 !== Pe && (this._lightSources.splice(Pe, 1), this._markSubMeshesAsLightDirty(Me))
          }
          _markSubMeshesAsDirty(ee) {
            if (this.aJ)
              for (const Me of this.aJ)
                for (let Pe = 0; Pe < Me._drawWrappers.length; ++Pe) {
                  const Be = Me._drawWrappers[Pe];
                  Be && Be.defines && Be.defines.markAllAsDirty && ee(Be.defines)
                }
          }
          _markSubMeshesAsLightDirty() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            this._markSubMeshesAsDirty((Me => Me.markAsLightDirty(ee)))
          }
          _markSubMeshesAsAttributesDirty() {
            this._markSubMeshesAsDirty((ee => ee.markAsAttributesDirty()))
          }
          _markSubMeshesAsMiscDirty() {
            this._markSubMeshesAsDirty((ee => ee.markAsMiscDirty()))
          }
          jBe(ee) {
            return this._currentRenderId = Number.MAX_VALUE, super.jBe(ee), this._isDirty = !0, this
          }
          resetDrawCache(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (this.aJ)
              for (const Pe of this.aJ) Pe.resetDrawCache(ee, Me)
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
          VEe() {
            return null
          }
          getVerticesData(ee) {
            return null
          }
          setVerticesData(ee, Me, Pe, Be) {
            return this
          }
          updateVerticesData(ee, Me, Pe, Be) {
            return this
          }
          setIndices(ee, Me) {
            return this
          }
          isVerticesDataPresent(ee) {
            return !1
          }
          TY() {
            return this._masterMesh ? this._masterMesh.TY() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
          }
          getRawBoundingInfo() {
            return this.rawBoundingInfo ?? this.TY()
          }
          setBoundingInfo(ee) {
            return this._boundingInfo = ee, this
          }
          get hasBoundingInfo() {
            return null !== this._boundingInfo
          }
          buildBoundingInfo(ee, Me, Pe) {
            return this._boundingInfo = new Ue.d(ee, Me, Pe), this._boundingInfo
          }
          normalizeToUnitCube() {
            let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
              Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Pe = arguments.length > 2 ? arguments[2] : void 0;
            return super.normalizeToUnitCube(ee, Me, Pe)
          }
          get useBones() {
            return this.skeleton && this.oW().skeletonsEnabled && this.isVerticesDataPresent(Ne.k.MatricesIndicesKind) && this.isVerticesDataPresent(Ne.k.MatricesWeightsKind)
          }
          _preActivate() {}
          _preActivateForIntermediateRendering(ee) {}
          _activate(ee, Me) {
            return this._renderId = ee, !0
          }
          _postActivate() {}
          _freeze() {}
          _unFreeze() {}
          getWorldMatrix() {
            return this._masterMesh && this.billboardMode === Fe.e.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
          }
          _getWorldMatrixDeterminant() {
            return this._masterMesh ? this._masterMesh._getWorldMatrixDeterminant() : super._getWorldMatrixDeterminant()
          }
          get pW() {
            return !1
          }
          get Pge() {
            return !1
          }
          get hasThinInstances() {
            return !1
          }
          movePOV(ee, Me, Pe) {
            return this.position.addInPlace(this.calcMovePOV(ee, Me, Pe)), this
          }
          calcMovePOV(ee, Me, Pe) {
            const Be = new Ee.e;
            (this.rotationQuaternion ? this.rotationQuaternion : Ee.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(Be);
            const fe = Ee.v.Zero(),
              Ne = this.definedFacingForward ? -1 : 1;
            return Ee.v.TransformCoordinatesFromFloatsToRef(ee * Ne, Me, Pe * Ne, Be, fe), fe
          }
          rotatePOV(ee, Me, Pe) {
            return this.rotation.addInPlace(this.calcRotatePOV(ee, Me, Pe)), this
          }
          calcRotatePOV(ee, Me, Pe) {
            const Be = this.definedFacingForward ? 1 : -1;
            return new Ee.v(ee * Be, Me, Pe * Be)
          }
          _refreshBoundingInfo(ee, Me) {
            if (ee) {
              const Pe = (0, ue.f)(ee, 0, this.getTotalVertices(), Me);
              this._boundingInfo ? this._boundingInfo.reConstruct(Pe.minimum, Pe.maximum) : this._boundingInfo = new Ue.d(Pe.minimum, Pe.maximum)
            }
            if (this.aJ)
              for (let Pe = 0; Pe < this.aJ.length; Pe++) this.aJ[Pe].refreshBoundingInfo(ee);
            this._updateBoundingInfo()
          }
          _refreshBoundingInfoDirect(ee) {
            if (this._boundingInfo ? this._boundingInfo.reConstruct(ee.minimum, ee.maximum) : this._boundingInfo = new Ue.d(ee.minimum, ee.maximum), this.aJ)
              for (let Me = 0; Me < this.aJ.length; Me++) this.aJ[Me].refreshBoundingInfo(null);
            this._updateBoundingInfo()
          }
          static _ApplySkeleton(ee, Me, Pe, Be, fe, Qe, Fe) {
            ! function(ee, Me, Pe, Be, fe, Qe, Fe) {
              const ge = Ee.o.qd[0],
                Ue = Ee.o.Matrix[0],
                Ke = Ee.o.Matrix[1],
                ke = Me === Ne.k.NormalKind ? Ee.v.TransformNormalFromFloatsToRef : Ee.v.TransformCoordinatesFromFloatsToRef;
              for (let Ne = 0, ie = 0; Ne < ee.length; Ne += 3, ie += 4) {
                let Me, de;
                for (Ue.reset(), Me = 0; Me < 4; Me++) de = fe[ie + Me], de > 0 && (Ee.e.FromFloat32ArrayToRefScaled(Pe, Math.floor(16 * Be[ie + Me]), de, Ke), Ue.addToSelf(Ke));
                if (Qe && Fe)
                  for (Me = 0; Me < 4; Me++) de = Fe[ie + Me], de > 0 && (Ee.e.FromFloat32ArrayToRefScaled(Pe, Math.floor(16 * Qe[ie + Me]), de, Ke), Ue.addToSelf(Ke));
                ke(ee[Ne], ee[Ne + 1], ee[Ne + 2], Ue, ge), ge.toArray(ee, Ne)
              }
            }(ee, Me, Pe, Be, fe, Qe, Fe)
          }
          _getData(Me, Pe) {
            let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ne.k.PositionKind;
            const fe = Me.cache,
              Qe = ee => {
                if (fe) {
                  const Me = fe._vertexData || (fe._vertexData = {});
                  return Me[ee] || this.copyVerticesData(ee, Me), Me[ee]
                }
                return this.getVerticesData(ee)
              };
            if (Pe || (Pe = Qe(Be)), !Pe) return null;
            fe ? (fe._outputData ? fe._outputData.set(Pe) : fe._outputData = new Float32Array(Pe), Pe = fe._outputData) : (Me.applyMorph && this.morphTargetManager || Me.applySkeleton && this.skeleton || Me.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) && (Pe = Pe.slice()), Me.applyMorph && this.morphTargetManager && function(ee, Me, Pe) {
              let Be;
              switch (Me) {
                case Ne.k.PositionKind:
                  Be = ee => ee.getPositions();
                  break;
                case Ne.k.NormalKind:
                  Be = ee => ee.getNormals();
                  break;
                case Ne.k.TangentKind:
                  Be = ee => ee.getTangents();
                  break;
                case Ne.k.UVKind:
                  Be = ee => ee.getUVs();
                  break;
                case Ne.k.UV2Kind:
                  Be = ee => ee.getUV2s();
                  break;
                case Ne.k.ColorKind:
                  Be = ee => ee.getColors();
                  break;
                default:
                  return
              }
              for (let fe = 0; fe < ee.length; fe++) {
                let Me = ee[fe];
                for (let Ee = 0; Ee < Pe.numTargets; Ee++) {
                  const Ne = Pe.getTarget(Ee),
                    Qe = Ne.influence;
                  if (0 !== Qe) {
                    const Pe = Be(Ne);
                    Pe && (Me += (Pe[fe] - ee[fe]) * Qe)
                  }
                }
                ee[fe] = Me
              }
            }(Pe, Be, this.morphTargetManager);
            const Fe = this.bakedVertexAnimationManager;
            let ge = !1;
            if (Me.applyBakedVertexAnimation && Fe?.isEnabled) {
              const ee = Qe(Ne.k.MatricesIndicesKind),
                fe = Qe(Ne.k.MatricesWeightsKind);
              if (fe && ee) {
                const Ee = this.numBoneInfluencers > 4,
                  Ue = Ee ? Qe(Ne.k.MatricesIndicesExtraKind) : null,
                  Ke = Ee ? Qe(Ne.k.MatricesWeightsExtraKind) : null;
                ge = ae(Pe, Be, Fe, Me.bakedVertexAnimationSettings ?? Fe.animationParameters, ee, fe, Ue, Ke, this.numBoneInfluencers)
              }
            }
            if (!ge && Me.applySkeleton && this.skeleton) {
              const Me = Qe(Ne.k.MatricesIndicesKind),
                fe = Qe(Ne.k.MatricesWeightsKind);
              if (fe && Me) {
                const Ee = this.numBoneInfluencers > 4,
                  Fe = Ee ? Qe(Ne.k.MatricesIndicesExtraKind) : null,
                  ge = Ee ? Qe(Ne.k.MatricesWeightsExtraKind) : null,
                  Ue = this.skeleton.getTransformMatrices(this);
                ee._ApplySkeleton(Pe, Be, Ue, Me, fe, Fe, ge)
              }
            }
            if (!1 !== Me.updatePositionsArray && Be === Ne.k.PositionKind) {
              const ee = this._internalAbstractMeshDataInfo._positions || [],
                Me = ee.length;
              if (ee.length = Pe.length / 3, Me < ee.length)
                for (let Pe = Me; Pe < ee.length; Pe++) ee[Pe] = new Ee.v;
              for (let Be = 0, fe = 0; Be < ee.length; Be++, fe += 3) ee[Be].FPe(Pe[fe], Pe[fe + 1], Pe[fe + 2]);
              this._internalAbstractMeshDataInfo._positions = ee
            }
            return Pe
          }
          getNormalsData() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return this._getData({
              applySkeleton: ee,
              applyMorph: Me,
              updatePositionsArray: !1
            }, null, Ne.k.NormalKind)
          }
          h_() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            return this._getData({
              applySkeleton: ee,
              applyMorph: Me,
              updatePositionsArray: !1
            }, Pe, Ne.k.PositionKind)
          }
          _updateBoundingInfo() {
            return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Ue.d(Ee.v.Zero(), Ee.v.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
          }
          _updateSubMeshesBoundingInfo(ee) {
            if (!this.aJ) return this;
            const Me = this.aJ.length;
            for (let Pe = 0; Pe < Me; Pe++) {
              const Be = this.aJ[Pe];
              (Me > 1 || !Be.IsGlobal) && Be.updateBoundingInfo(ee)
            }
            return this
          }
          _afterComputeWorldMatrix() {
            this.pd || (this._boundingInfoIsDirty = !0)
          }
          isInFrustum(ee) {
            return this.TY().isInFrustum(ee, this.cullingStrategy)
          }
          isCompletelyInFrustum(ee) {
            return this.TY().isCompletelyInFrustum(ee)
          }
          hFe(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Pe = arguments.length > 2 ? arguments[2] : void 0;
            const Be = this.TY(),
              fe = ee.TY();
            if (Be.intersects(fe, Me)) return !0;
            if (Pe)
              for (const Ee of this.getChildMeshes())
                if (Ee.hFe(ee, Me, !0)) return !0;
            return !1
          }
          intersectsPoint(ee) {
            return this.TY().intersectsPoint(ee)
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
            let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
            const Pe = this.oW().collisionCoordinator;
            return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = Pe.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, Pe.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, ee, this._internalAbstractMeshDataInfo._meshCollisionData._collider, this.collisionRetryCount, this, this._onCollisionPositionChange, this.uniqueId, Me), this
          }
          _collideForSubMesh(ee, Me, Pe) {
            if (this._generatePointsArray(), !this._positions) return this;
            if (!ee._lastColliderWorldVertices || !ee._lastColliderTransformMatrix.equals(Me)) {
              ee._lastColliderTransformMatrix = Me.clone(), ee._lastColliderWorldVertices = [], ee._trianglePlanes = [];
              const Pe = ee.verticesStart,
                Be = ee.verticesStart + ee.verticesCount;
              for (let fe = Pe; fe < Be; fe++) ee._lastColliderWorldVertices.push(Ee.v.TransformCoordinates(this._positions[fe], Me))
            }
            return Pe._collide(ee._trianglePlanes, ee._lastColliderWorldVertices, this.VEe(), ee.indexStart, ee.indexStart + ee.indexCount, ee.verticesStart, !!ee.jd(), this, this._shouldConvertRHS(), 7 === ee.jd()?.fillMode), this
          }
          _processCollisionsForSubMeshes(ee, Me) {
            const Pe = this._scene.getCollidingSubMeshCandidates(this, ee),
              Be = Pe.length;
            for (let fe = 0; fe < Be; fe++) {
              const Ee = Pe.data[fe];
              Be > 1 && !Ee._checkCollision(ee) || this._collideForSubMesh(Ee, Me, ee)
            }
            return this
          }
          _shouldConvertRHS() {
            return !1
          }
          _checkCollision(ee) {
            if (!this.TY()._checkCollision(ee)) return this;
            const Me = Ee.o.Matrix[0],
              Pe = Ee.o.Matrix[1];
            return Ee.e.ScalingToRef(1 / ee._radius.x, 1 / ee._radius.y, 1 / ee._radius.z, Me), this.worldMatrixFromCache.multiplyToRef(Me, Pe), this._processCollisionsForSubMeshes(ee, Pe), this
          }
          _generatePointsArray() {
            return !1
          }
          intersects(ee, Me, Pe) {
            let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              fe = arguments.length > 4 ? arguments[4] : void 0,
              Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
            const Qe = new ge.e,
              Fe = this.getClassName(),
              Ue = "InstancedLinesMesh" === Fe || "LinesMesh" === Fe || "GreasedLineMesh" === Fe ? this.intersectionThreshold : 0,
              Ke = this.TY();
            if (!this.aJ) return Qe;
            if (!Ne && (!ee.intersectsSphere(Ke.GFe, Ue) || !ee.intersectsBox(Ke.boundingBox, Ue))) return Qe;
            if (Be) return Qe.hit = !Ne, Qe.pickedMesh = Ne ? null : this, Qe.distance = Ne ? 0 : Ee.v.Distance(ee.origin, Ke.GFe.center), Qe.subMeshId = 0, Qe;
            if (!this._generatePointsArray()) return Qe;
            let ke = null;
            const ie = this._scene.getIntersectingSubMeshCandidates(this, ee),
              de = ie.length;
            let me = !1;
            for (let Ee = 0; Ee < de; Ee++) {
              const ee = ie.data[Ee].jd();
              if (ee && (7 == ee.fillMode || 0 == ee.fillMode || 1 == ee.fillMode || 2 == ee.fillMode || 4 == ee.fillMode)) {
                me = !0;
                break
              }
            }
            if (!me) return Qe.hit = !0, Qe.pickedMesh = this, Qe.distance = Ee.v.Distance(ee.origin, Ke.GFe.center), Qe.subMeshId = -1, Qe;
            for (let Ee = 0; Ee < de; Ee++) {
              const Be = ie.data[Ee];
              if (de > 1 && !Ne && !Be.canIntersects(ee)) continue;
              const fe = Be.intersects(ee, this._positions, this.VEe(), Me, Pe);
              if (fe && (Me || !ke || fe.distance < ke.distance) && (ke = fe, ke.subMeshId = Be._id, ke._internalSubMeshId = Ee, Me)) break
            }
            if (ke) {
              const Me = fe ?? this.getWorldMatrix(),
                Pe = Ee.o.qd[0],
                Be = Ee.o.qd[1];
              Ee.v.TransformCoordinatesToRef(ee.origin, Me, Pe), ee.direction.scaleToRef(ke.distance, Be);
              const Ne = Ee.v.TransformNormal(Be, Me).addInPlace(Pe);
              return Qe.hit = !0, Qe.distance = Ee.v.Distance(Pe, Ne), Qe.pickedPoint = Ne, Qe.pickedMesh = this, Qe.bu = ke.bu || 0, Qe.bv = ke.bv || 0, Qe.subMeshFaceId = ke.faceId, Qe.faceId = ke.faceId + ie.data[ke._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexOf("LinesMesh") ? 2 : 3), Qe.subMeshId = ke.subMeshId, Qe
            }
            return Qe
          }
          clone(ee, Me, Pe) {
            return null
          }
          releaseSubMeshes() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (this.aJ)
              for (; this.aJ.length;) this.aJ[0].dispose(ee);
            else this.aJ = [];
            return this
          }
          dispose(ee) {
            let Me, Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const Be = this.oW();
            for (this._scene.useMaterialMeshMap && this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), Be.freeActiveMeshes(), Be.freeRenderingGroups(), Be.renderingManager.maintainStateBetweenFrames && Be.renderingManager.restoreDispachedFlags(), void 0 !== this.actionManager && null !== this.actionManager && (this.actionManager.disposeWhenUnowned && !this._scene.meshes.some((ee => ee !== this && ee.actionManager === this.actionManager)) && this.actionManager.dispose(), this.actionManager = null), this._internalAbstractMeshDataInfo._skeleton = null, this._transformMatrixTexture && (this._transformMatrixTexture.dispose(), this._transformMatrixTexture = null), Me = 0; Me < this._intersectionsInProgress.length; Me++) {
              const ee = this._intersectionsInProgress[Me],
                Pe = ee._intersectionsInProgress.indexOf(this);
              ee._intersectionsInProgress.splice(Pe, 1)
            }
            this._intersectionsInProgress.length = 0;
            const fe = Be.lights;
            for (const Ne of fe) {
              let ee = Ne.includedOnlyMeshes.indexOf(this); - 1 !== ee && Ne.includedOnlyMeshes.splice(ee, 1), ee = Ne.excludedMeshes.indexOf(this), -1 !== ee && Ne.excludedMeshes.splice(ee, 1);
              const Me = Ne.getShadowGenerators();
              if (Me) {
                const Pe = Me.values();
                for (let Me = Pe.next(); !0 !== Me.done; Me = Pe.next()) {
                  const Pe = Me.value.getShadowMap();
                  Pe && Pe.renderList && (ee = Pe.renderList.indexOf(this), -1 !== ee && Pe.renderList.splice(ee, 1))
                }
              }
            }
            this.releaseSubMeshes(Be._isDisposing);
            const Ee = Be.xd();
            if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Ee.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Ee.wipeCaches(), Be.FY(this), this._parentContainer) {
              const ee = this._parentContainer.meshes.indexOf(this);
              ee > -1 && this._parentContainer.meshes.splice(ee, 1), this._parentContainer = null
            }
            if (Pe && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !ee)
              for (Me = 0; Me < Be.GJ.length; Me++) Be.GJ[Me].emitter === this && (Be.GJ[Me].dispose(), Me--);
            this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuildObservable.clear(), super.dispose(ee, Pe)
          }
          _initFacetData() {
            const ee = this._internalAbstractMeshDataInfo._facetData;
            ee.facetNormals || (ee.facetNormals = []), ee.facetPositions || (ee.facetPositions = []), ee.facetPartitioning || (ee.facetPartitioning = new Array), ee.facetNb = this.VEe().length / 3 | 0, ee.partitioningSubdivisions = ee.partitioningSubdivisions ? ee.partitioningSubdivisions : 10, ee.partitioningBBoxRatio = ee.partitioningBBoxRatio ? ee.partitioningBBoxRatio : 1.01;
            for (let Me = 0; Me < ee.facetNb; Me++) ee.facetNormals[Me] = Ee.v.Zero(), ee.facetPositions[Me] = Ee.v.Zero();
            return ee.facetDataEnabled = !0, this
          }
          updateFacetData() {
            const ee = this._internalAbstractMeshDataInfo._facetData;
            ee.facetDataEnabled || this._initFacetData();
            const Me = this.getVerticesData(Ne.k.PositionKind),
              Pe = this.VEe(),
              Be = this.getVerticesData(Ne.k.NormalKind)?.slice(),
              fe = this.TY();
            if (ee.facetDepthSort && !ee.facetDepthSortEnabled) {
              if (ee.facetDepthSortEnabled = !0, Pe instanceof Uint16Array) ee.depthSortedIndices = new Uint16Array(Pe);
              else if (Pe instanceof Uint32Array) ee.depthSortedIndices = new Uint32Array(Pe);
              else {
                let Me = !1;
                for (let ee = 0; ee < Pe.length; ee++)
                  if (Pe[ee] > 65535) {
                    Me = !0;
                    break
                  } ee.depthSortedIndices = Me ? new Uint32Array(Pe) : new Uint16Array(Pe)
              }
              if (ee.facetDepthSortFunction = function(ee, Me) {
                  return Me.sqDistance - ee.sqDistance
                }, !ee.facetDepthSortFrom) {
                const Me = this.oW().activeCamera;
                ee.facetDepthSortFrom = Me ? Me.position : Ee.v.Zero()
              }
              ee.depthSortedFacets = [];
              for (let Me = 0; Me < ee.facetNb; Me++) {
                const Pe = {
                  ind: 3 * Me,
                  sqDistance: 0
                };
                ee.depthSortedFacets.push(Pe)
              }
              ee.invertedMatrix = Ee.e.Identity(), ee.facetDepthSortOrigin = Ee.v.Zero()
            }
            ee.bbSize.x = fe.maximum.x - fe.minimum.x > Se.e ? fe.maximum.x - fe.minimum.x : Se.e, ee.bbSize.y = fe.maximum.y - fe.minimum.y > Se.e ? fe.maximum.y - fe.minimum.y : Se.e, ee.bbSize.z = fe.maximum.z - fe.minimum.z > Se.e ? fe.maximum.z - fe.minimum.z : Se.e;
            let Fe = ee.bbSize.x > ee.bbSize.y ? ee.bbSize.x : ee.bbSize.y;
            if (Fe = Fe > ee.bbSize.z ? Fe : ee.bbSize.z, ee.subDiv.max = ee.partitioningSubdivisions, ee.subDiv.X = Math.floor(ee.subDiv.max * ee.bbSize.x / Fe), ee.subDiv.Y = Math.floor(ee.subDiv.max * ee.bbSize.y / Fe), ee.subDiv.Z = Math.floor(ee.subDiv.max * ee.bbSize.z / Fe), ee.subDiv.X = ee.subDiv.X < 1 ? 1 : ee.subDiv.X, ee.subDiv.Y = ee.subDiv.Y < 1 ? 1 : ee.subDiv.Y, ee.subDiv.Z = ee.subDiv.Z < 1 ? 1 : ee.subDiv.Z, ee.facetParameters.facetNormals = this.getFacetLocalNormals(), ee.facetParameters.facetPositions = this.getFacetLocalPositions(), ee.facetParameters.facetPartitioning = this.getFacetLocalPartitioning(), ee.facetParameters.bInfo = fe, ee.facetParameters.bbSize = ee.bbSize, ee.facetParameters.subDiv = ee.subDiv, ee.facetParameters.ratio = this.partitioningBBoxRatio, ee.facetParameters.depthSort = ee.facetDepthSort, ee.facetDepthSort && ee.facetDepthSortEnabled && (this.computeWorldMatrix(!0), this._worldMatrix.invertToRef(ee.invertedMatrix), Ee.v.TransformCoordinatesToRef(ee.facetDepthSortFrom, ee.invertedMatrix, ee.facetDepthSortOrigin), ee.facetParameters.distanceTo = ee.facetDepthSortOrigin), ee.facetParameters.depthSortedFacets = ee.depthSortedFacets, Be && Qe.c.ComputeNormals(Me, Pe, Be, ee.facetParameters), ee.facetDepthSort && ee.facetDepthSortEnabled) {
              ee.depthSortedFacets.sort(ee.facetDepthSortFunction);
              const Me = ee.depthSortedIndices.length / 3 | 0;
              for (let Be = 0; Be < Me; Be++) {
                const Me = ee.depthSortedFacets[Be].ind;
                ee.depthSortedIndices[3 * Be] = Pe[Me], ee.depthSortedIndices[3 * Be + 1] = Pe[Me + 1], ee.depthSortedIndices[3 * Be + 2] = Pe[Me + 2]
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
            const Me = Ee.v.Zero();
            return this.getFacetPositionToRef(ee, Me), Me
          }
          getFacetPositionToRef(ee, Me) {
            const Pe = this.getFacetLocalPositions()[ee],
              Be = this.getWorldMatrix();
            return Ee.v.TransformCoordinatesToRef(Pe, Be, Me), this
          }
          getFacetNormal(ee) {
            const Me = Ee.v.Zero();
            return this.getFacetNormalToRef(ee, Me), Me
          }
          getFacetNormalToRef(ee, Me) {
            const Pe = this.getFacetLocalNormals()[ee];
            return Ee.v.TransformNormalToRef(Pe, this.getWorldMatrix(), Me), this
          }
          getFacetsAtLocalCoordinates(ee, Me, Pe) {
            const Be = this.TY(),
              fe = this._internalAbstractMeshDataInfo._facetData,
              Ee = Math.floor((ee - Be.minimum.x * fe.partitioningBBoxRatio) * fe.subDiv.X * fe.partitioningBBoxRatio / fe.bbSize.x),
              Ne = Math.floor((Me - Be.minimum.y * fe.partitioningBBoxRatio) * fe.subDiv.Y * fe.partitioningBBoxRatio / fe.bbSize.y),
              Qe = Math.floor((Pe - Be.minimum.z * fe.partitioningBBoxRatio) * fe.subDiv.Z * fe.partitioningBBoxRatio / fe.bbSize.z);
            return Ee < 0 || Ee > fe.subDiv.max || Ne < 0 || Ne > fe.subDiv.max || Qe < 0 || Qe > fe.subDiv.max ? null : fe.facetPartitioning[Ee + fe.subDiv.max * Ne + fe.subDiv.max * fe.subDiv.max * Qe]
          }
          getClosestFacetAtCoordinates(ee, Me, Pe, Be) {
            let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Qe = this.getWorldMatrix(),
              Fe = Ee.o.Matrix[5];
            Qe.invertToRef(Fe);
            const ge = Ee.o.qd[8];
            Ee.v.TransformCoordinatesFromFloatsToRef(ee, Me, Pe, Fe, ge);
            const Ue = this.getClosestFacetAtLocalCoordinates(ge.x, ge.y, ge.z, Be, fe, Ne);
            return Be && Ee.v.TransformCoordinatesFromFloatsToRef(Be.x, Be.y, Be.z, Qe, Be), Ue
          }
          getClosestFacetAtLocalCoordinates(ee, Me, Pe, Be) {
            let fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              ie = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
              de = null;
            const me = this.getFacetLocalPositions(),
              Oe = this.getFacetLocalNormals(),
              Re = this.getFacetsAtLocalCoordinates(ee, Me, Pe);
            if (!Re) return null;
            let ue, Ze, Se, re, Ie = Number.MAX_VALUE;
            for (let De = 0; De < Re.length; De++) Ze = Re[De], Se = Oe[Ze], re = me[Ze], Qe = (ee - re.x) * Se.x + (Me - re.y) * Se.y + (Pe - re.z) * Se.z, (!ke || ke && ie && Qe >= 0 || ke && !ie && Qe <= 0) && (Qe = Se.x * re.x + Se.y * re.y + Se.z * re.z, Fe = -(Se.x * ee + Se.y * Me + Se.z * Pe - Qe) / (Se.x * Se.x + Se.y * Se.y + Se.z * Se.z), ge = ee + Se.x * Fe, Ue = Me + Se.y * Fe, Ke = Pe + Se.z * Fe, fe = ge - ee, Ee = Ue - Me, Ne = Ke - Pe, ue = fe * fe + Ee * Ee + Ne * Ne, ue < Ie && (Ie = ue, de = Ze, Be && (Be.x = ge, Be.y = Ue, Be.z = Ke)));
            return de
          }
          getFacetDataParameters() {
            return this._internalAbstractMeshDataInfo._facetData.facetParameters
          }
          disableFacetData() {
            const ee = this._internalAbstractMeshDataInfo._facetData;
            return ee.facetDataEnabled && (ee.facetDataEnabled = !1, ee.facetPositions = [], ee.facetNormals = [], ee.facetPartitioning = new Array, ee.facetParameters = {}, ee.depthSortedIndices = new Uint32Array(0)), this
          }
          updateIndices(ee, Me) {
            return this
          }
          createNormals(ee) {
            const Me = this.getVerticesData(Ne.k.PositionKind),
              Pe = this.VEe();
            let Be;
            return Be = this.isVerticesDataPresent(Ne.k.NormalKind) ? this.getVerticesData(Ne.k.NormalKind) : [], Qe.c.ComputeNormals(Me, Pe, Be, {
              useRightHandedSystem: this.oW().useRightHandedSystem
            }), this.setVerticesData(Ne.k.NormalKind, Be, ee), this
          }
          async optimizeIndicesAsync() {
            const ee = this.VEe();
            if (!ee) return this;
            const {
              OptimizeIndices: Me
            } = await Pe.e(685).then((() => Pe(56263)));
            return Me(ee), this.setIndices(ee, this.getTotalVertices()), this
          }
          alignWithNormal(ee, Me) {
            Me || (Me = re.d.Y);
            const Pe = Ee.o.qd[0],
              Be = Ee.o.qd[1];
            return Ee.v.CrossToRef(Me, ee, Be), Ee.v.CrossToRef(ee, Be, Pe), this.rotationQuaternion ? Ee.g.RotationQuaternionFromAxisToRef(Pe, ee, Be, this.rotationQuaternion) : Ee.v.RotationFromAxisToRef(Pe, ee, Be, this.rotation), this
          }
          _checkOcclusionQuery() {
            return !1
          }
          disableEdgesRendering() {
            throw (0, Oe.j)("EdgesRenderer")
          }
          enableEdgesRendering(ee, Me, Pe) {
            throw (0, Oe.j)("EdgesRenderer")
          }
          getConnectedParticleSystems() {
            return this._scene.GJ.filter((ee => ee.emitter === this))
          }
        }, (() => {
          const Pe = "function" === typeof Symbol && Symbol.metadata ? Object.create(ke[Symbol.metadata] ?? null) : void 0;
          Me = [De.j.filter((function() {
            return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && !Array.isArray(arguments.length <= 6 ? void 0 : arguments[6])
          }))], (0, Be.j)(ee, null, Me, {
            kind: "method",
            name: "_ApplySkeleton",
            static: !0,
            private: !1,
            access: {
              has: ee => "_ApplySkeleton" in ee,
              get: ee => ee._ApplySkeleton
            },
            metadata: Pe
          }, null, ie), Pe && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Pe
          })
        })(), ee.OCCLUSION_TYPE_NONE = ((0, Be.m)(ee, ie), 0), ee.OCCLUSION_TYPE_OPTIMISTIC = 1, ee.OCCLUSION_TYPE_STRICT = 2, ee.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, ee.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, ee.CULLINGSTRATEGY_STANDARD = 0, ee.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, ee.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, ee.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, ee.DefaultIsPickable = !0, ee
      })(),
      Xe = !1;

    function le() {
      Xe || (Xe = !0, (0, ve.h)("BABYLON.AbstractMesh", Je))
    }(ie = Je.prototype).createOrUpdateSubmeshesOctree ?? (ie.createOrUpdateSubmeshesOctree = (0, Oe.g)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (de = Je.prototype).getPhysicsImpostor ?? (de.getPhysicsImpostor = (0, Oe.g)("AbstractMesh", "getPhysicsImpostor")), (me = Je.prototype).setPhysicsLinkWith ?? (me.setPhysicsLinkWith = (0, Oe.g)("AbstractMesh", "setPhysicsLinkWith")), Object.getOwnPropertyDescriptor(Je.prototype, "occlusionRetryCount") || Object.defineProperty(Je.prototype, "occlusionRetryCount", (0, Oe.f)("AbstractMesh", "occlusionRetryCount")), Object.getOwnPropertyDescriptor(Je.prototype, "occlusionType") || Object.defineProperty(Je.prototype, "occlusionType", (0, Oe.f)("AbstractMesh", "occlusionType")), Object.getOwnPropertyDescriptor(Je.prototype, "occlusionQueryAlgorithmType") || Object.defineProperty(Je.prototype, "occlusionQueryAlgorithmType", (0, Oe.f)("AbstractMesh", "occlusionQueryAlgorithmType")), Object.getOwnPropertyDescriptor(Je.prototype, "isOccluded") || Object.defineProperty(Je.prototype, "isOccluded", (0, Oe.f)("AbstractMesh", "isOccluded")), Object.getOwnPropertyDescriptor(Je.prototype, "isOcclusionQueryInProgress") || Object.defineProperty(Je.prototype, "isOcclusionQueryInProgress", (0, Oe.f)("AbstractMesh", "isOcclusionQueryInProgress")), Object.getOwnPropertyDescriptor(Je.prototype, "forceRenderingWhenOccluded") || Object.defineProperty(Je.prototype, "forceRenderingWhenOccluded", (0, Oe.f)("AbstractMesh", "forceRenderingWhenOccluded")), Object.getOwnPropertyDescriptor(Je.prototype, "occlusionForRenderPassId") || Object.defineProperty(Je.prototype, "occlusionForRenderPassId", (0, Oe.f)("AbstractMesh", "occlusionForRenderPassId")), Object.getOwnPropertyDescriptor(Je.prototype, "decalMap") || Object.defineProperty(Je.prototype, "decalMap", (0, Oe.f)("AbstractMesh", "decalMap")), Object.getOwnPropertyDescriptor(Je.prototype, "VY") || Object.defineProperty(Je.prototype, "VY", (0, Oe.f)("AbstractMesh", "VY")), Object.getOwnPropertyDescriptor(Je.prototype, "physicsImpostor") || Object.defineProperty(Je.prototype, "physicsImpostor", (0, Oe.f)("AbstractMesh", "physicsImpostor")), Object.getOwnPropertyDescriptor(Je.prototype, "showBoundingBox") || Object.defineProperty(Je.prototype, "showBoundingBox", (0, Oe.f)("AbstractMesh", "showBoundingBox")), Object.getOwnPropertyDescriptor(Je.prototype, "edgesRenderer") || Object.defineProperty(Je.prototype, "edgesRenderer", (0, Oe.f)("AbstractMesh", "edgesRenderer")), Object.getOwnPropertyDescriptor(Je.prototype, "renderOutline") || Object.defineProperty(Je.prototype, "renderOutline", (0, Oe.f)("AbstractMesh", "renderOutline")), Object.getOwnPropertyDescriptor(Je.prototype, "renderOverlay") || Object.defineProperty(Je.prototype, "renderOverlay", (0, Oe.f)("AbstractMesh", "renderOverlay"))
  },
  43428: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Re
    });
    var Be = Pe(39549),
      fe = Pe(39674),
      Ee = Pe(43423),
      Ne = Pe(43146),
      Qe = Pe(43302),
      Fe = Pe(43435),
      ge = Pe(43307),
      Ue = Pe(43104),
      Ke = Pe(41287),
      ke = Pe(43034),
      ie = Pe(43319),
      de = Pe(39574),
      me = Pe(43442),
      Oe = Pe(43080);
    class Re {
      get boundingBias() {
        return this._boundingBias
      }
      set boundingBias(ee) {
        this._boundingBias ? this._boundingBias.tV(ee) : this._boundingBias = ee.clone(), this._updateBoundingInfo(!0, null)
      }
      static CreateGeometryForMesh(ee) {
        const Me = new Re(Re.RandomId(), ee.oW());
        return Me.applyToMesh(ee), Me
      }
      get meshes() {
        return this._meshes
      }
      constructor(ee, Me, Pe) {
        let fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
          minimum: new Be.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
          maximum: new Be.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
        }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Me || de.c.LastCreatedScene, this._scene && (this.id = ee, this.uniqueId = this._scene.getUniqueId(), this._engine = this._scene.xd(), this._meshes = [], this._vertexBuffers = {}, this._indices = [], this._updatable = fe, null !== Ne && (this._totalVertices = Ne), Pe ? this.setAllVerticesData(Pe, fe) : null === Ne && (this._totalVertices = 0), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObjects = {}), Ee && (this.applyToMesh(Ee), Ee.computeWorldMatrix(!0)))
      }
      get extend() {
        return this._extend
      }
      oW() {
        return this._scene
      }
      xd() {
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
        for (const Me in this._vertexBuffers) ee.add(this._vertexBuffers[Me].getWrapperBuffer());
        ee.forEach((ee => {
          ee._rebuild()
        }))
      }
      setAllVerticesData(ee, Me) {
        ee.applyToGeometry(this, Me), this._notifyUpdate()
      }
      setVerticesData(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 ? arguments[3] : void 0;
        Pe && Array.isArray(Me) && (Me = new Float32Array(Me));
        const fe = new Ne.k(this._engine, Me, ee, {
          updatable: Pe,
          postponeInternalCreation: 0 === this._meshes.length,
          stride: Be,
          label: "Geometry_" + this.id + "_" + ee
        });
        this.setVerticesBuffer(fe)
      }
      removeVerticesData(ee) {
        this._vertexBuffers[ee] && (this._vertexBuffers[ee].dispose(), delete this._vertexBuffers[ee]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
      }
      setVerticesBuffer(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const fe = ee.getKind();
        this._vertexBuffers[fe] && Pe && this._vertexBuffers[fe].dispose(), ee._buffer && ee._ownsBuffer && ee._buffer._increaseReferences(), this._vertexBuffers[fe] = ee;
        const Ee = this._meshes,
          Qe = Ee.length;
        if (fe === Ne.k.PositionKind) {
          this._totalVertices = Me ?? ee._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : ee.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
          const Pe = this._extend && this._extend.minimum || new Be.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
            fe = this._extend && this._extend.maximum || new Be.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
          for (let ee = 0; ee < Qe; ee++) {
            const Me = Ee[ee];
            Me.buildBoundingInfo(Pe, fe), Me._createGlobalSubMesh(Me.isUnIndexed), Me.computeWorldMatrix(!0), Me.synchronizeInstances()
          }
        }
        this._notifyUpdate(fe)
      }
      updateVerticesDataDirectly(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fe = this.getVertexBuffer(ee);
        fe && (fe.updateDirectly(Me, Pe, Be), this._notifyUpdate(ee))
      }
      updateVerticesData(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = this.getVertexBuffer(ee);
        Be && (Be.update(Me), ee === Ne.k.PositionKind && this._updateBoundingInfo(Pe, Me), this._notifyUpdate(ee))
      }
      _updateBoundingInfo(ee, Me) {
        if (ee && this._updateExtend(Me), this._resetPointsArrayCache(), ee) {
          const ee = this._meshes;
          for (const Me of ee) {
            Me.hasBoundingInfo ? Me.TY().reConstruct(this._extend.minimum, this._extend.maximum) : Me.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
            const ee = Me.aJ;
            for (const Me of ee) Me.refreshBoundingInfo()
          }
        }
      }
      _bind(ee, Me, Pe, Be) {
        if (!ee) return;
        void 0 === Me && (Me = this._indexBuffer);
        const fe = this.getVertexBuffers();
        if (!fe) return;
        if (Me != this._indexBuffer || !this._vertexArrayObjects && !Be) return void this._engine.bindBuffers(fe, Me, ee, Pe);
        const Ee = Be || this._vertexArrayObjects,
          Ne = this._engine;
        Ee[ee.key] || (Ee[ee.key] = Ne.recordVertexArrayObject(fe, Me, ee, Pe)), Ne.bindVertexArrayObject(Ee[ee.key], Me)
      }
      getTotalVertices() {
        return this.isReady() ? this._totalVertices : 0
      }
      getVerticesData(ee, Me, Pe) {
        const Be = this.getVertexBuffer(ee);
        return Be ? Be.getFloatData(this._totalVertices, Pe || Me && 1 !== this._meshes.length) : null
      }
      copyVerticesData(ee, Me) {
        const Pe = this.getVertexBuffer(ee);
        if (!Pe) return;
        Me[ee] || (Me[ee] = new Float32Array(this._totalVertices * Pe.getSize()));
        const Be = Pe.getData();
        Be && (0, Oe.f)(Be, Pe.getSize(), Pe.type, Pe.byteOffset, Pe.byteStride, Pe.normalized, this._totalVertices, Me[ee])
      }
      isVertexBufferUpdatable(ee) {
        const Me = this._vertexBuffers[ee];
        return !!Me && Me.isUpdatable()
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
        let Me;
        if (!this._vertexBuffers && this._delayInfo)
          for (Me in this._delayInfo) ee.push(Me);
        else
          for (Me in this._vertexBuffers) ee.push(Me);
        return ee
      }
      updateIndices(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._indexBuffer)
          if (this._indexBufferIsUpdatable) {
            const Be = ee.length !== this._indices.length;
            if (Pe || (this._indices = ee.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, ee, Me), Be)
              for (const ee of this._meshes) ee._createGlobalSubMesh(!0)
          } else this.setIndices(ee, null, !0)
      }
      setIndexBuffer(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = ee, this._totalVertices = Me, this._totalIndices = Pe, ee.is32Bits = null === Be ? Me > 65535 : Be;
        for (const fe of this._meshes) fe._createGlobalSubMesh(!0), fe.synchronizeInstances();
        this._notifyUpdate()
      }
      setIndices(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = ee, this._indexBufferIsUpdatable = Pe, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, Pe, "Geometry_" + this.id + "_IndexBuffer")), void 0 != Me && (this._totalVertices = Me);
        for (const fe of this._meshes) fe._createGlobalSubMesh(!Be), fe.synchronizeInstances();
        this._notifyUpdate()
      }
      getTotalIndices() {
        return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
      }
      VEe(ee, Me) {
        if (!this.isReady()) return null;
        const Pe = this._indices;
        return Me || ee && 1 !== this._meshes.length ? Pe.slice() : Pe
      }
      getIndexBuffer() {
        return this.isReady() ? this._indexBuffer : null
      }
      _releaseVertexArrayObject() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        ee && this._vertexArrayObjects && this._vertexArrayObjects[ee.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[ee.key]), delete this._vertexArrayObjects[ee.key])
      }
      releaseForMesh(ee, Me) {
        const Pe = this._meshes,
          Be = Pe.indexOf(ee); - 1 !== Be && (Pe.splice(Be, 1), this._vertexArrayObjects && ee._invalidateInstanceVertexArrayObject(), ee._geometry = null, 0 === Pe.length && Me && this.dispose())
      }
      applyToMesh(ee) {
        if (ee._geometry === this) return;
        const Me = ee._geometry;
        Me && Me.releaseForMesh(ee), this._vertexArrayObjects && ee._invalidateInstanceVertexArrayObject();
        const Pe = this._meshes;
        ee._geometry = this, ee._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), Pe.push(ee), this.isReady() ? this._applyToMesh(ee) : this._boundingInfo && ee.setBoundingInfo(this._boundingInfo)
      }
      _updateExtend() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
          minimum: this._boundingInfo.minimum.clone(),
          maximum: this._boundingInfo.maximum.clone()
        };
        else {
          if (!ee && (ee = this.getVerticesData(Ne.k.PositionKind), !ee)) return;
          this._extend = (0, ie.f)(ee, 0, this._totalVertices, this.boundingBias, 3)
        }
      }
      _applyToMesh(ee) {
        for (const Me in this._vertexBuffers) {
          const Pe = this._vertexBuffers[Me];
          Pe._buffer.getBuffer() || Pe.create(), Me === Ne.k.PositionKind && (this._extend || this._updateExtend(), ee.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ee._createGlobalSubMesh(ee.isUnIndexed), ee._updateBoundingInfo())
        }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), ee._syncGeometryWithMorphTargetManager(), ee.synchronizeInstances()
      }
      _notifyUpdate(ee) {
        this.onGeometryUpdated && this.onGeometryUpdated(this, ee), this._vertexArrayObjects && this._disposeVertexArrayObjects();
        for (const Me of this._meshes) Me._markSubMeshesAsAttributesDirty()
      }
      load(ee, Me) {
        2 !== this.delayLoadState && (this.isReady() ? Me && Me() : (this.delayLoadState = 2, this._queueLoad(ee, Me)))
      }
      _queueLoad(ee, Me) {
        this.delayLoadingFile && (ee.addPendingData(this), (async () => {
          try {
            const Pe = await ee._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
            if (!this._delayLoadingFunction) return void ee.removePendingData(this);
            this._delayLoadingFunction(JSON.parse(Pe), this), this.delayLoadState = 1, this._delayInfo = [], ee.removePendingData(this);
            const Be = this._meshes,
              fe = Be.length;
            for (let ee = 0; ee < fe; ee++) this._applyToMesh(Be[ee]);
            Me && Me()
          } catch (Pe) {
            ee.removePendingData(this), ee.mG || Ke.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${Pe}`)
          }
        })())
      }
      toLeftHanded() {
        const ee = this.VEe(!1);
        if (null != ee && ee.length > 0) {
          for (let Me = 0; Me < ee.length; Me += 3) {
            const Pe = ee[Me + 0];
            ee[Me + 0] = ee[Me + 2], ee[Me + 2] = Pe
          }
          this.setIndices(ee)
        }
        const Me = this.getVerticesData(Ne.k.PositionKind, !1);
        if (null != Me && Me.length > 0) {
          for (let ee = 0; ee < Me.length; ee += 3) Me[ee + 2] = -Me[ee + 2];
          this.setVerticesData(Ne.k.PositionKind, Me, !1)
        }
        const Pe = this.getVerticesData(Ne.k.NormalKind, !1);
        if (null != Pe && Pe.length > 0) {
          for (let ee = 0; ee < Pe.length; ee += 3) Pe[ee + 2] = -Pe[ee + 2];
          this.setVerticesData(Ne.k.NormalKind, Pe, !1)
        }
      }
      _resetPointsArrayCache() {
        this._positions = null
      }
      _generatePointsArray() {
        if (this._positions) return !0;
        const ee = this.getVerticesData(Ne.k.PositionKind);
        if (!ee || 0 === ee.length) return !1;
        for (let Me = 3 * this._positionsCache.length, Pe = this._positionsCache.length; Me < ee.length; Me += 3, ++Pe) this._positionsCache[Pe] = Be.v.FromArray(ee, Me);
        for (let Me = 0, Pe = 0; Me < ee.length; Me += 3, ++Pe) this._positionsCache[Pe].set(ee[0 + Me], ee[1 + Me], ee[2 + Me]);
        return this._positionsCache.length = ee.length / 3, this._positions = this._positionsCache, !0
      }
      mG() {
        return this._isDisposed
      }
      _disposeVertexArrayObjects() {
        if (this._vertexArrayObjects) {
          for (const Pe in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[Pe]);
          this._vertexArrayObjects = {};
          const ee = this._meshes,
            Me = ee.length;
          for (let Pe = 0; Pe < Me; Pe++) ee[Pe]._invalidateInstanceVertexArrayObject()
        }
      }
      dispose() {
        const ee = this._meshes,
          Me = ee.length;
        let Pe;
        for (Pe = 0; Pe < Me; Pe++) this.releaseForMesh(ee[Pe]);
        this._meshes.length = 0, this._disposeVertexArrayObjects();
        for (const Be in this._vertexBuffers) this._vertexBuffers[Be].dispose();
        if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayInfo = [], this._boundingInfo = null, this._scene.removeGeometry(this), this._parentContainer) {
          const ee = this._parentContainer.geometries.indexOf(this);
          ee > -1 && this._parentContainer.geometries.splice(ee, 1), this._parentContainer = null
        }
        this._isDisposed = !0
      }
      copy(ee) {
        const Me = new Re(ee, this._scene),
          Pe = this.VEe(void 0, !0);
        Pe && Me.setIndices(Pe);
        let Be, fe = !1;
        for (Be in this._vertexBuffers) {
          const ee = this.getVertexBuffer(Be),
            Pe = ee.getData();
          if (!Pe) continue;
          const Ee = ee.isUpdatable(),
            Qe = ee.getSize(),
            {
              type: Fe,
              byteOffset: ge,
              byteStride: Ue,
              normalized: Ke
            } = ee;
          fe = fe || Ee;
          let ke = this._totalVertices;
          if (ee.getIsInstanced()) {
            let ee;
            ee = Pe instanceof Array ? 4 * Pe.length : Pe.byteLength, ke = ee / Ue
          }
          const ie = (0, Oe.r)(Pe, Qe, Fe, ge, Ue, ke, !0),
            de = new Ne.k(this._engine, ie, Be, {
              updatable: Ee,
              useBytes: !1,
              stride: Qe,
              size: Qe,
              offset: 0,
              type: Fe,
              normalized: Ke,
              takeBufferOwnership: !0,
              instanced: ee.getIsInstanced()
            });
          Me.setVerticesBuffer(de, ke)
        }
        for (Be in Me._updatable = fe, Me.delayLoadState = this.delayLoadState, Me.delayLoadingFile = this.delayLoadingFile, Me._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) Me._delayInfo = Me._delayInfo || [], Me._delayInfo.push(Be);
        return Me._boundingInfo = new ge.d(this._extend.minimum, this._extend.maximum), Me
      }
      serialize() {
        const ee = {};
        return ee.id = this.id, ee.uniqueId = this.uniqueId, ee.updatable = this._updatable, ke.c && ke.c.HasTags(this) && (ee.tags = ke.c.GetTags(this)), ee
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
        return this.isVerticesDataPresent(Ne.k.PositionKind) && (ee.positions = this._toNumberArray(this.getVerticesData(Ne.k.PositionKind)), this.isVertexBufferUpdatable(Ne.k.PositionKind) && (ee.positionsUpdatable = !0)), this.isVerticesDataPresent(Ne.k.NormalKind) && (ee.normals = this._toNumberArray(this.getVerticesData(Ne.k.NormalKind)), this.isVertexBufferUpdatable(Ne.k.NormalKind) && (ee.normalsUpdatable = !0)), this.isVerticesDataPresent(Ne.k.TangentKind) && (ee.tangents = this._toNumberArray(this.getVerticesData(Ne.k.TangentKind)), this.isVertexBufferUpdatable(Ne.k.TangentKind) && (ee.tangentsUpdatable = !0)), this.isVerticesDataPresent(Ne.k.UVKind) && (ee.uvs = this._toNumberArray(this.getVerticesData(Ne.k.UVKind)), this.isVertexBufferUpdatable(Ne.k.UVKind) && (ee.uvsUpdatable = !0)), this.isVerticesDataPresent(Ne.k.UV2Kind) && (ee.uvs2 = this._toNumberArray(this.getVerticesData(Ne.k.UV2Kind)), this.isVertexBufferUpdatable(Ne.k.UV2Kind) && (ee.uvs2Updatable = !0)), this.isVerticesDataPresent(Ne.k.UV3Kind) && (ee.uvs3 = this._toNumberArray(this.getVerticesData(Ne.k.UV3Kind)), this.isVertexBufferUpdatable(Ne.k.UV3Kind) && (ee.uvs3Updatable = !0)), this.isVerticesDataPresent(Ne.k.UV4Kind) && (ee.uvs4 = this._toNumberArray(this.getVerticesData(Ne.k.UV4Kind)), this.isVertexBufferUpdatable(Ne.k.UV4Kind) && (ee.uvs4Updatable = !0)), this.isVerticesDataPresent(Ne.k.UV5Kind) && (ee.uvs5 = this._toNumberArray(this.getVerticesData(Ne.k.UV5Kind)), this.isVertexBufferUpdatable(Ne.k.UV5Kind) && (ee.uvs5Updatable = !0)), this.isVerticesDataPresent(Ne.k.UV6Kind) && (ee.uvs6 = this._toNumberArray(this.getVerticesData(Ne.k.UV6Kind)), this.isVertexBufferUpdatable(Ne.k.UV6Kind) && (ee.uvs6Updatable = !0)), this.isVerticesDataPresent(Ne.k.ColorKind) && (ee.colors = this._toNumberArray(this.getVerticesData(Ne.k.ColorKind)), this.isVertexBufferUpdatable(Ne.k.ColorKind) && (ee.colorsUpdatable = !0)), this.isVerticesDataPresent(Ne.k.MatricesIndicesKind) && (ee.matricesIndices = this._toNumberArray(this.getVerticesData(Ne.k.MatricesIndicesKind)), ee.matricesIndicesExpanded = !0, this.isVertexBufferUpdatable(Ne.k.MatricesIndicesKind) && (ee.matricesIndicesUpdatable = !0)), this.isVerticesDataPresent(Ne.k.MatricesWeightsKind) && (ee.matricesWeights = this._toNumberArray(this.getVerticesData(Ne.k.MatricesWeightsKind)), this.isVertexBufferUpdatable(Ne.k.MatricesWeightsKind) && (ee.matricesWeightsUpdatable = !0)), ee.indices = this._toNumberArray(this.VEe()), ee
      }
      static ExtractFromMesh(ee, Me) {
        const Pe = ee._geometry;
        return Pe ? Pe.copy(Me) : null
      }
      static RandomId() {
        return Ue.f.RandomId()
      }
      static _GetGeometryByLoadedUniqueId(ee, Me) {
        for (let Pe = 0; Pe < Me.geometries.length; Pe++)
          if (Me.geometries[Pe]._loadedUniqueId === ee) return Me.geometries[Pe];
        return null
      }
      static _ImportGeometry(ee, Me) {
        const Pe = Me.oW(),
          Be = ee.geometryUniqueId,
          Ee = ee.geometryId;
        if (Be || Ee) {
          const ee = Be ? this._GetGeometryByLoadedUniqueId(Be, Pe) : Pe.getGeometryById(Ee);
          ee && ee.applyToMesh(Me)
        } else if (ee instanceof ArrayBuffer) {
          const Pe = Me._binaryInfo;
          if (Pe.positionsAttrDesc && Pe.positionsAttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.positionsAttrDesc.offset, Pe.positionsAttrDesc.count);
            Me.setVerticesData(Ne.k.PositionKind, Be, !1)
          }
          if (Pe.normalsAttrDesc && Pe.normalsAttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.normalsAttrDesc.offset, Pe.normalsAttrDesc.count);
            Me.setVerticesData(Ne.k.NormalKind, Be, !1)
          }
          if (Pe.tangetsAttrDesc && Pe.tangetsAttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.tangetsAttrDesc.offset, Pe.tangetsAttrDesc.count);
            Me.setVerticesData(Ne.k.TangentKind, Be, !1)
          }
          if (Pe.uvsAttrDesc && Pe.uvsAttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.uvsAttrDesc.offset, Pe.uvsAttrDesc.count);
            if (me.e)
              for (let ee = 1; ee < Be.length; ee += 2) Be[ee] = 1 - Be[ee];
            Me.setVerticesData(Ne.k.UVKind, Be, !1)
          }
          if (Pe.uvs2AttrDesc && Pe.uvs2AttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.uvs2AttrDesc.offset, Pe.uvs2AttrDesc.count);
            if (me.e)
              for (let ee = 1; ee < Be.length; ee += 2) Be[ee] = 1 - Be[ee];
            Me.setVerticesData(Ne.k.UV2Kind, Be, !1)
          }
          if (Pe.uvs3AttrDesc && Pe.uvs3AttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.uvs3AttrDesc.offset, Pe.uvs3AttrDesc.count);
            if (me.e)
              for (let ee = 1; ee < Be.length; ee += 2) Be[ee] = 1 - Be[ee];
            Me.setVerticesData(Ne.k.UV3Kind, Be, !1)
          }
          if (Pe.uvs4AttrDesc && Pe.uvs4AttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.uvs4AttrDesc.offset, Pe.uvs4AttrDesc.count);
            if (me.e)
              for (let ee = 1; ee < Be.length; ee += 2) Be[ee] = 1 - Be[ee];
            Me.setVerticesData(Ne.k.UV4Kind, Be, !1)
          }
          if (Pe.uvs5AttrDesc && Pe.uvs5AttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.uvs5AttrDesc.offset, Pe.uvs5AttrDesc.count);
            if (me.e)
              for (let ee = 1; ee < Be.length; ee += 2) Be[ee] = 1 - Be[ee];
            Me.setVerticesData(Ne.k.UV5Kind, Be, !1)
          }
          if (Pe.uvs6AttrDesc && Pe.uvs6AttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.uvs6AttrDesc.offset, Pe.uvs6AttrDesc.count);
            if (me.e)
              for (let ee = 1; ee < Be.length; ee += 2) Be[ee] = 1 - Be[ee];
            Me.setVerticesData(Ne.k.UV6Kind, Be, !1)
          }
          if (Pe.colorsAttrDesc && Pe.colorsAttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.colorsAttrDesc.offset, Pe.colorsAttrDesc.count);
            Me.setVerticesData(Ne.k.ColorKind, Be, !1, Pe.colorsAttrDesc.stride)
          }
          if (Pe.matricesIndicesAttrDesc && Pe.matricesIndicesAttrDesc.count > 0) {
            const Be = new Int32Array(ee, Pe.matricesIndicesAttrDesc.offset, Pe.matricesIndicesAttrDesc.count),
              fe = [];
            for (let ee = 0; ee < Be.length; ee++) {
              const Me = Be[ee];
              fe.push(255 & Me), fe.push((65280 & Me) >> 8), fe.push((16711680 & Me) >> 16), fe.push(Me >> 24 & 255)
            }
            Me.setVerticesData(Ne.k.MatricesIndicesKind, fe, !1)
          }
          if (Pe.matricesIndicesExtraAttrDesc && Pe.matricesIndicesExtraAttrDesc.count > 0) {
            const Be = new Int32Array(ee, Pe.matricesIndicesExtraAttrDesc.offset, Pe.matricesIndicesExtraAttrDesc.count),
              fe = [];
            for (let ee = 0; ee < Be.length; ee++) {
              const Me = Be[ee];
              fe.push(255 & Me), fe.push((65280 & Me) >> 8), fe.push((16711680 & Me) >> 16), fe.push(Me >> 24 & 255)
            }
            Me.setVerticesData(Ne.k.MatricesIndicesExtraKind, fe, !1)
          }
          if (Pe.matricesWeightsAttrDesc && Pe.matricesWeightsAttrDesc.count > 0) {
            const Be = new Float32Array(ee, Pe.matricesWeightsAttrDesc.offset, Pe.matricesWeightsAttrDesc.count);
            Me.setVerticesData(Ne.k.MatricesWeightsKind, Be, !1)
          }
          if (Pe.indicesAttrDesc && Pe.indicesAttrDesc.count > 0) {
            const Be = new Int32Array(ee, Pe.indicesAttrDesc.offset, Pe.indicesAttrDesc.count);
            Me.setIndices(Be, null)
          }
          if (Pe.subMeshesAttrDesc && Pe.subMeshesAttrDesc.count > 0) {
            const Be = new Int32Array(ee, Pe.subMeshesAttrDesc.offset, 5 * Pe.subMeshesAttrDesc.count);
            Me.aJ = [];
            for (let ee = 0; ee < Pe.subMeshesAttrDesc.count; ee++) {
              const Pe = Be[5 * ee + 0],
                fe = Be[5 * ee + 1],
                Ee = Be[5 * ee + 2],
                Ne = Be[5 * ee + 3],
                Fe = Be[5 * ee + 4];
              Qe.e.AddToMesh(Pe, fe, Ee, Ne, Fe, Me)
            }
          }
        } else if (ee.positions && ee.normals && ee.indices) {
          if (Me.setVerticesData(Ne.k.PositionKind, ee.positions, ee.positions._updatable || ee.positionsUpdatable), Me.setVerticesData(Ne.k.NormalKind, ee.normals, ee.normals._updatable || ee.normalsUpdatable), ee.tangents && Me.setVerticesData(Ne.k.TangentKind, ee.tangents, ee.tangents._updatable || ee.tangentsUpdatable), ee.uvs && Me.setVerticesData(Ne.k.UVKind, ee.uvs, ee.uvs._updatable || ee.uvsUpdatable), ee.uvs2 && Me.setVerticesData(Ne.k.UV2Kind, ee.uvs2, ee.uvs2._updatable || ee.uvs2Updatable), ee.uvs3 && Me.setVerticesData(Ne.k.UV3Kind, ee.uvs3, ee.uvs3._updatable || ee.uvs3Updatable), ee.uvs4 && Me.setVerticesData(Ne.k.UV4Kind, ee.uvs4, ee.uvs4._updatable || ee.uvs4Updatable), ee.uvs5 && Me.setVerticesData(Ne.k.UV5Kind, ee.uvs5, ee.uvs5._updatable || ee.uvs5Updatable), ee.uvs6 && Me.setVerticesData(Ne.k.UV6Kind, ee.uvs6, ee.uvs6._updatable || ee.uvs6Updatable), ee.colors && Me.setVerticesData(Ne.k.ColorKind, fe.c.CheckColors4(ee.colors, ee.positions.length / 3), ee.colors._updatable), ee.matricesIndices)
            if (ee.matricesIndices._isExpanded || ee.matricesIndicesExpanded) delete ee.matricesIndices._isExpanded, delete ee.matricesIndicesExpanded, Me.setVerticesData(Ne.k.MatricesIndicesKind, ee.matricesIndices, ee.matricesIndices._updatable || ee.matricesIndicesUpdatable);
            else {
              const Pe = [];
              for (let Me = 0; Me < ee.matricesIndices.length; Me++) {
                const Be = ee.matricesIndices[Me];
                Pe.push(255 & Be), Pe.push((65280 & Be) >> 8), Pe.push((16711680 & Be) >> 16), Pe.push(Be >> 24 & 255)
              }
              Me.setVerticesData(Ne.k.MatricesIndicesKind, Pe, ee.matricesIndices._updatable || ee.matricesIndicesUpdatable)
            } if (ee.matricesIndicesExtra)
            if (ee.matricesIndicesExtraExpanded || ee.matricesIndicesExtra._isExpanded) delete ee.matricesIndices._isExpanded, delete ee.matricesIndicesExtraExpanded, Me.setVerticesData(Ne.k.MatricesIndicesExtraKind, ee.matricesIndicesExtra, ee.matricesIndicesExtra._updatable || ee.matricesIndicesExtraUpdatable);
            else {
              const Pe = [];
              for (let Me = 0; Me < ee.matricesIndicesExtra.length; Me++) {
                const Be = ee.matricesIndicesExtra[Me];
                Pe.push(255 & Be), Pe.push((65280 & Be) >> 8), Pe.push((16711680 & Be) >> 16), Pe.push(Be >> 24 & 255)
              }
              Me.setVerticesData(Ne.k.MatricesIndicesExtraKind, Pe, ee.matricesIndicesExtra._updatable || ee.matricesIndicesExtraUpdatable)
            } ee.matricesWeights && (Re._CleanMatricesWeights(ee, Me), Me.setVerticesData(Ne.k.MatricesWeightsKind, ee.matricesWeights, ee.matricesWeights._updatable)), ee.matricesWeightsExtra && Me.setVerticesData(Ne.k.MatricesWeightsExtraKind, ee.matricesWeightsExtra, ee.matricesWeights._updatable), Me.setIndices(ee.indices, null)
        }
        if (ee.aJ) {
          Me.aJ = [];
          for (let Pe = 0; Pe < ee.aJ.length; Pe++) {
            const Be = ee.aJ[Pe];
            Qe.e.AddToMesh(Be.materialIndex, Be.verticesStart, Be.verticesCount, Be.indexStart, Be.indexCount, Me)
          }
        }
        Me._shouldGenerateFlatShading && (Me.convertToFlatShadedMesh(), Me._shouldGenerateFlatShading = !1), Me.computeWorldMatrix(!0), Pe.onMeshImportedObservable.notifyObservers(Me)
      }
      static _CleanMatricesWeights(ee, Me) {
        const Pe = .001;
        if (!Fe.b.CleanBoneMatrixWeights) return;
        let Be;
        if (!(ee.skeletonId > -1)) return;
        {
          const Pe = Me.oW().getLastSkeletonById(ee.skeletonId);
          if (!Pe) return;
          Be = Pe.bones.length
        }
        const fe = Me.getVerticesData(Ne.k.MatricesIndicesKind),
          Ee = Me.getVerticesData(Ne.k.MatricesIndicesExtraKind),
          Qe = ee.matricesWeights,
          ge = ee.matricesWeightsExtra,
          Ue = ee.numBoneInfluencer,
          Ke = Qe.length;
        for (let Ne = 0; Ne < Ke; Ne += 4) {
          let ee = 0,
            Me = -1;
          for (let Be = 0; Be < 4; Be++) {
            const fe = Qe[Ne + Be];
            ee += fe, fe < Pe && Me < 0 && (Me = Be)
          }
          if (ge)
            for (let Be = 0; Be < 4; Be++) {
              const fe = ge[Ne + Be];
              ee += fe, fe < Pe && Me < 0 && (Me = Be + 4)
            }
          if ((Me < 0 || Me > Ue - 1) && (Me = Ue - 1), ee > Pe) {
            const Me = 1 / ee;
            for (let ee = 0; ee < 4; ee++) Qe[Ne + ee] *= Me;
            if (ge)
              for (let ee = 0; ee < 4; ee++) ge[Ne + ee] *= Me
          } else Me >= 4 ? (ge[Ne + Me - 4] = 1 - ee, Ee[Ne + Me - 4] = Be) : (Qe[Ne + Me] = 1 - ee, fe[Ne + Me] = Be)
        }
        Me.setVerticesData(Ne.k.MatricesIndicesKind, fe), ee.matricesWeightsExtra && Me.setVerticesData(Ne.k.MatricesIndicesExtraKind, Ee)
      }
      static Parse(ee, Me, Pe) {
        const fe = new Re(ee.id, Me, void 0, ee.updatable);
        return fe._loadedUniqueId = ee.uniqueId, ke.c && ke.c.AddTagsTo(fe, ee.tags), ee.delayLoadingFile ? (fe.delayLoadState = 4, fe.delayLoadingFile = Pe + ee.delayLoadingFile, fe._boundingInfo = new ge.d(Be.v.FromArray(ee.boundingBoxMinimum), Be.v.FromArray(ee.boundingBoxMaximum)), fe._delayInfo = [], ee.hasUVs && fe._delayInfo.push(Ne.k.UVKind), ee.hasUVs2 && fe._delayInfo.push(Ne.k.UV2Kind), ee.hasUVs3 && fe._delayInfo.push(Ne.k.UV3Kind), ee.hasUVs4 && fe._delayInfo.push(Ne.k.UV4Kind), ee.hasUVs5 && fe._delayInfo.push(Ne.k.UV5Kind), ee.hasUVs6 && fe._delayInfo.push(Ne.k.UV6Kind), ee.hasColors && fe._delayInfo.push(Ne.k.ColorKind), ee.hasMatricesIndices && fe._delayInfo.push(Ne.k.MatricesIndicesKind), ee.hasMatricesWeights && fe._delayInfo.push(Ne.k.MatricesWeightsKind), fe._delayLoadingFunction = Ee.c.ImportVertexData) : Ee.c.ImportVertexData(ee, fe), Me.pushGeometry(fe, !0), fe
      }
    }
  },
  43473: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ke,
      e: () => de
    });
    var Be = Pe(39549),
      fe = Pe(41287),
      Ee = Pe(43445),
      Ne = Pe(43411),
      Qe = Pe(41285),
      Fe = Pe(43447),
      ge = Pe(43146),
      Ue = Pe(39593);
    class Ke extends Ee.c {
      constructor(ee, Me) {
        super(ee, Me.oW()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Me.HMe(this), this._sourceMesh = Me, this._unIndexed = Me._unIndexed, this.position.tV(Me.position), this.rotation.tV(Me.rotation), this.uK.tV(Me.uK), Me.rotationQuaternion && (this.rotationQuaternion = Me.rotationQuaternion.clone()), this.animations = Me.animations.slice();
        for (const Pe of Me.getAnimationRanges()) null != Pe && this.createAnimationRange(Pe.name, Pe.from, Pe.to);
        if (this.infiniteDistance = Me.infiniteDistance, this.setPivotMatrix(Me.getPivotMatrix()), Me.skeleton || Me.morphTargetManager || !Me.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
        else {
          const ee = Me.TY();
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
        this._sourceMesh?.receiveShadows !== ee && fe.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
      }
      get material() {
        return this._sourceMesh.material
      }
      set material(ee) {
        this._sourceMesh?.material !== ee && fe.d.Warn("Setting material on an instanced mesh has no effect")
      }
      get visibility() {
        return this._sourceMesh.visibility
      }
      set visibility(ee) {
        this._sourceMesh?.visibility !== ee && fe.d.Warn("Setting visibility on an instanced mesh has no effect")
      }
      get skeleton() {
        return this._sourceMesh.skeleton
      }
      set skeleton(ee) {
        this._sourceMesh?.skeleton !== ee && fe.d.Warn("Setting skeleton on an instanced mesh has no effect")
      }
      get renderingGroupId() {
        return this._sourceMesh.renderingGroupId
      }
      set renderingGroupId(ee) {
        this._sourceMesh && ee !== this._sourceMesh.renderingGroupId && fe.d.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
      }
      get meshBlendingTag() {
        return this._sourceMesh.meshBlendingTag
      }
      set meshBlendingTag(ee) {
        this._sourceMesh && ee !== this._sourceMesh.meshBlendingTag && fe.d.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
      }
      getTotalVertices() {
        return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
      }
      getTotalIndices() {
        return this._sourceMesh.getTotalIndices()
      }
      get Bge() {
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
      getVerticesData(ee, Me, Pe) {
        return this._sourceMesh.getVerticesData(ee, Me, Pe)
      }
      copyVerticesData(ee, Me) {
        this._sourceMesh.copyVerticesData(ee, Me)
      }
      getVertexBuffer(ee, Me) {
        return this._sourceMesh.getVertexBuffer(ee, Me)
      }
      setVerticesData(ee, Me, Pe, Be) {
        return this.Bge && this.Bge.setVerticesData(ee, Me, Pe, Be), this.Bge
      }
      updateVerticesData(ee, Me, Pe, Be) {
        return this.Bge && this.Bge.updateVerticesData(ee, Me, Pe, Be), this.Bge
      }
      setIndices(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.Bge && this.Bge.setIndices(ee, Me), this.Bge
      }
      isVerticesDataPresent(ee) {
        return this._sourceMesh.isVerticesDataPresent(ee)
      }
      VEe() {
        return this._sourceMesh.VEe()
      }
      get _positions() {
        return this._sourceMesh._positions
      }
      refreshBoundingInfo() {
        let ee, Me = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.TY().isLocked) return this;
        ee = "object" === typeof Me ? Me : {
          applySkeleton: Me,
          applyMorph: Pe
        };
        const Be = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._sourceMesh._getData(ee, null, ge.k.PositionKind), Be), this
      }
      _preActivate() {
        return this._currentLOD && this._currentLOD._preActivate(), this
      }
      _activate(ee, Me) {
        if (super._activate(ee, Me), this._sourceMesh.aJ || fe.d.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
          if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
          if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, ee), Me) {
            if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
          } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
        }
        return !1
      }
      _postActivate() {
        this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())) : this._edgesRenderer && this._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup && this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)
      }
      getWorldMatrix() {
        if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== Fe.e.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
          this._billboardWorldMatrix || (this._billboardWorldMatrix = new Be.e);
          const ee = this._currentLOD._masterMesh;
          return this._currentLOD._masterMesh = this, Be.o.qd[7].tV(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.tV(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.tV(Be.o.qd[7]), this._currentLOD._masterMesh = ee, this._billboardWorldMatrix
        }
        return super.getWorldMatrix()
      }
      get pW() {
        return !0
      }
      getLOD(ee) {
        if (!ee) return this;
        const Me = this.Bge.getLODLevels();
        if (Me && 0 !== Me.length) {
          const Me = this.TY();
          this._currentLOD = this.Bge.getLOD(ee, Me.GFe)
        } else this._currentLOD = this.Bge;
        return this._currentLOD
      }
      _preActivateForIntermediateRendering(ee) {
        return this.Bge._preActivateForIntermediateRendering(ee)
      }
      _syncSubMeshes() {
        if (this.releaseSubMeshes(), this._sourceMesh.aJ)
          for (let ee = 0; ee < this._sourceMesh.aJ.length; ee++) this._sourceMesh.aJ[ee].clone(this, this._sourceMesh);
        return this
      }
      _generatePointsArray() {
        return this._sourceMesh._generatePointsArray()
      }
      _updateBoundingInfo() {
        return this.hasBoundingInfo ? this.TY().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
      }
      clone(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Be = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(ee);
        if (Qe.c.DeepCopy(this, Be, ["name", "aJ", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "Bge", "pW", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "Pge", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "Kge", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "hasBoundingInfo", "geometry"], []), Me && (Be.parent = Me), !Pe)
          for (let fe = 0; fe < this.oW().meshes.length; fe++) {
            const ee = this.oW().meshes[fe];
            ee.parent === this && ee.clone(ee.name, Be)
          }
        return Be.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(Be), Be
      }
      dispose(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._sourceMesh.zMe(this), super.dispose(ee, Me)
      }
      _serializeAsParent(ee) {
        super._serializeAsParent(ee), ee.parentId = this._sourceMesh.uniqueId, ee.parentInstanceIndex = this._indexInSourceMeshInstanceArray
      }
      instantiateHierarchy() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Be = this.clone("Clone of " + (this.name || this.id), ee || this.parent, !0, Me && Me.newSourcedMesh);
        Be && Pe && Pe(this, Be);
        for (const fe of this.getChildTransformNodes(!0)) fe.instantiateHierarchy(Be, Me, Pe);
        return Be
      }
    }
    let ke = !1;

    function ie(ee, Me, Pe, Be, fe) {
      for (let Ee = 0; Ee < Me.length; Ee++) {
        const Ne = ee[Me[Ee]] ?? 0,
          Qe = fe + Pe[Ee];
        Ne.toArray ? Ne.toArray(Be, Qe) : Ne.copyToArray ? Ne.copyToArray(Be, Qe) : Be[Qe] = Ne
      }
    }

    function de() {
      ke || (ke = !0, Ne.c._instancedMeshFactory = (ee, Me) => {
        const Pe = new Ke(ee, Me);
        if (Me.VY) {
          Pe.VY = {};
          for (const ee in Me.VY) Pe.VY[ee] = Me.VY[ee]
        }
        return Pe
      }, Ne.c.prototype.lY = function(ee, Me) {
        if (!this.VY) {
          this.VY = {};
          for (const ee of this.instances) ee.VY = {}
        }
        this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
          data: {},
          vertexBuffers: {},
          strides: {},
          sizes: {},
          vertexArrayObjects: this.xd().getCaps().vertexArrayObject ? {} : void 0
        }), this.VY[ee] = null, this._userInstancedBuffersStorage.strides[ee] = Me;
        const Pe = this._userInstancedBuffersStorage;
        Pe.interleavedKinds = [], Pe.interleavedOffsets = [], Pe.interleavedRowStride = 0;
        for (const Be in Pe.strides) Pe.interleavedKinds.push(Be), Pe.interleavedOffsets.push(Pe.interleavedRowStride), Pe.interleavedRowStride += Pe.strides[Be];
        Pe.interleavedData = new Float32Array(32 * Pe.interleavedRowStride);
        for (const Be in Pe.interleavedBuffers) Pe.interleavedBuffers[Be].buffer.dispose();
        Pe.interleavedBuffers = {}, Pe.vertexBuffers[ee] = null;
        for (const Be of this.instances) Be.VY[ee] = null;
        this._invalidateInstanceVertexArrayObject(), this._markSubMeshesAsAttributesDirty()
      }, Ne.c.prototype._processInstancedBuffers = function(ee, Me) {
        const Pe = this._userInstancedBuffersStorage,
          Be = Pe.interleavedRowStride;
        if (!Be) return;
        const fe = ee ? ee.length : 0,
          Ee = (fe + 1) * Be;
        let Ne = Pe.interleavedData;
        if (Ne.length < Ee) {
          let ee = Ne.length;
          for (; ee < Ee;) ee *= 2;
          Ne = Pe.interleavedData = new Float32Array(ee)
        }
        const Qe = Pe.interleavedKinds,
          Fe = Pe.interleavedOffsets;
        let Ue = 0;
        Me && (ie(this.VY, Qe, Fe, Ne, Ue), Ue += Be);
        for (let ge = 0; ge < fe; ge++) ie(ee[ge].VY, Qe, Fe, Ne, Ue), Ue += Be;
        let Ke = "shared",
          ke = Pe.vertexBuffers;
        this._instanceDataStorage.useMonoDataStorageRenderPass || (Ke = this._instanceDataStorage.engine.currentRenderPassId, Pe.renderPasses || (Pe.renderPasses = {}), Pe.renderPasses[Ke] || (Pe.renderPasses[Ke] = {}), ke = Pe.renderPasses[Ke]);
        const de = Pe.interleavedBuffers[Ke];
        let me = !de || de.data !== Ne;
        for (let ge = 0; !me && ge < Qe.length; ge++) me = !ke[Qe[ge]];
        if (!me) return void de.buffer.updateDirectly(Ne, 0);
        de?.buffer.dispose();
        const Oe = new ge.c(this.xd(), Ne, !0, Be, !1, !0);
        for (let ge = 0; ge < Qe.length; ge++) {
          const ee = Qe[ge],
            Me = Oe.createVertexBuffer(ee, Fe[ge], Pe.strides[ee]);
          Me.hashCode += Me.byteOffset * 2 ** 24, ke[ee] = Me
        }
        Pe.interleavedBuffers[Ke] = {
          buffer: Oe,
          data: Ne
        }, this._invalidateInstanceVertexArrayObject()
      }, Ne.c.prototype._invalidateInstanceVertexArrayObject = function() {
        if (this._userInstancedBuffersStorage && void 0 !== this._userInstancedBuffersStorage.vertexArrayObjects) {
          for (const ee in this._userInstancedBuffersStorage.vertexArrayObjects) this.xd().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[ee]);
          this._userInstancedBuffersStorage.vertexArrayObjects = {}
        }
      }, Ne.c.prototype._disposeInstanceSpecificData = function() {
        for (const Me in this._instanceDataStorage.renderPasses) this._instanceDataStorage.renderPasses[Me].instancesBuffer?.dispose();
        for (this._instanceDataStorage.renderPasses = {}, this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose(); this.instances.length;) this.instances[0].dispose();
        for (const Me in this.VY) this._userInstancedBuffersStorage.vertexBuffers[Me] && this._userInstancedBuffersStorage.vertexBuffers[Me].dispose();
        const ee = this._userInstancedBuffersStorage?.interleavedBuffers;
        if (ee) {
          for (const Me in ee) ee[Me].buffer.dispose();
          this._userInstancedBuffersStorage.interleavedBuffers = {}
        }
        this._invalidateInstanceVertexArrayObject(), this.VY = {}
      }, (0, Ue.h)("BABYLON.InstancedMesh", Ke))
    }
  },
  43411: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => se,
      f: () => te,
      g: () => xe
    });
    var Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re = Pe(39579),
      ue = Pe(43104),
      Ze = Pe(43056),
      Se = Pe(41285),
      re = Pe(43034),
      Ie = Pe(43416),
      De = Pe(43218),
      be = Pe(39549),
      ve = Pe(39674),
      ne = Pe(43225),
      Ae = Pe(43146),
      ae = Pe(43423),
      oe = Pe(43428),
      we = Pe(43445),
      Je = Pe(43302),
      Xe = Pe(43297),
      le = Pe(43385),
      Ge = Pe(43456),
      Ve = Pe(43435),
      ye = Pe(43032),
      Le = Pe(41287),
      Ce = Pe(39593),
      We = Pe(42895),
      Ye = Pe(43174);
    class Te {
      constructor(ee, Me) {
        this.distanceOrScreenCoverage = ee, this.mesh = Me
      }
    }
    class xe {}
    class He {
      constructor() {
        this.batchCache = new ze(this), this.batchCacheReplacementModeInFrozenMode = new ze(this), this.instancesBufferSize = 2048
      }
    }
    class qe {
      constructor() {
        this.renderPasses = {}
      }
    }
    class ze {
      constructor(ee) {
        this.parent = ee, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
      }
    }
    class pe {
      constructor() {
        this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
      }
    }
    class ce {
      constructor() {
        this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
      }
    }
    const je = {
      source: null,
      parent: null,
      doNotCloneChildren: !1,
      clonePhysicsImpostor: !0,
      cloneThinInstances: !1
    };
    class se extends we.c {
      static _GetDefaultSideOrientation(ee) {
        return ee || se.FRONTSIDE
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
        this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ee && (ee && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(Ae.k.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVerticesData(Ae.k.NormalKind, this._internalMeshDataInfo._sourceNormals, !0), this._internalMeshDataInfo._sourcePositions = null, this._internalMeshDataInfo._sourceNormals = null), this._internalAbstractMeshDataInfo._computeBonesUsingShaders = ee, this._markSubMeshesAsAttributesDirty())
      }
      get onBeforeRenderObservable() {
        return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new Re.d), this._internalMeshDataInfo._onBeforeRenderObservable
      }
      get onBeforeBindObservable() {
        return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new Re.d), this._internalMeshDataInfo._onBeforeBindObservable
      }
      get onAfterRenderObservable() {
        return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new Re.d), this._internalMeshDataInfo._onAfterRenderObservable
      }
      get onBetweenPassObservable() {
        return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new Re.d), this._internalMeshDataInfo._onBetweenPassObservable
      }
      get onBeforeDrawObservable() {
        return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new Re.d), this._internalMeshDataInfo._onBeforeDrawObservable
      }
      set onBeforeDraw(ee) {
        this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(ee)
      }
      get Pge() {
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
      _copySource(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fe = this.oW();
        if (ee._geometry && ee._geometry.applyToMesh(this), Se.c.DeepCopy(ee, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Pge", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLevels", "geometry", "isBlocked", "areNormalsFrozen", "facetNb", "isFacetDataEnabled", "lightSources", "useBones", "pW", "collider", "edgesRenderer", "forward", "up", "right", "absolutePosition", "absoluteScaling", "absoluteRotationQuaternion", "Kge", "nonUniformScaling", "behaviors", "worldMatrixFromCache", "hasThinInstances", "cloneMeshMap", "hasBoundingInfo", "physicsBody", "physicsImpostor"], ["_poseMatrix"]), this._internalMeshDataInfo._source = ee, fe.useClonedMeshMap && (ee._internalMeshDataInfo.meshMap || (ee._internalMeshDataInfo.meshMap = {}), ee._internalMeshDataInfo.meshMap[this.uniqueId] = this), this._originalBuilderSideOrientation = ee._originalBuilderSideOrientation, this._creationDataStorage = ee._creationDataStorage, ee._ranges) {
          const Me = ee._ranges;
          for (const ee in Me) Object.prototype.hasOwnProperty.call(Me, ee) && Me[ee] && this.createAnimationRange(ee, Me[ee].from, Me[ee].to)
        }
        if (ee.metadata && ee.metadata.clone ? this.metadata = ee.metadata.clone() : this.metadata = ee.metadata, this._internalMetadata = ee._internalMetadata, this.meshBlendingTag = ee.meshBlendingTag, re.c && re.c.HasTags(ee) && re.c.AddTagsTo(this, re.c.GetTags(ee, !0)), this.qD(ee.isEnabled(!1)), this.parent = ee.parent, this.setPivotMatrix(ee.getPivotMatrix(), this._postMultiplyPivotMatrix), this.id = this.name + "." + ee.id, this.material = ee.material, !Me) {
          const fe = ee.getDescendants(!0);
          for (let ee = 0; ee < fe.length; ee++) {
            const Ee = fe[ee];
            Ee._isMesh ? (je.parent = this, je.doNotCloneChildren = Me, je.clonePhysicsImpostor = Pe, je.cloneThinInstances = Be, Ee.clone(this.name + "." + Ee.name, je)) : Ee.clone && Ee.clone(this.name + "." + Ee.name, this)
          }
        }
        if (ee.morphTargetManager && (this.morphTargetManager = ee.morphTargetManager), (0, We.b)(fe.getPhysicsEngine)) {
          const Me = fe.getPhysicsEngine();
          if (Pe && Me)
            if (1 === Me.getPluginVersion()) {
              const Pe = Me.getImpostorForPhysicsObject(ee);
              Pe && (this.physicsImpostor = Pe.clone(this))
            } else 2 === Me.getPluginVersion() && ee.physicsBody && ee.physicsBody.clone(this)
        }
        for (let Ee = 0; Ee < fe.GJ.length; Ee++) {
          const Me = fe.GJ[Ee];
          Me.emitter === ee && Me.clone(Me.name, this)
        }
        if (this.skeleton = ee.skeleton, Be && (ee._thinInstanceDataStorage.matrixData ? (this.PPe("matrix", new Float32Array(ee._thinInstanceDataStorage.matrixData), 16, !ee._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = ee._thinInstanceDataStorage.matrixBufferSize, this._thinInstanceDataStorage.instancesCount = ee._thinInstanceDataStorage.instancesCount) : this._thinInstanceDataStorage.matrixBufferSize = ee._thinInstanceDataStorage.matrixBufferSize, ee._userThinInstanceBuffersStorage)) {
          const Me = ee._userThinInstanceBuffersStorage;
          for (const ee in Me.data) this.PPe(ee, new Float32Array(Me.data[ee]), Me.strides[ee], !Me.vertexBuffers?.[ee]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[ee] = Me.sizes[ee]
        }
        this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
      }
      constructor(ee) {
        let Me, Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ee = arguments.length > 4 ? arguments[4] : void 0,
          Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        super(ee, Pe), this._internalMeshDataInfo = new ce, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new pe, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation = se.DEFAULTSIDE, this.ignoreCameraMaxZ = !1, Pe = this.oW(), this._instanceDataStorage = new qe, this._instanceDataStorage.engine = Pe.xd(), this._instanceDataStorage.useMonoDataStorageRenderPass = !this._instanceDataStorage.engine.isWebGPU, this._instanceDataStorage.useMonoDataStorageRenderPass && (this._instanceDataStorage.dataStorageRenderPass = new He), this._scene.useRightHandedSystem ? this.sideOrientation = 0 : this.sideOrientation = 1, this._onBeforeDraw = (ee, Me, Pe) => {
          ee && Pe && (this._uniformBuffer ? this.transferToEffect(Me) : Pe.bindOnlyWorldMatrix(Me))
        };
        let Qe = !1;
        if (Be && void 0 === Be._addToSceneRootNodes) {
          const ee = Be;
          Me = ee.parent ?? null, fe = ee.source ?? null, Ee = ee.doNotCloneChildren ?? !1, Ne = ee.clonePhysicsImpostor ?? !0, Qe = ee.cloneThinInstances ?? !1
        } else Me = Be;
        fe && this._copySource(fe, Ee, Ne, Qe), null !== Me && (this.parent = Me), this._instanceDataStorage.hardwareInstancedRendering = this.xd().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ee => {
          ee.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
            this.isReady(!0) && (this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), this._internalMeshDataInfo._checkReadinessObserver = null, this.onMeshReadyObservable.notifyObservers(this))
          })))
        }, this.onMeshReadyObservable = new Re.d(this._internalMeshDataInfo._onMeshReadyObserverAdded), fe && fe.onClonedObservable.notifyObservers(this)
      }
      instantiateHierarchy() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Be = 0 === this.getTotalVertices() || Me && Me.doNotInstantiate && (!0 === Me.doNotInstantiate || Me.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), ee || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
        Be.parent = ee || this.parent, Be.position = this.position.clone(), Be.uK = this.uK.clone(), this.rotationQuaternion ? Be.rotationQuaternion = this.rotationQuaternion.clone() : Be.rotation = this.rotation.clone(), Pe && Pe(this, Be);
        for (const fe of this.getChildTransformNodes(!0)) "InstancedMesh" === fe.getClassName() && "Mesh" === Be.getClassName() && fe.Bge === this ? fe.instantiateHierarchy(Be, {
          doNotInstantiate: Me && Me.doNotInstantiate || !1,
          newSourcedMesh: Be
        }, Pe) : fe.instantiateHierarchy(Be, Me, Pe);
        return Be
      }
      getClassName() {
        return "Mesh"
      }
      get _isMesh() {
        return !0
      }
      toString(ee) {
        let Me = super.toString(ee);
        if (Me += ", n vertices: " + this.getTotalVertices(), Me += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
          for (let Pe = 0; Pe < this.animations.length; Pe++) Me += ", animation[0]: " + this.animations[Pe].toString(ee);
        if (ee)
          if (this._geometry) {
            const ee = this.VEe(),
              Pe = this.getVerticesData(Ae.k.PositionKind);
            Pe && ee && (Me += ", flat shading: " + (Pe.length / 3 === ee.length ? "YES" : "NO"))
          } else Me += ", flat shading: UNKNOWN";
        return Me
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
        this._internalMeshDataInfo._LODLevels.sort(((Me, Pe) => Me.distanceOrScreenCoverage < Pe.distanceOrScreenCoverage ? ee : Me.distanceOrScreenCoverage > Pe.distanceOrScreenCoverage ? -ee : 0))
      }
      addLODLevel(ee, Me) {
        if (Me && Me._masterMesh) return Le.d.Warn("You cannot use a mesh as LOD level twice"), this;
        const Pe = new Te(ee, Me);
        return this._internalMeshDataInfo._LODLevels.push(Pe), Me && (Me._masterMesh = this), this._sortLODLevels(), this
      }
      getLODLevelAtDistance(ee) {
        const Me = this._internalMeshDataInfo;
        for (let Pe = 0; Pe < Me._LODLevels.length; Pe++) {
          const Be = Me._LODLevels[Pe];
          if (Be.distanceOrScreenCoverage === ee) return Be.mesh
        }
        return null
      }
      removeLODLevel(ee) {
        const Me = this._internalMeshDataInfo;
        for (let Pe = 0; Pe < Me._LODLevels.length; Pe++) Me._LODLevels[Pe].mesh === ee && (Me._LODLevels.splice(Pe, 1), ee && (ee._masterMesh = null));
        return this._sortLODLevels(), this
      }
      getLOD(ee, Me) {
        const Pe = this._internalMeshDataInfo;
        if (!Pe._LODLevels || 0 === Pe._LODLevels.length) return this;
        const Be = Me || this.TY().GFe,
          fe = ee.mode === De.d.ORTHOGRAPHIC_CAMERA ? ee.minZ : Be.centerWorld.subtract(ee.globalPosition).length();
        let Ee = fe,
          Ne = 1;
        if (Pe._useLODScreenCoverage) {
          const Me = ee.screenArea;
          let Pe = Be.radiusWorld * ee.minZ / fe;
          Pe = Pe * Pe * Math.PI, Ee = Pe / Me, Ne = -1
        }
        if (Ne * Pe._LODLevels[Pe._LODLevels.length - 1].distanceOrScreenCoverage > Ne * Ee) return this.onLODLevelSelection && this.onLODLevelSelection(Ee, this, this), this;
        for (let Qe = 0; Qe < Pe._LODLevels.length; Qe++) {
          const ee = Pe._LODLevels[Qe];
          if (Ne * ee.distanceOrScreenCoverage < Ne * Ee) {
            if (ee.mesh) {
              if (4 === ee.mesh.delayLoadState) return ee.mesh._checkDelayState(), this;
              if (2 === ee.mesh.delayLoadState) return this;
              ee.mesh._preActivate(), ee.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)
            }
            return this.onLODLevelSelection && this.onLODLevelSelection(Ee, this, ee.mesh), ee.mesh
          }
        }
        return this.onLODLevelSelection && this.onLODLevelSelection(Ee, this, this), this
      }
      get geometry() {
        return this._geometry
      }
      getTotalVertices() {
        return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
      }
      getVerticesData(ee, Me, Pe, Be) {
        if (!this._geometry) return null;
        let fe = Be ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ee]?.getFloatData(this.instances.length + 1, Pe || Me && 1 !== this._geometry.meshes.length);
        return fe || (fe = this._geometry.getVerticesData(ee, Me, Pe)), fe
      }
      copyVerticesData(ee, Me) {
        this._geometry && this._geometry.copyVerticesData(ee, Me)
      }
      getVertexBuffer(ee, Me) {
        return this._geometry ? (Me ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ee]) ?? this._geometry.getVertexBuffer(ee) : null
      }
      isVerticesDataPresent(ee, Me) {
        return this._geometry ? !Me && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[ee] || this._geometry.isVerticesDataPresent(ee) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ee)
      }
      isVertexBufferUpdatable(ee, Me) {
        if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(ee);
        if (!Me) {
          const Me = this._userInstancedBuffersStorage?.vertexBuffers[ee];
          if (Me) return Me.isUpdatable()
        }
        return this._geometry.isVertexBufferUpdatable(ee)
      }
      getVerticesDataKinds(ee) {
        if (!this._geometry) {
          const ee = [];
          if (this._delayInfo)
            for (const Me of this._delayInfo) ee.push(Me);
          return ee
        }
        const Me = this._geometry.getVerticesDataKinds();
        if (!ee && this._userInstancedBuffersStorage)
          for (const Pe in this._userInstancedBuffersStorage.vertexBuffers) - 1 === Me.indexOf(Pe) && Me.push(Pe);
        return Me
      }
      getTotalIndices() {
        return this._geometry ? this._geometry.getTotalIndices() : 0
      }
      VEe(ee, Me) {
        return this._geometry ? this._geometry.VEe(ee, Me) : []
      }
      get isBlocked() {
        return null !== this._masterMesh && void 0 !== this._masterMesh
      }
      isReady() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (2 === this.delayLoadState) return !1;
        if (!super.isReady(ee)) return !1;
        if (!this.aJ || 0 === this.aJ.length) return !0;
        if (!ee) return !0;
        const Pe = this.xd(),
          Be = this.oW(),
          fe = Me || Pe.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
        this.computeWorldMatrix();
        const Ee = this.material || Be.defaultMaterial;
        if (Ee)
          if (Ee._storeEffectOnSubMeshes)
            for (const Qe of this.aJ) {
              const ee = Qe.jd();
              if (ee)
                if (ee._storeEffectOnSubMeshes) {
                  if (!ee.isReadyForSubMesh(this, Qe, fe)) return !1
                } else if (!ee.isReady(this, fe)) return !1
            } else if (!Ee.isReady(this, fe)) return !1;
        const Ne = Pe.currentRenderPassId;
        for (const Qe of this.lightSources) {
          const ee = Qe.getShadowGenerators();
          if (!ee) continue;
          const Me = ee.values();
          for (let Be = Me.next(); !0 !== Be.done; Be = Me.next()) {
            const ee = Be.value;
            if (ee && (!ee.getShadowMap()?.renderList || ee.getShadowMap()?.renderList && -1 !== ee.getShadowMap()?.renderList?.indexOf(this))) {
              const Me = ee.getShadowMap().renderPassIds ?? [Pe.currentRenderPassId];
              for (let Be = 0; Be < Me.length; ++Be) {
                Pe.currentRenderPassId = Me[Be];
                for (const Me of this.aJ)
                  if (!ee.isReady(Me, fe, Me.jd()?.needAlphaBlendingForMesh(this) ?? !1)) return Pe.currentRenderPassId = Ne, !1
              }
              Pe.currentRenderPassId = Ne
            }
          }
        }
        for (const Qe of this._internalMeshDataInfo._LODLevels)
          if (Qe.mesh && !Qe.mesh.isReady(fe)) return !1;
        return !0
      }
      get areNormalsFrozen() {
        return this._internalMeshDataInfo._areNormalsFrozen
      }
      sd() {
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
        let Me = this._instanceDataStorage.renderPasses[ee];
        return Me || (Me = new He, this._instanceDataStorage.renderPasses[ee] = Me), Me
      }
      _preActivate() {
        const ee = this._internalMeshDataInfo,
          Me = this.oW().getRenderId();
        return ee._preActivateId === Me || (ee._preActivateId = Me, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
      }
      _preActivateForIntermediateRendering(ee) {
        const Me = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Me.visibleInstances && (Me.visibleInstances.intermediateDefaultRenderId = ee), this
      }
      _registerInstanceForRenderId(ee, Me) {
        const Pe = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        return Pe.visibleInstances || (Pe.visibleInstances = {
          defaultRenderId: Me,
          selfDefaultRenderId: this._renderId,
          intermediateDefaultRenderId: -1
        }), Pe.visibleInstances[Me] || (void 0 === Pe.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete Pe.visibleInstances[Pe.previousRenderId], Pe.previousRenderId = Me, Pe.visibleInstances[Me] = new Array), Pe.visibleInstances[Me].push(ee), this
      }
      _afterComputeWorldMatrix() {
        super._afterComputeWorldMatrix(), this.hasThinInstances && (this.pd || this.thinInstanceRefreshBoundingInfo(!1))
      }
      _postActivate() {
        this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
      }
      refreshBoundingInfo() {
        let ee, Me = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hasBoundingInfo && this.TY().isLocked) return this;
        ee = "object" === typeof Me ? Me : {
          applySkeleton: Me,
          applyMorph: Pe
        };
        const Be = this.geometry ? this.geometry.boundingBias : null;
        return this._refreshBoundingInfo(this._getData(ee, null, Ae.k.PositionKind), Be), this
      }
      _createGlobalSubMesh(ee) {
        const Me = this.getTotalVertices();
        if (!Me || !this.VEe()) return null;
        if (this.aJ && this.aJ.length > 0) {
          const Pe = this.VEe();
          if (!Pe) return null;
          const Be = Pe.length;
          let fe = !1;
          if (ee) fe = !0;
          else
            for (const ee of this.aJ) {
              if (ee.indexStart + ee.indexCount > Be) {
                fe = !0;
                break
              }
              if (ee.verticesStart + ee.verticesCount > Me) {
                fe = !0;
                break
              }
            }
          if (!fe) return this.aJ[0]
        }
        return this.releaseSubMeshes(), new Je.e(0, 0, Me, 0, this.getTotalIndices() || (this.isUnIndexed ? Me : 0), this)
      }
      subdivide(ee) {
        if (ee < 1) return;
        const Me = this.getTotalIndices();
        let Pe = Me / ee | 0,
          Be = 0;
        for (; Pe % 3 !== 0;) Pe++;
        this.releaseSubMeshes();
        for (let fe = 0; fe < ee && !(Be >= Me); fe++) Je.e.CreateFromIndices(0, Be, Be + Pe >= Me ? Me - Be : Pe, this, void 0, !1), Be += Pe;
        this.refreshBoundingInfo(), this.synchronizeInstances()
      }
      setVerticesData(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 ? arguments[3] : void 0;
        if (this._geometry) this._geometry.setVerticesData(ee, Me, Pe, Be);
        else {
          const Be = new ae.c;
          Be.set(Me, ee);
          const fe = this.oW();
          new oe.b(oe.b.RandomId(), fe, Be, Pe, this)
        }
        return this
      }
      removeVerticesData(ee) {
        this._geometry && this._geometry.removeVerticesData(ee)
      }
      markVerticesDataAsUpdatable(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Pe = this.getVertexBuffer(ee);
        Pe && Pe.isUpdatable() !== Me && this.setVerticesData(ee, this.getVerticesData(ee), Me)
      }
      setVerticesBuffer(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this._geometry || (this._geometry = oe.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ee, Pe, Me), this
      }
      updateVerticesData(ee, Me, Pe, Be) {
        return this._geometry ? (Be ? (this.makeGeometryUnique(), this.updateVerticesData(ee, Me, Pe, !1)) : this._geometry.updateVerticesData(ee, Me, Pe), this) : this
      }
      updateMeshPositions(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Pe = this.getVerticesData(Ae.k.PositionKind);
        if (!Pe) return this;
        if (ee(Pe), this.updateVerticesData(Ae.k.PositionKind, Pe, !1, !1), Me) {
          const ee = this.VEe(),
            Me = this.getVerticesData(Ae.k.NormalKind);
          if (!Me) return this;
          ae.c.ComputeNormals(Pe, ee, Me), this.updateVerticesData(Ae.k.NormalKind, Me, !1, !1)
        }
        return this
      }
      makeGeometryUnique() {
        if (!this._geometry) return this;
        if (1 === this._geometry.meshes.length) return this;
        const ee = this._geometry,
          Me = this._geometry.copy(oe.b.RandomId());
        return ee.releaseForMesh(this, !0), Me.applyToMesh(this), this
      }
      setIndexBuffer(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fe = this._geometry;
        fe || (fe = new oe.b(oe.b.RandomId(), this.oW(), void 0, void 0, this)), fe.setIndexBuffer(ee, Me, Pe, Be)
      }
      setIndices(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this._geometry) this._geometry.setIndices(ee, Me, Pe, Be);
        else {
          const Be = new ae.c;
          Be.indices = ee;
          const fe = this.oW();
          new oe.b(oe.b.RandomId(), fe, Be, Pe, this, Me)
        }
        return this
      }
      updateIndices(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this._geometry ? (this._geometry.updateIndices(ee, Me, Pe), this) : this
      }
      toLeftHanded() {
        return this._geometry ? (this._geometry.toLeftHanded(), this) : this
      }
      _bind(ee, Me, Pe) {
        let Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (!this._geometry) return this;
        const fe = this.oW().xd();
        let Ee;
        if (this._unIndexed)
          if (this._getRenderingFillMode(Pe) === Xe.b.WireFrameFillMode) Ee = ee._getLinesIndexBuffer(this.VEe(), fe);
          else Ee = null;
        else switch (this._getRenderingFillMode(Pe)) {
          case Xe.b.PointFillMode:
            Ee = null;
            break;
          case Xe.b.WireFrameFillMode:
            Ee = ee._getLinesIndexBuffer(this.VEe(), fe);
            break;
          default:
          case Xe.b.TriangleFillMode:
            Ee = this._geometry.getIndexBuffer()
        }
        return this._bindDirect(Me, Ee, Be)
      }
      _bindDirect(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (!this._geometry) return this;
        if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(ee), Pe && this._userInstancedBuffersStorage && !this.hasThinInstances) {
          if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
            const ee = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
            for (const Me in ee) this._userInstancedBuffersStorage.vertexBuffers[Me] = ee[Me]
          }
          this._geometry._bind(ee, Me, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
        } else this._geometry._bind(ee, Me);
        return this
      }
      _draw(ee, Me, Pe) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
        const Be = this.oW().xd(),
          fe = Be._currentMaterialContext,
          Ee = fe && fe.useVertexPulling;
        return this._unIndexed && Me !== Xe.b.WireFrameFillMode || Me == Xe.b.PointFillMode ? Be.drawArraysType(Me, ee.verticesStart, ee.verticesCount, this.forcedInstanceCount || Pe) : Me == Xe.b.WireFrameFillMode ? Be.drawElementsType(Me, 0, ee._linesIndexCount, this.forcedInstanceCount || Pe) : Ee ? Be.drawArraysType(Me, ee.indexStart, ee.indexCount, this.forcedInstanceCount || Pe) : Be.drawElementsType(Me, ee.indexStart, ee.indexCount, this.forcedInstanceCount || Pe), this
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
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
        if (this._instanceDataStorage.isFrozen) {
          if (Me) return Pe.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[ee] = !1, Pe.batchCacheReplacementModeInFrozenMode.renderSelf[ee] = !0, Pe.batchCacheReplacementModeInFrozenMode;
          if (Pe.previousBatch) return Pe.previousBatch
        }
        const Be = this.oW(),
          fe = Be._isInIntermediateRendering(),
          Ee = fe ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
          Ne = Pe.batchCache;
        if (Ne.mustReturn = !1, Ne.renderSelf[ee] = Me || !Ee && this.isEnabled() && this.isVisible, Ne.visibleInstances[ee] = null, Pe.visibleInstances && !Me) {
          const Me = Pe.visibleInstances,
            Ee = Be.getRenderId(),
            Qe = fe ? Me.intermediateDefaultRenderId : Me.defaultRenderId;
          Ne.visibleInstances[ee] = Me[Ee], !Ne.visibleInstances[ee] && Qe && (Ne.visibleInstances[ee] = Me[Qe])
        }
        return Ne.hardwareInstancedRendering[ee] = !Me && this._instanceDataStorage.hardwareInstancedRendering && null !== Ne.visibleInstances[ee] && void 0 !== Ne.visibleInstances[ee], Pe.previousBatch = Ne, Ne
      }
      _updateInstancedBuffers(ee, Me, Pe, Be, fe, Ee) {
        const Ne = Me.visibleInstances[ee._id],
          Qe = Ne ? Ne.length : 0,
          Fe = Me.parent,
          ge = this._instanceDataStorage;
        let Ue = Fe.instancesBuffer,
          Ke = Fe.instancesPreviousBuffer,
          ke = 0,
          ie = 0;
        const de = Me.renderSelf[ee._id],
          me = this._scene.floatingOriginOffset,
          Oe = !Ue || Pe !== Fe.instancesBufferSize || this._scene.needsPreviousWorldMatrices && !Fe.instancesPreviousBuffer;
        if (this._instanceDataStorage.manualUpdate || ge.isFrozen && !Oe) ie = (de ? 1 : 0) + Qe;
        else {
          const Me = this.getWorldMatrix();
          if (de) {
            this._scene.needsPreviousWorldMatrices && (ge.masterMeshPreviousWorldMatrix ? (ge.masterMeshPreviousWorldMatrix.copyToArray(Fe.instancesPreviousData, ke), ge.masterMeshPreviousWorldMatrix.tV(Me)) : (ge.masterMeshPreviousWorldMatrix = Me.clone(), ge.masterMeshPreviousWorldMatrix.copyToArray(Fe.instancesPreviousData, ke))), Me.copyToArray(Fe.instancesData, ke);
            const ee = Me.GEe();
            Fe.instancesData[ke + 12] = ee[12] - me.x, Fe.instancesData[ke + 13] = ee[13] - me.y, Fe.instancesData[ke + 14] = ee[14] - me.z, ke += 16, ie++
          }
          if (Ne) {
            if (se.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ee.jd()?.needAlphaBlendingForMesh(ee.getRenderingMesh())) {
              const ee = this._scene.activeCamera.globalPosition;
              for (let Me = 0; Me < Ne.length; Me++) {
                const Pe = Ne[Me];
                Pe._distanceToCamera = be.v.Distance(Pe.TY().GFe.centerWorld, ee)
              }
              Ne.sort(((ee, Me) => ee._distanceToCamera > Me._distanceToCamera ? -1 : ee._distanceToCamera < Me._distanceToCamera ? 1 : 0))
            }
            for (let ee = 0; ee < Ne.length; ee++) {
              const Me = Ne[ee],
                Pe = Me.getWorldMatrix();
              Pe.copyToArray(Fe.instancesData, ke), this._scene.needsPreviousWorldMatrices && (Me._previousWorldMatrix ? (Me._previousWorldMatrix.copyToArray(Fe.instancesPreviousData, ke), Me._previousWorldMatrix.tV(Pe)) : (Me._previousWorldMatrix = Pe.clone(), Me._previousWorldMatrix.copyToArray(Fe.instancesPreviousData, ke)));
              const Be = Pe.GEe();
              Fe.instancesData[ke + 12] = Be[12] - me.x, Fe.instancesData[ke + 13] = Be[13] - me.y, Fe.instancesData[ke + 14] = Be[14] - me.z, ke += 16, ie++
            }
          }
        }
        if (Oe) {
          let ee;
          if (Ue && Ue.dispose(), Ke && Ke.dispose(), Ue = new Ae.c(Be, Fe.instancesData, !0, 16, !1, !0), Fe.instancesBuffer = Ue, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
              data: {},
              vertexBuffers: {},
              strides: {},
              sizes: {},
              vertexArrayObjects: this.xd().getCaps().vertexArrayObject ? {} : void 0
            }), this._instanceDataStorage.useMonoDataStorageRenderPass) ee = this._userInstancedBuffersStorage.vertexBuffers;
          else {
            this._userInstancedBuffersStorage.renderPasses || (this._userInstancedBuffersStorage.renderPasses = {});
            const Me = this._instanceDataStorage.engine.currentRenderPassId;
            ee = this._userInstancedBuffersStorage.renderPasses[Me], ee || (this._userInstancedBuffersStorage.renderPasses[Me] = ee = {})
          }
          ee.world0 = Ue.createVertexBuffer("world0", 0, 4), ee.world1 = Ue.createVertexBuffer("world1", 4, 4), ee.world2 = Ue.createVertexBuffer("world2", 8, 4), ee.world3 = Ue.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Ke = new Ae.c(Be, Fe.instancesPreviousData, !0, 16, !1, !0), Fe.instancesPreviousBuffer = Ke, ee.previousWorld0 = Ke.createVertexBuffer("previousWorld0", 0, 4), ee.previousWorld1 = Ke.createVertexBuffer("previousWorld1", 4, 4), ee.previousWorld2 = Ke.createVertexBuffer("previousWorld2", 8, 4), ee.previousWorld3 = Ke.createVertexBuffer("previousWorld3", 12, 4)), this._invalidateInstanceVertexArrayObject()
        } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (Ue.updateDirectly(Fe.instancesData, 0, ie), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate || Ke.updateDirectly(Fe.instancesPreviousData, 0, ie));
        this._processInstancedBuffers(Ne, de), Ee && void 0 !== fe && (this.oW()._activeIndices.addCount(ee.indexCount * ie, !1), Be._currentDrawContext && (Be._currentDrawContext.useInstancing = !0), this._bind(ee, Ee, fe), this._draw(ee, fe, ie)), !this._scene.needsPreviousWorldMatrices || Oe || !this._instanceDataStorage.manualUpdate || this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || this._instanceDataStorage.previousManualUpdate || Ke.updateDirectly(Fe.instancesData, 0, ie)
      }
      _renderWithInstances(ee, Me, Pe, Be, fe) {
        const Ee = Pe.visibleInstances[ee._id],
          Ne = Ee ? Ee.length : 0,
          Qe = Pe.parent,
          Fe = Qe.instancesBufferSize,
          ge = 16 * (Ne + 1) * 4;
        for (; Qe.instancesBufferSize < ge;) Qe.instancesBufferSize *= 2;
        return Qe.instancesData && Fe == Qe.instancesBufferSize || (Qe.instancesData = new Float32Array(Qe.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !Qe.instancesPreviousData || Fe != Qe.instancesBufferSize) && (Qe.instancesPreviousData = new Float32Array(Qe.instancesBufferSize / 4)), this._updateInstancedBuffers(ee, Pe, Fe, fe, Me, Be), fe.unbindInstanceAttributes(), this
      }
      _renderWithThinInstances(ee, Me, Pe, Be) {
        const fe = this._thinInstanceDataStorage?.instancesCount ?? 0;
        this.oW()._activeIndices.addCount(ee.indexCount * fe, !1), Be._currentDrawContext && (Be._currentDrawContext.useInstancing = !0), this._bind(ee, Pe, Me), this._draw(ee, Me, fe), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && this._thinInstanceDataStorage.matrixData && (this._thinInstanceDataStorage.previousMatrixBuffer ? this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, fe) : this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.matrixData, !1)), Be.unbindInstanceAttributes()
      }
      _processInstancedBuffers(ee, Me) {}
      _processRendering(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        const Fe = this.oW(),
          ge = Fe.xd();
        if (Be = this._getRenderingFillMode(Be), Ee && Me.getRenderingMesh().hasThinInstances) return this._renderWithThinInstances(Me, Be, Pe, ge), this;
        if (Ee) this._renderWithInstances(Me, Be, fe, Pe, ge);
        else {
          ge._currentDrawContext && (ge._currentDrawContext.useInstancing = !1);
          let Pe = 0;
          fe.renderSelf[Me._id] && (Ne && Ne(!1, ee.getWorldMatrix(), Qe), Pe++, this._draw(Me, Be, this._instanceDataStorage.overridenInstanceCount));
          const Ee = fe.visibleInstances[Me._id];
          if (Ee) {
            const ee = Ee.length;
            Pe += ee;
            for (let Pe = 0; Pe < ee; Pe++) {
              const ee = Ee[Pe].getWorldMatrix();
              Ne && Ne(!0, ee, Qe), this._draw(Me, Be)
            }
          }
          Fe._activeIndices.addCount(Me.indexCount * Pe, !1)
        }
        return this
      }
      _disposeInstanceDataStorageRenderPass(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ee?.instancesBuffer && (Me && ee.instancesBuffer.dispose(), ee.instancesBuffer = null), ee?.instancesPreviousBuffer && (Me && ee.instancesPreviousBuffer.dispose(), ee.instancesPreviousBuffer = null)
      }
      _rebuild() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Me in this._instanceDataStorage.renderPasses) {
          const Pe = this._instanceDataStorage.renderPasses[Me];
          this._disposeInstanceDataStorageRenderPass(Pe, ee)
        }
        if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, ee), this._userInstancedBuffersStorage) {
          for (const Me in this._userInstancedBuffersStorage.vertexBuffers) {
            const Pe = this._userInstancedBuffersStorage.vertexBuffers[Me];
            Pe && (ee && Pe.dispose(), this._userInstancedBuffersStorage.vertexBuffers[Me] = null)
          }
          this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
        }
        this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(ee)
      }
      _releaseRenderPassId(ee) {
        const Me = this._instanceDataStorage.renderPasses[ee];
        if (Me && (this._disposeInstanceDataStorageRenderPass(Me, !0), delete this._instanceDataStorage.renderPasses[ee]), this._userInstancedBuffersStorage?.renderPasses) {
          const Me = this._userInstancedBuffersStorage.renderPasses[ee];
          if (Me)
            for (const ee in Me) Me[ee]?.dispose();
          delete this._userInstancedBuffersStorage.renderPasses[ee]
        }
        const Pe = this._userInstancedBuffersStorage?.interleavedBuffers;
        Pe?.[ee] && (Pe[ee].buffer.dispose(), delete Pe[ee])
      }
      _freeze() {
        if (this.aJ) {
          for (let ee = 0; ee < this.aJ.length; ee++) this._getInstancesRenderList(ee);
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
      renderWithRenderPassId(ee, Me, Pe, Be) {
        let fe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Ee = this._scene.xd(),
          Ne = Ee.currentRenderPassId;
        if (void 0 !== ee && (Ee.currentRenderPassId = ee), Be)(!fe || fe && Be.isInFrustum(this._scene._frustumPlanes)) && this.render(Be, !!Me, Pe);
        else
          for (let Qe = 0; Qe < this.aJ.length; Qe++) {
            const ee = this.aJ[Qe];
            (!fe || fe && ee.isInFrustum(this._scene._frustumPlanes)) && this.render(ee, !!Me, Pe)
          }
        return void 0 !== ee && (Ee.currentRenderPassId = Ne), this
      }
      directRender() {
        if (!this.aJ) return this;
        for (const ee of this.aJ) this.render(ee, !1);
        return this
      }
      render(ee, Me, Pe) {
        const Be = this.oW(),
          fe = Be.xd();
        this._internalAbstractMeshDataInfo._isActiveIntermediate ? this._internalAbstractMeshDataInfo._isActiveIntermediate = !1 : this._internalAbstractMeshDataInfo._isActive = !1;
        const Ee = Be.activeCameras?.length ?? 0,
          Ne = Ee > 1 && Be.activeCamera === Be.activeCameras[0] || Ee <= 1,
          Qe = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== fe.currentRenderPassId;
        if (Ne && this._checkOcclusionQuery(Qe) && !this._occlusionDataStorage.forceRenderingWhenOccluded) return this;
        const Fe = this._getInstancesRenderList(ee._id, !!Pe);
        if (Fe.mustReturn) return this;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        let ge = 0,
          Ue = null;
        this.ignoreCameraMaxZ && Be.activeCamera && !Be._isInIntermediateRendering() && (ge = Be.activeCamera.maxZ, Ue = Be.activeCamera, Be.activeCamera.maxZ = 0, Be.updateTransformMatrix(!0)), this._internalMeshDataInfo._onBeforeRenderObservable && this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);
        const Ke = ee.getRenderingMesh(),
          ke = Fe.hardwareInstancedRendering[ee._id] || Ke.hasThinInstances || !!this._userInstancedBuffersStorage && !ee.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,
          ie = this._instanceDataStorage,
          de = ee.jd();
        if (!de) return Ue && (Ue.maxZ = ge, Be.updateTransformMatrix(!0)), this;
        if (ie.isFrozen && this._internalMeshDataInfo._effectiveMaterial && this._internalMeshDataInfo._effectiveMaterial === de) {
          if (de._storeEffectOnSubMeshes && !ee._drawWrapper?._wasPreviouslyReady || !de._storeEffectOnSubMeshes && !de._getDrawWrapper()._wasPreviouslyReady) return Ue && (Ue.maxZ = ge, Be.updateTransformMatrix(!0)), this
        } else {
          if (de._storeEffectOnSubMeshes) {
            if (!de.isReadyForSubMesh(this, ee, ke)) return Ue && (Ue.maxZ = ge, Be.updateTransformMatrix(!0)), this
          } else if (!de.isReady(this, ke)) return Ue && (Ue.maxZ = ge, Be.updateTransformMatrix(!0)), this;
          this._internalMeshDataInfo._effectiveMaterial = de
        }
        if (Me) {
          const ee = this._internalMeshDataInfo._effectiveMaterial;
          if (1 === ee.alphaModes.length) fe.setAlphaMode(ee.alphaMode);
          else
            for (let Me = 0; Me < ee.alphaModes.length; Me++) {
              const Pe = ee.alphaModes[Me];
              fe.setAlphaMode(void 0 !== Pe ? Pe : 2, !1, Me)
            }
        }
        let me;
        me = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? ee._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
        const Oe = me?.effect ?? null;
        for (let De = 0, be = Be._beforeRenderingMeshStage; De < be.length; De++) {
          be[De].action(this, ee, Fe, Oe)
        }
        if (!me || !Oe) return Ue && (Ue.maxZ = ge, Be.updateTransformMatrix(!0)), this;
        const Re = Pe || this;
        let ue;
        if (!ie.isFrozen && (this._internalMeshDataInfo._effectiveMaterial.backFaceCulling || null !== this._internalMeshDataInfo._effectiveMaterial.sideOrientation || this._internalMeshDataInfo._effectiveMaterial._twoSidedLighting)) {
          const ee = Re._getWorldMatrixDeterminant();
          ue = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ee < 0 && (ue = ue === Xe.b.ClockWiseSideOrientation ? Xe.b.CounterClockWiseSideOrientation : Xe.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = ue
        }
        const Ze = this._internalMeshDataInfo._effectiveMaterial._preBind(me, this._internalMeshDataInfo._effectiveSideOrientation);
        this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && fe.setDepthWrite(!0);
        const Se = this._internalMeshDataInfo._effectiveMaterial,
          re = Se.fillMode;
        this._internalMeshDataInfo._onBeforeBindObservable && this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this), ke || this._bind(ee, Oe, re, !1);
        const Ie = Re.getWorldMatrix();
        Se._storeEffectOnSubMeshes ? Se.bindForSubMesh(Ie, this, ee) : Se.bind(Ie, this);
        try {
          le.b._BindAttachmentsForEffect(fe, Oe) && (!Se.backFaceCulling && Se.separateCullingPass && (fe.setState(!0, Se.zOffset, !1, !Ze, Se.cullBackFaces, Se.stencil, Se.zOffsetUnits), this._processRendering(this, ee, Oe, re, Fe, ke, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial), fe.setState(!0, Se.zOffset, !1, Ze, Se.cullBackFaces, Se.stencil, Se.zOffsetUnits), this._internalMeshDataInfo._onBetweenPassObservable && this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(ee)), this._processRendering(this, ee, Oe, re, Fe, ke, this._onBeforeDraw, this._internalMeshDataInfo._effectiveMaterial))
        } finally {
          le.b._RestoreAttachments(fe)
        }
        this._internalMeshDataInfo._effectiveMaterial.unbind();
        for (let De = 0, be = Be._afterRenderingMeshStage; De < be.length; De++) {
          be[De].action(this, ee, Fe, Oe)
        }
        return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), Ue && (Ue.maxZ = ge, Be.updateTransformMatrix(!0)), 2 !== Be.performancePriority || ie.isFrozen || this._freeze(), this
      }
      _renderRunFollower(ee, Me) {
        const Pe = this._scene,
          Be = Pe._engine;
        if (Be.isWebGPU || ee._mesh !== this || 0 !== this.instances.length || this.render !== se.prototype.render) return !1;
        const fe = ee.jd();
        if (!fe || fe !== Pe._cachedMaterial || void 0 === fe._canBindRunFollower) return !1;
        const Ee = ee._drawWrapper,
          Ne = Ee?.effect;
        if (!Ne || Ne !== Pe._cachedEffect || this.visibility !== Pe._cachedVisibility || Ee._forceRebindOnNextCall) return !1;
        const Qe = this.hasThinInstances;
        if (!Qe && this._userInstancedBuffersStorage) return !1;
        if (!Ee._wasPreviouslyReady || Ee._wasPreviouslyUsingInstances !== Qe) return !1;
        const Fe = this._internalMeshDataInfo;
        if (this.ignoreCameraMaxZ || this.morphTargetManager || this._instanceDataStorage.isFrozen || Pe._isInIntermediateRendering() || 0 !== Pe._beforeRenderingMeshStage.length || 0 !== Pe._afterRenderingMeshStage.length || Fe._onBeforeRenderObservable?.hasObservers() || Fe._onBeforeBindObservable?.hasObservers() || Fe._onAfterRenderObservable?.hasObservers()) return !1;
        const ge = this.occlusionType;
        if (void 0 !== ge && ge !== we.c.OCCLUSION_TYPE_NONE || !fe._canBindRunFollower(Pe, Be, this, ee, Ne)) return !1;
        const Ue = this._internalAbstractMeshDataInfo,
          Ke = Ue._isActiveIntermediate;
        Ke ? Ue._isActiveIntermediate = !1 : Ue._isActive = !1;
        const ke = Pe.activeCameras?.length ?? 0;
        (ke > 1 && Pe.activeCamera === Pe.activeCameras[0] || ke <= 1) && this._checkOcclusionQuery(!1);
        const ie = this._getInstancesRenderList(ee._id);
        if (ie.mustReturn) return !0;
        if (!Qe && !ie.renderSelf[ee._id]) return Ke ? Ue._isActiveIntermediate = !0 : Ue._isActive = !0, !1;
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return !0;
        if (Fe._effectiveMaterial = fe, Me)
          if (1 === fe.alphaModes.length) Be.setAlphaMode(fe.alphaMode);
          else
            for (let me = 0; me < fe.alphaModes.length; me++) {
              const ee = fe.alphaModes[me];
              Be.setAlphaMode(void 0 !== ee ? ee : 2, !1, me)
            }
        if (fe.backFaceCulling || null !== fe.sideOrientation || fe._twoSidedLighting) {
          const ee = this._getWorldMatrixDeterminant();
          let Me = fe._getEffectiveOrientation(this);
          ee < 0 && (Me = Me === Xe.b.ClockWiseSideOrientation ? Xe.b.CounterClockWiseSideOrientation : Xe.b.ClockWiseSideOrientation), Fe._effectiveSideOrientation = Me
        }
        fe._preBind(Ee, Fe._effectiveSideOrientation), fe.forceDepthWrite && Be.setDepthWrite(!0);
        const de = fe.fillMode;
        return Qe || this._bind(ee, Ne, de, !1), fe._bindRunFollower(this.getWorldMatrix(), this, ee, Ne), this._processRendering(this, ee, Ne, de, ie, Qe, this._onBeforeDraw, fe), fe.unbind(), 2 === Pe.performancePriority && this._freeze(), !0
      }
      cleanMatrixWeights() {
        this.isVerticesDataPresent(Ae.k.MatricesWeightsKind) && (this.isVerticesDataPresent(Ae.k.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
      }
      _normalizeSkinFourWeights() {
        const ee = this.getVerticesData(Ae.k.MatricesWeightsKind),
          Me = ee.length;
        for (let Pe = 0; Pe < Me; Pe += 4) {
          const Me = ee[Pe] + ee[Pe + 1] + ee[Pe + 2] + ee[Pe + 3];
          if (0 === Me) ee[Pe] = 1;
          else {
            const Be = 1 / Me;
            ee[Pe] *= Be, ee[Pe + 1] *= Be, ee[Pe + 2] *= Be, ee[Pe + 3] *= Be
          }
        }
        this.setVerticesData(Ae.k.MatricesWeightsKind, ee)
      }
      _normalizeSkinWeightsAndExtra() {
        const ee = this.getVerticesData(Ae.k.MatricesWeightsExtraKind),
          Me = this.getVerticesData(Ae.k.MatricesWeightsKind),
          Pe = Me.length;
        for (let Be = 0; Be < Pe; Be += 4) {
          let Pe = Me[Be] + Me[Be + 1] + Me[Be + 2] + Me[Be + 3];
          if (Pe += ee[Be] + ee[Be + 1] + ee[Be + 2] + ee[Be + 3], 0 === Pe) Me[Be] = 1;
          else {
            const fe = 1 / Pe;
            Me[Be] *= fe, Me[Be + 1] *= fe, Me[Be + 2] *= fe, Me[Be + 3] *= fe, ee[Be] *= fe, ee[Be + 1] *= fe, ee[Be + 2] *= fe, ee[Be + 3] *= fe
          }
        }
        this.setVerticesData(Ae.k.MatricesWeightsKind, Me), this.setVerticesData(Ae.k.MatricesWeightsKind, ee)
      }
      validateSkinning() {
        const ee = this.getVerticesData(Ae.k.MatricesWeightsExtraKind),
          Me = this.getVerticesData(Ae.k.MatricesWeightsKind);
        if (null === Me || null == this.skeleton) return {
          skinned: !1,
          valid: !0,
          BK: "not skinned"
        };
        const Pe = Me.length;
        let Be = 0,
          fe = 0,
          Ee = 0,
          Ne = 0;
        const Qe = null === ee ? 4 : 8,
          Fe = [];
        for (let ie = 0; ie <= Qe; ie++) Fe[ie] = 0;
        for (let ie = 0; ie < Pe; ie += 4) {
          let Pe = Me[ie],
            ge = Pe,
            Ue = 0 === ge ? 0 : 1;
          for (let fe = 1; fe < Qe; fe++) {
            const Ee = fe < 4 ? Me[ie + fe] : ee[ie + fe - 4];
            Ee > Pe && Be++, 0 !== Ee && Ue++, ge += Ee, Pe = Ee
          }
          if (Fe[Ue]++, Ue > Ee && (Ee = Ue), 0 === ge) fe++;
          else {
            const Pe = 1 / ge;
            let Be = 0;
            for (let fe = 0; fe < Qe; fe++) Be += fe < 4 ? Math.abs(Me[ie + fe] - Me[ie + fe] * Pe) : Math.abs(ee[ie + fe - 4] - ee[ie + fe - 4] * Pe);
            Be > .001 && Ne++
          }
        }
        const ge = this.skeleton.bones.length,
          Ue = this.getVerticesData(Ae.k.MatricesIndicesKind),
          Ke = this.getVerticesData(Ae.k.MatricesIndicesExtraKind);
        let ke = 0;
        for (let ie = 0; ie < Pe; ie += 4)
          for (let ee = 0; ee < Qe; ee++) {
            const Me = ee < 4 ? Ue[ie + ee] : Ke[ie + ee - 4];
            (Me >= ge || Me < 0) && ke++
          }
        return {
          skinned: !0,
          valid: 0 === fe && 0 === Ne && 0 === ke,
          BK: "Number of Weights = " + Pe / 4 + "\nMaximum influences = " + Ee + "\nMissing Weights = " + fe + "\nNot Sorted = " + Be + "\nNot Normalized = " + Ne + "\nWeightCounts = [" + Fe + "]\nNumber of bones = " + ge + "\nBad Bone Indices = " + ke
        }
      }
      _checkDelayState() {
        const ee = this.oW();
        return this._geometry ? this._geometry.load(ee) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(ee)), this
      }
      _queueLoad(ee) {
        ee.addPendingData(this);
        const Me = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
        return (async () => {
          try {
            const Pe = await ee._loadDelayedFileAsync(this.delayLoadingFile, Me, !0);
            Pe instanceof ArrayBuffer ? this._delayLoadingFunction(Pe, this) : this._delayLoadingFunction(JSON.parse(Pe), this);
            for (const ee of this.instances) ee.refreshBoundingInfo(), ee._syncSubMeshes();
            this.delayLoadState = 1, ee.removePendingData(this)
          } catch (Pe) {
            ee.removePendingData(this), ee.mG || Le.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${Pe}`)
          }
        })(), this
      }
      isInFrustum(ee) {
        return 2 !== this.delayLoadState && (!!super.isInFrustum(ee) && (this._checkDelayState(), !0))
      }
      setMaterialById(ee) {
        const Me = this.oW().materials;
        let Pe;
        for (Pe = Me.length - 1; Pe > -1; Pe--)
          if (Me[Pe].id === ee) return this.material = Me[Pe], this;
        const Be = this.oW().multiMaterials;
        for (Pe = Be.length - 1; Pe > -1; Pe--)
          if (Be[Pe].id === ee) return this.material = Be[Pe], this;
        return this
      }
      getAnimatables() {
        const ee = [];
        return this.material && ee.push(this.material), this.skeleton && ee.push(this.skeleton), ee
      }
      bakeTransformIntoVertices(ee) {
        if (!this.isVerticesDataPresent(Ae.k.PositionKind)) return this;
        const Me = this.aJ.splice(0);
        this._resetPointsArrayCache();
        let Pe = this.getVerticesData(Ae.k.PositionKind);
        const Be = be.v.Zero();
        let fe;
        for (fe = 0; fe < Pe.length; fe += 3) be.v.TransformCoordinatesFromFloatsToRef(Pe[fe], Pe[fe + 1], Pe[fe + 2], ee, Be).toArray(Pe, fe);
        if (this.setVerticesData(Ae.k.PositionKind, Pe, this.getVertexBuffer(Ae.k.PositionKind).isUpdatable()), this.isVerticesDataPresent(Ae.k.NormalKind)) {
          for (Pe = this.getVerticesData(Ae.k.NormalKind), fe = 0; fe < Pe.length; fe += 3) be.v.TransformNormalFromFloatsToRef(Pe[fe], Pe[fe + 1], Pe[fe + 2], ee, Be).normalize().toArray(Pe, fe);
          this.setVerticesData(Ae.k.NormalKind, Pe, this.getVertexBuffer(Ae.k.NormalKind).isUpdatable())
        }
        if (this.isVerticesDataPresent(Ae.k.TangentKind)) {
          for (Pe = this.getVerticesData(Ae.k.TangentKind), fe = 0; fe < Pe.length; fe += 4) be.v.TransformNormalFromFloatsToRef(Pe[fe], Pe[fe + 1], Pe[fe + 2], ee, Be).normalize().toArray(Pe, fe);
          this.setVerticesData(Ae.k.TangentKind, Pe, this.getVertexBuffer(Ae.k.TangentKind).isUpdatable())
        }
        return ee.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.aJ = Me, this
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
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        if (Me && void 0 === Me._addToSceneRootNodes) {
          const Pe = Me;
          return je.source = this, je.doNotCloneChildren = Pe.doNotCloneChildren, je.clonePhysicsImpostor = Pe.clonePhysicsImpostor, je.cloneThinInstances = Pe.cloneThinInstances, new se(ee, this.oW(), je)
        }
        return new se(ee, this.oW(), Me, this, Pe, Be)
      }
      dispose(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
        const Pe = this._internalMeshDataInfo;
        if (Pe._onBeforeDrawObservable && Pe._onBeforeDrawObservable.clear(), Pe._onBeforeBindObservable && Pe._onBeforeBindObservable.clear(), Pe._onBeforeRenderObservable && Pe._onBeforeRenderObservable.clear(), Pe._onAfterRenderObservable && Pe._onAfterRenderObservable.clear(), Pe._onBetweenPassObservable && Pe._onBetweenPassObservable.clear(), this._scene.useClonedMeshMap) {
          if (Pe.meshMap)
            for (const ee in Pe.meshMap) {
              const Me = Pe.meshMap[ee];
              Me && (Me._internalMeshDataInfo._source = null, Pe.meshMap[ee] = void 0)
            }
          Pe._source && Pe._source._internalMeshDataInfo.meshMap && (Pe._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
        } else {
          const ee = this.oW().meshes;
          for (const Me of ee) {
            const ee = Me;
            ee._internalMeshDataInfo && ee._internalMeshDataInfo._source && ee._internalMeshDataInfo._source === this && (ee._internalMeshDataInfo._source = null)
          }
        }
        Pe._source = null, this._disposeInstanceSpecificData(), this._disposeThinInstanceSpecificData(), this._internalMeshDataInfo._checkReadinessObserver && this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver), super.dispose(ee, Me)
      }
      _disposeInstanceSpecificData() {}
      _disposeThinInstanceSpecificData() {}
      _invalidateInstanceVertexArrayObject() {}
      applyDisplacementMap(ee, Me, Pe, Be, fe, Ee) {
        let Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Qe = arguments.length > 7 ? arguments[7] : void 0;
        const Fe = this.oW();
        return (0, Ze.n)(ee, (ee => {
          const Qe = ee.width,
            Fe = ee.height,
            ge = this.xd().createCanvas(Qe, Fe).getContext("2d");
          ge.drawImage(ee, 0, 0);
          const Ue = ge.getImageData(0, 0, Qe, Fe).data;
          this.applyDisplacementMapFromBuffer(Ue, Qe, Fe, Me, Pe, fe, Ee, Ne), Be && Be(this)
        }), Qe || (() => {}), Fe.offlineProvider), this
      }
      applyDisplacementMapFromBuffer(ee, Me, Pe, Be, fe, Ee, Ne) {
        let Qe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!this.isVerticesDataPresent(Ae.k.PositionKind) || !this.isVerticesDataPresent(Ae.k.NormalKind) || !this.isVerticesDataPresent(Ae.k.UVKind)) return Le.d.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
        const Fe = this.getVerticesData(Ae.k.PositionKind, !0, !0),
          ge = this.getVerticesData(Ae.k.NormalKind),
          Ue = this.getVerticesData(Ae.k.UVKind);
        let Ke = be.v.Zero();
        const ke = be.v.Zero(),
          ie = be.s.Zero();
        Ee = Ee || be.s.Zero(), Ne = Ne || new be.s(1, 1);
        for (let de = 0; de < Fe.length; de += 3) {
          be.v.FromArrayToRef(Fe, de, Ke), be.v.FromArrayToRef(ge, de, ke), be.s.FromArrayToRef(Ue, de / 3 * 2, ie);
          const Qe = 4 * ((Math.abs(ie.x * Ne.x + Ee.x % 1) * (Me - 1) % Me | 0) + (Math.abs(ie.y * Ne.y + Ee.y % 1) * (Pe - 1) % Pe | 0) * Me),
            me = .3 * (ee[Qe] / 255) + .59 * (ee[Qe + 1] / 255) + .11 * (ee[Qe + 2] / 255);
          ke.normalize(), ke.scaleInPlace(Be + (fe - Be) * me), Ke = Ke.add(ke), Ke.toArray(Fe, de)
        }
        return ae.c.ComputeNormals(Fe, this.VEe(), ge), Qe ? (this.setVerticesData(Ae.k.PositionKind, Fe), this.setVerticesData(Ae.k.NormalKind, ge), this.setVerticesData(Ae.k.UVKind, Ue)) : (this.updateVerticesData(Ae.k.PositionKind, Fe), this.updateVerticesData(Ae.k.NormalKind, ge)), this
      }
      _getFlattenedNormals(ee, Me) {
        const Pe = new Float32Array(3 * ee.length);
        let Be = 0;
        const fe = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
        for (let Ee = 0; Ee < ee.length; Ee += 3) {
          const Ne = be.v.FromArray(Me, 3 * ee[Ee]),
            Qe = be.v.FromArray(Me, 3 * ee[Ee + 1]),
            Fe = be.v.FromArray(Me, 3 * ee[Ee + 2]),
            ge = Ne.subtract(Qe),
            Ue = Fe.subtract(Qe),
            Ke = be.v.Normalize(be.v.Cross(ge, Ue));
          fe && Ke.scaleInPlace(-1);
          for (let ee = 0; ee < 3; ee++) Pe[Be++] = Ke.x, Pe[Be++] = Ke.y, Pe[Be++] = Ke.z
        }
        return Pe
      }
      _convertToUnIndexedMesh() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = this.getVerticesDataKinds().filter((ee => !this.getVertexBuffer(ee)?.getIsInstanced())),
          Pe = this.VEe(!1, !0),
          Be = {},
          fe = (ee, Me) => {
            const Be = new Float32Array(Pe.length * Me);
            let fe = 0;
            for (let Ee = 0; Ee < Pe.length; Ee++)
              for (let Ne = 0; Ne < Me; Ne++) Be[fe++] = ee[Pe[Ee] * Me + Ne];
            return Be
          },
          Ee = this.TY(),
          Ne = this.geometry ? this.aJ.slice(0) : [];
        for (const Qe of Me) Be[Qe] = this.getVerticesData(Qe);
        for (const Qe of Me) {
          const Me = this.getVertexBuffer(Qe),
            Ee = Me.getSize();
          if (ee && Qe === Ae.k.NormalKind) {
            const ee = this._getFlattenedNormals(Pe, Be[Ae.k.PositionKind]);
            this.setVerticesData(Ae.k.NormalKind, ee, Me.isUpdatable(), Ee)
          } else this.setVerticesData(Qe, fe(Be[Qe], Ee), Me.isUpdatable(), Ee)
        }
        if (this.morphTargetManager) {
          for (let Me = 0; Me < this.morphTargetManager.numTargets; Me++) {
            const Be = this.morphTargetManager.getTarget(Me),
              Ee = Be.getPositions();
            Be.Qge(fe(Ee, 3));
            const Ne = Be.getNormals();
            Ne && Be.setNormals(ee ? this._getFlattenedNormals(Pe, Ee) : fe(Ne, 3));
            const Qe = Be.getTangents();
            Qe && Be.setTangents(fe(Qe, 3));
            const Fe = Be.getUVs();
            Fe && Be.setUVs(fe(Fe, 2));
            const ge = Be.getColors();
            ge && Be.setColors(fe(ge, 4))
          }
          this.morphTargetManager.synchronize()
        }
        for (let Qe = 0; Qe < Pe.length; Qe++) Pe[Qe] = Qe;
        this.setIndices(Pe), this._unIndexed = !0, this.releaseSubMeshes();
        for (const Qe of Ne) {
          const ee = Qe.TY();
          Je.e.AddToMesh(Qe.materialIndex, Qe.indexStart, Qe.indexCount, Qe.indexStart, Qe.indexCount, this).setBoundingInfo(ee)
        }
        return this.setBoundingInfo(Ee), this.synchronizeInstances(), this
      }
      convertToFlatShadedMesh() {
        return this._convertToUnIndexedMesh(!0)
      }
      convertToUnIndexedMesh() {
        return this._convertToUnIndexedMesh()
      }
      flipFaces() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = ae.c.ExtractFromMesh(this);
        let Pe;
        if (ee && this.isVerticesDataPresent(Ae.k.NormalKind) && Me.normals) {
          for (Pe = 0; Pe < Me.normals.length; Pe++) Me.normals[Pe] *= -1;
          this.setVerticesData(Ae.k.NormalKind, Me.normals, this.isVertexBufferUpdatable(Ae.k.NormalKind))
        }
        if (Me.indices) {
          let ee;
          for (Pe = 0; Pe < Me.indices.length; Pe += 3) ee = Me.indices[Pe + 1], Me.indices[Pe + 1] = Me.indices[Pe + 2], Me.indices[Pe + 2] = ee;
          this.setIndices(Me.indices, null, this.isVertexBufferUpdatable(Ae.k.PositionKind), !0)
        }
        return this
      }
      increaseVertices() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        const Me = ae.c.ExtractFromMesh(this),
          Pe = Me.indices && !Array.isArray(Me.indices) && Array.from ? Array.from(Me.indices) : Me.indices,
          Be = Me.positions && !Array.isArray(Me.positions) && Array.from ? Array.from(Me.positions) : Me.positions,
          fe = Me.uvs && !Array.isArray(Me.uvs) && Array.from ? Array.from(Me.uvs) : Me.uvs,
          Ee = Me.normals && !Array.isArray(Me.normals) && Array.from ? Array.from(Me.normals) : Me.normals;
        if (Pe && Be) {
          Me.indices = Pe, Me.positions = Be, fe && (Me.uvs = fe), Ee && (Me.normals = Ee);
          const Ne = ee + 1,
            Qe = [];
          for (let ee = 0; ee < Ne + 1; ee++) Qe[ee] = [];
          let Fe, ge;
          const Ue = new be.v(0, 0, 0),
            Ke = new be.v(0, 0, 0),
            ke = new be.s(0, 0),
            ie = [],
            de = [],
            me = [];
          let Oe, Re, ue, Ze = Be.length;
          fe && (Re = fe.length), Ee && (ue = Ee.length);
          for (let ee = 0; ee < Pe.length; ee += 3) {
            de[0] = Pe[ee], de[1] = Pe[ee + 1], de[2] = Pe[ee + 2];
            for (let ee = 0; ee < 3; ee++)
              if (Fe = de[ee], ge = de[(ee + 1) % 3], void 0 === me[Fe] && void 0 === me[ge] ? (me[Fe] = [], me[ge] = []) : (void 0 === me[Fe] && (me[Fe] = []), void 0 === me[ge] && (me[ge] = [])), void 0 === me[Fe][ge] && void 0 === me[ge][Fe]) {
                me[Fe][ge] = [], Ue.x = (Be[3 * ge] - Be[3 * Fe]) / Ne, Ue.y = (Be[3 * ge + 1] - Be[3 * Fe + 1]) / Ne, Ue.z = (Be[3 * ge + 2] - Be[3 * Fe + 2]) / Ne, Ee && (Ke.x = (Ee[3 * ge] - Ee[3 * Fe]) / Ne, Ke.y = (Ee[3 * ge + 1] - Ee[3 * Fe + 1]) / Ne, Ke.z = (Ee[3 * ge + 2] - Ee[3 * Fe + 2]) / Ne), fe && (ke.x = (fe[2 * ge] - fe[2 * Fe]) / Ne, ke.y = (fe[2 * ge + 1] - fe[2 * Fe + 1]) / Ne), me[Fe][ge].push(Fe);
                for (let ee = 1; ee < Ne; ee++) me[Fe][ge].push(Be.length / 3), Be[Ze++] = Be[3 * Fe] + ee * Ue.x, Be[Ze++] = Be[3 * Fe + 1] + ee * Ue.y, Be[Ze++] = Be[3 * Fe + 2] + ee * Ue.z, Ee && (Ee[ue++] = Ee[3 * Fe] + ee * Ke.x, Ee[ue++] = Ee[3 * Fe + 1] + ee * Ke.y, Ee[ue++] = Ee[3 * Fe + 2] + ee * Ke.z), fe && (fe[Re++] = fe[2 * Fe] + ee * ke.x, fe[Re++] = fe[2 * Fe + 1] + ee * ke.y);
                me[Fe][ge].push(ge), me[ge][Fe] = [], Oe = me[Fe][ge].length;
                for (let ee = 0; ee < Oe; ee++) me[ge][Fe][ee] = me[Fe][ge][Oe - 1 - ee]
              } Qe[0][0] = Pe[ee], Qe[1][0] = me[Pe[ee]][Pe[ee + 1]][1], Qe[1][1] = me[Pe[ee]][Pe[ee + 2]][1];
            for (let Me = 2; Me < Ne; Me++) {
              Qe[Me][0] = me[Pe[ee]][Pe[ee + 1]][Me], Qe[Me][Me] = me[Pe[ee]][Pe[ee + 2]][Me], Ue.x = (Be[3 * Qe[Me][Me]] - Be[3 * Qe[Me][0]]) / Me, Ue.y = (Be[3 * Qe[Me][Me] + 1] - Be[3 * Qe[Me][0] + 1]) / Me, Ue.z = (Be[3 * Qe[Me][Me] + 2] - Be[3 * Qe[Me][0] + 2]) / Me, Ee && (Ke.x = (Ee[3 * Qe[Me][Me]] - Ee[3 * Qe[Me][0]]) / Me, Ke.y = (Ee[3 * Qe[Me][Me] + 1] - Ee[3 * Qe[Me][0] + 1]) / Me, Ke.z = (Ee[3 * Qe[Me][Me] + 2] - Ee[3 * Qe[Me][0] + 2]) / Me), fe && (ke.x = (fe[2 * Qe[Me][Me]] - fe[2 * Qe[Me][0]]) / Me, ke.y = (fe[2 * Qe[Me][Me] + 1] - fe[2 * Qe[Me][0] + 1]) / Me);
              for (let ee = 1; ee < Me; ee++) Qe[Me][ee] = Be.length / 3, Be[Ze++] = Be[3 * Qe[Me][0]] + ee * Ue.x, Be[Ze++] = Be[3 * Qe[Me][0] + 1] + ee * Ue.y, Be[Ze++] = Be[3 * Qe[Me][0] + 2] + ee * Ue.z, Ee && (Ee[ue++] = Ee[3 * Qe[Me][0]] + ee * Ke.x, Ee[ue++] = Ee[3 * Qe[Me][0] + 1] + ee * Ke.y, Ee[ue++] = Ee[3 * Qe[Me][0] + 2] + ee * Ke.z), fe && (fe[Re++] = fe[2 * Qe[Me][0]] + ee * ke.x, fe[Re++] = fe[2 * Qe[Me][0] + 1] + ee * ke.y)
            }
            Qe[Ne] = me[Pe[ee + 1]][Pe[ee + 2]], ie.push(Qe[0][0], Qe[1][0], Qe[1][1]);
            for (let ee = 1; ee < Ne; ee++) {
              let Me;
              for (Me = 0; Me < ee; Me++) ie.push(Qe[ee][Me], Qe[ee + 1][Me], Qe[ee + 1][Me + 1]), ie.push(Qe[ee][Me], Qe[ee + 1][Me + 1], Qe[ee][Me + 1]);
              ie.push(Qe[ee][Me], Qe[ee + 1][Me], Qe[ee + 1][Me + 1])
            }
          }
          Me.indices = ie, Me.applyToMesh(this, this.isVertexBufferUpdatable(Ae.k.PositionKind))
        } else Le.d.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
      }
      forceSharedVertices() {
        const ee = ae.c.ExtractFromMesh(this),
          Me = ee.uvs,
          Pe = ee.indices,
          Be = ee.positions,
          fe = ee.colors,
          Ee = ee.matricesIndices,
          Ne = ee.matricesWeights,
          Qe = ee.matricesIndicesExtra,
          Fe = ee.matricesWeightsExtra;
        if (void 0 === Pe || void 0 === Be || null === Pe || null === Be) Le.d.Warn("VertexData contains empty entries");
        else {
          const ge = [],
            Ue = [],
            Ke = [],
            ke = [],
            ie = [],
            de = [],
            me = [],
            Oe = [];
          let Re, ue = 0;
          const Ze = {};
          let Se, re;
          for (let ee = 0; ee < Pe.length; ee += 3) {
            re = [Pe[ee], Pe[ee + 1], Pe[ee + 2]], Re = [];
            for (let ee = 0; ee < 3; ee++) {
              Re[ee] = "";
              for (let Me = 0; Me < 3; Me++) Math.abs(Be[3 * re[ee] + Me]) < 1e-8 && (Be[3 * re[ee] + Me] = 0), Re[ee] += Be[3 * re[ee] + Me] + "|"
            }
            if (Re[0] != Re[1] && Re[0] != Re[2] && Re[1] != Re[2])
              for (let ee = 0; ee < 3; ee++) {
                if (Se = Ze[Re[ee]], void 0 === Se) {
                  Ze[Re[ee]] = ue, Se = ue++;
                  for (let Me = 0; Me < 3; Me++) ge.push(Be[3 * re[ee] + Me]);
                  if (null !== fe && void 0 !== fe)
                    for (let Me = 0; Me < 4; Me++) ke.push(fe[4 * re[ee] + Me]);
                  if (null !== Me && void 0 !== Me)
                    for (let Pe = 0; Pe < 2; Pe++) Ke.push(Me[2 * re[ee] + Pe]);
                  if (null !== Ee && void 0 !== Ee)
                    for (let Me = 0; Me < 4; Me++) ie.push(Ee[4 * re[ee] + Me]);
                  if (null !== Ne && void 0 !== Ne)
                    for (let Me = 0; Me < 4; Me++) de.push(Ne[4 * re[ee] + Me]);
                  if (null !== Qe && void 0 !== Qe)
                    for (let Me = 0; Me < 4; Me++) me.push(Qe[4 * re[ee] + Me]);
                  if (null !== Fe && void 0 !== Fe)
                    for (let Me = 0; Me < 4; Me++) Oe.push(Fe[4 * re[ee] + Me])
                }
                Ue.push(Se)
              }
          }
          const Ie = [];
          ae.c.ComputeNormals(ge, Ue, Ie), ee.positions = ge, ee.indices = Ue, ee.normals = Ie, null !== Me && void 0 !== Me && (ee.uvs = Ke), null !== fe && void 0 !== fe && (ee.colors = ke), null !== Ee && void 0 !== Ee && (ee.matricesIndices = ie), null !== Ne && void 0 !== Ne && (ee.matricesWeights = de), null !== Qe && void 0 !== Qe && (ee.matricesIndicesExtra = me), null !== Ne && void 0 !== Ne && (ee.matricesWeightsExtra = Oe), ee.applyToMesh(this, this.isVertexBufferUpdatable(Ae.k.PositionKind))
        }
      }
      static _instancedMeshFactory(ee, Me) {
        throw (0, We.j)("InstancedMesh")
      }
      static _PhysicsImpostorParser(ee, Me, Pe) {
        throw (0, We.j)("PhysicsImpostor")
      }
      createInstance(ee) {
        const Me = se._instancedMeshFactory(ee, this);
        return Me.parent = this.parent, Me
      }
      synchronizeInstances() {
        for (let ee = 0; ee < this.instances.length; ee++) {
          this.instances[ee]._syncSubMeshes()
        }
        return this
      }
      optimizeIndices(ee) {
        const Me = this.VEe(),
          Pe = this.getVerticesData(Ae.k.PositionKind);
        if (!Pe || !Me) return this;
        const Be = [];
        for (let Ee = 0; Ee < Pe.length; Ee += 3) Be.push(be.v.FromArray(Pe, Ee));
        const fe = [];
        return ue.b.SyncAsyncForLoop(Be.length, 40, (ee => {
          const Me = Be.length - 1 - ee,
            Pe = Be[Me];
          for (let Ee = 0; Ee < Me; ++Ee) {
            const ee = Be[Ee];
            if (Pe.equals(ee)) {
              fe[Me] = Ee;
              break
            }
          }
        }), (() => {
          for (let ee = 0; ee < Me.length; ++ee) Me[ee] = fe[Me[ee]] || Me[ee];
          const Pe = this.aJ.slice(0);
          this.setIndices(Me), this.aJ = Pe, ee && ee(this)
        })), this
      }
      serialize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        ee.name = this.name, ee.id = this.id, ee.uniqueId = this.uniqueId, ee.type = this.getClassName(), re.c && re.c.HasTags(this) && (ee.tags = re.c.GetTags(this)), ee.position = this.position.GEe(), this.rotationQuaternion ? ee.rotationQuaternion = this.rotationQuaternion.GEe() : this.rotation && (ee.rotation = this.rotation.GEe()), ee.uK = this.uK.GEe(), this._postMultiplyPivotMatrix ? ee.pivotMatrix = this.getPivotMatrix().GEe() : ee.localMatrix = this.getPivotMatrix().GEe(), ee.isEnabled = this.isEnabled(!1), ee.isVisible = this.isVisible, ee.infiniteDistance = this.infiniteDistance, ee.pickable = this.fO, ee.receiveShadows = this.receiveShadows, ee.billboardMode = this.billboardMode, ee.visibility = this.visibility, ee.Hd = this.Hd, ee.checkCollisions = this.checkCollisions, ee.ellipsoid = this.ellipsoid.GEe(), ee.ellipsoidOffset = this.ellipsoidOffset.GEe(), ee.pd = this.pd, ee.isBlocker = this.isBlocker, ee.sideOrientation = this.sideOrientation, this._isWorldMatrixFrozen && (ee.fY = !0), this.parent && this.parent._serializeAsParent(ee), ee.isUnIndexed = this.isUnIndexed;
        const Me = this._geometry;
        if (Me && this.aJ) {
          ee.geometryUniqueId = Me.uniqueId, ee.geometryId = Me.id, ee.aJ = [];
          for (let Me = 0; Me < this.aJ.length; Me++) {
            const Pe = this.aJ[Me];
            ee.aJ.push({
              materialIndex: Pe.materialIndex,
              verticesStart: Pe.verticesStart,
              verticesCount: Pe.verticesCount,
              indexStart: Pe.indexStart,
              indexCount: Pe.indexCount
            })
          }
        }
        if (this.material ? this.material.doNotSerialize || (ee.materialUniqueId = this.material.uniqueId, ee.materialId = this.material.id) : (this.material = null, ee.materialUniqueId = this._scene.defaultMaterial.uniqueId, ee.materialId = this._scene.defaultMaterial.id), this.morphTargetManager && (ee.morphTargetManagerId = this.morphTargetManager.uniqueId), this.skeleton && (ee.skeletonId = this.skeleton.id, ee.skeletonUniqueId = this.skeleton.uniqueId, ee.numBoneInfluencers = this.numBoneInfluencers), this.oW()._getComponent(Ye.d.NAME_PHYSICSENGINE)) {
          const Me = this.getPhysicsImpostor?.();
          Me && (ee.physicsMass = Me.getParam("vN"), ee.physicsFriction = Me.getParam("friction"), ee.physicsRestitution = Me.getParam("vN"), ee.physicsImpostor = Me.type)
        }
        this.metadata && (ee.metadata = this.metadata), 0 !== this.meshBlendingTag && (ee.meshBlendingTag = this.meshBlendingTag), ee.instances = [];
        for (let Pe = 0; Pe < this.instances.length; Pe++) {
          const Me = this.instances[Pe];
          if (Me.doNotSerialize) continue;
          const Be = {
            name: Me.name,
            id: Me.id,
            isEnabled: Me.isEnabled(!1),
            isVisible: Me.isVisible,
            fO: Me.fO,
            checkCollisions: Me.checkCollisions,
            position: Me.position.GEe(),
            uK: Me.uK.GEe()
          };
          if (Me.parent && Me.parent._serializeAsParent(Be), Me.rotationQuaternion ? Be.rotationQuaternion = Me.rotationQuaternion.GEe() : Me.rotation && (Be.rotation = Me.rotation.GEe()), this.oW()._getComponent(Ye.d.NAME_PHYSICSENGINE)) {
            const ee = Me.getPhysicsImpostor?.();
            ee && (Be.physicsMass = ee.getParam("vN"), Be.physicsFriction = ee.getParam("friction"), Be.physicsRestitution = ee.getParam("vN"), Be.physicsImpostor = ee.type)
          }
          Me.metadata && (Be.metadata = Me.metadata), Me.actionManager && (Be.actions = Me.actionManager.serialize(Me.name)), ee.instances.push(Be), ye.e.AppendSerializedAnimations(Me, Be), Be.OO = Me.serializeAnimationRanges()
        }
        if (this._thinInstanceDataStorage.instancesCount && this._thinInstanceDataStorage.matrixData && (ee.thinInstances = {
            instancesCount: this._thinInstanceDataStorage.instancesCount,
            matrixData: Array.from(this._thinInstanceDataStorage.matrixData),
            matrixBufferSize: this._thinInstanceDataStorage.matrixBufferSize,
            enablePicking: this.WBe
          }, this._userThinInstanceBuffersStorage)) {
          const Me = {
            data: {},
            sizes: {},
            strides: {}
          };
          for (const ee in this._userThinInstanceBuffersStorage.data) Me.data[ee] = Array.from(this._userThinInstanceBuffersStorage.data[ee]), Me.sizes[ee] = this._userThinInstanceBuffersStorage.sizes[ee], Me.strides[ee] = this._userThinInstanceBuffersStorage.strides[ee];
          ee.thinInstances.userThinInstance = Me
        }
        return ye.e.AppendSerializedAnimations(this, ee), ee.OO = this.serializeAnimationRanges(), ee.layerMask = this.layerMask, ee.alphaIndex = this.alphaIndex, ee.hasVertexAlpha = this.hasVertexAlpha, ee.overlayAlpha = this.overlayAlpha, ee.overlayColor = this.overlayColor.GEe(), ee.renderOverlay = this.renderOverlay, ee.applyFog = this.applyFog, this.actionManager && (ee.actions = this.actionManager.serialize(this.name)), ee
      }
      _syncGeometryWithMorphTargetManager() {
        if (!this.geometry) return;
        this._markSubMeshesAsAttributesDirty();
        const ee = this._internalAbstractMeshDataInfo._morphTargetManager;
        if (ee && ee.vertexCount) {
          if (ee.vertexCount !== this.getTotalVertices()) return Le.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
          if (ee.isUsingTextureForTargets) return;
          for (let Me = 0; Me < ee.numInfluencers; Me++) {
            const Pe = ee.getActiveTarget(Me),
              Be = Pe.getPositions();
            if (!Be) return void Le.d.Error("Invalid morph target. Target must have positions.");
            this.geometry.setVerticesData(Ae.k.PositionKind + Me, Be, !1, 3);
            const fe = Pe.getNormals();
            fe && this.geometry.setVerticesData(Ae.k.NormalKind + Me, fe, !1, 3);
            const Ee = Pe.getTangents();
            Ee && this.geometry.setVerticesData(Ae.k.TangentKind + Me, Ee, !1, 3);
            const Ne = Pe.getUVs();
            Ne && this.geometry.setVerticesData(Ae.k.UVKind + "_" + Me, Ne, !1, 2);
            const Qe = Pe.getUV2s();
            Qe && this.geometry.setVerticesData(Ae.k.UV2Kind + "_" + Me, Qe, !1, 2);
            const Fe = Pe.getColors();
            Fe && this.geometry.setVerticesData(Ae.k.ColorKind + Me, Fe, !1, 4)
          }
        } else {
          let ee = 0;
          for (; this.geometry.isVerticesDataPresent(Ae.k.PositionKind + ee);) this.geometry.removeVerticesData(Ae.k.PositionKind + ee), this.geometry.isVerticesDataPresent(Ae.k.NormalKind + ee) && this.geometry.removeVerticesData(Ae.k.NormalKind + ee), this.geometry.isVerticesDataPresent(Ae.k.TangentKind + ee) && this.geometry.removeVerticesData(Ae.k.TangentKind + ee), this.geometry.isVerticesDataPresent(Ae.k.UVKind + "_" + ee) && this.geometry.removeVerticesData(Ae.k.UVKind + "_" + ee), this.geometry.isVerticesDataPresent(Ae.k.UV2Kind + "_" + ee) && this.geometry.removeVerticesData(Ae.k.UV2Kind + "_" + ee), this.geometry.isVerticesDataPresent(Ae.k.ColorKind + ee) && this.geometry.removeVerticesData(Ae.k.ColorKind + ee), ee++
        }
      }
      static Parse(ee, Me, Pe) {
        let Be, fe = !1;
        if (ee.type && "LinesMesh" === ee.type ? Be = se._LinesMeshParser(ee, Me) : ee.type && "GroundMesh" === ee.type ? Be = se._GroundMeshParser(ee, Me) : ee.type && "GoldbergMesh" === ee.type ? Be = se._GoldbergMeshParser(ee, Me) : ee.type && "GreasedLineMesh" === ee.type ? Be = se._GreasedLineMeshParser(ee, Me) : ee.type && "TrailMesh" === ee.type ? Be = se._TrailMeshParser(ee, Me) : ee.type && "GaussianSplattingMesh" === ee.type ? (Be = ee._isCompound ? se._GaussianSplattingCompoundMeshParser(ee, Me) : se._GaussianSplattingMeshParser(ee, Me), fe = !0) : ee.type && "GaussianSplattingPartProxyMesh" === ee.type ? (Be = se._GaussianSplattingPartProxyMeshParser(ee, Me), fe = !0) : Be = new se(ee.name, Me), Be.id = ee.id, Be._waitingParsedUniqueId = ee.uniqueId, re.c && re.c.AddTagsTo(Be, ee.tags), Be.position = be.v.FromArray(ee.position), void 0 !== ee.metadata && (Be.metadata = ee.metadata), void 0 !== ee.meshBlendingTag && (Be.meshBlendingTag = ee.meshBlendingTag), ee.rotationQuaternion ? Be.rotationQuaternion = be.g.FromArray(ee.rotationQuaternion) : ee.rotation && (Be.rotation = be.v.FromArray(ee.rotation)), Be.uK = be.v.FromArray(ee.uK), ee.localMatrix ? Be.setPreTransformMatrix(be.e.FromArray(ee.localMatrix)) : ee.pivotMatrix && Be.setPivotMatrix(be.e.FromArray(ee.pivotMatrix)), Be.qD(ee.isEnabled), Be.isVisible = ee.isVisible, Be.infiniteDistance = ee.infiniteDistance, Be.Hd = !!ee.Hd, Be.showBoundingBox = ee.showBoundingBox, Be.showSubMeshesBoundingBox = ee.showSubMeshesBoundingBox, void 0 !== ee.applyFog && (Be.applyFog = ee.applyFog), void 0 !== ee.pickable && (Be.fO = ee.pickable), void 0 !== ee.alphaIndex && (Be.alphaIndex = ee.alphaIndex), Be.receiveShadows = ee.receiveShadows, void 0 !== ee.billboardMode && (Be.billboardMode = ee.billboardMode), void 0 !== ee.visibility && (Be.visibility = ee.visibility), Be.checkCollisions = ee.checkCollisions, Be.pd = !!ee.pd, ee.ellipsoid && (Be.ellipsoid = be.v.FromArray(ee.ellipsoid)), ee.ellipsoidOffset && (Be.ellipsoidOffset = be.v.FromArray(ee.ellipsoidOffset)), null != ee.overrideMaterialSideOrientation && (Be.sideOrientation = ee.overrideMaterialSideOrientation), void 0 !== ee.sideOrientation && (Be.sideOrientation = ee.sideOrientation), void 0 !== ee.isBlocker && (Be.isBlocker = ee.isBlocker), Be._shouldGenerateFlatShading = ee.useFlatShading, ee.fY && (Be._waitingData.fY = ee.fY), void 0 !== ee.parentId && (Be._waitingParentId = ee.parentId), void 0 !== ee.parentInstanceIndex && (Be._waitingParentInstanceIndex = ee.parentInstanceIndex), void 0 !== ee.actions && (Be._waitingData.actions = ee.actions), void 0 !== ee.overlayAlpha && (Be.overlayAlpha = ee.overlayAlpha), void 0 !== ee.overlayColor && (Be.overlayColor = ve.b.FromArray(ee.overlayColor)), void 0 !== ee.renderOverlay && (Be.renderOverlay = ee.renderOverlay), Be.isUnIndexed = !!ee.isUnIndexed, Be.hasVertexAlpha = ee.hasVertexAlpha, ee.delayLoadingFile ? (Be.delayLoadState = 4, Be.delayLoadingFile = Pe + ee.delayLoadingFile, Be.buildBoundingInfo(be.v.FromArray(ee.boundingBoxMinimum), be.v.FromArray(ee.boundingBoxMaximum)), ee._binaryInfo && (Be._binaryInfo = ee._binaryInfo), Be._delayInfo = [], ee.hasUVs && Be._delayInfo.push(Ae.k.UVKind), ee.hasUVs2 && Be._delayInfo.push(Ae.k.UV2Kind), ee.hasUVs3 && Be._delayInfo.push(Ae.k.UV3Kind), ee.hasUVs4 && Be._delayInfo.push(Ae.k.UV4Kind), ee.hasUVs5 && Be._delayInfo.push(Ae.k.UV5Kind), ee.hasUVs6 && Be._delayInfo.push(Ae.k.UV6Kind), ee.hasColors && Be._delayInfo.push(Ae.k.ColorKind), ee.hasMatricesIndices && Be._delayInfo.push(Ae.k.MatricesIndicesKind), ee.hasMatricesWeights && Be._delayInfo.push(Ae.k.MatricesWeightsKind), Be._delayLoadingFunction = oe.b._ImportGeometry, Ve.b.ForceFullSceneLoadingForIncremental && Be._checkDelayState()) : fe || oe.b._ImportGeometry(ee, Be), ee.materialUniqueId ? Be._waitingMaterialId = ee.materialUniqueId : ee.materialId && (Be._waitingMaterialId = ee.materialId), ee.morphTargetManagerId > -1 && (Be._waitingMorphTargetManagerId = ee.morphTargetManagerId), void 0 !== ee.skeletonId && null !== ee.skeletonId && (Be.skeleton = Me.getLastSkeletonById(ee.skeletonId), Be._waitingSkeletonId = ee.skeletonId, ee.numBoneInfluencers && (Be.numBoneInfluencers = ee.numBoneInfluencers)), void 0 !== ee.skeletonUniqueId && null !== ee.skeletonUniqueId && (Be._waitingSkeletonUniqueId = ee.skeletonUniqueId), ee.animations) {
          for (let Me = 0; Me < ee.animations.length; Me++) {
            const Pe = ee.animations[Me],
              fe = (0, Ce.e)("BABYLON.Animation");
            fe && Be.animations.push(fe.Parse(Pe))
          }
          ne.c.ParseAnimationRanges(Be, ee, Me)
        }
        if (ee.autoAnimate && Me.beginAnimation(Be, ee.autoAnimateFrom, ee.autoAnimateTo, ee.autoAnimateLoop, ee.autoAnimateSpeed || 1), ee.layerMask && !isNaN(ee.layerMask) ? Be.layerMask = Math.abs(parseInt(ee.layerMask)) : Be.layerMask = 268435455, ee.physicsImpostor && (Be.physicsImpostor = se._PhysicsImpostorParser(Me, Be, ee)), ee.lodMeshIds && (Be._waitingData.lods = {
            ids: ee.lodMeshIds,
            distances: ee.lodDistances ? ee.lodDistances : null,
            coverages: ee.lodCoverages ? ee.lodCoverages : null
          }), ee.instances)
          for (let Ee = 0; Ee < ee.instances.length; Ee++) {
            const Pe = ee.instances[Ee],
              fe = Be.createInstance(Pe.name);
            if (Pe.id && (fe.id = Pe.id), re.c && (Pe.tags ? re.c.AddTagsTo(fe, Pe.tags) : re.c.AddTagsTo(fe, ee.tags)), fe.position = be.v.FromArray(Pe.position), void 0 !== Pe.metadata && (fe.metadata = Pe.metadata), void 0 !== Pe.parentId && (fe._waitingParentId = Pe.parentId), void 0 !== Pe.parentInstanceIndex && (fe._waitingParentInstanceIndex = Pe.parentInstanceIndex), void 0 !== Pe.isEnabled && null !== Pe.isEnabled && fe.qD(Pe.isEnabled), void 0 !== Pe.isVisible && null !== Pe.isVisible && (fe.isVisible = Pe.isVisible), void 0 !== Pe.fO && null !== Pe.fO && (fe.fO = Pe.fO), Pe.rotationQuaternion ? fe.rotationQuaternion = be.g.FromArray(Pe.rotationQuaternion) : Pe.rotation && (fe.rotation = be.v.FromArray(Pe.rotation)), fe.uK = be.v.FromArray(Pe.uK), void 0 != Pe.checkCollisions && null != Pe.checkCollisions && (fe.checkCollisions = Pe.checkCollisions), void 0 != Pe.pickable && null != Pe.pickable && (fe.fO = Pe.pickable), void 0 != Pe.showBoundingBox && null != Pe.showBoundingBox && (fe.showBoundingBox = Pe.showBoundingBox), void 0 != Pe.showSubMeshesBoundingBox && null != Pe.showSubMeshesBoundingBox && (fe.showSubMeshesBoundingBox = Pe.showSubMeshesBoundingBox), void 0 != Pe.alphaIndex && null != Pe.showSubMeshesBoundingBox && (fe.alphaIndex = Pe.alphaIndex), Pe.physicsImpostor && (fe.physicsImpostor = se._PhysicsImpostorParser(Me, fe, Pe)), void 0 !== Pe.actions && (fe._waitingData.actions = Pe.actions), Pe.animations) {
              for (let ee = 0; ee < Pe.animations.length; ee++) {
                const Me = Pe.animations[ee],
                  Be = (0, Ce.e)("BABYLON.Animation");
                Be && fe.animations.push(Be.Parse(Me))
              }
              ne.c.ParseAnimationRanges(fe, Pe, Me), Pe.autoAnimate && Me.beginAnimation(fe, Pe.autoAnimateFrom, Pe.autoAnimateTo, Pe.autoAnimateLoop, Pe.autoAnimateSpeed || 1)
            }
          }
        if (ee.thinInstances) {
          const Me = ee.thinInstances;
          if (Be.WBe = !!Me.enablePicking, Me.matrixData ? (Be.PPe("matrix", new Float32Array(Me.matrixData), 16, !1), Be._thinInstanceDataStorage.matrixBufferSize = Me.matrixBufferSize, Be._thinInstanceDataStorage.instancesCount = Me.instancesCount) : Be._thinInstanceDataStorage.matrixBufferSize = Me.matrixBufferSize, ee.thinInstances.userThinInstance) {
            const Me = ee.thinInstances.userThinInstance;
            for (const ee in Me.data) Be.PPe(ee, new Float32Array(Me.data[ee]), Me.strides[ee], !1), Be._userThinInstanceBuffersStorage.sizes[ee] = Me.sizes[ee]
          }
        }
        return Be
      }
      setPositionsForCPUSkinning() {
        const ee = this._internalMeshDataInfo;
        if (!ee._sourcePositions) {
          const Me = this.getVerticesData(Ae.k.PositionKind);
          if (!Me) return ee._sourcePositions;
          ee._sourcePositions = new Float32Array(Me), this.isVertexBufferUpdatable(Ae.k.PositionKind) || this.setVerticesData(Ae.k.PositionKind, Me, !0)
        }
        return ee._sourcePositions
      }
      setNormalsForCPUSkinning() {
        const ee = this._internalMeshDataInfo;
        if (!ee._sourceNormals) {
          const Me = this.getVerticesData(Ae.k.NormalKind);
          if (!Me) return ee._sourceNormals;
          ee._sourceNormals = new Float32Array(Me), this.isVertexBufferUpdatable(Ae.k.NormalKind) || this.setVerticesData(Ae.k.NormalKind, Me, !0)
        }
        return ee._sourceNormals
      }
      applySkeleton(ee) {
        if (!this.geometry) return this;
        if (this.geometry._softwareSkinningFrameId == this.oW().getFrameId()) return this;
        if (this.geometry._softwareSkinningFrameId = this.oW().getFrameId(), !this.isVerticesDataPresent(Ae.k.PositionKind)) return this;
        if (!this.isVerticesDataPresent(Ae.k.MatricesIndicesKind)) return this;
        if (!this.isVerticesDataPresent(Ae.k.MatricesWeightsKind)) return this;
        const Me = this.isVerticesDataPresent(Ae.k.NormalKind),
          Pe = this._internalMeshDataInfo;
        if (!Pe._sourcePositions) {
          const ee = this.aJ.slice();
          this.setPositionsForCPUSkinning(), this.aJ = ee
        }
        Me && !Pe._sourceNormals && this.setNormalsForCPUSkinning();
        let Be = this.getVerticesData(Ae.k.PositionKind);
        if (!Be) return this;
        Be instanceof Float32Array || (Be = new Float32Array(Be));
        let fe = this.getVerticesData(Ae.k.NormalKind);
        if (Me) {
          if (!fe) return this;
          fe instanceof Float32Array || (fe = new Float32Array(fe))
        }
        const Ee = this.getVerticesData(Ae.k.MatricesIndicesKind),
          Ne = this.getVerticesData(Ae.k.MatricesWeightsKind);
        if (!Ne || !Ee) return this;
        const Qe = this.numBoneInfluencers > 4,
          Fe = Qe ? this.getVerticesData(Ae.k.MatricesIndicesExtraKind) : null,
          ge = Qe ? this.getVerticesData(Ae.k.MatricesWeightsExtraKind) : null,
          Ue = ee.getTransformMatrices(this),
          Ke = be.v.Zero(),
          ke = new be.e,
          ie = new be.e;
        let de, me = 0;
        for (let Oe = 0; Oe < Be.length; Oe += 3, me += 4) {
          let ee;
          for (de = 0; de < 4; de++) ee = Ne[me + de], ee > 0 && (be.e.FromFloat32ArrayToRefScaled(Ue, Math.floor(16 * Ee[me + de]), ee, ie), ke.addToSelf(ie));
          if (Qe)
            for (de = 0; de < 4; de++) ee = ge[me + de], ee > 0 && (be.e.FromFloat32ArrayToRefScaled(Ue, Math.floor(16 * Fe[me + de]), ee, ie), ke.addToSelf(ie));
          be.v.TransformCoordinatesFromFloatsToRef(Pe._sourcePositions[Oe], Pe._sourcePositions[Oe + 1], Pe._sourcePositions[Oe + 2], ke, Ke), Ke.toArray(Be, Oe), Me && (be.v.TransformNormalFromFloatsToRef(Pe._sourceNormals[Oe], Pe._sourceNormals[Oe + 1], Pe._sourceNormals[Oe + 2], ke, Ke), Ke.toArray(fe, Oe)), ke.reset()
        }
        return this.updateVerticesData(Ae.k.PositionKind, Be), Me && this.updateVerticesData(Ae.k.NormalKind, fe), this
      }
      static MinMax(ee) {
        let Me = null,
          Pe = null;
        for (const Be of ee) {
          const ee = Be.TY().boundingBox;
          Me && Pe ? (Me.minimizeInPlace(ee.minimumWorld), Pe.maximizeInPlace(ee.maximumWorld)) : (Me = ee.minimumWorld.clone(), Pe = ee.maximumWorld.clone())
        }
        return Me && Pe ? {
          min: Me,
          max: Pe
        } : {
          min: be.v.Zero(),
          max: be.v.Zero()
        }
      }
      static Center(ee) {
        const Me = ee instanceof Array ? se.MinMax(ee) : ee;
        return be.v.Center(Me.min, Me.max)
      }
      static MergeMeshes(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0,
          fe = arguments.length > 4 ? arguments[4] : void 0,
          Ee = arguments.length > 5 ? arguments[5] : void 0;
        return (0, Ie.h)(se._MergeMeshesCoroutine(ee, Me, Pe, Be, fe, Ee, !1))
      }
      static async MergeMeshesAsync(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0,
          fe = arguments.length > 4 ? arguments[4] : void 0,
          Ee = arguments.length > 5 ? arguments[5] : void 0;
        return await (0, Ie.f)(se._MergeMeshesCoroutine(ee, Me, Pe, Be, fe, Ee, !0), (0, Ie.c)())
      }
      static * _MergeMeshesCoroutine(ee) {
        let Me, Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Be = arguments.length > 2 ? arguments[2] : void 0,
          fe = arguments.length > 3 ? arguments[3] : void 0,
          Ee = arguments.length > 4 ? arguments[4] : void 0,
          Ne = arguments.length > 5 ? arguments[5] : void 0,
          Qe = arguments.length > 6 ? arguments[6] : void 0;
        if (0 === (ee = ee.filter(Boolean)).length) return null;
        if (!Be) {
          let Pe = 0;
          for (Me = 0; Me < ee.length; Me++)
            if (Pe += ee[Me].getTotalVertices(), Pe >= 65536) return Le.d.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
        }
        const Fe = ee[0];
        Ne && (Ee = !1, ee.sort(((ee, Me) => (ee.material?.uniqueId ?? -1) - (Me.material?.uniqueId ?? -1))));
        const ge = new Array,
          Ue = new Array,
          Ke = new Array,
          ke = ee[0].sideOrientation;
        for (Me = 0; Me < ee.length; Me++) {
          const Pe = ee[Me];
          if (Pe.pW) return Le.d.Warn("Cannot merge instance meshes."), null;
          if (ke !== Pe.sideOrientation) return Le.d.Warn("Cannot merge meshes with different sideOrientation values."), null;
          if (Ee || Ne) {
            const ee = Ke.reduce(((ee, Me) => Math.max(ee, Me.start + Me.count)), 0);
            if (Ne)
              if (Pe.material) {
                const Me = Pe.material;
                if (Me instanceof Ge.c) {
                  for (let ee = 0; ee < Me.fPe.length; ee++) ge.indexOf(Me.fPe[ee]) < 0 && ge.push(Me.fPe[ee]);
                  for (let Be = 0; Be < Pe.aJ.length; Be++) Ue.push(ge.indexOf(Me.fPe[Pe.aJ[Be].materialIndex])), Ke.push({
                    start: ee + Pe.aJ[Be].indexStart,
                    count: Pe.aJ[Be].indexCount
                  })
                } else {
                  ge.indexOf(Me) < 0 && ge.push(Me);
                  for (let Be = 0; Be < Pe.aJ.length; Be++) Ue.push(ge.indexOf(Me)), Ke.push({
                    start: ee + Pe.aJ[Be].indexStart,
                    count: Pe.aJ[Be].indexCount
                  })
                }
              } else
                for (let Me = 0; Me < Pe.aJ.length; Me++) Ue.push(0), Ke.push({
                  start: ee + Pe.aJ[Me].indexStart,
                  count: Pe.aJ[Me].indexCount
                });
            else Ke.push({
              start: ee,
              count: Pe.getTotalIndices()
            })
          }
        }
        if (Ne && Ke.length > 1) {
          let ee = 0;
          for (let Me = 1; Me < Ke.length; Me++) {
            const Pe = Ke[ee],
              Be = Ke[Me];
            Ue[Me] === Ue[ee] && Pe.start + Pe.count === Be.start ? Pe.count += Be.count : (ee++, Ke[ee] = Be, Ue[ee] = Ue[Me])
          }
          Ke.length = ee + 1, Ue.length = ee + 1
        }
        const ie = ee => {
            const Me = ee.computeWorldMatrix(!0);
            return {
              vertexData: ae.c.ExtractFromMesh(ee, !1, !1),
              transform: Me
            }
          },
          {
            vertexData: de,
            transform: me
          } = ie(ee[0]);
        Qe && (yield);
        const Oe = new Array(ee.length - 1);
        for (let Ie = 1; Ie < ee.length; Ie++) Oe[Ie - 1] = ie(ee[Ie]), Qe && (yield);
        const Re = de._mergeCoroutine(me, Oe, Be, Qe, !Pe);
        let ue = Re.next();
        for (; !ue.done;) Qe && (yield), ue = Re.next();
        const Ze = ue.value;
        fe || (fe = new se(Fe.name + "_merged", Fe.oW()));
        const Se = Ze._applyToCoroutine(fe, void 0, Qe);
        let re = Se.next();
        for (; !re.done;) Qe && (yield), re = Se.next();
        if (fe.checkCollisions = Fe.checkCollisions, fe.sideOrientation = Fe.sideOrientation, Pe)
          for (Me = 0; Me < ee.length; Me++) ee[Me].dispose();
        if (Ee || Ne) {
          for (fe.releaseSubMeshes(), Me = 0; Me < Ke.length;) Je.e.CreateFromIndices(0, Ke[Me].start, Ke[Me].count, fe, void 0, !1), Me++;
          for (const ee of fe.aJ) ee.refreshBoundingInfo();
          fe.computeWorldMatrix(!0)
        }
        if (Ne) {
          const ee = new Ge.c(Fe.name + "_merged", Fe.oW());
          ee.fPe = ge;
          for (let Me = 0; Me < fe.aJ.length; Me++) fe.aJ[Me].materialIndex = Ue[Me];
          fe.material = ee
        } else fe.material = Fe.material;
        return fe
      }
      HMe(ee) {
        ee._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(ee)
      }
      zMe(ee) {
        const Me = ee._indexInSourceMeshInstanceArray;
        if (-1 != Me) {
          if (Me !== this.instances.length - 1) {
            const ee = this.instances[this.instances.length - 1];
            this.instances[Me] = ee, ee._indexInSourceMeshInstanceArray = Me
          }
          ee._indexInSourceMeshInstanceArray = -1, this.instances.pop()
        }
      }
      _shouldConvertRHS() {
        return this._scene.useRightHandedSystem && this.sideOrientation === Xe.b.CounterClockWiseSideOrientation
      }
      _getRenderingFillMode(ee) {
        const Me = this.oW();
        return Me.forcePointsCloud ? Xe.b.PointFillMode : Me.forceWireframe ? Xe.b.WireFrameFillMode : this.overrideRenderingFillMode ?? ee
      }
      setMaterialByID(ee) {
        return this.setMaterialById(ee)
      }
      static CreateRibbon(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDisc(ee, Me, Pe, Be, fe, Ee) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateBox(ee, Me, Pe, Be, fe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateSphere(ee, Me, Pe, Be, fe, Ee) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateHemisphere(ee, Me, Pe, Be) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCylinder(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorus(ee, Me, Pe, Be, fe, Ee, Ne) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTorusKnot(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLines(ee, Me, Pe, Be, fe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDashedLines(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolygon(ee, Me, Pe, Be, fe, Ee, Ne) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudePolygon(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShape(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtrudeShapeCustom(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateLathe(ee, Me, Pe, Be, fe, Ee, Ne) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePlane(ee, Me, Pe, Be, fe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGround(ee, Me, Pe, Be, fe, Ee) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTiledGround(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateGroundFromHeightMap(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateTube(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreatePolyhedron(ee, Me, Pe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateIcoSphere(ee, Me, Pe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateDecal(ee, Me, Pe, Be, fe, Ee) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static CreateCapsule(ee, Me, Pe) {
        throw new Error("Import MeshBuilder to populate this function")
      }
      static ExtendToGoldberg(ee) {
        throw new Error("Import MeshBuilder to populate this function")
      }
    }
    se.FRONTSIDE = ae.c.FRONTSIDE, se.BACKSIDE = ae.c.BACKSIDE, se.DOUBLESIDE = ae.c.DOUBLESIDE, se.DEFAULTSIDE = ae.c.DEFAULTSIDE, se.NO_CAP = 0, se.CAP_START = 1, se.CAP_END = 2, se.CAP_ALL = 3, se.NO_FLIP = 0, se.FLIP_TILE = 1, se.ROTATE_TILE = 2, se.FLIP_ROW = 3, se.ROTATE_ROW = 4, se.FLIP_N_ROTATE_TILE = 5, se.FLIP_N_ROTATE_ROW = 6, se.CENTER = 0, se.LEFT = 1, se.RIGHT = 2, se.TOP = 3, se.BOTTOM = 4, se.INSTANCEDMESH_SORT_TRANSPARENT = !1, se._GroundMeshParser = (ee, Me) => {
      throw (0, We.j)("GroundMesh")
    }, se._GoldbergMeshParser = (ee, Me) => {
      throw (0, We.j)("GoldbergMesh")
    }, se._LinesMeshParser = (ee, Me) => {
      throw (0, We.j)("LinesMesh")
    }, se._GreasedLineMeshParser = (ee, Me) => {
      throw (0, We.j)("GreasedLineMesh")
    }, se._GreasedLineRibbonMeshParser = (ee, Me) => {
      throw (0, We.j)("GreasedLineRibbonMesh")
    }, se._TrailMeshParser = (ee, Me) => {
      throw (0, We.j)("TrailMesh")
    }, se._GaussianSplattingMeshParser = (ee, Me) => {
      throw (0, We.j)("GaussianSplattingMesh")
    }, se._GaussianSplattingPartProxyMeshParser = (ee, Me) => {
      throw (0, We.j)("GaussianSplattingPartProxyMesh")
    }, se._GaussianSplattingCompoundMeshParser = (ee, Me) => {
      throw (0, We.j)("GaussianSplattingCompoundMesh")
    };
    let he = !1;

    function te() {
      he || (he = !0, (0, Ce.h)("BABYLON.Mesh", se))
    }(Be = se.prototype).lY ?? (Be.lY = (0, We.g)("Mesh", "lY")), (fe = se.prototype).simplify ?? (fe.simplify = (0, We.g)("Mesh", "simplify")), (Ee = se.prototype).thinInstanceAdd ?? (Ee.thinInstanceAdd = (0, We.g)("Mesh", "thinInstanceAdd")), (Ne = se.prototype).thinInstanceAddSelf ?? (Ne.thinInstanceAddSelf = (0, We.g)("Mesh", "thinInstanceAddSelf")), (Qe = se.prototype).thinInstanceRegisterAttribute ?? (Qe.thinInstanceRegisterAttribute = (0, We.g)("Mesh", "thinInstanceRegisterAttribute")), (Fe = se.prototype).thinInstanceSetMatrixAt ?? (Fe.thinInstanceSetMatrixAt = (0, We.g)("Mesh", "thinInstanceSetMatrixAt")), (ge = se.prototype).thinInstanceSetAttributeAt ?? (ge.thinInstanceSetAttributeAt = (0, We.g)("Mesh", "thinInstanceSetAttributeAt")), (Ue = se.prototype).PPe ?? (Ue.PPe = (0, We.g)("Mesh", "PPe")), (Ke = se.prototype).thinInstanceGetWorldMatrices ?? (Ke.thinInstanceGetWorldMatrices = (0, We.g)("Mesh", "thinInstanceGetWorldMatrices")), (ke = se.prototype).sMe ?? (ke.sMe = (0, We.g)("Mesh", "sMe")), (ie = se.prototype).thinInstancePartialBufferUpdate ?? (ie.thinInstancePartialBufferUpdate = (0, We.g)("Mesh", "thinInstancePartialBufferUpdate")), (de = se.prototype).thinInstanceRefreshBoundingInfo ?? (de.thinInstanceRefreshBoundingInfo = (0, We.g)("Mesh", "thinInstanceRefreshBoundingInfo")), (me = se.prototype).getEmittedParticleSystems ?? (me.getEmittedParticleSystems = (0, We.g)("Mesh", "getEmittedParticleSystems")), (Oe = se.prototype).getHierarchyEmittedParticleSystems ?? (Oe.getHierarchyEmittedParticleSystems = (0, We.g)("Mesh", "getHierarchyEmittedParticleSystems")), Object.getOwnPropertyDescriptor(se.prototype, "edgesShareWithInstances") || Object.defineProperty(se.prototype, "edgesShareWithInstances", (0, We.f)("Mesh", "edgesShareWithInstances")), Object.getOwnPropertyDescriptor(se.prototype, "WBe") || Object.defineProperty(se.prototype, "WBe", (0, We.f)("Mesh", "WBe")), Object.getOwnPropertyDescriptor(se.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation") || Object.defineProperty(se.prototype, "thinInstanceAllowAutomaticStaticBufferRecreation", (0, We.f)("Mesh", "thinInstanceAllowAutomaticStaticBufferRecreation")), Object.getOwnPropertyDescriptor(se.prototype, "WMe") || Object.defineProperty(se.prototype, "WMe", (0, We.f)("Mesh", "WMe"))
  },
  43423: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => de
    });
    var Be = Pe(43010),
      fe = Pe(39549),
      Ee = Pe(43146),
      Ne = Pe(42895),
      Qe = Pe(39674),
      Fe = Pe(41287),
      ge = Pe(43017),
      Ue = Pe(43416),
      Ke = Pe(43070),
      ke = Pe(43302);
    class ie {}
    let de = (() => {
      var ee;
      let Me, Pe, de, me, Oe = [];
      return ee = class {
        constructor() {
          this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, Ue.e)(this._applyToCoroutine.bind(this)), this.uniqueId = ee._UniqueIdGenerator, ee._UniqueIdGenerator++
        }
        set(ee, Me) {
          switch (ee.length || Fe.d.Warn(`Setting vertex data kind '${Me}' with an empty array`), Me) {
            case Ee.k.PositionKind:
              this.positions = ee;
              break;
            case Ee.k.NormalKind:
              this.normals = ee;
              break;
            case Ee.k.TangentKind:
              this.tangents = ee;
              break;
            case Ee.k.UVKind:
              this.uvs = ee;
              break;
            case Ee.k.UV2Kind:
              this.uvs2 = ee;
              break;
            case Ee.k.UV3Kind:
              this.uvs3 = ee;
              break;
            case Ee.k.UV4Kind:
              this.uvs4 = ee;
              break;
            case Ee.k.UV5Kind:
              this.uvs5 = ee;
              break;
            case Ee.k.UV6Kind:
              this.uvs6 = ee;
              break;
            case Ee.k.ColorKind:
              this.colors = ee;
              break;
            case Ee.k.MatricesIndicesKind:
              this.matricesIndices = ee;
              break;
            case Ee.k.MatricesWeightsKind:
              this.matricesWeights = ee;
              break;
            case Ee.k.MatricesIndicesExtraKind:
              this.matricesIndicesExtra = ee;
              break;
            case Ee.k.MatricesWeightsExtraKind:
              this.matricesWeightsExtra = ee
          }
        }
        applyToMesh(ee, Me) {
          return this._applyTo(ee, Me, !1), this
        }
        applyToGeometry(ee, Me) {
          return this._applyTo(ee, Me, !1), this
        }
        updateMesh(ee) {
          return this._update(ee), this
        }
        updateGeometry(ee) {
          return this._update(ee), this
        }* _applyToCoroutine(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          if (this.positions && (ee.setVerticesData(Ee.k.PositionKind, this.positions, Me), Pe && (yield)), this.normals && (ee.setVerticesData(Ee.k.NormalKind, this.normals, Me), Pe && (yield)), this.tangents && (ee.setVerticesData(Ee.k.TangentKind, this.tangents, Me), Pe && (yield)), this.uvs && (ee.setVerticesData(Ee.k.UVKind, this.uvs, Me), Pe && (yield)), this.uvs2 && (ee.setVerticesData(Ee.k.UV2Kind, this.uvs2, Me), Pe && (yield)), this.uvs3 && (ee.setVerticesData(Ee.k.UV3Kind, this.uvs3, Me), Pe && (yield)), this.uvs4 && (ee.setVerticesData(Ee.k.UV4Kind, this.uvs4, Me), Pe && (yield)), this.uvs5 && (ee.setVerticesData(Ee.k.UV5Kind, this.uvs5, Me), Pe && (yield)), this.uvs6 && (ee.setVerticesData(Ee.k.UV6Kind, this.uvs6, Me), Pe && (yield)), this.colors) {
            const Be = this.positions && this.colors.length === this.positions.length ? 3 : 4;
            ee.setVerticesData(Ee.k.ColorKind, this.colors, Me, Be), this.hasVertexAlpha && void 0 !== ee.hasVertexAlpha && (ee.hasVertexAlpha = !0), Pe && (yield)
          }
          if (this.matricesIndices && (ee.setVerticesData(Ee.k.MatricesIndicesKind, this.matricesIndices, Me), Pe && (yield)), this.matricesWeights && (ee.setVerticesData(Ee.k.MatricesWeightsKind, this.matricesWeights, Me), Pe && (yield)), this.matricesIndicesExtra && (ee.setVerticesData(Ee.k.MatricesIndicesExtraKind, this.matricesIndicesExtra, Me), Pe && (yield)), this.matricesWeightsExtra && (ee.setVerticesData(Ee.k.MatricesWeightsExtraKind, this.matricesWeightsExtra, Me), Pe && (yield)), this.indices ? (ee.setIndices(this.indices, null, Me), Pe && (yield)) : ee.setIndices([], null), ee.aJ && this.materialInfos && this.materialInfos.length > 1) {
            const Me = ee;
            Me.aJ = [];
            for (const ee of this.materialInfos) new ke.e(ee.materialIndex, ee.verticesStart, ee.verticesCount, ee.indexStart, ee.indexCount, Me)
          }
          return this
        }
        _update(ee, Me, Pe) {
          return this.positions && ee.updateVerticesData(Ee.k.PositionKind, this.positions, Me, Pe), this.normals && ee.updateVerticesData(Ee.k.NormalKind, this.normals, Me, Pe), this.tangents && ee.updateVerticesData(Ee.k.TangentKind, this.tangents, Me, Pe), this.uvs && ee.updateVerticesData(Ee.k.UVKind, this.uvs, Me, Pe), this.uvs2 && ee.updateVerticesData(Ee.k.UV2Kind, this.uvs2, Me, Pe), this.uvs3 && ee.updateVerticesData(Ee.k.UV3Kind, this.uvs3, Me, Pe), this.uvs4 && ee.updateVerticesData(Ee.k.UV4Kind, this.uvs4, Me, Pe), this.uvs5 && ee.updateVerticesData(Ee.k.UV5Kind, this.uvs5, Me, Pe), this.uvs6 && ee.updateVerticesData(Ee.k.UV6Kind, this.uvs6, Me, Pe), this.colors && ee.updateVerticesData(Ee.k.ColorKind, this.colors, Me, Pe), this.matricesIndices && ee.updateVerticesData(Ee.k.MatricesIndicesKind, this.matricesIndices, Me, Pe), this.matricesWeights && ee.updateVerticesData(Ee.k.MatricesWeightsKind, this.matricesWeights, Me, Pe), this.matricesIndicesExtra && ee.updateVerticesData(Ee.k.MatricesIndicesExtraKind, this.matricesIndicesExtra, Me, Pe), this.matricesWeightsExtra && ee.updateVerticesData(Ee.k.MatricesWeightsExtraKind, this.matricesWeightsExtra, Me, Pe), this.indices && ee.setIndices(this.indices, null), this
        }
        static _TransformVector3Coordinates(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.length;
          const Ee = fe.o.qd[0],
            Ne = fe.o.qd[1];
          for (let Qe = Pe; Qe < Pe + Be; Qe += 3) fe.v.FromArrayToRef(ee, Qe, Ee), fe.v.TransformCoordinatesToRef(Ee, Me, Ne), ee[Qe] = Ne.x, ee[Qe + 1] = Ne.y, ee[Qe + 2] = Ne.z
        }
        static _TransformVector3Normals(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.length;
          const Ee = fe.o.qd[0],
            Ne = fe.o.qd[1];
          for (let Qe = Pe; Qe < Pe + Be; Qe += 3) fe.v.FromArrayToRef(ee, Qe, Ee), fe.v.TransformNormalToRef(Ee, Me, Ne), ee[Qe] = Ne.x, ee[Qe + 1] = Ne.y, ee[Qe + 2] = Ne.z
        }
        static _TransformVector4Normals(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.length;
          const Ee = fe.o.Vector4[0],
            Ne = fe.o.Vector4[1];
          for (let Qe = Pe; Qe < Pe + Be; Qe += 4) fe.x.FromArrayToRef(ee, Qe, Ee), fe.x.TransformNormalToRef(Ee, Me, Ne), ee[Qe] = Ne.x, ee[Qe + 1] = Ne.y, ee[Qe + 2] = Ne.z, ee[Qe + 3] = Ne.w
        }
        static _FlipFaces(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.length;
          for (let Be = Me; Be < Me + Pe; Be += 3) {
            const Me = ee[Be + 1];
            ee[Be + 1] = ee[Be + 2], ee[Be + 2] = Me
          }
        }
        transform(Me) {
          const Pe = Me.determinant() < 0;
          return this.positions && ee._TransformVector3Coordinates(this.positions, Me), this.normals && ee._TransformVector3Normals(this.normals, Me), this.tangents && ee._TransformVector4Normals(this.tangents, Me), Pe && this.indices && ee._FlipFaces(this.indices), this
        }
        splitBasedOnMaterialID() {
          if (!this.materialInfos || this.materialInfos.length < 2) return [this];
          const Me = [];
          for (const Pe of this.materialInfos) {
            const Be = new ee;
            if (this.positions && (Be.positions = this.positions.slice(3 * Pe.verticesStart, 3 * (Pe.verticesCount + Pe.verticesStart))), this.normals && (Be.normals = this.normals.slice(3 * Pe.verticesStart, 3 * (Pe.verticesCount + Pe.verticesStart))), this.tangents && (Be.tangents = this.tangents.slice(4 * Pe.verticesStart, 4 * (Pe.verticesCount + Pe.verticesStart))), this.colors && (Be.colors = this.colors.slice(4 * Pe.verticesStart, 4 * (Pe.verticesCount + Pe.verticesStart))), this.uvs && (Be.uvs = this.uvs.slice(2 * Pe.verticesStart, 2 * (Pe.verticesCount + Pe.verticesStart))), this.uvs2 && (Be.uvs2 = this.uvs2.slice(2 * Pe.verticesStart, 2 * (Pe.verticesCount + Pe.verticesStart))), this.uvs3 && (Be.uvs3 = this.uvs3.slice(2 * Pe.verticesStart, 2 * (Pe.verticesCount + Pe.verticesStart))), this.uvs4 && (Be.uvs4 = this.uvs4.slice(2 * Pe.verticesStart, 2 * (Pe.verticesCount + Pe.verticesStart))), this.uvs5 && (Be.uvs5 = this.uvs5.slice(2 * Pe.verticesStart, 2 * (Pe.verticesCount + Pe.verticesStart))), this.uvs6 && (Be.uvs6 = this.uvs6.slice(2 * Pe.verticesStart, 2 * (Pe.verticesCount + Pe.verticesStart))), this.matricesIndices && (Be.matricesIndices = this.matricesIndices.slice(4 * Pe.verticesStart, 4 * (Pe.verticesCount + Pe.verticesStart))), this.matricesIndicesExtra && (Be.matricesIndicesExtra = this.matricesIndicesExtra.slice(4 * Pe.verticesStart, 4 * (Pe.verticesCount + Pe.verticesStart))), this.matricesWeights && (Be.matricesWeights = this.matricesWeights.slice(4 * Pe.verticesStart, 4 * (Pe.verticesCount + Pe.verticesStart))), this.matricesWeightsExtra && (Be.matricesWeightsExtra = this.matricesWeightsExtra.slice(4 * Pe.verticesStart, 4 * (Pe.verticesCount + Pe.verticesStart))), this.indices) {
              Be.indices = [];
              for (let ee = Pe.indexStart; ee < Pe.indexStart + Pe.indexCount; ee++) Be.indices.push(this.indices[ee] - Pe.verticesStart)
            }
            const fe = new ie;
            fe.indexStart = 0, fe.indexCount = Be.indices ? Be.indices.length : 0, fe.materialIndex = Pe.materialIndex, fe.verticesStart = 0, fe.verticesCount = (Be.positions ? Be.positions.length : 0) / 3, Be.materialInfos = [fe], Me.push(Be)
          }
          return Me
        }
        merge(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          const Ee = Array.isArray(ee) ? ee.map((ee => ({
            vertexData: ee
          }))) : [{
            vertexData: ee
          }];
          return (0, Ue.h)(this._mergeCoroutine(void 0, Ee, Me, !1, Pe, Be, fe))
        }* _mergeCoroutine(Me, Pe) {
          let Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            fe = arguments.length > 3 ? arguments[3] : void 0,
            Ne = arguments.length > 4 ? arguments[4] : void 0,
            Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
            Fe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
          this._validate();
          let ge = Pe.map((ee => ee.vertexData)),
            Ue = this;
          if (Fe)
            for (const ee of ge) ee && (ee._validate(), !this.normals && ee.normals && (this.normals = new Float32Array(this.positions.length)), !this.tangents && ee.tangents && (this.tangents = new Float32Array(this.positions.length / 3 * 4)), !this.uvs && ee.uvs && (this.uvs = new Float32Array(this.positions.length / 3 * 2)), !this.uvs2 && ee.uvs2 && (this.uvs2 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs3 && ee.uvs3 && (this.uvs3 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs4 && ee.uvs4 && (this.uvs4 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs5 && ee.uvs5 && (this.uvs5 = new Float32Array(this.positions.length / 3 * 2)), !this.uvs6 && ee.uvs6 && (this.uvs6 = new Float32Array(this.positions.length / 3 * 2)), !this.colors && ee.colors && (this.colors = new Float32Array(this.positions.length / 3 * 4), this.colors.fill(1)), !this.matricesIndices && ee.matricesIndices && (this.matricesIndices = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeights && ee.matricesWeights && (this.matricesWeights = new Float32Array(this.positions.length / 3 * 4)), !this.matricesIndicesExtra && ee.matricesIndicesExtra && (this.matricesIndicesExtra = new Float32Array(this.positions.length / 3 * 4)), !this.matricesWeightsExtra && ee.matricesWeightsExtra && (this.matricesWeightsExtra = new Float32Array(this.positions.length / 3 * 4)));
          for (const ee of ge)
            if (ee)
              if (Fe) this.normals && !ee.normals && (ee.normals = new Float32Array(ee.positions.length)), this.tangents && !ee.tangents && (ee.tangents = new Float32Array(ee.positions.length / 3 * 4)), this.uvs && !ee.uvs && (ee.uvs = new Float32Array(ee.positions.length / 3 * 2)), this.uvs2 && !ee.uvs2 && (ee.uvs2 = new Float32Array(ee.positions.length / 3 * 2)), this.uvs3 && !ee.uvs3 && (ee.uvs3 = new Float32Array(ee.positions.length / 3 * 2)), this.uvs4 && !ee.uvs4 && (ee.uvs4 = new Float32Array(ee.positions.length / 3 * 2)), this.uvs5 && !ee.uvs5 && (ee.uvs5 = new Float32Array(ee.positions.length / 3 * 2)), this.uvs6 && !ee.uvs6 && (ee.uvs6 = new Float32Array(ee.positions.length / 3 * 2)), this.colors && !ee.colors && (ee.colors = new Float32Array(ee.positions.length / 3 * 4), ee.colors.fill(1)), this.matricesIndices && !ee.matricesIndices && (ee.matricesIndices = new Float32Array(ee.positions.length / 3 * 4)), this.matricesWeights && !ee.matricesWeights && (ee.matricesWeights = new Float32Array(ee.positions.length / 3 * 4)), this.matricesIndicesExtra && !ee.matricesIndicesExtra && (ee.matricesIndicesExtra = new Float32Array(ee.positions.length / 3 * 4)), this.matricesWeightsExtra && !ee.matricesWeightsExtra && (ee.matricesWeightsExtra = new Float32Array(ee.positions.length / 3 * 4));
              else if (ee._validate(), !this.normals !== !ee.normals || !this.tangents !== !ee.tangents || !this.uvs !== !ee.uvs || !this.uvs2 !== !ee.uvs2 || !this.uvs3 !== !ee.uvs3 || !this.uvs4 !== !ee.uvs4 || !this.uvs5 !== !ee.uvs5 || !this.uvs6 !== !ee.uvs6 || !this.colors !== !ee.colors || !this.matricesIndices !== !ee.matricesIndices || !this.matricesWeights !== !ee.matricesWeights || !this.matricesIndicesExtra !== !ee.matricesIndicesExtra || !this.matricesWeightsExtra !== !ee.matricesWeightsExtra) throw new Error("Cannot merge vertex data that do not have the same set of attributes");
          if (Qe) {
            let ee, Be = 0,
              fe = 0;
            const Ee = [];
            let Ne = null;
            const Qe = [];
            for (const Pe of this.splitBasedOnMaterialID()) Qe.push({
              vertexData: Pe,
              transform: Me
            });
            for (const Me of Pe)
              if (Me.vertexData)
                for (const ee of Me.vertexData.splitBasedOnMaterialID()) Qe.push({
                  vertexData: ee,
                  transform: Me.transform
                });
            Qe.sort(((ee, Me) => {
              const Pe = ee.vertexData.materialInfos ? ee.vertexData.materialInfos[0].materialIndex : 0,
                Be = Me.vertexData.materialInfos ? Me.vertexData.materialInfos[0].materialIndex : 0;
              return Pe > Be ? 1 : Pe === Be ? 0 : -1
            }));
            for (const Me of Qe) {
              const Pe = Me.vertexData;
              if (ee = Pe.materialInfos ? Pe.materialInfos[0].materialIndex : 0, Ne && Ne.materialIndex === ee) Ne.indexCount += Pe.indices.length, Ne.verticesCount += Pe.positions.length / 3;
              else {
                const Me = new ie;
                Me.materialIndex = ee, Me.indexStart = Be, Me.indexCount = Pe.indices.length, Me.verticesStart = fe, Me.verticesCount = Pe.positions.length / 3, Ee.push(Me), Ne = Me
              }
              Be += Pe.indices.length, fe += Pe.positions.length / 3
            }
            const Fe = Qe.splice(0, 1)[0];
            Ue = Fe.vertexData, Me = Fe.transform, ge = Qe.map((ee => ee.vertexData)), Pe = Qe, this.materialInfos = Ee
          }
          const Ke = ge.reduce(((ee, Me) => ee + (Me.indices?.length ?? 0)), Ue.indices?.length ?? 0);
          let ke = Ne || ge.some((ee => ee.indices === Ue.indices)) ? Ue.indices?.slice() : Ue.indices;
          if (Ke > 0) {
            let Ee = ke?.length ?? 0;
            if (ke || (ke = new Array(Ke)), ke.length !== Ke) {
              if (Array.isArray(ke)) ke.length = Ke;
              else {
                const ee = Be || ke instanceof Uint32Array ? new Uint32Array(Ke) : new Uint16Array(Ke);
                ee.set(ke), ke = ee
              }
              Me && Me.determinant() < 0 && ee._FlipFaces(ke, 0, Ee)
            }
            let Ne = Ue.positions ? Ue.positions.length / 3 : 0;
            for (const {
                vertexData: Me,
                transform: Be
              }
              of Pe)
              if (Me.indices) {
                for (let ee = 0; ee < Me.indices.length; ee++) ke[Ee + ee] = Me.indices[ee] + Ne;
                Be && Be.determinant() < 0 && ee._FlipFaces(ke, Ee, Me.indices.length), Ne += Me.positions.length / 3, Ee += Me.indices.length, fe && (yield)
              }
          }
          return this.indices = ke, this.positions = ee._MergeElement(Ee.k.PositionKind, Ue.positions, Me, Pe.map((ee => [ee.vertexData.positions, ee.transform]))), fe && (yield), Ue.normals && (this.normals = ee._MergeElement(Ee.k.NormalKind, Ue.normals, Me, Pe.map((ee => [ee.vertexData.normals, ee.transform]))), fe && (yield)), Ue.tangents && (this.tangents = ee._MergeElement(Ee.k.TangentKind, Ue.tangents, Me, Pe.map((ee => [ee.vertexData.tangents, ee.transform]))), fe && (yield)), Ue.uvs && (this.uvs = ee._MergeElement(Ee.k.UVKind, Ue.uvs, Me, Pe.map((ee => [ee.vertexData.uvs, ee.transform]))), fe && (yield)), Ue.uvs2 && (this.uvs2 = ee._MergeElement(Ee.k.UV2Kind, Ue.uvs2, Me, Pe.map((ee => [ee.vertexData.uvs2, ee.transform]))), fe && (yield)), Ue.uvs3 && (this.uvs3 = ee._MergeElement(Ee.k.UV3Kind, Ue.uvs3, Me, Pe.map((ee => [ee.vertexData.uvs3, ee.transform]))), fe && (yield)), Ue.uvs4 && (this.uvs4 = ee._MergeElement(Ee.k.UV4Kind, Ue.uvs4, Me, Pe.map((ee => [ee.vertexData.uvs4, ee.transform]))), fe && (yield)), Ue.uvs5 && (this.uvs5 = ee._MergeElement(Ee.k.UV5Kind, Ue.uvs5, Me, Pe.map((ee => [ee.vertexData.uvs5, ee.transform]))), fe && (yield)), Ue.uvs6 && (this.uvs6 = ee._MergeElement(Ee.k.UV6Kind, Ue.uvs6, Me, Pe.map((ee => [ee.vertexData.uvs6, ee.transform]))), fe && (yield)), Ue.colors && (this.colors = ee._MergeElement(Ee.k.ColorKind, Ue.colors, Me, Pe.map((ee => [ee.vertexData.colors, ee.transform]))), (void 0 !== Ue.hasVertexAlpha || Pe.some((ee => void 0 !== ee.vertexData.hasVertexAlpha))) && (this.hasVertexAlpha = Ue.hasVertexAlpha || Pe.some((ee => ee.vertexData.hasVertexAlpha))), fe && (yield)), Ue.matricesIndices && (this.matricesIndices = ee._MergeElement(Ee.k.MatricesIndicesKind, Ue.matricesIndices, Me, Pe.map((ee => [ee.vertexData.matricesIndices, ee.transform]))), fe && (yield)), Ue.matricesWeights && (this.matricesWeights = ee._MergeElement(Ee.k.MatricesWeightsKind, Ue.matricesWeights, Me, Pe.map((ee => [ee.vertexData.matricesWeights, ee.transform]))), fe && (yield)), Ue.matricesIndicesExtra && (this.matricesIndicesExtra = ee._MergeElement(Ee.k.MatricesIndicesExtraKind, Ue.matricesIndicesExtra, Me, Pe.map((ee => [ee.vertexData.matricesIndicesExtra, ee.transform]))), fe && (yield)), Ue.matricesWeightsExtra && (this.matricesWeightsExtra = ee._MergeElement(Ee.k.MatricesWeightsExtraKind, Ue.matricesWeightsExtra, Me, Pe.map((ee => [ee.vertexData.matricesWeightsExtra, ee.transform])))), this
        }
        static _MergeElement(Me, Pe, Be, fe) {
          const Ne = fe.filter((ee => null !== ee[0] && void 0 !== ee[0]));
          if (!Pe && 0 == Ne.length) return Pe;
          if (!Pe) return this._MergeElement(Me, Ne[0][0], Ne[0][1], Ne.slice(1));
          const Qe = Ne.reduce(((ee, Me) => ee + Me[0].length), Pe.length),
            Fe = Me === Ee.k.PositionKind ? ee._TransformVector3Coordinates : Me === Ee.k.NormalKind ? ee._TransformVector3Normals : Me === Ee.k.TangentKind ? ee._TransformVector4Normals : () => {};
          if (Pe instanceof Float32Array) {
            const ee = new Float32Array(Qe);
            ee.set(Pe), Be && Fe(ee, Be, 0, Pe.length);
            let Me = Pe.length;
            for (const [Pe, Be] of Ne) ee.set(Pe, Me), Be && Fe(ee, Be, Me, Pe.length), Me += Pe.length;
            return ee
          } {
            const ee = new Array(Qe);
            for (let Be = 0; Be < Pe.length; Be++) ee[Be] = Pe[Be];
            Be && Fe(ee, Be, 0, Pe.length);
            let Me = Pe.length;
            for (const [Pe, Be] of Ne) {
              for (let Be = 0; Be < Pe.length; Be++) ee[Me + Be] = Pe[Be];
              Be && Fe(ee, Be, Me, Pe.length), Me += Pe.length
            }
            return ee
          }
        }
        _validate() {
          if (!this.positions) throw new Ke.j("Positions are required", Ke.h.MeshInvalidPositionsError);
          const ee = (ee, Me) => {
              const Pe = (0, Ee.i)(ee);
              if (Me.length % Pe !== 0) throw new Error("The " + ee + "s array count must be a multiple of " + Pe);
              return Me.length / Pe
            },
            Me = ee(Ee.k.PositionKind, this.positions),
            Pe = (Pe, Be) => {
              const fe = ee(Pe, Be);
              if (fe !== Me) throw new Error("The " + Pe + "s element count (" + fe + ") does not match the positions count (" + Me + ")")
            };
          this.normals && Pe(Ee.k.NormalKind, this.normals), this.tangents && Pe(Ee.k.TangentKind, this.tangents), this.uvs && Pe(Ee.k.UVKind, this.uvs), this.uvs2 && Pe(Ee.k.UV2Kind, this.uvs2), this.uvs3 && Pe(Ee.k.UV3Kind, this.uvs3), this.uvs4 && Pe(Ee.k.UV4Kind, this.uvs4), this.uvs5 && Pe(Ee.k.UV5Kind, this.uvs5), this.uvs6 && Pe(Ee.k.UV6Kind, this.uvs6), this.colors && Pe(Ee.k.ColorKind, this.colors), this.matricesIndices && Pe(Ee.k.MatricesIndicesKind, this.matricesIndices), this.matricesWeights && Pe(Ee.k.MatricesWeightsKind, this.matricesWeights), this.matricesIndicesExtra && Pe(Ee.k.MatricesIndicesExtraKind, this.matricesIndicesExtra), this.matricesWeightsExtra && Pe(Ee.k.MatricesWeightsExtraKind, this.matricesWeightsExtra)
        }
        clone() {
          const Me = this.serialize();
          return ee.Parse(Me)
        }
        serialize() {
          const ee = {};
          if (this.positions && (ee.positions = Array.from(this.positions)), this.normals && (ee.normals = Array.from(this.normals)), this.tangents && (ee.tangents = Array.from(this.tangents)), this.uvs && (ee.uvs = Array.from(this.uvs)), this.uvs2 && (ee.uvs2 = Array.from(this.uvs2)), this.uvs3 && (ee.uvs3 = Array.from(this.uvs3)), this.uvs4 && (ee.uvs4 = Array.from(this.uvs4)), this.uvs5 && (ee.uvs5 = Array.from(this.uvs5)), this.uvs6 && (ee.uvs6 = Array.from(this.uvs6)), this.colors && (ee.colors = Array.from(this.colors), ee.hasVertexAlpha = this.hasVertexAlpha), this.matricesIndices && (ee.matricesIndices = Array.from(this.matricesIndices), ee.matricesIndicesExpanded = !0), this.matricesWeights && (ee.matricesWeights = Array.from(this.matricesWeights)), this.matricesIndicesExtra && (ee.matricesIndicesExtra = Array.from(this.matricesIndicesExtra), ee.matricesIndicesExtraExpanded = !0), this.matricesWeightsExtra && (ee.matricesWeightsExtra = Array.from(this.matricesWeightsExtra)), ee.indices = this.indices ? Array.from(this.indices) : [], this.materialInfos) {
            ee.materialInfos = [];
            for (const Me of this.materialInfos) {
              const Pe = {
                indexStart: Me.indexStart,
                indexCount: Me.indexCount,
                materialIndex: Me.materialIndex,
                verticesStart: Me.verticesStart,
                verticesCount: Me.verticesCount
              };
              ee.materialInfos.push(Pe)
            }
          }
          return ee
        }
        static ExtractFromMesh(Me, Pe, Be) {
          return ee._ExtractFrom(Me, Pe, Be)
        }
        static ExtractFromGeometry(Me, Pe, Be) {
          return ee._ExtractFrom(Me, Pe, Be)
        }
        static _ExtractFrom(Me, Pe, Be) {
          const fe = new ee;
          if (Me.isVerticesDataPresent(Ee.k.PositionKind) && (fe.positions = Me.getVerticesData(Ee.k.PositionKind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.NormalKind) && (fe.normals = Me.getVerticesData(Ee.k.NormalKind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.TangentKind) && (fe.tangents = Me.getVerticesData(Ee.k.TangentKind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.UVKind) && (fe.uvs = Me.getVerticesData(Ee.k.UVKind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.UV2Kind) && (fe.uvs2 = Me.getVerticesData(Ee.k.UV2Kind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.UV3Kind) && (fe.uvs3 = Me.getVerticesData(Ee.k.UV3Kind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.UV4Kind) && (fe.uvs4 = Me.getVerticesData(Ee.k.UV4Kind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.UV5Kind) && (fe.uvs5 = Me.getVerticesData(Ee.k.UV5Kind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.UV6Kind) && (fe.uvs6 = Me.getVerticesData(Ee.k.UV6Kind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.ColorKind)) {
            const ee = Me.geometry || Me,
              Ne = ee.getVertexBuffer(Ee.k.ColorKind),
              Qe = ee.getVerticesData(Ee.k.ColorKind, Pe, Be);
            if (3 === Ne.getSize()) {
              const ee = new Float32Array(4 * Qe.length / 3);
              for (let Me = 0, Pe = 0; Me < Qe.length; Me += 3, Pe += 4) ee[Pe] = Qe[Me], ee[Pe + 1] = Qe[Me + 1], ee[Pe + 2] = Qe[Me + 2], ee[Pe + 3] = 1;
              fe.colors = ee
            } else {
              if (4 !== Ne.getSize()) throw new Error(`Unexpected number of color components: ${Ne.getSize()}`);
              fe.colors = Qe
            }
          }
          return Me.isVerticesDataPresent(Ee.k.MatricesIndicesKind) && (fe.matricesIndices = Me.getVerticesData(Ee.k.MatricesIndicesKind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.MatricesWeightsKind) && (fe.matricesWeights = Me.getVerticesData(Ee.k.MatricesWeightsKind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.MatricesIndicesExtraKind) && (fe.matricesIndicesExtra = Me.getVerticesData(Ee.k.MatricesIndicesExtraKind, Pe, Be)), Me.isVerticesDataPresent(Ee.k.MatricesWeightsExtraKind) && (fe.matricesWeightsExtra = Me.getVerticesData(Ee.k.MatricesWeightsExtraKind, Pe, Be)), fe.indices = Me.VEe(Pe, Be), fe
        }
        static CreateRibbon(ee) {
          throw (0, Ne.j)("ribbonBuilder")
        }
        static CreateBox(ee) {
          throw (0, Ne.j)("boxBuilder")
        }
        static CreateTiledBox(ee) {
          throw (0, Ne.j)("tiledBoxBuilder")
        }
        static CreateTiledPlane(ee) {
          throw (0, Ne.j)("tiledPlaneBuilder")
        }
        static CreateSphere(ee) {
          throw (0, Ne.j)("sphereBuilder")
        }
        static CreateCylinder(ee) {
          throw (0, Ne.j)("cylinderBuilder")
        }
        static CreateTorus(ee) {
          throw (0, Ne.j)("torusBuilder")
        }
        static CreateLineSystem(ee) {
          throw (0, Ne.j)("linesBuilder")
        }
        static CreateDashedLines(ee) {
          throw (0, Ne.j)("linesBuilder")
        }
        static CreateGround(ee) {
          throw (0, Ne.j)("groundBuilder")
        }
        static CreateTiledGround(ee) {
          throw (0, Ne.j)("groundBuilder")
        }
        static CreateGroundFromHeightMap(ee) {
          throw (0, Ne.j)("groundBuilder")
        }
        static CreatePlane(ee) {
          throw (0, Ne.j)("planeBuilder")
        }
        static CreateDisc(ee) {
          throw (0, Ne.j)("discBuilder")
        }
        static CreatePolygon(ee, Me, Pe, Be, fe, Ee, Qe) {
          throw (0, Ne.j)("polygonBuilder")
        }
        static CreateIcoSphere(ee) {
          throw (0, Ne.j)("icoSphereBuilder")
        }
        static CreatePolyhedron(ee) {
          throw (0, Ne.j)("polyhedronBuilder")
        }
        static CreateCapsule() {
          arguments.length > 0 && void 0 !== arguments[0] || fe.v.Up();
          throw (0, Ne.j)("capsuleBuilder")
        }
        static CreateTorusKnot(ee) {
          throw (0, Ne.j)("torusKnotBuilder")
        }
        static ComputeNormals(ee, Me, Pe, Be) {
          let Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve = !1,
            ne = !1,
            Ae = !1,
            ae = !1,
            oe = 1,
            we = 0,
            Je = null;
          Be && (ve = !!Be.facetNormals, ne = !!Be.facetPositions, Ae = !!Be.facetPartitioning, oe = !0 === Be.useRightHandedSystem ? -1 : 1, we = Be.ratio || 0, ae = !!Be.depthSort, Je = Be.distanceTo, ae && void 0 === Je && (Je = fe.v.Zero()));
          let Xe = 0,
            le = 0,
            Ge = 0,
            Ve = 0;
          for (Ae && Be && Be.bbSize && (Xe = Be.subDiv.X * we / Be.bbSize.x, le = Be.subDiv.Y * we / Be.bbSize.y, Ge = Be.subDiv.Z * we / Be.bbSize.z, Ve = Be.subDiv.max * Be.subDiv.max, Be.facetPartitioning.length = 0), Ee = 0; Ee < ee.length; Ee++) Pe[Ee] = 0;
          const ye = Me.length / 3 | 0;
          for (Ee = 0; Ee < ye; Ee++) {
            if (Oe = 3 * Me[3 * Ee], Re = Oe + 1, ue = Oe + 2, Ze = 3 * Me[3 * Ee + 1], Se = Ze + 1, re = Ze + 2, Ie = 3 * Me[3 * Ee + 2], De = Ie + 1, be = Ie + 2, Ne = ee[Oe] - ee[Ze], Qe = ee[Re] - ee[Se], Fe = ee[ue] - ee[re], ge = ee[Ie] - ee[Ze], Ue = ee[De] - ee[Se], Ke = ee[be] - ee[re], ke = oe * (Qe * Ke - Fe * Ue), ie = oe * (Fe * ge - Ne * Ke), de = oe * (Ne * Ue - Qe * ge), me = Math.sqrt(ke * ke + ie * ie + de * de), me = 0 === me ? 1 : me, ke /= me, ie /= me, de /= me, ve && Be && (Be.facetNormals[Ee].x = ke, Be.facetNormals[Ee].y = ie, Be.facetNormals[Ee].z = de), ne && Be && (Be.facetPositions[Ee].x = (ee[Oe] + ee[Ze] + ee[Ie]) / 3, Be.facetPositions[Ee].y = (ee[Re] + ee[Se] + ee[De]) / 3, Be.facetPositions[Ee].z = (ee[ue] + ee[re] + ee[be]) / 3), Ae && Be) {
              const Me = Math.floor((Be.facetPositions[Ee].x - Be.bInfo.minimum.x * we) * Xe),
                Pe = Math.floor((Be.facetPositions[Ee].y - Be.bInfo.minimum.y * we) * le),
                fe = Math.floor((Be.facetPositions[Ee].z - Be.bInfo.minimum.z * we) * Ge),
                Ne = Math.floor((ee[Oe] - Be.bInfo.minimum.x * we) * Xe),
                Qe = Math.floor((ee[Re] - Be.bInfo.minimum.y * we) * le),
                Fe = Math.floor((ee[ue] - Be.bInfo.minimum.z * we) * Ge),
                ge = Math.floor((ee[Ze] - Be.bInfo.minimum.x * we) * Xe),
                Ue = Math.floor((ee[Se] - Be.bInfo.minimum.y * we) * le),
                Ke = Math.floor((ee[re] - Be.bInfo.minimum.z * we) * Ge),
                ke = Math.floor((ee[Ie] - Be.bInfo.minimum.x * we) * Xe),
                ie = Math.floor((ee[De] - Be.bInfo.minimum.y * we) * le),
                de = Math.floor((ee[be] - Be.bInfo.minimum.z * we) * Ge),
                me = Ne + Be.subDiv.max * Qe + Ve * Fe,
                ve = ge + Be.subDiv.max * Ue + Ve * Ke,
                ne = ke + Be.subDiv.max * ie + Ve * de,
                Ae = Me + Be.subDiv.max * Pe + Ve * fe;
              Be.facetPartitioning[Ae] = Be.facetPartitioning[Ae] ? Be.facetPartitioning[Ae] : [], Be.facetPartitioning[me] = Be.facetPartitioning[me] ? Be.facetPartitioning[me] : [], Be.facetPartitioning[ve] = Be.facetPartitioning[ve] ? Be.facetPartitioning[ve] : [], Be.facetPartitioning[ne] = Be.facetPartitioning[ne] ? Be.facetPartitioning[ne] : [], Be.facetPartitioning[me].push(Ee), ve != me && Be.facetPartitioning[ve].push(Ee), ne != ve && ne != me && Be.facetPartitioning[ne].push(Ee), Ae != me && Ae != ve && Ae != ne && Be.facetPartitioning[Ae].push(Ee)
            }
            if (ae && Be && Be.facetPositions) {
              const ee = Be.depthSortedFacets[Ee];
              ee.ind = 3 * Ee, ee.sqDistance = fe.v.DistanceSquared(Be.facetPositions[Ee], Je)
            }
            Pe[Oe] += ke, Pe[Re] += ie, Pe[ue] += de, Pe[Ze] += ke, Pe[Se] += ie, Pe[re] += de, Pe[Ie] += ke, Pe[De] += ie, Pe[be] += de
          }
          for (Ee = 0; Ee < Pe.length / 3; Ee++) ke = Pe[3 * Ee], ie = Pe[3 * Ee + 1], de = Pe[3 * Ee + 2], me = Math.sqrt(ke * ke + ie * ie + de * de), me = 0 === me ? 1 : me, ke /= me, ie /= me, de /= me, Pe[3 * Ee] = ke, Pe[3 * Ee + 1] = ie, Pe[3 * Ee + 2] = de
        }
        static _ComputeSides(Me, Pe, Be, Ee, Ne, Qe, Fe) {
          const ge = Be.length,
            Ue = Ee.length;
          let Ke, ke;
          switch (Me = Me || ee.DEFAULTSIDE) {
            case ee.FRONTSIDE:
              break;
            case ee.BACKSIDE:
              for (Ke = 0; Ke < ge; Ke += 3) {
                const ee = Be[Ke];
                Be[Ke] = Be[Ke + 2], Be[Ke + 2] = ee
              }
              for (ke = 0; ke < Ue; ke++) Ee[ke] = -Ee[ke];
              break;
            case ee.DOUBLESIDE: {
              const ee = Pe.length,
                Me = ee / 3;
              for (let Be = 0; Be < ee; Be++) Pe[ee + Be] = Pe[Be];
              for (Ke = 0; Ke < ge; Ke += 3) Be[Ke + ge] = Be[Ke + 2] + Me, Be[Ke + 1 + ge] = Be[Ke + 1] + Me, Be[Ke + 2 + ge] = Be[Ke] + Me;
              for (ke = 0; ke < Ue; ke++) Ee[Ue + ke] = -Ee[ke];
              const ie = Ne.length;
              let de;
              for (de = 0; de < ie; de++) Ne[de + ie] = Ne[de];
              for (Qe = Qe || new fe.x(0, 0, 1, 1), Fe = Fe || new fe.x(0, 0, 1, 1), de = 0, Ke = 0; Ke < ie / 2; Ke++) Ne[de] = Qe.x + (Qe.z - Qe.x) * Ne[de], Ne[de + 1] = Qe.y + (Qe.w - Qe.y) * Ne[de + 1], Ne[de + ie] = Fe.x + (Fe.z - Fe.x) * Ne[de + ie], Ne[de + ie + 1] = Fe.y + (Fe.w - Fe.y) * Ne[de + ie + 1], de += 2;
              break
            }
          }
        }
        static Parse(Me) {
          const Pe = new ee,
            Be = Me.positions;
          Be && Pe.set(Be, Ee.k.PositionKind);
          const fe = Me.normals;
          fe && Pe.set(fe, Ee.k.NormalKind);
          const Ne = Me.tangents;
          Ne && Pe.set(Ne, Ee.k.TangentKind);
          const Fe = Me.uvs;
          Fe && Pe.set(Fe, Ee.k.UVKind);
          const ge = Me.uvs2;
          ge && Pe.set(ge, Ee.k.UV2Kind);
          const Ue = Me.uvs3;
          Ue && Pe.set(Ue, Ee.k.UV3Kind);
          const Ke = Me.uvs4;
          Ke && Pe.set(Ke, Ee.k.UV4Kind);
          const ke = Me.uvs5;
          ke && Pe.set(ke, Ee.k.UV5Kind);
          const de = Me.uvs6;
          de && Pe.set(de, Ee.k.UV6Kind);
          const me = Me.colors;
          me && (Pe.set(Qe.c.CheckColors4(me, Be.length / 3), Ee.k.ColorKind), void 0 !== Me.hasVertexAlpha && (Pe.hasVertexAlpha = Me.hasVertexAlpha));
          const Oe = Me.matricesIndices;
          Oe && Pe.set(Oe, Ee.k.MatricesIndicesKind);
          const Re = Me.matricesWeights;
          Re && Pe.set(Re, Ee.k.MatricesWeightsKind);
          const ue = Me.indices;
          ue && (Pe.indices = ue);
          const Ze = Me.materialInfos;
          if (Ze) {
            Pe.materialInfos = [];
            for (const ee of Ze) {
              const Me = new ie;
              Me.indexCount = ee.indexCount, Me.indexStart = ee.indexStart, Me.verticesCount = ee.verticesCount, Me.verticesStart = ee.verticesStart, Me.materialIndex = ee.materialIndex, Pe.materialInfos.push(Me)
            }
          }
          return Pe
        }
        static ImportVertexData(Me, Pe) {
          const Be = ee.Parse(Me);
          Pe.setAllVerticesData(Be, Me.updatable)
        }
      }, (() => {
        const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [ge.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], Pe = [ge.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], de = [ge.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], me = [ge.j.filter((function() {
          return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
        }))], (0, Be.j)(ee, null, Me, {
          kind: "method",
          name: "_TransformVector3Coordinates",
          static: !0,
          private: !1,
          access: {
            has: ee => "_TransformVector3Coordinates" in ee,
            get: ee => ee._TransformVector3Coordinates
          },
          metadata: fe
        }, null, Oe), (0, Be.j)(ee, null, Pe, {
          kind: "method",
          name: "_TransformVector3Normals",
          static: !0,
          private: !1,
          access: {
            has: ee => "_TransformVector3Normals" in ee,
            get: ee => ee._TransformVector3Normals
          },
          metadata: fe
        }, null, Oe), (0, Be.j)(ee, null, de, {
          kind: "method",
          name: "_TransformVector4Normals",
          static: !0,
          private: !1,
          access: {
            has: ee => "_TransformVector4Normals" in ee,
            get: ee => ee._TransformVector4Normals
          },
          metadata: fe
        }, null, Oe), (0, Be.j)(ee, null, me, {
          kind: "method",
          name: "_FlipFaces",
          static: !0,
          private: !1,
          access: {
            has: ee => "_FlipFaces" in ee,
            get: ee => ee._FlipFaces
          },
          metadata: fe
        }, null, Oe), fe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fe
        })
      })(), ee.FRONTSIDE = ((0, Be.m)(ee, Oe), 0), ee.BACKSIDE = 1, ee.DOUBLESIDE = 2, ee.DEFAULTSIDE = 0, ee._UniqueIdGenerator = 0, ee
    })()
  },
  43497: (ee, Me, Pe) => {
    var Be = Pe(39549),
      fe = Pe(41287),
      Ee = Pe(43307),
      Ne = Pe(43411),
      Qe = Pe(43146);
    const Fe = "bakedVertexAnimationSettingsInstanced";

    function ge(ee) {
      const Me = ee.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
      return Me instanceof Float32Array || Me instanceof Uint16Array
    }

    function Ue(ee, Me, Pe, Be) {
      Pe.XMe(Number.POSITIVE_INFINITY), Be.XMe(Number.NEGATIVE_INFINITY);
      for (let fe = 0; fe < 3 * Me; fe += 3) {
        const Me = ee[fe],
          Ee = ee[fe + 1],
          Ne = ee[fe + 2];
        Me < Pe.x && (Pe.x = Me), Ee < Pe.y && (Pe.y = Ee), Ne < Pe.z && (Pe.z = Ne), Me > Be.x && (Be.x = Me), Ee > Be.y && (Be.y = Ee), Ne > Be.z && (Be.z = Ne)
      }
    }

    function Ke(ee, Me, Pe) {
      Pe && (ee.x -= ee.x * Pe.x + Pe.y, ee.y -= ee.y * Pe.x + Pe.y, ee.z -= ee.z * Pe.x + Pe.y, Me.x += Me.x * Pe.x + Pe.y, Me.y += Me.y * Pe.x + Pe.y, Me.z += Me.z * Pe.x + Pe.y)
    }

    function ke(ee, Me, Pe, fe, Ee) {
      const Ne = Be.o.qd[7],
        Qe = Be.o.qd[8];
      for (let Fe = 0; Fe < 2; ++Fe)
        for (let ge = 0; ge < 2; ++ge)
          for (let Ue = 0; Ue < 2; ++Ue) Ne.set(Fe ? Me.x : ee.x, ge ? Me.y : ee.y, Ue ? Me.z : ee.z), Be.v.TransformCoordinatesToRef(Ne, Pe, Qe), fe.minimizeInPlace(Qe), Ee.maximizeInPlace(Qe)
    }

    function ie(ee, Me, Pe, fe, Ee) {
      const Ne = Be.o.qd[7];
      for (let Qe = 0; Qe < 3 * Me; Qe += 3) Be.v.TransformCoordinatesFromFloatsToRef(ee[Qe], ee[Qe + 1], ee[Qe + 2], Pe, Ne), fe.minimizeInPlace(Ne), Ee.maximizeInPlace(Ne)
    }
    let de = !1;
    de || (de = !0, Ne.c.prototype.thinInstanceAdd = function(ee) {
      let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!this.oW().xd().getCaps().instancedArrays) return fe.d.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
      this._thinInstanceUpdateBufferSize("matrix", Array.isArray(ee) ? ee.length : 1);
      const Pe = this._thinInstanceDataStorage.instancesCount;
      if (Array.isArray(ee))
        for (let Be = 0; Be < ee.length; ++Be) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ee[Be], Be === ee.length - 1 && Me);
      else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ee, Me);
      return Pe
    }, Ne.c.prototype.thinInstanceAddSelf = function() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return this.thinInstanceAdd(Be.e.IdentityReadOnly, ee)
    }, Ne.c.prototype.thinInstanceRegisterAttribute = function(ee, Me) {
      ee === Qe.k.ColorKind && (ee = Qe.k.ColorInstanceKind), this.removeVerticesData(ee), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ee] = Me, this._userThinInstanceBuffersStorage.sizes[ee] = Me * Math.max(32, this._thinInstanceDataStorage.instancesCount), this._userThinInstanceBuffersStorage.data[ee] = new Float32Array(this._userThinInstanceBuffersStorage.sizes[ee]), this._userThinInstanceBuffersStorage.vertexBuffers[ee] = new Qe.k(this.xd(), this._userThinInstanceBuffersStorage.data[ee], ee, !0, !1, Me, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ee])
    }, Ne.c.prototype.thinInstanceSetMatrixAt = function(ee, Me) {
      let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!this._thinInstanceDataStorage.matrixData || ee >= this._thinInstanceDataStorage.instancesCount) return !1;
      const Be = this._thinInstanceDataStorage.matrixData;
      return Me.copyToArray(Be, 16 * ee), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[ee] = Me), Pe && (this.sMe("matrix"), this.pd || this.thinInstanceRefreshBoundingInfo(!1)), !0
    }, Ne.c.prototype.thinInstanceSetAttributeAt = function(ee, Me, Pe) {
      let Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      return ee === Qe.k.ColorKind && (ee = Qe.k.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[ee] || Me >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(ee, 0), this._userThinInstanceBuffersStorage.data[ee].set(Pe, Me * this._userThinInstanceBuffersStorage.strides[ee]), Be && this.sMe(ee), !0)
    }, Object.defineProperty(Ne.c.prototype, "WMe", {
      get: function() {
        return this._thinInstanceDataStorage.instancesCount
      },
      set: function(ee) {
        const Me = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
        ee <= (Me ? Me.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = ee)
      },
      enumerable: !0,
      configurable: !0
    }), Ne.c.prototype._thinInstanceCreateMatrixBuffer = function(ee, Me) {
      let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Be = new Qe.c(this.xd(), Me, !Pe, 16, !1, !0);
      for (let fe = 0; fe < 4; fe++) this.setVerticesBuffer(Be.createVertexBuffer(ee + fe, 4 * fe, 4));
      return Be
    }, Ne.c.prototype.PPe = function(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      if (Pe = Pe || 16, "matrix" === ee) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Me ? Me.length : 32 * Pe, this._thinInstanceDataStorage.matrixData = Me, this._thinInstanceDataStorage.worldMatrices = null, null !== Me ? (this._thinInstanceDataStorage.instancesCount = Me.length / Pe, this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Me, Be), this.pd || this.thinInstanceRefreshBoundingInfo(!1)) : (this._thinInstanceDataStorage.instancesCount = 0, this.pd || this.refreshBoundingInfo());
      else if ("previousMatrix" === ee) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = Me, null !== Me && (this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Me, Be));
      else if ("splatIndex" === ee && Me) {
        this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = Me.length / Pe, this._userThinInstanceBuffersStorage.data[ee] = Me, this._userThinInstanceBuffersStorage.strides[ee] = Pe, this._userThinInstanceBuffersStorage.sizes[ee] = Me.length;
        const Be = new Qe.c(this.xd(), Me, !0, 16, !1, !0);
        this._thinInstanceDataStorage.matrixBuffer = Be;
        for (let Me = 0; Me < 4; Me++) this.setVerticesBuffer(Be.createVertexBuffer(ee + Me, 4 * Me, 4))
      } else ee === Qe.k.ColorKind && (ee = Qe.k.ColorInstanceKind), null === Me ? this._userThinInstanceBuffersStorage?.data[ee] && (this.removeVerticesData(ee), delete this._userThinInstanceBuffersStorage.data[ee], delete this._userThinInstanceBuffersStorage.strides[ee], delete this._userThinInstanceBuffersStorage.sizes[ee], delete this._userThinInstanceBuffersStorage.vertexBuffers[ee]) : (this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.data[ee] = Me, this._userThinInstanceBuffersStorage.strides[ee] = Pe, this._userThinInstanceBuffersStorage.sizes[ee] = Me.length, this._userThinInstanceBuffersStorage.vertexBuffers[ee] = new Qe.k(this.xd(), Me, ee, !Be, !1, Pe, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ee]))
    }, Ne.c.prototype.sMe = function(ee) {
      "matrix" === ee ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ee), this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._thinInstanceDataStorage.matrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "previousMatrix" === ee ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.previousMatrixBuffer && !this._thinInstanceDataStorage.previousMatrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ee), this._thinInstanceDataStorage.previousMatrixBuffer?.updateDirectly(this._thinInstanceDataStorage.previousMatrixData, 0, this._thinInstanceDataStorage.instancesCount)) : "splatIndex" === ee ? this._thinInstanceDataStorage.matrixBuffer?.updateDirectly(this._userThinInstanceBuffersStorage.data[ee], 0, this._thinInstanceDataStorage.instancesCount) : (ee === Qe.k.ColorKind && (ee = Qe.k.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ee] && (this.thinInstanceAllowAutomaticStaticBufferRecreation && !this._userThinInstanceBuffersStorage.vertexBuffers[ee].isUpdatable() && this._thinInstanceRecreateBuffer(ee), this._userThinInstanceBuffersStorage.vertexBuffers[ee].updateDirectly(this._userThinInstanceBuffersStorage.data[ee], 0)))
    }, Ne.c.prototype.thinInstancePartialBufferUpdate = function(ee, Me, Pe) {
      if ("matrix" === ee) this._thinInstanceDataStorage.matrixBuffer && ("number" === typeof Me ? this._thinInstanceDataStorage.matrixBuffer.updateDirectly(new Float32Array(this._thinInstanceDataStorage.matrixData.buffer, this._thinInstanceDataStorage.matrixData.byteOffset + 16 * Pe * Float32Array.BYTES_PER_ELEMENT, 16 * Me), 16 * Pe) : this._thinInstanceDataStorage.matrixBuffer.updateDirectly(Me, Pe));
      else if (ee === Qe.k.ColorKind && (ee = Qe.k.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ee]) {
        const Be = this._userThinInstanceBuffersStorage.vertexBuffers[ee];
        if ("number" === typeof Me) {
          const Be = new Float32Array(this._userThinInstanceBuffersStorage.data[ee].buffer, this._userThinInstanceBuffersStorage.data[ee].byteOffset + Pe * this._userThinInstanceBuffersStorage.strides[ee] * Float32Array.BYTES_PER_ELEMENT, Me * this._userThinInstanceBuffersStorage.strides[ee]);
          this._userThinInstanceBuffersStorage.vertexBuffers[ee].updateDirectly(Be, Pe * this._userThinInstanceBuffersStorage.strides[ee])
        } else Be.updateDirectly(Me, Pe)
      }
    }, Ne.c.prototype.thinInstanceGetWorldMatrices = function() {
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
      const ee = this._thinInstanceDataStorage.matrixData;
      if (!this._thinInstanceDataStorage.worldMatrices) {
        this._thinInstanceDataStorage.worldMatrices = [];
        for (let Me = 0; Me < this._thinInstanceDataStorage.instancesCount; ++Me) this._thinInstanceDataStorage.worldMatrices[Me] = Be.e.FromArray(ee, 16 * Me)
      }
      return this._thinInstanceDataStorage.worldMatrices
    }, Ne.c.prototype.thinInstanceRefreshBoundingInfo = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
      const Ne = this._thinInstanceDataStorage.boundingVectors;
      if (ee || !this.rawBoundingInfo) {
        if (Ne.length = 0, fe && function(ee, Me, Pe) {
            const fe = ee._userThinInstanceBuffersStorage,
              Ne = fe?.data[Fe],
              de = fe?.strides[Fe];
            if (!Ne || !de || de < 4 || !ge(ee)) return !1;
            const me = ee._thinInstanceDataStorage.matrixData;
            if (!me) return !1;
            const Oe = {},
              Re = Be.o.Vector4[0],
              ue = Be.o.qd[1],
              Ze = Be.o.qd[2],
              Se = Be.o.qd[3],
              re = Be.o.qd[4],
              Ie = Be.o.qd[5],
              De = Be.o.qd[6],
              be = Be.o.Matrix[2],
              ve = ee.geometry ? ee.geometry.boundingBias : null,
              ne = ee.getTotalVertices();
            ue.XMe(Number.POSITIVE_INFINITY), Ze.XMe(Number.NEGATIVE_INFINITY), Se.XMe(Number.POSITIVE_INFINITY), re.XMe(Number.NEGATIVE_INFINITY);
            for (let Ee = 0; Ee < ee._thinInstanceDataStorage.instancesCount; ++Ee) {
              const Me = Ee * de;
              Re.set(Ne[Me], Ne[Me + 1], Ne[Me + 2], Ne[Me + 3]);
              const fe = ee._getData({
                applyMorph: Pe,
                applyBakedVertexAnimation: !0,
                bakedVertexAnimationSettings: Re,
                updatePositionsArray: !1,
                cache: Oe
              }, null, Qe.k.PositionKind);
              if (!fe) return !1;
              Ue(fe, ne, Ie, De), Ke(Ie, De, ve), ue.minimizeInPlace(Ie), Ze.maximizeInPlace(De), Be.e.FromArrayToRef(me, 16 * Ee, be), ve ? ke(Ie, De, be, Se, re) : ie(fe, ne, be, Se, re)
            }
            return !(!isFinite(ue.x) || !isFinite(Se.x)) && (ee.TY().reConstruct(Se, re), ee.rawBoundingInfo = new Ee.d(ue, Ze), function(ee, Me) {
              ee.length = 0;
              for (let Pe = 0; Pe < Me.boundingBox.vectors.length; ++Pe) ee.push(Me.boundingBox.vectors[Pe].clone())
            }(Me, ee.rawBoundingInfo), ee._updateBoundingInfo(), !0)
          }(this, Ne, Pe)) return;
        fe && this.bakedVertexAnimationManager?.isEnabled && ge(this) ? this.refreshBoundingInfo({
          applySkeleton: Me,
          applyMorph: Pe,
          applyBakedVertexAnimation: !0,
          updatePositionsArray: !1
        }) : this.refreshBoundingInfo(Me, Pe);
        const ee = this.TY();
        this.rawBoundingInfo = new Ee.d(ee.minimum, ee.maximum)
      }
      const de = this.TY(),
        me = this._thinInstanceDataStorage.matrixData;
      if (0 === Ne.length)
        for (let Be = 0; Be < de.boundingBox.vectors.length; ++Be) Ne.push(de.boundingBox.vectors[Be].clone());
      Be.o.qd[0].XMe(Number.POSITIVE_INFINITY), Be.o.qd[1].XMe(Number.NEGATIVE_INFINITY);
      for (let Ee = 0; Ee < this._thinInstanceDataStorage.instancesCount; ++Ee) {
        Be.e.FromArrayToRef(me, 16 * Ee, Be.o.Matrix[0]);
        for (let ee = 0; ee < Ne.length; ++ee) Be.v.TransformCoordinatesToRef(Ne[ee], Be.o.Matrix[0], Be.o.qd[2]), Be.o.qd[0].minimizeInPlace(Be.o.qd[2]), Be.o.qd[1].maximizeInPlace(Be.o.qd[2])
      }
      de.reConstruct(Be.o.qd[0], Be.o.qd[1]), this._updateBoundingInfo()
    }, Ne.c.prototype._thinInstanceRecreateBuffer = function(ee) {
      let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      "matrix" === ee ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Me)) : "previousMatrix" === ee ? this._scene.needsPreviousWorldMatrices && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", this._thinInstanceDataStorage.previousMatrixData ?? this._thinInstanceDataStorage.matrixData, Me)) : (ee === Qe.k.ColorKind && (ee = Qe.k.ColorInstanceKind), this._userThinInstanceBuffersStorage.vertexBuffers[ee]?.dispose(), this._userThinInstanceBuffersStorage.vertexBuffers[ee] = new Qe.k(this.xd(), this._userThinInstanceBuffersStorage.data[ee], ee, !Me, !1, this._userThinInstanceBuffersStorage.strides[ee], !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ee]))
    }, Ne.c.prototype._thinInstanceUpdateBufferSize = function(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      ee === Qe.k.ColorKind && (ee = Qe.k.ColorInstanceKind);
      const Pe = "matrix" === ee;
      if (!Pe && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[ee])) return;
      const Be = Pe ? 16 : this._userThinInstanceBuffersStorage.strides[ee],
        fe = Pe ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[ee];
      let Ee = Pe ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[ee];
      const Ne = (this._thinInstanceDataStorage.instancesCount + Me) * Be;
      let Fe = fe;
      for (; Fe < Ne;) Fe *= 2;
      if (!Ee || fe != Fe) {
        if (Ee) {
          const ee = new Float32Array(Fe);
          ee.set(Ee, 0), Ee = ee
        } else Ee = new Float32Array(Fe);
        Pe ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Ee, !1), this._thinInstanceDataStorage.matrixData = Ee, this._thinInstanceDataStorage.matrixBufferSize = Fe, this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && (this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = this._thinInstanceCreateMatrixBuffer("previousWorld", Ee, !1))) : (this._userThinInstanceBuffersStorage.vertexBuffers[ee]?.dispose(), this._userThinInstanceBuffersStorage.data[ee] = Ee, this._userThinInstanceBuffersStorage.sizes[ee] = Fe, this._userThinInstanceBuffersStorage.vertexBuffers[ee] = new Qe.k(this.xd(), Ee, ee, !0, !1, Be, !0), this.setVerticesBuffer(this._userThinInstanceBuffersStorage.vertexBuffers[ee]))
      }
    }, Ne.c.prototype._thinInstanceInitializeUserStorage = function() {
      this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
        data: {},
        sizes: {},
        vertexBuffers: {},
        strides: {}
      })
    }, Ne.c.prototype._disposeThinInstanceSpecificData = function() {
      this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null)
    })
  },
  43447: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ue,
      e: () => me
    });
    var Be, fe, Ee, Ne, Qe = Pe(43010),
      Fe = Pe(43017),
      ge = Pe(43032),
      Ue = Pe(39579),
      Ke = Pe(39549),
      ke = Pe(43225),
      ie = Pe(39593),
      de = Pe(42895);
    let me = (() => {
      var ee;
      let Me, Pe, Be, fe, Ee, Ne, ie, de, me, Oe = ke.c,
        Re = [],
        ue = [],
        Ze = [],
        Se = [],
        re = [],
        Ie = [],
        De = [],
        be = [],
        ve = [],
        ne = [],
        Ae = [],
        ae = [],
        oe = [],
        we = [],
        Je = [],
        Xe = [],
        le = [],
        Ge = [];
      return ee = class extends Oe {
        get billboardMode() {
          return this._billboardMode
        }
        set billboardMode(Me) {
          this._billboardMode !== Me && (this._billboardMode = Me, this._cache.useBillboardPosition = 0 !== (this._billboardMode & ee.BILLBOARDMODE_USE_POSITION))
        }
        get infiniteDistance() {
          return this._infiniteDistance
        }
        set infiniteDistance(ee) {
          this._infiniteDistance !== ee && (this._infiniteDistance = ee)
        }
        constructor(Me) {
          let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
          super(Me, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Ke.v(0, 0, 1), this._up = new Ke.v(0, 1, 0), this._right = new Ke.v(1, 0, 0), this._position = (0, Qe.m)(this, Re, Ke.v.Zero()), this._rotation = ((0, Qe.m)(this, ue), (0, Qe.m)(this, Ze, Ke.v.Zero())), this._rotationQuaternion = ((0, Qe.m)(this, Se), (0, Qe.m)(this, re, null)), this._scaling = ((0, Qe.m)(this, Ie), (0, Qe.m)(this, De, Ke.v.One())), this._transformToBoneReferal = ((0, Qe.m)(this, be), null), this._isAbsoluteSynced = !1, this._billboardMode = (0, Qe.m)(this, ve, ee.BILLBOARDMODE_NONE), this.scalingDeterminant = ((0, Qe.m)(this, ne), (0, Qe.m)(this, Ae, 1)), this._infiniteDistance = ((0, Qe.m)(this, ae), (0, Qe.m)(this, oe, !1)), this.ignoreNonUniformScaling = ((0, Qe.m)(this, we), (0, Qe.m)(this, Je, !1)), this.reIntegrateRotationIntoRotationQuaternion = ((0, Qe.m)(this, Xe), (0, Qe.m)(this, le, !1)), this._poseMatrix = ((0, Qe.m)(this, Ge), null), this._localMatrix = Ke.e.Zero(), this._usePivotMatrix = !1, this._absolutePosition = Ke.v.Zero(), this._absoluteScaling = Ke.v.Zero(), this._absoluteRotationQuaternion = Ke.g.Identity(), this._pivotMatrix = Ke.e.Identity(), this._postMultiplyPivotMatrix = !1, this._isWorldMatrixFrozen = !1, this._indexInSceneTransformNodesArray = -1, this.onAfterWorldMatrixUpdateObservable = new Ue.d, this._nonUniformScaling = !1, Pe && this.oW().addTransformNode(this)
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
        get uK() {
          return this._scaling
        }
        set uK(ee) {
          this._scaling = ee, this._markAsDirtyInternal()
        }
        get rotationQuaternion() {
          return this._rotationQuaternion
        }
        set rotationQuaternion(ee) {
          this._rotationQuaternion = ee, ee && this._rotation.XMe(0), this._markAsDirtyInternal()
        }
        _markAsDirtyInternal() {
          this._isDirty || (this._isDirty = !0, this.customMarkAsDirty && this.customMarkAsDirty())
        }
        get forward() {
          return Ke.v.TransformNormalFromFloatsToRef(0, 0, this.oW().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
        }
        get up() {
          return Ke.v.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
        }
        get right() {
          return Ke.v.TransformNormalFromFloatsToRef(this.oW().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
        }
        updatePoseMatrix(ee) {
          return this._poseMatrix ? (this._poseMatrix.tV(ee), this) : (this._poseMatrix = ee.clone(), this)
        }
        getPoseMatrix() {
          return this._poseMatrix || (this._poseMatrix = Ke.e.Identity()), this._poseMatrix
        }
        _isSynchronized() {
          const Me = this._cache;
          return this._billboardMode === Me.billboardMode && this._billboardMode === ee.BILLBOARDMODE_NONE && (!Me.pivotMatrixUpdated && (!this._infiniteDistance && (!this._position._isDirty && (!this._scaling._isDirty && !(this._rotationQuaternion && this._rotationQuaternion._isDirty || this._rotation._isDirty)))))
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
          let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return this._pivotMatrix.tV(ee), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = Me, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrixInverse) : this._pivotMatrixInverse = Ke.e.Invert(this._pivotMatrix)), this
        }
        getPivotMatrix() {
          return this._pivotMatrix
        }
        instantiateHierarchy() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
            Me = arguments.length > 1 ? arguments[1] : void 0,
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          const Be = this.clone("Clone of " + (this.name || this.id), ee || this.parent, !0);
          Be && Pe && Pe(this, Be);
          for (const fe of this.getChildTransformNodes(!0)) fe.instantiateHierarchy(Be, Me, Pe);
          return Be
        }
        fY() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ee ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.XMe(0), this._rotationQuaternion = this._rotationQuaternion || Ke.g.Identity(), ee.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(!0)) : (this._worldMatrix = ee, this._absolutePosition.FPe(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._afterComputeWorldMatrix()) : (this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0)), this._isDirty = !1, this._isWorldMatrixFrozen = !0, this
        }
        unfreezeWorldMatrix() {
          return this._isWorldMatrixFrozen = !1, this.computeWorldMatrix(!0), this
        }
        get Kge() {
          return this._isWorldMatrixFrozen
        }
        getAbsolutePosition() {
          return this.computeWorldMatrix(), this._absolutePosition
        }
        setAbsolutePosition(ee) {
          if (!ee) return this;
          let Me, Pe, Be;
          if (void 0 === ee.x) {
            if (arguments.length < 3) return this;
            Me = arguments[0], Pe = arguments[1], Be = arguments[2]
          } else Me = ee.x, Pe = ee.y, Be = ee.z;
          if (this.parent) {
            const ee = Ke.o.Matrix[0];
            this.parent.getWorldMatrix().invertToRef(ee), Ke.v.TransformCoordinatesFromFloatsToRef(Me, Pe, Be, ee, this.position)
          } else this.position.x = Me, this.position.y = Pe, this.position.z = Be;
          return this._absolutePosition.tV(ee), this
        }
        setPositionWithLocalVector(ee) {
          return this.computeWorldMatrix(), this.position = Ke.v.TransformNormal(ee, this._localMatrix), this
        }
        getPositionExpressedInLocalSpace() {
          this.computeWorldMatrix();
          const ee = Ke.o.Matrix[0];
          return this._localMatrix.invertToRef(ee), Ke.v.TransformNormal(this.position, ee)
        }
        locallyTranslate(ee) {
          return this.computeWorldMatrix(!0), this.position = Ke.v.TransformCoordinates(ee, this._localMatrix), this
        }
        lookAt(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
          const Ne = ee._LookAtVectorCache,
            Qe = 0 === Ee ? this.position : this.getAbsolutePosition();
          if (Me.subtractToRef(Qe, Ne), this.setDirection(Ne, Pe, Be, fe), 1 === Ee && this.parent)
            if (this.rotationQuaternion) {
              const ee = Ke.o.Matrix[0];
              this.rotationQuaternion.toRotationMatrix(ee);
              const Me = Ke.o.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Me), Me.invert(), ee.multiplyToRef(Me, ee), this.rotationQuaternion.fromRotationMatrix(ee)
            } else {
              const ee = Ke.o.Quaternion[0];
              Ke.g.FromEulerVectorToRef(this.rotation, ee);
              const Me = Ke.o.Matrix[0];
              ee.toRotationMatrix(Me);
              const Pe = Ke.o.Matrix[1];
              this.parent.getWorldMatrix().getRotationMatrixToRef(Pe), Pe.invert(), Me.multiplyToRef(Pe, Me), ee.fromRotationMatrix(Me), ee.toEulerAnglesToRef(this.rotation)
            } return this
        }
        Mee(ee) {
          const Me = Ke.v.Zero();
          return this.getDirectionToRef(ee, Me), Me
        }
        getDirectionToRef(ee, Me) {
          return Ke.v.TransformNormalToRef(ee, this.getWorldMatrix(), Me), this
        }
        setDirection(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const fe = -Math.atan2(ee.z, ee.x) + Math.PI / 2,
            Ee = Math.sqrt(ee.x * ee.x + ee.z * ee.z),
            Ne = -Math.atan2(ee.y, Ee);
          return this.rotationQuaternion ? Ke.g.RotationYawPitchRollToRef(fe + Me, Ne + Pe, Be, this.rotationQuaternion) : (this.rotation.x = Ne + Pe, this.rotation.y = fe + Me, this.rotation.z = Be), this
        }
        setPivotPoint(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          0 == this.oW().getRenderId() && this.computeWorldMatrix(!0);
          const Pe = this.getWorldMatrix();
          if (1 == Me) {
            const Me = Ke.o.Matrix[0];
            Pe.invertToRef(Me), ee = Ke.v.TransformCoordinates(ee, Me)
          }
          return this.setPivotMatrix(Ke.e.Translation(-ee.x, -ee.y, -ee.z), !0)
        }
        getPivotPoint() {
          const ee = Ke.v.Zero();
          return this.getPivotPointToRef(ee), ee
        }
        getPivotPointToRef(ee) {
          return ee.x = -this._pivotMatrix.m[12], ee.y = -this._pivotMatrix.m[13], ee.z = -this._pivotMatrix.m[14], this
        }
        getAbsolutePivotPoint() {
          const ee = Ke.v.Zero();
          return this.getAbsolutePivotPointToRef(ee), ee
        }
        getAbsolutePivotPointToRef(ee) {
          return this.getPivotPointToRef(ee), Ke.v.TransformCoordinatesToRef(ee, this.getWorldMatrix(), ee), this
        }
        jBe(ee) {
          if (this._isDirty) return this;
          if (this._children)
            for (const Me of this._children) Me.jBe(ee);
          return super.jBe(ee)
        }
        setParent(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          if (!Me && !this.parent) return this;
          const fe = Ke.o.Quaternion[0],
            Ee = Ke.o.qd[0],
            Ne = Ke.o.qd[1],
            Qe = Ke.o.Matrix[1];
          Ke.e.IdentityToRef(Qe);
          const Fe = Ke.o.Matrix[0];
          this.computeWorldMatrix(!0);
          let ge = this.rotationQuaternion;
          return ge || (ge = ee._TmpRotation, Ke.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, ge)), Ke.e.ComposeToRef(this.uK, ge, this.position, Fe), this.parent && Fe.multiplyToRef(this.parent.computeWorldMatrix(!0), Fe), Me && (Me.computeWorldMatrix(!0).invertToRef(Qe), Fe.multiplyToRef(Qe, Fe)), Fe.decompose(Ne, fe, Ee, Pe ? this : void 0), this.rotationQuaternion ? this.rotationQuaternion.tV(fe) : fe.toEulerAnglesToRef(this.rotation), this.uK.tV(Ne), this.position.tV(Ee), this.parent = Me, Be && this.setPivotMatrix(Ke.e.Identity()), this
        }
        addChild(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ee.setParent(this, Me), this
        }
        removeChild(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return ee.parent !== this || ee.setParent(null, Me), this
        }
        get nonUniformScaling() {
          return this._nonUniformScaling
        }
        _updateNonUniformScalingState(ee) {
          return this._nonUniformScaling !== ee && (this._nonUniformScaling = ee, !0)
        }
        attachToBone(ee, Me) {
          return this._currentParentWhenAttachingToBone = this.parent, this._transformToBoneReferal = Me, this.parent = ee, ee.getSkeleton().prepare(!0), ee.getFinalMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this
        }
        detachFromBone() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return this.parent ? (this.parent.getWorldMatrix().determinant() < 0 && (this.scalingDeterminant *= -1), this._transformToBoneReferal = null, this.parent = ee ? this._currentParentWhenAttachingToBone : null, this) : (ee && (this.parent = this._currentParentWhenAttachingToBone), this)
        }
        rotate(Me, Pe, Be) {
          let fe;
          if (Me.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.XMe(0)), Be && 0 !== Be) {
            if (this.parent) {
              const ee = this.parent.getWorldMatrix(),
                Be = Ke.o.Matrix[0];
              ee.invertToRef(Be), Me = Ke.v.TransformNormal(Me, Be), ee.determinant() < 0 && (Pe *= -1)
            }
            fe = Ke.g.RotationAxisToRef(Me, Pe, ee._RotationAxisCache), fe.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
          } else fe = Ke.g.RotationAxisToRef(Me, Pe, ee._RotationAxisCache), this.rotationQuaternion.multiplyToRef(fe, this.rotationQuaternion);
          return this
        }
        rotateAround(ee, Me, Pe) {
          Me.normalize(), this.rotationQuaternion || (this.rotationQuaternion = Ke.g.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z), this.rotation.XMe(0));
          const Be = Ke.o.qd[0],
            fe = Ke.o.qd[1],
            Ee = Ke.o.qd[2],
            Ne = Ke.o.Quaternion[0],
            Qe = Ke.o.Matrix[0],
            Fe = Ke.o.Matrix[1],
            ge = Ke.o.Matrix[2],
            Ue = Ke.o.Matrix[3];
          return ee.subtractToRef(this.position, Be), Ke.e.TranslationToRef(Be.x, Be.y, Be.z, Qe), Ke.e.TranslationToRef(-Be.x, -Be.y, -Be.z, Fe), Ke.e.RotationAxisToRef(Me, Pe, ge), Fe.multiplyToRef(ge, Ue), Ue.multiplyToRef(Qe, Ue), Ue.decompose(fe, Ne, Ee), this.position.addInPlace(Ee), Ne.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion), this
        }
        translate(ee, Me, Pe) {
          const Be = ee.scale(Me);
          if (Pe && 0 !== Pe) this.setAbsolutePosition(this.getAbsolutePosition().add(Be));
          else {
            const ee = this.getPositionExpressedInLocalSpace().add(Be);
            this.setPositionWithLocalVector(ee)
          }
          return this
        }
        addRotation(ee, Me, Pe) {
          let Be;
          this.rotationQuaternion ? Be = this.rotationQuaternion : (Be = Ke.o.Quaternion[1], Ke.g.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, Be));
          const fe = Ke.o.Quaternion[0];
          return Ke.g.RotationYawPitchRollToRef(Me, ee, Pe, fe), Be.multiplyInPlace(fe), this.rotationQuaternion || Be.toEulerAnglesToRef(this.rotation), this
        }
        _getEffectiveParent() {
          return this.parent
        }
        isWorldMatrixCameraDependent() {
          return this._infiniteDistance && !this.parent || this._billboardMode !== ee.BILLBOARDMODE_NONE
        }
        computeWorldMatrix() {
          let Me = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (this._isWorldMatrixFrozen && !this._isDirty) return this._worldMatrix;
          const Be = this.oW().getRenderId();
          if (!this._isDirty && !Me && (this._currentRenderId === Be || this.isSynchronized())) return this._currentRenderId = Be, this._worldMatrix;
          Pe = Pe || this.oW().activeCamera, this._updateCache();
          const fe = this._cache;
          fe.pivotMatrixUpdated = !1, fe.billboardMode = this.billboardMode, fe.infiniteDistance = this.infiniteDistance, fe.parent = this._parentNode, this._currentRenderId = Be, this._childUpdateId += 1, this._isDirty = !1, this._position._isDirty = !1, this._rotation._isDirty = !1, this._scaling._isDirty = !1;
          const Ee = this._getEffectiveParent(),
            Ne = ee._TmpScaling;
          let Qe, Fe = this._position;
          if (this._infiniteDistance && !this.parent && Pe) {
            const Me = Pe.getWorldMatrix().m;
            Fe = ee._TmpTranslation, Fe.FPe(this._position.x + Me[12], this._position.y + Me[13], this._position.z + Me[14])
          }
          if (Ne.FPe(this._scaling.x * this.scalingDeterminant, this._scaling.y * this.scalingDeterminant, this._scaling.z * this.scalingDeterminant), this._rotationQuaternion) {
            if (this._rotationQuaternion._isDirty = !1, Qe = this._rotationQuaternion, this.reIntegrateRotationIntoRotationQuaternion) {
              this.rotation.lengthSquared() && (this._rotationQuaternion.multiplyInPlace(Ke.g.RotationYawPitchRoll(this._rotation.y, this._rotation.x, this._rotation.z)), this._rotation.FPe(0, 0, 0))
            }
          } else Qe = ee._TmpRotation, Ke.g.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Qe);
          if (this._usePivotMatrix) {
            const ee = Ke.o.Matrix[1];
            Ke.e.ScalingToRef(Ne.x, Ne.y, Ne.z, ee);
            const Me = Ke.o.Matrix[0];
            Qe.toRotationMatrix(Me), this._pivotMatrix.multiplyToRef(ee, Ke.o.Matrix[4]), Ke.o.Matrix[4].multiplyToRef(Me, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTranslationFromFloats(Fe.x, Fe.y, Fe.z)
          } else Ke.e.ComposeToRef(Ne, Qe, Fe, this._localMatrix);
          if (Ee && Ee.getWorldMatrix) {
            if (Me && Ee.computeWorldMatrix(Me), this.billboardMode) {
              if (this._transformToBoneReferal) {
                const ee = this.parent;
                ee.getSkeleton().prepare(), ee.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), Ke.o.Matrix[7])
              } else Ke.o.Matrix[7].tV(Ee.getWorldMatrix());
              const Me = Ke.o.qd[5],
                Pe = Ke.o.qd[6],
                Be = Ke.o.Quaternion[0];
              Ke.o.Matrix[7].decompose(Pe, Be, Me), Ke.e.ScalingToRef(Pe.x, Pe.y, Pe.z, Ke.o.Matrix[7]), Ke.o.Matrix[7].setTranslation(Me), ee.BillboardUseParentOrientation && (this._position.applyRotationQuaternionToRef(Be, Me), this._localMatrix.setTranslation(Me)), this._localMatrix.multiplyToRef(Ke.o.Matrix[7], this._worldMatrix)
            } else if (this._transformToBoneReferal) {
              const ee = this.parent;
              ee.getSkeleton().prepare(), this._localMatrix.multiplyToRef(ee.getFinalMatrix(), Ke.o.Matrix[6]), Ke.o.Matrix[6].multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), this._worldMatrix)
            } else this._localMatrix.multiplyToRef(Ee.getWorldMatrix(), this._worldMatrix);
            this._markSyncedWithParent()
          } else this._worldMatrix.tV(this._localMatrix);
          if (Pe && this.billboardMode)
            if (fe.useBillboardPosition) {
              const Me = Ke.o.qd[0];
              this._worldMatrix.getTranslationToRef(Me);
              const Be = Pe.globalPosition;
              this._worldMatrix.invertToRef(Ke.o.Matrix[1]);
              const fe = Ke.o.qd[1];
              Ke.v.TransformCoordinatesToRef(Be, Ke.o.Matrix[1], fe), fe.normalize();
              const Ee = -Math.atan2(fe.z, fe.x) + Math.PI / 2,
                Ne = Math.sqrt(fe.x * fe.x + fe.z * fe.z),
                Qe = -Math.atan2(fe.y, Ne);
              if (Ke.g.RotationYawPitchRollToRef(Ee, Qe, 0, Ke.o.Quaternion[0]), (this.billboardMode & ee.BILLBOARDMODE_ALL) !== ee.BILLBOARDMODE_ALL) {
                const Me = Ke.o.qd[1];
                Ke.o.Quaternion[0].toEulerAnglesToRef(Me), (this.billboardMode & ee.BILLBOARDMODE_X) !== ee.BILLBOARDMODE_X && (Me.x = 0), (this.billboardMode & ee.BILLBOARDMODE_Y) !== ee.BILLBOARDMODE_Y && (Me.y = 0), (this.billboardMode & ee.BILLBOARDMODE_Z) !== ee.BILLBOARDMODE_Z && (Me.z = 0), Ke.e.RotationYawPitchRollToRef(Me.y, Me.x, Me.z, Ke.o.Matrix[0])
              } else Ke.e.FromQuaternionToRef(Ke.o.Quaternion[0], Ke.o.Matrix[0]);
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Ke.o.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Ke.o.qd[0])
            } else {
              const Me = Ke.o.qd[0];
              this._worldMatrix.getTranslationToRef(Me), Ke.o.Matrix[1].tV(Pe.getViewMatrix());
              const Be = this.oW().useRightHandedSystem;
              if (Be && Ke.o.Matrix[1].multiplyToRef(ee._TmpRHRestore, Ke.o.Matrix[1]), Ke.o.Matrix[1].setTranslationFromFloats(0, 0, 0), Ke.o.Matrix[1].invertToRef(Ke.o.Matrix[0]), (this.billboardMode & ee.BILLBOARDMODE_ALL) !== ee.BILLBOARDMODE_ALL) {
                Ke.o.Matrix[0].decompose(void 0, Ke.o.Quaternion[0], void 0);
                const Me = Ke.o.qd[1];
                Ke.o.Quaternion[0].toEulerAnglesToRef(Me), (this.billboardMode & ee.BILLBOARDMODE_X) !== ee.BILLBOARDMODE_X && (Me.x = 0), (this.billboardMode & ee.BILLBOARDMODE_Y) !== ee.BILLBOARDMODE_Y && (Me.y = 0), (this.billboardMode & ee.BILLBOARDMODE_Z) !== ee.BILLBOARDMODE_Z && (Me.z = 0), Be && (Me.y += Math.PI), Ke.e.RotationYawPitchRollToRef(Me.y, Me.x, Me.z, Ke.o.Matrix[0])
              }
              this._worldMatrix.setTranslationFromFloats(0, 0, 0), this._worldMatrix.multiplyToRef(Ke.o.Matrix[0], this._worldMatrix), this._worldMatrix.setTranslation(Ke.o.qd[0])
            } return this.ignoreNonUniformScaling ? this._updateNonUniformScalingState(!1) : this._scaling.isNonUniformWithinEpsilon(1e-6) ? this._updateNonUniformScalingState(!0) : Ee && Ee._nonUniformScaling ? this._updateNonUniformScalingState(Ee._nonUniformScaling) : this._updateNonUniformScalingState(!1), this._afterComputeWorldMatrix(), this._absolutePosition.FPe(this._worldMatrix.m[12], this._worldMatrix.m[13], this._worldMatrix.m[14]), this._isAbsoluteSynced = !1, this.onAfterWorldMatrixUpdateObservable.notifyObservers(this), this._poseMatrix || (this._poseMatrix = Ke.e.Invert(this._worldMatrix)), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix
        }
        resetLocalMatrix() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          if (this.computeWorldMatrix(), ee) {
            const ee = this.getChildren();
            for (let Me = 0; Me < ee.length; ++Me) {
              const Pe = ee[Me];
              if (Pe) {
                Pe.computeWorldMatrix();
                const ee = Ke.o.Matrix[0];
                Pe._localMatrix.multiplyToRef(this._localMatrix, ee);
                const Me = Ke.o.Quaternion[0];
                ee.decompose(Pe.uK, Me, Pe.position), Pe.rotationQuaternion ? Pe.rotationQuaternion.tV(Me) : Me.toEulerAnglesToRef(Pe.rotation)
              }
            }
          }
          this.uK.FPe(1, 1, 1), this.position.FPe(0, 0, 0), this.rotation.FPe(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Ke.g.Identity()), this._worldMatrix = Ke.e.Identity()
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
          return ee || (ee = this.oW().activeCamera), Ke.v.TransformCoordinates(this.getAbsolutePosition(), ee.getViewMatrix())
        }
        getDistanceToCamera() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
          return ee || (ee = this.oW().activeCamera), this.getAbsolutePosition().subtract(ee.globalPosition).length()
        }
        clone(Me, Pe, Be) {
          const fe = ge.e.Clone((() => new ee(Me, this.oW())), this);
          if (fe.name = Me, fe.id = Me, Pe && (fe.parent = Pe), !Be) {
            const ee = this.getDescendants(!0);
            for (let Pe = 0; Pe < ee.length; Pe++) {
              const Be = ee[Pe];
              Be.clone && Be.clone(Me + "." + Be.name, fe)
            }
          }
          return fe
        }
        serialize(ee) {
          const Me = ge.e.Serialize(this, ee);
          return Me.type = this.getClassName(), Me.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Me), Me.localMatrix = this.getPivotMatrix().GEe(), Me.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Me.fY = !0), ge.e.AppendSerializedAnimations(this, Me), Me.OO = this.serializeAnimationRanges(), Me
        }
        getChildTransformNodes(Me, Pe) {
          const Be = [];
          return this._getDescendants(Be, Me, (Me => (!Pe || Pe(Me)) && Me instanceof ee)), Be
        }
        dispose(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (this.oW().stopAnimation(this), this.oW().removeTransformNode(this), this._parentContainer) {
            const ee = this._parentContainer.transformNodes.indexOf(this);
            ee > -1 && this._parentContainer.transformNodes.splice(ee, 1), this._parentContainer = null
          }
          if (this.onAfterWorldMatrixUpdateObservable.clear(), ee) {
            const ee = this.getChildTransformNodes(!0);
            for (const Me of ee) Me.parent = null, Me.computeWorldMatrix(!0)
          }
          super.dispose(ee, Me)
        }
        normalizeToUnitCube() {
          let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
            Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Pe = arguments.length > 2 ? arguments[2] : void 0,
            Be = null,
            fe = null;
          Me && (this.rotationQuaternion ? (fe = this.rotationQuaternion.clone(), this.rotationQuaternion.FPe(0, 0, 0, 1)) : this.rotation && (Be = this.rotation.clone(), this.rotation.FPe(0, 0, 0)));
          const Ee = this.getHierarchyBoundingVectors(ee, Pe),
            Ne = Ee.max.subtract(Ee.min),
            Qe = Math.max(Ne.x, Ne.y, Ne.z);
          if (0 === Qe) return this;
          const Fe = 1 / Qe;
          return this.uK.scaleInPlace(Fe), Me && (this.rotationQuaternion && fe ? this.rotationQuaternion.tV(fe) : this.rotation && Be && this.rotation.tV(Be)), this
        }
        _syncAbsoluteScalingAndRotation() {
          this._isAbsoluteSynced || (this._worldMatrix.decompose(this._absoluteScaling, this._absoluteRotationQuaternion), this._isAbsoluteSynced = !0)
        }
      }, (() => {
        const ge = "function" === typeof Symbol && Symbol.metadata ? Object.create(Oe[Symbol.metadata] ?? null) : void 0;
        Me = [(0, Fe.H)("position")], Pe = [(0, Fe.H)("rotation")], Be = [(0, Fe.w)("rotationQuaternion")], fe = [(0, Fe.H)("uK")], Ee = [(0, Fe.L)("billboardMode")], Ne = [(0, Fe.L)()], ie = [(0, Fe.L)("infiniteDistance")], de = [(0, Fe.L)()], me = [(0, Fe.L)()], (0, Qe.j)(null, null, Me, {
          kind: "field",
          name: "_position",
          static: !1,
          private: !1,
          access: {
            has: ee => "_position" in ee,
            get: ee => ee._position,
            set: (ee, Me) => {
              ee._position = Me
            }
          },
          metadata: ge
        }, Re, ue), (0, Qe.j)(null, null, Pe, {
          kind: "field",
          name: "_rotation",
          static: !1,
          private: !1,
          access: {
            has: ee => "_rotation" in ee,
            get: ee => ee._rotation,
            set: (ee, Me) => {
              ee._rotation = Me
            }
          },
          metadata: ge
        }, Ze, Se), (0, Qe.j)(null, null, Be, {
          kind: "field",
          name: "_rotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ee => "_rotationQuaternion" in ee,
            get: ee => ee._rotationQuaternion,
            set: (ee, Me) => {
              ee._rotationQuaternion = Me
            }
          },
          metadata: ge
        }, re, Ie), (0, Qe.j)(null, null, fe, {
          kind: "field",
          name: "_scaling",
          static: !1,
          private: !1,
          access: {
            has: ee => "_scaling" in ee,
            get: ee => ee._scaling,
            set: (ee, Me) => {
              ee._scaling = Me
            }
          },
          metadata: ge
        }, De, be), (0, Qe.j)(null, null, Ee, {
          kind: "field",
          name: "_billboardMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "_billboardMode" in ee,
            get: ee => ee._billboardMode,
            set: (ee, Me) => {
              ee._billboardMode = Me
            }
          },
          metadata: ge
        }, ve, ne), (0, Qe.j)(null, null, Ne, {
          kind: "field",
          name: "scalingDeterminant",
          static: !1,
          private: !1,
          access: {
            has: ee => "scalingDeterminant" in ee,
            get: ee => ee.scalingDeterminant,
            set: (ee, Me) => {
              ee.scalingDeterminant = Me
            }
          },
          metadata: ge
        }, Ae, ae), (0, Qe.j)(null, null, ie, {
          kind: "field",
          name: "_infiniteDistance",
          static: !1,
          private: !1,
          access: {
            has: ee => "_infiniteDistance" in ee,
            get: ee => ee._infiniteDistance,
            set: (ee, Me) => {
              ee._infiniteDistance = Me
            }
          },
          metadata: ge
        }, oe, we), (0, Qe.j)(null, null, de, {
          kind: "field",
          name: "ignoreNonUniformScaling",
          static: !1,
          private: !1,
          access: {
            has: ee => "ignoreNonUniformScaling" in ee,
            get: ee => ee.ignoreNonUniformScaling,
            set: (ee, Me) => {
              ee.ignoreNonUniformScaling = Me
            }
          },
          metadata: ge
        }, Je, Xe), (0, Qe.j)(null, null, me, {
          kind: "field",
          name: "reIntegrateRotationIntoRotationQuaternion",
          static: !1,
          private: !1,
          access: {
            has: ee => "reIntegrateRotationIntoRotationQuaternion" in ee,
            get: ee => ee.reIntegrateRotationIntoRotationQuaternion,
            set: (ee, Me) => {
              ee.reIntegrateRotationIntoRotationQuaternion = Me
            }
          },
          metadata: ge
        }, le, Ge), ge && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ge
        })
      })(), ee.BILLBOARDMODE_NONE = 0, ee.BILLBOARDMODE_X = 1, ee.BILLBOARDMODE_Y = 2, ee.BILLBOARDMODE_Z = 4, ee.BILLBOARDMODE_ALL = 7, ee.BILLBOARDMODE_USE_POSITION = 128, ee.BillboardUseParentOrientation = !1, ee._TmpRotation = Ke.g.Zero(), ee._TmpScaling = Ke.v.Zero(), ee._TmpTranslation = Ke.v.Zero(), ee._TmpRHRestore = Ke.e.Scaling(1, 1, -1), ee._LookAtVectorCache = new Ke.v(0, 0, 0), ee._RotationAxisCache = new Ke.g, ee
    })();

    function Oe(ee, Me, Pe) {
      const Be = ge.e.Parse((() => new me(ee.name, Me)), ee, Me, Pe);
      if (ee.localMatrix ? Be.setPreTransformMatrix(Ke.e.FromArray(ee.localMatrix)) : ee.pivotMatrix && Be.setPivotMatrix(Ke.e.FromArray(ee.pivotMatrix)), Be.qD(ee.isEnabled), Be._waitingParsedUniqueId = ee.uniqueId, void 0 !== ee.parentId && (Be._waitingParentId = ee.parentId), void 0 !== ee.parentInstanceIndex && (Be._waitingParentInstanceIndex = ee.parentInstanceIndex), ee.fY && (Be._waitingFreezeWorldMatrix = ee.fY), ee.animations) {
        for (let Me = 0; Me < ee.animations.length; Me++) {
          const Pe = ee.animations[Me],
            fe = (0, ie.e)("BABYLON.Animation");
          fe && Be.animations.push(fe.Parse(Pe))
        }
        ke.c.ParseAnimationRanges(Be, ee, Me)
      }
      return ee.autoAnimate && Me.beginAnimation(Be, ee.autoAnimateFrom, ee.autoAnimateTo, ee.autoAnimateLoop, ee.autoAnimateSpeed || 1), Be
    }
    let Re = !1;

    function ue() {
      Re || (Re = !0, me.Parse = Oe)
    }(Be = me.prototype).Ip ?? (Be.Ip = (0, de.g)("TransformNode", "Ip")), (fe = me.prototype).applyImpulse ?? (fe.applyImpulse = (0, de.g)("TransformNode", "applyImpulse")), (Ee = me.prototype).applyAngularImpulse ?? (Ee.applyAngularImpulse = (0, de.g)("TransformNode", "applyAngularImpulse")), (Ne = me.prototype).applyTorque ?? (Ne.applyTorque = (0, de.g)("TransformNode", "applyTorque")), Object.getOwnPropertyDescriptor(me.prototype, "physicsBody") || Object.defineProperty(me.prototype, "physicsBody", (0, de.f)("TransformNode", "physicsBody"))
  },
  43416: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      try {
        const Be = ee.next();
        Be.done ? Me(Be) : Be.value ? Be.value.then((() => {
          Be.value = void 0, Me(Be)
        }), Pe) : Me(Be)
      } catch (Be) {
        Pe(Be)
      }
    }

    function fe() {
      let ee, Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
      return (Pe, fe, Ee) => {
        const Ne = performance.now();
        void 0 === ee || Ne - ee > Me ? (ee = Ne, setTimeout((() => {
          Be(Pe, fe, Ee)
        }), 0)) : Be(Pe, fe, Ee)
      }
    }

    function Ee(ee, Me, Pe, Be, fe) {
      const Ee = () => {
        let Ne;
        const Qe = ee => {
          ee.done ? Pe(ee.value) : void 0 === Ne ? Ne = !0 : Ee()
        };
        do {
          Ne = void 0, fe && fe.aborted ? Be(new Error("Aborted")) : Me(ee, Qe, Be), void 0 === Ne && (Ne = !1)
        } while (Ne)
      };
      Ee()
    }

    function Ne(ee, Me) {
      let Pe;
      return Ee(ee, Be, (ee => Pe = ee), (ee => {
        throw ee
      }), Me), Pe
    }
    async function Qe(ee, Me, Pe) {
      return await new Promise(((Be, fe) => {
        Ee(ee, Me, Be, fe, Pe)
      }))
    }

    function Fe(ee, Me) {
      return function() {
        return Ne(ee(...arguments), Me)
      }
    }
    Pe.d(Me, {
      c: () => fe,
      e: () => Fe,
      f: () => Qe,
      h: () => Ne
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);