export const id = 635;
export const ids = [635];
export const modules = {
  54694: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => iC
    });
    var oC = lC(39174),
      aC = lC(39144),
      PC = lC(43006),
      AC = lC(42706),
      KC = lC(42459),
      LC = lC(40814),
      vC = lC(42694),
      bC = lC(42715),
      cC = lC(39150),
      hC = lC(42417),
      kC = lC(42669),
      QC = lC(42744);
    class rC {
      get renderList() {
        return this._renderList
      }
      set renderList(CC) {
        this._renderList !== CC && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), CC && (this._unObserveRenderList = (0, cC.i)(CC, this._renderListHasChanged)), this._renderList = CC)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(CC) {
        CC !== this._disableImageProcessing && (this._disableImageProcessing = CC, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(CC) {
        this._disableDepthPrePass = CC, this._renderingManager.disableDepthPrePass = CC
      }
      get name() {
        return this._name
      }
      set name(CC) {
        if (this._name !== CC) {
          if (this._name = CC, this._sceneUBOs)
            for (let CC = 0; CC < this._sceneUBOs.length; ++CC) this._sceneUBOs[CC].name = `Scene ubo #${CC} for ${this.name}`;
          if (this._scene)
            for (let CC = 0; CC < this._renderPassIds.length; ++CC) {
              const DC = this._renderPassIds[CC];
              this._engine._renderPassNames[DC] = `${this._name}#${CC}`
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
      setMaterialForRendering(CC, DC) {
        let lC;
        lC = Array.isArray(CC) ? CC : [CC];
        for (let oC = 0; oC < lC.length; ++oC)
          for (let CC = 0; CC < this.options.numPasses; ++CC) {
            let aC = lC[oC];
            lC[oC].lH && (aC = lC[oC].xLC), aC.setMaterialForRenderPass(this._renderPassIds[CC], void 0 !== DC ? Array.isArray(DC) ? DC[CC] : DC : void 0)
          }
      }
      _freezeActiveMeshes(CC) {
        this._freezeActiveMeshesCancel = (0, hC.h)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, CC)
            for (let CC = 0; CC < this._activeMeshes.length; CC++) this._activeMeshes.data[CC]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((CC, DC) => {
          this._freezeActiveMeshesCancel = null, DC ? (LC.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), CC && LC.c.Error(CC)) : (LC.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), CC && (LC.c.Error(CC), CC.stack && LC.c.Error(CC.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let CC = 0; CC < this._activeMeshes.length; CC++) this._activeMeshes.data[CC]._unFreeze();
        this._isFrozen = !1
      }
      constructor(CC, DC, lC) {
        this._unObserveRenderList = null, this._renderListHasChanged = (CC, DC) => {
          const lC = this._renderList ? this._renderList.length : 0;
          if (0 === DC && lC > 0 || 0 === lC)
            for (const oC of this._scene.meshes) oC._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new oC.c, this.onAfterRenderObservable = new oC.c, this.onBeforeRenderingManagerRenderObservable = new oC.c, this.onAfterRenderingManagerRenderObservable = new oC.c, this.onInitRenderingObservable = new oC.c, this.onFinishRenderingObservable = new oC.c, this.onFastPathRenderObservable = new oC.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new kC.f(256), this._activeBoundingBoxes = new kC.f(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = CC, this._scene = DC, this._engine = this._scene.eQ(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...lC
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new bC.b(DC), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const CC of this._scene.lights) CC.getTypeID() === QC.e.LIGHTTYPEID_CLUSTERED_CONTAINER && CC.isSupported && CC._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let CC = 0; CC < this.options.numPasses; ++CC) this._engine.releaseRenderPassId(this._renderPassIds[CC]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let CC = 0; CC < this.options.numPasses; ++CC) this._renderPassIds[CC] = this._engine.createRenderPassId(`${this.name}#${CC}`)
      }
      _createSceneUBO(CC, DC) {
        const lC = this._scene.eQ(),
          oC = new vC.e(lC, void 0, DC, CC, void 0, !1);
        return oC.addUniform("viewProjection", 16), DC && oC.addUniform("viewProjectionR", 16), oC.addUniform("view", 16), oC.addUniform("projection", 16), oC.addUniform("vEyePosition", 4), oC.addUniform("inverseProjection", 16), oC
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const CC = this._engine._currentRenderTarget,
          DC = !(!CC || !CC.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const CC = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${CC} for ${this.name}`, DC)), this._sceneUBOIsMultiview.push(DC)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== DC && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, DC), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = DC);
        const lC = this._sceneUBOs[this._currentSceneUBOIndex++];
        return lC.unbindEffect(), lC
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(CC) {
        this._refreshRate = CC, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(CC, DC) {
        this.prepareRenderList(), this.initRender(CC, DC);
        const lC = this._checkReadiness();
        return this.finishRender(), lC
      }
      prepareRenderList() {
        const CC = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let DC = 0; DC < this._waitingRenderList.length; DC++) {
              const lC = this._waitingRenderList[DC],
                oC = CC.getMeshById(lC);
              oC && this.renderList.push(oC)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const CC = this._scene.meshes;
          for (let DC = 0; DC < CC.length; DC++) {
            const lC = CC[DC];
            this.renderListPredicate(lC) && this.renderList.push(lC)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(CC, DC) {
        const lC = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), lC && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(lC.getViewMatrix(), lC.getProjectionMatrix(!0)), this._scene._activeCamera = lC, this._engine.setViewport(lC.rigParent ? lC.rigParent.viewport : lC.viewport, CC, DC)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const CC = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (CC.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), CC._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== CC.activeCamera && CC.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), CC.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[CC], this.onBeforeRenderObservable.notifyObservers(CC);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(CC);
        else {
          const DC = this._prepareRenderingManager(CC),
            lC = this._scene.getOutlineRenderer?.(),
            oC = lC?.enabled;
          lC && (lC.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(CC), this._renderingManager.render(this.customRenderFunction, DC, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(CC), lC && (lC.enabled = oC)
        }
        DC || this.onAfterRenderObservable.notifyObservers(CC), this._engine.currentRenderPassId = lC
      }
      _checkReadiness() {
        const CC = this._scene,
          DC = this._engine.currentRenderPassId;
        let lC = !0;
        CC.getViewMatrix() || CC.updateTransformMatrix();
        const oC = this.options.numPasses;
        for (let aC = 0; aC < oC && lC; aC++) {
          const DC = this.renderList ? this.renderList : CC.frameGraph ? CC.meshes : CC.getActiveMeshes().data,
            PC = this.renderList || CC.frameGraph ? DC.length : CC.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[aC], this.onBeforeRenderObservable.notifyObservers(aC);
          let AC = null,
            KC = PC;
          this.getCustomRenderList && (AC = this.getCustomRenderList(aC, DC, PC), AC && (KC = AC.length)), AC || (AC = DC), this.options.doNotChangeAspectRatio || CC.updateTransformMatrix(!0);
          for (let CC = 0; CC < KC && lC; ++CC) {
            const DC = AC[CC];
            if (!DC.isEnabled() || DC.isBlocked || !DC.isVisible || !DC.PU) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(DC, this.refreshRate, !0)) {
                lC = !1;
                continue
              }
            } else if (!DC.isReady(!0)) {
              lC = !1;
              continue
            }
            let oC = DC._edgesRenderer,
              aC = DC.hasThinInstances;
            if (DC.lH) {
              const CC = DC.xLC;
              CC.edgesShareWithInstances && CC._edgesRenderer?.isEnabled && (oC = CC._edgesRenderer, aC = !0)
            } else DC.ELC && DC.edgesShareWithInstances && (aC = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && oC?.isEnabled && (oC.isReady(aC) || (lC = !1))
          }
          if (this.renderParticles && CC.particlesEnabled) {
            const DC = this.particleSystemList || CC.KU;
            for (const CC of DC) CC.isReady() || (lC = !1)
          }
          if (this.renderSprites && CC.spritesEnabled) {
            const DC = this.spriteManagerList || CC.spriteManagers;
            if (DC)
              for (const oC of DC) CC.activeCamera && 0 === (oC.layerMask & CC.activeCamera.layerMask) || oC.isReady && !oC.isReady() && (lC = !1)
          }
          this.onAfterRenderObservable.notifyObservers(aC), oC > 1 && (CC.incrementRenderId(), CC.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = DC, lC
      }
      _prepareRenderingManager() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = this._scene;
        let oC, aC, PC = null;
        const AC = this.renderList ? this.renderList : lC.frameGraph ? lC.meshes : lC.getActiveMeshes().data,
          KC = this.renderList || lC.frameGraph ? AC.length : lC.getActiveMeshes().length;
        if (this.getCustomRenderList && (PC = this.getCustomRenderList(CC, AC, KC)), PC) oC = PC.length, aC = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !DC && !this._engine.isWebGPU) return AC;
          this._defaultRenderListPrepared = !0, PC = AC, oC = KC, aC = !this.renderList || this.forceLayerMaskCheck
        }
        const LC = lC.activeCamera,
          vC = this.cameraForLOD ?? LC,
          bC = lC.getBoundingBoxRenderer?.();
        if (lC._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && bC) {
            bC.reset();
            for (let CC = 0; CC < this._activeBoundingBoxes.length; CC++) {
              const DC = this._activeBoundingBoxes.data[CC];
              bC.renderList.push(DC)
            }
          }
          return PC
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), bC && bC.reset(), this.renderMeshes) {
          const CC = lC.getRenderId(),
            DC = lC.getFrameId();
          for (let AC = 0; AC < oC; AC++) {
            const oC = PC[AC];
            if (oC && !oC.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(oC, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!oC.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let PC, AC;
              if (vC) {
                const CC = oC._internalAbstractMeshDataInfo._currentLOD.get(vC);
                CC && CC[1] === DC ? PC = CC[0] : (PC = lC.customLODSelector ? lC.customLODSelector(oC, vC) : oC.getLOD(vC), CC ? (CC[0] = PC, CC[1] = DC) : oC._internalAbstractMeshDataInfo._currentLOD.set(vC, [PC, DC]))
              } else PC = oC;
              if (!PC) continue;
              if (PC !== oC && 0 !== PC.billboardMode && PC.computeWorldMatrix(), PC._preActivateForIntermediateRendering(CC), AC = !(!aC || !LC) && 0 === (oC.layerMask & LC.layerMask), oC.isEnabled() && oC.isVisible && oC.PU && !AC) {
                if (this._activeMeshes.push(oC), PC._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, PC !== oC && PC._activate(CC, !0), this.enableBoundingBoxRendering && bC && bC._preActiveMesh(oC), oC._activate(CC, !0) && oC.PU.length) {
                  oC.lH ? oC._internalAbstractMeshDataInfo._actAsRegularMesh && (PC = oC) : PC._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, PC._internalAbstractMeshDataInfo._isActiveIntermediate = !0, lC._prepareSkeleton(PC);
                  for (let CC = 0; CC < PC.PU.length; CC++) {
                    const DC = PC.PU[CC];
                    this.enableBoundingBoxRendering && bC && bC._evaluateSubMesh(oC, DC), this._renderingManager.dispatch(DC, PC)
                  }
                }
                oC._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && bC && DC)
          for (let cC = 0; cC < bC.renderList.length; cC++) {
            const CC = bC.renderList.data[cC];
            this._activeBoundingBoxes.push(CC)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const CC = this.particleSystemList || lC.KU;
          for (let DC = 0; DC < CC.length; DC++) {
            const lC = CC[DC],
              oC = lC.emitter;
            lC.isStarted() && oC && (!oC.position || oC.isEnabled()) && this._renderingManager.dispatchParticles(lC)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return PC
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(CC, DC, lC, oC)
      }
      setRenderingAutoClearDepthStencil(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(CC, DC, lC, oC), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const CC = new rC(this.name, this._scene, this.options);
        return this.renderList && (CC.renderList = this.renderList.slice(0)), CC
      }
      dispose() {
        const CC = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          DC = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let lC = 0; lC < DC; lC++) {
          const DC = CC[lC];
          DC && void 0 !== DC.getMaterialForRenderPass(this.renderPassId) && DC.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const lC of this._sceneUBOs) lC.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === rC.REFRESHRATE_RENDER_ONCE && (this.refreshRate = rC.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    rC.REFRESHRATE_RENDER_ONCE = 0, rC.REFRESHRATE_RENDER_ONEVERYFRAME = 1, rC.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var yC = lC(42405);
    class iC extends PC.c {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(CC) {
        this._objectRenderer.renderListPredicate = CC
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(CC) {
        this._objectRenderer.renderList = CC
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(CC) {
        this._objectRenderer.particleSystemList = CC
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(CC) {
        this._objectRenderer.getCustomRenderList = CC
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(CC) {
        this._objectRenderer.renderParticles = CC
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(CC) {
        this._objectRenderer.renderSprites = CC
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(CC) {
        this._objectRenderer.enableBoundingBoxRendering = CC
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(CC) {
        this._objectRenderer.enableOutlineRendering = CC
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(CC) {
        this._objectRenderer.forceLayerMaskCheck = CC
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(CC) {
        this._objectRenderer.activeCamera = CC
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(CC) {
        this._objectRenderer.cameraForLOD = CC
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(CC) {
        this._objectRenderer.disableImageProcessing = CC
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(CC) {
        this._objectRenderer.customIsReadyFunction = CC
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(CC) {
        this._objectRenderer.customRenderFunction = CC
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(CC) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(CC)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(CC) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(CC)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(CC) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(CC)
      }
      set onClear(CC) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(CC)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(CC) {
        this._objectRenderer._waitingRenderList = CC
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
      setMaterialForRendering(CC, DC) {
        this._objectRenderer.setMaterialForRendering(CC, DC)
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
      set boundingBoxSize(CC) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(CC)) return;
        this._boundingBoxSize = CC;
        const DC = this.YV();
        DC && DC.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(CC, DC, lC) {
        let AC, KC, vC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          bC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          hC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          kC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : PC.c.TRILINEAR_SAMPLINGMODE,
          QC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          yC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          iC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          XC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          RC = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          EC = arguments.length > 13 ? arguments[13] : void 0,
          xC = arguments.length > 14 ? arguments[14] : void 0,
          nC = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          wC = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          uC = !0,
          jC = !1;
        if ("object" === typeof vC) {
          const CC = vC;
          vC = !!CC.generateMipMaps, bC = CC.doNotChangeAspectRatio ?? !0, cC = CC.type ?? 0, hC = !!CC.isCube, kC = CC.samplingMode ?? PC.c.TRILINEAR_SAMPLINGMODE, QC = CC.generateDepthBuffer ?? !0, yC = !!CC.generateStencilBuffer, iC = !!CC.isMulti, XC = CC.format ?? 5, RC = !!CC.delayAllocation, EC = CC.samples, xC = CC.creationFlags, nC = !!CC.noColorAttachment, wC = !!CC.useSRGBBuffer, AC = CC.colorAttachment, uC = CC.gammaSpace ?? uC, KC = CC.existingObjectRenderer, jC = !!CC.enableClusteredLights
        }
        if (super(null, lC, !vC, void 0, kC, void 0, void 0, void 0, void 0, XC), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new oC.c, this.onAfterUnbindObservable = new oC.c, this.onClearObservable = new oC.c, this.onResizeObservable = new oC.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = aC.k.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(lC = this.YV())) return;
        const SC = this.YV().eQ();
        this._gammaSpace = uC, this._coordinatesMode = PC.c.PROJECTION_MODE, this.name = CC, this.isRenderTarget = !0, this._initialSizeParameter = DC, this._dontDisposeObjectRenderer = !!KC, this._processSizeParameter(DC), this._objectRenderer = KC ?? new rC(CC, lC, {
          numPasses: hC ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: bC,
          enableClusteredLights: jC
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const CC = this._scene;
          if (!this._disableEngineStages)
            for (const DC of CC._beforeRenderTargetClearStage) DC.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(SC) : this.skipInitialClear || SC.clear(this.clearColor ?? CC.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || CC.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const DC of CC._beforeRenderTargetDrawStage) DC.action(this, this._currentFaceIndex, this._currentLayer);
          SC._debugPushGroup && SC._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (SC._debugPopGroup && SC._debugPopGroup(), !this._disableEngineStages)
            for (const DC of this._scene._afterRenderTargetDrawStage) DC.action(this, this._currentFaceIndex, this._currentLayer);
          const CC = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const DC of this._scene._afterRenderTargetPostProcessStage) DC.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = CC), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), SC) : LC.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(SC) : this.skipInitialClear || SC.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = SC.onResizeObservable.add((() => {})), this._generateMipMaps = !!vC, this._doNotChangeAspectRatio = bC, iC || (this._renderTargetOptions = {
          generateMipMaps: vC,
          type: cC,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: QC,
          generateStencilBuffer: yC,
          samples: EC,
          creationFlags: xC,
          noColorAttachment: nC,
          useSRGBBuffer: wC,
          colorAttachment: AC,
          label: this.name
        }, this.samplingMode === PC.c.NEAREST_SAMPLINGMODE && (this.wrapU = PC.c.CLAMP_ADDRESSMODE, this.wrapV = PC.c.CLAMP_ADDRESSMODE), RC || (hC ? (this._renderTarget = lC.eQ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = PC.c.INVCUBIC_MODE, this._textureMatrix = aC.d.Identity()) : this._renderTarget = lC.eQ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== EC && (this.samples = EC)))
      }
      createDepthStencilTexture() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          PC = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(CC, DC, lC, oC, aC, PC)
      }
      _processSizeParameter(CC) {
        if (CC.ratio) {
          this._sizeRatio = CC.ratio;
          const DC = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(DC.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(DC.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = CC
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(CC) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(CC))
      }
      addPostProcess(CC) {
        if (!this._postProcessManager) {
          const CC = this.YV();
          if (!CC) return;
          this._postProcessManager = new AC.c(CC), this._postProcesses = new Array
        }
        this._postProcesses.push(CC), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (CC)
            for (const CC of this._postProcesses) CC.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(CC) {
        if (!this._postProcesses) return;
        const DC = this._postProcesses.indexOf(CC); - 1 !== DC && (this._postProcesses.splice(DC, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(CC) {
        this._objectRenderer.refreshRate = CC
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
        const CC = this._size.layers;
        if (CC) return CC;
        const DC = this._size.depth;
        return DC || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(CC) {
        const DC = Math.max(1, this.getRenderSize() * CC);
        this.resize(DC)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(CC) {
        const DC = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const lC = this.YV();
        lC && (this._processSizeParameter(CC), this._renderTarget = DC ? lC.eQ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : lC.eQ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(CC, DC)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => lC(54708))).then((CC => this._dumpTools = CC))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const CC = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), CC
      }
      _render() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = this.YV();
        if (!lC) return;
        void 0 !== this.useCameraPostProcesses && (CC = this.useCameraPostProcesses);
        const oC = lC.eQ();
        if (oC._debugPushGroup && oC._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let aC = 0; aC < 6; aC++) this._renderToTarget(aC, CC, DC), lC.incrementRenderId(), lC.resetCachedMaterial();
          else this._renderToTarget(0, CC, DC);
        else
          for (let aC = 0; aC < this.getRenderLayers(); aC++) this._renderToTarget(0, CC, DC, aC), lC.incrementRenderId(), lC.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), oC._debugPopGroup && oC._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(CC, DC) {
        const lC = CC * DC,
          oC = (0, KC.q)(lC + 16384 / (128 + lC));
        return Math.min((0, KC.e)(CC), oC)
      }
      _bindFrameBuffer() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = this.YV();
        if (!lC) return;
        const oC = lC.eQ();
        this._renderTarget && oC.bindFramebuffer(this._renderTarget, this.isCube ? CC : void 0, void 0, void 0, this.ignoreCameraViewport, 0, DC)
      }
      _unbindFrameBuffer(CC, DC) {
        this._renderTarget && CC.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(DC)
        }))
      }
      _prepareFrame(CC, DC, lC, oC) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(DC, lC) : oC && CC.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(DC, lC)
      }
      _renderToTarget(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aC = this.YV();
        if (!aC) return;
        const PC = aC.eQ();
        this._currentFaceIndex = CC, this._currentLayer = oC, this._currentUseCameraPostProcess = DC, this._currentDumpForDebug = lC, this._prepareFrame(aC, CC, oC, DC), this._objectRenderer.render(CC + oC, !0), this._unbindFrameBuffer(PC, CC), this._texture && this.isCube && 5 === CC && PC.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(CC, DC, lC, oC)
      }
      setRenderingAutoClearDepthStencil(CC, DC) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(CC, DC)
      }
      clone() {
        const CC = this.getSize(),
          DC = new iC(this.name, CC, this.YV(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return DC.hasAlpha = this.hasAlpha, DC.level = this.level, DC.coordinatesMode = this.coordinatesMode, this.renderList && (DC.renderList = this.renderList.slice(0)), DC
      }
      serialize() {
        if (!this.name) return null;
        const CC = super.serialize();
        if (CC.renderTargetSize = this.getRenderSize(), CC.renderList = [], this.renderList)
          for (let DC = 0; DC < this.renderList.length; DC++) CC.renderList.push(this.renderList[DC].id);
        return CC
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.YV().eQ().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const CC = this.YV();
        if (!CC) return;
        let DC = CC.customRenderTargets.indexOf(this);
        DC >= 0 && CC.customRenderTargets.splice(DC, 1);
        for (const lC of CC.cameras) DC = lC.customRenderTargets.indexOf(this), DC >= 0 && lC.customRenderTargets.splice(DC, 1);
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
    iC.REFRESHRATE_RENDER_ONCE = rC.REFRESHRATE_RENDER_ONCE, iC.REFRESHRATE_RENDER_ONEVERYFRAME = rC.REFRESHRATE_RENDER_ONEVERYFRAME, iC.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = rC.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(iC.prototype, "noPrePassRenderer") || Object.defineProperty(iC.prototype, "noPrePassRenderer", (0, yC.h)("RenderTargetTexture", "noPrePassRenderer"))
  },
  54683: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => vC,
      g: () => bC
    });
    var oC = lC(42704),
      aC = lC(40182),
      PC = lC(39174),
      AC = lC(42373),
      KC = lC(42871);
    const LC = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class vC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LC;
        this._fullscreenViewport = new aC.d(0, 0, 1, 1);
        const lC = DC.positions ?? LC.positions,
          PC = DC.indices ?? LC.indices;
        this.engine = CC, this._vertexBuffers = {
          [oC.l.PositionKind]: new oC.l(CC, lC, oC.l.PositionKind, !1, !1, 2)
        }, this._indexBuffer = CC.createIndexBuffer(PC), this._indexBufferLength = PC.length, this._onContextRestoredObserver = CC.IQ.add((() => {
          this._indexBuffer = CC.createIndexBuffer(PC);
          for (const CC in this._vertexBuffers) {
            this._vertexBuffers[CC]._rebuild()
          }
        }))
      }
      setViewport() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(CC)
      }
      bindBuffers(CC) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, CC)
      }
      applyEffectWrapper(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = DC, this.engine.stencilState.stencilTest = lC, this.engine.enableEffect(CC.drawWrapper), this.bindBuffers(CC.effect), CC.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(CC) {
        return void 0 !== CC.renderTarget
      }
      render(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!CC.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const lC = null === DC ? null : this._isRenderTargetTexture(DC) ? DC.renderTarget : DC;
        lC && this.engine.bindFramebuffer(lC), this.applyEffectWrapper(CC), this.draw(), lC && this.engine.unBindFramebuffer(lC), this.restoreStates()
      }
      dispose() {
        const CC = this._vertexBuffers[oC.l.PositionKind];
        CC && (CC.dispose(), delete this._vertexBuffers[oC.l.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.IQ.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class bC {
      static RegisterShaderCodeProcessing(CC, DC) {
        DC ? bC._CustomShaderCodeProcessing[CC ?? ""] = DC : delete bC._CustomShaderCodeProcessing[CC ?? ""]
      }
      static _GetShaderCodeProcessing(CC) {
        return bC._CustomShaderCodeProcessing[CC] ?? bC._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(CC) {
        this.options.name = CC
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
      set effect(CC) {
        this._drawWrapper.effect = CC
      }
      constructor(CC) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new PC.c(void 0, !0), this.onApplyObservable = new PC.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...CC,
          name: CC.name || "effectWrapper",
          engine: CC.engine,
          uniforms: CC.uniforms || CC.uniformNames || [],
          uniformNames: void 0,
          samplers: CC.samplers || CC.samplerNames || [],
          samplerNames: void 0,
          attributeNames: CC.attributeNames || ["position"],
          uniformBuffers: CC.uniformBuffers || [],
          defines: CC.defines || "",
          useShaderStore: CC.useShaderStore || !1,
          vertexUrl: CC.vertexUrl || CC.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: CC.fragmentShader || "pass",
          indexParameters: CC.indexParameters,
          blockCompilation: CC.blockCompilation || !1,
          shaderLanguage: CC.shaderLanguage || 0,
          onCompiled: CC.onCompiled || void 0,
          extraInitializations: CC.extraInitializations || void 0,
          extraInitializationsAsync: CC.extraInitializationsAsync || void 0,
          useAsPostProcess: CC.useAsPostProcess ?? !1,
          allowEmptySourceTexture: CC.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), CC.vertexUrl || CC.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.IQ.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new KC.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const DC = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, DC, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          oC = arguments.length > 2 ? arguments[2] : void 0,
          aC = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, aC && this._importPromises.push(...aC);
        const PC = this.options.engine.isWebGPU && !bC.ForceGLSL;
        this._gatherImports(PC, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(PC && this._webGPUReady ? lC.e(687).then((() => lC(65200))) : lC.e(677).then((() => lC(65051)))), void 0 !== oC && oC(PC, this._importPromises), PC && this._webGPUReady && (this.options.shaderLanguage = 1), CC || this.updateEffect(DC)
      }
      updateEffect() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          oC = arguments.length > 3 ? arguments[3] : void 0,
          aC = arguments.length > 4 ? arguments[4] : void 0,
          PC = arguments.length > 5 ? arguments[5] : void 0,
          KC = arguments.length > 6 ? arguments[6] : void 0,
          LC = arguments.length > 7 ? arguments[7] : void 0;
        const vC = bC._GetShaderCodeProcessing(this.name);
        if (vC?.defineCustomBindings) {
          const oC = DC?.slice() ?? [];
          oC.push(...this.options.uniforms);
          const aC = lC?.slice() ?? [];
          aC.push(...this.options.samplers), CC = vC.defineCustomBindings(this.name, CC, oC, aC), DC = oC, lC = aC
        }
        this.options.defines = CC || "";
        const cC = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let hC;
        hC = this.options.extraInitializationsAsync ? async () => {
          await (cC?.()), await this.options.extraInitializationsAsync()
        }: cC, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: KC ?? this._shaderPath.vertex,
          fragment: LC ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: DC || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: lC || this.options.samplers,
          defines: null !== CC ? CC : "",
          fallbacks: null,
          onCompiled: aC ?? this.options.onCompiled,
          onError: PC ?? null,
          indexParameters: oC || this.options.indexParameters,
          processCodeAfterIncludes: vC?.processCodeAfterIncludes ? (CC, DC) => vC.processCodeAfterIncludes(this.name, CC, DC) : null,
          processFinalCode: vC?.processFinalCode ? (CC, DC) => vC.processFinalCode(this.name, CC, DC) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: hC
        }, this.options.engine) : this._drawWrapper.effect = new AC.e(this._shaderPath, this.options.attributeNames, DC || this.options.uniforms, lC || this.options.samplerNames, this.options.engine, CC, void 0, aC || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, hC), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !CC && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), bC._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.eQ().IQ.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    bC.ForceGLSL = !1, bC._CustomShaderCodeProcessing = {}
  },
  54708: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      Dispose: () => XC,
      DumpData: () => iC,
      DumpDataAsync: () => yC,
      DumpFramebuffer: () => rC,
      DumpTools: () => RC,
      EncodeImageAsync: () => QC,
      RegisterDumpTools: () => xC
    });
    var oC = lC(42530),
      aC = lC(54683),
      PC = lC(42651),
      AC = lC(39177),
      KC = lC(39165),
      LC = lC(40814),
      vC = lC(42605),
      bC = lC(42534);
    let cC = null;
    async function hC() {
      return cC || (cC = async function() {
        const CC = KC.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        CC instanceof OffscreenCanvas && LC.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: DC
        } = await Promise.resolve().then((() => lC(42366)));
        if (!DC.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const oC = new DC(CC, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        KC.b.Instances.pop(), KC.b.OnEnginesDisposedObservable.add((CC => {
          oC && CC !== oC && !oC.jT && 0 === KC.b.Instances.length && XC()
        })), oC.getCaps().parallelShaderCompile = void 0;
        const PC = new aC.e(oC),
          {
            passPixelShader: AC
          } = await lC.e(695).then((() => lC(65249))),
          vC = new aC.g({
            engine: oC,
            name: AC.name,
            fragmentShader: AC.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: CC,
          dumpEngine: {
            engine: oC,
            renderer: PC,
            wrapper: vC
          }
        }
      }()), await cC
    }
    let kC = (() => {
      var CC;
      let DC, lC = [];
      return CC = class {
        static async EncodeImageAsync(CC, DC, lC, oC, aC, AC) {
          const KC = await hC(),
            LC = KC.dumpEngine;
          LC.engine.setSize(DC, lC, !0);
          const vC = LC.engine.createRawTexture(CC, DC, lC, 5, !1, !aC, 1);
          return LC.renderer.setViewport(), LC.renderer.applyEffectWrapper(LC.wrapper), LC.wrapper.effect._bindTexture("textureSampler", vC), LC.renderer.draw(), vC.dispose(), await new Promise(((CC, DC) => {
            PC.j.ToBlob(KC.canvas, (lC => {
              lC ? CC(lC) : DC(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), oC, AC)
          }))
        }
      }, (() => {
        const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [bC.g], (0, oC.g)(CC, null, DC, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: CC => "EncodeImageAsync" in CC,
            get: CC => CC.EncodeImageAsync
          },
          metadata: aC
        }, null, lC), aC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aC
        }), (0, oC.k)(CC, lC)
      })(), CC
    })();
    const QC = kC.EncodeImageAsync;
    async function rC(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        PC = arguments.length > 5 ? arguments[5] : void 0,
        AC = arguments.length > 6 ? arguments[6] : void 0;
      const KC = await lC.readPixels(0, 0, CC, DC);
      iC(CC, DC, new Uint8Array(KC.buffer), oC, aC, PC, !0, void 0, AC)
    }
    async function yC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aC = arguments.length > 4 ? arguments[4] : void 0,
        KC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        cC = arguments.length > 7 ? arguments[7] : void 0;
      if (lC instanceof Float32Array) {
        const CC = new Uint8Array(lC.length);
        let DC = lC.length;
        for (; DC--;) {
          const oC = lC[DC];
          CC[DC] = Math.round(255 * (0, AC.Clamp)(oC))
        }
        lC = CC
      }
      const hC = await kC.EncodeImageAsync(lC, CC, DC, oC, KC, cC);
      void 0 !== aC && PC.j.DownloadBlob(hC, aC), hC.type !== oC && LC.c.Warn(`DumpData: The requested mimeType '${oC}' is not supported. The result has mimeType '${hC.type}' instead.`);
      const QC = await hC.arrayBuffer();
      return bC ? QC : `data:${oC};base64,${(0,vC.g)(QC)}`
    }

    function iC(CC, DC, lC, oC) {
      let aC = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== aC || oC || (aC = ""), yC(CC, DC, lC, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", aC, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((CC => {
        oC && oC(CC)
      }))
    }

    function XC() {
      cC && (cC?.then((CC => {
        CC.canvas instanceof HTMLCanvasElement && CC.canvas.remove(), CC.dumpEngine && (CC.dumpEngine.engine.dispose(), CC.dumpEngine.renderer.dispose(), CC.dumpEngine.wrapper.dispose())
      })), cC = null)
    }
    const RC = {
      DumpData: iC,
      DumpDataAsync: yC,
      DumpFramebuffer: rC,
      Dispose: XC
    };
    let EC = !1;

    function xC() {
      if (EC) return;
      EC = !0;
      PC.j.DumpData = iC, PC.j.DumpDataAsync = yC, PC.j.DumpFramebuffer = rC
    }
  },
  54691: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => kC,
      h: () => QC,
      k: () => rC
    });
    var oC = lC(43006),
      aC = lC(54694),
      PC = lC(42530),
      AC = lC(54675),
      KC = lC(42557),
      LC = lC(54699),
      vC = lC(42534);
    class bC extends AC.d {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(CC, DC) {
        let lC = arguments.length > 4 ? arguments[4] : void 0;
        const oC = {
          size: "number" === typeof DC ? DC : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: lC,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...DC
        };
        super(CC, LC.f.FragmentUrl, {
          effectWrapper: "number" !== typeof DC && DC.effectWrapper ? void 0 : new LC.f(CC, lC, oC),
          ...oC
        })
      }
      static _Parse(CC, DC, lC, oC) {
        return KC.e.Parse((() => new bC(CC.name, CC.options, DC, CC.renderTargetSamplingMode, CC._engine, CC.reusable)), CC, lC, oC)
      }
    }(() => {
      var CC;
      let DC, lC = AC.d,
        oC = [];
      CC = class extends lC {
        get face() {
          return this._effectWrapper.face
        }
        set face(CC) {
          this._effectWrapper.face = CC
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(CC, DC) {
          let lC = arguments.length > 4 ? arguments[4] : void 0;
          const aC = {
            size: "number" === typeof DC ? DC : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: lC,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...DC
          };
          super(CC, LC.f.FragmentUrl, {
            effectWrapper: "number" !== typeof DC && DC.effectWrapper ? void 0 : new LC.c(CC, lC, aC),
            ...aC
          }), (0, PC.k)(this, oC)
        }
        static _Parse(DC, lC, oC, aC) {
          return KC.e.Parse((() => new CC(DC.name, DC.options, lC, DC.renderTargetSamplingMode, DC._engine, DC.reusable)), DC, oC, aC)
        }
      }, (() => {
        const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(lC[Symbol.metadata] ?? null) : void 0;
        DC = [(0, vC.J)()], (0, PC.g)(CC, null, DC, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: CC => "face" in CC,
            get: CC => CC.face
          },
          metadata: aC
        }, null, oC), aC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aC
        })
      })()
    })();
    var cC = lC(39177),
      hC = lC(42619);

    function kC(CC, DC, lC, oC, aC, PC, KC, LC) {
      const vC = DC.eQ();
      return DC.isReady = !1, aC = aC ?? DC.samplingMode, oC = oC ?? DC.type, PC = PC ?? DC.format, KC = KC ?? DC.width, LC = LC ?? DC.height, -1 === oC && (oC = 0), new Promise((bC => {
        const cC = new AC.d("postprocess", CC, null, null, 1, null, aC, vC, !1, void 0, oC, void 0, null, !1, PC);
        cC.externalTextureSamplerBinding = !0;
        const hC = vC.createRenderTargetTexture({
          width: KC,
          height: LC
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: aC,
          type: oC,
          format: PC
        });
        cC.onEffectCreatedObservable.addOnce((CC => {
          CC.executeWhenCompiled((() => {
            cC.onApply = CC => {
              CC._bindTexture("textureSampler", DC), CC.setFloat2("scale", 1, 1)
            }, lC.postProcessManager.directRender([cC], hC, !0), vC.restoreDefaultFramebuffer(), vC._releaseTexture(DC), cC && cC.dispose(), hC._swapAndDie(DC), DC.type = oC, DC.format = 5, DC.isReady = !0, bC(DC)
          }))
        }))
      }))
    }
    async function QC(CC, DC, PC) {
      let KC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        LC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        vC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(CC) {
        if (CC.isReady()) return;
        if (CC.loadingError) throw new Error(CC.errorObject?.message || `Texture ${CC.name} errored while loading.`);
        const DC = CC.onLoadObservable;
        if (DC) return await new Promise((CC => DC.addOnce((() => CC()))));
        const lC = CC._texture?.onLoadedObservable;
        if (lC) return await new Promise((CC => lC.addOnce((() => CC()))));
        throw new Error(`Cannot determine readiness of texture ${CC.name}.`)
      }(CC);
      const hC = CC.getInternalTexture(),
        kC = CC.is3D || !!hC?.is3D,
        {
          width: QC,
          height: rC
        } = CC.getSize(),
        yC = DC ?? QC,
        iC = PC ?? rC;
      if (vC || kC || function(CC) {
          switch (CC) {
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
        }(CC.textureFormat) || yC !== QC || iC !== rC) {
        if (CC.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${vC?"RTT":"compression"} is not supported.`);
        return await async function(CC, DC, PC, KC, LC) {
          let vC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const bC = CC.YV(),
            cC = bC.eQ(),
            hC = CC.getInternalTexture(),
            kC = CC.is3D || !!hC?.is3D;
          let QC;
          if (cC.isWebGPU ? kC ? await lC.e(691).then((() => lC(65232))) : CC.isCube ? await lC.e(692).then((() => lC(65239))) : await lC.e(693).then((() => lC(65243))) : kC ? await lC.e(688).then((() => lC(65216))) : CC.isCube ? await lC.e(689).then((() => lC(65218))) : await lC.e(690).then((() => lC(65226))), kC) QC = new AC.d("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: oC.c.NEAREST_NEAREST_MIPNEAREST,
            engine: cC,
            shaderLanguage: cC.isWebGPU ? 1 : 0
          });
          else if (CC.isCube) {
            const CC = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            QC = new AC.d("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: oC.c.NEAREST_NEAREST_MIPNEAREST,
              engine: cC,
              defines: CC[KC],
              shaderLanguage: cC.isWebGPU ? 1 : 0
            })
          } else QC = new AC.d("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: oC.c.NEAREST_NEAREST_MIPNEAREST,
            engine: cC,
            shaderLanguage: cC.isWebGPU ? 1 : 0
          });
          await new Promise((CC => {
            QC.onEffectCreatedObservable.addOnce((DC => {
              DC.executeWhenCompiled((() => {
                CC(0)
              }))
            }))
          }));
          const rC = new aC.c("temp", {
            width: DC,
            height: PC
          }, bC, !1);
          QC.onApply = function(DC) {
            DC.setTexture("textureSampler", CC), DC.setFloat("lod", LC), DC.setInt("gamma", CC.gammaSpace ? 1 : 0), kC && DC.setFloat("slice", vC)
          };
          try {
            if (rC.renderTarget && hC) {
              const lC = hC.samplingMode;
              0 !== LC ? CC.updateSamplingMode(oC.c.NEAREST_NEAREST_MIPNEAREST) : CC.updateSamplingMode(oC.c.NEAREST_NEAREST), bC.postProcessManager.directRender([QC], rC.renderTarget, !0), CC.updateSamplingMode(lC);
              const aC = await cC.readPixels(0, 0, DC, PC),
                AC = new Uint8Array(aC.buffer, aC.byteOffset, aC.byteLength);
              return cC.unBindFramebuffer(rC.renderTarget), AC
            }
            throw Error("Render to texture failed.")
          } finally {
            rC.dispose(), QC.dispose()
          }
        }(CC, yC, iC, KC, LC, bC)
      }
      let XC = await CC.readPixels(KC, LC);
      if (!XC) throw new Error(`Failed to read pixels from texture ${CC.name}.`);
      if (XC instanceof Float32Array) {
        const CC = new Uint8Array(XC.length);
        let DC = XC.length;
        for (; DC--;) {
          const lC = XC[DC];
          CC[DC] = Math.round(255 * (0, cC.Clamp)(lC))
        }
        XC = CC
      }
      const RC = yC * iC,
        EC = 4 * RC;
      if (XC.length !== EC) {
        const CC = 0 === RC ? 0 : XC.length / RC;
        if (1 === CC || 2 === CC || 3 === CC) {
          const DC = new Uint8Array(EC);
          for (let lC = 0, oC = 0, aC = 0; lC < RC; lC++, aC += 4) {
            const lC = XC[oC++];
            if (1 === CC) {
              DC[aC] = lC, DC[aC + 1] = lC, DC[aC + 2] = lC, DC[aC + 3] = 255;
              continue
            }
            const PC = XC[oC++];
            2 !== CC ? (DC[aC] = lC, DC[aC + 1] = PC, DC[aC + 2] = XC[oC++], DC[aC + 3] = 255) : (DC[aC] = lC, DC[aC + 1] = PC, DC[aC + 2] = 0, DC[aC + 3] = 255)
          }
          return DC
        }
      }
      return XC
    }
    const rC = {
      CreateResizedCopy: function(CC, DC, lC) {
        let PC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const AC = CC.YV(),
          KC = AC.eQ(),
          LC = new aC.c("resized" + CC.name, {
            width: DC,
            height: lC
          }, AC, !CC.noMipmap, !0, CC._texture.type, !1, CC.samplingMode, !1);
        LC.wrapU = CC.wrapU, LC.wrapV = CC.wrapV, LC.uOffset = CC.uOffset, LC.vOffset = CC.vOffset, LC.uScale = CC.uScale, LC.vScale = CC.vScale, LC.uAng = CC.uAng, LC.vAng = CC.vAng, LC.wAng = CC.wAng, LC.coordinatesIndex = CC.coordinatesIndex, LC.level = CC.level, LC.anisotropicFilteringLevel = CC.anisotropicFilteringLevel, LC._texture.isReady = !1, CC.wrapU = oC.c.CLAMP_ADDRESSMODE, CC.wrapV = oC.c.CLAMP_ADDRESSMODE;
        const vC = new bC("pass", 1, null, PC ? oC.c.BILINEAR_SAMPLINGMODE : oC.c.NEAREST_SAMPLINGMODE, KC, !1, 0);
        return vC.externalTextureSamplerBinding = !0, vC.onEffectCreatedObservable.addOnce((DC => {
          DC.executeWhenCompiled((() => {
            vC.onApply = function(DC) {
              DC.setTexture("textureSampler", CC)
            };
            const DC = LC.renderTarget;
            DC && (AC.postProcessManager.directRender([vC], DC), KC.unBindFramebuffer(DC), LC.disposeFramebufferObjects(), vC.dispose(), LC.getInternalTexture().isReady = !0)
          }))
        })), LC
      },
      ApplyPostProcess: kC,
      ToHalfFloat: hC.g,
      FromHalfFloat: hC.d,
      GetTextureDataAsync: QC
    }
  },
  54675: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => QC
    });
    var oC = lC(42530),
      aC = lC(42669),
      PC = lC(39174),
      AC = lC(39144),
      KC = lC(42373),
      LC = lC(42534),
      vC = lC(42557),
      bC = lC(39182),
      cC = lC(42421),
      hC = lC(42459),
      kC = lC(54683);
    let QC = (() => {
        var CC;
        let DC, KC, cC, QC, rC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC = [],
          ZC = [],
          UC = [],
          TC = [],
          dC = [],
          MC = [],
          IC = [],
          eC = [],
          qC = [],
          tC = [],
          FC = [],
          JC = [],
          OC = [],
          VC = [],
          HC = [],
          WC = [],
          mC = [],
          fC = [],
          GC = [],
          gC = [],
          zC = [],
          YC = [],
          NC = [],
          pC = [],
          CD = [],
          DD = [],
          lD = [],
          oD = [],
          aD = [];
        return CC = class {
          static get ForceGLSL() {
            return kC.g.ForceGLSL
          }
          static set ForceGLSL(CC) {
            kC.g.ForceGLSL = CC
          }
          static RegisterShaderCodeProcessing(CC, DC) {
            kC.g.RegisterShaderCodeProcessing(CC, DC)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(CC) {
            this._effectWrapper.name = CC
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(CC) {
            this._effectWrapper.alphaMode = CC
          }
          get samples() {
            return this._samples
          }
          set samples(CC) {
            this._samples = Math.min(CC, this._engine.getCaps().maxMSAASamples), this._textures.forEach((CC => {
              CC.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(CC) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), CC && (this._onActivateObserver = this.onActivateObservable.add(CC))
          }
          set onSizeChanged(CC) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(CC)
          }
          set onApply(CC) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(CC)
          }
          set onBeforeRender(CC) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(CC)
          }
          set onAfterRender(CC) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(CC)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(CC) {
            this._forcedOutputTexture = CC
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.N9
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.ZDC(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(DC, lC, KC, LC, vC, bC) {
            let cC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              hC = arguments.length > 7 ? arguments[7] : void 0,
              QC = arguments.length > 8 ? arguments[8] : void 0,
              rC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              iC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              XC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              RC = arguments.length > 12 ? arguments[12] : void 0,
              EC = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              xC = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              nC = arguments.length > 15 ? arguments[15] : void 0,
              wC = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, oC.k)(this, sC), null), this.uniqueId = (0, oC.k)(this, ZC, void 0), this.width = ((0, oC.k)(this, UC), (0, oC.k)(this, TC, -1)), this.height = ((0, oC.k)(this, dC), (0, oC.k)(this, MC, -1)), this.nodeMaterialSource = ((0, oC.k)(this, IC), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, oC.k)(this, eC, void 0), this.clearColor = ((0, oC.k)(this, qC), (0, oC.k)(this, tC, void 0)), this.autoClear = ((0, oC.k)(this, FC), (0, oC.k)(this, JC, !0)), this.forceAutoClearInAlphaMode = ((0, oC.k)(this, OC), (0, oC.k)(this, VC, !1)), this.alphaConstants = ((0, oC.k)(this, HC), (0, oC.k)(this, WC, void 0)), this.animations = ((0, oC.k)(this, mC), []), this.enablePixelPerfectMode = (0, oC.k)(this, fC, !1), this.forceFullscreenViewport = ((0, oC.k)(this, GC), (0, oC.k)(this, gC, !0)), this.inspectableCustomProperties = (0, oC.k)(this, zC), this.scaleMode = (0, oC.k)(this, YC, 1), this.alwaysForcePOT = ((0, oC.k)(this, NC), (0, oC.k)(this, pC, !1)), this._samples = ((0, oC.k)(this, CD), (0, oC.k)(this, DD, 1)), this.adaptScaleToCurrentViewport = ((0, oC.k)(this, lD), (0, oC.k)(this, oD, !1)), this.doNotSerialize = ((0, oC.k)(this, aD), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new aC.f(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new AC.i(1, 1), this._texelSize = AC.i.Zero(), this.onActivateObservable = new PC.c, this.onSizeChangedObservable = new PC.c, this.onApplyObservable = new PC.c, this.onBeforeRenderObservable = new PC.c, this.onAfterRenderObservable = new PC.c, this.DH = new PC.c, yC();
            let uC, jC = 1,
              SC = null;
            if (KC && !Array.isArray(KC)) {
              const CC = KC;
              KC = CC.uniforms ?? null, LC = CC.samplers ?? null, jC = CC.size ?? 1, bC = CC.camera ?? null, cC = CC.samplingMode ?? 1, hC = CC.engine, QC = CC.reusable, rC = Array.isArray(CC.defines) ? CC.defines.join("\n") : CC.defines ?? null, iC = CC.textureType ?? 0, XC = CC.vertexUrl ?? "postprocess", RC = CC.indexParameters, EC = CC.blockCompilation ?? !1, xC = CC.textureFormat ?? 5, nC = CC.shaderLanguage ?? 0, SC = CC.uniformBuffers ?? null, wC = CC.extraInitializations, uC = CC.effectWrapper
            } else vC && (jC = "number" === typeof vC ? vC : {
              width: vC.width,
              height: vC.height
            });
            if (this._useExistingThinPostProcess = !!uC, this._effectWrapper = uC ?? new kC.g({
                name: DC,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: lC,
                engine: hC || bC?.YV().eQ(),
                uniforms: KC,
                samplers: LC,
                uniformBuffers: SC,
                defines: rC,
                vertexUrl: XC,
                indexParameters: RC,
                blockCompilation: !0,
                shaderLanguage: nC,
                extraInitializations: void 0
              }), this.name = DC, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != bC ? (this.N9 = bC, this._scene = bC.YV(), bC.attachPostProcess(this), this._engine = this._scene.eQ(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : hC && (this._engine = hC, this._engine.postProcesses.push(this)), this._options = jC, this.renderTargetSamplingMode = cC || 1, this._reusable = QC || !1, this._textureType = iC, this._textureFormat = xC, this._shaderLanguage = nC || 0, this._samplers = LC || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = lC, this._vertexUrl = XC, this._parameters = KC || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = SC || [], this._indexParameters = RC, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const DC = [];
              this._gatherImports(this._engine.isWebGPU && !CC.ForceGLSL, DC), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(EC, rC, wC, DC)
            }
          }
          _gatherImports() {
            let CC = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? CC.push(Promise.all([lC.e(687).then((() => lC(65200)))])) : CC.push(Promise.all([lC.e(677).then((() => lC(65051)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          eQ() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(CC) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = CC, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new aC.f(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              oC = arguments.length > 3 ? arguments[3] : void 0,
              aC = arguments.length > 4 ? arguments[4] : void 0,
              PC = arguments.length > 5 ? arguments[5] : void 0,
              AC = arguments.length > 6 ? arguments[6] : void 0,
              KC = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(CC, DC, lC, oC, aC, PC, AC, KC), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(CC, DC) {
            let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let aC = 0; aC < this._textureCache.length; aC++)
              if (this._textureCache[aC].texture.width === CC.width && this._textureCache[aC].texture.height === CC.height && this._textureCache[aC].postProcessChannel === lC && this._textureCache[aC].texture._generateDepthBuffer === DC.generateDepthBuffer && this._textureCache[aC].texture.samples === DC.samples) return this._textureCache[aC].texture;
            const oC = this._engine.createRenderTargetTexture(CC, DC);
            return this._textureCache.push({
              texture: oC,
              postProcessChannel: lC,
              lastUsedRenderId: -1
            }), oC
          }
          _flushTextureCache() {
            const CC = this._renderId;
            for (let DC = this._textureCache.length - 1; DC >= 0; DC--)
              if (CC - this._textureCache[DC].lastUsedRenderId > 100) {
                let CC = !1;
                for (let lC = 0; lC < this._textures.length; lC++)
                  if (this._textures.data[lC] === this._textureCache[DC].texture) {
                    CC = !0;
                    break
                  } CC || (this._textureCache[DC].texture.dispose(), this._textureCache.splice(DC, 1))
              }
          }
          resize(CC, DC) {
            let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = CC, this.height = DC;
            let PC = null;
            if (lC)
              for (let LC = 0; LC < lC._postProcesses.length; LC++)
                if (null !== lC._postProcesses[LC]) {
                  PC = lC._postProcesses[LC];
                  break
                } const AC = {
                width: this.width,
                height: this.height
              },
              KC = {
                generateMipMaps: oC,
                generateDepthBuffer: aC || PC === this,
                generateStencilBuffer: (aC || PC === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(AC, KC, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(AC, KC, 1)), this._texelSize.ZDC(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let CC;
            if (this._shareOutputWithPostProcess) CC = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) CC = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let DC;
              CC = this.inputTexture;
              for (let lC = 0; lC < this._textureCache.length; lC++)
                if (this._textureCache[lC].texture === CC) {
                  DC = this._textureCache[lC];
                  break
                } DC && (DC.lastUsedRenderId = this._renderId)
            }
            return CC
          }
          activate(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              lC = arguments.length > 2 ? arguments[2] : void 0;
            const oC = null === CC || void 0 !== CC.cameraRigMode ? CC || this.N9 : null,
              aC = oC?.YV() ?? CC,
              PC = aC.eQ(),
              AC = PC.getCaps().maxTextureSize,
              KC = (DC ? DC.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              LC = (DC ? DC.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let vC = this._options.width || KC,
              bC = this._options.height || LC;
            const cC = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let kC = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const CC = PC.currentViewport;
                CC && (vC *= CC.width, bC *= CC.height)
              }(cC || this.alwaysForcePOT) && (this._options.width || (vC = PC.needPOTTextures ? (0, hC.i)(vC, AC, this.scaleMode) : vC), this._options.height || (bC = PC.needPOTTextures ? (0, hC.i)(bC, AC, this.scaleMode) : bC)), this.width === vC && this.height === bC && (kC = this._getTarget()) || this.resize(vC, bC, oC, cC, lC), this._textures.forEach((CC => {
                CC.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(CC, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return kC || (kC = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.ZDC(KC / vC, LC / bC), this._engine.bindFramebuffer(kC, 0, KC, LC, this.forceFullscreenViewport)) : (this._scaleRatio.ZDC(1, 1), this._engine.bindFramebuffer(kC, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(oC), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : aC.clearColor, aC._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), kC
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
            let CC;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.eQ().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), CC = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", CC?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let CC = this._textureCache.length - 1; CC >= 0; CC--) this._textureCache[CC].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(CC) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = CC.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(CC) {
            let DC;
            if (CC = CC || this.N9, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (DC = this._parentContainer.postProcesses.indexOf(this), DC > -1 && this._parentContainer.postProcesses.splice(DC, 1), this._parentContainer = null), DC = this._engine.postProcesses.indexOf(this), -1 !== DC && this._engine.postProcesses.splice(DC, 1), this.DH.notifyObservers(), CC) {
              if (CC.detachPostProcess(this), DC = CC._postProcesses.indexOf(this), 0 === DC && CC._postProcesses.length > 0) {
                const CC = this.N9._getFirstPostProcess();
                CC && CC.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const CC = vC.e.Serialize(this),
              DC = this.getCamera() || this._scene && this._scene.activeCamera;
            return CC.customType = "BABYLON." + this.getClassName(), CC.cameraId = DC ? DC.id : null, CC.reusable = this._reusable, CC.textureType = this._textureType, CC.fragmentUrl = this._fragmentUrl, CC.parameters = this._parameters, CC.samplers = this._samplers, CC.uniformBuffers = this._uniformBuffers, CC.options = this._options, CC.defines = this._postProcessDefines, CC.textureFormat = this._textureFormat, CC.vertexUrl = this._vertexUrl, CC.indexParameters = this._indexParameters, CC
          }
          clone() {
            const DC = this.serialize();
            DC._engine = this._engine, DC.cameraId = null;
            const lC = CC.Parse(DC, this._scene, "");
            return lC ? (lC.onActivateObservable = this.onActivateObservable.clone(), lC.onSizeChangedObservable = this.onSizeChangedObservable.clone(), lC.onApplyObservable = this.onApplyObservable.clone(), lC.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), lC.onAfterRenderObservable = this.onAfterRenderObservable.clone(), lC._prePassEffectConfiguration = this._prePassEffectConfiguration, lC) : null
          }
          static Parse(CC, DC, lC) {
            const oC = (0, bC.e)(CC.customType);
            if (!oC || !oC._Parse) return null;
            const aC = DC ? DC.getCameraById(CC.cameraId) : null;
            return oC._Parse(CC, aC, DC, lC)
          }
          static _Parse(DC, lC, oC, aC) {
            return vC.e.Parse((() => new CC(DC.name, DC.fragmentUrl, DC.parameters, DC.samplers, DC.options, lC, DC.renderTargetSamplingMode, DC._engine, DC.reusable, DC.defines, DC.textureType, DC.vertexUrl, DC.indexParameters, !1, DC.textureFormat)), DC, oC, aC)
          }
        }, (() => {
          const lC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          DC = [(0, LC.J)()], KC = [(0, LC.J)()], cC = [(0, LC.J)()], QC = [(0, LC.J)()], rC = [(0, LC.J)()], iC = [(0, LC.p)()], XC = [(0, LC.J)()], RC = [(0, LC.J)()], EC = [(0, LC.J)()], xC = [(0, LC.J)()], nC = [(0, LC.J)()], wC = [(0, LC.J)()], uC = [(0, LC.J)()], jC = [(0, LC.J)()], SC = [(0, LC.J)("samples")], BC = [(0, LC.J)()], (0, oC.g)(CC, null, KC, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: CC => "name" in CC,
              get: CC => CC.name
            },
            metadata: lC
          }, null, sC), (0, oC.g)(CC, null, EC, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "alphaMode" in CC,
              get: CC => CC.alphaMode
            },
            metadata: lC
          }, null, sC), (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: CC => "uniqueId" in CC,
              get: CC => CC.uniqueId,
              set: (CC, DC) => {
                CC.uniqueId = DC
              }
            },
            metadata: lC
          }, ZC, UC), (0, oC.g)(null, null, cC, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: CC => "width" in CC,
              get: CC => CC.width,
              set: (CC, DC) => {
                CC.width = DC
              }
            },
            metadata: lC
          }, TC, dC), (0, oC.g)(null, null, QC, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: CC => "height" in CC,
              get: CC => CC.height,
              set: (CC, DC) => {
                CC.height = DC
              }
            },
            metadata: lC
          }, MC, IC), (0, oC.g)(null, null, rC, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "renderTargetSamplingMode" in CC,
              get: CC => CC.renderTargetSamplingMode,
              set: (CC, DC) => {
                CC.renderTargetSamplingMode = DC
              }
            },
            metadata: lC
          }, eC, qC), (0, oC.g)(null, null, iC, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "clearColor" in CC,
              get: CC => CC.clearColor,
              set: (CC, DC) => {
                CC.clearColor = DC
              }
            },
            metadata: lC
          }, tC, FC), (0, oC.g)(null, null, XC, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: CC => "autoClear" in CC,
              get: CC => CC.autoClear,
              set: (CC, DC) => {
                CC.autoClear = DC
              }
            },
            metadata: lC
          }, JC, OC), (0, oC.g)(null, null, RC, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "forceAutoClearInAlphaMode" in CC,
              get: CC => CC.forceAutoClearInAlphaMode,
              set: (CC, DC) => {
                CC.forceAutoClearInAlphaMode = DC
              }
            },
            metadata: lC
          }, VC, HC), (0, oC.g)(null, null, xC, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: CC => "alphaConstants" in CC,
              get: CC => CC.alphaConstants,
              set: (CC, DC) => {
                CC.alphaConstants = DC
              }
            },
            metadata: lC
          }, WC, mC), (0, oC.g)(null, null, nC, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "enablePixelPerfectMode" in CC,
              get: CC => CC.enablePixelPerfectMode,
              set: (CC, DC) => {
                CC.enablePixelPerfectMode = DC
              }
            },
            metadata: lC
          }, fC, GC), (0, oC.g)(null, null, wC, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: CC => "forceFullscreenViewport" in CC,
              get: CC => CC.forceFullscreenViewport,
              set: (CC, DC) => {
                CC.forceFullscreenViewport = DC
              }
            },
            metadata: lC
          }, gC, zC), (0, oC.g)(null, null, uC, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "scaleMode" in CC,
              get: CC => CC.scaleMode,
              set: (CC, DC) => {
                CC.scaleMode = DC
              }
            },
            metadata: lC
          }, YC, NC), (0, oC.g)(null, null, jC, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: CC => "alwaysForcePOT" in CC,
              get: CC => CC.alwaysForcePOT,
              set: (CC, DC) => {
                CC.alwaysForcePOT = DC
              }
            },
            metadata: lC
          }, pC, CD), (0, oC.g)(null, null, SC, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: CC => "_samples" in CC,
              get: CC => CC._samples,
              set: (CC, DC) => {
                CC._samples = DC
              }
            },
            metadata: lC
          }, DD, lD), (0, oC.g)(null, null, BC, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: CC => "adaptScaleToCurrentViewport" in CC,
              get: CC => CC.adaptScaleToCurrentViewport,
              set: (CC, DC) => {
                CC.adaptScaleToCurrentViewport = DC
              }
            },
            metadata: lC
          }, oD, aD), lC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: lC
          })
        })(), CC
      })(),
      rC = !1;

    function yC() {
      rC || (rC = !0, cC.c.prototype.setTextureFromPostProcess = function(CC, DC, lC) {
        let oC = null;
        DC && (DC._forcedOutputTexture ? oC = DC._forcedOutputTexture : DC._textures.data[DC._currentRenderTextureInd] && (oC = DC._textures.data[DC._currentRenderTextureInd])), this._bindTexture(CC, oC?.texture ?? null, lC)
      }, cC.c.prototype.setTextureFromPostProcessOutput = function(CC, DC, lC) {
        this._bindTexture(CC, DC?._outputTexture?.texture ?? null, lC)
      }, KC.e.prototype.setTextureFromPostProcess = function(CC, DC) {
        this._engine.setTextureFromPostProcess(this._samplers[CC], DC, CC)
      }, KC.e.prototype.setTextureFromPostProcessOutput = function(CC, DC) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[CC], DC, CC)
      }, (0, bC.f)("BABYLON.PostProcess", QC))
    }
  },
  54699: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      f: () => PC
    });
    var oC = lC(54683),
      aC = lC(39165);
    class PC extends oC.g {
      _gatherImports(CC, DC) {
        CC ? (this._webGPUReady = !0, DC.push(Promise.all([lC.e(694).then((() => lC(65246)))]))) : DC.push(Promise.all([lC.e(695).then((() => lC(65249)))])), super._gatherImports(CC, DC)
      }
      constructor(CC) {
        let DC = arguments.length > 2 ? arguments[2] : void 0;
        const lC = {
          name: CC,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aC.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: PC.FragmentUrl,
          ...DC
        };
        lC.engine || (lC.engine = aC.b.LastCreatedEngine), super(lC)
      }
    }
    PC.FragmentUrl = "pass";
    class AC extends oC.g {
      _gatherImports(CC, DC) {
        CC ? (this._webGPUReady = !0, DC.push(Promise.all([lC.e(696).then((() => lC(65257)))]))) : DC.push(Promise.all([lC.e(697).then((() => lC(65259)))])), super._gatherImports(CC, DC)
      }
      constructor(CC) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: CC,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aC.b.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: AC.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(CC) {
        if (!(CC < 0 || CC > 5)) switch (this._face = CC, this._face) {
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
    AC.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);