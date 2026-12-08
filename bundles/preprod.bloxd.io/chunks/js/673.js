export const id = 673;
export const ids = [673];
export const modules = {
  57872: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => xP
    });
    var AP = RP(40997),
      fP = RP(40968),
      sP = RP(45023),
      SP = RP(44688),
      GP = RP(44483),
      lP = RP(42702),
      wP = RP(44672),
      IP = RP(44697),
      gP = RP(40981),
      jP = RP(44446),
      vP = RP(44662),
      yP = RP(44748);
    class zP {
      get renderList() {
        return this._renderList
      }
      set renderList(PP) {
        this._renderList !== PP && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), PP && (this._unObserveRenderList = (0, gP.g)(PP, this._renderListHasChanged)), this._renderList = PP)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(PP) {
        PP !== this._disableImageProcessing && (this._disableImageProcessing = PP, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(PP) {
        this._disableDepthPrePass = PP, this._renderingManager.disableDepthPrePass = PP
      }
      get name() {
        return this._name
      }
      set name(PP) {
        if (this._name !== PP) {
          if (this._name = PP, this._sceneUBOs)
            for (let PP = 0; PP < this._sceneUBOs.length; ++PP) this._sceneUBOs[PP].name = `Scene ubo #${PP} for ${this.name}`;
          if (this._scene)
            for (let PP = 0; PP < this._renderPassIds.length; ++PP) {
              const JP = this._renderPassIds[PP];
              this._engine._renderPassNames[JP] = `${this._name}#${PP}`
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
      setMaterialForRendering(PP, JP) {
        let RP;
        RP = Array.isArray(PP) ? PP : [PP];
        for (let AP = 0; AP < RP.length; ++AP)
          for (let PP = 0; PP < this.options.numPasses; ++PP) {
            let fP = RP[AP];
            RP[AP].jU && (fP = RP[AP].uIP), fP.setMaterialForRenderPass(this._renderPassIds[PP], void 0 !== JP ? Array.isArray(JP) ? JP[PP] : JP : void 0)
          }
      }
      _freezeActiveMeshes(PP) {
        this._freezeActiveMeshesCancel = (0, jP.d)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, PP)
            for (let PP = 0; PP < this._activeMeshes.length; PP++) this._activeMeshes.data[PP]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((PP, JP) => {
          this._freezeActiveMeshesCancel = null, JP ? (lP.e.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), PP && lP.e.Error(PP)) : (lP.e.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), PP && (lP.e.Error(PP), PP.stack && lP.e.Error(PP.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let PP = 0; PP < this._activeMeshes.length; PP++) this._activeMeshes.data[PP]._unFreeze();
        this._isFrozen = !1
      }
      constructor(PP, JP, RP) {
        this._unObserveRenderList = null, this._renderListHasChanged = (PP, JP) => {
          const RP = this._renderList ? this._renderList.length : 0;
          if (0 === JP && RP > 0 || 0 === RP)
            for (const AP of this._scene.meshes) AP._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new AP.b, this.onAfterRenderObservable = new AP.b, this.onBeforeRenderingManagerRenderObservable = new AP.b, this.onAfterRenderingManagerRenderObservable = new AP.b, this.onInitRenderingObservable = new AP.b, this.onFinishRenderingObservable = new AP.b, this.onFastPathRenderObservable = new AP.b, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new vP.i(256), this._activeBoundingBoxes = new vP.i(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = PP, this._scene = JP, this._engine = this._scene.Ky(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...RP
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new IP.d(JP), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const PP of this._scene.lights) PP.getTypeID() === yP.b.LIGHTTYPEID_CLUSTERED_CONTAINER && PP.isSupported && PP._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let PP = 0; PP < this.options.numPasses; ++PP) this._engine.releaseRenderPassId(this._renderPassIds[PP]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let PP = 0; PP < this.options.numPasses; ++PP) this._renderPassIds[PP] = this._engine.createRenderPassId(`${this.name}#${PP}`)
      }
      _createSceneUBO(PP, JP) {
        const RP = this._scene.Ky(),
          AP = new wP.b(RP, void 0, JP, PP, void 0, !1);
        return AP.addUniform("viewProjection", 16), JP && AP.addUniform("viewProjectionR", 16), AP.addUniform("view", 16), AP.addUniform("projection", 16), AP.addUniform("vEyePosition", 4), AP.addUniform("inverseProjection", 16), AP
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const PP = this._engine._currentRenderTarget,
          JP = !(!PP || !PP.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const PP = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${PP} for ${this.name}`, JP)), this._sceneUBOIsMultiview.push(JP)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== JP && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, JP), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = JP);
        const RP = this._sceneUBOs[this._currentSceneUBOIndex++];
        return RP.unbindEffect(), RP
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(PP) {
        this._refreshRate = PP, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(PP, JP) {
        this.prepareRenderList(), this.initRender(PP, JP);
        const RP = this._checkReadiness();
        return this.finishRender(), RP
      }
      prepareRenderList() {
        const PP = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let JP = 0; JP < this._waitingRenderList.length; JP++) {
              const RP = this._waitingRenderList[JP],
                AP = PP.getMeshById(RP);
              AP && this.renderList.push(AP)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const PP = this._scene.meshes;
          for (let JP = 0; JP < PP.length; JP++) {
            const RP = PP[JP];
            this.renderListPredicate(RP) && this.renderList.push(RP)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(PP, JP) {
        const RP = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), RP && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(RP.getViewMatrix(), RP.getProjectionMatrix(!0)), this._scene._activeCamera = RP, this._engine.setViewport(RP.rigParent ? RP.rigParent.viewport : RP.viewport, PP, JP)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const PP = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (PP.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), PP._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== PP.activeCamera && PP.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), PP.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[PP], this.onBeforeRenderObservable.notifyObservers(PP);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(PP);
        else {
          const JP = this._prepareRenderingManager(PP),
            RP = this._scene.getOutlineRenderer?.(),
            AP = RP?.enabled;
          RP && (RP.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(PP), this._renderingManager.render(this.customRenderFunction, JP, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(PP), RP && (RP.enabled = AP)
        }
        JP || this.onAfterRenderObservable.notifyObservers(PP), this._engine.currentRenderPassId = RP
      }
      _checkReadiness() {
        const PP = this._scene,
          JP = this._engine.currentRenderPassId;
        let RP = !0;
        PP.getViewMatrix() || PP.updateTransformMatrix();
        const AP = this.options.numPasses;
        for (let fP = 0; fP < AP && RP; fP++) {
          const JP = this.renderList ? this.renderList : PP.frameGraph ? PP.meshes : PP.getActiveMeshes().data,
            sP = this.renderList || PP.frameGraph ? JP.length : PP.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[fP], this.onBeforeRenderObservable.notifyObservers(fP);
          let SP = null,
            GP = sP;
          this.getCustomRenderList && (SP = this.getCustomRenderList(fP, JP, sP), SP && (GP = SP.length)), SP || (SP = JP), this.options.doNotChangeAspectRatio || PP.updateTransformMatrix(!0);
          for (let PP = 0; PP < GP && RP; ++PP) {
            const JP = SP[PP];
            if (!JP.isEnabled() || JP.isBlocked || !JP.isVisible || !JP.wW) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(JP, this.refreshRate, !0)) {
                RP = !1;
                continue
              }
            } else if (!JP.isReady(!0)) {
              RP = !1;
              continue
            }
            let AP = JP._edgesRenderer,
              fP = JP.hasThinInstances;
            if (JP.jU) {
              const PP = JP.uIP;
              PP.edgesShareWithInstances && PP._edgesRenderer?.isEnabled && (AP = PP._edgesRenderer, fP = !0)
            } else JP.EIP && JP.edgesShareWithInstances && (fP = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && AP?.isEnabled && (AP.isReady(fP) || (RP = !1))
          }
          if (this.renderParticles && PP.particlesEnabled) {
            const JP = this.particleSystemList || PP.jW;
            for (const PP of JP) PP.isReady() || (RP = !1)
          }
          if (this.renderSprites && PP.spritesEnabled) {
            const JP = this.spriteManagerList || PP.spriteManagers;
            if (JP)
              for (const AP of JP) PP.activeCamera && 0 === (AP.layerMask & PP.activeCamera.layerMask) || AP.isReady && !AP.isReady() && (RP = !1)
          }
          this.onAfterRenderObservable.notifyObservers(fP), AP > 1 && (PP.incrementRenderId(), PP.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = JP, RP
      }
      _prepareRenderingManager() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = this._scene;
        let AP, fP, sP = null;
        const SP = this.renderList ? this.renderList : RP.frameGraph ? RP.meshes : RP.getActiveMeshes().data,
          GP = this.renderList || RP.frameGraph ? SP.length : RP.getActiveMeshes().length;
        if (this.getCustomRenderList && (sP = this.getCustomRenderList(PP, SP, GP)), sP) AP = sP.length, fP = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !JP && !this._engine.isWebGPU) return SP;
          this._defaultRenderListPrepared = !0, sP = SP, AP = GP, fP = !this.renderList || this.forceLayerMaskCheck
        }
        const lP = RP.activeCamera,
          wP = this.cameraForLOD ?? lP,
          IP = RP.getBoundingBoxRenderer?.();
        if (RP._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && IP) {
            IP.reset();
            for (let PP = 0; PP < this._activeBoundingBoxes.length; PP++) {
              const JP = this._activeBoundingBoxes.data[PP];
              IP.renderList.push(JP)
            }
          }
          return sP
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), IP && IP.reset(), this.renderMeshes) {
          const PP = RP.getRenderId(),
            JP = RP.getFrameId();
          for (let SP = 0; SP < AP; SP++) {
            const AP = sP[SP];
            if (AP && !AP.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(AP, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!AP.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let sP, SP;
              if (wP) {
                const PP = AP._internalAbstractMeshDataInfo._currentLOD.get(wP);
                PP && PP[1] === JP ? sP = PP[0] : (sP = RP.customLODSelector ? RP.customLODSelector(AP, wP) : AP.getLOD(wP), PP ? (PP[0] = sP, PP[1] = JP) : AP._internalAbstractMeshDataInfo._currentLOD.set(wP, [sP, JP]))
              } else sP = AP;
              if (!sP) continue;
              if (sP !== AP && 0 !== sP.billboardMode && sP.computeWorldMatrix(), sP._preActivateForIntermediateRendering(PP), SP = !(!fP || !lP) && 0 === (AP.layerMask & lP.layerMask), AP.isEnabled() && AP.isVisible && AP.wW && !SP) {
                if (this._activeMeshes.push(AP), sP._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, sP !== AP && sP._activate(PP, !0), this.enableBoundingBoxRendering && IP && IP._preActiveMesh(AP), AP._activate(PP, !0) && AP.wW.length) {
                  AP.jU ? AP._internalAbstractMeshDataInfo._actAsRegularMesh && (sP = AP) : sP._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, sP._internalAbstractMeshDataInfo._isActiveIntermediate = !0, RP._prepareSkeleton(sP);
                  for (let PP = 0; PP < sP.wW.length; PP++) {
                    const JP = sP.wW[PP];
                    this.enableBoundingBoxRendering && IP && IP._evaluateSubMesh(AP, JP), this._renderingManager.dispatch(JP, sP)
                  }
                }
                AP._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && IP && JP)
          for (let gP = 0; gP < IP.renderList.length; gP++) {
            const PP = IP.renderList.data[gP];
            this._activeBoundingBoxes.push(PP)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const PP = this.particleSystemList || RP.jW;
          for (let JP = 0; JP < PP.length; JP++) {
            const RP = PP[JP],
              AP = RP.emitter;
            RP.isStarted() && AP && (!AP.position || AP.isEnabled()) && this._renderingManager.dispatchParticles(RP)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return sP
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(PP, JP, RP, AP)
      }
      setRenderingAutoClearDepthStencil(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(PP, JP, RP, AP), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const PP = new zP(this.name, this._scene, this.options);
        return this.renderList && (PP.renderList = this.renderList.slice(0)), PP
      }
      dispose() {
        const PP = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          JP = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let RP = 0; RP < JP; RP++) {
          const JP = PP[RP];
          JP && void 0 !== JP.getMaterialForRenderPass(this.renderPassId) && JP.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const RP of this._sceneUBOs) RP.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === zP.REFRESHRATE_RENDER_ONCE && (this.refreshRate = zP.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    zP.REFRESHRATE_RENDER_ONCE = 0, zP.REFRESHRATE_RENDER_ONEVERYFRAME = 1, zP.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var pP = RP(44430);
    class xP extends sP.h {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(PP) {
        this._objectRenderer.renderListPredicate = PP
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(PP) {
        this._objectRenderer.renderList = PP
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(PP) {
        this._objectRenderer.particleSystemList = PP
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(PP) {
        this._objectRenderer.getCustomRenderList = PP
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(PP) {
        this._objectRenderer.renderParticles = PP
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(PP) {
        this._objectRenderer.renderSprites = PP
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(PP) {
        this._objectRenderer.enableBoundingBoxRendering = PP
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(PP) {
        this._objectRenderer.enableOutlineRendering = PP
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(PP) {
        this._objectRenderer.forceLayerMaskCheck = PP
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(PP) {
        this._objectRenderer.activeCamera = PP
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(PP) {
        this._objectRenderer.cameraForLOD = PP
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(PP) {
        this._objectRenderer.disableImageProcessing = PP
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(PP) {
        this._objectRenderer.customIsReadyFunction = PP
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(PP) {
        this._objectRenderer.customRenderFunction = PP
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(PP) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(PP)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(PP) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(PP)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(PP) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(PP)
      }
      set onClear(PP) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(PP)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(PP) {
        this._objectRenderer._waitingRenderList = PP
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
      setMaterialForRendering(PP, JP) {
        this._objectRenderer.setMaterialForRendering(PP, JP)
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
      set boundingBoxSize(PP) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(PP)) return;
        this._boundingBoxSize = PP;
        const JP = this.YM();
        JP && JP.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(PP, JP, RP) {
        let SP, GP, wP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          IP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          gP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          jP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          vP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : sP.h.TRILINEAR_SAMPLINGMODE,
          yP = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          pP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          xP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          LP = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          HP = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          ZP = arguments.length > 13 ? arguments[13] : void 0,
          nP = arguments.length > 14 ? arguments[14] : void 0,
          DP = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          TP = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          hP = !0,
          aP = !1;
        if ("object" === typeof wP) {
          const PP = wP;
          wP = !!PP.generateMipMaps, IP = PP.doNotChangeAspectRatio ?? !0, gP = PP.type ?? 0, jP = !!PP.isCube, vP = PP.samplingMode ?? sP.h.TRILINEAR_SAMPLINGMODE, yP = PP.generateDepthBuffer ?? !0, pP = !!PP.generateStencilBuffer, xP = !!PP.isMulti, LP = PP.format ?? 5, HP = !!PP.delayAllocation, ZP = PP.samples, nP = PP.creationFlags, DP = !!PP.noColorAttachment, TP = !!PP.useSRGBBuffer, SP = PP.colorAttachment, hP = PP.gammaSpace ?? hP, GP = PP.existingObjectRenderer, aP = !!PP.enableClusteredLights
        }
        if (super(null, RP, !wP, void 0, vP, void 0, void 0, void 0, void 0, LP), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new AP.b, this.onAfterUnbindObservable = new AP.b, this.onClearObservable = new AP.b, this.onResizeObservable = new AP.b, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = fP.s.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(RP = this.YM())) return;
        const YP = this.YM().Ky();
        this._gammaSpace = hP, this._coordinatesMode = sP.h.PROJECTION_MODE, this.name = PP, this.isRenderTarget = !0, this._initialSizeParameter = JP, this._dontDisposeObjectRenderer = !!GP, this._processSizeParameter(JP), this._objectRenderer = GP ?? new zP(PP, RP, {
          numPasses: jP ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: IP,
          enableClusteredLights: aP
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const PP = this._scene;
          if (!this._disableEngineStages)
            for (const JP of PP._beforeRenderTargetClearStage) JP.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(YP) : this.skipInitialClear || YP.clear(this.clearColor ?? PP.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || PP.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const JP of PP._beforeRenderTargetDrawStage) JP.action(this, this._currentFaceIndex, this._currentLayer);
          YP._debugPushGroup && YP._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (YP._debugPopGroup && YP._debugPopGroup(), !this._disableEngineStages)
            for (const JP of this._scene._afterRenderTargetDrawStage) JP.action(this, this._currentFaceIndex, this._currentLayer);
          const PP = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const JP of this._scene._afterRenderTargetPostProcessStage) JP.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = PP), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), YP) : lP.e.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(YP) : this.skipInitialClear || YP.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = YP.onResizeObservable.add((() => {})), this._generateMipMaps = !!wP, this._doNotChangeAspectRatio = IP, xP || (this._renderTargetOptions = {
          generateMipMaps: wP,
          type: gP,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: yP,
          generateStencilBuffer: pP,
          samples: ZP,
          creationFlags: nP,
          noColorAttachment: DP,
          useSRGBBuffer: TP,
          colorAttachment: SP,
          label: this.name
        }, this.samplingMode === sP.h.NEAREST_SAMPLINGMODE && (this.wrapU = sP.h.CLAMP_ADDRESSMODE, this.wrapV = sP.h.CLAMP_ADDRESSMODE), HP || (jP ? (this._renderTarget = RP.Ky().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = sP.h.INVCUBIC_MODE, this._textureMatrix = fP.d.Identity()) : this._renderTarget = RP.Ky().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== ZP && (this.samples = ZP)))
      }
      createDepthStencilTexture() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          sP = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(PP, JP, RP, AP, fP, sP)
      }
      _processSizeParameter(PP) {
        if (PP.ratio) {
          this._sizeRatio = PP.ratio;
          const JP = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(JP.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(JP.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = PP
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(PP) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(PP))
      }
      addPostProcess(PP) {
        if (!this._postProcessManager) {
          const PP = this.YM();
          if (!PP) return;
          this._postProcessManager = new SP.b(PP), this._postProcesses = new Array
        }
        this._postProcesses.push(PP), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (PP)
            for (const PP of this._postProcesses) PP.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(PP) {
        if (!this._postProcesses) return;
        const JP = this._postProcesses.indexOf(PP); - 1 !== JP && (this._postProcesses.splice(JP, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(PP) {
        this._objectRenderer.refreshRate = PP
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
        const PP = this._size.layers;
        if (PP) return PP;
        const JP = this._size.depth;
        return JP || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(PP) {
        const JP = Math.max(1, this.getRenderSize() * PP);
        this.resize(JP)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(PP) {
        const JP = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const RP = this.YM();
        RP && (this._processSizeParameter(PP), this._renderTarget = JP ? RP.Ky().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : RP.Ky().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(PP, JP)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => RP(57884))).then((PP => this._dumpTools = PP))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const PP = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), PP
      }
      _render() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = this.YM();
        if (!RP) return;
        void 0 !== this.useCameraPostProcesses && (PP = this.useCameraPostProcesses);
        const AP = RP.Ky();
        if (AP._debugPushGroup && AP._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let fP = 0; fP < 6; fP++) this._renderToTarget(fP, PP, JP), RP.incrementRenderId(), RP.resetCachedMaterial();
          else this._renderToTarget(0, PP, JP);
        else
          for (let fP = 0; fP < this.getRenderLayers(); fP++) this._renderToTarget(0, PP, JP, fP), RP.incrementRenderId(), RP.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), AP._debugPopGroup && AP._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(PP, JP) {
        const RP = PP * JP,
          AP = (0, GP.r)(RP + 16384 / (128 + RP));
        return Math.min((0, GP.e)(PP), AP)
      }
      _bindFrameBuffer() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = this.YM();
        if (!RP) return;
        const AP = RP.Ky();
        this._renderTarget && AP.bindFramebuffer(this._renderTarget, this.isCube ? PP : void 0, void 0, void 0, this.ignoreCameraViewport, 0, JP)
      }
      _unbindFrameBuffer(PP, JP) {
        this._renderTarget && PP.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(JP)
        }))
      }
      _prepareFrame(PP, JP, RP, AP) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(JP, RP) : AP && PP.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(JP, RP)
      }
      _renderToTarget(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const fP = this.YM();
        if (!fP) return;
        const sP = fP.Ky();
        this._currentFaceIndex = PP, this._currentLayer = AP, this._currentUseCameraPostProcess = JP, this._currentDumpForDebug = RP, this._prepareFrame(fP, PP, AP, JP), this._objectRenderer.render(PP + AP, !0), this._unbindFrameBuffer(sP, PP), this._texture && this.isCube && 5 === PP && sP.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(PP, JP, RP, AP)
      }
      setRenderingAutoClearDepthStencil(PP, JP) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(PP, JP)
      }
      clone() {
        const PP = this.getSize(),
          JP = new xP(this.name, PP, this.YM(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return JP.hasAlpha = this.hasAlpha, JP.level = this.level, JP.coordinatesMode = this.coordinatesMode, this.renderList && (JP.renderList = this.renderList.slice(0)), JP
      }
      serialize() {
        if (!this.name) return null;
        const PP = super.serialize();
        if (PP.renderTargetSize = this.getRenderSize(), PP.renderList = [], this.renderList)
          for (let JP = 0; JP < this.renderList.length; JP++) PP.renderList.push(this.renderList[JP].id);
        return PP
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.YM().Ky().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const PP = this.YM();
        if (!PP) return;
        let JP = PP.customRenderTargets.indexOf(this);
        JP >= 0 && PP.customRenderTargets.splice(JP, 1);
        for (const RP of PP.cameras) JP = RP.customRenderTargets.indexOf(this), JP >= 0 && RP.customRenderTargets.splice(JP, 1);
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
    xP.REFRESHRATE_RENDER_ONCE = zP.REFRESHRATE_RENDER_ONCE, xP.REFRESHRATE_RENDER_ONEVERYFRAME = zP.REFRESHRATE_RENDER_ONEVERYFRAME, xP.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = zP.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(xP.prototype, "noPrePassRenderer") || Object.defineProperty(xP.prototype, "noPrePassRenderer", (0, pP.h)("RenderTargetTexture", "noPrePassRenderer"))
  },
  57852: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP,
      g: () => IP
    });
    var AP = RP(44680),
      fP = RP(42036),
      sP = RP(40997),
      SP = RP(44397),
      GP = RP(44869);
    const lP = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class wP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lP;
        this._fullscreenViewport = new fP.b(0, 0, 1, 1);
        const RP = JP.positions ?? lP.positions,
          sP = JP.indices ?? lP.indices;
        this.engine = PP, this._vertexBuffers = {
          [AP.k.PositionKind]: new AP.k(PP, RP, AP.k.PositionKind, !1, !1, 2)
        }, this._indexBuffer = PP.createIndexBuffer(sP), this._indexBufferLength = sP.length, this._onContextRestoredObserver = PP.ey.add((() => {
          this._indexBuffer = PP.createIndexBuffer(sP);
          for (const PP in this._vertexBuffers) {
            this._vertexBuffers[PP]._rebuild()
          }
        }))
      }
      setViewport() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(PP)
      }
      bindBuffers(PP) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, PP)
      }
      applyEffectWrapper(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = JP, this.engine.stencilState.stencilTest = RP, this.engine.enableEffect(PP.drawWrapper), this.bindBuffers(PP.effect), PP.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(PP) {
        return void 0 !== PP.renderTarget
      }
      render(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!PP.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const RP = null === JP ? null : this._isRenderTargetTexture(JP) ? JP.renderTarget : JP;
        RP && this.engine.bindFramebuffer(RP), this.applyEffectWrapper(PP), this.draw(), RP && this.engine.unBindFramebuffer(RP), this.restoreStates()
      }
      dispose() {
        const PP = this._vertexBuffers[AP.k.PositionKind];
        PP && (PP.dispose(), delete this._vertexBuffers[AP.k.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.ey.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class IP {
      static RegisterShaderCodeProcessing(PP, JP) {
        JP ? IP._CustomShaderCodeProcessing[PP ?? ""] = JP : delete IP._CustomShaderCodeProcessing[PP ?? ""]
      }
      static _GetShaderCodeProcessing(PP) {
        return IP._CustomShaderCodeProcessing[PP] ?? IP._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(PP) {
        this.options.name = PP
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
      set effect(PP) {
        this._drawWrapper.effect = PP
      }
      constructor(PP) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new sP.b(void 0, !0), this.onApplyObservable = new sP.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...PP,
          name: PP.name || "effectWrapper",
          engine: PP.engine,
          uniforms: PP.uniforms || PP.uniformNames || [],
          uniformNames: void 0,
          samplers: PP.samplers || PP.samplerNames || [],
          samplerNames: void 0,
          attributeNames: PP.attributeNames || ["position"],
          uniformBuffers: PP.uniformBuffers || [],
          defines: PP.defines || "",
          useShaderStore: PP.useShaderStore || !1,
          vertexUrl: PP.vertexUrl || PP.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: PP.fragmentShader || "pass",
          indexParameters: PP.indexParameters,
          blockCompilation: PP.blockCompilation || !1,
          shaderLanguage: PP.shaderLanguage || 0,
          onCompiled: PP.onCompiled || void 0,
          extraInitializations: PP.extraInitializations || void 0,
          extraInitializationsAsync: PP.extraInitializationsAsync || void 0,
          useAsPostProcess: PP.useAsPostProcess ?? !1,
          allowEmptySourceTexture: PP.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), PP.vertexUrl || PP.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.ey.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new GP.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const JP = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, JP, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          AP = arguments.length > 2 ? arguments[2] : void 0,
          fP = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, fP && this._importPromises.push(...fP);
        const sP = this.options.engine.isWebGPU && !IP.ForceGLSL;
        this._gatherImports(sP, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(sP && this._webGPUReady ? RP.e(726).then((() => RP(68374))) : RP.e(715).then((() => RP(68242)))), void 0 !== AP && AP(sP, this._importPromises), sP && this._webGPUReady && (this.options.shaderLanguage = 1), PP || this.updateEffect(JP)
      }
      updateEffect() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AP = arguments.length > 3 ? arguments[3] : void 0,
          fP = arguments.length > 4 ? arguments[4] : void 0,
          sP = arguments.length > 5 ? arguments[5] : void 0,
          GP = arguments.length > 6 ? arguments[6] : void 0,
          lP = arguments.length > 7 ? arguments[7] : void 0;
        const wP = IP._GetShaderCodeProcessing(this.name);
        if (wP?.defineCustomBindings) {
          const AP = JP?.slice() ?? [];
          AP.push(...this.options.uniforms);
          const fP = RP?.slice() ?? [];
          fP.push(...this.options.samplers), PP = wP.defineCustomBindings(this.name, PP, AP, fP), JP = AP, RP = fP
        }
        this.options.defines = PP || "";
        const gP = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let jP;
        jP = this.options.extraInitializationsAsync ? async () => {
          await (gP?.()), await this.options.extraInitializationsAsync()
        }: gP, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: GP ?? this._shaderPath.vertex,
          fragment: lP ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: JP || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: RP || this.options.samplers,
          defines: null !== PP ? PP : "",
          fallbacks: null,
          onCompiled: fP ?? this.options.onCompiled,
          onError: sP ?? null,
          indexParameters: AP || this.options.indexParameters,
          processCodeAfterIncludes: wP?.processCodeAfterIncludes ? (PP, JP) => wP.processCodeAfterIncludes(this.name, PP, JP) : null,
          processFinalCode: wP?.processFinalCode ? (PP, JP) => wP.processFinalCode(this.name, PP, JP) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: jP
        }, this.options.engine) : this._drawWrapper.effect = new SP.c(this._shaderPath, this.options.attributeNames, JP || this.options.uniforms, RP || this.options.samplerNames, this.options.engine, PP, void 0, fP || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, jP), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !PP && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), IP._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.Ky().ey.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    IP.ForceGLSL = !1, IP._CustomShaderCodeProcessing = {}
  },
  57884: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      Dispose: () => LP,
      DumpData: () => xP,
      DumpDataAsync: () => pP,
      DumpFramebuffer: () => zP,
      DumpTools: () => HP,
      EncodeImageAsync: () => yP,
      RegisterDumpTools: () => nP
    });
    var AP = RP(44547),
      fP = RP(57852),
      sP = RP(44651),
      SP = RP(41003),
      GP = RP(40988),
      lP = RP(42702),
      wP = RP(44611),
      IP = RP(44553);
    let gP = null;
    async function jP() {
      return gP || (gP = async function() {
        const PP = GP.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        PP instanceof OffscreenCanvas && lP.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: JP
        } = await Promise.resolve().then((() => RP(44395)));
        if (!JP.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const AP = new JP(PP, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        GP.b.Instances.pop(), GP.b.OnEnginesDisposedObservable.add((PP => {
          AP && PP !== AP && !AP.qm && 0 === GP.b.Instances.length && LP()
        })), AP.getCaps().parallelShaderCompile = void 0;
        const sP = new fP.c(AP),
          {
            passPixelShader: SP
          } = await RP.e(734).then((() => RP(68444))),
          wP = new fP.g({
            engine: AP,
            name: SP.name,
            fragmentShader: SP.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: PP,
          dumpEngine: {
            engine: AP,
            renderer: sP,
            wrapper: wP
          }
        }
      }()), await gP
    }
    let vP = (() => {
      var PP;
      let JP, RP = [];
      return PP = class {
        static async EncodeImageAsync(PP, JP, RP, AP, fP, SP) {
          const GP = await jP(),
            lP = GP.dumpEngine;
          lP.engine.setSize(JP, RP, !0);
          const wP = lP.engine.createRawTexture(PP, JP, RP, 5, !1, !fP, 1);
          return lP.renderer.setViewport(), lP.renderer.applyEffectWrapper(lP.wrapper), lP.wrapper.effect._bindTexture("textureSampler", wP), lP.renderer.draw(), wP.dispose(), await new Promise(((PP, JP) => {
            sP.e.ToBlob(GP.canvas, (RP => {
              RP ? PP(RP) : JP(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), AP, SP)
          }))
        }
      }, (() => {
        const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [IP.f], (0, AP.j)(PP, null, JP, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: PP => "EncodeImageAsync" in PP,
            get: PP => PP.EncodeImageAsync
          },
          metadata: fP
        }, null, RP), fP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fP
        }), (0, AP.l)(PP, RP)
      })(), PP
    })();
    const yP = vP.EncodeImageAsync;
    async function zP(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        sP = arguments.length > 5 ? arguments[5] : void 0,
        SP = arguments.length > 6 ? arguments[6] : void 0;
      const GP = await RP.readPixels(0, 0, PP, JP);
      xP(PP, JP, new Uint8Array(GP.buffer), AP, fP, sP, !0, void 0, SP)
    }
    async function pP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        fP = arguments.length > 4 ? arguments[4] : void 0,
        GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        IP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        gP = arguments.length > 7 ? arguments[7] : void 0;
      if (RP instanceof Float32Array) {
        const PP = new Uint8Array(RP.length);
        let JP = RP.length;
        for (; JP--;) {
          const AP = RP[JP];
          PP[JP] = Math.round(255 * (0, SP.Clamp)(AP))
        }
        RP = PP
      }
      const jP = await vP.EncodeImageAsync(RP, PP, JP, AP, GP, gP);
      void 0 !== fP && sP.e.DownloadBlob(jP, fP), jP.type !== AP && lP.e.Warn(`DumpData: The requested mimeType '${AP}' is not supported. The result has mimeType '${jP.type}' instead.`);
      const yP = await jP.arrayBuffer();
      return IP ? yP : `data:${AP};base64,${(0,wP.i)(yP)}`
    }

    function xP(PP, JP, RP, AP) {
      let fP = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== fP || AP || (fP = ""), pP(PP, JP, RP, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", fP, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((PP => {
        AP && AP(PP)
      }))
    }

    function LP() {
      gP && (gP?.then((PP => {
        PP.canvas instanceof HTMLCanvasElement && PP.canvas.remove(), PP.dumpEngine && (PP.dumpEngine.engine.dispose(), PP.dumpEngine.renderer.dispose(), PP.dumpEngine.wrapper.dispose())
      })), gP = null)
    }
    const HP = {
      DumpData: xP,
      DumpDataAsync: pP,
      DumpFramebuffer: zP,
      Dispose: LP
    };
    let ZP = !1;

    function nP() {
      if (ZP) return;
      ZP = !0;
      sP.e.DumpData = xP, sP.e.DumpDataAsync = pP, sP.e.DumpFramebuffer = zP
    }
  },
  57865: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => vP,
      g: () => yP,
      j: () => zP
    });
    var AP = RP(45023),
      fP = RP(57872),
      sP = RP(44547),
      SP = RP(57846),
      GP = RP(44574),
      lP = RP(57879),
      wP = RP(44553);
    class IP extends SP.b {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(PP, JP) {
        let RP = arguments.length > 4 ? arguments[4] : void 0;
        const AP = {
          size: "number" === typeof JP ? JP : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: RP,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...JP
        };
        super(PP, lP.d.FragmentUrl, {
          effectWrapper: "number" !== typeof JP && JP.effectWrapper ? void 0 : new lP.d(PP, RP, AP),
          ...AP
        })
      }
      static _Parse(PP, JP, RP, AP) {
        return GP.d.Parse((() => new IP(PP.name, PP.options, JP, PP.renderTargetSamplingMode, PP._engine, PP.reusable)), PP, RP, AP)
      }
    }(() => {
      var PP;
      let JP, RP = SP.b,
        AP = [];
      PP = class extends RP {
        get face() {
          return this._effectWrapper.face
        }
        set face(PP) {
          this._effectWrapper.face = PP
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(PP, JP) {
          let RP = arguments.length > 4 ? arguments[4] : void 0;
          const fP = {
            size: "number" === typeof JP ? JP : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: RP,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...JP
          };
          super(PP, lP.d.FragmentUrl, {
            effectWrapper: "number" !== typeof JP && JP.effectWrapper ? void 0 : new lP.c(PP, RP, fP),
            ...fP
          }), (0, sP.l)(this, AP)
        }
        static _Parse(JP, RP, AP, fP) {
          return GP.d.Parse((() => new PP(JP.name, JP.options, RP, JP.renderTargetSamplingMode, JP._engine, JP.reusable)), JP, AP, fP)
        }
      }, (() => {
        const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(RP[Symbol.metadata] ?? null) : void 0;
        JP = [(0, wP.F)()], (0, sP.j)(PP, null, JP, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: PP => "face" in PP,
            get: PP => PP.face
          },
          metadata: fP
        }, null, AP), fP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: fP
        })
      })()
    })();
    var gP = RP(41003),
      jP = RP(44618);

    function vP(PP, JP, RP, AP, fP, sP, GP, lP) {
      const wP = JP.Ky();
      return JP.isReady = !1, fP = fP ?? JP.samplingMode, AP = AP ?? JP.type, sP = sP ?? JP.format, GP = GP ?? JP.width, lP = lP ?? JP.height, -1 === AP && (AP = 0), new Promise((IP => {
        const gP = new SP.b("postprocess", PP, null, null, 1, null, fP, wP, !1, void 0, AP, void 0, null, !1, sP);
        gP.externalTextureSamplerBinding = !0;
        const jP = wP.createRenderTargetTexture({
          width: GP,
          height: lP
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: fP,
          type: AP,
          format: sP
        });
        gP.onEffectCreatedObservable.addOnce((PP => {
          PP.executeWhenCompiled((() => {
            gP.onApply = PP => {
              PP._bindTexture("textureSampler", JP), PP.setFloat2("scale", 1, 1)
            }, RP.postProcessManager.directRender([gP], jP, !0), wP.restoreDefaultFramebuffer(), wP._releaseTexture(JP), gP && gP.dispose(), jP._swapAndDie(JP), JP.type = AP, JP.format = 5, JP.isReady = !0, IP(JP)
          }))
        }))
      }))
    }
    async function yP(PP, JP, sP) {
      let GP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        lP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        wP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        IP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(PP) {
        if (PP.isReady()) return;
        if (PP.loadingError) throw new Error(PP.errorObject?.message || `Texture ${PP.name} errored while loading.`);
        const JP = PP.onLoadObservable;
        if (JP) return await new Promise((PP => JP.addOnce((() => PP()))));
        const RP = PP._texture?.onLoadedObservable;
        if (RP) return await new Promise((PP => RP.addOnce((() => PP()))));
        throw new Error(`Cannot determine readiness of texture ${PP.name}.`)
      }(PP);
      const jP = PP.getInternalTexture(),
        vP = PP.is3D || !!jP?.is3D,
        {
          width: yP,
          height: zP
        } = PP.getSize(),
        pP = JP ?? yP,
        xP = sP ?? zP;
      if (wP || vP || function(PP) {
          switch (PP) {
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
        }(PP.textureFormat) || pP !== yP || xP !== zP) {
        if (PP.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${wP?"RTT":"compression"} is not supported.`);
        return await async function(PP, JP, sP, GP, lP) {
          let wP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const IP = PP.YM(),
            gP = IP.Ky(),
            jP = PP.getInternalTexture(),
            vP = PP.is3D || !!jP?.is3D;
          let yP;
          if (gP.isWebGPU ? vP ? await RP.e(730).then((() => RP(68417))) : PP.isCube ? await RP.e(731).then((() => RP(68424))) : await RP.e(732).then((() => RP(68430))) : vP ? await RP.e(727).then((() => RP(68398))) : PP.isCube ? await RP.e(728).then((() => RP(68400))) : await RP.e(729).then((() => RP(68408))), vP) yP = new SP.b("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: AP.h.NEAREST_NEAREST_MIPNEAREST,
            engine: gP,
            shaderLanguage: gP.isWebGPU ? 1 : 0
          });
          else if (PP.isCube) {
            const PP = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            yP = new SP.b("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: AP.h.NEAREST_NEAREST_MIPNEAREST,
              engine: gP,
              defines: PP[GP],
              shaderLanguage: gP.isWebGPU ? 1 : 0
            })
          } else yP = new SP.b("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: AP.h.NEAREST_NEAREST_MIPNEAREST,
            engine: gP,
            shaderLanguage: gP.isWebGPU ? 1 : 0
          });
          await new Promise((PP => {
            yP.onEffectCreatedObservable.addOnce((JP => {
              JP.executeWhenCompiled((() => {
                PP(0)
              }))
            }))
          }));
          const zP = new fP.d("temp", {
            width: JP,
            height: sP
          }, IP, !1);
          yP.onApply = function(JP) {
            JP.setTexture("textureSampler", PP), JP.setFloat("lod", lP), JP.setInt("gamma", PP.gammaSpace ? 1 : 0), vP && JP.setFloat("slice", wP)
          };
          try {
            if (zP.renderTarget && jP) {
              const RP = jP.samplingMode;
              0 !== lP ? PP.updateSamplingMode(AP.h.NEAREST_NEAREST_MIPNEAREST) : PP.updateSamplingMode(AP.h.NEAREST_NEAREST), IP.postProcessManager.directRender([yP], zP.renderTarget, !0), PP.updateSamplingMode(RP);
              const fP = await gP.readPixels(0, 0, JP, sP),
                SP = new Uint8Array(fP.buffer, fP.byteOffset, fP.byteLength);
              return gP.unBindFramebuffer(zP.renderTarget), SP
            }
            throw Error("Render to texture failed.")
          } finally {
            zP.dispose(), yP.dispose()
          }
        }(PP, pP, xP, GP, lP, IP)
      }
      let LP = await PP.readPixels(GP, lP);
      if (!LP) throw new Error(`Failed to read pixels from texture ${PP.name}.`);
      if (LP instanceof Float32Array) {
        const PP = new Uint8Array(LP.length);
        let JP = LP.length;
        for (; JP--;) {
          const RP = LP[JP];
          PP[JP] = Math.round(255 * (0, gP.Clamp)(RP))
        }
        LP = PP
      }
      const HP = pP * xP,
        ZP = 4 * HP;
      if (LP.length !== ZP) {
        const PP = 0 === HP ? 0 : LP.length / HP;
        if (1 === PP || 2 === PP || 3 === PP) {
          const JP = new Uint8Array(ZP);
          for (let RP = 0, AP = 0, fP = 0; RP < HP; RP++, fP += 4) {
            const RP = LP[AP++];
            if (1 === PP) {
              JP[fP] = RP, JP[fP + 1] = RP, JP[fP + 2] = RP, JP[fP + 3] = 255;
              continue
            }
            const sP = LP[AP++];
            2 !== PP ? (JP[fP] = RP, JP[fP + 1] = sP, JP[fP + 2] = LP[AP++], JP[fP + 3] = 255) : (JP[fP] = RP, JP[fP + 1] = sP, JP[fP + 2] = 0, JP[fP + 3] = 255)
          }
          return JP
        }
      }
      return LP
    }
    const zP = {
      CreateResizedCopy: function(PP, JP, RP) {
        let sP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const SP = PP.YM(),
          GP = SP.Ky(),
          lP = new fP.d("resized" + PP.name, {
            width: JP,
            height: RP
          }, SP, !PP.noMipmap, !0, PP._texture.type, !1, PP.samplingMode, !1);
        lP.wrapU = PP.wrapU, lP.wrapV = PP.wrapV, lP.uOffset = PP.uOffset, lP.vOffset = PP.vOffset, lP.uScale = PP.uScale, lP.vScale = PP.vScale, lP.uAng = PP.uAng, lP.vAng = PP.vAng, lP.wAng = PP.wAng, lP.coordinatesIndex = PP.coordinatesIndex, lP.level = PP.level, lP.anisotropicFilteringLevel = PP.anisotropicFilteringLevel, lP._texture.isReady = !1, PP.wrapU = AP.h.CLAMP_ADDRESSMODE, PP.wrapV = AP.h.CLAMP_ADDRESSMODE;
        const wP = new IP("pass", 1, null, sP ? AP.h.BILINEAR_SAMPLINGMODE : AP.h.NEAREST_SAMPLINGMODE, GP, !1, 0);
        return wP.externalTextureSamplerBinding = !0, wP.onEffectCreatedObservable.addOnce((JP => {
          JP.executeWhenCompiled((() => {
            wP.onApply = function(JP) {
              JP.setTexture("textureSampler", PP)
            };
            const JP = lP.renderTarget;
            JP && (SP.postProcessManager.directRender([wP], JP), GP.unBindFramebuffer(JP), lP.disposeFramebufferObjects(), wP.dispose(), lP.getInternalTexture().isReady = !0)
          }))
        })), lP
      },
      ApplyPostProcess: vP,
      ToHalfFloat: jP.i,
      FromHalfFloat: jP.b,
      GetTextureDataAsync: yP
    }
  },
  57846: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => yP
    });
    var AP = RP(44547),
      fP = RP(44662),
      sP = RP(40997),
      SP = RP(40968),
      GP = RP(44397),
      lP = RP(44553),
      wP = RP(44574),
      IP = RP(41014),
      gP = RP(44448),
      jP = RP(44483),
      vP = RP(57852);
    let yP = (() => {
        var PP;
        let JP, GP, gP, yP, zP, xP, LP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP = [],
          mP = [],
          OP = [],
          rP = [],
          XP = [],
          oP = [],
          NP = [],
          cP = [],
          FP = [],
          kP = [],
          qP = [],
          eP = [],
          dP = [],
          KP = [],
          BP = [],
          QP = [],
          CP = [],
          MP = [],
          UP = [],
          tP = [],
          bP = [],
          VP = [],
          EP = [],
          uP = [],
          PJ = [],
          JJ = [],
          RJ = [],
          AJ = [],
          fJ = [];
        return PP = class {
          static get ForceGLSL() {
            return vP.g.ForceGLSL
          }
          static set ForceGLSL(PP) {
            vP.g.ForceGLSL = PP
          }
          static RegisterShaderCodeProcessing(PP, JP) {
            vP.g.RegisterShaderCodeProcessing(PP, JP)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(PP) {
            this._effectWrapper.name = PP
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(PP) {
            this._effectWrapper.alphaMode = PP
          }
          get samples() {
            return this._samples
          }
          set samples(PP) {
            this._samples = Math.min(PP, this._engine.getCaps().maxMSAASamples), this._textures.forEach((PP => {
              PP.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(PP) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), PP && (this._onActivateObserver = this.onActivateObservable.add(PP))
          }
          set onSizeChanged(PP) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(PP)
          }
          set onApply(PP) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(PP)
          }
          set onBeforeRender(PP) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(PP)
          }
          set onAfterRender(PP) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(PP)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(PP) {
            this._forcedOutputTexture = PP
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.mJP
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.nAP(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(JP, RP, GP, lP, wP, IP) {
            let gP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              jP = arguments.length > 7 ? arguments[7] : void 0,
              yP = arguments.length > 8 ? arguments[8] : void 0,
              zP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              xP = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              LP = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              HP = arguments.length > 12 ? arguments[12] : void 0,
              ZP = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              nP = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              DP = arguments.length > 15 ? arguments[15] : void 0,
              TP = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, AP.l)(this, WP), null), this.uniqueId = (0, AP.l)(this, mP, void 0), this.width = ((0, AP.l)(this, OP), (0, AP.l)(this, rP, -1)), this.height = ((0, AP.l)(this, XP), (0, AP.l)(this, oP, -1)), this.nodeMaterialSource = ((0, AP.l)(this, NP), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, AP.l)(this, cP, void 0), this.clearColor = ((0, AP.l)(this, FP), (0, AP.l)(this, kP, void 0)), this.autoClear = ((0, AP.l)(this, qP), (0, AP.l)(this, eP, !0)), this.forceAutoClearInAlphaMode = ((0, AP.l)(this, dP), (0, AP.l)(this, KP, !1)), this.alphaConstants = ((0, AP.l)(this, BP), (0, AP.l)(this, QP, void 0)), this.animations = ((0, AP.l)(this, CP), []), this.enablePixelPerfectMode = (0, AP.l)(this, MP, !1), this.forceFullscreenViewport = ((0, AP.l)(this, UP), (0, AP.l)(this, tP, !0)), this.inspectableCustomProperties = (0, AP.l)(this, bP), this.scaleMode = (0, AP.l)(this, VP, 1), this.alwaysForcePOT = ((0, AP.l)(this, EP), (0, AP.l)(this, uP, !1)), this._samples = ((0, AP.l)(this, PJ), (0, AP.l)(this, JJ, 1)), this.adaptScaleToCurrentViewport = ((0, AP.l)(this, RJ), (0, AP.l)(this, AJ, !1)), this.doNotSerialize = ((0, AP.l)(this, fJ), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new fP.i(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new SP.o(1, 1), this._texelSize = SP.o.Zero(), this.onActivateObservable = new sP.b, this.onSizeChangedObservable = new sP.b, this.onApplyObservable = new sP.b, this.onBeforeRenderObservable = new sP.b, this.onAfterRenderObservable = new sP.b, this.PU = new sP.b, pP();
            let hP, aP = 1,
              YP = null;
            if (GP && !Array.isArray(GP)) {
              const PP = GP;
              GP = PP.uniforms ?? null, lP = PP.samplers ?? null, aP = PP.size ?? 1, IP = PP.camera ?? null, gP = PP.samplingMode ?? 1, jP = PP.engine, yP = PP.reusable, zP = Array.isArray(PP.defines) ? PP.defines.join("\n") : PP.defines ?? null, xP = PP.textureType ?? 0, LP = PP.vertexUrl ?? "postprocess", HP = PP.indexParameters, ZP = PP.blockCompilation ?? !1, nP = PP.textureFormat ?? 5, DP = PP.shaderLanguage ?? 0, YP = PP.uniformBuffers ?? null, TP = PP.extraInitializations, hP = PP.effectWrapper
            } else wP && (aP = "number" === typeof wP ? wP : {
              width: wP.width,
              height: wP.height
            });
            if (this._useExistingThinPostProcess = !!hP, this._effectWrapper = hP ?? new vP.g({
                name: JP,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: RP,
                engine: jP || IP?.YM().Ky(),
                uniforms: GP,
                samplers: lP,
                uniformBuffers: YP,
                defines: zP,
                vertexUrl: LP,
                indexParameters: HP,
                blockCompilation: !0,
                shaderLanguage: DP,
                extraInitializations: void 0
              }), this.name = JP, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != IP ? (this.mJP = IP, this._scene = IP.YM(), IP.attachPostProcess(this), this._engine = this._scene.Ky(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : jP && (this._engine = jP, this._engine.postProcesses.push(this)), this._options = aP, this.renderTargetSamplingMode = gP || 1, this._reusable = yP || !1, this._textureType = xP, this._textureFormat = nP, this._shaderLanguage = DP || 0, this._samplers = lP || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = RP, this._vertexUrl = LP, this._parameters = GP || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = YP || [], this._indexParameters = HP, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const JP = [];
              this._gatherImports(this._engine.isWebGPU && !PP.ForceGLSL, JP), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(ZP, zP, TP, JP)
            }
          }
          _gatherImports() {
            let PP = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? PP.push(Promise.all([RP.e(726).then((() => RP(68374)))])) : PP.push(Promise.all([RP.e(715).then((() => RP(68242)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          Ky() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(PP) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = PP, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new fP.i(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              AP = arguments.length > 3 ? arguments[3] : void 0,
              fP = arguments.length > 4 ? arguments[4] : void 0,
              sP = arguments.length > 5 ? arguments[5] : void 0,
              SP = arguments.length > 6 ? arguments[6] : void 0,
              GP = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(PP, JP, RP, AP, fP, sP, SP, GP), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let fP = 0; fP < this._textureCache.length; fP++)
              if (this._textureCache[fP].texture.width === PP.width && this._textureCache[fP].texture.height === PP.height && this._textureCache[fP].postProcessChannel === RP && this._textureCache[fP].texture._generateDepthBuffer === JP.generateDepthBuffer && this._textureCache[fP].texture.samples === JP.samples) return this._textureCache[fP].texture;
            const AP = this._engine.createRenderTargetTexture(PP, JP);
            return this._textureCache.push({
              texture: AP,
              postProcessChannel: RP,
              lastUsedRenderId: -1
            }), AP
          }
          _flushTextureCache() {
            const PP = this._renderId;
            for (let JP = this._textureCache.length - 1; JP >= 0; JP--)
              if (PP - this._textureCache[JP].lastUsedRenderId > 100) {
                let PP = !1;
                for (let RP = 0; RP < this._textures.length; RP++)
                  if (this._textures.data[RP] === this._textureCache[JP].texture) {
                    PP = !0;
                    break
                  } PP || (this._textureCache[JP].texture.dispose(), this._textureCache.splice(JP, 1))
              }
          }
          resize(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = PP, this.height = JP;
            let sP = null;
            if (RP)
              for (let lP = 0; lP < RP._postProcesses.length; lP++)
                if (null !== RP._postProcesses[lP]) {
                  sP = RP._postProcesses[lP];
                  break
                } const SP = {
                width: this.width,
                height: this.height
              },
              GP = {
                generateMipMaps: AP,
                generateDepthBuffer: fP || sP === this,
                generateStencilBuffer: (fP || sP === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(SP, GP, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(SP, GP, 1)), this._texelSize.nAP(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let PP;
            if (this._shareOutputWithPostProcess) PP = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) PP = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let JP;
              PP = this.inputTexture;
              for (let RP = 0; RP < this._textureCache.length; RP++)
                if (this._textureCache[RP].texture === PP) {
                  JP = this._textureCache[RP];
                  break
                } JP && (JP.lastUsedRenderId = this._renderId)
            }
            return PP
          }
          activate(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              RP = arguments.length > 2 ? arguments[2] : void 0;
            const AP = null === PP || void 0 !== PP.cameraRigMode ? PP || this.mJP : null,
              fP = AP?.YM() ?? PP,
              sP = fP.Ky(),
              SP = sP.getCaps().maxTextureSize,
              GP = (JP ? JP.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              lP = (JP ? JP.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let wP = this._options.width || GP,
              IP = this._options.height || lP;
            const gP = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let vP = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const PP = sP.currentViewport;
                PP && (wP *= PP.width, IP *= PP.height)
              }(gP || this.alwaysForcePOT) && (this._options.width || (wP = sP.needPOTTextures ? (0, jP.i)(wP, SP, this.scaleMode) : wP), this._options.height || (IP = sP.needPOTTextures ? (0, jP.i)(IP, SP, this.scaleMode) : IP)), this.width === wP && this.height === IP && (vP = this._getTarget()) || this.resize(wP, IP, AP, gP, RP), this._textures.forEach((PP => {
                PP.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(PP, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return vP || (vP = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.nAP(GP / wP, lP / IP), this._engine.bindFramebuffer(vP, 0, GP, lP, this.forceFullscreenViewport)) : (this._scaleRatio.nAP(1, 1), this._engine.bindFramebuffer(vP, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(AP), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : fP.clearColor, fP._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), vP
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
            let PP;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.Ky().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), PP = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", PP?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let PP = this._textureCache.length - 1; PP >= 0; PP--) this._textureCache[PP].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(PP) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = PP.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(PP) {
            let JP;
            if (PP = PP || this.mJP, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (JP = this._parentContainer.postProcesses.indexOf(this), JP > -1 && this._parentContainer.postProcesses.splice(JP, 1), this._parentContainer = null), JP = this._engine.postProcesses.indexOf(this), -1 !== JP && this._engine.postProcesses.splice(JP, 1), this.PU.notifyObservers(), PP) {
              if (PP.detachPostProcess(this), JP = PP._postProcesses.indexOf(this), 0 === JP && PP._postProcesses.length > 0) {
                const PP = this.mJP._getFirstPostProcess();
                PP && PP.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const PP = wP.d.Serialize(this),
              JP = this.getCamera() || this._scene && this._scene.activeCamera;
            return PP.customType = "BABYLON." + this.getClassName(), PP.cameraId = JP ? JP.id : null, PP.reusable = this._reusable, PP.textureType = this._textureType, PP.fragmentUrl = this._fragmentUrl, PP.parameters = this._parameters, PP.samplers = this._samplers, PP.uniformBuffers = this._uniformBuffers, PP.options = this._options, PP.defines = this._postProcessDefines, PP.textureFormat = this._textureFormat, PP.vertexUrl = this._vertexUrl, PP.indexParameters = this._indexParameters, PP
          }
          clone() {
            const JP = this.serialize();
            JP._engine = this._engine, JP.cameraId = null;
            const RP = PP.Parse(JP, this._scene, "");
            return RP ? (RP.onActivateObservable = this.onActivateObservable.clone(), RP.onSizeChangedObservable = this.onSizeChangedObservable.clone(), RP.onApplyObservable = this.onApplyObservable.clone(), RP.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), RP.onAfterRenderObservable = this.onAfterRenderObservable.clone(), RP._prePassEffectConfiguration = this._prePassEffectConfiguration, RP) : null
          }
          static Parse(PP, JP, RP) {
            const AP = (0, IP.c)(PP.customType);
            if (!AP || !AP._Parse) return null;
            const fP = JP ? JP.getCameraById(PP.cameraId) : null;
            return AP._Parse(PP, fP, JP, RP)
          }
          static _Parse(JP, RP, AP, fP) {
            return wP.d.Parse((() => new PP(JP.name, JP.fragmentUrl, JP.parameters, JP.samplers, JP.options, RP, JP.renderTargetSamplingMode, JP._engine, JP.reusable, JP.defines, JP.textureType, JP.vertexUrl, JP.indexParameters, !1, JP.textureFormat)), JP, AP, fP)
          }
        }, (() => {
          const RP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          JP = [(0, lP.F)()], GP = [(0, lP.F)()], gP = [(0, lP.F)()], yP = [(0, lP.F)()], zP = [(0, lP.F)()], xP = [(0, lP.l)()], LP = [(0, lP.F)()], HP = [(0, lP.F)()], ZP = [(0, lP.F)()], nP = [(0, lP.F)()], DP = [(0, lP.F)()], TP = [(0, lP.F)()], hP = [(0, lP.F)()], aP = [(0, lP.F)()], YP = [(0, lP.F)("samples")], iP = [(0, lP.F)()], (0, AP.j)(PP, null, GP, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: PP => "name" in PP,
              get: PP => PP.name
            },
            metadata: RP
          }, null, WP), (0, AP.j)(PP, null, ZP, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: PP => "alphaMode" in PP,
              get: PP => PP.alphaMode
            },
            metadata: RP
          }, null, WP), (0, AP.j)(null, null, JP, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: PP => "uniqueId" in PP,
              get: PP => PP.uniqueId,
              set: (PP, JP) => {
                PP.uniqueId = JP
              }
            },
            metadata: RP
          }, mP, OP), (0, AP.j)(null, null, gP, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: PP => "width" in PP,
              get: PP => PP.width,
              set: (PP, JP) => {
                PP.width = JP
              }
            },
            metadata: RP
          }, rP, XP), (0, AP.j)(null, null, yP, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: PP => "height" in PP,
              get: PP => PP.height,
              set: (PP, JP) => {
                PP.height = JP
              }
            },
            metadata: RP
          }, oP, NP), (0, AP.j)(null, null, zP, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: PP => "renderTargetSamplingMode" in PP,
              get: PP => PP.renderTargetSamplingMode,
              set: (PP, JP) => {
                PP.renderTargetSamplingMode = JP
              }
            },
            metadata: RP
          }, cP, FP), (0, AP.j)(null, null, xP, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "clearColor" in PP,
              get: PP => PP.clearColor,
              set: (PP, JP) => {
                PP.clearColor = JP
              }
            },
            metadata: RP
          }, kP, qP), (0, AP.j)(null, null, LP, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: PP => "autoClear" in PP,
              get: PP => PP.autoClear,
              set: (PP, JP) => {
                PP.autoClear = JP
              }
            },
            metadata: RP
          }, eP, dP), (0, AP.j)(null, null, HP, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: PP => "forceAutoClearInAlphaMode" in PP,
              get: PP => PP.forceAutoClearInAlphaMode,
              set: (PP, JP) => {
                PP.forceAutoClearInAlphaMode = JP
              }
            },
            metadata: RP
          }, KP, BP), (0, AP.j)(null, null, nP, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: PP => "alphaConstants" in PP,
              get: PP => PP.alphaConstants,
              set: (PP, JP) => {
                PP.alphaConstants = JP
              }
            },
            metadata: RP
          }, QP, CP), (0, AP.j)(null, null, DP, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: PP => "enablePixelPerfectMode" in PP,
              get: PP => PP.enablePixelPerfectMode,
              set: (PP, JP) => {
                PP.enablePixelPerfectMode = JP
              }
            },
            metadata: RP
          }, MP, UP), (0, AP.j)(null, null, TP, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: PP => "forceFullscreenViewport" in PP,
              get: PP => PP.forceFullscreenViewport,
              set: (PP, JP) => {
                PP.forceFullscreenViewport = JP
              }
            },
            metadata: RP
          }, tP, bP), (0, AP.j)(null, null, hP, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: PP => "scaleMode" in PP,
              get: PP => PP.scaleMode,
              set: (PP, JP) => {
                PP.scaleMode = JP
              }
            },
            metadata: RP
          }, VP, EP), (0, AP.j)(null, null, aP, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: PP => "alwaysForcePOT" in PP,
              get: PP => PP.alwaysForcePOT,
              set: (PP, JP) => {
                PP.alwaysForcePOT = JP
              }
            },
            metadata: RP
          }, uP, PJ), (0, AP.j)(null, null, YP, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: PP => "_samples" in PP,
              get: PP => PP._samples,
              set: (PP, JP) => {
                PP._samples = JP
              }
            },
            metadata: RP
          }, JJ, RJ), (0, AP.j)(null, null, iP, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: PP => "adaptScaleToCurrentViewport" in PP,
              get: PP => PP.adaptScaleToCurrentViewport,
              set: (PP, JP) => {
                PP.adaptScaleToCurrentViewport = JP
              }
            },
            metadata: RP
          }, AJ, fJ), RP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: RP
          })
        })(), PP
      })(),
      zP = !1;

    function pP() {
      zP || (zP = !0, gP.d.prototype.setTextureFromPostProcess = function(PP, JP, RP) {
        let AP = null;
        JP && (JP._forcedOutputTexture ? AP = JP._forcedOutputTexture : JP._textures.data[JP._currentRenderTextureInd] && (AP = JP._textures.data[JP._currentRenderTextureInd])), this._bindTexture(PP, AP?.texture ?? null, RP)
      }, gP.d.prototype.setTextureFromPostProcessOutput = function(PP, JP, RP) {
        this._bindTexture(PP, JP?._outputTexture?.texture ?? null, RP)
      }, GP.c.prototype.setTextureFromPostProcess = function(PP, JP) {
        this._engine.setTextureFromPostProcess(this._samplers[PP], JP, PP)
      }, GP.c.prototype.setTextureFromPostProcessOutput = function(PP, JP) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[PP], JP, PP)
      }, (0, IP.f)("BABYLON.PostProcess", yP))
    }
  },
  57879: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      d: () => sP
    });
    var AP = RP(57852),
      fP = RP(40988);
    class sP extends AP.g {
      _gatherImports(PP, JP) {
        PP ? (this._webGPUReady = !0, JP.push(Promise.all([RP.e(733).then((() => RP(68435)))]))) : JP.push(Promise.all([RP.e(734).then((() => RP(68444)))])), super._gatherImports(PP, JP)
      }
      constructor(PP) {
        let JP = arguments.length > 2 ? arguments[2] : void 0;
        const RP = {
          name: PP,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || fP.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: sP.FragmentUrl,
          ...JP
        };
        RP.engine || (RP.engine = fP.b.LastCreatedEngine), super(RP)
      }
    }
    sP.FragmentUrl = "pass";
    class SP extends AP.g {
      _gatherImports(PP, JP) {
        PP ? (this._webGPUReady = !0, JP.push(Promise.all([RP.e(735).then((() => RP(68447)))]))) : JP.push(Promise.all([RP.e(736).then((() => RP(68456)))])), super._gatherImports(PP, JP)
      }
      constructor(PP) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: PP,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || fP.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: SP.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(PP) {
        if (!(PP < 0 || PP > 5)) switch (this._face = PP, this._face) {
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
    SP.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);