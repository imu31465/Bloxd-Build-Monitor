export const id = 630;
export const ids = [630];
export const modules = {
  54215: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => bX
    });
    var fX = CX(38580),
      aX = CX(38547),
      nX = CX(42447),
      AX = CX(42120),
      oX = CX(41911),
      iX = CX(40278),
      LX = CX(42100),
      cX = CX(42131),
      dX = CX(38561),
      hX = CX(41873),
      PX = CX(42074),
      GX = CX(42165);
    class NX {
      get renderList() {
        return this._renderList
      }
      set renderList(XX) {
        this._renderList !== XX && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), XX && (this._unObserveRenderList = (0, dX.k)(XX, this._renderListHasChanged)), this._renderList = XX)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(XX) {
        XX !== this._disableImageProcessing && (this._disableImageProcessing = XX, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(XX) {
        this._disableDepthPrePass = XX, this._renderingManager.disableDepthPrePass = XX
      }
      get name() {
        return this._name
      }
      set name(XX) {
        if (this._name !== XX) {
          if (this._name = XX, this._sceneUBOs)
            for (let XX = 0; XX < this._sceneUBOs.length; ++XX) this._sceneUBOs[XX].name = `Scene ubo #${XX} for ${this.name}`;
          if (this._scene)
            for (let XX = 0; XX < this._renderPassIds.length; ++XX) {
              const RX = this._renderPassIds[XX];
              this._engine._renderPassNames[RX] = `${this._name}#${XX}`
            }
        }
      }
      get renderPassIds() {
        return this._renderPassIds
      }
      get currentRefreshId() {
        return this._currentRefreshId
      }
      getActiveMeshes() {
        return this._activeMeshes
      }
      setMaterialForRendering(XX, RX) {
        let CX;
        CX = Array.isArray(XX) ? XX : [XX];
        for (let fX = 0; fX < CX.length; ++fX)
          for (let XX = 0; XX < this.options.numPasses; ++XX) {
            let aX = CX[fX];
            CX[fX].Ix && (aX = CX[fX].saX), aX.setMaterialForRenderPass(this._renderPassIds[XX], void 0 !== RX ? Array.isArray(RX) ? RX[XX] : RX : void 0)
          }
      }
      _freezeActiveMeshes(XX) {
        this._freezeActiveMeshesCancel = (0, hX.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, XX)
            for (let XX = 0; XX < this._activeMeshes.length; XX++) this._activeMeshes.data[XX]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((XX, RX) => {
          this._freezeActiveMeshesCancel = null, RX ? (iX.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), XX && iX.e.Error(XX)) : (iX.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), XX && (iX.e.Error(XX), XX.stack && iX.e.Error(XX.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let XX = 0; XX < this._activeMeshes.length; XX++) this._activeMeshes.data[XX]._unFreeze();
        this._isFrozen = !1
      }
      constructor(XX, RX, CX) {
        this._unObserveRenderList = null, this._renderListHasChanged = (XX, RX) => {
          const CX = this._renderList ? this._renderList.length : 0;
          if (0 === RX && CX > 0 || 0 === CX)
            for (const fX of this._scene.meshes) fX._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new fX.d, this.onAfterRenderObservable = new fX.d, this.onBeforeRenderingManagerRenderObservable = new fX.d, this.onAfterRenderingManagerRenderObservable = new fX.d, this.onInitRenderingObservable = new fX.d, this.onFinishRenderingObservable = new fX.d, this.onFastPathRenderObservable = new fX.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new PX.h(256), this._activeBoundingBoxes = new PX.h(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = XX, this._scene = RX, this._engine = this._scene.gG(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...CX
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new cX.c(RX), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const XX of this._scene.lights) XX.getTypeID() === GX.d.LIGHTTYPEID_CLUSTERED_CONTAINER && XX.isSupported && XX._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let XX = 0; XX < this.options.numPasses; ++XX) this._engine.releaseRenderPassId(this._renderPassIds[XX]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let XX = 0; XX < this.options.numPasses; ++XX) this._renderPassIds[XX] = this._engine.createRenderPassId(`${this.name}#${XX}`)
      }
      _createSceneUBO(XX, RX) {
        const CX = this._scene.gG(),
          fX = new LX.e(CX, void 0, RX, XX, void 0, !1);
        return fX.addUniform("viewProjection", 16), RX && fX.addUniform("viewProjectionR", 16), fX.addUniform("view", 16), fX.addUniform("projection", 16), fX.addUniform("vEyePosition", 4), fX.addUniform("inverseProjection", 16), fX
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const XX = this._engine._currentRenderTarget,
          RX = !(!XX || !XX.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const XX = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${XX} for ${this.name}`, RX)), this._sceneUBOIsMultiview.push(RX)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== RX && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, RX), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = RX);
        const CX = this._sceneUBOs[this._currentSceneUBOIndex++];
        return CX.unbindEffect(), CX
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(XX) {
        this._refreshRate = XX, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(XX, RX) {
        this.prepareRenderList(), this.initRender(XX, RX);
        const CX = this._checkReadiness();
        return this.finishRender(), CX
      }
      prepareRenderList() {
        const XX = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let RX = 0; RX < this._waitingRenderList.length; RX++) {
              const CX = this._waitingRenderList[RX],
                fX = XX.getMeshById(CX);
              fX && this.renderList.push(fX)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const XX = this._scene.meshes;
          for (let RX = 0; RX < XX.length; RX++) {
            const CX = XX[RX];
            this.renderListPredicate(CX) && this.renderList.push(CX)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(XX, RX) {
        const CX = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), CX && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(CX.getViewMatrix(), CX.getProjectionMatrix(!0)), this._scene._activeCamera = CX, this._engine.setViewport(CX.rigParent ? CX.rigParent.viewport : CX.viewport, XX, RX)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const XX = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (XX.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), XX._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== XX.activeCamera && XX.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), XX.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[XX], this.onBeforeRenderObservable.notifyObservers(XX);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(XX);
        else {
          const RX = this._prepareRenderingManager(XX),
            CX = this._scene.getOutlineRenderer?.(),
            fX = CX?.enabled;
          CX && (CX.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(XX), this._renderingManager.render(this.customRenderFunction, RX, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(XX), CX && (CX.enabled = fX)
        }
        RX || this.onAfterRenderObservable.notifyObservers(XX), this._engine.currentRenderPassId = CX
      }
      _checkReadiness() {
        const XX = this._scene,
          RX = this._engine.currentRenderPassId;
        let CX = !0;
        XX.getViewMatrix() || XX.updateTransformMatrix();
        const fX = this.options.numPasses;
        for (let aX = 0; aX < fX && CX; aX++) {
          const RX = this.renderList ? this.renderList : XX.frameGraph ? XX.meshes : XX.getActiveMeshes().data,
            nX = this.renderList || XX.frameGraph ? RX.length : XX.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[aX], this.onBeforeRenderObservable.notifyObservers(aX);
          let AX = null,
            oX = nX;
          this.getCustomRenderList && (AX = this.getCustomRenderList(aX, RX, nX), AX && (oX = AX.length)), AX || (AX = RX), this.options.doNotChangeAspectRatio || XX.updateTransformMatrix(!0);
          for (let XX = 0; XX < oX && CX; ++XX) {
            const RX = AX[XX];
            if (!RX.isEnabled() || RX.isBlocked || !RX.isVisible || !RX.yJ) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(RX, this.refreshRate, !0)) {
                CX = !1;
                continue
              }
            } else if (!RX.isReady(!0)) {
              CX = !1;
              continue
            }
            let fX = RX._edgesRenderer,
              aX = RX.hasThinInstances;
            if (RX.Ix) {
              const XX = RX.saX;
              XX.edgesShareWithInstances && XX._edgesRenderer?.isEnabled && (fX = XX._edgesRenderer, aX = !0)
            } else RX.HaX && RX.edgesShareWithInstances && (aX = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && fX?.isEnabled && (fX.isReady(aX) || (CX = !1))
          }
          if (this.renderParticles && XX.particlesEnabled) {
            const RX = this.particleSystemList || XX.mJ;
            for (const XX of RX) XX.isReady() || (CX = !1)
          }
          if (this.renderSprites && XX.spritesEnabled) {
            const RX = this.spriteManagerList || XX.spriteManagers;
            if (RX)
              for (const fX of RX) XX.activeCamera && 0 === (fX.layerMask & XX.activeCamera.layerMask) || fX.isReady && !fX.isReady() && (CX = !1)
          }
          this.onAfterRenderObservable.notifyObservers(aX), fX > 1 && (XX.incrementRenderId(), XX.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = RX, CX
      }
      _prepareRenderingManager() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = this._scene;
        let fX, aX, nX = null;
        const AX = this.renderList ? this.renderList : CX.frameGraph ? CX.meshes : CX.getActiveMeshes().data,
          oX = this.renderList || CX.frameGraph ? AX.length : CX.getActiveMeshes().length;
        if (this.getCustomRenderList && (nX = this.getCustomRenderList(XX, AX, oX)), nX) fX = nX.length, aX = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !RX && !this._engine.isWebGPU) return AX;
          this._defaultRenderListPrepared = !0, nX = AX, fX = oX, aX = !this.renderList || this.forceLayerMaskCheck
        }
        const iX = CX.activeCamera,
          LX = this.cameraForLOD ?? iX,
          cX = CX.getBoundingBoxRenderer?.();
        if (CX._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && cX) {
            cX.reset();
            for (let XX = 0; XX < this._activeBoundingBoxes.length; XX++) {
              const RX = this._activeBoundingBoxes.data[XX];
              cX.renderList.push(RX)
            }
          }
          return nX
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), cX && cX.reset(), this.renderMeshes) {
          const XX = CX.getRenderId(),
            RX = CX.getFrameId();
          for (let AX = 0; AX < fX; AX++) {
            const fX = nX[AX];
            if (fX && !fX.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(fX, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!fX.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let nX, AX;
              if (LX) {
                const XX = fX._internalAbstractMeshDataInfo._currentLOD.get(LX);
                XX && XX[1] === RX ? nX = XX[0] : (nX = CX.customLODSelector ? CX.customLODSelector(fX, LX) : fX.getLOD(LX), XX ? (XX[0] = nX, XX[1] = RX) : fX._internalAbstractMeshDataInfo._currentLOD.set(LX, [nX, RX]))
              } else nX = fX;
              if (!nX) continue;
              if (nX !== fX && 0 !== nX.billboardMode && nX.computeWorldMatrix(), nX._preActivateForIntermediateRendering(XX), AX = !(!aX || !iX) && 0 === (fX.layerMask & iX.layerMask), fX.isEnabled() && fX.isVisible && fX.yJ && !AX) {
                if (this._activeMeshes.push(fX), nX._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, nX !== fX && nX._activate(XX, !0), this.enableBoundingBoxRendering && cX && cX._preActiveMesh(fX), fX._activate(XX, !0) && fX.yJ.length) {
                  fX.Ix ? fX._internalAbstractMeshDataInfo._actAsRegularMesh && (nX = fX) : nX._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, nX._internalAbstractMeshDataInfo._isActiveIntermediate = !0, CX._prepareSkeleton(nX);
                  for (let XX = 0; XX < nX.yJ.length; XX++) {
                    const RX = nX.yJ[XX];
                    this.enableBoundingBoxRendering && cX && cX._evaluateSubMesh(fX, RX), this._renderingManager.dispatch(RX, nX)
                  }
                }
                fX._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && cX && RX)
          for (let dX = 0; dX < cX.renderList.length; dX++) {
            const XX = cX.renderList.data[dX];
            this._activeBoundingBoxes.push(XX)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const XX = this.particleSystemList || CX.mJ;
          for (let RX = 0; RX < XX.length; RX++) {
            const CX = XX[RX],
              fX = CX.emitter;
            CX.isStarted() && fX && (!fX.position || fX.isEnabled()) && this._renderingManager.dispatchParticles(CX)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return nX
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(XX, RX, CX, fX)
      }
      setRenderingAutoClearDepthStencil(XX, RX) {
        let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(XX, RX, CX, fX), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const XX = new NX(this.name, this._scene, this.options);
        return this.renderList && (XX.renderList = this.renderList.slice(0)), XX
      }
      dispose() {
        const XX = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          RX = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let CX = 0; CX < RX; CX++) {
          const RX = XX[CX];
          RX && void 0 !== RX.getMaterialForRenderPass(this.renderPassId) && RX.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const CX of this._sceneUBOs) CX.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === NX.REFRESHRATE_RENDER_ONCE && (this.refreshRate = NX.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    NX.REFRESHRATE_RENDER_ONCE = 0, NX.REFRESHRATE_RENDER_ONEVERYFRAME = 1, NX.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var eX = CX(41861);
    class bX extends nX.e {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(XX) {
        this._objectRenderer.renderListPredicate = XX
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(XX) {
        this._objectRenderer.renderList = XX
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(XX) {
        this._objectRenderer.particleSystemList = XX
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(XX) {
        this._objectRenderer.getCustomRenderList = XX
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(XX) {
        this._objectRenderer.renderParticles = XX
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(XX) {
        this._objectRenderer.renderSprites = XX
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(XX) {
        this._objectRenderer.enableBoundingBoxRendering = XX
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(XX) {
        this._objectRenderer.enableOutlineRendering = XX
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(XX) {
        this._objectRenderer.forceLayerMaskCheck = XX
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(XX) {
        this._objectRenderer.activeCamera = XX
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(XX) {
        this._objectRenderer.cameraForLOD = XX
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(XX) {
        this._objectRenderer.disableImageProcessing = XX
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(XX) {
        this._objectRenderer.customIsReadyFunction = XX
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(XX) {
        this._objectRenderer.customRenderFunction = XX
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(XX) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(XX)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(XX) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(XX)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(XX) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(XX)
      }
      set onClear(XX) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(XX)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(XX) {
        this._objectRenderer._waitingRenderList = XX
      }
      get renderPassId() {
        return this._objectRenderer.renderPassId
      }
      get renderPassIds() {
        return this._objectRenderer.renderPassIds
      }
      get currentRefreshId() {
        return this._objectRenderer.currentRefreshId
      }
      setMaterialForRendering(XX, RX) {
        this._objectRenderer.setMaterialForRendering(XX, RX)
      }
      get isMulti() {
        return this._renderTarget?.isMulti ?? !1
      }
      get renderTargetOptions() {
        return this._renderTargetOptions
      }
      get renderTarget() {
        return this._renderTarget
      }
      _onRatioRescale() {
        this._sizeRatio && this.resize(this._initialSizeParameter)
      }
      set boundingBoxSize(XX) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(XX)) return;
        this._boundingBoxSize = XX;
        const RX = this.Bx();
        RX && RX.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(XX, RX, CX) {
        let AX, oX, LX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          cX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          dX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          hX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          PX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : nX.e.TRILINEAR_SAMPLINGMODE,
          GX = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          eX = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          bX = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          QX = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          TX = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          uX = arguments.length > 13 ? arguments[13] : void 0,
          jX = arguments.length > 14 ? arguments[14] : void 0,
          SX = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          zX = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          WX = !0,
          ZX = !1;
        if ("object" === typeof LX) {
          const XX = LX;
          LX = !!XX.generateMipMaps, cX = XX.doNotChangeAspectRatio ?? !0, dX = XX.type ?? 0, hX = !!XX.isCube, PX = XX.samplingMode ?? nX.e.TRILINEAR_SAMPLINGMODE, GX = XX.generateDepthBuffer ?? !0, eX = !!XX.generateStencilBuffer, bX = !!XX.isMulti, QX = XX.format ?? 5, TX = !!XX.delayAllocation, uX = XX.samples, jX = XX.creationFlags, SX = !!XX.noColorAttachment, zX = !!XX.useSRGBBuffer, AX = XX.colorAttachment, WX = XX.gammaSpace ?? WX, oX = XX.existingObjectRenderer, ZX = !!XX.enableClusteredLights
        }
        if (super(null, CX, !LX, void 0, PX, void 0, void 0, void 0, void 0, QX), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new fX.d, this.onAfterUnbindObservable = new fX.d, this.onClearObservable = new fX.d, this.onResizeObservable = new fX.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = aX.r.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(CX = this.Bx())) return;
        const JX = this.Bx().gG();
        this._gammaSpace = WX, this._coordinatesMode = nX.e.PROJECTION_MODE, this.name = XX, this.isRenderTarget = !0, this._initialSizeParameter = RX, this._dontDisposeObjectRenderer = !!oX, this._processSizeParameter(RX), this._objectRenderer = oX ?? new NX(XX, CX, {
          numPasses: hX ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: cX,
          enableClusteredLights: ZX
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const XX = this._scene;
          if (!this._disableEngineStages)
            for (const RX of XX._beforeRenderTargetClearStage) RX.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(JX) : this.skipInitialClear || JX.clear(this.clearColor ?? XX.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || XX.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const RX of XX._beforeRenderTargetDrawStage) RX.action(this, this._currentFaceIndex, this._currentLayer);
          JX._debugPushGroup && JX._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (JX._debugPopGroup && JX._debugPopGroup(), !this._disableEngineStages)
            for (const RX of this._scene._afterRenderTargetDrawStage) RX.action(this, this._currentFaceIndex, this._currentLayer);
          const XX = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const RX of this._scene._afterRenderTargetPostProcessStage) RX.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = XX), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), JX) : iX.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(JX) : this.skipInitialClear || JX.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = JX.onResizeObservable.add((() => {})), this._generateMipMaps = !!LX, this._doNotChangeAspectRatio = cX, bX || (this._renderTargetOptions = {
          generateMipMaps: LX,
          type: dX,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: GX,
          generateStencilBuffer: eX,
          samples: uX,
          creationFlags: jX,
          noColorAttachment: SX,
          useSRGBBuffer: zX,
          colorAttachment: AX,
          label: this.name
        }, this.samplingMode === nX.e.NEAREST_SAMPLINGMODE && (this.wrapU = nX.e.CLAMP_ADDRESSMODE, this.wrapV = nX.e.CLAMP_ADDRESSMODE), TX || (hX ? (this._renderTarget = CX.gG().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = nX.e.INVCUBIC_MODE, this._textureMatrix = aX.b.Identity()) : this._renderTarget = CX.gG().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== uX && (this.samples = uX)))
      }
      createDepthStencilTexture() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          nX = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(XX, RX, CX, fX, aX, nX)
      }
      _processSizeParameter(XX) {
        if (XX.ratio) {
          this._sizeRatio = XX.ratio;
          const RX = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(RX.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(RX.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = XX
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(XX) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(XX))
      }
      addPostProcess(XX) {
        if (!this._postProcessManager) {
          const XX = this.Bx();
          if (!XX) return;
          this._postProcessManager = new AX.e(XX), this._postProcesses = new Array
        }
        this._postProcesses.push(XX), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (XX)
            for (const XX of this._postProcesses) XX.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(XX) {
        if (!this._postProcesses) return;
        const RX = this._postProcesses.indexOf(XX); - 1 !== RX && (this._postProcesses.splice(RX, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(XX) {
        this._objectRenderer.refreshRate = XX
      }
      _shouldRender() {
        return this._objectRenderer.shouldRender()
      }
      getRenderSize() {
        return this.getRenderWidth()
      }
      getRenderWidth() {
        return this._size.width ? this._size.width : this._size
      }
      getRenderHeight() {
        return this._size.width ? this._size.height : this._size
      }
      getRenderLayers() {
        const XX = this._size.layers;
        if (XX) return XX;
        const RX = this._size.depth;
        return RX || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(XX) {
        const RX = Math.max(1, this.getRenderSize() * XX);
        this.resize(RX)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(XX) {
        const RX = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const CX = this.Bx();
        CX && (this._processSizeParameter(XX), this._renderTarget = RX ? CX.gG().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : CX.gG().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(XX, RX)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => CX(54226))).then((XX => this._dumpTools = XX))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const XX = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), XX
      }
      _render() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = this.Bx();
        if (!CX) return;
        void 0 !== this.useCameraPostProcesses && (XX = this.useCameraPostProcesses);
        const fX = CX.gG();
        if (fX._debugPushGroup && fX._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let aX = 0; aX < 6; aX++) this._renderToTarget(aX, XX, RX), CX.incrementRenderId(), CX.resetCachedMaterial();
          else this._renderToTarget(0, XX, RX);
        else
          for (let aX = 0; aX < this.getRenderLayers(); aX++) this._renderToTarget(0, XX, RX, aX), CX.incrementRenderId(), CX.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), fX._debugPopGroup && fX._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(XX, RX) {
        const CX = XX * RX,
          fX = (0, oX.m)(CX + 16384 / (128 + CX));
        return Math.min((0, oX.d)(XX), fX)
      }
      _bindFrameBuffer() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const CX = this.Bx();
        if (!CX) return;
        const fX = CX.gG();
        this._renderTarget && fX.bindFramebuffer(this._renderTarget, this.isCube ? XX : void 0, void 0, void 0, this.ignoreCameraViewport, 0, RX)
      }
      _unbindFrameBuffer(XX, RX) {
        this._renderTarget && XX.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(RX)
        }))
      }
      _prepareFrame(XX, RX, CX, fX) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(RX, CX) : fX && XX.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(RX, CX)
      }
      _renderToTarget(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aX = this.Bx();
        if (!aX) return;
        const nX = aX.gG();
        this._currentFaceIndex = XX, this._currentLayer = fX, this._currentUseCameraPostProcess = RX, this._currentDumpForDebug = CX, this._prepareFrame(aX, XX, fX, RX), this._objectRenderer.render(XX + fX, !0), this._unbindFrameBuffer(nX, XX), this._texture && this.isCube && 5 === XX && nX.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(XX, RX, CX, fX)
      }
      setRenderingAutoClearDepthStencil(XX, RX) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(XX, RX)
      }
      clone() {
        const XX = this.getSize(),
          RX = new bX(this.name, XX, this.Bx(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return RX.hasAlpha = this.hasAlpha, RX.level = this.level, RX.coordinatesMode = this.coordinatesMode, this.renderList && (RX.renderList = this.renderList.slice(0)), RX
      }
      serialize() {
        if (!this.name) return null;
        const XX = super.serialize();
        if (XX.renderTargetSize = this.getRenderSize(), XX.renderList = [], this.renderList)
          for (let RX = 0; RX < this.renderList.length; RX++) XX.renderList.push(this.renderList[RX].id);
        return XX
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.Bx().gG().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const XX = this.Bx();
        if (!XX) return;
        let RX = XX.customRenderTargets.indexOf(this);
        RX >= 0 && XX.customRenderTargets.splice(RX, 1);
        for (const CX of XX.cameras) RX = CX.customRenderTargets.indexOf(this), RX >= 0 && CX.customRenderTargets.splice(RX, 1);
        this._renderTarget?.dispose(), this._renderTarget = null, this._texture = null, super.dispose()
      }
      _rebuild() {
        this._objectRenderer._rebuild(), this._postProcessManager && this._postProcessManager._rebuild()
      }
      freeRenderingGroups() {
        this._objectRenderer.freeRenderingGroups()
      }
      getViewCount() {
        return 1
      }
    }
    bX.REFRESHRATE_RENDER_ONCE = NX.REFRESHRATE_RENDER_ONCE, bX.REFRESHRATE_RENDER_ONEVERYFRAME = NX.REFRESHRATE_RENDER_ONEVERYFRAME, bX.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = NX.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(bX.prototype, "noPrePassRenderer") || Object.defineProperty(bX.prototype, "noPrePassRenderer", (0, eX.d)("RenderTargetTexture", "noPrePassRenderer"))
  },
  54194: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX,
      e: () => cX
    });
    var fX = CX(42111),
      aX = CX(39618),
      nX = CX(38580),
      AX = CX(41821),
      oX = CX(42292);
    const iX = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class LX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iX;
        this._fullscreenViewport = new aX.d(0, 0, 1, 1);
        const CX = RX.positions ?? iX.positions,
          nX = RX.indices ?? iX.indices;
        this.engine = XX, this._vertexBuffers = {
          [fX.i.PositionKind]: new fX.i(XX, CX, fX.i.PositionKind, !1, !1, 2)
        }, this._indexBuffer = XX.createIndexBuffer(nX), this._indexBufferLength = nX.length, this._onContextRestoredObserver = XX.OG.add((() => {
          this._indexBuffer = XX.createIndexBuffer(nX);
          for (const XX in this._vertexBuffers) {
            this._vertexBuffers[XX]._rebuild()
          }
        }))
      }
      setViewport() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(XX)
      }
      bindBuffers(XX) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, XX)
      }
      applyEffectWrapper(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = RX, this.engine.stencilState.stencilTest = CX, this.engine.enableEffect(XX.drawWrapper), this.bindBuffers(XX.effect), XX.onApplyObservable.notifyObservers({})
      }
      saveStates() {
        this._savedStateDepthTest = this.engine.depthCullingState.depthTest, this._savedStateStencilTest = this.engine.stencilState.stencilTest
      }
      restoreStates() {
        this.engine.depthCullingState.depthTest = this._savedStateDepthTest, this.engine.stencilState.stencilTest = this._savedStateStencilTest
      }
      draw() {
        this.engine.drawElementsType(0, 0, this._indexBufferLength)
      }
      _isRenderTargetTexture(XX) {
        return void 0 !== XX.renderTarget
      }
      render(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!XX.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const CX = null === RX ? null : this._isRenderTargetTexture(RX) ? RX.renderTarget : RX;
        CX && this.engine.bindFramebuffer(CX), this.applyEffectWrapper(XX), this.draw(), CX && this.engine.unBindFramebuffer(CX), this.restoreStates()
      }
      dispose() {
        const XX = this._vertexBuffers[fX.i.PositionKind];
        XX && (XX.dispose(), delete this._vertexBuffers[fX.i.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.OG.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class cX {
      static RegisterShaderCodeProcessing(XX, RX) {
        RX ? cX._CustomShaderCodeProcessing[XX ?? ""] = RX : delete cX._CustomShaderCodeProcessing[XX ?? ""]
      }
      static _GetShaderCodeProcessing(XX) {
        return cX._CustomShaderCodeProcessing[XX] ?? cX._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(XX) {
        this.options.name = XX
      }
      isReady() {
        return this._drawWrapper.effect?.isReady() ?? !1
      }
      get drawWrapper() {
        return this._drawWrapper
      }
      get effect() {
        return this._drawWrapper.effect
      }
      set effect(XX) {
        this._drawWrapper.effect = XX
      }
      constructor(XX) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new nX.d(void 0, !0), this.onApplyObservable = new nX.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...XX,
          name: XX.name || "effectWrapper",
          engine: XX.engine,
          uniforms: XX.uniforms || XX.uniformNames || [],
          uniformNames: void 0,
          samplers: XX.samplers || XX.samplerNames || [],
          samplerNames: void 0,
          attributeNames: XX.attributeNames || ["position"],
          uniformBuffers: XX.uniformBuffers || [],
          defines: XX.defines || "",
          useShaderStore: XX.useShaderStore || !1,
          vertexUrl: XX.vertexUrl || XX.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: XX.fragmentShader || "pass",
          indexParameters: XX.indexParameters,
          blockCompilation: XX.blockCompilation || !1,
          shaderLanguage: XX.shaderLanguage || 0,
          onCompiled: XX.onCompiled || void 0,
          extraInitializations: XX.extraInitializations || void 0,
          extraInitializationsAsync: XX.extraInitializationsAsync || void 0,
          useAsPostProcess: XX.useAsPostProcess ?? !1,
          allowEmptySourceTexture: XX.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), XX.vertexUrl || XX.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.OG.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new oX.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const RX = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, RX, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fX = arguments.length > 2 ? arguments[2] : void 0,
          aX = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, aX && this._importPromises.push(...aX);
        const nX = this.options.engine.isWebGPU && !cX.ForceGLSL;
        this._gatherImports(nX, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(nX && this._webGPUReady ? CX.e(682).then((() => CX(64915))) : CX.e(672).then((() => CX(64789)))), void 0 !== fX && fX(nX, this._importPromises), nX && this._webGPUReady && (this.options.shaderLanguage = 1), XX || this.updateEffect(RX)
      }
      updateEffect() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fX = arguments.length > 3 ? arguments[3] : void 0,
          aX = arguments.length > 4 ? arguments[4] : void 0,
          nX = arguments.length > 5 ? arguments[5] : void 0,
          oX = arguments.length > 6 ? arguments[6] : void 0,
          iX = arguments.length > 7 ? arguments[7] : void 0;
        const LX = cX._GetShaderCodeProcessing(this.name);
        if (LX?.defineCustomBindings) {
          const fX = RX?.slice() ?? [];
          fX.push(...this.options.uniforms);
          const aX = CX?.slice() ?? [];
          aX.push(...this.options.samplers), XX = LX.defineCustomBindings(this.name, XX, fX, aX), RX = fX, CX = aX
        }
        this.options.defines = XX || "";
        const dX = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let hX;
        hX = this.options.extraInitializationsAsync ? async () => {
          await (dX?.()), await this.options.extraInitializationsAsync()
        }: dX, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: oX ?? this._shaderPath.vertex,
          fragment: iX ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: RX || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: CX || this.options.samplers,
          defines: null !== XX ? XX : "",
          fallbacks: null,
          onCompiled: aX ?? this.options.onCompiled,
          onError: nX ?? null,
          indexParameters: fX || this.options.indexParameters,
          processCodeAfterIncludes: LX?.processCodeAfterIncludes ? (XX, RX) => LX.processCodeAfterIncludes(this.name, XX, RX) : null,
          processFinalCode: LX?.processFinalCode ? (XX, RX) => LX.processFinalCode(this.name, XX, RX) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: hX
        }, this.options.engine) : this._drawWrapper.effect = new AX.c(this._shaderPath, this.options.attributeNames, RX || this.options.uniforms, CX || this.options.samplerNames, this.options.engine, XX, void 0, aX || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, hX), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !XX && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), cX._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.gG().OG.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    cX.ForceGLSL = !1, cX._CustomShaderCodeProcessing = {}
  },
  54226: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      Dispose: () => QX,
      DumpData: () => bX,
      DumpDataAsync: () => eX,
      DumpFramebuffer: () => NX,
      DumpTools: () => TX,
      EncodeImageAsync: () => GX,
      RegisterDumpTools: () => jX
    });
    var fX = CX(41969),
      aX = CX(54194),
      nX = CX(42064),
      AX = CX(38584),
      oX = CX(38574),
      iX = CX(40278),
      LX = CX(42040),
      cX = CX(41975);
    let dX = null;
    async function hX() {
      return dX || (dX = async function() {
        const XX = oX.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        XX instanceof OffscreenCanvas && iX.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: RX
        } = await Promise.resolve().then((() => CX(41818)));
        if (!RX.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const fX = new RX(XX, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        oX.b.Instances.pop(), oX.b.OnEnginesDisposedObservable.add((XX => {
          fX && XX !== fX && !fX.mp && 0 === oX.b.Instances.length && QX()
        })), fX.getCaps().parallelShaderCompile = void 0;
        const nX = new aX.b(fX),
          {
            passPixelShader: AX
          } = await CX.e(690).then((() => CX(64969))),
          LX = new aX.e({
            engine: fX,
            name: AX.name,
            fragmentShader: AX.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: XX,
          dumpEngine: {
            engine: fX,
            renderer: nX,
            wrapper: LX
          }
        }
      }()), await dX
    }
    let PX = (() => {
      var XX;
      let RX, CX = [];
      return XX = class {
        static async EncodeImageAsync(XX, RX, CX, fX, aX, AX) {
          const oX = await hX(),
            iX = oX.dumpEngine;
          iX.engine.setSize(RX, CX, !0);
          const LX = iX.engine.createRawTexture(XX, RX, CX, 5, !1, !aX, 1);
          return iX.renderer.setViewport(), iX.renderer.applyEffectWrapper(iX.wrapper), iX.wrapper.effect._bindTexture("textureSampler", LX), iX.renderer.draw(), LX.dispose(), await new Promise(((XX, RX) => {
            nX.h.ToBlob(oX.canvas, (CX => {
              CX ? XX(CX) : RX(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), fX, AX)
          }))
        }
      }, (() => {
        const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RX = [cX.g], (0, fX.j)(XX, null, RX, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: XX => "EncodeImageAsync" in XX,
            get: XX => XX.EncodeImageAsync
          },
          metadata: aX
        }, null, CX), aX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aX
        }), (0, fX.k)(XX, CX)
      })(), XX
    })();
    const GX = PX.EncodeImageAsync;
    async function NX(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        nX = arguments.length > 5 ? arguments[5] : void 0,
        AX = arguments.length > 6 ? arguments[6] : void 0;
      const oX = await CX.readPixels(0, 0, XX, RX);
      bX(XX, RX, new Uint8Array(oX.buffer), fX, aX, nX, !0, void 0, AX)
    }
    async function eX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aX = arguments.length > 4 ? arguments[4] : void 0,
        oX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        cX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        dX = arguments.length > 7 ? arguments[7] : void 0;
      if (CX instanceof Float32Array) {
        const XX = new Uint8Array(CX.length);
        let RX = CX.length;
        for (; RX--;) {
          const fX = CX[RX];
          XX[RX] = Math.round(255 * (0, AX.Clamp)(fX))
        }
        CX = XX
      }
      const hX = await PX.EncodeImageAsync(CX, XX, RX, fX, oX, dX);
      void 0 !== aX && nX.h.DownloadBlob(hX, aX), hX.type !== fX && iX.e.Warn(`DumpData: The requested mimeType '${fX}' is not supported. The result has mimeType '${hX.type}' instead.`);
      const GX = await hX.arrayBuffer();
      return cX ? GX : `data:${fX};base64,${(0,LX.l)(GX)}`
    }

    function bX(XX, RX, CX, fX) {
      let aX = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== aX || fX || (aX = ""), eX(XX, RX, CX, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", aX, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((XX => {
        fX && fX(XX)
      }))
    }

    function QX() {
      dX && (dX?.then((XX => {
        XX.canvas instanceof HTMLCanvasElement && XX.canvas.remove(), XX.dumpEngine && (XX.dumpEngine.engine.dispose(), XX.dumpEngine.renderer.dispose(), XX.dumpEngine.wrapper.dispose())
      })), dX = null)
    }
    const TX = {
      DumpData: bX,
      DumpDataAsync: eX,
      DumpFramebuffer: NX,
      Dispose: QX
    };
    let uX = !1;

    function jX() {
      if (uX) return;
      uX = !0;
      nX.h.DumpData = bX, nX.h.DumpDataAsync = eX, nX.h.DumpFramebuffer = NX
    }
  },
  54209: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => PX,
      g: () => GX,
      h: () => NX
    });
    var fX = CX(42447),
      aX = CX(54215),
      nX = CX(41969),
      AX = CX(54192),
      oX = CX(41994),
      iX = CX(54223),
      LX = CX(41975);
    class cX extends AX.b {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(XX, RX) {
        let CX = arguments.length > 4 ? arguments[4] : void 0;
        const fX = {
          size: "number" === typeof RX ? RX : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: CX,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...RX
        };
        super(XX, iX.i.FragmentUrl, {
          effectWrapper: "number" !== typeof RX && RX.effectWrapper ? void 0 : new iX.i(XX, CX, fX),
          ...fX
        })
      }
      static _Parse(XX, RX, CX, fX) {
        return oX.d.Parse((() => new cX(XX.name, XX.options, RX, XX.renderTargetSamplingMode, XX._engine, XX.reusable)), XX, CX, fX)
      }
    }(() => {
      var XX;
      let RX, CX = AX.b,
        fX = [];
      XX = class extends CX {
        get face() {
          return this._effectWrapper.face
        }
        set face(XX) {
          this._effectWrapper.face = XX
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(XX, RX) {
          let CX = arguments.length > 4 ? arguments[4] : void 0;
          const aX = {
            size: "number" === typeof RX ? RX : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: CX,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...RX
          };
          super(XX, iX.i.FragmentUrl, {
            effectWrapper: "number" !== typeof RX && RX.effectWrapper ? void 0 : new iX.e(XX, CX, aX),
            ...aX
          }), (0, nX.k)(this, fX)
        }
        static _Parse(RX, CX, fX, aX) {
          return oX.d.Parse((() => new XX(RX.name, RX.options, CX, RX.renderTargetSamplingMode, RX._engine, RX.reusable)), RX, fX, aX)
        }
      }, (() => {
        const aX = "function" === typeof Symbol && Symbol.metadata ? Object.create(CX[Symbol.metadata] ?? null) : void 0;
        RX = [(0, LX.H)()], (0, nX.j)(XX, null, RX, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: XX => "face" in XX,
            get: XX => XX.face
          },
          metadata: aX
        }, null, fX), aX && Object.defineProperty(XX, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aX
        })
      })()
    })();
    var dX = CX(38584),
      hX = CX(42047);

    function PX(XX, RX, CX, fX, aX, nX, oX, iX) {
      const LX = RX.gG();
      return RX.isReady = !1, aX = aX ?? RX.samplingMode, fX = fX ?? RX.type, nX = nX ?? RX.format, oX = oX ?? RX.width, iX = iX ?? RX.height, -1 === fX && (fX = 0), new Promise((cX => {
        const dX = new AX.b("postprocess", XX, null, null, 1, null, aX, LX, !1, void 0, fX, void 0, null, !1, nX);
        dX.externalTextureSamplerBinding = !0;
        const hX = LX.createRenderTargetTexture({
          width: oX,
          height: iX
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: aX,
          type: fX,
          format: nX
        });
        dX.onEffectCreatedObservable.addOnce((XX => {
          XX.executeWhenCompiled((() => {
            dX.onApply = XX => {
              XX._bindTexture("textureSampler", RX), XX.setFloat2("scale", 1, 1)
            }, CX.postProcessManager.directRender([dX], hX, !0), LX.restoreDefaultFramebuffer(), LX._releaseTexture(RX), dX && dX.dispose(), hX._swapAndDie(RX), RX.type = fX, RX.format = 5, RX.isReady = !0, cX(RX)
          }))
        }))
      }))
    }
    async function GX(XX, RX, nX) {
      let oX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        iX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        LX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        cX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(XX) {
        if (XX.isReady()) return;
        if (XX.loadingError) throw new Error(XX.errorObject?.message || `Texture ${XX.name} errored while loading.`);
        const RX = XX.onLoadObservable;
        if (RX) return await new Promise((XX => RX.addOnce((() => XX()))));
        const CX = XX._texture?.onLoadedObservable;
        if (CX) return await new Promise((XX => CX.addOnce((() => XX()))));
        throw new Error(`Cannot determine readiness of texture ${XX.name}.`)
      }(XX);
      const hX = XX.getInternalTexture(),
        PX = XX.is3D || !!hX?.is3D,
        {
          width: GX,
          height: NX
        } = XX.getSize(),
        eX = RX ?? GX,
        bX = nX ?? NX;
      if (LX || PX || function(XX) {
          switch (XX) {
            case 36492:
            case 36493:
            case 36495:
            case 36494:
            case 33779:
            case 35919:
            case 33778:
            case 35918:
            case 33777:
            case 33776:
            case 35917:
            case 35916:
            case 37808:
            case 37809:
            case 37810:
            case 37811:
            case 37812:
            case 37813:
            case 37814:
            case 37815:
            case 37816:
            case 37817:
            case 37818:
            case 37819:
            case 37820:
            case 37821:
            case 37840:
            case 37841:
            case 37842:
            case 37843:
            case 37844:
            case 37845:
            case 37846:
            case 37847:
            case 37848:
            case 37849:
            case 37850:
            case 37851:
            case 37852:
            case 37853:
            case 36196:
            case 37492:
            case 37493:
            case 37494:
            case 37495:
            case 37496:
            case 37497:
              return !0;
            default:
              return !1
          }
        }(XX.textureFormat) || eX !== GX || bX !== NX) {
        if (XX.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${LX?"RTT":"compression"} is not supported.`);
        return await async function(XX, RX, nX, oX, iX) {
          let LX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const cX = XX.Bx(),
            dX = cX.gG(),
            hX = XX.getInternalTexture(),
            PX = XX.is3D || !!hX?.is3D;
          let GX;
          if (dX.isWebGPU ? PX ? await CX.e(686).then((() => CX(64948))) : XX.isCube ? await CX.e(687).then((() => CX(64956))) : await CX.e(688).then((() => CX(64958))) : PX ? await CX.e(683).then((() => CX(64929))) : XX.isCube ? await CX.e(684).then((() => CX(64938))) : await CX.e(685).then((() => CX(64946))), PX) GX = new AX.b("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: fX.e.NEAREST_NEAREST_MIPNEAREST,
            engine: dX,
            shaderLanguage: dX.isWebGPU ? 1 : 0
          });
          else if (XX.isCube) {
            const XX = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            GX = new AX.b("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: fX.e.NEAREST_NEAREST_MIPNEAREST,
              engine: dX,
              defines: XX[oX],
              shaderLanguage: dX.isWebGPU ? 1 : 0
            })
          } else GX = new AX.b("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: fX.e.NEAREST_NEAREST_MIPNEAREST,
            engine: dX,
            shaderLanguage: dX.isWebGPU ? 1 : 0
          });
          await new Promise((XX => {
            GX.onEffectCreatedObservable.addOnce((RX => {
              RX.executeWhenCompiled((() => {
                XX(0)
              }))
            }))
          }));
          const NX = new aX.c("temp", {
            width: RX,
            height: nX
          }, cX, !1);
          GX.onApply = function(RX) {
            RX.setTexture("textureSampler", XX), RX.setFloat("lod", iX), RX.setInt("gamma", XX.gammaSpace ? 1 : 0), PX && RX.setFloat("slice", LX)
          };
          try {
            if (NX.renderTarget && hX) {
              const CX = hX.samplingMode;
              0 !== iX ? XX.updateSamplingMode(fX.e.NEAREST_NEAREST_MIPNEAREST) : XX.updateSamplingMode(fX.e.NEAREST_NEAREST), cX.postProcessManager.directRender([GX], NX.renderTarget, !0), XX.updateSamplingMode(CX);
              const aX = await dX.readPixels(0, 0, RX, nX),
                AX = new Uint8Array(aX.buffer, aX.byteOffset, aX.byteLength);
              return dX.unBindFramebuffer(NX.renderTarget), AX
            }
            throw Error("Render to texture failed.")
          } finally {
            NX.dispose(), GX.dispose()
          }
        }(XX, eX, bX, oX, iX, cX)
      }
      let QX = await XX.readPixels(oX, iX);
      if (!QX) throw new Error(`Failed to read pixels from texture ${XX.name}.`);
      if (QX instanceof Float32Array) {
        const XX = new Uint8Array(QX.length);
        let RX = QX.length;
        for (; RX--;) {
          const CX = QX[RX];
          XX[RX] = Math.round(255 * (0, dX.Clamp)(CX))
        }
        QX = XX
      }
      const TX = eX * bX,
        uX = 4 * TX;
      if (QX.length !== uX) {
        const XX = 0 === TX ? 0 : QX.length / TX;
        if (1 === XX || 2 === XX || 3 === XX) {
          const RX = new Uint8Array(uX);
          for (let CX = 0, fX = 0, aX = 0; CX < TX; CX++, aX += 4) {
            const CX = QX[fX++];
            if (1 === XX) {
              RX[aX] = CX, RX[aX + 1] = CX, RX[aX + 2] = CX, RX[aX + 3] = 255;
              continue
            }
            const nX = QX[fX++];
            2 !== XX ? (RX[aX] = CX, RX[aX + 1] = nX, RX[aX + 2] = QX[fX++], RX[aX + 3] = 255) : (RX[aX] = CX, RX[aX + 1] = nX, RX[aX + 2] = 0, RX[aX + 3] = 255)
          }
          return RX
        }
      }
      return QX
    }
    const NX = {
      CreateResizedCopy: function(XX, RX, CX) {
        let nX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const AX = XX.Bx(),
          oX = AX.gG(),
          iX = new aX.c("resized" + XX.name, {
            width: RX,
            height: CX
          }, AX, !XX.noMipmap, !0, XX._texture.type, !1, XX.samplingMode, !1);
        iX.wrapU = XX.wrapU, iX.wrapV = XX.wrapV, iX.uOffset = XX.uOffset, iX.vOffset = XX.vOffset, iX.uScale = XX.uScale, iX.vScale = XX.vScale, iX.uAng = XX.uAng, iX.vAng = XX.vAng, iX.wAng = XX.wAng, iX.coordinatesIndex = XX.coordinatesIndex, iX.level = XX.level, iX.anisotropicFilteringLevel = XX.anisotropicFilteringLevel, iX._texture.isReady = !1, XX.wrapU = fX.e.CLAMP_ADDRESSMODE, XX.wrapV = fX.e.CLAMP_ADDRESSMODE;
        const LX = new cX("pass", 1, null, nX ? fX.e.BILINEAR_SAMPLINGMODE : fX.e.NEAREST_SAMPLINGMODE, oX, !1, 0);
        return LX.externalTextureSamplerBinding = !0, LX.onEffectCreatedObservable.addOnce((RX => {
          RX.executeWhenCompiled((() => {
            LX.onApply = function(RX) {
              RX.setTexture("textureSampler", XX)
            };
            const RX = iX.renderTarget;
            RX && (AX.postProcessManager.directRender([LX], RX), oX.unBindFramebuffer(RX), iX.disposeFramebufferObjects(), LX.dispose(), iX.getInternalTexture().isReady = !0)
          }))
        })), iX
      },
      ApplyPostProcess: PX,
      ToHalfFloat: hX.h,
      FromHalfFloat: hX.c,
      GetTextureDataAsync: GX
    }
  },
  54192: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => GX
    });
    var fX = CX(41969),
      aX = CX(42074),
      nX = CX(38580),
      AX = CX(38547),
      oX = CX(41821),
      iX = CX(41975),
      LX = CX(41994),
      cX = CX(38593),
      dX = CX(41880),
      hX = CX(41911),
      PX = CX(54194);
    let GX = (() => {
        var XX;
        let RX, oX, dX, GX, NX, bX, QX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX = [],
          VX = [],
          MX = [],
          UX = [],
          FX = [],
          xX = [],
          yX = [],
          kX = [],
          mX = [],
          vX = [],
          KX = [],
          qX = [],
          lX = [],
          YX = [],
          DX = [],
          IX = [],
          wX = [],
          HX = [],
          sX = [],
          OX = [],
          gX = [],
          EX = [],
          tX = [],
          rX = [],
          XR = [],
          RR = [],
          CR = [],
          fR = [],
          aR = [];
        return XX = class {
          static get ForceGLSL() {
            return PX.e.ForceGLSL
          }
          static set ForceGLSL(XX) {
            PX.e.ForceGLSL = XX
          }
          static RegisterShaderCodeProcessing(XX, RX) {
            PX.e.RegisterShaderCodeProcessing(XX, RX)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(XX) {
            this._effectWrapper.name = XX
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(XX) {
            this._effectWrapper.alphaMode = XX
          }
          get samples() {
            return this._samples
          }
          set samples(XX) {
            this._samples = Math.min(XX, this._engine.getCaps().maxMSAASamples), this._textures.forEach((XX => {
              XX.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(XX) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), XX && (this._onActivateObserver = this.onActivateObservable.add(XX))
          }
          set onSizeChanged(XX) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(XX)
          }
          set onApply(XX) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(XX)
          }
          set onBeforeRender(XX) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(XX)
          }
          set onAfterRender(XX) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(XX)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(XX) {
            this._forcedOutputTexture = XX
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.yE
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.LXX(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(RX, CX, oX, iX, LX, cX) {
            let dX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              hX = arguments.length > 7 ? arguments[7] : void 0,
              GX = arguments.length > 8 ? arguments[8] : void 0,
              NX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              bX = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              QX = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              TX = arguments.length > 12 ? arguments[12] : void 0,
              uX = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              jX = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              SX = arguments.length > 15 ? arguments[15] : void 0,
              zX = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, fX.k)(this, BX), null), this.uniqueId = (0, fX.k)(this, VX, void 0), this.width = ((0, fX.k)(this, MX), (0, fX.k)(this, UX, -1)), this.height = ((0, fX.k)(this, FX), (0, fX.k)(this, xX, -1)), this.nodeMaterialSource = ((0, fX.k)(this, yX), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, fX.k)(this, kX, void 0), this.clearColor = ((0, fX.k)(this, mX), (0, fX.k)(this, vX, void 0)), this.autoClear = ((0, fX.k)(this, KX), (0, fX.k)(this, qX, !0)), this.forceAutoClearInAlphaMode = ((0, fX.k)(this, lX), (0, fX.k)(this, YX, !1)), this.alphaConstants = ((0, fX.k)(this, DX), (0, fX.k)(this, IX, void 0)), this.animations = ((0, fX.k)(this, wX), []), this.enablePixelPerfectMode = (0, fX.k)(this, HX, !1), this.forceFullscreenViewport = ((0, fX.k)(this, sX), (0, fX.k)(this, OX, !0)), this.inspectableCustomProperties = (0, fX.k)(this, gX), this.scaleMode = (0, fX.k)(this, EX, 1), this.alwaysForcePOT = ((0, fX.k)(this, tX), (0, fX.k)(this, rX, !1)), this._samples = ((0, fX.k)(this, XR), (0, fX.k)(this, RR, 1)), this.adaptScaleToCurrentViewport = ((0, fX.k)(this, CR), (0, fX.k)(this, fR, !1)), this.doNotSerialize = ((0, fX.k)(this, aR), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new aX.h(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new AX.n(1, 1), this._texelSize = AX.n.Zero(), this.onActivateObservable = new nX.d, this.onSizeChangedObservable = new nX.d, this.onApplyObservable = new nX.d, this.onBeforeRenderObservable = new nX.d, this.onAfterRenderObservable = new nX.d, this.vx = new nX.d, eX();
            let WX, ZX = 1,
              JX = null;
            if (oX && !Array.isArray(oX)) {
              const XX = oX;
              oX = XX.uniforms ?? null, iX = XX.samplers ?? null, ZX = XX.size ?? 1, cX = XX.camera ?? null, dX = XX.samplingMode ?? 1, hX = XX.engine, GX = XX.reusable, NX = Array.isArray(XX.defines) ? XX.defines.join("\n") : XX.defines ?? null, bX = XX.textureType ?? 0, QX = XX.vertexUrl ?? "postprocess", TX = XX.indexParameters, uX = XX.blockCompilation ?? !1, jX = XX.textureFormat ?? 5, SX = XX.shaderLanguage ?? 0, JX = XX.uniformBuffers ?? null, zX = XX.extraInitializations, WX = XX.effectWrapper
            } else LX && (ZX = "number" === typeof LX ? LX : {
              width: LX.width,
              height: LX.height
            });
            if (this._useExistingThinPostProcess = !!WX, this._effectWrapper = WX ?? new PX.e({
                name: RX,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: CX,
                engine: hX || cX?.Bx().gG(),
                uniforms: oX,
                samplers: iX,
                uniformBuffers: JX,
                defines: NX,
                vertexUrl: QX,
                indexParameters: TX,
                blockCompilation: !0,
                shaderLanguage: SX,
                extraInitializations: void 0
              }), this.name = RX, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != cX ? (this.yE = cX, this._scene = cX.Bx(), cX.attachPostProcess(this), this._engine = this._scene.gG(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : hX && (this._engine = hX, this._engine.postProcesses.push(this)), this._options = ZX, this.renderTargetSamplingMode = dX || 1, this._reusable = GX || !1, this._textureType = bX, this._textureFormat = jX, this._shaderLanguage = SX || 0, this._samplers = iX || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = CX, this._vertexUrl = QX, this._parameters = oX || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = JX || [], this._indexParameters = TX, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const RX = [];
              this._gatherImports(this._engine.isWebGPU && !XX.ForceGLSL, RX), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(uX, NX, zX, RX)
            }
          }
          _gatherImports() {
            let XX = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? XX.push(Promise.all([CX.e(682).then((() => CX(64915)))])) : XX.push(Promise.all([CX.e(672).then((() => CX(64789)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          gG() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(XX) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = XX, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new aX.h(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              fX = arguments.length > 3 ? arguments[3] : void 0,
              aX = arguments.length > 4 ? arguments[4] : void 0,
              nX = arguments.length > 5 ? arguments[5] : void 0,
              AX = arguments.length > 6 ? arguments[6] : void 0,
              oX = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(XX, RX, CX, fX, aX, nX, AX, oX), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(XX, RX) {
            let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let aX = 0; aX < this._textureCache.length; aX++)
              if (this._textureCache[aX].texture.width === XX.width && this._textureCache[aX].texture.height === XX.height && this._textureCache[aX].postProcessChannel === CX && this._textureCache[aX].texture._generateDepthBuffer === RX.generateDepthBuffer && this._textureCache[aX].texture.samples === RX.samples) return this._textureCache[aX].texture;
            const fX = this._engine.createRenderTargetTexture(XX, RX);
            return this._textureCache.push({
              texture: fX,
              postProcessChannel: CX,
              lastUsedRenderId: -1
            }), fX
          }
          _flushTextureCache() {
            const XX = this._renderId;
            for (let RX = this._textureCache.length - 1; RX >= 0; RX--)
              if (XX - this._textureCache[RX].lastUsedRenderId > 100) {
                let XX = !1;
                for (let CX = 0; CX < this._textures.length; CX++)
                  if (this._textures.data[CX] === this._textureCache[RX].texture) {
                    XX = !0;
                    break
                  } XX || (this._textureCache[RX].texture.dispose(), this._textureCache.splice(RX, 1))
              }
          }
          resize(XX, RX) {
            let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = XX, this.height = RX;
            let nX = null;
            if (CX)
              for (let iX = 0; iX < CX._postProcesses.length; iX++)
                if (null !== CX._postProcesses[iX]) {
                  nX = CX._postProcesses[iX];
                  break
                } const AX = {
                width: this.width,
                height: this.height
              },
              oX = {
                generateMipMaps: fX,
                generateDepthBuffer: aX || nX === this,
                generateStencilBuffer: (aX || nX === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(AX, oX, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(AX, oX, 1)), this._texelSize.LXX(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let XX;
            if (this._shareOutputWithPostProcess) XX = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) XX = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let RX;
              XX = this.inputTexture;
              for (let CX = 0; CX < this._textureCache.length; CX++)
                if (this._textureCache[CX].texture === XX) {
                  RX = this._textureCache[CX];
                  break
                } RX && (RX.lastUsedRenderId = this._renderId)
            }
            return XX
          }
          activate(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              CX = arguments.length > 2 ? arguments[2] : void 0;
            const fX = null === XX || void 0 !== XX.cameraRigMode ? XX || this.yE : null,
              aX = fX?.Bx() ?? XX,
              nX = aX.gG(),
              AX = nX.getCaps().maxTextureSize,
              oX = (RX ? RX.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              iX = (RX ? RX.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let LX = this._options.width || oX,
              cX = this._options.height || iX;
            const dX = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let PX = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const XX = nX.currentViewport;
                XX && (LX *= XX.width, cX *= XX.height)
              }(dX || this.alwaysForcePOT) && (this._options.width || (LX = nX.needPOTTextures ? (0, hX.h)(LX, AX, this.scaleMode) : LX), this._options.height || (cX = nX.needPOTTextures ? (0, hX.h)(cX, AX, this.scaleMode) : cX)), this.width === LX && this.height === cX && (PX = this._getTarget()) || this.resize(LX, cX, fX, dX, CX), this._textures.forEach((XX => {
                XX.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(XX, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return PX || (PX = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.LXX(oX / LX, iX / cX), this._engine.bindFramebuffer(PX, 0, oX, iX, this.forceFullscreenViewport)) : (this._scaleRatio.LXX(1, 1), this._engine.bindFramebuffer(PX, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(fX), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : aX.clearColor, aX._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), PX
          }
          get isSupported() {
            return this._effectWrapper.drawWrapper.effect.isSupported
          }
          get aspectRatio() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.aspectRatio : this._forcedOutputTexture ? this._forcedOutputTexture.width / this._forcedOutputTexture.height : this.width / this.height
          }
          isReady() {
            return this._effectWrapper.isReady()
          }
          apply() {
            if (!this._effectWrapper.isReady()) return null;
            let XX;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.gG().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), XX = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", XX?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let XX = this._textureCache.length - 1; XX >= 0; XX--) this._textureCache[XX].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(XX) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = XX.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(XX) {
            let RX;
            if (XX = XX || this.yE, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (RX = this._parentContainer.postProcesses.indexOf(this), RX > -1 && this._parentContainer.postProcesses.splice(RX, 1), this._parentContainer = null), RX = this._engine.postProcesses.indexOf(this), -1 !== RX && this._engine.postProcesses.splice(RX, 1), this.vx.notifyObservers(), XX) {
              if (XX.detachPostProcess(this), RX = XX._postProcesses.indexOf(this), 0 === RX && XX._postProcesses.length > 0) {
                const XX = this.yE._getFirstPostProcess();
                XX && XX.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const XX = LX.d.Serialize(this),
              RX = this.getCamera() || this._scene && this._scene.activeCamera;
            return XX.customType = "BABYLON." + this.getClassName(), XX.cameraId = RX ? RX.id : null, XX.reusable = this._reusable, XX.textureType = this._textureType, XX.fragmentUrl = this._fragmentUrl, XX.parameters = this._parameters, XX.samplers = this._samplers, XX.uniformBuffers = this._uniformBuffers, XX.options = this._options, XX.defines = this._postProcessDefines, XX.textureFormat = this._textureFormat, XX.vertexUrl = this._vertexUrl, XX.indexParameters = this._indexParameters, XX
          }
          clone() {
            const RX = this.serialize();
            RX._engine = this._engine, RX.cameraId = null;
            const CX = XX.Parse(RX, this._scene, "");
            return CX ? (CX.onActivateObservable = this.onActivateObservable.clone(), CX.onSizeChangedObservable = this.onSizeChangedObservable.clone(), CX.onApplyObservable = this.onApplyObservable.clone(), CX.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), CX.onAfterRenderObservable = this.onAfterRenderObservable.clone(), CX._prePassEffectConfiguration = this._prePassEffectConfiguration, CX) : null
          }
          static Parse(XX, RX, CX) {
            const fX = (0, cX.e)(XX.customType);
            if (!fX || !fX._Parse) return null;
            const aX = RX ? RX.getCameraById(XX.cameraId) : null;
            return fX._Parse(XX, aX, RX, CX)
          }
          static _Parse(RX, CX, fX, aX) {
            return LX.d.Parse((() => new XX(RX.name, RX.fragmentUrl, RX.parameters, RX.samplers, RX.options, CX, RX.renderTargetSamplingMode, RX._engine, RX.reusable, RX.defines, RX.textureType, RX.vertexUrl, RX.indexParameters, !1, RX.textureFormat)), RX, fX, aX)
          }
        }, (() => {
          const CX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RX = [(0, iX.H)()], oX = [(0, iX.H)()], dX = [(0, iX.H)()], GX = [(0, iX.H)()], NX = [(0, iX.H)()], bX = [(0, iX.k)()], QX = [(0, iX.H)()], TX = [(0, iX.H)()], uX = [(0, iX.H)()], jX = [(0, iX.H)()], SX = [(0, iX.H)()], zX = [(0, iX.H)()], WX = [(0, iX.H)()], ZX = [(0, iX.H)()], JX = [(0, iX.H)("samples")], pX = [(0, iX.H)()], (0, fX.j)(XX, null, oX, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: XX => "name" in XX,
              get: XX => XX.name
            },
            metadata: CX
          }, null, BX), (0, fX.j)(XX, null, uX, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: XX => "alphaMode" in XX,
              get: XX => XX.alphaMode
            },
            metadata: CX
          }, null, BX), (0, fX.j)(null, null, RX, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: XX => "uniqueId" in XX,
              get: XX => XX.uniqueId,
              set: (XX, RX) => {
                XX.uniqueId = RX
              }
            },
            metadata: CX
          }, VX, MX), (0, fX.j)(null, null, dX, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: XX => "width" in XX,
              get: XX => XX.width,
              set: (XX, RX) => {
                XX.width = RX
              }
            },
            metadata: CX
          }, UX, FX), (0, fX.j)(null, null, GX, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: XX => "height" in XX,
              get: XX => XX.height,
              set: (XX, RX) => {
                XX.height = RX
              }
            },
            metadata: CX
          }, xX, yX), (0, fX.j)(null, null, NX, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: XX => "renderTargetSamplingMode" in XX,
              get: XX => XX.renderTargetSamplingMode,
              set: (XX, RX) => {
                XX.renderTargetSamplingMode = RX
              }
            },
            metadata: CX
          }, kX, mX), (0, fX.j)(null, null, bX, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: XX => "clearColor" in XX,
              get: XX => XX.clearColor,
              set: (XX, RX) => {
                XX.clearColor = RX
              }
            },
            metadata: CX
          }, vX, KX), (0, fX.j)(null, null, QX, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: XX => "autoClear" in XX,
              get: XX => XX.autoClear,
              set: (XX, RX) => {
                XX.autoClear = RX
              }
            },
            metadata: CX
          }, qX, lX), (0, fX.j)(null, null, TX, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: XX => "forceAutoClearInAlphaMode" in XX,
              get: XX => XX.forceAutoClearInAlphaMode,
              set: (XX, RX) => {
                XX.forceAutoClearInAlphaMode = RX
              }
            },
            metadata: CX
          }, YX, DX), (0, fX.j)(null, null, jX, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: XX => "alphaConstants" in XX,
              get: XX => XX.alphaConstants,
              set: (XX, RX) => {
                XX.alphaConstants = RX
              }
            },
            metadata: CX
          }, IX, wX), (0, fX.j)(null, null, SX, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: XX => "enablePixelPerfectMode" in XX,
              get: XX => XX.enablePixelPerfectMode,
              set: (XX, RX) => {
                XX.enablePixelPerfectMode = RX
              }
            },
            metadata: CX
          }, HX, sX), (0, fX.j)(null, null, zX, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: XX => "forceFullscreenViewport" in XX,
              get: XX => XX.forceFullscreenViewport,
              set: (XX, RX) => {
                XX.forceFullscreenViewport = RX
              }
            },
            metadata: CX
          }, OX, gX), (0, fX.j)(null, null, WX, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: XX => "scaleMode" in XX,
              get: XX => XX.scaleMode,
              set: (XX, RX) => {
                XX.scaleMode = RX
              }
            },
            metadata: CX
          }, EX, tX), (0, fX.j)(null, null, ZX, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: XX => "alwaysForcePOT" in XX,
              get: XX => XX.alwaysForcePOT,
              set: (XX, RX) => {
                XX.alwaysForcePOT = RX
              }
            },
            metadata: CX
          }, rX, XR), (0, fX.j)(null, null, JX, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: XX => "_samples" in XX,
              get: XX => XX._samples,
              set: (XX, RX) => {
                XX._samples = RX
              }
            },
            metadata: CX
          }, RR, CR), (0, fX.j)(null, null, pX, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: XX => "adaptScaleToCurrentViewport" in XX,
              get: XX => XX.adaptScaleToCurrentViewport,
              set: (XX, RX) => {
                XX.adaptScaleToCurrentViewport = RX
              }
            },
            metadata: CX
          }, fR, aR), CX && Object.defineProperty(XX, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: CX
          })
        })(), XX
      })(),
      NX = !1;

    function eX() {
      NX || (NX = !0, dX.e.prototype.setTextureFromPostProcess = function(XX, RX, CX) {
        let fX = null;
        RX && (RX._forcedOutputTexture ? fX = RX._forcedOutputTexture : RX._textures.data[RX._currentRenderTextureInd] && (fX = RX._textures.data[RX._currentRenderTextureInd])), this._bindTexture(XX, fX?.texture ?? null, CX)
      }, dX.e.prototype.setTextureFromPostProcessOutput = function(XX, RX, CX) {
        this._bindTexture(XX, RX?._outputTexture?.texture ?? null, CX)
      }, oX.c.prototype.setTextureFromPostProcess = function(XX, RX) {
        this._engine.setTextureFromPostProcess(this._samplers[XX], RX, XX)
      }, oX.c.prototype.setTextureFromPostProcessOutput = function(XX, RX) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[XX], RX, XX)
      }, (0, cX.f)("BABYLON.PostProcess", GX))
    }
  },
  54223: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      i: () => nX
    });
    var fX = CX(54194),
      aX = CX(38574);
    class nX extends fX.e {
      _gatherImports(XX, RX) {
        XX ? (this._webGPUReady = !0, RX.push(Promise.all([CX.e(689).then((() => CX(64961)))]))) : RX.push(Promise.all([CX.e(690).then((() => CX(64969)))])), super._gatherImports(XX, RX)
      }
      constructor(XX) {
        let RX = arguments.length > 2 ? arguments[2] : void 0;
        const CX = {
          name: XX,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aX.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: nX.FragmentUrl,
          ...RX
        };
        CX.engine || (CX.engine = aX.b.LastCreatedEngine), super(CX)
      }
    }
    nX.FragmentUrl = "pass";
    class AX extends fX.e {
      _gatherImports(XX, RX) {
        XX ? (this._webGPUReady = !0, RX.push(Promise.all([CX.e(691).then((() => CX(64976)))]))) : RX.push(Promise.all([CX.e(692).then((() => CX(64981)))])), super._gatherImports(XX, RX)
      }
      constructor(XX) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: XX,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aX.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: AX.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(XX) {
        if (!(XX < 0 || XX > 5)) switch (this._face = XX, this._face) {
          case 0:
            this.updateEffect("#define POSITIVEX");
            break;
          case 1:
            this.updateEffect("#define NEGATIVEX");
            break;
          case 2:
            this.updateEffect("#define POSITIVEY");
            break;
          case 3:
            this.updateEffect("#define NEGATIVEY");
            break;
          case 4:
            this.updateEffect("#define POSITIVEZ");
            break;
          case 5:
            this.updateEffect("#define NEGATIVEZ")
        }
      }
    }
    AX.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);