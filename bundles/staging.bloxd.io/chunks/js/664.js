export const id = 664;
export const ids = [664];
export const modules = {
  56883: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => bU
    });
    var tU = FU(40427),
      aU = FU(40401),
      gU = FU(44262),
      pU = FU(43908),
      nU = FU(43705),
      NU = FU(42047),
      dU = FU(43897),
      AU = FU(43918),
      oU = FU(40417),
      WU = FU(43664),
      KU = FU(43867),
      xU = FU(43961);
    class LU {
      get renderList() {
        return this._renderList
      }
      set renderList(UU) {
        this._renderList !== UU && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), UU && (this._unObserveRenderList = (0, oU.g)(UU, this._renderListHasChanged)), this._renderList = UU)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(UU) {
        UU !== this._disableImageProcessing && (this._disableImageProcessing = UU, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(UU) {
        this._disableDepthPrePass = UU, this._renderingManager.disableDepthPrePass = UU
      }
      get name() {
        return this._name
      }
      set name(UU) {
        if (this._name !== UU) {
          if (this._name = UU, this._sceneUBOs)
            for (let UU = 0; UU < this._sceneUBOs.length; ++UU) this._sceneUBOs[UU].name = `Scene ubo #${UU} for ${this.name}`;
          if (this._scene)
            for (let UU = 0; UU < this._renderPassIds.length; ++UU) {
              const uU = this._renderPassIds[UU];
              this._engine._renderPassNames[uU] = `${this._name}#${UU}`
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
      setMaterialForRendering(UU, uU) {
        let FU;
        FU = Array.isArray(UU) ? UU : [UU];
        for (let tU = 0; tU < FU.length; ++tU)
          for (let UU = 0; UU < this.options.numPasses; ++UU) {
            let aU = FU[tU];
            FU[tU].JY && (aU = FU[tU].rdU), aU.setMaterialForRenderPass(this._renderPassIds[UU], void 0 !== uU ? Array.isArray(uU) ? uU[UU] : uU : void 0)
          }
      }
      _freezeActiveMeshes(UU) {
        this._freezeActiveMeshesCancel = (0, WU.c)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, UU)
            for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((UU, uU) => {
          this._freezeActiveMeshesCancel = null, uU ? (NU.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), UU && NU.c.Error(UU)) : (NU.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), UU && (NU.c.Error(UU), UU.stack && NU.c.Error(UU.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let UU = 0; UU < this._activeMeshes.length; UU++) this._activeMeshes.data[UU]._unFreeze();
        this._isFrozen = !1
      }
      constructor(UU, uU, FU) {
        this._unObserveRenderList = null, this._renderListHasChanged = (UU, uU) => {
          const FU = this._renderList ? this._renderList.length : 0;
          if (0 === uU && FU > 0 || 0 === FU)
            for (const tU of this._scene.meshes) tU._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new tU.c, this.onAfterRenderObservable = new tU.c, this.onBeforeRenderingManagerRenderObservable = new tU.c, this.onAfterRenderingManagerRenderObservable = new tU.c, this.onInitRenderingObservable = new tU.c, this.onFinishRenderingObservable = new tU.c, this.onFastPathRenderObservable = new tU.c, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new KU.g(256), this._activeBoundingBoxes = new KU.g(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = UU, this._scene = uU, this._engine = this._scene.uL(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...FU
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new AU.c(uU), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const UU of this._scene.lights) UU.getTypeID() === xU.b.LIGHTTYPEID_CLUSTERED_CONTAINER && UU.isSupported && UU._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let UU = 0; UU < this.options.numPasses; ++UU) this._engine.releaseRenderPassId(this._renderPassIds[UU]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let UU = 0; UU < this.options.numPasses; ++UU) this._renderPassIds[UU] = this._engine.createRenderPassId(`${this.name}#${UU}`)
      }
      _createSceneUBO(UU, uU) {
        const FU = this._scene.uL(),
          tU = new dU.b(FU, void 0, uU, UU, void 0, !1);
        return tU.addUniform("viewProjection", 16), uU && tU.addUniform("viewProjectionR", 16), tU.addUniform("view", 16), tU.addUniform("projection", 16), tU.addUniform("vEyePosition", 4), tU.addUniform("inverseProjection", 16), tU
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const UU = this._engine._currentRenderTarget,
          uU = !(!UU || !UU.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const UU = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${UU} for ${this.name}`, uU)), this._sceneUBOIsMultiview.push(uU)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== uU && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, uU), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = uU);
        const FU = this._sceneUBOs[this._currentSceneUBOIndex++];
        return FU.unbindEffect(), FU
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(UU) {
        this._refreshRate = UU, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(UU, uU) {
        this.prepareRenderList(), this.initRender(UU, uU);
        const FU = this._checkReadiness();
        return this.finishRender(), FU
      }
      prepareRenderList() {
        const UU = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let uU = 0; uU < this._waitingRenderList.length; uU++) {
              const FU = this._waitingRenderList[uU],
                tU = UU.getMeshById(FU);
              tU && this.renderList.push(tU)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const UU = this._scene.meshes;
          for (let uU = 0; uU < UU.length; uU++) {
            const FU = UU[uU];
            this.renderListPredicate(FU) && this.renderList.push(FU)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(UU, uU) {
        const FU = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), FU && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(FU.getViewMatrix(), FU.getProjectionMatrix(!0)), this._scene._activeCamera = FU, this._engine.setViewport(FU.rigParent ? FU.rigParent.viewport : FU.viewport, UU, uU)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const UU = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (UU.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), UU._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== UU.activeCamera && UU.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), UU.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[UU], this.onBeforeRenderObservable.notifyObservers(UU);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(UU);
        else {
          const uU = this._prepareRenderingManager(UU),
            FU = this._scene.getOutlineRenderer?.(),
            tU = FU?.enabled;
          FU && (FU.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(UU), this._renderingManager.render(this.customRenderFunction, uU, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(UU), FU && (FU.enabled = tU)
        }
        uU || this.onAfterRenderObservable.notifyObservers(UU), this._engine.currentRenderPassId = FU
      }
      _checkReadiness() {
        const UU = this._scene,
          uU = this._engine.currentRenderPassId;
        let FU = !0;
        UU.getViewMatrix() || UU.updateTransformMatrix();
        const tU = this.options.numPasses;
        for (let aU = 0; aU < tU && FU; aU++) {
          const uU = this.renderList ? this.renderList : UU.frameGraph ? UU.meshes : UU.getActiveMeshes().data,
            gU = this.renderList || UU.frameGraph ? uU.length : UU.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[aU], this.onBeforeRenderObservable.notifyObservers(aU);
          let pU = null,
            nU = gU;
          this.getCustomRenderList && (pU = this.getCustomRenderList(aU, uU, gU), pU && (nU = pU.length)), pU || (pU = uU), this.options.doNotChangeAspectRatio || UU.updateTransformMatrix(!0);
          for (let UU = 0; UU < nU && FU; ++UU) {
            const uU = pU[UU];
            if (!uU.isEnabled() || uU.isBlocked || !uU.isVisible || !uU.LJ) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(uU, this.refreshRate, !0)) {
                FU = !1;
                continue
              }
            } else if (!uU.isReady(!0)) {
              FU = !1;
              continue
            }
            let tU = uU._edgesRenderer,
              aU = uU.hasThinInstances;
            if (uU.JY) {
              const UU = uU.rdU;
              UU.edgesShareWithInstances && UU._edgesRenderer?.isEnabled && (tU = UU._edgesRenderer, aU = !0)
            } else uU.QdU && uU.edgesShareWithInstances && (aU = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && tU?.isEnabled && (tU.isReady(aU) || (FU = !1))
          }
          if (this.renderParticles && UU.particlesEnabled) {
            const uU = this.particleSystemList || UU.bJ;
            for (const UU of uU) UU.isReady() || (FU = !1)
          }
          if (this.renderSprites && UU.spritesEnabled) {
            const uU = this.spriteManagerList || UU.spriteManagers;
            if (uU)
              for (const tU of uU) UU.activeCamera && 0 === (tU.layerMask & UU.activeCamera.layerMask) || tU.isReady && !tU.isReady() && (FU = !1)
          }
          this.onAfterRenderObservable.notifyObservers(aU), tU > 1 && (UU.incrementRenderId(), UU.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = uU, FU
      }
      _prepareRenderingManager() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = this._scene;
        let tU, aU, gU = null;
        const pU = this.renderList ? this.renderList : FU.frameGraph ? FU.meshes : FU.getActiveMeshes().data,
          nU = this.renderList || FU.frameGraph ? pU.length : FU.getActiveMeshes().length;
        if (this.getCustomRenderList && (gU = this.getCustomRenderList(UU, pU, nU)), gU) tU = gU.length, aU = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !uU && !this._engine.isWebGPU) return pU;
          this._defaultRenderListPrepared = !0, gU = pU, tU = nU, aU = !this.renderList || this.forceLayerMaskCheck
        }
        const NU = FU.activeCamera,
          dU = this.cameraForLOD ?? NU,
          AU = FU.getBoundingBoxRenderer?.();
        if (FU._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && AU) {
            AU.reset();
            for (let UU = 0; UU < this._activeBoundingBoxes.length; UU++) {
              const uU = this._activeBoundingBoxes.data[UU];
              AU.renderList.push(uU)
            }
          }
          return gU
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), AU && AU.reset(), this.renderMeshes) {
          const UU = FU.getRenderId(),
            uU = FU.getFrameId();
          for (let pU = 0; pU < tU; pU++) {
            const tU = gU[pU];
            if (tU && !tU.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(tU, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!tU.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let gU, pU;
              if (dU) {
                const UU = tU._internalAbstractMeshDataInfo._currentLOD.get(dU);
                UU && UU[1] === uU ? gU = UU[0] : (gU = FU.customLODSelector ? FU.customLODSelector(tU, dU) : tU.getLOD(dU), UU ? (UU[0] = gU, UU[1] = uU) : tU._internalAbstractMeshDataInfo._currentLOD.set(dU, [gU, uU]))
              } else gU = tU;
              if (!gU) continue;
              if (gU !== tU && 0 !== gU.billboardMode && gU.computeWorldMatrix(), gU._preActivateForIntermediateRendering(UU), pU = !(!aU || !NU) && 0 === (tU.layerMask & NU.layerMask), tU.isEnabled() && tU.isVisible && tU.LJ && !pU) {
                if (this._activeMeshes.push(tU), gU._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, gU !== tU && gU._activate(UU, !0), this.enableBoundingBoxRendering && AU && AU._preActiveMesh(tU), tU._activate(UU, !0) && tU.LJ.length) {
                  tU.JY ? tU._internalAbstractMeshDataInfo._actAsRegularMesh && (gU = tU) : gU._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, gU._internalAbstractMeshDataInfo._isActiveIntermediate = !0, FU._prepareSkeleton(gU);
                  for (let UU = 0; UU < gU.LJ.length; UU++) {
                    const uU = gU.LJ[UU];
                    this.enableBoundingBoxRendering && AU && AU._evaluateSubMesh(tU, uU), this._renderingManager.dispatch(uU, gU)
                  }
                }
                tU._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && AU && uU)
          for (let oU = 0; oU < AU.renderList.length; oU++) {
            const UU = AU.renderList.data[oU];
            this._activeBoundingBoxes.push(UU)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const UU = this.particleSystemList || FU.bJ;
          for (let uU = 0; uU < UU.length; uU++) {
            const FU = UU[uU],
              tU = FU.emitter;
            FU.isStarted() && tU && (!tU.position || tU.isEnabled()) && this._renderingManager.dispatchParticles(FU)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return gU
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(UU, uU, FU, tU)
      }
      setRenderingAutoClearDepthStencil(UU, uU) {
        let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(UU, uU, FU, tU), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const UU = new LU(this.name, this._scene, this.options);
        return this.renderList && (UU.renderList = this.renderList.slice(0)), UU
      }
      dispose() {
        const UU = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          uU = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let FU = 0; FU < uU; FU++) {
          const uU = UU[FU];
          uU && void 0 !== uU.getMaterialForRenderPass(this.renderPassId) && uU.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const FU of this._sceneUBOs) FU.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === LU.REFRESHRATE_RENDER_ONCE && (this.refreshRate = LU.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    LU.REFRESHRATE_RENDER_ONCE = 0, LU.REFRESHRATE_RENDER_ONEVERYFRAME = 1, LU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var eU = FU(43658);
    class bU extends gU.h {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(UU) {
        this._objectRenderer.renderListPredicate = UU
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(UU) {
        this._objectRenderer.renderList = UU
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(UU) {
        this._objectRenderer.particleSystemList = UU
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(UU) {
        this._objectRenderer.getCustomRenderList = UU
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(UU) {
        this._objectRenderer.renderParticles = UU
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(UU) {
        this._objectRenderer.renderSprites = UU
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(UU) {
        this._objectRenderer.enableBoundingBoxRendering = UU
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(UU) {
        this._objectRenderer.enableOutlineRendering = UU
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(UU) {
        this._objectRenderer.forceLayerMaskCheck = UU
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(UU) {
        this._objectRenderer.activeCamera = UU
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(UU) {
        this._objectRenderer.cameraForLOD = UU
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(UU) {
        this._objectRenderer.disableImageProcessing = UU
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(UU) {
        this._objectRenderer.customIsReadyFunction = UU
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(UU) {
        this._objectRenderer.customRenderFunction = UU
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(UU) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(UU)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(UU) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(UU)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(UU) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(UU)
      }
      set onClear(UU) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(UU)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(UU) {
        this._objectRenderer._waitingRenderList = UU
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
      setMaterialForRendering(UU, uU) {
        this._objectRenderer.setMaterialForRendering(UU, uU)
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
      set boundingBoxSize(UU) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(UU)) return;
        this._boundingBoxSize = UU;
        const uU = this.vY();
        uU && uU.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(UU, uU, FU) {
        let pU, nU, dU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          AU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          oU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          KU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : gU.h.TRILINEAR_SAMPLINGMODE,
          xU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          eU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          bU = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          qU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          CU = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          vU = arguments.length > 13 ? arguments[13] : void 0,
          iU = arguments.length > 14 ? arguments[14] : void 0,
          sU = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          GU = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          PU = !0,
          hU = !1;
        if ("object" === typeof dU) {
          const UU = dU;
          dU = !!UU.generateMipMaps, AU = UU.doNotChangeAspectRatio ?? !0, oU = UU.type ?? 0, WU = !!UU.isCube, KU = UU.samplingMode ?? gU.h.TRILINEAR_SAMPLINGMODE, xU = UU.generateDepthBuffer ?? !0, eU = !!UU.generateStencilBuffer, bU = !!UU.isMulti, qU = UU.format ?? 5, CU = !!UU.delayAllocation, vU = UU.samples, iU = UU.creationFlags, sU = !!UU.noColorAttachment, GU = !!UU.useSRGBBuffer, pU = UU.colorAttachment, PU = UU.gammaSpace ?? PU, nU = UU.existingObjectRenderer, hU = !!UU.enableClusteredLights
        }
        if (super(null, FU, !dU, void 0, KU, void 0, void 0, void 0, void 0, qU), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new tU.c, this.onAfterUnbindObservable = new tU.c, this.onClearObservable = new tU.c, this.onResizeObservable = new tU.c, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = aU.p.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(FU = this.vY())) return;
        const EU = this.vY().uL();
        this._gammaSpace = PU, this._coordinatesMode = gU.h.PROJECTION_MODE, this.name = UU, this.isRenderTarget = !0, this._initialSizeParameter = uU, this._dontDisposeObjectRenderer = !!nU, this._processSizeParameter(uU), this._objectRenderer = nU ?? new LU(UU, FU, {
          numPasses: WU ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: AU,
          enableClusteredLights: hU
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const UU = this._scene;
          if (!this._disableEngineStages)
            for (const uU of UU._beforeRenderTargetClearStage) uU.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(EU) : this.skipInitialClear || EU.clear(this.clearColor ?? UU.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || UU.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const uU of UU._beforeRenderTargetDrawStage) uU.action(this, this._currentFaceIndex, this._currentLayer);
          EU._debugPushGroup && EU._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (EU._debugPopGroup && EU._debugPopGroup(), !this._disableEngineStages)
            for (const uU of this._scene._afterRenderTargetDrawStage) uU.action(this, this._currentFaceIndex, this._currentLayer);
          const UU = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const uU of this._scene._afterRenderTargetPostProcessStage) uU.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = UU), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), EU) : NU.c.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(EU) : this.skipInitialClear || EU.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = EU.onResizeObservable.add((() => {})), this._generateMipMaps = !!dU, this._doNotChangeAspectRatio = AU, bU || (this._renderTargetOptions = {
          generateMipMaps: dU,
          type: oU,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: xU,
          generateStencilBuffer: eU,
          samples: vU,
          creationFlags: iU,
          noColorAttachment: sU,
          useSRGBBuffer: GU,
          colorAttachment: pU,
          label: this.name
        }, this.samplingMode === gU.h.NEAREST_SAMPLINGMODE && (this.wrapU = gU.h.CLAMP_ADDRESSMODE, this.wrapV = gU.h.CLAMP_ADDRESSMODE), CU || (WU ? (this._renderTarget = FU.uL().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = gU.h.INVCUBIC_MODE, this._textureMatrix = aU.e.Identity()) : this._renderTarget = FU.uL().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== vU && (this.samples = vU)))
      }
      createDepthStencilTexture() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          gU = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(UU, uU, FU, tU, aU, gU)
      }
      _processSizeParameter(UU) {
        if (UU.ratio) {
          this._sizeRatio = UU.ratio;
          const uU = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(uU.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(uU.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = UU
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(UU) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(UU))
      }
      addPostProcess(UU) {
        if (!this._postProcessManager) {
          const UU = this.vY();
          if (!UU) return;
          this._postProcessManager = new pU.e(UU), this._postProcesses = new Array
        }
        this._postProcesses.push(UU), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (UU)
            for (const UU of this._postProcesses) UU.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(UU) {
        if (!this._postProcesses) return;
        const uU = this._postProcesses.indexOf(UU); - 1 !== uU && (this._postProcesses.splice(uU, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(UU) {
        this._objectRenderer.refreshRate = UU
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
        const UU = this._size.layers;
        if (UU) return UU;
        const uU = this._size.depth;
        return uU || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(UU) {
        const uU = Math.max(1, this.getRenderSize() * UU);
        this.resize(uU)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(UU) {
        const uU = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const FU = this.vY();
        FU && (this._processSizeParameter(UU), this._renderTarget = uU ? FU.uL().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : FU.uL().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(UU, uU)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => FU(56888))).then((UU => this._dumpTools = UU))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const UU = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), UU
      }
      _render() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = this.vY();
        if (!FU) return;
        void 0 !== this.useCameraPostProcesses && (UU = this.useCameraPostProcesses);
        const tU = FU.uL();
        if (tU._debugPushGroup && tU._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let aU = 0; aU < 6; aU++) this._renderToTarget(aU, UU, uU), FU.incrementRenderId(), FU.resetCachedMaterial();
          else this._renderToTarget(0, UU, uU);
        else
          for (let aU = 0; aU < this.getRenderLayers(); aU++) this._renderToTarget(0, UU, uU, aU), FU.incrementRenderId(), FU.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), tU._debugPopGroup && tU._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(UU, uU) {
        const FU = UU * uU,
          tU = (0, nU.l)(FU + 16384 / (128 + FU));
        return Math.min((0, nU.b)(UU), tU)
      }
      _bindFrameBuffer() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = this.vY();
        if (!FU) return;
        const tU = FU.uL();
        this._renderTarget && tU.bindFramebuffer(this._renderTarget, this.isCube ? UU : void 0, void 0, void 0, this.ignoreCameraViewport, 0, uU)
      }
      _unbindFrameBuffer(UU, uU) {
        this._renderTarget && UU.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(uU)
        }))
      }
      _prepareFrame(UU, uU, FU, tU) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(uU, FU) : tU && UU.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(uU, FU)
      }
      _renderToTarget(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aU = this.vY();
        if (!aU) return;
        const gU = aU.uL();
        this._currentFaceIndex = UU, this._currentLayer = tU, this._currentUseCameraPostProcess = uU, this._currentDumpForDebug = FU, this._prepareFrame(aU, UU, tU, uU), this._objectRenderer.render(UU + tU, !0), this._unbindFrameBuffer(gU, UU), this._texture && this.isCube && 5 === UU && gU.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(UU, uU, FU, tU)
      }
      setRenderingAutoClearDepthStencil(UU, uU) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(UU, uU)
      }
      clone() {
        const UU = this.getSize(),
          uU = new bU(this.name, UU, this.vY(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return uU.hasAlpha = this.hasAlpha, uU.level = this.level, uU.coordinatesMode = this.coordinatesMode, this.renderList && (uU.renderList = this.renderList.slice(0)), uU
      }
      serialize() {
        if (!this.name) return null;
        const UU = super.serialize();
        if (UU.renderTargetSize = this.getRenderSize(), UU.renderList = [], this.renderList)
          for (let uU = 0; uU < this.renderList.length; uU++) UU.renderList.push(this.renderList[uU].id);
        return UU
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.vY().uL().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const UU = this.vY();
        if (!UU) return;
        let uU = UU.customRenderTargets.indexOf(this);
        uU >= 0 && UU.customRenderTargets.splice(uU, 1);
        for (const FU of UU.cameras) uU = FU.customRenderTargets.indexOf(this), uU >= 0 && FU.customRenderTargets.splice(uU, 1);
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
    bU.REFRESHRATE_RENDER_ONCE = LU.REFRESHRATE_RENDER_ONCE, bU.REFRESHRATE_RENDER_ONEVERYFRAME = LU.REFRESHRATE_RENDER_ONEVERYFRAME, bU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = LU.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(bU.prototype, "noPrePassRenderer") || Object.defineProperty(bU.prototype, "noPrePassRenderer", (0, eU.c)("RenderTargetTexture", "noPrePassRenderer"))
  },
  56871: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU,
      e: () => AU
    });
    var tU = FU(43903),
      aU = FU(41436),
      gU = FU(40427),
      pU = FU(43629),
      nU = FU(44090);
    const NU = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class dU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NU;
        this._fullscreenViewport = new aU.e(0, 0, 1, 1);
        const FU = uU.positions ?? NU.positions,
          gU = uU.indices ?? NU.indices;
        this.engine = UU, this._vertexBuffers = {
          [tU.n.PositionKind]: new tU.n(UU, FU, tU.n.PositionKind, !1, !1, 2)
        }, this._indexBuffer = UU.createIndexBuffer(gU), this._indexBufferLength = gU.length, this._onContextRestoredObserver = UU.UL.add((() => {
          this._indexBuffer = UU.createIndexBuffer(gU);
          for (const UU in this._vertexBuffers) {
            this._vertexBuffers[UU]._rebuild()
          }
        }))
      }
      setViewport() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(UU)
      }
      bindBuffers(UU) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, UU)
      }
      applyEffectWrapper(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = uU, this.engine.stencilState.stencilTest = FU, this.engine.enableEffect(UU.drawWrapper), this.bindBuffers(UU.effect), UU.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(UU) {
        return void 0 !== UU.renderTarget
      }
      render(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!UU.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const FU = null === uU ? null : this._isRenderTargetTexture(uU) ? uU.renderTarget : uU;
        FU && this.engine.bindFramebuffer(FU), this.applyEffectWrapper(UU), this.draw(), FU && this.engine.unBindFramebuffer(FU), this.restoreStates()
      }
      dispose() {
        const UU = this._vertexBuffers[tU.n.PositionKind];
        UU && (UU.dispose(), delete this._vertexBuffers[tU.n.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.UL.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class AU {
      static RegisterShaderCodeProcessing(UU, uU) {
        uU ? AU._CustomShaderCodeProcessing[UU ?? ""] = uU : delete AU._CustomShaderCodeProcessing[UU ?? ""]
      }
      static _GetShaderCodeProcessing(UU) {
        return AU._CustomShaderCodeProcessing[UU] ?? AU._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(UU) {
        this.options.name = UU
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
      set effect(UU) {
        this._drawWrapper.effect = UU
      }
      constructor(UU) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new gU.c(void 0, !0), this.onApplyObservable = new gU.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...UU,
          name: UU.name || "effectWrapper",
          engine: UU.engine,
          uniforms: UU.uniforms || UU.uniformNames || [],
          uniformNames: void 0,
          samplers: UU.samplers || UU.samplerNames || [],
          samplerNames: void 0,
          attributeNames: UU.attributeNames || ["position"],
          uniformBuffers: UU.uniformBuffers || [],
          defines: UU.defines || "",
          useShaderStore: UU.useShaderStore || !1,
          vertexUrl: UU.vertexUrl || UU.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: UU.fragmentShader || "pass",
          indexParameters: UU.indexParameters,
          blockCompilation: UU.blockCompilation || !1,
          shaderLanguage: UU.shaderLanguage || 0,
          onCompiled: UU.onCompiled || void 0,
          extraInitializations: UU.extraInitializations || void 0,
          extraInitializationsAsync: UU.extraInitializationsAsync || void 0,
          useAsPostProcess: UU.useAsPostProcess ?? !1,
          allowEmptySourceTexture: UU.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), UU.vertexUrl || UU.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.UL.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new nU.b(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const uU = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, uU, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tU = arguments.length > 2 ? arguments[2] : void 0,
          aU = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, aU && this._importPromises.push(...aU);
        const gU = this.options.engine.isWebGPU && !AU.ForceGLSL;
        this._gatherImports(gU, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(gU && this._webGPUReady ? FU.e(717).then((() => FU(67464))) : FU.e(706).then((() => FU(67296)))), void 0 !== tU && tU(gU, this._importPromises), gU && this._webGPUReady && (this.options.shaderLanguage = 1), UU || this.updateEffect(uU)
      }
      updateEffect() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          tU = arguments.length > 3 ? arguments[3] : void 0,
          aU = arguments.length > 4 ? arguments[4] : void 0,
          gU = arguments.length > 5 ? arguments[5] : void 0,
          nU = arguments.length > 6 ? arguments[6] : void 0,
          NU = arguments.length > 7 ? arguments[7] : void 0;
        const dU = AU._GetShaderCodeProcessing(this.name);
        if (dU?.defineCustomBindings) {
          const tU = uU?.slice() ?? [];
          tU.push(...this.options.uniforms);
          const aU = FU?.slice() ?? [];
          aU.push(...this.options.samplers), UU = dU.defineCustomBindings(this.name, UU, tU, aU), uU = tU, FU = aU
        }
        this.options.defines = UU || "";
        const oU = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let WU;
        WU = this.options.extraInitializationsAsync ? async () => {
          await (oU?.()), await this.options.extraInitializationsAsync()
        }: oU, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: nU ?? this._shaderPath.vertex,
          fragment: NU ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: uU || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: FU || this.options.samplers,
          defines: null !== UU ? UU : "",
          fallbacks: null,
          onCompiled: aU ?? this.options.onCompiled,
          onError: gU ?? null,
          indexParameters: tU || this.options.indexParameters,
          processCodeAfterIncludes: dU?.processCodeAfterIncludes ? (UU, uU) => dU.processCodeAfterIncludes(this.name, UU, uU) : null,
          processFinalCode: dU?.processFinalCode ? (UU, uU) => dU.processFinalCode(this.name, UU, uU) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: WU
        }, this.options.engine) : this._drawWrapper.effect = new pU.b(this._shaderPath, this.options.attributeNames, uU || this.options.uniforms, FU || this.options.samplerNames, this.options.engine, UU, void 0, aU || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, WU), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !UU && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), AU._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.uL().UL.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    AU.ForceGLSL = !1, AU._CustomShaderCodeProcessing = {}
  },
  56888: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Dispose: () => qU,
      DumpData: () => bU,
      DumpDataAsync: () => eU,
      DumpFramebuffer: () => LU,
      DumpTools: () => CU,
      EncodeImageAsync: () => xU,
      RegisterDumpTools: () => iU
    });
    var tU = FU(43768),
      aU = FU(56871),
      gU = FU(43859),
      pU = FU(40429),
      nU = FU(40425),
      NU = FU(42047),
      dU = FU(43823),
      AU = FU(43775);
    let oU = null;
    async function WU() {
      return oU || (oU = async function() {
        const UU = nU.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        UU instanceof OffscreenCanvas && NU.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: uU
        } = await Promise.resolve().then((() => FU(43626)));
        if (!uU.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const tU = new uU(UU, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        nU.e.Instances.pop(), nU.e.OnEnginesDisposedObservable.add((UU => {
          tU && UU !== tU && !tU.uZ && 0 === nU.e.Instances.length && qU()
        })), tU.getCaps().parallelShaderCompile = void 0;
        const gU = new aU.d(tU),
          {
            passPixelShader: pU
          } = await FU.e(725).then((() => FU(67524))),
          dU = new aU.e({
            engine: tU,
            name: pU.name,
            fragmentShader: pU.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: UU,
          dumpEngine: {
            engine: tU,
            renderer: gU,
            wrapper: dU
          }
        }
      }()), await oU
    }
    let KU = (() => {
      var UU;
      let uU, FU = [];
      return UU = class {
        static async EncodeImageAsync(UU, uU, FU, tU, aU, pU) {
          const nU = await WU(),
            NU = nU.dumpEngine;
          NU.engine.setSize(uU, FU, !0);
          const dU = NU.engine.createRawTexture(UU, uU, FU, 5, !1, !aU, 1);
          return NU.renderer.setViewport(), NU.renderer.applyEffectWrapper(NU.wrapper), NU.wrapper.effect._bindTexture("textureSampler", dU), NU.renderer.draw(), dU.dispose(), await new Promise(((UU, uU) => {
            gU.i.ToBlob(nU.canvas, (FU => {
              FU ? UU(FU) : uU(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), tU, pU)
          }))
        }
      }, (() => {
        const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        uU = [AU.i], (0, tU.j)(UU, null, uU, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: UU => "EncodeImageAsync" in UU,
            get: UU => UU.EncodeImageAsync
          },
          metadata: aU
        }, null, FU), aU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aU
        }), (0, tU.l)(UU, FU)
      })(), UU
    })();
    const xU = KU.EncodeImageAsync;
    async function LU(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        gU = arguments.length > 5 ? arguments[5] : void 0,
        pU = arguments.length > 6 ? arguments[6] : void 0;
      const nU = await FU.readPixels(0, 0, UU, uU);
      bU(UU, uU, new Uint8Array(nU.buffer), tU, aU, gU, !0, void 0, pU)
    }
    async function eU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        aU = arguments.length > 4 ? arguments[4] : void 0,
        nU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        oU = arguments.length > 7 ? arguments[7] : void 0;
      if (FU instanceof Float32Array) {
        const UU = new Uint8Array(FU.length);
        let uU = FU.length;
        for (; uU--;) {
          const tU = FU[uU];
          UU[uU] = Math.round(255 * (0, pU.Clamp)(tU))
        }
        FU = UU
      }
      const WU = await KU.EncodeImageAsync(FU, UU, uU, tU, nU, oU);
      void 0 !== aU && gU.i.DownloadBlob(WU, aU), WU.type !== tU && NU.c.Warn(`DumpData: The requested mimeType '${tU}' is not supported. The result has mimeType '${WU.type}' instead.`);
      const xU = await WU.arrayBuffer();
      return AU ? xU : `data:${tU};base64,${(0,dU.m)(xU)}`
    }

    function bU(UU, uU, FU, tU) {
      let aU = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== aU || tU || (aU = ""), eU(UU, uU, FU, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", aU, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((UU => {
        tU && tU(UU)
      }))
    }

    function qU() {
      oU && (oU?.then((UU => {
        UU.canvas instanceof HTMLCanvasElement && UU.canvas.remove(), UU.dumpEngine && (UU.dumpEngine.engine.dispose(), UU.dumpEngine.renderer.dispose(), UU.dumpEngine.wrapper.dispose())
      })), oU = null)
    }
    const CU = {
      DumpData: bU,
      DumpDataAsync: eU,
      DumpFramebuffer: LU,
      Dispose: qU
    };
    let vU = !1;

    function iU() {
      if (vU) return;
      vU = !0;
      gU.i.DumpData = bU, gU.i.DumpDataAsync = eU, gU.i.DumpFramebuffer = LU
    }
  },
  56880: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => KU,
      e: () => xU,
      g: () => LU
    });
    var tU = FU(44262),
      aU = FU(56883),
      gU = FU(43768),
      pU = FU(56862),
      nU = FU(43795),
      NU = FU(56886),
      dU = FU(43775);
    class AU extends pU.c {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(UU, uU) {
        let FU = arguments.length > 4 ? arguments[4] : void 0;
        const tU = {
          size: "number" === typeof uU ? uU : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: FU,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...uU
        };
        super(UU, NU.h.FragmentUrl, {
          effectWrapper: "number" !== typeof uU && uU.effectWrapper ? void 0 : new NU.h(UU, FU, tU),
          ...tU
        })
      }
      static _Parse(UU, uU, FU, tU) {
        return nU.b.Parse((() => new AU(UU.name, UU.options, uU, UU.renderTargetSamplingMode, UU._engine, UU.reusable)), UU, FU, tU)
      }
    }(() => {
      var UU;
      let uU, FU = pU.c,
        tU = [];
      UU = class extends FU {
        get face() {
          return this._effectWrapper.face
        }
        set face(UU) {
          this._effectWrapper.face = UU
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(UU, uU) {
          let FU = arguments.length > 4 ? arguments[4] : void 0;
          const aU = {
            size: "number" === typeof uU ? uU : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: FU,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...uU
          };
          super(UU, NU.h.FragmentUrl, {
            effectWrapper: "number" !== typeof uU && uU.effectWrapper ? void 0 : new NU.d(UU, FU, aU),
            ...aU
          }), (0, gU.l)(this, tU)
        }
        static _Parse(uU, FU, tU, aU) {
          return nU.b.Parse((() => new UU(uU.name, uU.options, FU, uU.renderTargetSamplingMode, uU._engine, uU.reusable)), uU, tU, aU)
        }
      }, (() => {
        const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(FU[Symbol.metadata] ?? null) : void 0;
        uU = [(0, dU.K)()], (0, gU.j)(UU, null, uU, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: UU => "face" in UU,
            get: UU => UU.face
          },
          metadata: aU
        }, null, tU), aU && Object.defineProperty(UU, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: aU
        })
      })()
    })();
    var oU = FU(40429),
      WU = FU(43832);

    function KU(UU, uU, FU, tU, aU, gU, nU, NU) {
      const dU = uU.uL();
      return uU.isReady = !1, aU = aU ?? uU.samplingMode, tU = tU ?? uU.type, gU = gU ?? uU.format, nU = nU ?? uU.width, NU = NU ?? uU.height, -1 === tU && (tU = 0), new Promise((AU => {
        const oU = new pU.c("postprocess", UU, null, null, 1, null, aU, dU, !1, void 0, tU, void 0, null, !1, gU);
        oU.externalTextureSamplerBinding = !0;
        const WU = dU.createRenderTargetTexture({
          width: nU,
          height: NU
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: aU,
          type: tU,
          format: gU
        });
        oU.onEffectCreatedObservable.addOnce((UU => {
          UU.executeWhenCompiled((() => {
            oU.onApply = UU => {
              UU._bindTexture("textureSampler", uU), UU.setFloat2("scale", 1, 1)
            }, FU.postProcessManager.directRender([oU], WU, !0), dU.restoreDefaultFramebuffer(), dU._releaseTexture(uU), oU && oU.dispose(), WU._swapAndDie(uU), uU.type = tU, uU.format = 5, uU.isReady = !0, AU(uU)
          }))
        }))
      }))
    }
    async function xU(UU, uU, gU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        NU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        dU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        AU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(UU) {
        if (UU.isReady()) return;
        if (UU.loadingError) throw new Error(UU.errorObject?.message || `Texture ${UU.name} errored while loading.`);
        const uU = UU.onLoadObservable;
        if (uU) return await new Promise((UU => uU.addOnce((() => UU()))));
        const FU = UU._texture?.onLoadedObservable;
        if (FU) return await new Promise((UU => FU.addOnce((() => UU()))));
        throw new Error(`Cannot determine readiness of texture ${UU.name}.`)
      }(UU);
      const WU = UU.getInternalTexture(),
        KU = UU.is3D || !!WU?.is3D,
        {
          width: xU,
          height: LU
        } = UU.getSize(),
        eU = uU ?? xU,
        bU = gU ?? LU;
      if (dU || KU || function(UU) {
          switch (UU) {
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
        }(UU.textureFormat) || eU !== xU || bU !== LU) {
        if (UU.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${dU?"RTT":"compression"} is not supported.`);
        return await async function(UU, uU, gU, nU, NU) {
          let dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const AU = UU.vY(),
            oU = AU.uL(),
            WU = UU.getInternalTexture(),
            KU = UU.is3D || !!WU?.is3D;
          let xU;
          if (oU.isWebGPU ? KU ? await FU.e(721).then((() => FU(67500))) : UU.isCube ? await FU.e(722).then((() => FU(67506))) : await FU.e(723).then((() => FU(67512))) : KU ? await FU.e(718).then((() => FU(67486))) : UU.isCube ? await FU.e(719).then((() => FU(67489))) : await FU.e(720).then((() => FU(67495))), KU) xU = new pU.c("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: tU.h.NEAREST_NEAREST_MIPNEAREST,
            engine: oU,
            shaderLanguage: oU.isWebGPU ? 1 : 0
          });
          else if (UU.isCube) {
            const UU = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            xU = new pU.c("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: tU.h.NEAREST_NEAREST_MIPNEAREST,
              engine: oU,
              defines: UU[nU],
              shaderLanguage: oU.isWebGPU ? 1 : 0
            })
          } else xU = new pU.c("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: tU.h.NEAREST_NEAREST_MIPNEAREST,
            engine: oU,
            shaderLanguage: oU.isWebGPU ? 1 : 0
          });
          await new Promise((UU => {
            xU.onEffectCreatedObservable.addOnce((uU => {
              uU.executeWhenCompiled((() => {
                UU(0)
              }))
            }))
          }));
          const LU = new aU.d("temp", {
            width: uU,
            height: gU
          }, AU, !1);
          xU.onApply = function(uU) {
            uU.setTexture("textureSampler", UU), uU.setFloat("lod", NU), uU.setInt("gamma", UU.gammaSpace ? 1 : 0), KU && uU.setFloat("slice", dU)
          };
          try {
            if (LU.renderTarget && WU) {
              const FU = WU.samplingMode;
              0 !== NU ? UU.updateSamplingMode(tU.h.NEAREST_NEAREST_MIPNEAREST) : UU.updateSamplingMode(tU.h.NEAREST_NEAREST), AU.postProcessManager.directRender([xU], LU.renderTarget, !0), UU.updateSamplingMode(FU);
              const aU = await oU.readPixels(0, 0, uU, gU),
                pU = new Uint8Array(aU.buffer, aU.byteOffset, aU.byteLength);
              return oU.unBindFramebuffer(LU.renderTarget), pU
            }
            throw Error("Render to texture failed.")
          } finally {
            LU.dispose(), xU.dispose()
          }
        }(UU, eU, bU, nU, NU, AU)
      }
      let qU = await UU.readPixels(nU, NU);
      if (!qU) throw new Error(`Failed to read pixels from texture ${UU.name}.`);
      if (qU instanceof Float32Array) {
        const UU = new Uint8Array(qU.length);
        let uU = qU.length;
        for (; uU--;) {
          const FU = qU[uU];
          UU[uU] = Math.round(255 * (0, oU.Clamp)(FU))
        }
        qU = UU
      }
      const CU = eU * bU,
        vU = 4 * CU;
      if (qU.length !== vU) {
        const UU = 0 === CU ? 0 : qU.length / CU;
        if (1 === UU || 2 === UU || 3 === UU) {
          const uU = new Uint8Array(vU);
          for (let FU = 0, tU = 0, aU = 0; FU < CU; FU++, aU += 4) {
            const FU = qU[tU++];
            if (1 === UU) {
              uU[aU] = FU, uU[aU + 1] = FU, uU[aU + 2] = FU, uU[aU + 3] = 255;
              continue
            }
            const gU = qU[tU++];
            2 !== UU ? (uU[aU] = FU, uU[aU + 1] = gU, uU[aU + 2] = qU[tU++], uU[aU + 3] = 255) : (uU[aU] = FU, uU[aU + 1] = gU, uU[aU + 2] = 0, uU[aU + 3] = 255)
          }
          return uU
        }
      }
      return qU
    }
    const LU = {
      CreateResizedCopy: function(UU, uU, FU) {
        let gU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const pU = UU.vY(),
          nU = pU.uL(),
          NU = new aU.d("resized" + UU.name, {
            width: uU,
            height: FU
          }, pU, !UU.noMipmap, !0, UU._texture.type, !1, UU.samplingMode, !1);
        NU.wrapU = UU.wrapU, NU.wrapV = UU.wrapV, NU.uOffset = UU.uOffset, NU.vOffset = UU.vOffset, NU.uScale = UU.uScale, NU.vScale = UU.vScale, NU.uAng = UU.uAng, NU.vAng = UU.vAng, NU.wAng = UU.wAng, NU.coordinatesIndex = UU.coordinatesIndex, NU.level = UU.level, NU.anisotropicFilteringLevel = UU.anisotropicFilteringLevel, NU._texture.isReady = !1, UU.wrapU = tU.h.CLAMP_ADDRESSMODE, UU.wrapV = tU.h.CLAMP_ADDRESSMODE;
        const dU = new AU("pass", 1, null, gU ? tU.h.BILINEAR_SAMPLINGMODE : tU.h.NEAREST_SAMPLINGMODE, nU, !1, 0);
        return dU.externalTextureSamplerBinding = !0, dU.onEffectCreatedObservable.addOnce((uU => {
          uU.executeWhenCompiled((() => {
            dU.onApply = function(uU) {
              uU.setTexture("textureSampler", UU)
            };
            const uU = NU.renderTarget;
            uU && (pU.postProcessManager.directRender([dU], uU), nU.unBindFramebuffer(uU), NU.disposeFramebufferObjects(), dU.dispose(), NU.getInternalTexture().isReady = !0)
          }))
        })), NU
      },
      ApplyPostProcess: KU,
      ToHalfFloat: WU.j,
      FromHalfFloat: WU.b,
      GetTextureDataAsync: xU
    }
  },
  56862: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => xU
    });
    var tU = FU(43768),
      aU = FU(43867),
      gU = FU(40427),
      pU = FU(40401),
      nU = FU(43629),
      NU = FU(43775),
      dU = FU(43795),
      AU = FU(40440),
      oU = FU(43673),
      WU = FU(43705),
      KU = FU(56871);
    let xU = (() => {
        var UU;
        let uU, nU, oU, xU, LU, bU, qU, CU, vU, iU, sU, GU, PU, hU, EU, yU, cU = [],
          zU = [],
          JU = [],
          SU = [],
          ZU = [],
          jU = [],
          QU = [],
          rU = [],
          IU = [],
          kU = [],
          BU = [],
          MU = [],
          XU = [],
          RU = [],
          fU = [],
          lU = [],
          OU = [],
          TU = [],
          HU = [],
          mU = [],
          wU = [],
          YU = [],
          VU = [],
          DU = [],
          Uu = [],
          uu = [],
          Fu = [],
          tu = [],
          au = [];
        return UU = class {
          static get ForceGLSL() {
            return KU.e.ForceGLSL
          }
          static set ForceGLSL(UU) {
            KU.e.ForceGLSL = UU
          }
          static RegisterShaderCodeProcessing(UU, uU) {
            KU.e.RegisterShaderCodeProcessing(UU, uU)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(UU) {
            this._effectWrapper.name = UU
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(UU) {
            this._effectWrapper.alphaMode = UU
          }
          get samples() {
            return this._samples
          }
          set samples(UU) {
            this._samples = Math.min(UU, this._engine.getCaps().maxMSAASamples), this._textures.forEach((UU => {
              UU.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(UU) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), UU && (this._onActivateObserver = this.onActivateObservable.add(UU))
          }
          set onSizeChanged(UU) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(UU)
          }
          set onApply(UU) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(UU)
          }
          set onBeforeRender(UU) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(UU)
          }
          set onAfterRender(UU) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(UU)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(UU) {
            this._forcedOutputTexture = UU
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.NuU
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.lFU(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(uU, FU, nU, NU, dU, AU) {
            let oU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              WU = arguments.length > 7 ? arguments[7] : void 0,
              xU = arguments.length > 8 ? arguments[8] : void 0,
              LU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              bU = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              qU = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              CU = arguments.length > 12 ? arguments[12] : void 0,
              vU = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              iU = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              sU = arguments.length > 15 ? arguments[15] : void 0,
              GU = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, tU.l)(this, cU), null), this.uniqueId = (0, tU.l)(this, zU, void 0), this.width = ((0, tU.l)(this, JU), (0, tU.l)(this, SU, -1)), this.height = ((0, tU.l)(this, ZU), (0, tU.l)(this, jU, -1)), this.nodeMaterialSource = ((0, tU.l)(this, QU), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, tU.l)(this, rU, void 0), this.clearColor = ((0, tU.l)(this, IU), (0, tU.l)(this, kU, void 0)), this.autoClear = ((0, tU.l)(this, BU), (0, tU.l)(this, MU, !0)), this.forceAutoClearInAlphaMode = ((0, tU.l)(this, XU), (0, tU.l)(this, RU, !1)), this.alphaConstants = ((0, tU.l)(this, fU), (0, tU.l)(this, lU, void 0)), this.animations = ((0, tU.l)(this, OU), []), this.enablePixelPerfectMode = (0, tU.l)(this, TU, !1), this.forceFullscreenViewport = ((0, tU.l)(this, HU), (0, tU.l)(this, mU, !0)), this.inspectableCustomProperties = (0, tU.l)(this, wU), this.scaleMode = (0, tU.l)(this, YU, 1), this.alwaysForcePOT = ((0, tU.l)(this, VU), (0, tU.l)(this, DU, !1)), this._samples = ((0, tU.l)(this, Uu), (0, tU.l)(this, uu, 1)), this.adaptScaleToCurrentViewport = ((0, tU.l)(this, Fu), (0, tU.l)(this, tu, !1)), this.doNotSerialize = ((0, tU.l)(this, au), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new aU.g(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new pU.n(1, 1), this._texelSize = pU.n.Zero(), this.onActivateObservable = new gU.c, this.onSizeChangedObservable = new gU.c, this.onApplyObservable = new gU.c, this.onBeforeRenderObservable = new gU.c, this.onAfterRenderObservable = new gU.c, this.EY = new gU.c, eU();
            let PU, hU = 1,
              EU = null;
            if (nU && !Array.isArray(nU)) {
              const UU = nU;
              nU = UU.uniforms ?? null, NU = UU.samplers ?? null, hU = UU.size ?? 1, AU = UU.camera ?? null, oU = UU.samplingMode ?? 1, WU = UU.engine, xU = UU.reusable, LU = Array.isArray(UU.defines) ? UU.defines.join("\n") : UU.defines ?? null, bU = UU.textureType ?? 0, qU = UU.vertexUrl ?? "postprocess", CU = UU.indexParameters, vU = UU.blockCompilation ?? !1, iU = UU.textureFormat ?? 5, sU = UU.shaderLanguage ?? 0, EU = UU.uniformBuffers ?? null, GU = UU.extraInitializations, PU = UU.effectWrapper
            } else dU && (hU = "number" === typeof dU ? dU : {
              width: dU.width,
              height: dU.height
            });
            if (this._useExistingThinPostProcess = !!PU, this._effectWrapper = PU ?? new KU.e({
                name: uU,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: FU,
                engine: WU || AU?.vY().uL(),
                uniforms: nU,
                samplers: NU,
                uniformBuffers: EU,
                defines: LU,
                vertexUrl: qU,
                indexParameters: CU,
                blockCompilation: !0,
                shaderLanguage: sU,
                extraInitializations: void 0
              }), this.name = uU, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != AU ? (this.NuU = AU, this._scene = AU.vY(), AU.attachPostProcess(this), this._engine = this._scene.uL(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : WU && (this._engine = WU, this._engine.postProcesses.push(this)), this._options = hU, this.renderTargetSamplingMode = oU || 1, this._reusable = xU || !1, this._textureType = bU, this._textureFormat = iU, this._shaderLanguage = sU || 0, this._samplers = NU || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = FU, this._vertexUrl = qU, this._parameters = nU || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = EU || [], this._indexParameters = CU, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const uU = [];
              this._gatherImports(this._engine.isWebGPU && !UU.ForceGLSL, uU), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(vU, LU, GU, uU)
            }
          }
          _gatherImports() {
            let UU = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? UU.push(Promise.all([FU.e(717).then((() => FU(67464)))])) : UU.push(Promise.all([FU.e(706).then((() => FU(67296)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          uL() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(UU) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = UU, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new aU.g(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              tU = arguments.length > 3 ? arguments[3] : void 0,
              aU = arguments.length > 4 ? arguments[4] : void 0,
              gU = arguments.length > 5 ? arguments[5] : void 0,
              pU = arguments.length > 6 ? arguments[6] : void 0,
              nU = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(UU, uU, FU, tU, aU, gU, pU, nU), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(UU, uU) {
            let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let aU = 0; aU < this._textureCache.length; aU++)
              if (this._textureCache[aU].texture.width === UU.width && this._textureCache[aU].texture.height === UU.height && this._textureCache[aU].postProcessChannel === FU && this._textureCache[aU].texture._generateDepthBuffer === uU.generateDepthBuffer && this._textureCache[aU].texture.samples === uU.samples) return this._textureCache[aU].texture;
            const tU = this._engine.createRenderTargetTexture(UU, uU);
            return this._textureCache.push({
              texture: tU,
              postProcessChannel: FU,
              lastUsedRenderId: -1
            }), tU
          }
          _flushTextureCache() {
            const UU = this._renderId;
            for (let uU = this._textureCache.length - 1; uU >= 0; uU--)
              if (UU - this._textureCache[uU].lastUsedRenderId > 100) {
                let UU = !1;
                for (let FU = 0; FU < this._textures.length; FU++)
                  if (this._textures.data[FU] === this._textureCache[uU].texture) {
                    UU = !0;
                    break
                  } UU || (this._textureCache[uU].texture.dispose(), this._textureCache.splice(uU, 1))
              }
          }
          resize(UU, uU) {
            let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = UU, this.height = uU;
            let gU = null;
            if (FU)
              for (let NU = 0; NU < FU._postProcesses.length; NU++)
                if (null !== FU._postProcesses[NU]) {
                  gU = FU._postProcesses[NU];
                  break
                } const pU = {
                width: this.width,
                height: this.height
              },
              nU = {
                generateMipMaps: tU,
                generateDepthBuffer: aU || gU === this,
                generateStencilBuffer: (aU || gU === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(pU, nU, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(pU, nU, 1)), this._texelSize.lFU(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let UU;
            if (this._shareOutputWithPostProcess) UU = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) UU = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let uU;
              UU = this.inputTexture;
              for (let FU = 0; FU < this._textureCache.length; FU++)
                if (this._textureCache[FU].texture === UU) {
                  uU = this._textureCache[FU];
                  break
                } uU && (uU.lastUsedRenderId = this._renderId)
            }
            return UU
          }
          activate(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              FU = arguments.length > 2 ? arguments[2] : void 0;
            const tU = null === UU || void 0 !== UU.cameraRigMode ? UU || this.NuU : null,
              aU = tU?.vY() ?? UU,
              gU = aU.uL(),
              pU = gU.getCaps().maxTextureSize,
              nU = (uU ? uU.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              NU = (uU ? uU.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let dU = this._options.width || nU,
              AU = this._options.height || NU;
            const oU = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let KU = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const UU = gU.currentViewport;
                UU && (dU *= UU.width, AU *= UU.height)
              }(oU || this.alwaysForcePOT) && (this._options.width || (dU = gU.needPOTTextures ? (0, WU.c)(dU, pU, this.scaleMode) : dU), this._options.height || (AU = gU.needPOTTextures ? (0, WU.c)(AU, pU, this.scaleMode) : AU)), this.width === dU && this.height === AU && (KU = this._getTarget()) || this.resize(dU, AU, tU, oU, FU), this._textures.forEach((UU => {
                UU.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(UU, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return KU || (KU = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.lFU(nU / dU, NU / AU), this._engine.bindFramebuffer(KU, 0, nU, NU, this.forceFullscreenViewport)) : (this._scaleRatio.lFU(1, 1), this._engine.bindFramebuffer(KU, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(tU), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : aU.clearColor, aU._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), KU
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
            let UU;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.uL().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), UU = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", UU?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let UU = this._textureCache.length - 1; UU >= 0; UU--) this._textureCache[UU].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(UU) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = UU.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(UU) {
            let uU;
            if (UU = UU || this.NuU, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (uU = this._parentContainer.postProcesses.indexOf(this), uU > -1 && this._parentContainer.postProcesses.splice(uU, 1), this._parentContainer = null), uU = this._engine.postProcesses.indexOf(this), -1 !== uU && this._engine.postProcesses.splice(uU, 1), this.EY.notifyObservers(), UU) {
              if (UU.detachPostProcess(this), uU = UU._postProcesses.indexOf(this), 0 === uU && UU._postProcesses.length > 0) {
                const UU = this.NuU._getFirstPostProcess();
                UU && UU.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const UU = dU.b.Serialize(this),
              uU = this.getCamera() || this._scene && this._scene.activeCamera;
            return UU.customType = "BABYLON." + this.getClassName(), UU.cameraId = uU ? uU.id : null, UU.reusable = this._reusable, UU.textureType = this._textureType, UU.fragmentUrl = this._fragmentUrl, UU.parameters = this._parameters, UU.samplers = this._samplers, UU.uniformBuffers = this._uniformBuffers, UU.options = this._options, UU.defines = this._postProcessDefines, UU.textureFormat = this._textureFormat, UU.vertexUrl = this._vertexUrl, UU.indexParameters = this._indexParameters, UU
          }
          clone() {
            const uU = this.serialize();
            uU._engine = this._engine, uU.cameraId = null;
            const FU = UU.Parse(uU, this._scene, "");
            return FU ? (FU.onActivateObservable = this.onActivateObservable.clone(), FU.onSizeChangedObservable = this.onSizeChangedObservable.clone(), FU.onApplyObservable = this.onApplyObservable.clone(), FU.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), FU.onAfterRenderObservable = this.onAfterRenderObservable.clone(), FU._prePassEffectConfiguration = this._prePassEffectConfiguration, FU) : null
          }
          static Parse(UU, uU, FU) {
            const tU = (0, AU.c)(UU.customType);
            if (!tU || !tU._Parse) return null;
            const aU = uU ? uU.getCameraById(UU.cameraId) : null;
            return tU._Parse(UU, aU, uU, FU)
          }
          static _Parse(uU, FU, tU, aU) {
            return dU.b.Parse((() => new UU(uU.name, uU.fragmentUrl, uU.parameters, uU.samplers, uU.options, FU, uU.renderTargetSamplingMode, uU._engine, uU.reusable, uU.defines, uU.textureType, uU.vertexUrl, uU.indexParameters, !1, uU.textureFormat)), uU, tU, aU)
          }
        }, (() => {
          const FU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          uU = [(0, NU.K)()], nU = [(0, NU.K)()], oU = [(0, NU.K)()], xU = [(0, NU.K)()], LU = [(0, NU.K)()], bU = [(0, NU.n)()], qU = [(0, NU.K)()], CU = [(0, NU.K)()], vU = [(0, NU.K)()], iU = [(0, NU.K)()], sU = [(0, NU.K)()], GU = [(0, NU.K)()], PU = [(0, NU.K)()], hU = [(0, NU.K)()], EU = [(0, NU.K)("samples")], yU = [(0, NU.K)()], (0, tU.j)(UU, null, nU, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: UU => "name" in UU,
              get: UU => UU.name
            },
            metadata: FU
          }, null, cU), (0, tU.j)(UU, null, vU, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "alphaMode" in UU,
              get: UU => UU.alphaMode
            },
            metadata: FU
          }, null, cU), (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: UU => "uniqueId" in UU,
              get: UU => UU.uniqueId,
              set: (UU, uU) => {
                UU.uniqueId = uU
              }
            },
            metadata: FU
          }, zU, JU), (0, tU.j)(null, null, oU, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: UU => "width" in UU,
              get: UU => UU.width,
              set: (UU, uU) => {
                UU.width = uU
              }
            },
            metadata: FU
          }, SU, ZU), (0, tU.j)(null, null, xU, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: UU => "height" in UU,
              get: UU => UU.height,
              set: (UU, uU) => {
                UU.height = uU
              }
            },
            metadata: FU
          }, jU, QU), (0, tU.j)(null, null, LU, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "renderTargetSamplingMode" in UU,
              get: UU => UU.renderTargetSamplingMode,
              set: (UU, uU) => {
                UU.renderTargetSamplingMode = uU
              }
            },
            metadata: FU
          }, rU, IU), (0, tU.j)(null, null, bU, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "clearColor" in UU,
              get: UU => UU.clearColor,
              set: (UU, uU) => {
                UU.clearColor = uU
              }
            },
            metadata: FU
          }, kU, BU), (0, tU.j)(null, null, qU, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: UU => "autoClear" in UU,
              get: UU => UU.autoClear,
              set: (UU, uU) => {
                UU.autoClear = uU
              }
            },
            metadata: FU
          }, MU, XU), (0, tU.j)(null, null, CU, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "forceAutoClearInAlphaMode" in UU,
              get: UU => UU.forceAutoClearInAlphaMode,
              set: (UU, uU) => {
                UU.forceAutoClearInAlphaMode = uU
              }
            },
            metadata: FU
          }, RU, fU), (0, tU.j)(null, null, iU, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: UU => "alphaConstants" in UU,
              get: UU => UU.alphaConstants,
              set: (UU, uU) => {
                UU.alphaConstants = uU
              }
            },
            metadata: FU
          }, lU, OU), (0, tU.j)(null, null, sU, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "enablePixelPerfectMode" in UU,
              get: UU => UU.enablePixelPerfectMode,
              set: (UU, uU) => {
                UU.enablePixelPerfectMode = uU
              }
            },
            metadata: FU
          }, TU, HU), (0, tU.j)(null, null, GU, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: UU => "forceFullscreenViewport" in UU,
              get: UU => UU.forceFullscreenViewport,
              set: (UU, uU) => {
                UU.forceFullscreenViewport = uU
              }
            },
            metadata: FU
          }, mU, wU), (0, tU.j)(null, null, PU, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: UU => "scaleMode" in UU,
              get: UU => UU.scaleMode,
              set: (UU, uU) => {
                UU.scaleMode = uU
              }
            },
            metadata: FU
          }, YU, VU), (0, tU.j)(null, null, hU, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: UU => "alwaysForcePOT" in UU,
              get: UU => UU.alwaysForcePOT,
              set: (UU, uU) => {
                UU.alwaysForcePOT = uU
              }
            },
            metadata: FU
          }, DU, Uu), (0, tU.j)(null, null, EU, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: UU => "_samples" in UU,
              get: UU => UU._samples,
              set: (UU, uU) => {
                UU._samples = uU
              }
            },
            metadata: FU
          }, uu, Fu), (0, tU.j)(null, null, yU, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: UU => "adaptScaleToCurrentViewport" in UU,
              get: UU => UU.adaptScaleToCurrentViewport,
              set: (UU, uU) => {
                UU.adaptScaleToCurrentViewport = uU
              }
            },
            metadata: FU
          }, tu, au), FU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: FU
          })
        })(), UU
      })(),
      LU = !1;

    function eU() {
      LU || (LU = !0, oU.b.prototype.setTextureFromPostProcess = function(UU, uU, FU) {
        let tU = null;
        uU && (uU._forcedOutputTexture ? tU = uU._forcedOutputTexture : uU._textures.data[uU._currentRenderTextureInd] && (tU = uU._textures.data[uU._currentRenderTextureInd])), this._bindTexture(UU, tU?.texture ?? null, FU)
      }, oU.b.prototype.setTextureFromPostProcessOutput = function(UU, uU, FU) {
        this._bindTexture(UU, uU?._outputTexture?.texture ?? null, FU)
      }, nU.b.prototype.setTextureFromPostProcess = function(UU, uU) {
        this._engine.setTextureFromPostProcess(this._samplers[UU], uU, UU)
      }, nU.b.prototype.setTextureFromPostProcessOutput = function(UU, uU) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[UU], uU, UU)
      }, (0, AU.f)("BABYLON.PostProcess", xU))
    }
  },
  56886: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      h: () => gU
    });
    var tU = FU(56871),
      aU = FU(40425);
    class gU extends tU.e {
      _gatherImports(UU, uU) {
        UU ? (this._webGPUReady = !0, uU.push(Promise.all([FU.e(724).then((() => FU(67520)))]))) : uU.push(Promise.all([FU.e(725).then((() => FU(67524)))])), super._gatherImports(UU, uU)
      }
      constructor(UU) {
        let uU = arguments.length > 2 ? arguments[2] : void 0;
        const FU = {
          name: UU,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aU.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: gU.FragmentUrl,
          ...uU
        };
        FU.engine || (FU.engine = aU.e.LastCreatedEngine), super(FU)
      }
    }
    gU.FragmentUrl = "pass";
    class pU extends tU.e {
      _gatherImports(UU, uU) {
        UU ? (this._webGPUReady = !0, uU.push(Promise.all([FU.e(726).then((() => FU(67527)))]))) : uU.push(Promise.all([FU.e(727).then((() => FU(67531)))])), super._gatherImports(UU, uU)
      }
      constructor(UU) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: UU,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aU.e.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: pU.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(UU) {
        if (!(UU < 0 || UU > 5)) switch (this._face = UU, this._face) {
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
    pU.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);