export const id = 677;
export const ids = [677];
export const modules = {
  58050: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => hN
    });
    var tN = eN(41280),
      ON = eN(41256),
      VN = eN(45237),
      uN = eN(44920),
      KN = eN(44715),
      HN = eN(42991),
      FN = eN(44901),
      fN = eN(44930),
      rN = eN(41267),
      dN = eN(44668),
      LN = eN(44880),
      BN = eN(44970);
    class jN {
      get renderList() {
        return this._renderList
      }
      set renderList(NN) {
        this._renderList !== NN && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), NN && (this._unObserveRenderList = (0, rN.l)(NN, this._renderListHasChanged)), this._renderList = NN)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(NN) {
        NN !== this._disableImageProcessing && (this._disableImageProcessing = NN, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(NN) {
        this._disableDepthPrePass = NN, this._renderingManager.disableDepthPrePass = NN
      }
      get name() {
        return this._name
      }
      set name(NN) {
        if (this._name !== NN) {
          if (this._name = NN, this._sceneUBOs)
            for (let NN = 0; NN < this._sceneUBOs.length; ++NN) this._sceneUBOs[NN].name = `Scene ubo #${NN} for ${this.name}`;
          if (this._scene)
            for (let NN = 0; NN < this._renderPassIds.length; ++NN) {
              const nN = this._renderPassIds[NN];
              this._engine._renderPassNames[nN] = `${this._name}#${NN}`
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
      setMaterialForRendering(NN, nN) {
        let eN;
        eN = Array.isArray(NN) ? NN : [NN];
        for (let tN = 0; tN < eN.length; ++tN)
          for (let NN = 0; NN < this.options.numPasses; ++NN) {
            let ON = eN[tN];
            eN[tN].zW && (ON = eN[tN].LfN), ON.setMaterialForRenderPass(this._renderPassIds[NN], void 0 !== nN ? Array.isArray(nN) ? nN[NN] : nN : void 0)
          }
      }
      _freezeActiveMeshes(NN) {
        this._freezeActiveMeshesCancel = (0, dN.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, NN)
            for (let NN = 0; NN < this._activeMeshes.length; NN++) this._activeMeshes.data[NN]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((NN, nN) => {
          this._freezeActiveMeshesCancel = null, nN ? (HN.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), NN && HN.c.Error(NN)) : (HN.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), NN && (HN.c.Error(NN), NN.stack && HN.c.Error(NN.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let NN = 0; NN < this._activeMeshes.length; NN++) this._activeMeshes.data[NN]._unFreeze();
        this._isFrozen = !1
      }
      constructor(NN, nN, eN) {
        this._unObserveRenderList = null, this._renderListHasChanged = (NN, nN) => {
          const eN = this._renderList ? this._renderList.length : 0;
          if (0 === nN && eN > 0 || 0 === eN)
            for (const tN of this._scene.meshes) tN._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new tN.c, this.onAfterRenderObservable = new tN.c, this.onBeforeRenderingManagerRenderObservable = new tN.c, this.onAfterRenderingManagerRenderObservable = new tN.c, this.onInitRenderingObservable = new tN.c, this.onFinishRenderingObservable = new tN.c, this.onFastPathRenderObservable = new tN.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new LN.e(256), this._activeBoundingBoxes = new LN.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = NN, this._scene = nN, this._engine = this._scene.zB(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...eN
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new fN.e(nN), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const NN of this._scene.lights) NN.getTypeID() === BN.c.LIGHTTYPEID_CLUSTERED_CONTAINER && NN.isSupported && NN._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let NN = 0; NN < this.options.numPasses; ++NN) this._engine.releaseRenderPassId(this._renderPassIds[NN]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let NN = 0; NN < this.options.numPasses; ++NN) this._renderPassIds[NN] = this._engine.createRenderPassId(`${this.name}#${NN}`)
      }
      _createSceneUBO(NN, nN) {
        const eN = this._scene.zB(),
          tN = new FN.c(eN, void 0, nN, NN, void 0, !1);
        return tN.addUniform("viewProjection", 16), nN && tN.addUniform("viewProjectionR", 16), tN.addUniform("view", 16), tN.addUniform("projection", 16), tN.addUniform("vEyePosition", 4), tN.addUniform("inverseProjection", 16), tN
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const NN = this._engine._currentRenderTarget,
          nN = !(!NN || !NN.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const NN = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${NN} for ${this.name}`, nN)), this._sceneUBOIsMultiview.push(nN)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== nN && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, nN), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = nN);
        const eN = this._sceneUBOs[this._currentSceneUBOIndex++];
        return eN.unbindEffect(), eN
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(NN) {
        this._refreshRate = NN, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(NN, nN) {
        this.prepareRenderList(), this.initRender(NN, nN);
        const eN = this._checkReadiness();
        return this.finishRender(), eN
      }
      prepareRenderList() {
        const NN = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let nN = 0; nN < this._waitingRenderList.length; nN++) {
              const eN = this._waitingRenderList[nN],
                tN = NN.getMeshById(eN);
              tN && this.renderList.push(tN)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const NN = this._scene.meshes;
          for (let nN = 0; nN < NN.length; nN++) {
            const eN = NN[nN];
            this.renderListPredicate(eN) && this.renderList.push(eN)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(NN, nN) {
        const eN = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), eN && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(eN.getViewMatrix(), eN.getProjectionMatrix(!0)), this._scene._activeCamera = eN, this._engine.setViewport(eN.rigParent ? eN.rigParent.viewport : eN.viewport, NN, nN)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const NN = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (NN.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), NN._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== NN.activeCamera && NN.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), NN.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[NN], this.onBeforeRenderObservable.notifyObservers(NN);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(NN);
        else {
          const nN = this._prepareRenderingManager(NN),
            eN = this._scene.getOutlineRenderer?.(),
            tN = eN?.enabled;
          eN && (eN.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(NN), this._renderingManager.render(this.customRenderFunction, nN, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(NN), eN && (eN.enabled = tN)
        }
        nN || this.onAfterRenderObservable.notifyObservers(NN), this._engine.currentRenderPassId = eN
      }
      _checkReadiness() {
        const NN = this._scene,
          nN = this._engine.currentRenderPassId;
        let eN = !0;
        NN.getViewMatrix() || NN.updateTransformMatrix();
        const tN = this.options.numPasses;
        for (let ON = 0; ON < tN && eN; ON++) {
          const nN = this.renderList ? this.renderList : NN.frameGraph ? NN.meshes : NN.getActiveMeshes().data,
            VN = this.renderList || NN.frameGraph ? nN.length : NN.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[ON], this.onBeforeRenderObservable.notifyObservers(ON);
          let uN = null,
            KN = VN;
          this.getCustomRenderList && (uN = this.getCustomRenderList(ON, nN, VN), uN && (KN = uN.length)), uN || (uN = nN), this.options.doNotChangeAspectRatio || NN.updateTransformMatrix(!0);
          for (let NN = 0; NN < KN && eN; ++NN) {
            const nN = uN[NN];
            if (!nN.isEnabled() || nN.isBlocked || !nN.isVisible || !nN.vy) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(nN, this.refreshRate, !0)) {
                eN = !1;
                continue
              }
            } else if (!nN.isReady(!0)) {
              eN = !1;
              continue
            }
            let tN = nN._edgesRenderer,
              ON = nN.hasThinInstances;
            if (nN.zW) {
              const NN = nN.LfN;
              NN.edgesShareWithInstances && NN._edgesRenderer?.isEnabled && (tN = NN._edgesRenderer, ON = !0)
            } else nN.dfN && nN.edgesShareWithInstances && (ON = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && tN?.isEnabled && (tN.isReady(ON) || (eN = !1))
          }
          if (this.renderParticles && NN.particlesEnabled) {
            const nN = this.particleSystemList || NN.Sy;
            for (const NN of nN) NN.isReady() || (eN = !1)
          }
          if (this.renderSprites && NN.spritesEnabled) {
            const nN = this.spriteManagerList || NN.spriteManagers;
            if (nN)
              for (const tN of nN) NN.activeCamera && 0 === (tN.layerMask & NN.activeCamera.layerMask) || tN.isReady && !tN.isReady() && (eN = !1)
          }
          this.onAfterRenderObservable.notifyObservers(ON), tN > 1 && (NN.incrementRenderId(), NN.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = nN, eN
      }
      _prepareRenderingManager() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = this._scene;
        let tN, ON, VN = null;
        const uN = this.renderList ? this.renderList : eN.frameGraph ? eN.meshes : eN.getActiveMeshes().data,
          KN = this.renderList || eN.frameGraph ? uN.length : eN.getActiveMeshes().length;
        if (this.getCustomRenderList && (VN = this.getCustomRenderList(NN, uN, KN)), VN) tN = VN.length, ON = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !nN && !this._engine.isWebGPU) return uN;
          this._defaultRenderListPrepared = !0, VN = uN, tN = KN, ON = !this.renderList || this.forceLayerMaskCheck
        }
        const HN = eN.activeCamera,
          FN = this.cameraForLOD ?? HN,
          fN = eN.getBoundingBoxRenderer?.();
        if (eN._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && fN) {
            fN.reset();
            for (let NN = 0; NN < this._activeBoundingBoxes.length; NN++) {
              const nN = this._activeBoundingBoxes.data[NN];
              fN.renderList.push(nN)
            }
          }
          return VN
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), fN && fN.reset(), this.renderMeshes) {
          const NN = eN.getRenderId(),
            nN = eN.getFrameId();
          for (let uN = 0; uN < tN; uN++) {
            const tN = VN[uN];
            if (tN && !tN.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(tN, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!tN.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let VN, uN;
              if (FN) {
                const NN = tN._internalAbstractMeshDataInfo._currentLOD.get(FN);
                NN && NN[1] === nN ? VN = NN[0] : (VN = eN.customLODSelector ? eN.customLODSelector(tN, FN) : tN.getLOD(FN), NN ? (NN[0] = VN, NN[1] = nN) : tN._internalAbstractMeshDataInfo._currentLOD.set(FN, [VN, nN]))
              } else VN = tN;
              if (!VN) continue;
              if (VN !== tN && 0 !== VN.billboardMode && VN.computeWorldMatrix(), VN._preActivateForIntermediateRendering(NN), uN = !(!ON || !HN) && 0 === (tN.layerMask & HN.layerMask), tN.isEnabled() && tN.isVisible && tN.vy && !uN) {
                if (this._activeMeshes.push(tN), VN._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, VN !== tN && VN._activate(NN, !0), this.enableBoundingBoxRendering && fN && fN._preActiveMesh(tN), tN._activate(NN, !0) && tN.vy.length) {
                  tN.zW ? tN._internalAbstractMeshDataInfo._actAsRegularMesh && (VN = tN) : VN._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, VN._internalAbstractMeshDataInfo._isActiveIntermediate = !0, eN._prepareSkeleton(VN);
                  for (let NN = 0; NN < VN.vy.length; NN++) {
                    const nN = VN.vy[NN];
                    this.enableBoundingBoxRendering && fN && fN._evaluateSubMesh(tN, nN), this._renderingManager.dispatch(nN, VN)
                  }
                }
                tN._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && fN && nN)
          for (let rN = 0; rN < fN.renderList.length; rN++) {
            const NN = fN.renderList.data[rN];
            this._activeBoundingBoxes.push(NN)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const NN = this.particleSystemList || eN.Sy;
          for (let nN = 0; nN < NN.length; nN++) {
            const eN = NN[nN],
              tN = eN.emitter;
            eN.isStarted() && tN && (!tN.position || tN.isEnabled()) && this._renderingManager.dispatchParticles(eN)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return VN
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(NN, nN, eN, tN)
      }
      setRenderingAutoClearDepthStencil(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(NN, nN, eN, tN), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const NN = new jN(this.name, this._scene, this.options);
        return this.renderList && (NN.renderList = this.renderList.slice(0)), NN
      }
      dispose() {
        const NN = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          nN = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let eN = 0; eN < nN; eN++) {
          const nN = NN[eN];
          nN && void 0 !== nN.getMaterialForRenderPass(this.renderPassId) && nN.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const eN of this._sceneUBOs) eN.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === jN.REFRESHRATE_RENDER_ONCE && (this.refreshRate = jN.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    jN.REFRESHRATE_RENDER_ONCE = 0, jN.REFRESHRATE_RENDER_ONEVERYFRAME = 1, jN.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var TN = eN(44658);
    class hN extends VN.d {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(NN) {
        this._objectRenderer.renderListPredicate = NN
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(NN) {
        this._objectRenderer.renderList = NN
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(NN) {
        this._objectRenderer.particleSystemList = NN
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(NN) {
        this._objectRenderer.getCustomRenderList = NN
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(NN) {
        this._objectRenderer.renderParticles = NN
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(NN) {
        this._objectRenderer.renderSprites = NN
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(NN) {
        this._objectRenderer.enableBoundingBoxRendering = NN
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(NN) {
        this._objectRenderer.enableOutlineRendering = NN
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(NN) {
        this._objectRenderer.forceLayerMaskCheck = NN
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(NN) {
        this._objectRenderer.activeCamera = NN
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(NN) {
        this._objectRenderer.cameraForLOD = NN
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(NN) {
        this._objectRenderer.disableImageProcessing = NN
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(NN) {
        this._objectRenderer.customIsReadyFunction = NN
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(NN) {
        this._objectRenderer.customRenderFunction = NN
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(NN) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(NN)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(NN) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(NN)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(NN) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(NN)
      }
      set onClear(NN) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(NN)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(NN) {
        this._objectRenderer._waitingRenderList = NN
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
      setMaterialForRendering(NN, nN) {
        this._objectRenderer.setMaterialForRendering(NN, nN)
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
      set boundingBoxSize(NN) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(NN)) return;
        this._boundingBoxSize = NN;
        const nN = this.UW();
        nN && nN.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(NN, nN, eN) {
        let uN, KN, FN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fN = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          rN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          dN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          LN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : VN.d.TRILINEAR_SAMPLINGMODE,
          BN = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          TN = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          hN = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          RN = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          XN = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          YN = arguments.length > 13 ? arguments[13] : void 0,
          gN = arguments.length > 14 ? arguments[14] : void 0,
          JN = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          iN = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          wN = !0,
          ZN = !1;
        if ("object" === typeof FN) {
          const NN = FN;
          FN = !!NN.generateMipMaps, fN = NN.doNotChangeAspectRatio ?? !0, rN = NN.type ?? 0, dN = !!NN.isCube, LN = NN.samplingMode ?? VN.d.TRILINEAR_SAMPLINGMODE, BN = NN.generateDepthBuffer ?? !0, TN = !!NN.generateStencilBuffer, hN = !!NN.isMulti, RN = NN.format ?? 5, XN = !!NN.delayAllocation, YN = NN.samples, gN = NN.creationFlags, JN = !!NN.noColorAttachment, iN = !!NN.useSRGBBuffer, uN = NN.colorAttachment, wN = NN.gammaSpace ?? wN, KN = NN.existingObjectRenderer, ZN = !!NN.enableClusteredLights
        }
        if (super(null, eN, !FN, void 0, LN, void 0, void 0, void 0, void 0, RN), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new tN.c, this.onAfterUnbindObservable = new tN.c, this.onClearObservable = new tN.c, this.onResizeObservable = new tN.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = ON.q.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(eN = this.UW())) return;
        const bN = this.UW().zB();
        this._gammaSpace = wN, this._coordinatesMode = VN.d.PROJECTION_MODE, this.name = NN, this.isRenderTarget = !0, this._initialSizeParameter = nN, this._dontDisposeObjectRenderer = !!KN, this._processSizeParameter(nN), this._objectRenderer = KN ?? new jN(NN, eN, {
          numPasses: dN ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: fN,
          enableClusteredLights: ZN
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const NN = this._scene;
          if (!this._disableEngineStages)
            for (const nN of NN._beforeRenderTargetClearStage) nN.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(bN) : this.skipInitialClear || bN.clear(this.clearColor ?? NN.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || NN.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const nN of NN._beforeRenderTargetDrawStage) nN.action(this, this._currentFaceIndex, this._currentLayer);
          bN._debugPushGroup && bN._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (bN._debugPopGroup && bN._debugPopGroup(), !this._disableEngineStages)
            for (const nN of this._scene._afterRenderTargetDrawStage) nN.action(this, this._currentFaceIndex, this._currentLayer);
          const NN = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const nN of this._scene._afterRenderTargetPostProcessStage) nN.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = NN), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), bN) : HN.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(bN) : this.skipInitialClear || bN.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = bN.onResizeObservable.add((() => {})), this._generateMipMaps = !!FN, this._doNotChangeAspectRatio = fN, hN || (this._renderTargetOptions = {
          generateMipMaps: FN,
          type: rN,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: BN,
          generateStencilBuffer: TN,
          samples: YN,
          creationFlags: gN,
          noColorAttachment: JN,
          useSRGBBuffer: iN,
          colorAttachment: uN,
          label: this.name
        }, this.samplingMode === VN.d.NEAREST_SAMPLINGMODE && (this.wrapU = VN.d.CLAMP_ADDRESSMODE, this.wrapV = VN.d.CLAMP_ADDRESSMODE), XN || (dN ? (this._renderTarget = eN.zB().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = VN.d.INVCUBIC_MODE, this._textureMatrix = ON.d.Identity()) : this._renderTarget = eN.zB().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== YN && (this.samples = YN)))
      }
      createDepthStencilTexture() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          VN = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(NN, nN, eN, tN, ON, VN)
      }
      _processSizeParameter(NN) {
        if (NN.ratio) {
          this._sizeRatio = NN.ratio;
          const nN = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(nN.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(nN.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = NN
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(NN) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(NN))
      }
      addPostProcess(NN) {
        if (!this._postProcessManager) {
          const NN = this.UW();
          if (!NN) return;
          this._postProcessManager = new uN.b(NN), this._postProcesses = new Array
        }
        this._postProcesses.push(NN), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (NN)
            for (const NN of this._postProcesses) NN.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(NN) {
        if (!this._postProcesses) return;
        const nN = this._postProcesses.indexOf(NN); - 1 !== nN && (this._postProcesses.splice(nN, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(NN) {
        this._objectRenderer.refreshRate = NN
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
        const NN = this._size.layers;
        if (NN) return NN;
        const nN = this._size.depth;
        return nN || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(NN) {
        const nN = Math.max(1, this.getRenderSize() * NN);
        this.resize(nN)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(NN) {
        const nN = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const eN = this.UW();
        eN && (this._processSizeParameter(NN), this._renderTarget = nN ? eN.zB().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : eN.zB().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(NN, nN)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => eN(58061))).then((NN => this._dumpTools = NN))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const NN = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), NN
      }
      _render() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = this.UW();
        if (!eN) return;
        void 0 !== this.useCameraPostProcesses && (NN = this.useCameraPostProcesses);
        const tN = eN.zB();
        if (tN._debugPushGroup && tN._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let ON = 0; ON < 6; ON++) this._renderToTarget(ON, NN, nN), eN.incrementRenderId(), eN.resetCachedMaterial();
          else this._renderToTarget(0, NN, nN);
        else
          for (let ON = 0; ON < this.getRenderLayers(); ON++) this._renderToTarget(0, NN, nN, ON), eN.incrementRenderId(), eN.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), tN._debugPopGroup && tN._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(NN, nN) {
        const eN = NN * nN,
          tN = (0, KN.o)(eN + 16384 / (128 + eN));
        return Math.min((0, KN.e)(NN), tN)
      }
      _bindFrameBuffer() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = this.UW();
        if (!eN) return;
        const tN = eN.zB();
        this._renderTarget && tN.bindFramebuffer(this._renderTarget, this.isCube ? NN : void 0, void 0, void 0, this.ignoreCameraViewport, 0, nN)
      }
      _unbindFrameBuffer(NN, nN) {
        this._renderTarget && NN.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(nN)
        }))
      }
      _prepareFrame(NN, nN, eN, tN) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(nN, eN) : tN && NN.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(nN, eN)
      }
      _renderToTarget(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ON = this.UW();
        if (!ON) return;
        const VN = ON.zB();
        this._currentFaceIndex = NN, this._currentLayer = tN, this._currentUseCameraPostProcess = nN, this._currentDumpForDebug = eN, this._prepareFrame(ON, NN, tN, nN), this._objectRenderer.render(NN + tN, !0), this._unbindFrameBuffer(VN, NN), this._texture && this.isCube && 5 === NN && VN.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(NN, nN, eN, tN)
      }
      setRenderingAutoClearDepthStencil(NN, nN) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(NN, nN)
      }
      clone() {
        const NN = this.getSize(),
          nN = new hN(this.name, NN, this.UW(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return nN.hasAlpha = this.hasAlpha, nN.level = this.level, nN.coordinatesMode = this.coordinatesMode, this.renderList && (nN.renderList = this.renderList.slice(0)), nN
      }
      serialize() {
        if (!this.name) return null;
        const NN = super.serialize();
        if (NN.renderTargetSize = this.getRenderSize(), NN.renderList = [], this.renderList)
          for (let nN = 0; nN < this.renderList.length; nN++) NN.renderList.push(this.renderList[nN].id);
        return NN
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.UW().zB().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const NN = this.UW();
        if (!NN) return;
        let nN = NN.customRenderTargets.indexOf(this);
        nN >= 0 && NN.customRenderTargets.splice(nN, 1);
        for (const eN of NN.cameras) nN = eN.customRenderTargets.indexOf(this), nN >= 0 && eN.customRenderTargets.splice(nN, 1);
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
    hN.REFRESHRATE_RENDER_ONCE = jN.REFRESHRATE_RENDER_ONCE, hN.REFRESHRATE_RENDER_ONEVERYFRAME = jN.REFRESHRATE_RENDER_ONEVERYFRAME, hN.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = jN.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(hN.prototype, "noPrePassRenderer") || Object.defineProperty(hN.prototype, "noPrePassRenderer", (0, TN.g)("RenderTargetTexture", "noPrePassRenderer"))
  },
  58033: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN,
      f: () => fN
    });
    var tN = eN(44917),
      ON = eN(42293),
      VN = eN(41280),
      uN = eN(44626),
      KN = eN(45098);
    const HN = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class FN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HN;
        this._fullscreenViewport = new ON.c(0, 0, 1, 1);
        const eN = nN.positions ?? HN.positions,
          VN = nN.indices ?? HN.indices;
        this.engine = NN, this._vertexBuffers = {
          [tN.i.PositionKind]: new tN.i(NN, eN, tN.i.PositionKind, !1, !1, 2)
        }, this._indexBuffer = NN.createIndexBuffer(VN), this._indexBufferLength = VN.length, this._onContextRestoredObserver = NN.WB.add((() => {
          this._indexBuffer = NN.createIndexBuffer(VN);
          for (const NN in this._vertexBuffers) {
            this._vertexBuffers[NN]._rebuild()
          }
        }))
      }
      setViewport() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(NN)
      }
      bindBuffers(NN) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, NN)
      }
      applyEffectWrapper(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = nN, this.engine.stencilState.stencilTest = eN, this.engine.enableEffect(NN.drawWrapper), this.bindBuffers(NN.effect), NN.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(NN) {
        return void 0 !== NN.renderTarget
      }
      render(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!NN.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const eN = null === nN ? null : this._isRenderTargetTexture(nN) ? nN.renderTarget : nN;
        eN && this.engine.bindFramebuffer(eN), this.applyEffectWrapper(NN), this.draw(), eN && this.engine.unBindFramebuffer(eN), this.restoreStates()
      }
      dispose() {
        const NN = this._vertexBuffers[tN.i.PositionKind];
        NN && (NN.dispose(), delete this._vertexBuffers[tN.i.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.WB.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class fN {
      static RegisterShaderCodeProcessing(NN, nN) {
        nN ? fN._CustomShaderCodeProcessing[NN ?? ""] = nN : delete fN._CustomShaderCodeProcessing[NN ?? ""]
      }
      static _GetShaderCodeProcessing(NN) {
        return fN._CustomShaderCodeProcessing[NN] ?? fN._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(NN) {
        this.options.name = NN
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
      set effect(NN) {
        this._drawWrapper.effect = NN
      }
      constructor(NN) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new VN.c(void 0, !0), this.onApplyObservable = new VN.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...NN,
          name: NN.name || "effectWrapper",
          engine: NN.engine,
          uniforms: NN.uniforms || NN.uniformNames || [],
          uniformNames: void 0,
          samplers: NN.samplers || NN.samplerNames || [],
          samplerNames: void 0,
          attributeNames: NN.attributeNames || ["position"],
          uniformBuffers: NN.uniformBuffers || [],
          defines: NN.defines || "",
          useShaderStore: NN.useShaderStore || !1,
          vertexUrl: NN.vertexUrl || NN.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: NN.fragmentShader || "pass",
          indexParameters: NN.indexParameters,
          blockCompilation: NN.blockCompilation || !1,
          shaderLanguage: NN.shaderLanguage || 0,
          onCompiled: NN.onCompiled || void 0,
          extraInitializations: NN.extraInitializations || void 0,
          extraInitializationsAsync: NN.extraInitializationsAsync || void 0,
          useAsPostProcess: NN.useAsPostProcess ?? !1,
          allowEmptySourceTexture: NN.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), NN.vertexUrl || NN.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.WB.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new KN.c(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const nN = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, nN, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tN = arguments.length > 2 ? arguments[2] : void 0,
          ON = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, ON && this._importPromises.push(...ON);
        const VN = this.options.engine.isWebGPU && !fN.ForceGLSL;
        this._gatherImports(VN, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(VN && this._webGPUReady ? eN.e(730).then((() => eN(68688))) : eN.e(719).then((() => eN(68519)))), void 0 !== tN && tN(VN, this._importPromises), VN && this._webGPUReady && (this.options.shaderLanguage = 1), NN || this.updateEffect(nN)
      }
      updateEffect() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tN = arguments.length > 3 ? arguments[3] : void 0,
          ON = arguments.length > 4 ? arguments[4] : void 0,
          VN = arguments.length > 5 ? arguments[5] : void 0,
          KN = arguments.length > 6 ? arguments[6] : void 0,
          HN = arguments.length > 7 ? arguments[7] : void 0;
        const FN = fN._GetShaderCodeProcessing(this.name);
        if (FN?.defineCustomBindings) {
          const tN = nN?.slice() ?? [];
          tN.push(...this.options.uniforms);
          const ON = eN?.slice() ?? [];
          ON.push(...this.options.samplers), NN = FN.defineCustomBindings(this.name, NN, tN, ON), nN = tN, eN = ON
        }
        this.options.defines = NN || "";
        const rN = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let dN;
        dN = this.options.extraInitializationsAsync ? async () => {
          await (rN?.()), await this.options.extraInitializationsAsync()
        }: rN, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: KN ?? this._shaderPath.vertex,
          fragment: HN ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: nN || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: eN || this.options.samplers,
          defines: null !== NN ? NN : "",
          fallbacks: null,
          onCompiled: ON ?? this.options.onCompiled,
          onError: VN ?? null,
          indexParameters: tN || this.options.indexParameters,
          processCodeAfterIncludes: FN?.processCodeAfterIncludes ? (NN, nN) => FN.processCodeAfterIncludes(this.name, NN, nN) : null,
          processFinalCode: FN?.processFinalCode ? (NN, nN) => FN.processFinalCode(this.name, NN, nN) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: dN
        }, this.options.engine) : this._drawWrapper.effect = new uN.d(this._shaderPath, this.options.attributeNames, nN || this.options.uniforms, eN || this.options.samplerNames, this.options.engine, NN, void 0, ON || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, dN), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !NN && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), fN._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.zB().WB.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    fN.ForceGLSL = !1, fN._CustomShaderCodeProcessing = {}
  },
  58061: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      Dispose: () => RN,
      DumpData: () => hN,
      DumpDataAsync: () => TN,
      DumpFramebuffer: () => jN,
      DumpTools: () => XN,
      EncodeImageAsync: () => BN,
      RegisterDumpTools: () => gN
    });
    var tN = eN(44781),
      ON = eN(58033),
      VN = eN(44874),
      uN = eN(41289),
      KN = eN(41274),
      HN = eN(42991),
      FN = eN(44831),
      fN = eN(44785);
    let rN = null;
    async function dN() {
      return rN || (rN = async function() {
        const NN = KN.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        NN instanceof OffscreenCanvas && HN.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: nN
        } = await Promise.resolve().then((() => eN(44623)));
        if (!nN.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const tN = new nN(NN, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        KN.e.Instances.pop(), KN.e.OnEnginesDisposedObservable.add((NN => {
          tN && NN !== tN && !tN.pC && 0 === KN.e.Instances.length && RN()
        })), tN.getCaps().parallelShaderCompile = void 0;
        const VN = new ON.b(tN),
          {
            passPixelShader: uN
          } = await eN.e(738).then((() => eN(68740))),
          FN = new ON.f({
            engine: tN,
            name: uN.name,
            fragmentShader: uN.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: NN,
          dumpEngine: {
            engine: tN,
            renderer: VN,
            wrapper: FN
          }
        }
      }()), await rN
    }
    let LN = (() => {
      var NN;
      let nN, eN = [];
      return NN = class {
        static async EncodeImageAsync(NN, nN, eN, tN, ON, uN) {
          const KN = await dN(),
            HN = KN.dumpEngine;
          HN.engine.setSize(nN, eN, !0);
          const FN = HN.engine.createRawTexture(NN, nN, eN, 5, !1, !ON, 1);
          return HN.renderer.setViewport(), HN.renderer.applyEffectWrapper(HN.wrapper), HN.wrapper.effect._bindTexture("textureSampler", FN), HN.renderer.draw(), FN.dispose(), await new Promise(((NN, nN) => {
            VN.l.ToBlob(KN.canvas, (eN => {
              eN ? NN(eN) : nN(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), tN, uN)
          }))
        }
      }, (() => {
        const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        nN = [fN.f], (0, tN.i)(NN, null, nN, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: NN => "EncodeImageAsync" in NN,
            get: NN => NN.EncodeImageAsync
          },
          metadata: ON
        }, null, eN), ON && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ON
        }), (0, tN.m)(NN, eN)
      })(), NN
    })();
    const BN = LN.EncodeImageAsync;
    async function jN(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        VN = arguments.length > 5 ? arguments[5] : void 0,
        uN = arguments.length > 6 ? arguments[6] : void 0;
      const KN = await eN.readPixels(0, 0, NN, nN);
      hN(NN, nN, new Uint8Array(KN.buffer), tN, ON, VN, !0, void 0, uN)
    }
    async function TN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        ON = arguments.length > 4 ? arguments[4] : void 0,
        KN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        fN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        rN = arguments.length > 7 ? arguments[7] : void 0;
      if (eN instanceof Float32Array) {
        const NN = new Uint8Array(eN.length);
        let nN = eN.length;
        for (; nN--;) {
          const tN = eN[nN];
          NN[nN] = Math.round(255 * (0, uN.Clamp)(tN))
        }
        eN = NN
      }
      const dN = await LN.EncodeImageAsync(eN, NN, nN, tN, KN, rN);
      void 0 !== ON && VN.l.DownloadBlob(dN, ON), dN.type !== tN && HN.c.Warn(`DumpData: The requested mimeType '${tN}' is not supported. The result has mimeType '${dN.type}' instead.`);
      const BN = await dN.arrayBuffer();
      return fN ? BN : `data:${tN};base64,${(0,FN.f)(BN)}`
    }

    function hN(NN, nN, eN, tN) {
      let ON = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== ON || tN || (ON = ""), TN(NN, nN, eN, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", ON, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((NN => {
        tN && tN(NN)
      }))
    }

    function RN() {
      rN && (rN?.then((NN => {
        NN.canvas instanceof HTMLCanvasElement && NN.canvas.remove(), NN.dumpEngine && (NN.dumpEngine.engine.dispose(), NN.dumpEngine.renderer.dispose(), NN.dumpEngine.wrapper.dispose())
      })), rN = null)
    }
    const XN = {
      DumpData: hN,
      DumpDataAsync: TN,
      DumpFramebuffer: jN,
      Dispose: RN
    };
    let YN = !1;

    function gN() {
      if (YN) return;
      YN = !0;
      VN.l.DumpData = hN, VN.l.DumpDataAsync = TN, VN.l.DumpFramebuffer = jN
    }
  },
  58041: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => LN,
      d: () => BN,
      g: () => jN
    });
    var tN = eN(45237),
      ON = eN(58050),
      VN = eN(44781),
      uN = eN(58031),
      KN = eN(44795),
      HN = eN(58058),
      FN = eN(44785);
    class fN extends uN.d {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(NN, nN) {
        let eN = arguments.length > 4 ? arguments[4] : void 0;
        const tN = {
          size: "number" === typeof nN ? nN : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: eN,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...nN
        };
        super(NN, HN.d.FragmentUrl, {
          effectWrapper: "number" !== typeof nN && nN.effectWrapper ? void 0 : new HN.d(NN, eN, tN),
          ...tN
        })
      }
      static _Parse(NN, nN, eN, tN) {
        return KN.b.Parse((() => new fN(NN.name, NN.options, nN, NN.renderTargetSamplingMode, NN._engine, NN.reusable)), NN, eN, tN)
      }
    }(() => {
      var NN;
      let nN, eN = uN.d,
        tN = [];
      NN = class extends eN {
        get face() {
          return this._effectWrapper.face
        }
        set face(NN) {
          this._effectWrapper.face = NN
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(NN, nN) {
          let eN = arguments.length > 4 ? arguments[4] : void 0;
          const ON = {
            size: "number" === typeof nN ? nN : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: eN,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...nN
          };
          super(NN, HN.d.FragmentUrl, {
            effectWrapper: "number" !== typeof nN && nN.effectWrapper ? void 0 : new HN.b(NN, eN, ON),
            ...ON
          }), (0, VN.m)(this, tN)
        }
        static _Parse(nN, eN, tN, ON) {
          return KN.b.Parse((() => new NN(nN.name, nN.options, eN, nN.renderTargetSamplingMode, nN._engine, nN.reusable)), nN, tN, ON)
        }
      }, (() => {
        const ON = "function" === typeof Symbol && Symbol.metadata ? Object.create(eN[Symbol.metadata] ?? null) : void 0;
        nN = [(0, FN.A)()], (0, VN.i)(NN, null, nN, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: NN => "face" in NN,
            get: NN => NN.face
          },
          metadata: ON
        }, null, tN), ON && Object.defineProperty(NN, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ON
        })
      })()
    })();
    var rN = eN(41289),
      dN = eN(44839);

    function LN(NN, nN, eN, tN, ON, VN, KN, HN) {
      const FN = nN.zB();
      return nN.isReady = !1, ON = ON ?? nN.samplingMode, tN = tN ?? nN.type, VN = VN ?? nN.format, KN = KN ?? nN.width, HN = HN ?? nN.height, -1 === tN && (tN = 0), new Promise((fN => {
        const rN = new uN.d("postprocess", NN, null, null, 1, null, ON, FN, !1, void 0, tN, void 0, null, !1, VN);
        rN.externalTextureSamplerBinding = !0;
        const dN = FN.createRenderTargetTexture({
          width: KN,
          height: HN
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: ON,
          type: tN,
          format: VN
        });
        rN.onEffectCreatedObservable.addOnce((NN => {
          NN.executeWhenCompiled((() => {
            rN.onApply = NN => {
              NN._bindTexture("textureSampler", nN), NN.setFloat2("scale", 1, 1)
            }, eN.postProcessManager.directRender([rN], dN, !0), FN.restoreDefaultFramebuffer(), FN._releaseTexture(nN), rN && rN.dispose(), dN._swapAndDie(nN), nN.type = tN, nN.format = 5, nN.isReady = !0, fN(nN)
          }))
        }))
      }))
    }
    async function BN(NN, nN, VN) {
      let KN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        HN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        FN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        fN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(NN) {
        if (NN.isReady()) return;
        if (NN.loadingError) throw new Error(NN.errorObject?.message || `Texture ${NN.name} errored while loading.`);
        const nN = NN.onLoadObservable;
        if (nN) return await new Promise((NN => nN.addOnce((() => NN()))));
        const eN = NN._texture?.onLoadedObservable;
        if (eN) return await new Promise((NN => eN.addOnce((() => NN()))));
        throw new Error(`Cannot determine readiness of texture ${NN.name}.`)
      }(NN);
      const dN = NN.getInternalTexture(),
        LN = NN.is3D || !!dN?.is3D,
        {
          width: BN,
          height: jN
        } = NN.getSize(),
        TN = nN ?? BN,
        hN = VN ?? jN;
      if (FN || LN || function(NN) {
          switch (NN) {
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
        }(NN.textureFormat) || TN !== BN || hN !== jN) {
        if (NN.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${FN?"RTT":"compression"} is not supported.`);
        return await async function(NN, nN, VN, KN, HN) {
          let FN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const fN = NN.UW(),
            rN = fN.zB(),
            dN = NN.getInternalTexture(),
            LN = NN.is3D || !!dN?.is3D;
          let BN;
          if (rN.isWebGPU ? LN ? await eN.e(734).then((() => eN(68717))) : NN.isCube ? await eN.e(735).then((() => eN(68724))) : await eN.e(736).then((() => eN(68727))) : LN ? await eN.e(731).then((() => eN(68700))) : NN.isCube ? await eN.e(732).then((() => eN(68705))) : await eN.e(733).then((() => eN(68712))), LN) BN = new uN.d("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: tN.d.NEAREST_NEAREST_MIPNEAREST,
            engine: rN,
            shaderLanguage: rN.isWebGPU ? 1 : 0
          });
          else if (NN.isCube) {
            const NN = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            BN = new uN.d("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: tN.d.NEAREST_NEAREST_MIPNEAREST,
              engine: rN,
              defines: NN[KN],
              shaderLanguage: rN.isWebGPU ? 1 : 0
            })
          } else BN = new uN.d("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: tN.d.NEAREST_NEAREST_MIPNEAREST,
            engine: rN,
            shaderLanguage: rN.isWebGPU ? 1 : 0
          });
          await new Promise((NN => {
            BN.onEffectCreatedObservable.addOnce((nN => {
              nN.executeWhenCompiled((() => {
                NN(0)
              }))
            }))
          }));
          const jN = new ON.e("temp", {
            width: nN,
            height: VN
          }, fN, !1);
          BN.onApply = function(nN) {
            nN.setTexture("textureSampler", NN), nN.setFloat("lod", HN), nN.setInt("gamma", NN.gammaSpace ? 1 : 0), LN && nN.setFloat("slice", FN)
          };
          try {
            if (jN.renderTarget && dN) {
              const eN = dN.samplingMode;
              0 !== HN ? NN.updateSamplingMode(tN.d.NEAREST_NEAREST_MIPNEAREST) : NN.updateSamplingMode(tN.d.NEAREST_NEAREST), fN.postProcessManager.directRender([BN], jN.renderTarget, !0), NN.updateSamplingMode(eN);
              const ON = await rN.readPixels(0, 0, nN, VN),
                uN = new Uint8Array(ON.buffer, ON.byteOffset, ON.byteLength);
              return rN.unBindFramebuffer(jN.renderTarget), uN
            }
            throw Error("Render to texture failed.")
          } finally {
            jN.dispose(), BN.dispose()
          }
        }(NN, TN, hN, KN, HN, fN)
      }
      let RN = await NN.readPixels(KN, HN);
      if (!RN) throw new Error(`Failed to read pixels from texture ${NN.name}.`);
      if (RN instanceof Float32Array) {
        const NN = new Uint8Array(RN.length);
        let nN = RN.length;
        for (; nN--;) {
          const eN = RN[nN];
          NN[nN] = Math.round(255 * (0, rN.Clamp)(eN))
        }
        RN = NN
      }
      const XN = TN * hN,
        YN = 4 * XN;
      if (RN.length !== YN) {
        const NN = 0 === XN ? 0 : RN.length / XN;
        if (1 === NN || 2 === NN || 3 === NN) {
          const nN = new Uint8Array(YN);
          for (let eN = 0, tN = 0, ON = 0; eN < XN; eN++, ON += 4) {
            const eN = RN[tN++];
            if (1 === NN) {
              nN[ON] = eN, nN[ON + 1] = eN, nN[ON + 2] = eN, nN[ON + 3] = 255;
              continue
            }
            const VN = RN[tN++];
            2 !== NN ? (nN[ON] = eN, nN[ON + 1] = VN, nN[ON + 2] = RN[tN++], nN[ON + 3] = 255) : (nN[ON] = eN, nN[ON + 1] = VN, nN[ON + 2] = 0, nN[ON + 3] = 255)
          }
          return nN
        }
      }
      return RN
    }
    const jN = {
      CreateResizedCopy: function(NN, nN, eN) {
        let VN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const uN = NN.UW(),
          KN = uN.zB(),
          HN = new ON.e("resized" + NN.name, {
            width: nN,
            height: eN
          }, uN, !NN.noMipmap, !0, NN._texture.type, !1, NN.samplingMode, !1);
        HN.wrapU = NN.wrapU, HN.wrapV = NN.wrapV, HN.uOffset = NN.uOffset, HN.vOffset = NN.vOffset, HN.uScale = NN.uScale, HN.vScale = NN.vScale, HN.uAng = NN.uAng, HN.vAng = NN.vAng, HN.wAng = NN.wAng, HN.coordinatesIndex = NN.coordinatesIndex, HN.level = NN.level, HN.anisotropicFilteringLevel = NN.anisotropicFilteringLevel, HN._texture.isReady = !1, NN.wrapU = tN.d.CLAMP_ADDRESSMODE, NN.wrapV = tN.d.CLAMP_ADDRESSMODE;
        const FN = new fN("pass", 1, null, VN ? tN.d.BILINEAR_SAMPLINGMODE : tN.d.NEAREST_SAMPLINGMODE, KN, !1, 0);
        return FN.externalTextureSamplerBinding = !0, FN.onEffectCreatedObservable.addOnce((nN => {
          nN.executeWhenCompiled((() => {
            FN.onApply = function(nN) {
              nN.setTexture("textureSampler", NN)
            };
            const nN = HN.renderTarget;
            nN && (uN.postProcessManager.directRender([FN], nN), KN.unBindFramebuffer(nN), HN.disposeFramebufferObjects(), FN.dispose(), HN.getInternalTexture().isReady = !0)
          }))
        })), HN
      },
      ApplyPostProcess: LN,
      ToHalfFloat: dN.g,
      FromHalfFloat: dN.c,
      GetTextureDataAsync: BN
    }
  },
  58031: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => BN
    });
    var tN = eN(44781),
      ON = eN(44880),
      VN = eN(41280),
      uN = eN(41256),
      KN = eN(44626),
      HN = eN(44785),
      FN = eN(44795),
      fN = eN(41304),
      rN = eN(44672),
      dN = eN(44715),
      LN = eN(58033);
    let BN = (() => {
        var NN;
        let nN, KN, rN, BN, jN, hN, RN, XN, YN, gN, JN, iN, wN, ZN, bN, GN, sN = [],
          cN = [],
          oN = [],
          yN = [],
          CN = [],
          MN = [],
          DN = [],
          pN = [],
          vN = [],
          IN = [],
          SN = [],
          kN = [],
          UN = [],
          QN = [],
          lN = [],
          xN = [],
          aN = [],
          PN = [],
          EN = [],
          mN = [],
          WN = [],
          zN = [],
          qN = [],
          AN = [],
          Nn = [],
          nn = [],
          en = [],
          tn = [],
          On = [];
        return NN = class {
          static get ForceGLSL() {
            return LN.f.ForceGLSL
          }
          static set ForceGLSL(NN) {
            LN.f.ForceGLSL = NN
          }
          static RegisterShaderCodeProcessing(NN, nN) {
            LN.f.RegisterShaderCodeProcessing(NN, nN)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(NN) {
            this._effectWrapper.name = NN
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(NN) {
            this._effectWrapper.alphaMode = NN
          }
          get samples() {
            return this._samples
          }
          set samples(NN) {
            this._samples = Math.min(NN, this._engine.getCaps().maxMSAASamples), this._textures.forEach((NN => {
              NN.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(NN) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), NN && (this._onActivateObserver = this.onActivateObservable.add(NN))
          }
          set onSizeChanged(NN) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(NN)
          }
          set onApply(NN) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(NN)
          }
          set onBeforeRender(NN) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(NN)
          }
          set onAfterRender(NN) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(NN)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(NN) {
            this._forcedOutputTexture = NN
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.DnN
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.RtN(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(nN, eN, KN, HN, FN, fN) {
            let rN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              dN = arguments.length > 7 ? arguments[7] : void 0,
              BN = arguments.length > 8 ? arguments[8] : void 0,
              jN = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              hN = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              RN = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              XN = arguments.length > 12 ? arguments[12] : void 0,
              YN = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              gN = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              JN = arguments.length > 15 ? arguments[15] : void 0,
              iN = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, tN.m)(this, sN), null), this.uniqueId = (0, tN.m)(this, cN, void 0), this.width = ((0, tN.m)(this, oN), (0, tN.m)(this, yN, -1)), this.height = ((0, tN.m)(this, CN), (0, tN.m)(this, MN, -1)), this.nodeMaterialSource = ((0, tN.m)(this, DN), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, tN.m)(this, pN, void 0), this.clearColor = ((0, tN.m)(this, vN), (0, tN.m)(this, IN, void 0)), this.autoClear = ((0, tN.m)(this, SN), (0, tN.m)(this, kN, !0)), this.forceAutoClearInAlphaMode = ((0, tN.m)(this, UN), (0, tN.m)(this, QN, !1)), this.alphaConstants = ((0, tN.m)(this, lN), (0, tN.m)(this, xN, void 0)), this.animations = ((0, tN.m)(this, aN), []), this.enablePixelPerfectMode = (0, tN.m)(this, PN, !1), this.forceFullscreenViewport = ((0, tN.m)(this, EN), (0, tN.m)(this, mN, !0)), this.inspectableCustomProperties = (0, tN.m)(this, WN), this.scaleMode = (0, tN.m)(this, zN, 1), this.alwaysForcePOT = ((0, tN.m)(this, qN), (0, tN.m)(this, AN, !1)), this._samples = ((0, tN.m)(this, Nn), (0, tN.m)(this, nn, 1)), this.adaptScaleToCurrentViewport = ((0, tN.m)(this, en), (0, tN.m)(this, tn, !1)), this.doNotSerialize = ((0, tN.m)(this, On), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new ON.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new uN.p(1, 1), this._texelSize = uN.p.Zero(), this.onActivateObservable = new VN.c, this.onSizeChangedObservable = new VN.c, this.onApplyObservable = new VN.c, this.onBeforeRenderObservable = new VN.c, this.onAfterRenderObservable = new VN.c, this.xW = new VN.c, TN();
            let wN, ZN = 1,
              bN = null;
            if (KN && !Array.isArray(KN)) {
              const NN = KN;
              KN = NN.uniforms ?? null, HN = NN.samplers ?? null, ZN = NN.size ?? 1, fN = NN.camera ?? null, rN = NN.samplingMode ?? 1, dN = NN.engine, BN = NN.reusable, jN = Array.isArray(NN.defines) ? NN.defines.join("\n") : NN.defines ?? null, hN = NN.textureType ?? 0, RN = NN.vertexUrl ?? "postprocess", XN = NN.indexParameters, YN = NN.blockCompilation ?? !1, gN = NN.textureFormat ?? 5, JN = NN.shaderLanguage ?? 0, bN = NN.uniformBuffers ?? null, iN = NN.extraInitializations, wN = NN.effectWrapper
            } else FN && (ZN = "number" === typeof FN ? FN : {
              width: FN.width,
              height: FN.height
            });
            if (this._useExistingThinPostProcess = !!wN, this._effectWrapper = wN ?? new LN.f({
                name: nN,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: eN,
                engine: dN || fN?.UW().zB(),
                uniforms: KN,
                samplers: HN,
                uniformBuffers: bN,
                defines: jN,
                vertexUrl: RN,
                indexParameters: XN,
                blockCompilation: !0,
                shaderLanguage: JN,
                extraInitializations: void 0
              }), this.name = nN, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != fN ? (this.DnN = fN, this._scene = fN.UW(), fN.attachPostProcess(this), this._engine = this._scene.zB(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : dN && (this._engine = dN, this._engine.postProcesses.push(this)), this._options = ZN, this.renderTargetSamplingMode = rN || 1, this._reusable = BN || !1, this._textureType = hN, this._textureFormat = gN, this._shaderLanguage = JN || 0, this._samplers = HN || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = eN, this._vertexUrl = RN, this._parameters = KN || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = bN || [], this._indexParameters = XN, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const nN = [];
              this._gatherImports(this._engine.isWebGPU && !NN.ForceGLSL, nN), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(YN, jN, iN, nN)
            }
          }
          _gatherImports() {
            let NN = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? NN.push(Promise.all([eN.e(730).then((() => eN(68688)))])) : NN.push(Promise.all([eN.e(719).then((() => eN(68519)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          zB() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(NN) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = NN, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new ON.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              tN = arguments.length > 3 ? arguments[3] : void 0,
              ON = arguments.length > 4 ? arguments[4] : void 0,
              VN = arguments.length > 5 ? arguments[5] : void 0,
              uN = arguments.length > 6 ? arguments[6] : void 0,
              KN = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(NN, nN, eN, tN, ON, VN, uN, KN), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let ON = 0; ON < this._textureCache.length; ON++)
              if (this._textureCache[ON].texture.width === NN.width && this._textureCache[ON].texture.height === NN.height && this._textureCache[ON].postProcessChannel === eN && this._textureCache[ON].texture._generateDepthBuffer === nN.generateDepthBuffer && this._textureCache[ON].texture.samples === nN.samples) return this._textureCache[ON].texture;
            const tN = this._engine.createRenderTargetTexture(NN, nN);
            return this._textureCache.push({
              texture: tN,
              postProcessChannel: eN,
              lastUsedRenderId: -1
            }), tN
          }
          _flushTextureCache() {
            const NN = this._renderId;
            for (let nN = this._textureCache.length - 1; nN >= 0; nN--)
              if (NN - this._textureCache[nN].lastUsedRenderId > 100) {
                let NN = !1;
                for (let eN = 0; eN < this._textures.length; eN++)
                  if (this._textures.data[eN] === this._textureCache[nN].texture) {
                    NN = !0;
                    break
                  } NN || (this._textureCache[nN].texture.dispose(), this._textureCache.splice(nN, 1))
              }
          }
          resize(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = NN, this.height = nN;
            let VN = null;
            if (eN)
              for (let HN = 0; HN < eN._postProcesses.length; HN++)
                if (null !== eN._postProcesses[HN]) {
                  VN = eN._postProcesses[HN];
                  break
                } const uN = {
                width: this.width,
                height: this.height
              },
              KN = {
                generateMipMaps: tN,
                generateDepthBuffer: ON || VN === this,
                generateStencilBuffer: (ON || VN === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(uN, KN, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(uN, KN, 1)), this._texelSize.RtN(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let NN;
            if (this._shareOutputWithPostProcess) NN = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) NN = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let nN;
              NN = this.inputTexture;
              for (let eN = 0; eN < this._textureCache.length; eN++)
                if (this._textureCache[eN].texture === NN) {
                  nN = this._textureCache[eN];
                  break
                } nN && (nN.lastUsedRenderId = this._renderId)
            }
            return NN
          }
          activate(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              eN = arguments.length > 2 ? arguments[2] : void 0;
            const tN = null === NN || void 0 !== NN.cameraRigMode ? NN || this.DnN : null,
              ON = tN?.UW() ?? NN,
              VN = ON.zB(),
              uN = VN.getCaps().maxTextureSize,
              KN = (nN ? nN.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              HN = (nN ? nN.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let FN = this._options.width || KN,
              fN = this._options.height || HN;
            const rN = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let LN = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const NN = VN.currentViewport;
                NN && (FN *= NN.width, fN *= NN.height)
              }(rN || this.alwaysForcePOT) && (this._options.width || (FN = VN.needPOTTextures ? (0, dN.f)(FN, uN, this.scaleMode) : FN), this._options.height || (fN = VN.needPOTTextures ? (0, dN.f)(fN, uN, this.scaleMode) : fN)), this.width === FN && this.height === fN && (LN = this._getTarget()) || this.resize(FN, fN, tN, rN, eN), this._textures.forEach((NN => {
                NN.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(NN, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return LN || (LN = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.RtN(KN / FN, HN / fN), this._engine.bindFramebuffer(LN, 0, KN, HN, this.forceFullscreenViewport)) : (this._scaleRatio.RtN(1, 1), this._engine.bindFramebuffer(LN, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(tN), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : ON.clearColor, ON._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), LN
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
            let NN;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.zB().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), NN = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", NN?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let NN = this._textureCache.length - 1; NN >= 0; NN--) this._textureCache[NN].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(NN) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = NN.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(NN) {
            let nN;
            if (NN = NN || this.DnN, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (nN = this._parentContainer.postProcesses.indexOf(this), nN > -1 && this._parentContainer.postProcesses.splice(nN, 1), this._parentContainer = null), nN = this._engine.postProcesses.indexOf(this), -1 !== nN && this._engine.postProcesses.splice(nN, 1), this.xW.notifyObservers(), NN) {
              if (NN.detachPostProcess(this), nN = NN._postProcesses.indexOf(this), 0 === nN && NN._postProcesses.length > 0) {
                const NN = this.DnN._getFirstPostProcess();
                NN && NN.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const NN = FN.b.Serialize(this),
              nN = this.getCamera() || this._scene && this._scene.activeCamera;
            return NN.customType = "BABYLON." + this.getClassName(), NN.cameraId = nN ? nN.id : null, NN.reusable = this._reusable, NN.textureType = this._textureType, NN.fragmentUrl = this._fragmentUrl, NN.parameters = this._parameters, NN.samplers = this._samplers, NN.uniformBuffers = this._uniformBuffers, NN.options = this._options, NN.defines = this._postProcessDefines, NN.textureFormat = this._textureFormat, NN.vertexUrl = this._vertexUrl, NN.indexParameters = this._indexParameters, NN
          }
          clone() {
            const nN = this.serialize();
            nN._engine = this._engine, nN.cameraId = null;
            const eN = NN.Parse(nN, this._scene, "");
            return eN ? (eN.onActivateObservable = this.onActivateObservable.clone(), eN.onSizeChangedObservable = this.onSizeChangedObservable.clone(), eN.onApplyObservable = this.onApplyObservable.clone(), eN.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), eN.onAfterRenderObservable = this.onAfterRenderObservable.clone(), eN._prePassEffectConfiguration = this._prePassEffectConfiguration, eN) : null
          }
          static Parse(NN, nN, eN) {
            const tN = (0, fN.c)(NN.customType);
            if (!tN || !tN._Parse) return null;
            const ON = nN ? nN.getCameraById(NN.cameraId) : null;
            return tN._Parse(NN, ON, nN, eN)
          }
          static _Parse(nN, eN, tN, ON) {
            return FN.b.Parse((() => new NN(nN.name, nN.fragmentUrl, nN.parameters, nN.samplers, nN.options, eN, nN.renderTargetSamplingMode, nN._engine, nN.reusable, nN.defines, nN.textureType, nN.vertexUrl, nN.indexParameters, !1, nN.textureFormat)), nN, tN, ON)
          }
        }, (() => {
          const eN = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          nN = [(0, HN.A)()], KN = [(0, HN.A)()], rN = [(0, HN.A)()], BN = [(0, HN.A)()], jN = [(0, HN.A)()], hN = [(0, HN.j)()], RN = [(0, HN.A)()], XN = [(0, HN.A)()], YN = [(0, HN.A)()], gN = [(0, HN.A)()], JN = [(0, HN.A)()], iN = [(0, HN.A)()], wN = [(0, HN.A)()], ZN = [(0, HN.A)()], bN = [(0, HN.A)("samples")], GN = [(0, HN.A)()], (0, tN.i)(NN, null, KN, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: NN => "name" in NN,
              get: NN => NN.name
            },
            metadata: eN
          }, null, sN), (0, tN.i)(NN, null, YN, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: NN => "alphaMode" in NN,
              get: NN => NN.alphaMode
            },
            metadata: eN
          }, null, sN), (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: NN => "uniqueId" in NN,
              get: NN => NN.uniqueId,
              set: (NN, nN) => {
                NN.uniqueId = nN
              }
            },
            metadata: eN
          }, cN, oN), (0, tN.i)(null, null, rN, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: NN => "width" in NN,
              get: NN => NN.width,
              set: (NN, nN) => {
                NN.width = nN
              }
            },
            metadata: eN
          }, yN, CN), (0, tN.i)(null, null, BN, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: NN => "height" in NN,
              get: NN => NN.height,
              set: (NN, nN) => {
                NN.height = nN
              }
            },
            metadata: eN
          }, MN, DN), (0, tN.i)(null, null, jN, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: NN => "renderTargetSamplingMode" in NN,
              get: NN => NN.renderTargetSamplingMode,
              set: (NN, nN) => {
                NN.renderTargetSamplingMode = nN
              }
            },
            metadata: eN
          }, pN, vN), (0, tN.i)(null, null, hN, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "clearColor" in NN,
              get: NN => NN.clearColor,
              set: (NN, nN) => {
                NN.clearColor = nN
              }
            },
            metadata: eN
          }, IN, SN), (0, tN.i)(null, null, RN, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: NN => "autoClear" in NN,
              get: NN => NN.autoClear,
              set: (NN, nN) => {
                NN.autoClear = nN
              }
            },
            metadata: eN
          }, kN, UN), (0, tN.i)(null, null, XN, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: NN => "forceAutoClearInAlphaMode" in NN,
              get: NN => NN.forceAutoClearInAlphaMode,
              set: (NN, nN) => {
                NN.forceAutoClearInAlphaMode = nN
              }
            },
            metadata: eN
          }, QN, lN), (0, tN.i)(null, null, gN, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: NN => "alphaConstants" in NN,
              get: NN => NN.alphaConstants,
              set: (NN, nN) => {
                NN.alphaConstants = nN
              }
            },
            metadata: eN
          }, xN, aN), (0, tN.i)(null, null, JN, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: NN => "enablePixelPerfectMode" in NN,
              get: NN => NN.enablePixelPerfectMode,
              set: (NN, nN) => {
                NN.enablePixelPerfectMode = nN
              }
            },
            metadata: eN
          }, PN, EN), (0, tN.i)(null, null, iN, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: NN => "forceFullscreenViewport" in NN,
              get: NN => NN.forceFullscreenViewport,
              set: (NN, nN) => {
                NN.forceFullscreenViewport = nN
              }
            },
            metadata: eN
          }, mN, WN), (0, tN.i)(null, null, wN, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: NN => "scaleMode" in NN,
              get: NN => NN.scaleMode,
              set: (NN, nN) => {
                NN.scaleMode = nN
              }
            },
            metadata: eN
          }, zN, qN), (0, tN.i)(null, null, ZN, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: NN => "alwaysForcePOT" in NN,
              get: NN => NN.alwaysForcePOT,
              set: (NN, nN) => {
                NN.alwaysForcePOT = nN
              }
            },
            metadata: eN
          }, AN, Nn), (0, tN.i)(null, null, bN, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: NN => "_samples" in NN,
              get: NN => NN._samples,
              set: (NN, nN) => {
                NN._samples = nN
              }
            },
            metadata: eN
          }, nn, en), (0, tN.i)(null, null, GN, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: NN => "adaptScaleToCurrentViewport" in NN,
              get: NN => NN.adaptScaleToCurrentViewport,
              set: (NN, nN) => {
                NN.adaptScaleToCurrentViewport = nN
              }
            },
            metadata: eN
          }, tn, On), eN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: eN
          })
        })(), NN
      })(),
      jN = !1;

    function TN() {
      jN || (jN = !0, rN.d.prototype.setTextureFromPostProcess = function(NN, nN, eN) {
        let tN = null;
        nN && (nN._forcedOutputTexture ? tN = nN._forcedOutputTexture : nN._textures.data[nN._currentRenderTextureInd] && (tN = nN._textures.data[nN._currentRenderTextureInd])), this._bindTexture(NN, tN?.texture ?? null, eN)
      }, rN.d.prototype.setTextureFromPostProcessOutput = function(NN, nN, eN) {
        this._bindTexture(NN, nN?._outputTexture?.texture ?? null, eN)
      }, KN.d.prototype.setTextureFromPostProcess = function(NN, nN) {
        this._engine.setTextureFromPostProcess(this._samplers[NN], nN, NN)
      }, KN.d.prototype.setTextureFromPostProcessOutput = function(NN, nN) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[NN], nN, NN)
      }, (0, fN.e)("BABYLON.PostProcess", BN))
    }
  },
  58058: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      d: () => VN
    });
    var tN = eN(58033),
      ON = eN(41274);
    class VN extends tN.f {
      _gatherImports(NN, nN) {
        NN ? (this._webGPUReady = !0, nN.push(Promise.all([eN.e(737).then((() => eN(68735)))]))) : nN.push(Promise.all([eN.e(738).then((() => eN(68740)))])), super._gatherImports(NN, nN)
      }
      constructor(NN) {
        let nN = arguments.length > 2 ? arguments[2] : void 0;
        const eN = {
          name: NN,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || ON.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: VN.FragmentUrl,
          ...nN
        };
        eN.engine || (eN.engine = ON.e.LastCreatedEngine), super(eN)
      }
    }
    VN.FragmentUrl = "pass";
    class uN extends tN.f {
      _gatherImports(NN, nN) {
        NN ? (this._webGPUReady = !0, nN.push(Promise.all([eN.e(739).then((() => eN(68746)))]))) : nN.push(Promise.all([eN.e(740).then((() => eN(68750)))])), super._gatherImports(NN, nN)
      }
      constructor(NN) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: NN,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || ON.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: uN.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(NN) {
        if (!(NN < 0 || NN > 5)) switch (this._face = NN, this._face) {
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
    uN.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);