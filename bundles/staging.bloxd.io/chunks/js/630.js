export const id = 630;
export const ids = [630];
export const modules = {
  54413: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => pJ
    });
    var eJ = cJ(38612),
      sJ = cJ(38579),
      nJ = cJ(42449),
      WJ = cJ(42094),
      PJ = cJ(41890),
      xJ = cJ(40256),
      FJ = cJ(42077),
      iJ = cJ(42106),
      hJ = cJ(38590),
      SJ = cJ(41849),
      RJ = cJ(42058),
      CJ = cJ(42145);
    class tJ {
      get renderList() {
        return this._renderList
      }
      set renderList(JJ) {
        this._renderList !== JJ && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), JJ && (this._unObserveRenderList = (0, hJ.i)(JJ, this._renderListHasChanged)), this._renderList = JJ)
      }
      get disableImageProcessing() {
        return this._disableImageProcessing
      }
      set disableImageProcessing(JJ) {
        JJ !== this._disableImageProcessing && (this._disableImageProcessing = JJ, this._scene.markAllMaterialsAsDirty(64))
      }
      get disableDepthPrePass() {
        return this._disableDepthPrePass
      }
      set disableDepthPrePass(JJ) {
        this._disableDepthPrePass = JJ, this._renderingManager.disableDepthPrePass = JJ
      }
      get name() {
        return this._name
      }
      set name(JJ) {
        if (this._name !== JJ) {
          if (this._name = JJ, this._sceneUBOs)
            for (let JJ = 0; JJ < this._sceneUBOs.length; ++JJ) this._sceneUBOs[JJ].name = `Scene ubo #${JJ} for ${this.name}`;
          if (this._scene)
            for (let JJ = 0; JJ < this._renderPassIds.length; ++JJ) {
              const ZJ = this._renderPassIds[JJ];
              this._engine._renderPassNames[ZJ] = `${this._name}#${JJ}`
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
      setMaterialForRendering(JJ, ZJ) {
        let cJ;
        cJ = Array.isArray(JJ) ? JJ : [JJ];
        for (let eJ = 0; eJ < cJ.length; ++eJ)
          for (let JJ = 0; JJ < this.options.numPasses; ++JJ) {
            let sJ = cJ[eJ];
            cJ[eJ].JY && (sJ = cJ[eJ].xnJ), sJ.setMaterialForRenderPass(this._renderPassIds[JJ], void 0 !== ZJ ? Array.isArray(ZJ) ? ZJ[JJ] : ZJ : void 0)
          }
      }
      _freezeActiveMeshes(JJ) {
        this._freezeActiveMeshesCancel = (0, SJ.f)((() => this._checkReadiness()), (() => {
          if (this._freezeActiveMeshesCancel = null, JJ)
            for (let JJ = 0; JJ < this._activeMeshes.length; JJ++) this._activeMeshes.data[JJ]._freeze();
          this._prepareRenderingManager(0, !0), this._isFrozen = !0
        }), ((JJ, ZJ) => {
          this._freezeActiveMeshesCancel = null, ZJ ? (xJ.b.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), JJ && xJ.b.Error(JJ)) : (xJ.b.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), JJ && (xJ.b.Error(JJ), JJ.stack && xJ.b.Error(JJ.stack)))
        }))
      }
      _unfreezeActiveMeshes() {
        this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
        for (let JJ = 0; JJ < this._activeMeshes.length; JJ++) this._activeMeshes.data[JJ]._unFreeze();
        this._isFrozen = !1
      }
      constructor(JJ, ZJ, cJ) {
        this._unObserveRenderList = null, this._renderListHasChanged = (JJ, ZJ) => {
          const cJ = this._renderList ? this._renderList.length : 0;
          if (0 === ZJ && cJ > 0 || 0 === cJ)
            for (const eJ of this._scene.meshes) eJ._markSubMeshesAsLightDirty()
        }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticles = !0, this.renderSprites = !1, this.forceLayerMaskCheck = !1, this.enableBoundingBoxRendering = !1, this.enableOutlineRendering = !0, this._disableImageProcessing = !1, this.dontSetTransformationMatrix = !1, this._disableDepthPrePass = !1, this.onBeforeRenderObservable = new eJ.e, this.onAfterRenderObservable = new eJ.e, this.onBeforeRenderingManagerRenderObservable = new eJ.e, this.onAfterRenderingManagerRenderObservable = new eJ.e, this.onInitRenderingObservable = new eJ.e, this.onFinishRenderingObservable = new eJ.e, this.onFastPathRenderObservable = new eJ.e, this._currentRefreshId = -1, this._refreshRate = 1, this._currentApplyByPostProcessSetting = !1, this._activeMeshes = new RJ.e(256), this._activeBoundingBoxes = new RJ.e(32), this._currentFrameId = -1, this._currentSceneUBOIndex = 0, this._isFrozen = !1, this._freezeActiveMeshesCancel = null, this._currentSceneCamera = null, this.name = JJ, this._scene = ZJ, this._engine = this._scene.TC(), this._useUBO = this._engine.supportsUniformBuffers, this.renderList = [], this._renderPassIds = [], this.options = {
          numPasses: 1,
          doNotChangeAspectRatio: !0,
          enableClusteredLights: !1,
          ...cJ
        }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new iJ.e(ZJ), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
          for (const JJ of this._scene.lights) JJ.getTypeID() === CJ.e.LIGHTTYPEID_CLUSTERED_CONTAINER && JJ.isSupported && JJ._updateBatches(this.activeCamera).render()
        })), this._scene.addObjectRenderer(this)
      }
      _releaseRenderPassId() {
        for (let JJ = 0; JJ < this.options.numPasses; ++JJ) this._engine.releaseRenderPassId(this._renderPassIds[JJ]);
        this._renderPassIds.length = 0
      }
      _createRenderPassId() {
        this._releaseRenderPassId();
        for (let JJ = 0; JJ < this.options.numPasses; ++JJ) this._renderPassIds[JJ] = this._engine.createRenderPassId(`${this.name}#${JJ}`)
      }
      _createSceneUBO(JJ, ZJ) {
        const cJ = this._scene.TC(),
          eJ = new FJ.c(cJ, void 0, ZJ, JJ, void 0, !1);
        return eJ.addUniform("viewProjection", 16), ZJ && eJ.addUniform("viewProjectionR", 16), eJ.addUniform("view", 16), eJ.addUniform("projection", 16), eJ.addUniform("vEyePosition", 4), eJ.addUniform("inverseProjection", 16), eJ
      }
      _getSceneUBO() {
        this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
        const JJ = this._engine._currentRenderTarget,
          ZJ = !(!JJ || !JJ.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
        if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
          const JJ = this._sceneUBOs.length;
          this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${JJ} for ${this.name}`, ZJ)), this._sceneUBOIsMultiview.push(ZJ)
        } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== ZJ && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, ZJ), this._sceneUBOIsMultiview[this._currentSceneUBOIndex] = ZJ);
        const cJ = this._sceneUBOs[this._currentSceneUBOIndex++];
        return cJ.unbindEffect(), cJ
      }
      resetRefreshCounter() {
        this._currentRefreshId = -1
      }
      get refreshRate() {
        return this._refreshRate
      }
      set refreshRate(JJ) {
        this._refreshRate = JJ, this.resetRefreshCounter()
      }
      shouldRender() {
        return !!this._engine.snapshotRendering || (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, !0) : (this._currentRefreshId++, !1))
      }
      isReadyForRendering(JJ, ZJ) {
        this.prepareRenderList(), this.initRender(JJ, ZJ);
        const cJ = this._checkReadiness();
        return this.finishRender(), cJ
      }
      prepareRenderList() {
        const JJ = this._scene;
        if (this._waitingRenderList) {
          if (!this.renderListPredicate) {
            this.renderList = [];
            for (let ZJ = 0; ZJ < this._waitingRenderList.length; ZJ++) {
              const cJ = this._waitingRenderList[ZJ],
                eJ = JJ.getMeshById(cJ);
              eJ && this.renderList.push(eJ)
            }
          }
          this._waitingRenderList = void 0
        }
        if (this.renderListPredicate) {
          this.renderList ? this.renderList.length = 0 : this.renderList = [];
          const JJ = this._scene.meshes;
          for (let ZJ = 0; ZJ < JJ.length; ZJ++) {
            const cJ = JJ[ZJ];
            this.renderListPredicate(cJ) && this.renderList.push(cJ)
          }
        }
        this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
      }
      initRender(JJ, ZJ) {
        const cJ = this.activeCamera ?? this._scene.activeCamera;
        this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers(this), cJ && (this.dontSetTransformationMatrix || this._scene.setTransformMatrix(cJ.getViewMatrix(), cJ.getProjectionMatrix(!0)), this._scene._activeCamera = cJ, this._engine.setViewport(cJ.rigParent ? cJ.rigParent.viewport : cJ.viewport, JJ, ZJ)), this._useUBO && this._scene.finalizeSceneUbo(), this._defaultRenderListPrepared = !1
      }
      finishRender() {
        const JJ = this._scene;
        this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (JJ.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), JJ._activeCamera = this._currentSceneCamera, this._currentSceneCamera && (this.activeCamera && this.activeCamera !== JJ.activeCamera && JJ.setTransformMatrix(this._currentSceneCamera.getViewMatrix(), this._currentSceneCamera.getProjectionMatrix(!0)), this._engine.setViewport(this._currentSceneCamera.viewport)), JJ.resetCachedMaterial(), this.onFinishRenderingObservable.notifyObservers(this)
      }
      render() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = this._engine.currentRenderPassId;
        this._engine.currentRenderPassId = this._renderPassIds[JJ], this.onBeforeRenderObservable.notifyObservers(JJ);
        if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(JJ);
        else {
          const ZJ = this._prepareRenderingManager(JJ),
            cJ = this._scene.getOutlineRenderer?.(),
            eJ = cJ?.enabled;
          cJ && (cJ.enabled = this.enableOutlineRendering), this.onBeforeRenderingManagerRenderObservable.notifyObservers(JJ), this._renderingManager.render(this.customRenderFunction, ZJ, this.renderParticles, this.renderSprites, this.renderDepthOnlyMeshes, this.renderOpaqueMeshes, this.renderAlphaTestMeshes, this.renderTransparentMeshes, this.customRenderTransparentSubMeshes, this.spriteManagerList), this.onAfterRenderingManagerRenderObservable.notifyObservers(JJ), cJ && (cJ.enabled = eJ)
        }
        ZJ || this.onAfterRenderObservable.notifyObservers(JJ), this._engine.currentRenderPassId = cJ
      }
      _checkReadiness() {
        const JJ = this._scene,
          ZJ = this._engine.currentRenderPassId;
        let cJ = !0;
        JJ.getViewMatrix() || JJ.updateTransformMatrix();
        const eJ = this.options.numPasses;
        for (let sJ = 0; sJ < eJ && cJ; sJ++) {
          const ZJ = this.renderList ? this.renderList : JJ.frameGraph ? JJ.meshes : JJ.getActiveMeshes().data,
            nJ = this.renderList || JJ.frameGraph ? ZJ.length : JJ.getActiveMeshes().length;
          this._engine.currentRenderPassId = this._renderPassIds[sJ], this.onBeforeRenderObservable.notifyObservers(sJ);
          let WJ = null,
            PJ = nJ;
          this.getCustomRenderList && (WJ = this.getCustomRenderList(sJ, ZJ, nJ), WJ && (PJ = WJ.length)), WJ || (WJ = ZJ), this.options.doNotChangeAspectRatio || JJ.updateTransformMatrix(!0);
          for (let JJ = 0; JJ < PJ && cJ; ++JJ) {
            const ZJ = WJ[JJ];
            if (!ZJ.isEnabled() || ZJ.isBlocked || !ZJ.isVisible || !ZJ.TE) continue;
            if (this.customIsReadyFunction) {
              if (!this.customIsReadyFunction(ZJ, this.refreshRate, !0)) {
                cJ = !1;
                continue
              }
            } else if (!ZJ.isReady(!0)) {
              cJ = !1;
              continue
            }
            let eJ = ZJ._edgesRenderer,
              sJ = ZJ.hasThinInstances;
            if (ZJ.JY) {
              const JJ = ZJ.xnJ;
              JJ.edgesShareWithInstances && JJ._edgesRenderer?.isEnabled && (eJ = JJ._edgesRenderer, sJ = !0)
            } else ZJ.PnJ && ZJ.edgesShareWithInstances && (sJ = !0);
            !this.customRenderFunction && this.renderOpaqueMeshes && eJ?.isEnabled && (eJ.isReady(sJ) || (cJ = !1))
          }
          if (this.renderParticles && JJ.particlesEnabled) {
            const ZJ = this.particleSystemList || JJ.ZH;
            for (const JJ of ZJ) JJ.isReady() || (cJ = !1)
          }
          if (this.renderSprites && JJ.spritesEnabled) {
            const ZJ = this.spriteManagerList || JJ.spriteManagers;
            if (ZJ)
              for (const eJ of ZJ) JJ.activeCamera && 0 === (eJ.layerMask & JJ.activeCamera.layerMask) || eJ.isReady && !eJ.isReady() && (cJ = !1)
          }
          this.onAfterRenderObservable.notifyObservers(sJ), eJ > 1 && (JJ.incrementRenderId(), JJ.resetCachedMaterial())
        }
        return this._engine.currentRenderPassId = ZJ, cJ
      }
      _prepareRenderingManager() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = this._scene;
        let eJ, sJ, nJ = null;
        const WJ = this.renderList ? this.renderList : cJ.frameGraph ? cJ.meshes : cJ.getActiveMeshes().data,
          PJ = this.renderList || cJ.frameGraph ? WJ.length : cJ.getActiveMeshes().length;
        if (this.getCustomRenderList && (nJ = this.getCustomRenderList(JJ, WJ, PJ)), nJ) eJ = nJ.length, sJ = this.forceLayerMaskCheck;
        else {
          if (this._defaultRenderListPrepared && !ZJ && !this._engine.isWebGPU) return WJ;
          this._defaultRenderListPrepared = !0, nJ = WJ, eJ = PJ, sJ = !this.renderList || this.forceLayerMaskCheck
        }
        const xJ = cJ.activeCamera,
          FJ = this.cameraForLOD ?? xJ,
          iJ = cJ.getBoundingBoxRenderer?.();
        if (cJ._activeMeshesFrozen && this._isFrozen) {
          if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && iJ) {
            iJ.reset();
            for (let JJ = 0; JJ < this._activeBoundingBoxes.length; JJ++) {
              const ZJ = this._activeBoundingBoxes.data[JJ];
              iJ.renderList.push(ZJ)
            }
          }
          return nJ
        }
        if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), iJ && iJ.reset(), this.renderMeshes) {
          const JJ = cJ.getRenderId(),
            ZJ = cJ.getFrameId();
          for (let WJ = 0; WJ < eJ; WJ++) {
            const eJ = nJ[WJ];
            if (eJ && !eJ.isBlocked) {
              if (this.customIsReadyFunction) {
                if (!this.customIsReadyFunction(eJ, this.refreshRate, !1)) {
                  this.resetRefreshCounter();
                  continue
                }
              } else if (!eJ.isReady(0 === this.refreshRate)) {
                this.resetRefreshCounter();
                continue
              }
              let nJ, WJ;
              if (FJ) {
                const JJ = eJ._internalAbstractMeshDataInfo._currentLOD.get(FJ);
                JJ && JJ[1] === ZJ ? nJ = JJ[0] : (nJ = cJ.customLODSelector ? cJ.customLODSelector(eJ, FJ) : eJ.getLOD(FJ), JJ ? (JJ[0] = nJ, JJ[1] = ZJ) : eJ._internalAbstractMeshDataInfo._currentLOD.set(FJ, [nJ, ZJ]))
              } else nJ = eJ;
              if (!nJ) continue;
              if (nJ !== eJ && 0 !== nJ.billboardMode && nJ.computeWorldMatrix(), nJ._preActivateForIntermediateRendering(JJ), WJ = !(!sJ || !xJ) && 0 === (eJ.layerMask & xJ.layerMask), eJ.isEnabled() && eJ.isVisible && eJ.TE && !WJ) {
                if (this._activeMeshes.push(eJ), nJ._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, nJ !== eJ && nJ._activate(JJ, !0), this.enableBoundingBoxRendering && iJ && iJ._preActiveMesh(eJ), eJ._activate(JJ, !0) && eJ.TE.length) {
                  eJ.JY ? eJ._internalAbstractMeshDataInfo._actAsRegularMesh && (nJ = eJ) : nJ._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, nJ._internalAbstractMeshDataInfo._isActiveIntermediate = !0, cJ._prepareSkeleton(nJ);
                  for (let JJ = 0; JJ < nJ.TE.length; JJ++) {
                    const ZJ = nJ.TE[JJ];
                    this.enableBoundingBoxRendering && iJ && iJ._evaluateSubMesh(eJ, ZJ), this._renderingManager.dispatch(ZJ, nJ)
                  }
                }
                eJ._postActivate()
              }
            }
          }
        }
        if (this.enableBoundingBoxRendering && iJ && ZJ)
          for (let hJ = 0; hJ < iJ.renderList.length; hJ++) {
            const JJ = iJ.renderList.data[hJ];
            this._activeBoundingBoxes.push(JJ)
          }
        if (this._scene.particlesEnabled && this.renderParticles) {
          this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
          const JJ = this.particleSystemList || cJ.ZH;
          for (let ZJ = 0; ZJ < JJ.length; ZJ++) {
            const cJ = JJ[ZJ],
              eJ = cJ.emitter;
            cJ.isStarted() && eJ && (!eJ.position || eJ.isEnabled()) && this._renderingManager.dispatchParticles(cJ)
          }
          this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
        }
        return nJ
      }
      get renderingManager() {
        return this._renderingManager
      }
      setRenderingOrder(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._renderingManager.setRenderingOrder(JJ, ZJ, cJ, eJ)
      }
      setRenderingAutoClearDepthStencil(JJ, ZJ) {
        let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._renderingManager.setRenderingAutoClearDepthStencil(JJ, ZJ, cJ, eJ), this._renderingManager._useSceneAutoClearSetup = !1
      }
      clone() {
        const JJ = new tJ(this.name, this._scene, this.options);
        return this.renderList && (JJ.renderList = this.renderList.slice(0)), JJ
      }
      dispose() {
        const JJ = this.renderList ? this.renderList : this._scene.getActiveMeshes().data,
          ZJ = this.renderList ? this.renderList.length : this._scene.getActiveMeshes().length;
        for (let cJ = 0; cJ < ZJ; cJ++) {
          const ZJ = JJ[cJ];
          ZJ && void 0 !== ZJ.getMaterialForRenderPass(this.renderPassId) && ZJ.setMaterialForRenderPass(this.renderPassId, void 0)
        }
        if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(), this.onFastPathRenderObservable.clear(), this._releaseRenderPassId(), this.renderList = null, this._sceneUBOs)
          for (const cJ of this._sceneUBOs) cJ.dispose();
        this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
      }
      _rebuild() {
        this.refreshRate === tJ.REFRESHRATE_RENDER_ONCE && (this.refreshRate = tJ.REFRESHRATE_RENDER_ONCE)
      }
      freeRenderingGroups() {
        this._renderingManager && this._renderingManager.freeRenderingGroups()
      }
    }
    tJ.REFRESHRATE_RENDER_ONCE = 0, tJ.REFRESHRATE_RENDER_ONEVERYFRAME = 1, tJ.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
    var gJ = cJ(41835);
    class pJ extends nJ.f {
      get renderListPredicate() {
        return this._objectRenderer.renderListPredicate
      }
      set renderListPredicate(JJ) {
        this._objectRenderer.renderListPredicate = JJ
      }
      get renderList() {
        return this._objectRenderer.renderList
      }
      set renderList(JJ) {
        this._objectRenderer.renderList = JJ
      }
      get particleSystemList() {
        return this._objectRenderer.particleSystemList
      }
      set particleSystemList(JJ) {
        this._objectRenderer.particleSystemList = JJ
      }
      get getCustomRenderList() {
        return this._objectRenderer.getCustomRenderList
      }
      set getCustomRenderList(JJ) {
        this._objectRenderer.getCustomRenderList = JJ
      }
      get renderParticles() {
        return this._objectRenderer.renderParticles
      }
      set renderParticles(JJ) {
        this._objectRenderer.renderParticles = JJ
      }
      get renderSprites() {
        return this._objectRenderer.renderSprites
      }
      set renderSprites(JJ) {
        this._objectRenderer.renderSprites = JJ
      }
      get enableBoundingBoxRendering() {
        return this._objectRenderer.enableBoundingBoxRendering
      }
      set enableBoundingBoxRendering(JJ) {
        this._objectRenderer.enableBoundingBoxRendering = JJ
      }
      get enableOutlineRendering() {
        return this._objectRenderer.enableOutlineRendering
      }
      set enableOutlineRendering(JJ) {
        this._objectRenderer.enableOutlineRendering = JJ
      }
      get forceLayerMaskCheck() {
        return this._objectRenderer.forceLayerMaskCheck
      }
      set forceLayerMaskCheck(JJ) {
        this._objectRenderer.forceLayerMaskCheck = JJ
      }
      get activeCamera() {
        return this._objectRenderer.activeCamera
      }
      set activeCamera(JJ) {
        this._objectRenderer.activeCamera = JJ
      }
      get cameraForLOD() {
        return this._objectRenderer.cameraForLOD
      }
      set cameraForLOD(JJ) {
        this._objectRenderer.cameraForLOD = JJ
      }
      get disableImageProcessing() {
        return this._objectRenderer.disableImageProcessing
      }
      set disableImageProcessing(JJ) {
        this._objectRenderer.disableImageProcessing = JJ
      }
      get customIsReadyFunction() {
        return this._objectRenderer.customIsReadyFunction
      }
      set customIsReadyFunction(JJ) {
        this._objectRenderer.customIsReadyFunction = JJ
      }
      get customRenderFunction() {
        return this._objectRenderer.customRenderFunction
      }
      set customRenderFunction(JJ) {
        this._objectRenderer.customRenderFunction = JJ
      }
      get postProcesses() {
        return this._postProcesses
      }
      get _prePassEnabled() {
        return !!this._prePassRenderTarget && this._prePassRenderTarget.enabled
      }
      set onAfterUnbind(JJ) {
        this._onAfterUnbindObserver && this.onAfterUnbindObservable.remove(this._onAfterUnbindObserver), this._onAfterUnbindObserver = this.onAfterUnbindObservable.add(JJ)
      }
      get onBeforeRenderObservable() {
        return this._objectRenderer.onBeforeRenderObservable
      }
      set onBeforeRender(JJ) {
        this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(JJ)
      }
      get onAfterRenderObservable() {
        return this._objectRenderer.onAfterRenderObservable
      }
      set onAfterRender(JJ) {
        this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(JJ)
      }
      set onClear(JJ) {
        this._onClearObserver && this.onClearObservable.remove(this._onClearObserver), this._onClearObserver = this.onClearObservable.add(JJ)
      }
      get _waitingRenderList() {
        return this._objectRenderer._waitingRenderList
      }
      set _waitingRenderList(JJ) {
        this._objectRenderer._waitingRenderList = JJ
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
      setMaterialForRendering(JJ, ZJ) {
        this._objectRenderer.setMaterialForRendering(JJ, ZJ)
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
      set boundingBoxSize(JJ) {
        if (this._boundingBoxSize && this._boundingBoxSize.equals(JJ)) return;
        this._boundingBoxSize = JJ;
        const ZJ = this.rM();
        ZJ && ZJ.markAllMaterialsAsDirty(1)
      }
      get boundingBoxSize() {
        return this._boundingBoxSize
      }
      get depthStencilTexture() {
        return this._renderTarget?._depthStencilTexture ?? null
      }
      constructor(JJ, ZJ, cJ) {
        let WJ, PJ, FJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          iJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          hJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          SJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          RJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : nJ.f.TRILINEAR_SAMPLINGMODE,
          CJ = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          gJ = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          pJ = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
          qJ = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 5,
          jJ = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
          IJ = arguments.length > 13 ? arguments[13] : void 0,
          wJ = arguments.length > 14 ? arguments[14] : void 0,
          LJ = arguments.length > 15 && void 0 !== arguments[15] && arguments[15],
          AJ = arguments.length > 16 && void 0 !== arguments[16] && arguments[16],
          bJ = !0,
          EJ = !1;
        if ("object" === typeof FJ) {
          const JJ = FJ;
          FJ = !!JJ.generateMipMaps, iJ = JJ.doNotChangeAspectRatio ?? !0, hJ = JJ.type ?? 0, SJ = !!JJ.isCube, RJ = JJ.samplingMode ?? nJ.f.TRILINEAR_SAMPLINGMODE, CJ = JJ.generateDepthBuffer ?? !0, gJ = !!JJ.generateStencilBuffer, pJ = !!JJ.isMulti, qJ = JJ.format ?? 5, jJ = !!JJ.delayAllocation, IJ = JJ.samples, wJ = JJ.creationFlags, LJ = !!JJ.noColorAttachment, AJ = !!JJ.useSRGBBuffer, WJ = JJ.colorAttachment, bJ = JJ.gammaSpace ?? bJ, PJ = JJ.existingObjectRenderer, EJ = !!JJ.enableClusteredLights
        }
        if (super(null, cJ, !FJ, void 0, RJ, void 0, void 0, void 0, void 0, qJ), this.ignoreCameraViewport = !1, this.onBeforeBindObservable = new eJ.e, this.onAfterUnbindObservable = new eJ.e, this.onClearObservable = new eJ.e, this.onResizeObservable = new eJ.e, this._cleared = !1, this.skipInitialClear = !1, this._samples = 1, this._canRescale = !0, this._renderTarget = null, this._dontDisposeObjectRenderer = !1, this.boundingBoxPosition = sJ.o.Zero(), this._disableEngineStages = !1, this._dumpToolsLoading = !1, !(cJ = this.rM())) return;
        const HJ = this.rM().TC();
        this._gammaSpace = bJ, this._coordinatesMode = nJ.f.PROJECTION_MODE, this.name = JJ, this.isRenderTarget = !0, this._initialSizeParameter = ZJ, this._dontDisposeObjectRenderer = !!PJ, this._processSizeParameter(ZJ), this._objectRenderer = PJ ?? new tJ(JJ, cJ, {
          numPasses: SJ ? 6 : this.getRenderLayers() || 1,
          doNotChangeAspectRatio: iJ,
          enableClusteredLights: EJ
        }), this._onBeforeRenderingManagerRenderObserver = this._objectRenderer.onBeforeRenderingManagerRenderObservable.add((() => {
          const JJ = this._scene;
          if (!this._disableEngineStages)
            for (const ZJ of JJ._beforeRenderTargetClearStage) ZJ.action(this, this._currentFaceIndex, this._currentLayer);
          if (this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(HJ) : this.skipInitialClear || HJ.clear(this.clearColor ?? JJ.clearColor, !0, !0, !0), this._doNotChangeAspectRatio || JJ.updateTransformMatrix(!0), !this._disableEngineStages)
            for (const ZJ of JJ._beforeRenderTargetDrawStage) ZJ.action(this, this._currentFaceIndex, this._currentLayer);
          HJ._debugPushGroup && HJ._debugPushGroup(`Render to ${this.name} (face #${this._currentFaceIndex} layer #${this._currentLayer})`)
        })), this._onAfterRenderingManagerRenderObserver = this._objectRenderer.onAfterRenderingManagerRenderObservable.add((() => {
          if (HJ._debugPopGroup && HJ._debugPopGroup(), !this._disableEngineStages)
            for (const ZJ of this._scene._afterRenderTargetDrawStage) ZJ.action(this, this._currentFaceIndex, this._currentLayer);
          const JJ = this._texture?.generateMipMaps ?? !1;
          if (this._texture && (this._texture.generateMipMaps = !1), this._postProcessManager ? this._postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex, this._postProcesses, this.ignoreCameraViewport) : this._currentUseCameraPostProcess && this._scene.postProcessManager._finalizeFrame(!1, this._renderTarget ?? void 0, this._currentFaceIndex), !this._disableEngineStages)
            for (const ZJ of this._scene._afterRenderTargetPostProcessStage) ZJ.action(this, this._currentFaceIndex, this._currentLayer);
          this._texture && (this._texture.generateMipMaps = JJ), this._doNotChangeAspectRatio || this._scene.updateTransformMatrix(!0), this._currentDumpForDebug && (this._dumpTools ? this._dumpTools.DumpFramebuffer(this.getRenderWidth(), this.getRenderHeight(), HJ) : xJ.b.Error("dumpTools module is still being loaded. To speed up the process import dump tools directly in your project"))
        })), this._onFastPathRenderObserver = this._objectRenderer.onFastPathRenderObservable.add((() => {
          this.onClearObservable.hasObservers() ? this.onClearObservable.notifyObservers(HJ) : this.skipInitialClear || HJ.clear(this.clearColor || this._scene.clearColor, !0, !0, !0)
        })), this._resizeObserver = HJ.onResizeObservable.add((() => {})), this._generateMipMaps = !!FJ, this._doNotChangeAspectRatio = iJ, pJ || (this._renderTargetOptions = {
          generateMipMaps: FJ,
          type: hJ,
          format: this._format ?? void 0,
          samplingMode: this.samplingMode,
          generateDepthBuffer: CJ,
          generateStencilBuffer: gJ,
          samples: IJ,
          creationFlags: wJ,
          noColorAttachment: LJ,
          useSRGBBuffer: AJ,
          colorAttachment: WJ,
          label: this.name
        }, this.samplingMode === nJ.f.NEAREST_SAMPLINGMODE && (this.wrapU = nJ.f.CLAMP_ADDRESSMODE, this.wrapV = nJ.f.CLAMP_ADDRESSMODE), jJ || (SJ ? (this._renderTarget = cJ.TC().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions), this.coordinatesMode = nJ.f.INVCUBIC_MODE, this._textureMatrix = sJ.e.Identity()) : this._renderTarget = cJ.TC().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== IJ && (this.samples = IJ)))
      }
      createDepthStencilTexture() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
          nJ = arguments.length > 5 ? arguments[5] : void 0;
        this._renderTarget?.createDepthStencilTexture(JJ, ZJ, cJ, eJ, sJ, nJ)
      }
      _processSizeParameter(JJ) {
        if (JJ.ratio) {
          this._sizeRatio = JJ.ratio;
          const ZJ = this._getEngine();
          this._size = {
            width: this._bestReflectionRenderTargetDimension(ZJ.getRenderWidth(), this._sizeRatio),
            height: this._bestReflectionRenderTargetDimension(ZJ.getRenderHeight(), this._sizeRatio)
          }
        } else this._size = JJ
      }
      get samples() {
        return this._renderTarget?.samples ?? this._samples
      }
      set samples(JJ) {
        this._renderTarget && (this._samples = this._renderTarget.setSamples(JJ))
      }
      addPostProcess(JJ) {
        if (!this._postProcessManager) {
          const JJ = this.rM();
          if (!JJ) return;
          this._postProcessManager = new WJ.c(JJ), this._postProcesses = new Array
        }
        this._postProcesses.push(JJ), this._postProcesses[0].autoClear = !1
      }
      clearPostProcesses() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._postProcesses) {
          if (JJ)
            for (const JJ of this._postProcesses) JJ.dispose();
          this._postProcesses = []
        }
      }
      removePostProcess(JJ) {
        if (!this._postProcesses) return;
        const ZJ = this._postProcesses.indexOf(JJ); - 1 !== ZJ && (this._postProcesses.splice(ZJ, 1), this._postProcesses.length > 0 && (this._postProcesses[0].autoClear = !1))
      }
      resetRefreshCounter() {
        this._objectRenderer.resetRefreshCounter()
      }
      get refreshRate() {
        return this._objectRenderer.refreshRate
      }
      set refreshRate(JJ) {
        this._objectRenderer.refreshRate = JJ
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
        const JJ = this._size.layers;
        if (JJ) return JJ;
        const ZJ = this._size.depth;
        return ZJ || 0
      }
      disableRescaling() {
        this._canRescale = !1
      }
      get canRescale() {
        return this._canRescale
      }
      scale(JJ) {
        const ZJ = Math.max(1, this.getRenderSize() * JJ);
        this.resize(ZJ)
      }
      getReflectionTextureMatrix() {
        return this.isCube ? this._textureMatrix : super.getReflectionTextureMatrix()
      }
      resize(JJ) {
        const ZJ = this.isCube;
        this._renderTarget?.dispose(), this._renderTarget = null;
        const cJ = this.rM();
        cJ && (this._processSizeParameter(JJ), this._renderTarget = ZJ ? cJ.TC().createRenderTargetCubeTexture(this.getRenderSize(), this._renderTargetOptions) : cJ.TC().createRenderTargetTexture(this._size, this._renderTargetOptions), this._texture = this._renderTarget.texture, void 0 !== this._renderTargetOptions.samples && (this.samples = this._renderTargetOptions.samples), this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this))
      }
      render() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._render(JJ, ZJ)
      }
      isReadyForRendering() {
        this._dumpToolsLoading || (this._dumpToolsLoading = !0, Promise.resolve().then((() => cJ(54424))).then((JJ => this._dumpTools = JJ))), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight());
        const JJ = this._objectRenderer._checkReadiness();
        return this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), JJ
      }
      _render() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = this.rM();
        if (!cJ) return;
        void 0 !== this.useCameraPostProcesses && (JJ = this.useCameraPostProcesses);
        const eJ = cJ.TC();
        if (eJ._debugPushGroup && eJ._debugPushGroup(`Render to ${this.name}`), this._objectRenderer.prepareRenderList(), this.onBeforeBindObservable.notifyObservers(this), this._objectRenderer.initRender(this.getRenderWidth(), this.getRenderHeight()), !this.is2DArray && !this.is3D || this.isMulti)
          if (this.isCube && !this.isMulti)
            for (let sJ = 0; sJ < 6; sJ++) this._renderToTarget(sJ, JJ, ZJ), cJ.incrementRenderId(), cJ.resetCachedMaterial();
          else this._renderToTarget(0, JJ, ZJ);
        else
          for (let sJ = 0; sJ < this.getRenderLayers(); sJ++) this._renderToTarget(0, JJ, ZJ, sJ), cJ.incrementRenderId(), cJ.resetCachedMaterial();
        this.onAfterUnbindObservable.notifyObservers(this), this._objectRenderer.finishRender(), eJ._debugPopGroup && eJ._debugPopGroup()
      }
      _bestReflectionRenderTargetDimension(JJ, ZJ) {
        const cJ = JJ * ZJ,
          eJ = (0, PJ.o)(cJ + 16384 / (128 + cJ));
        return Math.min((0, PJ.d)(JJ), eJ)
      }
      _bindFrameBuffer() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const cJ = this.rM();
        if (!cJ) return;
        const eJ = cJ.TC();
        this._renderTarget && eJ.bindFramebuffer(this._renderTarget, this.isCube ? JJ : void 0, void 0, void 0, this.ignoreCameraViewport, 0, ZJ)
      }
      _unbindFrameBuffer(JJ, ZJ) {
        this._renderTarget && JJ.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(ZJ)
        }))
      }
      _prepareFrame(JJ, ZJ, cJ, eJ) {
        this._postProcessManager ? this._prePassEnabled || this._postProcessManager._prepareFrame(this._texture, this._postProcesses) || this._bindFrameBuffer(ZJ, cJ) : eJ && JJ.postProcessManager._prepareFrame(this._texture) || this._bindFrameBuffer(ZJ, cJ)
      }
      _renderToTarget(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sJ = this.rM();
        if (!sJ) return;
        const nJ = sJ.TC();
        this._currentFaceIndex = JJ, this._currentLayer = eJ, this._currentUseCameraPostProcess = ZJ, this._currentDumpForDebug = cJ, this._prepareFrame(sJ, JJ, eJ, ZJ), this._objectRenderer.render(JJ + eJ, !0), this._unbindFrameBuffer(nJ, JJ), this._texture && this.isCube && 5 === JJ && nJ.generateMipMapsForCubemap(this._texture, !0)
      }
      setRenderingOrder(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this._objectRenderer.setRenderingOrder(JJ, ZJ, cJ, eJ)
      }
      setRenderingAutoClearDepthStencil(JJ, ZJ) {
        this._objectRenderer.setRenderingAutoClearDepthStencil(JJ, ZJ)
      }
      clone() {
        const JJ = this.getSize(),
          ZJ = new pJ(this.name, JJ, this.rM(), this._renderTargetOptions.generateMipMaps, this._doNotChangeAspectRatio, this._renderTargetOptions.type, this.isCube, this._renderTargetOptions.samplingMode, this._renderTargetOptions.generateDepthBuffer, this._renderTargetOptions.generateStencilBuffer, void 0, this._renderTargetOptions.format, void 0, this._renderTargetOptions.samples);
        return ZJ.hasAlpha = this.hasAlpha, ZJ.level = this.level, ZJ.coordinatesMode = this.coordinatesMode, this.renderList && (ZJ.renderList = this.renderList.slice(0)), ZJ
      }
      serialize() {
        if (!this.name) return null;
        const JJ = super.serialize();
        if (JJ.renderTargetSize = this.getRenderSize(), JJ.renderList = [], this.renderList)
          for (let ZJ = 0; ZJ < this.renderList.length; ZJ++) JJ.renderList.push(this.renderList[ZJ].id);
        return JJ
      }
      disposeFramebufferObjects() {
        this._renderTarget?.dispose(!0)
      }
      releaseInternalTexture() {
        this._renderTarget?.releaseTextures(), this._texture = null
      }
      dispose() {
        this.onResizeObservable.clear(), this.onClearObservable.clear(), this.onAfterUnbindObservable.clear(), this.onBeforeBindObservable.clear(), this._postProcessManager && (this._postProcessManager.dispose(), this._postProcessManager = null), this._prePassRenderTarget && this._prePassRenderTarget.dispose(), this._objectRenderer.onBeforeRenderingManagerRenderObservable.remove(this._onBeforeRenderingManagerRenderObserver), this._objectRenderer.onAfterRenderingManagerRenderObservable.remove(this._onAfterRenderingManagerRenderObserver), this._objectRenderer.onFastPathRenderObservable.remove(this._onFastPathRenderObserver), this._dontDisposeObjectRenderer || this._objectRenderer.dispose(), this.clearPostProcesses(!0), this._resizeObserver && (this.rM().TC().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null);
        const JJ = this.rM();
        if (!JJ) return;
        let ZJ = JJ.customRenderTargets.indexOf(this);
        ZJ >= 0 && JJ.customRenderTargets.splice(ZJ, 1);
        for (const cJ of JJ.cameras) ZJ = cJ.customRenderTargets.indexOf(this), ZJ >= 0 && cJ.customRenderTargets.splice(ZJ, 1);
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
    pJ.REFRESHRATE_RENDER_ONCE = tJ.REFRESHRATE_RENDER_ONCE, pJ.REFRESHRATE_RENDER_ONEVERYFRAME = tJ.REFRESHRATE_RENDER_ONEVERYFRAME, pJ.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = tJ.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
    Object.getOwnPropertyDescriptor(pJ.prototype, "noPrePassRenderer") || Object.defineProperty(pJ.prototype, "noPrePassRenderer", (0, gJ.f)("RenderTargetTexture", "noPrePassRenderer"))
  },
  54393: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      e: () => iJ
    });
    var eJ = cJ(42085),
      sJ = cJ(39584),
      nJ = cJ(38612),
      WJ = cJ(41807),
      PJ = cJ(42286);
    const xJ = {
      positions: [1, 1, -1, 1, -1, -1, 1, -1],
      indices: [0, 1, 2, 0, 2, 3]
    };
    class FJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xJ;
        this._fullscreenViewport = new sJ.b(0, 0, 1, 1);
        const cJ = ZJ.positions ?? xJ.positions,
          nJ = ZJ.indices ?? xJ.indices;
        this.engine = JJ, this._vertexBuffers = {
          [eJ.j.PositionKind]: new eJ.j(JJ, cJ, eJ.j.PositionKind, !1, !1, 2)
        }, this._indexBuffer = JJ.createIndexBuffer(nJ), this._indexBufferLength = nJ.length, this._onContextRestoredObserver = JJ.UC.add((() => {
          this._indexBuffer = JJ.createIndexBuffer(nJ);
          for (const JJ in this._vertexBuffers) {
            this._vertexBuffers[JJ]._rebuild()
          }
        }))
      }
      setViewport() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
        this.engine.setViewport(JJ)
      }
      bindBuffers(JJ) {
        this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, JJ)
      }
      applyEffectWrapper(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.engine.setState(!0), this.engine.depthCullingState.depthTest = ZJ, this.engine.stencilState.stencilTest = cJ, this.engine.enableEffect(JJ.drawWrapper), this.bindBuffers(JJ.effect), JJ.onApplyObservable.notifyObservers({})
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
      _isRenderTargetTexture(JJ) {
        return void 0 !== JJ.renderTarget
      }
      render(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!JJ.effect.isReady()) return;
        this.saveStates(), this.setViewport();
        const cJ = null === ZJ ? null : this._isRenderTargetTexture(ZJ) ? ZJ.renderTarget : ZJ;
        cJ && this.engine.bindFramebuffer(cJ), this.applyEffectWrapper(JJ), this.draw(), cJ && this.engine.unBindFramebuffer(cJ), this.restoreStates()
      }
      dispose() {
        const JJ = this._vertexBuffers[eJ.j.PositionKind];
        JJ && (JJ.dispose(), delete this._vertexBuffers[eJ.j.PositionKind]), this._indexBuffer && this.engine._releaseBuffer(this._indexBuffer), this._onContextRestoredObserver && (this.engine.UC.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null)
      }
    }
    class iJ {
      static RegisterShaderCodeProcessing(JJ, ZJ) {
        ZJ ? iJ._CustomShaderCodeProcessing[JJ ?? ""] = ZJ : delete iJ._CustomShaderCodeProcessing[JJ ?? ""]
      }
      static _GetShaderCodeProcessing(JJ) {
        return iJ._CustomShaderCodeProcessing[JJ] ?? iJ._CustomShaderCodeProcessing[""]
      }
      get name() {
        return this.options.name
      }
      set name(JJ) {
        this.options.name = JJ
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
      set effect(JJ) {
        this._drawWrapper.effect = JJ
      }
      constructor(JJ) {
        this.alphaMode = 0, this.onEffectCreatedObservable = new nJ.e(void 0, !0), this.onApplyObservable = new nJ.e, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
          ...JJ,
          name: JJ.name || "effectWrapper",
          engine: JJ.engine,
          uniforms: JJ.uniforms || JJ.uniformNames || [],
          uniformNames: void 0,
          samplers: JJ.samplers || JJ.samplerNames || [],
          samplerNames: void 0,
          attributeNames: JJ.attributeNames || ["position"],
          uniformBuffers: JJ.uniformBuffers || [],
          defines: JJ.defines || "",
          useShaderStore: JJ.useShaderStore || !1,
          vertexUrl: JJ.vertexUrl || JJ.vertexShader || "postprocess",
          vertexShader: void 0,
          fragmentShader: JJ.fragmentShader || "pass",
          indexParameters: JJ.indexParameters,
          blockCompilation: JJ.blockCompilation || !1,
          shaderLanguage: JJ.shaderLanguage || 0,
          onCompiled: JJ.onCompiled || void 0,
          extraInitializations: JJ.extraInitializations || void 0,
          extraInitializationsAsync: JJ.extraInitializationsAsync || void 0,
          useAsPostProcess: JJ.useAsPostProcess ?? !1,
          allowEmptySourceTexture: JJ.allowEmptySourceTexture ?? !1
        }, this.options.uniformNames = this.options.uniforms, this.options.samplerNames = this.options.samplers, this.options.vertexShader = this.options.vertexUrl, this.options.useAsPostProcess && (this.options.allowEmptySourceTexture || -1 !== this.options.samplers.indexOf("textureSampler") || this.options.samplers.push("textureSampler"), -1 === this.options.uniforms.indexOf("scale") && this.options.uniforms.push("scale")), JJ.vertexUrl || JJ.vertexShader ? this._shaderPath = {
          vertexSource: this.options.vertexShader
        } : (this.options.useAsPostProcess || (this.options.uniforms.push("scale"), this.onApplyObservable.add((() => {
          this.effect.setFloat2("scale", 1, 1)
        }))), this._shaderPath = {
          vertex: this.options.vertexShader
        }), this._shaderPath.fragmentSource = this.options.fragmentShader, this._shaderPath.spectorName = this.options.name, this.options.useShaderStore && (this._shaderPath.fragment = this._shaderPath.fragmentSource, this._shaderPath.vertex || (this._shaderPath.vertex = this._shaderPath.vertexSource), delete this._shaderPath.fragmentSource, delete this._shaderPath.vertexSource), this.onApplyObservable.add((() => {
          this.bind()
        })), this.options.useShaderStore || (this._onContextRestoredObserver = this.options.engine.UC.add((() => {
          this.effect._pipelineContext = null, this.effect._prepareEffect()
        }))), this._drawWrapper = new PJ.d(this.options.engine), this._webGPUReady = 1 === this.options.shaderLanguage;
        const ZJ = Array.isArray(this.options.defines) ? this.options.defines.join("\n") : this.options.defines;
        this._postConstructor(this.options.blockCompilation, ZJ, this.options.extraInitializations)
      }
      _gatherImports() {}
      _postConstructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eJ = arguments.length > 2 ? arguments[2] : void 0,
          sJ = arguments.length > 3 ? arguments[3] : void 0;
        this._importPromises.length = 0, sJ && this._importPromises.push(...sJ);
        const nJ = this.options.engine.isWebGPU && !iJ.ForceGLSL;
        this._gatherImports(nJ, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(nJ && this._webGPUReady ? cJ.e(682).then((() => cJ(65014))) : cJ.e(672).then((() => cJ(64896)))), void 0 !== eJ && eJ(nJ, this._importPromises), nJ && this._webGPUReady && (this.options.shaderLanguage = 1), JJ || this.updateEffect(ZJ)
      }
      updateEffect() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          sJ = arguments.length > 4 ? arguments[4] : void 0,
          nJ = arguments.length > 5 ? arguments[5] : void 0,
          PJ = arguments.length > 6 ? arguments[6] : void 0,
          xJ = arguments.length > 7 ? arguments[7] : void 0;
        const FJ = iJ._GetShaderCodeProcessing(this.name);
        if (FJ?.defineCustomBindings) {
          const eJ = ZJ?.slice() ?? [];
          eJ.push(...this.options.uniforms);
          const sJ = cJ?.slice() ?? [];
          sJ.push(...this.options.samplers), JJ = FJ.defineCustomBindings(this.name, JJ, eJ, sJ), ZJ = eJ, cJ = sJ
        }
        this.options.defines = JJ || "";
        const hJ = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
          await Promise.all(this._importPromises), this._shadersLoaded = !0
        };
        let SJ;
        SJ = this.options.extraInitializationsAsync ? async () => {
          await (hJ?.()), await this.options.extraInitializationsAsync()
        }: hJ, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
          vertex: PJ ?? this._shaderPath.vertex,
          fragment: xJ ?? this._shaderPath.fragment
        }, {
          attributes: this.options.attributeNames,
          uniformsNames: ZJ || this.options.uniforms,
          uniformBuffersNames: this.options.uniformBuffers,
          samplers: cJ || this.options.samplers,
          defines: null !== JJ ? JJ : "",
          fallbacks: null,
          onCompiled: sJ ?? this.options.onCompiled,
          onError: nJ ?? null,
          indexParameters: eJ || this.options.indexParameters,
          processCodeAfterIncludes: FJ?.processCodeAfterIncludes ? (JJ, ZJ) => FJ.processCodeAfterIncludes(this.name, JJ, ZJ) : null,
          processFinalCode: FJ?.processFinalCode ? (JJ, ZJ) => FJ.processFinalCode(this.name, JJ, ZJ) : null,
          shaderLanguage: this.options.shaderLanguage,
          extraInitializationsAsync: SJ
        }, this.options.engine) : this._drawWrapper.effect = new WJ.b(this._shaderPath, this.options.attributeNames, ZJ || this.options.uniforms, cJ || this.options.samplerNames, this.options.engine, JJ, void 0, sJ || this.options.onCompiled, void 0, void 0, void 0, this.options.shaderLanguage, SJ), this.onEffectCreatedObservable.notifyObservers(this._drawWrapper.effect)
      }
      bind() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.options.useAsPostProcess && !JJ && (this.options.engine.setAlphaMode(this.alphaMode), this.drawWrapper.effect.setFloat2("scale", 1, 1)), iJ._GetShaderCodeProcessing(this.name)?.bindCustomBindings?.(this.name, this._drawWrapper.effect)
      }
      dispose() {
        this._onContextRestoredObserver && (this.effect.TC().UC.remove(this._onContextRestoredObserver), this._onContextRestoredObserver = null), this.onEffectCreatedObservable.clear(), this._drawWrapper.dispose(!0)
      }
    }
    iJ.ForceGLSL = !1, iJ._CustomShaderCodeProcessing = {}
  },
  54424: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      Dispose: () => qJ,
      DumpData: () => pJ,
      DumpDataAsync: () => gJ,
      DumpFramebuffer: () => tJ,
      DumpTools: () => jJ,
      EncodeImageAsync: () => CJ,
      RegisterDumpTools: () => wJ
    });
    var eJ = cJ(41949),
      sJ = cJ(54393),
      nJ = cJ(42042),
      WJ = cJ(38615),
      PJ = cJ(38604),
      xJ = cJ(40256),
      FJ = cJ(42008),
      iJ = cJ(41952);
    let hJ = null;
    async function SJ() {
      return hJ || (hJ = async function() {
        const JJ = PJ.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
        JJ instanceof OffscreenCanvas && xJ.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
        const {
          ThinEngine: ZJ
        } = await Promise.resolve().then((() => cJ(41804)));
        if (!ZJ.IsSupported) throw new Error("DumpData: No WebGL context available. Cannot dump data.");
        const eJ = new ZJ(JJ, !1, {
          preserveDrawingBuffer: !0,
          depth: !1,
          stencil: !1,
          alpha: !0,
          premultipliedAlpha: !1,
          antialias: !1,
          failIfMajorPerformanceCaveat: !1
        });
        PJ.d.Instances.pop(), PJ.d.OnEnginesDisposedObservable.add((JJ => {
          eJ && JJ !== eJ && !eJ.uH && 0 === PJ.d.Instances.length && qJ()
        })), eJ.getCaps().parallelShaderCompile = void 0;
        const nJ = new sJ.c(eJ),
          {
            passPixelShader: WJ
          } = await cJ.e(690).then((() => cJ(65068))),
          FJ = new sJ.e({
            engine: eJ,
            name: WJ.name,
            fragmentShader: WJ.shader,
            samplerNames: ["textureSampler"]
          });
        return {
          canvas: JJ,
          dumpEngine: {
            engine: eJ,
            renderer: nJ,
            wrapper: FJ
          }
        }
      }()), await hJ
    }
    let RJ = (() => {
      var JJ;
      let ZJ, cJ = [];
      return JJ = class {
        static async EncodeImageAsync(JJ, ZJ, cJ, eJ, sJ, WJ) {
          const PJ = await SJ(),
            xJ = PJ.dumpEngine;
          xJ.engine.setSize(ZJ, cJ, !0);
          const FJ = xJ.engine.createRawTexture(JJ, ZJ, cJ, 5, !1, !sJ, 1);
          return xJ.renderer.setViewport(), xJ.renderer.applyEffectWrapper(xJ.wrapper), xJ.wrapper.effect._bindTexture("textureSampler", FJ), xJ.renderer.draw(), FJ.dispose(), await new Promise(((JJ, ZJ) => {
            nJ.h.ToBlob(PJ.canvas, (cJ => {
              cJ ? JJ(cJ) : ZJ(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
            }), eJ, WJ)
          }))
        }
      }, (() => {
        const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        ZJ = [iJ.g], (0, eJ.h)(JJ, null, ZJ, {
          kind: "method",
          name: "EncodeImageAsync",
          static: !0,
          private: !1,
          access: {
            has: JJ => "EncodeImageAsync" in JJ,
            get: JJ => JJ.EncodeImageAsync
          },
          metadata: sJ
        }, null, cJ), sJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sJ
        }), (0, eJ.i)(JJ, cJ)
      })(), JJ
    })();
    const CJ = RJ.EncodeImageAsync;
    async function tJ(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
        nJ = arguments.length > 5 ? arguments[5] : void 0,
        WJ = arguments.length > 6 ? arguments[6] : void 0;
      const PJ = await cJ.readPixels(0, 0, JJ, ZJ);
      pJ(JJ, ZJ, new Uint8Array(PJ.buffer), eJ, sJ, nJ, !0, void 0, WJ)
    }
    async function gJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
        sJ = arguments.length > 4 ? arguments[4] : void 0,
        PJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        iJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        hJ = arguments.length > 7 ? arguments[7] : void 0;
      if (cJ instanceof Float32Array) {
        const JJ = new Uint8Array(cJ.length);
        let ZJ = cJ.length;
        for (; ZJ--;) {
          const eJ = cJ[ZJ];
          JJ[ZJ] = Math.round(255 * (0, WJ.Clamp)(eJ))
        }
        cJ = JJ
      }
      const SJ = await RJ.EncodeImageAsync(cJ, JJ, ZJ, eJ, PJ, hJ);
      void 0 !== sJ && nJ.h.DownloadBlob(SJ, sJ), SJ.type !== eJ && xJ.b.Warn(`DumpData: The requested mimeType '${eJ}' is not supported. The result has mimeType '${SJ.type}' instead.`);
      const CJ = await SJ.arrayBuffer();
      return iJ ? CJ : `data:${eJ};base64,${(0,FJ.k)(CJ)}`
    }

    function pJ(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 5 ? arguments[5] : void 0;
      void 0 !== sJ || eJ || (sJ = ""), gJ(JJ, ZJ, cJ, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", sJ, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.length > 8 ? arguments[8] : void 0).then((JJ => {
        eJ && eJ(JJ)
      }))
    }

    function qJ() {
      hJ && (hJ?.then((JJ => {
        JJ.canvas instanceof HTMLCanvasElement && JJ.canvas.remove(), JJ.dumpEngine && (JJ.dumpEngine.engine.dispose(), JJ.dumpEngine.renderer.dispose(), JJ.dumpEngine.wrapper.dispose())
      })), hJ = null)
    }
    const jJ = {
      DumpData: pJ,
      DumpDataAsync: gJ,
      DumpFramebuffer: tJ,
      Dispose: qJ
    };
    let IJ = !1;

    function wJ() {
      if (IJ) return;
      IJ = !0;
      nJ.h.DumpData = pJ, nJ.h.DumpDataAsync = gJ, nJ.h.DumpFramebuffer = tJ
    }
  },
  54407: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => RJ,
      f: () => CJ,
      i: () => tJ
    });
    var eJ = cJ(42449),
      sJ = cJ(54413),
      nJ = cJ(41949),
      WJ = cJ(54390),
      PJ = cJ(41968),
      xJ = cJ(54416),
      FJ = cJ(41952);
    class iJ extends WJ.d {
      getClassName() {
        return "PassPostProcess"
      }
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 4 ? arguments[4] : void 0;
        const eJ = {
          size: "number" === typeof ZJ ? ZJ : void 0,
          camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          samplingMode: arguments.length > 3 ? arguments[3] : void 0,
          engine: cJ,
          reusable: arguments.length > 5 ? arguments[5] : void 0,
          textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
          blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          ...ZJ
        };
        super(JJ, xJ.f.FragmentUrl, {
          effectWrapper: "number" !== typeof ZJ && ZJ.effectWrapper ? void 0 : new xJ.f(JJ, cJ, eJ),
          ...eJ
        })
      }
      static _Parse(JJ, ZJ, cJ, eJ) {
        return PJ.e.Parse((() => new iJ(JJ.name, JJ.options, ZJ, JJ.renderTargetSamplingMode, JJ._engine, JJ.reusable)), JJ, cJ, eJ)
      }
    }(() => {
      var JJ;
      let ZJ, cJ = WJ.d,
        eJ = [];
      JJ = class extends cJ {
        get face() {
          return this._effectWrapper.face
        }
        set face(JJ) {
          this._effectWrapper.face = JJ
        }
        getClassName() {
          return "PassCubePostProcess"
        }
        constructor(JJ, ZJ) {
          let cJ = arguments.length > 4 ? arguments[4] : void 0;
          const sJ = {
            size: "number" === typeof ZJ ? ZJ : void 0,
            camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            samplingMode: arguments.length > 3 ? arguments[3] : void 0,
            engine: cJ,
            reusable: arguments.length > 5 ? arguments[5] : void 0,
            textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
            blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
            ...ZJ
          };
          super(JJ, xJ.f.FragmentUrl, {
            effectWrapper: "number" !== typeof ZJ && ZJ.effectWrapper ? void 0 : new xJ.b(JJ, cJ, sJ),
            ...sJ
          }), (0, nJ.i)(this, eJ)
        }
        static _Parse(ZJ, cJ, eJ, sJ) {
          return PJ.e.Parse((() => new JJ(ZJ.name, ZJ.options, cJ, ZJ.renderTargetSamplingMode, ZJ._engine, ZJ.reusable)), ZJ, eJ, sJ)
        }
      }, (() => {
        const sJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(cJ[Symbol.metadata] ?? null) : void 0;
        ZJ = [(0, FJ.I)()], (0, nJ.h)(JJ, null, ZJ, {
          kind: "getter",
          name: "face",
          static: !1,
          private: !1,
          access: {
            has: JJ => "face" in JJ,
            get: JJ => JJ.face
          },
          metadata: sJ
        }, null, eJ), sJ && Object.defineProperty(JJ, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: sJ
        })
      })()
    })();
    var hJ = cJ(38615),
      SJ = cJ(42016);

    function RJ(JJ, ZJ, cJ, eJ, sJ, nJ, PJ, xJ) {
      const FJ = ZJ.TC();
      return ZJ.isReady = !1, sJ = sJ ?? ZJ.samplingMode, eJ = eJ ?? ZJ.type, nJ = nJ ?? ZJ.format, PJ = PJ ?? ZJ.width, xJ = xJ ?? ZJ.height, -1 === eJ && (eJ = 0), new Promise((iJ => {
        const hJ = new WJ.d("postprocess", JJ, null, null, 1, null, sJ, FJ, !1, void 0, eJ, void 0, null, !1, nJ);
        hJ.externalTextureSamplerBinding = !0;
        const SJ = FJ.createRenderTargetTexture({
          width: PJ,
          height: xJ
        }, {
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          generateStencilBuffer: !1,
          samplingMode: sJ,
          type: eJ,
          format: nJ
        });
        hJ.onEffectCreatedObservable.addOnce((JJ => {
          JJ.executeWhenCompiled((() => {
            hJ.onApply = JJ => {
              JJ._bindTexture("textureSampler", ZJ), JJ.setFloat2("scale", 1, 1)
            }, cJ.postProcessManager.directRender([hJ], SJ, !0), FJ.restoreDefaultFramebuffer(), FJ._releaseTexture(ZJ), hJ && hJ.dispose(), SJ._swapAndDie(ZJ), ZJ.type = eJ, ZJ.format = 5, ZJ.isReady = !0, iJ(ZJ)
          }))
        }))
      }))
    }
    async function CJ(JJ, ZJ, nJ) {
      let PJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        xJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        FJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        iJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
      await async function(JJ) {
        if (JJ.isReady()) return;
        if (JJ.loadingError) throw new Error(JJ.errorObject?.message || `Texture ${JJ.name} errored while loading.`);
        const ZJ = JJ.onLoadObservable;
        if (ZJ) return await new Promise((JJ => ZJ.addOnce((() => JJ()))));
        const cJ = JJ._texture?.onLoadedObservable;
        if (cJ) return await new Promise((JJ => cJ.addOnce((() => JJ()))));
        throw new Error(`Cannot determine readiness of texture ${JJ.name}.`)
      }(JJ);
      const SJ = JJ.getInternalTexture(),
        RJ = JJ.is3D || !!SJ?.is3D,
        {
          width: CJ,
          height: tJ
        } = JJ.getSize(),
        gJ = ZJ ?? CJ,
        pJ = nJ ?? tJ;
      if (FJ || RJ || function(JJ) {
          switch (JJ) {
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
        }(JJ.textureFormat) || gJ !== CJ || pJ !== tJ) {
        if (JJ.is2DArray) throw new Error(`Reading pixels from 2D array textures with ${FJ?"RTT":"compression"} is not supported.`);
        return await async function(JJ, ZJ, nJ, PJ, xJ) {
          let FJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          const iJ = JJ.rM(),
            hJ = iJ.TC(),
            SJ = JJ.getInternalTexture(),
            RJ = JJ.is3D || !!SJ?.is3D;
          let CJ;
          if (hJ.isWebGPU ? RJ ? await cJ.e(686).then((() => cJ(65040))) : JJ.isCube ? await cJ.e(687).then((() => cJ(65047))) : await cJ.e(688).then((() => cJ(65052))) : RJ ? await cJ.e(683).then((() => cJ(65026))) : JJ.isCube ? await cJ.e(684).then((() => cJ(65028))) : await cJ.e(685).then((() => cJ(65031))), RJ) CJ = new WJ.d("lod3D", "lod3D", {
            uniforms: ["lod", "gamma", "slice"],
            samplingMode: eJ.f.NEAREST_NEAREST_MIPNEAREST,
            engine: hJ,
            shaderLanguage: hJ.isWebGPU ? 1 : 0
          });
          else if (JJ.isCube) {
            const JJ = ["#define POSITIVEX", "#define NEGATIVEX", "#define POSITIVEY", "#define NEGATIVEY", "#define POSITIVEZ", "#define NEGATIVEZ"];
            CJ = new WJ.d("lodCube", "lodCube", {
              uniforms: ["lod", "gamma"],
              samplingMode: eJ.f.NEAREST_NEAREST_MIPNEAREST,
              engine: hJ,
              defines: JJ[PJ],
              shaderLanguage: hJ.isWebGPU ? 1 : 0
            })
          } else CJ = new WJ.d("lod", "lod", {
            uniforms: ["lod", "gamma"],
            samplingMode: eJ.f.NEAREST_NEAREST_MIPNEAREST,
            engine: hJ,
            shaderLanguage: hJ.isWebGPU ? 1 : 0
          });
          await new Promise((JJ => {
            CJ.onEffectCreatedObservable.addOnce((ZJ => {
              ZJ.executeWhenCompiled((() => {
                JJ(0)
              }))
            }))
          }));
          const tJ = new sJ.d("temp", {
            width: ZJ,
            height: nJ
          }, iJ, !1);
          CJ.onApply = function(ZJ) {
            ZJ.setTexture("textureSampler", JJ), ZJ.setFloat("lod", xJ), ZJ.setInt("gamma", JJ.gammaSpace ? 1 : 0), RJ && ZJ.setFloat("slice", FJ)
          };
          try {
            if (tJ.renderTarget && SJ) {
              const cJ = SJ.samplingMode;
              0 !== xJ ? JJ.updateSamplingMode(eJ.f.NEAREST_NEAREST_MIPNEAREST) : JJ.updateSamplingMode(eJ.f.NEAREST_NEAREST), iJ.postProcessManager.directRender([CJ], tJ.renderTarget, !0), JJ.updateSamplingMode(cJ);
              const sJ = await hJ.readPixels(0, 0, ZJ, nJ),
                WJ = new Uint8Array(sJ.buffer, sJ.byteOffset, sJ.byteLength);
              return hJ.unBindFramebuffer(tJ.renderTarget), WJ
            }
            throw Error("Render to texture failed.")
          } finally {
            tJ.dispose(), CJ.dispose()
          }
        }(JJ, gJ, pJ, PJ, xJ, iJ)
      }
      let qJ = await JJ.readPixels(PJ, xJ);
      if (!qJ) throw new Error(`Failed to read pixels from texture ${JJ.name}.`);
      if (qJ instanceof Float32Array) {
        const JJ = new Uint8Array(qJ.length);
        let ZJ = qJ.length;
        for (; ZJ--;) {
          const cJ = qJ[ZJ];
          JJ[ZJ] = Math.round(255 * (0, hJ.Clamp)(cJ))
        }
        qJ = JJ
      }
      const jJ = gJ * pJ,
        IJ = 4 * jJ;
      if (qJ.length !== IJ) {
        const JJ = 0 === jJ ? 0 : qJ.length / jJ;
        if (1 === JJ || 2 === JJ || 3 === JJ) {
          const ZJ = new Uint8Array(IJ);
          for (let cJ = 0, eJ = 0, sJ = 0; cJ < jJ; cJ++, sJ += 4) {
            const cJ = qJ[eJ++];
            if (1 === JJ) {
              ZJ[sJ] = cJ, ZJ[sJ + 1] = cJ, ZJ[sJ + 2] = cJ, ZJ[sJ + 3] = 255;
              continue
            }
            const nJ = qJ[eJ++];
            2 !== JJ ? (ZJ[sJ] = cJ, ZJ[sJ + 1] = nJ, ZJ[sJ + 2] = qJ[eJ++], ZJ[sJ + 3] = 255) : (ZJ[sJ] = cJ, ZJ[sJ + 1] = nJ, ZJ[sJ + 2] = 0, ZJ[sJ + 3] = 255)
          }
          return ZJ
        }
      }
      return qJ
    }
    const tJ = {
      CreateResizedCopy: function(JJ, ZJ, cJ) {
        let nJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const WJ = JJ.rM(),
          PJ = WJ.TC(),
          xJ = new sJ.d("resized" + JJ.name, {
            width: ZJ,
            height: cJ
          }, WJ, !JJ.noMipmap, !0, JJ._texture.type, !1, JJ.samplingMode, !1);
        xJ.wrapU = JJ.wrapU, xJ.wrapV = JJ.wrapV, xJ.uOffset = JJ.uOffset, xJ.vOffset = JJ.vOffset, xJ.uScale = JJ.uScale, xJ.vScale = JJ.vScale, xJ.uAng = JJ.uAng, xJ.vAng = JJ.vAng, xJ.wAng = JJ.wAng, xJ.coordinatesIndex = JJ.coordinatesIndex, xJ.level = JJ.level, xJ.anisotropicFilteringLevel = JJ.anisotropicFilteringLevel, xJ._texture.isReady = !1, JJ.wrapU = eJ.f.CLAMP_ADDRESSMODE, JJ.wrapV = eJ.f.CLAMP_ADDRESSMODE;
        const FJ = new iJ("pass", 1, null, nJ ? eJ.f.BILINEAR_SAMPLINGMODE : eJ.f.NEAREST_SAMPLINGMODE, PJ, !1, 0);
        return FJ.externalTextureSamplerBinding = !0, FJ.onEffectCreatedObservable.addOnce((ZJ => {
          ZJ.executeWhenCompiled((() => {
            FJ.onApply = function(ZJ) {
              ZJ.setTexture("textureSampler", JJ)
            };
            const ZJ = xJ.renderTarget;
            ZJ && (WJ.postProcessManager.directRender([FJ], ZJ), PJ.unBindFramebuffer(ZJ), xJ.disposeFramebufferObjects(), FJ.dispose(), xJ.getInternalTexture().isReady = !0)
          }))
        })), xJ
      },
      ApplyPostProcess: RJ,
      ToHalfFloat: SJ.i,
      FromHalfFloat: SJ.e,
      GetTextureDataAsync: CJ
    }
  },
  54390: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => CJ
    });
    var eJ = cJ(41949),
      sJ = cJ(42058),
      nJ = cJ(38612),
      WJ = cJ(38579),
      PJ = cJ(41807),
      xJ = cJ(41952),
      FJ = cJ(41968),
      iJ = cJ(38627),
      hJ = cJ(41858),
      SJ = cJ(41890),
      RJ = cJ(54393);
    let CJ = (() => {
        var JJ;
        let ZJ, PJ, hJ, CJ, tJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ, HJ, aJ, vJ = [],
          zJ = [],
          QJ = [],
          VJ = [],
          GJ = [],
          kJ = [],
          dJ = [],
          MJ = [],
          YJ = [],
          uJ = [],
          OJ = [],
          KJ = [],
          lJ = [],
          NJ = [],
          yJ = [],
          DJ = [],
          BJ = [],
          rJ = [],
          mJ = [],
          fJ = [],
          XJ = [],
          UJ = [],
          TJ = [],
          oJ = [],
          JZ = [],
          ZZ = [],
          cZ = [],
          eZ = [],
          sZ = [];
        return JJ = class {
          static get ForceGLSL() {
            return RJ.e.ForceGLSL
          }
          static set ForceGLSL(JJ) {
            RJ.e.ForceGLSL = JJ
          }
          static RegisterShaderCodeProcessing(JJ, ZJ) {
            RJ.e.RegisterShaderCodeProcessing(JJ, ZJ)
          }
          get name() {
            return this._effectWrapper.name
          }
          set name(JJ) {
            this._effectWrapper.name = JJ
          }
          get alphaMode() {
            return this._effectWrapper.alphaMode
          }
          set alphaMode(JJ) {
            this._effectWrapper.alphaMode = JJ
          }
          get samples() {
            return this._samples
          }
          set samples(JJ) {
            this._samples = Math.min(JJ, this._engine.getCaps().maxMSAASamples), this._textures.forEach((JJ => {
              JJ.setSamples(this._samples)
            }))
          }
          get shaderLanguage() {
            return this._shaderLanguage
          }
          getEffectName() {
            return this._fragmentUrl
          }
          set onActivate(JJ) {
            this._onActivateObserver && this.onActivateObservable.remove(this._onActivateObserver), JJ && (this._onActivateObserver = this.onActivateObservable.add(JJ))
          }
          set onSizeChanged(JJ) {
            this._onSizeChangedObserver && this.onSizeChangedObservable.remove(this._onSizeChangedObserver), this._onSizeChangedObserver = this.onSizeChangedObservable.add(JJ)
          }
          set onApply(JJ) {
            this._onApplyObserver && this.onApplyObservable.remove(this._onApplyObserver), this._onApplyObserver = this.onApplyObservable.add(JJ)
          }
          set onBeforeRender(JJ) {
            this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(JJ)
          }
          set onAfterRender(JJ) {
            this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), this._onAfterRenderObserver = this.onAfterRenderObservable.add(JJ)
          }
          get inputTexture() {
            return this._textures.data[this._currentRenderTextureInd]
          }
          set inputTexture(JJ) {
            this._forcedOutputTexture = JJ
          }
          restoreDefaultInputTexture() {
            this._forcedOutputTexture && (this._forcedOutputTexture = null, this.markTextureDirty())
          }
          getCamera() {
            return this.B3
          }
          get texelSize() {
            return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.texelSize : (this._forcedOutputTexture && this._texelSize.VJJ(1 / this._forcedOutputTexture.width, 1 / this._forcedOutputTexture.height), this._texelSize)
          }
          constructor(ZJ, cJ, PJ, xJ, FJ, iJ) {
            let hJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
              SJ = arguments.length > 7 ? arguments[7] : void 0,
              CJ = arguments.length > 8 ? arguments[8] : void 0,
              tJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              pJ = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
              qJ = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "postprocess",
              jJ = arguments.length > 12 ? arguments[12] : void 0,
              IJ = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
              wJ = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 5,
              LJ = arguments.length > 15 ? arguments[15] : void 0,
              AJ = arguments.length > 16 ? arguments[16] : void 0;
            this._parentContainer = ((0, eJ.i)(this, vJ), null), this.uniqueId = (0, eJ.i)(this, zJ, void 0), this.width = ((0, eJ.i)(this, QJ), (0, eJ.i)(this, VJ, -1)), this.height = ((0, eJ.i)(this, GJ), (0, eJ.i)(this, kJ, -1)), this.nodeMaterialSource = ((0, eJ.i)(this, dJ), null), this._outputTexture = null, this.renderTargetSamplingMode = (0, eJ.i)(this, MJ, void 0), this.clearColor = ((0, eJ.i)(this, YJ), (0, eJ.i)(this, uJ, void 0)), this.autoClear = ((0, eJ.i)(this, OJ), (0, eJ.i)(this, KJ, !0)), this.forceAutoClearInAlphaMode = ((0, eJ.i)(this, lJ), (0, eJ.i)(this, NJ, !1)), this.alphaConstants = ((0, eJ.i)(this, yJ), (0, eJ.i)(this, DJ, void 0)), this.animations = ((0, eJ.i)(this, BJ), []), this.enablePixelPerfectMode = (0, eJ.i)(this, rJ, !1), this.forceFullscreenViewport = ((0, eJ.i)(this, mJ), (0, eJ.i)(this, fJ, !0)), this.inspectableCustomProperties = (0, eJ.i)(this, XJ), this.scaleMode = (0, eJ.i)(this, UJ, 1), this.alwaysForcePOT = ((0, eJ.i)(this, TJ), (0, eJ.i)(this, oJ, !1)), this._samples = ((0, eJ.i)(this, JZ), (0, eJ.i)(this, ZZ, 1)), this.adaptScaleToCurrentViewport = ((0, eJ.i)(this, cZ), (0, eJ.i)(this, eZ, !1)), this.doNotSerialize = ((0, eJ.i)(this, sZ), !1), this._webGPUReady = !1, this._reusable = !1, this._renderId = 0, this.externalTextureSamplerBinding = !1, this._textures = new sJ.e(2), this._textureCache = [], this._currentRenderTextureInd = 0, this._scaleRatio = new WJ.n(1, 1), this._texelSize = WJ.n.Zero(), this.onActivateObservable = new nJ.e, this.onSizeChangedObservable = new nJ.e, this.onApplyObservable = new nJ.e, this.onBeforeRenderObservable = new nJ.e, this.onAfterRenderObservable = new nJ.e, this.XM = new nJ.e, gJ();
            let bJ, EJ = 1,
              HJ = null;
            if (PJ && !Array.isArray(PJ)) {
              const JJ = PJ;
              PJ = JJ.uniforms ?? null, xJ = JJ.samplers ?? null, EJ = JJ.size ?? 1, iJ = JJ.camera ?? null, hJ = JJ.samplingMode ?? 1, SJ = JJ.engine, CJ = JJ.reusable, tJ = Array.isArray(JJ.defines) ? JJ.defines.join("\n") : JJ.defines ?? null, pJ = JJ.textureType ?? 0, qJ = JJ.vertexUrl ?? "postprocess", jJ = JJ.indexParameters, IJ = JJ.blockCompilation ?? !1, wJ = JJ.textureFormat ?? 5, LJ = JJ.shaderLanguage ?? 0, HJ = JJ.uniformBuffers ?? null, AJ = JJ.extraInitializations, bJ = JJ.effectWrapper
            } else FJ && (EJ = "number" === typeof FJ ? FJ : {
              width: FJ.width,
              height: FJ.height
            });
            if (this._useExistingThinPostProcess = !!bJ, this._effectWrapper = bJ ?? new RJ.e({
                name: ZJ,
                useShaderStore: !0,
                useAsPostProcess: !0,
                fragmentShader: cJ,
                engine: SJ || iJ?.rM().TC(),
                uniforms: PJ,
                samplers: xJ,
                uniformBuffers: HJ,
                defines: tJ,
                vertexUrl: qJ,
                indexParameters: jJ,
                blockCompilation: !0,
                shaderLanguage: LJ,
                extraInitializations: void 0
              }), this.name = ZJ, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != iJ ? (this.B3 = iJ, this._scene = iJ.rM(), iJ.attachPostProcess(this), this._engine = this._scene.TC(), this._scene.addPostProcess(this), this.uniqueId = this._scene.getUniqueId()) : SJ && (this._engine = SJ, this._engine.postProcesses.push(this)), this._options = EJ, this.renderTargetSamplingMode = hJ || 1, this._reusable = CJ || !1, this._textureType = pJ, this._textureFormat = wJ, this._shaderLanguage = LJ || 0, this._samplers = xJ || [], -1 === this._samplers.indexOf("textureSampler") && this._samplers.push("textureSampler"), this._fragmentUrl = cJ, this._vertexUrl = qJ, this._parameters = PJ || [], -1 === this._parameters.indexOf("scale") && this._parameters.push("scale"), this._uniformBuffers = HJ || [], this._indexParameters = jJ, !this._useExistingThinPostProcess) {
              this._webGPUReady = 1 === this._shaderLanguage;
              const ZJ = [];
              this._gatherImports(this._engine.isWebGPU && !JJ.ForceGLSL, ZJ), this._effectWrapper._webGPUReady = this._webGPUReady, this._effectWrapper._postConstructor(IJ, tJ, AJ, ZJ)
            }
          }
          _gatherImports() {
            let JJ = arguments.length > 1 ? arguments[1] : void 0;
            arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? JJ.push(Promise.all([cJ.e(682).then((() => cJ(65014)))])) : JJ.push(Promise.all([cJ.e(672).then((() => cJ(64896)))]))
          }
          getClassName() {
            return "PostProcess"
          }
          TC() {
            return this._engine
          }
          getEffect() {
            return this._effectWrapper.drawWrapper.effect
          }
          shareOutputWith(JJ) {
            return this._disposeTextures(), this._shareOutputWithPostProcess = JJ, this
          }
          useOwnOutput() {
            0 == this._textures.length && (this._textures = new sJ.e(2)), this._shareOutputWithPostProcess = null
          }
          updateEffect() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              eJ = arguments.length > 3 ? arguments[3] : void 0,
              sJ = arguments.length > 4 ? arguments[4] : void 0,
              nJ = arguments.length > 5 ? arguments[5] : void 0,
              WJ = arguments.length > 6 ? arguments[6] : void 0,
              PJ = arguments.length > 7 ? arguments[7] : void 0;
            this._effectWrapper.updateEffect(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ), this._postProcessDefines = Array.isArray(this._effectWrapper.options.defines) ? this._effectWrapper.options.defines.join("\n") : this._effectWrapper.options.defines
          }
          isReusable() {
            return this._reusable
          }
          markTextureDirty() {
            this.width = -1
          }
          _createRenderTargetTexture(JJ, ZJ) {
            let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            for (let sJ = 0; sJ < this._textureCache.length; sJ++)
              if (this._textureCache[sJ].texture.width === JJ.width && this._textureCache[sJ].texture.height === JJ.height && this._textureCache[sJ].postProcessChannel === cJ && this._textureCache[sJ].texture._generateDepthBuffer === ZJ.generateDepthBuffer && this._textureCache[sJ].texture.samples === ZJ.samples) return this._textureCache[sJ].texture;
            const eJ = this._engine.createRenderTargetTexture(JJ, ZJ);
            return this._textureCache.push({
              texture: eJ,
              postProcessChannel: cJ,
              lastUsedRenderId: -1
            }), eJ
          }
          _flushTextureCache() {
            const JJ = this._renderId;
            for (let ZJ = this._textureCache.length - 1; ZJ >= 0; ZJ--)
              if (JJ - this._textureCache[ZJ].lastUsedRenderId > 100) {
                let JJ = !1;
                for (let cJ = 0; cJ < this._textures.length; cJ++)
                  if (this._textures.data[cJ] === this._textureCache[ZJ].texture) {
                    JJ = !0;
                    break
                  } JJ || (this._textureCache[ZJ].texture.dispose(), this._textureCache.splice(ZJ, 1))
              }
          }
          resize(JJ, ZJ) {
            let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this._textures.length > 0 && this._textures.reset(), this.width = JJ, this.height = ZJ;
            let nJ = null;
            if (cJ)
              for (let xJ = 0; xJ < cJ._postProcesses.length; xJ++)
                if (null !== cJ._postProcesses[xJ]) {
                  nJ = cJ._postProcesses[xJ];
                  break
                } const WJ = {
                width: this.width,
                height: this.height
              },
              PJ = {
                generateMipMaps: eJ,
                generateDepthBuffer: sJ || nJ === this,
                generateStencilBuffer: (sJ || nJ === this) && this._engine.isStencilEnable,
                samplingMode: this.renderTargetSamplingMode,
                type: this._textureType,
                format: this._textureFormat,
                samples: this._samples,
                label: "PostProcessRTT-" + this.name
              };
            this._textures.push(this._createRenderTargetTexture(WJ, PJ, 0)), this._reusable && this._textures.push(this._createRenderTargetTexture(WJ, PJ, 1)), this._texelSize.VJJ(1 / this.width, 1 / this.height), this.onSizeChangedObservable.notifyObservers(this)
          }
          _getTarget() {
            let JJ;
            if (this._shareOutputWithPostProcess) JJ = this._shareOutputWithPostProcess.inputTexture;
            else if (this._forcedOutputTexture) JJ = this._forcedOutputTexture, this.width = this._forcedOutputTexture.width, this.height = this._forcedOutputTexture.height;
            else {
              let ZJ;
              JJ = this.inputTexture;
              for (let cJ = 0; cJ < this._textureCache.length; cJ++)
                if (this._textureCache[cJ].texture === JJ) {
                  ZJ = this._textureCache[cJ];
                  break
                } ZJ && (ZJ.lastUsedRenderId = this._renderId)
            }
            return JJ
          }
          activate(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              cJ = arguments.length > 2 ? arguments[2] : void 0;
            const eJ = null === JJ || void 0 !== JJ.cameraRigMode ? JJ || this.B3 : null,
              sJ = eJ?.rM() ?? JJ,
              nJ = sJ.TC(),
              WJ = nJ.getCaps().maxTextureSize,
              PJ = (ZJ ? ZJ.width : this._engine.getRenderWidth(!0)) * this._options | 0,
              xJ = (ZJ ? ZJ.height : this._engine.getRenderHeight(!0)) * this._options | 0;
            let FJ = this._options.width || PJ,
              iJ = this._options.height || xJ;
            const hJ = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
            let RJ = null;
            if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
              if (this.adaptScaleToCurrentViewport) {
                const JJ = nJ.currentViewport;
                JJ && (FJ *= JJ.width, iJ *= JJ.height)
              }(hJ || this.alwaysForcePOT) && (this._options.width || (FJ = nJ.needPOTTextures ? (0, SJ.h)(FJ, WJ, this.scaleMode) : FJ), this._options.height || (iJ = nJ.needPOTTextures ? (0, SJ.h)(iJ, WJ, this.scaleMode) : iJ)), this.width === FJ && this.height === iJ && (RJ = this._getTarget()) || this.resize(FJ, iJ, eJ, hJ, cJ), this._textures.forEach((JJ => {
                JJ.samples !== this.samples && this._engine.updateRenderTargetTextureSampleCount(JJ, this.samples)
              })), this._flushTextureCache(), this._renderId++
            }
            return RJ || (RJ = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.VJJ(PJ / FJ, xJ / iJ), this._engine.bindFramebuffer(RJ, 0, PJ, xJ, this.forceFullscreenViewport)) : (this._scaleRatio.VJJ(1, 1), this._engine.bindFramebuffer(RJ, 0, void 0, void 0, this.forceFullscreenViewport)), this._engine._debugInsertMarker?.(`post process ${this.name} input`), this.onActivateObservable.notifyObservers(eJ), this.autoClear && (0 === this.alphaMode || this.forceAutoClearInAlphaMode) && this._engine.clear(this.clearColor ? this.clearColor : sJ.clearColor, sJ._allowPostProcessClearColor, !0, !0), this._reusable && (this._currentRenderTextureInd = (this._currentRenderTextureInd + 1) % 2), RJ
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
            let JJ;
            return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.TC().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaConstants.b, this.alphaConstants.a), this._engine.setAlphaMode(this.alphaMode), JJ = this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.inputTexture : this._forcedOutputTexture ? this._forcedOutputTexture : this.inputTexture, this.externalTextureSamplerBinding || this._effectWrapper.drawWrapper.effect._bindTexture("textureSampler", JJ?.texture), this._effectWrapper.drawWrapper.effect.setVector2("scale", this._scaleRatio), this.onApplyObservable.notifyObservers(this._effectWrapper.drawWrapper.effect), this._effectWrapper.bind(!0), this._effectWrapper.drawWrapper.effect
          }
          _disposeTextures() {
            this._shareOutputWithPostProcess || this._forcedOutputTexture ? this._disposeTextureCache() : (this._disposeTextureCache(), this._textures.dispose())
          }
          _disposeTextureCache() {
            for (let JJ = this._textureCache.length - 1; JJ >= 0; JJ--) this._textureCache[JJ].texture.dispose();
            this._textureCache.length = 0
          }
          setPrePassRenderer(JJ) {
            return !!this._prePassEffectConfiguration && (this._prePassEffectConfiguration = JJ.addEffectConfiguration(this._prePassEffectConfiguration), this._prePassEffectConfiguration.enabled = !0, !0)
          }
          dispose(JJ) {
            let ZJ;
            if (JJ = JJ || this.B3, this._useExistingThinPostProcess || this._effectWrapper.dispose(), this._disposeTextures(), this._scene && this._scene.removePostProcess(this), this._parentContainer && (ZJ = this._parentContainer.postProcesses.indexOf(this), ZJ > -1 && this._parentContainer.postProcesses.splice(ZJ, 1), this._parentContainer = null), ZJ = this._engine.postProcesses.indexOf(this), -1 !== ZJ && this._engine.postProcesses.splice(ZJ, 1), this.XM.notifyObservers(), JJ) {
              if (JJ.detachPostProcess(this), ZJ = JJ._postProcesses.indexOf(this), 0 === ZJ && JJ._postProcesses.length > 0) {
                const JJ = this.B3._getFirstPostProcess();
                JJ && JJ.markTextureDirty()
              }
              this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
            }
          }
          serialize() {
            const JJ = FJ.e.Serialize(this),
              ZJ = this.getCamera() || this._scene && this._scene.activeCamera;
            return JJ.customType = "BABYLON." + this.getClassName(), JJ.cameraId = ZJ ? ZJ.id : null, JJ.reusable = this._reusable, JJ.textureType = this._textureType, JJ.fragmentUrl = this._fragmentUrl, JJ.parameters = this._parameters, JJ.samplers = this._samplers, JJ.uniformBuffers = this._uniformBuffers, JJ.options = this._options, JJ.defines = this._postProcessDefines, JJ.textureFormat = this._textureFormat, JJ.vertexUrl = this._vertexUrl, JJ.indexParameters = this._indexParameters, JJ
          }
          clone() {
            const ZJ = this.serialize();
            ZJ._engine = this._engine, ZJ.cameraId = null;
            const cJ = JJ.Parse(ZJ, this._scene, "");
            return cJ ? (cJ.onActivateObservable = this.onActivateObservable.clone(), cJ.onSizeChangedObservable = this.onSizeChangedObservable.clone(), cJ.onApplyObservable = this.onApplyObservable.clone(), cJ.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), cJ.onAfterRenderObservable = this.onAfterRenderObservable.clone(), cJ._prePassEffectConfiguration = this._prePassEffectConfiguration, cJ) : null
          }
          static Parse(JJ, ZJ, cJ) {
            const eJ = (0, iJ.b)(JJ.customType);
            if (!eJ || !eJ._Parse) return null;
            const sJ = ZJ ? ZJ.getCameraById(JJ.cameraId) : null;
            return eJ._Parse(JJ, sJ, ZJ, cJ)
          }
          static _Parse(ZJ, cJ, eJ, sJ) {
            return FJ.e.Parse((() => new JJ(ZJ.name, ZJ.fragmentUrl, ZJ.parameters, ZJ.samplers, ZJ.options, cJ, ZJ.renderTargetSamplingMode, ZJ._engine, ZJ.reusable, ZJ.defines, ZJ.textureType, ZJ.vertexUrl, ZJ.indexParameters, !1, ZJ.textureFormat)), ZJ, eJ, sJ)
          }
        }, (() => {
          const cJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          ZJ = [(0, xJ.I)()], PJ = [(0, xJ.I)()], hJ = [(0, xJ.I)()], CJ = [(0, xJ.I)()], tJ = [(0, xJ.I)()], pJ = [(0, xJ.n)()], qJ = [(0, xJ.I)()], jJ = [(0, xJ.I)()], IJ = [(0, xJ.I)()], wJ = [(0, xJ.I)()], LJ = [(0, xJ.I)()], AJ = [(0, xJ.I)()], bJ = [(0, xJ.I)()], EJ = [(0, xJ.I)()], HJ = [(0, xJ.I)("samples")], aJ = [(0, xJ.I)()], (0, eJ.h)(JJ, null, PJ, {
            kind: "getter",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: JJ => "name" in JJ,
              get: JJ => JJ.name
            },
            metadata: cJ
          }, null, vJ), (0, eJ.h)(JJ, null, IJ, {
            kind: "getter",
            name: "alphaMode",
            static: !1,
            private: !1,
            access: {
              has: JJ => "alphaMode" in JJ,
              get: JJ => JJ.alphaMode
            },
            metadata: cJ
          }, null, vJ), (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "uniqueId",
            static: !1,
            private: !1,
            access: {
              has: JJ => "uniqueId" in JJ,
              get: JJ => JJ.uniqueId,
              set: (JJ, ZJ) => {
                JJ.uniqueId = ZJ
              }
            },
            metadata: cJ
          }, zJ, QJ), (0, eJ.h)(null, null, hJ, {
            kind: "field",
            name: "width",
            static: !1,
            private: !1,
            access: {
              has: JJ => "width" in JJ,
              get: JJ => JJ.width,
              set: (JJ, ZJ) => {
                JJ.width = ZJ
              }
            },
            metadata: cJ
          }, VJ, GJ), (0, eJ.h)(null, null, CJ, {
            kind: "field",
            name: "height",
            static: !1,
            private: !1,
            access: {
              has: JJ => "height" in JJ,
              get: JJ => JJ.height,
              set: (JJ, ZJ) => {
                JJ.height = ZJ
              }
            },
            metadata: cJ
          }, kJ, dJ), (0, eJ.h)(null, null, tJ, {
            kind: "field",
            name: "renderTargetSamplingMode",
            static: !1,
            private: !1,
            access: {
              has: JJ => "renderTargetSamplingMode" in JJ,
              get: JJ => JJ.renderTargetSamplingMode,
              set: (JJ, ZJ) => {
                JJ.renderTargetSamplingMode = ZJ
              }
            },
            metadata: cJ
          }, MJ, YJ), (0, eJ.h)(null, null, pJ, {
            kind: "field",
            name: "clearColor",
            static: !1,
            private: !1,
            access: {
              has: JJ => "clearColor" in JJ,
              get: JJ => JJ.clearColor,
              set: (JJ, ZJ) => {
                JJ.clearColor = ZJ
              }
            },
            metadata: cJ
          }, uJ, OJ), (0, eJ.h)(null, null, qJ, {
            kind: "field",
            name: "autoClear",
            static: !1,
            private: !1,
            access: {
              has: JJ => "autoClear" in JJ,
              get: JJ => JJ.autoClear,
              set: (JJ, ZJ) => {
                JJ.autoClear = ZJ
              }
            },
            metadata: cJ
          }, KJ, lJ), (0, eJ.h)(null, null, jJ, {
            kind: "field",
            name: "forceAutoClearInAlphaMode",
            static: !1,
            private: !1,
            access: {
              has: JJ => "forceAutoClearInAlphaMode" in JJ,
              get: JJ => JJ.forceAutoClearInAlphaMode,
              set: (JJ, ZJ) => {
                JJ.forceAutoClearInAlphaMode = ZJ
              }
            },
            metadata: cJ
          }, NJ, yJ), (0, eJ.h)(null, null, wJ, {
            kind: "field",
            name: "alphaConstants",
            static: !1,
            private: !1,
            access: {
              has: JJ => "alphaConstants" in JJ,
              get: JJ => JJ.alphaConstants,
              set: (JJ, ZJ) => {
                JJ.alphaConstants = ZJ
              }
            },
            metadata: cJ
          }, DJ, BJ), (0, eJ.h)(null, null, LJ, {
            kind: "field",
            name: "enablePixelPerfectMode",
            static: !1,
            private: !1,
            access: {
              has: JJ => "enablePixelPerfectMode" in JJ,
              get: JJ => JJ.enablePixelPerfectMode,
              set: (JJ, ZJ) => {
                JJ.enablePixelPerfectMode = ZJ
              }
            },
            metadata: cJ
          }, rJ, mJ), (0, eJ.h)(null, null, AJ, {
            kind: "field",
            name: "forceFullscreenViewport",
            static: !1,
            private: !1,
            access: {
              has: JJ => "forceFullscreenViewport" in JJ,
              get: JJ => JJ.forceFullscreenViewport,
              set: (JJ, ZJ) => {
                JJ.forceFullscreenViewport = ZJ
              }
            },
            metadata: cJ
          }, fJ, XJ), (0, eJ.h)(null, null, bJ, {
            kind: "field",
            name: "scaleMode",
            static: !1,
            private: !1,
            access: {
              has: JJ => "scaleMode" in JJ,
              get: JJ => JJ.scaleMode,
              set: (JJ, ZJ) => {
                JJ.scaleMode = ZJ
              }
            },
            metadata: cJ
          }, UJ, TJ), (0, eJ.h)(null, null, EJ, {
            kind: "field",
            name: "alwaysForcePOT",
            static: !1,
            private: !1,
            access: {
              has: JJ => "alwaysForcePOT" in JJ,
              get: JJ => JJ.alwaysForcePOT,
              set: (JJ, ZJ) => {
                JJ.alwaysForcePOT = ZJ
              }
            },
            metadata: cJ
          }, oJ, JZ), (0, eJ.h)(null, null, HJ, {
            kind: "field",
            name: "_samples",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_samples" in JJ,
              get: JJ => JJ._samples,
              set: (JJ, ZJ) => {
                JJ._samples = ZJ
              }
            },
            metadata: cJ
          }, ZZ, cZ), (0, eJ.h)(null, null, aJ, {
            kind: "field",
            name: "adaptScaleToCurrentViewport",
            static: !1,
            private: !1,
            access: {
              has: JJ => "adaptScaleToCurrentViewport" in JJ,
              get: JJ => JJ.adaptScaleToCurrentViewport,
              set: (JJ, ZJ) => {
                JJ.adaptScaleToCurrentViewport = ZJ
              }
            },
            metadata: cJ
          }, eZ, sZ), cJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cJ
          })
        })(), JJ
      })(),
      tJ = !1;

    function gJ() {
      tJ || (tJ = !0, hJ.c.prototype.setTextureFromPostProcess = function(JJ, ZJ, cJ) {
        let eJ = null;
        ZJ && (ZJ._forcedOutputTexture ? eJ = ZJ._forcedOutputTexture : ZJ._textures.data[ZJ._currentRenderTextureInd] && (eJ = ZJ._textures.data[ZJ._currentRenderTextureInd])), this._bindTexture(JJ, eJ?.texture ?? null, cJ)
      }, hJ.c.prototype.setTextureFromPostProcessOutput = function(JJ, ZJ, cJ) {
        this._bindTexture(JJ, ZJ?._outputTexture?.texture ?? null, cJ)
      }, PJ.b.prototype.setTextureFromPostProcess = function(JJ, ZJ) {
        this._engine.setTextureFromPostProcess(this._samplers[JJ], ZJ, JJ)
      }, PJ.b.prototype.setTextureFromPostProcessOutput = function(JJ, ZJ) {
        this._engine.setTextureFromPostProcessOutput(this._samplers[JJ], ZJ, JJ)
      }, (0, iJ.f)("BABYLON.PostProcess", CJ))
    }
  },
  54416: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      f: () => nJ
    });
    var eJ = cJ(54393),
      sJ = cJ(38604);
    class nJ extends eJ.e {
      _gatherImports(JJ, ZJ) {
        JJ ? (this._webGPUReady = !0, ZJ.push(Promise.all([cJ.e(689).then((() => cJ(65060)))]))) : ZJ.push(Promise.all([cJ.e(690).then((() => cJ(65068)))])), super._gatherImports(JJ, ZJ)
      }
      constructor(JJ) {
        let ZJ = arguments.length > 2 ? arguments[2] : void 0;
        const cJ = {
          name: JJ,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || sJ.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: nJ.FragmentUrl,
          ...ZJ
        };
        cJ.engine || (cJ.engine = sJ.d.LastCreatedEngine), super(cJ)
      }
    }
    nJ.FragmentUrl = "pass";
    class WJ extends eJ.e {
      _gatherImports(JJ, ZJ) {
        JJ ? (this._webGPUReady = !0, ZJ.push(Promise.all([cJ.e(691).then((() => cJ(65075)))]))) : ZJ.push(Promise.all([cJ.e(692).then((() => cJ(65080)))])), super._gatherImports(JJ, ZJ)
      }
      constructor(JJ) {
        super({
          ...arguments.length > 2 ? arguments[2] : void 0,
          name: JJ,
          engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || sJ.d.LastCreatedEngine,
          useShaderStore: !0,
          useAsPostProcess: !0,
          fragmentShader: WJ.FragmentUrl,
          defines: "#define POSITIVEX"
        }), this._face = 0
      }
      get face() {
        return this._face
      }
      set face(JJ) {
        if (!(JJ < 0 || JJ > 5)) switch (this._face = JJ, this._face) {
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
    WJ.FragmentUrl = "passCube"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);