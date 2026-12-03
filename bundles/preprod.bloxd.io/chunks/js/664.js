export const id = 664;
export const ids = [664];
export const modules = {
  56703: (II, RI, sI) => {
    sI.d(RI, {
      d: () => wI
    });
    var WI = sI(40266),
      QI = sI(40244),
      TI = sI(44123),
      eI = sI(43777),
      gI = sI(43554),
      MI = sI(41907),
      OI = sI(43763),
      lI = sI(43791),
      AI = sI(40251),
      cI = sI(43521),
      zI = sI(43738),
      JI = sI(43833);
    class qI {
      get renderList() {
        return this._renderList
      }
      set renderList(II) {
        this._renderList !== II && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), II && (this._unObserveRenderList = (0, AI.h)(II, this._renderListHasChanged)), this._renderList = II)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(II) {
        II !== this._disableImageProcessing && (this._disableImageProcessing = II, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(II) {
        this._disableDepthPrePass = II, this._renderingManager.disableDepthPrePass = II
      }
      get name() {
        return this._name
      }
      set name(II) {
        if (this._name !== II) {
          if (this._name = II, this._sceneUBOs)
            for (let II = 0; II < this._sceneUBOs.length; ++II) this._sceneUBOs[II].name = `Scene ubo #${II} for ${this.name}`;
          if (this._scene)
            for (let II = 0; II < this._renderPassIds.length; ++II) {
              const RI = this._renderPassIds[II];
              this._engine._renderPassNames[RI] = `${this._name}#${II}`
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
      setMaterialForRendering(II, RI) {
        let sI;
        sI = Array.isArray(II) ? II : [II];
        for (let WI = 0; WI < sI.length; ++WI)
          for (let II = 0; II < this.options.numPasses; ++II) {
            let QI = sI[WI];
            sI[WI].PU && (QI = sI[WI].FOI), QI.setMaterialForRenderPass(this._renderPassIds[II], void 0 !== RI ? Array.isArray(RI) ? RI[II] : RI : void 0)
          }
      }
      _freezeActiveMeshes(II) {
        this._freezeActiveMeshesCancel = (0, cI.e)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, II)
            for (let II = 0; II < this._activeMeshes.length; II++) this._activeMeshes.data[II]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((II, RI) => {
          this._freezeActiveMeshesCancel = null, RI ? (MI.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), II && MI.c.Error(II)) : (MI.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), II && (MI.c.Error(II), II.stack && MI.c.Error(II.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let II = 0; II < this._activeMeshes.length; II++) this._activeMeshes.data[II]._unFreeze();
        this._isFrozen = !1
      }
      constructor(II, RI, sI) {
        this._unObserveRenderList = null, this._renderListHasChanged = (II, RI) => {
          const sI = this._renderList ? this._renderList.length : 0;
          if (0 === RI && sI > 0 || 0 === sI)
            for (const WI of this._scene.meshes) WI._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new WI.d, this.onAfterRenderObservable = new WI.d, this.onBeforeRenderingManagerRenderObservable = new WI.d, this.onAfterRenderingManagerRenderObservable = new WI.d, this.onInitRenderingObservable = new WI.d, this.onFinishRenderingObservable = new WI.d, this.onFastPathRenderObservable = new WI.d, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new zI.g(256), this._activeBoundingBoxes = new zI.g(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = II, this._scene = RI, this._engine = this._scene.iJ(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...sI
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new lI.b(RI), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const II of this._scene.lights) II.getTypeID() === JI.e.LIGHTTYPEID_CLUSTERED_CONTAINER && II.isSupported && II._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let II = 0; II < this.options.numPasses; ++II) this._engine.releaseRenderPassId(this._renderPassIds[II]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let II = 0; II < this.options.numPasses; ++II) this._renderPassIds[II] = this._engine.createRenderPassId(`${this.name}#${II}`)
      }
      _createSceneUBO(II, RI) {
        const sI = this._scene.iJ(),
          WI = new OI.b(sI, void 0, RI, II, void 0, !1);
        return WI.addUniform("viewProjection", 16), RI && WI.addUniform("viewProjectionR", 16), WI.addUniform("view", 16), WI.addUniform("projection", 16), WI.addUniform("vEyePosition", 4), WI.addUniform("inverseProjection", 16), WI
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const II = this._engine._currentRenderTarget,
          RI = !(!II || !II.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const II = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${II} for ${this.name}`, RI)), this._sceneUBOIsMultiview.push(RI)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== RI && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, RI), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = RI);
        const sI = this._sceneUBOs[this._currentSceneUBOIndex++];
        return sI.unbindEffect(), sI
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(II) {
        this._refreshRate = II, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(II, RI) {
        this.prepareRenderList(), this.initRender(II, RI);
        const sI = this._checkReadiness();
        return this.finishRender(), sI
      }
      prepareRenderList() {
        const II = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let RI = 0; RI < this._waitingRenderList.length; RI++) {
              const sI = this._waitingRenderList[RI],
                WI = II.getMeshById(sI);
              WI && this.renderList.push(WI)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const II = this._scene.meshes;
          for (let RI = 0; RI < II.length; RI++) {
            const sI = II[RI];
            this.renderListPredicate(sI) && this.renderList.push(sI)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(II, RI) {
        const sI = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), sI && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(sI.getViewMatrix(), sI.getProjectionMatrix(!0)), this._scene._activeCamera = sI, this._engine.setViewport(sI.rigParent ? sI.rigParent.viewport : sI.viewport, II, RI)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const II = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (II.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), II._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== II.activeCamera && II.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), II.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[II], this.onBeforeRenderObservable.notifyObservers(II);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(II);
        else {
          const RI = this._prepareRenderingManager(II),
            sI = this._scene.getOutlineRenderer?.(),
            WI = sI?.enabled;
          sI && (sI.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(II), this._renderingManager.render(this.customRenderFunction, RI, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(II), sI && (sI.enabled = WI)
        }
        RI || this.onAfterRenderObservable.notifyObservers(II), this._engine.currentRenderPassId = sI
      }
      _checkReadiness() {
        const II = this._scene,
          RI = this._engine.currentRenderPassId;
        let sI = !0;
        II.getViewMatrix() || II.updateTransformMatrix();
        const WI = this.options.numPasses;
        for (let QI = 0; QI < WI && sI; QI++) {
          const RI = this.renderList ? this.renderList : II.frameGraph ? II.meshes : II.getActiveMeshes().data,
            TI = this.renderList || II.frameGraph ? RI.length : II.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[QI], this.onBeforeRenderObservable.notifyObservers(QI);
          let eI = null,
            gI = TI;
          this.getCustomRenderList && (eI = this.getCustomRenderList(QI, RI, TI), eI && (gI = eI.length)), eI || (eI = RI), this.options.doNotChangeAspectRatio || II.updateTransformMatrix(!0);
          for (let II = 0; II < gI && sI; ++II) {
            const RI = eI[II];
            if (!RI.isEnabled() || RI.isBlocked || !RI.isVisible || !RI.HZ) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(RI, this.refreshRate, !0)) {
                sI = !1;
                continue
              }
            } else if (!RI.isReady(!0)) {
              sI = !1;
              continue
            }
            let WI = RI._edgesRenderer,
              QI = RI.hasThinInstances;
            if (RI.PU) {
              const II = RI.FOI;
              II.edgesShareWithInstances && II._edgesRenderer?.isEnabled && (WI = II._edgesRenderer, QI = !0)
            } else RI.COI && RI.edgesShareWithInstances && (QI = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && WI?.isEnabled && (WI.isReady(QI) || (sI = !1))
          }
          if (this.renderParticles && II.particlesEnabled) {
            const RI = this.particleSystemList || II.uZ;
            for (const II of RI) II.isReady() || (sI = !1)
          }
          if (this.renderSprites && II.spritesEnabled) {
            const RI = this.spriteManagerList || II.spriteManagers;
            if (RI)
              for (const WI of RI) II.activeCamera && 0 === (WI.layerMask & II.activeCamera.layerMask) || WI.isReady && !WI.isReady() && (sI = !1)
          }
          this.onAfterRenderObservable.notifyObservers(QI), WI > 1 && (II.incrementRenderId(), II.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = RI, sI
      }
      _prepareRenderingManager() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = this._scene;
        let WI, QI, TI = null;
        const eI = this.renderList ? this.renderList : sI.frameGraph ? sI.meshes : sI.getActiveMeshes().data,
          gI = this.renderList || sI.frameGraph ? eI.length : sI.getActiveMeshes().length;
        if (this.getCustomRenderList && (TI = this.getCustomRenderList(II, eI, gI)), TI) WI = TI.length, QI = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !RI && !this._engine.isWebGPU) return eI;
          this._defaultRenderListPrepared = !0, TI = eI, WI = gI, QI = !this.renderList || this.forceLayerMaskCheck
        }
        const MI = sI.activeCamera,
          OI = this.cameraForLOD ?? MI,
          lI = sI.getBoundingBoxRenderer?.();
        if (sI._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && lI) {
            lI.reset();
            for (let II = 0; II < this._activeBoundingBoxes.length; II++) {
              const RI = this._activeBoundingBoxes.data[II];
              lI.renderList.push(RI)
            }
          }
          return TI
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), lI && lI.reset(), this.renderMeshes) {
          const II = sI.getRenderId(),
            RI = sI.getFrameId();
          for (let eI = 0; eI < WI; eI++) {
            const WI = TI[eI];
            if (WI && !WI.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(WI, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!WI.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let TI, eI;
              if (OI) {
                const II = WI._internalAbstractMeshDataInfo._currentLOD.get(OI);
                II && II[1] === RI ? TI = II[0] : (TI = sI.customLODSelector ? sI.customLODSelector(WI, OI) : WI.getLOD(OI), II ? (II[0] = TI, II[1] = RI) : WI._internalAbstractMeshDataInfo._currentLOD.set(OI, [TI, RI]))
              } else TI = WI;
              if (!TI) continue;
              if (TI !== WI && 0 !== TI.billboardMode && TI.computeWorldMatrix(), TI._preActivateForIntermediateRendering(II), eI = !(!QI || !MI) && 0 === (WI.layerMask & MI.layerMask), WI.isEnabled() && WI.isVisible && WI.HZ && !eI) {
                if (this._activeMeshes.push(WI), TI._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, TI !== WI && TI._activate(II, !0), this.enableBoundingBoxRendering && lI && lI._preActiveMesh(WI), WI._activate(II, !0) && WI.HZ.length) {
                  WI.PU ? WI._internalAbstractMeshDataInfo._actAsRegularMesh && (TI = WI) : TI._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, TI._internalAbstractMeshDataInfo._isActiveIntermediate = !0, sI._prepareSkeleton(TI);
                  for (let II = 0; II < TI.HZ.length; II++) {
                    const RI = TI.HZ[II];
                    this.enableBoundingBoxRendering && lI && lI._evaluateSubMesh(WI, RI), this._renderingManager.dispatch(RI, TI)
                  }
                }
                WI._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && lI && RI)
          for (let AI = 0; AI < lI.renderList.length; AI++) {
            const II = lI.renderList.data[AI];
            this._activeBoundingBoxes.push(II)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const II = this.particleSystemList || sI.uZ;
          for (let RI = 0; RI < II.length; RI++) {
            const sI = II[RI],
              WI = sI.emitter;
            sI.isStarted() && WI && (!WI.position || WI.isEnabled()) && this._renderingManager.dispatchParticles(sI)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return TI
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(II, RI, sI, WI)
      }
      setRenderingAutoClearDepthStencil(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(II, RI, sI, WI), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const II = new qI(this.name, this._scene, this.options);
        return this.renderList && (II.renderList = this.renderList.slice(0)), II
      }
      dispose() {
        const II = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          RI = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let sI = 0; sI < RI; sI++) {
          const RI = II[sI];
          RI && void 0 !== RI.getMaterialForRenderPass(this.renderPassId) && RI.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const sI of this._sceneUBOs) sI.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === qI.REFRESHRATE_RENDER_ONCE && (this.refreshRate = qI.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    qI.REFRESHRATE_RENDER_ONCE = 0, qI.REFRESHRATE_RENDER_ONEVERYFRAME = 1, qI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var XI = sI(43516);
    class wI extends TI.d {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(II) {
        this._objectRenderer.renderListPredicate = II
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(II) {
        this._objectRenderer.renderList = II
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(II) {
        this._objectRenderer.particleSystemList = II
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(II) {
        this._objectRenderer.getCustomRenderList = II
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(II) {
        this._objectRenderer.renderParticles = II
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(II) {
        this._objectRenderer.renderSprites = II
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(II) {
        this._objectRenderer.enableBoundingBoxRendering = II
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(II) {
        this._objectRenderer.enableOutlineRendering = II
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(II) {
        this._objectRenderer.forceLayerMaskCheck = II
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(II) {
        this._objectRenderer.activeCamera = II
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(II) {
        this._objectRenderer.cameraForLOD = II
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(II) {
        this._objectRenderer.disableImageProcessing = II
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(II) {
        this._objectRenderer.customIsReadyFunction = II
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(II) {
        this._objectRenderer.customRenderFunction = II
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(II) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(II)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(II) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(II)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(II) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(II)
      }
      set onClear(II) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(II)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(II) {
        this._objectRenderer._waitingRenderList = II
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
      setMaterialForRendering(II, RI) {
        this._objectRenderer.setMaterialForRendering(II, RI)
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
      set boundingBoxSize(II) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(II)) return;
        this._boundingBoxSize = II;
        const RI = this.rU();
        RI && RI.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(II, RI, sI) {
        let eI, gI, OI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          lI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          AI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          cI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          zI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : TI.d.TRILINEAR_SAMPLINGMODE,
          JI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          XI = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          wI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          EI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          kI = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          bI = arguments.length > 13 ? arguments[13] : void 0,
          xI = arguments.length > 14 ? arguments[14] : void 0,
          SI = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          HI = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          pI = !0,
          vI = !1;
        if ("object" === typeof OI) {
          const II = OI;
          OI = !!II.generateMipMaps, lI = II.doNotChangeAspectRatio ?? !0, AI = II.type ?? 0, cI = !!II.isCube, zI = II.samplingMode ?? TI.d.TRILINEAR_SAMPLINGMODE, JI = II.generateDepthBuffer ?? !0, XI = !!II.generateStencilBuffer, wI = !!II.isMulti, EI = II.format ?? 5, kI = !!II.delayAllocation, bI = II.samples, xI = II.creationFlags, SI = !!II.noColorAttachment, HI = !!II.useSRGBBuffer, eI = II.colorAttachment, pI = II.gammaSpace ?? pI, gI = II.existingObjectRenderer, vI = !!II.enableClusteredLights
        }
        if (super(null, sI, !OI, void 0, zI, void 0, void 0, void 0, void 0, EI), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new WI.d, this.onAfterUnbindObservable = new WI.d, this.onClearObservable = new WI.d, this.onResizeObservable = new WI.d, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = QI.n.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(sI = this.rU())) return;
        const KI = this.rU().iJ();
        this._gammaSpace = pI, this._coordinatesMode = TI.d.PROJECTION_MODE, this.name = II, this.isRenderTarget = !0, this._initialSizeParameter = RI, this._dontDisposeObjectRenderer = !!gI, this._processSizeParameter(RI), this._objectRenderer = gI ?? new qI(II, sI, {
          numPasses: cI ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: lI,
          enableClusteredLights: vI
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const II = this._scene;
          if (!this._disableEngineStages)
            for (const RI of II._beforeRenderTargetClearStage) RI.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(KI) : this.skipInitialClear || KI.clear(this.clearColor ?? II.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || II.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const RI of II._beforeRenderTargetDrawStage) RI.action(this, this._currentFaceIndex, this._currentLayer);
          KI._debugPushGroup && KI._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (KI._debugPopGroup && KI._debugPopGroup(), !this._disableEngineStages)
            for (const RI of this._scene._afterRenderTargetDrawStage) RI.action(this, this._currentFaceIndex, this._currentLayer);
          const II = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const RI of this._scene._afterRenderTargetPostProcessStage) RI.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = II), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), KI) : MI.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(KI) : this.skipInitialClear || KI.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = KI.onResizeObservable.add((() => {})), this._generateMipMaps = !!OI, this._doNotChangeAspectRatio = lI, wI || (this._renderTargetOptions = {
          generateMipMaps: OI,
          type: AI,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: JI,
          generateStencilBuffer: XI,
          samples: bI,
          creationFlags: xI,
          noColorAttachment: SI,
          useSRGBBuffer: HI,
          colorAttachment: eI,
          label: this.name
        }, this.samplingMode === TI.d.NEAREST_SAMPLINGMODE && (this.wrapU = TI.d.CLAMP_ADDRESSMODE, this.wrapV = TI.d.CLAMP_ADDRESSMODE), kI || (cI ? (this._renderTarget = sI.iJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = TI.d.INVCUBIC_MODE, this._textureMatrix = QI.c.Identity()) : this._renderTarget = sI.iJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== bI && (this.samples = bI)))
      }
      createDepthStencilTexture() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          TI = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(II, RI, sI, WI, QI, TI)
      }
      _processSizeParameter(II) {
        if (II.ratio) {
          this._sizeRatio = II.ratio;
          const RI = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(RI.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(RI.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = II
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(II) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(II))
      }
      addPostProcess(II) {
        if (!this._postProcessManager) {
          const II = this.rU();
          if (!II) return;
          this._postProcessManager = new eI.e(II), this._postProcesses = new Array
        }
        this._postProcesses.push(II), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (II)
            for (const II of this._postProcesses) II.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(II) {
        if (!this._postProcesses) return;
        const RI = this._postProcesses.indexOf(II); - 1 !== RI && (this._postProcesses.splice(RI, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(II) {
        this._objectRenderer.refreshRate = II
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
        const II = this._size.layers;
        if (II) return II;
        const RI = this._size.depth;
        return RI || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(II) {
        const RI = Math.max(1, this.getRenderSize() * II);
        this.resize(RI)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(II) {
        const RI = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const sI = this.rU();
        sI && (this._processSizeParameter(II), this._renderTarget = RI ? sI.iJ().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : sI.iJ().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(II, RI)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => sI(56713))).then((II => this._dumpTools = II))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const II = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), II
      }
      _render() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = this.rU();
        if (!sI) return;
        void 0 !== this.useCameraPostProcesses && (II = this.useCameraPostProcesses);
        const WI = sI.iJ();
        if (WI._debugPushGroup && WI._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let QI = 0; QI < 6; QI++) this._renderToTarget(QI, II, RI), sI.incrementRenderId(), sI.resetCachedMaterial();
          else this._renderToTarget(0, II, RI);
        else
          for (let QI = 0; QI < this.getRenderLayers(); QI++) this._renderToTarget(0, II, RI, QI), sI.incrementRenderId(), sI.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), WI._debugPopGroup && WI._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(II, RI) {
        const sI = II * RI,
          WI = (0, gI.l)(sI + 16384 / (128 + sI));
        return Math.min((0, gI.b)(II), WI)
      }
      _bindFrameBuffer() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const sI = this.rU();
        if (!sI) return;
        const WI = sI.iJ();
        this._renderTarget && WI.bindFramebuffer(this._renderTarget, this.isCube ? II : void 0, void 0, void 0, this.ignoreCameraViewport, 0, RI)
      }
      _unbindFrameBuffer(II, RI) {
        this._renderTarget && II.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(RI)
        }))
      }
      _prepareFrame(II, RI, sI, WI) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(RI, sI) : WI && II.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(RI, sI)
      }
      _renderToTarget(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const QI = this.rU();
        if (!QI) return;
        const TI = QI.iJ();
        this._currentFaceIndex = II, this._currentLayer = WI, this._currentUseCameraPostProcess = RI, this._currentDumpForDebug = sI, this._prepareFrame(QI, II, WI, RI), this._objectRenderer.render(II + WI, !0), this._unbindFrameBuffer(TI, II), this._texture && this.isCube && 5 === II && TI.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(II, RI, sI, WI)
      }
      setRenderingAutoClearDepthStencil(II, RI) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(II, RI)
      }
      clone() {
        const II = this.getSize(),
          RI = new wI(this.name, II, this.rU(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return RI.hasAlpha = this.hasAlpha, RI.level = this.level, RI.coordinatesMode = this.coordinatesMode, this.renderList && (RI.renderList = this.renderList.slice(0)), RI
      }
      serialize() {
        if (!this.name) return null;
        const II = super.serialize();
        if (II.renderTargetSize = this.getRenderSize(), II.renderList = [], this.renderList)
          for (let RI = 0; RI < this.renderList.length; RI++) II.renderList.push(this.renderList[RI].id);
        return II
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.rU().iJ().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const II = this.rU();
        if (!II) return;
        let RI = II.customRenderTargets.indexOf(this);
        RI >= 0 && II.customRenderTargets.splice(RI, 1);
        for (const sI of II.cameras) RI = sI.customRenderTargets.indexOf(this), RI >= 0 && sI.customRenderTargets.splice(RI, 1);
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
    wI.REFRESHRATE_RENDER_ONCE = qI.REFRESHRATE_RENDER_ONCE, wI.REFRESHRATE_RENDER_ONEVERYFRAME = qI.REFRESHRATE_RENDER_ONEVERYFRAME, wI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = qI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(wI.prototype, "noPrePassRenderer") || Object.defineProperty(wI.prototype, "noPrePassRenderer", (0, XI.g)("RenderTargetTexture", "noPrePassRenderer"))
  },
  56687: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI,
      e: () => lI
    });
    var WI = sI(43774),
      QI = sI(41269),
      TI = sI(40266),
      eI = sI(43475),
      gI = sI(43965);
    const MI = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class OI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI;
        this._fullscreenViewport = new QI.d(0, 0, 1, 1);
        const sI = RI.positions ?? MI.positions,
          TI = RI.indices ?? MI.indices;
        this.engine = II, this._vertexBuffers = {
          [WI.i.PositionKind]: new WI.i(II, sI, WI.i.PositionKind, !1, !1, 2)
        }, this._indexBuffer = II.createIndexBuffer(TI), this._indexBufferLength = TI.length, this._onContextRestoredObserver = II.FJ.add((() => {
          this._indexBuffer = II.createIndexBuffer(TI);
          for (const II in this._vertexBuffers) {
            this._vertexBuffers[II]._rebuild()
          }
        }))
      }
      setViewport() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(II)
      }
      bindBuffers(II) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, II)
      }
      applyEffectWrapper(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = RI, this.engine.stencilState.stencilTest = sI, this.engine.enableEffect(II.drawWrapper), this.bindBuffers(II.effect), II.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(II) {
        return void 0 !== II.renderTarget
      }
      render(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!II.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const sI = null === RI ? null : this._isRenderTargetTexture(RI) ? RI.renderTarget : RI;
        sI && this.engine.bindFramebuffer(sI), this.applyEffectWrapper(II), this.draw(), sI && this.engine.unBindFramebuffer(sI), this.restoreStates()
      }
      dispose() {
        const II = this._vertexBuffers[WI.i.PositionKind];
        II && (II.dispose(), delete this._vertexBuffers[WI.i.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.FJ.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class lI {
      static RegisterShaderCodeProcessing(II, RI) {
        RI ? lI._CustomShaderCodeProcessing[II ?? ""] = RI : delete lI._CustomShaderCodeProcessing[II ?? ""]
      }
      static _GetShaderCodeProcessing(II) {
        return lI._CustomShaderCodeProcessing[II] ?? lI._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(II) {
        this.options.name = II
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
      set effect(II) {
        this._drawWrapper.effect = II
      }
      constructor(II) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new TI.d(void 0, !0), this.onApplyObservable = new TI.d, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...II,
          name: II.name || "effectWrapper",
          engine: II.engine,
          uniforms: II.uniforms || II.uniformNames || [],
          uniformNames: void 0,
          samplers: II.samplers || II.samplerNames || [],
          samplerNames: void 0,
          attributeNames: II.attributeNames || ["position"],
          uniformBuffers: II.uniformBuffers || [],
          defines: II.defines || "",
          useShaderStore: II.useShaderStore || !1,
          vertexUrl: II.vertexUrl || II.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: II.fragmentShader || "pass",
          indexParameters: II.indexParameters,
          blockCompilation: II.blockCompilation || !1,
          shaderLanguage: II.shaderLanguage || 0,
          onCompiled: II.onCompiled || void 0,
          extraInitializations: II.extraInitializations || void 0,
          extraInitializationsAsync: II.extraInitializationsAsync || void 0,
          useAsPostProcess: II.useAsPostProcess ?? !1,
          allowEmptySourceTexture: II.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), II.vertexUrl || II.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.FJ.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new gI.e(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const RI = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, RI, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          WI = arguments.length > 2 ? arguments[2] : void 0,
          QI = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, QI && this._importPromises.push(...QI);
        const TI = this.options.engine.isWebGPU && !lI.ForceGLSL;
        this._gatherImports(TI, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(TI && this._webGPUReady ? sI.e(717).then((() => sI(67232))) : sI.e(706).then((() => sI(67065)))), void 0 !== WI && WI(TI, this._importPromises), TI && this._webGPUReady && (this.options.shaderLanguage = 1), II || this.updateEffect(RI)
      }
      updateEffect() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          WI = arguments.length > 3 ? arguments[3] : void 0,
          QI = arguments.length > 4 ? arguments[4] : void 0,
          TI = arguments.length > 5 ? arguments[5] : void 0,
          gI = arguments.length > 6 ? arguments[6] : void 0,
          MI = arguments.length > 7 ? arguments[7] : void 0;
        const OI = lI._GetShaderCodeProcessing(this.name);
        if (OI?.defineCustomBindings) {
          const WI = RI?.slice() ?? [];
          WI.push(...this.options.uniforms);
          const QI = sI?.slice() ?? [];
          QI.push(...this.options.samplers), II = OI.defineCustomBindings(this.name, II, WI, QI), RI = WI, sI = QI
        }
        this.options.defines = II || "";
        const AI = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let cI;
        cI = this.options.extraInitializationsAsync ? async () => {
          await (AI?.()), await this.options.extraInitializationsAsync()
        }: AI, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: gI ?? this._shaderPath.vertex,
          fragment: MI ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: RI || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: sI || this.options.samplers,
          defines: null !== II ? II : "",
          fallbacks: null,
          onCompiled: QI ?? this.options.onCompiled,
          onError: TI ?? null,
          indexParameters: WI || this.options.indexParameters,
          processCodeAfterIncludes: OI?.processCodeAfterIncludes ? (II, RI) => OI.processCodeAfterIncludes(this.name, II, RI) : null,
          processFinalCode: OI?.processFinalCode ? (II, RI) => OI.processFinalCode(this.name, II, RI) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: cI
        }, this.options.engine) : this._drawWrapper.effect = new eI.b(this._shaderPath, this.options.attributeNames, RI || this.options.uniforms, sI || this.options.samplerNames, this.options.engine, II, void 0, QI || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, cI), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !II && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), lI._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.iJ().FJ.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    lI.ForceGLSL = !1, lI._CustomShaderCodeProcessing = {}
  },
  56713: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      Dispose: () => EI,
      DumpData: () => wI,
      DumpDataAsync: () => XI,
      DumpFramebuffer: () => qI,
      DumpTools: () => kI,
      EncodeImageAsync: () => JI,
      RegisterDumpTools: () => xI
    });
    var WI = sI(43623),
      QI = sI(56687),
      TI = sI(43721),
      eI = sI(40271),
      gI = sI(40261),
      MI = sI(41907),
      OI = sI(43687),
      lI = sI(43626);
    let AI = null;
    async function cI() {
      return AI || (AI = async function() {
        const II = gI.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        II instanceof OffscreenCanvas && MI.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: RI
        } = await Promise.resolve().then((() => sI(43469)));
        if (!RI.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const WI = new RI(II, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        gI.e.Instances.pop(), gI.e.OnEnginesDisposedObservable.add((II => {
          WI && II !== WI && !WI.rC && 0 === gI.e.Instances.length && EI()
        })), WI.getCaps().parallelShaderCompile = void 0;
        const TI = new QI.b(WI),
          {
            passPixelShader: eI
          } = await sI.e(725).then((() => sI(67298))),
          OI = new QI.e({
            engine: WI,
            name: eI.name,
            fragmentShader: eI.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: II,
          dumpEngine: {
            engine: WI,
            renderer: TI,
            wrapper: OI
          }
        }
      }()), await AI
    }
    let zI = (() => {
      var II;
      let RI, sI = [];
      return II = class {
        static async EncodeImageAsync(II, RI, sI, WI, QI, eI) {
          const gI = await cI(),
            MI = gI.dumpEngine;
          MI.engine.setSize(RI, sI, !0);
          const OI = MI.engine.createRawTexture(II, RI, sI, 5, !1, !QI, 1);
          return MI.renderer.setViewport(), MI.renderer.applyEffectWrapper(MI.wrapper), MI.wrapper.effect._bindTexture("textureSampler", OI), MI.renderer.draw(), OI.dispose(), await new Promise(((II, RI) => {
            TI.j.ToBlob(gI.canvas, (sI => {
              sI ? II(sI) : RI(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), WI, eI)
          }))
        }
      }, (() => {
        const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        RI = [lI.f], (0, WI.k)(II, null, RI, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: II => "EncodeImageAsync" in II,
            get: II => II.EncodeImageAsync
          },
          metadata: QI
        }, null, sI), QI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: QI
        }), (0, WI.l)(II, sI)
      })(), II
    })();
    const JI = zI.EncodeImageAsync;
    async function qI(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        TI = arguments.length > 5 ? arguments[5] : void 0,
        eI = arguments.length > 6 ? arguments[6] : void 0;
      const gI = await sI.readPixels(0, 0, II, RI);
      wI(II, RI, new Uint8Array(gI.buffer), WI, QI, TI, !0, void 0, eI)
    }
    async function XI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        QI = arguments.length > 4 ? arguments[4] : void 0,
        gI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        lI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        AI = arguments.length > 7 ? arguments[7] : void 0;
      if (sI instanceof Float32Array) {
        const II = new Uint8Array(sI.length);
        let RI = sI.length;
        for (; RI--;) {
          const WI = sI[RI];
          II[RI] = Math.round(255 * (0, eI.Clamp)(WI))
        }
        sI = II
      }
      const cI = await zI.EncodeImageAsync(sI, II, RI, WI, gI, AI);
      void 0 !== QI && TI.j.DownloadBlob(cI, QI), cI.type !== WI && MI.c.Warn(`DumpData: The requested mimeType '${WI}' is not supported. The result has mimeType '${cI.type}' instead.`);
      const JI = await cI.arrayBuffer();
      return lI ? JI : `data:${WI};base64,${(0,OI.i)(JI)}`
    }

    function wI(II, RI, sI, WI) {
      let QI = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== QI || WI || (QI = ""), XI(II, RI, sI, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", QI, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((II => {
        WI && WI(II)
      }))
    }

    function EI() {
      AI && (AI?.then((II => {
        II.canvas instanceof HTMLCanvasElement && II.canvas.remove(), II.dumpEngine && (II.dumpEngine.engine.dispose(), II.dumpEngine.renderer.dispose(), II.dumpEngine.wrapper.dispose())
      })), AI = null)
    }
    const kI = {
      DumpData: wI,
      DumpDataAsync: XI,
      DumpFramebuffer: qI,
      Dispose: EI
    };
    let bI = !1;

    function xI() {
      if (bI) return;
      bI = !0;
      TI.j.DumpData = wI, TI.j.DumpDataAsync = XI, TI.j.DumpFramebuffer = qI
    }
  },
  56700: (II, RI, sI) => {
    sI.d(RI, {
      d: () => zI,
      e: () => JI,
      g: () => qI
    });
    var WI = sI(44123),
      QI = sI(56703),
      TI = sI(43623),
      eI = sI(56678),
      gI = sI(43645),
      MI = sI(56708),
      OI = sI(43626);
    class lI extends eI.e {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(II, RI) {
        let sI = arguments.length > 4 ? arguments[4] : void 0;
        const WI = {
          size: "number" === typeof RI ? RI : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: sI,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...RI
        };
        super(II, MI.e.FragmentUrl, {
          effectWrapper: "number" !== typeof RI && RI.effectWrapper ? void 0 : new MI.e(II, sI, WI),
          ...WI
        })
      }
      static _Parse(II, RI, sI, WI) {
        return gI.c.Parse((() => new lI(II.name, II.options, RI, II.renderTargetSamplingMode, II._engine, II.reusable)), II, sI, WI)
      }
    }(() => {
      var II;
      let RI, sI = eI.e,
        WI = [];
      II = class extends sI {
        get face() {
          return this._effectWrapper.face
        }
        set face(II) {
          this._effectWrapper.face = II
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(II, RI) {
          let sI = arguments.length > 4 ? arguments[4] : void 0;
          const QI = {
            size: "number" === typeof RI ? RI : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: sI,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...RI
          };
          super(II, MI.e.FragmentUrl, {
            effectWrapper: "number" !== typeof RI && RI.effectWrapper ? void 0 : new MI.c(II, sI, QI),
            ...QI
          }), (0, TI.l)(this, WI)
        }
        static _Parse(RI, sI, WI, QI) {
          return gI.c.Parse((() => new II(RI.name, RI.options, sI, RI.renderTargetSamplingMode, RI._engine, RI.reusable)), RI, WI, QI)
        }
      }, (() => {
        const QI = "function" === typeof Symbol && Symbol.metadata ? Object.create(sI[Symbol.metadata] ?? null) : void 0;
        RI = [(0, OI.D)()], (0, TI.k)(II, null, RI, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: II => "face" in II,
            get: II => II.face
          },
          metadata: QI
        }, null, WI), QI && Object.defineProperty(II, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: QI
        })
      })()
    })();
    var AI = sI(40271),
      cI = sI(43694);

    function zI(II, RI, sI, WI, QI, TI, gI, MI) {
      const OI = RI.iJ();
      return RI.isReady = !1, QI = QI ?? RI.samplingMode, WI = WI ?? RI.type, TI = TI ?? RI.format, gI = gI ?? RI.width, MI = MI ?? RI.height, -1 === WI && (WI = 0), new Promise((lI => {
        const AI = new eI.e("postprocess", II, null, null, 1, null, QI, OI, !1, void 0, WI, void 0, null, !1, TI);
        AI.externalTextureSamplerBinding = !0;
        const cI = OI.createRenderTargetTexture({
          width: gI,
          height: MI
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: QI,
          type: WI,
          format: TI
        });
        AI.onEffectCreatedObservable.addOnce((II => {
          II.executeWhenCompiled((() => {
            AI.onApply = II => {
              II._bindTexture("textureSampler", RI), II.setFloat2("scale", 1, 1)
            }, sI.postProcessManager.directRender([AI], cI, !0), OI.restoreDefaultFramebuffer(), OI._releaseTexture(RI), AI && AI.dispose(), cI._swapAndDie(RI), RI.type = WI, RI.format = 5, RI.isReady = !0, lI(RI)
          }))
        }))
      }))
    }
    async function JI(II, RI, TI) {
      let gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        MI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        OI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        lI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(II) {
        if (II.isReady()) return;
        if (II.loadingError) throw new Error(II.errorObject?.message || `Texture ${II.name} errored while loading.`);
        const RI = II.onLoadObservable;
        if (RI) return await new Promise((II => RI.addOnce((() => II()))));
        const sI = II._texture?.onLoadedObservable;
        if (sI) return await new Promise((II => sI.addOnce((() => II()))));
        throw new Error(`Cannot determine readiness of texture ${II.name}.`)
      }(II);
      const cI = II.getInternalTexture(),
        zI = II.is3D || !!cI?.is3D,
        {
          width: JI,
          height: qI
        } = II.getSize(),
        XI = RI ?? JI,
        wI = TI ?? qI;
      if (OI || zI || function(II) {
          switch (II) {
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
        }(II.textureFormat) || XI !== JI || wI !== qI) {
        if (II.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${OI?"RTT":"compression"} is not supported.`);
        return await async function(II, RI, TI, gI, MI) {
          let OI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const lI = II.rU(),
            AI = lI.iJ(),
            cI = II.getInternalTexture(),
            zI = II.is3D || !!cI?.is3D;
          let JI;
          if (AI.isWebGPU ? zI ? await sI.e(721).then((() => sI(67276))) : II.isCube ? await sI.e(722).then((() => sI(67279))) : await sI.e(723).then((() => sI(67285))) : zI ? await sI.e(718).then((() => sI(67254))) : II.isCube ? await sI.e(719).then((() => sI(67261))) : await sI.e(720).then((() => sI(67268))), zI) JI = new eI.e("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: WI.d.NEAREST_NEAREST_MIPNEAREST,
            engine: AI,
            shaderLanguage: AI.isWebGPU ? 1 : 0
          });
          else if (II.isCube) {
            const II = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            JI = new eI.e("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: WI.d.NEAREST_NEAREST_MIPNEAREST,
              engine: AI,
              defines: II[gI],
              shaderLanguage: AI.isWebGPU ? 1 : 0
            })
          } else JI = new eI.e("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: WI.d.NEAREST_NEAREST_MIPNEAREST,
            engine: AI,
            shaderLanguage: AI.isWebGPU ? 1 : 0
          });
          await new Promise((II => {
            JI.onEffectCreatedObservable.addOnce((RI => {
              RI.executeWhenCompiled((() => {
                II(0)
              }))
            }))
          }));
          const qI = new QI.d("temp", {
            width: RI,
            height: TI
          }, lI, !1);
          JI.onApply = function(RI) {
            RI.setTexture("textureSampler", II), RI.setFloat("lod", MI), RI.setInt("gamma", II.gammaSpace ? 1 : 0), zI && RI.setFloat("slice", OI)
          };
          try {
            if (qI.renderTarget && cI) {
              const sI = cI.samplingMode;
              0 !== MI ? II.updateSamplingMode(WI.d.NEAREST_NEAREST_MIPNEAREST) : II.updateSamplingMode(WI.d.NEAREST_NEAREST), lI.postProcessManager.directRender([JI], qI.renderTarget, !0), II.updateSamplingMode(sI);
              const QI = await AI.readPixels(0, 0, RI, TI),
                eI = new Uint8Array(QI.buffer, QI.byteOffset, QI.byteLength);
              return AI.unBindFramebuffer(qI.renderTarget), eI
            }
            throw Error("Render to texture failed.")
          } finally {
            qI.dispose(), JI.dispose()
          }
        }(II, XI, wI, gI, MI, lI)
      }
      let EI = await II.readPixels(gI, MI);
      if (!EI) throw new Error(`Failed to read pixels from texture ${II.name}.`);
      if (EI instanceof Float32Array) {
        const II = new Uint8Array(EI.length);
        let RI = EI.length;
        for (; RI--;) {
          const sI = EI[RI];
          II[RI] = Math.round(255 * (0, AI.Clamp)(sI))
        }
        EI = II
      }
      const kI = XI * wI,
        bI = 4 * kI;
      if (EI.length !== bI) {
        const II = 0 === kI ? 0 : EI.length / kI;
        if (1 === II || 2 === II || 3 === II) {
          const RI = new Uint8Array(bI);
          for (let sI = 0, WI = 0, QI = 0; sI < kI; sI++, QI += 4) {
            const sI = EI[WI++];
            if (1 === II) {
              RI[QI] = sI, RI[QI + 1] = sI, RI[QI + 2] = sI, RI[QI + 3] = 255;
              continue
            }
            const TI = EI[WI++];
            2 !== II ? (RI[QI] = sI, RI[QI + 1] = TI, RI[QI + 2] = EI[WI++], RI[QI + 3] = 255) : (RI[QI] = sI, RI[QI + 1] = TI, RI[QI + 2] = 0, RI[QI + 3] = 255)
          }
          return RI
        }
      }
      return EI
    }
    const qI = {
      CreateResizedCopy: function(II, RI, sI) {
        let TI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const eI = II.rU(),
          gI = eI.iJ(),
          MI = new QI.d("resized" + II.name, {
            width: RI,
            height: sI
          }, eI, !II.noMipmap, !0, II._texture.type, !1, II.samplingMode, !1);
        MI.wrapU = II.wrapU, MI.wrapV = II.wrapV, MI.uOffset = II.uOffset, MI.vOffset = II.vOffset, MI.uScale = II.uScale, MI.vScale = II.vScale, MI.uAng = II.uAng, MI.vAng = II.vAng, MI.wAng = II.wAng, MI.coordinatesIndex = II.coordinatesIndex, MI.level = II.level, MI.anisotropicFilteringLevel = II.anisotropicFilteringLevel, MI._texture.isReady = !1, II.wrapU = WI.d.CLAMP_ADDRESSMODE, II.wrapV = WI.d.CLAMP_ADDRESSMODE;
        const OI = new lI("pass", 1, null, TI ? WI.d.BILINEAR_SAMPLINGMODE : WI.d.NEAREST_SAMPLINGMODE, gI, !1, 0);
        return OI.externalTextureSamplerBinding = !0, OI.onEffectCreatedObservable.addOnce((RI => {
          RI.executeWhenCompiled((() => {
            OI.onApply = function(RI) {
              RI.setTexture("textureSampler", II)
            };
            const RI = MI.renderTarget;
            RI && (eI.postProcessManager.directRender([OI], RI), gI.unBindFramebuffer(RI), MI.disposeFramebufferObjects(), OI.dispose(), MI.getInternalTexture().isReady = !0)
          }))
        })), MI
      },
      ApplyPostProcess: zI,
      ToHalfFloat: cI.l,
      FromHalfFloat: cI.d,
      GetTextureDataAsync: JI
    }
  },
  56678: (II, RI, sI) => {
    sI.d(RI, {
      e: () => JI
    });
    var WI = sI(43623),
      QI = sI(43738),
      TI = sI(40266),
      eI = sI(40244),
      gI = sI(43475),
      MI = sI(43626),
      OI = sI(43645),
      lI = sI(40277),
      AI = sI(43527),
      cI = sI(43554),
      zI = sI(56687);
    let JI = (() => {
        var II;
        let RI, gI, AI, JI, qI, wI, EI, kI, bI, xI, SI, HI, pI, vI, KI, rI, dI = [],
          jI = [],
          nI = [],
          ZI = [],
          LI = [],
          CI = [],
          FI = [],
          iI = [],
          mI = [],
          VI = [],
          DI = [],
          BI = [],
          tI = [],
          fI = [],
          YI = [],
          UI = [],
          GI = [],
          uI = [],
          NI = [],
          aI = [],
          oI = [],
          PI = [],
          yI = [],
          hI = [],
          IR = [],
          RR = [],
          sR = [],
          WR = [],
          QR = [];
        return II = class {
          static get ForceGLSL() {
            return zI.e.ForceGLSL
          }
          static set ForceGLSL(II) {
            zI.e.ForceGLSL = II
          }
          static RegisterShaderCodeProcessing(II, RI) {
            zI.e.RegisterShaderCodeProcessing(II, RI)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(II) {
            this._effectWrapper.name = II
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(II) {
            this._effectWrapper.alphaMode = II
          }
          get samples() {
            return this._samples
          }
          set samples(II) {
            this._samples = Math.min(II, this._engine.getCaps().maxMSAASamples), this._textures.forEach((II => {
              II.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(II) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), II && (this._onActivateObserver = this.onActivateObservable.add(II))
          }
          set onSizeChanged(II) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(II)
          }
          set onApply(II) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(II)
          }
          set onBeforeRender(II) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(II)
          }
          set onAfterRender(II) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(II)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(II) {
            this._forcedOutputTexture = II
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.gRI
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.GsI(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(RI, sI, gI, MI, OI, lI) {
            let AI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              cI = arguments.length > 7 ? arguments[7] : void 0,
              JI = arguments.length > 8 ? arguments[8] : void 0,
              qI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              wI = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              EI = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              kI = arguments.length > 12 ? arguments[12] : void 0,
              bI = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              xI = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              SI = arguments.length > 15 ? arguments[15] : void 0,
              HI = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, WI.l)(this, dI), null), this.uniqueId = (0, WI.l)(this, jI, void 0), this.width = ((0, WI.l)(this, nI), (0, WI.l)(this, ZI, -1)), this.height = ((0, WI.l)(this, LI), (0, WI.l)(this, CI, -1)), this.nodeMaterialSource = ((0, WI.l)(this, FI), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, WI.l)(this, iI, void 0), this.clearColor = ((0, WI.l)(this, mI), (0, WI.l)(this, VI, void 0)), this.autoClear = ((0, WI.l)(this, DI), (0, WI.l)(this, BI, !0)), this.forceAutoClearInAlphaMode = ((0, WI.l)(this, tI), (0, WI.l)(this, fI, !1)), this.alphaConstants = ((0, WI.l)(this, YI), (0, WI.l)(this, UI, void 0)), this.animations = ((0, WI.l)(this, GI), []), this.enablePixelPerfectMode = (0, WI.l)(this, uI, !1), this.forceFullscreenViewport = ((0, WI.l)(this, NI), (0, WI.l)(this, aI, !0)), this.inspectableCustomProperties = (0, WI.l)(this, oI), this.scaleMode = (0, WI.l)(this, PI, 1), this.alwaysForcePOT = ((0, WI.l)(this, yI), (0, WI.l)(this, hI, !1)), this._samples = ((0, WI.l)(this, IR), (0, WI.l)(this, RR, 1)), this.adaptScaleToCurrentViewport = ((0, WI.l)(this, sR), (0, WI.l)(this, WR, !1)), this.doNotSerialize = ((0, WI.l)(this, QR), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new QI.g(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new eI.j(1, 1), this._texelSize = eI.j.Zero(), this.onActivateObservable = new TI.d, this.onSizeChangedObservable = new TI.d, this.onApplyObservable = new TI.d, this.onBeforeRenderObservable = new TI.d, this.onAfterRenderObservable = new TI.d, this.aU = new TI.d, XI();
            let pI, vI = 1,
              KI = null;
            if (gI && !Array.isArray(gI)) {
              const II = gI;
              gI = II.uniforms ?? null, MI = II.samplers ?? null, vI = II.size ?? 1, lI = II.camera ?? null, AI = II.samplingMode ?? 1, cI = II.engine, JI = II.reusable, qI = Array.isArray(II.defines) ? II.defines.join("\n") : II.defines ?? null, wI = II.textureType ?? 0, EI = II.vertexUrl ?? "postprocess", kI = II.indexParameters, bI = II.blockCompilation ?? !1, xI = II.textureFormat ?? 5, SI = II.shaderLanguage ?? 0, KI = II.uniformBuffers ?? null, HI = II.extraInitializations, pI = II.effectWrapper
            } else OI && (vI = "number" === typeof OI ? OI : {
              width: OI.width,
              height: OI.height
            });
            if (this._useExistingThinPostProcess = !!pI, this._effectWrapper = pI ?? new zI.e({
                name: RI,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: sI,
                engine: cI || lI?.rU().iJ(),
                uniforms: gI,
                samplers: MI,
                uniformBuffers: KI,
                defines: qI,
                vertexUrl: EI,
                indexParameters: kI,
                blockCompilation: !0,
                shaderLanguage: SI,
                extraInitializations: void 0
              }), this.name = RI, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != lI ? (this.gRI = lI, this._scene = lI.rU(), lI.attachPostProcess(this), this._engine = this._scene.iJ(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : cI && (this._engine = cI, this._engine.postProcesses.push(this)), this._options = vI, this.renderTargetSamplingMode = AI || 1, this._reusable = JI || !1, this._textureType = wI, this._textureFormat = xI, this._shaderLanguage = SI || 0, this._samplers = MI || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = sI, this._vertexUrl = EI, this._parameters = gI || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = KI || [], this._indexParameters = kI, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const RI = [];
              this._gatherImports(this._engine.isWebGPU && !II.ForceGLSL, RI), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(bI, qI, HI, RI)
            }
          }
          _gatherImports() {
            let II = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? II.push(Promise.all([sI.e(717).then((() => sI(67232)))])) : II.push(Promise.all([sI.e(706).then((() => sI(67065)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          iJ() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(II) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = II, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new QI.g(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              WI = arguments.length > 3 ? arguments[3] : void 0,
              QI = arguments.length > 4 ? arguments[4] : void 0,
              TI = arguments.length > 5 ? arguments[5] : void 0,
              eI = arguments.length > 6 ? arguments[6] : void 0,
              gI = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(II, RI, sI, WI, QI, TI, eI, gI), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(II, RI) {
            let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let QI = 0; QI < this._textureCache.length; QI++)
              if (this._textureCache[QI].texture.width === II.width && this._textureCache[QI].texture.height === II.height && this._textureCache[QI].postProcessChannel === sI && this._textureCache[QI].texture._generateDepthBuffer === RI.generateDepthBuffer && this._textureCache[QI].texture.samples === RI.samples) return this._textureCache[QI].texture;
            const WI = this._engine.createRenderTargetTexture(II, RI);
            return this._textureCache.push({
              texture: WI,
              postProcessChannel: sI,
              lastUsedRenderId: -1
            }), WI
          }
          _flushTextureCache() {
            const II = this._renderId;
            for (let RI = this._textureCache.length - 1; RI >= 0; RI--)
              if (II - this._textureCache[RI].lastUsedRenderId > 100) {
                let II = !1;
                for (let sI = 0; sI < this._textures.length; sI++)
                  if (this._textures.data[sI] === this._textureCache[RI].texture) {
                    II = !0;
                    break
                  } II || (this._textureCache[RI].texture.dispose(), this._textureCache.splice(RI, 1))
              }
          }
          resize(II, RI) {
            let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = II, this.height = RI;
            let TI = null;
            if (sI)
              for (let MI = 0; MI < sI._postProcesses.length; MI++)
                if (null !== sI._postProcesses[MI]) {
                  TI = sI._postProcesses[MI];
                  break
                } const eI = {
                width: this.width,
                height: this.height
              },
              gI = {
                generateMipMaps: WI,
                generateDepthBuffer: QI || TI === this,
                generateStencilBuffer: (QI || TI === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(eI, gI, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(eI, gI, 1)), this._texelSize.GsI(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let II;
            if (this._shareOutputWithPostProcess) II = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) II = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let RI;
              II = this.inputTexture;
              for (let sI = 0; sI < this._textureCache.length; sI++)
                if (this._textureCache[sI].texture === II) {
                  RI = this._textureCache[sI];
                  break
                } RI && (RI.lastUsedRenderId = this._renderId)
            }
            return II
          }
          activate(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              sI = arguments.length > 2 ? arguments[2] : void 0;
            const WI = null === II || void 0 !== II.cameraRigMode ? II || this.gRI : null,
              QI = WI?.rU() ?? II,
              TI = QI.iJ(),
              eI = TI.getCaps().maxTextureSize,
              gI = (RI ? RI.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              MI = (RI ? RI.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let OI = this._options.width || gI,
              lI = this._options.height || MI;
            const AI = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let zI = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const II = TI.currentViewport;
                II && (OI *= II.width, lI *= II.height)
              }(AI || this.alwaysForcePOT) && (this._options.width || (OI = TI.needPOTTextures ? (0, cI.c)(OI, eI, this.scaleMode) : OI), this._options.height || (lI = TI.needPOTTextures ? (0, cI.c)(lI, eI, this.scaleMode) : lI)), this.width === OI && this.height === lI && (zI = this._getTarget()) || this.resize(OI, lI, WI, AI, sI), this._textures.forEach((II => {
                II.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(II, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return zI || (zI = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.GsI(gI / OI, MI / lI), this._engine.bindFramebuffer(zI, 0, gI, MI, this.forceFullscreenViewport)) : (this._scaleRatio.GsI(1, 1), this._engine.bindFramebuffer(zI, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(WI), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : QI.clearColor, QI._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), zI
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
            let II;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.iJ().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), II = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", II?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let II = this._textureCache.length - 1; II >= 0; II--) this._textureCache[II].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(II) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = II.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(II) {
            let RI;
            if (II = II || this.gRI, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (RI = this._parentContainer.postProcesses.indexOf(this), RI > -1 && this._parentContainer.postProcesses.splice(RI, 1), this._parentContainer = null), RI = this._engine.postProcesses.indexOf(this), -1 !== RI && this._engine.postProcesses.splice(RI, 1), this.aU.notifyObservers(), II) {
              if (II.detachPostProcess(this), RI = II._postProcesses.indexOf(this), 0 === RI && II._postProcesses.length > 0) {
                const II = this.gRI._getFirstPostProcess();
                II && II.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const II = OI.c.Serialize(this),
              RI = this.getCamera() || this._scene && this._scene.activeCamera;
            return II.customType = "BABYLON." + this.getClassName(), II.cameraId = RI ? RI.id : null, II.reusable = this._reusable, II.textureType = this._textureType, II.fragmentUrl = this._fragmentUrl, II.parameters = this._parameters, II.samplers = this._samplers, II.uniformBuffers = this._uniformBuffers, II.options = this._options, II.defines = this._postProcessDefines, II.textureFormat = this._textureFormat, II.vertexUrl = this._vertexUrl, II.indexParameters = this._indexParameters, II
          }
          clone() {
            const RI = this.serialize();
            RI._engine = this._engine, RI.cameraId = null;
            const sI = II.Parse(RI, this._scene, "");
            return sI ? (sI.onActivateObservable = this.onActivateObservable.clone(), sI.onSizeChangedObservable = this.onSizeChangedObservable.clone(), sI.onApplyObservable = this.onApplyObservable.clone(), sI.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), sI.onAfterRenderObservable = this.onAfterRenderObservable.clone(), sI._prePassEffectConfiguration = this._prePassEffectConfiguration, sI) : null
          }
          static Parse(II, RI, sI) {
            const WI = (0, lI.c)(II.customType);
            if (!WI || !WI._Parse) return null;
            const QI = RI ? RI.getCameraById(II.cameraId) : null;
            return WI._Parse(II, QI, RI, sI)
          }
          static _Parse(RI, sI, WI, QI) {
            return OI.c.Parse((() => new II(RI.name, RI.fragmentUrl, RI.parameters, RI.samplers, RI.options, sI, RI.renderTargetSamplingMode, RI._engine, RI.reusable, RI.defines, RI.textureType, RI.vertexUrl, RI.indexParameters, !1, RI.textureFormat)), RI, WI, QI)
          }
        }, (() => {
          const sI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RI = [(0, MI.D)()], gI = [(0, MI.D)()], AI = [(0, MI.D)()], JI = [(0, MI.D)()], qI = [(0, MI.D)()], wI = [(0, MI.k)()], EI = [(0, MI.D)()], kI = [(0, MI.D)()], bI = [(0, MI.D)()], xI = [(0, MI.D)()], SI = [(0, MI.D)()], HI = [(0, MI.D)()], pI = [(0, MI.D)()], vI = [(0, MI.D)()], KI = [(0, MI.D)("samples")], rI = [(0, MI.D)()], (0, WI.k)(II, null, gI, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: II => "name" in II,
              get: II => II.name
            },
            metadata: sI
          }, null, dI), (0, WI.k)(II, null, bI, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: II => "alphaMode" in II,
              get: II => II.alphaMode
            },
            metadata: sI
          }, null, dI), (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: II => "uniqueId" in II,
              get: II => II.uniqueId,
              set: (II, RI) => {
                II.uniqueId = RI
              }
            },
            metadata: sI
          }, jI, nI), (0, WI.k)(null, null, AI, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: II => "width" in II,
              get: II => II.width,
              set: (II, RI) => {
                II.width = RI
              }
            },
            metadata: sI
          }, ZI, LI), (0, WI.k)(null, null, JI, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: II => "height" in II,
              get: II => II.height,
              set: (II, RI) => {
                II.height = RI
              }
            },
            metadata: sI
          }, CI, FI), (0, WI.k)(null, null, qI, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: II => "renderTargetSamplingMode" in II,
              get: II => II.renderTargetSamplingMode,
              set: (II, RI) => {
                II.renderTargetSamplingMode = RI
              }
            },
            metadata: sI
          }, iI, mI), (0, WI.k)(null, null, wI, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: II => "clearColor" in II,
              get: II => II.clearColor,
              set: (II, RI) => {
                II.clearColor = RI
              }
            },
            metadata: sI
          }, VI, DI), (0, WI.k)(null, null, EI, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: II => "autoClear" in II,
              get: II => II.autoClear,
              set: (II, RI) => {
                II.autoClear = RI
              }
            },
            metadata: sI
          }, BI, tI), (0, WI.k)(null, null, kI, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: II => "forceAutoClearInAlphaMode" in II,
              get: II => II.forceAutoClearInAlphaMode,
              set: (II, RI) => {
                II.forceAutoClearInAlphaMode = RI
              }
            },
            metadata: sI
          }, fI, YI), (0, WI.k)(null, null, xI, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: II => "alphaConstants" in II,
              get: II => II.alphaConstants,
              set: (II, RI) => {
                II.alphaConstants = RI
              }
            },
            metadata: sI
          }, UI, GI), (0, WI.k)(null, null, SI, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: II => "enablePixelPerfectMode" in II,
              get: II => II.enablePixelPerfectMode,
              set: (II, RI) => {
                II.enablePixelPerfectMode = RI
              }
            },
            metadata: sI
          }, uI, NI), (0, WI.k)(null, null, HI, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: II => "forceFullscreenViewport" in II,
              get: II => II.forceFullscreenViewport,
              set: (II, RI) => {
                II.forceFullscreenViewport = RI
              }
            },
            metadata: sI
          }, aI, oI), (0, WI.k)(null, null, pI, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: II => "scaleMode" in II,
              get: II => II.scaleMode,
              set: (II, RI) => {
                II.scaleMode = RI
              }
            },
            metadata: sI
          }, PI, yI), (0, WI.k)(null, null, vI, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: II => "alwaysForcePOT" in II,
              get: II => II.alwaysForcePOT,
              set: (II, RI) => {
                II.alwaysForcePOT = RI
              }
            },
            metadata: sI
          }, hI, IR), (0, WI.k)(null, null, KI, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: II => "_samples" in II,
              get: II => II._samples,
              set: (II, RI) => {
                II._samples = RI
              }
            },
            metadata: sI
          }, RR, sR), (0, WI.k)(null, null, rI, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: II => "adaptScaleToCurrentViewport" in II,
              get: II => II.adaptScaleToCurrentViewport,
              set: (II, RI) => {
                II.adaptScaleToCurrentViewport = RI
              }
            },
            metadata: sI
          }, WR, QR), sI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: sI
          })
        })(), II
      })(),
      qI = !1;

    function XI() {
      qI || (qI = !0, AI.e.prototype.setTextureFromPostProcess = function(II, RI, sI) {
        let WI = null;
        RI && (RI._forcedOutputTexture ? WI = RI._forcedOutputTexture : RI._textures.data[RI._currentRenderTextureInd] && (WI = RI._textures.data[RI._currentRenderTextureInd])), this._bindTexture(II, WI?.texture ?? null, sI)
      }, AI.e.prototype.setTextureFromPostProcessOutput = function(II, RI, sI) {
        this._bindTexture(II, RI?._outputTexture?.texture ?? null, sI)
      }, gI.b.prototype.setTextureFromPostProcess = function(II, RI) {
        this._engine.setTextureFromPostProcess(this._samplers[II], RI, II)
      }, gI.b.prototype.setTextureFromPostProcessOutput = function(II, RI) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[II], RI, II)
      }, (0, lI.e)("BABYLON.PostProcess", JI))
    }
  },
  56708: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      e: () => TI
    });
    var WI = sI(56687),
      QI = sI(40261);
    class TI extends WI.e {
      _gatherImports(II, RI) {
        II ? (this._webGPUReady = !0, RI.push(Promise.all([sI.e(724).then((() => sI(67290)))]))) : RI.push(Promise.all([sI.e(725).then((() => sI(67298)))])), super._gatherImports(II, RI)
      }
      constructor(II) {
        let RI = arguments.length > 2 ? arguments[2] : void 0;
        const sI = {
          name: II,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || QI.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: TI.FragmentUrl,
          ...RI
        };
        sI.engine || (sI.engine = QI.e.LastCreatedEngine), super(sI)
      }
    }
    TI.FragmentUrl = "pass";
    class eI extends WI.e {
      _gatherImports(II, RI) {
        II ? (this._webGPUReady = !0, RI.push(Promise.all([sI.e(726).then((() => sI(67302)))]))) : RI.push(Promise.all([sI.e(727).then((() => sI(67310)))])), super._gatherImports(II, RI)
      }
      constructor(II) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: II,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || QI.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: eI.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(II) {
        if (!(II < 0 || II > 5)) switch (this._face = II, this._face) {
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
    eI.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);